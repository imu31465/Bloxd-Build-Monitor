/*! For license information please see v5qzeo.326.19eaa145.chunk.js.LICENSE.txt */
export const id = 326;
export const ids = [326];
export const modules = {
  43122: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      getAnalytics: () => aQ,
      getGoogleAnalyticsClientId: () => SQ,
      initializeAnalytics: () => XQ,
      isSupported: () => TQ,
      logEvent: () => bb,
      setAnalyticsCollectionEnabled: () => Yb,
      setConsent: () => lb,
      setCurrentScreen: () => RQ,
      setDefaultEventParameters: () => Qb,
      setUserId: () => JQ,
      setUserProperties: () => kQ,
      settings: () => nQ
    });
    var lY = bY(43099),
      HY = bY(43116),
      vY = bY(43114),
      qY = bY(43105);
    let BY, VY;
    const yY = new WeakMap,
      pY = new WeakMap,
      ZY = new WeakMap,
      fY = new WeakMap,
      CY = new WeakMap;
    let oY = {
      get(YY, QY, bY) {
        if (YY instanceof IDBTransaction) {
          if ("done" === QY) return pY.get(YY);
          if ("objectStoreNames" === QY) return YY.objectStoreNames || ZY.get(YY);
          if ("store" === QY) return bY.objectStoreNames[1] ? void 0 : bY.objectStore(bY.objectStoreNames[0])
        }
        return KY(YY[QY])
      },
      set: (YY, QY, bY) => (YY[QY] = bY, !0),
      has: (YY, QY) => YY instanceof IDBTransaction && ("done" === QY || "store" === QY) || QY in YY
    };

    function FY(YY) {
      return YY !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (VY || (VY = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(YY) ? function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return YY.apply(eY(this), bY), KY(yY.get(this))
      } : function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return KY(YY.apply(eY(this), bY))
      } : function(QY) {
        for (var bY = arguments.length, lY = new Array(bY > 1 ? bY - 1 : 0), HY = 1; HY < bY; HY++) lY[HY - 1] = arguments[HY];
        const vY = YY.call(eY(this), QY, ...lY);
        return ZY.set(vY, QY.sort ? QY.sort() : [QY]), KY(vY)
      }
    }

    function xY(YY) {
      return "function" === typeof YY ? FY(YY) : (YY instanceof IDBTransaction && function(YY) {
        if (pY.has(YY)) return;
        const QY = new Promise(((QY, bY) => {
          const lY = () => {
              YY.removeEventListener("complete", HY), YY.removeEventListener("error", vY), YY.removeEventListener("abort", vY)
            },
            HY = () => {
              QY(), lY()
            },
            vY = () => {
              bY(YY.error || new DOMException("AbortError", "AbortError")), lY()
            };
          YY.addEventListener("complete", HY), YY.addEventListener("error", vY), YY.addEventListener("abort", vY)
        }));
        pY.set(YY, QY)
      }(YY), QY = YY, (BY || (BY = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((YY => QY instanceof YY)) ? new Proxy(YY, oY) : YY);
      var QY
    }

    function KY(YY) {
      if (YY instanceof IDBRequest) return function(YY) {
        const QY = new Promise(((QY, bY) => {
          const lY = () => {
              YY.removeEventListener("success", HY), YY.removeEventListener("error", vY)
            },
            HY = () => {
              QY(KY(YY.result)), lY()
            },
            vY = () => {
              bY(YY.error), lY()
            };
          YY.addEventListener("success", HY), YY.addEventListener("error", vY)
        }));
        return QY.then((QY => {
          QY instanceof IDBCursor && yY.set(QY, YY)
        })).catch((() => {})), CY.set(QY, YY), QY
      }(YY);
      if (fY.has(YY)) return fY.get(YY);
      const QY = xY(YY);
      return QY !== YY && (fY.set(YY, QY), CY.set(QY, YY)), QY
    }
    const eY = YY => CY.get(YY);
    const DY = ["get", "getKey", "getAll", "getAllKeys", "count"],
      GY = ["put", "add", "delete", "clear"],
      AY = new Map;

    function LY(YY, QY) {
      if (!(YY instanceof IDBDatabase) || QY in YY || "string" !== typeof QY) return;
      if (AY.get(QY)) return AY.get(QY);
      const bY = QY.replace(/FromIndex$/, ""),
        lY = QY !== bY,
        HY = GY.includes(bY);
      if (!(bY in (lY ? IDBIndex : IDBObjectStore).prototype) || !HY && !DY.includes(bY)) return;
      const vY = async function(YY) {
        const QY = this.transaction(YY, HY ? "readwrite" : "readonly");
        let vY = QY.store;
        for (var qY = arguments.length, BY = new Array(qY > 1 ? qY - 1 : 0), VY = 1; VY < qY; VY++) BY[VY - 1] = arguments[VY];
        return lY && (vY = vY.index(BY.shift())), (await Promise.all([vY[bY](...BY), HY && QY.done]))[0]
      };
      return AY.set(QY, vY), vY
    }
    oY = (YY => ({
      ...YY,
      get: (QY, bY, lY) => LY(QY, bY) || YY.get(QY, bY, lY),
      has: (QY, bY) => !!LY(QY, bY) || YY.has(QY, bY)
    }))(oY);
    const mY = "@firebase/installations",
      PY = "0.6.4",
      rY = 1e4,
      jY = `w:${PY}`,
      cY = "FIS_v2",
      hY = 36e5,
      wY = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      dY = new vY.c("installations", "Installations", wY);

    function gY(YY) {
      return YY instanceof vY.e && YY.code.includes("request-failed")
    }

    function zY(YY) {
      let {
        projectId: QY
      } = YY;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${QY}/installations`
    }

    function iY(YY) {
      return {
        token: YY.token,
        requestStatus: 2,
        expiresIn: (QY = YY.expiresIn, Number(QY.replace("s", "000"))),
        creationTime: Date.now()
      };
      var QY
    }
    async function uY(YY, QY) {
      const bY = (await QY.json()).error;
      return dY.create("request-failed", {
        requestName: YY,
        serverCode: bY.code,
        serverMessage: bY.message,
        serverStatus: bY.status
      })
    }

    function OY(YY) {
      let {
        apiKey: QY
      } = YY;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": QY
      })
    }

    function WY(YY, QY) {
      let {
        refreshToken: bY
      } = QY;
      const lY = OY(YY);
      return lY.append("Authorization", function(YY) {
        return `${cY} ${YY}`
      }(bY)), lY
    }
    async function tY(YY) {
      const QY = await YY();
      return QY.status >= 500 && QY.status < 600 ? YY() : QY
    }

    function EY(YY) {
      return new Promise((QY => {
        setTimeout(QY, YY)
      }))
    }
    const UY = /^[cdef][\w-]{21}$/;

    function NY() {
      try {
        const YY = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(YY), YY[0] = 112 + YY[0] % 16;
        const QY = function(YY) {
          const QY = (bY = YY, btoa(String.fromCharCode(...bY)).replace(/\+/g, "-").replace(/\//g, "_"));
          var bY;
          return QY.substr(0, 22)
        }(YY);
        return UY.test(QY) ? QY : ""
      } catch (YY) {
        return ""
      }
    }

    function IY(YY) {
      return `${YY.appName}!${YY.appId}`
    }
    const sY = new Map;

    function nY(YY, QY) {
      const bY = IY(YY);
      MY(bY, QY),
        function(YY, QY) {
          const bY = XY();
          bY && bY.postMessage({
            key: YY,
            fid: QY
          });
          TY()
        }(bY, QY)
    }

    function MY(YY, QY) {
      const bY = sY.get(YY);
      if (bY)
        for (const lY of bY) lY(QY)
    }
    let aY = null;

    function XY() {
      return !aY && "BroadcastChannel" in self && (aY = new BroadcastChannel("[Firebase] FID Change"), aY.onmessage = YY => {
        MY(YY.data.key, YY.data.fid)
      }), aY
    }

    function TY() {
      0 === sY.size && aY && (aY.close(), aY = null)
    }
    const RY = "firebase-installations-store";
    let SY = null;

    function JY() {
      return SY || (SY = function(YY, QY) {
        let {
          blocked: bY,
          upgrade: lY,
          blocking: HY,
          terminated: vY
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const qY = indexedDB.open(YY, QY),
          BY = KY(qY);
        return lY && qY.addEventListener("upgradeneeded", (YY => {
          lY(KY(qY.result), YY.oldVersion, YY.newVersion, KY(qY.transaction))
        })), bY && qY.addEventListener("blocked", (() => bY())), BY.then((YY => {
          vY && YY.addEventListener("close", (() => vY())), HY && YY.addEventListener("versionchange", (() => HY()))
        })).catch((() => {})), BY
      }("firebase-installations-database", 1, {
        upgrade: (YY, QY) => {
          if (0 === QY) YY.createObjectStore(RY)
        }
      })), SY
    }
    async function kY(YY, QY) {
      const bY = IY(YY),
        lY = (await JY()).transaction(RY, "readwrite"),
        HY = lY.objectStore(RY),
        vY = await HY.get(bY);
      return await HY.put(QY, bY), await lY.done, vY && vY.fid === QY.fid || nY(YY, QY.fid), QY
    }
    async function YQ(YY) {
      const QY = IY(YY),
        bY = (await JY()).transaction(RY, "readwrite");
      await bY.objectStore(RY).delete(QY), await bY.done
    }
    async function QQ(YY, QY) {
      const bY = IY(YY),
        lY = (await JY()).transaction(RY, "readwrite"),
        HY = lY.objectStore(RY),
        vY = await HY.get(bY),
        qY = QY(vY);
      return void 0 === qY ? await HY.delete(bY) : await HY.put(qY, bY), await lY.done, !qY || vY && vY.fid === qY.fid || nY(YY, qY.fid), qY
    }
    async function bQ(YY) {
      let QY;
      const bY = await QQ(YY.appConfig, (bY => {
        const lY = function(YY) {
            const QY = YY || {
              fid: NY(),
              registrationStatus: 0
            };
            return vQ(QY)
          }(bY),
          HY = function(YY, QY) {
            if (0 === QY.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: QY,
                  registrationPromise: Promise.reject(dY.create("app-offline"))
                }
              }
              const bY = {
                  fid: QY.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                lY = async function(YY, QY) {
                  try {
                    const bY = await async function(YY, QY) {
                      let {
                        appConfig: bY,
                        heartbeatServiceProvider: lY
                      } = YY, {
                        fid: HY
                      } = QY;
                      const vY = zY(bY),
                        qY = OY(bY),
                        BY = lY.getImmediate({
                          optional: !0
                        });
                      if (BY) {
                        const YY = await BY.getHeartbeatsHeader();
                        YY && qY.append("x-firebase-client", YY)
                      }
                      const VY = {
                          fid: HY,
                          authVersion: cY,
                          appId: bY.appId,
                          sdkVersion: jY
                        },
                        yY = {
                          method: "POST",
                          headers: qY,
                          body: JSON.stringify(VY)
                        },
                        pY = await tY((() => fetch(vY, yY)));
                      if (pY.ok) {
                        const YY = await pY.json();
                        return {
                          fid: YY.fid || HY,
                          registrationStatus: 2,
                          refreshToken: YY.refreshToken,
                          authToken: iY(YY.authToken)
                        }
                      }
                      throw await uY("Create Installation", pY)
                    }(YY, QY);
                    return kY(YY.appConfig, bY)
                  } catch (bY) {
                    throw gY(bY) && 409 === bY.customData.serverCode ? await YQ(YY.appConfig) : await kY(YY.appConfig, {
                      fid: QY.fid,
                      registrationStatus: 0
                    }), bY
                  }
                }(YY, bY);
              return {
                installationEntry: bY,
                registrationPromise: lY
              }
            }
            return 1 === QY.registrationStatus ? {
              installationEntry: QY,
              registrationPromise: lQ(YY)
            } : {
              installationEntry: QY
            }
          }(YY, lY);
        return QY = HY.registrationPromise, HY.installationEntry
      }));
      return "" === bY.fid ? {
        installationEntry: await QY
      } : {
        installationEntry: bY,
        registrationPromise: QY
      }
    }
    async function lQ(YY) {
      let QY = await HQ(YY.appConfig);
      for (; 1 === QY.registrationStatus;) await EY(100), QY = await HQ(YY.appConfig);
      if (0 === QY.registrationStatus) {
        const {
          installationEntry: QY,
          registrationPromise: bY
        } = await bQ(YY);
        return bY || QY
      }
      return QY
    }

    function HQ(YY) {
      return QQ(YY, (YY => {
        if (!YY) throw dY.create("installation-not-found");
        return vQ(YY)
      }))
    }

    function vQ(YY) {
      return 1 === (QY = YY).registrationStatus && QY.registrationTime + rY < Date.now() ? {
        fid: YY.fid,
        registrationStatus: 0
      } : YY;
      var QY
    }
    async function qQ(YY, QY) {
      let {
        appConfig: bY,
        heartbeatServiceProvider: lY
      } = YY;
      const HY = function(YY, QY) {
          let {
            fid: bY
          } = QY;
          return `${zY(YY)}/${bY}/authTokens:generate`
        }(bY, QY),
        vY = WY(bY, QY),
        qY = lY.getImmediate({
          optional: !0
        });
      if (qY) {
        const YY = await qY.getHeartbeatsHeader();
        YY && vY.append("x-firebase-client", YY)
      }
      const BY = {
          installation: {
            sdkVersion: jY,
            appId: bY.appId
          }
        },
        VY = {
          method: "POST",
          headers: vY,
          body: JSON.stringify(BY)
        },
        yY = await tY((() => fetch(HY, VY)));
      if (yY.ok) {
        return iY(await yY.json())
      }
      throw await uY("Generate Auth Token", yY)
    }
    async function BQ(YY) {
      let QY, bY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const lY = await QQ(YY.appConfig, (lY => {
        if (!yQ(lY)) throw dY.create("not-registered");
        const HY = lY.authToken;
        if (!bY && function(YY) {
            return 2 === YY.requestStatus && ! function(YY) {
              const QY = Date.now();
              return QY < YY.creationTime || YY.creationTime + YY.expiresIn < QY + hY
            }(YY)
          }(HY)) return lY;
        if (1 === HY.requestStatus) return QY = async function(YY, QY) {
          let bY = await VQ(YY.appConfig);
          for (; 1 === bY.authToken.requestStatus;) await EY(100), bY = await VQ(YY.appConfig);
          const lY = bY.authToken;
          return 0 === lY.requestStatus ? BQ(YY, QY) : lY
        }(YY, bY), lY;
        {
          if (!navigator.onLine) throw dY.create("app-offline");
          const bY = function(YY) {
            const QY = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, YY), {
              authToken: QY
            })
          }(lY);
          return QY = async function(YY, QY) {
            try {
              const bY = await qQ(YY, QY),
                lY = Object.assign(Object.assign({}, QY), {
                  authToken: bY
                });
              return await kY(YY.appConfig, lY), bY
            } catch (bY) {
              if (!gY(bY) || 401 !== bY.customData.serverCode && 404 !== bY.customData.serverCode) {
                const bY = Object.assign(Object.assign({}, QY), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await kY(YY.appConfig, bY)
              } else await YQ(YY.appConfig);
              throw bY
            }
          }(YY, bY), bY
        }
      }));
      return QY ? await QY : lY.authToken
    }

    function VQ(YY) {
      return QQ(YY, (YY => {
        if (!yQ(YY)) throw dY.create("not-registered");
        const QY = YY.authToken;
        return 1 === (bY = QY).requestStatus && bY.requestTime + rY < Date.now() ? Object.assign(Object.assign({}, YY), {
          authToken: {
            requestStatus: 0
          }
        }) : YY;
        var bY
      }))
    }

    function yQ(YY) {
      return void 0 !== YY && 2 === YY.registrationStatus
    }
    async function pQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const bY = YY;
      await async function(YY) {
        const {
          registrationPromise: QY
        } = await bQ(YY);
        QY && await QY
      }(bY);
      return (await BQ(bY, QY)).token
    }

    function ZQ(YY) {
      return dY.create("missing-app-config-values", {
        valueName: YY
      })
    }
    const fQ = "installations",
      CQ = YY => {
        const QY = YY.getProvider("app").getImmediate(),
          bY = function(YY) {
            if (!YY || !YY.options) throw ZQ("App Configuration");
            if (!YY.name) throw ZQ("App Name");
            const QY = ["projectId", "apiKey", "appId"];
            for (const bY of QY)
              if (!YY.options[bY]) throw ZQ(bY);
            return {
              appName: YY.name,
              projectId: YY.options.projectId,
              apiKey: YY.options.apiKey,
              appId: YY.options.appId
            }
          }(QY);
        return {
          app: QY,
          appConfig: bY,
          heartbeatServiceProvider: (0, lY.A)(QY, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      oQ = YY => {
        const QY = YY.getProvider("app").getImmediate(),
          bY = (0, lY.A)(QY, fQ).getImmediate();
        return {
          getId: () => async function(YY) {
            const QY = YY,
              {
                installationEntry: bY,
                registrationPromise: lY
              } = await bQ(QY);
            return lY ? lY.catch(console.error) : BQ(QY).catch(console.error), bY.fid
          }(bY),
          getToken: YY => pQ(bY, YY)
        }
      };
    (0, lY.D)(new qY.f(fQ, CQ, "PUBLIC")), (0, lY.D)(new qY.f("installations-internal", oQ, "PRIVATE")), (0, lY.P)(mY, PY), (0, lY.P)(mY, PY, "esm2017");
    const FQ = "analytics",
      xQ = "https://www.googletagmanager.com/gtag/js",
      KQ = new HY.g("@firebase/analytics"),
      eQ = {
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
      DQ = new vY.c("analytics", "Analytics", eQ);

    function GQ(YY) {
      if (!YY.startsWith(xQ)) {
        const QY = DQ.create("invalid-gtag-resource", {
          gtagURL: YY
        });
        return KQ.warn(QY.message), ""
      }
      return YY
    }

    function AQ(YY) {
      return Promise.all(YY.map((YY => YY.catch((YY => YY)))))
    }

    function LQ(YY, QY) {
      const bY = function(YY, QY) {
          let bY;
          return window.trustedTypes && (bY = window.trustedTypes.createPolicy(YY, QY)), bY
        }("firebase-js-sdk-policy", {
          createScriptURL: GQ
        }),
        lY = document.createElement("script"),
        HY = `${xQ}?l=${YY}&id=${QY}`;
      lY.src = bY ? null === bY || void 0 === bY ? void 0 : bY.createScriptURL(HY) : HY, lY.async = !0, document.head.appendChild(lY)
    }

    function mQ(YY, QY, bY, lY) {
      return async function(HY) {
        try {
          for (var vY = arguments.length, qY = new Array(vY > 1 ? vY - 1 : 0), BY = 1; BY < vY; BY++) qY[BY - 1] = arguments[BY];
          if ("event" === HY) {
            const [lY, HY] = qY;
            await async function(YY, QY, bY, lY, HY) {
              try {
                let vY = [];
                if (HY && HY.send_to) {
                  let YY = HY.send_to;
                  Array.isArray(YY) || (YY = [YY]);
                  const lY = await AQ(bY);
                  for (const bY of YY) {
                    const YY = lY.find((YY => YY.measurementId === bY)),
                      HY = YY && QY[YY.appId];
                    if (!HY) {
                      vY = [];
                      break
                    }
                    vY.push(HY)
                  }
                }
                0 === vY.length && (vY = Object.values(QY)), await Promise.all(vY), YY("event", lY, HY || {})
              } catch (vY) {
                KQ.error(vY)
              }
            }(YY, QY, bY, lY, HY)
          } else if ("config" === HY) {
            const [HY, vY] = qY;
            await async function(YY, QY, bY, lY, HY, vY) {
              const qY = lY[HY];
              try {
                if (qY) await QY[qY];
                else {
                  const YY = (await AQ(bY)).find((YY => YY.measurementId === HY));
                  YY && await QY[YY.appId]
                }
              } catch (BY) {
                KQ.error(BY)
              }
              YY("config", HY, vY)
            }(YY, QY, bY, lY, HY, vY)
          } else if ("consent" === HY) {
            const [QY] = qY;
            YY("consent", "update", QY)
          } else if ("get" === HY) {
            const [QY, bY, lY] = qY;
            YY("get", QY, bY, lY)
          } else if ("set" === HY) {
            const [QY] = qY;
            YY("set", QY)
          } else YY(HY, ...qY)
        } catch (VY) {
          KQ.error(VY)
        }
      }
    }
    const PQ = new class {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = YY, this.intervalMillis = QY
      }
      getThrottleMetadata(YY) {
        return this.throttleMetadata[YY]
      }
      setThrottleMetadata(YY, QY) {
        this.throttleMetadata[YY] = QY
      }
      deleteThrottleMetadata(YY) {
        delete this.throttleMetadata[YY]
      }
    };

    function rQ(YY) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": YY
      })
    }
    async function jQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PQ,
        bY = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: lY,
        apiKey: HY,
        measurementId: vY
      } = YY.options;
      if (!lY) throw DQ.create("no-app-id");
      if (!HY) {
        if (vY) return {
          measurementId: vY,
          appId: lY
        };
        throw DQ.create("no-api-key")
      }
      const qY = QY.getThrottleMetadata(lY) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        BY = new hQ;
      return setTimeout((async () => {
        BY.abort()
      }), void 0 !== bY ? bY : 6e4), cQ({
        appId: lY,
        apiKey: HY,
        measurementId: vY
      }, qY, BY, QY)
    }
    async function cQ(YY, QY, bY) {
      let {
        throttleEndTimeMillis: lY,
        backoffCount: HY
      } = QY, qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PQ;
      var BY;
      const {
        appId: VY,
        measurementId: yY
      } = YY;
      try {
        await
        function(YY, QY) {
          return new Promise(((bY, lY) => {
            const HY = Math.max(QY - Date.now(), 0),
              vY = setTimeout(bY, HY);
            YY.addEventListener((() => {
              clearTimeout(vY), lY(DQ.create("fetch-throttle", {
                throttleEndTimeMillis: QY
              }))
            }))
          }))
        }(bY, lY)
      } catch (pY) {
        if (yY) return KQ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${yY} provided in the "measurementId" field in the local Firebase config. [${null===pY||void 0===pY?void 0:pY.message}]`), {
          appId: VY,
          measurementId: yY
        };
        throw pY
      }
      try {
        const QY = await async function(YY) {
          var QY;
          const {
            appId: bY,
            apiKey: lY
          } = YY, HY = {
            method: "GET",
            headers: rQ(lY)
          }, vY = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", bY), qY = await fetch(vY, HY);
          if (200 !== qY.status && 304 !== qY.status) {
            let YY = "";
            try {
              const bY = await qY.json();
              (null === (QY = bY.error) || void 0 === QY ? void 0 : QY.message) && (YY = bY.error.message)
            } catch (BY) {}
            throw DQ.create("config-fetch-failed", {
              httpStatus: qY.status,
              responseMessage: YY
            })
          }
          return qY.json()
        }(YY);
        return qY.deleteThrottleMetadata(VY), QY
      } catch (pY) {
        const QY = pY;
        if (! function(YY) {
            if (!(YY instanceof vY.e) || !YY.customData) return !1;
            const QY = Number(YY.customData.httpStatus);
            return 429 === QY || 500 === QY || 503 === QY || 504 === QY
          }(QY)) {
          if (qY.deleteThrottleMetadata(VY), yY) return KQ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${yY} provided in the "measurementId" field in the local Firebase config. [${null===QY||void 0===QY?void 0:QY.message}]`), {
            appId: VY,
            measurementId: yY
          };
          throw pY
        }
        const lY = 503 === Number(null === (BY = null === QY || void 0 === QY ? void 0 : QY.customData) || void 0 === BY ? void 0 : BY.httpStatus) ? (0, vY.q)(HY, qY.intervalMillis, 30) : (0, vY.q)(HY, qY.intervalMillis),
          ZY = {
            throttleEndTimeMillis: Date.now() + lY,
            backoffCount: HY + 1
          };
        return qY.setThrottleMetadata(VY, ZY), KQ.debug(`Calling attemptFetch again in ${lY} millis`), cQ(YY, ZY, bY, qY)
      }
    }
    class hQ {
      constructor() {
        this.listeners = []
      }
      addEventListener(YY) {
        this.listeners.push(YY)
      }
      abort() {
        this.listeners.forEach((YY => YY()))
      }
    }
    let wQ, dQ;

    function gQ(YY) {
      dQ = YY
    }

    function zQ(YY) {
      wQ = YY
    }
    async function iQ(YY, QY, bY, lY, HY, qY, BY) {
      var VY;
      const yY = jQ(YY);
      yY.then((QY => {
        bY[QY.measurementId] = QY.appId, YY.options.measurementId && QY.measurementId !== YY.options.measurementId && KQ.warn(`The measurement ID in the local Firebase config (${YY.options.measurementId}) does not match the measurement ID fetched from the server (${QY.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((YY => KQ.error(YY))), QY.push(yY);
      const pY = async function() {
        if (!(0, vY.W)()) return KQ.warn(DQ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, vY.eb)()
        } catch (YY) {
          return KQ.warn(DQ.create("indexeddb-unavailable", {
            errorInfo: null === YY || void 0 === YY ? void 0 : YY.toString()
          }).message), !1
        }
        return !0
      }().then((YY => YY ? lY.getId() : void 0)), [ZY, fY] = await Promise.all([yY, pY]);
      (function(YY) {
        const QY = window.document.getElementsByTagName("script");
        for (const bY of Object.values(QY))
          if (bY.src && bY.src.includes(xQ) && bY.src.includes(YY)) return bY;
        return null
      })(qY) || LQ(qY, ZY.measurementId), dQ && (HY("consent", "default", dQ), gQ(void 0)), HY("js", new Date);
      const CY = null !== (VY = null === BY || void 0 === BY ? void 0 : BY.config) && void 0 !== VY ? VY : {};
      return CY.origin = "firebase", CY.update = !0, null != fY && (CY.firebase_id = fY), HY("config", ZY.measurementId, CY), wQ && (HY("set", wQ), zQ(void 0)), ZY.measurementId
    }
    class uQ {
      constructor(YY) {
        this.app = YY
      }
      _delete() {
        return delete OQ[this.app.options.appId], Promise.resolve()
      }
    }
    let OQ = {},
      WQ = [];
    const tQ = {};
    let EQ, UQ, NQ = "dataLayer",
      IQ = "gtag",
      sQ = !1;

    function nQ(YY) {
      if (sQ) throw DQ.create("already-initialized");
      YY.dataLayerName && (NQ = YY.dataLayerName), YY.gtagName && (IQ = YY.gtagName)
    }

    function MQ(YY, QY, bY) {
      ! function() {
        const YY = [];
        if ((0, vY.N)() && YY.push("This is a browser extension environment."), (0, vY.h)() || YY.push("Cookies are not available."), YY.length > 0) {
          const QY = YY.map(((YY, QY) => `(${QY+1}) ${YY}`)).join(" "),
            bY = DQ.create("invalid-analytics-context", {
              errorInfo: QY
            });
          KQ.warn(bY.message)
        }
      }();
      const lY = YY.options.appId;
      if (!lY) throw DQ.create("no-app-id");
      if (!YY.options.apiKey) {
        if (!YY.options.measurementId) throw DQ.create("no-api-key");
        KQ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${YY.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != OQ[lY]) throw DQ.create("already-exists", {
        id: lY
      });
      if (!sQ) {
        ! function(YY) {
          let QY = [];
          Array.isArray(window[YY]) ? QY = window[YY] : window[YY] = QY
        }(NQ);
        const {
          wrappedGtag: YY,
          gtagCore: QY
        } = function(YY, QY, bY, lY, HY) {
          let vY = function() {
            for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
            window[lY].push(arguments)
          };
          return window[HY] && "function" === typeof window[HY] && (vY = window[HY]), window[HY] = mQ(vY, YY, QY, bY), {
            gtagCore: vY,
            wrappedGtag: window[HY]
          }
        }(OQ, WQ, tQ, NQ, IQ);
        UQ = YY, EQ = QY, sQ = !0
      }
      OQ[lY] = iQ(YY, WQ, tQ, QY, EQ, NQ, bY);
      return new uQ(YY)
    }

    function aQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.L)();
      YY = (0, vY.J)(YY);
      const QY = (0, lY.A)(YY, FQ);
      return QY.isInitialized() ? QY.getImmediate() : XQ(YY)
    }

    function XQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bY = (0, lY.A)(YY, FQ);
      if (bY.isInitialized()) {
        const YY = bY.getImmediate();
        if ((0, vY.w)(QY, bY.getOptions())) return YY;
        throw DQ.create("already-initialized")
      }
      return bY.initialize({
        options: QY
      })
    }
    async function TQ() {
      if ((0, vY.N)()) return !1;
      if (!(0, vY.h)()) return !1;
      if (!(0, vY.W)()) return !1;
      try {
        return await (0, vY.eb)()
      } catch (YY) {
        return !1
      }
    }

    function RQ(YY, QY, bY) {
      YY = (0, vY.J)(YY), async function(YY, QY, bY, lY) {
        if (lY && lY.global) return YY("set", {
          screen_name: bY
        }), Promise.resolve();
        YY("config", await QY, {
          update: !0,
          screen_name: bY
        })
      }(UQ, OQ[YY.app.options.appId], QY, bY).catch((YY => KQ.error(YY)))
    }
    async function SQ(YY) {
      return YY = (0, vY.J)(YY), async function(YY, QY) {
        const bY = await QY;
        return new Promise(((QY, lY) => {
          YY("get", bY, "client_id", (YY => {
            YY || lY(DQ.create("no-client-id")), QY(YY)
          }))
        }))
      }(UQ, OQ[YY.app.options.appId])
    }

    function JQ(YY, QY, bY) {
      YY = (0, vY.J)(YY), async function(YY, QY, bY, lY) {
        if (lY && lY.global) return YY("set", {
          user_id: bY
        }), Promise.resolve();
        YY("config", await QY, {
          update: !0,
          user_id: bY
        })
      }(UQ, OQ[YY.app.options.appId], QY, bY).catch((YY => KQ.error(YY)))
    }

    function kQ(YY, QY, bY) {
      YY = (0, vY.J)(YY), async function(YY, QY, bY, lY) {
        if (lY && lY.global) {
          const QY = {};
          for (const YY of Object.keys(bY)) QY[`user_properties.${YY}`] = bY[YY];
          return YY("set", QY), Promise.resolve()
        }
        YY("config", await QY, {
          update: !0,
          user_properties: bY
        })
      }(UQ, OQ[YY.app.options.appId], QY, bY).catch((YY => KQ.error(YY)))
    }

    function Yb(YY, QY) {
      YY = (0, vY.J)(YY), async function(YY, QY) {
        const bY = await YY;
        window[`ga-disable-${bY}`] = !QY
      }(OQ[YY.app.options.appId], QY).catch((YY => KQ.error(YY)))
    }

    function Qb(YY) {
      UQ ? UQ("set", YY) : zQ(YY)
    }

    function bb(YY, QY, bY, lY) {
      YY = (0, vY.J)(YY), async function(YY, QY, bY, lY, HY) {
        if (HY && HY.global) YY("event", bY, lY);
        else {
          const HY = await QY;
          YY("event", bY, Object.assign(Object.assign({}, lY), {
            send_to: HY
          }))
        }
      }(UQ, OQ[YY.app.options.appId], QY, bY, lY).catch((YY => KQ.error(YY)))
    }

    function lb(YY) {
      UQ ? UQ("consent", "update", YY) : gQ(YY)
    }
    const Hb = "@firebase/analytics",
      vb = "0.10.0";
    (0, lY.D)(new qY.f(FQ, ((YY, QY) => {
      let {
        options: bY
      } = QY;
      return MQ(YY.getProvider("app").getImmediate(), YY.getProvider("installations-internal").getImmediate(), bY)
    }), "PUBLIC")), (0, lY.D)(new qY.f("analytics-internal", (function(YY) {
      try {
        const QY = YY.getProvider(FQ).getImmediate();
        return {
          logEvent: (YY, bY, lY) => bb(QY, YY, bY, lY)
        }
      } catch (QY) {
        throw DQ.create("interop-component-reg-failed", {
          reason: QY
        })
      }
    }), "PRIVATE")), (0, lY.P)(Hb, vb), (0, lY.P)(Hb, vb, "esm2017")
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);