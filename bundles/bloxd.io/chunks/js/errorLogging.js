export const id = 41;
export const ids = [41];
export const modules = {
  8619: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BaseExtension: () => tt,
      BaseInstrumentation: () => kt,
      BaseTransport: () => kE,
      CSPInstrumentation: () => Fo,
      ConsoleInstrumentation: () => Rt,
      ConsoleTransport: () => zE,
      EVENT_CLICK: () => SC,
      EVENT_NAVIGATION: () => uC,
      EVENT_ROUTE_CHANGE: () => aC,
      EVENT_SESSION_EXTEND: () => VC,
      EVENT_SESSION_RESUME: () => lC,
      EVENT_SESSION_START: () => vC,
      EVENT_VIEW_CHANGED: () => nC,
      ErrorsInstrumentation: () => gt,
      FetchTransport: () => VE,
      InternalLoggerLevel: () => IC,
      LogLevel: () => St,
      MAX_SESSION_PERSISTENCE_TIME: () => zs,
      NavigationInstrumentation: () => Jo,
      Observable: () => At,
      PerformanceInstrumentation: () => Nk,
      PersistentSessionsManager: () => yC,
      SESSION_EXPIRATION_TIME: () => Es,
      SESSION_INACTIVITY_TIME: () => Ps,
      STORAGE_KEY: () => os,
      SessionInstrumentation: () => Et,
      TransportItemType: () => oE,
      UserActionInstrumentation: () => ao,
      UserActionState: () => wo,
      VERSION: () => ot,
      ViewInstrumentation: () => yt,
      VolatileSessionsManager: () => WC,
      WebVitalsInstrumentation: () => gk,
      allLogLevels: () => nt,
      browserMeta: () => jo,
      buildStackFrame: () => Pt,
      captureMetas: () => rE,
      createInternalLogger: () => bE,
      createPromiseBuffer: () => wE,
      createSession: () => CE,
      deepEqual: () => AC,
      defaultEventDomain: () => ks,
      defaultExceptionType: () => Gt,
      defaultGlobalObjectKey: () => cE,
      defaultInternalLoggerLevel: () => dC,
      defaultLogLevel: () => ut,
      faro: () => Hs,
      genShortID: () => XC,
      getCurrentTimestamp: () => TC,
      getDataFromSafariExtensions: () => ft,
      getIgnoreUrls: () => ds,
      getInternalFaroFromGlobalObject: () => Ds,
      getStackFramesFromError: () => Tt,
      getTransportBody: () => OE,
      getUrlFromResource: () => Ns,
      getWebInstrumentations: () => Io,
      globalObject: () => ps,
      initializeFaro: () => kP,
      internalGlobalObjectKey: () => xs,
      isArray: () => Fs,
      isBoolean: () => ls,
      isDomError: () => ys,
      isDomException: () => Ws,
      isElement: () => rs,
      isElementDefined: () => is,
      Ix: () => Ys,
      isError: () => gs,
      isErrorDefined: () => Ls,
      isErrorEvent: () => Us,
      isEvent: () => Rs,
      isEventDefined: () => Ks,
      isFunction: () => as,
      isInstanceOf: () => Xs,
      isInt: () => vs,
      isInternalFaroOnGlobalObject: () => fs,
      isMap: () => Qs,
      isMapDefined: () => Zs,
      isNull: () => Ss,
      isNumber: () => ns,
      isObject: () => Gs,
      isPrimitive: () => cs,
      isRegExp: () => Bs,
      isString: () => us,
      isSymbol: () => Vs,
      isSyntheticEvent: () => Is,
      isThenable: () => bs,
      isToString: () => ws,
      isTypeof: () => Ms,
      isUndefined: () => As,
      makeCoreConfig: () => LE,
      noop: () => JC,
      osMeta: () => sE,
      parseStacktrace: () => Mt,
      sdkMeta: () => tE,
      setInternalFaroOnGlobalObject: () => qs,
      transportItemTypeToBodyKey: () => EE,
      unknownString: () => Ut,
      userActionDataAttribute: () => mk,
      userActionTimeoutDataAttribute: () => jk
    });
    const ks = "browser",
      os = "com.grafana.faro.session",
      Es = 144e5,
      Ps = 9e5,
      Os = 1e3,
      zs = Ps,
      hs = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: zs
      };
    const ps = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof ts.g ? ts.g : "undefined" !== typeof self ? self : void 0;
    const xs = "_faroInternal";

    function Ds() {
      return ps[xs]
    }

    function qs(ss) {
      ss.config.isolate ? ss.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ss.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(ps, xs, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ss
      }))
    }

    function fs() {
      return xs in ps
    }
    let Hs = {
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

    function Ts(ss, Cs, ts, ks, os, Es, Ps) {
      return Cs.debug("Initializing Faro"), Hs = {
          api: Es,
          config: ts,
          instrumentations: Ps,
          internalLogger: Cs,
          metas: ks,
          pause: os.pause,
          transports: os,
          unpatchedConsole: ss,
          unpause: os.unpause
        }, qs(Hs),
        function(ss) {
          if (ss.config.preventGlobalExposure) ss.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ss.internalLogger.debug(`Registering public faro reference in the global scope using "${ss.config.globalObjectKey}" key`), ss.config.globalObjectKey in ps) return void ss.internalLogger.warn(`Skipping global registration due to key "${ss.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(ps, ss.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ss
            })
          }
        }(Hs), Hs
    }

    function Ms(ss, Cs) {
      return typeof ss === Cs
    }

    function ws(ss, Cs) {
      return Object.prototype.toString.call(ss) === `[object ${Cs}]`
    }

    function Xs(ss, Cs) {
      try {
        return ss instanceof Cs
      } catch (ts) {
        return !1
      }
    }
    const As = ss => Ms(ss, "undefined"),
      Ss = ss => Ms(ss, "null"),
      us = ss => Ms(ss, "string"),
      ns = ss => Ms(ss, "number") && !isNaN(ss) || Ms(ss, "bigint"),
      vs = ss => ns(ss) && Number.isInteger(ss),
      ls = ss => Ms(ss, "boolean"),
      Vs = ss => Ms(ss, "symbol"),
      Gs = ss => !Ss(ss) && Ms(ss, "object"),
      as = ss => Ms(ss, "function"),
      Fs = ss => ws(ss, "Array"),
      Bs = ss => ws(ss, "RegExp"),
      bs = ss => as(null === ss || void 0 === ss ? void 0 : ss.then),
      cs = ss => !Gs(ss) && !as(ss),
      Ks = "undefined" !== typeof Event,
      Rs = ss => Ks && Xs(ss, Event),
      Ls = "undefined" !== typeof Error,
      gs = ss => Ls && Xs(ss, Error),
      Us = ss => ws(ss, "ErrorEvent"),
      ys = ss => ws(ss, "DOMError"),
      Ws = ss => ws(ss, "DOMException"),
      is = "undefined" !== typeof Element,
      rs = ss => is && Xs(ss, Element),
      Zs = "undefined" !== typeof Map,
      Qs = ss => Zs && Xs(ss, Map),
      Is = ss => Gs(ss) && "nativeEvent" in ss && "preventDefault" in ss && "stopPropagation" in ss;

    function Ys(ss) {
      return null == ss || (Fs(ss) || us(ss) ? 0 === ss.length : !!Gs(ss) && 0 === Object.keys(ss).length)
    }

    function ds() {
      return Hs.transports.transports.flatMap((ss => ss.getIgnoreUrls()))
    }

    function es() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return ds().some((Cs => ss && null != ss.match(Cs)))
    }

    function Ns(ss) {
      return us(ss) ? ss : ss instanceof URL ? ss.href : !Ys(ss) && as(null === ss || void 0 === ss ? void 0 : ss.toString) ? ss.toString() : void 0
    }
    const ms = "sessionStorage",
      sC = "localStorage";

    function CC(ss) {
      try {
        let Cs;
        Cs = window[ss];
        const ts = "__faro_storage_test__";
        return Cs.setItem(ts, ts), Cs.removeItem(ts), !0
      } catch (ts) {
        var Cs;
        return null === (Cs = Hs.internalLogger) || void 0 === Cs || Cs.info(`Web storage of type ${ss} is not available. Reason: ${ts}`), !1
      }
    }

    function tC(ss, Cs) {
      return OC(Cs) ? window[Cs].getItem(ss) : null
    }

    function kC(ss, Cs, ts) {
      if (OC(ts)) try {
        window[ts].setItem(ss, Cs)
      } catch (ks) {}
    }

    function oC(ss, Cs) {
      OC(Cs) && window[Cs].removeItem(ss)
    }
    const EC = CC(sC),
      PC = CC(ms);

    function OC(ss) {
      return ss === sC ? EC : ss === ms && PC
    }

    function zC(ss) {
      return zC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, zC(ss)
    }

    function hC(ss) {
      var Cs = function(ss, Cs) {
        if ("object" != zC(ss) || !ss) return ss;
        var ts = ss[Symbol.toPrimitive];
        if (void 0 !== ts) {
          var ks = ts.call(ss, Cs || "default");
          if ("object" != zC(ks)) return ks;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Cs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == zC(Cs) ? Cs : Cs + ""
    }

    function pC(ss, Cs, ts) {
      return (Cs = hC(Cs)) in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function xC(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function DC(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? xC(Object(ts), !0).forEach((function(Cs) {
          pC(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : xC(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }

    function qC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hs;
      var Cs, ts, ks;
      const os = ss.config.sessionTracking,
        Es = null !== (Cs = null !== (ts = null === os || void 0 === os || null === (ks = os.sampler) || void 0 === ks ? void 0 : ks.call(os, {
          metas: ss.metas.value
        })) && void 0 !== ts ? ts : null === os || void 0 === os ? void 0 : os.samplingRate) && void 0 !== Cs ? Cs : 1,
        Ps = "number" === typeof Es ? function(ss) {
          return Math.min(1, Math.max(0, ss))
        }(Es) : 0;
      if (!(Ps > 0)) return !1;
      if (1 === Ps) return !0;
      try {
        const ss = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ss || void 0 === ss ? void 0 : ss.getRandomValues)) {
          const Cs = new Uint32Array(1);
          return ss.getRandomValues(Cs), Cs[0] / Math.pow(2, 32) < Ps
        }
      } catch (Os) {}
      return Math.random() < Ps
    }

    function fC() {
      return Date.now()
    }

    function HC() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function TC() {
      return (new Date).toISOString()
    }

    function MC(ss) {
      return new Date(ss).toISOString()
    }
    const wC = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function XC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Cs = new Uint32Array(ss),
        ts = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === ts || void 0 === ts ? void 0 : ts.getRandomValues) ts.getRandomValues(Cs);
      else
        for (let os = 0; os < ss; os++) Cs[os] = Math.floor(4294967296 * Math.random());
      let ks = "";
      for (let os = 0; os < ss; os++) ks += wC[Cs[os] % 59];
      return ks
    }

    function AC(ss, Cs) {
      if (ss === Cs) return !0;
      if (Ms(ss, "number") && isNaN(ss)) return Ms(Cs, "number") && isNaN(Cs);
      const ts = Fs(ss),
        ks = Fs(Cs);
      if (ts !== ks) return !1;
      if (ts && ks) {
        const ts = ss.length;
        if (ts !== Cs.length) return !1;
        for (let ks = ts; 0 !== ks--;)
          if (!AC(ss[ks], Cs[ks])) return !1;
        return !0
      }
      const os = Gs(ss),
        Es = Gs(Cs);
      if (os !== Es) return !1;
      if (ss && Cs && os && Es) {
        const ts = Object.keys(ss),
          ks = Object.keys(Cs);
        if (ts.length !== ks.length) return !1;
        for (let ss of ts)
          if (!ks.includes(ss)) return !1;
        for (let os of ts)
          if (!AC(ss[os], Cs[os])) return !1;
        return !0
      }
      return !1
    }
    const SC = "click",
      uC = "navigation",
      nC = "view_changed",
      vC = "session_start",
      lC = "session_resume",
      VC = "session_extend",
      GC = "service_name_override",
      aC = "route_change";

    function FC() {
      let {
        sessionId: ss,
        started: Cs,
        lastActivity: ts,
        isSampled: ks = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, os = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs;
      var Es;
      const Ps = fC(),
        Os = null === (Es = os.config) || void 0 === Es || null === (Es = Es.sessionTracking) || void 0 === Es ? void 0 : Es.generateSessionId;
      return null == ss && (ss = "function" === typeof Os ? Os() : XC()), {
        sessionId: ss,
        lastActivity: null !== ts && void 0 !== ts ? ts : Ps,
        started: null !== Cs && void 0 !== Cs ? Cs : Ps,
        isSampled: ks
      }
    }

    function BC(ss) {
      if (null == ss) return !1;
      const Cs = fC();
      return Cs - ss.started < 144e5 && Cs - ss.lastActivity < Ps
    }

    function bC(ss) {
      let {
        fetchUserSession: Cs,
        storeUserSession: ts,
        adoptSession: ks,
        updateInterval: os = 0
      } = ss, Os = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs, zs = 0;
      return function() {
        let {
          forceSessionExtend: ss = !1,
          refreshActivity: hs = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ps, xs;
        if (!Cs || !ts) return;
        const Ds = fC();
        if (!ss && Ds < zs && zs - Ds <= os) return;
        const qs = Os.config.sessionTracking,
          fs = null === qs || void 0 === qs ? void 0 : qs.persistent;
        if (fs && !EC || !fs && !PC) return;
        const Hs = Cs();
        if (zs = Math.min(Ds + os, (null !== (ps = null === Hs || void 0 === Hs ? void 0 : Hs.started) && void 0 !== ps ? ps : Ds) + Es, (null !== (xs = null === Hs || void 0 === Hs ? void 0 : Hs.lastActivity) && void 0 !== xs ? xs : Ds) + Ps), !1 === ss && BC(Hs)) {
          var Ts;
          hs && ts(DC(DC({}, Hs), {}, {
            lastActivity: Ds
          }));
          const ss = null === (Ts = Os.metas.value.session) || void 0 === Ts ? void 0 : Ts.id;
          null != ks && null != Hs.sessionMeta && Hs.sessionId !== ss && ks(Hs.sessionMeta)
        } else {
          var Ms, ws, Xs;
          let ss = KC(FC({
            isSampled: qC(Os)
          }, Os), Hs, Os);
          zs = Ds + os, ts(ss), null === (Ms = Os.api) || void 0 === Ms || Ms.setSession(ss.sessionMeta), null === qs || void 0 === qs || null === (ws = qs.onSessionChange) || void 0 === ws || ws.call(qs, null !== (Xs = null === Hs || void 0 === Hs ? void 0 : Hs.sessionMeta) && void 0 !== Xs ? Xs : null, ss.sessionMeta)
        }
      }
    }

    function cC(ss) {
      let Cs, {
          fetchUserSession: ts,
          storeUserSession: ks,
          updateInterval: os = 0
        } = ss,
        Es = 0;
      return ss => {
        const Ps = fC();
        if (ss === Cs && Ps < Es && Es - Ps <= os) return;
        Cs = ss, Es = Ps + os;
        const Os = ts();
        (null === Os || void 0 === Os ? void 0 : Os.sessionId) === ss && BC(Os) && ks(DC(DC({}, Os), {}, {
          lastActivity: Ps
        }))
      }
    }

    function KC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hs;
      var ks, os, Es, Ps, Os, zs;
      const hs = DC(DC({}, ss), {}, {
          sessionMeta: {
            id: ss.sessionId,
            attributes: LC(DC(DC(DC({}, null === (ks = ts.config.sessionTracking) || void 0 === ks || null === (ks = ks.session) || void 0 === ks ? void 0 : ks.attributes), null !== (os = null === (Es = ts.metas.value.session) || void 0 === Es ? void 0 : Es.attributes) && void 0 !== os ? os : {}), {}, {
              isSampled: ss.isSampled.toString()
            }))
          }
        }),
        ps = null !== (Ps = null === (Os = ts.metas.value.session) || void 0 === Os ? void 0 : Os.overrides) && void 0 !== Ps ? Ps : null === Cs || void 0 === Cs || null === (zs = Cs.sessionMeta) || void 0 === zs ? void 0 : zs.overrides;
      Ys(ps) || (hs.sessionMeta.overrides = ps);
      const xs = null === Cs || void 0 === Cs ? void 0 : Cs.sessionId;
      return null != xs && (hs.sessionMeta.attributes.previousSession = xs), hs
    }

    function RC(ss) {
      let {
        fetchUserSession: Cs,
        storeUserSession: ts
      } = ss, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs, os = !1;
      return function(ss) {
        if (os) return;
        const Es = ss.session,
          Ps = Cs();
        let Os = null === Es || void 0 === Es ? void 0 : Es.id;
        const zs = null === Es || void 0 === Es ? void 0 : Es.attributes,
          hs = null === Es || void 0 === Es ? void 0 : Es.overrides,
          ps = null === Ps || void 0 === Ps ? void 0 : Ps.sessionMeta,
          xs = null === ps || void 0 === ps ? void 0 : ps.overrides,
          Ds = !!hs && !AC(hs, xs),
          qs = !!zs && !AC(zs, null === ps || void 0 === ps ? void 0 : ps.attributes);
        if (Es && Os !== (null === Ps || void 0 === Ps ? void 0 : Ps.sessionId) || qs || Ds) {
          var fs, Hs;
          const ss = null != Ps && Os === Ps.sessionId,
            Cs = KC(ss ? Ps : FC({
              sessionId: Os,
              isSampled: qC(ks)
            }, ks), Ps, ks),
            Es = null === Ps || void 0 === Ps || null === (fs = Ps.sessionMeta) || void 0 === fs || null === (fs = fs.attributes) || void 0 === fs ? void 0 : fs.previousSession;
          ss && null != Es && Es !== Cs.sessionId && (Cs.sessionMeta.attributes.previousSession = Es), (null === (Hs = Cs.sessionMeta.attributes) || void 0 === Hs ? void 0 : Hs.previousSession) === Cs.sessionId && delete Cs.sessionMeta.attributes.previousSession, ts(Cs),
            function(ss, Cs) {
              let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var os, Es, Ps;
              if (!Cs) return;
              const Os = ts.serviceName,
                zs = null !== (os = null !== (Es = ks.serviceName) && void 0 !== Es ? Es : null === (Ps = ss.metas.value.app) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== os ? os : "";
              Os && Os !== zs && ss.api.pushEvent(GC, {
                serviceName: Os,
                previousServiceName: zs
              })
            }(ks, Ds, hs, xs), os = !0;
          try {
            ks.api.setSession(Cs.sessionMeta)
          } finally {
            os = !1
          }
        }
      }
    }

    function LC(ss) {
      const Cs = {};
      for (const ts of Object.keys(ss)) {
        const ks = ss[ts];
        void 0 !== ks && (Cs[ts] = ks)
      }
      return Cs
    }

    function gC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ss && void 0 !== ss ? ss : {}, function() {
        const ss = new WeakSet;
        return function(Cs, ts) {
          if (Gs(ts) && null !== ts) {
            if (ss.has(ts)) return null;
            ss.add(ts)
          }
          return ts
        }
      }())
    }

    function UC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Cs = {};
      for (const [ts, ks] of Object.entries(ss)) Cs[ts] = Gs(ks) && null !== ks ? gC(ks) : String(ks);
      return Cs
    }
    var yC = class ss {
      constructor() {
        var Cs = this;
        let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hs;
        this.context = ts, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ss => {
          this.adopting = !0;
          try {
            var Cs;
            null === (Cs = this.context.api) || void 0 === Cs || Cs.setSession(ss)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Cs.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = cC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Os
        }), this.updateUserSession = bC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Os
        }, ts), this.init()
      }
      static removeUserSession() {
        oC(os, ss.storageTypeLocal)
      }
      static storeUserSession(Cs) {
        kC(os, gC(Cs), ss.storageTypeLocal)
      }
      static fetchUserSession() {
        const Cs = tC(os, ss.storageTypeLocal);
        return Cs ? JSON.parse(Cs) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Cs = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Cs && this.recordActivity(Cs)
          }
        })), this.context.metas.addListener(RC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    yC.storageTypeLocal = sC;
    var WC = class ss {
      constructor() {
        var Cs = this;
        let ts = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hs;
        this.context = ts, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Cs.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = cC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Os
        }), this.updateUserSession = bC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Os
        }, ts), this.init()
      }
      static removeUserSession() {
        oC(os, ss.storageTypeSession)
      }
      static storeUserSession(Cs) {
        kC(os, gC(Cs), ss.storageTypeSession)
      }
      static fetchUserSession() {
        const Cs = tC(os, ss.storageTypeSession);
        return Cs ? JSON.parse(Cs) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Cs = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Cs && this.recordActivity(Cs)
          }
        })), this.context.metas.addListener(RC({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    WC.storageTypeSession = ms;
    const iC = new WeakMap;

    function rC(ss) {
      let Cs = iC.get(ss);
      if (!Cs) {
        let ts = [],
          ks = [];
        Cs = {
          addSessionUpdateListener: ss => {
            ts.push(ss)
          },
          removeSessionUpdateListener: ss => {
            ts = ts.filter((Cs => Cs !== ss))
          },
          notifySessionUpdate: ss => {
            ts.forEach((Cs => Cs(ss)))
          },
          shouldCapture: () => ks.every((ss => ss())),
          addCaptureFilter: ss => {
            ks.push(ss)
          },
          removeCaptureFilter: ss => {
            ks = ks.filter((Cs => Cs !== ss))
          }
        }, iC.set(ss, Cs)
      }
      return Cs
    }
    var ZC = class {
      constructor(ss, Cs, ts) {
        this.metas = ss, this.transports = Cs, this.onActivate = ts, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ss => {
          var Cs, ts, ks;
          const os = this.pending;
          var Es, Ps;
          if ("overrides" === ss.type) return void(this.pending = {
            reset: null !== (Es = null === os || void 0 === os ? void 0 : os.reset) && void 0 !== Es && Es,
            inheritOverrides: null === (Ps = null === os || void 0 === os ? void 0 : os.inheritOverrides) || void 0 === Ps || Ps,
            session: DC(DC({}, null === os || void 0 === os ? void 0 : os.session), {}, {
              overrides: DC(DC({}, null === os || void 0 === os ? void 0 : os.session.overrides), ss.overrides)
            })
          });
          const Os = ss.session,
            zs = Ys(Os) || null != Os && "id" in Os && !Os.id,
            hs = null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.overrides) && void 0 !== Cs ? Cs : null === os || void 0 === os ? void 0 : os.session.overrides;
          this.pending = {
            reset: zs || !(null === Os || void 0 === Os ? void 0 : Os.id) && null !== (ts = null === os || void 0 === os ? void 0 : os.reset) && void 0 !== ts && ts,
            inheritOverrides: !(!ss.overrides && void 0 !== (null === Os || void 0 === Os ? void 0 : Os.overrides)) && (null === (ks = null === os || void 0 === os ? void 0 : os.inheritOverrides) || void 0 === ks || ks),
            session: {
              id: null === Os || void 0 === Os ? void 0 : Os.id,
              attributes: (null === Os || void 0 === Os ? void 0 : Os.attributes) && DC({}, Os.attributes),
              overrides: ss.overrides ? DC(DC({}, null === os || void 0 === os ? void 0 : os.session.overrides), ss.overrides) : hs && DC({}, hs)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ss, Cs;
        this.waiting = !0, rC(this.metas).addSessionUpdateListener(this.recordUpdate), rC(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ss = (Cs = this.metas).addCaptureListener) || void 0 === ss || ss.call(Cs, this.activate), this.activate()
      }
      destroy() {
        var ss, Cs;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), rC(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ss = (Cs = this.metas).removeCaptureListener) || void 0 === ss || ss.call(Cs, this.activate), rC(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function QC(ss) {
      return (null === ss || void 0 === ss ? void 0 : ss.persistent) ? yC : WC
    }

    function JC() {}
    let IC = function(ss) {
      return ss[ss.OFF = 0] = "OFF", ss[ss.ERROR = 1] = "ERROR", ss[ss.WARN = 2] = "WARN", ss[ss.INFO = 3] = "INFO", ss[ss.VERBOSE = 4] = "VERBOSE", ss
    }({});
    const YC = {
        debug: JC,
        error: JC,
        info: JC,
        prefix: "Faro",
        warn: JC
      },
      dC = 1;

    function eC(ss) {
      return eC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, eC(ss)
    }

    function NC(ss) {
      var Cs = function(ss, Cs) {
        if ("object" != eC(ss) || !ss) return ss;
        var ts = ss[Symbol.toPrimitive];
        if (void 0 !== ts) {
          var ks = ts.call(ss, Cs || "default");
          if ("object" != eC(ks)) return ks;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Cs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == eC(Cs) ? Cs : Cs + ""
    }

    function mC(ss, Cs, ts) {
      return (Cs = NC(Cs)) in ss ? Object.defineProperty(ss, Cs, {
        value: ts,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Cs] = ts, ss
    }

    function jC(ss, Cs) {
      var ts = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var ks = Object.getOwnPropertySymbols(ss);
        Cs && (ks = ks.filter((function(Cs) {
          return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
        }))), ts.push.apply(ts, ks)
      }
      return ts
    }

    function st(ss) {
      for (var Cs = 1; Cs < arguments.length; Cs++) {
        var ts = null != arguments[Cs] ? arguments[Cs] : {};
        Cs % 2 ? jC(Object(ts), !0).forEach((function(Cs) {
          mC(ss, Cs, ts[Cs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : jC(Object(ts)).forEach((function(Cs) {
          Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(ts, Cs))
        }))
      }
      return ss
    }
    const Ct = st({}, console);
    var tt = class {
        constructor() {
          this.unpatchedConsole = Ct, this.internalLogger = YC, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.internalLogger.debug(`${this.name}\n`, ...Cs)
        }
        logInfo() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.internalLogger.info(`${this.name}\n`, ...Cs)
        }
        logWarn() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.internalLogger.warn(`${this.name}\n`, ...Cs)
        }
        logError() {
          for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
          this.internalLogger.error(`${this.name}\n`, ...Cs)
        }
      },
      kt = class extends tt {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ot = "2.12.1";
    var Et = class extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ot, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ss) {
        var Cs;
        const ts = ss.session;
        if (ts && ts.id !== (null === (Cs = this.notifiedSession) || void 0 === Cs ? void 0 : Cs.id)) {
          var ks;
          if (this.isAdoptingSession()) return void(this.notifiedSession = ts);
          if (this.notifiedSession && this.notifiedSession.id === (null === (ks = ts.attributes) || void 0 === ks ? void 0 : ks.previousSession)) return this.api.pushEvent(VC, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = ts);
          this.notifiedSession = ts, this.api.pushEvent(vC, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ss, Cs, ts) {
        const ks = null === ts || void 0 === ts ? void 0 : ts.session;
        let os, Es, Ps = ss.fetchUserSession();
        if (Cs.persistent && Cs.maxSessionPersistenceTime && Ps) {
          const ss = fC();
          Ps.lastActivity < ss - Cs.maxSessionPersistenceTime && (yC.removeUserSession(), Ps = null)
        }
        const Os = BC(Ps);
        if ((null === ts || void 0 === ts ? void 0 : ts.reset) || !Os || (null === ks || void 0 === ks ? void 0 : ks.id) && ks.id !== (null === Ps || void 0 === Ps ? void 0 : Ps.sessionId)) {
          var zs, hs, ps, xs, Ds, qs;
          Es = FC({
            sessionId: (null === ts || void 0 === ts ? void 0 : ts.reset) ? void 0 : null !== (zs = null === ks || void 0 === ks ? void 0 : ks.id) && void 0 !== zs ? zs : null === (hs = Cs.session) || void 0 === hs ? void 0 : hs.id,
            isSampled: qC(this)
          }, this);
          const ss = Es.sessionId,
            fs = ts && Os ? null === Ps || void 0 === Ps || null === (ps = Ps.sessionMeta) || void 0 === ps ? void 0 : ps.overrides : void 0,
            Hs = fs ? DC(DC({}, null === (xs = Cs.session) || void 0 === xs ? void 0 : xs.overrides), fs) : null === (Ds = Cs.session) || void 0 === Ds ? void 0 : Ds.overrides;
          Es.sessionMeta = DC({
            id: ss,
            attributes: DC({
              isSampled: Es.isSampled.toString()
            }, null === (qs = Cs.session) || void 0 === qs ? void 0 : qs.attributes)
          }, Hs ? {
            overrides: Hs
          } : {}), os = vC
        } else {
          var fs, Hs;
          const ss = null === Ps || void 0 === Ps ? void 0 : Ps.sessionId;
          Es = FC({
            sessionId: ss,
            isSampled: Ps.isSampled || !1,
            started: null === Ps || void 0 === Ps ? void 0 : Ps.started
          }, this);
          const ts = null === Ps || void 0 === Ps ? void 0 : Ps.sessionMeta,
            ks = DC(DC({}, null === (fs = Cs.session) || void 0 === fs ? void 0 : fs.overrides), null === ts || void 0 === ts ? void 0 : ts.overrides);
          Es.sessionMeta = DC(DC({}, Cs.session), {}, {
            id: ss,
            attributes: DC(DC(DC({}, null === (Hs = Cs.session) || void 0 === Hs ? void 0 : Hs.attributes), null === ts || void 0 === ts ? void 0 : ts.attributes), {}, {
              isSampled: Es.isSampled.toString()
            }),
            overrides: ks
          }), os = lC
        }
        var Ts;
        if (ks && (Es.sessionMeta = DC(DC({}, Es.sessionMeta), {}, {
            attributes: DC(DC(DC({}, null === (Ts = Es.sessionMeta) || void 0 === Ts ? void 0 : Ts.attributes), ks.attributes), {}, {
              isSampled: Es.isSampled.toString()
            })
          }), ks.overrides)) {
          const ss = (null === ts || void 0 === ts ? void 0 : ts.inheritOverrides) ? DC(DC({}, Es.sessionMeta.overrides), ks.overrides) : ks.overrides;
          Object.keys(ss).length > 0 ? Es.sessionMeta.overrides = ss : delete Es.sessionMeta.overrides
        }
        return {
          initialSession: Es,
          lifecycleType: os
        }
      }
      registerBeforeSendHook(ss) {
        var Cs;
        this.beforeSendHook = Cs => {
          var ts, ks;
          const os = null === (ts = Cs.meta.session) || void 0 === ts ? void 0 : ts.id;
          os && !this.transports.isPaused() && ss(os);
          const Es = null === (ks = Cs.meta.session) || void 0 === ks ? void 0 : ks.attributes;
          if (Es && "true" === (null === Es || void 0 === Es ? void 0 : Es.isSampled)) {
            var Ps;
            let ss = JSON.parse(JSON.stringify(Cs));
            const ts = null === (Ps = ss.meta.session) || void 0 === Ps ? void 0 : Ps.attributes;
            var Os;
            if (null === ts || void 0 === ts || delete ts.isSampled, 0 === Object.keys(null !== ts && void 0 !== ts ? ts : {}).length) null === (Os = ss.meta.session) || void 0 === Os || delete Os.attributes;
            return ss
          }
          return null
        }, null === (Cs = this.transports) || void 0 === Cs || Cs.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ss;
        this.logDebug("init session instrumentation");
        const Cs = document.prerendering;
        var ts;
        if ((null === (ss = this.config.sessionTracking) || void 0 === ss ? void 0 : ss.enabled) && (Cs || this.prerenderSession)) return null !== (ts = this.prerenderSession) && void 0 !== ts || (this.prerenderSession = new ZC(this.metas, this.transports, (ss => {
          this.prerenderSession = void 0, this.initializeSession(ss)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ss) {
        const Cs = this.config.sessionTracking;
        if (null === Cs || void 0 === Cs ? void 0 : Cs.enabled) {
          var ts, ks;
          const os = QC(Cs),
            Es = new os(this);
          this.isAdoptingSession = Es.isAdopting, this.registerBeforeSendHook(Es.recordActivity);
          const {
            initialSession: Ps,
            lifecycleType: Os
          } = this.createInitialSession(os, Cs, ss);
          os.storeUserSession(Ps);
          const zs = Ps.sessionMeta;
          this.notifiedSession = zs, this.api.setSession(zs), this.captureListener = () => {
            this.transports.isPaused() || Es.updateSession({
              refreshActivity: !1
            })
          }, null === (ts = (ks = this.metas).addCaptureListener) || void 0 === ts || ts.call(ks, this.captureListener), Os === vC && this.api.pushEvent(vC, {}, void 0, {
            skipDedupe: !0
          }), Os === lC && this.api.pushEvent(lC, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ss, Cs, ts;
        (null === (ss = this.prerenderSession) || void 0 === ss || ss.destroy(), this.captureListener) && (null === (Cs = (ts = this.metas).removeCaptureListener) || void 0 === Cs || Cs.call(ts, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Pt(ss, Cs, ts, ks) {
      const os = {
        filename: ss || document.location.href,
        function: Cs || "?"
      };
      return void 0 !== ts && (os.lineno = ts), void 0 !== ks && (os.colno = ks), os
    }
    const Ot = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      zt = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ht = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      pt = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      xt = "safari-extension",
      Dt = "safari-web-extension",
      qt = /Minified React error #\d+;/i;

    function ft(ss, Cs) {
      const ts = null === ss || void 0 === ss ? void 0 : ss.includes(xt),
        ks = !ts && (null === ss || void 0 === ss ? void 0 : ss.includes("safari-web-extension"));
      return ts || ks ? [(null === ss || void 0 === ss ? void 0 : ss.includes("@")) ? ss.split("@")[0] : ss, ts ? `${xt}:${Cs}` : `${Dt}:${Cs}`] : [ss, Cs]
    }
    const Ht = 1024;

    function Tt(ss) {
      let Cs = [];
      ss.stacktrace ? Cs = ss.stacktrace.split("\n").filter(((ss, Cs) => Cs % 2 === 0)) : ss.stack && (Cs = ss.stack.split("\n"));
      const ts = Cs.reduce(((Cs, ts, ks) => {
        if (ts.length > Ht) return Cs;
        let os, Es, Ps, Os, zs;
        if (os = Ot.exec(ts)) {
          if (Es = os[1], Ps = os[2], Os = os[3], zs = os[4], null === Ps || void 0 === Ps ? void 0 : Ps.startsWith("eval")) {
            const ss = zt.exec(Ps);
            ss && (Ps = ss[1], Os = ss[2], zs = ss[3])
          }
          Ps = (null === Ps || void 0 === Ps ? void 0 : Ps.startsWith("address at ")) ? Ps.substring(11) : Ps, [Es, Ps] = ft(Es, Ps)
        } else if (os = ht.exec(ts)) {
          if (Es = os[1], Ps = os[3], Os = os[4], zs = os[5], Ps && Ps.includes(" > eval")) {
            const ss = pt.exec(Ps);
            ss && (Es = Es || "eval", Ps = ss[1], Os = ss[2])
          } else 0 === ks && !zs && ns(ss.columnNumber) && (zs = String(ss.columnNumber + 1));
          [Es, Ps] = ft(Es, Ps)
        }
        return (Ps || Es) && Cs.push(Pt(Ps, Es, Os ? Number(Os) : void 0, zs ? Number(zs) : void 0)), Cs
      }), []);
      return qt.test(ss.message) ? ts.slice(1) : ts
    }

    function Mt(ss) {
      return {
        frames: Tt(ss)
      }
    }
    const wt = "http-request-start",
      Xt = "http-request-end";
    var At = class ss {
      constructor() {
        this.subscribers = []
      }
      subscribe(ss) {
        return this.subscribers.push(ss), {
          unsubscribe: () => this.unsubscribe(ss)
        }
      }
      unsubscribe(ss) {
        this.subscribers = this.subscribers.filter((Cs => Cs !== ss))
      }
      notify(ss) {
        this.subscribers.forEach((Cs => Cs(ss)))
      }
      first() {
        const Cs = new ss,
          ts = ss => {
            Cs.notify(ss), ks.unsubscribe()
          },
          ks = this.subscribe(ts),
          os = Cs.unsubscribe.bind(Cs);
        return this.withUnsubscribeOverride(Cs, os, ts)
      }
      takeWhile(Cs) {
        const ts = new ss,
          ks = ss => {
            Cs(ss) ? ts.notify(ss) : ts.unsubscribe(ks)
          };
        this.subscribe(ks);
        const os = ts.unsubscribe.bind(ts);
        return this.withUnsubscribeOverride(ts, os, ks)
      }
      filter(Cs) {
        const ts = new ss,
          ks = ss => {
            Cs(ss) && ts.notify(ss)
          };
        this.subscribe(ks);
        const os = ts.unsubscribe.bind(ts);
        return this.withUnsubscribeOverride(ts, os, ks)
      }
      merge() {
        const Cs = new ss,
          ts = [];
        for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
        os.forEach((ss => {
          const ks = ss.subscribe((ss => {
            Cs.notify(ss)
          }));
          ts.push(ks)
        }));
        const Ps = Cs.unsubscribeAll.bind(Cs);
        return Cs.unsubscribe = () => {
          ts.forEach((ss => ss.unsubscribe())), Ps()
        }, Cs
      }
      withUnsubscribeOverride(ss, Cs, ts) {
        return ss.unsubscribe = ss => {
          Cs(ss), this.unsubscribe(ts)
        }, ss
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let St = function(ss) {
      return ss.TRACE = "trace", ss.DEBUG = "debug", ss.INFO = "info", ss.LOG = "log", ss.WARN = "warn", ss.ERROR = "error", ss
    }({});
    const ut = "log",
      nt = ["trace", "debug", "info", "log", "warn", "error"];
    let vt, lt = !1;
    const Vt = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Gt = "Error",
      Ft = ss => ss.map((ss => Gs(ss) ? gC(ss) : String(ss))).join(" ");

    function Bt(ss) {
      let Cs, ts, ks, os, Es = [];
      if (Us(ss) && ss.error) Cs = ss.error.message, ts = ss.error.name, Es = Tt(ss.error);
      else if ((ks = ys(ss)) || Ws(ss)) {
        const {
          name: os,
          message: Es
        } = ss;
        ts = null !== os && void 0 !== os ? os : ks ? "DOMError" : "DOMException", Cs = Es ? `${ts}: ${Es}` : ts
      } else gs(ss) ? (ts = ss.name, Cs = ss.message, Es = Tt(ss)) : (Gs(ss) || (os = Rs(ss))) && (ts = os ? ss.constructor.name : void 0, Cs = `Non-Error exception captured with keys: ${Object.keys(ss)}`);
      return [Cs, ts, Es]
    }

    function bt(ss) {
      const [Cs, ts, ks, os, Es] = ss;
      let Ps, Os, zs = [];
      const hs = us(Cs),
        ps = Pt(ts, "?", ks, os);
      return Es || !hs ? ([Ps, Os, zs] = Bt(null !== Es && void 0 !== Es ? Es : Cs), 0 === zs.length && (zs = [ps])) : hs && ([Ps, Os] = function(ss) {
        var Cs, ts;
        const ks = ss.match(Vt),
          os = null !== (Cs = null === ks || void 0 === ks ? void 0 : ks[1]) && void 0 !== Cs ? Cs : Gt;
        return [null !== (ts = null === ks || void 0 === ks ? void 0 : ks[2]) && void 0 !== ts ? ts : ss, os]
      }(Cs), zs = [ps]), {
        value: Ps,
        type: Os,
        stackFrames: zs
      }
    }

    function ct(ss, Cs) {
      return gs(ss[0]) ? bt(ss) : {
        value: Cs(ss)
      }
    }
    const Kt = ss => ss.map((ss => {
      try {
        return String(ss)
      } catch (Cs) {
        return ""
      }
    })).join(" ");
    var Rt = class ss extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ot, this.errorSerializer = Kt
      }
      initialize() {
        var Cs, ts;
        const ks = this.config.consoleInstrumentation,
          os = (null === ks || void 0 === ks ? void 0 : ks.serializeErrors) || !!(null === ks || void 0 === ks ? void 0 : ks.errorSerializer);
        this.errorSerializer = os ? null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.errorSerializer) && void 0 !== Cs ? Cs : Ft : Kt;
        const Es = null !== (ts = null === ks || void 0 === ks ? void 0 : ks.disabledLevels) && void 0 !== ts ? ts : ss.defaultDisabledLevels,
          Ps = function(ss) {
            if (vt || (vt = new At), !lt) {
              const Cs = null !== ss && void 0 !== ss ? ss : Ct;
              nt.forEach((ss => {
                console[ss] = function() {
                  for (var ts, ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
                  vt.notify({
                    type: "console",
                    level: ss,
                    args: os
                  }), null === (ts = Cs[ss]) || void 0 === ts || ts.apply(console, os)
                }
              })), lt = !0
            }
            return vt
          }(this.unpatchedConsole);
        this.subscription = Ps.subscribe((Cs => {
          let {
            level: ts,
            args: os
          } = Cs;
          if (!Es.includes(ts)) try {
            if (ts !== St.ERROR || (null === ks || void 0 === ks ? void 0 : ks.consoleErrorAsLog))
              if (ts === St.ERROR && (null === ks || void 0 === ks ? void 0 : ks.consoleErrorAsLog)) {
                const {
                  value: Cs,
                  type: ks,
                  stackFrames: Es
                } = ct(os, this.errorSerializer);
                this.api.pushLog(Cs ? [ss.consoleErrorPrefix + Cs] : os, {
                  level: ts,
                  context: {
                    value: null !== Cs && void 0 !== Cs ? Cs : "",
                    type: null !== ks && void 0 !== ks ? ks : "",
                    stackFrames: (null === Es || void 0 === Es ? void 0 : Es.length) ? Ft(Es) : ""
                  }
                })
              } else this.api.pushLog(os, {
                level: ts
              });
            else {
              const {
                value: Cs,
                type: ts,
                stackFrames: ks
              } = ct(os, this.errorSerializer);
              if (Cs && !ts && !ks) return void this.api.pushError(new Error(ss.consoleErrorPrefix + Cs));
              this.api.pushError(new Error(ss.consoleErrorPrefix + Cs), {
                type: ts,
                stackFrames: ks
              })
            }
          } catch (Ps) {
            this.logError(Ps)
          }
        }))
      }
      destroy() {
        var ss;
        null === (ss = this.subscription) || void 0 === ss || ss.unsubscribe(), this.subscription = void 0
      }
    };
    Rt.defaultDisabledLevels = [St.DEBUG, St.TRACE, St.LOG], Rt.consoleErrorPrefix = "console.error: ";
    const Lt = [];
    var gt = class extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ot
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ss) {
            const Cs = window.onerror;
            window.onerror = function() {
              for (var ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
              try {
                const {
                  value: Cs,
                  type: ts,
                  stackFrames: os
                } = bt(ks), Es = ks[4];
                if (Cs) {
                  const ks = {
                    type: ts,
                    stackFrames: os
                  };
                  null != Es && (ks.originalError = Es), ss.pushError(new Error(Cs), ks)
                }
              } finally {
                null === Cs || void 0 === Cs || Cs.apply(window, ks)
              }
            }
          }(this.api),
          function(ss) {
            const Cs = Cs => {
              var ts;
              let ks, os, Es = Cs;
              if (Es.reason) Es = Cs.reason;
              else if (null === (ts = Cs.detail) || void 0 === ts ? void 0 : ts.reason) {
                var Ps;
                Es = null === (Ps = Cs.detail) || void 0 === Ps ? void 0 : Ps.reason
              }
              let Os = [];
              cs(Es) ? (ks = `Non-Error promise rejection captured with value: ${String(Es)}`, os = "UnhandledRejection") : [ks, os, Os] = Bt(Es), ks && ss.pushError(new Error(ks), {
                type: os,
                stackFrames: Os
              })
            };
            window.addEventListener("unhandledrejection", Cs), Lt.push(Cs)
          }(this.api)
      }
    };
    const Ut = "unknown";
    var yt = class extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ot, this.waitingForActivation = !1, this.sendViewChangedEvent = ss => {
          var Cs;
          if (this.waitingForActivation || document.prerendering) return;
          const ts = ss.view;
          if (ts && ts.name !== (null === (Cs = this.notifiedView) || void 0 === Cs ? void 0 : Cs.name)) {
            var ks, os, Es;
            const ss = null !== (ks = null === (os = this.notifiedView) || void 0 === os ? void 0 : os.name) && void 0 !== ks ? ks : Ut;
            this.notifiedView = ts, this.api.pushEvent(nC, {
              fromView: ss,
              toView: null !== (Es = ts.name) && void 0 !== Es ? Es : Ut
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
    class Wt {
      t;
      o = 0;
      i = [];
      l(ss) {
        if (ss.hadRecentInput) return;
        const Cs = this.i[0],
          ts = this.i.at(-1);
        this.o && Cs && ts && ss.startTime - ts.startTime < 1e3 && ss.startTime - Cs.startTime < 5e3 ? (this.o += ss.value, this.i.push(ss)) : (this.o = ss.value, this.i = [ss]), this.t?.(ss)
      }
    }
    const it = () => {
        const ss = performance.getEntriesByType("navigation")[0];
        if (ss && ss.responseStart > 0 && ss.responseStart < performance.now()) return ss
      },
      rt = ss => {
        if ("loading" === document.readyState) return "loading";
        const Cs = it();
        if (Cs) {
          if (ss < Cs.domInteractive) return "loading";
          if (0 === Cs.domContentLoadedEventStart || ss < Cs.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Cs.domComplete || ss < Cs.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Zt = ss => {
        const Cs = ss.nodeName;
        return 1 === ss.nodeType ? Cs.toLowerCase() : Cs.toUpperCase().replace(/^#/, "")
      },
      Qt = ss => {
        let Cs = "";
        try {
          for (; 9 !== ss?.nodeType;) {
            const ts = ss,
              ks = ts.id ? "#" + ts.id : [Zt(ts), ...Array.from(ts.classList ?? []).sort()].join(".");
            if (Cs.length + ks.length > 99) return Cs || ks;
            if (Cs = Cs ? ks + ">" + Cs : ks, ts.id) break;
            ss = ts.parentNode
          }
        } catch {}
        return Cs
      },
      Jt = new WeakMap;

    function It(ss, Cs) {
      let ts = Jt.get(Cs);
      return ts || (ts = new WeakMap, Jt.set(Cs, ts)), ts.get(ss) || ts.set(ss, new Cs), ts.get(ss)
    }
    let Yt = -1;
    const dt = () => Yt,
      et = ss => {
        addEventListener("pageshow", (Cs => {
          Cs.persisted && (Yt = Cs.timeStamp, ss(Cs))
        }), !0)
      },
      Nt = (ss, Cs, ts, ks) => {
        let os, Es;
        return Ps => {
          Cs.value >= 0 && (Ps || ks) && (Es = Cs.value - (os ?? 0), (Es || void 0 === os) && (os = Cs.value, Cs.delta = Es, Cs.rating = ((ss, Cs) => ss > Cs[1] ? "poor" : ss > Cs[0] ? "needs-improvement" : "good")(Cs.value, ts), ss(Cs)))
        }
      },
      mt = ss => {
        requestAnimationFrame((() => requestAnimationFrame((() => ss()))))
      },
      jt = () => it()?.activationStart ?? 0;
    let sk = -1;
    const Ck = new Set,
      tk = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      kk = ss => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ss.type)
            for (const ss of Ck) ss();
          isFinite(sk) || (sk = "visibilitychange" === ss.type ? ss.timeStamp : 0, removeEventListener("prerenderingchange", kk, !0))
        }
      },
      Ek = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (sk = 1 / 0), sk < 0) {
          const ss = jt(),
            Cs = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Cs => "hidden" === Cs.name && Cs.startTime >= ss))?.startTime;
          sk = Cs ?? tk(), addEventListener("visibilitychange", kk, !0), addEventListener("prerenderingchange", kk, !0), et((() => {
            setTimeout((() => {
              sk = tk()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return sk
          },
          onHidden(ss) {
            Ck.add(ss)
          }
        }
      },
      Pk = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 ? arguments[5] : void 0,
          Ps = arguments.length > 6 ? arguments[6] : void 0;
        const Os = it(),
          zs = Os?.navigationId || 0;
        let hs = "navigate";
        return ts ? hs = ts : dt() >= 0 ? hs = "back-forward-cache" : Os && (document.prerendering || jt() > 0 ? hs = "prerender" : document.wasDiscarded ? hs = "restore" : Os.type && (hs = Os.type.replace(/_/g, "-"))), {
          name: ss,
          value: Cs,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: hs,
          navigationId: ks || zs,
          navigationInteractionId: os,
          navigationURL: Es || Os?.name,
          navigationStartTime: Ps || 0
        }
      },
      Ok = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const ks = ss.filter((ss => PerformanceObserver.supportedEntryTypes.includes(ss)));
          if (ks.length > 0) {
            const ss = new PerformanceObserver((ss => {
              queueMicrotask((() => {
                const ts = ss.getEntries();
                ks.length > 1 && ts.sort(((ss, Cs) => ss.startTime + ss.duration - (Cs.startTime + Cs.duration))), Cs(ts)
              }))
            }));
            for (const Cs of ks) ss.observe({
              type: Cs,
              buffered: !0,
              ...ts
            });
            return ss
          }
        } catch {}
      },
      zk = ss => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ss && ss.reportSoftNavs,
      hk = (ss, Cs) => {
        if (ss.set(Cs.navigationId, Cs), ss.size > 2) {
          const Cs = ss.keys().next().value;
          void 0 !== Cs && ss.delete(Cs)
        }
      },
      pk = ss => {
        let Cs = !1;
        return () => {
          Cs || (ss(), Cs = !0)
        }
      };
    class xk {
      u
    }
    const Dk = ss => {
        document.prerendering ? addEventListener("prerenderingchange", ss, !0) : ss()
      },
      qk = [1800, 3e3],
      fk = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = zk(Cs);
        Dk((() => {
          const ks = It(Cs, xk),
            os = Ek();
          let Es, Ps = Pk("FCP");
          const Os = Ok(["paint"], (ss => {
            for (const Cs of ss) "first-contentful-paint" === Cs.name && (Os.disconnect(), Cs.startTime < os.firstHiddenTime && (Ps.value = Math.max(Cs.startTime - jt(), 0), Ps.entries.push(Cs), Ps.navigationId = Cs.navigationId || Ps.navigationId, Es(!0)))
          }));
          Os && (Es = Nt(ss, Ps, qk, Cs.reportAllChanges), et((ts => {
            Ps = Pk("FCP", -1, "back-forward-cache", Ps.navigationId, Ps.navigationInteractionId, Ps.navigationURL, dt()), Es = Nt(ss, Ps, qk, Cs.reportAllChanges), mt((() => {
              Ps.value = performance.now() - ts.timeStamp, Es(!0)
            }))
          }))), ts && Ok(["soft-navigation"], (ts => {
            ts.forEach((ts => {
              ks.u && ts.navigationId && hk(ks.u, ts);
              const os = Math.max((ts.presentationTime || ts.paintTime || 0) - ts.startTime, 0);
              Ps = Pk("FCP", os, "soft-navigation", ts.navigationId, ts.interactionId, ts.name, ts.startTime), Es = Nt(ss, Ps, qk, Cs.reportAllChanges), Es(!0)
            }))
          }), Cs)
        }))
      },
      Hk = [.1, .25],
      Tk = ss => ss.find((ss => 1 === ss.node?.nodeType)) || ss[0];
    let Mk = 0,
      wk = 1 / 0,
      Xk = 0;
    const Ak = ss => {
      for (const Cs of ss) Cs.interactionId && (wk = Math.min(wk, Cs.interactionId), Xk = Math.max(Xk, Cs.interactionId), Mk = Xk ? (Xk - wk) / 7 + 1 : 0)
    };
    let Sk;
    const uk = () => Sk ? Mk : performance.interactionCount ?? 0;
    class nk {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return uk() - this.h
      }
      D() {
        this.h = uk(), this.v.length = 0, this.p.clear()
      }
      S(ss) {
        const Cs = this.T(),
          ts = Math.min(this.v.length - 1, Math.floor(Cs / 50));
        return !Cs || -1 !== ts || "soft-navigation" !== ss && "back-forward-cache" !== ss ? this.v[ts] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ss) {
        if (this.m?.(ss), !ss.interactionId) return;
        const Cs = this.v.at(-1);
        let ts = this.p.get(ss.interactionId);
        if (ts || this.v.length < 10 || ss.duration > Cs.k) {
          if (ts ? ss.duration > ts.k ? (ts.entries = [ss], ts.k = ss.duration) : ss.duration === ts.k && ss.startTime === ts.entries[0].startTime && ts.entries.push(ss) : (ts = {
              id: ss.interactionId,
              entries: [ss],
              k: ss.duration
            }, this.p.set(ts.id, ts), this.v.push(ts)), this.v.sort(((ss, Cs) => Cs.k - ss.k)), this.v.length > 10) {
            const ss = this.v.splice(10);
            for (const Cs of ss) this.p.delete(Cs.id)
          }
          this.M?.(ts)
        }
      }
    }
    const vk = ss => {
        const Cs = "requestIdleCallback" in globalThis ? 1e3 : 0,
          ts = globalThis.requestIdleCallback || setTimeout,
          ks = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ss();
        else {
          const os = pk(ss);
          let Es = -1;
          const Ps = () => {
            ks(Es), os()
          };
          addEventListener("visibilitychange", Ps, {
            once: !0,
            capture: !0
          }), Es = ts((() => {
            removeEventListener("visibilitychange", Ps, {
              capture: !0
            }), os()
          }), {
            timeout: Cs
          })
        }
      },
      lk = [200, 500],
      Vk = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = It(Cs = Object.assign({}, Cs), nk);
        let ks = [],
          os = [],
          Es = 0;
        const Ps = new WeakMap,
          Os = new WeakMap;
        let zs = !1;
        const hs = () => {
            zs || (zs = !0, vk(ps))
          },
          ps = () => {
            const ss = new Set(ts.v.map((ss => Ps.get(ss.entries[0])))),
              Cs = os.length - 10;
            os = os.filter(((ts, ks) => ks >= Cs || ss.has(ts)));
            const Os = new Set;
            for (const ts of os) {
              const ss = xs(ts.startTime, ts.processingEnd);
              for (const Cs of ss) Os.add(Cs)
            }
            const hs = ks.length - 10;
            ks = ks.filter(((ss, Cs) => Os.has(ss) || Cs >= hs && ss.startTime > Es)), zs = !1
          };
        ts.m = ss => {
          const ts = ss.startTime + ss.duration;
          let ks;
          Es = Math.max(Es, ss.processingEnd);
          for (let Es = os.length - 1; Es >= 0; Es--) {
            const Ps = os[Es];
            if (Math.abs(ts - Ps.renderTime) <= 8) {
              ks = Ps, ks.startTime = Math.min(ss.startTime, ks.startTime), ks.processingStart = Math.min(ss.processingStart, ks.processingStart), ks.processingEnd = Math.max(ss.processingEnd, ks.processingEnd), Cs.includeProcessedEventEntries && ks.entries.push(ss);
              break
            }
          }
          ks || (ks = {
            startTime: ss.startTime,
            processingStart: ss.processingStart,
            processingEnd: ss.processingEnd,
            renderTime: ts,
            entries: Cs.includeProcessedEventEntries ? [ss] : []
          }, os.push(ks)), ss.interactionId && Ps.set(ss, ks), hs()
        }, ts.M = ss => {
          if (!Os.get(ss)) {
            const ts = ss.entries.find((ss => ss.target))?.target;
            if (ts) {
              const ks = Cs.generateTarget?.(ts) ?? Qt(ts);
              Os.set(ss, ks)
            } else {
              const Cs = ss.entries.find((ss => ss.targetSelector))?.targetSelector;
              Cs && Os.set(ss, Cs)
            }
          }
        };
        const xs = (ss, Cs) => {
          const ts = [];
          for (const os of ks)
            if (!(os.startTime + os.duration < ss)) {
              if (os.startTime > Cs) break;
              ts.push(os)
            } return ts
        };
        Ok(["long-animation-frame"], (ss => {
            ks = ks.concat(ss), hs()
          }), Cs),
          function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const ts = Ek();
            Dk((() => {
              "interactionCount" in performance || Sk || (Sk = Ok(["event"], Ak, {
                durationThreshold: 0
              }));
              let ks, os = Pk("INP");
              const Es = It(Cs, nk),
                Ps = (ts, Ps, Os, zs, hs) => {
                  Es.D(), os = Pk("INP", -1, ts, Ps, Os, zs, hs), ks = Nt(ss, os, lk, Cs.reportAllChanges)
                },
                Os = () => {
                  const ss = Es.S(os.navigationType);
                  ss && ss.k !== os.value && (os.value = ss.k, os.entries = ss.entries, ks())
                },
                zs = ss => {
                  Os(), ks(!0), Ps("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                },
                hs = function(ss) {
                  let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  vk((() => {
                    for (const Cs of ss) "soft-navigation" !== Cs.entryType ? Es.l(Cs) : zs(Cs);
                    Os(), Cs && ks(!0)
                  }))
                },
                ps = ["event", "first-input"];
              zk(Cs) && ps.push("soft-navigation");
              const xs = Ok(ps, hs, {
                ...Cs,
                durationThreshold: Cs.durationThreshold ?? 40
              });
              ks = Nt(ss, os, lk, Cs.reportAllChanges), xs && (ts.onHidden((() => {
                hs(xs.takeRecords(), !0)
              })), et((() => {
                Ps("back-forward-cache", os.navigationId, os.navigationInteractionId, os.navigationURL, dt())
              })))
            }))
          }((Cs => {
            ss((ss => {
              if (0 === ss.entries.length) {
                const Cs = ss.navigationStartTime || 0,
                  ts = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ss.value,
                    loadState: rt(Cs)
                  };
                return Object.assign(ss, {
                  attribution: ts
                })
              }
              const Cs = ss.entries[0],
                ks = Ps.get(Cs),
                os = Math.max(ks.processingStart, Cs.startTime),
                Es = Math.max(Cs.startTime + Cs.duration, os),
                zs = Math.min(ks.processingEnd, Es),
                hs = ks.entries.sort(((ss, Cs) => ss.processingStart - Cs.processingStart)),
                ps = xs(Cs.startTime, zs),
                Ds = ts.p.get(Cs.interactionId),
                qs = {
                  interactionTarget: Os.get(Ds),
                  interactionType: Cs.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Cs.startTime,
                  nextPaintTime: Es,
                  processedEventEntries: hs,
                  longAnimationFrameEntries: ps,
                  inputDelay: os - Cs.startTime,
                  processingDuration: zs - os,
                  presentationDelay: Es - zs,
                  loadState: rt(Cs.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ss => {
                const Cs = ss.interactionTime,
                  ts = ss.nextPaintTime;
                if (!ss.longAnimationFrameEntries?.length || !Cs || !ts) return;
                const ks = ss.inputDelay,
                  os = ss.processingDuration;
                let Es, Ps, Os = 0,
                  zs = 0,
                  hs = 0,
                  ps = 0;
                for (const qs of ss.longAnimationFrameEntries) {
                  zs = zs + qs.startTime + qs.duration - qs.styleAndLayoutStart;
                  for (const ss of qs.scripts) {
                    const ts = ss.startTime + ss.duration;
                    if (ts < Cs) continue;
                    const hs = ts - Math.max(Cs, ss.startTime),
                      xs = ss.duration ? hs / ss.duration * ss.forcedStyleAndLayoutDuration : 0;
                    Os += hs - xs, zs += xs, hs > ps && (Ps = ss.startTime < Cs + ks ? "input-delay" : ss.startTime >= Cs + ks + os ? "presentation-delay" : "processing-duration", Es = ss, ps = hs)
                  }
                }
                const xs = ss.longAnimationFrameEntries.at(-1),
                  Ds = xs ? xs.startTime + xs.duration : 0;
                Ds >= Cs + ks + os && (hs = ts - Ds), Es && Ps && (ss.longestScript = {
                  entry: Es,
                  subpart: Ps,
                  intersectingDuration: ps
                }), ss.totalScriptDuration = Os, ss.totalStyleAndLayoutDuration = zs, ss.totalPaintDuration = hs, ss.totalUnattributedDuration = ts - Cs - Os - zs - hs
              })(qs), Object.assign(ss, {
                attribution: qs
              })
            })(Cs))
          }), Cs)
      };
    class Gk {
      m;
      u;
      l(ss) {
        this.m?.(ss)
      }
    }
    const ak = [2500, 4e3];
    let Fk = 50;
    const Bk = [];
    Ok(["resource"], (ss => {
      for (const Cs of ss) Bk.push(Cs), Bk.length > Fk && Bk.shift()
    }));
    const bk = [800, 1800],
      ck = ss => {
        document.prerendering ? Dk((() => ck(ss))) : "complete" !== document.readyState ? addEventListener("load", (() => ck(ss)), !0) : setTimeout(ss)
      },
      Kk = "load_state",
      Rk = "time_to_first_byte";
    var Lk = class {
        constructor(ss, Cs) {
          this.corePushMeasurement = ss, this.webVitalConfig = Cs
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ss;
          ! function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const ts = It(Cs = Object.assign({}, Cs), Wt),
              ks = new WeakMap;
            ts.t = ss => {
                if (ss?.sources?.length) {
                  const ts = Tk(ss.sources),
                    os = ts?.node;
                  if (os) {
                    const ss = Cs.generateTarget?.(os) ?? Qt(os);
                    ks.set(ts, ss)
                  }
                }
              },
              function(ss) {
                let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const ts = Ek();
                fk(pk((() => {
                  let ks, os = Pk("CLS", 0);
                  const Es = It(Cs, Wt),
                    Ps = (ts, Ps, Os, zs, hs) => {
                      os = Pk("CLS", 0, ts, Ps, Os, zs, hs), Es.o = 0, ks = Nt(ss, os, Hk, Cs.reportAllChanges)
                    },
                    Os = function() {
                      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Es.o > os.value && (os.value = Es.o, os.entries = Es.i), ks(ss)
                    },
                    zs = ss => {
                      Os(!0), Ps("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                    },
                    hs = ss => {
                      for (const Cs of ss) "soft-navigation" !== Cs.entryType ? Es.l(Cs) : zs(Cs);
                      Os()
                    },
                    ps = ["layout-shift"];
                  zk(Cs) && ps.push("soft-navigation");
                  const xs = Ok(ps, hs);
                  xs && (ks = Nt(ss, os, Hk, Cs.reportAllChanges), ts.onHidden((() => {
                    hs(xs.takeRecords()), ks(!0)
                  })), et((() => {
                    Ps("back-forward-cache", os.navigationId, os.navigationInteractionId, os.navigationURL, dt()), mt(ks)
                  })), setTimeout(ks))
                })))
              }((Cs => {
                ss((ss => {
                  let Cs = {};
                  if (ss.entries.length) {
                    const ts = ss.entries.reduce(((ss, Cs) => ss.value > Cs.value ? ss : Cs));
                    if (ts?.sources?.length) {
                      const ss = Tk(ts.sources);
                      ss && (Cs = {
                        largestShiftTarget: ks.get(ss),
                        largestShiftTime: ts.startTime,
                        largestShiftValue: ts.value,
                        largestShiftSource: ss,
                        largestShiftEntry: ts,
                        loadState: rt(ts.startTime)
                      })
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Cs
                  })
                })(Cs))
              }), Cs)
          }((ss => {
            const {
              loadState: Cs,
              largestShiftValue: ts,
              largestShiftTime: ks,
              largestShiftTarget: os
            } = ss.attribution, Es = this.buildInitialValues(ss);
            this.addIfPresent(Es, "largest_shift_value", ts), this.addIfPresent(Es, "largest_shift_time", ks);
            const Ps = this.buildInitialContext(ss);
            this.addIfPresent(Ps, Kk, Cs), this.addIfPresent(Ps, "largest_shift_target", os), this.pushMeasurement(Es, Ps)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureFCP() {
          var ss;
          ! function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const ts = It(Cs = Object.assign({}, Cs), xk);
            zk(Cs) && (ts.u = new Map), fk((Cs => {
              ss((ss => {
                let Cs = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ss.value,
                  loadState: rt(dt())
                };
                if ("soft-navigation" !== ss.navigationType) {
                  if (ss.entries.length) {
                    const ts = it(),
                      ks = ss.entries.at(-1);
                    if (ts) {
                      const os = ts.responseStart,
                        Es = ts.activationStart || 0,
                        Ps = Math.max(0, os - Es);
                      Cs = {
                        timeToFirstByte: Ps,
                        firstByteToFCP: ss.value - Ps,
                        loadState: rt(ss.entries[0].startTime),
                        navigationEntry: ts,
                        fcpEntry: ks
                      }
                    }
                  }
                } else {
                  const ks = ts.u?.get(ss.navigationId);
                  ks && (Cs = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ss.value,
                    loadState: "complete",
                    navigationEntry: ks
                  })
                }
                return Object.assign(ss, {
                  attribution: Cs
                })
              })(Cs))
            }), Cs)
          }((ss => {
            const {
              firstByteToFCP: Cs,
              timeToFirstByte: ts,
              loadState: ks
            } = ss.attribution, os = this.buildInitialValues(ss);
            this.addIfPresent(os, "first_byte_to_fcp", Cs), this.addIfPresent(os, Rk, ts);
            const Es = this.buildInitialContext(ss);
            this.addIfPresent(Es, Kk, ks), this.pushMeasurement(os, Es)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureINP() {
          var ss;
          Vk((ss => {
            var Cs;
            const {
              interactionTime: ts,
              presentationDelay: ks,
              inputDelay: os,
              processingDuration: Es,
              nextPaintTime: Ps,
              loadState: Os,
              interactionTarget: zs,
              interactionType: hs,
              totalScriptDuration: ps,
              totalStyleAndLayoutDuration: xs,
              totalPaintDuration: Ds,
              totalUnattributedDuration: qs,
              longestScript: fs
            } = ss.attribution, Hs = this.buildInitialValues(ss);
            this.addIfPresent(Hs, "interaction_time", ts), this.addIfPresent(Hs, "presentation_delay", ks), this.addIfPresent(Hs, "input_delay", os), this.addIfPresent(Hs, "processing_duration", Es), this.addIfPresent(Hs, "next_paint_time", Ps), this.addNumberIfDefined(Hs, "total_script_duration", ps), this.addNumberIfDefined(Hs, "total_style_and_layout_duration", xs), this.addNumberIfDefined(Hs, "total_paint_duration", Ds), this.addNumberIfDefined(Hs, "total_unattributed_duration", qs), this.addNumberIfDefined(Hs, "longest_script_intersecting_duration", null === fs || void 0 === fs ? void 0 : fs.intersectingDuration);
            const Ts = this.buildInitialContext(ss);
            this.addIfPresent(Ts, Kk, Os), this.addIfPresent(Ts, "interaction_target", zs), this.addIfPresent(Ts, "interaction_type", hs), this.addIfPresent(Ts, "longest_script_subpart", null === fs || void 0 === fs ? void 0 : fs.subpart), this.addIfPresent(Ts, "longest_script_invoker_type", null === fs || void 0 === fs ? void 0 : fs.entry.invokerType), (null === (Cs = this.webVitalConfig) || void 0 === Cs ? void 0 : Cs.trackAttributionSources) && (this.addIfPresent(Ts, "longest_script_invoker", null === fs || void 0 === fs ? void 0 : fs.entry.invoker), this.addIfPresent(Ts, "longest_script_source_url", null === fs || void 0 === fs ? void 0 : fs.entry.sourceURL), this.addIfPresent(Ts, "longest_script_source_function_name", null === fs || void 0 === fs ? void 0 : fs.entry.sourceFunctionName), this.addIfPresent(Ts, "longest_script_source_char_position", void 0 !== (null === fs || void 0 === fs ? void 0 : fs.entry.sourceCharPosition) ? String(fs.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Hs, Ts)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureLCP() {
          var ss;
          ! function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Cs = Object.assign({}, Cs)).resourceBufferSize && (Fk = Cs.resourceBufferSize);
            const ts = It(Cs, Gk),
              ks = new WeakMap;
            zk(Cs) && (ts.u = new Map), ts.m = ss => {
                const ts = ss.element;
                if (ts) {
                  const os = Cs.generateTarget?.(ts) ?? Qt(ts);
                  ks.set(ss, os)
                } else ss.id && ks.set(ss, `#${ss.id}`)
              },
              function(ss) {
                let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  ts = !1;
                const ks = zk(Cs);
                Dk((() => {
                  let os, Es = Ek(),
                    Ps = Pk("LCP");
                  const Os = It(Cs, Gk),
                    zs = (ks, Os, zs, hs, ps) => {
                      Ps = Pk("LCP", -1, ks, Os, zs, hs, ps), os = Nt(ss, Ps, ak, Cs.reportAllChanges), ts = !1, "soft-navigation" === ks && (Es = Ek(!0))
                    },
                    hs = ss => {
                      Os.u && ss.navigationId && hk(Os.u, ss), ts || os(!0), zs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime);
                      const Cs = ss.getLargestInteractionContentfulPaint?.();
                      Cs && ps([Cs])
                    },
                    ps = ss => {
                      Cs.reportAllChanges || ks || (ss = ss.slice(-1));
                      for (const Cs of ss) {
                        if (!Cs) continue;
                        if ("soft-navigation" === Cs.entryType) {
                          hs(Cs);
                          continue
                        }
                        let ss = 0,
                          ts = [],
                          ks = Cs.startTime;
                        if ("largest-contentful-paint" === Cs.entryType) ss = Math.max(Cs.startTime - jt(), 0), Os.l(Cs), ts = [Cs];
                        else if ("interaction-contentful-paint" === Cs.entryType) {
                          const os = Cs;
                          if (!Ps.navigationId) continue;
                          if ("interactionId" in os && os.interactionId != Ps.navigationInteractionId) continue;
                          ks = os.largestContentfulPaint?.renderTime || 0, ss = Math.max(ks - Cs.startTime, 0), os.largestContentfulPaint && (Os.l(os.largestContentfulPaint), ts = [os.largestContentfulPaint])
                        }
                        ks < Es.firstHiddenTime && (Ps.value = ss, Ps.entries = ts, os())
                      }
                    },
                    xs = ["largest-contentful-paint"];
                  ks && xs.push("interaction-contentful-paint", "soft-navigation");
                  const Ds = Ok(xs, ps);
                  if (Ds) {
                    os = Nt(ss, Ps, ak, Cs.reportAllChanges);
                    const Es = ["keydown", "click", "visibilitychange"],
                      Os = ss => {
                        if (ss.isTrusted && !ts) {
                          const ss = Ps.id;
                          vk((() => {
                            if (!ts) {
                              if (!ks) {
                                Ds.disconnect();
                                for (const ss of Es) removeEventListener(ss, Os, {
                                  capture: !0
                                })
                              }
                              ss === Ps.id && (ts = !0, os(!0))
                            }
                          }))
                        }
                      };
                    for (const ss of Es) addEventListener(ss, Os, {
                      capture: !0
                    });
                    et((ks => {
                      zs("back-forward-cache", Ps.navigationId, Ps.navigationInteractionId, Ps.navigationURL, dt()), os = Nt(ss, Ps, ak, Cs.reportAllChanges), mt((() => {
                        Ps.value = performance.now() - ks.timeStamp, ts = !0, os(!0)
                      }))
                    }))
                  }
                }))
              }((Cs => {
                ss((ss => {
                  let Cs = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ss.value
                  };
                  if (ss.entries.length) {
                    const os = ss.entries.at(-1),
                      Es = ss => ss.name === os.url && (ss.requestStart || ss.startTime) <= os.startTime,
                      Ps = os.url && (Bk.findLast(Es) || performance.getEntriesByType("resource").findLast(Es));
                    let Os;
                    Cs.target = ks.get(os), Cs.lcpEntry = os, os.url && (Cs.url = os.url), Ps && (Cs.lcpResourceEntry = Ps);
                    let zs = 0,
                      hs = 0;
                    if ("soft-navigation" !== ss.navigationType ? (Os = it(), zs = Os?.activationStart ?? 0, hs = Os?.responseStart ?? 0) : (zs = ss.navigationStartTime || 0, Os = ts.u?.get(ss.navigationId)), Os) {
                      const ts = Math.max(0, hs - zs),
                        ks = Math.max(ts, Ps ? (Ps.requestStart || Ps.startTime) - zs : 0),
                        os = Math.min(ss.value, Math.max(ks, Ps ? Ps.responseEnd - zs : 0));
                      Cs = {
                        ...Cs,
                        timeToFirstByte: ts,
                        resourceLoadDelay: ks - ts,
                        resourceLoadDuration: os - ks,
                        elementRenderDelay: ss.value - os,
                        navigationEntry: Os
                      }
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Cs
                  })
                })(Cs))
              }), Cs)
          }((ss => {
            var Cs;
            const {
              elementRenderDelay: ts,
              resourceLoadDelay: ks,
              resourceLoadDuration: os,
              timeToFirstByte: Es,
              target: Ps,
              url: Os,
              lcpResourceEntry: zs
            } = ss.attribution, hs = this.buildInitialValues(ss);
            this.addIfPresent(hs, "element_render_delay", ts), this.addIfPresent(hs, "resource_load_delay", ks), this.addIfPresent(hs, "resource_load_duration", os), this.addIfPresent(hs, Rk, Es);
            const ps = this.buildInitialContext(ss);
            this.addIfPresent(ps, "element", Ps), (null === (Cs = this.webVitalConfig) || void 0 === Cs ? void 0 : Cs.trackAttributionSources) && (this.addIfPresent(ps, "resource_url", Os), this.addIfPresent(ps, "resource_delivery_type", null === zs || void 0 === zs ? void 0 : zs.deliveryType), this.addIfPresent(ps, "resource_initiator_type", null === zs || void 0 === zs ? void 0 : zs.initiatorType)), this.pushMeasurement(hs, ps)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureTTFB() {
          var ss;
          ! function(ss) {
            ! function(ss) {
              let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const ts = zk(Cs);
              let ks = Pk("TTFB"),
                os = Nt(ss, ks, bk, Cs.reportAllChanges);
              ck((() => {
                const Es = it();
                if (Es) {
                  const Ps = Es.responseStart;
                  ks.value = Math.max(Ps - jt(), 0), ks.entries = [Es], os(!0), et((() => {
                    ks = Pk("TTFB", 0, "back-forward-cache", ks.navigationId, ks.navigationInteractionId, ks.navigationURL, dt()), os = Nt(ss, ks, bk, Cs.reportAllChanges), os(!0)
                  })), ts && Ok(["soft-navigation"], (ts => {
                    ts.forEach((ts => {
                      ts.navigationId && (ks = Pk("TTFB", 0, "soft-navigation", ts.navigationId, ts.interactionId, ts.name, ts.startTime), ks.entries = [ts], os = Nt(ss, ks, bk, Cs.reportAllChanges), os(!0))
                    }))
                  }), Cs)
                }
              }))
            }((Cs => {
              ss((ss => {
                const Cs = ss.entries[0];
                let ts = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Cs
                };
                if (ss.entries.length && Cs instanceof PerformanceNavigationTiming) {
                  const ks = Cs.activationStart || 0,
                    os = Math.max((Cs.workerStart || Cs.fetchStart || 0) - ks, 0),
                    Es = Math.max(Cs.domainLookupStart - ks, 0),
                    Ps = Math.max(Cs.connectStart - ks, 0),
                    Os = Math.max(Cs.connectEnd - ks, 0);
                  ts = {
                    waitingDuration: os,
                    cacheDuration: Es - os,
                    dnsDuration: Ps - Es,
                    connectionDuration: Os - Ps,
                    requestDuration: ss.value - Os,
                    navigationEntry: Cs
                  }
                }
                return Object.assign(ss, {
                  attribution: ts
                })
              })(Cs))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ss => {
            const {
              dnsDuration: Cs,
              connectionDuration: ts,
              requestDuration: ks,
              waitingDuration: os,
              cacheDuration: Es
            } = ss.attribution, Ps = this.buildInitialValues(ss);
            this.addIfPresent(Ps, "dns_duration", Cs), this.addIfPresent(Ps, "connection_duration", ts), this.addIfPresent(Ps, "request_duration", ks), this.addIfPresent(Ps, "waiting_duration", os), this.addIfPresent(Ps, "cache_duration", Es);
            const Os = this.buildInitialContext(ss);
            this.pushMeasurement(Ps, Os)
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
          var Cs;
          const ts = null !== (Cs = tC("com.grafana.faro.lastNavigationId", ms)) && void 0 !== Cs ? Cs : Ut;
          return {
            id: ss.id,
            rating: ss.rating,
            navigation_type: ss.navigationType,
            navigation_entry_id: ts
          }
        }
        pushMeasurement(ss, Cs) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ss
          }, {
            context: Cs
          })
        }
        addIfPresent(ss, Cs, ts) {
          ts && (ss[Cs] = ts)
        }
        addNumberIfDefined(ss, Cs, ts) {
          void 0 !== ts && (ss[Cs] = ts)
        }
      },
      gk = class extends kt {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ot
        }
        initialize() {
          this.logDebug("Initializing"), new Lk(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Uk = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function yk() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Cs of ss)
        if ("traceparent" === Cs.name) {
          if (!Uk.test(Cs.description)) continue;
          const [, ss, ts] = Cs.description.split("-");
          if (null != ss && null != ts) return {
            traceId: ss,
            spanId: ts
          };
          break
        }
    }

    function Wk(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: ts,
        monoNow: ks
      } = Cs;
      return Math.min(ts, ts - (ks - ss))
    }

    function ik(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [ts, ks] of Object.entries(Cs)) {
        const Cs = ss[ts];
        return null != Cs && (Fs(ks) ? ks.includes(Cs) : Cs === ks)
      }
      return !0
    }

    function rk(ss) {
      const {
        connectEnd: Cs,
        connectStart: ts,
        decodedBodySize: ks,
        domainLookupEnd: os,
        domainLookupStart: Es,
        duration: Ps,
        encodedBodySize: Os,
        fetchStart: zs,
        initiatorType: hs,
        name: ps,
        nextHopProtocol: xs,
        redirectEnd: Ds,
        redirectStart: qs,
        renderBlockingStatus: fs,
        requestStart: Hs,
        responseEnd: Ts,
        responseStart: Ms,
        responseStatus: ws,
        secureConnectionStart: Xs,
        transferSize: As,
        workerStart: Ss
      } = ss;
      return {
        name: ps,
        httpHost: Qk(ps),
        duration: Jk(Ps),
        tcpHandshakeTime: Jk(Cs - ts),
        dnsLookupTime: Jk(os - Es),
        tlsNegotiationTime: Jk(Cs - Xs),
        responseStatus: Jk(ws),
        redirectTime: Jk(Ds - qs),
        requestTime: Jk(Ms - Hs),
        responseTime: Jk(Ts - Ms),
        fetchTime: Jk(Ts - zs),
        serviceWorkerTime: Jk(Ss > 0 ? zs - Ss : 0),
        decodedBodySize: Jk(ks),
        encodedBodySize: Jk(Os),
        cacheHitStatus: function() {
          let ss = "fullLoad";
          0 === As ? ks > 0 && (ss = "cache") : null != ws ? 304 === ws && (ss = "conditionalFetch") : Os > 0 && As < Os && (ss = "conditionalFetch");
          return ss
        }(),
        renderBlockingStatus: Jk(fs),
        protocol: xs,
        initiatorType: hs,
        visibilityState: document.visibilityState,
        ttfb: Jk(Ms - Hs),
        transferSize: Jk(As)
      }
    }

    function Zk(ss) {
      const {
        activationStart: Cs,
        domComplete: ts,
        domContentLoadedEventEnd: ks,
        domContentLoadedEventStart: os,
        domInteractive: Es,
        fetchStart: Ps,
        loadEventEnd: Os,
        loadEventStart: zs,
        responseStart: hs,
        type: ps
      } = ss, xs = function() {
        var ss;
        return null != (null === (ss = performance.timing) || void 0 === ss ? void 0 : ss.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return DC(DC({}, rk(ss)), {}, {
        pageLoadTime: Jk(ts - Ps),
        documentParsingTime: Jk(xs ? Es - xs : null),
        domProcessingTime: Jk(ts - Es),
        domContentLoadHandlerTime: Jk(ks - os),
        onLoadTime: Jk(Os - zs),
        ttfb: Jk(Math.max(hs - (null !== Cs && void 0 !== Cs ? Cs : 0), 0)),
        type: ps
      })
    }

    function Qk(ss) {
      try {
        return new URL(ss).host || Ut
      } catch (Cs) {
        return Ut
      }
    }

    function Jk(ss) {
      return null == ss ? Ut : "number" === typeof ss ? Math.round(ss > 0 ? ss : 0).toString() : ss.toString()
    }
    const Ik = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Yk(ss, Cs, ts, ks, os, Es, Ps) {
      try {
        var Os = ss[Es](Ps),
          zs = Os.value
      } catch (ss) {
        return void ts(ss)
      }
      Os.done ? Cs(zs) : Promise.resolve(zs).then(ks, os)
    }

    function dk(ss) {
      return function() {
        var Cs = this,
          ts = arguments;
        return new Promise((function(ks, os) {
          var Es = ss.apply(Cs, ts);

          function Ps(ss) {
            Yk(Es, ks, os, Ps, Os, "next", ss)
          }

          function Os(ss) {
            Yk(Es, ks, os, Ps, Os, "throw", ss)
          }
          Ps(void 0)
        }))
      }
    }
    const ek = new At;
    var Nk = class extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ot
      }
      initialize() {
        var ss = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Cs = !1;
        const ts = () => {
          ! function(ss) {
            if ("complete" === document.readyState) ss();
            else {
              const Cs = () => {
                "complete" === document.readyState && (ss(), document.removeEventListener("readystatechange", Cs))
              };
              document.addEventListener("readystatechange", Cs)
            }
          }(dk((function*() {
            if (Cs) return;
            const ts = ss.api.pushEvent,
              {
                faroNavigationId: ks
              } = yield function(ss) {
                let Cs;
                const ts = new Promise((ss => {
                  Cs = ss
                }));
                return new PerformanceObserver((ts => {
                  var ks;
                  const [os] = ts.getEntries();
                  if (null == os || es(os.name)) return;
                  const Es = os.toJSON();
                  let Ps = yk(null === Es || void 0 === Es ? void 0 : Es.serverTiming);
                  const Os = null !== (ks = tC("com.grafana.faro.lastNavigationId", ms)) && void 0 !== ks ? ks : Ut,
                    zs = DC(DC({}, Zk(Es)), {}, {
                      faroNavigationId: XC(),
                      faroPreviousNavigationId: Os
                    });
                  kC("com.grafana.faro.lastNavigationId", zs.faroNavigationId, ms), ss("faro.performance.navigation", zs, void 0, {
                    spanContext: Ps,
                    timestampOverwriteMs: Wk(Es.startTime)
                  }), Cs(zs)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), ts
              }(ts);
            Cs || null == ks || function(ss, Cs, ts, ks) {
              const os = ks.trackResources;
              new PerformanceObserver((ks => {
                const Es = ks.getEntries(),
                  Ps = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Os of Es) {
                  if (es(Os.name)) continue;
                  null === ts || void 0 === ts || ts.notify({
                    type: "resource"
                  });
                  const ks = Os.toJSON();
                  let Es = yk(null === ks || void 0 === ks ? void 0 : ks.serverTiming);
                  (null == os && ik(ks, Ik) || os) && Cs("faro.performance.resource", DC(DC({}, rk(ks)), {}, {
                    faroNavigationId: ss,
                    faroResourceId: XC()
                  }), void 0, {
                    spanContext: Es,
                    timestampOverwriteMs: Wk(ks.startTime, Ps)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(ks, ts, ek, ss.config)
          })))
        };
        this.cancelInitialization = () => {
          Cs = !0, document.removeEventListener("prerenderingchange", ts)
        }, document.prerendering ? document.addEventListener("prerenderingchange", ts, {
          once: !0
        }) : ts()
      }
      destroy() {
        var ss;
        null === (ss = this.cancelInitialization) || void 0 === ss || ss.call(this), this.cancelInitialization = void 0
      }
    };
    const mk = "data-faro-user-action-name",
      jk = mk.replace(/-name$/, "-timeout"),
      so = 1e3;

    function Co(ss) {
      return `data-${(ss.startsWith("data-")?ss.slice(5):ss).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function to(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JC;
      if (void 0 === ss) return Cs;
      let ks = NaN;
      try {
        ks = "string" === typeof ss && "" === ss.trim() ? NaN : Number(ss)
      } catch (os) {}
      return !Number.isFinite(ks) || ks <= 0 ? (ts(`initialActivityTimeout must be a finite number greater than zero; using ${Cs} ms`), Cs) : ks > 1e3 ? (ts(`initialActivityTimeout cannot exceed ${so} ms; clamping to the maximum`), so) : ks
    }

    function ko(ss, Cs, ts) {
      return void 0 !== ss && window.clearTimeout(ss), window.setTimeout((() => {
        Cs()
      }), ts)
    }

    function oo(ss) {
      return ss.type === Xt
    }
    let Eo, Po;

    function Oo() {
      return Eo || (Eo = new At), Po || (Po = new MutationObserver(((ss, Cs) => {
        Eo.notify({
          type: "dom-mutation"
        })
      })), Po.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Eo
    }
    const zo = "fetch",
      ho = "xhr";
    let po, xo, Do, qo, fo = !1;

    function Ho() {
      if (po) return po;

      function ss(ss) {
        po.notify({
          type: wt,
          request: ss
        })
      }

      function Cs(ss) {
        po.notify({
          type: Xt,
          request: ss
        })
      }
      return po = new At, fo || (! function(ss) {
        let {
          onRequestEnd: Cs,
          onRequestStart: ts
        } = ss;
        Do || (Do = window.fetch);
        window.fetch = function() {
          var ss, ks;
          const os = null !== (ss = Ns(arguments[0])) && void 0 !== ss ? ss : "",
            Es = es(os),
            Ps = (null !== (ks = arguments[1]) && void 0 !== ks ? ks : {}).method,
            Os = XC();
          return Es || ts({
            url: os,
            method: Ps,
            requestId: Os,
            apiType: zo
          }), Do.apply(this, arguments).then((ss => (Es || Cs({
            url: os,
            method: Ps,
            requestId: Os,
            apiType: zo
          }), ss))).catch((ss => {
            throw Es || Cs({
              url: os,
              method: Ps,
              requestId: Os,
              apiType: zo
            }), ss
          }))
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Cs
      }), function(ss) {
        let {
          onRequestStart: Cs,
          onRequestEnd: ts
        } = ss;
        xo || (xo = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ss = arguments[1],
            ks = es(ss),
            os = arguments[0],
            Es = XC();
          this.addEventListener("loadstart", (function() {
            ks || Cs({
              url: ss,
              method: os,
              requestId: Es,
              apiType: ho
            })
          })), this.addEventListener("load", (function() {
            ks || ts({
              url: ss,
              method: os,
              requestId: Es,
              apiType: ho
            })
          })), this.addEventListener("error", (function() {
            ks || ts({
              url: ss,
              method: os,
              requestId: Es,
              apiType: ho
            })
          })), this.addEventListener("abort", (function() {
            ks || ts({
              url: ss,
              method: os,
              requestId: Es,
              apiType: ho
            })
          })), xo.apply(this, arguments)
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Cs
      }), fo = !0), po
    }
    let To, Mo = !1;
    let wo = function(ss) {
      return ss[ss.Started = 0] = "Started", ss[ss.Halted = 1] = "Halted", ss[ss.Cancelled = 2] = "Cancelled", ss[ss.Ended = 3] = "Ended", ss
    }({});
    var Xo = class {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ss, this.logDebug = Cs, this.initialActivityTimeout = ts, this.http = Ho(), this.dom = Oo(), this.perf = (qo || (qo = new At), Mo || (To = ek.subscribe((ss => {
          "resource" === ss.type && qo.notify({
            type: "resource-entry"
          })
        })), Mo = !0), qo), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new At).merge(this.http, this.dom, this.perf).takeWhile((() => [wo.Started, wo.Halted].includes(this.userAction.getState()))).filter((ss => !!(this.userAction.getState() !== wo.Halted || oo(ss) && this.runningRequests.has(ss.request.requestId)))).subscribe((ss => {
          (function(ss) {
            return ss.type === wt
          })(ss) && this.runningRequests.set(ss.request.requestId, ss.request), oo(ss) && this.runningRequests.delete(ss.request.requestId), oo(ss) ? this.userAction.getState() === wo.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ss => [wo.Ended, wo.Cancelled].includes(ss))).first().subscribe((() => this.cleanup())), this.startupTid = ko(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === wo.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === wo.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = ko(this.haltTid, (() => {
          this.userAction.getState() === wo.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ss, Cs;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ss = this.allMonitorsSub) || void 0 === ss || ss.unsubscribe(), null === (Cs = this.stateSub) || void 0 === Cs || Cs.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ss) {
        void 0 !== ss && window.clearTimeout(ss)
      }
    };

    function Ao(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JC;
      var ts;
      const {
        api: ks,
        config: os,
        internalLogger: Es
      } = ss, Ps = to(null === (ts = os.userActionsInstrumentation) || void 0 === ts ? void 0 : ts.initialActivityTimeout, 100, Cs);
      return {
        processUserEvent: function(ss) {
          var Cs, ts;
          const Es = null !== (Cs = null === (ts = os.userActionsInstrumentation) || void 0 === ts ? void 0 : ts.dataAttributeName) && void 0 !== Cs ? Cs : mk,
            Ps = ss.target;
          if (!(Ps instanceof Element)) return;
          const Os = function(ss, Cs) {
              let ts = ss;
              for (; ts;) {
                if (ts.hasAttribute(Cs)) return ts;
                ts = ts.parentElement
              }
              return null
            }(Ps, Co(Es)),
            zs = function(ss, Cs) {
              if (!ss) return;
              const ts = function(ss) {
                  return Co(ss).slice(5).replace(/-(.)/g, ((ss, Cs) => Cs.toUpperCase()))
                }(Cs),
                ks = ss.dataset;
              for (const os in ks)
                if (os === ts) return ks[os]
            }(Os, Es);
          if (!Os || !zs) return;
          const hs = function(ss, Cs) {
            const ts = ss.getAttribute(function(ss) {
              const Cs = Co(ss);
              return Cs.endsWith("-name") ? `${Cs.slice(0,-5)}-timeout` : `${Cs}-timeout`
            }(Cs));
            return null === ts ? void 0 : Number(ts)
          }(Os, Es);
          ks.startUserAction(zs, {}, {
            triggerName: ss.type,
            initialActivityTimeout: hs
          })
        },
        processUserActionStarted: function(ss, ts) {
          const ks = ss,
            os = to(ts, Ps, Cs);
          new Xo(ks, Es.debug, os).attach()
        }
      }
    }
    const So = "user_action_start",
      uo = {
        Normal: "normal",
        Critical: "critical"
      };
    var no = class {
        constructor() {
          this.buffer = []
        }
        addItem(ss) {
          this.buffer.push(ss)
        }
        flushBuffer(ss) {
          if (as(ss))
            for (const Cs of this.buffer) ss(Cs);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      vo = class extends At {
        constructor(ss) {
          let {
            name: Cs,
            parentId: ts,
            trigger: ks,
            transports: os,
            attributes: Es,
            trackUserActionsExcludeItem: Ps,
            importance: Os = uo.Normal,
            pushEvent: zs
          } = ss;
          super(), this.name = Cs, this.attributes = Es, this.id = XC(), this.trigger = ks, this.parentId = null !== ts && void 0 !== ts ? ts : this.id, this.trackUserActionsExcludeItem = Ps, this.importance = Os, this._pushEvent = zs, this._itemBuffer = new no, this._transports = os, this._state = 0, this._start()
        }
        addItem(ss) {
          return 0 === this._state && (this._itemBuffer.addItem(ss), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = fC(), this._startTimeMono = HC())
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
          const ss = fC(),
            Cs = HC() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ss => {
            if (function(ss, Cs) {
                return (null === Cs || void 0 === Cs ? void 0 : Cs(ss)) || "measurement" === ss.type && "web-vitals" === ss.payload.type
              }(ss, this.trackUserActionsExcludeItem)) return void this._transports.execute(ss);
            const Cs = st(st({}, ss), {}, {
              payload: st(st({}, ss.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Cs)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", st({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ss.toString(),
            userActionDuration: Cs.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, UC(this.attributes)), void 0, {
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
    const Vo = new At;

    function Go(ss, Cs) {
      return !!ss && (0 === (null === ss || void 0 === ss ? void 0 : ss.getState()) && (ss.addItem(Cs), !0))
    }
    var ao = class extends kt {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ot
        }
        initialize() {
          const {
            processUserEvent: ss,
            processUserActionStarted: Cs
          } = Ao(Hs, (ss => this.logWarn(ss)));
          this._processUserEvent = ss, this._processKeydown = Cs => {
            [" ", "Enter"].includes(Cs.key) && ss(Cs)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Vo.subscribe((ss => {
            let {
              type: ts,
              userAction: ks,
              initialActivityTimeout: os
            } = ss;
            "user_action_start" === ts && Cs(ks, os)
          }))
        }
        destroy() {
          var ss;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ss = this._userActionSub) || void 0 === ss || ss.unsubscribe()
        }
      },
      Fo = class extends kt {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ot, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ss) {
          const Cs = {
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
          this.api.pushEvent("securitypolicyviolation", UC(Cs))
        }
      };
    var Bo = class extends At {
      constructor(ss, Cs) {
        var ts, ks, os, Es;
        super(), this._tracking = !1, this.eventsObservable = ss, this._options = {
          inactivityMs: null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.inactivityMs) && void 0 !== ts ? ts : 100,
          drainTimeoutMs: null !== (ks = null === Cs || void 0 === Cs ? void 0 : Cs.drainTimeoutMs) && void 0 !== ks ? ks : 1e4,
          isOperationStart: null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.isOperationStart) && void 0 !== os ? os : () => {},
          isOperationEnd: null !== (Es = null === Cs || void 0 === Cs ? void 0 : Cs.isOperationEnd) && void 0 !== Es ? Es : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ss => {
          var Cs;
          this._lastEventTime = HC(), null === (Cs = this._currentEvents) || void 0 === Cs || Cs.push(ss);
          const ts = this._options.isOperationStart(ss);
          var ks;
          ts && (null === (ks = this._activeOperations) || void 0 === ks || ks.set(ts, !0));
          const os = this._options.isOperationEnd(ss);
          var Es;
          os && (null === (Es = this._activeOperations) || void 0 === Es || Es.delete(os));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = HC(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ss;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ss = this.hasActiveOperations() ? HC() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ss
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = bo(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = bo(this._drainTid, (() => {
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

    function bo(ss, Cs, ts) {
      return ss && clearTimeout(ss), ss = setTimeout((() => {
        Cs()
      }), ts)
    }
    let co;
    const Ko = new Set,
      Ro = new Map;
    let Lo, go, Uo, yo, Wo, io, ro, Zo, Qo = !1;
    var Jo = class extends kt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ot
      }
      initialize() {
        const ss = Ho(),
          Cs = Oo(),
          ts = function() {
            function ss(ss, Cs) {
              const ts = null !== Cs && void 0 !== Cs ? Cs : location.href;
              ts !== go && (Lo.notify({
                type: "url-change",
                from: go,
                to: ts,
                trigger: ss
              }), go = ts)
            }
            if (Lo || (Lo = new At, go = location.href), !Qo)
              if ("navigation" in window && "NavigateEvent" in window) {
                ro = Cs => {
                  try {
                    const ts = null === Cs || void 0 === Cs ? void 0 : Cs.destination;
                    (null === ts || void 0 === ts ? void 0 : ts.sameDocument) && "string" === typeof ts.url && ss("navigate", ts.url)
                  } catch (ts) {}
                }, window.navigation.addEventListener("navigate", ro);
                const Cs = window.NavigateEvent;
                Cs && Cs.prototype && "function" === typeof Cs.prototype.intercept && (Zo || (Zo = Cs.prototype.intercept), Cs.prototype.intercept = function(Cs) {
                  try {
                    const Cs = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      ts = null === this || void 0 === this ? void 0 : this.destination;
                    Cs && ts && !1 === ts.sameDocument && "string" === typeof ts.url && ss("navigate-intercept", ts.url)
                  } catch (ts) {}
                  return Zo.call(this, Cs)
                }), Qo = !0
              } else Uo || (Uo = window.history.pushState), window.history.pushState = function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                const os = Uo.apply(window.history, ts);
                return ss("pushState"), os
              }, yo || (yo = window.history.replaceState), window.history.replaceState = function() {
                for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
                const os = yo.apply(window.history, ts);
                return ss("replaceState"), os
              }, Wo = () => ss("popstate"), io = () => ss("hashchange"), window.addEventListener("popstate", Wo), window.addEventListener("hashchange", io), Qo = !0;
            return Lo
          }(),
          ks = (os = ["pointerdown", "keydown"], co || (co = new At), os.forEach((ss => {
            if (!Ko.has(ss)) {
              const Cs = () => {
                co.notify({
                  type: "interaction",
                  name: ss
                })
              };
              window.addEventListener(ss, Cs), Ko.add(ss), Ro.set(ss, Cs)
            }
          })), co);
        var os;
        const Es = new Bo((new At).merge(ss, Cs, ts), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ss => function(ss) {
            return ss.type === wt
          }(ss) ? ss.request.requestId : void 0,
          isOperationEnd: ss => function(ss) {
            return ss.type === Xt
          }(ss) ? ss.request.requestId : void 0
        });
        Es.filter((ss => "tracking-ended" === ss.message)).subscribe((ss => {
          var Cs, ts;
          if ((null === (Cs = ss.events) || void 0 === Cs ? void 0 : Cs.some((ss => "url-change" === ss.type))) && (null === (ts = ss.events) || void 0 === ts ? void 0 : ts.some((ss => "dom-mutation" === ss.type)))) {
            var ks;
            const Cs = null === (ks = ss.events) || void 0 === ks ? void 0 : ks.find((ss => "url-change" === ss.type));
            Hs.api.pushEvent("faro.navigation", {
              fromUrl: null === Cs || void 0 === Cs ? void 0 : Cs.from,
              toUrl: null === Cs || void 0 === Cs ? void 0 : Cs.to,
              sameDocument: String(!0),
              duration: ss.duration
            })
          }
        })), ks.subscribe((() => {
          Es.startTracking()
        }))
      }
    };

    function Io() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Cs = [new ao, new gt, new gk, new Et, new yt, new Jo];
      return !1 !== ss.enablePerformanceInstrumentation && Cs.unshift(new Nk), !1 !== ss.enableContentSecurityPolicyInstrumentation && Cs.push(new Fo), !1 !== ss.captureConsole && Cs.push(new Rt), Cs
    }
    var Yo = ts(8627);
    let eo, No;

    function mo() {
      const ss = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return eo === ss && No || (No = new Yo.UAParser(ss).getResult(), eo = ss), No
    }
    const jo = () => {
        const {
          browser: ss,
          os: Cs,
          ua: ts
        } = mo(), {
          name: ks,
          version: os
        } = ss, {
          name: Es,
          version: Ps
        } = Cs, Os = navigator.language, zs = ts.includes("Mobi"), hs = function() {
          if (!ks || !os) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== ks && void 0 !== ks ? ks : Ut,
            version: null !== os && void 0 !== os ? os : Ut,
            os: `${null!==Es&&void 0!==Es?Es:Ut} ${null!==Ps&&void 0!==Ps?Ps:Ut}`,
            userAgent: null !== ts && void 0 !== ts ? ts : Ut,
            language: null !== Os && void 0 !== Os ? Os : Ut,
            mobile: zs,
            brands: null !== hs && void 0 !== hs ? hs : Ut,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      sE = () => {
        const {
          name: ss,
          version: Cs
        } = mo().os;
        if (!ss && !Cs) return {};
        const ts = {};
        return ss && (ts.name = ss), Cs && (ts.version = Cs), {
          os: ts
        }
      };

    function CE(ss) {
      var Cs, ts, ks;
      return {
        id: null !== (Cs = null === (ts = Hs.config) || void 0 === ts || null === (ts = ts.sessionTracking) || void 0 === ts || null === (ks = ts.generateSessionId) || void 0 === ks ? void 0 : ks.call(ts)) && void 0 !== Cs ? Cs : XC(),
        attributes: ss
      }
    }
    const tE = () => ({
      sdk: {
        name: "faro-web",
        version: ot
      }
    });
    var kE = class extends tt {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let oE = function(ss) {
      return ss.EXCEPTION = "exception", ss.LOG = "log", ss.MEASUREMENT = "measurement", ss.TRACE = "trace", ss.EVENT = "event", ss
    }({});
    const EE = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function PE(ss, Cs) {
      var ts, ks;
      if (void 0 === Cs) return ss;
      if (void 0 === ss) return {
        resourceSpans: Cs
      };
      const os = null === (ts = ss.resourceSpans) || void 0 === ts ? void 0 : ts[0];
      if (void 0 === os) return ss;
      const Es = (null === os || void 0 === os ? void 0 : os.scopeSpans) || [],
        Ps = (null === Cs || void 0 === Cs || null === (ks = Cs[0]) || void 0 === ks ? void 0 : ks.scopeSpans) || [];
      return st(st({}, ss), {}, {
        resourceSpans: [st(st({}, os), {}, {
          scopeSpans: [...Es, ...Ps]
        })]
      })
    }

    function OE(ss) {
      let Cs = {
        meta: {}
      };
      return void 0 !== ss[0] && (Cs.meta = ss[0].meta), ss.forEach((ss => {
        switch (ss.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const ts = EE[ss.type],
              ks = Cs[ts];
            Cs = st(st({}, Cs), {}, {
              [ts]: void 0 === ks ? [ss.payload] : [...ks, ss.payload]
            });
            break
          }
          case "trace":
            Cs = st(st({}, Cs), {}, {
              traces: PE(Cs.traces, ss.payload.resourceSpans)
            })
        }
      })), Cs
    }
    var zE = class extends kE {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ot
      }
      send(ss) {
        var Cs;
        return this.unpatchedConsole[null !== (Cs = this.options.level) && void 0 !== Cs ? Cs : St.DEBUG]("New event", OE([ss]))
      }
    };
    const hE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      pE = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      xE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      DE = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      qE = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      fE = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function HE(ss) {
      let {
        weekday: Cs,
        day: ts,
        month: ks,
        year: os,
        hour: Es,
        minute: Ps,
        second: Os
      } = ss;
      if (os < 1900 || ts < 1 || Es > 23 || Ps > 59 || Os > 60) return;
      const zs = 60 === Os,
        hs = new Date(0);
      return hs.setUTCFullYear(os, ks, ts), hs.setUTCHours(Es, Ps, zs ? 59 : Os, 0), hs.getUTCDay() === Cs && hs.getUTCDate() === ts && hs.getUTCMonth() === ks && hs.getUTCFullYear() === os && hs.getUTCHours() === Es && hs.getUTCMinutes() === Ps && hs.getUTCSeconds() === (zs ? 59 : Os) ? hs.getTime() + (zs ? 1e3 : 0) : void 0
    }
    var TE = class {
      constructor(ss) {
        this.options = ss, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ss = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Cs = this.sequence++;
        let ts = !1;
        return {
          deliver: function() {
            var ts = dk((function*(ts) {
              const ks = ss.options.getNow();
              let os, Es = 0;
              for (;;) {
                var Ps, Os, zs;
                const hs = ss.options.retry.maxAttempts - Es,
                  ps = yield ss.runAttempt((() => ts(hs, ss.unloading)), Es > 0);
                if (Es += ps.attemptsMade, "success" === ps.kind) return {
                  kind: "success",
                  attempts: Es,
                  elapsedTimeMs: ss.options.getNow() - ks
                };
                if (os = ps.failure, "terminal" === ps.kind || ss.unloading) return {
                  kind: "terminal",
                  attempts: Es,
                  elapsedTimeMs: ss.options.getNow() - ks,
                  failure: os
                };
                if (Es >= ss.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Es,
                  elapsedTimeMs: ss.options.getNow() - ks,
                  failure: os,
                  reason: "retries-exhausted"
                };
                if (null != ps.retryAfterMs && ps.retryAfterMs > ss.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Es,
                  elapsedTimeMs: ss.options.getNow() - ks,
                  failure: os,
                  reason: "retry-after-too-long"
                };
                const xs = Math.min(null !== (Ps = ps.retryAfterMs) && void 0 !== Ps ? Ps : ss.options.retry.initialBackoffMs * Math.pow(ss.options.retry.backoffMultiplier, Es - 1), ss.options.retry.maxBackoffMs);
                if (null === (Os = (zs = ss.options).onRetry) || void 0 === Os || Os.call(zs, xs, Es + 1), yield ss.waitForTurn(Cs, xs)) {
                  const Cs = ss.options.retry.maxAttempts - Es,
                    os = yield ss.runAttempt((() => ts(Cs, !0)));
                  return Es += os.attemptsMade, {
                    kind: "success" === os.kind ? "success" : "terminal",
                    attempts: Es,
                    elapsedTimeMs: ss.options.getNow() - ks,
                    failure: "success" === os.kind ? void 0 : os.failure
                  }
                }
              }
            }));
            return function(ss) {
              return ts.apply(this, arguments)
            }
          }(),
          release: () => {
            ts || (ts = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ss = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Cs of ss) Cs.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((ts, ks) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Cs = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ss().then((ss => {
                Cs(), ts(ss)
              }), (ss => {
                Cs(), ks(ss)
              }))
            },
            isRedelivery: Cs
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ss = this.options.getNow(),
            Cs = this.attemptQueue.findIndex((Cs => {
              let {
                isRedelivery: ts
              } = Cs;
              return this.unloading || !ts || ss >= this.nextSendAt
            }));
          if (Cs < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ss)));
          const [ts] = this.attemptQueue.splice(Cs, 1);
          ts.isRedelivery && !this.unloading && (this.nextSendAt = ss + 1), ts.run()
        }
      }
      waitForTurn(ss, Cs) {
        const ts = Math.min(Cs * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Cs => {
          this.waiting.push({
            sequence: ss,
            readyAt: this.options.getNow() + ts,
            resolve: Cs
          }), this.waiting.sort(((ss, Cs) => ss.readyAt === Cs.readyAt ? ss.sequence - Cs.sequence : ss.readyAt - Cs.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ss = this.waiting[0],
          Cs = ss.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Cs = this.waiting.indexOf(ss);
          Cs >= 0 && this.waiting.splice(Cs, 1), ss.resolve(!1), this.scheduleNext()
        }), Math.max(0, Cs - this.options.getNow()))
      }
    };

    function ME(ss, Cs) {
      if (null == ss) return {};
      var ts, ks, os = function(ss, Cs) {
        if (null == ss) return {};
        var ts = {};
        for (var ks in ss)
          if ({}.hasOwnProperty.call(ss, ks)) {
            if (Cs.includes(ks)) continue;
            ts[ks] = ss[ks]
          } return ts
      }(ss, Cs);
      if (Object.getOwnPropertySymbols) {
        var Es = Object.getOwnPropertySymbols(ss);
        for (ks = 0; ks < Es.length; ks++) ts = Es[ks], Cs.includes(ts) || {}.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
      }
      return os
    }

    function wE(ss) {
      const {
        size: Cs,
        concurrency: ts
      } = ss, ks = [];
      let os = 0;
      const Es = () => {
        if (os < ts && ks.length) {
          const {
            producer: ss,
            resolve: Cs,
            reject: ts
          } = ks.shift();
          os++, ss().then((ss => {
            os--, Es(), Cs(ss)
          }), (ss => {
            os--, Es(), ts(ss)
          }))
        }
      };
      return {
        add: ss => {
          if (ks.length + os >= Cs) throw new Error("Task buffer full");
          return new Promise(((Cs, ts) => {
            ks.push({
              producer: ss,
              resolve: Cs,
              reject: ts
            }), Es()
          }))
        }
      }
    }
    const XE = ["headers"],
      AE = ["keepalive", "signal"],
      SE = new Set([408, 425, 429, 500, 502, 503, 504]),
      uE = new Set([429, 503]);
    let nE = 0,
      vE = 0;
    var lE = class extends Error {};
    var VE = class extends kE {
      constructor(ss) {
        var Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms;
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ot, this.pendingCustomSends = 0, this.getNow = null !== (Cs = ss.getNow) && void 0 !== Cs ? Cs : Date.now, this.requestTimeoutMs = null !== (ts = ss.requestTimeoutMs) && void 0 !== ts ? ts : 1e4, this.compressionEnabled = null !== (ks = ss.requestCompression) && void 0 !== ks && ks && "undefined" !== typeof CompressionStream, ss.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new TE({
          bufferSize: null !== (os = ss.bufferSize) && void 0 !== os ? os : 30,
          concurrency: null !== (Es = ss.concurrency) && void 0 !== Es ? Es : 5,
          retry: {
            maxAttempts: null !== (Ps = null === (Os = ss.retry) || void 0 === Os ? void 0 : Os.maxAttempts) && void 0 !== Ps ? Ps : 3,
            initialBackoffMs: null !== (zs = null !== (hs = null === (ps = ss.retry) || void 0 === ps ? void 0 : ps.initialBackoffMs) && void 0 !== hs ? hs : ss.defaultRateLimitBackoffMs) && void 0 !== zs ? zs : 1e3,
            maxBackoffMs: null !== (xs = null === (Ds = ss.retry) || void 0 === Ds ? void 0 : Ds.maxBackoffMs) && void 0 !== xs ? xs : 3e4,
            backoffMultiplier: null !== (qs = null === (fs = ss.retry) || void 0 === fs ? void 0 : fs.backoffMultiplier) && void 0 !== qs ? qs : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Hs = ss.getRandom) && void 0 !== Hs ? Hs : Math.random,
          onRetry: (ss, Cs) => {
            this.logDebug(`Retrying failed request after ${ss}ms. Attempt ${Cs}.`)
          }
        }), this.customPromiseBuffer = wE({
          size: null !== (Ts = ss.bufferSize) && void 0 !== Ts ? Ts : 30,
          concurrency: null !== (Ms = ss.concurrency) && void 0 !== Ms ? Ms : 5
        }), this.defaultPromiseBuffer = {
          add: ss => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ss);
            const Cs = this.deliveryQueue.reserve();
            if (!Cs) throw new Error("Task buffer full");
            return this.runBufferedTask(Cs, ss)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ss) {
        var Cs = this;
        return dk((function*() {
          const ts = Cs.promiseBuffer;
          if (ts !== Cs.defaultPromiseBuffer || ts.add !== Cs.defaultBufferAdd) {
            Cs.pendingCustomSends++;
            try {
              yield ts.add((() => Cs.deliver(ss)))
            } catch (ks) {
              Cs.logError("Permanent delivery failure", {
                error: ks,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Cs.pendingCustomSends--
            }
          } else yield Cs.deliver(ss)
        }))()
      }
      runBufferedTask(ss, Cs) {
        return dk((function*() {
          let ts;
          try {
            return yield ss.deliver(dk((function*() {
              return ts = yield Cs(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), ts
          } finally {
            ss.release()
          }
        }))()
      }
      deliver(ss) {
        var Cs = this;
        return dk((function*() {
          const ts = Cs.deliveryQueue.reserve();
          if (ts) try {
            const ks = yield Cs.prepareRequest(ss), os = yield ts.deliver(((ss, ts) => Cs.performAttempt(ks, ss, ts)));
            "terminal" === os.kind && Cs.logError("retries-exhausted" === os.reason ? "Delivery retries exhausted" : "Permanent delivery failure", DC(DC({}, os.failure), {}, {
              reason: os.reason,
              attempts: os.attempts,
              elapsedTimeMs: os.elapsedTimeMs
            }))
          } catch (ks) {
            Cs.logError("Permanent delivery failure", {
              error: ks,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            ts.release()
          } else Cs.logError("Permanent delivery failure", {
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
        var Cs = this;
        return dk((function*() {
          var ts, ks;
          const os = OE(ss),
            Es = null === (ts = os.meta.session) || void 0 === ts ? void 0 : ts.id,
            Ps = JSON.stringify(os),
            Os = null !== (ks = Cs.options.requestOptions) && void 0 !== ks ? ks : {},
            {
              headers: zs = {}
            } = Os,
            hs = ME(Os, XE),
            {
              keepalive: ps,
              signal: xs
            } = hs,
            Ds = ME(hs, AE),
            qs = {};
          for (const [ss, Cs] of Object.entries(zs)) qs[ss] = "function" === typeof Cs ? yield Cs(): Cs;
          let fs = Ps,
            Hs = function(ss) {
              return "undefined" === typeof TextEncoder ? ss.length : (new TextEncoder).encode(ss).byteLength
            }(Ps);
          const Ts = {};
          return Cs.compressionEnabled && (fs = yield Cs.compress(Ps), Hs = fs.size, Ts["Content-Encoding"] = "gzip"), {
            bodySize: Hs,
            sessionId: Es,
            requestInit: DC({
              method: "POST",
              headers: DC(DC(DC(DC(DC({
                "Content-Type": "application/json"
              }, Ts), qs), Cs.options.apiKey ? {
                "x-api-key": Cs.options.apiKey
              } : {}), Es ? {
                "x-faro-session-id": Es
              } : {}), {}, {
                "Idempotency-Key": XC(20)
              }),
              body: fs
            }, Ds)
          }
        }))()
      }
      performAttempt(ss, Cs, ts) {
        var ks = this;
        return dk((function*() {
          var os;
          const Es = null === (os = ks.options.requestOptions) || void 0 === os ? void 0 : os.signal;
          if (null === Es || void 0 === Es ? void 0 : Es.aborted) return {
            kind: "terminal",
            failure: {
              error: Es.reason
            },
            attemptsMade: 0
          };
          let Ps = 0;
          try {
            var Os;
            const os = yield ks.fetchWithKeepaliveFallback(ss.requestInit, ss.bodySize, !!ts || (null === (Os = ks.options.requestOptions) || void 0 === Os ? void 0 : Os.keepalive), Cs, (() => Ps++));
            if (ks.handleResponse(os, ss.sessionId), os.status >= 200 && os.status < 300) return {
              kind: "success",
              attemptsMade: Ps
            };
            const Es = {
              status: os.status
            };
            return !SE.has(os.status) || ts ? {
              kind: "terminal",
              failure: Es,
              attemptsMade: Ps
            } : {
              kind: "retry",
              failure: Es,
              attemptsMade: Ps,
              retryAfterMs: uE.has(os.status) ? ks.getRetryAfterDelayMs(os) : void 0
            }
          } catch (zs) {
            const ss = {
              error: zs
            };
            return (null === Es || void 0 === Es ? void 0 : Es.aborted) || !ks.isFetchNetworkError(zs) || ts ? {
              kind: "terminal",
              failure: ss,
              attemptsMade: Ps
            } : {
              kind: "retry",
              failure: ss,
              attemptsMade: Ps
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ss, Cs, ts, ks, os) {
        var Es = this;
        return dk((function*() {
          const Ps = Es.getNow(),
            Os = Es.reserveKeepalive(Cs, ts);
          try {
            return yield Es.fetchWithTimeout(DC(DC({}, ss), {}, {
              keepalive: Os.keepalive
            }), Es.requestTimeoutMs, os)
          } catch (hs) {
            var zs;
            if (Os.keepalive && ks > 1 && Es.isFetchNetworkError(hs) && !(hs instanceof lE) && !(null === (zs = Es.options.requestOptions) || void 0 === zs || null === (zs = zs.signal) || void 0 === zs ? void 0 : zs.aborted)) {
              Es.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Cs = Es.requestTimeoutMs - (Es.getNow() - Ps);
              return Es.fetchWithTimeout(DC(DC({}, ss), {}, {
                keepalive: !1
              }), Cs, os)
            }
            throw hs
          } finally {
            Os.release()
          }
        }))()
      }
      fetchWithTimeout(ss, Cs, ts) {
        var ks = this;
        return dk((function*() {
          var os;
          const Es = null === (os = ks.options.requestOptions) || void 0 === os ? void 0 : os.signal;
          if (ks.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return ts(), fetch(ks.options.url, DC(DC({}, ss), {}, {
            signal: Es
          }));
          if (Cs <= 0) throw new lE("Request timed out");
          const Ps = new AbortController,
            Os = () => Ps.abort(null === Es || void 0 === Es ? void 0 : Es.reason);
          null === Es || void 0 === Es || Es.addEventListener("abort", Os, {
            once: !0
          });
          let zs = !1;
          const hs = setTimeout((() => {
            zs = !0, Ps.abort()
          }), Cs);
          try {
            return ts(), yield fetch(ks.options.url, DC(DC({}, ss), {}, {
              signal: Ps.signal
            }))
          } catch (ps) {
            if (zs && !(null === Es || void 0 === Es ? void 0 : Es.aborted)) throw new lE("Request timed out");
            throw ps
          } finally {
            clearTimeout(hs), null === Es || void 0 === Es || Es.removeEventListener("abort", Os)
          }
        }))()
      }
      getRetryAfterDelayMs(ss) {
        const Cs = ss.headers.get("Retry-After");
        if (!Cs) return;
        if (/^\d+$/.test(Cs)) {
          const ss = 1e3 * Number(Cs);
          return Number.isFinite(ss) ? ss : Number.POSITIVE_INFINITY
        }
        const ts = this.getNow(),
          ks = function(ss, Cs) {
            const ts = hE.exec(ss);
            if (ts) {
              const [, ss, Cs, ks, os, Es, Ps, Os] = ts;
              return HE({
                weekday: DE.indexOf(ss),
                day: Number(Cs),
                month: fE.indexOf(ks),
                year: Number(os),
                hour: Number(Es),
                minute: Number(Ps),
                second: Number(Os)
              })
            }
            const ks = pE.exec(ss);
            if (ks) {
              const [, ss, ts, Ps, Os, zs, hs, ps] = ks, xs = new Date(Cs);
              if (Number.isNaN(xs.getTime())) return;
              const Ds = xs.getUTCFullYear();
              let qs = 100 * Math.floor(Ds / 100) + Number(Os);
              qs < Ds && (qs += 100);
              const fs = fE.indexOf(Ps),
                Hs = {
                  month: fs,
                  day: Number(ts),
                  hour: Number(zs),
                  minute: Number(hs),
                  second: Number(ps),
                  millisecond: 0
                },
                Ts = {
                  month: xs.getUTCMonth(),
                  day: xs.getUTCDate(),
                  hour: xs.getUTCHours(),
                  minute: xs.getUTCMinutes(),
                  second: xs.getUTCSeconds(),
                  millisecond: xs.getUTCMilliseconds()
                };
              return (qs > Ds + 50 || qs === Ds + 50 && (Es = Ts, ((os = Hs).month - Es.month || os.day - Es.day || os.hour - Es.hour || os.minute - Es.minute || os.second - Es.second || os.millisecond - Es.millisecond) > 0)) && (qs -= 100), HE({
                weekday: qE.indexOf(ss),
                day: Number(ts),
                month: fs,
                year: qs,
                hour: Number(zs),
                minute: Number(hs),
                second: Number(ps)
              })
            }
            var os, Es;
            const Ps = xE.exec(ss);
            if (!Ps) return;
            const [, Os, zs, hs, ps, xs, Ds, qs, fs] = Ps;
            return HE({
              weekday: DE.indexOf(Os),
              day: Number(null !== hs && void 0 !== hs ? hs : ps),
              month: fE.indexOf(zs),
              year: Number(fs),
              hour: Number(xs),
              minute: Number(Ds),
              second: Number(qs)
            })
          }(Cs, ts);
        return null == ks ? void 0 : Math.max(0, ks - ts)
      }
      reserveKeepalive(ss, Cs) {
        if (!1 === Cs || ss > 6e4 || nE + ss > 6e4 || vE >= 9) return {
          keepalive: !1,
          release: JC
        };
        nE += ss, vE++;
        let ts = !1;
        return {
          keepalive: !0,
          release: () => {
            ts || (ts = !0, nE -= ss, vE--)
          }
        }
      }
      handleResponse(ss, Cs) {
        202 === ss.status && "invalid" === ss.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Cs), ss.text().catch(JC)
      }
      isFetchNetworkError(ss) {
        return ss instanceof TypeError || ss instanceof lE || ss instanceof DOMException && "AbortError" === ss.name
      }
      compress(ss) {
        return dk((function*() {
          const Cs = [],
            ts = new ReadableStream({
              start(Cs) {
                Cs.enqueue((new TextEncoder).encode(ss)), Cs.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ss,
              value: ks
            } = yield ts.read();
            if (ss) return new Blob(Cs);
            Cs.push(ks)
          }
        }))()
      }
      extendFaroSession(ss, Cs, ts) {
        var ks, os;
        const Es = ss.sessionTracking;
        if (!(null === Es || void 0 === Es ? void 0 : Es.enabled)) return void Cs("Session expired.");
        const {
          fetchUserSession: Ps,
          storeUserSession: Os
        } = QC(Es), zs = null === (ks = this.metas.value.session) || void 0 === ks ? void 0 : ks.id, hs = null === (os = Ps()) || void 0 === os ? void 0 : os.sessionId;
        ts && ts === zs && ts === hs ? (bC({
          fetchUserSession: Ps,
          storeUserSession: Os
        })({
          forceSessionExtend: !0
        }), Cs("Session expired; created new session.")) : Cs("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const GE = () => {
      const ss = window.k6;
      return {
        k6: DC({
          isK6Browser: !0
        }, (null === ss || void 0 === ss ? void 0 : ss.testRunId) && {
          testRunId: null === ss || void 0 === ss ? void 0 : ss.testRunId
        })
      }
    };
    let aE, FE;

    function BE() {
      let {
        generatePageId: ss,
        initialPageMeta: Cs
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const ts = location.href;
        return as(ss) && aE !== ts && (aE = ts, FE = ss(location)), {
          page: DC(DC({
            url: ts
          }, FE ? {
            id: FE
          } : {}), Cs)
        }
      }
    }

    function bE() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ct,
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ts = YC;
      return Cs > 0 && (ts.error = Cs >= 1 ? function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        ss.error(`${ts.prefix}\n`, ...ks)
      } : JC, ts.warn = Cs >= 2 ? function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        ss.warn(`${ts.prefix}\n`, ...ks)
      } : JC, ts.info = Cs >= 3 ? function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        ss.info(`${ts.prefix}\n`, ...ks)
      } : JC, ts.debug = Cs >= 4 ? function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        ss.debug(`${ts.prefix}\n`, ...ks)
      } : JC), ts
    }
    const cE = "faro",
      KE = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      RE = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function LE(ss) {
      var Cs, ts, os, Es, Ps, Os;
      const zs = [],
        ps = bE(ss.unpatchedConsole, ss.internalLoggerLevel);
      ss.transports ? ((ss.url || ss.apiKey) && ps.error('if "transports" is defined, "url" and "apiKey" should not be defined'), zs.push(...ss.transports)) : ss.url ? zs.push(new VE({
        url: ss.url,
        apiKey: ss.apiKey,
        requestCompression: ss.requestCompression
      })) : ps.error('either "url" or "transports" must be defined');
      const {
        dedupe: xs = !0,
        eventDomain: Ds = ks,
        globalObjectKey: qs = cE,
        instrumentations: fs = Io(),
        internalLoggerLevel: Hs = dC,
        isolate: Ts = !1,
        logArgsSerializer: Ms = Kt,
        metas: ws = UE(ss),
        paused: Xs = !1,
        preventGlobalExposure: As = !1,
        unpatchedConsole: Ss = Ct,
        url: us,
        experimental: ns
      } = ss, vs = ME(ss, RE), ls = null !== (Cs = null === ns || void 0 === ns ? void 0 : ns.trackNavigation) && void 0 !== Cs && Cs, Vs = {
        dataAttributeName: Co(null !== (ts = null === (os = ss.userActionsInstrumentation) || void 0 === os ? void 0 : os.dataAttributeName) && void 0 !== ts ? ts : mk),
        excludeItem: null === (Es = ss.userActionsInstrumentation) || void 0 === Es ? void 0 : Es.excludeItem,
        initialActivityTimeout: to(null === (Ps = ss.userActionsInstrumentation) || void 0 === Ps ? void 0 : Ps.initialActivityTimeout, 100, (ss => ps.warn(ss)))
      };
      return DC(DC({}, vs), {}, {
        batching: DC(DC({}, KE), ss.batching),
        dedupe: xs,
        globalObjectKey: qs,
        instrumentations: gE(fs, ss),
        internalLoggerLevel: Hs,
        isolate: Ts,
        logArgsSerializer: Ms,
        metas: ws,
        parseStacktrace: Mt,
        paused: Xs,
        preventGlobalExposure: As,
        transports: zs,
        unpatchedConsole: Ss,
        eventDomain: Ds,
        ignoreUrls: [...null !== (Os = ss.ignoreUrls) && void 0 !== Os ? Os : [], ...us ? [us] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: DC(DC(DC({}, hs), ss.sessionTracking), yE({
          trackGeolocation: ss.trackGeolocation,
          sessionTracking: ss.sessionTracking
        })),
        userActionsInstrumentation: Vs,
        experimental: {
          trackNavigation: ls
        }
      })
    }

    function gE(ss, Cs) {
      let {
        experimental: ts
      } = Cs;
      var ks;
      const os = null !== (ks = null === ts || void 0 === ts ? void 0 : ts.trackNavigation) && void 0 !== ks && ks;
      return ss.filter((ss => !("@grafana/faro-web-sdk:instrumentation-navigation" === ss.name && !os)))
    }

    function UE(ss) {
      var Cs, ts, ks;
      const {
        page: os,
        generatePageId: Es
      } = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.pageTracking) && void 0 !== Cs ? Cs : {}, Ps = [jo, sE, BE({
        generatePageId: Es,
        initialPageMeta: os
      }), ...null !== (ts = ss.metas) && void 0 !== ts ? ts : [], tE];
      return Gs(null === (ks = window) || void 0 === ks ? void 0 : ks.k6) ? [...Ps, GE] : Ps
    }

    function yE(ss) {
      let {
        trackGeolocation: Cs,
        sessionTracking: ts
      } = ss;
      var ks;
      const os = {};
      return ls(Cs) && (os.geoLocationTrackingEnabled = Cs), Ys(os) ? {} : {
        session: DC(DC({}, null !== (ks = null === ts || void 0 === ts ? void 0 : ts.session) && void 0 !== ks ? ks : {}), {}, {
          overrides: os
        })
      }
    }
    const WE = new WeakSet;

    function iE(ss) {
      return WE.add(ss), ss
    }

    function rE(ss, Cs) {
      if (ss.capture) return iE(ss.capture(Cs));
      const ts = iE(ss.value);
      return null === Cs || void 0 === Cs || Cs(), ts
    }

    function ZE(ss) {
      const Cs = `__faroBundleId_${ss}`,
        ts = null === ps || void 0 === ps ? void 0 : ps[Cs];
      if ("string" === typeof ts && "" !== ts) return ts;
      const ks = "undefined" !== typeof window ? window[Cs] : void 0;
      return "string" === typeof ks && "" !== ks ? ks : void 0
    }

    function QE(ss) {
      var Cs, ts;
      const ks = ss.config.app.name,
        os = ks ? function(ss) {
          return null === ps || void 0 === ps ? void 0 : ps[`__faroGitHash_${ss}`]
        }(ks) : void 0,
        Es = {
          sdk: {
            version: ot,
            name: "faro"
          },
          app: st({
            bundleId: ks && ZE(ks)
          }, void 0 !== os ? {
            gitHash: os
          } : {})
        },
        Ps = null === (Cs = ss.config.sessionTracking) || void 0 === Cs ? void 0 : Cs.session;
      Ps && ss.api.setSession(Ps), ss.config.app && (Es.app = st(st({}, ss.config.app), Es.app)), ss.config.user && (Es.user = ss.config.user), ss.config.view && (Es.view = ss.config.view), ss.metas.add(Es, ...null !== (ts = ss.config.metas) && void 0 !== ts ? ts : [])
    }
    var JE = class {
      constructor(ss, Cs) {
        var ts, ks;
        this.signalBuffer = [], this.itemLimit = null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.itemLimit) && void 0 !== ts ? ts : 50, this.sendTimeout = null !== (ks = null === Cs || void 0 === Cs ? void 0 : Cs.sendTimeout) && void 0 !== ks ? ks : 250, this.paused = (null === Cs || void 0 === Cs ? void 0 : Cs.paused) || !1, this.sendFn = ss, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Cs = new Map;
        return ss.forEach((ss => {
          const ts = JSON.stringify(ss.meta);
          let ks = Cs.get(ts);
          ks = void 0 === ks ? [ss] : [...ks, ss], Cs.set(ts, ks)
        })), Array.from(Cs.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ss = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ss).forEach(this.sendFn)
        } catch (Cs) {
          throw this.signalBuffer = [...ss, ...this.signalBuffer], this.trimBufferToLimit(), Cs
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function IE(ss, Cs, ts, ks) {
      var os;
      Cs.debug("Initializing transports");
      const Es = [];
      let Ps = [];
      const Os = ss => {
        let Cs = ss;
        for (const ks of Ps) {
          const ss = Cs.map(ks).filter(Boolean);
          if (0 === ss.length) return [];
          Cs = YE(ss, ts)
        }
        return Cs
      };
      let zs;
      (null === (os = ts.batching) || void 0 === os ? void 0 : os.enabled) && (zs = new JE((ss => {
        const ts = Os(ss);
        if (0 !== ts.length)
          for (const ks of Es) Cs.debug(`Transporting item using ${ks.name}\n`, ts), ks.isBatched() && ks.send(ts)
      }), {
        sendTimeout: ts.batching.sendTimeout,
        itemLimit: ts.batching.itemLimit,
        paused: ts.paused
      }));
      return {
        add: function() {
          Cs.debug("Adding transports");
          for (var os = arguments.length, Ps = new Array(os), Os = 0; Os < os; Os++) Ps[Os] = arguments[Os];
          Ps.forEach((os => {
            Cs.debug(`Adding "${os.name}" transport`), Es.some((ss => ss === os)) ? Cs.warn(`Transport ${os.name} is already added`) : (os.unpatchedConsole = ss, os.internalLogger = Cs, os.config = ts, os.metas = ks, Es.push(os))
          }))
        },
        addBeforeSendHooks: function() {
          Cs.debug("Adding beforeSendHooks\n", Ps);
          for (var ss = arguments.length, ts = new Array(ss), ks = 0; ks < ss; ks++) ts[ks] = arguments[ks];
          ts.forEach((ss => {
            ss && Ps.push(ss)
          }))
        },
        getBeforeSendHooks: () => [...Ps],
        execute: ss => {
          var os;
          if (!ts.paused && rC(ks).shouldCapture()) {
            if (xs = ss.meta, !WE.has(xs)) {
              var Ps, hs, ps;
              const Cs = null === (Ps = ks.value.session) || void 0 === Ps ? void 0 : Ps.id,
                os = rE(ks);
              if (ts.paused) return;
              const Es = st({}, ss.meta);
              (null === (hs = Es.session) || void 0 === hs ? void 0 : hs.id) === Cs && (null === (ps = os.session) || void 0 === ps ? void 0 : ps.id) !== Cs && (void 0 === os.session ? delete Es.session : Es.session = os.session), ss = st(st({}, ss), {}, {
                meta: iE(Es)
              })
            }
            var xs;
            (null === (os = ts.batching) || void 0 === os ? void 0 : os.enabled) && (null === zs || void 0 === zs || zs.addItem(ss)), (ss => {
              var ks;
              if ((null === (ks = ts.batching) || void 0 === ks ? void 0 : ks.enabled) && Es.every((ss => ss.isBatched()))) return;
              const [os] = Os([ss]);
              if (void 0 !== os)
                for (const Os of Es) {
                  var Ps;
                  Cs.debug(`Transporting item using ${Os.name}\n`, os), Os.isBatched() ? (null === (Ps = ts.batching) || void 0 === Ps ? void 0 : Ps.enabled) || Os.send([os]) : Os.send(os)
                }
            })(ss)
          }
        },
        isPaused: () => ts.paused,
        pause: () => {
          Cs.debug("Pausing transports"), null === zs || void 0 === zs || zs.pause(), ts.paused = !0
        },
        remove: function() {
          Cs.debug("Removing transports");
          for (var ss = arguments.length, ts = new Array(ss), ks = 0; ks < ss; ks++) ts[ks] = arguments[ks];
          ts.forEach((ss => {
            Cs.debug(`Removing "${ss.name}" transport`);
            const ts = Es.indexOf(ss); - 1 !== ts ? Es.splice(ts, 1) : Cs.warn(`Transport "${ss.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ss = arguments.length, ts = new Array(ss), ks = 0; ks < ss; ks++) ts[ks] = arguments[ks];
          Cs.debug("Removing beforeSendHooks"), Ps = Ps.filter((ss => !ts.includes(ss)))
        },
        get transports() {
          return [...Es]
        },
        unpause: () => {
          Cs.debug("Unpausing transports"), null === zs || void 0 === zs || zs.start(), ts.paused = !1
        }
      }
    }

    function YE(ss, Cs) {
      if (Cs.preserveOriginalError)
        for (const ts of ss) "exception" === ts.type && delete ts.payload.originalError;
      return ss
    }
    let dE = Ct;

    function eE(ss) {
      var Cs;
      return dE = null !== (Cs = ss.unpatchedConsole) && void 0 !== Cs ? Cs : dE, dE
    }
    let NE, mE = YC;

    function jE(ss, Cs) {
      return mE = bE(ss, Cs.internalLoggerLevel), mE
    }

    function sP(ss) {
      let {
        internalLogger: Cs,
        config: ts,
        metas: ks,
        transports: os,
        tracesApi: Es,
        userActionsApi: Ps
      } = ss;
      var Os;
      Cs.debug("Initializing exceptions API");
      let zs = null;
      NE = null !== (Os = ts.parseStacktrace) && void 0 !== Os ? Os : NE;
      const hs = ss => {
          Cs.debug("Changing stacktrace parser"), NE = null !== ss && void 0 !== ss ? ss : NE
        },
        {
          ignoreErrors: ps = [],
          preserveOriginalError: xs
        } = ts;
      return hs(ts.parseStacktrace), {
        changeStacktraceParser: hs,
        getStacktraceParser: () => NE,
        pushError: function(ss) {
          let {
            skipDedupe: Os,
            stackFrames: hs,
            type: Ds,
            context: qs,
            spanContext: fs,
            timestampOverwriteMs: Hs,
            originalError: Ts,
            fingerprint: Ms,
            fatal: ws
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ss, Cs) {
              const {
                message: ts,
                name: ks,
                stack: os
              } = Cs;
              return Es = ss, Ps = ts + " " + ks + " " + os, Es.some((ss => us(ss) ? Ps.includes(ss) : !!Ps.match(ss)));
              var Es, Ps
            }(ps, null !== Ts && void 0 !== Ts ? Ts : ss)) try {
            var Xs, As;
            if (!rC(ks).shouldCapture()) return;
            const ps = UC(st(st({}, function(ss) {
                let Cs = ss.cause;
                gs(Cs) ? Cs = ss.cause.toString() : null !== Cs && (Gs(ss.cause) || Fs(ss.cause)) ? Cs = gC(ss.cause) : null != Cs && (Cs = ss.cause.toString());
                return null == Cs ? {} : {
                  cause: Cs
                }
              }(null !== Ts && void 0 !== Ts ? Ts : ss)), null !== qs && void 0 !== qs ? qs : {})),
              us = st(st(st(st({
                type: Ds || ss.name || "Error",
                value: ss.message,
                timestamp: Hs ? MC(Hs) : TC(),
                trace: fs ? {
                  trace_id: fs.traceId,
                  span_id: fs.spanId
                } : Es.getTraceContext()
              }, Ys(ps) ? {} : {
                context: ps
              }), xs ? {
                originalError: Ts
              } : {}), Ms ? {
                fingerprint: Ms
              } : {}), void 0 !== ws ? {
                fatal: ws
              } : {});
            hs = null !== (Xs = hs) && void 0 !== Xs ? Xs : ss.stack ? null === NE || void 0 === NE ? void 0 : NE(ss).frames : void 0, (null === hs || void 0 === hs ? void 0 : hs.length) && (us.stacktrace = {
              frames: hs
            });
            const ns = {
              type: us.type,
              value: us.value,
              stacktrace: us.stacktrace,
              context: us.context,
              fingerprint: us.fingerprint,
              fatal: null !== (As = us.fatal) && void 0 !== As && As
            };
            if (!Os && ts.dedupe && !Ss(zs) && AC(ns, zs)) return void Cs.debug("Skipping error push because it is the same as the last one\n", us);
            const vs = zs,
              ls = rE(ks);
            if (zs !== vs && !Os && ts.dedupe && AC(ns, zs)) return;
            zs = ns;
            const Vs = {
              meta: ls,
              payload: us,
              type: "exception"
            };
            Cs.debug("Pushing exception\n", Vs), Go(Ps.getActiveUserAction(), Vs) || os.execute(Vs)
          } catch (ns) {
            Cs.error("Error pushing event", ns)
          }
        }
      }
    }

    function CP(ss, Cs, ts, ks, os) {
      Cs.debug("Initializing API");
      let Es = null;
      const Ps = function(ss) {
          let {
            transports: Cs,
            internalLogger: ts,
            config: ks,
            pushEvent: os
          } = ss;
          var Es;
          const Ps = null === (Es = ks.userActionsInstrumentation) || void 0 === Es ? void 0 : Es.excludeItem;
          let Os;
          const zs = () => Os;
          return {
            startUserAction: (ss, ks, Es) => {
              if (void 0 === zs()) {
                const ts = new vo({
                  name: ss,
                  transports: Cs,
                  attributes: ks,
                  trigger: (null === Es || void 0 === Es ? void 0 : Es.triggerName) || "faroApiCall",
                  importance: (null === Es || void 0 === Es ? void 0 : Es.importance) || uo.Normal,
                  trackUserActionsExcludeItem: Ps,
                  pushEvent: os
                });
                return ts.filter((ss => [3, 2].includes(ss))).first().subscribe((() => {
                  Os = void 0
                })), Vo.notify({
                  type: So,
                  userAction: ts,
                  initialActivityTimeout: null === Es || void 0 === Es ? void 0 : Es.initialActivityTimeout
                }), Os = ts, Os
              }
              ts.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: zs
          }
        }({
          transports: os,
          config: ts,
          internalLogger: Cs,
          pushEvent: (ss, ts, ks, os) => {
            Es ? Es(ss, ts, ks, os) : Cs.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ss,
              attributes: ts,
              domain: ks,
              options: os
            })
          }
        }),
        Os = function(ss, Cs, ts, ks, os) {
          let Es;
          return Cs.debug("Initializing traces API"), {
            getOTEL: () => Es,
            getTraceContext: () => {
              const ss = null === Es || void 0 === Es ? void 0 : Es.trace.getSpanContext(Es.context.active());
              return ss ? {
                trace_id: ss.traceId,
                span_id: ss.spanId
              } : void 0
            },
            initOTEL: (ss, ts) => {
              Cs.debug("Initializing OpenTelemetry"), Es = {
                trace: ss,
                context: ts
              }
            },
            isOTELInitialized: () => !!Es,
            pushTraces: ss => {
              try {
                if (!rC(ks).shouldCapture()) return;
                const ts = {
                  type: "trace",
                  payload: ss,
                  meta: rE(ks)
                };
                Cs.debug("Pushing trace\n", ts), os.execute(ts)
              } catch (ts) {
                Cs.error("Error pushing trace\n", ts)
              }
            }
          }
        }(0, Cs, 0, ks, os),
        zs = {
          unpatchedConsole: ss,
          internalLogger: Cs,
          userActionsApi: Ps,
          config: ts,
          metas: ks,
          transports: os,
          tracesApi: Os
        },
        hs = function(ss) {
          let {
            internalLogger: Cs,
            config: ts,
            metas: ks,
            transports: os,
            tracesApi: Es,
            userActionsApi: Ps
          } = ss, Os = null;
          return {
            pushEvent: function(ss, zs, hs) {
              let {
                skipDedupe: ps,
                spanContext: xs,
                timestampOverwriteMs: Ds,
                customPayloadTransformer: qs = ss => ss
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!rC(ks).shouldCapture()) return;
                const fs = UC(zs),
                  Hs = qs({
                    name: ss,
                    domain: null !== hs && void 0 !== hs ? hs : ts.eventDomain,
                    attributes: Ys(fs) ? void 0 : fs,
                    timestamp: Ds ? MC(Ds) : TC(),
                    trace: xs ? {
                      trace_id: xs.traceId,
                      span_id: xs.spanId
                    } : Es.getTraceContext()
                  }),
                  Ts = {
                    name: Hs.name,
                    attributes: Hs.attributes,
                    domain: Hs.domain
                  };
                if (!ps && ts.dedupe && !Ss(Os) && AC(Ts, Os)) return void Cs.debug("Skipping event push because it is the same as the last one\n", Hs);
                const Ms = Os,
                  ws = rE(ks);
                if (Os !== Ms && !ps && ts.dedupe && AC(Ts, Os)) return;
                Os = Ts;
                const Xs = {
                  meta: ws,
                  payload: Hs,
                  type: "event"
                };
                Cs.debug("Pushing event\n", Xs), Go(Ps.getActiveUserAction(), Xs) || os.execute(Xs)
              } catch (fs) {
                Cs.error("Error pushing event", fs)
              }
            }
          }
        }(zs);
      return Es = hs.pushEvent, st(st(st(st(st(st(st({}, Os), sP(zs)), function(ss) {
        let Cs, ts, ks, os, {
          internalLogger: Es,
          metas: Ps
        } = ss;
        Es.debug("Initializing meta API");
        const Os = ss => {
            ts && Ps.remove(ts), ts = {
              user: ss
            }, Ps.add(ts)
          },
          zs = (ss, ts) => {
            var ks;
            const os = null === ts || void 0 === ts ? void 0 : ts.overrides,
              Es = os ? {
                overrides: st(st({}, null === Cs || void 0 === Cs || null === (ks = Cs.session) || void 0 === ks ? void 0 : ks.overrides), os)
              } : {};
            Cs && Ps.remove(Cs), Cs = {
              session: st(st({}, Ys(ss) ? void 0 : ss), Es)
            }, Ps.add(Cs)
          },
          hs = (ss, Cs) => {
            rC(Ps).notifySessionUpdate({
              type: "replace",
              session: ss,
              overrides: null === Cs || void 0 === Cs ? void 0 : Cs.overrides
            }), zs(ss, Cs)
          },
          ps = () => Ps.value.session,
          xs = () => Ps.value.page;
        return {
          setUser: Os,
          resetUser: Os,
          setSession: hs,
          resetSession: hs,
          getSession: ps,
          setView: (ss, Cs) => {
            var ts;
            if ((null === Cs || void 0 === Cs ? void 0 : Cs.overrides) && (rC(Ps).notifySessionUpdate({
                type: "overrides",
                overrides: Cs.overrides
              }), zs(ps(), {
                overrides: Cs.overrides
              })), (null === ks || void 0 === ks || null === (ts = ks.view) || void 0 === ts ? void 0 : ts.name) === (null === ss || void 0 === ss ? void 0 : ss.name)) return;
            const os = ks;
            ks = {
              view: ss
            }, Ps.add(ks), os && Ps.remove(os)
          },
          getView: () => Ps.value.view,
          setPage: ss => {
            var Cs;
            const ts = us(ss) ? st(st({}, null !== (Cs = null === os || void 0 === os ? void 0 : os.page) && void 0 !== Cs ? Cs : xs()), {}, {
              id: ss
            }) : ss;
            os && Ps.remove(os), os = {
              page: ts
            }, Ps.add(os)
          },
          getPage: xs
        }
      }(zs)), function(ss) {
        let {
          internalLogger: Cs,
          config: ts,
          metas: ks,
          transports: os,
          tracesApi: Es,
          userActionsApi: Ps
        } = ss;
        var Os;
        Cs.debug("Initializing logs API");
        let zs = null;
        const hs = null !== (Os = ts.logArgsSerializer) && void 0 !== Os ? Os : Kt;
        return {
          pushLog: function(ss) {
            let {
              context: Os,
              level: ps,
              skipDedupe: xs,
              spanContext: Ds,
              timestampOverwriteMs: qs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rC(ks).shouldCapture()) return;
              const fs = UC(Os),
                Hs = {
                  message: hs(ss),
                  level: null !== ps && void 0 !== ps ? ps : "log",
                  context: Ys(fs) ? void 0 : fs,
                  timestamp: qs ? MC(qs) : TC(),
                  trace: Ds ? {
                    trace_id: Ds.traceId,
                    span_id: Ds.spanId
                  } : Es.getTraceContext()
                },
                Ts = {
                  message: Hs.message,
                  level: Hs.level,
                  context: Hs.context
                };
              if (!xs && ts.dedupe && !Ss(zs) && AC(Ts, zs)) return void Cs.debug("Skipping log push because it is the same as the last one\n", Hs);
              const Ms = zs,
                ws = rE(ks);
              if (zs !== Ms && !xs && ts.dedupe && AC(Ts, zs)) return;
              zs = Ts;
              const Xs = {
                type: "log",
                payload: Hs,
                meta: ws
              };
              Cs.debug("Pushing log\n", Xs), Go(Ps.getActiveUserAction(), Xs) || os.execute(Xs)
            } catch (fs) {
              Cs.error("Error pushing log\n", fs)
            }
          }
        }
      }(zs)), function(ss) {
        let {
          internalLogger: Cs,
          config: ts,
          metas: ks,
          transports: os,
          tracesApi: Es,
          userActionsApi: Ps
        } = ss;
        Cs.debug("Initializing measurements API");
        let Os = null;
        return {
          pushMeasurement: function(ss) {
            let {
              skipDedupe: zs,
              context: hs,
              spanContext: ps,
              timestampOverwriteMs: xs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rC(ks).shouldCapture()) return;
              const Ds = UC(hs),
                qs = st(st({}, ss), {}, {
                  trace: ps ? {
                    trace_id: ps.traceId,
                    span_id: ps.spanId
                  } : Es.getTraceContext(),
                  timestamp: xs ? MC(xs) : TC(),
                  context: Ys(Ds) ? void 0 : Ds
                }),
                fs = {
                  type: qs.type,
                  values: qs.values,
                  context: qs.context
                };
              if (!zs && ts.dedupe && !Ss(Os) && AC(fs, Os)) return void Cs.debug("Skipping measurement push because it is the same as the last one\n", qs);
              const Hs = Os,
                Ts = rE(ks);
              if (Os !== Hs && !zs && ts.dedupe && AC(fs, Os)) return;
              Os = fs;
              const Ms = {
                type: "measurement",
                payload: qs,
                meta: Ts
              };
              Cs.debug("Pushing measurement\n", Ms), Go(Ps.getActiveUserAction(), Ms) || os.execute(Ms)
            } catch (Ds) {
              Cs.error("Error pushing measurement\n", Ds)
            }
          }
        }
      }(zs)), hs), Ps)
    }

    function tP(ss) {
      const Cs = eE(ss),
        ts = jE(Cs, ss);
      if (fs() && !ss.isolate) return void ts.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      ts.debug("Initializing");
      const ks = function(ss, Cs) {
          let ts, ks = [],
            os = [],
            Es = [],
            Ps = 0,
            Os = 0;
          const zs = () => ks.reduce(((ss, Cs) => Object.assign(ss, as(Cs) ? Cs() : Cs)), {}),
            hs = () => {
              if (os.length) {
                const ss = zs();
                os.forEach((Cs => Cs(ss)))
              }
            };
          return {
            add: function() {
              for (var ss = arguments.length, ts = new Array(ss), os = 0; os < ss; os++) ts[os] = arguments[os];
              Cs.debug("Adding metas\n", ts), ks.push(...ts), hs()
            },
            remove: function() {
              for (var ss = arguments.length, ts = new Array(ss), os = 0; os < ss; os++) ts[os] = arguments[os];
              Cs.debug("Removing metas\n", ts), ks = ks.filter((ss => !ts.includes(ss))), hs()
            },
            addListener: ss => {
              Cs.debug("Adding metas listener\n", ss), os.push(ss)
            },
            removeListener: ss => {
              Cs.debug("Removing metas listener\n", ss), os = os.filter((Cs => Cs !== ss))
            },
            capture: ss => {
              var Cs;
              const ks = void 0 !== ts,
                os = null !== (Cs = ts) && void 0 !== Cs ? Cs : Es;
              ks || (ts = os, Ps = 0, Os = os.length);
              try {
                for (; Ps < Os;) {
                  const ss = os[Ps++];
                  null === ss || void 0 === ss || ss()
                }
                const Cs = iE(zs());
                return null === ss || void 0 === ss || ss(), Cs
              } finally {
                ks || (ts = void 0)
              }
            },
            addCaptureListener: ss => {
              Es.push(ss)
            },
            removeCaptureListener: ss => {
              Es = Es.filter((Cs => Cs !== ss))
            },
            get value() {
              return zs()
            }
          }
        }(0, ts),
        os = IE(Cs, ts, ss, ks),
        Es = CP(Cs, ts, ss, ks, os),
        Ps = function(ss, Cs, ts, ks, os, Es) {
          Cs.debug("Initializing instrumentations");
          const Ps = [];
          return {
            add: function() {
              Cs.debug("Adding instrumentations");
              for (var Os = arguments.length, zs = new Array(Os), hs = 0; hs < Os; hs++) zs[hs] = arguments[hs];
              zs.forEach((Os => {
                Cs.debug(`Adding "${Os.name}" instrumentation`), Ps.some((ss => ss.name === Os.name)) ? Cs.warn(`Instrumentation ${Os.name} is already added`) : (Os.unpatchedConsole = ss, Os.internalLogger = Cs, Os.config = ts, Os.metas = ks, Os.transports = os, Os.api = Es, Ps.push(Os), Os.initialize())
              }))
            },
            get instrumentations() {
              return [...Ps]
            },
            remove: function() {
              Cs.debug("Removing instrumentations");
              for (var ss = arguments.length, ts = new Array(ss), ks = 0; ks < ss; ks++) ts[ks] = arguments[ks];
              ts.forEach((ss => {
                var ts, ks;
                Cs.debug(`Removing "${ss.name}" instrumentation`);
                const os = Ps.reduce(((Cs, ts, ks) => null === Cs && ts.name === ss.name ? ks : null), null);
                null !== os ? (null === (ts = (ks = Ps[os]).destroy) || void 0 === ts || ts.call(ks), Ps.splice(os, 1)) : Cs.warn(`Instrumentation "${ss.name}" is not added`)
              }))
            }
          }
        }(Cs, ts, ss, ks, os, Es),
        Os = Ts(Cs, ts, ss, ks, os, Es, Ps);
      return QE(Os),
        function(ss) {
          ss.transports.add(...ss.config.transports), ss.transports.addBeforeSendHooks(ss.config.beforeSend)
        }(Os),
        function(ss) {
          ss.instrumentations.add(...ss.config.instrumentations)
        }(Os), Os
    }

    function kP(ss) {
      const Cs = LE(ss);
      if (Cs) return tP(Cs)
    }
  },
  8627: function(ss, Cs, ts) {
    var ks;
    ! function(os, Es) {
      var Ps = "function",
        Os = "undefined",
        zs = "object",
        hs = "string",
        ps = "major",
        xs = "model",
        Ds = "name",
        qs = "type",
        fs = "vendor",
        Hs = "version",
        Ts = "architecture",
        Ms = "console",
        ws = "mobile",
        Xs = "tablet",
        As = "smarttv",
        Ss = "wearable",
        us = "embedded",
        ns = "Amazon",
        vs = "Apple",
        ls = "ASUS",
        Vs = "BlackBerry",
        Gs = "Browser",
        as = "Chrome",
        Fs = "Firefox",
        Bs = "Google",
        bs = "Honor",
        cs = "Huawei",
        Ks = "LG",
        Rs = "Microsoft",
        Ls = "Motorola",
        gs = "Nvidia",
        Us = "OnePlus",
        ys = "Opera",
        Ws = "OPPO",
        is = "Samsung",
        rs = "Sharp",
        Zs = "Sony",
        Qs = "Xiaomi",
        Is = "Zebra",
        Ys = "Facebook",
        ds = "Chromium OS",
        es = "Mac OS",
        Ns = " Browser",
        ms = function(ss) {
          for (var Cs = {}, ts = 0; ts < ss.length; ts++) Cs[ss[ts].toUpperCase()] = ss[ts];
          return Cs
        },
        sC = function(ss, Cs) {
          return typeof ss === hs && -1 !== CC(Cs).indexOf(CC(ss))
        },
        CC = function(ss) {
          return ss.toLowerCase()
        },
        tC = function(ss, Cs) {
          if (typeof ss === hs) return ss = ss.replace(/^\s\s*/, ""), typeof Cs === Os ? ss : ss.substring(0, 500)
        },
        kC = function(ss, Cs) {
          for (var ts, ks, os, Os, hs, ps, xs = 0; xs < Cs.length && !hs;) {
            var Ds = Cs[xs],
              qs = Cs[xs + 1];
            for (ts = ks = 0; ts < Ds.length && !hs && Ds[ts];)
              if (hs = Ds[ts++].exec(ss))
                for (os = 0; os < qs.length; os++) ps = hs[++ks], typeof(Os = qs[os]) === zs && Os.length > 0 ? 2 === Os.length ? typeof Os[1] == Ps ? this[Os[0]] = Os[1].call(this, ps) : this[Os[0]] = Os[1] : 3 === Os.length ? typeof Os[1] !== Ps || Os[1].exec && Os[1].test ? this[Os[0]] = ps ? ps.replace(Os[1], Os[2]) : Es : this[Os[0]] = ps ? Os[1].call(this, ps, Os[2]) : Es : 4 === Os.length && (this[Os[0]] = ps ? Os[3].call(this, ps.replace(Os[1], Os[2])) : Es) : this[Os] = ps || Es;
            xs += 2
          }
        },
        oC = function(ss, Cs) {
          for (var ts in Cs)
            if (typeof Cs[ts] === zs && Cs[ts].length > 0) {
              for (var ks = 0; ks < Cs[ts].length; ks++)
                if (sC(Cs[ts][ks], ss)) return "?" === ts ? Es : ts
            } else if (sC(Cs[ts], ss)) return "?" === ts ? Es : ts;
          return Cs.hasOwnProperty("*") ? Cs["*"] : ss
        },
        EC = {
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
        PC = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Hs, [Ds, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Hs, [Ds, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Ds, Hs],
            [/opios[\/ ]+([\w\.]+)/i],
            [Hs, [Ds, ys + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Hs, [Ds, ys + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Hs, [Ds, ys]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Hs, [Ds, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Hs, [Ds, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Ds, Hs],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Hs, [Ds, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Hs, [Ds, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Hs, [Ds, "UC" + Gs]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Hs, [Ds, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Hs, [Ds, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Hs, [Ds, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Hs, [Ds, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Hs, [Ds, "Smart Lenovo " + Gs]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Ds, /(.+)/, "$1 Secure " + Gs], Hs
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Hs, [Ds, Fs + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Hs, [Ds, ys + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Hs, [Ds, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Hs, [Ds, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Hs, [Ds, ys + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Hs, [Ds, "MIUI" + Ns]],
            [/fxios\/([\w\.-]+)/i],
            [Hs, [Ds, Fs]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Hs, [Ds, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Ds, /(.+)/, "$1Browser"], Hs
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Ds, /(.+)/, "$1" + Ns], Hs
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Hs, [Ds, is + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Hs, [Ds, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Ds, "Sogou Mobile"], Hs
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Ds, Hs],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Ds],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Hs, Ds],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Ds, Ys], Hs
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Ds, Hs],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Hs, [Ds, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Hs, [Ds, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Hs, [Ds, as + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Ds, as + " WebView"], Hs
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Hs, [Ds, "Android " + Gs]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Ds, Hs],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Hs, [Ds, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Hs, Ds],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Ds, [Hs, oC, {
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
            [Ds, Hs],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Ds, "Netscape"], Hs
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Ds, Hs],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Hs, [Ds, Fs + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Ds, [Hs, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Ds, [Hs, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Ts, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Ts, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Ts, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Ts, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Ts, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Ts, /ower/, "", CC]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Ts, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Ts, CC]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [xs, [fs, is],
              [qs, Xs]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [xs, [fs, is],
              [qs, ws]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [xs, [fs, vs],
              [qs, ws]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [xs, [fs, vs],
              [qs, Xs]
            ],
            [/(macintosh);/i],
            [xs, [fs, vs]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [xs, [fs, rs],
              [qs, ws]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [xs, [fs, bs],
              [qs, Xs]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [xs, [fs, bs],
              [qs, ws]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [xs, [fs, cs],
              [qs, Xs]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [xs, [fs, cs],
              [qs, ws]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [xs, /_/g, " "],
              [fs, Qs],
              [qs, Xs]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [xs, /_/g, " "],
              [fs, Qs],
              [qs, ws]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [xs, [fs, Ws],
              [qs, ws]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [xs, [fs, oC, {
                OnePlus: ["304", "403", "203"],
                "*": Ws
              }],
              [qs, Xs]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [xs, [fs, "Vivo"],
              [qs, ws]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [xs, [fs, "Realme"],
              [qs, ws]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [xs, [fs, Ls],
              [qs, ws]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [xs, [fs, Ls],
              [qs, Xs]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [xs, [fs, Ks],
              [qs, Xs]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [xs, [fs, Ks],
              [qs, ws]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [xs, [fs, "Lenovo"],
              [qs, Xs]
            ],
            [/(nokia) (t[12][01])/i],
            [fs, xs, [qs, Xs]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [xs, /_/g, " "],
              [qs, ws],
              [fs, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [xs, [fs, Bs],
              [qs, Xs]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [xs, [fs, Bs],
              [qs, ws]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [xs, [fs, Zs],
              [qs, ws]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [xs, "Xperia Tablet"],
              [fs, Zs],
              [qs, Xs]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [xs, [fs, Us],
              [qs, ws]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [xs, [fs, ns],
              [qs, Xs]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [xs, /(.+)/g, "Fire Phone $1"],
              [fs, ns],
              [qs, ws]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [xs, fs, [qs, Xs]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [xs, [fs, Vs],
              [qs, ws]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [xs, [fs, ls],
              [qs, Xs]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [xs, [fs, ls],
              [qs, ws]
            ],
            [/(nexus 9)/i],
            [xs, [fs, "HTC"],
              [qs, Xs]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [fs, [xs, /_/g, " "],
              [qs, ws]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [xs, [fs, "TCL"],
              [qs, Xs]
            ],
            [/(itel) ((\w+))/i],
            [
              [fs, CC], xs, [qs, oC, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [xs, [fs, "Acer"],
              [qs, Xs]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [xs, [fs, "Meizu"],
              [qs, ws]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [xs, [fs, "Ulefone"],
              [qs, ws]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [xs, [fs, "Energizer"],
              [qs, ws]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [xs, [fs, "Cat"],
              [qs, ws]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [xs, [fs, "Smartfren"],
              [qs, ws]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [xs, [fs, "Nothing"],
              [qs, ws]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [xs, [fs, "Archos"],
              [qs, Xs]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [xs, [fs, "Archos"],
              [qs, ws]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [fs, xs, [qs, Xs]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [fs, xs, [qs, ws]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [fs, xs, [qs, Xs]],
            [/(surface duo)/i],
            [xs, [fs, Rs],
              [qs, Xs]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [xs, [fs, "Fairphone"],
              [qs, ws]
            ],
            [/(u304aa)/i],
            [xs, [fs, "AT&T"],
              [qs, ws]
            ],
            [/\bsie-(\w*)/i],
            [xs, [fs, "Siemens"],
              [qs, ws]
            ],
            [/\b(rct\w+) b/i],
            [xs, [fs, "RCA"],
              [qs, Xs]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [xs, [fs, "Dell"],
              [qs, Xs]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [xs, [fs, "Verizon"],
              [qs, Xs]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [xs, [fs, "Barnes & Noble"],
              [qs, Xs]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [xs, [fs, "NuVision"],
              [qs, Xs]
            ],
            [/\b(k88) b/i],
            [xs, [fs, "ZTE"],
              [qs, Xs]
            ],
            [/\b(nx\d{3}j) b/i],
            [xs, [fs, "ZTE"],
              [qs, ws]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [xs, [fs, "Swiss"],
              [qs, ws]
            ],
            [/\b(zur\d{3}) b/i],
            [xs, [fs, "Swiss"],
              [qs, Xs]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [xs, [fs, "Zeki"],
              [qs, Xs]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [fs, "Dragon Touch"], xs, [qs, Xs]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [xs, [fs, "Insignia"],
              [qs, Xs]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [xs, [fs, "NextBook"],
              [qs, Xs]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [fs, "Voice"], xs, [qs, ws]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [fs, "LvTel"], xs, [qs, ws]
            ],
            [/\b(ph-1) /i],
            [xs, [fs, "Essential"],
              [qs, ws]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [xs, [fs, "Envizen"],
              [qs, Xs]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [xs, [fs, "MachSpeed"],
              [qs, Xs]
            ],
            [/\btu_(1491) b/i],
            [xs, [fs, "Rotor"],
              [qs, Xs]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [xs, [fs, gs],
              [qs, Xs]
            ],
            [/(sprint) (\w+)/i],
            [fs, xs, [qs, ws]],
            [/(kin\.[onetw]{3})/i],
            [
              [xs, /\./g, " "],
              [fs, Rs],
              [qs, ws]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [xs, [fs, Is],
              [qs, Xs]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [xs, [fs, Is],
              [qs, ws]
            ],
            [/smart-tv.+(samsung)/i],
            [fs, [qs, As]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [xs, /^/, "SmartTV"],
              [fs, is],
              [qs, As]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [fs, Ks],
              [qs, As]
            ],
            [/(apple) ?tv/i],
            [fs, [xs, vs + " TV"],
              [qs, As]
            ],
            [/crkey/i],
            [
              [xs, as + "cast"],
              [fs, Bs],
              [qs, As]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [xs, [fs, ns],
              [qs, As]
            ],
            [/(shield \w+ tv)/i],
            [xs, [fs, gs],
              [qs, As]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [xs, [fs, rs],
              [qs, As]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [xs, [fs, Zs],
              [qs, As]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [xs, [fs, Qs],
              [qs, As]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [fs, xs, [qs, As]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [fs, tC],
              [xs, tC],
              [qs, As]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [xs, [qs, As]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [qs, As]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [fs, xs, [qs, Ms]],
            [/droid.+; (shield)( bui|\))/i],
            [xs, [fs, gs],
              [qs, Ms]
            ],
            [/(playstation \w+)/i],
            [xs, [fs, Zs],
              [qs, Ms]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [xs, [fs, Rs],
              [qs, Ms]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [xs, [fs, is],
              [qs, Ss]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [fs, xs, [qs, Ss]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [xs, [fs, Ws],
              [qs, Ss]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [xs, [fs, vs],
              [qs, Ss]
            ],
            [/(opwwe\d{3})/i],
            [xs, [fs, Us],
              [qs, Ss]
            ],
            [/(moto 360)/i],
            [xs, [fs, Ls],
              [qs, Ss]
            ],
            [/(smartwatch 3)/i],
            [xs, [fs, Zs],
              [qs, Ss]
            ],
            [/(g watch r)/i],
            [xs, [fs, Ks],
              [qs, Ss]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [xs, [fs, Is],
              [qs, Ss]
            ],
            [/droid.+; (glass) \d/i],
            [xs, [fs, Bs],
              [qs, Ss]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [fs, xs, [qs, Ss]],
            [/; (quest( \d| pro)?)/i],
            [xs, [fs, Ys],
              [qs, Ss]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [fs, [qs, us]],
            [/(aeobc)\b/i],
            [xs, [fs, ns],
              [qs, us]
            ],
            [/(homepod).+mac os/i],
            [xs, [fs, vs],
              [qs, us]
            ],
            [/windows iot/i],
            [
              [qs, us]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [xs, [qs, ws]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [xs, [qs, Xs]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [qs, Xs]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [qs, ws]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [xs, [fs, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Hs, [Ds, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Ds, Hs],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Hs, [Ds, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Ds, Hs],
            [/ladybird\//i],
            [
              [Ds, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Hs, Ds]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Ds, Hs],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Ds, [Hs, oC, EC]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Hs, oC, EC],
              [Ds, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Hs, /_/g, "."],
              [Ds, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Ds, es],
              [Hs, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Hs, Ds],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Ds, /(.+)/, "$1 Touch"], Hs
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Ds, Hs],
            [/\(bb(10);/i],
            [Hs, [Ds, Vs]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Hs, [Ds, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Hs, [Ds, Fs + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Hs, [Ds, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Hs, [Ds, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Hs, [Ds, as + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Ds, ds], Hs
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Ds, Hs],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Ds, "Solaris"], Hs
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Ds, Hs]
          ]
        },
        OC = function(ss, Cs) {
          if (typeof ss === zs && (Cs = ss, ss = Es), !(this instanceof OC)) return new OC(ss, Cs).getResult();
          var ts = typeof os !== Os && os.navigator ? os.navigator : Es,
            ks = ss || (ts && ts.userAgent ? ts.userAgent : ""),
            Ms = ts && ts.userAgentData ? ts.userAgentData : Es,
            As = Cs ? function(ss, Cs) {
              var ts = {};
              for (var ks in ss) Cs[ks] && Cs[ks].length % 2 === 0 ? ts[ks] = Cs[ks].concat(ss[ks]) : ts[ks] = ss[ks];
              return ts
            }(PC, Cs) : PC,
            Ss = ts && ts.userAgent == ks;
          return this.getBrowser = function() {
            var ss, Cs = {};
            return Cs[Ds] = Es, Cs[Hs] = Es, kC.call(Cs, ks, As.browser), Cs[ps] = typeof(ss = Cs[Hs]) === hs ? ss.replace(/[^\d\.]/g, "").split(".")[0] : Es, Ss && ts && ts.brave && typeof ts.brave.isBrave == Ps && (Cs[Ds] = "Brave"), Cs
          }, this.getCPU = function() {
            var ss = {};
            return ss[Ts] = Es, kC.call(ss, ks, As.cpu), ss
          }, this.getDevice = function() {
            var ss = {};
            return ss[fs] = Es, ss[xs] = Es, ss[qs] = Es, kC.call(ss, ks, As.device), Ss && !ss[qs] && Ms && Ms.mobile && (ss[qs] = ws), Ss && "Macintosh" == ss[xs] && ts && typeof ts.standalone !== Os && ts.maxTouchPoints && ts.maxTouchPoints > 2 && (ss[xs] = "iPad", ss[qs] = Xs), ss
          }, this.zH = function() {
            var ss = {};
            return ss[Ds] = Es, ss[Hs] = Es, kC.call(ss, ks, As.engine), ss
          }, this.getOS = function() {
            var ss = {};
            return ss[Ds] = Es, ss[Hs] = Es, kC.call(ss, ks, As.os), Ss && !ss[Ds] && Ms && Ms.platform && "Unknown" != Ms.platform && (ss[Ds] = Ms.platform.replace(/chrome os/i, ds).replace(/macos/i, es)), ss
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.zH(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return ks
          }, this.setUA = function(ss) {
            return ks = typeof ss === hs && ss.length > 500 ? tC(ss, 500) : ss, this
          }, this.setUA(ks), this
        };
      OC.VERSION = "1.0.41", OC.BROWSER = ms([Ds, Hs, ps]), OC.CPU = ms([Ts]), OC.DEVICE = ms([xs, fs, qs, Ms, ws, As, Xs, Ss, us]), OC.ENGINE = OC.OS = ms([Ds, Hs]), typeof Cs !== Os ? (ss.exports && (Cs = ss.exports = OC), Cs.UAParser = OC) : ts.amdO ? (ks = function() {
        return OC
      }.call(Cs, ts, Cs, ss)) === Es || (ss.exports = ks) : typeof os !== Os && (os.UAParser = OC);
      var zC = typeof os !== Os && (os.jQuery || os.Zepto);
      if (zC && !zC.ua) {
        var hC = new OC;
        zC.ua = hC.getResult(), zC.ua.get = function() {
          return hC.getUA()
        }, zC.ua.set = function(ss) {
          hC.setUA(ss);
          var Cs = hC.getResult();
          for (var ts in Cs) zC.ua[ts] = Cs[ts]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);