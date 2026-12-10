/*! For license information please see u5xdw.306.104df09c.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
  41896: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      getAnalytics: () => TW,
      getGoogleAnalyticsClientId: () => iW,
      initializeAnalytics: () => YW,
      isSupported: () => sW,
      logEvent: () => oo,
      setAnalyticsCollectionEnabled: () => ro,
      setConsent: () => mo,
      setCurrentScreen: () => yW,
      setDefaultEventParameters: () => Wo,
      setUserId: () => PW,
      setUserProperties: () => jW,
      settings: () => HW
    });
    var mr = or(41880),
      xr = or(41894),
      Vr = or(41886),
      Zr = or(41884);
    let dr, Rr;
    const gr = new WeakMap,
      Xr = new WeakMap,
      nr = new WeakMap,
      Sr = new WeakMap,
      Er = new WeakMap;
    let Br = {
      get(rr, Wr, or) {
        if (rr instanceof IDBTransaction) {
          if ("done" === Wr) return Xr.get(rr);
          if ("objectStoreNames" === Wr) return rr.objectStoreNames || nr.get(rr);
          if ("store" === Wr) return or.objectStoreNames[1] ? void 0 : or.objectStore(or.objectStoreNames[0])
        }
        return zr(rr[Wr])
      },
      set: (rr, Wr, or) => (rr[Wr] = or, !0),
      has: (rr, Wr) => rr instanceof IDBTransaction && ("done" === Wr || "store" === Wr) || Wr in rr
    };

    function Nr(rr) {
      return rr !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Rr || (Rr = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(rr) ? function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return rr.apply(Dr(this), or), zr(gr.get(this))
      } : function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return zr(rr.apply(Dr(this), or))
      } : function(Wr) {
        for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
        const Vr = rr.call(Dr(this), Wr, ...mr);
        return nr.set(Vr, Wr.sort ? Wr.sort() : [Wr]), zr(Vr)
      }
    }

    function Ur(rr) {
      return "function" === typeof rr ? Nr(rr) : (rr instanceof IDBTransaction && function(rr) {
        if (Xr.has(rr)) return;
        const Wr = new Promise(((Wr, or) => {
          const mr = () => {
              rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
            },
            xr = () => {
              Wr(), mr()
            },
            Vr = () => {
              or(rr.error || new DOMException("AbortError", "AbortError")), mr()
            };
          rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
        }));
        Xr.set(rr, Wr)
      }(rr), Wr = rr, (dr || (dr = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((rr => Wr instanceof rr)) ? new Proxy(rr, Br) : rr);
      var Wr
    }

    function zr(rr) {
      if (rr instanceof IDBRequest) return function(rr) {
        const Wr = new Promise(((Wr, or) => {
          const mr = () => {
              rr.removeEventListener("success", xr), rr.removeEventListener("error", Vr)
            },
            xr = () => {
              Wr(zr(rr.result)), mr()
            },
            Vr = () => {
              or(rr.error), mr()
            };
          rr.addEventListener("success", xr), rr.addEventListener("error", Vr)
        }));
        return Wr.then((Wr => {
          Wr instanceof IDBCursor && gr.set(Wr, rr)
        })).catch((() => {})), Er.set(Wr, rr), Wr
      }(rr);
      if (Sr.has(rr)) return Sr.get(rr);
      const Wr = Ur(rr);
      return Wr !== rr && (Sr.set(rr, Wr), Er.set(Wr, rr)), Wr
    }
    const Dr = rr => Er.get(rr);
    const pr = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Kr = ["put", "add", "delete", "clear"],
      Lr = new Map;

    function lr(rr, Wr) {
      if (!(rr instanceof IDBDatabase) || Wr in rr || "string" !== typeof Wr) return;
      if (Lr.get(Wr)) return Lr.get(Wr);
      const or = Wr.replace(/FromIndex$/, ""),
        mr = Wr !== or,
        xr = Kr.includes(or);
      if (!(or in (mr ? IDBIndex : IDBObjectStore).prototype) || !xr && !pr.includes(or)) return;
      const Vr = async function(rr) {
        const Wr = this.transaction(rr, xr ? "readwrite" : "readonly");
        let Vr = Wr.store;
        for (var Zr = arguments.length, dr = new Array(Zr > 1 ? Zr - 1 : 0), Rr = 1; Rr < Zr; Rr++) dr[Rr - 1] = arguments[Rr];
        return mr && (Vr = Vr.index(dr.shift())), (await Promise.all([Vr[or](...dr), xr && Wr.done]))[0]
      };
      return Lr.set(Wr, Vr), Vr
    }
    Br = (rr => ({
      ...rr,
      get: (Wr, or, mr) => lr(Wr, or) || rr.get(Wr, or, mr),
      has: (Wr, or) => !!lr(Wr, or) || rr.has(Wr, or)
    }))(Br);
    const Qr = "@firebase/installations",
      Fr = "0.6.4",
      ar = 1e4,
      Cr = `w:${Fr}`,
      Ar = "FIS_v2",
      fr = 36e5,
      wr = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Or = new Vr.f("installations", "Installations", wr);

    function kr(rr) {
      return rr instanceof Vr.j && rr.code.includes("request-failed")
    }

    function hr(rr) {
      let {
        projectId: Wr
      } = rr;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Wr}/installations`
    }

    function cr(rr) {
      return {
        token: rr.token,
        requestStatus: 2,
        expiresIn: (Wr = rr.expiresIn, Number(Wr.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Wr
    }
    async function br(rr, Wr) {
      const or = (await Wr.json()).error;
      return Or.create("request-failed", {
        requestName: rr,
        serverCode: or.code,
        serverMessage: or.message,
        serverStatus: or.status
      })
    }

    function Gr(rr) {
      let {
        apiKey: Wr
      } = rr;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Wr
      })
    }

    function tr(rr, Wr) {
      let {
        refreshToken: or
      } = Wr;
      const mr = Gr(rr);
      return mr.append("Authorization", function(rr) {
        return `${Ar} ${rr}`
      }(or)), mr
    }
    async function er(rr) {
      const Wr = await rr();
      return Wr.status >= 500 && Wr.status < 600 ? rr() : Wr
    }

    function Ir(rr) {
      return new Promise((Wr => {
        setTimeout(Wr, rr)
      }))
    }
    const vr = /^[cdef][\w-]{21}$/;

    function Mr() {
      try {
        const rr = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(rr), rr[0] = 112 + rr[0] % 16;
        const Wr = function(rr) {
          const Wr = (or = rr, btoa(String.fromCharCode(...or)).replace(/\+/g, "-").replace(/\//g, "_"));
          var or;
          return Wr.substr(0, 22)
        }(rr);
        return vr.test(Wr) ? Wr : ""
      } catch (rr) {
        return ""
      }
    }

    function Jr(rr) {
      return `${rr.appName}!${rr.appId}`
    }
    const qr = new Map;

    function Hr(rr, Wr) {
      const or = Jr(rr);
      ur(or, Wr),
        function(rr, Wr) {
          const or = Yr();
          or && or.postMessage({
            key: rr,
            fid: Wr
          });
          sr()
        }(or, Wr)
    }

    function ur(rr, Wr) {
      const or = qr.get(rr);
      if (or)
        for (const mr of or) mr(Wr)
    }
    let Tr = null;

    function Yr() {
      return !Tr && "BroadcastChannel" in self && (Tr = new BroadcastChannel("[Firebase] FID Change"), Tr.onmessage = rr => {
        ur(rr.data.key, rr.data.fid)
      }), Tr
    }

    function sr() {
      0 === qr.size && Tr && (Tr.close(), Tr = null)
    }
    const yr = "firebase-installations-store";
    let ir = null;

    function Pr() {
      return ir || (ir = function(rr, Wr) {
        let {
          blocked: or,
          upgrade: mr,
          blocking: xr,
          terminated: Vr
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Zr = indexedDB.open(rr, Wr),
          dr = zr(Zr);
        return mr && Zr.addEventListener("upgradeneeded", (rr => {
          mr(zr(Zr.result), rr.oldVersion, rr.newVersion, zr(Zr.transaction))
        })), or && Zr.addEventListener("blocked", (() => or())), dr.then((rr => {
          Vr && rr.addEventListener("close", (() => Vr())), xr && rr.addEventListener("versionchange", (() => xr()))
        })).catch((() => {})), dr
      }("firebase-installations-database", 1, {
        upgrade: (rr, Wr) => {
          if (0 === Wr) rr.createObjectStore(yr)
        }
      })), ir
    }
    async function jr(rr, Wr) {
      const or = Jr(rr),
        mr = (await Pr()).transaction(yr, "readwrite"),
        xr = mr.objectStore(yr),
        Vr = await xr.get(or);
      return await xr.put(Wr, or), await mr.done, Vr && Vr.fid === Wr.fid || Hr(rr, Wr.fid), Wr
    }
    async function rW(rr) {
      const Wr = Jr(rr),
        or = (await Pr()).transaction(yr, "readwrite");
      await or.objectStore(yr).delete(Wr), await or.done
    }
    async function WW(rr, Wr) {
      const or = Jr(rr),
        mr = (await Pr()).transaction(yr, "readwrite"),
        xr = mr.objectStore(yr),
        Vr = await xr.get(or),
        Zr = Wr(Vr);
      return void 0 === Zr ? await xr.delete(or) : await xr.put(Zr, or), await mr.done, !Zr || Vr && Vr.fid === Zr.fid || Hr(rr, Zr.fid), Zr
    }
    async function oW(rr) {
      let Wr;
      const or = await WW(rr.appConfig, (or => {
        const mr = function(rr) {
            const Wr = rr || {
              fid: Mr(),
              registrationStatus: 0
            };
            return VW(Wr)
          }(or),
          xr = function(rr, Wr) {
            if (0 === Wr.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Wr,
                  registrationPromise: Promise.reject(Or.create("app-offline"))
                }
              }
              const or = {
                  fid: Wr.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                mr = async function(rr, Wr) {
                  try {
                    const or = await async function(rr, Wr) {
                      let {
                        appConfig: or,
                        heartbeatServiceProvider: mr
                      } = rr, {
                        fid: xr
                      } = Wr;
                      const Vr = hr(or),
                        Zr = Gr(or),
                        dr = mr.getImmediate({
                          optional: !0
                        });
                      if (dr) {
                        const rr = await dr.getHeartbeatsHeader();
                        rr && Zr.append("x-firebase-client", rr)
                      }
                      const Rr = {
                          fid: xr,
                          authVersion: Ar,
                          appId: or.appId,
                          sdkVersion: Cr
                        },
                        gr = {
                          method: "POST",
                          headers: Zr,
                          body: JSON.stringify(Rr)
                        },
                        Xr = await er((() => fetch(Vr, gr)));
                      if (Xr.ok) {
                        const rr = await Xr.json();
                        return {
                          fid: rr.fid || xr,
                          registrationStatus: 2,
                          refreshToken: rr.refreshToken,
                          authToken: cr(rr.authToken)
                        }
                      }
                      throw await br("Create Installation", Xr)
                    }(rr, Wr);
                    return jr(rr.appConfig, or)
                  } catch (or) {
                    throw kr(or) && 409 === or.customData.serverCode ? await rW(rr.appConfig) : await jr(rr.appConfig, {
                      fid: Wr.fid,
                      registrationStatus: 0
                    }), or
                  }
                }(rr, or);
              return {
                installationEntry: or,
                registrationPromise: mr
              }
            }
            return 1 === Wr.registrationStatus ? {
              installationEntry: Wr,
              registrationPromise: mW(rr)
            } : {
              installationEntry: Wr
            }
          }(rr, mr);
        return Wr = xr.registrationPromise, xr.installationEntry
      }));
      return "" === or.fid ? {
        installationEntry: await Wr
      } : {
        installationEntry: or,
        registrationPromise: Wr
      }
    }
    async function mW(rr) {
      let Wr = await xW(rr.appConfig);
      for (; 1 === Wr.registrationStatus;) await Ir(100), Wr = await xW(rr.appConfig);
      if (0 === Wr.registrationStatus) {
        const {
          installationEntry: Wr,
          registrationPromise: or
        } = await oW(rr);
        return or || Wr
      }
      return Wr
    }

    function xW(rr) {
      return WW(rr, (rr => {
        if (!rr) throw Or.create("installation-not-found");
        return VW(rr)
      }))
    }

    function VW(rr) {
      return 1 === (Wr = rr).registrationStatus && Wr.registrationTime + ar < Date.now() ? {
        fid: rr.fid,
        registrationStatus: 0
      } : rr;
      var Wr
    }
    async function ZW(rr, Wr) {
      let {
        appConfig: or,
        heartbeatServiceProvider: mr
      } = rr;
      const xr = function(rr, Wr) {
          let {
            fid: or
          } = Wr;
          return `${hr(rr)}/${or}/authTokens:generate`
        }(or, Wr),
        Vr = tr(or, Wr),
        Zr = mr.getImmediate({
          optional: !0
        });
      if (Zr) {
        const rr = await Zr.getHeartbeatsHeader();
        rr && Vr.append("x-firebase-client", rr)
      }
      const dr = {
          installation: {
            sdkVersion: Cr,
            appId: or.appId
          }
        },
        Rr = {
          method: "POST",
          headers: Vr,
          body: JSON.stringify(dr)
        },
        gr = await er((() => fetch(xr, Rr)));
      if (gr.ok) {
        return cr(await gr.json())
      }
      throw await br("Generate Auth Token", gr)
    }
    async function dW(rr) {
      let Wr, or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const mr = await WW(rr.appConfig, (mr => {
        if (!gW(mr)) throw Or.create("not-registered");
        const xr = mr.authToken;
        if (!or && function(rr) {
            return 2 === rr.requestStatus && ! function(rr) {
              const Wr = Date.now();
              return Wr < rr.creationTime || rr.creationTime + rr.expiresIn < Wr + fr
            }(rr)
          }(xr)) return mr;
        if (1 === xr.requestStatus) return Wr = async function(rr, Wr) {
          let or = await RW(rr.appConfig);
          for (; 1 === or.authToken.requestStatus;) await Ir(100), or = await RW(rr.appConfig);
          const mr = or.authToken;
          return 0 === mr.requestStatus ? dW(rr, Wr) : mr
        }(rr, or), mr;
        {
          if (!navigator.onLine) throw Or.create("app-offline");
          const or = function(rr) {
            const Wr = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, rr), {
              authToken: Wr
            })
          }(mr);
          return Wr = async function(rr, Wr) {
            try {
              const or = await ZW(rr, Wr),
                mr = Object.assign(Object.assign({}, Wr), {
                  authToken: or
                });
              return await jr(rr.appConfig, mr), or
            } catch (or) {
              if (!kr(or) || 401 !== or.customData.serverCode && 404 !== or.customData.serverCode) {
                const or = Object.assign(Object.assign({}, Wr), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await jr(rr.appConfig, or)
              } else await rW(rr.appConfig);
              throw or
            }
          }(rr, or), or
        }
      }));
      return Wr ? await Wr : mr.authToken
    }

    function RW(rr) {
      return WW(rr, (rr => {
        if (!gW(rr)) throw Or.create("not-registered");
        const Wr = rr.authToken;
        return 1 === (or = Wr).requestStatus && or.requestTime + ar < Date.now() ? Object.assign(Object.assign({}, rr), {
          authToken: {
            requestStatus: 0
          }
        }) : rr;
        var or
      }))
    }

    function gW(rr) {
      return void 0 !== rr && 2 === rr.registrationStatus
    }
    async function XW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const or = rr;
      await async function(rr) {
        const {
          registrationPromise: Wr
        } = await oW(rr);
        Wr && await Wr
      }(or);
      return (await dW(or, Wr)).token
    }

    function nW(rr) {
      return Or.create("missing-app-config-values", {
        valueName: rr
      })
    }
    const SW = "installations",
      EW = rr => {
        const Wr = rr.getProvider("app").getImmediate(),
          or = function(rr) {
            if (!rr || !rr.options) throw nW("App Configuration");
            if (!rr.name) throw nW("App Name");
            const Wr = ["projectId", "apiKey", "appId"];
            for (const or of Wr)
              if (!rr.options[or]) throw nW(or);
            return {
              appName: rr.name,
              projectId: rr.options.projectId,
              apiKey: rr.options.apiKey,
              appId: rr.options.appId
            }
          }(Wr);
        return {
          app: Wr,
          appConfig: or,
          heartbeatServiceProvider: (0, mr.y)(Wr, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      BW = rr => {
        const Wr = rr.getProvider("app").getImmediate(),
          or = (0, mr.y)(Wr, SW).getImmediate();
        return {
          getId: () => async function(rr) {
            const Wr = rr,
              {
                installationEntry: or,
                registrationPromise: mr
              } = await oW(Wr);
            return mr ? mr.catch(console.error) : dW(Wr).catch(console.error), or.fid
          }(or),
          getToken: rr => XW(or, rr)
        }
      };
    (0, mr.z)(new Zr.f(SW, EW, "PUBLIC")), (0, mr.z)(new Zr.f("installations-internal", BW, "PRIVATE")), (0, mr.S)(Qr, Fr), (0, mr.S)(Qr, Fr, "esm2017");
    const NW = "analytics",
      UW = "https://www.googletagmanager.com/gtag/js",
      zW = new xr.h("@firebase/analytics"),
      DW = {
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
      pW = new Vr.f("analytics", "Analytics", DW);

    function KW(rr) {
      if (!rr.startsWith(UW)) {
        const Wr = pW.create("invalid-gtag-resource", {
          gtagURL: rr
        });
        return zW.warn(Wr.message), ""
      }
      return rr
    }

    function LW(rr) {
      return Promise.all(rr.map((rr => rr.catch((rr => rr)))))
    }

    function lW(rr, Wr) {
      const or = function(rr, Wr) {
          let or;
          return window.trustedTypes && (or = window.trustedTypes.createPolicy(rr, Wr)), or
        }("firebase-js-sdk-policy", {
          createScriptURL: KW
        }),
        mr = document.createElement("script"),
        xr = `${UW}?l=${rr}&id=${Wr}`;
      mr.src = or ? null === or || void 0 === or ? void 0 : or.createScriptURL(xr) : xr, mr.async = !0, document.head.appendChild(mr)
    }

    function QW(rr, Wr, or, mr) {
      return async function(xr) {
        try {
          for (var Vr = arguments.length, Zr = new Array(Vr > 1 ? Vr - 1 : 0), dr = 1; dr < Vr; dr++) Zr[dr - 1] = arguments[dr];
          if ("event" === xr) {
            const [mr, xr] = Zr;
            await async function(rr, Wr, or, mr, xr) {
              try {
                let Vr = [];
                if (xr && xr.send_to) {
                  let rr = xr.send_to;
                  Array.isArray(rr) || (rr = [rr]);
                  const mr = await LW(or);
                  for (const or of rr) {
                    const rr = mr.find((rr => rr.measurementId === or)),
                      xr = rr && Wr[rr.appId];
                    if (!xr) {
                      Vr = [];
                      break
                    }
                    Vr.push(xr)
                  }
                }
                0 === Vr.length && (Vr = Object.values(Wr)), await Promise.all(Vr), rr("event", mr, xr || {})
              } catch (Vr) {
                zW.error(Vr)
              }
            }(rr, Wr, or, mr, xr)
          } else if ("config" === xr) {
            const [xr, Vr] = Zr;
            await async function(rr, Wr, or, mr, xr, Vr) {
              const Zr = mr[xr];
              try {
                if (Zr) await Wr[Zr];
                else {
                  const rr = (await LW(or)).find((rr => rr.measurementId === xr));
                  rr && await Wr[rr.appId]
                }
              } catch (dr) {
                zW.error(dr)
              }
              rr("config", xr, Vr)
            }(rr, Wr, or, mr, xr, Vr)
          } else if ("consent" === xr) {
            const [Wr] = Zr;
            rr("consent", "update", Wr)
          } else if ("get" === xr) {
            const [Wr, or, mr] = Zr;
            rr("get", Wr, or, mr)
          } else if ("set" === xr) {
            const [Wr] = Zr;
            rr("set", Wr)
          } else rr(xr, ...Zr)
        } catch (Rr) {
          zW.error(Rr)
        }
      }
    }
    const FW = new class {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = rr, this.intervalMillis = Wr
      }
      getThrottleMetadata(rr) {
        return this.throttleMetadata[rr]
      }
      setThrottleMetadata(rr, Wr) {
        this.throttleMetadata[rr] = Wr
      }
      deleteThrottleMetadata(rr) {
        delete this.throttleMetadata[rr]
      }
    };

    function aW(rr) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": rr
      })
    }
    async function CW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FW,
        or = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: mr,
        apiKey: xr,
        measurementId: Vr
      } = rr.options;
      if (!mr) throw pW.create("no-app-id");
      if (!xr) {
        if (Vr) return {
          measurementId: Vr,
          appId: mr
        };
        throw pW.create("no-api-key")
      }
      const Zr = Wr.getThrottleMetadata(mr) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        dr = new fW;
      return setTimeout((async () => {
        dr.abort()
      }), void 0 !== or ? or : 6e4), AW({
        appId: mr,
        apiKey: xr,
        measurementId: Vr
      }, Zr, dr, Wr)
    }
    async function AW(rr, Wr, or) {
      let {
        throttleEndTimeMillis: mr,
        backoffCount: xr
      } = Wr, Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FW;
      var dr;
      const {
        appId: Rr,
        measurementId: gr
      } = rr;
      try {
        await
        function(rr, Wr) {
          return new Promise(((or, mr) => {
            const xr = Math.max(Wr - Date.now(), 0),
              Vr = setTimeout(or, xr);
            rr.addEventListener((() => {
              clearTimeout(Vr), mr(pW.create("fetch-throttle", {
                throttleEndTimeMillis: Wr
              }))
            }))
          }))
        }(or, mr)
      } catch (Xr) {
        if (gr) return zW.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${gr} provided in the "measurementId" field in the local Firebase config. [${null===Xr||void 0===Xr?void 0:Xr.message}]`), {
          appId: Rr,
          measurementId: gr
        };
        throw Xr
      }
      try {
        const Wr = await async function(rr) {
          var Wr;
          const {
            appId: or,
            apiKey: mr
          } = rr, xr = {
            method: "GET",
            headers: aW(mr)
          }, Vr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", or), Zr = await fetch(Vr, xr);
          if (200 !== Zr.status && 304 !== Zr.status) {
            let rr = "";
            try {
              const or = await Zr.json();
              (null === (Wr = or.error) || void 0 === Wr ? void 0 : Wr.message) && (rr = or.error.message)
            } catch (dr) {}
            throw pW.create("config-fetch-failed", {
              httpStatus: Zr.status,
              responseMessage: rr
            })
          }
          return Zr.json()
        }(rr);
        return Zr.deleteThrottleMetadata(Rr), Wr
      } catch (Xr) {
        const Wr = Xr;
        if (! function(rr) {
            if (!(rr instanceof Vr.j) || !rr.customData) return !1;
            const Wr = Number(rr.customData.httpStatus);
            return 429 === Wr || 500 === Wr || 503 === Wr || 504 === Wr
          }(Wr)) {
          if (Zr.deleteThrottleMetadata(Rr), gr) return zW.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${gr} provided in the "measurementId" field in the local Firebase config. [${null===Wr||void 0===Wr?void 0:Wr.message}]`), {
            appId: Rr,
            measurementId: gr
          };
          throw Xr
        }
        const mr = 503 === Number(null === (dr = null === Wr || void 0 === Wr ? void 0 : Wr.customData) || void 0 === dr ? void 0 : dr.httpStatus) ? (0, Vr.r)(xr, Zr.intervalMillis, 30) : (0, Vr.r)(xr, Zr.intervalMillis),
          nr = {
            throttleEndTimeMillis: Date.now() + mr,
            backoffCount: xr + 1
          };
        return Zr.setThrottleMetadata(Rr, nr), zW.debug(`Calling attemptFetch again in ${mr} millis`), AW(rr, nr, or, Zr)
      }
    }
    class fW {
      constructor() {
        this.listeners = []
      }
      addEventListener(rr) {
        this.listeners.push(rr)
      }
      abort() {
        this.listeners.forEach((rr => rr()))
      }
    }
    let wW, OW;

    function kW(rr) {
      OW = rr
    }

    function hW(rr) {
      wW = rr
    }
    async function cW(rr, Wr, or, mr, xr, Zr, dr) {
      var Rr;
      const gr = CW(rr);
      gr.then((Wr => {
        or[Wr.measurementId] = Wr.appId, rr.options.measurementId && Wr.measurementId !== rr.options.measurementId && zW.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Wr.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((rr => zW.error(rr))), Wr.push(gr);
      const Xr = async function() {
        if (!(0, Vr.U)()) return zW.warn(pW.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Vr.cb)()
        } catch (rr) {
          return zW.warn(pW.create("indexeddb-unavailable", {
            errorInfo: null === rr || void 0 === rr ? void 0 : rr.toString()
          }).message), !1
        }
        return !0
      }().then((rr => rr ? mr.getId() : void 0)), [nr, Sr] = await Promise.all([gr, Xr]);
      (function(rr) {
        const Wr = window.document.getElementsByTagName("script");
        for (const or of Object.values(Wr))
          if (or.src && or.src.includes(UW) && or.src.includes(rr)) return or;
        return null
      })(Zr) || lW(Zr, nr.measurementId), OW && (xr("consent", "default", OW), kW(void 0)), xr("js", new Date);
      const Er = null !== (Rr = null === dr || void 0 === dr ? void 0 : dr.config) && void 0 !== Rr ? Rr : {};
      return Er.origin = "firebase", Er.update = !0, null != Sr && (Er.firebase_id = Sr), xr("config", nr.measurementId, Er), wW && (xr("set", wW), hW(void 0)), nr.measurementId
    }
    class bW {
      constructor(rr) {
        this.app = rr
      }
      _delete() {
        return delete GW[this.app.options.appId], Promise.resolve()
      }
    }
    let GW = {},
      tW = [];
    const eW = {};
    let IW, vW, MW = "dataLayer",
      JW = "gtag",
      qW = !1;

    function HW(rr) {
      if (qW) throw pW.create("already-initialized");
      rr.dataLayerName && (MW = rr.dataLayerName), rr.gtagName && (JW = rr.gtagName)
    }

    function uW(rr, Wr, or) {
      ! function() {
        const rr = [];
        if ((0, Vr.Q)() && rr.push("This is a browser extension environment."), (0, Vr.l)() || rr.push("Cookies are not available."), rr.length > 0) {
          const Wr = rr.map(((rr, Wr) => `(${Wr+1}) ${rr}`)).join(" "),
            or = pW.create("invalid-analytics-context", {
              errorInfo: Wr
            });
          zW.warn(or.message)
        }
      }();
      const mr = rr.options.appId;
      if (!mr) throw pW.create("no-app-id");
      if (!rr.options.apiKey) {
        if (!rr.options.measurementId) throw pW.create("no-api-key");
        zW.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${rr.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != GW[mr]) throw pW.create("already-exists", {
        id: mr
      });
      if (!qW) {
        ! function(rr) {
          let Wr = [];
          Array.isArray(window[rr]) ? Wr = window[rr] : window[rr] = Wr
        }(MW);
        const {
          wrappedGtag: rr,
          gtagCore: Wr
        } = function(rr, Wr, or, mr, xr) {
          let Vr = function() {
            for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
            window[mr].push(arguments)
          };
          return window[xr] && "function" === typeof window[xr] && (Vr = window[xr]), window[xr] = QW(Vr, rr, Wr, or), {
            gtagCore: Vr,
            wrappedGtag: window[xr]
          }
        }(GW, tW, eW, MW, JW);
        vW = rr, IW = Wr, qW = !0
      }
      GW[mr] = cW(rr, tW, eW, Wr, IW, MW, or);
      return new bW(rr)
    }

    function TW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.I)();
      rr = (0, Vr.J)(rr);
      const Wr = (0, mr.y)(rr, NW);
      return Wr.isInitialized() ? Wr.getImmediate() : YW(rr)
    }

    function YW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const or = (0, mr.y)(rr, NW);
      if (or.isInitialized()) {
        const rr = or.getImmediate();
        if ((0, Vr.v)(Wr, or.getOptions())) return rr;
        throw pW.create("already-initialized")
      }
      return or.initialize({
        options: Wr
      })
    }
    async function sW() {
      if ((0, Vr.Q)()) return !1;
      if (!(0, Vr.l)()) return !1;
      if (!(0, Vr.U)()) return !1;
      try {
        return await (0, Vr.cb)()
      } catch (rr) {
        return !1
      }
    }

    function yW(rr, Wr, or) {
      rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
        if (mr && mr.global) return rr("set", {
          screen_name: or
        }), Promise.resolve();
        rr("config", await Wr, {
          update: !0,
          screen_name: or
        })
      }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
    }
    async function iW(rr) {
      return rr = (0, Vr.J)(rr), async function(rr, Wr) {
        const or = await Wr;
        return new Promise(((Wr, mr) => {
          rr("get", or, "client_id", (rr => {
            rr || mr(pW.create("no-client-id")), Wr(rr)
          }))
        }))
      }(vW, GW[rr.app.options.appId])
    }

    function PW(rr, Wr, or) {
      rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
        if (mr && mr.global) return rr("set", {
          user_id: or
        }), Promise.resolve();
        rr("config", await Wr, {
          update: !0,
          user_id: or
        })
      }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
    }

    function jW(rr, Wr, or) {
      rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
        if (mr && mr.global) {
          const Wr = {};
          for (const rr of Object.keys(or)) Wr[`user_properties.${rr}`] = or[rr];
          return rr("set", Wr), Promise.resolve()
        }
        rr("config", await Wr, {
          update: !0,
          user_properties: or
        })
      }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
    }

    function ro(rr, Wr) {
      rr = (0, Vr.J)(rr), async function(rr, Wr) {
        const or = await rr;
        window[`ga-disable-${or}`] = !Wr
      }(GW[rr.app.options.appId], Wr).catch((rr => zW.error(rr)))
    }

    function Wo(rr) {
      vW ? vW("set", rr) : hW(rr)
    }

    function oo(rr, Wr, or, mr) {
      rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr, xr) {
        if (xr && xr.global) rr("event", or, mr);
        else {
          const xr = await Wr;
          rr("event", or, Object.assign(Object.assign({}, mr), {
            send_to: xr
          }))
        }
      }(vW, GW[rr.app.options.appId], Wr, or, mr).catch((rr => zW.error(rr)))
    }

    function mo(rr) {
      vW ? vW("consent", "update", rr) : kW(rr)
    }
    const xo = "@firebase/analytics",
      Vo = "0.10.0";
    (0, mr.z)(new Zr.f(NW, ((rr, Wr) => {
      let {
        options: or
      } = Wr;
      return uW(rr.getProvider("app").getImmediate(), rr.getProvider("installations-internal").getImmediate(), or)
    }), "PUBLIC")), (0, mr.z)(new Zr.f("analytics-internal", (function(rr) {
      try {
        const Wr = rr.getProvider(NW).getImmediate();
        return {
          logEvent: (rr, or, mr) => oo(Wr, rr, or, mr)
        }
      } catch (Wr) {
        throw pW.create("interop-component-reg-failed", {
          reason: Wr
        })
      }
    }), "PRIVATE")), (0, mr.S)(xo, Vo), (0, mr.S)(xo, Vo, "esm2017")
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);