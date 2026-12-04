export const id = 41;
export const ids = [41];
export const modules = {
  8390: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BaseExtension: () => qq,
      BaseInstrumentation: () => Pq,
      BaseTransport: () => ma,
      CSPInstrumentation: () => ca,
      ConsoleInstrumentation: () => kq,
      ConsoleTransport: () => aY,
      EVENT_CLICK: () => ZM,
      EVENT_NAVIGATION: () => UM,
      EVENT_ROUTE_CHANGE: () => pM,
      EVENT_SESSION_EXTEND: () => cM,
      EVENT_SESSION_RESUME: () => EM,
      EVENT_SESSION_START: () => WM,
      EVENT_VIEW_CHANGED: () => QM,
      ErrorsInstrumentation: () => Lq,
      FetchTransport: () => UY,
      InternalLoggerLevel: () => NM,
      LogLevel: () => Zq,
      MAX_SESSION_PERSISTENCE_TIME: () => vs,
      NavigationInstrumentation: () => ya,
      Observable: () => Gq,
      PerformanceInstrumentation: () => VP,
      PersistentSessionsManager: () => AM,
      SESSION_EXPIRATION_TIME: () => Ys,
      SESSION_INACTIVITY_TIME: () => bs,
      STORAGE_KEY: () => as,
      SessionInstrumentation: () => Yq,
      TransportItemType: () => sY,
      UserActionInstrumentation: () => Ea,
      UserActionState: () => Ja,
      VERSION: () => aq,
      ViewInstrumentation: () => lq,
      VolatileSessionsManager: () => fM,
      WebVitalsInstrumentation: () => xP,
      allLogLevels: () => Qq,
      browserMeta: () => Va,
      buildStackFrame: () => bq,
      captureMetas: () => lY,
      createInternalLogger: () => SY,
      createPromiseBuffer: () => BY,
      createSession: () => ra,
      deepEqual: () => GM,
      defaultEventDomain: () => Ps,
      defaultExceptionType: () => Sq,
      defaultGlobalObjectKey: () => pY,
      defaultInternalLoggerLevel: () => VM,
      defaultLogLevel: () => Uq,
      faro: () => Os,
      genShortID: () => tM,
      getCurrentTimestamp: () => JM,
      getDataFromSafariExtensions: () => Bq,
      getIgnoreUrls: () => Vs,
      getInternalFaroFromGlobalObject: () => ds,
      getStackFramesFromError: () => Jq,
      getTransportBody: () => PY,
      getUrlFromResource: () => rs,
      getWebInstrumentations: () => Ca,
      globalObject: () => zs,
      initializeFaro: () => mY,
      internalGlobalObjectKey: () => Xs,
      isArray: () => Ks,
      isBoolean: () => cs,
      isDomError: () => fs,
      isDomException: () => Rs,
      isElement: () => Cs,
      isElementDefined: () => ys,
      FX: () => us,
      isError: () => ls,
      isErrorDefined: () => Ts,
      isErrorEvent: () => As,
      isEvent: () => Ls,
      isEventDefined: () => xs,
      isFunction: () => Hs,
      isInstanceOf: () => Gs,
      isInt: () => Es,
      isInternalFaroOnGlobalObject: () => Bs,
      isMap: () => hs,
      isMapDefined: () => es,
      isNull: () => Us,
      isNumber: () => Ws,
      isObject: () => ps,
      isPrimitive: () => ks,
      isRegExp: () => ns,
      isString: () => Qs,
      isSymbol: () => Ss,
      isSyntheticEvent: () => Ns,
      isThenable: () => Is,
      isToString: () => ts,
      isTypeof: () => Ds,
      isUndefined: () => Zs,
      makeCoreConfig: () => nY,
      noop: () => hM,
      osMeta: () => wa,
      parseStacktrace: () => iq,
      sdkMeta: () => ja,
      setInternalFaroOnGlobalObject: () => os,
      transportItemTypeToBodyKey: () => MY,
      unknownString: () => Tq,
      userActionDataAttribute: () => wP,
      userActionTimeoutDataAttribute: () => rP
    });
    const Ps = "browser",
      as = "com.grafana.faro.session",
      Ys = 144e5,
      bs = 9e5,
      gs = 1e3,
      vs = bs,
      Fs = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: vs
      };
    const zs = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof qs.g ? qs.g : "undefined" !== typeof self ? self : void 0;
    const Xs = "_faroInternal";

    function ds() {
      return zs[Xs]
    }

    function os(ss) {
      ss.config.isolate ? ss.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ss.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(zs, Xs, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ss
      }))
    }

    function Bs() {
      return Xs in zs
    }
    let Os = {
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

    function is(ss, Ms, qs, Ps, as, Ys, bs) {
      return Ms.debug("Initializing Faro"), Os = {
          api: Ys,
          config: qs,
          instrumentations: bs,
          internalLogger: Ms,
          metas: Ps,
          pause: as.pause,
          transports: as,
          unpatchedConsole: ss,
          unpause: as.unpause
        }, os(Os),
        function(ss) {
          if (ss.config.preventGlobalExposure) ss.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ss.internalLogger.debug(`Registering public faro reference in the global scope using "${ss.config.globalObjectKey}" key`), ss.config.globalObjectKey in zs) return void ss.internalLogger.warn(`Skipping global registration due to key "${ss.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(zs, ss.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ss
            })
          }
        }(Os), Os
    }

    function Ds(ss, Ms) {
      return typeof ss === Ms
    }

    function ts(ss, Ms) {
      return Object.prototype.toString.call(ss) === `[object ${Ms}]`
    }

    function Gs(ss, Ms) {
      try {
        return ss instanceof Ms
      } catch (qs) {
        return !1
      }
    }
    const Zs = ss => Ds(ss, "undefined"),
      Us = ss => Ds(ss, "null"),
      Qs = ss => Ds(ss, "string"),
      Ws = ss => Ds(ss, "number") && !isNaN(ss) || Ds(ss, "bigint"),
      Es = ss => Ws(ss) && Number.isInteger(ss),
      cs = ss => Ds(ss, "boolean"),
      Ss = ss => Ds(ss, "symbol"),
      ps = ss => !Us(ss) && Ds(ss, "object"),
      Hs = ss => Ds(ss, "function"),
      Ks = ss => ts(ss, "Array"),
      ns = ss => ts(ss, "RegExp"),
      Is = ss => Hs(null === ss || void 0 === ss ? void 0 : ss.then),
      ks = ss => !ps(ss) && !Hs(ss),
      xs = "undefined" !== typeof Event,
      Ls = ss => xs && Gs(ss, Event),
      Ts = "undefined" !== typeof Error,
      ls = ss => Ts && Gs(ss, Error),
      As = ss => ts(ss, "ErrorEvent"),
      fs = ss => ts(ss, "DOMError"),
      Rs = ss => ts(ss, "DOMException"),
      ys = "undefined" !== typeof Element,
      Cs = ss => ys && Gs(ss, Element),
      es = "undefined" !== typeof Map,
      hs = ss => es && Gs(ss, Map),
      Ns = ss => ps(ss) && "nativeEvent" in ss && "preventDefault" in ss && "stopPropagation" in ss;

    function us(ss) {
      return null == ss || (Ks(ss) || Qs(ss) ? 0 === ss.length : !!ps(ss) && 0 === Object.keys(ss).length)
    }

    function Vs() {
      return Os.transports.transports.flatMap((ss => ss.getIgnoreUrls()))
    }

    function ws() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Vs().some((Ms => ss && null != ss.match(Ms)))
    }

    function rs(ss) {
      return Qs(ss) ? ss : ss instanceof URL ? ss.href : !us(ss) && Hs(null === ss || void 0 === ss ? void 0 : ss.toString) ? ss.toString() : void 0
    }
    const ms = "sessionStorage",
      sM = "localStorage";

    function MM(ss) {
      try {
        let Ms;
        Ms = window[ss];
        const qs = "__faro_storage_test__";
        return Ms.setItem(qs, qs), Ms.removeItem(qs), !0
      } catch (qs) {
        var Ms;
        return null === (Ms = Os.internalLogger) || void 0 === Ms || Ms.info(`Web storage of type ${ss} is not available. Reason: ${qs}`), !1
      }
    }

    function qM(ss, Ms) {
      return gM(Ms) ? window[Ms].getItem(ss) : null
    }

    function PM(ss, Ms, qs) {
      if (gM(qs)) try {
        window[qs].setItem(ss, Ms)
      } catch (Ps) {}
    }

    function aM(ss, Ms) {
      gM(Ms) && window[Ms].removeItem(ss)
    }
    const YM = MM(sM),
      bM = MM(ms);

    function gM(ss) {
      return ss === sM ? YM : ss === ms && bM
    }

    function vM(ss) {
      return vM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, vM(ss)
    }

    function FM(ss) {
      var Ms = function(ss, Ms) {
        if ("object" != vM(ss) || !ss) return ss;
        var qs = ss[Symbol.toPrimitive];
        if (void 0 !== qs) {
          var Ps = qs.call(ss, Ms || "default");
          if ("object" != vM(Ps)) return Ps;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ms ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == vM(Ms) ? Ms : Ms + ""
    }

    function zM(ss, Ms, qs) {
      return (Ms = FM(Ms)) in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function XM(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function dM(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? XM(Object(qs), !0).forEach((function(Ms) {
          zM(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : XM(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }

    function oM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Os;
      var Ms, qs, Ps;
      const as = ss.config.sessionTracking,
        Ys = null !== (Ms = null !== (qs = null === as || void 0 === as || null === (Ps = as.sampler) || void 0 === Ps ? void 0 : Ps.call(as, {
          metas: ss.metas.value
        })) && void 0 !== qs ? qs : null === as || void 0 === as ? void 0 : as.samplingRate) && void 0 !== Ms ? Ms : 1,
        bs = "number" === typeof Ys ? function(ss) {
          return Math.min(1, Math.max(0, ss))
        }(Ys) : 0;
      if (!(bs > 0)) return !1;
      if (1 === bs) return !0;
      try {
        const ss = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ss || void 0 === ss ? void 0 : ss.getRandomValues)) {
          const Ms = new Uint32Array(1);
          return ss.getRandomValues(Ms), Ms[0] / Math.pow(2, 32) < bs
        }
      } catch (gs) {}
      return Math.random() < bs
    }

    function BM() {
      return Date.now()
    }

    function OM() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function JM() {
      return (new Date).toISOString()
    }

    function iM(ss) {
      return new Date(ss).toISOString()
    }
    const DM = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function tM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Ms = new Uint32Array(ss),
        qs = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === qs || void 0 === qs ? void 0 : qs.getRandomValues) qs.getRandomValues(Ms);
      else
        for (let as = 0; as < ss; as++) Ms[as] = Math.floor(4294967296 * Math.random());
      let Ps = "";
      for (let as = 0; as < ss; as++) Ps += DM[Ms[as] % 59];
      return Ps
    }

    function GM(ss, Ms) {
      if (ss === Ms) return !0;
      if (Ds(ss, "number") && isNaN(ss)) return Ds(Ms, "number") && isNaN(Ms);
      const qs = Ks(ss),
        Ps = Ks(Ms);
      if (qs !== Ps) return !1;
      if (qs && Ps) {
        const qs = ss.length;
        if (qs !== Ms.length) return !1;
        for (let Ps = qs; 0 !== Ps--;)
          if (!GM(ss[Ps], Ms[Ps])) return !1;
        return !0
      }
      const as = ps(ss),
        Ys = ps(Ms);
      if (as !== Ys) return !1;
      if (ss && Ms && as && Ys) {
        const qs = Object.keys(ss),
          Ps = Object.keys(Ms);
        if (qs.length !== Ps.length) return !1;
        for (let ss of qs)
          if (!Ps.includes(ss)) return !1;
        for (let as of qs)
          if (!GM(ss[as], Ms[as])) return !1;
        return !0
      }
      return !1
    }
    const ZM = "click",
      UM = "navigation",
      QM = "view_changed",
      WM = "session_start",
      EM = "session_resume",
      cM = "session_extend",
      SM = "service_name_override",
      pM = "route_change";

    function HM() {
      let {
        sessionId: ss,
        started: Ms,
        lastActivity: qs,
        isSampled: Ps = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, as = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os;
      var Ys;
      const bs = BM(),
        gs = null === (Ys = as.config) || void 0 === Ys || null === (Ys = Ys.sessionTracking) || void 0 === Ys ? void 0 : Ys.generateSessionId;
      return null == ss && (ss = "function" === typeof gs ? gs() : tM()), {
        sessionId: ss,
        lastActivity: null !== qs && void 0 !== qs ? qs : bs,
        started: null !== Ms && void 0 !== Ms ? Ms : bs,
        isSampled: Ps
      }
    }

    function KM(ss) {
      if (null == ss) return !1;
      const Ms = BM();
      return Ms - ss.started < 144e5 && Ms - ss.lastActivity < bs
    }

    function nM(ss) {
      let {
        fetchUserSession: Ms,
        storeUserSession: qs,
        adoptSession: Ps,
        updateInterval: as = 0
      } = ss, gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os, vs = 0;
      return function() {
        let {
          forceSessionExtend: ss = !1,
          refreshActivity: Fs = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var zs, Xs;
        if (!Ms || !qs) return;
        const ds = BM();
        if (!ss && ds < vs && vs - ds <= as) return;
        const os = gs.config.sessionTracking,
          Bs = null === os || void 0 === os ? void 0 : os.persistent;
        if (Bs && !YM || !Bs && !bM) return;
        const Os = Ms();
        if (vs = Math.min(ds + as, (null !== (zs = null === Os || void 0 === Os ? void 0 : Os.started) && void 0 !== zs ? zs : ds) + Ys, (null !== (Xs = null === Os || void 0 === Os ? void 0 : Os.lastActivity) && void 0 !== Xs ? Xs : ds) + bs), !1 === ss && KM(Os)) {
          var is;
          Fs && qs(dM(dM({}, Os), {}, {
            lastActivity: ds
          }));
          const ss = null === (is = gs.metas.value.session) || void 0 === is ? void 0 : is.id;
          null != Ps && null != Os.sessionMeta && Os.sessionId !== ss && Ps(Os.sessionMeta)
        } else {
          var Ds, ts, Gs;
          let ss = kM(HM({
            isSampled: oM(gs)
          }, gs), Os, gs);
          vs = ds + as, qs(ss), null === (Ds = gs.api) || void 0 === Ds || Ds.setSession(ss.sessionMeta), null === os || void 0 === os || null === (ts = os.onSessionChange) || void 0 === ts || ts.call(os, null !== (Gs = null === Os || void 0 === Os ? void 0 : Os.sessionMeta) && void 0 !== Gs ? Gs : null, ss.sessionMeta)
        }
      }
    }

    function IM(ss) {
      let Ms, {
          fetchUserSession: qs,
          storeUserSession: Ps,
          updateInterval: as = 0
        } = ss,
        Ys = 0;
      return ss => {
        const bs = BM();
        if (ss === Ms && bs < Ys && Ys - bs <= as) return;
        Ms = ss, Ys = bs + as;
        const gs = qs();
        (null === gs || void 0 === gs ? void 0 : gs.sessionId) === ss && KM(gs) && Ps(dM(dM({}, gs), {}, {
          lastActivity: bs
        }))
      }
    }

    function kM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Os;
      var Ps, as, Ys, bs, gs, vs;
      const Fs = dM(dM({}, ss), {}, {
          sessionMeta: {
            id: ss.sessionId,
            attributes: LM(dM(dM(dM({}, null === (Ps = qs.config.sessionTracking) || void 0 === Ps || null === (Ps = Ps.session) || void 0 === Ps ? void 0 : Ps.attributes), null !== (as = null === (Ys = qs.metas.value.session) || void 0 === Ys ? void 0 : Ys.attributes) && void 0 !== as ? as : {}), {}, {
              isSampled: ss.isSampled.toString()
            }))
          }
        }),
        zs = null !== (bs = null === (gs = qs.metas.value.session) || void 0 === gs ? void 0 : gs.overrides) && void 0 !== bs ? bs : null === Ms || void 0 === Ms || null === (vs = Ms.sessionMeta) || void 0 === vs ? void 0 : vs.overrides;
      us(zs) || (Fs.sessionMeta.overrides = zs);
      const Xs = null === Ms || void 0 === Ms ? void 0 : Ms.sessionId;
      return null != Xs && (Fs.sessionMeta.attributes.previousSession = Xs), Fs
    }

    function xM(ss) {
      let {
        fetchUserSession: Ms,
        storeUserSession: qs
      } = ss, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os, as = !1;
      return function(ss) {
        if (as) return;
        const Ys = ss.session,
          bs = Ms();
        let gs = null === Ys || void 0 === Ys ? void 0 : Ys.id;
        const vs = null === Ys || void 0 === Ys ? void 0 : Ys.attributes,
          Fs = null === Ys || void 0 === Ys ? void 0 : Ys.overrides,
          zs = null === bs || void 0 === bs ? void 0 : bs.sessionMeta,
          Xs = null === zs || void 0 === zs ? void 0 : zs.overrides,
          ds = !!Fs && !GM(Fs, Xs),
          os = !!vs && !GM(vs, null === zs || void 0 === zs ? void 0 : zs.attributes);
        if (Ys && gs !== (null === bs || void 0 === bs ? void 0 : bs.sessionId) || os || ds) {
          var Bs, Os;
          const ss = null != bs && gs === bs.sessionId,
            Ms = kM(ss ? bs : HM({
              sessionId: gs,
              isSampled: oM(Ps)
            }, Ps), bs, Ps),
            Ys = null === bs || void 0 === bs || null === (Bs = bs.sessionMeta) || void 0 === Bs || null === (Bs = Bs.attributes) || void 0 === Bs ? void 0 : Bs.previousSession;
          ss && null != Ys && Ys !== Ms.sessionId && (Ms.sessionMeta.attributes.previousSession = Ys), (null === (Os = Ms.sessionMeta.attributes) || void 0 === Os ? void 0 : Os.previousSession) === Ms.sessionId && delete Ms.sessionMeta.attributes.previousSession, qs(Ms),
            function(ss, Ms) {
              let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var as, Ys, bs;
              if (!Ms) return;
              const gs = qs.serviceName,
                vs = null !== (as = null !== (Ys = Ps.serviceName) && void 0 !== Ys ? Ys : null === (bs = ss.metas.value.app) || void 0 === bs ? void 0 : bs.name) && void 0 !== as ? as : "";
              gs && gs !== vs && ss.api.pushEvent(SM, {
                serviceName: gs,
                previousServiceName: vs
              })
            }(Ps, ds, Fs, Xs), as = !0;
          try {
            Ps.api.setSession(Ms.sessionMeta)
          } finally {
            as = !1
          }
        }
      }
    }

    function LM(ss) {
      const Ms = {};
      for (const qs of Object.keys(ss)) {
        const Ps = ss[qs];
        void 0 !== Ps && (Ms[qs] = Ps)
      }
      return Ms
    }

    function TM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ss && void 0 !== ss ? ss : {}, function() {
        const ss = new WeakSet;
        return function(Ms, qs) {
          if (ps(qs) && null !== qs) {
            if (ss.has(qs)) return null;
            ss.add(qs)
          }
          return qs
        }
      }())
    }

    function lM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ms = {};
      for (const [qs, Ps] of Object.entries(ss)) Ms[qs] = ps(Ps) && null !== Ps ? TM(Ps) : String(Ps);
      return Ms
    }
    var AM = class ss {
      constructor() {
        var Ms = this;
        let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Os;
        this.context = qs, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ss => {
          this.adopting = !0;
          try {
            var Ms;
            null === (Ms = this.context.api) || void 0 === Ms || Ms.setSession(ss)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ms.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = IM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: gs
        }), this.updateUserSession = nM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: gs
        }, qs), this.init()
      }
      static removeUserSession() {
        aM(as, ss.storageTypeLocal)
      }
      static storeUserSession(Ms) {
        PM(as, TM(Ms), ss.storageTypeLocal)
      }
      static fetchUserSession() {
        const Ms = qM(as, ss.storageTypeLocal);
        return Ms ? JSON.parse(Ms) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Ms = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Ms && this.recordActivity(Ms)
          }
        })), this.context.metas.addListener(xM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    AM.storageTypeLocal = sM;
    var fM = class ss {
      constructor() {
        var Ms = this;
        let qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Os;
        this.context = qs, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ms.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = IM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: gs
        }), this.updateUserSession = nM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: gs
        }, qs), this.init()
      }
      static removeUserSession() {
        aM(as, ss.storageTypeSession)
      }
      static storeUserSession(Ms) {
        PM(as, TM(Ms), ss.storageTypeSession)
      }
      static fetchUserSession() {
        const Ms = qM(as, ss.storageTypeSession);
        return Ms ? JSON.parse(Ms) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Ms = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Ms && this.recordActivity(Ms)
          }
        })), this.context.metas.addListener(xM({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    fM.storageTypeSession = ms;
    const RM = new WeakMap;

    function yM(ss) {
      let Ms = RM.get(ss);
      if (!Ms) {
        let qs = [],
          Ps = [];
        Ms = {
          addSessionUpdateListener: ss => {
            qs.push(ss)
          },
          removeSessionUpdateListener: ss => {
            qs = qs.filter((Ms => Ms !== ss))
          },
          notifySessionUpdate: ss => {
            qs.forEach((Ms => Ms(ss)))
          },
          shouldCapture: () => Ps.every((ss => ss())),
          addCaptureFilter: ss => {
            Ps.push(ss)
          },
          removeCaptureFilter: ss => {
            Ps = Ps.filter((Ms => Ms !== ss))
          }
        }, RM.set(ss, Ms)
      }
      return Ms
    }
    var CM = class {
      constructor(ss, Ms, qs) {
        this.metas = ss, this.transports = Ms, this.onActivate = qs, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ss => {
          var Ms, qs, Ps;
          const as = this.pending;
          var Ys, bs;
          if ("overrides" === ss.type) return void(this.pending = {
            reset: null !== (Ys = null === as || void 0 === as ? void 0 : as.reset) && void 0 !== Ys && Ys,
            inheritOverrides: null === (bs = null === as || void 0 === as ? void 0 : as.inheritOverrides) || void 0 === bs || bs,
            session: dM(dM({}, null === as || void 0 === as ? void 0 : as.session), {}, {
              overrides: dM(dM({}, null === as || void 0 === as ? void 0 : as.session.overrides), ss.overrides)
            })
          });
          const gs = ss.session,
            vs = us(gs) || null != gs && "id" in gs && !gs.id,
            Fs = null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.overrides) && void 0 !== Ms ? Ms : null === as || void 0 === as ? void 0 : as.session.overrides;
          this.pending = {
            reset: vs || !(null === gs || void 0 === gs ? void 0 : gs.id) && null !== (qs = null === as || void 0 === as ? void 0 : as.reset) && void 0 !== qs && qs,
            inheritOverrides: !(!ss.overrides && void 0 !== (null === gs || void 0 === gs ? void 0 : gs.overrides)) && (null === (Ps = null === as || void 0 === as ? void 0 : as.inheritOverrides) || void 0 === Ps || Ps),
            session: {
              id: null === gs || void 0 === gs ? void 0 : gs.id,
              attributes: (null === gs || void 0 === gs ? void 0 : gs.attributes) && dM({}, gs.attributes),
              overrides: ss.overrides ? dM(dM({}, null === as || void 0 === as ? void 0 : as.session.overrides), ss.overrides) : Fs && dM({}, Fs)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ss, Ms;
        this.waiting = !0, yM(this.metas).addSessionUpdateListener(this.recordUpdate), yM(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ss = (Ms = this.metas).addCaptureListener) || void 0 === ss || ss.call(Ms, this.activate), this.activate()
      }
      destroy() {
        var ss, Ms;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), yM(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ss = (Ms = this.metas).removeCaptureListener) || void 0 === ss || ss.call(Ms, this.activate), yM(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function eM(ss) {
      return (null === ss || void 0 === ss ? void 0 : ss.persistent) ? AM : fM
    }

    function hM() {}
    let NM = function(ss) {
      return ss[ss.OFF = 0] = "OFF", ss[ss.ERROR = 1] = "ERROR", ss[ss.WARN = 2] = "WARN", ss[ss.INFO = 3] = "INFO", ss[ss.VERBOSE = 4] = "VERBOSE", ss
    }({});
    const uM = {
        debug: hM,
        error: hM,
        info: hM,
        prefix: "Faro",
        warn: hM
      },
      VM = 1;

    function wM(ss) {
      return wM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, wM(ss)
    }

    function rM(ss) {
      var Ms = function(ss, Ms) {
        if ("object" != wM(ss) || !ss) return ss;
        var qs = ss[Symbol.toPrimitive];
        if (void 0 !== qs) {
          var Ps = qs.call(ss, Ms || "default");
          if ("object" != wM(Ps)) return Ps;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ms ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == wM(Ms) ? Ms : Ms + ""
    }

    function jM(ss, Ms, qs) {
      return (Ms = rM(Ms)) in ss ? Object.defineProperty(ss, Ms, {
        value: qs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Ms] = qs, ss
    }

    function mM(ss, Ms) {
      var qs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ps = Object.getOwnPropertySymbols(ss);
        Ms && (Ps = Ps.filter((function(Ms) {
          return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
        }))), qs.push.apply(qs, Ps)
      }
      return qs
    }

    function sq(ss) {
      for (var Ms = 1; Ms < arguments.length; Ms++) {
        var qs = null != arguments[Ms] ? arguments[Ms] : {};
        Ms % 2 ? mM(Object(qs), !0).forEach((function(Ms) {
          jM(ss, Ms, qs[Ms])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(qs)) : mM(Object(qs)).forEach((function(Ms) {
          Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(qs, Ms))
        }))
      }
      return ss
    }
    const Mq = sq({}, console);
    var qq = class {
        constructor() {
          this.unpatchedConsole = Mq, this.internalLogger = uM, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.internalLogger.debug(`${this.name}\n`, ...Ms)
        }
        logInfo() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.internalLogger.info(`${this.name}\n`, ...Ms)
        }
        logWarn() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.internalLogger.warn(`${this.name}\n`, ...Ms)
        }
        logError() {
          for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
          this.internalLogger.error(`${this.name}\n`, ...Ms)
        }
      },
      Pq = class extends qq {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const aq = "2.12.1";
    var Yq = class extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = aq, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ss) {
        var Ms;
        const qs = ss.session;
        if (qs && qs.id !== (null === (Ms = this.notifiedSession) || void 0 === Ms ? void 0 : Ms.id)) {
          var Ps;
          if (this.isAdoptingSession()) return void(this.notifiedSession = qs);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Ps = qs.attributes) || void 0 === Ps ? void 0 : Ps.previousSession)) return this.api.pushEvent(cM, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = qs);
          this.notifiedSession = qs, this.api.pushEvent(WM, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ss, Ms, qs) {
        const Ps = null === qs || void 0 === qs ? void 0 : qs.session;
        let as, Ys, bs = ss.fetchUserSession();
        if (Ms.persistent && Ms.maxSessionPersistenceTime && bs) {
          const ss = BM();
          bs.lastActivity < ss - Ms.maxSessionPersistenceTime && (AM.removeUserSession(), bs = null)
        }
        const gs = KM(bs);
        if ((null === qs || void 0 === qs ? void 0 : qs.reset) || !gs || (null === Ps || void 0 === Ps ? void 0 : Ps.id) && Ps.id !== (null === bs || void 0 === bs ? void 0 : bs.sessionId)) {
          var vs, Fs, zs, Xs, ds, os;
          Ys = HM({
            sessionId: (null === qs || void 0 === qs ? void 0 : qs.reset) ? void 0 : null !== (vs = null === Ps || void 0 === Ps ? void 0 : Ps.id) && void 0 !== vs ? vs : null === (Fs = Ms.session) || void 0 === Fs ? void 0 : Fs.id,
            isSampled: oM(this)
          }, this);
          const ss = Ys.sessionId,
            Bs = qs && gs ? null === bs || void 0 === bs || null === (zs = bs.sessionMeta) || void 0 === zs ? void 0 : zs.overrides : void 0,
            Os = Bs ? dM(dM({}, null === (Xs = Ms.session) || void 0 === Xs ? void 0 : Xs.overrides), Bs) : null === (ds = Ms.session) || void 0 === ds ? void 0 : ds.overrides;
          Ys.sessionMeta = dM({
            id: ss,
            attributes: dM({
              isSampled: Ys.isSampled.toString()
            }, null === (os = Ms.session) || void 0 === os ? void 0 : os.attributes)
          }, Os ? {
            overrides: Os
          } : {}), as = WM
        } else {
          var Bs, Os;
          const ss = null === bs || void 0 === bs ? void 0 : bs.sessionId;
          Ys = HM({
            sessionId: ss,
            isSampled: bs.isSampled || !1,
            started: null === bs || void 0 === bs ? void 0 : bs.started
          }, this);
          const qs = null === bs || void 0 === bs ? void 0 : bs.sessionMeta,
            Ps = dM(dM({}, null === (Bs = Ms.session) || void 0 === Bs ? void 0 : Bs.overrides), null === qs || void 0 === qs ? void 0 : qs.overrides);
          Ys.sessionMeta = dM(dM({}, Ms.session), {}, {
            id: ss,
            attributes: dM(dM(dM({}, null === (Os = Ms.session) || void 0 === Os ? void 0 : Os.attributes), null === qs || void 0 === qs ? void 0 : qs.attributes), {}, {
              isSampled: Ys.isSampled.toString()
            }),
            overrides: Ps
          }), as = EM
        }
        var is;
        if (Ps && (Ys.sessionMeta = dM(dM({}, Ys.sessionMeta), {}, {
            attributes: dM(dM(dM({}, null === (is = Ys.sessionMeta) || void 0 === is ? void 0 : is.attributes), Ps.attributes), {}, {
              isSampled: Ys.isSampled.toString()
            })
          }), Ps.overrides)) {
          const ss = (null === qs || void 0 === qs ? void 0 : qs.inheritOverrides) ? dM(dM({}, Ys.sessionMeta.overrides), Ps.overrides) : Ps.overrides;
          Object.keys(ss).length > 0 ? Ys.sessionMeta.overrides = ss : delete Ys.sessionMeta.overrides
        }
        return {
          initialSession: Ys,
          lifecycleType: as
        }
      }
      registerBeforeSendHook(ss) {
        var Ms;
        this.beforeSendHook = Ms => {
          var qs, Ps;
          const as = null === (qs = Ms.meta.session) || void 0 === qs ? void 0 : qs.id;
          as && !this.transports.isPaused() && ss(as);
          const Ys = null === (Ps = Ms.meta.session) || void 0 === Ps ? void 0 : Ps.attributes;
          if (Ys && "true" === (null === Ys || void 0 === Ys ? void 0 : Ys.isSampled)) {
            var bs;
            let ss = JSON.parse(JSON.stringify(Ms));
            const qs = null === (bs = ss.meta.session) || void 0 === bs ? void 0 : bs.attributes;
            var gs;
            if (null === qs || void 0 === qs || delete qs.isSampled, 0 === Object.keys(null !== qs && void 0 !== qs ? qs : {}).length) null === (gs = ss.meta.session) || void 0 === gs || delete gs.attributes;
            return ss
          }
          return null
        }, null === (Ms = this.transports) || void 0 === Ms || Ms.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ss;
        this.logDebug("init session instrumentation");
        const Ms = document.prerendering;
        var qs;
        if ((null === (ss = this.config.sessionTracking) || void 0 === ss ? void 0 : ss.enabled) && (Ms || this.prerenderSession)) return null !== (qs = this.prerenderSession) && void 0 !== qs || (this.prerenderSession = new CM(this.metas, this.transports, (ss => {
          this.prerenderSession = void 0, this.initializeSession(ss)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ss) {
        const Ms = this.config.sessionTracking;
        if (null === Ms || void 0 === Ms ? void 0 : Ms.enabled) {
          var qs, Ps;
          const as = eM(Ms),
            Ys = new as(this);
          this.isAdoptingSession = Ys.isAdopting, this.registerBeforeSendHook(Ys.recordActivity);
          const {
            initialSession: bs,
            lifecycleType: gs
          } = this.createInitialSession(as, Ms, ss);
          as.storeUserSession(bs);
          const vs = bs.sessionMeta;
          this.notifiedSession = vs, this.api.setSession(vs), this.captureListener = () => {
            this.transports.isPaused() || Ys.updateSession({
              refreshActivity: !1
            })
          }, null === (qs = (Ps = this.metas).addCaptureListener) || void 0 === qs || qs.call(Ps, this.captureListener), gs === WM && this.api.pushEvent(WM, {}, void 0, {
            skipDedupe: !0
          }), gs === EM && this.api.pushEvent(EM, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ss, Ms, qs;
        (null === (ss = this.prerenderSession) || void 0 === ss || ss.destroy(), this.captureListener) && (null === (Ms = (qs = this.metas).removeCaptureListener) || void 0 === Ms || Ms.call(qs, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function bq(ss, Ms, qs, Ps) {
      const as = {
        filename: ss || document.location.href,
        function: Ms || "?"
      };
      return void 0 !== qs && (as.lineno = qs), void 0 !== Ps && (as.colno = Ps), as
    }
    const gq = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      vq = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Fq = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      zq = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Xq = "safari-extension",
      dq = "safari-web-extension",
      oq = /Minified React error #\d+;/i;

    function Bq(ss, Ms) {
      const qs = null === ss || void 0 === ss ? void 0 : ss.includes(Xq),
        Ps = !qs && (null === ss || void 0 === ss ? void 0 : ss.includes("safari-web-extension"));
      return qs || Ps ? [(null === ss || void 0 === ss ? void 0 : ss.includes("@")) ? ss.split("@")[0] : ss, qs ? `${Xq}:${Ms}` : `${dq}:${Ms}`] : [ss, Ms]
    }
    const Oq = 1024;

    function Jq(ss) {
      let Ms = [];
      ss.stacktrace ? Ms = ss.stacktrace.split("\n").filter(((ss, Ms) => Ms % 2 === 0)) : ss.stack && (Ms = ss.stack.split("\n"));
      const qs = Ms.reduce(((Ms, qs, Ps) => {
        if (qs.length > Oq) return Ms;
        let as, Ys, bs, gs, vs;
        if (as = gq.exec(qs)) {
          if (Ys = as[1], bs = as[2], gs = as[3], vs = as[4], null === bs || void 0 === bs ? void 0 : bs.startsWith("eval")) {
            const ss = vq.exec(bs);
            ss && (bs = ss[1], gs = ss[2], vs = ss[3])
          }
          bs = (null === bs || void 0 === bs ? void 0 : bs.startsWith("address at ")) ? bs.substring(11) : bs, [Ys, bs] = Bq(Ys, bs)
        } else if (as = Fq.exec(qs)) {
          if (Ys = as[1], bs = as[3], gs = as[4], vs = as[5], bs && bs.includes(" > eval")) {
            const ss = zq.exec(bs);
            ss && (Ys = Ys || "eval", bs = ss[1], gs = ss[2])
          } else 0 === Ps && !vs && Ws(ss.columnNumber) && (vs = String(ss.columnNumber + 1));
          [Ys, bs] = Bq(Ys, bs)
        }
        return (bs || Ys) && Ms.push(bq(bs, Ys, gs ? Number(gs) : void 0, vs ? Number(vs) : void 0)), Ms
      }), []);
      return oq.test(ss.message) ? qs.slice(1) : qs
    }

    function iq(ss) {
      return {
        frames: Jq(ss)
      }
    }
    const Dq = "http-request-start",
      tq = "http-request-end";
    var Gq = class ss {
      constructor() {
        this.subscribers = []
      }
      subscribe(ss) {
        return this.subscribers.push(ss), {
          unsubscribe: () => this.unsubscribe(ss)
        }
      }
      unsubscribe(ss) {
        this.subscribers = this.subscribers.filter((Ms => Ms !== ss))
      }
      notify(ss) {
        this.subscribers.forEach((Ms => Ms(ss)))
      }
      first() {
        const Ms = new ss,
          qs = ss => {
            Ms.notify(ss), Ps.unsubscribe()
          },
          Ps = this.subscribe(qs),
          as = Ms.unsubscribe.bind(Ms);
        return this.withUnsubscribeOverride(Ms, as, qs)
      }
      takeWhile(Ms) {
        const qs = new ss,
          Ps = ss => {
            Ms(ss) ? qs.notify(ss) : qs.unsubscribe(Ps)
          };
        this.subscribe(Ps);
        const as = qs.unsubscribe.bind(qs);
        return this.withUnsubscribeOverride(qs, as, Ps)
      }
      filter(Ms) {
        const qs = new ss,
          Ps = ss => {
            Ms(ss) && qs.notify(ss)
          };
        this.subscribe(Ps);
        const as = qs.unsubscribe.bind(qs);
        return this.withUnsubscribeOverride(qs, as, Ps)
      }
      merge() {
        const Ms = new ss,
          qs = [];
        for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
        as.forEach((ss => {
          const Ps = ss.subscribe((ss => {
            Ms.notify(ss)
          }));
          qs.push(Ps)
        }));
        const bs = Ms.unsubscribeAll.bind(Ms);
        return Ms.unsubscribe = () => {
          qs.forEach((ss => ss.unsubscribe())), bs()
        }, Ms
      }
      withUnsubscribeOverride(ss, Ms, qs) {
        return ss.unsubscribe = ss => {
          Ms(ss), this.unsubscribe(qs)
        }, ss
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Zq = function(ss) {
      return ss.TRACE = "trace", ss.DEBUG = "debug", ss.INFO = "info", ss.LOG = "log", ss.WARN = "warn", ss.ERROR = "error", ss
    }({});
    const Uq = "log",
      Qq = ["trace", "debug", "info", "log", "warn", "error"];
    let Wq, Eq = !1;
    const cq = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Sq = "Error",
      pq = ss => ss.map((ss => ps(ss) ? TM(ss) : String(ss))).join(" ");

    function Hq(ss) {
      let Ms, qs, Ps, as, Ys = [];
      if (As(ss) && ss.error) Ms = ss.error.message, qs = ss.error.name, Ys = Jq(ss.error);
      else if ((Ps = fs(ss)) || Rs(ss)) {
        const {
          name: as,
          message: Ys
        } = ss;
        qs = null !== as && void 0 !== as ? as : Ps ? "DOMError" : "DOMException", Ms = Ys ? `${qs}: ${Ys}` : qs
      } else ls(ss) ? (qs = ss.name, Ms = ss.message, Ys = Jq(ss)) : (ps(ss) || (as = Ls(ss))) && (qs = as ? ss.constructor.name : void 0, Ms = `Non-Error exception captured with keys: ${Object.keys(ss)}`);
      return [Ms, qs, Ys]
    }

    function Kq(ss) {
      const [Ms, qs, Ps, as, Ys] = ss;
      let bs, gs, vs = [];
      const Fs = Qs(Ms),
        zs = bq(qs, "?", Ps, as);
      return Ys || !Fs ? ([bs, gs, vs] = Hq(null !== Ys && void 0 !== Ys ? Ys : Ms), 0 === vs.length && (vs = [zs])) : Fs && ([bs, gs] = function(ss) {
        var Ms, qs;
        const Ps = ss.match(cq),
          as = null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== Ms ? Ms : Sq;
        return [null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps[2]) && void 0 !== qs ? qs : ss, as]
      }(Ms), vs = [zs]), {
        value: bs,
        type: gs,
        stackFrames: vs
      }
    }

    function nq(ss, Ms) {
      return ls(ss[0]) ? Kq(ss) : {
        value: Ms(ss)
      }
    }
    const Iq = ss => ss.map((ss => {
      try {
        return String(ss)
      } catch (Ms) {
        return ""
      }
    })).join(" ");
    var kq = class ss extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = aq, this.errorSerializer = Iq
      }
      initialize() {
        var Ms, qs;
        const Ps = this.config.consoleInstrumentation,
          as = (null === Ps || void 0 === Ps ? void 0 : Ps.serializeErrors) || !!(null === Ps || void 0 === Ps ? void 0 : Ps.errorSerializer);
        this.errorSerializer = as ? null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.errorSerializer) && void 0 !== Ms ? Ms : pq : Iq;
        const Ys = null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.disabledLevels) && void 0 !== qs ? qs : ss.defaultDisabledLevels,
          bs = function(ss) {
            if (Wq || (Wq = new Gq), !Eq) {
              const Ms = null !== ss && void 0 !== ss ? ss : Mq;
              Qq.forEach((ss => {
                console[ss] = function() {
                  for (var qs, Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
                  Wq.notify({
                    type: "console",
                    level: ss,
                    args: as
                  }), null === (qs = Ms[ss]) || void 0 === qs || qs.apply(console, as)
                }
              })), Eq = !0
            }
            return Wq
          }(this.unpatchedConsole);
        this.subscription = bs.subscribe((Ms => {
          let {
            level: qs,
            args: as
          } = Ms;
          if (!Ys.includes(qs)) try {
            if (qs !== Zq.ERROR || (null === Ps || void 0 === Ps ? void 0 : Ps.consoleErrorAsLog))
              if (qs === Zq.ERROR && (null === Ps || void 0 === Ps ? void 0 : Ps.consoleErrorAsLog)) {
                const {
                  value: Ms,
                  type: Ps,
                  stackFrames: Ys
                } = nq(as, this.errorSerializer);
                this.api.pushLog(Ms ? [ss.consoleErrorPrefix + Ms] : as, {
                  level: qs,
                  context: {
                    value: null !== Ms && void 0 !== Ms ? Ms : "",
                    type: null !== Ps && void 0 !== Ps ? Ps : "",
                    stackFrames: (null === Ys || void 0 === Ys ? void 0 : Ys.length) ? pq(Ys) : ""
                  }
                })
              } else this.api.pushLog(as, {
                level: qs
              });
            else {
              const {
                value: Ms,
                type: qs,
                stackFrames: Ps
              } = nq(as, this.errorSerializer);
              if (Ms && !qs && !Ps) return void this.api.pushError(new Error(ss.consoleErrorPrefix + Ms));
              this.api.pushError(new Error(ss.consoleErrorPrefix + Ms), {
                type: qs,
                stackFrames: Ps
              })
            }
          } catch (bs) {
            this.logError(bs)
          }
        }))
      }
      destroy() {
        var ss;
        null === (ss = this.subscription) || void 0 === ss || ss.unsubscribe(), this.subscription = void 0
      }
    };
    kq.defaultDisabledLevels = [Zq.DEBUG, Zq.TRACE, Zq.LOG], kq.consoleErrorPrefix = "console.error: ";
    const xq = [];
    var Lq = class extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = aq
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ss) {
            const Ms = window.onerror;
            window.onerror = function() {
              for (var qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
              try {
                const {
                  value: Ms,
                  type: qs,
                  stackFrames: as
                } = Kq(Ps), Ys = Ps[4];
                if (Ms) {
                  const Ps = {
                    type: qs,
                    stackFrames: as
                  };
                  null != Ys && (Ps.originalError = Ys), ss.pushError(new Error(Ms), Ps)
                }
              } finally {
                null === Ms || void 0 === Ms || Ms.apply(window, Ps)
              }
            }
          }(this.api),
          function(ss) {
            const Ms = Ms => {
              var qs;
              let Ps, as, Ys = Ms;
              if (Ys.reason) Ys = Ms.reason;
              else if (null === (qs = Ms.detail) || void 0 === qs ? void 0 : qs.reason) {
                var bs;
                Ys = null === (bs = Ms.detail) || void 0 === bs ? void 0 : bs.reason
              }
              let gs = [];
              ks(Ys) ? (Ps = `Non-Error promise rejection captured with value: ${String(Ys)}`, as = "UnhandledRejection") : [Ps, as, gs] = Hq(Ys), Ps && ss.pushError(new Error(Ps), {
                type: as,
                stackFrames: gs
              })
            };
            window.addEventListener("unhandledrejection", Ms), xq.push(Ms)
          }(this.api)
      }
    };
    const Tq = "unknown";
    var lq = class extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = aq, this.waitingForActivation = !1, this.sendViewChangedEvent = ss => {
          var Ms;
          if (this.waitingForActivation || document.prerendering) return;
          const qs = ss.view;
          if (qs && qs.name !== (null === (Ms = this.notifiedView) || void 0 === Ms ? void 0 : Ms.name)) {
            var Ps, as, Ys;
            const ss = null !== (Ps = null === (as = this.notifiedView) || void 0 === as ? void 0 : as.name) && void 0 !== Ps ? Ps : Tq;
            this.notifiedView = qs, this.api.pushEvent(QM, {
              fromView: ss,
              toView: null !== (Ys = qs.name) && void 0 !== Ys ? Ys : Tq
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
    class Aq {
      t;
      o = 0;
      i = [];
      l(ss) {
        if (ss.hadRecentInput) return;
        const Ms = this.i[0],
          qs = this.i.at(-1);
        this.o && Ms && qs && ss.startTime - qs.startTime < 1e3 && ss.startTime - Ms.startTime < 5e3 ? (this.o += ss.value, this.i.push(ss)) : (this.o = ss.value, this.i = [ss]), this.t?.(ss)
      }
    }
    const fq = () => {
        const ss = performance.getEntriesByType("navigation")[0];
        if (ss && ss.responseStart > 0 && ss.responseStart < performance.now()) return ss
      },
      Rq = ss => {
        if ("loading" === document.readyState) return "loading";
        const Ms = fq();
        if (Ms) {
          if (ss < Ms.domInteractive) return "loading";
          if (0 === Ms.domContentLoadedEventStart || ss < Ms.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Ms.domComplete || ss < Ms.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      yq = ss => {
        const Ms = ss.nodeName;
        return 1 === ss.nodeType ? Ms.toLowerCase() : Ms.toUpperCase().replace(/^#/, "")
      },
      Cq = ss => {
        let Ms = "";
        try {
          for (; 9 !== ss?.nodeType;) {
            const qs = ss,
              Ps = qs.id ? "#" + qs.id : [yq(qs), ...Array.from(qs.classList ?? []).sort()].join(".");
            if (Ms.length + Ps.length > 99) return Ms || Ps;
            if (Ms = Ms ? Ps + ">" + Ms : Ps, qs.id) break;
            ss = qs.parentNode
          }
        } catch {}
        return Ms
      },
      eq = new WeakMap;

    function hq(ss, Ms) {
      let qs = eq.get(Ms);
      return qs || (qs = new WeakMap, eq.set(Ms, qs)), qs.get(ss) || qs.set(ss, new Ms), qs.get(ss)
    }
    let Nq = -1;
    const uq = () => Nq,
      Vq = ss => {
        addEventListener("pageshow", (Ms => {
          Ms.persisted && (Nq = Ms.timeStamp, ss(Ms))
        }), !0)
      },
      wq = (ss, Ms, qs, Ps) => {
        let as, Ys;
        return bs => {
          Ms.value >= 0 && (bs || Ps) && (Ys = Ms.value - (as ?? 0), (Ys || void 0 === as) && (as = Ms.value, Ms.delta = Ys, Ms.rating = ((ss, Ms) => ss > Ms[1] ? "poor" : ss > Ms[0] ? "needs-improvement" : "good")(Ms.value, qs), ss(Ms)))
        }
      },
      rq = ss => {
        requestAnimationFrame((() => requestAnimationFrame((() => ss()))))
      },
      jq = () => fq()?.activationStart ?? 0;
    let mq = -1;
    const sP = new Set,
      MP = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      qP = ss => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ss.type)
            for (const ss of sP) ss();
          isFinite(mq) || (mq = "visibilitychange" === ss.type ? ss.timeStamp : 0, removeEventListener("prerenderingchange", qP, !0))
        }
      },
      PP = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (mq = 1 / 0), mq < 0) {
          const ss = jq(),
            Ms = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Ms => "hidden" === Ms.name && Ms.startTime >= ss))?.startTime;
          mq = Ms ?? MP(), addEventListener("visibilitychange", qP, !0), addEventListener("prerenderingchange", qP, !0), Vq((() => {
            setTimeout((() => {
              mq = MP()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return mq
          },
          onHidden(ss) {
            sP.add(ss)
          }
        }
      },
      aP = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = arguments.length > 4 ? arguments[4] : void 0,
          Ys = arguments.length > 5 ? arguments[5] : void 0,
          bs = arguments.length > 6 ? arguments[6] : void 0;
        const gs = fq(),
          vs = gs?.navigationId || 0;
        let Fs = "navigate";
        return qs ? Fs = qs : uq() >= 0 ? Fs = "back-forward-cache" : gs && (document.prerendering || jq() > 0 ? Fs = "prerender" : document.wasDiscarded ? Fs = "restore" : gs.type && (Fs = gs.type.replace(/_/g, "-"))), {
          name: ss,
          value: Ms,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Fs,
          navigationId: Ps || vs,
          navigationInteractionId: as,
          navigationURL: Ys || gs?.name,
          navigationStartTime: bs || 0
        }
      },
      YP = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Ps = ss.filter((ss => PerformanceObserver.supportedEntryTypes.includes(ss)));
          if (Ps.length > 0) {
            const ss = new PerformanceObserver((ss => {
              queueMicrotask((() => {
                const qs = ss.getEntries();
                Ps.length > 1 && qs.sort(((ss, Ms) => ss.startTime + ss.duration - (Ms.startTime + Ms.duration))), Ms(qs)
              }))
            }));
            for (const Ms of Ps) ss.observe({
              type: Ms,
              buffered: !0,
              ...qs
            });
            return ss
          }
        } catch {}
      },
      bP = ss => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ss && ss.reportSoftNavs,
      gP = (ss, Ms) => {
        if (ss.set(Ms.navigationId, Ms), ss.size > 2) {
          const Ms = ss.keys().next().value;
          void 0 !== Ms && ss.delete(Ms)
        }
      },
      vP = ss => {
        let Ms = !1;
        return () => {
          Ms || (ss(), Ms = !0)
        }
      };
    class FP {
      u
    }
    const zP = ss => {
        document.prerendering ? addEventListener("prerenderingchange", ss, !0) : ss()
      },
      XP = [1800, 3e3],
      dP = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = bP(Ms);
        zP((() => {
          const Ps = hq(Ms, FP),
            as = PP();
          let Ys, bs = aP("FCP");
          const gs = YP(["paint"], (ss => {
            for (const Ms of ss) "first-contentful-paint" === Ms.name && (gs.disconnect(), Ms.startTime < as.firstHiddenTime && (bs.value = Math.max(Ms.startTime - jq(), 0), bs.entries.push(Ms), bs.navigationId = Ms.navigationId || bs.navigationId, Ys(!0)))
          }));
          gs && (Ys = wq(ss, bs, XP, Ms.reportAllChanges), Vq((qs => {
            bs = aP("FCP", -1, "back-forward-cache", bs.navigationId, bs.navigationInteractionId, bs.navigationURL, uq()), Ys = wq(ss, bs, XP, Ms.reportAllChanges), rq((() => {
              bs.value = performance.now() - qs.timeStamp, Ys(!0)
            }))
          }))), qs && YP(["soft-navigation"], (qs => {
            qs.forEach((qs => {
              Ps.u && qs.navigationId && gP(Ps.u, qs);
              const as = Math.max((qs.presentationTime || qs.paintTime || 0) - qs.startTime, 0);
              bs = aP("FCP", as, "soft-navigation", qs.navigationId, qs.interactionId, qs.name, qs.startTime), Ys = wq(ss, bs, XP, Ms.reportAllChanges), Ys(!0)
            }))
          }), Ms)
        }))
      },
      oP = [.1, .25],
      BP = ss => ss.find((ss => 1 === ss.node?.nodeType)) || ss[0];
    let OP = 0,
      JP = 1 / 0,
      iP = 0;
    const DP = ss => {
      for (const Ms of ss) Ms.interactionId && (JP = Math.min(JP, Ms.interactionId), iP = Math.max(iP, Ms.interactionId), OP = iP ? (iP - JP) / 7 + 1 : 0)
    };
    let tP;
    const GP = () => tP ? OP : performance.interactionCount ?? 0;
    class ZP {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return GP() - this.h
      }
      D() {
        this.h = GP(), this.v.length = 0, this.p.clear()
      }
      S(ss) {
        const Ms = this.T(),
          qs = Math.min(this.v.length - 1, Math.floor(Ms / 50));
        return !Ms || -1 !== qs || "soft-navigation" !== ss && "back-forward-cache" !== ss ? this.v[qs] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ss) {
        if (this.m?.(ss), !ss.interactionId) return;
        const Ms = this.v.at(-1);
        let qs = this.p.get(ss.interactionId);
        if (qs || this.v.length < 10 || ss.duration > Ms.k) {
          if (qs ? ss.duration > qs.k ? (qs.entries = [ss], qs.k = ss.duration) : ss.duration === qs.k && ss.startTime === qs.entries[0].startTime && qs.entries.push(ss) : (qs = {
              id: ss.interactionId,
              entries: [ss],
              k: ss.duration
            }, this.p.set(qs.id, qs), this.v.push(qs)), this.v.sort(((ss, Ms) => Ms.k - ss.k)), this.v.length > 10) {
            const ss = this.v.splice(10);
            for (const Ms of ss) this.p.delete(Ms.id)
          }
          this.M?.(qs)
        }
      }
    }
    const UP = ss => {
        const Ms = "requestIdleCallback" in globalThis ? 1e3 : 0,
          qs = globalThis.requestIdleCallback || setTimeout,
          Ps = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ss();
        else {
          const as = vP(ss);
          let Ys = -1;
          const bs = () => {
            Ps(Ys), as()
          };
          addEventListener("visibilitychange", bs, {
            once: !0,
            capture: !0
          }), Ys = qs((() => {
            removeEventListener("visibilitychange", bs, {
              capture: !0
            }), as()
          }), {
            timeout: Ms
          })
        }
      },
      QP = [200, 500],
      WP = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = hq(Ms = Object.assign({}, Ms), ZP);
        let Ps = [],
          as = [],
          Ys = 0;
        const bs = new WeakMap,
          gs = new WeakMap;
        let vs = !1;
        const Fs = () => {
            vs || (vs = !0, UP(zs))
          },
          zs = () => {
            const ss = new Set(qs.v.map((ss => bs.get(ss.entries[0])))),
              Ms = as.length - 10;
            as = as.filter(((qs, Ps) => Ps >= Ms || ss.has(qs)));
            const gs = new Set;
            for (const qs of as) {
              const ss = Xs(qs.startTime, qs.processingEnd);
              for (const Ms of ss) gs.add(Ms)
            }
            const Fs = Ps.length - 10;
            Ps = Ps.filter(((ss, Ms) => gs.has(ss) || Ms >= Fs && ss.startTime > Ys)), vs = !1
          };
        qs.m = ss => {
          const qs = ss.startTime + ss.duration;
          let Ps;
          Ys = Math.max(Ys, ss.processingEnd);
          for (let Ys = as.length - 1; Ys >= 0; Ys--) {
            const bs = as[Ys];
            if (Math.abs(qs - bs.renderTime) <= 8) {
              Ps = bs, Ps.startTime = Math.min(ss.startTime, Ps.startTime), Ps.processingStart = Math.min(ss.processingStart, Ps.processingStart), Ps.processingEnd = Math.max(ss.processingEnd, Ps.processingEnd), Ms.includeProcessedEventEntries && Ps.entries.push(ss);
              break
            }
          }
          Ps || (Ps = {
            startTime: ss.startTime,
            processingStart: ss.processingStart,
            processingEnd: ss.processingEnd,
            renderTime: qs,
            entries: Ms.includeProcessedEventEntries ? [ss] : []
          }, as.push(Ps)), ss.interactionId && bs.set(ss, Ps), Fs()
        }, qs.M = ss => {
          if (!gs.get(ss)) {
            const qs = ss.entries.find((ss => ss.target))?.target;
            if (qs) {
              const Ps = Ms.generateTarget?.(qs) ?? Cq(qs);
              gs.set(ss, Ps)
            } else {
              const Ms = ss.entries.find((ss => ss.targetSelector))?.targetSelector;
              Ms && gs.set(ss, Ms)
            }
          }
        };
        const Xs = (ss, Ms) => {
          const qs = [];
          for (const as of Ps)
            if (!(as.startTime + as.duration < ss)) {
              if (as.startTime > Ms) break;
              qs.push(as)
            } return qs
        };
        YP(["long-animation-frame"], (ss => {
            Ps = Ps.concat(ss), Fs()
          }), Ms),
          function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const qs = PP();
            zP((() => {
              "interactionCount" in performance || tP || (tP = YP(["event"], DP, {
                durationThreshold: 0
              }));
              let Ps, as = aP("INP");
              const Ys = hq(Ms, ZP),
                bs = (qs, bs, gs, vs, Fs) => {
                  Ys.D(), as = aP("INP", -1, qs, bs, gs, vs, Fs), Ps = wq(ss, as, QP, Ms.reportAllChanges)
                },
                gs = () => {
                  const ss = Ys.S(as.navigationType);
                  ss && ss.k !== as.value && (as.value = ss.k, as.entries = ss.entries, Ps())
                },
                vs = ss => {
                  gs(), Ps(!0), bs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                },
                Fs = function(ss) {
                  let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  UP((() => {
                    for (const Ms of ss) "soft-navigation" !== Ms.entryType ? Ys.l(Ms) : vs(Ms);
                    gs(), Ms && Ps(!0)
                  }))
                },
                zs = ["event", "first-input"];
              bP(Ms) && zs.push("soft-navigation");
              const Xs = YP(zs, Fs, {
                ...Ms,
                durationThreshold: Ms.durationThreshold ?? 40
              });
              Ps = wq(ss, as, QP, Ms.reportAllChanges), Xs && (qs.onHidden((() => {
                Fs(Xs.takeRecords(), !0)
              })), Vq((() => {
                bs("back-forward-cache", as.navigationId, as.navigationInteractionId, as.navigationURL, uq())
              })))
            }))
          }((Ms => {
            ss((ss => {
              if (0 === ss.entries.length) {
                const Ms = ss.navigationStartTime || 0,
                  qs = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ss.value,
                    loadState: Rq(Ms)
                  };
                return Object.assign(ss, {
                  attribution: qs
                })
              }
              const Ms = ss.entries[0],
                Ps = bs.get(Ms),
                as = Math.max(Ps.processingStart, Ms.startTime),
                Ys = Math.max(Ms.startTime + Ms.duration, as),
                vs = Math.min(Ps.processingEnd, Ys),
                Fs = Ps.entries.sort(((ss, Ms) => ss.processingStart - Ms.processingStart)),
                zs = Xs(Ms.startTime, vs),
                ds = qs.p.get(Ms.interactionId),
                os = {
                  interactionTarget: gs.get(ds),
                  interactionType: Ms.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Ms.startTime,
                  nextPaintTime: Ys,
                  processedEventEntries: Fs,
                  longAnimationFrameEntries: zs,
                  inputDelay: as - Ms.startTime,
                  processingDuration: vs - as,
                  presentationDelay: Ys - vs,
                  loadState: Rq(Ms.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ss => {
                const Ms = ss.interactionTime,
                  qs = ss.nextPaintTime;
                if (!ss.longAnimationFrameEntries?.length || !Ms || !qs) return;
                const Ps = ss.inputDelay,
                  as = ss.processingDuration;
                let Ys, bs, gs = 0,
                  vs = 0,
                  Fs = 0,
                  zs = 0;
                for (const os of ss.longAnimationFrameEntries) {
                  vs = vs + os.startTime + os.duration - os.styleAndLayoutStart;
                  for (const ss of os.scripts) {
                    const qs = ss.startTime + ss.duration;
                    if (qs < Ms) continue;
                    const Fs = qs - Math.max(Ms, ss.startTime),
                      Xs = ss.duration ? Fs / ss.duration * ss.forcedStyleAndLayoutDuration : 0;
                    gs += Fs - Xs, vs += Xs, Fs > zs && (bs = ss.startTime < Ms + Ps ? "input-delay" : ss.startTime >= Ms + Ps + as ? "presentation-delay" : "processing-duration", Ys = ss, zs = Fs)
                  }
                }
                const Xs = ss.longAnimationFrameEntries.at(-1),
                  ds = Xs ? Xs.startTime + Xs.duration : 0;
                ds >= Ms + Ps + as && (Fs = qs - ds), Ys && bs && (ss.longestScript = {
                  entry: Ys,
                  subpart: bs,
                  intersectingDuration: zs
                }), ss.totalScriptDuration = gs, ss.totalStyleAndLayoutDuration = vs, ss.totalPaintDuration = Fs, ss.totalUnattributedDuration = qs - Ms - gs - vs - Fs
              })(os), Object.assign(ss, {
                attribution: os
              })
            })(Ms))
          }), Ms)
      };
    class EP {
      m;
      u;
      l(ss) {
        this.m?.(ss)
      }
    }
    const cP = [2500, 4e3];
    let SP = 50;
    const pP = [];
    YP(["resource"], (ss => {
      for (const Ms of ss) pP.push(Ms), pP.length > SP && pP.shift()
    }));
    const HP = [800, 1800],
      KP = ss => {
        document.prerendering ? zP((() => KP(ss))) : "complete" !== document.readyState ? addEventListener("load", (() => KP(ss)), !0) : setTimeout(ss)
      },
      nP = "load_state",
      IP = "time_to_first_byte";
    var kP = class {
        constructor(ss, Ms) {
          this.corePushMeasurement = ss, this.webVitalConfig = Ms
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ss;
          ! function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const qs = hq(Ms = Object.assign({}, Ms), Aq),
              Ps = new WeakMap;
            qs.t = ss => {
                if (ss?.sources?.length) {
                  const qs = BP(ss.sources),
                    as = qs?.node;
                  if (as) {
                    const ss = Ms.generateTarget?.(as) ?? Cq(as);
                    Ps.set(qs, ss)
                  }
                }
              },
              function(ss) {
                let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const qs = PP();
                dP(vP((() => {
                  let Ps, as = aP("CLS", 0);
                  const Ys = hq(Ms, Aq),
                    bs = (qs, bs, gs, vs, Fs) => {
                      as = aP("CLS", 0, qs, bs, gs, vs, Fs), Ys.o = 0, Ps = wq(ss, as, oP, Ms.reportAllChanges)
                    },
                    gs = function() {
                      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Ys.o > as.value && (as.value = Ys.o, as.entries = Ys.i), Ps(ss)
                    },
                    vs = ss => {
                      gs(!0), bs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                    },
                    Fs = ss => {
                      for (const Ms of ss) "soft-navigation" !== Ms.entryType ? Ys.l(Ms) : vs(Ms);
                      gs()
                    },
                    zs = ["layout-shift"];
                  bP(Ms) && zs.push("soft-navigation");
                  const Xs = YP(zs, Fs);
                  Xs && (Ps = wq(ss, as, oP, Ms.reportAllChanges), qs.onHidden((() => {
                    Fs(Xs.takeRecords()), Ps(!0)
                  })), Vq((() => {
                    bs("back-forward-cache", as.navigationId, as.navigationInteractionId, as.navigationURL, uq()), rq(Ps)
                  })), setTimeout(Ps))
                })))
              }((Ms => {
                ss((ss => {
                  let Ms = {};
                  if (ss.entries.length) {
                    const qs = ss.entries.reduce(((ss, Ms) => ss.value > Ms.value ? ss : Ms));
                    if (qs?.sources?.length) {
                      const ss = BP(qs.sources);
                      ss && (Ms = {
                        largestShiftTarget: Ps.get(ss),
                        largestShiftTime: qs.startTime,
                        largestShiftValue: qs.value,
                        largestShiftSource: ss,
                        largestShiftEntry: qs,
                        loadState: Rq(qs.startTime)
                      })
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Ms
                  })
                })(Ms))
              }), Ms)
          }((ss => {
            const {
              loadState: Ms,
              largestShiftValue: qs,
              largestShiftTime: Ps,
              largestShiftTarget: as
            } = ss.attribution, Ys = this.buildInitialValues(ss);
            this.addIfPresent(Ys, "largest_shift_value", qs), this.addIfPresent(Ys, "largest_shift_time", Ps);
            const bs = this.buildInitialContext(ss);
            this.addIfPresent(bs, nP, Ms), this.addIfPresent(bs, "largest_shift_target", as), this.pushMeasurement(Ys, bs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureFCP() {
          var ss;
          ! function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const qs = hq(Ms = Object.assign({}, Ms), FP);
            bP(Ms) && (qs.u = new Map), dP((Ms => {
              ss((ss => {
                let Ms = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ss.value,
                  loadState: Rq(uq())
                };
                if ("soft-navigation" !== ss.navigationType) {
                  if (ss.entries.length) {
                    const qs = fq(),
                      Ps = ss.entries.at(-1);
                    if (qs) {
                      const as = qs.responseStart,
                        Ys = qs.activationStart || 0,
                        bs = Math.max(0, as - Ys);
                      Ms = {
                        timeToFirstByte: bs,
                        firstByteToFCP: ss.value - bs,
                        loadState: Rq(ss.entries[0].startTime),
                        navigationEntry: qs,
                        fcpEntry: Ps
                      }
                    }
                  }
                } else {
                  const Ps = qs.u?.get(ss.navigationId);
                  Ps && (Ms = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ss.value,
                    loadState: "complete",
                    navigationEntry: Ps
                  })
                }
                return Object.assign(ss, {
                  attribution: Ms
                })
              })(Ms))
            }), Ms)
          }((ss => {
            const {
              firstByteToFCP: Ms,
              timeToFirstByte: qs,
              loadState: Ps
            } = ss.attribution, as = this.buildInitialValues(ss);
            this.addIfPresent(as, "first_byte_to_fcp", Ms), this.addIfPresent(as, IP, qs);
            const Ys = this.buildInitialContext(ss);
            this.addIfPresent(Ys, nP, Ps), this.pushMeasurement(as, Ys)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureINP() {
          var ss;
          WP((ss => {
            var Ms;
            const {
              interactionTime: qs,
              presentationDelay: Ps,
              inputDelay: as,
              processingDuration: Ys,
              nextPaintTime: bs,
              loadState: gs,
              interactionTarget: vs,
              interactionType: Fs,
              totalScriptDuration: zs,
              totalStyleAndLayoutDuration: Xs,
              totalPaintDuration: ds,
              totalUnattributedDuration: os,
              longestScript: Bs
            } = ss.attribution, Os = this.buildInitialValues(ss);
            this.addIfPresent(Os, "interaction_time", qs), this.addIfPresent(Os, "presentation_delay", Ps), this.addIfPresent(Os, "input_delay", as), this.addIfPresent(Os, "processing_duration", Ys), this.addIfPresent(Os, "next_paint_time", bs), this.addNumberIfDefined(Os, "total_script_duration", zs), this.addNumberIfDefined(Os, "total_style_and_layout_duration", Xs), this.addNumberIfDefined(Os, "total_paint_duration", ds), this.addNumberIfDefined(Os, "total_unattributed_duration", os), this.addNumberIfDefined(Os, "longest_script_intersecting_duration", null === Bs || void 0 === Bs ? void 0 : Bs.intersectingDuration);
            const is = this.buildInitialContext(ss);
            this.addIfPresent(is, nP, gs), this.addIfPresent(is, "interaction_target", vs), this.addIfPresent(is, "interaction_type", Fs), this.addIfPresent(is, "longest_script_subpart", null === Bs || void 0 === Bs ? void 0 : Bs.subpart), this.addIfPresent(is, "longest_script_invoker_type", null === Bs || void 0 === Bs ? void 0 : Bs.entry.invokerType), (null === (Ms = this.webVitalConfig) || void 0 === Ms ? void 0 : Ms.trackAttributionSources) && (this.addIfPresent(is, "longest_script_invoker", null === Bs || void 0 === Bs ? void 0 : Bs.entry.invoker), this.addIfPresent(is, "longest_script_source_url", null === Bs || void 0 === Bs ? void 0 : Bs.entry.sourceURL), this.addIfPresent(is, "longest_script_source_function_name", null === Bs || void 0 === Bs ? void 0 : Bs.entry.sourceFunctionName), this.addIfPresent(is, "longest_script_source_char_position", void 0 !== (null === Bs || void 0 === Bs ? void 0 : Bs.entry.sourceCharPosition) ? String(Bs.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Os, is)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureLCP() {
          var ss;
          ! function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Ms = Object.assign({}, Ms)).resourceBufferSize && (SP = Ms.resourceBufferSize);
            const qs = hq(Ms, EP),
              Ps = new WeakMap;
            bP(Ms) && (qs.u = new Map), qs.m = ss => {
                const qs = ss.element;
                if (qs) {
                  const as = Ms.generateTarget?.(qs) ?? Cq(qs);
                  Ps.set(ss, as)
                } else ss.id && Ps.set(ss, `#${ss.id}`)
              },
              function(ss) {
                let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  qs = !1;
                const Ps = bP(Ms);
                zP((() => {
                  let as, Ys = PP(),
                    bs = aP("LCP");
                  const gs = hq(Ms, EP),
                    vs = (Ps, gs, vs, Fs, zs) => {
                      bs = aP("LCP", -1, Ps, gs, vs, Fs, zs), as = wq(ss, bs, cP, Ms.reportAllChanges), qs = !1, "soft-navigation" === Ps && (Ys = PP(!0))
                    },
                    Fs = ss => {
                      gs.u && ss.navigationId && gP(gs.u, ss), qs || as(!0), vs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime);
                      const Ms = ss.getLargestInteractionContentfulPaint?.();
                      Ms && zs([Ms])
                    },
                    zs = ss => {
                      Ms.reportAllChanges || Ps || (ss = ss.slice(-1));
                      for (const Ms of ss) {
                        if (!Ms) continue;
                        if ("soft-navigation" === Ms.entryType) {
                          Fs(Ms);
                          continue
                        }
                        let ss = 0,
                          qs = [],
                          Ps = Ms.startTime;
                        if ("largest-contentful-paint" === Ms.entryType) ss = Math.max(Ms.startTime - jq(), 0), gs.l(Ms), qs = [Ms];
                        else if ("interaction-contentful-paint" === Ms.entryType) {
                          const as = Ms;
                          if (!bs.navigationId) continue;
                          if ("interactionId" in as && as.interactionId != bs.navigationInteractionId) continue;
                          Ps = as.largestContentfulPaint?.renderTime || 0, ss = Math.max(Ps - Ms.startTime, 0), as.largestContentfulPaint && (gs.l(as.largestContentfulPaint), qs = [as.largestContentfulPaint])
                        }
                        Ps < Ys.firstHiddenTime && (bs.value = ss, bs.entries = qs, as())
                      }
                    },
                    Xs = ["largest-contentful-paint"];
                  Ps && Xs.push("interaction-contentful-paint", "soft-navigation");
                  const ds = YP(Xs, zs);
                  if (ds) {
                    as = wq(ss, bs, cP, Ms.reportAllChanges);
                    const Ys = ["keydown", "click", "visibilitychange"],
                      gs = ss => {
                        if (ss.isTrusted && !qs) {
                          const ss = bs.id;
                          UP((() => {
                            if (!qs) {
                              if (!Ps) {
                                ds.disconnect();
                                for (const ss of Ys) removeEventListener(ss, gs, {
                                  capture: !0
                                })
                              }
                              ss === bs.id && (qs = !0, as(!0))
                            }
                          }))
                        }
                      };
                    for (const ss of Ys) addEventListener(ss, gs, {
                      capture: !0
                    });
                    Vq((Ps => {
                      vs("back-forward-cache", bs.navigationId, bs.navigationInteractionId, bs.navigationURL, uq()), as = wq(ss, bs, cP, Ms.reportAllChanges), rq((() => {
                        bs.value = performance.now() - Ps.timeStamp, qs = !0, as(!0)
                      }))
                    }))
                  }
                }))
              }((Ms => {
                ss((ss => {
                  let Ms = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ss.value
                  };
                  if (ss.entries.length) {
                    const as = ss.entries.at(-1),
                      Ys = ss => ss.name === as.url && (ss.requestStart || ss.startTime) <= as.startTime,
                      bs = as.url && (pP.findLast(Ys) || performance.getEntriesByType("resource").findLast(Ys));
                    let gs;
                    Ms.target = Ps.get(as), Ms.lcpEntry = as, as.url && (Ms.url = as.url), bs && (Ms.lcpResourceEntry = bs);
                    let vs = 0,
                      Fs = 0;
                    if ("soft-navigation" !== ss.navigationType ? (gs = fq(), vs = gs?.activationStart ?? 0, Fs = gs?.responseStart ?? 0) : (vs = ss.navigationStartTime || 0, gs = qs.u?.get(ss.navigationId)), gs) {
                      const qs = Math.max(0, Fs - vs),
                        Ps = Math.max(qs, bs ? (bs.requestStart || bs.startTime) - vs : 0),
                        as = Math.min(ss.value, Math.max(Ps, bs ? bs.responseEnd - vs : 0));
                      Ms = {
                        ...Ms,
                        timeToFirstByte: qs,
                        resourceLoadDelay: Ps - qs,
                        resourceLoadDuration: as - Ps,
                        elementRenderDelay: ss.value - as,
                        navigationEntry: gs
                      }
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Ms
                  })
                })(Ms))
              }), Ms)
          }((ss => {
            var Ms;
            const {
              elementRenderDelay: qs,
              resourceLoadDelay: Ps,
              resourceLoadDuration: as,
              timeToFirstByte: Ys,
              target: bs,
              url: gs,
              lcpResourceEntry: vs
            } = ss.attribution, Fs = this.buildInitialValues(ss);
            this.addIfPresent(Fs, "element_render_delay", qs), this.addIfPresent(Fs, "resource_load_delay", Ps), this.addIfPresent(Fs, "resource_load_duration", as), this.addIfPresent(Fs, IP, Ys);
            const zs = this.buildInitialContext(ss);
            this.addIfPresent(zs, "element", bs), (null === (Ms = this.webVitalConfig) || void 0 === Ms ? void 0 : Ms.trackAttributionSources) && (this.addIfPresent(zs, "resource_url", gs), this.addIfPresent(zs, "resource_delivery_type", null === vs || void 0 === vs ? void 0 : vs.deliveryType), this.addIfPresent(zs, "resource_initiator_type", null === vs || void 0 === vs ? void 0 : vs.initiatorType)), this.pushMeasurement(Fs, zs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureTTFB() {
          var ss;
          ! function(ss) {
            ! function(ss) {
              let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const qs = bP(Ms);
              let Ps = aP("TTFB"),
                as = wq(ss, Ps, HP, Ms.reportAllChanges);
              KP((() => {
                const Ys = fq();
                if (Ys) {
                  const bs = Ys.responseStart;
                  Ps.value = Math.max(bs - jq(), 0), Ps.entries = [Ys], as(!0), Vq((() => {
                    Ps = aP("TTFB", 0, "back-forward-cache", Ps.navigationId, Ps.navigationInteractionId, Ps.navigationURL, uq()), as = wq(ss, Ps, HP, Ms.reportAllChanges), as(!0)
                  })), qs && YP(["soft-navigation"], (qs => {
                    qs.forEach((qs => {
                      qs.navigationId && (Ps = aP("TTFB", 0, "soft-navigation", qs.navigationId, qs.interactionId, qs.name, qs.startTime), Ps.entries = [qs], as = wq(ss, Ps, HP, Ms.reportAllChanges), as(!0))
                    }))
                  }), Ms)
                }
              }))
            }((Ms => {
              ss((ss => {
                const Ms = ss.entries[0];
                let qs = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Ms
                };
                if (ss.entries.length && Ms instanceof PerformanceNavigationTiming) {
                  const Ps = Ms.activationStart || 0,
                    as = Math.max((Ms.workerStart || Ms.fetchStart || 0) - Ps, 0),
                    Ys = Math.max(Ms.domainLookupStart - Ps, 0),
                    bs = Math.max(Ms.connectStart - Ps, 0),
                    gs = Math.max(Ms.connectEnd - Ps, 0);
                  qs = {
                    waitingDuration: as,
                    cacheDuration: Ys - as,
                    dnsDuration: bs - Ys,
                    connectionDuration: gs - bs,
                    requestDuration: ss.value - gs,
                    navigationEntry: Ms
                  }
                }
                return Object.assign(ss, {
                  attribution: qs
                })
              })(Ms))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ss => {
            const {
              dnsDuration: Ms,
              connectionDuration: qs,
              requestDuration: Ps,
              waitingDuration: as,
              cacheDuration: Ys
            } = ss.attribution, bs = this.buildInitialValues(ss);
            this.addIfPresent(bs, "dns_duration", Ms), this.addIfPresent(bs, "connection_duration", qs), this.addIfPresent(bs, "request_duration", Ps), this.addIfPresent(bs, "waiting_duration", as), this.addIfPresent(bs, "cache_duration", Ys);
            const gs = this.buildInitialContext(ss);
            this.pushMeasurement(bs, gs)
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
          var Ms;
          const qs = null !== (Ms = qM("com.grafana.faro.lastNavigationId", ms)) && void 0 !== Ms ? Ms : Tq;
          return {
            id: ss.id,
            rating: ss.rating,
            navigation_type: ss.navigationType,
            navigation_entry_id: qs
          }
        }
        pushMeasurement(ss, Ms) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ss
          }, {
            context: Ms
          })
        }
        addIfPresent(ss, Ms, qs) {
          qs && (ss[Ms] = qs)
        }
        addNumberIfDefined(ss, Ms, qs) {
          void 0 !== qs && (ss[Ms] = qs)
        }
      },
      xP = class extends Pq {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = aq
        }
        initialize() {
          this.logDebug("Initializing"), new kP(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const LP = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function TP() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Ms of ss)
        if ("traceparent" === Ms.name) {
          if (!LP.test(Ms.description)) continue;
          const [, ss, qs] = Ms.description.split("-");
          if (null != ss && null != qs) return {
            traceId: ss,
            spanId: qs
          };
          break
        }
    }

    function lP(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: qs,
        monoNow: Ps
      } = Ms;
      return Math.min(qs, qs - (Ps - ss))
    }

    function AP(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [qs, Ps] of Object.entries(Ms)) {
        const Ms = ss[qs];
        return null != Ms && (Ks(Ps) ? Ps.includes(Ms) : Ms === Ps)
      }
      return !0
    }

    function fP(ss) {
      const {
        connectEnd: Ms,
        connectStart: qs,
        decodedBodySize: Ps,
        domainLookupEnd: as,
        domainLookupStart: Ys,
        duration: bs,
        encodedBodySize: gs,
        fetchStart: vs,
        initiatorType: Fs,
        name: zs,
        nextHopProtocol: Xs,
        redirectEnd: ds,
        redirectStart: os,
        renderBlockingStatus: Bs,
        requestStart: Os,
        responseEnd: is,
        responseStart: Ds,
        responseStatus: ts,
        secureConnectionStart: Gs,
        transferSize: Zs,
        workerStart: Us
      } = ss;
      return {
        name: zs,
        httpHost: yP(zs),
        duration: CP(bs),
        tcpHandshakeTime: CP(Ms - qs),
        dnsLookupTime: CP(as - Ys),
        tlsNegotiationTime: CP(Ms - Gs),
        responseStatus: CP(ts),
        redirectTime: CP(ds - os),
        requestTime: CP(Ds - Os),
        responseTime: CP(is - Ds),
        fetchTime: CP(is - vs),
        serviceWorkerTime: CP(Us > 0 ? vs - Us : 0),
        decodedBodySize: CP(Ps),
        encodedBodySize: CP(gs),
        cacheHitStatus: function() {
          let ss = "fullLoad";
          0 === Zs ? Ps > 0 && (ss = "cache") : null != ts ? 304 === ts && (ss = "conditionalFetch") : gs > 0 && Zs < gs && (ss = "conditionalFetch");
          return ss
        }(),
        renderBlockingStatus: CP(Bs),
        protocol: Xs,
        initiatorType: Fs,
        visibilityState: document.visibilityState,
        ttfb: CP(Ds - Os),
        transferSize: CP(Zs)
      }
    }

    function RP(ss) {
      const {
        activationStart: Ms,
        domComplete: qs,
        domContentLoadedEventEnd: Ps,
        domContentLoadedEventStart: as,
        domInteractive: Ys,
        fetchStart: bs,
        loadEventEnd: gs,
        loadEventStart: vs,
        responseStart: Fs,
        type: zs
      } = ss, Xs = function() {
        var ss;
        return null != (null === (ss = performance.timing) || void 0 === ss ? void 0 : ss.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return dM(dM({}, fP(ss)), {}, {
        pageLoadTime: CP(qs - bs),
        documentParsingTime: CP(Xs ? Ys - Xs : null),
        domProcessingTime: CP(qs - Ys),
        domContentLoadHandlerTime: CP(Ps - as),
        onLoadTime: CP(gs - vs),
        ttfb: CP(Math.max(Fs - (null !== Ms && void 0 !== Ms ? Ms : 0), 0)),
        type: zs
      })
    }

    function yP(ss) {
      try {
        return new URL(ss).host || Tq
      } catch (Ms) {
        return Tq
      }
    }

    function CP(ss) {
      return null == ss ? Tq : "number" === typeof ss ? Math.round(ss > 0 ? ss : 0).toString() : ss.toString()
    }
    const eP = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function hP(ss, Ms, qs, Ps, as, Ys, bs) {
      try {
        var gs = ss[Ys](bs),
          vs = gs.value
      } catch (ss) {
        return void qs(ss)
      }
      gs.done ? Ms(vs) : Promise.resolve(vs).then(Ps, as)
    }

    function NP(ss) {
      return function() {
        var Ms = this,
          qs = arguments;
        return new Promise((function(Ps, as) {
          var Ys = ss.apply(Ms, qs);

          function bs(ss) {
            hP(Ys, Ps, as, bs, gs, "next", ss)
          }

          function gs(ss) {
            hP(Ys, Ps, as, bs, gs, "throw", ss)
          }
          bs(void 0)
        }))
      }
    }
    const uP = new Gq;
    var VP = class extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = aq
      }
      initialize() {
        var ss = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Ms = !1;
        const qs = () => {
          ! function(ss) {
            if ("complete" === document.readyState) ss();
            else {
              const Ms = () => {
                "complete" === document.readyState && (ss(), document.removeEventListener("readystatechange", Ms))
              };
              document.addEventListener("readystatechange", Ms)
            }
          }(NP((function*() {
            if (Ms) return;
            const qs = ss.api.pushEvent,
              {
                faroNavigationId: Ps
              } = yield function(ss) {
                let Ms;
                const qs = new Promise((ss => {
                  Ms = ss
                }));
                return new PerformanceObserver((qs => {
                  var Ps;
                  const [as] = qs.getEntries();
                  if (null == as || ws(as.name)) return;
                  const Ys = as.toJSON();
                  let bs = TP(null === Ys || void 0 === Ys ? void 0 : Ys.serverTiming);
                  const gs = null !== (Ps = qM("com.grafana.faro.lastNavigationId", ms)) && void 0 !== Ps ? Ps : Tq,
                    vs = dM(dM({}, RP(Ys)), {}, {
                      faroNavigationId: tM(),
                      faroPreviousNavigationId: gs
                    });
                  PM("com.grafana.faro.lastNavigationId", vs.faroNavigationId, ms), ss("faro.performance.navigation", vs, void 0, {
                    spanContext: bs,
                    timestampOverwriteMs: lP(Ys.startTime)
                  }), Ms(vs)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), qs
              }(qs);
            Ms || null == Ps || function(ss, Ms, qs, Ps) {
              const as = Ps.trackResources;
              new PerformanceObserver((Ps => {
                const Ys = Ps.getEntries(),
                  bs = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const gs of Ys) {
                  if (ws(gs.name)) continue;
                  null === qs || void 0 === qs || qs.notify({
                    type: "resource"
                  });
                  const Ps = gs.toJSON();
                  let Ys = TP(null === Ps || void 0 === Ps ? void 0 : Ps.serverTiming);
                  (null == as && AP(Ps, eP) || as) && Ms("faro.performance.resource", dM(dM({}, fP(Ps)), {}, {
                    faroNavigationId: ss,
                    faroResourceId: tM()
                  }), void 0, {
                    spanContext: Ys,
                    timestampOverwriteMs: lP(Ps.startTime, bs)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Ps, qs, uP, ss.config)
          })))
        };
        this.cancelInitialization = () => {
          Ms = !0, document.removeEventListener("prerenderingchange", qs)
        }, document.prerendering ? document.addEventListener("prerenderingchange", qs, {
          once: !0
        }) : qs()
      }
      destroy() {
        var ss;
        null === (ss = this.cancelInitialization) || void 0 === ss || ss.call(this), this.cancelInitialization = void 0
      }
    };
    const wP = "data-faro-user-action-name",
      rP = wP.replace(/-name$/, "-timeout"),
      jP = 1e3;

    function mP(ss) {
      return `data-${(ss.startsWith("data-")?ss.slice(5):ss).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function sa(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hM;
      if (void 0 === ss) return Ms;
      let Ps = NaN;
      try {
        Ps = "string" === typeof ss && "" === ss.trim() ? NaN : Number(ss)
      } catch (as) {}
      return !Number.isFinite(Ps) || Ps <= 0 ? (qs(`initialActivityTimeout must be a finite number greater than zero; using ${Ms} ms`), Ms) : Ps > 1e3 ? (qs(`initialActivityTimeout cannot exceed ${jP} ms; clamping to the maximum`), jP) : Ps
    }

    function Ma(ss, Ms, qs) {
      return void 0 !== ss && window.clearTimeout(ss), window.setTimeout((() => {
        Ms()
      }), qs)
    }

    function qa(ss) {
      return ss.type === tq
    }
    let Pa, aa;

    function Ya() {
      return Pa || (Pa = new Gq), aa || (aa = new MutationObserver(((ss, Ms) => {
        Pa.notify({
          type: "dom-mutation"
        })
      })), aa.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Pa
    }
    const ba = "fetch",
      ga = "xhr";
    let va, Fa, za, Xa, da = !1;

    function oa() {
      if (va) return va;

      function ss(ss) {
        va.notify({
          type: Dq,
          request: ss
        })
      }

      function Ms(ss) {
        va.notify({
          type: tq,
          request: ss
        })
      }
      return va = new Gq, da || (! function(ss) {
        let {
          onRequestEnd: Ms,
          onRequestStart: qs
        } = ss;
        za || (za = window.fetch);
        window.fetch = function() {
          var ss, Ps;
          const as = null !== (ss = rs(arguments[0])) && void 0 !== ss ? ss : "",
            Ys = ws(as),
            bs = (null !== (Ps = arguments[1]) && void 0 !== Ps ? Ps : {}).method,
            gs = tM();
          return Ys || qs({
            url: as,
            method: bs,
            requestId: gs,
            apiType: ba
          }), za.apply(this, arguments).then((ss => (Ys || Ms({
            url: as,
            method: bs,
            requestId: gs,
            apiType: ba
          }), ss))).catch((ss => {
            throw Ys || Ms({
              url: as,
              method: bs,
              requestId: gs,
              apiType: ba
            }), ss
          }))
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Ms
      }), function(ss) {
        let {
          onRequestStart: Ms,
          onRequestEnd: qs
        } = ss;
        Fa || (Fa = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ss = arguments[1],
            Ps = ws(ss),
            as = arguments[0],
            Ys = tM();
          this.addEventListener("loadstart", (function() {
            Ps || Ms({
              url: ss,
              method: as,
              requestId: Ys,
              apiType: ga
            })
          })), this.addEventListener("load", (function() {
            Ps || qs({
              url: ss,
              method: as,
              requestId: Ys,
              apiType: ga
            })
          })), this.addEventListener("error", (function() {
            Ps || qs({
              url: ss,
              method: as,
              requestId: Ys,
              apiType: ga
            })
          })), this.addEventListener("abort", (function() {
            Ps || qs({
              url: ss,
              method: as,
              requestId: Ys,
              apiType: ga
            })
          })), Fa.apply(this, arguments)
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Ms
      }), da = !0), va
    }
    let Ba, Oa = !1;
    let Ja = function(ss) {
      return ss[ss.Started = 0] = "Started", ss[ss.Halted = 1] = "Halted", ss[ss.Cancelled = 2] = "Cancelled", ss[ss.Ended = 3] = "Ended", ss
    }({});
    var ia = class {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ss, this.logDebug = Ms, this.initialActivityTimeout = qs, this.http = oa(), this.dom = Ya(), this.perf = (Xa || (Xa = new Gq), Oa || (Ba = uP.subscribe((ss => {
          "resource" === ss.type && Xa.notify({
            type: "resource-entry"
          })
        })), Oa = !0), Xa), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Gq).merge(this.http, this.dom, this.perf).takeWhile((() => [Ja.Started, Ja.Halted].includes(this.userAction.getState()))).filter((ss => !!(this.userAction.getState() !== Ja.Halted || qa(ss) && this.runningRequests.has(ss.request.requestId)))).subscribe((ss => {
          (function(ss) {
            return ss.type === Dq
          })(ss) && this.runningRequests.set(ss.request.requestId, ss.request), qa(ss) && this.runningRequests.delete(ss.request.requestId), qa(ss) ? this.userAction.getState() === Ja.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ss => [Ja.Ended, Ja.Cancelled].includes(ss))).first().subscribe((() => this.cleanup())), this.startupTid = Ma(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ja.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ja.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ma(this.haltTid, (() => {
          this.userAction.getState() === Ja.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ss, Ms;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ss = this.allMonitorsSub) || void 0 === ss || ss.unsubscribe(), null === (Ms = this.stateSub) || void 0 === Ms || Ms.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ss) {
        void 0 !== ss && window.clearTimeout(ss)
      }
    };

    function Da(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hM;
      var qs;
      const {
        api: Ps,
        config: as,
        internalLogger: Ys
      } = ss, bs = sa(null === (qs = as.userActionsInstrumentation) || void 0 === qs ? void 0 : qs.initialActivityTimeout, 100, Ms);
      return {
        processUserEvent: function(ss) {
          var Ms, qs;
          const Ys = null !== (Ms = null === (qs = as.userActionsInstrumentation) || void 0 === qs ? void 0 : qs.dataAttributeName) && void 0 !== Ms ? Ms : wP,
            bs = ss.target;
          if (!(bs instanceof Element)) return;
          const gs = function(ss, Ms) {
              let qs = ss;
              for (; qs;) {
                if (qs.hasAttribute(Ms)) return qs;
                qs = qs.parentElement
              }
              return null
            }(bs, mP(Ys)),
            vs = function(ss, Ms) {
              if (!ss) return;
              const qs = function(ss) {
                  return mP(ss).slice(5).replace(/-(.)/g, ((ss, Ms) => Ms.toUpperCase()))
                }(Ms),
                Ps = ss.dataset;
              for (const as in Ps)
                if (as === qs) return Ps[as]
            }(gs, Ys);
          if (!gs || !vs) return;
          const Fs = function(ss, Ms) {
            const qs = ss.getAttribute(function(ss) {
              const Ms = mP(ss);
              return Ms.endsWith("-name") ? `${Ms.slice(0,-5)}-timeout` : `${Ms}-timeout`
            }(Ms));
            return null === qs ? void 0 : Number(qs)
          }(gs, Ys);
          Ps.startUserAction(vs, {}, {
            triggerName: ss.type,
            initialActivityTimeout: Fs
          })
        },
        processUserActionStarted: function(ss, qs) {
          const Ps = ss,
            as = sa(qs, bs, Ms);
          new ia(Ps, Ys.debug, as).attach()
        }
      }
    }
    const ta = "user_action_start",
      Ga = {
        Normal: "normal",
        Critical: "critical"
      };
    var Za = class {
        constructor() {
          this.buffer = []
        }
        addItem(ss) {
          this.buffer.push(ss)
        }
        flushBuffer(ss) {
          if (Hs(ss))
            for (const Ms of this.buffer) ss(Ms);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Ua = class extends Gq {
        constructor(ss) {
          let {
            name: Ms,
            parentId: qs,
            trigger: Ps,
            transports: as,
            attributes: Ys,
            trackUserActionsExcludeItem: bs,
            importance: gs = Ga.Normal,
            pushEvent: vs
          } = ss;
          super(), this.name = Ms, this.attributes = Ys, this.id = tM(), this.trigger = Ps, this.parentId = null !== qs && void 0 !== qs ? qs : this.id, this.trackUserActionsExcludeItem = bs, this.importance = gs, this._pushEvent = vs, this._itemBuffer = new Za, this._transports = as, this._state = 0, this._start()
        }
        addItem(ss) {
          return 0 === this._state && (this._itemBuffer.addItem(ss), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = BM(), this._startTimeMono = OM())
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
          const ss = BM(),
            Ms = OM() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ss => {
            if (function(ss, Ms) {
                return (null === Ms || void 0 === Ms ? void 0 : Ms(ss)) || "measurement" === ss.type && "web-vitals" === ss.payload.type
              }(ss, this.trackUserActionsExcludeItem)) return void this._transports.execute(ss);
            const Ms = sq(sq({}, ss), {}, {
              payload: sq(sq({}, ss.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Ms)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", sq({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ss.toString(),
            userActionDuration: Ms.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, lM(this.attributes)), void 0, {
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
    const Qa = new Gq;

    function Wa(ss, Ms) {
      return !!ss && (0 === (null === ss || void 0 === ss ? void 0 : ss.getState()) && (ss.addItem(Ms), !0))
    }
    var Ea = class extends Pq {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = aq
        }
        initialize() {
          const {
            processUserEvent: ss,
            processUserActionStarted: Ms
          } = Da(Os, (ss => this.logWarn(ss)));
          this._processUserEvent = ss, this._processKeydown = Ms => {
            [" ", "Enter"].includes(Ms.key) && ss(Ms)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Qa.subscribe((ss => {
            let {
              type: qs,
              userAction: Ps,
              initialActivityTimeout: as
            } = ss;
            "user_action_start" === qs && Ms(Ps, as)
          }))
        }
        destroy() {
          var ss;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ss = this._userActionSub) || void 0 === ss || ss.unsubscribe()
        }
      },
      ca = class extends Pq {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = aq, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ss) {
          const Ms = {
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
          this.api.pushEvent("securitypolicyviolation", lM(Ms))
        }
      };
    var Sa = class extends Gq {
      constructor(ss, Ms) {
        var qs, Ps, as, Ys;
        super(), this._tracking = !1, this.eventsObservable = ss, this._options = {
          inactivityMs: null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.inactivityMs) && void 0 !== qs ? qs : 100,
          drainTimeoutMs: null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.drainTimeoutMs) && void 0 !== Ps ? Ps : 1e4,
          isOperationStart: null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.isOperationStart) && void 0 !== as ? as : () => {},
          isOperationEnd: null !== (Ys = null === Ms || void 0 === Ms ? void 0 : Ms.isOperationEnd) && void 0 !== Ys ? Ys : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ss => {
          var Ms;
          this._lastEventTime = OM(), null === (Ms = this._currentEvents) || void 0 === Ms || Ms.push(ss);
          const qs = this._options.isOperationStart(ss);
          var Ps;
          qs && (null === (Ps = this._activeOperations) || void 0 === Ps || Ps.set(qs, !0));
          const as = this._options.isOperationEnd(ss);
          var Ys;
          as && (null === (Ys = this._activeOperations) || void 0 === Ys || Ys.delete(as));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = OM(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ss;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ss = this.hasActiveOperations() ? OM() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ss
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = pa(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = pa(this._drainTid, (() => {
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

    function pa(ss, Ms, qs) {
      return ss && clearTimeout(ss), ss = setTimeout((() => {
        Ms()
      }), qs)
    }
    let Ha;
    const Ka = new Set,
      na = new Map;
    let Ia, ka, xa, La, Ta, la, Aa, fa, Ra = !1;
    var ya = class extends Pq {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = aq
      }
      initialize() {
        const ss = oa(),
          Ms = Ya(),
          qs = function() {
            function ss(ss, Ms) {
              const qs = null !== Ms && void 0 !== Ms ? Ms : location.href;
              qs !== ka && (Ia.notify({
                type: "url-change",
                from: ka,
                to: qs,
                trigger: ss
              }), ka = qs)
            }
            if (Ia || (Ia = new Gq, ka = location.href), !Ra)
              if ("navigation" in window && "NavigateEvent" in window) {
                Aa = Ms => {
                  try {
                    const qs = null === Ms || void 0 === Ms ? void 0 : Ms.destination;
                    (null === qs || void 0 === qs ? void 0 : qs.sameDocument) && "string" === typeof qs.url && ss("navigate", qs.url)
                  } catch (qs) {}
                }, window.navigation.addEventListener("navigate", Aa);
                const Ms = window.NavigateEvent;
                Ms && Ms.prototype && "function" === typeof Ms.prototype.intercept && (fa || (fa = Ms.prototype.intercept), Ms.prototype.intercept = function(Ms) {
                  try {
                    const Ms = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      qs = null === this || void 0 === this ? void 0 : this.destination;
                    Ms && qs && !1 === qs.sameDocument && "string" === typeof qs.url && ss("navigate-intercept", qs.url)
                  } catch (qs) {}
                  return fa.call(this, Ms)
                }), Ra = !0
              } else xa || (xa = window.history.pushState), window.history.pushState = function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                const as = xa.apply(window.history, qs);
                return ss("pushState"), as
              }, La || (La = window.history.replaceState), window.history.replaceState = function() {
                for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
                const as = La.apply(window.history, qs);
                return ss("replaceState"), as
              }, Ta = () => ss("popstate"), la = () => ss("hashchange"), window.addEventListener("popstate", Ta), window.addEventListener("hashchange", la), Ra = !0;
            return Ia
          }(),
          Ps = (as = ["pointerdown", "keydown"], Ha || (Ha = new Gq), as.forEach((ss => {
            if (!Ka.has(ss)) {
              const Ms = () => {
                Ha.notify({
                  type: "interaction",
                  name: ss
                })
              };
              window.addEventListener(ss, Ms), Ka.add(ss), na.set(ss, Ms)
            }
          })), Ha);
        var as;
        const Ys = new Sa((new Gq).merge(ss, Ms, qs), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ss => function(ss) {
            return ss.type === Dq
          }(ss) ? ss.request.requestId : void 0,
          isOperationEnd: ss => function(ss) {
            return ss.type === tq
          }(ss) ? ss.request.requestId : void 0
        });
        Ys.filter((ss => "tracking-ended" === ss.message)).subscribe((ss => {
          var Ms, qs;
          if ((null === (Ms = ss.events) || void 0 === Ms ? void 0 : Ms.some((ss => "url-change" === ss.type))) && (null === (qs = ss.events) || void 0 === qs ? void 0 : qs.some((ss => "dom-mutation" === ss.type)))) {
            var Ps;
            const Ms = null === (Ps = ss.events) || void 0 === Ps ? void 0 : Ps.find((ss => "url-change" === ss.type));
            Os.api.pushEvent("faro.navigation", {
              fromUrl: null === Ms || void 0 === Ms ? void 0 : Ms.from,
              toUrl: null === Ms || void 0 === Ms ? void 0 : Ms.to,
              sameDocument: String(!0),
              duration: ss.duration
            })
          }
        })), Ps.subscribe((() => {
          Ys.startTracking()
        }))
      }
    };

    function Ca() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ms = [new Ea, new Lq, new xP, new Yq, new lq, new ya];
      return !1 !== ss.enablePerformanceInstrumentation && Ms.unshift(new VP), !1 !== ss.enableContentSecurityPolicyInstrumentation && Ms.push(new ca), !1 !== ss.captureConsole && Ms.push(new kq), Ms
    }
    var ea = qs(8395);
    let ha, Na;

    function ua() {
      const ss = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ha === ss && Na || (Na = new ea.UAParser(ss).getResult(), ha = ss), Na
    }
    const Va = () => {
        const {
          browser: ss,
          os: Ms,
          ua: qs
        } = ua(), {
          name: Ps,
          version: as
        } = ss, {
          name: Ys,
          version: bs
        } = Ms, gs = navigator.language, vs = qs.includes("Mobi"), Fs = function() {
          if (!Ps || !as) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Ps && void 0 !== Ps ? Ps : Tq,
            version: null !== as && void 0 !== as ? as : Tq,
            os: `${null!==Ys&&void 0!==Ys?Ys:Tq} ${null!==bs&&void 0!==bs?bs:Tq}`,
            userAgent: null !== qs && void 0 !== qs ? qs : Tq,
            language: null !== gs && void 0 !== gs ? gs : Tq,
            mobile: vs,
            brands: null !== Fs && void 0 !== Fs ? Fs : Tq,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      wa = () => {
        const {
          name: ss,
          version: Ms
        } = ua().os;
        if (!ss && !Ms) return {};
        const qs = {};
        return ss && (qs.name = ss), Ms && (qs.version = Ms), {
          os: qs
        }
      };

    function ra(ss) {
      var Ms, qs, Ps;
      return {
        id: null !== (Ms = null === (qs = Os.config) || void 0 === qs || null === (qs = qs.sessionTracking) || void 0 === qs || null === (Ps = qs.generateSessionId) || void 0 === Ps ? void 0 : Ps.call(qs)) && void 0 !== Ms ? Ms : tM(),
        attributes: ss
      }
    }
    const ja = () => ({
      sdk: {
        name: "faro-web",
        version: aq
      }
    });
    var ma = class extends qq {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let sY = function(ss) {
      return ss.EXCEPTION = "exception", ss.LOG = "log", ss.MEASUREMENT = "measurement", ss.TRACE = "trace", ss.EVENT = "event", ss
    }({});
    const MY = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function qY(ss, Ms) {
      var qs, Ps;
      if (void 0 === Ms) return ss;
      if (void 0 === ss) return {
        resourceSpans: Ms
      };
      const as = null === (qs = ss.resourceSpans) || void 0 === qs ? void 0 : qs[0];
      if (void 0 === as) return ss;
      const Ys = (null === as || void 0 === as ? void 0 : as.scopeSpans) || [],
        bs = (null === Ms || void 0 === Ms || null === (Ps = Ms[0]) || void 0 === Ps ? void 0 : Ps.scopeSpans) || [];
      return sq(sq({}, ss), {}, {
        resourceSpans: [sq(sq({}, as), {}, {
          scopeSpans: [...Ys, ...bs]
        })]
      })
    }

    function PY(ss) {
      let Ms = {
        meta: {}
      };
      return void 0 !== ss[0] && (Ms.meta = ss[0].meta), ss.forEach((ss => {
        switch (ss.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const qs = MY[ss.type],
              Ps = Ms[qs];
            Ms = sq(sq({}, Ms), {}, {
              [qs]: void 0 === Ps ? [ss.payload] : [...Ps, ss.payload]
            });
            break
          }
          case "trace":
            Ms = sq(sq({}, Ms), {}, {
              traces: qY(Ms.traces, ss.payload.resourceSpans)
            })
        }
      })), Ms
    }
    var aY = class extends ma {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-console", this.version = aq
      }
      send(ss) {
        var Ms;
        return this.unpatchedConsole[null !== (Ms = this.options.level) && void 0 !== Ms ? Ms : Zq.DEBUG]("New event", PY([ss]))
      }
    };
    const YY = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      bY = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gY = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      vY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      FY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      zY = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function XY(ss) {
      let {
        weekday: Ms,
        day: qs,
        month: Ps,
        year: as,
        hour: Ys,
        minute: bs,
        second: gs
      } = ss;
      if (as < 1900 || qs < 1 || Ys > 23 || bs > 59 || gs > 60) return;
      const vs = 60 === gs,
        Fs = new Date(0);
      return Fs.setUTCFullYear(as, Ps, qs), Fs.setUTCHours(Ys, bs, vs ? 59 : gs, 0), Fs.getUTCDay() === Ms && Fs.getUTCDate() === qs && Fs.getUTCMonth() === Ps && Fs.getUTCFullYear() === as && Fs.getUTCHours() === Ys && Fs.getUTCMinutes() === bs && Fs.getUTCSeconds() === (vs ? 59 : gs) ? Fs.getTime() + (vs ? 1e3 : 0) : void 0
    }
    var dY = class {
      constructor(ss) {
        this.options = ss, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ss = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Ms = this.sequence++;
        let qs = !1;
        return {
          deliver: function() {
            var qs = NP((function*(qs) {
              const Ps = ss.options.getNow();
              let as, Ys = 0;
              for (;;) {
                var bs, gs, vs;
                const Fs = ss.options.retry.maxAttempts - Ys,
                  zs = yield ss.runAttempt((() => qs(Fs, ss.unloading)), Ys > 0);
                if (Ys += zs.attemptsMade, "success" === zs.kind) return {
                  kind: "success",
                  attempts: Ys,
                  elapsedTimeMs: ss.options.getNow() - Ps
                };
                if (as = zs.failure, "terminal" === zs.kind || ss.unloading) return {
                  kind: "terminal",
                  attempts: Ys,
                  elapsedTimeMs: ss.options.getNow() - Ps,
                  failure: as
                };
                if (Ys >= ss.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Ys,
                  elapsedTimeMs: ss.options.getNow() - Ps,
                  failure: as,
                  reason: "retries-exhausted"
                };
                if (null != zs.retryAfterMs && zs.retryAfterMs > ss.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Ys,
                  elapsedTimeMs: ss.options.getNow() - Ps,
                  failure: as,
                  reason: "retry-after-too-long"
                };
                const Xs = Math.min(null !== (bs = zs.retryAfterMs) && void 0 !== bs ? bs : ss.options.retry.initialBackoffMs * Math.pow(ss.options.retry.backoffMultiplier, Ys - 1), ss.options.retry.maxBackoffMs);
                if (null === (gs = (vs = ss.options).onRetry) || void 0 === gs || gs.call(vs, Xs, Ys + 1), yield ss.waitForTurn(Ms, Xs)) {
                  const Ms = ss.options.retry.maxAttempts - Ys,
                    as = yield ss.runAttempt((() => qs(Ms, !0)));
                  return Ys += as.attemptsMade, {
                    kind: "success" === as.kind ? "success" : "terminal",
                    attempts: Ys,
                    elapsedTimeMs: ss.options.getNow() - Ps,
                    failure: "success" === as.kind ? void 0 : as.failure
                  }
                }
              }
            }));
            return function(ss) {
              return qs.apply(this, arguments)
            }
          }(),
          release: () => {
            qs || (qs = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ss = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Ms of ss) Ms.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((qs, Ps) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Ms = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ss().then((ss => {
                Ms(), qs(ss)
              }), (ss => {
                Ms(), Ps(ss)
              }))
            },
            isRedelivery: Ms
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ss = this.options.getNow(),
            Ms = this.attemptQueue.findIndex((Ms => {
              let {
                isRedelivery: qs
              } = Ms;
              return this.unloading || !qs || ss >= this.nextSendAt
            }));
          if (Ms < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ss)));
          const [qs] = this.attemptQueue.splice(Ms, 1);
          qs.isRedelivery && !this.unloading && (this.nextSendAt = ss + 1), qs.run()
        }
      }
      waitForTurn(ss, Ms) {
        const qs = Math.min(Ms * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Ms => {
          this.waiting.push({
            sequence: ss,
            readyAt: this.options.getNow() + qs,
            resolve: Ms
          }), this.waiting.sort(((ss, Ms) => ss.readyAt === Ms.readyAt ? ss.sequence - Ms.sequence : ss.readyAt - Ms.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ss = this.waiting[0],
          Ms = ss.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Ms = this.waiting.indexOf(ss);
          Ms >= 0 && this.waiting.splice(Ms, 1), ss.resolve(!1), this.scheduleNext()
        }), Math.max(0, Ms - this.options.getNow()))
      }
    };

    function oY(ss, Ms) {
      if (null == ss) return {};
      var qs, Ps, as = function(ss, Ms) {
        if (null == ss) return {};
        var qs = {};
        for (var Ps in ss)
          if ({}.hasOwnProperty.call(ss, Ps)) {
            if (Ms.includes(Ps)) continue;
            qs[Ps] = ss[Ps]
          } return qs
      }(ss, Ms);
      if (Object.getOwnPropertySymbols) {
        var Ys = Object.getOwnPropertySymbols(ss);
        for (Ps = 0; Ps < Ys.length; Ps++) qs = Ys[Ps], Ms.includes(qs) || {}.propertyIsEnumerable.call(ss, qs) && (as[qs] = ss[qs])
      }
      return as
    }

    function BY(ss) {
      const {
        size: Ms,
        concurrency: qs
      } = ss, Ps = [];
      let as = 0;
      const Ys = () => {
        if (as < qs && Ps.length) {
          const {
            producer: ss,
            resolve: Ms,
            reject: qs
          } = Ps.shift();
          as++, ss().then((ss => {
            as--, Ys(), Ms(ss)
          }), (ss => {
            as--, Ys(), qs(ss)
          }))
        }
      };
      return {
        add: ss => {
          if (Ps.length + as >= Ms) throw new Error("Task buffer full");
          return new Promise(((Ms, qs) => {
            Ps.push({
              producer: ss,
              resolve: Ms,
              reject: qs
            }), Ys()
          }))
        }
      }
    }
    const OY = ["headers"],
      JY = ["keepalive", "signal"],
      iY = new Set([408, 425, 429, 500, 502, 503, 504]),
      DY = new Set([429, 503]);
    let tY = 0,
      GY = 0;
    var ZY = class extends Error {};
    var UY = class extends ma {
      constructor(ss) {
        var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds;
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = aq, this.pendingCustomSends = 0, this.getNow = null !== (Ms = ss.getNow) && void 0 !== Ms ? Ms : Date.now, this.requestTimeoutMs = null !== (qs = ss.requestTimeoutMs) && void 0 !== qs ? qs : 1e4, this.compressionEnabled = null !== (Ps = ss.requestCompression) && void 0 !== Ps && Ps && "undefined" !== typeof CompressionStream, ss.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new dY({
          bufferSize: null !== (as = ss.bufferSize) && void 0 !== as ? as : 30,
          concurrency: null !== (Ys = ss.concurrency) && void 0 !== Ys ? Ys : 5,
          retry: {
            maxAttempts: null !== (bs = null === (gs = ss.retry) || void 0 === gs ? void 0 : gs.maxAttempts) && void 0 !== bs ? bs : 3,
            initialBackoffMs: null !== (vs = null !== (Fs = null === (zs = ss.retry) || void 0 === zs ? void 0 : zs.initialBackoffMs) && void 0 !== Fs ? Fs : ss.defaultRateLimitBackoffMs) && void 0 !== vs ? vs : 1e3,
            maxBackoffMs: null !== (Xs = null === (ds = ss.retry) || void 0 === ds ? void 0 : ds.maxBackoffMs) && void 0 !== Xs ? Xs : 3e4,
            backoffMultiplier: null !== (os = null === (Bs = ss.retry) || void 0 === Bs ? void 0 : Bs.backoffMultiplier) && void 0 !== os ? os : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Os = ss.getRandom) && void 0 !== Os ? Os : Math.random,
          onRetry: (ss, Ms) => {
            this.logDebug(`Retrying failed request after ${ss}ms. Attempt ${Ms}.`)
          }
        }), this.customPromiseBuffer = BY({
          size: null !== (is = ss.bufferSize) && void 0 !== is ? is : 30,
          concurrency: null !== (Ds = ss.concurrency) && void 0 !== Ds ? Ds : 5
        }), this.defaultPromiseBuffer = {
          add: ss => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ss);
            const Ms = this.deliveryQueue.reserve();
            if (!Ms) throw new Error("Task buffer full");
            return this.runBufferedTask(Ms, ss)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ss) {
        var Ms = this;
        return NP((function*() {
          const qs = Ms.promiseBuffer;
          if (qs !== Ms.defaultPromiseBuffer || qs.add !== Ms.defaultBufferAdd) {
            Ms.pendingCustomSends++;
            try {
              yield qs.add((() => Ms.deliver(ss)))
            } catch (Ps) {
              Ms.logError("Permanent delivery failure", {
                error: Ps,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Ms.pendingCustomSends--
            }
          } else yield Ms.deliver(ss)
        }))()
      }
      runBufferedTask(ss, Ms) {
        return NP((function*() {
          let qs;
          try {
            return yield ss.deliver(NP((function*() {
              return qs = yield Ms(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), qs
          } finally {
            ss.release()
          }
        }))()
      }
      deliver(ss) {
        var Ms = this;
        return NP((function*() {
          const qs = Ms.deliveryQueue.reserve();
          if (qs) try {
            const Ps = yield Ms.prepareRequest(ss), as = yield qs.deliver(((ss, qs) => Ms.performAttempt(Ps, ss, qs)));
            "terminal" === as.kind && Ms.logError("retries-exhausted" === as.reason ? "Delivery retries exhausted" : "Permanent delivery failure", dM(dM({}, as.failure), {}, {
              reason: as.reason,
              attempts: as.attempts,
              elapsedTimeMs: as.elapsedTimeMs
            }))
          } catch (Ps) {
            Ms.logError("Permanent delivery failure", {
              error: Ps,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            qs.release()
          } else Ms.logError("Permanent delivery failure", {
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
        var Ms = this;
        return NP((function*() {
          var qs, Ps;
          const as = PY(ss),
            Ys = null === (qs = as.meta.session) || void 0 === qs ? void 0 : qs.id,
            bs = JSON.stringify(as),
            gs = null !== (Ps = Ms.options.requestOptions) && void 0 !== Ps ? Ps : {},
            {
              headers: vs = {}
            } = gs,
            Fs = oY(gs, OY),
            {
              keepalive: zs,
              signal: Xs
            } = Fs,
            ds = oY(Fs, JY),
            os = {};
          for (const [ss, Ms] of Object.entries(vs)) os[ss] = "function" === typeof Ms ? yield Ms(): Ms;
          let Bs = bs,
            Os = function(ss) {
              return "undefined" === typeof TextEncoder ? ss.length : (new TextEncoder).encode(ss).byteLength
            }(bs);
          const is = {};
          return Ms.compressionEnabled && (Bs = yield Ms.compress(bs), Os = Bs.size, is["Content-Encoding"] = "gzip"), {
            bodySize: Os,
            sessionId: Ys,
            requestInit: dM({
              method: "POST",
              headers: dM(dM(dM(dM(dM({
                "Content-Type": "application/json"
              }, is), os), Ms.options.apiKey ? {
                "x-api-key": Ms.options.apiKey
              } : {}), Ys ? {
                "x-faro-session-id": Ys
              } : {}), {}, {
                "Idempotency-Key": tM(20)
              }),
              body: Bs
            }, ds)
          }
        }))()
      }
      performAttempt(ss, Ms, qs) {
        var Ps = this;
        return NP((function*() {
          var as;
          const Ys = null === (as = Ps.options.requestOptions) || void 0 === as ? void 0 : as.signal;
          if (null === Ys || void 0 === Ys ? void 0 : Ys.aborted) return {
            kind: "terminal",
            failure: {
              error: Ys.reason
            },
            attemptsMade: 0
          };
          let bs = 0;
          try {
            var gs;
            const as = yield Ps.fetchWithKeepaliveFallback(ss.requestInit, ss.bodySize, !!qs || (null === (gs = Ps.options.requestOptions) || void 0 === gs ? void 0 : gs.keepalive), Ms, (() => bs++));
            if (Ps.handleResponse(as, ss.sessionId), as.status >= 200 && as.status < 300) return {
              kind: "success",
              attemptsMade: bs
            };
            const Ys = {
              status: as.status
            };
            return !iY.has(as.status) || qs ? {
              kind: "terminal",
              failure: Ys,
              attemptsMade: bs
            } : {
              kind: "retry",
              failure: Ys,
              attemptsMade: bs,
              retryAfterMs: DY.has(as.status) ? Ps.getRetryAfterDelayMs(as) : void 0
            }
          } catch (vs) {
            const ss = {
              error: vs
            };
            return (null === Ys || void 0 === Ys ? void 0 : Ys.aborted) || !Ps.isFetchNetworkError(vs) || qs ? {
              kind: "terminal",
              failure: ss,
              attemptsMade: bs
            } : {
              kind: "retry",
              failure: ss,
              attemptsMade: bs
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ss, Ms, qs, Ps, as) {
        var Ys = this;
        return NP((function*() {
          const bs = Ys.getNow(),
            gs = Ys.reserveKeepalive(Ms, qs);
          try {
            return yield Ys.fetchWithTimeout(dM(dM({}, ss), {}, {
              keepalive: gs.keepalive
            }), Ys.requestTimeoutMs, as)
          } catch (Fs) {
            var vs;
            if (gs.keepalive && Ps > 1 && Ys.isFetchNetworkError(Fs) && !(Fs instanceof ZY) && !(null === (vs = Ys.options.requestOptions) || void 0 === vs || null === (vs = vs.signal) || void 0 === vs ? void 0 : vs.aborted)) {
              Ys.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Ms = Ys.requestTimeoutMs - (Ys.getNow() - bs);
              return Ys.fetchWithTimeout(dM(dM({}, ss), {}, {
                keepalive: !1
              }), Ms, as)
            }
            throw Fs
          } finally {
            gs.release()
          }
        }))()
      }
      fetchWithTimeout(ss, Ms, qs) {
        var Ps = this;
        return NP((function*() {
          var as;
          const Ys = null === (as = Ps.options.requestOptions) || void 0 === as ? void 0 : as.signal;
          if (Ps.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return qs(), fetch(Ps.options.url, dM(dM({}, ss), {}, {
            signal: Ys
          }));
          if (Ms <= 0) throw new ZY("Request timed out");
          const bs = new AbortController,
            gs = () => bs.abort(null === Ys || void 0 === Ys ? void 0 : Ys.reason);
          null === Ys || void 0 === Ys || Ys.addEventListener("abort", gs, {
            once: !0
          });
          let vs = !1;
          const Fs = setTimeout((() => {
            vs = !0, bs.abort()
          }), Ms);
          try {
            return qs(), yield fetch(Ps.options.url, dM(dM({}, ss), {}, {
              signal: bs.signal
            }))
          } catch (zs) {
            if (vs && !(null === Ys || void 0 === Ys ? void 0 : Ys.aborted)) throw new ZY("Request timed out");
            throw zs
          } finally {
            clearTimeout(Fs), null === Ys || void 0 === Ys || Ys.removeEventListener("abort", gs)
          }
        }))()
      }
      getRetryAfterDelayMs(ss) {
        const Ms = ss.headers.get("Retry-After");
        if (!Ms) return;
        if (/^\d+$/.test(Ms)) {
          const ss = 1e3 * Number(Ms);
          return Number.isFinite(ss) ? ss : Number.POSITIVE_INFINITY
        }
        const qs = this.getNow(),
          Ps = function(ss, Ms) {
            const qs = YY.exec(ss);
            if (qs) {
              const [, ss, Ms, Ps, as, Ys, bs, gs] = qs;
              return XY({
                weekday: vY.indexOf(ss),
                day: Number(Ms),
                month: zY.indexOf(Ps),
                year: Number(as),
                hour: Number(Ys),
                minute: Number(bs),
                second: Number(gs)
              })
            }
            const Ps = bY.exec(ss);
            if (Ps) {
              const [, ss, qs, bs, gs, vs, Fs, zs] = Ps, Xs = new Date(Ms);
              if (Number.isNaN(Xs.getTime())) return;
              const ds = Xs.getUTCFullYear();
              let os = 100 * Math.floor(ds / 100) + Number(gs);
              os < ds && (os += 100);
              const Bs = zY.indexOf(bs),
                Os = {
                  month: Bs,
                  day: Number(qs),
                  hour: Number(vs),
                  minute: Number(Fs),
                  second: Number(zs),
                  millisecond: 0
                },
                is = {
                  month: Xs.getUTCMonth(),
                  day: Xs.getUTCDate(),
                  hour: Xs.getUTCHours(),
                  minute: Xs.getUTCMinutes(),
                  second: Xs.getUTCSeconds(),
                  millisecond: Xs.getUTCMilliseconds()
                };
              return (os > ds + 50 || os === ds + 50 && (Ys = is, ((as = Os).month - Ys.month || as.day - Ys.day || as.hour - Ys.hour || as.minute - Ys.minute || as.second - Ys.second || as.millisecond - Ys.millisecond) > 0)) && (os -= 100), XY({
                weekday: FY.indexOf(ss),
                day: Number(qs),
                month: Bs,
                year: os,
                hour: Number(vs),
                minute: Number(Fs),
                second: Number(zs)
              })
            }
            var as, Ys;
            const bs = gY.exec(ss);
            if (!bs) return;
            const [, gs, vs, Fs, zs, Xs, ds, os, Bs] = bs;
            return XY({
              weekday: vY.indexOf(gs),
              day: Number(null !== Fs && void 0 !== Fs ? Fs : zs),
              month: zY.indexOf(vs),
              year: Number(Bs),
              hour: Number(Xs),
              minute: Number(ds),
              second: Number(os)
            })
          }(Ms, qs);
        return null == Ps ? void 0 : Math.max(0, Ps - qs)
      }
      reserveKeepalive(ss, Ms) {
        if (!1 === Ms || ss > 6e4 || tY + ss > 6e4 || GY >= 9) return {
          keepalive: !1,
          release: hM
        };
        tY += ss, GY++;
        let qs = !1;
        return {
          keepalive: !0,
          release: () => {
            qs || (qs = !0, tY -= ss, GY--)
          }
        }
      }
      handleResponse(ss, Ms) {
        202 === ss.status && "invalid" === ss.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Ms), ss.text().catch(hM)
      }
      isFetchNetworkError(ss) {
        return ss instanceof TypeError || ss instanceof ZY || ss instanceof DOMException && "AbortError" === ss.name
      }
      compress(ss) {
        return NP((function*() {
          const Ms = [],
            qs = new ReadableStream({
              start(Ms) {
                Ms.enqueue((new TextEncoder).encode(ss)), Ms.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ss,
              value: Ps
            } = yield qs.read();
            if (ss) return new Blob(Ms);
            Ms.push(Ps)
          }
        }))()
      }
      extendFaroSession(ss, Ms, qs) {
        var Ps, as;
        const Ys = ss.sessionTracking;
        if (!(null === Ys || void 0 === Ys ? void 0 : Ys.enabled)) return void Ms("Session expired.");
        const {
          fetchUserSession: bs,
          storeUserSession: gs
        } = eM(Ys), vs = null === (Ps = this.metas.value.session) || void 0 === Ps ? void 0 : Ps.id, Fs = null === (as = bs()) || void 0 === as ? void 0 : as.sessionId;
        qs && qs === vs && qs === Fs ? (nM({
          fetchUserSession: bs,
          storeUserSession: gs
        })({
          forceSessionExtend: !0
        }), Ms("Session expired; created new session.")) : Ms("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const QY = () => {
      const ss = window.k6;
      return {
        k6: dM({
          isK6Browser: !0
        }, (null === ss || void 0 === ss ? void 0 : ss.testRunId) && {
          testRunId: null === ss || void 0 === ss ? void 0 : ss.testRunId
        })
      }
    };
    let WY, EY;

    function cY() {
      let {
        generatePageId: ss,
        initialPageMeta: Ms
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const qs = location.href;
        return Hs(ss) && WY !== qs && (WY = qs, EY = ss(location)), {
          page: dM(dM({
            url: qs
          }, EY ? {
            id: EY
          } : {}), Ms)
        }
      }
    }

    function SY() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mq,
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const qs = uM;
      return Ms > 0 && (qs.error = Ms >= 1 ? function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        ss.error(`${qs.prefix}\n`, ...Ps)
      } : hM, qs.warn = Ms >= 2 ? function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        ss.warn(`${qs.prefix}\n`, ...Ps)
      } : hM, qs.info = Ms >= 3 ? function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        ss.info(`${qs.prefix}\n`, ...Ps)
      } : hM, qs.debug = Ms >= 4 ? function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        ss.debug(`${qs.prefix}\n`, ...Ps)
      } : hM), qs
    }
    const pY = "faro",
      HY = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      KY = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function nY(ss) {
      var Ms, qs, as, Ys, bs, gs;
      const vs = [],
        zs = SY(ss.unpatchedConsole, ss.internalLoggerLevel);
      ss.transports ? ((ss.url || ss.apiKey) && zs.error('if "transports" is defined, "url" and "apiKey" should not be defined'), vs.push(...ss.transports)) : ss.url ? vs.push(new UY({
        url: ss.url,
        apiKey: ss.apiKey,
        requestCompression: ss.requestCompression
      })) : zs.error('either "url" or "transports" must be defined');
      const {
        dedupe: Xs = !0,
        eventDomain: ds = Ps,
        globalObjectKey: os = pY,
        instrumentations: Bs = Ca(),
        internalLoggerLevel: Os = VM,
        isolate: is = !1,
        logArgsSerializer: Ds = Iq,
        metas: ts = kY(ss),
        paused: Gs = !1,
        preventGlobalExposure: Zs = !1,
        unpatchedConsole: Us = Mq,
        url: Qs,
        experimental: Ws
      } = ss, Es = oY(ss, KY), cs = null !== (Ms = null === Ws || void 0 === Ws ? void 0 : Ws.trackNavigation) && void 0 !== Ms && Ms, Ss = {
        dataAttributeName: mP(null !== (qs = null === (as = ss.userActionsInstrumentation) || void 0 === as ? void 0 : as.dataAttributeName) && void 0 !== qs ? qs : wP),
        excludeItem: null === (Ys = ss.userActionsInstrumentation) || void 0 === Ys ? void 0 : Ys.excludeItem,
        initialActivityTimeout: sa(null === (bs = ss.userActionsInstrumentation) || void 0 === bs ? void 0 : bs.initialActivityTimeout, 100, (ss => zs.warn(ss)))
      };
      return dM(dM({}, Es), {}, {
        batching: dM(dM({}, HY), ss.batching),
        dedupe: Xs,
        globalObjectKey: os,
        instrumentations: IY(Bs, ss),
        internalLoggerLevel: Os,
        isolate: is,
        logArgsSerializer: Ds,
        metas: ts,
        parseStacktrace: iq,
        paused: Gs,
        preventGlobalExposure: Zs,
        transports: vs,
        unpatchedConsole: Us,
        eventDomain: ds,
        ignoreUrls: [...null !== (gs = ss.ignoreUrls) && void 0 !== gs ? gs : [], ...Qs ? [Qs] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: dM(dM(dM({}, Fs), ss.sessionTracking), xY({
          trackGeolocation: ss.trackGeolocation,
          sessionTracking: ss.sessionTracking
        })),
        userActionsInstrumentation: Ss,
        experimental: {
          trackNavigation: cs
        }
      })
    }

    function IY(ss, Ms) {
      let {
        experimental: qs
      } = Ms;
      var Ps;
      const as = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.trackNavigation) && void 0 !== Ps && Ps;
      return ss.filter((ss => !("@grafana/faro-web-sdk:instrumentation-navigation" === ss.name && !as)))
    }

    function kY(ss) {
      var Ms, qs, Ps;
      const {
        page: as,
        generatePageId: Ys
      } = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.pageTracking) && void 0 !== Ms ? Ms : {}, bs = [Va, wa, cY({
        generatePageId: Ys,
        initialPageMeta: as
      }), ...null !== (qs = ss.metas) && void 0 !== qs ? qs : [], ja];
      return ps(null === (Ps = window) || void 0 === Ps ? void 0 : Ps.k6) ? [...bs, QY] : bs
    }

    function xY(ss) {
      let {
        trackGeolocation: Ms,
        sessionTracking: qs
      } = ss;
      var Ps;
      const as = {};
      return cs(Ms) && (as.geoLocationTrackingEnabled = Ms), us(as) ? {} : {
        session: dM(dM({}, null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.session) && void 0 !== Ps ? Ps : {}), {}, {
          overrides: as
        })
      }
    }
    const LY = new WeakSet;

    function TY(ss) {
      return LY.add(ss), ss
    }

    function lY(ss, Ms) {
      if (ss.capture) return TY(ss.capture(Ms));
      const qs = TY(ss.value);
      return null === Ms || void 0 === Ms || Ms(), qs
    }

    function AY(ss) {
      const Ms = `__faroBundleId_${ss}`,
        qs = null === zs || void 0 === zs ? void 0 : zs[Ms];
      if ("string" === typeof qs && "" !== qs) return qs;
      const Ps = "undefined" !== typeof window ? window[Ms] : void 0;
      return "string" === typeof Ps && "" !== Ps ? Ps : void 0
    }

    function fY(ss) {
      var Ms, qs;
      const Ps = ss.config.app.name,
        as = Ps ? function(ss) {
          return null === zs || void 0 === zs ? void 0 : zs[`__faroGitHash_${ss}`]
        }(Ps) : void 0,
        Ys = {
          sdk: {
            version: aq,
            name: "faro"
          },
          app: sq({
            bundleId: Ps && AY(Ps)
          }, void 0 !== as ? {
            gitHash: as
          } : {})
        },
        bs = null === (Ms = ss.config.sessionTracking) || void 0 === Ms ? void 0 : Ms.session;
      bs && ss.api.setSession(bs), ss.config.app && (Ys.app = sq(sq({}, ss.config.app), Ys.app)), ss.config.user && (Ys.user = ss.config.user), ss.config.view && (Ys.view = ss.config.view), ss.metas.add(Ys, ...null !== (qs = ss.config.metas) && void 0 !== qs ? qs : [])
    }
    var RY = class {
      constructor(ss, Ms) {
        var qs, Ps;
        this.signalBuffer = [], this.itemLimit = null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.itemLimit) && void 0 !== qs ? qs : 50, this.sendTimeout = null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.sendTimeout) && void 0 !== Ps ? Ps : 250, this.paused = (null === Ms || void 0 === Ms ? void 0 : Ms.paused) || !1, this.sendFn = ss, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Ms = new Map;
        return ss.forEach((ss => {
          const qs = JSON.stringify(ss.meta);
          let Ps = Ms.get(qs);
          Ps = void 0 === Ps ? [ss] : [...Ps, ss], Ms.set(qs, Ps)
        })), Array.from(Ms.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ss = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ss).forEach(this.sendFn)
        } catch (Ms) {
          throw this.signalBuffer = [...ss, ...this.signalBuffer], this.trimBufferToLimit(), Ms
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function yY(ss, Ms, qs, Ps) {
      var as;
      Ms.debug("Initializing transports");
      const Ys = [];
      let bs = [];
      const gs = ss => {
        let Ms = ss;
        for (const Ps of bs) {
          const ss = Ms.map(Ps).filter(Boolean);
          if (0 === ss.length) return [];
          Ms = CY(ss, qs)
        }
        return Ms
      };
      let vs;
      (null === (as = qs.batching) || void 0 === as ? void 0 : as.enabled) && (vs = new RY((ss => {
        const qs = gs(ss);
        if (0 !== qs.length)
          for (const Ps of Ys) Ms.debug(`Transporting item using ${Ps.name}\n`, qs), Ps.isBatched() && Ps.send(qs)
      }), {
        sendTimeout: qs.batching.sendTimeout,
        itemLimit: qs.batching.itemLimit,
        paused: qs.paused
      }));
      return {
        add: function() {
          Ms.debug("Adding transports");
          for (var as = arguments.length, bs = new Array(as), gs = 0; gs < as; gs++) bs[gs] = arguments[gs];
          bs.forEach((as => {
            Ms.debug(`Adding "${as.name}" transport`), Ys.some((ss => ss === as)) ? Ms.warn(`Transport ${as.name} is already added`) : (as.unpatchedConsole = ss, as.internalLogger = Ms, as.config = qs, as.metas = Ps, Ys.push(as))
          }))
        },
        addBeforeSendHooks: function() {
          Ms.debug("Adding beforeSendHooks\n", bs);
          for (var ss = arguments.length, qs = new Array(ss), Ps = 0; Ps < ss; Ps++) qs[Ps] = arguments[Ps];
          qs.forEach((ss => {
            ss && bs.push(ss)
          }))
        },
        getBeforeSendHooks: () => [...bs],
        execute: ss => {
          var as;
          if (!qs.paused && yM(Ps).shouldCapture()) {
            if (Xs = ss.meta, !LY.has(Xs)) {
              var bs, Fs, zs;
              const Ms = null === (bs = Ps.value.session) || void 0 === bs ? void 0 : bs.id,
                as = lY(Ps);
              if (qs.paused) return;
              const Ys = sq({}, ss.meta);
              (null === (Fs = Ys.session) || void 0 === Fs ? void 0 : Fs.id) === Ms && (null === (zs = as.session) || void 0 === zs ? void 0 : zs.id) !== Ms && (void 0 === as.session ? delete Ys.session : Ys.session = as.session), ss = sq(sq({}, ss), {}, {
                meta: TY(Ys)
              })
            }
            var Xs;
            (null === (as = qs.batching) || void 0 === as ? void 0 : as.enabled) && (null === vs || void 0 === vs || vs.addItem(ss)), (ss => {
              var Ps;
              if ((null === (Ps = qs.batching) || void 0 === Ps ? void 0 : Ps.enabled) && Ys.every((ss => ss.isBatched()))) return;
              const [as] = gs([ss]);
              if (void 0 !== as)
                for (const gs of Ys) {
                  var bs;
                  Ms.debug(`Transporting item using ${gs.name}\n`, as), gs.isBatched() ? (null === (bs = qs.batching) || void 0 === bs ? void 0 : bs.enabled) || gs.send([as]) : gs.send(as)
                }
            })(ss)
          }
        },
        isPaused: () => qs.paused,
        pause: () => {
          Ms.debug("Pausing transports"), null === vs || void 0 === vs || vs.pause(), qs.paused = !0
        },
        remove: function() {
          Ms.debug("Removing transports");
          for (var ss = arguments.length, qs = new Array(ss), Ps = 0; Ps < ss; Ps++) qs[Ps] = arguments[Ps];
          qs.forEach((ss => {
            Ms.debug(`Removing "${ss.name}" transport`);
            const qs = Ys.indexOf(ss); - 1 !== qs ? Ys.splice(qs, 1) : Ms.warn(`Transport "${ss.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ss = arguments.length, qs = new Array(ss), Ps = 0; Ps < ss; Ps++) qs[Ps] = arguments[Ps];
          Ms.debug("Removing beforeSendHooks"), bs = bs.filter((ss => !qs.includes(ss)))
        },
        get transports() {
          return [...Ys]
        },
        unpause: () => {
          Ms.debug("Unpausing transports"), null === vs || void 0 === vs || vs.start(), qs.paused = !1
        }
      }
    }

    function CY(ss, Ms) {
      if (Ms.preserveOriginalError)
        for (const qs of ss) "exception" === qs.type && delete qs.payload.originalError;
      return ss
    }
    let eY = Mq;

    function hY(ss) {
      var Ms;
      return eY = null !== (Ms = ss.unpatchedConsole) && void 0 !== Ms ? Ms : eY, eY
    }
    let NY, uY = uM;

    function VY(ss, Ms) {
      return uY = SY(ss, Ms.internalLoggerLevel), uY
    }

    function wY(ss) {
      let {
        internalLogger: Ms,
        config: qs,
        metas: Ps,
        transports: as,
        tracesApi: Ys,
        userActionsApi: bs
      } = ss;
      var gs;
      Ms.debug("Initializing exceptions API");
      let vs = null;
      NY = null !== (gs = qs.parseStacktrace) && void 0 !== gs ? gs : NY;
      const Fs = ss => {
          Ms.debug("Changing stacktrace parser"), NY = null !== ss && void 0 !== ss ? ss : NY
        },
        {
          ignoreErrors: zs = [],
          preserveOriginalError: Xs
        } = qs;
      return Fs(qs.parseStacktrace), {
        changeStacktraceParser: Fs,
        getStacktraceParser: () => NY,
        pushError: function(ss) {
          let {
            skipDedupe: gs,
            stackFrames: Fs,
            type: ds,
            context: os,
            spanContext: Bs,
            timestampOverwriteMs: Os,
            originalError: is,
            fingerprint: Ds,
            fatal: ts
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ss, Ms) {
              const {
                message: qs,
                name: Ps,
                stack: as
              } = Ms;
              return Ys = ss, bs = qs + " " + Ps + " " + as, Ys.some((ss => Qs(ss) ? bs.includes(ss) : !!bs.match(ss)));
              var Ys, bs
            }(zs, null !== is && void 0 !== is ? is : ss)) try {
            var Gs, Zs;
            if (!yM(Ps).shouldCapture()) return;
            const zs = lM(sq(sq({}, function(ss) {
                let Ms = ss.cause;
                ls(Ms) ? Ms = ss.cause.toString() : null !== Ms && (ps(ss.cause) || Ks(ss.cause)) ? Ms = TM(ss.cause) : null != Ms && (Ms = ss.cause.toString());
                return null == Ms ? {} : {
                  cause: Ms
                }
              }(null !== is && void 0 !== is ? is : ss)), null !== os && void 0 !== os ? os : {})),
              Qs = sq(sq(sq(sq({
                type: ds || ss.name || "Error",
                value: ss.message,
                timestamp: Os ? iM(Os) : JM(),
                trace: Bs ? {
                  trace_id: Bs.traceId,
                  span_id: Bs.spanId
                } : Ys.getTraceContext()
              }, us(zs) ? {} : {
                context: zs
              }), Xs ? {
                originalError: is
              } : {}), Ds ? {
                fingerprint: Ds
              } : {}), void 0 !== ts ? {
                fatal: ts
              } : {});
            Fs = null !== (Gs = Fs) && void 0 !== Gs ? Gs : ss.stack ? null === NY || void 0 === NY ? void 0 : NY(ss).frames : void 0, (null === Fs || void 0 === Fs ? void 0 : Fs.length) && (Qs.stacktrace = {
              frames: Fs
            });
            const Ws = {
              type: Qs.type,
              value: Qs.value,
              stacktrace: Qs.stacktrace,
              context: Qs.context,
              fingerprint: Qs.fingerprint,
              fatal: null !== (Zs = Qs.fatal) && void 0 !== Zs && Zs
            };
            if (!gs && qs.dedupe && !Us(vs) && GM(Ws, vs)) return void Ms.debug("Skipping error push because it is the same as the last one\n", Qs);
            const Es = vs,
              cs = lY(Ps);
            if (vs !== Es && !gs && qs.dedupe && GM(Ws, vs)) return;
            vs = Ws;
            const Ss = {
              meta: cs,
              payload: Qs,
              type: "exception"
            };
            Ms.debug("Pushing exception\n", Ss), Wa(bs.getActiveUserAction(), Ss) || as.execute(Ss)
          } catch (Ws) {
            Ms.error("Error pushing event", Ws)
          }
        }
      }
    }

    function rY(ss, Ms, qs, Ps, as) {
      Ms.debug("Initializing API");
      let Ys = null;
      const bs = function(ss) {
          let {
            transports: Ms,
            internalLogger: qs,
            config: Ps,
            pushEvent: as
          } = ss;
          var Ys;
          const bs = null === (Ys = Ps.userActionsInstrumentation) || void 0 === Ys ? void 0 : Ys.excludeItem;
          let gs;
          const vs = () => gs;
          return {
            startUserAction: (ss, Ps, Ys) => {
              if (void 0 === vs()) {
                const qs = new Ua({
                  name: ss,
                  transports: Ms,
                  attributes: Ps,
                  trigger: (null === Ys || void 0 === Ys ? void 0 : Ys.triggerName) || "faroApiCall",
                  importance: (null === Ys || void 0 === Ys ? void 0 : Ys.importance) || Ga.Normal,
                  trackUserActionsExcludeItem: bs,
                  pushEvent: as
                });
                return qs.filter((ss => [3, 2].includes(ss))).first().subscribe((() => {
                  gs = void 0
                })), Qa.notify({
                  type: ta,
                  userAction: qs,
                  initialActivityTimeout: null === Ys || void 0 === Ys ? void 0 : Ys.initialActivityTimeout
                }), gs = qs, gs
              }
              qs.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: vs
          }
        }({
          transports: as,
          config: qs,
          internalLogger: Ms,
          pushEvent: (ss, qs, Ps, as) => {
            Ys ? Ys(ss, qs, Ps, as) : Ms.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ss,
              attributes: qs,
              domain: Ps,
              options: as
            })
          }
        }),
        gs = function(ss, Ms, qs, Ps, as) {
          let Ys;
          return Ms.debug("Initializing traces API"), {
            getOTEL: () => Ys,
            getTraceContext: () => {
              const ss = null === Ys || void 0 === Ys ? void 0 : Ys.trace.getSpanContext(Ys.context.active());
              return ss ? {
                trace_id: ss.traceId,
                span_id: ss.spanId
              } : void 0
            },
            initOTEL: (ss, qs) => {
              Ms.debug("Initializing OpenTelemetry"), Ys = {
                trace: ss,
                context: qs
              }
            },
            isOTELInitialized: () => !!Ys,
            pushTraces: ss => {
              try {
                if (!yM(Ps).shouldCapture()) return;
                const qs = {
                  type: "trace",
                  payload: ss,
                  meta: lY(Ps)
                };
                Ms.debug("Pushing trace\n", qs), as.execute(qs)
              } catch (qs) {
                Ms.error("Error pushing trace\n", qs)
              }
            }
          }
        }(0, Ms, 0, Ps, as),
        vs = {
          unpatchedConsole: ss,
          internalLogger: Ms,
          userActionsApi: bs,
          config: qs,
          metas: Ps,
          transports: as,
          tracesApi: gs
        },
        Fs = function(ss) {
          let {
            internalLogger: Ms,
            config: qs,
            metas: Ps,
            transports: as,
            tracesApi: Ys,
            userActionsApi: bs
          } = ss, gs = null;
          return {
            pushEvent: function(ss, vs, Fs) {
              let {
                skipDedupe: zs,
                spanContext: Xs,
                timestampOverwriteMs: ds,
                customPayloadTransformer: os = ss => ss
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!yM(Ps).shouldCapture()) return;
                const Bs = lM(vs),
                  Os = os({
                    name: ss,
                    domain: null !== Fs && void 0 !== Fs ? Fs : qs.eventDomain,
                    attributes: us(Bs) ? void 0 : Bs,
                    timestamp: ds ? iM(ds) : JM(),
                    trace: Xs ? {
                      trace_id: Xs.traceId,
                      span_id: Xs.spanId
                    } : Ys.getTraceContext()
                  }),
                  is = {
                    name: Os.name,
                    attributes: Os.attributes,
                    domain: Os.domain
                  };
                if (!zs && qs.dedupe && !Us(gs) && GM(is, gs)) return void Ms.debug("Skipping event push because it is the same as the last one\n", Os);
                const Ds = gs,
                  ts = lY(Ps);
                if (gs !== Ds && !zs && qs.dedupe && GM(is, gs)) return;
                gs = is;
                const Gs = {
                  meta: ts,
                  payload: Os,
                  type: "event"
                };
                Ms.debug("Pushing event\n", Gs), Wa(bs.getActiveUserAction(), Gs) || as.execute(Gs)
              } catch (Bs) {
                Ms.error("Error pushing event", Bs)
              }
            }
          }
        }(vs);
      return Ys = Fs.pushEvent, sq(sq(sq(sq(sq(sq(sq({}, gs), wY(vs)), function(ss) {
        let Ms, qs, Ps, as, {
          internalLogger: Ys,
          metas: bs
        } = ss;
        Ys.debug("Initializing meta API");
        const gs = ss => {
            qs && bs.remove(qs), qs = {
              user: ss
            }, bs.add(qs)
          },
          vs = (ss, qs) => {
            var Ps;
            const as = null === qs || void 0 === qs ? void 0 : qs.overrides,
              Ys = as ? {
                overrides: sq(sq({}, null === Ms || void 0 === Ms || null === (Ps = Ms.session) || void 0 === Ps ? void 0 : Ps.overrides), as)
              } : {};
            Ms && bs.remove(Ms), Ms = {
              session: sq(sq({}, us(ss) ? void 0 : ss), Ys)
            }, bs.add(Ms)
          },
          Fs = (ss, Ms) => {
            yM(bs).notifySessionUpdate({
              type: "replace",
              session: ss,
              overrides: null === Ms || void 0 === Ms ? void 0 : Ms.overrides
            }), vs(ss, Ms)
          },
          zs = () => bs.value.session,
          Xs = () => bs.value.page;
        return {
          setUser: gs,
          resetUser: gs,
          setSession: Fs,
          resetSession: Fs,
          getSession: zs,
          setView: (ss, Ms) => {
            var qs;
            if ((null === Ms || void 0 === Ms ? void 0 : Ms.overrides) && (yM(bs).notifySessionUpdate({
                type: "overrides",
                overrides: Ms.overrides
              }), vs(zs(), {
                overrides: Ms.overrides
              })), (null === Ps || void 0 === Ps || null === (qs = Ps.view) || void 0 === qs ? void 0 : qs.name) === (null === ss || void 0 === ss ? void 0 : ss.name)) return;
            const as = Ps;
            Ps = {
              view: ss
            }, bs.add(Ps), as && bs.remove(as)
          },
          getView: () => bs.value.view,
          setPage: ss => {
            var Ms;
            const qs = Qs(ss) ? sq(sq({}, null !== (Ms = null === as || void 0 === as ? void 0 : as.page) && void 0 !== Ms ? Ms : Xs()), {}, {
              id: ss
            }) : ss;
            as && bs.remove(as), as = {
              page: qs
            }, bs.add(as)
          },
          getPage: Xs
        }
      }(vs)), function(ss) {
        let {
          internalLogger: Ms,
          config: qs,
          metas: Ps,
          transports: as,
          tracesApi: Ys,
          userActionsApi: bs
        } = ss;
        var gs;
        Ms.debug("Initializing logs API");
        let vs = null;
        const Fs = null !== (gs = qs.logArgsSerializer) && void 0 !== gs ? gs : Iq;
        return {
          pushLog: function(ss) {
            let {
              context: gs,
              level: zs,
              skipDedupe: Xs,
              spanContext: ds,
              timestampOverwriteMs: os
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!yM(Ps).shouldCapture()) return;
              const Bs = lM(gs),
                Os = {
                  message: Fs(ss),
                  level: null !== zs && void 0 !== zs ? zs : "log",
                  context: us(Bs) ? void 0 : Bs,
                  timestamp: os ? iM(os) : JM(),
                  trace: ds ? {
                    trace_id: ds.traceId,
                    span_id: ds.spanId
                  } : Ys.getTraceContext()
                },
                is = {
                  message: Os.message,
                  level: Os.level,
                  context: Os.context
                };
              if (!Xs && qs.dedupe && !Us(vs) && GM(is, vs)) return void Ms.debug("Skipping log push because it is the same as the last one\n", Os);
              const Ds = vs,
                ts = lY(Ps);
              if (vs !== Ds && !Xs && qs.dedupe && GM(is, vs)) return;
              vs = is;
              const Gs = {
                type: "log",
                payload: Os,
                meta: ts
              };
              Ms.debug("Pushing log\n", Gs), Wa(bs.getActiveUserAction(), Gs) || as.execute(Gs)
            } catch (Bs) {
              Ms.error("Error pushing log\n", Bs)
            }
          }
        }
      }(vs)), function(ss) {
        let {
          internalLogger: Ms,
          config: qs,
          metas: Ps,
          transports: as,
          tracesApi: Ys,
          userActionsApi: bs
        } = ss;
        Ms.debug("Initializing measurements API");
        let gs = null;
        return {
          pushMeasurement: function(ss) {
            let {
              skipDedupe: vs,
              context: Fs,
              spanContext: zs,
              timestampOverwriteMs: Xs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!yM(Ps).shouldCapture()) return;
              const ds = lM(Fs),
                os = sq(sq({}, ss), {}, {
                  trace: zs ? {
                    trace_id: zs.traceId,
                    span_id: zs.spanId
                  } : Ys.getTraceContext(),
                  timestamp: Xs ? iM(Xs) : JM(),
                  context: us(ds) ? void 0 : ds
                }),
                Bs = {
                  type: os.type,
                  values: os.values,
                  context: os.context
                };
              if (!vs && qs.dedupe && !Us(gs) && GM(Bs, gs)) return void Ms.debug("Skipping measurement push because it is the same as the last one\n", os);
              const Os = gs,
                is = lY(Ps);
              if (gs !== Os && !vs && qs.dedupe && GM(Bs, gs)) return;
              gs = Bs;
              const Ds = {
                type: "measurement",
                payload: os,
                meta: is
              };
              Ms.debug("Pushing measurement\n", Ds), Wa(bs.getActiveUserAction(), Ds) || as.execute(Ds)
            } catch (ds) {
              Ms.error("Error pushing measurement\n", ds)
            }
          }
        }
      }(vs)), Fs), bs)
    }

    function jY(ss) {
      const Ms = hY(ss),
        qs = VY(Ms, ss);
      if (Bs() && !ss.isolate) return void qs.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      qs.debug("Initializing");
      const Ps = function(ss, Ms) {
          let qs, Ps = [],
            as = [],
            Ys = [],
            bs = 0,
            gs = 0;
          const vs = () => Ps.reduce(((ss, Ms) => Object.assign(ss, Hs(Ms) ? Ms() : Ms)), {}),
            Fs = () => {
              if (as.length) {
                const ss = vs();
                as.forEach((Ms => Ms(ss)))
              }
            };
          return {
            add: function() {
              for (var ss = arguments.length, qs = new Array(ss), as = 0; as < ss; as++) qs[as] = arguments[as];
              Ms.debug("Adding metas\n", qs), Ps.push(...qs), Fs()
            },
            remove: function() {
              for (var ss = arguments.length, qs = new Array(ss), as = 0; as < ss; as++) qs[as] = arguments[as];
              Ms.debug("Removing metas\n", qs), Ps = Ps.filter((ss => !qs.includes(ss))), Fs()
            },
            addListener: ss => {
              Ms.debug("Adding metas listener\n", ss), as.push(ss)
            },
            removeListener: ss => {
              Ms.debug("Removing metas listener\n", ss), as = as.filter((Ms => Ms !== ss))
            },
            capture: ss => {
              var Ms;
              const Ps = void 0 !== qs,
                as = null !== (Ms = qs) && void 0 !== Ms ? Ms : Ys;
              Ps || (qs = as, bs = 0, gs = as.length);
              try {
                for (; bs < gs;) {
                  const ss = as[bs++];
                  null === ss || void 0 === ss || ss()
                }
                const Ms = TY(vs());
                return null === ss || void 0 === ss || ss(), Ms
              } finally {
                Ps || (qs = void 0)
              }
            },
            addCaptureListener: ss => {
              Ys.push(ss)
            },
            removeCaptureListener: ss => {
              Ys = Ys.filter((Ms => Ms !== ss))
            },
            get value() {
              return vs()
            }
          }
        }(0, qs),
        as = yY(Ms, qs, ss, Ps),
        Ys = rY(Ms, qs, ss, Ps, as),
        bs = function(ss, Ms, qs, Ps, as, Ys) {
          Ms.debug("Initializing instrumentations");
          const bs = [];
          return {
            add: function() {
              Ms.debug("Adding instrumentations");
              for (var gs = arguments.length, vs = new Array(gs), Fs = 0; Fs < gs; Fs++) vs[Fs] = arguments[Fs];
              vs.forEach((gs => {
                Ms.debug(`Adding "${gs.name}" instrumentation`), bs.some((ss => ss.name === gs.name)) ? Ms.warn(`Instrumentation ${gs.name} is already added`) : (gs.unpatchedConsole = ss, gs.internalLogger = Ms, gs.config = qs, gs.metas = Ps, gs.transports = as, gs.api = Ys, bs.push(gs), gs.initialize())
              }))
            },
            get instrumentations() {
              return [...bs]
            },
            remove: function() {
              Ms.debug("Removing instrumentations");
              for (var ss = arguments.length, qs = new Array(ss), Ps = 0; Ps < ss; Ps++) qs[Ps] = arguments[Ps];
              qs.forEach((ss => {
                var qs, Ps;
                Ms.debug(`Removing "${ss.name}" instrumentation`);
                const as = bs.reduce(((Ms, qs, Ps) => null === Ms && qs.name === ss.name ? Ps : null), null);
                null !== as ? (null === (qs = (Ps = bs[as]).destroy) || void 0 === qs || qs.call(Ps), bs.splice(as, 1)) : Ms.warn(`Instrumentation "${ss.name}" is not added`)
              }))
            }
          }
        }(Ms, qs, ss, Ps, as, Ys),
        gs = is(Ms, qs, ss, Ps, as, Ys, bs);
      return fY(gs),
        function(ss) {
          ss.transports.add(...ss.config.transports), ss.transports.addBeforeSendHooks(ss.config.beforeSend)
        }(gs),
        function(ss) {
          ss.instrumentations.add(...ss.config.instrumentations)
        }(gs), gs
    }

    function mY(ss) {
      const Ms = nY(ss);
      if (Ms) return jY(Ms)
    }
  },
  8395: function(ss, Ms, qs) {
    var Ps;
    ! function(as, Ys) {
      var bs = "function",
        gs = "undefined",
        vs = "object",
        Fs = "string",
        zs = "major",
        Xs = "model",
        ds = "name",
        os = "type",
        Bs = "vendor",
        Os = "version",
        is = "architecture",
        Ds = "console",
        ts = "mobile",
        Gs = "tablet",
        Zs = "smarttv",
        Us = "wearable",
        Qs = "embedded",
        Ws = "Amazon",
        Es = "Apple",
        cs = "ASUS",
        Ss = "BlackBerry",
        ps = "Browser",
        Hs = "Chrome",
        Ks = "Firefox",
        ns = "Google",
        Is = "Honor",
        ks = "Huawei",
        xs = "LG",
        Ls = "Microsoft",
        Ts = "Motorola",
        ls = "Nvidia",
        As = "OnePlus",
        fs = "Opera",
        Rs = "OPPO",
        ys = "Samsung",
        Cs = "Sharp",
        es = "Sony",
        hs = "Xiaomi",
        Ns = "Zebra",
        us = "Facebook",
        Vs = "Chromium OS",
        ws = "Mac OS",
        rs = " Browser",
        ms = function(ss) {
          for (var Ms = {}, qs = 0; qs < ss.length; qs++) Ms[ss[qs].toUpperCase()] = ss[qs];
          return Ms
        },
        sM = function(ss, Ms) {
          return typeof ss === Fs && -1 !== MM(Ms).indexOf(MM(ss))
        },
        MM = function(ss) {
          return ss.toLowerCase()
        },
        qM = function(ss, Ms) {
          if (typeof ss === Fs) return ss = ss.replace(/^\s\s*/, ""), typeof Ms === gs ? ss : ss.substring(0, 500)
        },
        PM = function(ss, Ms) {
          for (var qs, Ps, as, gs, Fs, zs, Xs = 0; Xs < Ms.length && !Fs;) {
            var ds = Ms[Xs],
              os = Ms[Xs + 1];
            for (qs = Ps = 0; qs < ds.length && !Fs && ds[qs];)
              if (Fs = ds[qs++].exec(ss))
                for (as = 0; as < os.length; as++) zs = Fs[++Ps], typeof(gs = os[as]) === vs && gs.length > 0 ? 2 === gs.length ? typeof gs[1] == bs ? this[gs[0]] = gs[1].call(this, zs) : this[gs[0]] = gs[1] : 3 === gs.length ? typeof gs[1] !== bs || gs[1].exec && gs[1].test ? this[gs[0]] = zs ? zs.replace(gs[1], gs[2]) : Ys : this[gs[0]] = zs ? gs[1].call(this, zs, gs[2]) : Ys : 4 === gs.length && (this[gs[0]] = zs ? gs[3].call(this, zs.replace(gs[1], gs[2])) : Ys) : this[gs] = zs || Ys;
            Xs += 2
          }
        },
        aM = function(ss, Ms) {
          for (var qs in Ms)
            if (typeof Ms[qs] === vs && Ms[qs].length > 0) {
              for (var Ps = 0; Ps < Ms[qs].length; Ps++)
                if (sM(Ms[qs][Ps], ss)) return "?" === qs ? Ys : qs
            } else if (sM(Ms[qs], ss)) return "?" === qs ? Ys : qs;
          return Ms.hasOwnProperty("*") ? Ms["*"] : ss
        },
        YM = {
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
        bM = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Os, [ds, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Os, [ds, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ds, Os],
            [/opios[\/ ]+([\w\.]+)/i],
            [Os, [ds, fs + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Os, [ds, fs + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Os, [ds, fs]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Os, [ds, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Os, [ds, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ds, Os],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Os, [ds, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Os, [ds, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Os, [ds, "UC" + ps]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Os, [ds, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Os, [ds, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Os, [ds, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Os, [ds, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Os, [ds, "Smart Lenovo " + ps]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ds, /(.+)/, "$1 Secure " + ps], Os
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Os, [ds, Ks + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Os, [ds, fs + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Os, [ds, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Os, [ds, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Os, [ds, fs + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Os, [ds, "MIUI" + rs]],
            [/fxios\/([\w\.-]+)/i],
            [Os, [ds, Ks]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Os, [ds, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ds, /(.+)/, "$1Browser"], Os
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ds, /(.+)/, "$1" + rs], Os
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Os, [ds, ys + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Os, [ds, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ds, "Sogou Mobile"], Os
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ds, Os],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ds],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Os, ds],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ds, us], Os
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ds, Os],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Os, [ds, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Os, [ds, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Os, [ds, Hs + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ds, Hs + " WebView"], Os
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Os, [ds, "Android " + ps]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ds, Os],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Os, [ds, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Os, ds],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ds, [Os, aM, {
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
            [ds, Os],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ds, "Netscape"], Os
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ds, Os],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Os, [ds, Ks + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ds, [Os, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ds, [Os, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [is, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [is, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [is, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [is, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [is, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [is, /ower/, "", MM]
            ],
            [/ sun4\w[;\)]/i],
            [
              [is, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [is, MM]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Xs, [Bs, ys],
              [os, Gs]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Xs, [Bs, ys],
              [os, ts]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Xs, [Bs, Es],
              [os, ts]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Xs, [Bs, Es],
              [os, Gs]
            ],
            [/(macintosh);/i],
            [Xs, [Bs, Es]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Xs, [Bs, Cs],
              [os, ts]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Xs, [Bs, Is],
              [os, Gs]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Xs, [Bs, Is],
              [os, ts]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Xs, [Bs, ks],
              [os, Gs]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Xs, [Bs, ks],
              [os, ts]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Xs, /_/g, " "],
              [Bs, hs],
              [os, Gs]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Xs, /_/g, " "],
              [Bs, hs],
              [os, ts]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Xs, [Bs, Rs],
              [os, ts]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Xs, [Bs, aM, {
                OnePlus: ["304", "403", "203"],
                "*": Rs
              }],
              [os, Gs]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Xs, [Bs, "Vivo"],
              [os, ts]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Xs, [Bs, "Realme"],
              [os, ts]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Xs, [Bs, Ts],
              [os, ts]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Xs, [Bs, Ts],
              [os, Gs]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Xs, [Bs, xs],
              [os, Gs]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Xs, [Bs, xs],
              [os, ts]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Xs, [Bs, "Lenovo"],
              [os, Gs]
            ],
            [/(nokia) (t[12][01])/i],
            [Bs, Xs, [os, Gs]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Xs, /_/g, " "],
              [os, ts],
              [Bs, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Xs, [Bs, ns],
              [os, Gs]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Xs, [Bs, ns],
              [os, ts]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Xs, [Bs, es],
              [os, ts]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Xs, "Xperia Tablet"],
              [Bs, es],
              [os, Gs]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Xs, [Bs, As],
              [os, ts]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Xs, [Bs, Ws],
              [os, Gs]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Xs, /(.+)/g, "Fire Phone $1"],
              [Bs, Ws],
              [os, ts]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Xs, Bs, [os, Gs]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Xs, [Bs, Ss],
              [os, ts]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Xs, [Bs, cs],
              [os, Gs]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Xs, [Bs, cs],
              [os, ts]
            ],
            [/(nexus 9)/i],
            [Xs, [Bs, "HTC"],
              [os, Gs]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Bs, [Xs, /_/g, " "],
              [os, ts]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Xs, [Bs, "TCL"],
              [os, Gs]
            ],
            [/(itel) ((\w+))/i],
            [
              [Bs, MM], Xs, [os, aM, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Xs, [Bs, "Acer"],
              [os, Gs]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Xs, [Bs, "Meizu"],
              [os, ts]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Xs, [Bs, "Ulefone"],
              [os, ts]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Xs, [Bs, "Energizer"],
              [os, ts]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Xs, [Bs, "Cat"],
              [os, ts]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Xs, [Bs, "Smartfren"],
              [os, ts]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Xs, [Bs, "Nothing"],
              [os, ts]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Xs, [Bs, "Archos"],
              [os, Gs]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Xs, [Bs, "Archos"],
              [os, ts]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Bs, Xs, [os, Gs]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Bs, Xs, [os, ts]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Bs, Xs, [os, Gs]],
            [/(surface duo)/i],
            [Xs, [Bs, Ls],
              [os, Gs]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Xs, [Bs, "Fairphone"],
              [os, ts]
            ],
            [/(u304aa)/i],
            [Xs, [Bs, "AT&T"],
              [os, ts]
            ],
            [/\bsie-(\w*)/i],
            [Xs, [Bs, "Siemens"],
              [os, ts]
            ],
            [/\b(rct\w+) b/i],
            [Xs, [Bs, "RCA"],
              [os, Gs]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Xs, [Bs, "Dell"],
              [os, Gs]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Xs, [Bs, "Verizon"],
              [os, Gs]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Xs, [Bs, "Barnes & Noble"],
              [os, Gs]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Xs, [Bs, "NuVision"],
              [os, Gs]
            ],
            [/\b(k88) b/i],
            [Xs, [Bs, "ZTE"],
              [os, Gs]
            ],
            [/\b(nx\d{3}j) b/i],
            [Xs, [Bs, "ZTE"],
              [os, ts]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Xs, [Bs, "Swiss"],
              [os, ts]
            ],
            [/\b(zur\d{3}) b/i],
            [Xs, [Bs, "Swiss"],
              [os, Gs]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Xs, [Bs, "Zeki"],
              [os, Gs]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Bs, "Dragon Touch"], Xs, [os, Gs]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Xs, [Bs, "Insignia"],
              [os, Gs]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Xs, [Bs, "NextBook"],
              [os, Gs]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Bs, "Voice"], Xs, [os, ts]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Bs, "LvTel"], Xs, [os, ts]
            ],
            [/\b(ph-1) /i],
            [Xs, [Bs, "Essential"],
              [os, ts]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Xs, [Bs, "Envizen"],
              [os, Gs]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Xs, [Bs, "MachSpeed"],
              [os, Gs]
            ],
            [/\btu_(1491) b/i],
            [Xs, [Bs, "Rotor"],
              [os, Gs]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Xs, [Bs, ls],
              [os, Gs]
            ],
            [/(sprint) (\w+)/i],
            [Bs, Xs, [os, ts]],
            [/(kin\.[onetw]{3})/i],
            [
              [Xs, /\./g, " "],
              [Bs, Ls],
              [os, ts]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Xs, [Bs, Ns],
              [os, Gs]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Xs, [Bs, Ns],
              [os, ts]
            ],
            [/smart-tv.+(samsung)/i],
            [Bs, [os, Zs]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Xs, /^/, "SmartTV"],
              [Bs, ys],
              [os, Zs]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Bs, xs],
              [os, Zs]
            ],
            [/(apple) ?tv/i],
            [Bs, [Xs, Es + " TV"],
              [os, Zs]
            ],
            [/crkey/i],
            [
              [Xs, Hs + "cast"],
              [Bs, ns],
              [os, Zs]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Xs, [Bs, Ws],
              [os, Zs]
            ],
            [/(shield \w+ tv)/i],
            [Xs, [Bs, ls],
              [os, Zs]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Xs, [Bs, Cs],
              [os, Zs]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Xs, [Bs, es],
              [os, Zs]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Xs, [Bs, hs],
              [os, Zs]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Bs, Xs, [os, Zs]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Bs, qM],
              [Xs, qM],
              [os, Zs]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Xs, [os, Zs]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [os, Zs]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Bs, Xs, [os, Ds]],
            [/droid.+; (shield)( bui|\))/i],
            [Xs, [Bs, ls],
              [os, Ds]
            ],
            [/(playstation \w+)/i],
            [Xs, [Bs, es],
              [os, Ds]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Xs, [Bs, Ls],
              [os, Ds]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Xs, [Bs, ys],
              [os, Us]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Bs, Xs, [os, Us]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Xs, [Bs, Rs],
              [os, Us]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Xs, [Bs, Es],
              [os, Us]
            ],
            [/(opwwe\d{3})/i],
            [Xs, [Bs, As],
              [os, Us]
            ],
            [/(moto 360)/i],
            [Xs, [Bs, Ts],
              [os, Us]
            ],
            [/(smartwatch 3)/i],
            [Xs, [Bs, es],
              [os, Us]
            ],
            [/(g watch r)/i],
            [Xs, [Bs, xs],
              [os, Us]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Xs, [Bs, Ns],
              [os, Us]
            ],
            [/droid.+; (glass) \d/i],
            [Xs, [Bs, ns],
              [os, Us]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Bs, Xs, [os, Us]],
            [/; (quest( \d| pro)?)/i],
            [Xs, [Bs, us],
              [os, Us]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Bs, [os, Qs]],
            [/(aeobc)\b/i],
            [Xs, [Bs, Ws],
              [os, Qs]
            ],
            [/(homepod).+mac os/i],
            [Xs, [Bs, Es],
              [os, Qs]
            ],
            [/windows iot/i],
            [
              [os, Qs]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Xs, [os, ts]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Xs, [os, Gs]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [os, Gs]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [os, ts]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Xs, [Bs, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Os, [ds, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ds, Os],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Os, [ds, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ds, Os],
            [/ladybird\//i],
            [
              [ds, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Os, ds]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ds, Os],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ds, [Os, aM, YM]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Os, aM, YM],
              [ds, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Os, /_/g, "."],
              [ds, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ds, ws],
              [Os, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Os, ds],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ds, /(.+)/, "$1 Touch"], Os
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ds, Os],
            [/\(bb(10);/i],
            [Os, [ds, Ss]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Os, [ds, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Os, [ds, Ks + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Os, [ds, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Os, [ds, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Os, [ds, Hs + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ds, Vs], Os
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ds, Os],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ds, "Solaris"], Os
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ds, Os]
          ]
        },
        gM = function(ss, Ms) {
          if (typeof ss === vs && (Ms = ss, ss = Ys), !(this instanceof gM)) return new gM(ss, Ms).getResult();
          var qs = typeof as !== gs && as.navigator ? as.navigator : Ys,
            Ps = ss || (qs && qs.userAgent ? qs.userAgent : ""),
            Ds = qs && qs.userAgentData ? qs.userAgentData : Ys,
            Zs = Ms ? function(ss, Ms) {
              var qs = {};
              for (var Ps in ss) Ms[Ps] && Ms[Ps].length % 2 === 0 ? qs[Ps] = Ms[Ps].concat(ss[Ps]) : qs[Ps] = ss[Ps];
              return qs
            }(bM, Ms) : bM,
            Us = qs && qs.userAgent == Ps;
          return this.getBrowser = function() {
            var ss, Ms = {};
            return Ms[ds] = Ys, Ms[Os] = Ys, PM.call(Ms, Ps, Zs.browser), Ms[zs] = typeof(ss = Ms[Os]) === Fs ? ss.replace(/[^\d\.]/g, "").split(".")[0] : Ys, Us && qs && qs.brave && typeof qs.brave.isBrave == bs && (Ms[ds] = "Brave"), Ms
          }, this.getCPU = function() {
            var ss = {};
            return ss[is] = Ys, PM.call(ss, Ps, Zs.cpu), ss
          }, this.getDevice = function() {
            var ss = {};
            return ss[Bs] = Ys, ss[Xs] = Ys, ss[os] = Ys, PM.call(ss, Ps, Zs.device), Us && !ss[os] && Ds && Ds.mobile && (ss[os] = ts), Us && "Macintosh" == ss[Xs] && qs && typeof qs.standalone !== gs && qs.maxTouchPoints && qs.maxTouchPoints > 2 && (ss[Xs] = "iPad", ss[os] = Gs), ss
          }, this.hB = function() {
            var ss = {};
            return ss[ds] = Ys, ss[Os] = Ys, PM.call(ss, Ps, Zs.engine), ss
          }, this.getOS = function() {
            var ss = {};
            return ss[ds] = Ys, ss[Os] = Ys, PM.call(ss, Ps, Zs.os), Us && !ss[ds] && Ds && Ds.platform && "Unknown" != Ds.platform && (ss[ds] = Ds.platform.replace(/chrome os/i, Vs).replace(/macos/i, ws)), ss
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.hB(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Ps
          }, this.setUA = function(ss) {
            return Ps = typeof ss === Fs && ss.length > 500 ? qM(ss, 500) : ss, this
          }, this.setUA(Ps), this
        };
      gM.VERSION = "1.0.41", gM.BROWSER = ms([ds, Os, zs]), gM.CPU = ms([is]), gM.DEVICE = ms([Xs, Bs, os, Ds, ts, Zs, Gs, Us, Qs]), gM.ENGINE = gM.OS = ms([ds, Os]), typeof Ms !== gs ? (ss.exports && (Ms = ss.exports = gM), Ms.UAParser = gM) : qs.amdO ? (Ps = function() {
        return gM
      }.call(Ms, qs, Ms, ss)) === Ys || (ss.exports = Ps) : typeof as !== gs && (as.UAParser = gM);
      var vM = typeof as !== gs && (as.jQuery || as.Zepto);
      if (vM && !vM.ua) {
        var FM = new gM;
        vM.ua = FM.getResult(), vM.ua.get = function() {
          return FM.getUA()
        }, vM.ua.set = function(ss) {
          FM.setUA(ss);
          var Ms = FM.getResult();
          for (var qs in Ms) vM.ua[qs] = Ms[qs]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);