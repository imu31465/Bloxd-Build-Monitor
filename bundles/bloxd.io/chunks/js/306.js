/*! For license information please see b4ruis.306.380dfbfd.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
  41850: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      getAnalytics: () => gt,
      getGoogleAnalyticsClientId: () => fI,
      initializeAnalytics: () => pt,
      isSupported: () => Ft,
      logEvent: () => LI,
      setAnalyticsCollectionEnabled: () => bI,
      setConsent: () => nI,
      setCurrentScreen: () => Ht,
      setDefaultEventParameters: () => eI,
      setUserId: () => tI,
      setUserProperties: () => II,
      settings: () => Wt
    });
    var bf = If(41823),
      ef = If(41843),
      Lf = If(41835),
      nf = If(41826);
    let Ef, af;
    const df = new WeakMap,
      sf = new WeakMap,
      Df = new WeakMap,
      zf = new WeakMap,
      uf = new WeakMap;
    let Xf = {
      get(ff, tf, If) {
        if (ff instanceof IDBTransaction) {
          if ("done" === tf) return sf.get(ff);
          if ("objectStoreNames" === tf) return ff.objectStoreNames || Df.get(ff);
          if ("store" === tf) return If.objectStoreNames[1] ? void 0 : If.objectStore(If.objectStoreNames[0])
        }
        return wf(ff[tf])
      },
      set: (ff, tf, If) => (ff[tf] = If, !0),
      has: (ff, tf) => ff instanceof IDBTransaction && ("done" === tf || "store" === tf) || tf in ff
    };

    function of(ff) {
      return ff !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (af || (af = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ff) ? function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return ff.apply(Uf(this), If), wf(df.get(this))
      } : function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return wf(ff.apply(Uf(this), If))
      } : function(tf) {
        for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
        const Lf = ff.call(Uf(this), tf, ...bf);
        return Df.set(Lf, tf.sort ? tf.sort() : [tf]), wf(Lf)
      }
    }

    function Cf(ff) {
      return "function" === typeof ff ? of(ff) : (ff instanceof IDBTransaction && function(ff) {
        if (sf.has(ff)) return;
        const tf = new Promise(((tf, If) => {
          const bf = () => {
              ff.removeEventListener("complete", ef), ff.removeEventListener("error", Lf), ff.removeEventListener("abort", Lf)
            },
            ef = () => {
              tf(), bf()
            },
            Lf = () => {
              If(ff.error || new DOMException("AbortError", "AbortError")), bf()
            };
          ff.addEventListener("complete", ef), ff.addEventListener("error", Lf), ff.addEventListener("abort", Lf)
        }));
        sf.set(ff, tf)
      }(ff), tf = ff, (Ef || (Ef = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ff => tf instanceof ff)) ? new Proxy(ff, Xf) : ff);
      var tf
    }

    function wf(ff) {
      if (ff instanceof IDBRequest) return function(ff) {
        const tf = new Promise(((tf, If) => {
          const bf = () => {
              ff.removeEventListener("success", ef), ff.removeEventListener("error", Lf)
            },
            ef = () => {
              tf(wf(ff.result)), bf()
            },
            Lf = () => {
              If(ff.error), bf()
            };
          ff.addEventListener("success", ef), ff.addEventListener("error", Lf)
        }));
        return tf.then((tf => {
          tf instanceof IDBCursor && df.set(tf, ff)
        })).catch((() => {})), uf.set(tf, ff), tf
      }(ff);
      if (zf.has(ff)) return zf.get(ff);
      const tf = Cf(ff);
      return tf !== ff && (zf.set(ff, tf), uf.set(tf, ff)), tf
    }
    const Uf = ff => uf.get(ff);
    const Jf = ["get", "getKey", "getAll", "getAllKeys", "count"],
      rf = ["put", "add", "delete", "clear"],
      Tf = new Map;

    function Of(ff, tf) {
      if (!(ff instanceof IDBDatabase) || tf in ff || "string" !== typeof tf) return;
      if (Tf.get(tf)) return Tf.get(tf);
      const If = tf.replace(/FromIndex$/, ""),
        bf = tf !== If,
        ef = rf.includes(If);
      if (!(If in (bf ? IDBIndex : IDBObjectStore).prototype) || !ef && !Jf.includes(If)) return;
      const Lf = async function(ff) {
        const tf = this.transaction(ff, ef ? "readwrite" : "readonly");
        let Lf = tf.store;
        for (var nf = arguments.length, Ef = new Array(nf > 1 ? nf - 1 : 0), af = 1; af < nf; af++) Ef[af - 1] = arguments[af];
        return bf && (Lf = Lf.index(Ef.shift())), (await Promise.all([Lf[If](...Ef), ef && tf.done]))[0]
      };
      return Tf.set(tf, Lf), Lf
    }
    Xf = (ff => ({
      ...ff,
      get: (tf, If, bf) => Of(tf, If) || ff.get(tf, If, bf),
      has: (tf, If) => !!Of(tf, If) || ff.has(tf, If)
    }))(Xf);
    const kf = "@firebase/installations",
      Kf = "0.6.4",
      lf = 1e4,
      Bf = `w:${Kf}`,
      Qf = "FIS_v2",
      Yf = 36e5,
      Af = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Sf = new Lf.f("installations", "Installations", Af);

    function Vf(ff) {
      return ff instanceof Lf.j && ff.code.includes("request-failed")
    }

    function jf(ff) {
      let {
        projectId: tf
      } = ff;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${tf}/installations`
    }

    function Rf(ff) {
      return {
        token: ff.token,
        requestStatus: 2,
        expiresIn: (tf = ff.expiresIn, Number(tf.replace("s", "000"))),
        creationTime: Date.now()
      };
      var tf
    }
    async function Pf(ff, tf) {
      const If = (await tf.json()).error;
      return Sf.create("request-failed", {
        requestName: ff,
        serverCode: If.code,
        serverMessage: If.message,
        serverStatus: If.status
      })
    }

    function yf(ff) {
      let {
        apiKey: tf
      } = ff;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": tf
      })
    }

    function mf(ff, tf) {
      let {
        refreshToken: If
      } = tf;
      const bf = yf(ff);
      return bf.append("Authorization", function(ff) {
        return `${Qf} ${ff}`
      }(If)), bf
    }
    async function hf(ff) {
      const tf = await ff();
      return tf.status >= 500 && tf.status < 600 ? ff() : tf
    }

    function vf(ff) {
      return new Promise((tf => {
        setTimeout(tf, ff)
      }))
    }
    const Nf = /^[cdef][\w-]{21}$/;

    function Gf() {
      try {
        const ff = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ff), ff[0] = 112 + ff[0] % 16;
        const tf = function(ff) {
          const tf = (If = ff, btoa(String.fromCharCode(...If)).replace(/\+/g, "-").replace(/\//g, "_"));
          var If;
          return tf.substr(0, 22)
        }(ff);
        return Nf.test(tf) ? tf : ""
      } catch (ff) {
        return ""
      }
    }

    function Zf(ff) {
      return `${ff.appName}!${ff.appId}`
    }
    const xf = new Map;

    function Mf(ff, tf) {
      const If = Zf(ff);
      Wf(If, tf),
        function(ff, tf) {
          const If = gf();
          If && If.postMessage({
            key: ff,
            fid: tf
          });
          pf()
        }(If, tf)
    }

    function Wf(ff, tf) {
      const If = xf.get(ff);
      if (If)
        for (const bf of If) bf(tf)
    }
    let qf = null;

    function gf() {
      return !qf && "BroadcastChannel" in self && (qf = new BroadcastChannel("[Firebase] FID Change"), qf.onmessage = ff => {
        Wf(ff.data.key, ff.data.fid)
      }), qf
    }

    function pf() {
      0 === xf.size && qf && (qf.close(), qf = null)
    }
    const Ff = "firebase-installations-store";
    let Hf = null;

    function ft() {
      return Hf || (Hf = function(ff, tf) {
        let {
          blocked: If,
          upgrade: bf,
          blocking: ef,
          terminated: Lf
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const nf = indexedDB.open(ff, tf),
          Ef = wf(nf);
        return bf && nf.addEventListener("upgradeneeded", (ff => {
          bf(wf(nf.result), ff.oldVersion, ff.newVersion, wf(nf.transaction))
        })), If && nf.addEventListener("blocked", (() => If())), Ef.then((ff => {
          Lf && ff.addEventListener("close", (() => Lf())), ef && ff.addEventListener("versionchange", (() => ef()))
        })).catch((() => {})), Ef
      }("firebase-installations-database", 1, {
        upgrade: (ff, tf) => {
          if (0 === tf) ff.createObjectStore(Ff)
        }
      })), Hf
    }
    async function tt(ff, tf) {
      const If = Zf(ff),
        bf = (await ft()).transaction(Ff, "readwrite"),
        ef = bf.objectStore(Ff),
        Lf = await ef.get(If);
      return await ef.put(tf, If), await bf.done, Lf && Lf.fid === tf.fid || Mf(ff, tf.fid), tf
    }
    async function It(ff) {
      const tf = Zf(ff),
        If = (await ft()).transaction(Ff, "readwrite");
      await If.objectStore(Ff).delete(tf), await If.done
    }
    async function bt(ff, tf) {
      const If = Zf(ff),
        bf = (await ft()).transaction(Ff, "readwrite"),
        ef = bf.objectStore(Ff),
        Lf = await ef.get(If),
        nf = tf(Lf);
      return void 0 === nf ? await ef.delete(If) : await ef.put(nf, If), await bf.done, !nf || Lf && Lf.fid === nf.fid || Mf(ff, nf.fid), nf
    }
    async function et(ff) {
      let tf;
      const If = await bt(ff.appConfig, (If => {
        const bf = function(ff) {
            const tf = ff || {
              fid: Gf(),
              registrationStatus: 0
            };
            return Et(tf)
          }(If),
          ef = function(ff, tf) {
            if (0 === tf.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: tf,
                  registrationPromise: Promise.reject(Sf.create("app-offline"))
                }
              }
              const If = {
                  fid: tf.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                bf = async function(ff, tf) {
                  try {
                    const If = await async function(ff, tf) {
                      let {
                        appConfig: If,
                        heartbeatServiceProvider: bf
                      } = ff, {
                        fid: ef
                      } = tf;
                      const Lf = jf(If),
                        nf = yf(If),
                        Ef = bf.getImmediate({
                          optional: !0
                        });
                      if (Ef) {
                        const ff = await Ef.getHeartbeatsHeader();
                        ff && nf.append("x-firebase-client", ff)
                      }
                      const af = {
                          fid: ef,
                          authVersion: Qf,
                          appId: If.appId,
                          sdkVersion: Bf
                        },
                        df = {
                          method: "POST",
                          headers: nf,
                          body: JSON.stringify(af)
                        },
                        sf = await hf((() => fetch(Lf, df)));
                      if (sf.ok) {
                        const ff = await sf.json();
                        return {
                          fid: ff.fid || ef,
                          registrationStatus: 2,
                          refreshToken: ff.refreshToken,
                          authToken: Rf(ff.authToken)
                        }
                      }
                      throw await Pf("Create Installation", sf)
                    }(ff, tf);
                    return tt(ff.appConfig, If)
                  } catch (If) {
                    throw Vf(If) && 409 === If.customData.serverCode ? await It(ff.appConfig) : await tt(ff.appConfig, {
                      fid: tf.fid,
                      registrationStatus: 0
                    }), If
                  }
                }(ff, If);
              return {
                installationEntry: If,
                registrationPromise: bf
              }
            }
            return 1 === tf.registrationStatus ? {
              installationEntry: tf,
              registrationPromise: Lt(ff)
            } : {
              installationEntry: tf
            }
          }(ff, bf);
        return tf = ef.registrationPromise, ef.installationEntry
      }));
      return "" === If.fid ? {
        installationEntry: await tf
      } : {
        installationEntry: If,
        registrationPromise: tf
      }
    }
    async function Lt(ff) {
      let tf = await nt(ff.appConfig);
      for (; 1 === tf.registrationStatus;) await vf(100), tf = await nt(ff.appConfig);
      if (0 === tf.registrationStatus) {
        const {
          installationEntry: tf,
          registrationPromise: If
        } = await et(ff);
        return If || tf
      }
      return tf
    }

    function nt(ff) {
      return bt(ff, (ff => {
        if (!ff) throw Sf.create("installation-not-found");
        return Et(ff)
      }))
    }

    function Et(ff) {
      return 1 === (tf = ff).registrationStatus && tf.registrationTime + lf < Date.now() ? {
        fid: ff.fid,
        registrationStatus: 0
      } : ff;
      var tf
    }
    async function dt(ff, tf) {
      let {
        appConfig: If,
        heartbeatServiceProvider: bf
      } = ff;
      const ef = function(ff, tf) {
          let {
            fid: If
          } = tf;
          return `${jf(ff)}/${If}/authTokens:generate`
        }(If, tf),
        Lf = mf(If, tf),
        nf = bf.getImmediate({
          optional: !0
        });
      if (nf) {
        const ff = await nf.getHeartbeatsHeader();
        ff && Lf.append("x-firebase-client", ff)
      }
      const Ef = {
          installation: {
            sdkVersion: Bf,
            appId: If.appId
          }
        },
        af = {
          method: "POST",
          headers: Lf,
          body: JSON.stringify(Ef)
        },
        df = await hf((() => fetch(ef, af)));
      if (df.ok) {
        return Rf(await df.json())
      }
      throw await Pf("Generate Auth Token", df)
    }
    async function ct(ff) {
      let tf, If = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const bf = await bt(ff.appConfig, (bf => {
        if (!Dt(bf)) throw Sf.create("not-registered");
        const ef = bf.authToken;
        if (!If && function(ff) {
            return 2 === ff.requestStatus && ! function(ff) {
              const tf = Date.now();
              return tf < ff.creationTime || ff.creationTime + ff.expiresIn < tf + Yf
            }(ff)
          }(ef)) return bf;
        if (1 === ef.requestStatus) return tf = async function(ff, tf) {
          let If = await st(ff.appConfig);
          for (; 1 === If.authToken.requestStatus;) await vf(100), If = await st(ff.appConfig);
          const bf = If.authToken;
          return 0 === bf.requestStatus ? ct(ff, tf) : bf
        }(ff, If), bf;
        {
          if (!navigator.onLine) throw Sf.create("app-offline");
          const If = function(ff) {
            const tf = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ff), {
              authToken: tf
            })
          }(bf);
          return tf = async function(ff, tf) {
            try {
              const If = await dt(ff, tf),
                bf = Object.assign(Object.assign({}, tf), {
                  authToken: If
                });
              return await tt(ff.appConfig, bf), If
            } catch (If) {
              if (!Vf(If) || 401 !== If.customData.serverCode && 404 !== If.customData.serverCode) {
                const If = Object.assign(Object.assign({}, tf), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await tt(ff.appConfig, If)
              } else await It(ff.appConfig);
              throw If
            }
          }(ff, If), If
        }
      }));
      return tf ? await tf : bf.authToken
    }

    function st(ff) {
      return bt(ff, (ff => {
        if (!Dt(ff)) throw Sf.create("not-registered");
        const tf = ff.authToken;
        return 1 === (If = tf).requestStatus && If.requestTime + lf < Date.now() ? Object.assign(Object.assign({}, ff), {
          authToken: {
            requestStatus: 0
          }
        }) : ff;
        var If
      }))
    }

    function Dt(ff) {
      return void 0 !== ff && 2 === ff.registrationStatus
    }
    async function zt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const If = ff;
      await async function(ff) {
        const {
          registrationPromise: tf
        } = await et(ff);
        tf && await tf
      }(If);
      return (await ct(If, tf)).token
    }

    function ut(ff) {
      return Sf.create("missing-app-config-values", {
        valueName: ff
      })
    }
    const Xt = "installations",
      ot = ff => {
        const tf = ff.getProvider("app").getImmediate(),
          If = function(ff) {
            if (!ff || !ff.options) throw ut("App Configuration");
            if (!ff.name) throw ut("App Name");
            const tf = ["projectId", "apiKey", "appId"];
            for (const If of tf)
              if (!ff.options[If]) throw ut(If);
            return {
              appName: ff.name,
              projectId: ff.options.projectId,
              apiKey: ff.options.apiKey,
              appId: ff.options.appId
            }
          }(tf);
        return {
          app: tf,
          appConfig: If,
          heartbeatServiceProvider: (0, bf.y)(tf, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Ct = ff => {
        const tf = ff.getProvider("app").getImmediate(),
          If = (0, bf.y)(tf, Xt).getImmediate();
        return {
          getId: () => async function(ff) {
            const tf = ff,
              {
                installationEntry: If,
                registrationPromise: bf
              } = await et(tf);
            return bf ? bf.catch(console.error) : ct(tf).catch(console.error), If.fid
          }(If),
          getToken: ff => zt(If, ff)
        }
      };
    (0, bf.C)(new nf.c(Xt, ot, "PUBLIC")), (0, bf.C)(new nf.c("installations-internal", Ct, "PRIVATE")), (0, bf.R)(kf, Kf), (0, bf.R)(kf, Kf, "esm2017");
    const wt = "analytics",
      Ut = "https://www.googletagmanager.com/gtag/js",
      Jt = new ef.g("@firebase/analytics"),
      rt = {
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
      Tt = new Lf.f("analytics", "Analytics", rt);

    function Ot(ff) {
      if (!ff.startsWith(Ut)) {
        const tf = Tt.create("invalid-gtag-resource", {
          gtagURL: ff
        });
        return Jt.warn(tf.message), ""
      }
      return ff
    }

    function kt(ff) {
      return Promise.all(ff.map((ff => ff.catch((ff => ff)))))
    }

    function Kt(ff, tf) {
      const If = function(ff, tf) {
          let If;
          return window.trustedTypes && (If = window.trustedTypes.createPolicy(ff, tf)), If
        }("firebase-js-sdk-policy", {
          createScriptURL: Ot
        }),
        bf = document.createElement("script"),
        ef = `${Ut}?l=${ff}&id=${tf}`;
      bf.src = If ? null === If || void 0 === If ? void 0 : If.createScriptURL(ef) : ef, bf.async = !0, document.head.appendChild(bf)
    }

    function lt(ff, tf, If, bf) {
      return async function(ef) {
        try {
          for (var Lf = arguments.length, nf = new Array(Lf > 1 ? Lf - 1 : 0), Ef = 1; Ef < Lf; Ef++) nf[Ef - 1] = arguments[Ef];
          if ("event" === ef) {
            const [bf, ef] = nf;
            await async function(ff, tf, If, bf, ef) {
              try {
                let Lf = [];
                if (ef && ef.send_to) {
                  let ff = ef.send_to;
                  Array.isArray(ff) || (ff = [ff]);
                  const bf = await kt(If);
                  for (const If of ff) {
                    const ff = bf.find((ff => ff.measurementId === If)),
                      ef = ff && tf[ff.appId];
                    if (!ef) {
                      Lf = [];
                      break
                    }
                    Lf.push(ef)
                  }
                }
                0 === Lf.length && (Lf = Object.values(tf)), await Promise.all(Lf), ff("event", bf, ef || {})
              } catch (Lf) {
                Jt.error(Lf)
              }
            }(ff, tf, If, bf, ef)
          } else if ("config" === ef) {
            const [ef, Lf] = nf;
            await async function(ff, tf, If, bf, ef, Lf) {
              const nf = bf[ef];
              try {
                if (nf) await tf[nf];
                else {
                  const ff = (await kt(If)).find((ff => ff.measurementId === ef));
                  ff && await tf[ff.appId]
                }
              } catch (Ef) {
                Jt.error(Ef)
              }
              ff("config", ef, Lf)
            }(ff, tf, If, bf, ef, Lf)
          } else if ("consent" === ef) {
            const [tf] = nf;
            ff("consent", "update", tf)
          } else if ("get" === ef) {
            const [tf, If, bf] = nf;
            ff("get", tf, If, bf)
          } else if ("set" === ef) {
            const [tf] = nf;
            ff("set", tf)
          } else ff(ef, ...nf)
        } catch (af) {
          Jt.error(af)
        }
      }
    }
    const Bt = new class {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ff, this.intervalMillis = tf
      }
      getThrottleMetadata(ff) {
        return this.throttleMetadata[ff]
      }
      setThrottleMetadata(ff, tf) {
        this.throttleMetadata[ff] = tf
      }
      deleteThrottleMetadata(ff) {
        delete this.throttleMetadata[ff]
      }
    };

    function Qt(ff) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ff
      })
    }
    async function Yt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bt,
        If = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: bf,
        apiKey: ef,
        measurementId: Lf
      } = ff.options;
      if (!bf) throw Tt.create("no-app-id");
      if (!ef) {
        if (Lf) return {
          measurementId: Lf,
          appId: bf
        };
        throw Tt.create("no-api-key")
      }
      const nf = tf.getThrottleMetadata(bf) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Ef = new St;
      return setTimeout((async () => {
        Ef.abort()
      }), void 0 !== If ? If : 6e4), At({
        appId: bf,
        apiKey: ef,
        measurementId: Lf
      }, nf, Ef, tf)
    }
    async function At(ff, tf, If) {
      let {
        throttleEndTimeMillis: bf,
        backoffCount: ef
      } = tf, nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bt;
      var Ef;
      const {
        appId: af,
        measurementId: df
      } = ff;
      try {
        await
        function(ff, tf) {
          return new Promise(((If, bf) => {
            const ef = Math.max(tf - Date.now(), 0),
              Lf = setTimeout(If, ef);
            ff.addEventListener((() => {
              clearTimeout(Lf), bf(Tt.create("fetch-throttle", {
                throttleEndTimeMillis: tf
              }))
            }))
          }))
        }(If, bf)
      } catch (sf) {
        if (df) return Jt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${df} provided in the "measurementId" field in the local Firebase config. [${null===sf||void 0===sf?void 0:sf.message}]`), {
          appId: af,
          measurementId: df
        };
        throw sf
      }
      try {
        const tf = await async function(ff) {
          var tf;
          const {
            appId: If,
            apiKey: bf
          } = ff, ef = {
            method: "GET",
            headers: Qt(bf)
          }, Lf = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", If), nf = await fetch(Lf, ef);
          if (200 !== nf.status && 304 !== nf.status) {
            let ff = "";
            try {
              const If = await nf.json();
              (null === (tf = If.error) || void 0 === tf ? void 0 : tf.message) && (ff = If.error.message)
            } catch (Ef) {}
            throw Tt.create("config-fetch-failed", {
              httpStatus: nf.status,
              responseMessage: ff
            })
          }
          return nf.json()
        }(ff);
        return nf.deleteThrottleMetadata(af), tf
      } catch (sf) {
        const tf = sf;
        if (! function(ff) {
            if (!(ff instanceof Lf.j) || !ff.customData) return !1;
            const tf = Number(ff.customData.httpStatus);
            return 429 === tf || 500 === tf || 503 === tf || 504 === tf
          }(tf)) {
          if (nf.deleteThrottleMetadata(af), df) return Jt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${df} provided in the "measurementId" field in the local Firebase config. [${null===tf||void 0===tf?void 0:tf.message}]`), {
            appId: af,
            measurementId: df
          };
          throw sf
        }
        const bf = 503 === Number(null === (Ef = null === tf || void 0 === tf ? void 0 : tf.customData) || void 0 === Ef ? void 0 : Ef.httpStatus) ? (0, Lf.u)(ef, nf.intervalMillis, 30) : (0, Lf.u)(ef, nf.intervalMillis),
          Df = {
            throttleEndTimeMillis: Date.now() + bf,
            backoffCount: ef + 1
          };
        return nf.setThrottleMetadata(af, Df), Jt.debug(`Calling attemptFetch again in ${bf} millis`), At(ff, Df, If, nf)
      }
    }
    class St {
      constructor() {
        this.listeners = []
      }
      addEventListener(ff) {
        this.listeners.push(ff)
      }
      abort() {
        this.listeners.forEach((ff => ff()))
      }
    }
    let Vt, jt;

    function Rt(ff) {
      jt = ff
    }

    function Pt(ff) {
      Vt = ff
    }
    async function yt(ff, tf, If, bf, ef, nf, Ef) {
      var af;
      const df = Yt(ff);
      df.then((tf => {
        If[tf.measurementId] = tf.appId, ff.options.measurementId && tf.measurementId !== ff.options.measurementId && Jt.warn(`The measurement ID in the local Firebase config (${ff.options.measurementId}) does not match the measurement ID fetched from the server (${tf.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ff => Jt.error(ff))), tf.push(df);
      const sf = async function() {
        if (!(0, Lf.R)()) return Jt.warn(Tt.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Lf.$)()
        } catch (ff) {
          return Jt.warn(Tt.create("indexeddb-unavailable", {
            errorInfo: null === ff || void 0 === ff ? void 0 : ff.toString()
          }).message), !1
        }
        return !0
      }().then((ff => ff ? bf.getId() : void 0)), [Df, zf] = await Promise.all([df, sf]);
      (function(ff) {
        const tf = window.document.getElementsByTagName("script");
        for (const If of Object.values(tf))
          if (If.src && If.src.includes(Ut) && If.src.includes(ff)) return If;
        return null
      })(nf) || Kt(nf, Df.measurementId), jt && (ef("consent", "default", jt), Rt(void 0)), ef("js", new Date);
      const uf = null !== (af = null === Ef || void 0 === Ef ? void 0 : Ef.config) && void 0 !== af ? af : {};
      return uf.origin = "firebase", uf.update = !0, null != zf && (uf.firebase_id = zf), ef("config", Df.measurementId, uf), Vt && (ef("set", Vt), Pt(void 0)), Df.measurementId
    }
    class mt {
      constructor(ff) {
        this.app = ff
      }
      _delete() {
        return delete ht[this.app.options.appId], Promise.resolve()
      }
    }
    let ht = {},
      vt = [];
    const Nt = {};
    let Gt, Zt, xt = "dataLayer",
      it = "gtag",
      Mt = !1;

    function Wt(ff) {
      if (Mt) throw Tt.create("already-initialized");
      ff.dataLayerName && (xt = ff.dataLayerName), ff.gtagName && (it = ff.gtagName)
    }

    function qt(ff, tf, If) {
      ! function() {
        const ff = [];
        if ((0, Lf.K)() && ff.push("This is a browser extension environment."), (0, Lf.k)() || ff.push("Cookies are not available."), ff.length > 0) {
          const tf = ff.map(((ff, tf) => `(${tf+1}) ${ff}`)).join(" "),
            If = Tt.create("invalid-analytics-context", {
              errorInfo: tf
            });
          Jt.warn(If.message)
        }
      }();
      const bf = ff.options.appId;
      if (!bf) throw Tt.create("no-app-id");
      if (!ff.options.apiKey) {
        if (!ff.options.measurementId) throw Tt.create("no-api-key");
        Jt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ff.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != ht[bf]) throw Tt.create("already-exists", {
        id: bf
      });
      if (!Mt) {
        ! function(ff) {
          let tf = [];
          Array.isArray(window[ff]) ? tf = window[ff] : window[ff] = tf
        }(xt);
        const {
          wrappedGtag: ff,
          gtagCore: tf
        } = function(ff, tf, If, bf, ef) {
          let Lf = function() {
            for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
            window[bf].push(arguments)
          };
          return window[ef] && "function" === typeof window[ef] && (Lf = window[ef]), window[ef] = lt(Lf, ff, tf, If), {
            gtagCore: Lf,
            wrappedGtag: window[ef]
          }
        }(ht, vt, Nt, xt, it);
        Zt = ff, Gt = tf, Mt = !0
      }
      ht[bf] = yt(ff, vt, Nt, tf, Gt, xt, If);
      return new mt(ff)
    }

    function gt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, bf.M)();
      ff = (0, Lf.I)(ff);
      const tf = (0, bf.y)(ff, wt);
      return tf.isInitialized() ? tf.getImmediate() : pt(ff)
    }

    function pt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const If = (0, bf.y)(ff, wt);
      if (If.isInitialized()) {
        const ff = If.getImmediate();
        if ((0, Lf.w)(tf, If.getOptions())) return ff;
        throw Tt.create("already-initialized")
      }
      return If.initialize({
        options: tf
      })
    }
    async function Ft() {
      if ((0, Lf.K)()) return !1;
      if (!(0, Lf.k)()) return !1;
      if (!(0, Lf.R)()) return !1;
      try {
        return await (0, Lf.$)()
      } catch (ff) {
        return !1
      }
    }

    function Ht(ff, tf, If) {
      ff = (0, Lf.I)(ff), async function(ff, tf, If, bf) {
        if (bf && bf.global) return ff("set", {
          screen_name: If
        }), Promise.resolve();
        ff("config", await tf, {
          update: !0,
          screen_name: If
        })
      }(Zt, ht[ff.app.options.appId], tf, If).catch((ff => Jt.error(ff)))
    }
    async function fI(ff) {
      return ff = (0, Lf.I)(ff), async function(ff, tf) {
        const If = await tf;
        return new Promise(((tf, bf) => {
          ff("get", If, "client_id", (ff => {
            ff || bf(Tt.create("no-client-id")), tf(ff)
          }))
        }))
      }(Zt, ht[ff.app.options.appId])
    }

    function tI(ff, tf, If) {
      ff = (0, Lf.I)(ff), async function(ff, tf, If, bf) {
        if (bf && bf.global) return ff("set", {
          user_id: If
        }), Promise.resolve();
        ff("config", await tf, {
          update: !0,
          user_id: If
        })
      }(Zt, ht[ff.app.options.appId], tf, If).catch((ff => Jt.error(ff)))
    }

    function II(ff, tf, If) {
      ff = (0, Lf.I)(ff), async function(ff, tf, If, bf) {
        if (bf && bf.global) {
          const tf = {};
          for (const ff of Object.keys(If)) tf[`user_properties.${ff}`] = If[ff];
          return ff("set", tf), Promise.resolve()
        }
        ff("config", await tf, {
          update: !0,
          user_properties: If
        })
      }(Zt, ht[ff.app.options.appId], tf, If).catch((ff => Jt.error(ff)))
    }

    function bI(ff, tf) {
      ff = (0, Lf.I)(ff), async function(ff, tf) {
        const If = await ff;
        window[`ga-disable-${If}`] = !tf
      }(ht[ff.app.options.appId], tf).catch((ff => Jt.error(ff)))
    }

    function eI(ff) {
      Zt ? Zt("set", ff) : Pt(ff)
    }

    function LI(ff, tf, If, bf) {
      ff = (0, Lf.I)(ff), async function(ff, tf, If, bf, ef) {
        if (ef && ef.global) ff("event", If, bf);
        else {
          const ef = await tf;
          ff("event", If, Object.assign(Object.assign({}, bf), {
            send_to: ef
          }))
        }
      }(Zt, ht[ff.app.options.appId], tf, If, bf).catch((ff => Jt.error(ff)))
    }

    function nI(ff) {
      Zt ? Zt("consent", "update", ff) : Rt(ff)
    }
    const EI = "@firebase/analytics",
      aI = "0.10.0";
    (0, bf.C)(new nf.c(wt, ((ff, tf) => {
      let {
        options: If
      } = tf;
      return qt(ff.getProvider("app").getImmediate(), ff.getProvider("installations-internal").getImmediate(), If)
    }), "PUBLIC")), (0, bf.C)(new nf.c("analytics-internal", (function(ff) {
      try {
        const tf = ff.getProvider(wt).getImmediate();
        return {
          logEvent: (ff, If, bf) => LI(tf, ff, If, bf)
        }
      } catch (tf) {
        throw Tt.create("interop-component-reg-failed", {
          reason: tf
        })
      }
    }), "PRIVATE")), (0, bf.R)(EI, aI), (0, bf.R)(EI, aI, "esm2017")
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);