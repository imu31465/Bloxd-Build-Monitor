/*! For license information please see gzjsf9.344.f53d5284.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44603: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      getAnalytics: () => me,
      getGoogleAnalyticsClientId: () => Be,
      initializeAnalytics: () => Oe,
      isSupported: () => ge,
      logEvent: () => XC,
      setAnalyticsCollectionEnabled: () => eC,
      setConsent: () => SC,
      setCurrentScreen: () => Ne,
      setDefaultEventParameters: () => CC,
      setUserId: () => Fe,
      setUserProperties: () => kC,
      settings: () => He
    });
    var Xk = Ck(44582),
      Sk = Ck(44596),
      Tk = Ck(44588),
      wk = Ck(44586);
    let ik, Gk;
    const Vk = new WeakMap,
      Yk = new WeakMap,
      dk = new WeakMap,
      uk = new WeakMap,
      Kk = new WeakMap;
    let Qk = {
      get(kk, ek, Ck) {
        if (kk instanceof IDBTransaction) {
          if ("done" === ek) return Yk.get(kk);
          if ("objectStoreNames" === ek) return kk.objectStoreNames || dk.get(kk);
          if ("store" === ek) return Ck.objectStoreNames[1] ? void 0 : Ck.objectStore(Ck.objectStoreNames[0])
        }
        return xk(kk[ek])
      },
      set: (kk, ek, Ck) => (kk[ek] = Ck, !0),
      has: (kk, ek) => kk instanceof IDBTransaction && ("done" === ek || "store" === ek) || ek in kk
    };

    function Jk(kk) {
      return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Gk || (Gk = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return kk.apply(ck(this), Ck), xk(Vk.get(this))
      } : function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return xk(kk.apply(ck(this), Ck))
      } : function(ek) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
        const Tk = kk.call(ck(this), ek, ...Xk);
        return dk.set(Tk, ek.sort ? ek.sort() : [ek]), xk(Tk)
      }
    }

    function Pk(kk) {
      return "function" === typeof kk ? Jk(kk) : (kk instanceof IDBTransaction && function(kk) {
        if (Yk.has(kk)) return;
        const ek = new Promise(((ek, Ck) => {
          const Xk = () => {
              kk.removeEventListener("complete", Sk), kk.removeEventListener("error", Tk), kk.removeEventListener("abort", Tk)
            },
            Sk = () => {
              ek(), Xk()
            },
            Tk = () => {
              Ck(kk.error || new DOMException("AbortError", "AbortError")), Xk()
            };
          kk.addEventListener("complete", Sk), kk.addEventListener("error", Tk), kk.addEventListener("abort", Tk)
        }));
        Yk.set(kk, ek)
      }(kk), ek = kk, (ik || (ik = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => ek instanceof kk)) ? new Proxy(kk, Qk) : kk);
      var ek
    }

    function xk(kk) {
      if (kk instanceof IDBRequest) return function(kk) {
        const ek = new Promise(((ek, Ck) => {
          const Xk = () => {
              kk.removeEventListener("success", Sk), kk.removeEventListener("error", Tk)
            },
            Sk = () => {
              ek(xk(kk.result)), Xk()
            },
            Tk = () => {
              Ck(kk.error), Xk()
            };
          kk.addEventListener("success", Sk), kk.addEventListener("error", Tk)
        }));
        return ek.then((ek => {
          ek instanceof IDBCursor && Vk.set(ek, kk)
        })).catch((() => {})), Kk.set(ek, kk), ek
      }(kk);
      if (uk.has(kk)) return uk.get(kk);
      const ek = Pk(kk);
      return ek !== kk && (uk.set(kk, ek), Kk.set(ek, kk)), ek
    }
    const ck = kk => Kk.get(kk);
    const Ak = ["get", "getKey", "getAll", "getAllKeys", "count"],
      yk = ["put", "add", "delete", "clear"],
      Uk = new Map;

    function Rk(kk, ek) {
      if (!(kk instanceof IDBDatabase) || ek in kk || "string" !== typeof ek) return;
      if (Uk.get(ek)) return Uk.get(ek);
      const Ck = ek.replace(/FromIndex$/, ""),
        Xk = ek !== Ck,
        Sk = yk.includes(Ck);
      if (!(Ck in (Xk ? IDBIndex : IDBObjectStore).prototype) || !Sk && !Ak.includes(Ck)) return;
      const Tk = async function(kk) {
        const ek = this.transaction(kk, Sk ? "readwrite" : "readonly");
        let Tk = ek.store;
        for (var wk = arguments.length, ik = new Array(wk > 1 ? wk - 1 : 0), Gk = 1; Gk < wk; Gk++) ik[Gk - 1] = arguments[Gk];
        return Xk && (Tk = Tk.index(ik.shift())), (await Promise.all([Tk[Ck](...ik), Sk && ek.done]))[0]
      };
      return Uk.set(ek, Tk), Tk
    }
    Qk = (kk => ({
      ...kk,
      get: (ek, Ck, Xk) => Rk(ek, Ck) || kk.get(ek, Ck, Xk),
      has: (ek, Ck) => !!Rk(ek, Ck) || kk.has(ek, Ck)
    }))(Qk);
    const lk = "@firebase/installations",
      pk = "0.6.4",
      nk = 1e4,
      fk = `w:${pk}`,
      Zk = "FIS_v2",
      ak = 36e5,
      qk = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      bk = new Tk.e("installations", "Installations", qk);

    function rk(kk) {
      return kk instanceof Tk.h && kk.code.includes("request-failed")
    }

    function Mk(kk) {
      let {
        projectId: ek
      } = kk;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ek}/installations`
    }

    function jk(kk) {
      return {
        token: kk.token,
        requestStatus: 2,
        expiresIn: (ek = kk.expiresIn, Number(ek.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ek
    }
    async function Lk(kk, ek) {
      const Ck = (await ek.json()).error;
      return bk.create("request-failed", {
        requestName: kk,
        serverCode: Ck.code,
        serverMessage: Ck.message,
        serverStatus: Ck.status
      })
    }

    function zk(kk) {
      let {
        apiKey: ek
      } = kk;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ek
      })
    }

    function hk(kk, ek) {
      let {
        refreshToken: Ck
      } = ek;
      const Xk = zk(kk);
      return Xk.append("Authorization", function(kk) {
        return `${Zk} ${kk}`
      }(Ck)), Xk
    }
    async function Dk(kk) {
      const ek = await kk();
      return ek.status >= 500 && ek.status < 600 ? kk() : ek
    }

    function Ek(kk) {
      return new Promise((ek => {
        setTimeout(ek, kk)
      }))
    }
    const sk = /^[cdef][\w-]{21}$/;

    function Ik() {
      try {
        const kk = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(kk), kk[0] = 112 + kk[0] % 16;
        const ek = function(kk) {
          const ek = (Ck = kk, btoa(String.fromCharCode(...Ck)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Ck;
          return ek.substr(0, 22)
        }(kk);
        return sk.test(ek) ? ek : ""
      } catch (kk) {
        return ""
      }
    }

    function tk(kk) {
      return `${kk.appName}!${kk.appId}`
    }
    const Wk = new Map;

    function Hk(kk, ek) {
      const Ck = tk(kk);
      vk(Ck, ek),
        function(kk, ek) {
          const Ck = Ok();
          Ck && Ck.postMessage({
            key: kk,
            fid: ek
          });
          gk()
        }(Ck, ek)
    }

    function vk(kk, ek) {
      const Ck = Wk.get(kk);
      if (Ck)
        for (const Xk of Ck) Xk(ek)
    }
    let mk = null;

    function Ok() {
      return !mk && "BroadcastChannel" in self && (mk = new BroadcastChannel("[Firebase] FID Change"), mk.onmessage = kk => {
        vk(kk.data.key, kk.data.fid)
      }), mk
    }

    function gk() {
      0 === Wk.size && mk && (mk.close(), mk = null)
    }
    const Nk = "firebase-installations-store";
    let Bk = null;

    function Fk() {
      return Bk || (Bk = function(kk, ek) {
        let {
          blocked: Ck,
          upgrade: Xk,
          blocking: Sk,
          terminated: Tk
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const wk = indexedDB.open(kk, ek),
          ik = xk(wk);
        return Xk && wk.addEventListener("upgradeneeded", (kk => {
          Xk(xk(wk.result), kk.oldVersion, kk.newVersion, xk(wk.transaction))
        })), Ck && wk.addEventListener("blocked", (() => Ck())), ik.then((kk => {
          Tk && kk.addEventListener("close", (() => Tk())), Sk && kk.addEventListener("versionchange", (() => Sk()))
        })).catch((() => {})), ik
      }("firebase-installations-database", 1, {
        upgrade: (kk, ek) => {
          if (0 === ek) kk.createObjectStore(Nk)
        }
      })), Bk
    }
    async function ke(kk, ek) {
      const Ck = tk(kk),
        Xk = (await Fk()).transaction(Nk, "readwrite"),
        Sk = Xk.objectStore(Nk),
        Tk = await Sk.get(Ck);
      return await Sk.put(ek, Ck), await Xk.done, Tk && Tk.fid === ek.fid || Hk(kk, ek.fid), ek
    }
    async function ee(kk) {
      const ek = tk(kk),
        Ck = (await Fk()).transaction(Nk, "readwrite");
      await Ck.objectStore(Nk).delete(ek), await Ck.done
    }
    async function Ce(kk, ek) {
      const Ck = tk(kk),
        Xk = (await Fk()).transaction(Nk, "readwrite"),
        Sk = Xk.objectStore(Nk),
        Tk = await Sk.get(Ck),
        wk = ek(Tk);
      return void 0 === wk ? await Sk.delete(Ck) : await Sk.put(wk, Ck), await Xk.done, !wk || Tk && Tk.fid === wk.fid || Hk(kk, wk.fid), wk
    }
    async function Xe(kk) {
      let ek;
      const Ck = await Ce(kk.appConfig, (Ck => {
        const Xk = function(kk) {
            const ek = kk || {
              fid: Ik(),
              registrationStatus: 0
            };
            return Te(ek)
          }(Ck),
          Sk = function(kk, ek) {
            if (0 === ek.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ek,
                  registrationPromise: Promise.reject(bk.create("app-offline"))
                }
              }
              const Ck = {
                  fid: ek.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Xk = async function(kk, ek) {
                  try {
                    const Ck = await async function(kk, ek) {
                      let {
                        appConfig: Ck,
                        heartbeatServiceProvider: Xk
                      } = kk, {
                        fid: Sk
                      } = ek;
                      const Tk = Mk(Ck),
                        wk = zk(Ck),
                        ik = Xk.getImmediate({
                          optional: !0
                        });
                      if (ik) {
                        const kk = await ik.getHeartbeatsHeader();
                        kk && wk.append("x-firebase-client", kk)
                      }
                      const Gk = {
                          fid: Sk,
                          authVersion: Zk,
                          appId: Ck.appId,
                          sdkVersion: fk
                        },
                        Vk = {
                          method: "POST",
                          headers: wk,
                          body: JSON.stringify(Gk)
                        },
                        Yk = await Dk((() => fetch(Tk, Vk)));
                      if (Yk.ok) {
                        const kk = await Yk.json();
                        return {
                          fid: kk.fid || Sk,
                          registrationStatus: 2,
                          refreshToken: kk.refreshToken,
                          authToken: jk(kk.authToken)
                        }
                      }
                      throw await Lk("Create Installation", Yk)
                    }(kk, ek);
                    return ke(kk.appConfig, Ck)
                  } catch (Ck) {
                    throw rk(Ck) && 409 === Ck.customData.serverCode ? await ee(kk.appConfig) : await ke(kk.appConfig, {
                      fid: ek.fid,
                      registrationStatus: 0
                    }), Ck
                  }
                }(kk, Ck);
              return {
                installationEntry: Ck,
                registrationPromise: Xk
              }
            }
            return 1 === ek.registrationStatus ? {
              installationEntry: ek,
              registrationPromise: Se(kk)
            } : {
              installationEntry: ek
            }
          }(kk, Xk);
        return ek = Sk.registrationPromise, Sk.installationEntry
      }));
      return "" === Ck.fid ? {
        installationEntry: await ek
      } : {
        installationEntry: Ck,
        registrationPromise: ek
      }
    }
    async function Se(kk) {
      let ek = await oe(kk.appConfig);
      for (; 1 === ek.registrationStatus;) await Ek(100), ek = await oe(kk.appConfig);
      if (0 === ek.registrationStatus) {
        const {
          installationEntry: ek,
          registrationPromise: Ck
        } = await Xe(kk);
        return Ck || ek
      }
      return ek
    }

    function oe(kk) {
      return Ce(kk, (kk => {
        if (!kk) throw bk.create("installation-not-found");
        return Te(kk)
      }))
    }

    function Te(kk) {
      return 1 === (ek = kk).registrationStatus && ek.registrationTime + nk < Date.now() ? {
        fid: kk.fid,
        registrationStatus: 0
      } : kk;
      var ek
    }
    async function we(kk, ek) {
      let {
        appConfig: Ck,
        heartbeatServiceProvider: Xk
      } = kk;
      const Sk = function(kk, ek) {
          let {
            fid: Ck
          } = ek;
          return `${Mk(kk)}/${Ck}/authTokens:generate`
        }(Ck, ek),
        Tk = hk(Ck, ek),
        wk = Xk.getImmediate({
          optional: !0
        });
      if (wk) {
        const kk = await wk.getHeartbeatsHeader();
        kk && Tk.append("x-firebase-client", kk)
      }
      const ik = {
          installation: {
            sdkVersion: fk,
            appId: Ck.appId
          }
        },
        Gk = {
          method: "POST",
          headers: Tk,
          body: JSON.stringify(ik)
        },
        Vk = await Dk((() => fetch(Sk, Gk)));
      if (Vk.ok) {
        return jk(await Vk.json())
      }
      throw await Lk("Generate Auth Token", Vk)
    }
    async function ie(kk) {
      let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Xk = await Ce(kk.appConfig, (Xk => {
        if (!Ve(Xk)) throw bk.create("not-registered");
        const Sk = Xk.authToken;
        if (!Ck && function(kk) {
            return 2 === kk.requestStatus && ! function(kk) {
              const ek = Date.now();
              return ek < kk.creationTime || kk.creationTime + kk.expiresIn < ek + ak
            }(kk)
          }(Sk)) return Xk;
        if (1 === Sk.requestStatus) return ek = async function(kk, ek) {
          let Ck = await Ge(kk.appConfig);
          for (; 1 === Ck.authToken.requestStatus;) await Ek(100), Ck = await Ge(kk.appConfig);
          const Xk = Ck.authToken;
          return 0 === Xk.requestStatus ? ie(kk, ek) : Xk
        }(kk, Ck), Xk;
        {
          if (!navigator.onLine) throw bk.create("app-offline");
          const Ck = function(kk) {
            const ek = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, kk), {
              authToken: ek
            })
          }(Xk);
          return ek = async function(kk, ek) {
            try {
              const Ck = await we(kk, ek),
                Xk = Object.assign(Object.assign({}, ek), {
                  authToken: Ck
                });
              return await ke(kk.appConfig, Xk), Ck
            } catch (Ck) {
              if (!rk(Ck) || 401 !== Ck.customData.serverCode && 404 !== Ck.customData.serverCode) {
                const Ck = Object.assign(Object.assign({}, ek), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await ke(kk.appConfig, Ck)
              } else await ee(kk.appConfig);
              throw Ck
            }
          }(kk, Ck), Ck
        }
      }));
      return ek ? await ek : Xk.authToken
    }

    function Ge(kk) {
      return Ce(kk, (kk => {
        if (!Ve(kk)) throw bk.create("not-registered");
        const ek = kk.authToken;
        return 1 === (Ck = ek).requestStatus && Ck.requestTime + nk < Date.now() ? Object.assign(Object.assign({}, kk), {
          authToken: {
            requestStatus: 0
          }
        }) : kk;
        var Ck
      }))
    }

    function Ve(kk) {
      return void 0 !== kk && 2 === kk.registrationStatus
    }
    async function Ye(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ck = kk;
      await async function(kk) {
        const {
          registrationPromise: ek
        } = await Xe(kk);
        ek && await ek
      }(Ck);
      return (await ie(Ck, ek)).token
    }

    function de(kk) {
      return bk.create("missing-app-config-values", {
        valueName: kk
      })
    }
    const ue = "installations",
      Ke = kk => {
        const ek = kk.getProvider("app").getImmediate(),
          Ck = function(kk) {
            if (!kk || !kk.options) throw de("App Configuration");
            if (!kk.name) throw de("App Name");
            const ek = ["projectId", "apiKey", "appId"];
            for (const Ck of ek)
              if (!kk.options[Ck]) throw de(Ck);
            return {
              appName: kk.name,
              projectId: kk.options.projectId,
              apiKey: kk.options.apiKey,
              appId: kk.options.appId
            }
          }(ek);
        return {
          app: ek,
          appConfig: Ck,
          heartbeatServiceProvider: (0, Xk.D)(ek, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Qe = kk => {
        const ek = kk.getProvider("app").getImmediate(),
          Ck = (0, Xk.D)(ek, ue).getImmediate();
        return {
          getId: () => async function(kk) {
            const ek = kk,
              {
                installationEntry: Ck,
                registrationPromise: Xk
              } = await Xe(ek);
            return Xk ? Xk.catch(console.error) : ie(ek).catch(console.error), Ck.fid
          }(Ck),
          getToken: kk => Ye(Ck, kk)
        }
      };
    (0, Xk.E)(new wk.g(ue, Ke, "PUBLIC")), (0, Xk.E)(new wk.g("installations-internal", Qe, "PRIVATE")), (0, Xk.S)(lk, pk), (0, Xk.S)(lk, pk, "esm2017");
    const Je = "analytics",
      Pe = "https://www.googletagmanager.com/gtag/js",
      xe = new Sk.c("@firebase/analytics"),
      ce = {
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
      Ae = new Tk.e("analytics", "Analytics", ce);

    function ye(kk) {
      if (!kk.startsWith(Pe)) {
        const ek = Ae.create("invalid-gtag-resource", {
          gtagURL: kk
        });
        return xe.warn(ek.message), ""
      }
      return kk
    }

    function Ue(kk) {
      return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
    }

    function Re(kk, ek) {
      const Ck = function(kk, ek) {
          let Ck;
          return window.trustedTypes && (Ck = window.trustedTypes.createPolicy(kk, ek)), Ck
        }("firebase-js-sdk-policy", {
          createScriptURL: ye
        }),
        Xk = document.createElement("script"),
        Sk = `${Pe}?l=${kk}&id=${ek}`;
      Xk.src = Ck ? null === Ck || void 0 === Ck ? void 0 : Ck.createScriptURL(Sk) : Sk, Xk.async = !0, document.head.appendChild(Xk)
    }

    function le(kk, ek, Ck, Xk) {
      return async function(Sk) {
        try {
          for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
          if ("event" === Sk) {
            const [Xk, Sk] = wk;
            await async function(kk, ek, Ck, Xk, Sk) {
              try {
                let Tk = [];
                if (Sk && Sk.send_to) {
                  let kk = Sk.send_to;
                  Array.isArray(kk) || (kk = [kk]);
                  const Xk = await Ue(Ck);
                  for (const Ck of kk) {
                    const kk = Xk.find((kk => kk.measurementId === Ck)),
                      Sk = kk && ek[kk.appId];
                    if (!Sk) {
                      Tk = [];
                      break
                    }
                    Tk.push(Sk)
                  }
                }
                0 === Tk.length && (Tk = Object.values(ek)), await Promise.all(Tk), kk("event", Xk, Sk || {})
              } catch (Tk) {
                xe.error(Tk)
              }
            }(kk, ek, Ck, Xk, Sk)
          } else if ("config" === Sk) {
            const [Sk, Tk] = wk;
            await async function(kk, ek, Ck, Xk, Sk, Tk) {
              const wk = Xk[Sk];
              try {
                if (wk) await ek[wk];
                else {
                  const kk = (await Ue(Ck)).find((kk => kk.measurementId === Sk));
                  kk && await ek[kk.appId]
                }
              } catch (ik) {
                xe.error(ik)
              }
              kk("config", Sk, Tk)
            }(kk, ek, Ck, Xk, Sk, Tk)
          } else if ("consent" === Sk) {
            const [ek] = wk;
            kk("consent", "update", ek)
          } else if ("get" === Sk) {
            const [ek, Ck, Xk] = wk;
            kk("get", ek, Ck, Xk)
          } else if ("set" === Sk) {
            const [ek] = wk;
            kk("set", ek)
          } else kk(Sk, ...wk)
        } catch (Gk) {
          xe.error(Gk)
        }
      }
    }
    const pe = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = kk, this.intervalMillis = ek
      }
      getThrottleMetadata(kk) {
        return this.throttleMetadata[kk]
      }
      setThrottleMetadata(kk, ek) {
        this.throttleMetadata[kk] = ek
      }
      deleteThrottleMetadata(kk) {
        delete this.throttleMetadata[kk]
      }
    };

    function ne(kk) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": kk
      })
    }
    async function fe(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe,
        Ck = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Xk,
        apiKey: Sk,
        measurementId: Tk
      } = kk.options;
      if (!Xk) throw Ae.create("no-app-id");
      if (!Sk) {
        if (Tk) return {
          measurementId: Tk,
          appId: Xk
        };
        throw Ae.create("no-api-key")
      }
      const wk = ek.getThrottleMetadata(Xk) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        ik = new ae;
      return setTimeout((async () => {
        ik.abort()
      }), void 0 !== Ck ? Ck : 6e4), Ze({
        appId: Xk,
        apiKey: Sk,
        measurementId: Tk
      }, wk, ik, ek)
    }
    async function Ze(kk, ek, Ck) {
      let {
        throttleEndTimeMillis: Xk,
        backoffCount: Sk
      } = ek, wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pe;
      var ik;
      const {
        appId: Gk,
        measurementId: Vk
      } = kk;
      try {
        await
        function(kk, ek) {
          return new Promise(((Ck, Xk) => {
            const Sk = Math.max(ek - Date.now(), 0),
              Tk = setTimeout(Ck, Sk);
            kk.addEventListener((() => {
              clearTimeout(Tk), Xk(Ae.create("fetch-throttle", {
                throttleEndTimeMillis: ek
              }))
            }))
          }))
        }(Ck, Xk)
      } catch (Yk) {
        if (Vk) return xe.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Vk} provided in the "measurementId" field in the local Firebase config. [${null===Yk||void 0===Yk?void 0:Yk.message}]`), {
          appId: Gk,
          measurementId: Vk
        };
        throw Yk
      }
      try {
        const ek = await async function(kk) {
          var ek;
          const {
            appId: Ck,
            apiKey: Xk
          } = kk, Sk = {
            method: "GET",
            headers: ne(Xk)
          }, Tk = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ck), wk = await fetch(Tk, Sk);
          if (200 !== wk.status && 304 !== wk.status) {
            let kk = "";
            try {
              const Ck = await wk.json();
              (null === (ek = Ck.error) || void 0 === ek ? void 0 : ek.message) && (kk = Ck.error.message)
            } catch (ik) {}
            throw Ae.create("config-fetch-failed", {
              httpStatus: wk.status,
              responseMessage: kk
            })
          }
          return wk.json()
        }(kk);
        return wk.deleteThrottleMetadata(Gk), ek
      } catch (Yk) {
        const ek = Yk;
        if (! function(kk) {
            if (!(kk instanceof Tk.h) || !kk.customData) return !1;
            const ek = Number(kk.customData.httpStatus);
            return 429 === ek || 500 === ek || 503 === ek || 504 === ek
          }(ek)) {
          if (wk.deleteThrottleMetadata(Gk), Vk) return xe.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Vk} provided in the "measurementId" field in the local Firebase config. [${null===ek||void 0===ek?void 0:ek.message}]`), {
            appId: Gk,
            measurementId: Vk
          };
          throw Yk
        }
        const Xk = 503 === Number(null === (ik = null === ek || void 0 === ek ? void 0 : ek.customData) || void 0 === ik ? void 0 : ik.httpStatus) ? (0, Tk.p)(Sk, wk.intervalMillis, 30) : (0, Tk.p)(Sk, wk.intervalMillis),
          dk = {
            throttleEndTimeMillis: Date.now() + Xk,
            backoffCount: Sk + 1
          };
        return wk.setThrottleMetadata(Gk, dk), xe.debug(`Calling attemptFetch again in ${Xk} millis`), Ze(kk, dk, Ck, wk)
      }
    }
    class ae {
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
    let qe, be;

    function re(kk) {
      be = kk
    }

    function Me(kk) {
      qe = kk
    }
    async function je(kk, ek, Ck, Xk, Sk, wk, ik) {
      var Gk;
      const Vk = fe(kk);
      Vk.then((ek => {
        Ck[ek.measurementId] = ek.appId, kk.options.measurementId && ek.measurementId !== kk.options.measurementId && xe.warn(`The measurement ID in the local Firebase config (${kk.options.measurementId}) does not match the measurement ID fetched from the server (${ek.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((kk => xe.error(kk))), ek.push(Vk);
      const Yk = async function() {
        if (!(0, Tk.O)()) return xe.warn(Ae.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Tk.$)()
        } catch (kk) {
          return xe.warn(Ae.create("indexeddb-unavailable", {
            errorInfo: null === kk || void 0 === kk ? void 0 : kk.toString()
          }).message), !1
        }
        return !0
      }().then((kk => kk ? Xk.getId() : void 0)), [dk, uk] = await Promise.all([Vk, Yk]);
      (function(kk) {
        const ek = window.document.getElementsByTagName("script");
        for (const Ck of Object.values(ek))
          if (Ck.src && Ck.src.includes(Pe) && Ck.src.includes(kk)) return Ck;
        return null
      })(wk) || Re(wk, dk.measurementId), be && (Sk("consent", "default", be), re(void 0)), Sk("js", new Date);
      const Kk = null !== (Gk = null === ik || void 0 === ik ? void 0 : ik.config) && void 0 !== Gk ? Gk : {};
      return Kk.origin = "firebase", Kk.update = !0, null != uk && (Kk.firebase_id = uk), Sk("config", dk.measurementId, Kk), qe && (Sk("set", qe), Me(void 0)), dk.measurementId
    }
    class Le {
      constructor(kk) {
        this.app = kk
      }
      _delete() {
        return delete ze[this.app.options.appId], Promise.resolve()
      }
    }
    let ze = {},
      he = [];
    const De = {};
    let Ee, se, Ie = "dataLayer",
      te = "gtag",
      We = !1;

    function He(kk) {
      if (We) throw Ae.create("already-initialized");
      kk.dataLayerName && (Ie = kk.dataLayerName), kk.gtagName && (te = kk.gtagName)
    }

    function ve(kk, ek, Ck) {
      ! function() {
        const kk = [];
        if ((0, Tk.J)() && kk.push("This is a browser extension environment."), (0, Tk.i)() || kk.push("Cookies are not available."), kk.length > 0) {
          const ek = kk.map(((kk, ek) => `(${ek+1}) ${kk}`)).join(" "),
            Ck = Ae.create("invalid-analytics-context", {
              errorInfo: ek
            });
          xe.warn(Ck.message)
        }
      }();
      const Xk = kk.options.appId;
      if (!Xk) throw Ae.create("no-app-id");
      if (!kk.options.apiKey) {
        if (!kk.options.measurementId) throw Ae.create("no-api-key");
        xe.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${kk.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != ze[Xk]) throw Ae.create("already-exists", {
        id: Xk
      });
      if (!We) {
        ! function(kk) {
          let ek = [];
          Array.isArray(window[kk]) ? ek = window[kk] : window[kk] = ek
        }(Ie);
        const {
          wrappedGtag: kk,
          gtagCore: ek
        } = function(kk, ek, Ck, Xk, Sk) {
          let Tk = function() {
            for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
            window[Xk].push(arguments)
          };
          return window[Sk] && "function" === typeof window[Sk] && (Tk = window[Sk]), window[Sk] = le(Tk, kk, ek, Ck), {
            gtagCore: Tk,
            wrappedGtag: window[Sk]
          }
        }(ze, he, De, Ie, te);
        se = kk, Ee = ek, We = !0
      }
      ze[Xk] = je(kk, he, De, ek, Ee, Ie, Ck);
      return new Le(kk)
    }

    function me() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.M)();
      kk = (0, Tk.E)(kk);
      const ek = (0, Xk.D)(kk, Je);
      return ek.isInitialized() ? ek.getImmediate() : Oe(kk)
    }

    function Oe(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = (0, Xk.D)(kk, Je);
      if (Ck.isInitialized()) {
        const kk = Ck.getImmediate();
        if ((0, Tk.s)(ek, Ck.getOptions())) return kk;
        throw Ae.create("already-initialized")
      }
      return Ck.initialize({
        options: ek
      })
    }
    async function ge() {
      if ((0, Tk.J)()) return !1;
      if (!(0, Tk.i)()) return !1;
      if (!(0, Tk.O)()) return !1;
      try {
        return await (0, Tk.$)()
      } catch (kk) {
        return !1
      }
    }

    function Ne(kk, ek, Ck) {
      kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
        if (Xk && Xk.global) return kk("set", {
          screen_name: Ck
        }), Promise.resolve();
        kk("config", await ek, {
          update: !0,
          screen_name: Ck
        })
      }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
    }
    async function Be(kk) {
      return kk = (0, Tk.E)(kk), async function(kk, ek) {
        const Ck = await ek;
        return new Promise(((ek, Xk) => {
          kk("get", Ck, "client_id", (kk => {
            kk || Xk(Ae.create("no-client-id")), ek(kk)
          }))
        }))
      }(se, ze[kk.app.options.appId])
    }

    function Fe(kk, ek, Ck) {
      kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
        if (Xk && Xk.global) return kk("set", {
          user_id: Ck
        }), Promise.resolve();
        kk("config", await ek, {
          update: !0,
          user_id: Ck
        })
      }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
    }

    function kC(kk, ek, Ck) {
      kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
        if (Xk && Xk.global) {
          const ek = {};
          for (const kk of Object.keys(Ck)) ek[`user_properties.${kk}`] = Ck[kk];
          return kk("set", ek), Promise.resolve()
        }
        kk("config", await ek, {
          update: !0,
          user_properties: Ck
        })
      }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
    }

    function eC(kk, ek) {
      kk = (0, Tk.E)(kk), async function(kk, ek) {
        const Ck = await kk;
        window[`ga-disable-${Ck}`] = !ek
      }(ze[kk.app.options.appId], ek).catch((kk => xe.error(kk)))
    }

    function CC(kk) {
      se ? se("set", kk) : Me(kk)
    }

    function XC(kk, ek, Ck, Xk) {
      kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk, Sk) {
        if (Sk && Sk.global) kk("event", Ck, Xk);
        else {
          const Sk = await ek;
          kk("event", Ck, Object.assign(Object.assign({}, Xk), {
            send_to: Sk
          }))
        }
      }(se, ze[kk.app.options.appId], ek, Ck, Xk).catch((kk => xe.error(kk)))
    }

    function SC(kk) {
      se ? se("consent", "update", kk) : re(kk)
    }
    const oC = "@firebase/analytics",
      TC = "0.10.0";
    (0, Xk.E)(new wk.g(Je, ((kk, ek) => {
      let {
        options: Ck
      } = ek;
      return ve(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), Ck)
    }), "PUBLIC")), (0, Xk.E)(new wk.g("analytics-internal", (function(kk) {
      try {
        const ek = kk.getProvider(Je).getImmediate();
        return {
          logEvent: (kk, Ck, Xk) => XC(ek, kk, Ck, Xk)
        }
      } catch (ek) {
        throw Ae.create("interop-component-reg-failed", {
          reason: ek
        })
      }
    }), "PRIVATE")), (0, Xk.S)(oC, TC), (0, Xk.S)(oC, TC, "esm2017")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);