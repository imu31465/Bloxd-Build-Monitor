export const id = 41;
export const ids = [41];
export const modules = {
  8455: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BaseExtension: () => dd,
      BaseInstrumentation: () => xd,
      BaseTransport: () => xJ,
      CSPInstrumentation: () => Hf,
      ConsoleInstrumentation: () => yd,
      ConsoleTransport: () => YJ,
      EVENT_CLICK: () => pj,
      EVENT_NAVIGATION: () => uj,
      EVENT_ROUTE_CHANGE: () => Wj,
      EVENT_SESSION_EXTEND: () => Sj,
      EVENT_SESSION_RESUME: () => Rj,
      EVENT_SESSION_START: () => ej,
      EVENT_VIEW_CHANGED: () => gj,
      ErrorsInstrumentation: () => Cd,
      FetchTransport: () => SJ,
      InternalLoggerLevel: () => kj,
      LogLevel: () => ud,
      MAX_SESSION_PERSISTENCE_TIME: () => rs,
      NavigationInstrumentation: () => kf,
      Observable: () => pd,
      PerformanceInstrumentation: () => tx,
      PersistentSessionsManager: () => zj,
      SESSION_EXPIRATION_TIME: () => Gs,
      SESSION_INACTIVITY_TIME: () => Ys,
      STORAGE_KEY: () => Bs,
      SessionInstrumentation: () => Jd,
      TransportItemType: () => fJ,
      UserActionInstrumentation: () => Wf,
      UserActionState: () => Ff,
      VERSION: () => fd,
      ViewInstrumentation: () => zd,
      VolatileSessionsManager: () => aj,
      WebVitalsInstrumentation: () => Cx,
      allLogLevels: () => ed,
      browserMeta: () => Df,
      buildStackFrame: () => Bd,
      captureMetas: () => oJ,
      createInternalLogger: () => vJ,
      createPromiseBuffer: () => FJ,
      createSession: () => jJ,
      deepEqual: () => Oj,
      defaultEventDomain: () => fs,
      defaultExceptionType: () => Wd,
      defaultGlobalObjectKey: () => UJ,
      defaultInternalLoggerLevel: () => nj,
      defaultLogLevel: () => gd,
      faro: () => Vs,
      genShortID: () => ij,
      getCurrentTimestamp: () => Lj,
      getDataFromSafariExtensions: () => Kd,
      getIgnoreUrls: () => Ms,
      getInternalFaroFromGlobalObject: () => Ks,
      getStackFramesFromError: () => Ld,
      getTransportBody: () => GJ,
      getUrlFromResource: () => hs,
      getWebInstrumentations: () => Pf,
      globalObject: () => qs,
      initializeFaro: () => xB,
      internalGlobalObjectKey: () => Ns,
      isArray: () => vs,
      isBoolean: () => bs,
      isDomError: () => ls,
      isDomException: () => os,
      isElement: () => Is,
      isElementDefined: () => ms,
      cE: () => ns,
      isError: () => zs,
      isErrorDefined: () => As,
      isErrorEvent: () => as,
      isEvent: () => Cs,
      isEventDefined: () => Zs,
      isFunction: () => Hs,
      isInstanceOf: () => ps,
      isInt: () => Ss,
      isInternalFaroOnGlobalObject: () => Ls,
      isMap: () => ks,
      isMapDefined: () => Qs,
      isNull: () => gs,
      isNumber: () => Rs,
      isObject: () => cs,
      isPrimitive: () => ys,
      isRegExp: () => Us,
      isString: () => es,
      isSymbol: () => Ws,
      isSyntheticEvent: () => Ps,
      isThenable: () => Ts,
      isToString: () => Os,
      isTypeof: () => is,
      isUndefined: () => us,
      makeCoreConfig: () => ZJ,
      noop: () => Qj,
      osMeta: () => sJ,
      parseStacktrace: () => Vd,
      sdkMeta: () => dJ,
      setInternalFaroOnGlobalObject: () => ws,
      transportItemTypeToBodyKey: () => JJ,
      unknownString: () => Ad,
      userActionDataAttribute: () => hx,
      userActionTimeoutDataAttribute: () => Dx
    });
    const fs = "browser",
      Bs = "com.grafana.faro.session",
      Gs = 144e5,
      Ys = 9e5,
      Xs = 1e3,
      rs = Ys,
      Es = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: rs
      };
    const qs = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof xs.g ? xs.g : "undefined" !== typeof self ? self : void 0;
    const Ns = "_faroInternal";

    function Ks() {
      return qs[Ns]
    }

    function ws(ss) {
      ss.config.isolate ? ss.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ss.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(qs, Ns, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ss
      }))
    }

    function Ls() {
      return Ns in qs
    }
    let Vs = {
      api: {
        pushLog: () => {},
        pushError: () => {},
        changeStacktraceParser: () => {},
        getStacktraceParser: () => {},
        pushMeasurement: () => {},
        pushTraces: () => {},
        getOTEL: () => {},
        getTraceContext: () => {},
        initOTEL: () => {},
        isOTELInitialized: () => !1,
        setUser: () => {},
        resetUser: () => {},
        setSession: () => {},
        resetSession: () => {},
        getSession: () => {},
        setView: () => {},
        getView: () => {},
        setPage: () => {},
        getPage: () => {},
        pushEvent: () => {},
        startUserAction: () => {},
        getActiveUserAction: () => {}
      }
    };

    function Fs(ss, ds, xs, fs, Bs, Gs, Ys) {
      return ds.debug("Initializing Faro"), Vs = {
          api: Gs,
          config: xs,
          instrumentations: Ys,
          internalLogger: ds,
          metas: fs,
          pause: Bs.pause,
          transports: Bs,
          unpatchedConsole: ss,
          unpause: Bs.unpause
        }, ws(Vs),
        function(ss) {
          if (ss.config.preventGlobalExposure) ss.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ss.internalLogger.debug(`Registering public faro reference in the global scope using "${ss.config.globalObjectKey}" key`), ss.config.globalObjectKey in qs) return void ss.internalLogger.warn(`Skipping global registration due to key "${ss.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(qs, ss.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ss
            })
          }
        }(Vs), Vs
    }

    function is(ss, ds) {
      return typeof ss === ds
    }

    function Os(ss, ds) {
      return Object.prototype.toString.call(ss) === `[object ${ds}]`
    }

    function ps(ss, ds) {
      try {
        return ss instanceof ds
      } catch (xs) {
        return !1
      }
    }
    const us = ss => is(ss, "undefined"),
      gs = ss => is(ss, "null"),
      es = ss => is(ss, "string"),
      Rs = ss => is(ss, "number") && !isNaN(ss) || is(ss, "bigint"),
      Ss = ss => Rs(ss) && Number.isInteger(ss),
      bs = ss => is(ss, "boolean"),
      Ws = ss => is(ss, "symbol"),
      cs = ss => !gs(ss) && is(ss, "object"),
      Hs = ss => is(ss, "function"),
      vs = ss => Os(ss, "Array"),
      Us = ss => Os(ss, "RegExp"),
      Ts = ss => Hs(null === ss || void 0 === ss ? void 0 : ss.then),
      ys = ss => !cs(ss) && !Hs(ss),
      Zs = "undefined" !== typeof Event,
      Cs = ss => Zs && ps(ss, Event),
      As = "undefined" !== typeof Error,
      zs = ss => As && ps(ss, Error),
      as = ss => Os(ss, "ErrorEvent"),
      ls = ss => Os(ss, "DOMError"),
      os = ss => Os(ss, "DOMException"),
      ms = "undefined" !== typeof Element,
      Is = ss => ms && ps(ss, Element),
      Qs = "undefined" !== typeof Map,
      ks = ss => Qs && ps(ss, Map),
      Ps = ss => cs(ss) && "nativeEvent" in ss && "preventDefault" in ss && "stopPropagation" in ss;

    function ns(ss) {
      return null == ss || (vs(ss) || es(ss) ? 0 === ss.length : !!cs(ss) && 0 === Object.keys(ss).length)
    }

    function Ms() {
      return Vs.transports.transports.flatMap((ss => ss.getIgnoreUrls()))
    }

    function ts() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Ms().some((ds => ss && null != ss.match(ds)))
    }

    function hs(ss) {
      return es(ss) ? ss : ss instanceof URL ? ss.href : !ns(ss) && Hs(null === ss || void 0 === ss ? void 0 : ss.toString) ? ss.toString() : void 0
    }
    const Ds = "sessionStorage",
      sj = "localStorage";

    function jj(ss) {
      try {
        let ds;
        ds = window[ss];
        const xs = "__faro_storage_test__";
        return ds.setItem(xs, xs), ds.removeItem(xs), !0
      } catch (xs) {
        var ds;
        return null === (ds = Vs.internalLogger) || void 0 === ds || ds.info(`Web storage of type ${ss} is not available. Reason: ${xs}`), !1
      }
    }

    function dj(ss, ds) {
      return Gj(ds) ? window[ds].getItem(ss) : null
    }

    function xj(ss, ds, xs) {
      if (Gj(xs)) try {
        window[xs].setItem(ss, ds)
      } catch (fs) {}
    }

    function fj(ss, ds) {
      Gj(ds) && window[ds].removeItem(ss)
    }
    const Jj = jj(sj),
      Bj = jj(Ds);

    function Gj(ss) {
      return ss === sj ? Jj : ss === Ds && Bj
    }

    function Yj(ss) {
      return Yj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Yj(ss)
    }

    function Xj(ss) {
      var ds = function(ss, ds) {
        if ("object" != Yj(ss) || !ss) return ss;
        var xs = ss[Symbol.toPrimitive];
        if (void 0 !== xs) {
          var fs = xs.call(ss, ds || "default");
          if ("object" != Yj(fs)) return fs;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ds ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Yj(ds) ? ds : ds + ""
    }

    function rj(ss, ds, xs) {
      return (ds = Xj(ds)) in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Ej(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function qj(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? Ej(Object(xs), !0).forEach((function(ds) {
          rj(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : Ej(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }

    function Nj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vs;
      var ds, xs, fs;
      const Bs = ss.config.sessionTracking,
        Gs = null !== (ds = null !== (xs = null === Bs || void 0 === Bs || null === (fs = Bs.sampler) || void 0 === fs ? void 0 : fs.call(Bs, {
          metas: ss.metas.value
        })) && void 0 !== xs ? xs : null === Bs || void 0 === Bs ? void 0 : Bs.samplingRate) && void 0 !== ds ? ds : 1,
        Ys = "number" === typeof Gs ? function(ss) {
          return Math.min(1, Math.max(0, ss))
        }(Gs) : 0;
      if (!(Ys > 0)) return !1;
      if (1 === Ys) return !0;
      try {
        const ss = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ss || void 0 === ss ? void 0 : ss.getRandomValues)) {
          const ds = new Uint32Array(1);
          return ss.getRandomValues(ds), ds[0] / Math.pow(2, 32) < Ys
        }
      } catch (Xs) {}
      return Math.random() < Ys
    }

    function Kj() {
      return Date.now()
    }

    function wj() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Lj() {
      return (new Date).toISOString()
    }

    function Vj(ss) {
      return new Date(ss).toISOString()
    }
    const Fj = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function ij() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ds = new Uint32Array(ss),
        xs = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === xs || void 0 === xs ? void 0 : xs.getRandomValues) xs.getRandomValues(ds);
      else
        for (let Bs = 0; Bs < ss; Bs++) ds[Bs] = Math.floor(4294967296 * Math.random());
      let fs = "";
      for (let Bs = 0; Bs < ss; Bs++) fs += Fj[ds[Bs] % 59];
      return fs
    }

    function Oj(ss, ds) {
      if (ss === ds) return !0;
      if (is(ss, "number") && isNaN(ss)) return is(ds, "number") && isNaN(ds);
      const xs = vs(ss),
        fs = vs(ds);
      if (xs !== fs) return !1;
      if (xs && fs) {
        const xs = ss.length;
        if (xs !== ds.length) return !1;
        for (let fs = xs; 0 !== fs--;)
          if (!Oj(ss[fs], ds[fs])) return !1;
        return !0
      }
      const Bs = cs(ss),
        Gs = cs(ds);
      if (Bs !== Gs) return !1;
      if (ss && ds && Bs && Gs) {
        const xs = Object.keys(ss),
          fs = Object.keys(ds);
        if (xs.length !== fs.length) return !1;
        for (let ss of xs)
          if (!fs.includes(ss)) return !1;
        for (let Bs of xs)
          if (!Oj(ss[Bs], ds[Bs])) return !1;
        return !0
      }
      return !1
    }
    const pj = "click",
      uj = "navigation",
      gj = "view_changed",
      ej = "session_start",
      Rj = "session_resume",
      Sj = "session_extend",
      bj = "service_name_override",
      Wj = "route_change";

    function cj() {
      let {
        sessionId: ss,
        started: ds,
        lastActivity: xs,
        isSampled: fs = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vs;
      var Gs;
      const Ys = Kj(),
        Xs = null === (Gs = Bs.config) || void 0 === Gs || null === (Gs = Gs.sessionTracking) || void 0 === Gs ? void 0 : Gs.generateSessionId;
      return null == ss && (ss = "function" === typeof Xs ? Xs() : ij()), {
        sessionId: ss,
        lastActivity: null !== xs && void 0 !== xs ? xs : Ys,
        started: null !== ds && void 0 !== ds ? ds : Ys,
        isSampled: fs
      }
    }

    function Hj(ss) {
      if (null == ss) return !1;
      const ds = Kj();
      return ds - ss.started < 144e5 && ds - ss.lastActivity < Ys
    }

    function vj(ss) {
      let {
        fetchUserSession: ds,
        storeUserSession: xs,
        adoptSession: fs,
        updateInterval: Bs = 0
      } = ss, Xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vs, rs = 0;
      return function() {
        let {
          forceSessionExtend: ss = !1,
          refreshActivity: Es = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var qs, Ns;
        if (!ds || !xs) return;
        const Ks = Kj();
        if (!ss && Ks < rs && rs - Ks <= Bs) return;
        const ws = Xs.config.sessionTracking,
          Ls = null === ws || void 0 === ws ? void 0 : ws.persistent;
        if (Ls && !Jj || !Ls && !Bj) return;
        const Vs = ds();
        if (rs = Math.min(Ks + Bs, (null !== (qs = null === Vs || void 0 === Vs ? void 0 : Vs.started) && void 0 !== qs ? qs : Ks) + Gs, (null !== (Ns = null === Vs || void 0 === Vs ? void 0 : Vs.lastActivity) && void 0 !== Ns ? Ns : Ks) + Ys), !1 === ss && Hj(Vs)) {
          var Fs;
          Es && xs(qj(qj({}, Vs), {}, {
            lastActivity: Ks
          }));
          const ss = null === (Fs = Xs.metas.value.session) || void 0 === Fs ? void 0 : Fs.id;
          null != fs && null != Vs.sessionMeta && Vs.sessionId !== ss && fs(Vs.sessionMeta)
        } else {
          var is, Os, ps;
          let ss = Tj(cj({
            isSampled: Nj(Xs)
          }, Xs), Vs, Xs);
          rs = Ks + Bs, xs(ss), null === (is = Xs.api) || void 0 === is || is.setSession(ss.sessionMeta), null === ws || void 0 === ws || null === (Os = ws.onSessionChange) || void 0 === Os || Os.call(ws, null !== (ps = null === Vs || void 0 === Vs ? void 0 : Vs.sessionMeta) && void 0 !== ps ? ps : null, ss.sessionMeta)
        }
      }
    }

    function Uj(ss) {
      let ds, {
          fetchUserSession: xs,
          storeUserSession: fs,
          updateInterval: Bs = 0
        } = ss,
        Gs = 0;
      return ss => {
        const Ys = Kj();
        if (ss === ds && Ys < Gs && Gs - Ys <= Bs) return;
        ds = ss, Gs = Ys + Bs;
        const Xs = xs();
        (null === Xs || void 0 === Xs ? void 0 : Xs.sessionId) === ss && Hj(Xs) && fs(qj(qj({}, Xs), {}, {
          lastActivity: Ys
        }))
      }
    }

    function Tj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vs;
      var fs, Bs, Gs, Ys, Xs, rs;
      const Es = qj(qj({}, ss), {}, {
          sessionMeta: {
            id: ss.sessionId,
            attributes: Zj(qj(qj(qj({}, null === (fs = xs.config.sessionTracking) || void 0 === fs || null === (fs = fs.session) || void 0 === fs ? void 0 : fs.attributes), null !== (Bs = null === (Gs = xs.metas.value.session) || void 0 === Gs ? void 0 : Gs.attributes) && void 0 !== Bs ? Bs : {}), {}, {
              isSampled: ss.isSampled.toString()
            }))
          }
        }),
        qs = null !== (Ys = null === (Xs = xs.metas.value.session) || void 0 === Xs ? void 0 : Xs.overrides) && void 0 !== Ys ? Ys : null === ds || void 0 === ds || null === (rs = ds.sessionMeta) || void 0 === rs ? void 0 : rs.overrides;
      ns(qs) || (Es.sessionMeta.overrides = qs);
      const Ns = null === ds || void 0 === ds ? void 0 : ds.sessionId;
      return null != Ns && (Es.sessionMeta.attributes.previousSession = Ns), Es
    }

    function yj(ss) {
      let {
        fetchUserSession: ds,
        storeUserSession: xs
      } = ss, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vs, Bs = !1;
      return function(ss) {
        if (Bs) return;
        const Gs = ss.session,
          Ys = ds();
        let Xs = null === Gs || void 0 === Gs ? void 0 : Gs.id;
        const rs = null === Gs || void 0 === Gs ? void 0 : Gs.attributes,
          Es = null === Gs || void 0 === Gs ? void 0 : Gs.overrides,
          qs = null === Ys || void 0 === Ys ? void 0 : Ys.sessionMeta,
          Ns = null === qs || void 0 === qs ? void 0 : qs.overrides,
          Ks = !!Es && !Oj(Es, Ns),
          ws = !!rs && !Oj(rs, null === qs || void 0 === qs ? void 0 : qs.attributes);
        if (Gs && Xs !== (null === Ys || void 0 === Ys ? void 0 : Ys.sessionId) || ws || Ks) {
          var Ls, Vs;
          const ss = null != Ys && Xs === Ys.sessionId,
            ds = Tj(ss ? Ys : cj({
              sessionId: Xs,
              isSampled: Nj(fs)
            }, fs), Ys, fs),
            Gs = null === Ys || void 0 === Ys || null === (Ls = Ys.sessionMeta) || void 0 === Ls || null === (Ls = Ls.attributes) || void 0 === Ls ? void 0 : Ls.previousSession;
          ss && null != Gs && Gs !== ds.sessionId && (ds.sessionMeta.attributes.previousSession = Gs), (null === (Vs = ds.sessionMeta.attributes) || void 0 === Vs ? void 0 : Vs.previousSession) === ds.sessionId && delete ds.sessionMeta.attributes.previousSession, xs(ds),
            function(ss, ds) {
              let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Bs, Gs, Ys;
              if (!ds) return;
              const Xs = xs.serviceName,
                rs = null !== (Bs = null !== (Gs = fs.serviceName) && void 0 !== Gs ? Gs : null === (Ys = ss.metas.value.app) || void 0 === Ys ? void 0 : Ys.name) && void 0 !== Bs ? Bs : "";
              Xs && Xs !== rs && ss.api.pushEvent(bj, {
                serviceName: Xs,
                previousServiceName: rs
              })
            }(fs, Ks, Es, Ns), Bs = !0;
          try {
            fs.api.setSession(ds.sessionMeta)
          } finally {
            Bs = !1
          }
        }
      }
    }

    function Zj(ss) {
      const ds = {};
      for (const xs of Object.keys(ss)) {
        const fs = ss[xs];
        void 0 !== fs && (ds[xs] = fs)
      }
      return ds
    }

    function Cj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ss && void 0 !== ss ? ss : {}, function() {
        const ss = new WeakSet;
        return function(ds, xs) {
          if (cs(xs) && null !== xs) {
            if (ss.has(xs)) return null;
            ss.add(xs)
          }
          return xs
        }
      }())
    }

    function Aj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ds = {};
      for (const [xs, fs] of Object.entries(ss)) ds[xs] = cs(fs) && null !== fs ? Cj(fs) : String(fs);
      return ds
    }
    var zj = class ss {
      constructor() {
        var ds = this;
        let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vs;
        this.context = xs, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ss => {
          this.adopting = !0;
          try {
            var ds;
            null === (ds = this.context.api) || void 0 === ds || ds.setSession(ss)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ds.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = Uj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Xs
        }), this.updateUserSession = vj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Xs
        }, xs), this.init()
      }
      static removeUserSession() {
        fj(Bs, ss.storageTypeLocal)
      }
      static storeUserSession(ds) {
        xj(Bs, Cj(ds), ss.storageTypeLocal)
      }
      static fetchUserSession() {
        const ds = dj(Bs, ss.storageTypeLocal);
        return ds ? JSON.parse(ds) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const ds = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            ds && this.recordActivity(ds)
          }
        })), this.context.metas.addListener(yj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    zj.storageTypeLocal = sj;
    var aj = class ss {
      constructor() {
        var ds = this;
        let xs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vs;
        this.context = xs, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ds.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = Uj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Xs
        }), this.updateUserSession = vj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Xs
        }, xs), this.init()
      }
      static removeUserSession() {
        fj(Bs, ss.storageTypeSession)
      }
      static storeUserSession(ds) {
        xj(Bs, Cj(ds), ss.storageTypeSession)
      }
      static fetchUserSession() {
        const ds = dj(Bs, ss.storageTypeSession);
        return ds ? JSON.parse(ds) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const ds = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            ds && this.recordActivity(ds)
          }
        })), this.context.metas.addListener(yj({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    aj.storageTypeSession = Ds;
    const lj = new WeakMap;

    function oj(ss) {
      let ds = lj.get(ss);
      if (!ds) {
        let xs = [],
          fs = [];
        ds = {
          addSessionUpdateListener: ss => {
            xs.push(ss)
          },
          removeSessionUpdateListener: ss => {
            xs = xs.filter((ds => ds !== ss))
          },
          notifySessionUpdate: ss => {
            xs.forEach((ds => ds(ss)))
          },
          shouldCapture: () => fs.every((ss => ss())),
          addCaptureFilter: ss => {
            fs.push(ss)
          },
          removeCaptureFilter: ss => {
            fs = fs.filter((ds => ds !== ss))
          }
        }, lj.set(ss, ds)
      }
      return ds
    }
    var mj = class {
      constructor(ss, ds, xs) {
        this.metas = ss, this.transports = ds, this.onActivate = xs, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ss => {
          var ds, xs, fs;
          const Bs = this.pending;
          var Gs, Ys;
          if ("overrides" === ss.type) return void(this.pending = {
            reset: null !== (Gs = null === Bs || void 0 === Bs ? void 0 : Bs.reset) && void 0 !== Gs && Gs,
            inheritOverrides: null === (Ys = null === Bs || void 0 === Bs ? void 0 : Bs.inheritOverrides) || void 0 === Ys || Ys,
            session: qj(qj({}, null === Bs || void 0 === Bs ? void 0 : Bs.session), {}, {
              overrides: qj(qj({}, null === Bs || void 0 === Bs ? void 0 : Bs.session.overrides), ss.overrides)
            })
          });
          const Xs = ss.session,
            rs = ns(Xs) || null != Xs && "id" in Xs && !Xs.id,
            Es = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.overrides) && void 0 !== ds ? ds : null === Bs || void 0 === Bs ? void 0 : Bs.session.overrides;
          this.pending = {
            reset: rs || !(null === Xs || void 0 === Xs ? void 0 : Xs.id) && null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.reset) && void 0 !== xs && xs,
            inheritOverrides: !(!ss.overrides && void 0 !== (null === Xs || void 0 === Xs ? void 0 : Xs.overrides)) && (null === (fs = null === Bs || void 0 === Bs ? void 0 : Bs.inheritOverrides) || void 0 === fs || fs),
            session: {
              id: null === Xs || void 0 === Xs ? void 0 : Xs.id,
              attributes: (null === Xs || void 0 === Xs ? void 0 : Xs.attributes) && qj({}, Xs.attributes),
              overrides: ss.overrides ? qj(qj({}, null === Bs || void 0 === Bs ? void 0 : Bs.session.overrides), ss.overrides) : Es && qj({}, Es)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ss, ds;
        this.waiting = !0, oj(this.metas).addSessionUpdateListener(this.recordUpdate), oj(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ss = (ds = this.metas).addCaptureListener) || void 0 === ss || ss.call(ds, this.activate), this.activate()
      }
      destroy() {
        var ss, ds;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), oj(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ss = (ds = this.metas).removeCaptureListener) || void 0 === ss || ss.call(ds, this.activate), oj(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Ij(ss) {
      return (null === ss || void 0 === ss ? void 0 : ss.persistent) ? zj : aj
    }

    function Qj() {}
    let kj = function(ss) {
      return ss[ss.OFF = 0] = "OFF", ss[ss.ERROR = 1] = "ERROR", ss[ss.WARN = 2] = "WARN", ss[ss.INFO = 3] = "INFO", ss[ss.VERBOSE = 4] = "VERBOSE", ss
    }({});
    const Pj = {
        debug: Qj,
        error: Qj,
        info: Qj,
        prefix: "Faro",
        warn: Qj
      },
      nj = 1;

    function Mj(ss) {
      return Mj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Mj(ss)
    }

    function tj(ss) {
      var ds = function(ss, ds) {
        if ("object" != Mj(ss) || !ss) return ss;
        var xs = ss[Symbol.toPrimitive];
        if (void 0 !== xs) {
          var fs = xs.call(ss, ds || "default");
          if ("object" != Mj(fs)) return fs;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ds ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Mj(ds) ? ds : ds + ""
    }

    function hj(ss, ds, xs) {
      return (ds = tj(ds)) in ss ? Object.defineProperty(ss, ds, {
        value: xs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ds] = xs, ss
    }

    function Dj(ss, ds) {
      var xs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var fs = Object.getOwnPropertySymbols(ss);
        ds && (fs = fs.filter((function(ds) {
          return Object.getOwnPropertyDescriptor(ss, ds).enumerable
        }))), xs.push.apply(xs, fs)
      }
      return xs
    }

    function sd(ss) {
      for (var ds = 1; ds < arguments.length; ds++) {
        var xs = null != arguments[ds] ? arguments[ds] : {};
        ds % 2 ? Dj(Object(xs), !0).forEach((function(ds) {
          hj(ss, ds, xs[ds])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(xs)) : Dj(Object(xs)).forEach((function(ds) {
          Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(xs, ds))
        }))
      }
      return ss
    }
    const jd = sd({}, console);
    var dd = class {
        constructor() {
          this.unpatchedConsole = jd, this.internalLogger = Pj, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.internalLogger.debug(`${this.name}\n`, ...ds)
        }
        logInfo() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.internalLogger.info(`${this.name}\n`, ...ds)
        }
        logWarn() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.internalLogger.warn(`${this.name}\n`, ...ds)
        }
        logError() {
          for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
          this.internalLogger.error(`${this.name}\n`, ...ds)
        }
      },
      xd = class extends dd {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const fd = "2.12.1";
    var Jd = class extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = fd, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ss) {
        var ds;
        const xs = ss.session;
        if (xs && xs.id !== (null === (ds = this.notifiedSession) || void 0 === ds ? void 0 : ds.id)) {
          var fs;
          if (this.isAdoptingSession()) return void(this.notifiedSession = xs);
          if (this.notifiedSession && this.notifiedSession.id === (null === (fs = xs.attributes) || void 0 === fs ? void 0 : fs.previousSession)) return this.api.pushEvent(Sj, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = xs);
          this.notifiedSession = xs, this.api.pushEvent(ej, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ss, ds, xs) {
        const fs = null === xs || void 0 === xs ? void 0 : xs.session;
        let Bs, Gs, Ys = ss.fetchUserSession();
        if (ds.persistent && ds.maxSessionPersistenceTime && Ys) {
          const ss = Kj();
          Ys.lastActivity < ss - ds.maxSessionPersistenceTime && (zj.removeUserSession(), Ys = null)
        }
        const Xs = Hj(Ys);
        if ((null === xs || void 0 === xs ? void 0 : xs.reset) || !Xs || (null === fs || void 0 === fs ? void 0 : fs.id) && fs.id !== (null === Ys || void 0 === Ys ? void 0 : Ys.sessionId)) {
          var rs, Es, qs, Ns, Ks, ws;
          Gs = cj({
            sessionId: (null === xs || void 0 === xs ? void 0 : xs.reset) ? void 0 : null !== (rs = null === fs || void 0 === fs ? void 0 : fs.id) && void 0 !== rs ? rs : null === (Es = ds.session) || void 0 === Es ? void 0 : Es.id,
            isSampled: Nj(this)
          }, this);
          const ss = Gs.sessionId,
            Ls = xs && Xs ? null === Ys || void 0 === Ys || null === (qs = Ys.sessionMeta) || void 0 === qs ? void 0 : qs.overrides : void 0,
            Vs = Ls ? qj(qj({}, null === (Ns = ds.session) || void 0 === Ns ? void 0 : Ns.overrides), Ls) : null === (Ks = ds.session) || void 0 === Ks ? void 0 : Ks.overrides;
          Gs.sessionMeta = qj({
            id: ss,
            attributes: qj({
              isSampled: Gs.isSampled.toString()
            }, null === (ws = ds.session) || void 0 === ws ? void 0 : ws.attributes)
          }, Vs ? {
            overrides: Vs
          } : {}), Bs = ej
        } else {
          var Ls, Vs;
          const ss = null === Ys || void 0 === Ys ? void 0 : Ys.sessionId;
          Gs = cj({
            sessionId: ss,
            isSampled: Ys.isSampled || !1,
            started: null === Ys || void 0 === Ys ? void 0 : Ys.started
          }, this);
          const xs = null === Ys || void 0 === Ys ? void 0 : Ys.sessionMeta,
            fs = qj(qj({}, null === (Ls = ds.session) || void 0 === Ls ? void 0 : Ls.overrides), null === xs || void 0 === xs ? void 0 : xs.overrides);
          Gs.sessionMeta = qj(qj({}, ds.session), {}, {
            id: ss,
            attributes: qj(qj(qj({}, null === (Vs = ds.session) || void 0 === Vs ? void 0 : Vs.attributes), null === xs || void 0 === xs ? void 0 : xs.attributes), {}, {
              isSampled: Gs.isSampled.toString()
            }),
            overrides: fs
          }), Bs = Rj
        }
        var Fs;
        if (fs && (Gs.sessionMeta = qj(qj({}, Gs.sessionMeta), {}, {
            attributes: qj(qj(qj({}, null === (Fs = Gs.sessionMeta) || void 0 === Fs ? void 0 : Fs.attributes), fs.attributes), {}, {
              isSampled: Gs.isSampled.toString()
            })
          }), fs.overrides)) {
          const ss = (null === xs || void 0 === xs ? void 0 : xs.inheritOverrides) ? qj(qj({}, Gs.sessionMeta.overrides), fs.overrides) : fs.overrides;
          Object.keys(ss).length > 0 ? Gs.sessionMeta.overrides = ss : delete Gs.sessionMeta.overrides
        }
        return {
          initialSession: Gs,
          lifecycleType: Bs
        }
      }
      registerBeforeSendHook(ss) {
        var ds;
        this.beforeSendHook = ds => {
          var xs, fs;
          const Bs = null === (xs = ds.meta.session) || void 0 === xs ? void 0 : xs.id;
          Bs && !this.transports.isPaused() && ss(Bs);
          const Gs = null === (fs = ds.meta.session) || void 0 === fs ? void 0 : fs.attributes;
          if (Gs && "true" === (null === Gs || void 0 === Gs ? void 0 : Gs.isSampled)) {
            var Ys;
            let ss = JSON.parse(JSON.stringify(ds));
            const xs = null === (Ys = ss.meta.session) || void 0 === Ys ? void 0 : Ys.attributes;
            var Xs;
            if (null === xs || void 0 === xs || delete xs.isSampled, 0 === Object.keys(null !== xs && void 0 !== xs ? xs : {}).length) null === (Xs = ss.meta.session) || void 0 === Xs || delete Xs.attributes;
            return ss
          }
          return null
        }, null === (ds = this.transports) || void 0 === ds || ds.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ss;
        this.logDebug("init session instrumentation");
        const ds = document.prerendering;
        var xs;
        if ((null === (ss = this.config.sessionTracking) || void 0 === ss ? void 0 : ss.enabled) && (ds || this.prerenderSession)) return null !== (xs = this.prerenderSession) && void 0 !== xs || (this.prerenderSession = new mj(this.metas, this.transports, (ss => {
          this.prerenderSession = void 0, this.initializeSession(ss)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ss) {
        const ds = this.config.sessionTracking;
        if (null === ds || void 0 === ds ? void 0 : ds.enabled) {
          var xs, fs;
          const Bs = Ij(ds),
            Gs = new Bs(this);
          this.isAdoptingSession = Gs.isAdopting, this.registerBeforeSendHook(Gs.recordActivity);
          const {
            initialSession: Ys,
            lifecycleType: Xs
          } = this.createInitialSession(Bs, ds, ss);
          Bs.storeUserSession(Ys);
          const rs = Ys.sessionMeta;
          this.notifiedSession = rs, this.api.setSession(rs), this.captureListener = () => {
            this.transports.isPaused() || Gs.updateSession({
              refreshActivity: !1
            })
          }, null === (xs = (fs = this.metas).addCaptureListener) || void 0 === xs || xs.call(fs, this.captureListener), Xs === ej && this.api.pushEvent(ej, {}, void 0, {
            skipDedupe: !0
          }), Xs === Rj && this.api.pushEvent(Rj, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ss, ds, xs;
        (null === (ss = this.prerenderSession) || void 0 === ss || ss.destroy(), this.captureListener) && (null === (ds = (xs = this.metas).removeCaptureListener) || void 0 === ds || ds.call(xs, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Bd(ss, ds, xs, fs) {
      const Bs = {
        filename: ss || document.location.href,
        function: ds || "?"
      };
      return void 0 !== xs && (Bs.lineno = xs), void 0 !== fs && (Bs.colno = fs), Bs
    }
    const Gd = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Yd = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Xd = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      rd = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ed = "safari-extension",
      qd = "safari-web-extension",
      Nd = /Minified React error #\d+;/i;

    function Kd(ss, ds) {
      const xs = null === ss || void 0 === ss ? void 0 : ss.includes(Ed),
        fs = !xs && (null === ss || void 0 === ss ? void 0 : ss.includes("safari-web-extension"));
      return xs || fs ? [(null === ss || void 0 === ss ? void 0 : ss.includes("@")) ? ss.split("@")[0] : ss, xs ? `${Ed}:${ds}` : `${qd}:${ds}`] : [ss, ds]
    }
    const wd = 1024;

    function Ld(ss) {
      let ds = [];
      ss.stacktrace ? ds = ss.stacktrace.split("\n").filter(((ss, ds) => ds % 2 === 0)) : ss.stack && (ds = ss.stack.split("\n"));
      const xs = ds.reduce(((ds, xs, fs) => {
        if (xs.length > wd) return ds;
        let Bs, Gs, Ys, Xs, rs;
        if (Bs = Gd.exec(xs)) {
          if (Gs = Bs[1], Ys = Bs[2], Xs = Bs[3], rs = Bs[4], null === Ys || void 0 === Ys ? void 0 : Ys.startsWith("eval")) {
            const ss = Yd.exec(Ys);
            ss && (Ys = ss[1], Xs = ss[2], rs = ss[3])
          }
          Ys = (null === Ys || void 0 === Ys ? void 0 : Ys.startsWith("address at ")) ? Ys.substring(11) : Ys, [Gs, Ys] = Kd(Gs, Ys)
        } else if (Bs = Xd.exec(xs)) {
          if (Gs = Bs[1], Ys = Bs[3], Xs = Bs[4], rs = Bs[5], Ys && Ys.includes(" > eval")) {
            const ss = rd.exec(Ys);
            ss && (Gs = Gs || "eval", Ys = ss[1], Xs = ss[2])
          } else 0 === fs && !rs && Rs(ss.columnNumber) && (rs = String(ss.columnNumber + 1));
          [Gs, Ys] = Kd(Gs, Ys)
        }
        return (Ys || Gs) && ds.push(Bd(Ys, Gs, Xs ? Number(Xs) : void 0, rs ? Number(rs) : void 0)), ds
      }), []);
      return Nd.test(ss.message) ? xs.slice(1) : xs
    }

    function Vd(ss) {
      return {
        frames: Ld(ss)
      }
    }
    const Fd = "http-request-start",
      Od = "http-request-end";
    var pd = class ss {
      constructor() {
        this.subscribers = []
      }
      subscribe(ss) {
        return this.subscribers.push(ss), {
          unsubscribe: () => this.unsubscribe(ss)
        }
      }
      unsubscribe(ss) {
        this.subscribers = this.subscribers.filter((ds => ds !== ss))
      }
      notify(ss) {
        this.subscribers.forEach((ds => ds(ss)))
      }
      first() {
        const ds = new ss,
          xs = ss => {
            ds.notify(ss), fs.unsubscribe()
          },
          fs = this.subscribe(xs),
          Bs = ds.unsubscribe.bind(ds);
        return this.withUnsubscribeOverride(ds, Bs, xs)
      }
      takeWhile(ds) {
        const xs = new ss,
          fs = ss => {
            ds(ss) ? xs.notify(ss) : xs.unsubscribe(fs)
          };
        this.subscribe(fs);
        const Bs = xs.unsubscribe.bind(xs);
        return this.withUnsubscribeOverride(xs, Bs, fs)
      }
      filter(ds) {
        const xs = new ss,
          fs = ss => {
            ds(ss) && xs.notify(ss)
          };
        this.subscribe(fs);
        const Bs = xs.unsubscribe.bind(xs);
        return this.withUnsubscribeOverride(xs, Bs, fs)
      }
      merge() {
        const ds = new ss,
          xs = [];
        for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
        Bs.forEach((ss => {
          const fs = ss.subscribe((ss => {
            ds.notify(ss)
          }));
          xs.push(fs)
        }));
        const Ys = ds.unsubscribeAll.bind(ds);
        return ds.unsubscribe = () => {
          xs.forEach((ss => ss.unsubscribe())), Ys()
        }, ds
      }
      withUnsubscribeOverride(ss, ds, xs) {
        return ss.unsubscribe = ss => {
          ds(ss), this.unsubscribe(xs)
        }, ss
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let ud = function(ss) {
      return ss.TRACE = "trace", ss.DEBUG = "debug", ss.INFO = "info", ss.LOG = "log", ss.WARN = "warn", ss.ERROR = "error", ss
    }({});
    const gd = "log",
      ed = ["trace", "debug", "info", "log", "warn", "error"];
    let Rd, Sd = !1;
    const bd = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Wd = "Error",
      cd = ss => ss.map((ss => cs(ss) ? Cj(ss) : String(ss))).join(" ");

    function Hd(ss) {
      let ds, xs, fs, Bs, Gs = [];
      if (as(ss) && ss.error) ds = ss.error.message, xs = ss.error.name, Gs = Ld(ss.error);
      else if ((fs = ls(ss)) || os(ss)) {
        const {
          name: Bs,
          message: Gs
        } = ss;
        xs = null !== Bs && void 0 !== Bs ? Bs : fs ? "DOMError" : "DOMException", ds = Gs ? `${xs}: ${Gs}` : xs
      } else zs(ss) ? (xs = ss.name, ds = ss.message, Gs = Ld(ss)) : (cs(ss) || (Bs = Cs(ss))) && (xs = Bs ? ss.constructor.name : void 0, ds = `Non-Error exception captured with keys: ${Object.keys(ss)}`);
      return [ds, xs, Gs]
    }

    function vd(ss) {
      const [ds, xs, fs, Bs, Gs] = ss;
      let Ys, Xs, rs = [];
      const Es = es(ds),
        qs = Bd(xs, "?", fs, Bs);
      return Gs || !Es ? ([Ys, Xs, rs] = Hd(null !== Gs && void 0 !== Gs ? Gs : ds), 0 === rs.length && (rs = [qs])) : Es && ([Ys, Xs] = function(ss) {
        var ds, xs;
        const fs = ss.match(bd),
          Bs = null !== (ds = null === fs || void 0 === fs ? void 0 : fs[1]) && void 0 !== ds ? ds : Wd;
        return [null !== (xs = null === fs || void 0 === fs ? void 0 : fs[2]) && void 0 !== xs ? xs : ss, Bs]
      }(ds), rs = [qs]), {
        value: Ys,
        type: Xs,
        stackFrames: rs
      }
    }

    function Ud(ss, ds) {
      return zs(ss[0]) ? vd(ss) : {
        value: ds(ss)
      }
    }
    const Td = ss => ss.map((ss => {
      try {
        return String(ss)
      } catch (ds) {
        return ""
      }
    })).join(" ");
    var yd = class ss extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = fd, this.errorSerializer = Td
      }
      initialize() {
        var ds, xs;
        const fs = this.config.consoleInstrumentation,
          Bs = (null === fs || void 0 === fs ? void 0 : fs.serializeErrors) || !!(null === fs || void 0 === fs ? void 0 : fs.errorSerializer);
        this.errorSerializer = Bs ? null !== (ds = null === fs || void 0 === fs ? void 0 : fs.errorSerializer) && void 0 !== ds ? ds : cd : Td;
        const Gs = null !== (xs = null === fs || void 0 === fs ? void 0 : fs.disabledLevels) && void 0 !== xs ? xs : ss.defaultDisabledLevels,
          Ys = function(ss) {
            if (Rd || (Rd = new pd), !Sd) {
              const ds = null !== ss && void 0 !== ss ? ss : jd;
              ed.forEach((ss => {
                console[ss] = function() {
                  for (var xs, fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
                  Rd.notify({
                    type: "console",
                    level: ss,
                    args: Bs
                  }), null === (xs = ds[ss]) || void 0 === xs || xs.apply(console, Bs)
                }
              })), Sd = !0
            }
            return Rd
          }(this.unpatchedConsole);
        this.subscription = Ys.subscribe((ds => {
          let {
            level: xs,
            args: Bs
          } = ds;
          if (!Gs.includes(xs)) try {
            if (xs !== ud.ERROR || (null === fs || void 0 === fs ? void 0 : fs.consoleErrorAsLog))
              if (xs === ud.ERROR && (null === fs || void 0 === fs ? void 0 : fs.consoleErrorAsLog)) {
                const {
                  value: ds,
                  type: fs,
                  stackFrames: Gs
                } = Ud(Bs, this.errorSerializer);
                this.api.pushLog(ds ? [ss.consoleErrorPrefix + ds] : Bs, {
                  level: xs,
                  context: {
                    value: null !== ds && void 0 !== ds ? ds : "",
                    type: null !== fs && void 0 !== fs ? fs : "",
                    stackFrames: (null === Gs || void 0 === Gs ? void 0 : Gs.length) ? cd(Gs) : ""
                  }
                })
              } else this.api.pushLog(Bs, {
                level: xs
              });
            else {
              const {
                value: ds,
                type: xs,
                stackFrames: fs
              } = Ud(Bs, this.errorSerializer);
              if (ds && !xs && !fs) return void this.api.pushError(new Error(ss.consoleErrorPrefix + ds));
              this.api.pushError(new Error(ss.consoleErrorPrefix + ds), {
                type: xs,
                stackFrames: fs
              })
            }
          } catch (Ys) {
            this.logError(Ys)
          }
        }))
      }
      destroy() {
        var ss;
        null === (ss = this.subscription) || void 0 === ss || ss.unsubscribe(), this.subscription = void 0
      }
    };
    yd.defaultDisabledLevels = [ud.DEBUG, ud.TRACE, ud.LOG], yd.consoleErrorPrefix = "console.error: ";
    const Zd = [];
    var Cd = class extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = fd
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ss) {
            const ds = window.onerror;
            window.onerror = function() {
              for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
              try {
                const {
                  value: ds,
                  type: xs,
                  stackFrames: Bs
                } = vd(fs), Gs = fs[4];
                if (ds) {
                  const fs = {
                    type: xs,
                    stackFrames: Bs
                  };
                  null != Gs && (fs.originalError = Gs), ss.pushError(new Error(ds), fs)
                }
              } finally {
                null === ds || void 0 === ds || ds.apply(window, fs)
              }
            }
          }(this.api),
          function(ss) {
            const ds = ds => {
              var xs;
              let fs, Bs, Gs = ds;
              if (Gs.reason) Gs = ds.reason;
              else if (null === (xs = ds.detail) || void 0 === xs ? void 0 : xs.reason) {
                var Ys;
                Gs = null === (Ys = ds.detail) || void 0 === Ys ? void 0 : Ys.reason
              }
              let Xs = [];
              ys(Gs) ? (fs = `Non-Error promise rejection captured with value: ${String(Gs)}`, Bs = "UnhandledRejection") : [fs, Bs, Xs] = Hd(Gs), fs && ss.pushError(new Error(fs), {
                type: Bs,
                stackFrames: Xs
              })
            };
            window.addEventListener("unhandledrejection", ds), Zd.push(ds)
          }(this.api)
      }
    };
    const Ad = "unknown";
    var zd = class extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = fd, this.waitingForActivation = !1, this.sendViewChangedEvent = ss => {
          var ds;
          if (this.waitingForActivation || document.prerendering) return;
          const xs = ss.view;
          if (xs && xs.name !== (null === (ds = this.notifiedView) || void 0 === ds ? void 0 : ds.name)) {
            var fs, Bs, Gs;
            const ss = null !== (fs = null === (Bs = this.notifiedView) || void 0 === Bs ? void 0 : Bs.name) && void 0 !== fs ? fs : Ad;
            this.notifiedView = xs, this.api.pushEvent(gj, {
              fromView: ss,
              toView: null !== (Gs = xs.name) && void 0 !== Gs ? Gs : Ad
            }, void 0, {
              skipDedupe: !0
            })
          }
        }, this.prerenderListener = () => {
          window.queueMicrotask((() => {
            this.waitingForActivation && (this.waitingForActivation = !1, this.sendViewChangedEvent(this.metas.value))
          }))
        }
      }
      initialize() {
        this.metas.addListener(this.sendViewChangedEvent), document.prerendering && (this.waitingForActivation = !0, document.addEventListener("prerenderingchange", this.prerenderListener, {
          once: !0
        }))
      }
      destroy() {
        this.waitingForActivation = !1, this.metas.removeListener(this.sendViewChangedEvent), document.removeEventListener("prerenderingchange", this.prerenderListener)
      }
    };
    class ld {
      t;
      o = 0;
      i = [];
      l(ss) {
        if (ss.hadRecentInput) return;
        const ds = this.i[0],
          xs = this.i.at(-1);
        this.o && ds && xs && ss.startTime - xs.startTime < 1e3 && ss.startTime - ds.startTime < 5e3 ? (this.o += ss.value, this.i.push(ss)) : (this.o = ss.value, this.i = [ss]), this.t?.(ss)
      }
    }
    const od = () => {
        const ss = performance.getEntriesByType("navigation")[0];
        if (ss && ss.responseStart > 0 && ss.responseStart < performance.now()) return ss
      },
      md = ss => {
        if ("loading" === document.readyState) return "loading";
        const ds = od();
        if (ds) {
          if (ss < ds.domInteractive) return "loading";
          if (0 === ds.domContentLoadedEventStart || ss < ds.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ds.domComplete || ss < ds.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Id = ss => {
        const ds = ss.nodeName;
        return 1 === ss.nodeType ? ds.toLowerCase() : ds.toUpperCase().replace(/^#/, "")
      },
      Qd = ss => {
        let ds = "";
        try {
          for (; 9 !== ss?.nodeType;) {
            const xs = ss,
              fs = xs.id ? "#" + xs.id : [Id(xs), ...Array.from(xs.classList ?? []).sort()].join(".");
            if (ds.length + fs.length > 99) return ds || fs;
            if (ds = ds ? fs + ">" + ds : fs, xs.id) break;
            ss = xs.parentNode
          }
        } catch {}
        return ds
      },
      kd = new WeakMap;

    function Pd(ss, ds) {
      let xs = kd.get(ds);
      return xs || (xs = new WeakMap, kd.set(ds, xs)), xs.get(ss) || xs.set(ss, new ds), xs.get(ss)
    }
    let nd = -1;
    const Md = () => nd,
      td = ss => {
        addEventListener("pageshow", (ds => {
          ds.persisted && (nd = ds.timeStamp, ss(ds))
        }), !0)
      },
      hd = (ss, ds, xs, fs) => {
        let Bs, Gs;
        return Ys => {
          ds.value >= 0 && (Ys || fs) && (Gs = ds.value - (Bs ?? 0), (Gs || void 0 === Bs) && (Bs = ds.value, ds.delta = Gs, ds.rating = ((ss, ds) => ss > ds[1] ? "poor" : ss > ds[0] ? "needs-improvement" : "good")(ds.value, xs), ss(ds)))
        }
      },
      Dd = ss => {
        requestAnimationFrame((() => requestAnimationFrame((() => ss()))))
      },
      sx = () => od()?.activationStart ?? 0;
    let jx = -1;
    const dx = new Set,
      xx = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      fx = ss => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ss.type)
            for (const ss of dx) ss();
          isFinite(jx) || (jx = "visibilitychange" === ss.type ? ss.timeStamp : 0, removeEventListener("prerenderingchange", fx, !0))
        }
      },
      Jx = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (jx = 1 / 0), jx < 0) {
          const ss = sx(),
            ds = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ds => "hidden" === ds.name && ds.startTime >= ss))?.startTime;
          jx = ds ?? xx(), addEventListener("visibilitychange", fx, !0), addEventListener("prerenderingchange", fx, !0), td((() => {
            setTimeout((() => {
              jx = xx()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return jx
          },
          onHidden(ss) {
            dx.add(ss)
          }
        }
      },
      Bx = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0,
          Gs = arguments.length > 5 ? arguments[5] : void 0,
          Ys = arguments.length > 6 ? arguments[6] : void 0;
        const Xs = od(),
          rs = Xs?.navigationId || 0;
        let Es = "navigate";
        return xs ? Es = xs : Md() >= 0 ? Es = "back-forward-cache" : Xs && (document.prerendering || sx() > 0 ? Es = "prerender" : document.wasDiscarded ? Es = "restore" : Xs.type && (Es = Xs.type.replace(/_/g, "-"))), {
          name: ss,
          value: ds,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Es,
          navigationId: fs || rs,
          navigationInteractionId: Bs,
          navigationURL: Gs || Xs?.name,
          navigationStartTime: Ys || 0
        }
      },
      Gx = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const fs = ss.filter((ss => PerformanceObserver.supportedEntryTypes.includes(ss)));
          if (fs.length > 0) {
            const ss = new PerformanceObserver((ss => {
              queueMicrotask((() => {
                const xs = ss.getEntries();
                fs.length > 1 && xs.sort(((ss, ds) => ss.startTime + ss.duration - (ds.startTime + ds.duration))), ds(xs)
              }))
            }));
            for (const ds of fs) ss.observe({
              type: ds,
              buffered: !0,
              ...xs
            });
            return ss
          }
        } catch {}
      },
      Yx = ss => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ss && ss.reportSoftNavs,
      Xx = (ss, ds) => {
        if (ss.set(ds.navigationId, ds), ss.size > 2) {
          const ds = ss.keys().next().value;
          void 0 !== ds && ss.delete(ds)
        }
      },
      rx = ss => {
        let ds = !1;
        return () => {
          ds || (ss(), ds = !0)
        }
      };
    class Ex {
      u
    }
    const qx = ss => {
        document.prerendering ? addEventListener("prerenderingchange", ss, !0) : ss()
      },
      Nx = [1800, 3e3],
      Kx = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = Yx(ds);
        qx((() => {
          const fs = Pd(ds, Ex),
            Bs = Jx();
          let Gs, Ys = Bx("FCP");
          const Xs = Gx(["paint"], (ss => {
            for (const ds of ss) "first-contentful-paint" === ds.name && (Xs.disconnect(), ds.startTime < Bs.firstHiddenTime && (Ys.value = Math.max(ds.startTime - sx(), 0), Ys.entries.push(ds), Ys.navigationId = ds.navigationId || Ys.navigationId, Gs(!0)))
          }));
          Xs && (Gs = hd(ss, Ys, Nx, ds.reportAllChanges), td((xs => {
            Ys = Bx("FCP", -1, "back-forward-cache", Ys.navigationId, Ys.navigationInteractionId, Ys.navigationURL, Md()), Gs = hd(ss, Ys, Nx, ds.reportAllChanges), Dd((() => {
              Ys.value = performance.now() - xs.timeStamp, Gs(!0)
            }))
          }))), xs && Gx(["soft-navigation"], (xs => {
            xs.forEach((xs => {
              fs.u && xs.navigationId && Xx(fs.u, xs);
              const Bs = Math.max((xs.presentationTime || xs.paintTime || 0) - xs.startTime, 0);
              Ys = Bx("FCP", Bs, "soft-navigation", xs.navigationId, xs.interactionId, xs.name, xs.startTime), Gs = hd(ss, Ys, Nx, ds.reportAllChanges), Gs(!0)
            }))
          }), ds)
        }))
      },
      wx = [.1, .25],
      Lx = ss => ss.find((ss => 1 === ss.node?.nodeType)) || ss[0];
    let Vx = 0,
      Fx = 1 / 0,
      ix = 0;
    const Ox = ss => {
      for (const ds of ss) ds.interactionId && (Fx = Math.min(Fx, ds.interactionId), ix = Math.max(ix, ds.interactionId), Vx = ix ? (ix - Fx) / 7 + 1 : 0)
    };
    let px;
    const ux = () => px ? Vx : performance.interactionCount ?? 0;
    class gx {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return ux() - this.h
      }
      D() {
        this.h = ux(), this.v.length = 0, this.p.clear()
      }
      S(ss) {
        const ds = this.T(),
          xs = Math.min(this.v.length - 1, Math.floor(ds / 50));
        return !ds || -1 !== xs || "soft-navigation" !== ss && "back-forward-cache" !== ss ? this.v[xs] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ss) {
        if (this.m?.(ss), !ss.interactionId) return;
        const ds = this.v.at(-1);
        let xs = this.p.get(ss.interactionId);
        if (xs || this.v.length < 10 || ss.duration > ds.k) {
          if (xs ? ss.duration > xs.k ? (xs.entries = [ss], xs.k = ss.duration) : ss.duration === xs.k && ss.startTime === xs.entries[0].startTime && xs.entries.push(ss) : (xs = {
              id: ss.interactionId,
              entries: [ss],
              k: ss.duration
            }, this.p.set(xs.id, xs), this.v.push(xs)), this.v.sort(((ss, ds) => ds.k - ss.k)), this.v.length > 10) {
            const ss = this.v.splice(10);
            for (const ds of ss) this.p.delete(ds.id)
          }
          this.M?.(xs)
        }
      }
    }
    const ex = ss => {
        const ds = "requestIdleCallback" in globalThis ? 1e3 : 0,
          xs = globalThis.requestIdleCallback || setTimeout,
          fs = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ss();
        else {
          const Bs = rx(ss);
          let Gs = -1;
          const Ys = () => {
            fs(Gs), Bs()
          };
          addEventListener("visibilitychange", Ys, {
            once: !0,
            capture: !0
          }), Gs = xs((() => {
            removeEventListener("visibilitychange", Ys, {
              capture: !0
            }), Bs()
          }), {
            timeout: ds
          })
        }
      },
      Rx = [200, 500],
      Sx = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = Pd(ds = Object.assign({}, ds), gx);
        let fs = [],
          Bs = [],
          Gs = 0;
        const Ys = new WeakMap,
          Xs = new WeakMap;
        let rs = !1;
        const Es = () => {
            rs || (rs = !0, ex(qs))
          },
          qs = () => {
            const ss = new Set(xs.v.map((ss => Ys.get(ss.entries[0])))),
              ds = Bs.length - 10;
            Bs = Bs.filter(((xs, fs) => fs >= ds || ss.has(xs)));
            const Xs = new Set;
            for (const xs of Bs) {
              const ss = Ns(xs.startTime, xs.processingEnd);
              for (const ds of ss) Xs.add(ds)
            }
            const Es = fs.length - 10;
            fs = fs.filter(((ss, ds) => Xs.has(ss) || ds >= Es && ss.startTime > Gs)), rs = !1
          };
        xs.m = ss => {
          const xs = ss.startTime + ss.duration;
          let fs;
          Gs = Math.max(Gs, ss.processingEnd);
          for (let Gs = Bs.length - 1; Gs >= 0; Gs--) {
            const Ys = Bs[Gs];
            if (Math.abs(xs - Ys.renderTime) <= 8) {
              fs = Ys, fs.startTime = Math.min(ss.startTime, fs.startTime), fs.processingStart = Math.min(ss.processingStart, fs.processingStart), fs.processingEnd = Math.max(ss.processingEnd, fs.processingEnd), ds.includeProcessedEventEntries && fs.entries.push(ss);
              break
            }
          }
          fs || (fs = {
            startTime: ss.startTime,
            processingStart: ss.processingStart,
            processingEnd: ss.processingEnd,
            renderTime: xs,
            entries: ds.includeProcessedEventEntries ? [ss] : []
          }, Bs.push(fs)), ss.interactionId && Ys.set(ss, fs), Es()
        }, xs.M = ss => {
          if (!Xs.get(ss)) {
            const xs = ss.entries.find((ss => ss.target))?.target;
            if (xs) {
              const fs = ds.generateTarget?.(xs) ?? Qd(xs);
              Xs.set(ss, fs)
            } else {
              const ds = ss.entries.find((ss => ss.targetSelector))?.targetSelector;
              ds && Xs.set(ss, ds)
            }
          }
        };
        const Ns = (ss, ds) => {
          const xs = [];
          for (const Bs of fs)
            if (!(Bs.startTime + Bs.duration < ss)) {
              if (Bs.startTime > ds) break;
              xs.push(Bs)
            } return xs
        };
        Gx(["long-animation-frame"], (ss => {
            fs = fs.concat(ss), Es()
          }), ds),
          function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const xs = Jx();
            qx((() => {
              "interactionCount" in performance || px || (px = Gx(["event"], Ox, {
                durationThreshold: 0
              }));
              let fs, Bs = Bx("INP");
              const Gs = Pd(ds, gx),
                Ys = (xs, Ys, Xs, rs, Es) => {
                  Gs.D(), Bs = Bx("INP", -1, xs, Ys, Xs, rs, Es), fs = hd(ss, Bs, Rx, ds.reportAllChanges)
                },
                Xs = () => {
                  const ss = Gs.S(Bs.navigationType);
                  ss && ss.k !== Bs.value && (Bs.value = ss.k, Bs.entries = ss.entries, fs())
                },
                rs = ss => {
                  Xs(), fs(!0), Ys("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                },
                Es = function(ss) {
                  let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ex((() => {
                    for (const ds of ss) "soft-navigation" !== ds.entryType ? Gs.l(ds) : rs(ds);
                    Xs(), ds && fs(!0)
                  }))
                },
                qs = ["event", "first-input"];
              Yx(ds) && qs.push("soft-navigation");
              const Ns = Gx(qs, Es, {
                ...ds,
                durationThreshold: ds.durationThreshold ?? 40
              });
              fs = hd(ss, Bs, Rx, ds.reportAllChanges), Ns && (xs.onHidden((() => {
                Es(Ns.takeRecords(), !0)
              })), td((() => {
                Ys("back-forward-cache", Bs.navigationId, Bs.navigationInteractionId, Bs.navigationURL, Md())
              })))
            }))
          }((ds => {
            ss((ss => {
              if (0 === ss.entries.length) {
                const ds = ss.navigationStartTime || 0,
                  xs = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ss.value,
                    loadState: md(ds)
                  };
                return Object.assign(ss, {
                  attribution: xs
                })
              }
              const ds = ss.entries[0],
                fs = Ys.get(ds),
                Bs = Math.max(fs.processingStart, ds.startTime),
                Gs = Math.max(ds.startTime + ds.duration, Bs),
                rs = Math.min(fs.processingEnd, Gs),
                Es = fs.entries.sort(((ss, ds) => ss.processingStart - ds.processingStart)),
                qs = Ns(ds.startTime, rs),
                Ks = xs.p.get(ds.interactionId),
                ws = {
                  interactionTarget: Xs.get(Ks),
                  interactionType: ds.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ds.startTime,
                  nextPaintTime: Gs,
                  processedEventEntries: Es,
                  longAnimationFrameEntries: qs,
                  inputDelay: Bs - ds.startTime,
                  processingDuration: rs - Bs,
                  presentationDelay: Gs - rs,
                  loadState: md(ds.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ss => {
                const ds = ss.interactionTime,
                  xs = ss.nextPaintTime;
                if (!ss.longAnimationFrameEntries?.length || !ds || !xs) return;
                const fs = ss.inputDelay,
                  Bs = ss.processingDuration;
                let Gs, Ys, Xs = 0,
                  rs = 0,
                  Es = 0,
                  qs = 0;
                for (const ws of ss.longAnimationFrameEntries) {
                  rs = rs + ws.startTime + ws.duration - ws.styleAndLayoutStart;
                  for (const ss of ws.scripts) {
                    const xs = ss.startTime + ss.duration;
                    if (xs < ds) continue;
                    const Es = xs - Math.max(ds, ss.startTime),
                      Ns = ss.duration ? Es / ss.duration * ss.forcedStyleAndLayoutDuration : 0;
                    Xs += Es - Ns, rs += Ns, Es > qs && (Ys = ss.startTime < ds + fs ? "input-delay" : ss.startTime >= ds + fs + Bs ? "presentation-delay" : "processing-duration", Gs = ss, qs = Es)
                  }
                }
                const Ns = ss.longAnimationFrameEntries.at(-1),
                  Ks = Ns ? Ns.startTime + Ns.duration : 0;
                Ks >= ds + fs + Bs && (Es = xs - Ks), Gs && Ys && (ss.longestScript = {
                  entry: Gs,
                  subpart: Ys,
                  intersectingDuration: qs
                }), ss.totalScriptDuration = Xs, ss.totalStyleAndLayoutDuration = rs, ss.totalPaintDuration = Es, ss.totalUnattributedDuration = xs - ds - Xs - rs - Es
              })(ws), Object.assign(ss, {
                attribution: ws
              })
            })(ds))
          }), ds)
      };
    class bx {
      m;
      u;
      l(ss) {
        this.m?.(ss)
      }
    }
    const Wx = [2500, 4e3];
    let cx = 50;
    const Hx = [];
    Gx(["resource"], (ss => {
      for (const ds of ss) Hx.push(ds), Hx.length > cx && Hx.shift()
    }));
    const vx = [800, 1800],
      Ux = ss => {
        document.prerendering ? qx((() => Ux(ss))) : "complete" !== document.readyState ? addEventListener("load", (() => Ux(ss)), !0) : setTimeout(ss)
      },
      Tx = "load_state",
      yx = "time_to_first_byte";
    var Zx = class {
        constructor(ss, ds) {
          this.corePushMeasurement = ss, this.webVitalConfig = ds
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ss;
          ! function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const xs = Pd(ds = Object.assign({}, ds), ld),
              fs = new WeakMap;
            xs.t = ss => {
                if (ss?.sources?.length) {
                  const xs = Lx(ss.sources),
                    Bs = xs?.node;
                  if (Bs) {
                    const ss = ds.generateTarget?.(Bs) ?? Qd(Bs);
                    fs.set(xs, ss)
                  }
                }
              },
              function(ss) {
                let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const xs = Jx();
                Kx(rx((() => {
                  let fs, Bs = Bx("CLS", 0);
                  const Gs = Pd(ds, ld),
                    Ys = (xs, Ys, Xs, rs, Es) => {
                      Bs = Bx("CLS", 0, xs, Ys, Xs, rs, Es), Gs.o = 0, fs = hd(ss, Bs, wx, ds.reportAllChanges)
                    },
                    Xs = function() {
                      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Gs.o > Bs.value && (Bs.value = Gs.o, Bs.entries = Gs.i), fs(ss)
                    },
                    rs = ss => {
                      Xs(!0), Ys("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                    },
                    Es = ss => {
                      for (const ds of ss) "soft-navigation" !== ds.entryType ? Gs.l(ds) : rs(ds);
                      Xs()
                    },
                    qs = ["layout-shift"];
                  Yx(ds) && qs.push("soft-navigation");
                  const Ns = Gx(qs, Es);
                  Ns && (fs = hd(ss, Bs, wx, ds.reportAllChanges), xs.onHidden((() => {
                    Es(Ns.takeRecords()), fs(!0)
                  })), td((() => {
                    Ys("back-forward-cache", Bs.navigationId, Bs.navigationInteractionId, Bs.navigationURL, Md()), Dd(fs)
                  })), setTimeout(fs))
                })))
              }((ds => {
                ss((ss => {
                  let ds = {};
                  if (ss.entries.length) {
                    const xs = ss.entries.reduce(((ss, ds) => ss.value > ds.value ? ss : ds));
                    if (xs?.sources?.length) {
                      const ss = Lx(xs.sources);
                      ss && (ds = {
                        largestShiftTarget: fs.get(ss),
                        largestShiftTime: xs.startTime,
                        largestShiftValue: xs.value,
                        largestShiftSource: ss,
                        largestShiftEntry: xs,
                        loadState: md(xs.startTime)
                      })
                    }
                  }
                  return Object.assign(ss, {
                    attribution: ds
                  })
                })(ds))
              }), ds)
          }((ss => {
            const {
              loadState: ds,
              largestShiftValue: xs,
              largestShiftTime: fs,
              largestShiftTarget: Bs
            } = ss.attribution, Gs = this.buildInitialValues(ss);
            this.addIfPresent(Gs, "largest_shift_value", xs), this.addIfPresent(Gs, "largest_shift_time", fs);
            const Ys = this.buildInitialContext(ss);
            this.addIfPresent(Ys, Tx, ds), this.addIfPresent(Ys, "largest_shift_target", Bs), this.pushMeasurement(Gs, Ys)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureFCP() {
          var ss;
          ! function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const xs = Pd(ds = Object.assign({}, ds), Ex);
            Yx(ds) && (xs.u = new Map), Kx((ds => {
              ss((ss => {
                let ds = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ss.value,
                  loadState: md(Md())
                };
                if ("soft-navigation" !== ss.navigationType) {
                  if (ss.entries.length) {
                    const xs = od(),
                      fs = ss.entries.at(-1);
                    if (xs) {
                      const Bs = xs.responseStart,
                        Gs = xs.activationStart || 0,
                        Ys = Math.max(0, Bs - Gs);
                      ds = {
                        timeToFirstByte: Ys,
                        firstByteToFCP: ss.value - Ys,
                        loadState: md(ss.entries[0].startTime),
                        navigationEntry: xs,
                        fcpEntry: fs
                      }
                    }
                  }
                } else {
                  const fs = xs.u?.get(ss.navigationId);
                  fs && (ds = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ss.value,
                    loadState: "complete",
                    navigationEntry: fs
                  })
                }
                return Object.assign(ss, {
                  attribution: ds
                })
              })(ds))
            }), ds)
          }((ss => {
            const {
              firstByteToFCP: ds,
              timeToFirstByte: xs,
              loadState: fs
            } = ss.attribution, Bs = this.buildInitialValues(ss);
            this.addIfPresent(Bs, "first_byte_to_fcp", ds), this.addIfPresent(Bs, yx, xs);
            const Gs = this.buildInitialContext(ss);
            this.addIfPresent(Gs, Tx, fs), this.pushMeasurement(Bs, Gs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureINP() {
          var ss;
          Sx((ss => {
            var ds;
            const {
              interactionTime: xs,
              presentationDelay: fs,
              inputDelay: Bs,
              processingDuration: Gs,
              nextPaintTime: Ys,
              loadState: Xs,
              interactionTarget: rs,
              interactionType: Es,
              totalScriptDuration: qs,
              totalStyleAndLayoutDuration: Ns,
              totalPaintDuration: Ks,
              totalUnattributedDuration: ws,
              longestScript: Ls
            } = ss.attribution, Vs = this.buildInitialValues(ss);
            this.addIfPresent(Vs, "interaction_time", xs), this.addIfPresent(Vs, "presentation_delay", fs), this.addIfPresent(Vs, "input_delay", Bs), this.addIfPresent(Vs, "processing_duration", Gs), this.addIfPresent(Vs, "next_paint_time", Ys), this.addNumberIfDefined(Vs, "total_script_duration", qs), this.addNumberIfDefined(Vs, "total_style_and_layout_duration", Ns), this.addNumberIfDefined(Vs, "total_paint_duration", Ks), this.addNumberIfDefined(Vs, "total_unattributed_duration", ws), this.addNumberIfDefined(Vs, "longest_script_intersecting_duration", null === Ls || void 0 === Ls ? void 0 : Ls.intersectingDuration);
            const Fs = this.buildInitialContext(ss);
            this.addIfPresent(Fs, Tx, Xs), this.addIfPresent(Fs, "interaction_target", rs), this.addIfPresent(Fs, "interaction_type", Es), this.addIfPresent(Fs, "longest_script_subpart", null === Ls || void 0 === Ls ? void 0 : Ls.subpart), this.addIfPresent(Fs, "longest_script_invoker_type", null === Ls || void 0 === Ls ? void 0 : Ls.entry.invokerType), (null === (ds = this.webVitalConfig) || void 0 === ds ? void 0 : ds.trackAttributionSources) && (this.addIfPresent(Fs, "longest_script_invoker", null === Ls || void 0 === Ls ? void 0 : Ls.entry.invoker), this.addIfPresent(Fs, "longest_script_source_url", null === Ls || void 0 === Ls ? void 0 : Ls.entry.sourceURL), this.addIfPresent(Fs, "longest_script_source_function_name", null === Ls || void 0 === Ls ? void 0 : Ls.entry.sourceFunctionName), this.addIfPresent(Fs, "longest_script_source_char_position", void 0 !== (null === Ls || void 0 === Ls ? void 0 : Ls.entry.sourceCharPosition) ? String(Ls.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Vs, Fs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureLCP() {
          var ss;
          ! function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ds = Object.assign({}, ds)).resourceBufferSize && (cx = ds.resourceBufferSize);
            const xs = Pd(ds, bx),
              fs = new WeakMap;
            Yx(ds) && (xs.u = new Map), xs.m = ss => {
                const xs = ss.element;
                if (xs) {
                  const Bs = ds.generateTarget?.(xs) ?? Qd(xs);
                  fs.set(ss, Bs)
                } else ss.id && fs.set(ss, `#${ss.id}`)
              },
              function(ss) {
                let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  xs = !1;
                const fs = Yx(ds);
                qx((() => {
                  let Bs, Gs = Jx(),
                    Ys = Bx("LCP");
                  const Xs = Pd(ds, bx),
                    rs = (fs, Xs, rs, Es, qs) => {
                      Ys = Bx("LCP", -1, fs, Xs, rs, Es, qs), Bs = hd(ss, Ys, Wx, ds.reportAllChanges), xs = !1, "soft-navigation" === fs && (Gs = Jx(!0))
                    },
                    Es = ss => {
                      Xs.u && ss.navigationId && Xx(Xs.u, ss), xs || Bs(!0), rs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime);
                      const ds = ss.getLargestInteractionContentfulPaint?.();
                      ds && qs([ds])
                    },
                    qs = ss => {
                      ds.reportAllChanges || fs || (ss = ss.slice(-1));
                      for (const ds of ss) {
                        if (!ds) continue;
                        if ("soft-navigation" === ds.entryType) {
                          Es(ds);
                          continue
                        }
                        let ss = 0,
                          xs = [],
                          fs = ds.startTime;
                        if ("largest-contentful-paint" === ds.entryType) ss = Math.max(ds.startTime - sx(), 0), Xs.l(ds), xs = [ds];
                        else if ("interaction-contentful-paint" === ds.entryType) {
                          const Bs = ds;
                          if (!Ys.navigationId) continue;
                          if ("interactionId" in Bs && Bs.interactionId != Ys.navigationInteractionId) continue;
                          fs = Bs.largestContentfulPaint?.renderTime || 0, ss = Math.max(fs - ds.startTime, 0), Bs.largestContentfulPaint && (Xs.l(Bs.largestContentfulPaint), xs = [Bs.largestContentfulPaint])
                        }
                        fs < Gs.firstHiddenTime && (Ys.value = ss, Ys.entries = xs, Bs())
                      }
                    },
                    Ns = ["largest-contentful-paint"];
                  fs && Ns.push("interaction-contentful-paint", "soft-navigation");
                  const Ks = Gx(Ns, qs);
                  if (Ks) {
                    Bs = hd(ss, Ys, Wx, ds.reportAllChanges);
                    const Gs = ["keydown", "click", "visibilitychange"],
                      Xs = ss => {
                        if (ss.isTrusted && !xs) {
                          const ss = Ys.id;
                          ex((() => {
                            if (!xs) {
                              if (!fs) {
                                Ks.disconnect();
                                for (const ss of Gs) removeEventListener(ss, Xs, {
                                  capture: !0
                                })
                              }
                              ss === Ys.id && (xs = !0, Bs(!0))
                            }
                          }))
                        }
                      };
                    for (const ss of Gs) addEventListener(ss, Xs, {
                      capture: !0
                    });
                    td((fs => {
                      rs("back-forward-cache", Ys.navigationId, Ys.navigationInteractionId, Ys.navigationURL, Md()), Bs = hd(ss, Ys, Wx, ds.reportAllChanges), Dd((() => {
                        Ys.value = performance.now() - fs.timeStamp, xs = !0, Bs(!0)
                      }))
                    }))
                  }
                }))
              }((ds => {
                ss((ss => {
                  let ds = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ss.value
                  };
                  if (ss.entries.length) {
                    const Bs = ss.entries.at(-1),
                      Gs = ss => ss.name === Bs.url && (ss.requestStart || ss.startTime) <= Bs.startTime,
                      Ys = Bs.url && (Hx.findLast(Gs) || performance.getEntriesByType("resource").findLast(Gs));
                    let Xs;
                    ds.target = fs.get(Bs), ds.lcpEntry = Bs, Bs.url && (ds.url = Bs.url), Ys && (ds.lcpResourceEntry = Ys);
                    let rs = 0,
                      Es = 0;
                    if ("soft-navigation" !== ss.navigationType ? (Xs = od(), rs = Xs?.activationStart ?? 0, Es = Xs?.responseStart ?? 0) : (rs = ss.navigationStartTime || 0, Xs = xs.u?.get(ss.navigationId)), Xs) {
                      const xs = Math.max(0, Es - rs),
                        fs = Math.max(xs, Ys ? (Ys.requestStart || Ys.startTime) - rs : 0),
                        Bs = Math.min(ss.value, Math.max(fs, Ys ? Ys.responseEnd - rs : 0));
                      ds = {
                        ...ds,
                        timeToFirstByte: xs,
                        resourceLoadDelay: fs - xs,
                        resourceLoadDuration: Bs - fs,
                        elementRenderDelay: ss.value - Bs,
                        navigationEntry: Xs
                      }
                    }
                  }
                  return Object.assign(ss, {
                    attribution: ds
                  })
                })(ds))
              }), ds)
          }((ss => {
            var ds;
            const {
              elementRenderDelay: xs,
              resourceLoadDelay: fs,
              resourceLoadDuration: Bs,
              timeToFirstByte: Gs,
              target: Ys,
              url: Xs,
              lcpResourceEntry: rs
            } = ss.attribution, Es = this.buildInitialValues(ss);
            this.addIfPresent(Es, "element_render_delay", xs), this.addIfPresent(Es, "resource_load_delay", fs), this.addIfPresent(Es, "resource_load_duration", Bs), this.addIfPresent(Es, yx, Gs);
            const qs = this.buildInitialContext(ss);
            this.addIfPresent(qs, "element", Ys), (null === (ds = this.webVitalConfig) || void 0 === ds ? void 0 : ds.trackAttributionSources) && (this.addIfPresent(qs, "resource_url", Xs), this.addIfPresent(qs, "resource_delivery_type", null === rs || void 0 === rs ? void 0 : rs.deliveryType), this.addIfPresent(qs, "resource_initiator_type", null === rs || void 0 === rs ? void 0 : rs.initiatorType)), this.pushMeasurement(Es, qs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureTTFB() {
          var ss;
          ! function(ss) {
            ! function(ss) {
              let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const xs = Yx(ds);
              let fs = Bx("TTFB"),
                Bs = hd(ss, fs, vx, ds.reportAllChanges);
              Ux((() => {
                const Gs = od();
                if (Gs) {
                  const Ys = Gs.responseStart;
                  fs.value = Math.max(Ys - sx(), 0), fs.entries = [Gs], Bs(!0), td((() => {
                    fs = Bx("TTFB", 0, "back-forward-cache", fs.navigationId, fs.navigationInteractionId, fs.navigationURL, Md()), Bs = hd(ss, fs, vx, ds.reportAllChanges), Bs(!0)
                  })), xs && Gx(["soft-navigation"], (xs => {
                    xs.forEach((xs => {
                      xs.navigationId && (fs = Bx("TTFB", 0, "soft-navigation", xs.navigationId, xs.interactionId, xs.name, xs.startTime), fs.entries = [xs], Bs = hd(ss, fs, vx, ds.reportAllChanges), Bs(!0))
                    }))
                  }), ds)
                }
              }))
            }((ds => {
              ss((ss => {
                const ds = ss.entries[0];
                let xs = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ds
                };
                if (ss.entries.length && ds instanceof PerformanceNavigationTiming) {
                  const fs = ds.activationStart || 0,
                    Bs = Math.max((ds.workerStart || ds.fetchStart || 0) - fs, 0),
                    Gs = Math.max(ds.domainLookupStart - fs, 0),
                    Ys = Math.max(ds.connectStart - fs, 0),
                    Xs = Math.max(ds.connectEnd - fs, 0);
                  xs = {
                    waitingDuration: Bs,
                    cacheDuration: Gs - Bs,
                    dnsDuration: Ys - Gs,
                    connectionDuration: Xs - Ys,
                    requestDuration: ss.value - Xs,
                    navigationEntry: ds
                  }
                }
                return Object.assign(ss, {
                  attribution: xs
                })
              })(ds))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ss => {
            const {
              dnsDuration: ds,
              connectionDuration: xs,
              requestDuration: fs,
              waitingDuration: Bs,
              cacheDuration: Gs
            } = ss.attribution, Ys = this.buildInitialValues(ss);
            this.addIfPresent(Ys, "dns_duration", ds), this.addIfPresent(Ys, "connection_duration", xs), this.addIfPresent(Ys, "request_duration", fs), this.addIfPresent(Ys, "waiting_duration", Bs), this.addIfPresent(Ys, "cache_duration", Gs);
            const Xs = this.buildInitialContext(ss);
            this.pushMeasurement(Ys, Xs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        buildInitialValues(ss) {
          return {
            [ss.name.toLowerCase()]: ss.value,
            delta: ss.delta
          }
        }
        buildInitialContext(ss) {
          var ds;
          const xs = null !== (ds = dj("com.grafana.faro.lastNavigationId", Ds)) && void 0 !== ds ? ds : Ad;
          return {
            id: ss.id,
            rating: ss.rating,
            navigation_type: ss.navigationType,
            navigation_entry_id: xs
          }
        }
        pushMeasurement(ss, ds) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ss
          }, {
            context: ds
          })
        }
        addIfPresent(ss, ds, xs) {
          xs && (ss[ds] = xs)
        }
        addNumberIfDefined(ss, ds, xs) {
          void 0 !== xs && (ss[ds] = xs)
        }
      },
      Cx = class extends xd {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = fd
        }
        initialize() {
          this.logDebug("Initializing"), new Zx(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Ax = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function zx() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ds of ss)
        if ("traceparent" === ds.name) {
          if (!Ax.test(ds.description)) continue;
          const [, ss, xs] = ds.description.split("-");
          if (null != ss && null != xs) return {
            traceId: ss,
            spanId: xs
          };
          break
        }
    }

    function ax(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: xs,
        monoNow: fs
      } = ds;
      return Math.min(xs, xs - (fs - ss))
    }

    function lx(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [xs, fs] of Object.entries(ds)) {
        const ds = ss[xs];
        return null != ds && (vs(fs) ? fs.includes(ds) : ds === fs)
      }
      return !0
    }

    function ox(ss) {
      const {
        connectEnd: ds,
        connectStart: xs,
        decodedBodySize: fs,
        domainLookupEnd: Bs,
        domainLookupStart: Gs,
        duration: Ys,
        encodedBodySize: Xs,
        fetchStart: rs,
        initiatorType: Es,
        name: qs,
        nextHopProtocol: Ns,
        redirectEnd: Ks,
        redirectStart: ws,
        renderBlockingStatus: Ls,
        requestStart: Vs,
        responseEnd: Fs,
        responseStart: is,
        responseStatus: Os,
        secureConnectionStart: ps,
        transferSize: us,
        workerStart: gs
      } = ss;
      return {
        name: qs,
        httpHost: Ix(qs),
        duration: Qx(Ys),
        tcpHandshakeTime: Qx(ds - xs),
        dnsLookupTime: Qx(Bs - Gs),
        tlsNegotiationTime: Qx(ds - ps),
        responseStatus: Qx(Os),
        redirectTime: Qx(Ks - ws),
        requestTime: Qx(is - Vs),
        responseTime: Qx(Fs - is),
        fetchTime: Qx(Fs - rs),
        serviceWorkerTime: Qx(gs > 0 ? rs - gs : 0),
        decodedBodySize: Qx(fs),
        encodedBodySize: Qx(Xs),
        cacheHitStatus: function() {
          let ss = "fullLoad";
          0 === us ? fs > 0 && (ss = "cache") : null != Os ? 304 === Os && (ss = "conditionalFetch") : Xs > 0 && us < Xs && (ss = "conditionalFetch");
          return ss
        }(),
        renderBlockingStatus: Qx(Ls),
        protocol: Ns,
        initiatorType: Es,
        visibilityState: document.visibilityState,
        ttfb: Qx(is - Vs),
        transferSize: Qx(us)
      }
    }

    function mx(ss) {
      const {
        activationStart: ds,
        domComplete: xs,
        domContentLoadedEventEnd: fs,
        domContentLoadedEventStart: Bs,
        domInteractive: Gs,
        fetchStart: Ys,
        loadEventEnd: Xs,
        loadEventStart: rs,
        responseStart: Es,
        type: qs
      } = ss, Ns = function() {
        var ss;
        return null != (null === (ss = performance.timing) || void 0 === ss ? void 0 : ss.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return qj(qj({}, ox(ss)), {}, {
        pageLoadTime: Qx(xs - Ys),
        documentParsingTime: Qx(Ns ? Gs - Ns : null),
        domProcessingTime: Qx(xs - Gs),
        domContentLoadHandlerTime: Qx(fs - Bs),
        onLoadTime: Qx(Xs - rs),
        ttfb: Qx(Math.max(Es - (null !== ds && void 0 !== ds ? ds : 0), 0)),
        type: qs
      })
    }

    function Ix(ss) {
      try {
        return new URL(ss).host || Ad
      } catch (ds) {
        return Ad
      }
    }

    function Qx(ss) {
      return null == ss ? Ad : "number" === typeof ss ? Math.round(ss > 0 ? ss : 0).toString() : ss.toString()
    }
    const kx = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Px(ss, ds, xs, fs, Bs, Gs, Ys) {
      try {
        var Xs = ss[Gs](Ys),
          rs = Xs.value
      } catch (ss) {
        return void xs(ss)
      }
      Xs.done ? ds(rs) : Promise.resolve(rs).then(fs, Bs)
    }

    function nx(ss) {
      return function() {
        var ds = this,
          xs = arguments;
        return new Promise((function(fs, Bs) {
          var Gs = ss.apply(ds, xs);

          function Ys(ss) {
            Px(Gs, fs, Bs, Ys, Xs, "next", ss)
          }

          function Xs(ss) {
            Px(Gs, fs, Bs, Ys, Xs, "throw", ss)
          }
          Ys(void 0)
        }))
      }
    }
    const Mx = new pd;
    var tx = class extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = fd
      }
      initialize() {
        var ss = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ds = !1;
        const xs = () => {
          ! function(ss) {
            if ("complete" === document.readyState) ss();
            else {
              const ds = () => {
                "complete" === document.readyState && (ss(), document.removeEventListener("readystatechange", ds))
              };
              document.addEventListener("readystatechange", ds)
            }
          }(nx((function*() {
            if (ds) return;
            const xs = ss.api.pushEvent,
              {
                faroNavigationId: fs
              } = yield function(ss) {
                let ds;
                const xs = new Promise((ss => {
                  ds = ss
                }));
                return new PerformanceObserver((xs => {
                  var fs;
                  const [Bs] = xs.getEntries();
                  if (null == Bs || ts(Bs.name)) return;
                  const Gs = Bs.toJSON();
                  let Ys = zx(null === Gs || void 0 === Gs ? void 0 : Gs.serverTiming);
                  const Xs = null !== (fs = dj("com.grafana.faro.lastNavigationId", Ds)) && void 0 !== fs ? fs : Ad,
                    rs = qj(qj({}, mx(Gs)), {}, {
                      faroNavigationId: ij(),
                      faroPreviousNavigationId: Xs
                    });
                  xj("com.grafana.faro.lastNavigationId", rs.faroNavigationId, Ds), ss("faro.performance.navigation", rs, void 0, {
                    spanContext: Ys,
                    timestampOverwriteMs: ax(Gs.startTime)
                  }), ds(rs)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), xs
              }(xs);
            ds || null == fs || function(ss, ds, xs, fs) {
              const Bs = fs.trackResources;
              new PerformanceObserver((fs => {
                const Gs = fs.getEntries(),
                  Ys = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Xs of Gs) {
                  if (ts(Xs.name)) continue;
                  null === xs || void 0 === xs || xs.notify({
                    type: "resource"
                  });
                  const fs = Xs.toJSON();
                  let Gs = zx(null === fs || void 0 === fs ? void 0 : fs.serverTiming);
                  (null == Bs && lx(fs, kx) || Bs) && ds("faro.performance.resource", qj(qj({}, ox(fs)), {}, {
                    faroNavigationId: ss,
                    faroResourceId: ij()
                  }), void 0, {
                    spanContext: Gs,
                    timestampOverwriteMs: ax(fs.startTime, Ys)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(fs, xs, Mx, ss.config)
          })))
        };
        this.cancelInitialization = () => {
          ds = !0, document.removeEventListener("prerenderingchange", xs)
        }, document.prerendering ? document.addEventListener("prerenderingchange", xs, {
          once: !0
        }) : xs()
      }
      destroy() {
        var ss;
        null === (ss = this.cancelInitialization) || void 0 === ss || ss.call(this), this.cancelInitialization = void 0
      }
    };
    const hx = "data-faro-user-action-name",
      Dx = hx.replace(/-name$/, "-timeout"),
      sf = 1e3;

    function jf(ss) {
      return `data-${(ss.startsWith("data-")?ss.slice(5):ss).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function df(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qj;
      if (void 0 === ss) return ds;
      let fs = NaN;
      try {
        fs = "string" === typeof ss && "" === ss.trim() ? NaN : Number(ss)
      } catch (Bs) {}
      return !Number.isFinite(fs) || fs <= 0 ? (xs(`initialActivityTimeout must be a finite number greater than zero; using ${ds} ms`), ds) : fs > 1e3 ? (xs(`initialActivityTimeout cannot exceed ${sf} ms; clamping to the maximum`), sf) : fs
    }

    function xf(ss, ds, xs) {
      return void 0 !== ss && window.clearTimeout(ss), window.setTimeout((() => {
        ds()
      }), xs)
    }

    function ff(ss) {
      return ss.type === Od
    }
    let Jf, Bf;

    function Gf() {
      return Jf || (Jf = new pd), Bf || (Bf = new MutationObserver(((ss, ds) => {
        Jf.notify({
          type: "dom-mutation"
        })
      })), Bf.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Jf
    }
    const Yf = "fetch",
      Xf = "xhr";
    let rf, Ef, qf, Nf, Kf = !1;

    function wf() {
      if (rf) return rf;

      function ss(ss) {
        rf.notify({
          type: Fd,
          request: ss
        })
      }

      function ds(ss) {
        rf.notify({
          type: Od,
          request: ss
        })
      }
      return rf = new pd, Kf || (! function(ss) {
        let {
          onRequestEnd: ds,
          onRequestStart: xs
        } = ss;
        qf || (qf = window.fetch);
        window.fetch = function() {
          var ss, fs;
          const Bs = null !== (ss = hs(arguments[0])) && void 0 !== ss ? ss : "",
            Gs = ts(Bs),
            Ys = (null !== (fs = arguments[1]) && void 0 !== fs ? fs : {}).method,
            Xs = ij();
          return Gs || xs({
            url: Bs,
            method: Ys,
            requestId: Xs,
            apiType: Yf
          }), qf.apply(this, arguments).then((ss => (Gs || ds({
            url: Bs,
            method: Ys,
            requestId: Xs,
            apiType: Yf
          }), ss))).catch((ss => {
            throw Gs || ds({
              url: Bs,
              method: Ys,
              requestId: Xs,
              apiType: Yf
            }), ss
          }))
        }
      }({
        onRequestStart: ss,
        onRequestEnd: ds
      }), function(ss) {
        let {
          onRequestStart: ds,
          onRequestEnd: xs
        } = ss;
        Ef || (Ef = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ss = arguments[1],
            fs = ts(ss),
            Bs = arguments[0],
            Gs = ij();
          this.addEventListener("loadstart", (function() {
            fs || ds({
              url: ss,
              method: Bs,
              requestId: Gs,
              apiType: Xf
            })
          })), this.addEventListener("load", (function() {
            fs || xs({
              url: ss,
              method: Bs,
              requestId: Gs,
              apiType: Xf
            })
          })), this.addEventListener("error", (function() {
            fs || xs({
              url: ss,
              method: Bs,
              requestId: Gs,
              apiType: Xf
            })
          })), this.addEventListener("abort", (function() {
            fs || xs({
              url: ss,
              method: Bs,
              requestId: Gs,
              apiType: Xf
            })
          })), Ef.apply(this, arguments)
        }
      }({
        onRequestStart: ss,
        onRequestEnd: ds
      }), Kf = !0), rf
    }
    let Lf, Vf = !1;
    let Ff = function(ss) {
      return ss[ss.Started = 0] = "Started", ss[ss.Halted = 1] = "Halted", ss[ss.Cancelled = 2] = "Cancelled", ss[ss.Ended = 3] = "Ended", ss
    }({});
    var Of = class {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ss, this.logDebug = ds, this.initialActivityTimeout = xs, this.http = wf(), this.dom = Gf(), this.perf = (Nf || (Nf = new pd), Vf || (Lf = Mx.subscribe((ss => {
          "resource" === ss.type && Nf.notify({
            type: "resource-entry"
          })
        })), Vf = !0), Nf), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new pd).merge(this.http, this.dom, this.perf).takeWhile((() => [Ff.Started, Ff.Halted].includes(this.userAction.getState()))).filter((ss => !!(this.userAction.getState() !== Ff.Halted || ff(ss) && this.runningRequests.has(ss.request.requestId)))).subscribe((ss => {
          (function(ss) {
            return ss.type === Fd
          })(ss) && this.runningRequests.set(ss.request.requestId, ss.request), ff(ss) && this.runningRequests.delete(ss.request.requestId), ff(ss) ? this.userAction.getState() === Ff.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ss => [Ff.Ended, Ff.Cancelled].includes(ss))).first().subscribe((() => this.cleanup())), this.startupTid = xf(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ff.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ff.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = xf(this.haltTid, (() => {
          this.userAction.getState() === Ff.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ss, ds;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ss = this.allMonitorsSub) || void 0 === ss || ss.unsubscribe(), null === (ds = this.stateSub) || void 0 === ds || ds.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ss) {
        void 0 !== ss && window.clearTimeout(ss)
      }
    };

    function pf(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qj;
      var xs;
      const {
        api: fs,
        config: Bs,
        internalLogger: Gs
      } = ss, Ys = df(null === (xs = Bs.userActionsInstrumentation) || void 0 === xs ? void 0 : xs.initialActivityTimeout, 100, ds);
      return {
        processUserEvent: function(ss) {
          var ds, xs;
          const Gs = null !== (ds = null === (xs = Bs.userActionsInstrumentation) || void 0 === xs ? void 0 : xs.dataAttributeName) && void 0 !== ds ? ds : hx,
            Ys = ss.target;
          if (!(Ys instanceof Element)) return;
          const Xs = function(ss, ds) {
              let xs = ss;
              for (; xs;) {
                if (xs.hasAttribute(ds)) return xs;
                xs = xs.parentElement
              }
              return null
            }(Ys, jf(Gs)),
            rs = function(ss, ds) {
              if (!ss) return;
              const xs = function(ss) {
                  return jf(ss).slice(5).replace(/-(.)/g, ((ss, ds) => ds.toUpperCase()))
                }(ds),
                fs = ss.dataset;
              for (const Bs in fs)
                if (Bs === xs) return fs[Bs]
            }(Xs, Gs);
          if (!Xs || !rs) return;
          const Es = function(ss, ds) {
            const xs = ss.getAttribute(function(ss) {
              const ds = jf(ss);
              return ds.endsWith("-name") ? `${ds.slice(0,-5)}-timeout` : `${ds}-timeout`
            }(ds));
            return null === xs ? void 0 : Number(xs)
          }(Xs, Gs);
          fs.startUserAction(rs, {}, {
            triggerName: ss.type,
            initialActivityTimeout: Es
          })
        },
        processUserActionStarted: function(ss, xs) {
          const fs = ss,
            Bs = df(xs, Ys, ds);
          new Of(fs, Gs.debug, Bs).attach()
        }
      }
    }
    const uf = "user_action_start",
      gf = {
        Normal: "normal",
        Critical: "critical"
      };
    var ef = class {
        constructor() {
          this.buffer = []
        }
        addItem(ss) {
          this.buffer.push(ss)
        }
        flushBuffer(ss) {
          if (Hs(ss))
            for (const ds of this.buffer) ss(ds);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Rf = class extends pd {
        constructor(ss) {
          let {
            name: ds,
            parentId: xs,
            trigger: fs,
            transports: Bs,
            attributes: Gs,
            trackUserActionsExcludeItem: Ys,
            importance: Xs = gf.Normal,
            pushEvent: rs
          } = ss;
          super(), this.name = ds, this.attributes = Gs, this.id = ij(), this.trigger = fs, this.parentId = null !== xs && void 0 !== xs ? xs : this.id, this.trackUserActionsExcludeItem = Ys, this.importance = Xs, this._pushEvent = rs, this._itemBuffer = new ef, this._transports = Bs, this._state = 0, this._start()
        }
        addItem(ss) {
          return 0 === this._state && (this._itemBuffer.addItem(ss), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Kj(), this._startTimeMono = wj())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ss => {
            this._transports.execute(ss)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ss = Kj(),
            ds = wj() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ss => {
            if (function(ss, ds) {
                return (null === ds || void 0 === ds ? void 0 : ds(ss)) || "measurement" === ss.type && "web-vitals" === ss.payload.type
              }(ss, this.trackUserActionsExcludeItem)) return void this._transports.execute(ss);
            const ds = sd(sd({}, ss), {}, {
              payload: sd(sd({}, ss.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ds)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", sd({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ss.toString(),
            userActionDuration: ds.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Aj(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ss => (ss.action = {
              id: this.id,
              name: this.name
            }, ss)
          })
        }
        getState() {
          return this._state
        }
      };
    const Sf = new pd;

    function bf(ss, ds) {
      return !!ss && (0 === (null === ss || void 0 === ss ? void 0 : ss.getState()) && (ss.addItem(ds), !0))
    }
    var Wf = class extends xd {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = fd
        }
        initialize() {
          const {
            processUserEvent: ss,
            processUserActionStarted: ds
          } = pf(Vs, (ss => this.logWarn(ss)));
          this._processUserEvent = ss, this._processKeydown = ds => {
            [" ", "Enter"].includes(ds.key) && ss(ds)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Sf.subscribe((ss => {
            let {
              type: xs,
              userAction: fs,
              initialActivityTimeout: Bs
            } = ss;
            "user_action_start" === xs && ds(fs, Bs)
          }))
        }
        destroy() {
          var ss;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ss = this._userActionSub) || void 0 === ss || ss.unsubscribe()
        }
      },
      Hf = class extends xd {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = fd, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ss) {
          const ds = {
            blockedURI: ss.blockedURI,
            columnNumber: ss.columnNumber,
            disposition: ss.disposition,
            documentURI: ss.documentURI,
            effectiveDirective: ss.effectiveDirective,
            lineNumber: ss.lineNumber,
            originalPolicy: ss.originalPolicy,
            referrer: ss.referrer,
            sample: ss.sample,
            sourceFile: ss.sourceFile,
            statusCode: ss.statusCode,
            violatedDirective: ss.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Aj(ds))
        }
      };
    var vf = class extends pd {
      constructor(ss, ds) {
        var xs, fs, Bs, Gs;
        super(), this._tracking = !1, this.eventsObservable = ss, this._options = {
          inactivityMs: null !== (xs = null === ds || void 0 === ds ? void 0 : ds.inactivityMs) && void 0 !== xs ? xs : 100,
          drainTimeoutMs: null !== (fs = null === ds || void 0 === ds ? void 0 : ds.drainTimeoutMs) && void 0 !== fs ? fs : 1e4,
          isOperationStart: null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.isOperationStart) && void 0 !== Bs ? Bs : () => {},
          isOperationEnd: null !== (Gs = null === ds || void 0 === ds ? void 0 : ds.isOperationEnd) && void 0 !== Gs ? Gs : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ss => {
          var ds;
          this._lastEventTime = wj(), null === (ds = this._currentEvents) || void 0 === ds || ds.push(ss);
          const xs = this._options.isOperationStart(ss);
          var fs;
          xs && (null === (fs = this._activeOperations) || void 0 === fs || fs.set(xs, !0));
          const Bs = this._options.isOperationEnd(ss);
          var Gs;
          Bs && (null === (Gs = this._activeOperations) || void 0 === Gs || Gs.delete(Bs));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = wj(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ss;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ss = this.hasActiveOperations() ? wj() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ss
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Uf(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Uf(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ss) {
        ss && clearTimeout(ss)
      }
    };

    function Uf(ss, ds, xs) {
      return ss && clearTimeout(ss), ss = setTimeout((() => {
        ds()
      }), xs)
    }
    let Tf;
    const yf = new Set,
      Zf = new Map;
    let Cf, Af, zf, af, lf, of, mf, If, Qf = !1;
    var kf = class extends xd {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = fd
      }
      initialize() {
        const ss = wf(),
          ds = Gf(),
          xs = function() {
            function ss(ss, ds) {
              const xs = null !== ds && void 0 !== ds ? ds : location.href;
              xs !== Af && (Cf.notify({
                type: "url-change",
                from: Af,
                to: xs,
                trigger: ss
              }), Af = xs)
            }
            if (Cf || (Cf = new pd, Af = location.href), !Qf)
              if ("navigation" in window && "NavigateEvent" in window) {
                mf = ds => {
                  try {
                    const xs = null === ds || void 0 === ds ? void 0 : ds.destination;
                    (null === xs || void 0 === xs ? void 0 : xs.sameDocument) && "string" === typeof xs.url && ss("navigate", xs.url)
                  } catch (xs) {}
                }, window.navigation.addEventListener("navigate", mf);
                const ds = window.NavigateEvent;
                ds && ds.prototype && "function" === typeof ds.prototype.intercept && (If || (If = ds.prototype.intercept), ds.prototype.intercept = function(ds) {
                  try {
                    const ds = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      xs = null === this || void 0 === this ? void 0 : this.destination;
                    ds && xs && !1 === xs.sameDocument && "string" === typeof xs.url && ss("navigate-intercept", xs.url)
                  } catch (xs) {}
                  return If.call(this, ds)
                }), Qf = !0
              } else zf || (zf = window.history.pushState), window.history.pushState = function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                const Bs = zf.apply(window.history, xs);
                return ss("pushState"), Bs
              }, af || (af = window.history.replaceState), window.history.replaceState = function() {
                for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
                const Bs = af.apply(window.history, xs);
                return ss("replaceState"), Bs
              }, lf = () => ss("popstate"), of = () => ss("hashchange"), window.addEventListener("popstate", lf), window.addEventListener("hashchange", of), Qf = !0;
            return Cf
          }(),
          fs = (Bs = ["pointerdown", "keydown"], Tf || (Tf = new pd), Bs.forEach((ss => {
            if (!yf.has(ss)) {
              const ds = () => {
                Tf.notify({
                  type: "interaction",
                  name: ss
                })
              };
              window.addEventListener(ss, ds), yf.add(ss), Zf.set(ss, ds)
            }
          })), Tf);
        var Bs;
        const Gs = new vf((new pd).merge(ss, ds, xs), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ss => function(ss) {
            return ss.type === Fd
          }(ss) ? ss.request.requestId : void 0,
          isOperationEnd: ss => function(ss) {
            return ss.type === Od
          }(ss) ? ss.request.requestId : void 0
        });
        Gs.filter((ss => "tracking-ended" === ss.message)).subscribe((ss => {
          var ds, xs;
          if ((null === (ds = ss.events) || void 0 === ds ? void 0 : ds.some((ss => "url-change" === ss.type))) && (null === (xs = ss.events) || void 0 === xs ? void 0 : xs.some((ss => "dom-mutation" === ss.type)))) {
            var fs;
            const ds = null === (fs = ss.events) || void 0 === fs ? void 0 : fs.find((ss => "url-change" === ss.type));
            Vs.api.pushEvent("faro.navigation", {
              fromUrl: null === ds || void 0 === ds ? void 0 : ds.from,
              toUrl: null === ds || void 0 === ds ? void 0 : ds.to,
              sameDocument: String(!0),
              duration: ss.duration
            })
          }
        })), fs.subscribe((() => {
          Gs.startTracking()
        }))
      }
    };

    function Pf() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ds = [new Wf, new Cd, new Cx, new Jd, new zd, new kf];
      return !1 !== ss.enablePerformanceInstrumentation && ds.unshift(new tx), !1 !== ss.enableContentSecurityPolicyInstrumentation && ds.push(new Hf), !1 !== ss.captureConsole && ds.push(new yd), ds
    }
    var nf = xs(8461);
    let Mf, tf;

    function hf() {
      const ss = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Mf === ss && tf || (tf = new nf.UAParser(ss).getResult(), Mf = ss), tf
    }
    const Df = () => {
        const {
          browser: ss,
          os: ds,
          ua: xs
        } = hf(), {
          name: fs,
          version: Bs
        } = ss, {
          name: Gs,
          version: Ys
        } = ds, Xs = navigator.language, rs = xs.includes("Mobi"), Es = function() {
          if (!fs || !Bs) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== fs && void 0 !== fs ? fs : Ad,
            version: null !== Bs && void 0 !== Bs ? Bs : Ad,
            os: `${null!==Gs&&void 0!==Gs?Gs:Ad} ${null!==Ys&&void 0!==Ys?Ys:Ad}`,
            userAgent: null !== xs && void 0 !== xs ? xs : Ad,
            language: null !== Xs && void 0 !== Xs ? Xs : Ad,
            mobile: rs,
            brands: null !== Es && void 0 !== Es ? Es : Ad,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      sJ = () => {
        const {
          name: ss,
          version: ds
        } = hf().os;
        if (!ss && !ds) return {};
        const xs = {};
        return ss && (xs.name = ss), ds && (xs.version = ds), {
          os: xs
        }
      };

    function jJ(ss) {
      var ds, xs, fs;
      return {
        id: null !== (ds = null === (xs = Vs.config) || void 0 === xs || null === (xs = xs.sessionTracking) || void 0 === xs || null === (fs = xs.generateSessionId) || void 0 === fs ? void 0 : fs.call(xs)) && void 0 !== ds ? ds : ij(),
        attributes: ss
      }
    }
    const dJ = () => ({
      sdk: {
        name: "faro-web",
        version: fd
      }
    });
    var xJ = class extends dd {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let fJ = function(ss) {
      return ss.EXCEPTION = "exception", ss.LOG = "log", ss.MEASUREMENT = "measurement", ss.TRACE = "trace", ss.EVENT = "event", ss
    }({});
    const JJ = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function BJ(ss, ds) {
      var xs, fs;
      if (void 0 === ds) return ss;
      if (void 0 === ss) return {
        resourceSpans: ds
      };
      const Bs = null === (xs = ss.resourceSpans) || void 0 === xs ? void 0 : xs[0];
      if (void 0 === Bs) return ss;
      const Gs = (null === Bs || void 0 === Bs ? void 0 : Bs.scopeSpans) || [],
        Ys = (null === ds || void 0 === ds || null === (fs = ds[0]) || void 0 === fs ? void 0 : fs.scopeSpans) || [];
      return sd(sd({}, ss), {}, {
        resourceSpans: [sd(sd({}, Bs), {}, {
          scopeSpans: [...Gs, ...Ys]
        })]
      })
    }

    function GJ(ss) {
      let ds = {
        meta: {}
      };
      return void 0 !== ss[0] && (ds.meta = ss[0].meta), ss.forEach((ss => {
        switch (ss.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const xs = JJ[ss.type],
              fs = ds[xs];
            ds = sd(sd({}, ds), {}, {
              [xs]: void 0 === fs ? [ss.payload] : [...fs, ss.payload]
            });
            break
          }
          case "trace":
            ds = sd(sd({}, ds), {}, {
              traces: BJ(ds.traces, ss.payload.resourceSpans)
            })
        }
      })), ds
    }
    var YJ = class extends xJ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-console", this.version = fd
      }
      send(ss) {
        var ds;
        return this.unpatchedConsole[null !== (ds = this.options.level) && void 0 !== ds ? ds : ud.DEBUG]("New event", GJ([ss]))
      }
    };
    const XJ = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      rJ = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      EJ = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      qJ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      NJ = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      KJ = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function wJ(ss) {
      let {
        weekday: ds,
        day: xs,
        month: fs,
        year: Bs,
        hour: Gs,
        minute: Ys,
        second: Xs
      } = ss;
      if (Bs < 1900 || xs < 1 || Gs > 23 || Ys > 59 || Xs > 60) return;
      const rs = 60 === Xs,
        Es = new Date(0);
      return Es.setUTCFullYear(Bs, fs, xs), Es.setUTCHours(Gs, Ys, rs ? 59 : Xs, 0), Es.getUTCDay() === ds && Es.getUTCDate() === xs && Es.getUTCMonth() === fs && Es.getUTCFullYear() === Bs && Es.getUTCHours() === Gs && Es.getUTCMinutes() === Ys && Es.getUTCSeconds() === (rs ? 59 : Xs) ? Es.getTime() + (rs ? 1e3 : 0) : void 0
    }
    var LJ = class {
      constructor(ss) {
        this.options = ss, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ss = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ds = this.sequence++;
        let xs = !1;
        return {
          deliver: function() {
            var xs = nx((function*(xs) {
              const fs = ss.options.getNow();
              let Bs, Gs = 0;
              for (;;) {
                var Ys, Xs, rs;
                const Es = ss.options.retry.maxAttempts - Gs,
                  qs = yield ss.runAttempt((() => xs(Es, ss.unloading)), Gs > 0);
                if (Gs += qs.attemptsMade, "success" === qs.kind) return {
                  kind: "success",
                  attempts: Gs,
                  elapsedTimeMs: ss.options.getNow() - fs
                };
                if (Bs = qs.failure, "terminal" === qs.kind || ss.unloading) return {
                  kind: "terminal",
                  attempts: Gs,
                  elapsedTimeMs: ss.options.getNow() - fs,
                  failure: Bs
                };
                if (Gs >= ss.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Gs,
                  elapsedTimeMs: ss.options.getNow() - fs,
                  failure: Bs,
                  reason: "retries-exhausted"
                };
                if (null != qs.retryAfterMs && qs.retryAfterMs > ss.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Gs,
                  elapsedTimeMs: ss.options.getNow() - fs,
                  failure: Bs,
                  reason: "retry-after-too-long"
                };
                const Ns = Math.min(null !== (Ys = qs.retryAfterMs) && void 0 !== Ys ? Ys : ss.options.retry.initialBackoffMs * Math.pow(ss.options.retry.backoffMultiplier, Gs - 1), ss.options.retry.maxBackoffMs);
                if (null === (Xs = (rs = ss.options).onRetry) || void 0 === Xs || Xs.call(rs, Ns, Gs + 1), yield ss.waitForTurn(ds, Ns)) {
                  const ds = ss.options.retry.maxAttempts - Gs,
                    Bs = yield ss.runAttempt((() => xs(ds, !0)));
                  return Gs += Bs.attemptsMade, {
                    kind: "success" === Bs.kind ? "success" : "terminal",
                    attempts: Gs,
                    elapsedTimeMs: ss.options.getNow() - fs,
                    failure: "success" === Bs.kind ? void 0 : Bs.failure
                  }
                }
              }
            }));
            return function(ss) {
              return xs.apply(this, arguments)
            }
          }(),
          release: () => {
            xs || (xs = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ss = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ds of ss) ds.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((xs, fs) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ds = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ss().then((ss => {
                ds(), xs(ss)
              }), (ss => {
                ds(), fs(ss)
              }))
            },
            isRedelivery: ds
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ss = this.options.getNow(),
            ds = this.attemptQueue.findIndex((ds => {
              let {
                isRedelivery: xs
              } = ds;
              return this.unloading || !xs || ss >= this.nextSendAt
            }));
          if (ds < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ss)));
          const [xs] = this.attemptQueue.splice(ds, 1);
          xs.isRedelivery && !this.unloading && (this.nextSendAt = ss + 1), xs.run()
        }
      }
      waitForTurn(ss, ds) {
        const xs = Math.min(ds * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ds => {
          this.waiting.push({
            sequence: ss,
            readyAt: this.options.getNow() + xs,
            resolve: ds
          }), this.waiting.sort(((ss, ds) => ss.readyAt === ds.readyAt ? ss.sequence - ds.sequence : ss.readyAt - ds.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ss = this.waiting[0],
          ds = ss.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ds = this.waiting.indexOf(ss);
          ds >= 0 && this.waiting.splice(ds, 1), ss.resolve(!1), this.scheduleNext()
        }), Math.max(0, ds - this.options.getNow()))
      }
    };

    function VJ(ss, ds) {
      if (null == ss) return {};
      var xs, fs, Bs = function(ss, ds) {
        if (null == ss) return {};
        var xs = {};
        for (var fs in ss)
          if ({}.hasOwnProperty.call(ss, fs)) {
            if (ds.includes(fs)) continue;
            xs[fs] = ss[fs]
          } return xs
      }(ss, ds);
      if (Object.getOwnPropertySymbols) {
        var Gs = Object.getOwnPropertySymbols(ss);
        for (fs = 0; fs < Gs.length; fs++) xs = Gs[fs], ds.includes(xs) || {}.propertyIsEnumerable.call(ss, xs) && (Bs[xs] = ss[xs])
      }
      return Bs
    }

    function FJ(ss) {
      const {
        size: ds,
        concurrency: xs
      } = ss, fs = [];
      let Bs = 0;
      const Gs = () => {
        if (Bs < xs && fs.length) {
          const {
            producer: ss,
            resolve: ds,
            reject: xs
          } = fs.shift();
          Bs++, ss().then((ss => {
            Bs--, Gs(), ds(ss)
          }), (ss => {
            Bs--, Gs(), xs(ss)
          }))
        }
      };
      return {
        add: ss => {
          if (fs.length + Bs >= ds) throw new Error("Task buffer full");
          return new Promise(((ds, xs) => {
            fs.push({
              producer: ss,
              resolve: ds,
              reject: xs
            }), Gs()
          }))
        }
      }
    }
    const iJ = ["headers"],
      OJ = ["keepalive", "signal"],
      pJ = new Set([408, 425, 429, 500, 502, 503, 504]),
      uJ = new Set([429, 503]);
    let gJ = 0,
      eJ = 0;
    var RJ = class extends Error {};
    var SJ = class extends xJ {
      constructor(ss) {
        var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is;
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = fd, this.pendingCustomSends = 0, this.getNow = null !== (ds = ss.getNow) && void 0 !== ds ? ds : Date.now, this.requestTimeoutMs = null !== (xs = ss.requestTimeoutMs) && void 0 !== xs ? xs : 1e4, this.compressionEnabled = null !== (fs = ss.requestCompression) && void 0 !== fs && fs && "undefined" !== typeof CompressionStream, ss.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new LJ({
          bufferSize: null !== (Bs = ss.bufferSize) && void 0 !== Bs ? Bs : 30,
          concurrency: null !== (Gs = ss.concurrency) && void 0 !== Gs ? Gs : 5,
          retry: {
            maxAttempts: null !== (Ys = null === (Xs = ss.retry) || void 0 === Xs ? void 0 : Xs.maxAttempts) && void 0 !== Ys ? Ys : 3,
            initialBackoffMs: null !== (rs = null !== (Es = null === (qs = ss.retry) || void 0 === qs ? void 0 : qs.initialBackoffMs) && void 0 !== Es ? Es : ss.defaultRateLimitBackoffMs) && void 0 !== rs ? rs : 1e3,
            maxBackoffMs: null !== (Ns = null === (Ks = ss.retry) || void 0 === Ks ? void 0 : Ks.maxBackoffMs) && void 0 !== Ns ? Ns : 3e4,
            backoffMultiplier: null !== (ws = null === (Ls = ss.retry) || void 0 === Ls ? void 0 : Ls.backoffMultiplier) && void 0 !== ws ? ws : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Vs = ss.getRandom) && void 0 !== Vs ? Vs : Math.random,
          onRetry: (ss, ds) => {
            this.logDebug(`Retrying failed request after ${ss}ms. Attempt ${ds}.`)
          }
        }), this.customPromiseBuffer = FJ({
          size: null !== (Fs = ss.bufferSize) && void 0 !== Fs ? Fs : 30,
          concurrency: null !== (is = ss.concurrency) && void 0 !== is ? is : 5
        }), this.defaultPromiseBuffer = {
          add: ss => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ss);
            const ds = this.deliveryQueue.reserve();
            if (!ds) throw new Error("Task buffer full");
            return this.runBufferedTask(ds, ss)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ss) {
        var ds = this;
        return nx((function*() {
          const xs = ds.promiseBuffer;
          if (xs !== ds.defaultPromiseBuffer || xs.add !== ds.defaultBufferAdd) {
            ds.pendingCustomSends++;
            try {
              yield xs.add((() => ds.deliver(ss)))
            } catch (fs) {
              ds.logError("Permanent delivery failure", {
                error: fs,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ds.pendingCustomSends--
            }
          } else yield ds.deliver(ss)
        }))()
      }
      runBufferedTask(ss, ds) {
        return nx((function*() {
          let xs;
          try {
            return yield ss.deliver(nx((function*() {
              return xs = yield ds(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), xs
          } finally {
            ss.release()
          }
        }))()
      }
      deliver(ss) {
        var ds = this;
        return nx((function*() {
          const xs = ds.deliveryQueue.reserve();
          if (xs) try {
            const fs = yield ds.prepareRequest(ss), Bs = yield xs.deliver(((ss, xs) => ds.performAttempt(fs, ss, xs)));
            "terminal" === Bs.kind && ds.logError("retries-exhausted" === Bs.reason ? "Delivery retries exhausted" : "Permanent delivery failure", qj(qj({}, Bs.failure), {}, {
              reason: Bs.reason,
              attempts: Bs.attempts,
              elapsedTimeMs: Bs.elapsedTimeMs
            }))
          } catch (fs) {
            ds.logError("Permanent delivery failure", {
              error: fs,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            xs.release()
          } else ds.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ss;
        return [this.options.url].concat(null !== (ss = this.config.ignoreUrls) && void 0 !== ss ? ss : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ss) {
        var ds = this;
        return nx((function*() {
          var xs, fs;
          const Bs = GJ(ss),
            Gs = null === (xs = Bs.meta.session) || void 0 === xs ? void 0 : xs.id,
            Ys = JSON.stringify(Bs),
            Xs = null !== (fs = ds.options.requestOptions) && void 0 !== fs ? fs : {},
            {
              headers: rs = {}
            } = Xs,
            Es = VJ(Xs, iJ),
            {
              keepalive: qs,
              signal: Ns
            } = Es,
            Ks = VJ(Es, OJ),
            ws = {};
          for (const [ss, ds] of Object.entries(rs)) ws[ss] = "function" === typeof ds ? yield ds(): ds;
          let Ls = Ys,
            Vs = function(ss) {
              return "undefined" === typeof TextEncoder ? ss.length : (new TextEncoder).encode(ss).byteLength
            }(Ys);
          const Fs = {};
          return ds.compressionEnabled && (Ls = yield ds.compress(Ys), Vs = Ls.size, Fs["Content-Encoding"] = "gzip"), {
            bodySize: Vs,
            sessionId: Gs,
            requestInit: qj({
              method: "POST",
              headers: qj(qj(qj(qj(qj({
                "Content-Type": "application/json"
              }, Fs), ws), ds.options.apiKey ? {
                "x-api-key": ds.options.apiKey
              } : {}), Gs ? {
                "x-faro-session-id": Gs
              } : {}), {}, {
                "Idempotency-Key": ij(20)
              }),
              body: Ls
            }, Ks)
          }
        }))()
      }
      performAttempt(ss, ds, xs) {
        var fs = this;
        return nx((function*() {
          var Bs;
          const Gs = null === (Bs = fs.options.requestOptions) || void 0 === Bs ? void 0 : Bs.signal;
          if (null === Gs || void 0 === Gs ? void 0 : Gs.aborted) return {
            kind: "terminal",
            failure: {
              error: Gs.reason
            },
            attemptsMade: 0
          };
          let Ys = 0;
          try {
            var Xs;
            const Bs = yield fs.fetchWithKeepaliveFallback(ss.requestInit, ss.bodySize, !!xs || (null === (Xs = fs.options.requestOptions) || void 0 === Xs ? void 0 : Xs.keepalive), ds, (() => Ys++));
            if (fs.handleResponse(Bs, ss.sessionId), Bs.status >= 200 && Bs.status < 300) return {
              kind: "success",
              attemptsMade: Ys
            };
            const Gs = {
              status: Bs.status
            };
            return !pJ.has(Bs.status) || xs ? {
              kind: "terminal",
              failure: Gs,
              attemptsMade: Ys
            } : {
              kind: "retry",
              failure: Gs,
              attemptsMade: Ys,
              retryAfterMs: uJ.has(Bs.status) ? fs.getRetryAfterDelayMs(Bs) : void 0
            }
          } catch (rs) {
            const ss = {
              error: rs
            };
            return (null === Gs || void 0 === Gs ? void 0 : Gs.aborted) || !fs.isFetchNetworkError(rs) || xs ? {
              kind: "terminal",
              failure: ss,
              attemptsMade: Ys
            } : {
              kind: "retry",
              failure: ss,
              attemptsMade: Ys
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ss, ds, xs, fs, Bs) {
        var Gs = this;
        return nx((function*() {
          const Ys = Gs.getNow(),
            Xs = Gs.reserveKeepalive(ds, xs);
          try {
            return yield Gs.fetchWithTimeout(qj(qj({}, ss), {}, {
              keepalive: Xs.keepalive
            }), Gs.requestTimeoutMs, Bs)
          } catch (Es) {
            var rs;
            if (Xs.keepalive && fs > 1 && Gs.isFetchNetworkError(Es) && !(Es instanceof RJ) && !(null === (rs = Gs.options.requestOptions) || void 0 === rs || null === (rs = rs.signal) || void 0 === rs ? void 0 : rs.aborted)) {
              Gs.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ds = Gs.requestTimeoutMs - (Gs.getNow() - Ys);
              return Gs.fetchWithTimeout(qj(qj({}, ss), {}, {
                keepalive: !1
              }), ds, Bs)
            }
            throw Es
          } finally {
            Xs.release()
          }
        }))()
      }
      fetchWithTimeout(ss, ds, xs) {
        var fs = this;
        return nx((function*() {
          var Bs;
          const Gs = null === (Bs = fs.options.requestOptions) || void 0 === Bs ? void 0 : Bs.signal;
          if (fs.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return xs(), fetch(fs.options.url, qj(qj({}, ss), {}, {
            signal: Gs
          }));
          if (ds <= 0) throw new RJ("Request timed out");
          const Ys = new AbortController,
            Xs = () => Ys.abort(null === Gs || void 0 === Gs ? void 0 : Gs.reason);
          null === Gs || void 0 === Gs || Gs.addEventListener("abort", Xs, {
            once: !0
          });
          let rs = !1;
          const Es = setTimeout((() => {
            rs = !0, Ys.abort()
          }), ds);
          try {
            return xs(), yield fetch(fs.options.url, qj(qj({}, ss), {}, {
              signal: Ys.signal
            }))
          } catch (qs) {
            if (rs && !(null === Gs || void 0 === Gs ? void 0 : Gs.aborted)) throw new RJ("Request timed out");
            throw qs
          } finally {
            clearTimeout(Es), null === Gs || void 0 === Gs || Gs.removeEventListener("abort", Xs)
          }
        }))()
      }
      getRetryAfterDelayMs(ss) {
        const ds = ss.headers.get("Retry-After");
        if (!ds) return;
        if (/^\d+$/.test(ds)) {
          const ss = 1e3 * Number(ds);
          return Number.isFinite(ss) ? ss : Number.POSITIVE_INFINITY
        }
        const xs = this.getNow(),
          fs = function(ss, ds) {
            const xs = XJ.exec(ss);
            if (xs) {
              const [, ss, ds, fs, Bs, Gs, Ys, Xs] = xs;
              return wJ({
                weekday: qJ.indexOf(ss),
                day: Number(ds),
                month: KJ.indexOf(fs),
                year: Number(Bs),
                hour: Number(Gs),
                minute: Number(Ys),
                second: Number(Xs)
              })
            }
            const fs = rJ.exec(ss);
            if (fs) {
              const [, ss, xs, Ys, Xs, rs, Es, qs] = fs, Ns = new Date(ds);
              if (Number.isNaN(Ns.getTime())) return;
              const Ks = Ns.getUTCFullYear();
              let ws = 100 * Math.floor(Ks / 100) + Number(Xs);
              ws < Ks && (ws += 100);
              const Ls = KJ.indexOf(Ys),
                Vs = {
                  month: Ls,
                  day: Number(xs),
                  hour: Number(rs),
                  minute: Number(Es),
                  second: Number(qs),
                  millisecond: 0
                },
                Fs = {
                  month: Ns.getUTCMonth(),
                  day: Ns.getUTCDate(),
                  hour: Ns.getUTCHours(),
                  minute: Ns.getUTCMinutes(),
                  second: Ns.getUTCSeconds(),
                  millisecond: Ns.getUTCMilliseconds()
                };
              return (ws > Ks + 50 || ws === Ks + 50 && (Gs = Fs, ((Bs = Vs).month - Gs.month || Bs.day - Gs.day || Bs.hour - Gs.hour || Bs.minute - Gs.minute || Bs.second - Gs.second || Bs.millisecond - Gs.millisecond) > 0)) && (ws -= 100), wJ({
                weekday: NJ.indexOf(ss),
                day: Number(xs),
                month: Ls,
                year: ws,
                hour: Number(rs),
                minute: Number(Es),
                second: Number(qs)
              })
            }
            var Bs, Gs;
            const Ys = EJ.exec(ss);
            if (!Ys) return;
            const [, Xs, rs, Es, qs, Ns, Ks, ws, Ls] = Ys;
            return wJ({
              weekday: qJ.indexOf(Xs),
              day: Number(null !== Es && void 0 !== Es ? Es : qs),
              month: KJ.indexOf(rs),
              year: Number(Ls),
              hour: Number(Ns),
              minute: Number(Ks),
              second: Number(ws)
            })
          }(ds, xs);
        return null == fs ? void 0 : Math.max(0, fs - xs)
      }
      reserveKeepalive(ss, ds) {
        if (!1 === ds || ss > 6e4 || gJ + ss > 6e4 || eJ >= 9) return {
          keepalive: !1,
          release: Qj
        };
        gJ += ss, eJ++;
        let xs = !1;
        return {
          keepalive: !0,
          release: () => {
            xs || (xs = !0, gJ -= ss, eJ--)
          }
        }
      }
      handleResponse(ss, ds) {
        202 === ss.status && "invalid" === ss.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ds), ss.text().catch(Qj)
      }
      isFetchNetworkError(ss) {
        return ss instanceof TypeError || ss instanceof RJ || ss instanceof DOMException && "AbortError" === ss.name
      }
      compress(ss) {
        return nx((function*() {
          const ds = [],
            xs = new ReadableStream({
              start(ds) {
                ds.enqueue((new TextEncoder).encode(ss)), ds.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ss,
              value: fs
            } = yield xs.read();
            if (ss) return new Blob(ds);
            ds.push(fs)
          }
        }))()
      }
      extendFaroSession(ss, ds, xs) {
        var fs, Bs;
        const Gs = ss.sessionTracking;
        if (!(null === Gs || void 0 === Gs ? void 0 : Gs.enabled)) return void ds("Session expired.");
        const {
          fetchUserSession: Ys,
          storeUserSession: Xs
        } = Ij(Gs), rs = null === (fs = this.metas.value.session) || void 0 === fs ? void 0 : fs.id, Es = null === (Bs = Ys()) || void 0 === Bs ? void 0 : Bs.sessionId;
        xs && xs === rs && xs === Es ? (vj({
          fetchUserSession: Ys,
          storeUserSession: Xs
        })({
          forceSessionExtend: !0
        }), ds("Session expired; created new session.")) : ds("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const bJ = () => {
      const ss = window.k6;
      return {
        k6: qj({
          isK6Browser: !0
        }, (null === ss || void 0 === ss ? void 0 : ss.testRunId) && {
          testRunId: null === ss || void 0 === ss ? void 0 : ss.testRunId
        })
      }
    };
    let WJ, cJ;

    function HJ() {
      let {
        generatePageId: ss,
        initialPageMeta: ds
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const xs = location.href;
        return Hs(ss) && WJ !== xs && (WJ = xs, cJ = ss(location)), {
          page: qj(qj({
            url: xs
          }, cJ ? {
            id: cJ
          } : {}), ds)
        }
      }
    }

    function vJ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jd,
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xs = Pj;
      return ds > 0 && (xs.error = ds >= 1 ? function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        ss.error(`${xs.prefix}\n`, ...fs)
      } : Qj, xs.warn = ds >= 2 ? function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        ss.warn(`${xs.prefix}\n`, ...fs)
      } : Qj, xs.info = ds >= 3 ? function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        ss.info(`${xs.prefix}\n`, ...fs)
      } : Qj, xs.debug = ds >= 4 ? function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        ss.debug(`${xs.prefix}\n`, ...fs)
      } : Qj), xs
    }
    const UJ = "faro",
      TJ = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      yJ = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function ZJ(ss) {
      var ds, xs, Bs, Gs, Ys, Xs;
      const rs = [],
        qs = vJ(ss.unpatchedConsole, ss.internalLoggerLevel);
      ss.transports ? ((ss.url || ss.apiKey) && qs.error('if "transports" is defined, "url" and "apiKey" should not be defined'), rs.push(...ss.transports)) : ss.url ? rs.push(new SJ({
        url: ss.url,
        apiKey: ss.apiKey,
        requestCompression: ss.requestCompression
      })) : qs.error('either "url" or "transports" must be defined');
      const {
        dedupe: Ns = !0,
        eventDomain: Ks = fs,
        globalObjectKey: ws = UJ,
        instrumentations: Ls = Pf(),
        internalLoggerLevel: Vs = nj,
        isolate: Fs = !1,
        logArgsSerializer: is = Td,
        metas: Os = AJ(ss),
        paused: ps = !1,
        preventGlobalExposure: us = !1,
        unpatchedConsole: gs = jd,
        url: es,
        experimental: Rs
      } = ss, Ss = VJ(ss, yJ), bs = null !== (ds = null === Rs || void 0 === Rs ? void 0 : Rs.trackNavigation) && void 0 !== ds && ds, Ws = {
        dataAttributeName: jf(null !== (xs = null === (Bs = ss.userActionsInstrumentation) || void 0 === Bs ? void 0 : Bs.dataAttributeName) && void 0 !== xs ? xs : hx),
        excludeItem: null === (Gs = ss.userActionsInstrumentation) || void 0 === Gs ? void 0 : Gs.excludeItem,
        initialActivityTimeout: df(null === (Ys = ss.userActionsInstrumentation) || void 0 === Ys ? void 0 : Ys.initialActivityTimeout, 100, (ss => qs.warn(ss)))
      };
      return qj(qj({}, Ss), {}, {
        batching: qj(qj({}, TJ), ss.batching),
        dedupe: Ns,
        globalObjectKey: ws,
        instrumentations: CJ(Ls, ss),
        internalLoggerLevel: Vs,
        isolate: Fs,
        logArgsSerializer: is,
        metas: Os,
        parseStacktrace: Vd,
        paused: ps,
        preventGlobalExposure: us,
        transports: rs,
        unpatchedConsole: gs,
        eventDomain: Ks,
        ignoreUrls: [...null !== (Xs = ss.ignoreUrls) && void 0 !== Xs ? Xs : [], ...es ? [es] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: qj(qj(qj({}, Es), ss.sessionTracking), zJ({
          trackGeolocation: ss.trackGeolocation,
          sessionTracking: ss.sessionTracking
        })),
        userActionsInstrumentation: Ws,
        experimental: {
          trackNavigation: bs
        }
      })
    }

    function CJ(ss, ds) {
      let {
        experimental: xs
      } = ds;
      var fs;
      const Bs = null !== (fs = null === xs || void 0 === xs ? void 0 : xs.trackNavigation) && void 0 !== fs && fs;
      return ss.filter((ss => !("@grafana/faro-web-sdk:instrumentation-navigation" === ss.name && !Bs)))
    }

    function AJ(ss) {
      var ds, xs, fs;
      const {
        page: Bs,
        generatePageId: Gs
      } = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.pageTracking) && void 0 !== ds ? ds : {}, Ys = [Df, sJ, HJ({
        generatePageId: Gs,
        initialPageMeta: Bs
      }), ...null !== (xs = ss.metas) && void 0 !== xs ? xs : [], dJ];
      return cs(null === (fs = window) || void 0 === fs ? void 0 : fs.k6) ? [...Ys, bJ] : Ys
    }

    function zJ(ss) {
      let {
        trackGeolocation: ds,
        sessionTracking: xs
      } = ss;
      var fs;
      const Bs = {};
      return bs(ds) && (Bs.geoLocationTrackingEnabled = ds), ns(Bs) ? {} : {
        session: qj(qj({}, null !== (fs = null === xs || void 0 === xs ? void 0 : xs.session) && void 0 !== fs ? fs : {}), {}, {
          overrides: Bs
        })
      }
    }
    const aJ = new WeakSet;

    function lJ(ss) {
      return aJ.add(ss), ss
    }

    function oJ(ss, ds) {
      if (ss.capture) return lJ(ss.capture(ds));
      const xs = lJ(ss.value);
      return null === ds || void 0 === ds || ds(), xs
    }

    function mJ(ss) {
      const ds = `__faroBundleId_${ss}`,
        xs = null === qs || void 0 === qs ? void 0 : qs[ds];
      if ("string" === typeof xs && "" !== xs) return xs;
      const fs = "undefined" !== typeof window ? window[ds] : void 0;
      return "string" === typeof fs && "" !== fs ? fs : void 0
    }

    function IJ(ss) {
      var ds, xs;
      const fs = ss.config.app.name,
        Bs = fs ? function(ss) {
          return null === qs || void 0 === qs ? void 0 : qs[`__faroGitHash_${ss}`]
        }(fs) : void 0,
        Gs = {
          sdk: {
            version: fd,
            name: "faro"
          },
          app: sd({
            bundleId: fs && mJ(fs)
          }, void 0 !== Bs ? {
            gitHash: Bs
          } : {})
        },
        Ys = null === (ds = ss.config.sessionTracking) || void 0 === ds ? void 0 : ds.session;
      Ys && ss.api.setSession(Ys), ss.config.app && (Gs.app = sd(sd({}, ss.config.app), Gs.app)), ss.config.user && (Gs.user = ss.config.user), ss.config.view && (Gs.view = ss.config.view), ss.metas.add(Gs, ...null !== (xs = ss.config.metas) && void 0 !== xs ? xs : [])
    }
    var QJ = class {
      constructor(ss, ds) {
        var xs, fs;
        this.signalBuffer = [], this.itemLimit = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.itemLimit) && void 0 !== xs ? xs : 50, this.sendTimeout = null !== (fs = null === ds || void 0 === ds ? void 0 : ds.sendTimeout) && void 0 !== fs ? fs : 250, this.paused = (null === ds || void 0 === ds ? void 0 : ds.paused) || !1, this.sendFn = ss, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ss) {
        this.paused || (this.signalBuffer.push(ss), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ss) {
        const ds = new Map;
        return ss.forEach((ss => {
          const xs = JSON.stringify(ss.meta);
          let fs = ds.get(xs);
          fs = void 0 === fs ? [ss] : [...fs, ss], ds.set(xs, fs)
        })), Array.from(ds.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ss = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ss).forEach(this.sendFn)
        } catch (ds) {
          throw this.signalBuffer = [...ss, ...this.signalBuffer], this.trimBufferToLimit(), ds
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function kJ(ss, ds, xs, fs) {
      var Bs;
      ds.debug("Initializing transports");
      const Gs = [];
      let Ys = [];
      const Xs = ss => {
        let ds = ss;
        for (const fs of Ys) {
          const ss = ds.map(fs).filter(Boolean);
          if (0 === ss.length) return [];
          ds = PJ(ss, xs)
        }
        return ds
      };
      let rs;
      (null === (Bs = xs.batching) || void 0 === Bs ? void 0 : Bs.enabled) && (rs = new QJ((ss => {
        const xs = Xs(ss);
        if (0 !== xs.length)
          for (const fs of Gs) ds.debug(`Transporting item using ${fs.name}\n`, xs), fs.isBatched() && fs.send(xs)
      }), {
        sendTimeout: xs.batching.sendTimeout,
        itemLimit: xs.batching.itemLimit,
        paused: xs.paused
      }));
      return {
        add: function() {
          ds.debug("Adding transports");
          for (var Bs = arguments.length, Ys = new Array(Bs), Xs = 0; Xs < Bs; Xs++) Ys[Xs] = arguments[Xs];
          Ys.forEach((Bs => {
            ds.debug(`Adding "${Bs.name}" transport`), Gs.some((ss => ss === Bs)) ? ds.warn(`Transport ${Bs.name} is already added`) : (Bs.unpatchedConsole = ss, Bs.internalLogger = ds, Bs.config = xs, Bs.metas = fs, Gs.push(Bs))
          }))
        },
        addBeforeSendHooks: function() {
          ds.debug("Adding beforeSendHooks\n", Ys);
          for (var ss = arguments.length, xs = new Array(ss), fs = 0; fs < ss; fs++) xs[fs] = arguments[fs];
          xs.forEach((ss => {
            ss && Ys.push(ss)
          }))
        },
        getBeforeSendHooks: () => [...Ys],
        execute: ss => {
          var Bs;
          if (!xs.paused && oj(fs).shouldCapture()) {
            if (Ns = ss.meta, !aJ.has(Ns)) {
              var Ys, Es, qs;
              const ds = null === (Ys = fs.value.session) || void 0 === Ys ? void 0 : Ys.id,
                Bs = oJ(fs);
              if (xs.paused) return;
              const Gs = sd({}, ss.meta);
              (null === (Es = Gs.session) || void 0 === Es ? void 0 : Es.id) === ds && (null === (qs = Bs.session) || void 0 === qs ? void 0 : qs.id) !== ds && (void 0 === Bs.session ? delete Gs.session : Gs.session = Bs.session), ss = sd(sd({}, ss), {}, {
                meta: lJ(Gs)
              })
            }
            var Ns;
            (null === (Bs = xs.batching) || void 0 === Bs ? void 0 : Bs.enabled) && (null === rs || void 0 === rs || rs.addItem(ss)), (ss => {
              var fs;
              if ((null === (fs = xs.batching) || void 0 === fs ? void 0 : fs.enabled) && Gs.every((ss => ss.isBatched()))) return;
              const [Bs] = Xs([ss]);
              if (void 0 !== Bs)
                for (const Xs of Gs) {
                  var Ys;
                  ds.debug(`Transporting item using ${Xs.name}\n`, Bs), Xs.isBatched() ? (null === (Ys = xs.batching) || void 0 === Ys ? void 0 : Ys.enabled) || Xs.send([Bs]) : Xs.send(Bs)
                }
            })(ss)
          }
        },
        isPaused: () => xs.paused,
        pause: () => {
          ds.debug("Pausing transports"), null === rs || void 0 === rs || rs.pause(), xs.paused = !0
        },
        remove: function() {
          ds.debug("Removing transports");
          for (var ss = arguments.length, xs = new Array(ss), fs = 0; fs < ss; fs++) xs[fs] = arguments[fs];
          xs.forEach((ss => {
            ds.debug(`Removing "${ss.name}" transport`);
            const xs = Gs.indexOf(ss); - 1 !== xs ? Gs.splice(xs, 1) : ds.warn(`Transport "${ss.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ss = arguments.length, xs = new Array(ss), fs = 0; fs < ss; fs++) xs[fs] = arguments[fs];
          ds.debug("Removing beforeSendHooks"), Ys = Ys.filter((ss => !xs.includes(ss)))
        },
        get transports() {
          return [...Gs]
        },
        unpause: () => {
          ds.debug("Unpausing transports"), null === rs || void 0 === rs || rs.start(), xs.paused = !1
        }
      }
    }

    function PJ(ss, ds) {
      if (ds.preserveOriginalError)
        for (const xs of ss) "exception" === xs.type && delete xs.payload.originalError;
      return ss
    }
    let nJ = jd;

    function MJ(ss) {
      var ds;
      return nJ = null !== (ds = ss.unpatchedConsole) && void 0 !== ds ? ds : nJ, nJ
    }
    let tJ, hJ = Pj;

    function DJ(ss, ds) {
      return hJ = vJ(ss, ds.internalLoggerLevel), hJ
    }

    function sB(ss) {
      let {
        internalLogger: ds,
        config: xs,
        metas: fs,
        transports: Bs,
        tracesApi: Gs,
        userActionsApi: Ys
      } = ss;
      var Xs;
      ds.debug("Initializing exceptions API");
      let rs = null;
      tJ = null !== (Xs = xs.parseStacktrace) && void 0 !== Xs ? Xs : tJ;
      const Es = ss => {
          ds.debug("Changing stacktrace parser"), tJ = null !== ss && void 0 !== ss ? ss : tJ
        },
        {
          ignoreErrors: qs = [],
          preserveOriginalError: Ns
        } = xs;
      return Es(xs.parseStacktrace), {
        changeStacktraceParser: Es,
        getStacktraceParser: () => tJ,
        pushError: function(ss) {
          let {
            skipDedupe: Xs,
            stackFrames: Es,
            type: Ks,
            context: ws,
            spanContext: Ls,
            timestampOverwriteMs: Vs,
            originalError: Fs,
            fingerprint: is,
            fatal: Os
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ss, ds) {
              const {
                message: xs,
                name: fs,
                stack: Bs
              } = ds;
              return Gs = ss, Ys = xs + " " + fs + " " + Bs, Gs.some((ss => es(ss) ? Ys.includes(ss) : !!Ys.match(ss)));
              var Gs, Ys
            }(qs, null !== Fs && void 0 !== Fs ? Fs : ss)) try {
            var ps, us;
            if (!oj(fs).shouldCapture()) return;
            const qs = Aj(sd(sd({}, function(ss) {
                let ds = ss.cause;
                zs(ds) ? ds = ss.cause.toString() : null !== ds && (cs(ss.cause) || vs(ss.cause)) ? ds = Cj(ss.cause) : null != ds && (ds = ss.cause.toString());
                return null == ds ? {} : {
                  cause: ds
                }
              }(null !== Fs && void 0 !== Fs ? Fs : ss)), null !== ws && void 0 !== ws ? ws : {})),
              es = sd(sd(sd(sd({
                type: Ks || ss.name || "Error",
                value: ss.message,
                timestamp: Vs ? Vj(Vs) : Lj(),
                trace: Ls ? {
                  trace_id: Ls.traceId,
                  span_id: Ls.spanId
                } : Gs.getTraceContext()
              }, ns(qs) ? {} : {
                context: qs
              }), Ns ? {
                originalError: Fs
              } : {}), is ? {
                fingerprint: is
              } : {}), void 0 !== Os ? {
                fatal: Os
              } : {});
            Es = null !== (ps = Es) && void 0 !== ps ? ps : ss.stack ? null === tJ || void 0 === tJ ? void 0 : tJ(ss).frames : void 0, (null === Es || void 0 === Es ? void 0 : Es.length) && (es.stacktrace = {
              frames: Es
            });
            const Rs = {
              type: es.type,
              value: es.value,
              stacktrace: es.stacktrace,
              context: es.context,
              fingerprint: es.fingerprint,
              fatal: null !== (us = es.fatal) && void 0 !== us && us
            };
            if (!Xs && xs.dedupe && !gs(rs) && Oj(Rs, rs)) return void ds.debug("Skipping error push because it is the same as the last one\n", es);
            const Ss = rs,
              bs = oJ(fs);
            if (rs !== Ss && !Xs && xs.dedupe && Oj(Rs, rs)) return;
            rs = Rs;
            const Ws = {
              meta: bs,
              payload: es,
              type: "exception"
            };
            ds.debug("Pushing exception\n", Ws), bf(Ys.getActiveUserAction(), Ws) || Bs.execute(Ws)
          } catch (Rs) {
            ds.error("Error pushing event", Rs)
          }
        }
      }
    }

    function jB(ss, ds, xs, fs, Bs) {
      ds.debug("Initializing API");
      let Gs = null;
      const Ys = function(ss) {
          let {
            transports: ds,
            internalLogger: xs,
            config: fs,
            pushEvent: Bs
          } = ss;
          var Gs;
          const Ys = null === (Gs = fs.userActionsInstrumentation) || void 0 === Gs ? void 0 : Gs.excludeItem;
          let Xs;
          const rs = () => Xs;
          return {
            startUserAction: (ss, fs, Gs) => {
              if (void 0 === rs()) {
                const xs = new Rf({
                  name: ss,
                  transports: ds,
                  attributes: fs,
                  trigger: (null === Gs || void 0 === Gs ? void 0 : Gs.triggerName) || "faroApiCall",
                  importance: (null === Gs || void 0 === Gs ? void 0 : Gs.importance) || gf.Normal,
                  trackUserActionsExcludeItem: Ys,
                  pushEvent: Bs
                });
                return xs.filter((ss => [3, 2].includes(ss))).first().subscribe((() => {
                  Xs = void 0
                })), Sf.notify({
                  type: uf,
                  userAction: xs,
                  initialActivityTimeout: null === Gs || void 0 === Gs ? void 0 : Gs.initialActivityTimeout
                }), Xs = xs, Xs
              }
              xs.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: rs
          }
        }({
          transports: Bs,
          config: xs,
          internalLogger: ds,
          pushEvent: (ss, xs, fs, Bs) => {
            Gs ? Gs(ss, xs, fs, Bs) : ds.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ss,
              attributes: xs,
              domain: fs,
              options: Bs
            })
          }
        }),
        Xs = function(ss, ds, xs, fs, Bs) {
          let Gs;
          return ds.debug("Initializing traces API"), {
            getOTEL: () => Gs,
            getTraceContext: () => {
              const ss = null === Gs || void 0 === Gs ? void 0 : Gs.trace.getSpanContext(Gs.context.active());
              return ss ? {
                trace_id: ss.traceId,
                span_id: ss.spanId
              } : void 0
            },
            initOTEL: (ss, xs) => {
              ds.debug("Initializing OpenTelemetry"), Gs = {
                trace: ss,
                context: xs
              }
            },
            isOTELInitialized: () => !!Gs,
            pushTraces: ss => {
              try {
                if (!oj(fs).shouldCapture()) return;
                const xs = {
                  type: "trace",
                  payload: ss,
                  meta: oJ(fs)
                };
                ds.debug("Pushing trace\n", xs), Bs.execute(xs)
              } catch (xs) {
                ds.error("Error pushing trace\n", xs)
              }
            }
          }
        }(0, ds, 0, fs, Bs),
        rs = {
          unpatchedConsole: ss,
          internalLogger: ds,
          userActionsApi: Ys,
          config: xs,
          metas: fs,
          transports: Bs,
          tracesApi: Xs
        },
        Es = function(ss) {
          let {
            internalLogger: ds,
            config: xs,
            metas: fs,
            transports: Bs,
            tracesApi: Gs,
            userActionsApi: Ys
          } = ss, Xs = null;
          return {
            pushEvent: function(ss, rs, Es) {
              let {
                skipDedupe: qs,
                spanContext: Ns,
                timestampOverwriteMs: Ks,
                customPayloadTransformer: ws = ss => ss
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!oj(fs).shouldCapture()) return;
                const Ls = Aj(rs),
                  Vs = ws({
                    name: ss,
                    domain: null !== Es && void 0 !== Es ? Es : xs.eventDomain,
                    attributes: ns(Ls) ? void 0 : Ls,
                    timestamp: Ks ? Vj(Ks) : Lj(),
                    trace: Ns ? {
                      trace_id: Ns.traceId,
                      span_id: Ns.spanId
                    } : Gs.getTraceContext()
                  }),
                  Fs = {
                    name: Vs.name,
                    attributes: Vs.attributes,
                    domain: Vs.domain
                  };
                if (!qs && xs.dedupe && !gs(Xs) && Oj(Fs, Xs)) return void ds.debug("Skipping event push because it is the same as the last one\n", Vs);
                const is = Xs,
                  Os = oJ(fs);
                if (Xs !== is && !qs && xs.dedupe && Oj(Fs, Xs)) return;
                Xs = Fs;
                const ps = {
                  meta: Os,
                  payload: Vs,
                  type: "event"
                };
                ds.debug("Pushing event\n", ps), bf(Ys.getActiveUserAction(), ps) || Bs.execute(ps)
              } catch (Ls) {
                ds.error("Error pushing event", Ls)
              }
            }
          }
        }(rs);
      return Gs = Es.pushEvent, sd(sd(sd(sd(sd(sd(sd({}, Xs), sB(rs)), function(ss) {
        let ds, xs, fs, Bs, {
          internalLogger: Gs,
          metas: Ys
        } = ss;
        Gs.debug("Initializing meta API");
        const Xs = ss => {
            xs && Ys.remove(xs), xs = {
              user: ss
            }, Ys.add(xs)
          },
          rs = (ss, xs) => {
            var fs;
            const Bs = null === xs || void 0 === xs ? void 0 : xs.overrides,
              Gs = Bs ? {
                overrides: sd(sd({}, null === ds || void 0 === ds || null === (fs = ds.session) || void 0 === fs ? void 0 : fs.overrides), Bs)
              } : {};
            ds && Ys.remove(ds), ds = {
              session: sd(sd({}, ns(ss) ? void 0 : ss), Gs)
            }, Ys.add(ds)
          },
          Es = (ss, ds) => {
            oj(Ys).notifySessionUpdate({
              type: "replace",
              session: ss,
              overrides: null === ds || void 0 === ds ? void 0 : ds.overrides
            }), rs(ss, ds)
          },
          qs = () => Ys.value.session,
          Ns = () => Ys.value.page;
        return {
          setUser: Xs,
          resetUser: Xs,
          setSession: Es,
          resetSession: Es,
          getSession: qs,
          setView: (ss, ds) => {
            var xs;
            if ((null === ds || void 0 === ds ? void 0 : ds.overrides) && (oj(Ys).notifySessionUpdate({
                type: "overrides",
                overrides: ds.overrides
              }), rs(qs(), {
                overrides: ds.overrides
              })), (null === fs || void 0 === fs || null === (xs = fs.view) || void 0 === xs ? void 0 : xs.name) === (null === ss || void 0 === ss ? void 0 : ss.name)) return;
            const Bs = fs;
            fs = {
              view: ss
            }, Ys.add(fs), Bs && Ys.remove(Bs)
          },
          getView: () => Ys.value.view,
          setPage: ss => {
            var ds;
            const xs = es(ss) ? sd(sd({}, null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.page) && void 0 !== ds ? ds : Ns()), {}, {
              id: ss
            }) : ss;
            Bs && Ys.remove(Bs), Bs = {
              page: xs
            }, Ys.add(Bs)
          },
          getPage: Ns
        }
      }(rs)), function(ss) {
        let {
          internalLogger: ds,
          config: xs,
          metas: fs,
          transports: Bs,
          tracesApi: Gs,
          userActionsApi: Ys
        } = ss;
        var Xs;
        ds.debug("Initializing logs API");
        let rs = null;
        const Es = null !== (Xs = xs.logArgsSerializer) && void 0 !== Xs ? Xs : Td;
        return {
          pushLog: function(ss) {
            let {
              context: Xs,
              level: qs,
              skipDedupe: Ns,
              spanContext: Ks,
              timestampOverwriteMs: ws
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oj(fs).shouldCapture()) return;
              const Ls = Aj(Xs),
                Vs = {
                  message: Es(ss),
                  level: null !== qs && void 0 !== qs ? qs : "log",
                  context: ns(Ls) ? void 0 : Ls,
                  timestamp: ws ? Vj(ws) : Lj(),
                  trace: Ks ? {
                    trace_id: Ks.traceId,
                    span_id: Ks.spanId
                  } : Gs.getTraceContext()
                },
                Fs = {
                  message: Vs.message,
                  level: Vs.level,
                  context: Vs.context
                };
              if (!Ns && xs.dedupe && !gs(rs) && Oj(Fs, rs)) return void ds.debug("Skipping log push because it is the same as the last one\n", Vs);
              const is = rs,
                Os = oJ(fs);
              if (rs !== is && !Ns && xs.dedupe && Oj(Fs, rs)) return;
              rs = Fs;
              const ps = {
                type: "log",
                payload: Vs,
                meta: Os
              };
              ds.debug("Pushing log\n", ps), bf(Ys.getActiveUserAction(), ps) || Bs.execute(ps)
            } catch (Ls) {
              ds.error("Error pushing log\n", Ls)
            }
          }
        }
      }(rs)), function(ss) {
        let {
          internalLogger: ds,
          config: xs,
          metas: fs,
          transports: Bs,
          tracesApi: Gs,
          userActionsApi: Ys
        } = ss;
        ds.debug("Initializing measurements API");
        let Xs = null;
        return {
          pushMeasurement: function(ss) {
            let {
              skipDedupe: rs,
              context: Es,
              spanContext: qs,
              timestampOverwriteMs: Ns
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oj(fs).shouldCapture()) return;
              const Ks = Aj(Es),
                ws = sd(sd({}, ss), {}, {
                  trace: qs ? {
                    trace_id: qs.traceId,
                    span_id: qs.spanId
                  } : Gs.getTraceContext(),
                  timestamp: Ns ? Vj(Ns) : Lj(),
                  context: ns(Ks) ? void 0 : Ks
                }),
                Ls = {
                  type: ws.type,
                  values: ws.values,
                  context: ws.context
                };
              if (!rs && xs.dedupe && !gs(Xs) && Oj(Ls, Xs)) return void ds.debug("Skipping measurement push because it is the same as the last one\n", ws);
              const Vs = Xs,
                Fs = oJ(fs);
              if (Xs !== Vs && !rs && xs.dedupe && Oj(Ls, Xs)) return;
              Xs = Ls;
              const is = {
                type: "measurement",
                payload: ws,
                meta: Fs
              };
              ds.debug("Pushing measurement\n", is), bf(Ys.getActiveUserAction(), is) || Bs.execute(is)
            } catch (Ks) {
              ds.error("Error pushing measurement\n", Ks)
            }
          }
        }
      }(rs)), Es), Ys)
    }

    function dB(ss) {
      const ds = MJ(ss),
        xs = DJ(ds, ss);
      if (Ls() && !ss.isolate) return void xs.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      xs.debug("Initializing");
      const fs = function(ss, ds) {
          let xs, fs = [],
            Bs = [],
            Gs = [],
            Ys = 0,
            Xs = 0;
          const rs = () => fs.reduce(((ss, ds) => Object.assign(ss, Hs(ds) ? ds() : ds)), {}),
            Es = () => {
              if (Bs.length) {
                const ss = rs();
                Bs.forEach((ds => ds(ss)))
              }
            };
          return {
            add: function() {
              for (var ss = arguments.length, xs = new Array(ss), Bs = 0; Bs < ss; Bs++) xs[Bs] = arguments[Bs];
              ds.debug("Adding metas\n", xs), fs.push(...xs), Es()
            },
            remove: function() {
              for (var ss = arguments.length, xs = new Array(ss), Bs = 0; Bs < ss; Bs++) xs[Bs] = arguments[Bs];
              ds.debug("Removing metas\n", xs), fs = fs.filter((ss => !xs.includes(ss))), Es()
            },
            addListener: ss => {
              ds.debug("Adding metas listener\n", ss), Bs.push(ss)
            },
            removeListener: ss => {
              ds.debug("Removing metas listener\n", ss), Bs = Bs.filter((ds => ds !== ss))
            },
            capture: ss => {
              var ds;
              const fs = void 0 !== xs,
                Bs = null !== (ds = xs) && void 0 !== ds ? ds : Gs;
              fs || (xs = Bs, Ys = 0, Xs = Bs.length);
              try {
                for (; Ys < Xs;) {
                  const ss = Bs[Ys++];
                  null === ss || void 0 === ss || ss()
                }
                const ds = lJ(rs());
                return null === ss || void 0 === ss || ss(), ds
              } finally {
                fs || (xs = void 0)
              }
            },
            addCaptureListener: ss => {
              Gs.push(ss)
            },
            removeCaptureListener: ss => {
              Gs = Gs.filter((ds => ds !== ss))
            },
            get value() {
              return rs()
            }
          }
        }(0, xs),
        Bs = kJ(ds, xs, ss, fs),
        Gs = jB(ds, xs, ss, fs, Bs),
        Ys = function(ss, ds, xs, fs, Bs, Gs) {
          ds.debug("Initializing instrumentations");
          const Ys = [];
          return {
            add: function() {
              ds.debug("Adding instrumentations");
              for (var Xs = arguments.length, rs = new Array(Xs), Es = 0; Es < Xs; Es++) rs[Es] = arguments[Es];
              rs.forEach((Xs => {
                ds.debug(`Adding "${Xs.name}" instrumentation`), Ys.some((ss => ss.name === Xs.name)) ? ds.warn(`Instrumentation ${Xs.name} is already added`) : (Xs.unpatchedConsole = ss, Xs.internalLogger = ds, Xs.config = xs, Xs.metas = fs, Xs.transports = Bs, Xs.api = Gs, Ys.push(Xs), Xs.initialize())
              }))
            },
            get instrumentations() {
              return [...Ys]
            },
            remove: function() {
              ds.debug("Removing instrumentations");
              for (var ss = arguments.length, xs = new Array(ss), fs = 0; fs < ss; fs++) xs[fs] = arguments[fs];
              xs.forEach((ss => {
                var xs, fs;
                ds.debug(`Removing "${ss.name}" instrumentation`);
                const Bs = Ys.reduce(((ds, xs, fs) => null === ds && xs.name === ss.name ? fs : null), null);
                null !== Bs ? (null === (xs = (fs = Ys[Bs]).destroy) || void 0 === xs || xs.call(fs), Ys.splice(Bs, 1)) : ds.warn(`Instrumentation "${ss.name}" is not added`)
              }))
            }
          }
        }(ds, xs, ss, fs, Bs, Gs),
        Xs = Fs(ds, xs, ss, fs, Bs, Gs, Ys);
      return IJ(Xs),
        function(ss) {
          ss.transports.add(...ss.config.transports), ss.transports.addBeforeSendHooks(ss.config.beforeSend)
        }(Xs),
        function(ss) {
          ss.instrumentations.add(...ss.config.instrumentations)
        }(Xs), Xs
    }

    function xB(ss) {
      const ds = ZJ(ss);
      if (ds) return dB(ds)
    }
  },
  8461: function(ss, ds, xs) {
    var fs;
    ! function(Bs, Gs) {
      var Ys = "function",
        Xs = "undefined",
        rs = "object",
        Es = "string",
        qs = "major",
        Ns = "model",
        Ks = "name",
        ws = "type",
        Ls = "vendor",
        Vs = "version",
        Fs = "architecture",
        is = "console",
        Os = "mobile",
        ps = "tablet",
        us = "smarttv",
        gs = "wearable",
        es = "embedded",
        Rs = "Amazon",
        Ss = "Apple",
        bs = "ASUS",
        Ws = "BlackBerry",
        cs = "Browser",
        Hs = "Chrome",
        vs = "Firefox",
        Us = "Google",
        Ts = "Honor",
        ys = "Huawei",
        Zs = "LG",
        Cs = "Microsoft",
        As = "Motorola",
        zs = "Nvidia",
        as = "OnePlus",
        ls = "Opera",
        os = "OPPO",
        ms = "Samsung",
        Is = "Sharp",
        Qs = "Sony",
        ks = "Xiaomi",
        Ps = "Zebra",
        ns = "Facebook",
        Ms = "Chromium OS",
        ts = "Mac OS",
        hs = " Browser",
        Ds = function(ss) {
          for (var ds = {}, xs = 0; xs < ss.length; xs++) ds[ss[xs].toUpperCase()] = ss[xs];
          return ds
        },
        sj = function(ss, ds) {
          return typeof ss === Es && -1 !== jj(ds).indexOf(jj(ss))
        },
        jj = function(ss) {
          return ss.toLowerCase()
        },
        dj = function(ss, ds) {
          if (typeof ss === Es) return ss = ss.replace(/^\s\s*/, ""), typeof ds === Xs ? ss : ss.substring(0, 500)
        },
        xj = function(ss, ds) {
          for (var xs, fs, Bs, Xs, Es, qs, Ns = 0; Ns < ds.length && !Es;) {
            var Ks = ds[Ns],
              ws = ds[Ns + 1];
            for (xs = fs = 0; xs < Ks.length && !Es && Ks[xs];)
              if (Es = Ks[xs++].exec(ss))
                for (Bs = 0; Bs < ws.length; Bs++) qs = Es[++fs], typeof(Xs = ws[Bs]) === rs && Xs.length > 0 ? 2 === Xs.length ? typeof Xs[1] == Ys ? this[Xs[0]] = Xs[1].call(this, qs) : this[Xs[0]] = Xs[1] : 3 === Xs.length ? typeof Xs[1] !== Ys || Xs[1].exec && Xs[1].test ? this[Xs[0]] = qs ? qs.replace(Xs[1], Xs[2]) : Gs : this[Xs[0]] = qs ? Xs[1].call(this, qs, Xs[2]) : Gs : 4 === Xs.length && (this[Xs[0]] = qs ? Xs[3].call(this, qs.replace(Xs[1], Xs[2])) : Gs) : this[Xs] = qs || Gs;
            Ns += 2
          }
        },
        fj = function(ss, ds) {
          for (var xs in ds)
            if (typeof ds[xs] === rs && ds[xs].length > 0) {
              for (var fs = 0; fs < ds[xs].length; fs++)
                if (sj(ds[xs][fs], ss)) return "?" === xs ? Gs : xs
            } else if (sj(ds[xs], ss)) return "?" === xs ? Gs : xs;
          return ds.hasOwnProperty("*") ? ds["*"] : ss
        },
        Jj = {
          ME: "4.90",
          "NT 3.11": "NT3.51",
          "NT 4.0": "NT4.0",
          2e3: "NT 5.0",
          XP: ["NT 5.1", "NT 5.2"],
          Vista: "NT 6.0",
          7: "NT 6.1",
          8: "NT 6.2",
          8.1: "NT 6.3",
          10: ["NT 6.4", "NT 10.0"],
          RT: "ARM"
        },
        Bj = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Vs, [Ks, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Vs, [Ks, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Ks, Vs],
            [/opios[\/ ]+([\w\.]+)/i],
            [Vs, [Ks, ls + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Vs, [Ks, ls + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Vs, [Ks, ls]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Vs, [Ks, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Vs, [Ks, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Ks, Vs],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Vs, [Ks, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Vs, [Ks, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Vs, [Ks, "UC" + cs]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Vs, [Ks, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Vs, [Ks, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Vs, [Ks, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Vs, [Ks, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Vs, [Ks, "Smart Lenovo " + cs]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Ks, /(.+)/, "$1 Secure " + cs], Vs
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Vs, [Ks, vs + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Vs, [Ks, ls + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Vs, [Ks, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Vs, [Ks, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Vs, [Ks, ls + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Vs, [Ks, "MIUI" + hs]],
            [/fxios\/([\w\.-]+)/i],
            [Vs, [Ks, vs]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Vs, [Ks, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Ks, /(.+)/, "$1Browser"], Vs
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Ks, /(.+)/, "$1" + hs], Vs
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Vs, [Ks, ms + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Vs, [Ks, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Ks, "Sogou Mobile"], Vs
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Ks, Vs],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Ks],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Vs, Ks],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Ks, ns], Vs
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Ks, Vs],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Vs, [Ks, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Vs, [Ks, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Vs, [Ks, Hs + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Ks, Hs + " WebView"], Vs
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Vs, [Ks, "Android " + cs]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Ks, Vs],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Vs, [Ks, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Vs, Ks],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Ks, [Vs, fj, {
              "1.0": "/8",
              1.2: "/1",
              1.3: "/3",
              "2.0": "/412",
              "2.0.2": "/416",
              "2.0.3": "/417",
              "2.0.4": "/419",
              "?": "/"
            }]],
            [/(webkit|khtml)\/([\w\.]+)/i],
            [Ks, Vs],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Ks, "Netscape"], Vs
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Ks, Vs],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Vs, [Ks, vs + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Ks, [Vs, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Ks, [Vs, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Fs, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Fs, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Fs, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Fs, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Fs, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Fs, /ower/, "", jj]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Fs, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Fs, jj]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Ns, [Ls, ms],
              [ws, ps]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Ns, [Ls, ms],
              [ws, Os]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Ns, [Ls, Ss],
              [ws, Os]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Ns, [Ls, Ss],
              [ws, ps]
            ],
            [/(macintosh);/i],
            [Ns, [Ls, Ss]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Ns, [Ls, Is],
              [ws, Os]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Ns, [Ls, Ts],
              [ws, ps]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Ns, [Ls, Ts],
              [ws, Os]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Ns, [Ls, ys],
              [ws, ps]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Ns, [Ls, ys],
              [ws, Os]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Ns, /_/g, " "],
              [Ls, ks],
              [ws, ps]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Ns, /_/g, " "],
              [Ls, ks],
              [ws, Os]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Ns, [Ls, os],
              [ws, Os]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Ns, [Ls, fj, {
                OnePlus: ["304", "403", "203"],
                "*": os
              }],
              [ws, ps]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Ns, [Ls, "Vivo"],
              [ws, Os]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Ns, [Ls, "Realme"],
              [ws, Os]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Ns, [Ls, As],
              [ws, Os]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Ns, [Ls, As],
              [ws, ps]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Ns, [Ls, Zs],
              [ws, ps]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Ns, [Ls, Zs],
              [ws, Os]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Ns, [Ls, "Lenovo"],
              [ws, ps]
            ],
            [/(nokia) (t[12][01])/i],
            [Ls, Ns, [ws, ps]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Ns, /_/g, " "],
              [ws, Os],
              [Ls, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Ns, [Ls, Us],
              [ws, ps]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Ns, [Ls, Us],
              [ws, Os]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Ns, [Ls, Qs],
              [ws, Os]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Ns, "Xperia Tablet"],
              [Ls, Qs],
              [ws, ps]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Ns, [Ls, as],
              [ws, Os]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Ns, [Ls, Rs],
              [ws, ps]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Ns, /(.+)/g, "Fire Phone $1"],
              [Ls, Rs],
              [ws, Os]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Ns, Ls, [ws, ps]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Ns, [Ls, Ws],
              [ws, Os]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Ns, [Ls, bs],
              [ws, ps]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Ns, [Ls, bs],
              [ws, Os]
            ],
            [/(nexus 9)/i],
            [Ns, [Ls, "HTC"],
              [ws, ps]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Ls, [Ns, /_/g, " "],
              [ws, Os]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Ns, [Ls, "TCL"],
              [ws, ps]
            ],
            [/(itel) ((\w+))/i],
            [
              [Ls, jj], Ns, [ws, fj, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Ns, [Ls, "Acer"],
              [ws, ps]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Ns, [Ls, "Meizu"],
              [ws, Os]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Ns, [Ls, "Ulefone"],
              [ws, Os]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Ns, [Ls, "Energizer"],
              [ws, Os]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Ns, [Ls, "Cat"],
              [ws, Os]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Ns, [Ls, "Smartfren"],
              [ws, Os]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Ns, [Ls, "Nothing"],
              [ws, Os]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Ns, [Ls, "Archos"],
              [ws, ps]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Ns, [Ls, "Archos"],
              [ws, Os]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Ls, Ns, [ws, ps]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Ls, Ns, [ws, Os]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Ls, Ns, [ws, ps]],
            [/(surface duo)/i],
            [Ns, [Ls, Cs],
              [ws, ps]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Ns, [Ls, "Fairphone"],
              [ws, Os]
            ],
            [/(u304aa)/i],
            [Ns, [Ls, "AT&T"],
              [ws, Os]
            ],
            [/\bsie-(\w*)/i],
            [Ns, [Ls, "Siemens"],
              [ws, Os]
            ],
            [/\b(rct\w+) b/i],
            [Ns, [Ls, "RCA"],
              [ws, ps]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Ns, [Ls, "Dell"],
              [ws, ps]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Ns, [Ls, "Verizon"],
              [ws, ps]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Ns, [Ls, "Barnes & Noble"],
              [ws, ps]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Ns, [Ls, "NuVision"],
              [ws, ps]
            ],
            [/\b(k88) b/i],
            [Ns, [Ls, "ZTE"],
              [ws, ps]
            ],
            [/\b(nx\d{3}j) b/i],
            [Ns, [Ls, "ZTE"],
              [ws, Os]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Ns, [Ls, "Swiss"],
              [ws, Os]
            ],
            [/\b(zur\d{3}) b/i],
            [Ns, [Ls, "Swiss"],
              [ws, ps]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Ns, [Ls, "Zeki"],
              [ws, ps]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Ls, "Dragon Touch"], Ns, [ws, ps]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Ns, [Ls, "Insignia"],
              [ws, ps]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Ns, [Ls, "NextBook"],
              [ws, ps]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Ls, "Voice"], Ns, [ws, Os]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Ls, "LvTel"], Ns, [ws, Os]
            ],
            [/\b(ph-1) /i],
            [Ns, [Ls, "Essential"],
              [ws, Os]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Ns, [Ls, "Envizen"],
              [ws, ps]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Ns, [Ls, "MachSpeed"],
              [ws, ps]
            ],
            [/\btu_(1491) b/i],
            [Ns, [Ls, "Rotor"],
              [ws, ps]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Ns, [Ls, zs],
              [ws, ps]
            ],
            [/(sprint) (\w+)/i],
            [Ls, Ns, [ws, Os]],
            [/(kin\.[onetw]{3})/i],
            [
              [Ns, /\./g, " "],
              [Ls, Cs],
              [ws, Os]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Ns, [Ls, Ps],
              [ws, ps]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Ns, [Ls, Ps],
              [ws, Os]
            ],
            [/smart-tv.+(samsung)/i],
            [Ls, [ws, us]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Ns, /^/, "SmartTV"],
              [Ls, ms],
              [ws, us]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Ls, Zs],
              [ws, us]
            ],
            [/(apple) ?tv/i],
            [Ls, [Ns, Ss + " TV"],
              [ws, us]
            ],
            [/crkey/i],
            [
              [Ns, Hs + "cast"],
              [Ls, Us],
              [ws, us]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Ns, [Ls, Rs],
              [ws, us]
            ],
            [/(shield \w+ tv)/i],
            [Ns, [Ls, zs],
              [ws, us]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Ns, [Ls, Is],
              [ws, us]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Ns, [Ls, Qs],
              [ws, us]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Ns, [Ls, ks],
              [ws, us]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Ls, Ns, [ws, us]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Ls, dj],
              [Ns, dj],
              [ws, us]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Ns, [ws, us]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [ws, us]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Ls, Ns, [ws, is]],
            [/droid.+; (shield)( bui|\))/i],
            [Ns, [Ls, zs],
              [ws, is]
            ],
            [/(playstation \w+)/i],
            [Ns, [Ls, Qs],
              [ws, is]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Ns, [Ls, Cs],
              [ws, is]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Ns, [Ls, ms],
              [ws, gs]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Ls, Ns, [ws, gs]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Ns, [Ls, os],
              [ws, gs]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Ns, [Ls, Ss],
              [ws, gs]
            ],
            [/(opwwe\d{3})/i],
            [Ns, [Ls, as],
              [ws, gs]
            ],
            [/(moto 360)/i],
            [Ns, [Ls, As],
              [ws, gs]
            ],
            [/(smartwatch 3)/i],
            [Ns, [Ls, Qs],
              [ws, gs]
            ],
            [/(g watch r)/i],
            [Ns, [Ls, Zs],
              [ws, gs]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Ns, [Ls, Ps],
              [ws, gs]
            ],
            [/droid.+; (glass) \d/i],
            [Ns, [Ls, Us],
              [ws, gs]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Ls, Ns, [ws, gs]],
            [/; (quest( \d| pro)?)/i],
            [Ns, [Ls, ns],
              [ws, gs]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Ls, [ws, es]],
            [/(aeobc)\b/i],
            [Ns, [Ls, Rs],
              [ws, es]
            ],
            [/(homepod).+mac os/i],
            [Ns, [Ls, Ss],
              [ws, es]
            ],
            [/windows iot/i],
            [
              [ws, es]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Ns, [ws, Os]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Ns, [ws, ps]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [ws, ps]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [ws, Os]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Ns, [Ls, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Vs, [Ks, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Ks, Vs],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Vs, [Ks, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Ks, Vs],
            [/ladybird\//i],
            [
              [Ks, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Vs, Ks]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Ks, Vs],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Ks, [Vs, fj, Jj]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Vs, fj, Jj],
              [Ks, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Vs, /_/g, "."],
              [Ks, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Ks, ts],
              [Vs, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Vs, Ks],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Ks, /(.+)/, "$1 Touch"], Vs
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Ks, Vs],
            [/\(bb(10);/i],
            [Vs, [Ks, Ws]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Vs, [Ks, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Vs, [Ks, vs + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Vs, [Ks, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Vs, [Ks, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Vs, [Ks, Hs + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Ks, Ms], Vs
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Ks, Vs],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Ks, "Solaris"], Vs
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Ks, Vs]
          ]
        },
        Gj = function(ss, ds) {
          if (typeof ss === rs && (ds = ss, ss = Gs), !(this instanceof Gj)) return new Gj(ss, ds).getResult();
          var xs = typeof Bs !== Xs && Bs.navigator ? Bs.navigator : Gs,
            fs = ss || (xs && xs.userAgent ? xs.userAgent : ""),
            is = xs && xs.userAgentData ? xs.userAgentData : Gs,
            us = ds ? function(ss, ds) {
              var xs = {};
              for (var fs in ss) ds[fs] && ds[fs].length % 2 === 0 ? xs[fs] = ds[fs].concat(ss[fs]) : xs[fs] = ss[fs];
              return xs
            }(Bj, ds) : Bj,
            gs = xs && xs.userAgent == fs;
          return this.getBrowser = function() {
            var ss, ds = {};
            return ds[Ks] = Gs, ds[Vs] = Gs, xj.call(ds, fs, us.browser), ds[qs] = typeof(ss = ds[Vs]) === Es ? ss.replace(/[^\d\.]/g, "").split(".")[0] : Gs, gs && xs && xs.brave && typeof xs.brave.isBrave == Ys && (ds[Ks] = "Brave"), ds
          }, this.getCPU = function() {
            var ss = {};
            return ss[Fs] = Gs, xj.call(ss, fs, us.cpu), ss
          }, this.getDevice = function() {
            var ss = {};
            return ss[Ls] = Gs, ss[Ns] = Gs, ss[ws] = Gs, xj.call(ss, fs, us.device), gs && !ss[ws] && is && is.mobile && (ss[ws] = Os), gs && "Macintosh" == ss[Ns] && xs && typeof xs.standalone !== Xs && xs.maxTouchPoints && xs.maxTouchPoints > 2 && (ss[Ns] = "iPad", ss[ws] = ps), ss
          }, this.IK = function() {
            var ss = {};
            return ss[Ks] = Gs, ss[Vs] = Gs, xj.call(ss, fs, us.engine), ss
          }, this.getOS = function() {
            var ss = {};
            return ss[Ks] = Gs, ss[Vs] = Gs, xj.call(ss, fs, us.os), gs && !ss[Ks] && is && is.platform && "Unknown" != is.platform && (ss[Ks] = is.platform.replace(/chrome os/i, Ms).replace(/macos/i, ts)), ss
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.IK(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return fs
          }, this.setUA = function(ss) {
            return fs = typeof ss === Es && ss.length > 500 ? dj(ss, 500) : ss, this
          }, this.setUA(fs), this
        };
      Gj.VERSION = "1.0.41", Gj.BROWSER = Ds([Ks, Vs, qs]), Gj.CPU = Ds([Fs]), Gj.DEVICE = Ds([Ns, Ls, ws, is, Os, us, ps, gs, es]), Gj.ENGINE = Gj.OS = Ds([Ks, Vs]), typeof ds !== Xs ? (ss.exports && (ds = ss.exports = Gj), ds.UAParser = Gj) : xs.amdO ? (fs = function() {
        return Gj
      }.call(ds, xs, ds, ss)) === Gs || (ss.exports = fs) : typeof Bs !== Xs && (Bs.UAParser = Gj);
      var Yj = typeof Bs !== Xs && (Bs.jQuery || Bs.Zepto);
      if (Yj && !Yj.ua) {
        var Xj = new Gj;
        Yj.ua = Xj.getResult(), Yj.ua.get = function() {
          return Xj.getUA()
        }, Yj.ua.set = function(ss) {
          Xj.setUA(ss);
          var ds = Xj.getResult();
          for (var xs in ds) Yj.ua[xs] = ds[xs]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);