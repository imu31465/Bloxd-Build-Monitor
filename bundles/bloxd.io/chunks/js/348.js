/*! For license information please see dgk76.348.8bf2ed16.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
  43833: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      getAnalytics: () => hR,
      getGoogleAnalyticsClientId: () => OR,
      initializeAnalytics: () => gR,
      isSupported: () => eR,
      logEvent: () => rj,
      setAnalyticsCollectionEnabled: () => Rj,
      setConsent: () => Yj,
      setCurrentScreen: () => WR,
      setDefaultEventParameters: () => jj,
      setUserId: () => MR,
      setUserProperties: () => kj,
      settings: () => PR
    });
    var rk = jk(43810),
      Yk = jk(43828),
      Qk = jk(43824),
      wk = jk(43818);
    let Tk, ck;
    const yk = new WeakMap,
      Uk = new WeakMap,
      Ak = new WeakMap,
      Ck = new WeakMap,
      Ek = new WeakMap;
    let Gk = {
      get(kk, Rk, jk) {
        if (kk instanceof IDBTransaction) {
          if ("done" === Rk) return Uk.get(kk);
          if ("objectStoreNames" === Rk) return kk.objectStoreNames || Ak.get(kk);
          if ("store" === Rk) return jk.objectStoreNames[1] ? void 0 : jk.objectStore(jk.objectStoreNames[0])
        }
        return bk(kk[Rk])
      },
      set: (kk, Rk, jk) => (kk[Rk] = jk, !0),
      has: (kk, Rk) => kk instanceof IDBTransaction && ("done" === Rk || "store" === Rk) || Rk in kk
    };

    function Lk(kk) {
      return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ck || (ck = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return kk.apply(Bk(this), jk), bk(yk.get(this))
      } : function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return bk(kk.apply(Bk(this), jk))
      } : function(Rk) {
        for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
        const Qk = kk.call(Bk(this), Rk, ...rk);
        return Ak.set(Qk, Rk.sort ? Rk.sort() : [Rk]), bk(Qk)
      }
    }

    function Dk(kk) {
      return "function" === typeof kk ? Lk(kk) : (kk instanceof IDBTransaction && function(kk) {
        if (Uk.has(kk)) return;
        const Rk = new Promise(((Rk, jk) => {
          const rk = () => {
              kk.removeEventListener("complete", Yk), kk.removeEventListener("error", Qk), kk.removeEventListener("abort", Qk)
            },
            Yk = () => {
              Rk(), rk()
            },
            Qk = () => {
              jk(kk.error || new DOMException("AbortError", "AbortError")), rk()
            };
          kk.addEventListener("complete", Yk), kk.addEventListener("error", Qk), kk.addEventListener("abort", Qk)
        }));
        Uk.set(kk, Rk)
      }(kk), Rk = kk, (Tk || (Tk = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => Rk instanceof kk)) ? new Proxy(kk, Gk) : kk);
      var Rk
    }

    function bk(kk) {
      if (kk instanceof IDBRequest) return function(kk) {
        const Rk = new Promise(((Rk, jk) => {
          const rk = () => {
              kk.removeEventListener("success", Yk), kk.removeEventListener("error", Qk)
            },
            Yk = () => {
              Rk(bk(kk.result)), rk()
            },
            Qk = () => {
              jk(kk.error), rk()
            };
          kk.addEventListener("success", Yk), kk.addEventListener("error", Qk)
        }));
        return Rk.then((Rk => {
          Rk instanceof IDBCursor && yk.set(Rk, kk)
        })).catch((() => {})), Ek.set(Rk, kk), Rk
      }(kk);
      if (Ck.has(kk)) return Ck.get(kk);
      const Rk = Dk(kk);
      return Rk !== kk && (Ck.set(kk, Rk), Ek.set(Rk, kk)), Rk
    }
    const Bk = kk => Ek.get(kk);
    const Ik = ["get", "getKey", "getAll", "getAllKeys", "count"],
      dk = ["put", "add", "delete", "clear"],
      lk = new Map;

    function Sk(kk, Rk) {
      if (!(kk instanceof IDBDatabase) || Rk in kk || "string" !== typeof Rk) return;
      if (lk.get(Rk)) return lk.get(Rk);
      const jk = Rk.replace(/FromIndex$/, ""),
        rk = Rk !== jk,
        Yk = dk.includes(jk);
      if (!(jk in (rk ? IDBIndex : IDBObjectStore).prototype) || !Yk && !Ik.includes(jk)) return;
      const Qk = async function(kk) {
        const Rk = this.transaction(kk, Yk ? "readwrite" : "readonly");
        let Qk = Rk.store;
        for (var wk = arguments.length, Tk = new Array(wk > 1 ? wk - 1 : 0), ck = 1; ck < wk; ck++) Tk[ck - 1] = arguments[ck];
        return rk && (Qk = Qk.index(Tk.shift())), (await Promise.all([Qk[jk](...Tk), Yk && Rk.done]))[0]
      };
      return lk.set(Rk, Qk), Qk
    }
    Gk = (kk => ({
      ...kk,
      get: (Rk, jk, rk) => Sk(Rk, jk) || kk.get(Rk, jk, rk),
      has: (Rk, jk) => !!Sk(Rk, jk) || kk.has(Rk, jk)
    }))(Gk);
    const qk = "@firebase/installations",
      nk = "0.6.4",
      Kk = 1e4,
      ak = `w:${nk}`,
      pk = "FIS_v2",
      zk = 36e5,
      Fk = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Hk = new Qk.f("installations", "Installations", Fk);

    function Zk(kk) {
      return kk instanceof Qk.j && kk.code.includes("request-failed")
    }

    function tk(kk) {
      let {
        projectId: Rk
      } = kk;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Rk}/installations`
    }

    function Xk(kk) {
      return {
        token: kk.token,
        requestStatus: 2,
        expiresIn: (Rk = kk.expiresIn, Number(Rk.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Rk
    }
    async function xk(kk, Rk) {
      const jk = (await Rk.json()).error;
      return Hk.create("request-failed", {
        requestName: kk,
        serverCode: jk.code,
        serverMessage: jk.message,
        serverStatus: jk.status
      })
    }

    function Jk(kk) {
      let {
        apiKey: Rk
      } = kk;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Rk
      })
    }

    function Nk(kk, Rk) {
      let {
        refreshToken: jk
      } = Rk;
      const rk = Jk(kk);
      return rk.append("Authorization", function(kk) {
        return `${pk} ${kk}`
      }(jk)), rk
    }
    async function vk(kk) {
      const Rk = await kk();
      return Rk.status >= 500 && Rk.status < 600 ? kk() : Rk
    }

    function fk(kk) {
      return new Promise((Rk => {
        setTimeout(Rk, kk)
      }))
    }
    const ik = /^[cdef][\w-]{21}$/;

    function Vk() {
      try {
        const kk = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(kk), kk[0] = 112 + kk[0] % 16;
        const Rk = function(kk) {
          const Rk = (jk = kk, btoa(String.fromCharCode(...jk)).replace(/\+/g, "-").replace(/\//g, "_"));
          var jk;
          return Rk.substr(0, 22)
        }(kk);
        return ik.test(Rk) ? Rk : ""
      } catch (kk) {
        return ""
      }
    }

    function sk(kk) {
      return `${kk.appName}!${kk.appId}`
    }
    const uk = new Map;

    function Pk(kk, Rk) {
      const jk = sk(kk);
      mk(jk, Rk),
        function(kk, Rk) {
          const jk = gk();
          jk && jk.postMessage({
            key: kk,
            fid: Rk
          });
          ek()
        }(jk, Rk)
    }

    function mk(kk, Rk) {
      const jk = uk.get(kk);
      if (jk)
        for (const rk of jk) rk(Rk)
    }
    let hk = null;

    function gk() {
      return !hk && "BroadcastChannel" in self && (hk = new BroadcastChannel("[Firebase] FID Change"), hk.onmessage = kk => {
        mk(kk.data.key, kk.data.fid)
      }), hk
    }

    function ek() {
      0 === uk.size && hk && (hk.close(), hk = null)
    }
    const Wk = "firebase-installations-store";
    let Ok = null;

    function Mk() {
      return Ok || (Ok = function(kk, Rk) {
        let {
          blocked: jk,
          upgrade: rk,
          blocking: Yk,
          terminated: Qk
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const wk = indexedDB.open(kk, Rk),
          Tk = bk(wk);
        return rk && wk.addEventListener("upgradeneeded", (kk => {
          rk(bk(wk.result), kk.oldVersion, kk.newVersion, bk(wk.transaction))
        })), jk && wk.addEventListener("blocked", (() => jk())), Tk.then((kk => {
          Qk && kk.addEventListener("close", (() => Qk())), Yk && kk.addEventListener("versionchange", (() => Yk()))
        })).catch((() => {})), Tk
      }("firebase-installations-database", 1, {
        upgrade: (kk, Rk) => {
          if (0 === Rk) kk.createObjectStore(Wk)
        }
      })), Ok
    }
    async function kR(kk, Rk) {
      const jk = sk(kk),
        rk = (await Mk()).transaction(Wk, "readwrite"),
        Yk = rk.objectStore(Wk),
        Qk = await Yk.get(jk);
      return await Yk.put(Rk, jk), await rk.done, Qk && Qk.fid === Rk.fid || Pk(kk, Rk.fid), Rk
    }
    async function RR(kk) {
      const Rk = sk(kk),
        jk = (await Mk()).transaction(Wk, "readwrite");
      await jk.objectStore(Wk).delete(Rk), await jk.done
    }
    async function jR(kk, Rk) {
      const jk = sk(kk),
        rk = (await Mk()).transaction(Wk, "readwrite"),
        Yk = rk.objectStore(Wk),
        Qk = await Yk.get(jk),
        wk = Rk(Qk);
      return void 0 === wk ? await Yk.delete(jk) : await Yk.put(wk, jk), await rk.done, !wk || Qk && Qk.fid === wk.fid || Pk(kk, wk.fid), wk
    }
    async function rR(kk) {
      let Rk;
      const jk = await jR(kk.appConfig, (jk => {
        const rk = function(kk) {
            const Rk = kk || {
              fid: Vk(),
              registrationStatus: 0
            };
            return wR(Rk)
          }(jk),
          Yk = function(kk, Rk) {
            if (0 === Rk.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Rk,
                  registrationPromise: Promise.reject(Hk.create("app-offline"))
                }
              }
              const jk = {
                  fid: Rk.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                rk = async function(kk, Rk) {
                  try {
                    const jk = await async function(kk, Rk) {
                      let {
                        appConfig: jk,
                        heartbeatServiceProvider: rk
                      } = kk, {
                        fid: Yk
                      } = Rk;
                      const Qk = tk(jk),
                        wk = Jk(jk),
                        Tk = rk.getImmediate({
                          optional: !0
                        });
                      if (Tk) {
                        const kk = await Tk.getHeartbeatsHeader();
                        kk && wk.append("x-firebase-client", kk)
                      }
                      const ck = {
                          fid: Yk,
                          authVersion: pk,
                          appId: jk.appId,
                          sdkVersion: ak
                        },
                        yk = {
                          method: "POST",
                          headers: wk,
                          body: JSON.stringify(ck)
                        },
                        Uk = await vk((() => fetch(Qk, yk)));
                      if (Uk.ok) {
                        const kk = await Uk.json();
                        return {
                          fid: kk.fid || Yk,
                          registrationStatus: 2,
                          refreshToken: kk.refreshToken,
                          authToken: Xk(kk.authToken)
                        }
                      }
                      throw await xk("Create Installation", Uk)
                    }(kk, Rk);
                    return kR(kk.appConfig, jk)
                  } catch (jk) {
                    throw Zk(jk) && 409 === jk.customData.serverCode ? await RR(kk.appConfig) : await kR(kk.appConfig, {
                      fid: Rk.fid,
                      registrationStatus: 0
                    }), jk
                  }
                }(kk, jk);
              return {
                installationEntry: jk,
                registrationPromise: rk
              }
            }
            return 1 === Rk.registrationStatus ? {
              installationEntry: Rk,
              registrationPromise: YR(kk)
            } : {
              installationEntry: Rk
            }
          }(kk, rk);
        return Rk = Yk.registrationPromise, Yk.installationEntry
      }));
      return "" === jk.fid ? {
        installationEntry: await Rk
      } : {
        installationEntry: jk,
        registrationPromise: Rk
      }
    }
    async function YR(kk) {
      let Rk = await QR(kk.appConfig);
      for (; 1 === Rk.registrationStatus;) await fk(100), Rk = await QR(kk.appConfig);
      if (0 === Rk.registrationStatus) {
        const {
          installationEntry: Rk,
          registrationPromise: jk
        } = await rR(kk);
        return jk || Rk
      }
      return Rk
    }

    function QR(kk) {
      return jR(kk, (kk => {
        if (!kk) throw Hk.create("installation-not-found");
        return wR(kk)
      }))
    }

    function wR(kk) {
      return 1 === (Rk = kk).registrationStatus && Rk.registrationTime + Kk < Date.now() ? {
        fid: kk.fid,
        registrationStatus: 0
      } : kk;
      var Rk
    }
    async function TR(kk, Rk) {
      let {
        appConfig: jk,
        heartbeatServiceProvider: rk
      } = kk;
      const Yk = function(kk, Rk) {
          let {
            fid: jk
          } = Rk;
          return `${tk(kk)}/${jk}/authTokens:generate`
        }(jk, Rk),
        Qk = Nk(jk, Rk),
        wk = rk.getImmediate({
          optional: !0
        });
      if (wk) {
        const kk = await wk.getHeartbeatsHeader();
        kk && Qk.append("x-firebase-client", kk)
      }
      const Tk = {
          installation: {
            sdkVersion: ak,
            appId: jk.appId
          }
        },
        ck = {
          method: "POST",
          headers: Qk,
          body: JSON.stringify(Tk)
        },
        yk = await vk((() => fetch(Yk, ck)));
      if (yk.ok) {
        return Xk(await yk.json())
      }
      throw await xk("Generate Auth Token", yk)
    }
    async function cR(kk) {
      let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const rk = await jR(kk.appConfig, (rk => {
        if (!UR(rk)) throw Hk.create("not-registered");
        const Yk = rk.authToken;
        if (!jk && function(kk) {
            return 2 === kk.requestStatus && ! function(kk) {
              const Rk = Date.now();
              return Rk < kk.creationTime || kk.creationTime + kk.expiresIn < Rk + zk
            }(kk)
          }(Yk)) return rk;
        if (1 === Yk.requestStatus) return Rk = async function(kk, Rk) {
          let jk = await yR(kk.appConfig);
          for (; 1 === jk.authToken.requestStatus;) await fk(100), jk = await yR(kk.appConfig);
          const rk = jk.authToken;
          return 0 === rk.requestStatus ? cR(kk, Rk) : rk
        }(kk, jk), rk;
        {
          if (!navigator.onLine) throw Hk.create("app-offline");
          const jk = function(kk) {
            const Rk = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, kk), {
              authToken: Rk
            })
          }(rk);
          return Rk = async function(kk, Rk) {
            try {
              const jk = await TR(kk, Rk),
                rk = Object.assign(Object.assign({}, Rk), {
                  authToken: jk
                });
              return await kR(kk.appConfig, rk), jk
            } catch (jk) {
              if (!Zk(jk) || 401 !== jk.customData.serverCode && 404 !== jk.customData.serverCode) {
                const jk = Object.assign(Object.assign({}, Rk), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await kR(kk.appConfig, jk)
              } else await RR(kk.appConfig);
              throw jk
            }
          }(kk, jk), jk
        }
      }));
      return Rk ? await Rk : rk.authToken
    }

    function yR(kk) {
      return jR(kk, (kk => {
        if (!UR(kk)) throw Hk.create("not-registered");
        const Rk = kk.authToken;
        return 1 === (jk = Rk).requestStatus && jk.requestTime + Kk < Date.now() ? Object.assign(Object.assign({}, kk), {
          authToken: {
            requestStatus: 0
          }
        }) : kk;
        var jk
      }))
    }

    function UR(kk) {
      return void 0 !== kk && 2 === kk.registrationStatus
    }
    async function AR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const jk = kk;
      await async function(kk) {
        const {
          registrationPromise: Rk
        } = await rR(kk);
        Rk && await Rk
      }(jk);
      return (await cR(jk, Rk)).token
    }

    function CR(kk) {
      return Hk.create("missing-app-config-values", {
        valueName: kk
      })
    }
    const ER = "installations",
      GR = kk => {
        const Rk = kk.getProvider("app").getImmediate(),
          jk = function(kk) {
            if (!kk || !kk.options) throw CR("App Configuration");
            if (!kk.name) throw CR("App Name");
            const Rk = ["projectId", "apiKey", "appId"];
            for (const jk of Rk)
              if (!kk.options[jk]) throw CR(jk);
            return {
              appName: kk.name,
              projectId: kk.options.projectId,
              apiKey: kk.options.apiKey,
              appId: kk.options.appId
            }
          }(Rk);
        return {
          app: Rk,
          appConfig: jk,
          heartbeatServiceProvider: (0, rk.u)(Rk, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      LR = kk => {
        const Rk = kk.getProvider("app").getImmediate(),
          jk = (0, rk.u)(Rk, ER).getImmediate();
        return {
          getId: () => async function(kk) {
            const Rk = kk,
              {
                installationEntry: jk,
                registrationPromise: rk
              } = await rR(Rk);
            return rk ? rk.catch(console.error) : cR(Rk).catch(console.error), jk.fid
          }(jk),
          getToken: kk => AR(jk, kk)
        }
      };
    (0, rk.w)(new wk.f(ER, GR, "PUBLIC")), (0, rk.w)(new wk.f("installations-internal", LR, "PRIVATE")), (0, rk.T)(qk, nk), (0, rk.T)(qk, nk, "esm2017");
    const DR = "analytics",
      bR = "https://www.googletagmanager.com/gtag/js",
      BR = new Yk.e("@firebase/analytics"),
      IR = {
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
      dR = new Qk.f("analytics", "Analytics", IR);

    function lR(kk) {
      if (!kk.startsWith(bR)) {
        const Rk = dR.create("invalid-gtag-resource", {
          gtagURL: kk
        });
        return BR.warn(Rk.message), ""
      }
      return kk
    }

    function SR(kk) {
      return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
    }

    function qR(kk, Rk) {
      const jk = function(kk, Rk) {
          let jk;
          return window.trustedTypes && (jk = window.trustedTypes.createPolicy(kk, Rk)), jk
        }("firebase-js-sdk-policy", {
          createScriptURL: lR
        }),
        rk = document.createElement("script"),
        Yk = `${bR}?l=${kk}&id=${Rk}`;
      rk.src = jk ? null === jk || void 0 === jk ? void 0 : jk.createScriptURL(Yk) : Yk, rk.async = !0, document.head.appendChild(rk)
    }

    function nR(kk, Rk, jk, rk) {
      return async function(Yk) {
        try {
          for (var Qk = arguments.length, wk = new Array(Qk > 1 ? Qk - 1 : 0), Tk = 1; Tk < Qk; Tk++) wk[Tk - 1] = arguments[Tk];
          if ("event" === Yk) {
            const [rk, Yk] = wk;
            await async function(kk, Rk, jk, rk, Yk) {
              try {
                let Qk = [];
                if (Yk && Yk.send_to) {
                  let kk = Yk.send_to;
                  Array.isArray(kk) || (kk = [kk]);
                  const rk = await SR(jk);
                  for (const jk of kk) {
                    const kk = rk.find((kk => kk.measurementId === jk)),
                      Yk = kk && Rk[kk.appId];
                    if (!Yk) {
                      Qk = [];
                      break
                    }
                    Qk.push(Yk)
                  }
                }
                0 === Qk.length && (Qk = Object.values(Rk)), await Promise.all(Qk), kk("event", rk, Yk || {})
              } catch (Qk) {
                BR.error(Qk)
              }
            }(kk, Rk, jk, rk, Yk)
          } else if ("config" === Yk) {
            const [Yk, Qk] = wk;
            await async function(kk, Rk, jk, rk, Yk, Qk) {
              const wk = rk[Yk];
              try {
                if (wk) await Rk[wk];
                else {
                  const kk = (await SR(jk)).find((kk => kk.measurementId === Yk));
                  kk && await Rk[kk.appId]
                }
              } catch (Tk) {
                BR.error(Tk)
              }
              kk("config", Yk, Qk)
            }(kk, Rk, jk, rk, Yk, Qk)
          } else if ("consent" === Yk) {
            const [Rk] = wk;
            kk("consent", "update", Rk)
          } else if ("get" === Yk) {
            const [Rk, jk, rk] = wk;
            kk("get", Rk, jk, rk)
          } else if ("set" === Yk) {
            const [Rk] = wk;
            kk("set", Rk)
          } else kk(Yk, ...wk)
        } catch (ck) {
          BR.error(ck)
        }
      }
    }
    const KR = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = kk, this.intervalMillis = Rk
      }
      getThrottleMetadata(kk) {
        return this.throttleMetadata[kk]
      }
      setThrottleMetadata(kk, Rk) {
        this.throttleMetadata[kk] = Rk
      }
      deleteThrottleMetadata(kk) {
        delete this.throttleMetadata[kk]
      }
    };

    function aR(kk) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": kk
      })
    }
    async function pR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KR,
        jk = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: rk,
        apiKey: Yk,
        measurementId: Qk
      } = kk.options;
      if (!rk) throw dR.create("no-app-id");
      if (!Yk) {
        if (Qk) return {
          measurementId: Qk,
          appId: rk
        };
        throw dR.create("no-api-key")
      }
      const wk = Rk.getThrottleMetadata(rk) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Tk = new FR;
      return setTimeout((async () => {
        Tk.abort()
      }), void 0 !== jk ? jk : 6e4), zR({
        appId: rk,
        apiKey: Yk,
        measurementId: Qk
      }, wk, Tk, Rk)
    }
    async function zR(kk, Rk, jk) {
      let {
        throttleEndTimeMillis: rk,
        backoffCount: Yk
      } = Rk, wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KR;
      var Tk;
      const {
        appId: ck,
        measurementId: yk
      } = kk;
      try {
        await
        function(kk, Rk) {
          return new Promise(((jk, rk) => {
            const Yk = Math.max(Rk - Date.now(), 0),
              Qk = setTimeout(jk, Yk);
            kk.addEventListener((() => {
              clearTimeout(Qk), rk(dR.create("fetch-throttle", {
                throttleEndTimeMillis: Rk
              }))
            }))
          }))
        }(jk, rk)
      } catch (Uk) {
        if (yk) return BR.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${yk} provided in the "measurementId" field in the local Firebase config. [${null===Uk||void 0===Uk?void 0:Uk.message}]`), {
          appId: ck,
          measurementId: yk
        };
        throw Uk
      }
      try {
        const Rk = await async function(kk) {
          var Rk;
          const {
            appId: jk,
            apiKey: rk
          } = kk, Yk = {
            method: "GET",
            headers: aR(rk)
          }, Qk = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", jk), wk = await fetch(Qk, Yk);
          if (200 !== wk.status && 304 !== wk.status) {
            let kk = "";
            try {
              const jk = await wk.json();
              (null === (Rk = jk.error) || void 0 === Rk ? void 0 : Rk.message) && (kk = jk.error.message)
            } catch (Tk) {}
            throw dR.create("config-fetch-failed", {
              httpStatus: wk.status,
              responseMessage: kk
            })
          }
          return wk.json()
        }(kk);
        return wk.deleteThrottleMetadata(ck), Rk
      } catch (Uk) {
        const Rk = Uk;
        if (! function(kk) {
            if (!(kk instanceof Qk.j) || !kk.customData) return !1;
            const Rk = Number(kk.customData.httpStatus);
            return 429 === Rk || 500 === Rk || 503 === Rk || 504 === Rk
          }(Rk)) {
          if (wk.deleteThrottleMetadata(ck), yk) return BR.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${yk} provided in the "measurementId" field in the local Firebase config. [${null===Rk||void 0===Rk?void 0:Rk.message}]`), {
            appId: ck,
            measurementId: yk
          };
          throw Uk
        }
        const rk = 503 === Number(null === (Tk = null === Rk || void 0 === Rk ? void 0 : Rk.customData) || void 0 === Tk ? void 0 : Tk.httpStatus) ? (0, Qk.q)(Yk, wk.intervalMillis, 30) : (0, Qk.q)(Yk, wk.intervalMillis),
          Ak = {
            throttleEndTimeMillis: Date.now() + rk,
            backoffCount: Yk + 1
          };
        return wk.setThrottleMetadata(ck, Ak), BR.debug(`Calling attemptFetch again in ${rk} millis`), zR(kk, Ak, jk, wk)
      }
    }
    class FR {
      constructor() {
        this.listeners = []
      }
      addEventListener(kk) {
        this.listeners.push(kk)
      }
      abort() {
        this.listeners.forEach((kk => kk()))
      }
    }
    let HR, ZR;

    function oR(kk) {
      ZR = kk
    }

    function tR(kk) {
      HR = kk
    }
    async function XR(kk, Rk, jk, rk, Yk, wk, Tk) {
      var ck;
      const yk = pR(kk);
      yk.then((Rk => {
        jk[Rk.measurementId] = Rk.appId, kk.options.measurementId && Rk.measurementId !== kk.options.measurementId && BR.warn(`The measurement ID in the local Firebase config (${kk.options.measurementId}) does not match the measurement ID fetched from the server (${Rk.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((kk => BR.error(kk))), Rk.push(yk);
      const Uk = async function() {
        if (!(0, Qk.P)()) return BR.warn(dR.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Qk.X)()
        } catch (kk) {
          return BR.warn(dR.create("indexeddb-unavailable", {
            errorInfo: null === kk || void 0 === kk ? void 0 : kk.toString()
          }).message), !1
        }
        return !0
      }().then((kk => kk ? rk.getId() : void 0)), [Ak, Ck] = await Promise.all([yk, Uk]);
      (function(kk) {
        const Rk = window.document.getElementsByTagName("script");
        for (const jk of Object.values(Rk))
          if (jk.src && jk.src.includes(bR) && jk.src.includes(kk)) return jk;
        return null
      })(wk) || qR(wk, Ak.measurementId), ZR && (Yk("consent", "default", ZR), oR(void 0)), Yk("js", new Date);
      const Ek = null !== (ck = null === Tk || void 0 === Tk ? void 0 : Tk.config) && void 0 !== ck ? ck : {};
      return Ek.origin = "firebase", Ek.update = !0, null != Ck && (Ek.firebase_id = Ck), Yk("config", Ak.measurementId, Ek), HR && (Yk("set", HR), tR(void 0)), Ak.measurementId
    }
    class xR {
      constructor(kk) {
        this.app = kk
      }
      _delete() {
        return delete JR[this.app.options.appId], Promise.resolve()
      }
    }
    let JR = {},
      NR = [];
    const vR = {};
    let fR, iR, VR = "dataLayer",
      sR = "gtag",
      uR = !1;

    function PR(kk) {
      if (uR) throw dR.create("already-initialized");
      kk.dataLayerName && (VR = kk.dataLayerName), kk.gtagName && (sR = kk.gtagName)
    }

    function mR(kk, Rk, jk) {
      ! function() {
        const kk = [];
        if ((0, Qk.L)() && kk.push("This is a browser extension environment."), (0, Qk.n)() || kk.push("Cookies are not available."), kk.length > 0) {
          const Rk = kk.map(((kk, Rk) => `(${Rk+1}) ${kk}`)).join(" "),
            jk = dR.create("invalid-analytics-context", {
              errorInfo: Rk
            });
          BR.warn(jk.message)
        }
      }();
      const rk = kk.options.appId;
      if (!rk) throw dR.create("no-app-id");
      if (!kk.options.apiKey) {
        if (!kk.options.measurementId) throw dR.create("no-api-key");
        BR.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${kk.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != JR[rk]) throw dR.create("already-exists", {
        id: rk
      });
      if (!uR) {
        ! function(kk) {
          let Rk = [];
          Array.isArray(window[kk]) ? Rk = window[kk] : window[kk] = Rk
        }(VR);
        const {
          wrappedGtag: kk,
          gtagCore: Rk
        } = function(kk, Rk, jk, rk, Yk) {
          let Qk = function() {
            for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
            window[rk].push(arguments)
          };
          return window[Yk] && "function" === typeof window[Yk] && (Qk = window[Yk]), window[Yk] = nR(Qk, kk, Rk, jk), {
            gtagCore: Qk,
            wrappedGtag: window[Yk]
          }
        }(JR, NR, vR, VR, sR);
        iR = kk, fR = Rk, uR = !0
      }
      JR[rk] = XR(kk, NR, vR, Rk, fR, VR, jk);
      return new xR(kk)
    }

    function hR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.L)();
      kk = (0, Qk.H)(kk);
      const Rk = (0, rk.u)(kk, DR);
      return Rk.isInitialized() ? Rk.getImmediate() : gR(kk)
    }

    function gR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const jk = (0, rk.u)(kk, DR);
      if (jk.isInitialized()) {
        const kk = jk.getImmediate();
        if ((0, Qk.v)(Rk, jk.getOptions())) return kk;
        throw dR.create("already-initialized")
      }
      return jk.initialize({
        options: Rk
      })
    }
    async function eR() {
      if ((0, Qk.L)()) return !1;
      if (!(0, Qk.n)()) return !1;
      if (!(0, Qk.P)()) return !1;
      try {
        return await (0, Qk.X)()
      } catch (kk) {
        return !1
      }
    }

    function WR(kk, Rk, jk) {
      kk = (0, Qk.H)(kk), async function(kk, Rk, jk, rk) {
        if (rk && rk.global) return kk("set", {
          screen_name: jk
        }), Promise.resolve();
        kk("config", await Rk, {
          update: !0,
          screen_name: jk
        })
      }(iR, JR[kk.app.options.appId], Rk, jk).catch((kk => BR.error(kk)))
    }
    async function OR(kk) {
      return kk = (0, Qk.H)(kk), async function(kk, Rk) {
        const jk = await Rk;
        return new Promise(((Rk, rk) => {
          kk("get", jk, "client_id", (kk => {
            kk || rk(dR.create("no-client-id")), Rk(kk)
          }))
        }))
      }(iR, JR[kk.app.options.appId])
    }

    function MR(kk, Rk, jk) {
      kk = (0, Qk.H)(kk), async function(kk, Rk, jk, rk) {
        if (rk && rk.global) return kk("set", {
          user_id: jk
        }), Promise.resolve();
        kk("config", await Rk, {
          update: !0,
          user_id: jk
        })
      }(iR, JR[kk.app.options.appId], Rk, jk).catch((kk => BR.error(kk)))
    }

    function kj(kk, Rk, jk) {
      kk = (0, Qk.H)(kk), async function(kk, Rk, jk, rk) {
        if (rk && rk.global) {
          const Rk = {};
          for (const kk of Object.keys(jk)) Rk[`user_properties.${kk}`] = jk[kk];
          return kk("set", Rk), Promise.resolve()
        }
        kk("config", await Rk, {
          update: !0,
          user_properties: jk
        })
      }(iR, JR[kk.app.options.appId], Rk, jk).catch((kk => BR.error(kk)))
    }

    function Rj(kk, Rk) {
      kk = (0, Qk.H)(kk), async function(kk, Rk) {
        const jk = await kk;
        window[`ga-disable-${jk}`] = !Rk
      }(JR[kk.app.options.appId], Rk).catch((kk => BR.error(kk)))
    }

    function jj(kk) {
      iR ? iR("set", kk) : tR(kk)
    }

    function rj(kk, Rk, jk, rk) {
      kk = (0, Qk.H)(kk), async function(kk, Rk, jk, rk, Yk) {
        if (Yk && Yk.global) kk("event", jk, rk);
        else {
          const Yk = await Rk;
          kk("event", jk, Object.assign(Object.assign({}, rk), {
            send_to: Yk
          }))
        }
      }(iR, JR[kk.app.options.appId], Rk, jk, rk).catch((kk => BR.error(kk)))
    }

    function Yj(kk) {
      iR ? iR("consent", "update", kk) : oR(kk)
    }
    const Qj = "@firebase/analytics",
      wj = "0.10.0";
    (0, rk.w)(new wk.f(DR, ((kk, Rk) => {
      let {
        options: jk
      } = Rk;
      return mR(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), jk)
    }), "PUBLIC")), (0, rk.w)(new wk.f("analytics-internal", (function(kk) {
      try {
        const Rk = kk.getProvider(DR).getImmediate();
        return {
          logEvent: (kk, jk, rk) => rj(Rk, kk, jk, rk)
        }
      } catch (Rk) {
        throw dR.create("interop-component-reg-failed", {
          reason: Rk
        })
      }
    }), "PRIVATE")), (0, rk.T)(Qj, wj), (0, rk.T)(Qj, wj, "esm2017")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);