/*! For license information please see li2brt.319.582f7181.chunk.js.LICENSE.txt */
export const id = 319;
export const ids = [319];
export const modules = {
  41805: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      getAnalytics: () => Cw,
      getGoogleAnalyticsClientId: () => Qw,
      initializeAnalytics: () => Zw,
      isSupported: () => Iw,
      logEvent: () => dN,
      setAnalyticsCollectionEnabled: () => wN,
      setConsent: () => yN,
      setCurrentScreen: () => tw,
      setDefaultEventParameters: () => NN,
      setUserId: () => Hw,
      setUserProperties: () => TN,
      settings: () => Jw
    });
    var dT = NT(41778),
      yT = NT(41800),
      rT = NT(41794),
      xT = NT(41785);
    let YT, GT;
    const oT = new WeakMap,
      VT = new WeakMap,
      hT = new WeakMap,
      mT = new WeakMap,
      WT = new WeakMap;
    let BT = {
      get(TT, wT, NT) {
        if (TT instanceof IDBTransaction) {
          if ("done" === wT) return VT.get(TT);
          if ("objectStoreNames" === wT) return TT.objectStoreNames || hT.get(TT);
          if ("store" === wT) return NT.objectStoreNames[1] ? void 0 : NT.objectStore(NT.objectStoreNames[0])
        }
        return ST(TT[wT])
      },
      set: (TT, wT, NT) => (TT[wT] = NT, !0),
      has: (TT, wT) => TT instanceof IDBTransaction && ("done" === wT || "store" === wT) || wT in TT
    };

    function FT(TT) {
      return TT !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (GT || (GT = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(TT) ? function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return TT.apply(AT(this), NT), ST(oT.get(this))
      } : function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return ST(TT.apply(AT(this), NT))
      } : function(wT) {
        for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
        const rT = TT.call(AT(this), wT, ...dT);
        return hT.set(rT, wT.sort ? wT.sort() : [wT]), ST(rT)
      }
    }

    function RT(TT) {
      return "function" === typeof TT ? FT(TT) : (TT instanceof IDBTransaction && function(TT) {
        if (VT.has(TT)) return;
        const wT = new Promise(((wT, NT) => {
          const dT = () => {
              TT.removeEventListener("complete", yT), TT.removeEventListener("error", rT), TT.removeEventListener("abort", rT)
            },
            yT = () => {
              wT(), dT()
            },
            rT = () => {
              NT(TT.error || new DOMException("AbortError", "AbortError")), dT()
            };
          TT.addEventListener("complete", yT), TT.addEventListener("error", rT), TT.addEventListener("abort", rT)
        }));
        VT.set(TT, wT)
      }(TT), wT = TT, (YT || (YT = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((TT => wT instanceof TT)) ? new Proxy(TT, BT) : TT);
      var wT
    }

    function ST(TT) {
      if (TT instanceof IDBRequest) return function(TT) {
        const wT = new Promise(((wT, NT) => {
          const dT = () => {
              TT.removeEventListener("success", yT), TT.removeEventListener("error", rT)
            },
            yT = () => {
              wT(ST(TT.result)), dT()
            },
            rT = () => {
              NT(TT.error), dT()
            };
          TT.addEventListener("success", yT), TT.addEventListener("error", rT)
        }));
        return wT.then((wT => {
          wT instanceof IDBCursor && oT.set(wT, TT)
        })).catch((() => {})), WT.set(wT, TT), wT
      }(TT);
      if (mT.has(TT)) return mT.get(TT);
      const wT = RT(TT);
      return wT !== TT && (mT.set(TT, wT), WT.set(wT, TT)), wT
    }
    const AT = TT => WT.get(TT);
    const DT = ["get", "getKey", "getAll", "getAllKeys", "count"],
      MT = ["put", "add", "delete", "clear"],
      uT = new Map;

    function fT(TT, wT) {
      if (!(TT instanceof IDBDatabase) || wT in TT || "string" !== typeof wT) return;
      if (uT.get(wT)) return uT.get(wT);
      const NT = wT.replace(/FromIndex$/, ""),
        dT = wT !== NT,
        yT = MT.includes(NT);
      if (!(NT in (dT ? IDBIndex : IDBObjectStore).prototype) || !yT && !DT.includes(NT)) return;
      const rT = async function(TT) {
        const wT = this.transaction(TT, yT ? "readwrite" : "readonly");
        let rT = wT.store;
        for (var xT = arguments.length, YT = new Array(xT > 1 ? xT - 1 : 0), GT = 1; GT < xT; GT++) YT[GT - 1] = arguments[GT];
        return dT && (rT = rT.index(YT.shift())), (await Promise.all([rT[NT](...YT), yT && wT.done]))[0]
      };
      return uT.set(wT, rT), rT
    }
    BT = (TT => ({
      ...TT,
      get: (wT, NT, dT) => fT(wT, NT) || TT.get(wT, NT, dT),
      has: (wT, NT) => !!fT(wT, NT) || TT.has(wT, NT)
    }))(BT);
    const kT = "@firebase/installations",
      XT = "0.6.4",
      UT = 1e4,
      lT = `w:${XT}`,
      bT = "FIS_v2",
      gT = 36e5,
      eT = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      LT = new rT.h("installations", "Installations", eT);

    function ET(TT) {
      return TT instanceof rT.i && TT.code.includes("request-failed")
    }

    function iT(TT) {
      let {
        projectId: wT
      } = TT;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${wT}/installations`
    }

    function cT(TT) {
      return {
        token: TT.token,
        requestStatus: 2,
        expiresIn: (wT = TT.expiresIn, Number(wT.replace("s", "000"))),
        creationTime: Date.now()
      };
      var wT
    }
    async function KT(TT, wT) {
      const NT = (await wT.json()).error;
      return LT.create("request-failed", {
        requestName: TT,
        serverCode: NT.code,
        serverMessage: NT.message,
        serverStatus: NT.status
      })
    }

    function jT(TT) {
      let {
        apiKey: wT
      } = TT;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": wT
      })
    }

    function PT(TT, wT) {
      let {
        refreshToken: NT
      } = wT;
      const dT = jT(TT);
      return dT.append("Authorization", function(TT) {
        return `${bT} ${TT}`
      }(NT)), dT
    }
    async function qT(TT) {
      const wT = await TT();
      return wT.status >= 500 && wT.status < 600 ? TT() : wT
    }

    function zT(TT) {
      return new Promise((wT => {
        setTimeout(wT, TT)
      }))
    }
    const sT = /^[cdef][\w-]{21}$/;

    function aT() {
      try {
        const TT = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(TT), TT[0] = 112 + TT[0] % 16;
        const wT = function(TT) {
          const wT = (NT = TT, btoa(String.fromCharCode(...NT)).replace(/\+/g, "-").replace(/\//g, "_"));
          var NT;
          return wT.substr(0, 22)
        }(TT);
        return sT.test(wT) ? wT : ""
      } catch (TT) {
        return ""
      }
    }

    function pT(TT) {
      return `${TT.appName}!${TT.appId}`
    }
    const nT = new Map;

    function vT(TT, wT) {
      const NT = pT(TT);
      JT(NT, wT),
        function(TT, wT) {
          const NT = CT();
          NT && NT.postMessage({
            key: TT,
            fid: wT
          });
          ZT()
        }(NT, wT)
    }

    function JT(TT, wT) {
      const NT = nT.get(TT);
      if (NT)
        for (const dT of NT) dT(wT)
    }
    let OT = null;

    function CT() {
      return !OT && "BroadcastChannel" in self && (OT = new BroadcastChannel("[Firebase] FID Change"), OT.onmessage = TT => {
        JT(TT.data.key, TT.data.fid)
      }), OT
    }

    function ZT() {
      0 === nT.size && OT && (OT.close(), OT = null)
    }
    const IT = "firebase-installations-store";
    let tT = null;

    function QT() {
      return tT || (tT = function(TT, wT) {
        let {
          blocked: NT,
          upgrade: dT,
          blocking: yT,
          terminated: rT
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xT = indexedDB.open(TT, wT),
          YT = ST(xT);
        return dT && xT.addEventListener("upgradeneeded", (TT => {
          dT(ST(xT.result), TT.oldVersion, TT.newVersion, ST(xT.transaction))
        })), NT && xT.addEventListener("blocked", (() => NT())), YT.then((TT => {
          rT && TT.addEventListener("close", (() => rT())), yT && TT.addEventListener("versionchange", (() => yT()))
        })).catch((() => {})), YT
      }("firebase-installations-database", 1, {
        upgrade: (TT, wT) => {
          if (0 === wT) TT.createObjectStore(IT)
        }
      })), tT
    }
    async function HT(TT, wT) {
      const NT = pT(TT),
        dT = (await QT()).transaction(IT, "readwrite"),
        yT = dT.objectStore(IT),
        rT = await yT.get(NT);
      return await yT.put(wT, NT), await dT.done, rT && rT.fid === wT.fid || vT(TT, wT.fid), wT
    }
    async function Tw(TT) {
      const wT = pT(TT),
        NT = (await QT()).transaction(IT, "readwrite");
      await NT.objectStore(IT).delete(wT), await NT.done
    }
    async function ww(TT, wT) {
      const NT = pT(TT),
        dT = (await QT()).transaction(IT, "readwrite"),
        yT = dT.objectStore(IT),
        rT = await yT.get(NT),
        xT = wT(rT);
      return void 0 === xT ? await yT.delete(NT) : await yT.put(xT, NT), await dT.done, !xT || rT && rT.fid === xT.fid || vT(TT, xT.fid), xT
    }
    async function Nw(TT) {
      let wT;
      const NT = await ww(TT.appConfig, (NT => {
        const dT = function(TT) {
            const wT = TT || {
              fid: aT(),
              registrationStatus: 0
            };
            return rw(wT)
          }(NT),
          yT = function(TT, wT) {
            if (0 === wT.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: wT,
                  registrationPromise: Promise.reject(LT.create("app-offline"))
                }
              }
              const NT = {
                  fid: wT.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                dT = async function(TT, wT) {
                  try {
                    const NT = await async function(TT, wT) {
                      let {
                        appConfig: NT,
                        heartbeatServiceProvider: dT
                      } = TT, {
                        fid: yT
                      } = wT;
                      const rT = iT(NT),
                        xT = jT(NT),
                        YT = dT.getImmediate({
                          optional: !0
                        });
                      if (YT) {
                        const TT = await YT.getHeartbeatsHeader();
                        TT && xT.append("x-firebase-client", TT)
                      }
                      const GT = {
                          fid: yT,
                          authVersion: bT,
                          appId: NT.appId,
                          sdkVersion: lT
                        },
                        oT = {
                          method: "POST",
                          headers: xT,
                          body: JSON.stringify(GT)
                        },
                        VT = await qT((() => fetch(rT, oT)));
                      if (VT.ok) {
                        const TT = await VT.json();
                        return {
                          fid: TT.fid || yT,
                          registrationStatus: 2,
                          refreshToken: TT.refreshToken,
                          authToken: cT(TT.authToken)
                        }
                      }
                      throw await KT("Create Installation", VT)
                    }(TT, wT);
                    return HT(TT.appConfig, NT)
                  } catch (NT) {
                    throw ET(NT) && 409 === NT.customData.serverCode ? await Tw(TT.appConfig) : await HT(TT.appConfig, {
                      fid: wT.fid,
                      registrationStatus: 0
                    }), NT
                  }
                }(TT, NT);
              return {
                installationEntry: NT,
                registrationPromise: dT
              }
            }
            return 1 === wT.registrationStatus ? {
              installationEntry: wT,
              registrationPromise: dw(TT)
            } : {
              installationEntry: wT
            }
          }(TT, dT);
        return wT = yT.registrationPromise, yT.installationEntry
      }));
      return "" === NT.fid ? {
        installationEntry: await wT
      } : {
        installationEntry: NT,
        registrationPromise: wT
      }
    }
    async function dw(TT) {
      let wT = await yw(TT.appConfig);
      for (; 1 === wT.registrationStatus;) await zT(100), wT = await yw(TT.appConfig);
      if (0 === wT.registrationStatus) {
        const {
          installationEntry: wT,
          registrationPromise: NT
        } = await Nw(TT);
        return NT || wT
      }
      return wT
    }

    function yw(TT) {
      return ww(TT, (TT => {
        if (!TT) throw LT.create("installation-not-found");
        return rw(TT)
      }))
    }

    function rw(TT) {
      return 1 === (wT = TT).registrationStatus && wT.registrationTime + UT < Date.now() ? {
        fid: TT.fid,
        registrationStatus: 0
      } : TT;
      var wT
    }
    async function xw(TT, wT) {
      let {
        appConfig: NT,
        heartbeatServiceProvider: dT
      } = TT;
      const yT = function(TT, wT) {
          let {
            fid: NT
          } = wT;
          return `${iT(TT)}/${NT}/authTokens:generate`
        }(NT, wT),
        rT = PT(NT, wT),
        xT = dT.getImmediate({
          optional: !0
        });
      if (xT) {
        const TT = await xT.getHeartbeatsHeader();
        TT && rT.append("x-firebase-client", TT)
      }
      const YT = {
          installation: {
            sdkVersion: lT,
            appId: NT.appId
          }
        },
        GT = {
          method: "POST",
          headers: rT,
          body: JSON.stringify(YT)
        },
        oT = await qT((() => fetch(yT, GT)));
      if (oT.ok) {
        return cT(await oT.json())
      }
      throw await KT("Generate Auth Token", oT)
    }
    async function Yw(TT) {
      let wT, NT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const dT = await ww(TT.appConfig, (dT => {
        if (!ow(dT)) throw LT.create("not-registered");
        const yT = dT.authToken;
        if (!NT && function(TT) {
            return 2 === TT.requestStatus && ! function(TT) {
              const wT = Date.now();
              return wT < TT.creationTime || TT.creationTime + TT.expiresIn < wT + gT
            }(TT)
          }(yT)) return dT;
        if (1 === yT.requestStatus) return wT = async function(TT, wT) {
          let NT = await Gw(TT.appConfig);
          for (; 1 === NT.authToken.requestStatus;) await zT(100), NT = await Gw(TT.appConfig);
          const dT = NT.authToken;
          return 0 === dT.requestStatus ? Yw(TT, wT) : dT
        }(TT, NT), dT;
        {
          if (!navigator.onLine) throw LT.create("app-offline");
          const NT = function(TT) {
            const wT = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, TT), {
              authToken: wT
            })
          }(dT);
          return wT = async function(TT, wT) {
            try {
              const NT = await xw(TT, wT),
                dT = Object.assign(Object.assign({}, wT), {
                  authToken: NT
                });
              return await HT(TT.appConfig, dT), NT
            } catch (NT) {
              if (!ET(NT) || 401 !== NT.customData.serverCode && 404 !== NT.customData.serverCode) {
                const NT = Object.assign(Object.assign({}, wT), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await HT(TT.appConfig, NT)
              } else await Tw(TT.appConfig);
              throw NT
            }
          }(TT, NT), NT
        }
      }));
      return wT ? await wT : dT.authToken
    }

    function Gw(TT) {
      return ww(TT, (TT => {
        if (!ow(TT)) throw LT.create("not-registered");
        const wT = TT.authToken;
        return 1 === (NT = wT).requestStatus && NT.requestTime + UT < Date.now() ? Object.assign(Object.assign({}, TT), {
          authToken: {
            requestStatus: 0
          }
        }) : TT;
        var NT
      }))
    }

    function ow(TT) {
      return void 0 !== TT && 2 === TT.registrationStatus
    }
    async function Vw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const NT = TT;
      await async function(TT) {
        const {
          registrationPromise: wT
        } = await Nw(TT);
        wT && await wT
      }(NT);
      return (await Yw(NT, wT)).token
    }

    function hw(TT) {
      return LT.create("missing-app-config-values", {
        valueName: TT
      })
    }
    const mw = "installations",
      Ww = TT => {
        const wT = TT.getProvider("app").getImmediate(),
          NT = function(TT) {
            if (!TT || !TT.options) throw hw("App Configuration");
            if (!TT.name) throw hw("App Name");
            const wT = ["projectId", "apiKey", "appId"];
            for (const NT of wT)
              if (!TT.options[NT]) throw hw(NT);
            return {
              appName: TT.name,
              projectId: TT.options.projectId,
              apiKey: TT.options.apiKey,
              appId: TT.options.appId
            }
          }(wT);
        return {
          app: wT,
          appConfig: NT,
          heartbeatServiceProvider: (0, dT.w)(wT, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Bw = TT => {
        const wT = TT.getProvider("app").getImmediate(),
          NT = (0, dT.w)(wT, mw).getImmediate();
        return {
          getId: () => async function(TT) {
            const wT = TT,
              {
                installationEntry: NT,
                registrationPromise: dT
              } = await Nw(wT);
            return dT ? dT.catch(console.error) : Yw(wT).catch(console.error), NT.fid
          }(NT),
          getToken: TT => Vw(NT, TT)
        }
      };
    (0, dT.y)(new xT.i(mw, Ww, "PUBLIC")), (0, dT.y)(new xT.i("installations-internal", Bw, "PRIVATE")), (0, dT.O)(kT, XT), (0, dT.O)(kT, XT, "esm2017");
    const Fw = "analytics",
      Rw = "https://www.googletagmanager.com/gtag/js",
      Sw = new yT.c("@firebase/analytics"),
      Aw = {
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
      Dw = new rT.h("analytics", "Analytics", Aw);

    function Mw(TT) {
      if (!TT.startsWith(Rw)) {
        const wT = Dw.create("invalid-gtag-resource", {
          gtagURL: TT
        });
        return Sw.warn(wT.message), ""
      }
      return TT
    }

    function uw(TT) {
      return Promise.all(TT.map((TT => TT.catch((TT => TT)))))
    }

    function fw(TT, wT) {
      const NT = function(TT, wT) {
          let NT;
          return window.trustedTypes && (NT = window.trustedTypes.createPolicy(TT, wT)), NT
        }("firebase-js-sdk-policy", {
          createScriptURL: Mw
        }),
        dT = document.createElement("script"),
        yT = `${Rw}?l=${TT}&id=${wT}`;
      dT.src = NT ? null === NT || void 0 === NT ? void 0 : NT.createScriptURL(yT) : yT, dT.async = !0, document.head.appendChild(dT)
    }

    function kw(TT, wT, NT, dT) {
      return async function(yT) {
        try {
          for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
          if ("event" === yT) {
            const [dT, yT] = xT;
            await async function(TT, wT, NT, dT, yT) {
              try {
                let rT = [];
                if (yT && yT.send_to) {
                  let TT = yT.send_to;
                  Array.isArray(TT) || (TT = [TT]);
                  const dT = await uw(NT);
                  for (const NT of TT) {
                    const TT = dT.find((TT => TT.measurementId === NT)),
                      yT = TT && wT[TT.appId];
                    if (!yT) {
                      rT = [];
                      break
                    }
                    rT.push(yT)
                  }
                }
                0 === rT.length && (rT = Object.values(wT)), await Promise.all(rT), TT("event", dT, yT || {})
              } catch (rT) {
                Sw.error(rT)
              }
            }(TT, wT, NT, dT, yT)
          } else if ("config" === yT) {
            const [yT, rT] = xT;
            await async function(TT, wT, NT, dT, yT, rT) {
              const xT = dT[yT];
              try {
                if (xT) await wT[xT];
                else {
                  const TT = (await uw(NT)).find((TT => TT.measurementId === yT));
                  TT && await wT[TT.appId]
                }
              } catch (YT) {
                Sw.error(YT)
              }
              TT("config", yT, rT)
            }(TT, wT, NT, dT, yT, rT)
          } else if ("consent" === yT) {
            const [wT] = xT;
            TT("consent", "update", wT)
          } else if ("get" === yT) {
            const [wT, NT, dT] = xT;
            TT("get", wT, NT, dT)
          } else if ("set" === yT) {
            const [wT] = xT;
            TT("set", wT)
          } else TT(yT, ...xT)
        } catch (GT) {
          Sw.error(GT)
        }
      }
    }
    const Xw = new class {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = TT, this.intervalMillis = wT
      }
      getThrottleMetadata(TT) {
        return this.throttleMetadata[TT]
      }
      setThrottleMetadata(TT, wT) {
        this.throttleMetadata[TT] = wT
      }
      deleteThrottleMetadata(TT) {
        delete this.throttleMetadata[TT]
      }
    };

    function Uw(TT) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": TT
      })
    }
    async function lw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xw,
        NT = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: dT,
        apiKey: yT,
        measurementId: rT
      } = TT.options;
      if (!dT) throw Dw.create("no-app-id");
      if (!yT) {
        if (rT) return {
          measurementId: rT,
          appId: dT
        };
        throw Dw.create("no-api-key")
      }
      const xT = wT.getThrottleMetadata(dT) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        YT = new gw;
      return setTimeout((async () => {
        YT.abort()
      }), void 0 !== NT ? NT : 6e4), bw({
        appId: dT,
        apiKey: yT,
        measurementId: rT
      }, xT, YT, wT)
    }
    async function bw(TT, wT, NT) {
      let {
        throttleEndTimeMillis: dT,
        backoffCount: yT
      } = wT, xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xw;
      var YT;
      const {
        appId: GT,
        measurementId: oT
      } = TT;
      try {
        await
        function(TT, wT) {
          return new Promise(((NT, dT) => {
            const yT = Math.max(wT - Date.now(), 0),
              rT = setTimeout(NT, yT);
            TT.addEventListener((() => {
              clearTimeout(rT), dT(Dw.create("fetch-throttle", {
                throttleEndTimeMillis: wT
              }))
            }))
          }))
        }(NT, dT)
      } catch (VT) {
        if (oT) return Sw.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oT} provided in the "measurementId" field in the local Firebase config. [${null===VT||void 0===VT?void 0:VT.message}]`), {
          appId: GT,
          measurementId: oT
        };
        throw VT
      }
      try {
        const wT = await async function(TT) {
          var wT;
          const {
            appId: NT,
            apiKey: dT
          } = TT, yT = {
            method: "GET",
            headers: Uw(dT)
          }, rT = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", NT), xT = await fetch(rT, yT);
          if (200 !== xT.status && 304 !== xT.status) {
            let TT = "";
            try {
              const NT = await xT.json();
              (null === (wT = NT.error) || void 0 === wT ? void 0 : wT.message) && (TT = NT.error.message)
            } catch (YT) {}
            throw Dw.create("config-fetch-failed", {
              httpStatus: xT.status,
              responseMessage: TT
            })
          }
          return xT.json()
        }(TT);
        return xT.deleteThrottleMetadata(GT), wT
      } catch (VT) {
        const wT = VT;
        if (! function(TT) {
            if (!(TT instanceof rT.i) || !TT.customData) return !1;
            const wT = Number(TT.customData.httpStatus);
            return 429 === wT || 500 === wT || 503 === wT || 504 === wT
          }(wT)) {
          if (xT.deleteThrottleMetadata(GT), oT) return Sw.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oT} provided in the "measurementId" field in the local Firebase config. [${null===wT||void 0===wT?void 0:wT.message}]`), {
            appId: GT,
            measurementId: oT
          };
          throw VT
        }
        const dT = 503 === Number(null === (YT = null === wT || void 0 === wT ? void 0 : wT.customData) || void 0 === YT ? void 0 : YT.httpStatus) ? (0, rT.t)(yT, xT.intervalMillis, 30) : (0, rT.t)(yT, xT.intervalMillis),
          hT = {
            throttleEndTimeMillis: Date.now() + dT,
            backoffCount: yT + 1
          };
        return xT.setThrottleMetadata(GT, hT), Sw.debug(`Calling attemptFetch again in ${dT} millis`), bw(TT, hT, NT, xT)
      }
    }
    class gw {
      constructor() {
        this.listeners = []
      }
      addEventListener(TT) {
        this.listeners.push(TT)
      }
      abort() {
        this.listeners.forEach((TT => TT()))
      }
    }
    let ew, Lw;

    function Ew(TT) {
      Lw = TT
    }

    function iw(TT) {
      ew = TT
    }
    async function Kw(TT, wT, NT, dT, yT, xT, YT) {
      var GT;
      const oT = lw(TT);
      oT.then((wT => {
        NT[wT.measurementId] = wT.appId, TT.options.measurementId && wT.measurementId !== TT.options.measurementId && Sw.warn(`The measurement ID in the local Firebase config (${TT.options.measurementId}) does not match the measurement ID fetched from the server (${wT.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((TT => Sw.error(TT))), wT.push(oT);
      const VT = async function() {
        if (!(0, rT.X)()) return Sw.warn(Dw.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, rT.db)()
        } catch (TT) {
          return Sw.warn(Dw.create("indexeddb-unavailable", {
            errorInfo: null === TT || void 0 === TT ? void 0 : TT.toString()
          }).message), !1
        }
        return !0
      }().then((TT => TT ? dT.getId() : void 0)), [hT, mT] = await Promise.all([oT, VT]);
      (function(TT) {
        const wT = window.document.getElementsByTagName("script");
        for (const NT of Object.values(wT))
          if (NT.src && NT.src.includes(Rw) && NT.src.includes(TT)) return NT;
        return null
      })(xT) || fw(xT, hT.measurementId), Lw && (yT("consent", "default", Lw), Ew(void 0)), yT("js", new Date);
      const WT = null !== (GT = null === YT || void 0 === YT ? void 0 : YT.config) && void 0 !== GT ? GT : {};
      return WT.origin = "firebase", WT.update = !0, null != mT && (WT.firebase_id = mT), yT("config", hT.measurementId, WT), ew && (yT("set", ew), iw(void 0)), hT.measurementId
    }
    class jw {
      constructor(TT) {
        this.app = TT
      }
      _delete() {
        return delete Pw[this.app.options.appId], Promise.resolve()
      }
    }
    let Pw = {},
      qw = [];
    const zw = {};
    let sw, aw, pw = "dataLayer",
      nw = "gtag",
      vw = !1;

    function Jw(TT) {
      if (vw) throw Dw.create("already-initialized");
      TT.dataLayerName && (pw = TT.dataLayerName), TT.gtagName && (nw = TT.gtagName)
    }

    function Ow(TT, wT, NT) {
      ! function() {
        const TT = [];
        if ((0, rT.Q)() && TT.push("This is a browser extension environment."), (0, rT.m)() || TT.push("Cookies are not available."), TT.length > 0) {
          const wT = TT.map(((TT, wT) => `(${wT+1}) ${TT}`)).join(" "),
            NT = Dw.create("invalid-analytics-context", {
              errorInfo: wT
            });
          Sw.warn(NT.message)
        }
      }();
      const dT = TT.options.appId;
      if (!dT) throw Dw.create("no-app-id");
      if (!TT.options.apiKey) {
        if (!TT.options.measurementId) throw Dw.create("no-api-key");
        Sw.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${TT.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Pw[dT]) throw Dw.create("already-exists", {
        id: dT
      });
      if (!vw) {
        ! function(TT) {
          let wT = [];
          Array.isArray(window[TT]) ? wT = window[TT] : window[TT] = wT
        }(pw);
        const {
          wrappedGtag: TT,
          gtagCore: wT
        } = function(TT, wT, NT, dT, yT) {
          let rT = function() {
            for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
            window[dT].push(arguments)
          };
          return window[yT] && "function" === typeof window[yT] && (rT = window[yT]), window[yT] = kw(rT, TT, wT, NT), {
            gtagCore: rT,
            wrappedGtag: window[yT]
          }
        }(Pw, qw, zw, pw, nw);
        aw = TT, sw = wT, vw = !0
      }
      Pw[dT] = Kw(TT, qw, zw, wT, sw, pw, NT);
      return new jw(TT)
    }

    function Cw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.G)();
      TT = (0, rT.J)(TT);
      const wT = (0, dT.w)(TT, Fw);
      return wT.isInitialized() ? wT.getImmediate() : Zw(TT)
    }

    function Zw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const NT = (0, dT.w)(TT, Fw);
      if (NT.isInitialized()) {
        const TT = NT.getImmediate();
        if ((0, rT.z)(wT, NT.getOptions())) return TT;
        throw Dw.create("already-initialized")
      }
      return NT.initialize({
        options: wT
      })
    }
    async function Iw() {
      if ((0, rT.Q)()) return !1;
      if (!(0, rT.m)()) return !1;
      if (!(0, rT.X)()) return !1;
      try {
        return await (0, rT.db)()
      } catch (TT) {
        return !1
      }
    }

    function tw(TT, wT, NT) {
      TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
        if (dT && dT.global) return TT("set", {
          screen_name: NT
        }), Promise.resolve();
        TT("config", await wT, {
          update: !0,
          screen_name: NT
        })
      }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
    }
    async function Qw(TT) {
      return TT = (0, rT.J)(TT), async function(TT, wT) {
        const NT = await wT;
        return new Promise(((wT, dT) => {
          TT("get", NT, "client_id", (TT => {
            TT || dT(Dw.create("no-client-id")), wT(TT)
          }))
        }))
      }(aw, Pw[TT.app.options.appId])
    }

    function Hw(TT, wT, NT) {
      TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
        if (dT && dT.global) return TT("set", {
          user_id: NT
        }), Promise.resolve();
        TT("config", await wT, {
          update: !0,
          user_id: NT
        })
      }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
    }

    function TN(TT, wT, NT) {
      TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
        if (dT && dT.global) {
          const wT = {};
          for (const TT of Object.keys(NT)) wT[`user_properties.${TT}`] = NT[TT];
          return TT("set", wT), Promise.resolve()
        }
        TT("config", await wT, {
          update: !0,
          user_properties: NT
        })
      }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
    }

    function wN(TT, wT) {
      TT = (0, rT.J)(TT), async function(TT, wT) {
        const NT = await TT;
        window[`ga-disable-${NT}`] = !wT
      }(Pw[TT.app.options.appId], wT).catch((TT => Sw.error(TT)))
    }

    function NN(TT) {
      aw ? aw("set", TT) : iw(TT)
    }

    function dN(TT, wT, NT, dT) {
      TT = (0, rT.J)(TT), async function(TT, wT, NT, dT, yT) {
        if (yT && yT.global) TT("event", NT, dT);
        else {
          const yT = await wT;
          TT("event", NT, Object.assign(Object.assign({}, dT), {
            send_to: yT
          }))
        }
      }(aw, Pw[TT.app.options.appId], wT, NT, dT).catch((TT => Sw.error(TT)))
    }

    function yN(TT) {
      aw ? aw("consent", "update", TT) : Ew(TT)
    }
    const rN = "@firebase/analytics",
      xN = "0.10.0";
    (0, dT.y)(new xT.i(Fw, ((TT, wT) => {
      let {
        options: NT
      } = wT;
      return Ow(TT.getProvider("app").getImmediate(), TT.getProvider("installations-internal").getImmediate(), NT)
    }), "PUBLIC")), (0, dT.y)(new xT.i("analytics-internal", (function(TT) {
      try {
        const wT = TT.getProvider(Fw).getImmediate();
        return {
          logEvent: (TT, NT, dT) => dN(wT, TT, NT, dT)
        }
      } catch (wT) {
        throw Dw.create("interop-component-reg-failed", {
          reason: wT
        })
      }
    }), "PRIVATE")), (0, dT.O)(rN, xN), (0, dT.O)(rN, xN, "esm2017")
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);