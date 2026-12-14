/*! For license information please see wzxp2c.326.8c84468c.chunk.js.LICENSE.txt */
export const id = 326;
export const ids = [326];
export const modules = {
  42857: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      getAnalytics: () => eo,
      getGoogleAnalyticsClientId: () => pg,
      initializeAnalytics: () => fo,
      isSupported: () => Ko,
      logEvent: () => zg,
      setAnalyticsCollectionEnabled: () => Zg,
      setConsent: () => Og,
      setCurrentScreen: () => No,
      setDefaultEventParameters: () => Tg,
      setUserId: () => og,
      setUserProperties: () => gg,
      settings: () => ho
    });
    var Zp = gp(42838),
      Tp = gp(42851),
      zp = gp(42847),
      Op = gp(42845);
    let Dp, ap;
    const Bp = new WeakMap,
      Ip = new WeakMap,
      lp = new WeakMap,
      bp = new WeakMap,
      jp = new WeakMap;
    let qp = {
      get(pp, op, gp) {
        if (pp instanceof IDBTransaction) {
          if ("done" === op) return Ip.get(pp);
          if ("objectStoreNames" === op) return pp.objectStoreNames || lp.get(pp);
          if ("store" === op) return gp.objectStoreNames[1] ? void 0 : gp.objectStore(gp.objectStoreNames[0])
        }
        return Up(pp[op])
      },
      set: (pp, op, gp) => (pp[op] = gp, !0),
      has: (pp, op) => pp instanceof IDBTransaction && ("done" === op || "store" === op) || op in pp
    };

    function Cp(pp) {
      return pp !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ap || (ap = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pp) ? function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return pp.apply(rp(this), gp), Up(Bp.get(this))
      } : function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return Up(pp.apply(rp(this), gp))
      } : function(op) {
        for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
        const zp = pp.call(rp(this), op, ...Zp);
        return lp.set(zp, op.sort ? op.sort() : [op]), Up(zp)
      }
    }

    function ip(pp) {
      return "function" === typeof pp ? Cp(pp) : (pp instanceof IDBTransaction && function(pp) {
        if (Ip.has(pp)) return;
        const op = new Promise(((op, gp) => {
          const Zp = () => {
              pp.removeEventListener("complete", Tp), pp.removeEventListener("error", zp), pp.removeEventListener("abort", zp)
            },
            Tp = () => {
              op(), Zp()
            },
            zp = () => {
              gp(pp.error || new DOMException("AbortError", "AbortError")), Zp()
            };
          pp.addEventListener("complete", Tp), pp.addEventListener("error", zp), pp.addEventListener("abort", zp)
        }));
        Ip.set(pp, op)
      }(pp), op = pp, (Dp || (Dp = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((pp => op instanceof pp)) ? new Proxy(pp, qp) : pp);
      var op
    }

    function Up(pp) {
      if (pp instanceof IDBRequest) return function(pp) {
        const op = new Promise(((op, gp) => {
          const Zp = () => {
              pp.removeEventListener("success", Tp), pp.removeEventListener("error", zp)
            },
            Tp = () => {
              op(Up(pp.result)), Zp()
            },
            zp = () => {
              gp(pp.error), Zp()
            };
          pp.addEventListener("success", Tp), pp.addEventListener("error", zp)
        }));
        return op.then((op => {
          op instanceof IDBCursor && Bp.set(op, pp)
        })).catch((() => {})), jp.set(op, pp), op
      }(pp);
      if (bp.has(pp)) return bp.get(pp);
      const op = ip(pp);
      return op !== pp && (bp.set(pp, op), jp.set(op, pp)), op
    }
    const rp = pp => jp.get(pp);
    const dp = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Vp = ["put", "add", "delete", "clear"],
      vp = new Map;

    function Sp(pp, op) {
      if (!(pp instanceof IDBDatabase) || op in pp || "string" !== typeof op) return;
      if (vp.get(op)) return vp.get(op);
      const gp = op.replace(/FromIndex$/, ""),
        Zp = op !== gp,
        Tp = Vp.includes(gp);
      if (!(gp in (Zp ? IDBIndex : IDBObjectStore).prototype) || !Tp && !dp.includes(gp)) return;
      const zp = async function(pp) {
        const op = this.transaction(pp, Tp ? "readwrite" : "readonly");
        let zp = op.store;
        for (var Op = arguments.length, Dp = new Array(Op > 1 ? Op - 1 : 0), ap = 1; ap < Op; ap++) Dp[ap - 1] = arguments[ap];
        return Zp && (zp = zp.index(Dp.shift())), (await Promise.all([zp[gp](...Dp), Tp && op.done]))[0]
      };
      return vp.set(op, zp), zp
    }
    qp = (pp => ({
      ...pp,
      get: (op, gp, Zp) => Sp(op, gp) || pp.get(op, gp, Zp),
      has: (op, gp) => !!Sp(op, gp) || pp.has(op, gp)
    }))(qp);
    const Rp = "@firebase/installations",
      Fp = "0.6.4",
      Ap = 1e4,
      yp = `w:${Fp}`,
      sp = "FIS_v2",
      Jp = 36e5,
      Lp = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      kp = new zp.e("installations", "Installations", Lp);

    function Mp(pp) {
      return pp instanceof zp.h && pp.code.includes("request-failed")
    }

    function np(pp) {
      let {
        projectId: op
      } = pp;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${op}/installations`
    }

    function Xp(pp) {
      return {
        token: pp.token,
        requestStatus: 2,
        expiresIn: (op = pp.expiresIn, Number(op.replace("s", "000"))),
        creationTime: Date.now()
      };
      var op
    }
    async function mp(pp, op) {
      const gp = (await op.json()).error;
      return kp.create("request-failed", {
        requestName: pp,
        serverCode: gp.code,
        serverMessage: gp.message,
        serverStatus: gp.status
      })
    }

    function Wp(pp) {
      let {
        apiKey: op
      } = pp;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": op
      })
    }

    function cp(pp, op) {
      let {
        refreshToken: gp
      } = op;
      const Zp = Wp(pp);
      return Zp.append("Authorization", function(pp) {
        return `${sp} ${pp}`
      }(gp)), Zp
    }
    async function Gp(pp) {
      const op = await pp();
      return op.status >= 500 && op.status < 600 ? pp() : op
    }

    function wp(pp) {
      return new Promise((op => {
        setTimeout(op, pp)
      }))
    }
    const Pp = /^[cdef][\w-]{21}$/;

    function Hp() {
      try {
        const pp = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(pp), pp[0] = 112 + pp[0] % 16;
        const op = function(pp) {
          const op = (gp = pp, btoa(String.fromCharCode(...gp)).replace(/\+/g, "-").replace(/\//g, "_"));
          var gp;
          return op.substr(0, 22)
        }(pp);
        return Pp.test(op) ? op : ""
      } catch (pp) {
        return ""
      }
    }

    function Yp(pp) {
      return `${pp.appName}!${pp.appId}`
    }
    const xp = new Map;

    function Qp(pp, op) {
      const gp = Yp(pp);
      Ep(gp, op),
        function(pp, op) {
          const gp = tp();
          gp && gp.postMessage({
            key: pp,
            fid: op
          });
          ep()
        }(gp, op)
    }

    function Ep(pp, op) {
      const gp = xp.get(pp);
      if (gp)
        for (const Zp of gp) Zp(op)
    }
    let hp = null;

    function tp() {
      return !hp && "BroadcastChannel" in self && (hp = new BroadcastChannel("[Firebase] FID Change"), hp.onmessage = pp => {
        Ep(pp.data.key, pp.data.fid)
      }), hp
    }

    function ep() {
      0 === xp.size && hp && (hp.close(), hp = null)
    }
    const fp = "firebase-installations-store";
    let Kp = null;

    function Np() {
      return Kp || (Kp = function(pp, op) {
        let {
          blocked: gp,
          upgrade: Zp,
          blocking: Tp,
          terminated: zp
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Op = indexedDB.open(pp, op),
          Dp = Up(Op);
        return Zp && Op.addEventListener("upgradeneeded", (pp => {
          Zp(Up(Op.result), pp.oldVersion, pp.newVersion, Up(Op.transaction))
        })), gp && Op.addEventListener("blocked", (() => gp())), Dp.then((pp => {
          zp && pp.addEventListener("close", (() => zp())), Tp && pp.addEventListener("versionchange", (() => Tp()))
        })).catch((() => {})), Dp
      }("firebase-installations-database", 1, {
        upgrade: (pp, op) => {
          if (0 === op) pp.createObjectStore(fp)
        }
      })), Kp
    }
    async function po(pp, op) {
      const gp = Yp(pp),
        Zp = (await Np()).transaction(fp, "readwrite"),
        Tp = Zp.objectStore(fp),
        zp = await Tp.get(gp);
      return await Tp.put(op, gp), await Zp.done, zp && zp.fid === op.fid || Qp(pp, op.fid), op
    }
    async function oo(pp) {
      const op = Yp(pp),
        gp = (await Np()).transaction(fp, "readwrite");
      await gp.objectStore(fp).delete(op), await gp.done
    }
    async function go(pp, op) {
      const gp = Yp(pp),
        Zp = (await Np()).transaction(fp, "readwrite"),
        Tp = Zp.objectStore(fp),
        zp = await Tp.get(gp),
        Op = op(zp);
      return void 0 === Op ? await Tp.delete(gp) : await Tp.put(Op, gp), await Zp.done, !Op || zp && zp.fid === Op.fid || Qp(pp, Op.fid), Op
    }
    async function Zo(pp) {
      let op;
      const gp = await go(pp.appConfig, (gp => {
        const Zp = function(pp) {
            const op = pp || {
              fid: Hp(),
              registrationStatus: 0
            };
            return Oo(op)
          }(gp),
          Tp = function(pp, op) {
            if (0 === op.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: op,
                  registrationPromise: Promise.reject(kp.create("app-offline"))
                }
              }
              const gp = {
                  fid: op.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Zp = async function(pp, op) {
                  try {
                    const gp = await async function(pp, op) {
                      let {
                        appConfig: gp,
                        heartbeatServiceProvider: Zp
                      } = pp, {
                        fid: Tp
                      } = op;
                      const zp = np(gp),
                        Op = Wp(gp),
                        Dp = Zp.getImmediate({
                          optional: !0
                        });
                      if (Dp) {
                        const pp = await Dp.getHeartbeatsHeader();
                        pp && Op.append("x-firebase-client", pp)
                      }
                      const ap = {
                          fid: Tp,
                          authVersion: sp,
                          appId: gp.appId,
                          sdkVersion: yp
                        },
                        Bp = {
                          method: "POST",
                          headers: Op,
                          body: JSON.stringify(ap)
                        },
                        Ip = await Gp((() => fetch(zp, Bp)));
                      if (Ip.ok) {
                        const pp = await Ip.json();
                        return {
                          fid: pp.fid || Tp,
                          registrationStatus: 2,
                          refreshToken: pp.refreshToken,
                          authToken: Xp(pp.authToken)
                        }
                      }
                      throw await mp("Create Installation", Ip)
                    }(pp, op);
                    return po(pp.appConfig, gp)
                  } catch (gp) {
                    throw Mp(gp) && 409 === gp.customData.serverCode ? await oo(pp.appConfig) : await po(pp.appConfig, {
                      fid: op.fid,
                      registrationStatus: 0
                    }), gp
                  }
                }(pp, gp);
              return {
                installationEntry: gp,
                registrationPromise: Zp
              }
            }
            return 1 === op.registrationStatus ? {
              installationEntry: op,
              registrationPromise: To(pp)
            } : {
              installationEntry: op
            }
          }(pp, Zp);
        return op = Tp.registrationPromise, Tp.installationEntry
      }));
      return "" === gp.fid ? {
        installationEntry: await op
      } : {
        installationEntry: gp,
        registrationPromise: op
      }
    }
    async function To(pp) {
      let op = await zo(pp.appConfig);
      for (; 1 === op.registrationStatus;) await wp(100), op = await zo(pp.appConfig);
      if (0 === op.registrationStatus) {
        const {
          installationEntry: op,
          registrationPromise: gp
        } = await Zo(pp);
        return gp || op
      }
      return op
    }

    function zo(pp) {
      return go(pp, (pp => {
        if (!pp) throw kp.create("installation-not-found");
        return Oo(pp)
      }))
    }

    function Oo(pp) {
      return 1 === (op = pp).registrationStatus && op.registrationTime + Ap < Date.now() ? {
        fid: pp.fid,
        registrationStatus: 0
      } : pp;
      var op
    }
    async function Do(pp, op) {
      let {
        appConfig: gp,
        heartbeatServiceProvider: Zp
      } = pp;
      const Tp = function(pp, op) {
          let {
            fid: gp
          } = op;
          return `${np(pp)}/${gp}/authTokens:generate`
        }(gp, op),
        zp = cp(gp, op),
        Op = Zp.getImmediate({
          optional: !0
        });
      if (Op) {
        const pp = await Op.getHeartbeatsHeader();
        pp && zp.append("x-firebase-client", pp)
      }
      const Dp = {
          installation: {
            sdkVersion: yp,
            appId: gp.appId
          }
        },
        ap = {
          method: "POST",
          headers: zp,
          body: JSON.stringify(Dp)
        },
        Bp = await Gp((() => fetch(Tp, ap)));
      if (Bp.ok) {
        return Xp(await Bp.json())
      }
      throw await mp("Generate Auth Token", Bp)
    }
    async function ao(pp) {
      let op, gp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Zp = await go(pp.appConfig, (Zp => {
        if (!Io(Zp)) throw kp.create("not-registered");
        const Tp = Zp.authToken;
        if (!gp && function(pp) {
            return 2 === pp.requestStatus && ! function(pp) {
              const op = Date.now();
              return op < pp.creationTime || pp.creationTime + pp.expiresIn < op + Jp
            }(pp)
          }(Tp)) return Zp;
        if (1 === Tp.requestStatus) return op = async function(pp, op) {
          let gp = await Bo(pp.appConfig);
          for (; 1 === gp.authToken.requestStatus;) await wp(100), gp = await Bo(pp.appConfig);
          const Zp = gp.authToken;
          return 0 === Zp.requestStatus ? ao(pp, op) : Zp
        }(pp, gp), Zp;
        {
          if (!navigator.onLine) throw kp.create("app-offline");
          const gp = function(pp) {
            const op = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, pp), {
              authToken: op
            })
          }(Zp);
          return op = async function(pp, op) {
            try {
              const gp = await Do(pp, op),
                Zp = Object.assign(Object.assign({}, op), {
                  authToken: gp
                });
              return await po(pp.appConfig, Zp), gp
            } catch (gp) {
              if (!Mp(gp) || 401 !== gp.customData.serverCode && 404 !== gp.customData.serverCode) {
                const gp = Object.assign(Object.assign({}, op), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await po(pp.appConfig, gp)
              } else await oo(pp.appConfig);
              throw gp
            }
          }(pp, gp), gp
        }
      }));
      return op ? await op : Zp.authToken
    }

    function Bo(pp) {
      return go(pp, (pp => {
        if (!Io(pp)) throw kp.create("not-registered");
        const op = pp.authToken;
        return 1 === (gp = op).requestStatus && gp.requestTime + Ap < Date.now() ? Object.assign(Object.assign({}, pp), {
          authToken: {
            requestStatus: 0
          }
        }) : pp;
        var gp
      }))
    }

    function Io(pp) {
      return void 0 !== pp && 2 === pp.registrationStatus
    }
    async function bo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const gp = pp;
      await async function(pp) {
        const {
          registrationPromise: op
        } = await Zo(pp);
        op && await op
      }(gp);
      return (await ao(gp, op)).token
    }

    function jo(pp) {
      return kp.create("missing-app-config-values", {
        valueName: pp
      })
    }
    const qo = "installations",
      Co = pp => {
        const op = pp.getProvider("app").getImmediate(),
          gp = function(pp) {
            if (!pp || !pp.options) throw jo("App Configuration");
            if (!pp.name) throw jo("App Name");
            const op = ["projectId", "apiKey", "appId"];
            for (const gp of op)
              if (!pp.options[gp]) throw jo(gp);
            return {
              appName: pp.name,
              projectId: pp.options.projectId,
              apiKey: pp.options.apiKey,
              appId: pp.options.appId
            }
          }(op);
        return {
          app: op,
          appConfig: gp,
          heartbeatServiceProvider: (0, Zp.y)(op, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      io = pp => {
        const op = pp.getProvider("app").getImmediate(),
          gp = (0, Zp.y)(op, qo).getImmediate();
        return {
          getId: () => async function(pp) {
            const op = pp,
              {
                installationEntry: gp,
                registrationPromise: Zp
              } = await Zo(op);
            return Zp ? Zp.catch(console.error) : ao(op).catch(console.error), gp.fid
          }(gp),
          getToken: pp => bo(gp, pp)
        }
      };
    (0, Zp.B)(new Op.g(qo, Co, "PUBLIC")), (0, Zp.B)(new Op.g("installations-internal", io, "PRIVATE")), (0, Zp.R)(Rp, Fp), (0, Zp.R)(Rp, Fp, "esm2017");
    const Uo = "analytics",
      ro = "https://www.googletagmanager.com/gtag/js",
      Vo = new Tp.e("@firebase/analytics"),
      vo = {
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
      So = new zp.e("analytics", "Analytics", vo);

    function Ro(pp) {
      if (!pp.startsWith(ro)) {
        const op = So.create("invalid-gtag-resource", {
          gtagURL: pp
        });
        return Vo.warn(op.message), ""
      }
      return pp
    }

    function Fo(pp) {
      return Promise.all(pp.map((pp => pp.catch((pp => pp)))))
    }

    function Ao(pp, op) {
      const gp = function(pp, op) {
          let gp;
          return window.trustedTypes && (gp = window.trustedTypes.createPolicy(pp, op)), gp
        }("firebase-js-sdk-policy", {
          createScriptURL: Ro
        }),
        Zp = document.createElement("script"),
        Tp = `${ro}?l=${pp}&id=${op}`;
      Zp.src = gp ? null === gp || void 0 === gp ? void 0 : gp.createScriptURL(Tp) : Tp, Zp.async = !0, document.head.appendChild(Zp)
    }

    function yo(pp, op, gp, Zp) {
      return async function(Tp) {
        try {
          for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
          if ("event" === Tp) {
            const [Zp, Tp] = Op;
            await async function(pp, op, gp, Zp, Tp) {
              try {
                let zp = [];
                if (Tp && Tp.send_to) {
                  let pp = Tp.send_to;
                  Array.isArray(pp) || (pp = [pp]);
                  const Zp = await Fo(gp);
                  for (const gp of pp) {
                    const pp = Zp.find((pp => pp.measurementId === gp)),
                      Tp = pp && op[pp.appId];
                    if (!Tp) {
                      zp = [];
                      break
                    }
                    zp.push(Tp)
                  }
                }
                0 === zp.length && (zp = Object.values(op)), await Promise.all(zp), pp("event", Zp, Tp || {})
              } catch (zp) {
                Vo.error(zp)
              }
            }(pp, op, gp, Zp, Tp)
          } else if ("config" === Tp) {
            const [Tp, zp] = Op;
            await async function(pp, op, gp, Zp, Tp, zp) {
              const Op = Zp[Tp];
              try {
                if (Op) await op[Op];
                else {
                  const pp = (await Fo(gp)).find((pp => pp.measurementId === Tp));
                  pp && await op[pp.appId]
                }
              } catch (Dp) {
                Vo.error(Dp)
              }
              pp("config", Tp, zp)
            }(pp, op, gp, Zp, Tp, zp)
          } else if ("consent" === Tp) {
            const [op] = Op;
            pp("consent", "update", op)
          } else if ("get" === Tp) {
            const [op, gp, Zp] = Op;
            pp("get", op, gp, Zp)
          } else if ("set" === Tp) {
            const [op] = Op;
            pp("set", op)
          } else pp(Tp, ...Op)
        } catch (ap) {
          Vo.error(ap)
        }
      }
    }
    const so = new class {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = pp, this.intervalMillis = op
      }
      getThrottleMetadata(pp) {
        return this.throttleMetadata[pp]
      }
      setThrottleMetadata(pp, op) {
        this.throttleMetadata[pp] = op
      }
      deleteThrottleMetadata(pp) {
        delete this.throttleMetadata[pp]
      }
    };

    function Jo(pp) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": pp
      })
    }
    async function Lo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : so,
        gp = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Zp,
        apiKey: Tp,
        measurementId: zp
      } = pp.options;
      if (!Zp) throw So.create("no-app-id");
      if (!Tp) {
        if (zp) return {
          measurementId: zp,
          appId: Zp
        };
        throw So.create("no-api-key")
      }
      const Op = op.getThrottleMetadata(Zp) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Dp = new Mo;
      return setTimeout((async () => {
        Dp.abort()
      }), void 0 !== gp ? gp : 6e4), ko({
        appId: Zp,
        apiKey: Tp,
        measurementId: zp
      }, Op, Dp, op)
    }
    async function ko(pp, op, gp) {
      let {
        throttleEndTimeMillis: Zp,
        backoffCount: Tp
      } = op, Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : so;
      var Dp;
      const {
        appId: ap,
        measurementId: Bp
      } = pp;
      try {
        await
        function(pp, op) {
          return new Promise(((gp, Zp) => {
            const Tp = Math.max(op - Date.now(), 0),
              zp = setTimeout(gp, Tp);
            pp.addEventListener((() => {
              clearTimeout(zp), Zp(So.create("fetch-throttle", {
                throttleEndTimeMillis: op
              }))
            }))
          }))
        }(gp, Zp)
      } catch (Ip) {
        if (Bp) return Vo.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Bp} provided in the "measurementId" field in the local Firebase config. [${null===Ip||void 0===Ip?void 0:Ip.message}]`), {
          appId: ap,
          measurementId: Bp
        };
        throw Ip
      }
      try {
        const op = await async function(pp) {
          var op;
          const {
            appId: gp,
            apiKey: Zp
          } = pp, Tp = {
            method: "GET",
            headers: Jo(Zp)
          }, zp = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", gp), Op = await fetch(zp, Tp);
          if (200 !== Op.status && 304 !== Op.status) {
            let pp = "";
            try {
              const gp = await Op.json();
              (null === (op = gp.error) || void 0 === op ? void 0 : op.message) && (pp = gp.error.message)
            } catch (Dp) {}
            throw So.create("config-fetch-failed", {
              httpStatus: Op.status,
              responseMessage: pp
            })
          }
          return Op.json()
        }(pp);
        return Op.deleteThrottleMetadata(ap), op
      } catch (Ip) {
        const op = Ip;
        if (! function(pp) {
            if (!(pp instanceof zp.h) || !pp.customData) return !1;
            const op = Number(pp.customData.httpStatus);
            return 429 === op || 500 === op || 503 === op || 504 === op
          }(op)) {
          if (Op.deleteThrottleMetadata(ap), Bp) return Vo.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Bp} provided in the "measurementId" field in the local Firebase config. [${null===op||void 0===op?void 0:op.message}]`), {
            appId: ap,
            measurementId: Bp
          };
          throw Ip
        }
        const Zp = 503 === Number(null === (Dp = null === op || void 0 === op ? void 0 : op.customData) || void 0 === Dp ? void 0 : Dp.httpStatus) ? (0, zp.s)(Tp, Op.intervalMillis, 30) : (0, zp.s)(Tp, Op.intervalMillis),
          lp = {
            throttleEndTimeMillis: Date.now() + Zp,
            backoffCount: Tp + 1
          };
        return Op.setThrottleMetadata(ap, lp), Vo.debug(`Calling attemptFetch again in ${Zp} millis`), ko(pp, lp, gp, Op)
      }
    }
    class Mo {
      constructor() {
        this.listeners = []
      }
      addEventListener(pp) {
        this.listeners.push(pp)
      }
      abort() {
        this.listeners.forEach((pp => pp()))
      }
    }
    let no, Xo;

    function mo(pp) {
      Xo = pp
    }

    function Wo(pp) {
      no = pp
    }
    async function co(pp, op, gp, Zp, Tp, Op, Dp) {
      var ap;
      const Bp = Lo(pp);
      Bp.then((op => {
        gp[op.measurementId] = op.appId, pp.options.measurementId && op.measurementId !== pp.options.measurementId && Vo.warn(`The measurement ID in the local Firebase config (${pp.options.measurementId}) does not match the measurement ID fetched from the server (${op.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((pp => Vo.error(pp))), op.push(Bp);
      const Ip = async function() {
        if (!(0, zp.V)()) return Vo.warn(So.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, zp.ib)()
        } catch (pp) {
          return Vo.warn(So.create("indexeddb-unavailable", {
            errorInfo: null === pp || void 0 === pp ? void 0 : pp.toString()
          }).message), !1
        }
        return !0
      }().then((pp => pp ? Zp.getId() : void 0)), [lp, bp] = await Promise.all([Bp, Ip]);
      (function(pp) {
        const op = window.document.getElementsByTagName("script");
        for (const gp of Object.values(op))
          if (gp.src && gp.src.includes(ro) && gp.src.includes(pp)) return gp;
        return null
      })(Op) || Ao(Op, lp.measurementId), Xo && (Tp("consent", "default", Xo), mo(void 0)), Tp("js", new Date);
      const jp = null !== (ap = null === Dp || void 0 === Dp ? void 0 : Dp.config) && void 0 !== ap ? ap : {};
      return jp.origin = "firebase", jp.update = !0, null != bp && (jp.firebase_id = bp), Tp("config", lp.measurementId, jp), no && (Tp("set", no), Wo(void 0)), lp.measurementId
    }
    class Go {
      constructor(pp) {
        this.app = pp
      }
      _delete() {
        return delete wo[this.app.options.appId], Promise.resolve()
      }
    }
    let wo = {},
      Po = [];
    const Ho = {};
    let uo, Yo, xo = "dataLayer",
      Qo = "gtag",
      Eo = !1;

    function ho(pp) {
      if (Eo) throw So.create("already-initialized");
      pp.dataLayerName && (xo = pp.dataLayerName), pp.gtagName && (Qo = pp.gtagName)
    }

    function to(pp, op, gp) {
      ! function() {
        const pp = [];
        if ((0, zp.M)() && pp.push("This is a browser extension environment."), (0, zp.j)() || pp.push("Cookies are not available."), pp.length > 0) {
          const op = pp.map(((pp, op) => `(${op+1}) ${pp}`)).join(" "),
            gp = So.create("invalid-analytics-context", {
              errorInfo: op
            });
          Vo.warn(gp.message)
        }
      }();
      const Zp = pp.options.appId;
      if (!Zp) throw So.create("no-app-id");
      if (!pp.options.apiKey) {
        if (!pp.options.measurementId) throw So.create("no-api-key");
        Vo.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${pp.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != wo[Zp]) throw So.create("already-exists", {
        id: Zp
      });
      if (!Eo) {
        ! function(pp) {
          let op = [];
          Array.isArray(window[pp]) ? op = window[pp] : window[pp] = op
        }(xo);
        const {
          wrappedGtag: pp,
          gtagCore: op
        } = function(pp, op, gp, Zp, Tp) {
          let zp = function() {
            for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
            window[Zp].push(arguments)
          };
          return window[Tp] && "function" === typeof window[Tp] && (zp = window[Tp]), window[Tp] = yo(zp, pp, op, gp), {
            gtagCore: zp,
            wrappedGtag: window[Tp]
          }
        }(wo, Po, Ho, xo, Qo);
        Yo = pp, uo = op, Eo = !0
      }
      wo[Zp] = co(pp, Po, Ho, op, uo, xo, gp);
      return new Go(pp)
    }

    function eo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zp.K)();
      pp = (0, zp.G)(pp);
      const op = (0, Zp.y)(pp, Uo);
      return op.isInitialized() ? op.getImmediate() : fo(pp)
    }

    function fo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gp = (0, Zp.y)(pp, Uo);
      if (gp.isInitialized()) {
        const pp = gp.getImmediate();
        if ((0, zp.v)(op, gp.getOptions())) return pp;
        throw So.create("already-initialized")
      }
      return gp.initialize({
        options: op
      })
    }
    async function Ko() {
      if ((0, zp.M)()) return !1;
      if (!(0, zp.j)()) return !1;
      if (!(0, zp.V)()) return !1;
      try {
        return await (0, zp.ib)()
      } catch (pp) {
        return !1
      }
    }

    function No(pp, op, gp) {
      pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
        if (Zp && Zp.global) return pp("set", {
          screen_name: gp
        }), Promise.resolve();
        pp("config", await op, {
          update: !0,
          screen_name: gp
        })
      }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
    }
    async function pg(pp) {
      return pp = (0, zp.G)(pp), async function(pp, op) {
        const gp = await op;
        return new Promise(((op, Zp) => {
          pp("get", gp, "client_id", (pp => {
            pp || Zp(So.create("no-client-id")), op(pp)
          }))
        }))
      }(Yo, wo[pp.app.options.appId])
    }

    function og(pp, op, gp) {
      pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
        if (Zp && Zp.global) return pp("set", {
          user_id: gp
        }), Promise.resolve();
        pp("config", await op, {
          update: !0,
          user_id: gp
        })
      }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
    }

    function gg(pp, op, gp) {
      pp = (0, zp.G)(pp), async function(pp, op, gp, Zp) {
        if (Zp && Zp.global) {
          const op = {};
          for (const pp of Object.keys(gp)) op[`user_properties.${pp}`] = gp[pp];
          return pp("set", op), Promise.resolve()
        }
        pp("config", await op, {
          update: !0,
          user_properties: gp
        })
      }(Yo, wo[pp.app.options.appId], op, gp).catch((pp => Vo.error(pp)))
    }

    function Zg(pp, op) {
      pp = (0, zp.G)(pp), async function(pp, op) {
        const gp = await pp;
        window[`ga-disable-${gp}`] = !op
      }(wo[pp.app.options.appId], op).catch((pp => Vo.error(pp)))
    }

    function Tg(pp) {
      Yo ? Yo("set", pp) : Wo(pp)
    }

    function zg(pp, op, gp, Zp) {
      pp = (0, zp.G)(pp), async function(pp, op, gp, Zp, Tp) {
        if (Tp && Tp.global) pp("event", gp, Zp);
        else {
          const Tp = await op;
          pp("event", gp, Object.assign(Object.assign({}, Zp), {
            send_to: Tp
          }))
        }
      }(Yo, wo[pp.app.options.appId], op, gp, Zp).catch((pp => Vo.error(pp)))
    }

    function Og(pp) {
      Yo ? Yo("consent", "update", pp) : mo(pp)
    }
    const Dg = "@firebase/analytics",
      ag = "0.10.0";
    (0, Zp.B)(new Op.g(Uo, ((pp, op) => {
      let {
        options: gp
      } = op;
      return to(pp.getProvider("app").getImmediate(), pp.getProvider("installations-internal").getImmediate(), gp)
    }), "PUBLIC")), (0, Zp.B)(new Op.g("analytics-internal", (function(pp) {
      try {
        const op = pp.getProvider(Uo).getImmediate();
        return {
          logEvent: (pp, gp, Zp) => zg(op, pp, gp, Zp)
        }
      } catch (op) {
        throw So.create("interop-component-reg-failed", {
          reason: op
        })
      }
    }), "PRIVATE")), (0, Zp.R)(Dg, ag), (0, Zp.R)(Dg, ag, "esm2017")
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);