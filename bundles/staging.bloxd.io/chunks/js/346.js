/*! For license information please see awn0ps.346.6495f20e.chunk.js.LICENSE.txt */
export const id = 346;
export const ids = [346];
export const modules = {
  43641: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      getAnalytics: () => VP,
      getGoogleAnalyticsClientId: () => NP,
      initializeAnalytics: () => rP,
      isSupported: () => IP,
      logEvent: () => FU,
      setAnalyticsCollectionEnabled: () => PU,
      setConsent: () => DU,
      setCurrentScreen: () => XP,
      setDefaultEventParameters: () => UU,
      setUserId: () => bP,
      setUserProperties: () => wU,
      settings: () => TP
    });
    var Fw = Uw(43623),
      Dw = Uw(43634),
      uw = Uw(43630),
      jw = Uw(43626);
    let pw, ow;
    const Lw = new WeakMap,
      Kw = new WeakMap,
      tw = new WeakMap,
      ew = new WeakMap,
      Qw = new WeakMap;
    let hw = {
      get(ww, Pw, Uw) {
        if (ww instanceof IDBTransaction) {
          if ("done" === Pw) return Kw.get(ww);
          if ("objectStoreNames" === Pw) return ww.objectStoreNames || tw.get(ww);
          if ("store" === Pw) return Uw.objectStoreNames[1] ? void 0 : Uw.objectStore(Uw.objectStoreNames[0])
        }
        return gw(ww[Pw])
      },
      set: (ww, Pw, Uw) => (ww[Pw] = Uw, !0),
      has: (ww, Pw) => ww instanceof IDBTransaction && ("done" === Pw || "store" === Pw) || Pw in ww
    };

    function Ew(ww) {
      return ww !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ow || (ow = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ww) ? function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return ww.apply(Ww(this), Uw), gw(Lw.get(this))
      } : function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return gw(ww.apply(Ww(this), Uw))
      } : function(Pw) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 1 ? Uw - 1 : 0), Dw = 1; Dw < Uw; Dw++) Fw[Dw - 1] = arguments[Dw];
        const uw = ww.call(Ww(this), Pw, ...Fw);
        return tw.set(uw, Pw.sort ? Pw.sort() : [Pw]), gw(uw)
      }
    }

    function Zw(ww) {
      return "function" === typeof ww ? Ew(ww) : (ww instanceof IDBTransaction && function(ww) {
        if (Kw.has(ww)) return;
        const Pw = new Promise(((Pw, Uw) => {
          const Fw = () => {
              ww.removeEventListener("complete", Dw), ww.removeEventListener("error", uw), ww.removeEventListener("abort", uw)
            },
            Dw = () => {
              Pw(), Fw()
            },
            uw = () => {
              Uw(ww.error || new DOMException("AbortError", "AbortError")), Fw()
            };
          ww.addEventListener("complete", Dw), ww.addEventListener("error", uw), ww.addEventListener("abort", uw)
        }));
        Kw.set(ww, Pw)
      }(ww), Pw = ww, (pw || (pw = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ww => Pw instanceof ww)) ? new Proxy(ww, hw) : ww);
      var Pw
    }

    function gw(ww) {
      if (ww instanceof IDBRequest) return function(ww) {
        const Pw = new Promise(((Pw, Uw) => {
          const Fw = () => {
              ww.removeEventListener("success", Dw), ww.removeEventListener("error", uw)
            },
            Dw = () => {
              Pw(gw(ww.result)), Fw()
            },
            uw = () => {
              Uw(ww.error), Fw()
            };
          ww.addEventListener("success", Dw), ww.addEventListener("error", uw)
        }));
        return Pw.then((Pw => {
          Pw instanceof IDBCursor && Lw.set(Pw, ww)
        })).catch((() => {})), Qw.set(Pw, ww), Pw
      }(ww);
      if (ew.has(ww)) return ew.get(ww);
      const Pw = Zw(ww);
      return Pw !== ww && (ew.set(ww, Pw), Qw.set(Pw, ww)), Pw
    }
    const Ww = ww => Qw.get(ww);
    const nw = ["get", "getKey", "getAll", "getAllKeys", "count"],
      sw = ["put", "add", "delete", "clear"],
      aw = new Map;

    function Aw(ww, Pw) {
      if (!(ww instanceof IDBDatabase) || Pw in ww || "string" !== typeof Pw) return;
      if (aw.get(Pw)) return aw.get(Pw);
      const Uw = Pw.replace(/FromIndex$/, ""),
        Fw = Pw !== Uw,
        Dw = sw.includes(Uw);
      if (!(Uw in (Fw ? IDBIndex : IDBObjectStore).prototype) || !Dw && !nw.includes(Uw)) return;
      const uw = async function(ww) {
        const Pw = this.transaction(ww, Dw ? "readwrite" : "readonly");
        let uw = Pw.store;
        for (var jw = arguments.length, pw = new Array(jw > 1 ? jw - 1 : 0), ow = 1; ow < jw; ow++) pw[ow - 1] = arguments[ow];
        return Fw && (uw = uw.index(pw.shift())), (await Promise.all([uw[Uw](...pw), Dw && Pw.done]))[0]
      };
      return aw.set(Pw, uw), uw
    }
    hw = (ww => ({
      ...ww,
      get: (Pw, Uw, Fw) => Aw(Pw, Uw) || ww.get(Pw, Uw, Fw),
      has: (Pw, Uw) => !!Aw(Pw, Uw) || ww.has(Pw, Uw)
    }))(hw);
    const lw = "@firebase/installations",
      dw = "0.6.4",
      Hw = 1e4,
      qw = `w:${dw}`,
      Mw = "FIS_v2",
      mw = 36e5,
      fw = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Bw = new uw.f("installations", "Installations", fw);

    function zw(ww) {
      return ww instanceof uw.j && ww.code.includes("request-failed")
    }

    function Yw(ww) {
      let {
        projectId: Pw
      } = ww;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Pw}/installations`
    }

    function Sw(ww) {
      return {
        token: ww.token,
        requestStatus: 2,
        expiresIn: (Pw = ww.expiresIn, Number(Pw.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Pw
    }
    async function iw(ww, Pw) {
      const Uw = (await Pw.json()).error;
      return Bw.create("request-failed", {
        requestName: ww,
        serverCode: Uw.code,
        serverMessage: Uw.message,
        serverStatus: Uw.status
      })
    }

    function kw(ww) {
      let {
        apiKey: Pw
      } = ww;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Pw
      })
    }

    function xw(ww, Pw) {
      let {
        refreshToken: Uw
      } = Pw;
      const Fw = kw(ww);
      return Fw.append("Authorization", function(ww) {
        return `${Mw} ${ww}`
      }(Uw)), Fw
    }
    async function Gw(ww) {
      const Pw = await ww();
      return Pw.status >= 500 && Pw.status < 600 ? ww() : Pw
    }

    function vw(ww) {
      return new Promise((Pw => {
        setTimeout(Pw, ww)
      }))
    }
    const Cw = /^[cdef][\w-]{21}$/;

    function yw() {
      try {
        const ww = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ww), ww[0] = 112 + ww[0] % 16;
        const Pw = function(ww) {
          const Pw = (Uw = ww, btoa(String.fromCharCode(...Uw)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Uw;
          return Pw.substr(0, 22)
        }(ww);
        return Cw.test(Pw) ? Pw : ""
      } catch (ww) {
        return ""
      }
    }

    function Rw(ww) {
      return `${ww.appName}!${ww.appId}`
    }
    const Ow = new Map;

    function Tw(ww, Pw) {
      const Uw = Rw(ww);
      Jw(Uw, Pw),
        function(ww, Pw) {
          const Uw = rw();
          Uw && Uw.postMessage({
            key: ww,
            fid: Pw
          });
          Iw()
        }(Uw, Pw)
    }

    function Jw(ww, Pw) {
      const Uw = Ow.get(ww);
      if (Uw)
        for (const Fw of Uw) Fw(Pw)
    }
    let Vw = null;

    function rw() {
      return !Vw && "BroadcastChannel" in self && (Vw = new BroadcastChannel("[Firebase] FID Change"), Vw.onmessage = ww => {
        Jw(ww.data.key, ww.data.fid)
      }), Vw
    }

    function Iw() {
      0 === Ow.size && Vw && (Vw.close(), Vw = null)
    }
    const Xw = "firebase-installations-store";
    let Nw = null;

    function bw() {
      return Nw || (Nw = function(ww, Pw) {
        let {
          blocked: Uw,
          upgrade: Fw,
          blocking: Dw,
          terminated: uw
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const jw = indexedDB.open(ww, Pw),
          pw = gw(jw);
        return Fw && jw.addEventListener("upgradeneeded", (ww => {
          Fw(gw(jw.result), ww.oldVersion, ww.newVersion, gw(jw.transaction))
        })), Uw && jw.addEventListener("blocked", (() => Uw())), pw.then((ww => {
          uw && ww.addEventListener("close", (() => uw())), Dw && ww.addEventListener("versionchange", (() => Dw()))
        })).catch((() => {})), pw
      }("firebase-installations-database", 1, {
        upgrade: (ww, Pw) => {
          if (0 === Pw) ww.createObjectStore(Xw)
        }
      })), Nw
    }
    async function wP(ww, Pw) {
      const Uw = Rw(ww),
        Fw = (await bw()).transaction(Xw, "readwrite"),
        Dw = Fw.objectStore(Xw),
        uw = await Dw.get(Uw);
      return await Dw.put(Pw, Uw), await Fw.done, uw && uw.fid === Pw.fid || Tw(ww, Pw.fid), Pw
    }
    async function PP(ww) {
      const Pw = Rw(ww),
        Uw = (await bw()).transaction(Xw, "readwrite");
      await Uw.objectStore(Xw).delete(Pw), await Uw.done
    }
    async function UP(ww, Pw) {
      const Uw = Rw(ww),
        Fw = (await bw()).transaction(Xw, "readwrite"),
        Dw = Fw.objectStore(Xw),
        uw = await Dw.get(Uw),
        jw = Pw(uw);
      return void 0 === jw ? await Dw.delete(Uw) : await Dw.put(jw, Uw), await Fw.done, !jw || uw && uw.fid === jw.fid || Tw(ww, jw.fid), jw
    }
    async function FP(ww) {
      let Pw;
      const Uw = await UP(ww.appConfig, (Uw => {
        const Fw = function(ww) {
            const Pw = ww || {
              fid: yw(),
              registrationStatus: 0
            };
            return jP(Pw)
          }(Uw),
          Dw = function(ww, Pw) {
            if (0 === Pw.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Pw,
                  registrationPromise: Promise.reject(Bw.create("app-offline"))
                }
              }
              const Uw = {
                  fid: Pw.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Fw = async function(ww, Pw) {
                  try {
                    const Uw = await async function(ww, Pw) {
                      let {
                        appConfig: Uw,
                        heartbeatServiceProvider: Fw
                      } = ww, {
                        fid: Dw
                      } = Pw;
                      const uw = Yw(Uw),
                        jw = kw(Uw),
                        pw = Fw.getImmediate({
                          optional: !0
                        });
                      if (pw) {
                        const ww = await pw.getHeartbeatsHeader();
                        ww && jw.append("x-firebase-client", ww)
                      }
                      const ow = {
                          fid: Dw,
                          authVersion: Mw,
                          appId: Uw.appId,
                          sdkVersion: qw
                        },
                        Lw = {
                          method: "POST",
                          headers: jw,
                          body: JSON.stringify(ow)
                        },
                        Kw = await Gw((() => fetch(uw, Lw)));
                      if (Kw.ok) {
                        const ww = await Kw.json();
                        return {
                          fid: ww.fid || Dw,
                          registrationStatus: 2,
                          refreshToken: ww.refreshToken,
                          authToken: Sw(ww.authToken)
                        }
                      }
                      throw await iw("Create Installation", Kw)
                    }(ww, Pw);
                    return wP(ww.appConfig, Uw)
                  } catch (Uw) {
                    throw zw(Uw) && 409 === Uw.customData.serverCode ? await PP(ww.appConfig) : await wP(ww.appConfig, {
                      fid: Pw.fid,
                      registrationStatus: 0
                    }), Uw
                  }
                }(ww, Uw);
              return {
                installationEntry: Uw,
                registrationPromise: Fw
              }
            }
            return 1 === Pw.registrationStatus ? {
              installationEntry: Pw,
              registrationPromise: DP(ww)
            } : {
              installationEntry: Pw
            }
          }(ww, Fw);
        return Pw = Dw.registrationPromise, Dw.installationEntry
      }));
      return "" === Uw.fid ? {
        installationEntry: await Pw
      } : {
        installationEntry: Uw,
        registrationPromise: Pw
      }
    }
    async function DP(ww) {
      let Pw = await uP(ww.appConfig);
      for (; 1 === Pw.registrationStatus;) await vw(100), Pw = await uP(ww.appConfig);
      if (0 === Pw.registrationStatus) {
        const {
          installationEntry: Pw,
          registrationPromise: Uw
        } = await FP(ww);
        return Uw || Pw
      }
      return Pw
    }

    function uP(ww) {
      return UP(ww, (ww => {
        if (!ww) throw Bw.create("installation-not-found");
        return jP(ww)
      }))
    }

    function jP(ww) {
      return 1 === (Pw = ww).registrationStatus && Pw.registrationTime + Hw < Date.now() ? {
        fid: ww.fid,
        registrationStatus: 0
      } : ww;
      var Pw
    }
    async function pP(ww, Pw) {
      let {
        appConfig: Uw,
        heartbeatServiceProvider: Fw
      } = ww;
      const Dw = function(ww, Pw) {
          let {
            fid: Uw
          } = Pw;
          return `${Yw(ww)}/${Uw}/authTokens:generate`
        }(Uw, Pw),
        uw = xw(Uw, Pw),
        jw = Fw.getImmediate({
          optional: !0
        });
      if (jw) {
        const ww = await jw.getHeartbeatsHeader();
        ww && uw.append("x-firebase-client", ww)
      }
      const pw = {
          installation: {
            sdkVersion: qw,
            appId: Uw.appId
          }
        },
        ow = {
          method: "POST",
          headers: uw,
          body: JSON.stringify(pw)
        },
        Lw = await Gw((() => fetch(Dw, ow)));
      if (Lw.ok) {
        return Sw(await Lw.json())
      }
      throw await iw("Generate Auth Token", Lw)
    }
    async function oP(ww) {
      let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Fw = await UP(ww.appConfig, (Fw => {
        if (!KP(Fw)) throw Bw.create("not-registered");
        const Dw = Fw.authToken;
        if (!Uw && function(ww) {
            return 2 === ww.requestStatus && ! function(ww) {
              const Pw = Date.now();
              return Pw < ww.creationTime || ww.creationTime + ww.expiresIn < Pw + mw
            }(ww)
          }(Dw)) return Fw;
        if (1 === Dw.requestStatus) return Pw = async function(ww, Pw) {
          let Uw = await LP(ww.appConfig);
          for (; 1 === Uw.authToken.requestStatus;) await vw(100), Uw = await LP(ww.appConfig);
          const Fw = Uw.authToken;
          return 0 === Fw.requestStatus ? oP(ww, Pw) : Fw
        }(ww, Uw), Fw;
        {
          if (!navigator.onLine) throw Bw.create("app-offline");
          const Uw = function(ww) {
            const Pw = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ww), {
              authToken: Pw
            })
          }(Fw);
          return Pw = async function(ww, Pw) {
            try {
              const Uw = await pP(ww, Pw),
                Fw = Object.assign(Object.assign({}, Pw), {
                  authToken: Uw
                });
              return await wP(ww.appConfig, Fw), Uw
            } catch (Uw) {
              if (!zw(Uw) || 401 !== Uw.customData.serverCode && 404 !== Uw.customData.serverCode) {
                const Uw = Object.assign(Object.assign({}, Pw), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await wP(ww.appConfig, Uw)
              } else await PP(ww.appConfig);
              throw Uw
            }
          }(ww, Uw), Uw
        }
      }));
      return Pw ? await Pw : Fw.authToken
    }

    function LP(ww) {
      return UP(ww, (ww => {
        if (!KP(ww)) throw Bw.create("not-registered");
        const Pw = ww.authToken;
        return 1 === (Uw = Pw).requestStatus && Uw.requestTime + Hw < Date.now() ? Object.assign(Object.assign({}, ww), {
          authToken: {
            requestStatus: 0
          }
        }) : ww;
        var Uw
      }))
    }

    function KP(ww) {
      return void 0 !== ww && 2 === ww.registrationStatus
    }
    async function tP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Uw = ww;
      await async function(ww) {
        const {
          registrationPromise: Pw
        } = await FP(ww);
        Pw && await Pw
      }(Uw);
      return (await oP(Uw, Pw)).token
    }

    function eP(ww) {
      return Bw.create("missing-app-config-values", {
        valueName: ww
      })
    }
    const QP = "installations",
      hP = ww => {
        const Pw = ww.getProvider("app").getImmediate(),
          Uw = function(ww) {
            if (!ww || !ww.options) throw eP("App Configuration");
            if (!ww.name) throw eP("App Name");
            const Pw = ["projectId", "apiKey", "appId"];
            for (const Uw of Pw)
              if (!ww.options[Uw]) throw eP(Uw);
            return {
              appName: ww.name,
              projectId: ww.options.projectId,
              apiKey: ww.options.apiKey,
              appId: ww.options.appId
            }
          }(Pw);
        return {
          app: Pw,
          appConfig: Uw,
          heartbeatServiceProvider: (0, Fw.x)(Pw, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      EP = ww => {
        const Pw = ww.getProvider("app").getImmediate(),
          Uw = (0, Fw.x)(Pw, QP).getImmediate();
        return {
          getId: () => async function(ww) {
            const Pw = ww,
              {
                installationEntry: Uw,
                registrationPromise: Fw
              } = await FP(Pw);
            return Fw ? Fw.catch(console.error) : oP(Pw).catch(console.error), Uw.fid
          }(Uw),
          getToken: ww => tP(Uw, ww)
        }
      };
    (0, Fw.A)(new jw.g(QP, hP, "PUBLIC")), (0, Fw.A)(new jw.g("installations-internal", EP, "PRIVATE")), (0, Fw.P)(lw, dw), (0, Fw.P)(lw, dw, "esm2017");
    const ZP = "analytics",
      gP = "https://www.googletagmanager.com/gtag/js",
      WP = new Dw.g("@firebase/analytics"),
      nP = {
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
      sP = new uw.f("analytics", "Analytics", nP);

    function aP(ww) {
      if (!ww.startsWith(gP)) {
        const Pw = sP.create("invalid-gtag-resource", {
          gtagURL: ww
        });
        return WP.warn(Pw.message), ""
      }
      return ww
    }

    function AP(ww) {
      return Promise.all(ww.map((ww => ww.catch((ww => ww)))))
    }

    function lP(ww, Pw) {
      const Uw = function(ww, Pw) {
          let Uw;
          return window.trustedTypes && (Uw = window.trustedTypes.createPolicy(ww, Pw)), Uw
        }("firebase-js-sdk-policy", {
          createScriptURL: aP
        }),
        Fw = document.createElement("script"),
        Dw = `${gP}?l=${ww}&id=${Pw}`;
      Fw.src = Uw ? null === Uw || void 0 === Uw ? void 0 : Uw.createScriptURL(Dw) : Dw, Fw.async = !0, document.head.appendChild(Fw)
    }

    function dP(ww, Pw, Uw, Fw) {
      return async function(Dw) {
        try {
          for (var uw = arguments.length, jw = new Array(uw > 1 ? uw - 1 : 0), pw = 1; pw < uw; pw++) jw[pw - 1] = arguments[pw];
          if ("event" === Dw) {
            const [Fw, Dw] = jw;
            await async function(ww, Pw, Uw, Fw, Dw) {
              try {
                let uw = [];
                if (Dw && Dw.send_to) {
                  let ww = Dw.send_to;
                  Array.isArray(ww) || (ww = [ww]);
                  const Fw = await AP(Uw);
                  for (const Uw of ww) {
                    const ww = Fw.find((ww => ww.measurementId === Uw)),
                      Dw = ww && Pw[ww.appId];
                    if (!Dw) {
                      uw = [];
                      break
                    }
                    uw.push(Dw)
                  }
                }
                0 === uw.length && (uw = Object.values(Pw)), await Promise.all(uw), ww("event", Fw, Dw || {})
              } catch (uw) {
                WP.error(uw)
              }
            }(ww, Pw, Uw, Fw, Dw)
          } else if ("config" === Dw) {
            const [Dw, uw] = jw;
            await async function(ww, Pw, Uw, Fw, Dw, uw) {
              const jw = Fw[Dw];
              try {
                if (jw) await Pw[jw];
                else {
                  const ww = (await AP(Uw)).find((ww => ww.measurementId === Dw));
                  ww && await Pw[ww.appId]
                }
              } catch (pw) {
                WP.error(pw)
              }
              ww("config", Dw, uw)
            }(ww, Pw, Uw, Fw, Dw, uw)
          } else if ("consent" === Dw) {
            const [Pw] = jw;
            ww("consent", "update", Pw)
          } else if ("get" === Dw) {
            const [Pw, Uw, Fw] = jw;
            ww("get", Pw, Uw, Fw)
          } else if ("set" === Dw) {
            const [Pw] = jw;
            ww("set", Pw)
          } else ww(Dw, ...jw)
        } catch (ow) {
          WP.error(ow)
        }
      }
    }
    const HP = new class {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ww, this.intervalMillis = Pw
      }
      getThrottleMetadata(ww) {
        return this.throttleMetadata[ww]
      }
      setThrottleMetadata(ww, Pw) {
        this.throttleMetadata[ww] = Pw
      }
      deleteThrottleMetadata(ww) {
        delete this.throttleMetadata[ww]
      }
    };

    function qP(ww) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ww
      })
    }
    async function MP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP,
        Uw = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Fw,
        apiKey: Dw,
        measurementId: uw
      } = ww.options;
      if (!Fw) throw sP.create("no-app-id");
      if (!Dw) {
        if (uw) return {
          measurementId: uw,
          appId: Fw
        };
        throw sP.create("no-api-key")
      }
      const jw = Pw.getThrottleMetadata(Fw) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        pw = new fP;
      return setTimeout((async () => {
        pw.abort()
      }), void 0 !== Uw ? Uw : 6e4), mP({
        appId: Fw,
        apiKey: Dw,
        measurementId: uw
      }, jw, pw, Pw)
    }
    async function mP(ww, Pw, Uw) {
      let {
        throttleEndTimeMillis: Fw,
        backoffCount: Dw
      } = Pw, jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HP;
      var pw;
      const {
        appId: ow,
        measurementId: Lw
      } = ww;
      try {
        await
        function(ww, Pw) {
          return new Promise(((Uw, Fw) => {
            const Dw = Math.max(Pw - Date.now(), 0),
              uw = setTimeout(Uw, Dw);
            ww.addEventListener((() => {
              clearTimeout(uw), Fw(sP.create("fetch-throttle", {
                throttleEndTimeMillis: Pw
              }))
            }))
          }))
        }(Uw, Fw)
      } catch (Kw) {
        if (Lw) return WP.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Lw} provided in the "measurementId" field in the local Firebase config. [${null===Kw||void 0===Kw?void 0:Kw.message}]`), {
          appId: ow,
          measurementId: Lw
        };
        throw Kw
      }
      try {
        const Pw = await async function(ww) {
          var Pw;
          const {
            appId: Uw,
            apiKey: Fw
          } = ww, Dw = {
            method: "GET",
            headers: qP(Fw)
          }, uw = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Uw), jw = await fetch(uw, Dw);
          if (200 !== jw.status && 304 !== jw.status) {
            let ww = "";
            try {
              const Uw = await jw.json();
              (null === (Pw = Uw.error) || void 0 === Pw ? void 0 : Pw.message) && (ww = Uw.error.message)
            } catch (pw) {}
            throw sP.create("config-fetch-failed", {
              httpStatus: jw.status,
              responseMessage: ww
            })
          }
          return jw.json()
        }(ww);
        return jw.deleteThrottleMetadata(ow), Pw
      } catch (Kw) {
        const Pw = Kw;
        if (! function(ww) {
            if (!(ww instanceof uw.j) || !ww.customData) return !1;
            const Pw = Number(ww.customData.httpStatus);
            return 429 === Pw || 500 === Pw || 503 === Pw || 504 === Pw
          }(Pw)) {
          if (jw.deleteThrottleMetadata(ow), Lw) return WP.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Lw} provided in the "measurementId" field in the local Firebase config. [${null===Pw||void 0===Pw?void 0:Pw.message}]`), {
            appId: ow,
            measurementId: Lw
          };
          throw Kw
        }
        const Fw = 503 === Number(null === (pw = null === Pw || void 0 === Pw ? void 0 : Pw.customData) || void 0 === pw ? void 0 : pw.httpStatus) ? (0, uw.v)(Dw, jw.intervalMillis, 30) : (0, uw.v)(Dw, jw.intervalMillis),
          tw = {
            throttleEndTimeMillis: Date.now() + Fw,
            backoffCount: Dw + 1
          };
        return jw.setThrottleMetadata(ow, tw), WP.debug(`Calling attemptFetch again in ${Fw} millis`), mP(ww, tw, Uw, jw)
      }
    }
    class fP {
      constructor() {
        this.listeners = []
      }
      addEventListener(ww) {
        this.listeners.push(ww)
      }
      abort() {
        this.listeners.forEach((ww => ww()))
      }
    }
    let BP, zP;

    function YP(ww) {
      zP = ww
    }

    function SP(ww) {
      BP = ww
    }
    async function iP(ww, Pw, Uw, Fw, Dw, jw, pw) {
      var ow;
      const Lw = MP(ww);
      Lw.then((Pw => {
        Uw[Pw.measurementId] = Pw.appId, ww.options.measurementId && Pw.measurementId !== ww.options.measurementId && WP.warn(`The measurement ID in the local Firebase config (${ww.options.measurementId}) does not match the measurement ID fetched from the server (${Pw.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ww => WP.error(ww))), Pw.push(Lw);
      const Kw = async function() {
        if (!(0, uw.Y)()) return WP.warn(sP.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, uw.ib)()
        } catch (ww) {
          return WP.warn(sP.create("indexeddb-unavailable", {
            errorInfo: null === ww || void 0 === ww ? void 0 : ww.toString()
          }).message), !1
        }
        return !0
      }().then((ww => ww ? Fw.getId() : void 0)), [tw, ew] = await Promise.all([Lw, Kw]);
      (function(ww) {
        const Pw = window.document.getElementsByTagName("script");
        for (const Uw of Object.values(Pw))
          if (Uw.src && Uw.src.includes(gP) && Uw.src.includes(ww)) return Uw;
        return null
      })(jw) || lP(jw, tw.measurementId), zP && (Dw("consent", "default", zP), YP(void 0)), Dw("js", new Date);
      const Qw = null !== (ow = null === pw || void 0 === pw ? void 0 : pw.config) && void 0 !== ow ? ow : {};
      return Qw.origin = "firebase", Qw.update = !0, null != ew && (Qw.firebase_id = ew), Dw("config", tw.measurementId, Qw), BP && (Dw("set", BP), SP(void 0)), tw.measurementId
    }
    class kP {
      constructor(ww) {
        this.app = ww
      }
      _delete() {
        return delete xP[this.app.options.appId], Promise.resolve()
      }
    }
    let xP = {},
      GP = [];
    const vP = {};
    let CP, yP, RP = "dataLayer",
      OP = "gtag",
      cP = !1;

    function TP(ww) {
      if (cP) throw sP.create("already-initialized");
      ww.dataLayerName && (RP = ww.dataLayerName), ww.gtagName && (OP = ww.gtagName)
    }

    function JP(ww, Pw, Uw) {
      ! function() {
        const ww = [];
        if ((0, uw.N)() && ww.push("This is a browser extension environment."), (0, uw.k)() || ww.push("Cookies are not available."), ww.length > 0) {
          const Pw = ww.map(((ww, Pw) => `(${Pw+1}) ${ww}`)).join(" "),
            Uw = sP.create("invalid-analytics-context", {
              errorInfo: Pw
            });
          WP.warn(Uw.message)
        }
      }();
      const Fw = ww.options.appId;
      if (!Fw) throw sP.create("no-app-id");
      if (!ww.options.apiKey) {
        if (!ww.options.measurementId) throw sP.create("no-api-key");
        WP.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ww.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != xP[Fw]) throw sP.create("already-exists", {
        id: Fw
      });
      if (!cP) {
        ! function(ww) {
          let Pw = [];
          Array.isArray(window[ww]) ? Pw = window[ww] : window[ww] = Pw
        }(RP);
        const {
          wrappedGtag: ww,
          gtagCore: Pw
        } = function(ww, Pw, Uw, Fw, Dw) {
          let uw = function() {
            for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
            window[Fw].push(arguments)
          };
          return window[Dw] && "function" === typeof window[Dw] && (uw = window[Dw]), window[Dw] = dP(uw, ww, Pw, Uw), {
            gtagCore: uw,
            wrappedGtag: window[Dw]
          }
        }(xP, GP, vP, RP, OP);
        yP = ww, CP = Pw, cP = !0
      }
      xP[Fw] = iP(ww, GP, vP, Pw, CP, RP, Uw);
      return new kP(ww)
    }

    function VP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
      ww = (0, uw.K)(ww);
      const Pw = (0, Fw.x)(ww, ZP);
      return Pw.isInitialized() ? Pw.getImmediate() : rP(ww)
    }

    function rP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Uw = (0, Fw.x)(ww, ZP);
      if (Uw.isInitialized()) {
        const ww = Uw.getImmediate();
        if ((0, uw.z)(Pw, Uw.getOptions())) return ww;
        throw sP.create("already-initialized")
      }
      return Uw.initialize({
        options: Pw
      })
    }
    async function IP() {
      if ((0, uw.N)()) return !1;
      if (!(0, uw.k)()) return !1;
      if (!(0, uw.Y)()) return !1;
      try {
        return await (0, uw.ib)()
      } catch (ww) {
        return !1
      }
    }

    function XP(ww, Pw, Uw) {
      ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw) {
        if (Fw && Fw.global) return ww("set", {
          screen_name: Uw
        }), Promise.resolve();
        ww("config", await Pw, {
          update: !0,
          screen_name: Uw
        })
      }(yP, xP[ww.app.options.appId], Pw, Uw).catch((ww => WP.error(ww)))
    }
    async function NP(ww) {
      return ww = (0, uw.K)(ww), async function(ww, Pw) {
        const Uw = await Pw;
        return new Promise(((Pw, Fw) => {
          ww("get", Uw, "client_id", (ww => {
            ww || Fw(sP.create("no-client-id")), Pw(ww)
          }))
        }))
      }(yP, xP[ww.app.options.appId])
    }

    function bP(ww, Pw, Uw) {
      ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw) {
        if (Fw && Fw.global) return ww("set", {
          user_id: Uw
        }), Promise.resolve();
        ww("config", await Pw, {
          update: !0,
          user_id: Uw
        })
      }(yP, xP[ww.app.options.appId], Pw, Uw).catch((ww => WP.error(ww)))
    }

    function wU(ww, Pw, Uw) {
      ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw) {
        if (Fw && Fw.global) {
          const Pw = {};
          for (const ww of Object.keys(Uw)) Pw[`user_properties.${ww}`] = Uw[ww];
          return ww("set", Pw), Promise.resolve()
        }
        ww("config", await Pw, {
          update: !0,
          user_properties: Uw
        })
      }(yP, xP[ww.app.options.appId], Pw, Uw).catch((ww => WP.error(ww)))
    }

    function PU(ww, Pw) {
      ww = (0, uw.K)(ww), async function(ww, Pw) {
        const Uw = await ww;
        window[`ga-disable-${Uw}`] = !Pw
      }(xP[ww.app.options.appId], Pw).catch((ww => WP.error(ww)))
    }

    function UU(ww) {
      yP ? yP("set", ww) : SP(ww)
    }

    function FU(ww, Pw, Uw, Fw) {
      ww = (0, uw.K)(ww), async function(ww, Pw, Uw, Fw, Dw) {
        if (Dw && Dw.global) ww("event", Uw, Fw);
        else {
          const Dw = await Pw;
          ww("event", Uw, Object.assign(Object.assign({}, Fw), {
            send_to: Dw
          }))
        }
      }(yP, xP[ww.app.options.appId], Pw, Uw, Fw).catch((ww => WP.error(ww)))
    }

    function DU(ww) {
      yP ? yP("consent", "update", ww) : YP(ww)
    }
    const uU = "@firebase/analytics",
      jU = "0.10.0";
    (0, Fw.A)(new jw.g(ZP, ((ww, Pw) => {
      let {
        options: Uw
      } = Pw;
      return JP(ww.getProvider("app").getImmediate(), ww.getProvider("installations-internal").getImmediate(), Uw)
    }), "PUBLIC")), (0, Fw.A)(new jw.g("analytics-internal", (function(ww) {
      try {
        const Pw = ww.getProvider(ZP).getImmediate();
        return {
          logEvent: (ww, Uw, Fw) => FU(Pw, ww, Uw, Fw)
        }
      } catch (Pw) {
        throw sP.create("interop-component-reg-failed", {
          reason: Pw
        })
      }
    }), "PRIVATE")), (0, Fw.P)(uU, jU), (0, Fw.P)(uU, jU, "esm2017")
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);