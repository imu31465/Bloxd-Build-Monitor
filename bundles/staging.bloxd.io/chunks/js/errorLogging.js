export const id = 38;
export const ids = [38];
export const modules = {
  7855: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BaseExtension: () => ff,
      BaseInstrumentation: () => Tf,
      BaseTransport: () => fD,
      CSPInstrumentation: () => dw,
      ConsoleInstrumentation: () => If,
      ConsoleTransport: () => lD,
      EVENT_CLICK: () => cQ,
      EVENT_NAVIGATION: () => GQ,
      EVENT_ROUTE_CHANGE: () => LQ,
      EVENT_SESSION_EXTEND: () => hQ,
      EVENT_SESSION_RESUME: () => kQ,
      EVENT_SESSION_START: () => CQ,
      EVENT_VIEW_CHANGED: () => jQ,
      ErrorsInstrumentation: () => xf,
      FetchTransport: () => kD,
      InternalLoggerLevel: () => bQ,
      LogLevel: () => Gf,
      MAX_SESSION_PERSISTENCE_TIME: () => Fs,
      NavigationInstrumentation: () => gw,
      Observable: () => Nf,
      PerformanceInstrumentation: () => PT,
      PersistentSessionsManager: () => mQ,
      SESSION_EXPIRATION_TIME: () => Ds,
      SESSION_INACTIVITY_TIME: () => Ks,
      STORAGE_KEY: () => ws,
      SessionInstrumentation: () => Df,
      TransportItemType: () => TD,
      UserActionInstrumentation: () => Lw,
      UserActionState: () => ew,
      VERSION: () => wf,
      ViewInstrumentation: () => mf,
      VolatileSessionsManager: () => iQ,
      WebVitalsInstrumentation: () => xT,
      allLogLevels: () => Cf,
      browserMeta: () => ow,
      buildStackFrame: () => Kf,
      captureMetas: () => VD,
      createInternalLogger: () => tD,
      createPromiseBuffer: () => yD,
      createSession: () => sD,
      deepEqual: () => NQ,
      defaultEventDomain: () => Ts,
      defaultExceptionType: () => Lf,
      defaultGlobalObjectKey: () => JD,
      defaultInternalLoggerLevel: () => XQ,
      defaultLogLevel: () => jf,
      faro: () => As,
      genShortID: () => nQ,
      getCurrentTimestamp: () => MQ,
      getDataFromSafariExtensions: () => Of,
      getIgnoreUrls: () => Rs,
      getInternalFaroFromGlobalObject: () => as,
      getStackFramesFromError: () => Mf,
      getTransportBody: () => KD,
      getUrlFromResource: () => os,
      getWebInstrumentations: () => bw,
      globalObject: () => Us,
      initializeFaro: () => fK,
      internalGlobalObjectKey: () => Hs,
      isArray: () => ts,
      isBoolean: () => hs,
      isDomError: () => Vs,
      isDomException: () => Es,
      isElement: () => Ys,
      isElementDefined: () => zs,
      yH: () => Xs,
      isError: () => ms,
      isErrorDefined: () => qs,
      isErrorEvent: () => is,
      isEvent: () => xs,
      isEventDefined: () => ps,
      isFunction: () => ds,
      isInstanceOf: () => ns,
      isInt: () => ks,
      isInternalFaroOnGlobalObject: () => Os,
      isMap: () => bs,
      isMapDefined: () => gs,
      isNull: () => cs,
      isNumber: () => Cs,
      isObject: () => Ls,
      isPrimitive: () => Is,
      isRegExp: () => rs,
      isString: () => Gs,
      isSymbol: () => Zs,
      isSyntheticEvent: () => Ws,
      isThenable: () => us,
      isToString: () => es,
      isTypeof: () => ys,
      isUndefined: () => Ns,
      makeCoreConfig: () => ID,
      noop: () => gQ,
      osMeta: () => Sw,
      parseStacktrace: () => yf,
      sdkMeta: () => QD,
      setInternalFaroOnGlobalObject: () => Bs,
      transportItemTypeToBodyKey: () => wD,
      unknownString: () => qf,
      userActionDataAttribute: () => oT,
      userActionTimeoutDataAttribute: () => ST
    });
    const Ts = "browser",
      ws = "com.grafana.faro.session",
      Ds = 144e5,
      Ks = 9e5,
      ls = 1e3,
      Fs = Ks,
      vs = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Fs
      };
    const Us = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof fs.g ? fs.g : "undefined" !== typeof self ? self : void 0;
    const Hs = "_faroInternal";

    function as() {
      return Us[Hs]
    }

    function Bs(ss) {
      ss.config.isolate ? ss.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ss.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Us, Hs, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ss
      }))
    }

    function Os() {
      return Hs in Us
    }
    let As = {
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

    function Ms(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Qs.debug("Initializing Faro"), As = {
          api: Ds,
          config: fs,
          instrumentations: Ks,
          internalLogger: Qs,
          metas: Ts,
          pause: ws.pause,
          transports: ws,
          unpatchedConsole: ss,
          unpause: ws.unpause
        }, Bs(As),
        function(ss) {
          if (ss.config.preventGlobalExposure) ss.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ss.internalLogger.debug(`Registering public faro reference in the global scope using "${ss.config.globalObjectKey}" key`), ss.config.globalObjectKey in Us) return void ss.internalLogger.warn(`Skipping global registration due to key "${ss.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Us, ss.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ss
            })
          }
        }(As), As
    }

    function ys(ss, Qs) {
      return typeof ss === Qs
    }

    function es(ss, Qs) {
      return Object.prototype.toString.call(ss) === `[object ${Qs}]`
    }

    function ns(ss, Qs) {
      try {
        return ss instanceof Qs
      } catch (fs) {
        return !1
      }
    }
    const Ns = ss => ys(ss, "undefined"),
      cs = ss => ys(ss, "null"),
      Gs = ss => ys(ss, "string"),
      Cs = ss => ys(ss, "number") && !isNaN(ss) || ys(ss, "bigint"),
      ks = ss => Cs(ss) && Number.isInteger(ss),
      hs = ss => ys(ss, "boolean"),
      Zs = ss => ys(ss, "symbol"),
      Ls = ss => !cs(ss) && ys(ss, "object"),
      ds = ss => ys(ss, "function"),
      ts = ss => es(ss, "Array"),
      rs = ss => es(ss, "RegExp"),
      us = ss => ds(null === ss || void 0 === ss ? void 0 : ss.then),
      Is = ss => !Ls(ss) && !ds(ss),
      ps = "undefined" !== typeof Event,
      xs = ss => ps && ns(ss, Event),
      qs = "undefined" !== typeof Error,
      ms = ss => qs && ns(ss, Error),
      is = ss => es(ss, "ErrorEvent"),
      Vs = ss => es(ss, "DOMError"),
      Es = ss => es(ss, "DOMException"),
      zs = "undefined" !== typeof Element,
      Ys = ss => zs && ns(ss, Element),
      gs = "undefined" !== typeof Map,
      bs = ss => gs && ns(ss, Map),
      Ws = ss => Ls(ss) && "nativeEvent" in ss && "preventDefault" in ss && "stopPropagation" in ss;

    function Xs(ss) {
      return null == ss || (ts(ss) || Gs(ss) ? 0 === ss.length : !!Ls(ss) && 0 === Object.keys(ss).length)
    }

    function Rs() {
      return As.transports.transports.flatMap((ss => ss.getIgnoreUrls()))
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Rs().some((Qs => ss && null != ss.match(Qs)))
    }

    function os(ss) {
      return Gs(ss) ? ss : ss instanceof URL ? ss.href : !Xs(ss) && ds(null === ss || void 0 === ss ? void 0 : ss.toString) ? ss.toString() : void 0
    }
    const Ss = "sessionStorage",
      sQ = "localStorage";

    function QQ(ss) {
      try {
        let Qs;
        Qs = window[ss];
        const fs = "__faro_storage_test__";
        return Qs.setItem(fs, fs), Qs.removeItem(fs), !0
      } catch (fs) {
        var Qs;
        return null === (Qs = As.internalLogger) || void 0 === Qs || Qs.info(`Web storage of type ${ss} is not available. Reason: ${fs}`), !1
      }
    }

    function fQ(ss, Qs) {
      return lQ(Qs) ? window[Qs].getItem(ss) : null
    }

    function TQ(ss, Qs, fs) {
      if (lQ(fs)) try {
        window[fs].setItem(ss, Qs)
      } catch (Ts) {}
    }

    function wQ(ss, Qs) {
      lQ(Qs) && window[Qs].removeItem(ss)
    }
    const DQ = QQ(sQ),
      KQ = QQ(Ss);

    function lQ(ss) {
      return ss === sQ ? DQ : ss === Ss && KQ
    }

    function FQ(ss) {
      return FQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, FQ(ss)
    }

    function vQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != FQ(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != FQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == FQ(Qs) ? Qs : Qs + ""
    }

    function UQ(ss, Qs, fs) {
      return (Qs = vQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function HQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function aQ(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? HQ(Object(fs), !0).forEach((function(Qs) {
          UQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : HQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }

    function BQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : As;
      var Qs, fs, Ts;
      const ws = ss.config.sessionTracking,
        Ds = null !== (Qs = null !== (fs = null === ws || void 0 === ws || null === (Ts = ws.sampler) || void 0 === Ts ? void 0 : Ts.call(ws, {
          metas: ss.metas.value
        })) && void 0 !== fs ? fs : null === ws || void 0 === ws ? void 0 : ws.samplingRate) && void 0 !== Qs ? Qs : 1,
        Ks = "number" === typeof Ds ? function(ss) {
          return Math.min(1, Math.max(0, ss))
        }(Ds) : 0;
      if (!(Ks > 0)) return !1;
      if (1 === Ks) return !0;
      try {
        const ss = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ss || void 0 === ss ? void 0 : ss.getRandomValues)) {
          const Qs = new Uint32Array(1);
          return ss.getRandomValues(Qs), Qs[0] / Math.pow(2, 32) < Ks
        }
      } catch (ls) {}
      return Math.random() < Ks
    }

    function OQ() {
      return Date.now()
    }

    function AQ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function MQ() {
      return (new Date).toISOString()
    }

    function yQ(ss) {
      return new Date(ss).toISOString()
    }
    const eQ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function nQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Qs = new Uint32Array(ss),
        fs = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === fs || void 0 === fs ? void 0 : fs.getRandomValues) fs.getRandomValues(Qs);
      else
        for (let ws = 0; ws < ss; ws++) Qs[ws] = Math.floor(4294967296 * Math.random());
      let Ts = "";
      for (let ws = 0; ws < ss; ws++) Ts += eQ[Qs[ws] % 59];
      return Ts
    }

    function NQ(ss, Qs) {
      if (ss === Qs) return !0;
      if (ys(ss, "number") && isNaN(ss)) return ys(Qs, "number") && isNaN(Qs);
      const fs = ts(ss),
        Ts = ts(Qs);
      if (fs !== Ts) return !1;
      if (fs && Ts) {
        const fs = ss.length;
        if (fs !== Qs.length) return !1;
        for (let Ts = fs; 0 !== Ts--;)
          if (!NQ(ss[Ts], Qs[Ts])) return !1;
        return !0
      }
      const ws = Ls(ss),
        Ds = Ls(Qs);
      if (ws !== Ds) return !1;
      if (ss && Qs && ws && Ds) {
        const fs = Object.keys(ss),
          Ts = Object.keys(Qs);
        if (fs.length !== Ts.length) return !1;
        for (let ss of fs)
          if (!Ts.includes(ss)) return !1;
        for (let ws of fs)
          if (!NQ(ss[ws], Qs[ws])) return !1;
        return !0
      }
      return !1
    }
    const cQ = "click",
      GQ = "navigation",
      jQ = "view_changed",
      CQ = "session_start",
      kQ = "session_resume",
      hQ = "session_extend",
      ZQ = "service_name_override",
      LQ = "route_change";

    function dQ() {
      let {
        sessionId: ss,
        started: Qs,
        lastActivity: fs,
        isSampled: Ts = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : As;
      var Ds;
      const Ks = OQ(),
        ls = null === (Ds = ws.config) || void 0 === Ds || null === (Ds = Ds.sessionTracking) || void 0 === Ds ? void 0 : Ds.generateSessionId;
      return null == ss && (ss = "function" === typeof ls ? ls() : nQ()), {
        sessionId: ss,
        lastActivity: null !== fs && void 0 !== fs ? fs : Ks,
        started: null !== Qs && void 0 !== Qs ? Qs : Ks,
        isSampled: Ts
      }
    }

    function tQ(ss) {
      if (null == ss) return !1;
      const Qs = OQ();
      return Qs - ss.started < 144e5 && Qs - ss.lastActivity < Ks
    }

    function JQ(ss) {
      let {
        fetchUserSession: Qs,
        storeUserSession: fs,
        adoptSession: Ts,
        updateInterval: ws = 0
      } = ss, ls = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : As, Fs = 0;
      return function() {
        let {
          forceSessionExtend: ss = !1,
          refreshActivity: vs = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Us, Hs;
        if (!Qs || !fs) return;
        const as = OQ();
        if (!ss && as < Fs && Fs - as <= ws) return;
        const Bs = ls.config.sessionTracking,
          Os = null === Bs || void 0 === Bs ? void 0 : Bs.persistent;
        if (Os && !DQ || !Os && !KQ) return;
        const As = Qs();
        if (Fs = Math.min(as + ws, (null !== (Us = null === As || void 0 === As ? void 0 : As.started) && void 0 !== Us ? Us : as) + Ds, (null !== (Hs = null === As || void 0 === As ? void 0 : As.lastActivity) && void 0 !== Hs ? Hs : as) + Ks), !1 === ss && tQ(As)) {
          var Ms;
          vs && fs(aQ(aQ({}, As), {}, {
            lastActivity: as
          }));
          const ss = null === (Ms = ls.metas.value.session) || void 0 === Ms ? void 0 : Ms.id;
          null != Ts && null != As.sessionMeta && As.sessionId !== ss && Ts(As.sessionMeta)
        } else {
          var ys, es, ns;
          let ss = uQ(dQ({
            isSampled: BQ(ls)
          }, ls), As, ls);
          Fs = as + ws, fs(ss), null === (ys = ls.api) || void 0 === ys || ys.setSession(ss.sessionMeta), null === Bs || void 0 === Bs || null === (es = Bs.onSessionChange) || void 0 === es || es.call(Bs, null !== (ns = null === As || void 0 === As ? void 0 : As.sessionMeta) && void 0 !== ns ? ns : null, ss.sessionMeta)
        }
      }
    }

    function rQ(ss) {
      let Qs, {
          fetchUserSession: fs,
          storeUserSession: Ts,
          updateInterval: ws = 0
        } = ss,
        Ds = 0;
      return ss => {
        const Ks = OQ();
        if (ss === Qs && Ks < Ds && Ds - Ks <= ws) return;
        Qs = ss, Ds = Ks + ws;
        const ls = fs();
        (null === ls || void 0 === ls ? void 0 : ls.sessionId) === ss && tQ(ls) && Ts(aQ(aQ({}, ls), {}, {
          lastActivity: Ks
        }))
      }
    }

    function uQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : As;
      var Ts, ws, Ds, Ks, ls, Fs;
      const vs = aQ(aQ({}, ss), {}, {
          sessionMeta: {
            id: ss.sessionId,
            attributes: pQ(aQ(aQ(aQ({}, null === (Ts = fs.config.sessionTracking) || void 0 === Ts || null === (Ts = Ts.session) || void 0 === Ts ? void 0 : Ts.attributes), null !== (ws = null === (Ds = fs.metas.value.session) || void 0 === Ds ? void 0 : Ds.attributes) && void 0 !== ws ? ws : {}), {}, {
              isSampled: ss.isSampled.toString()
            }))
          }
        }),
        Us = null !== (Ks = null === (ls = fs.metas.value.session) || void 0 === ls ? void 0 : ls.overrides) && void 0 !== Ks ? Ks : null === Qs || void 0 === Qs || null === (Fs = Qs.sessionMeta) || void 0 === Fs ? void 0 : Fs.overrides;
      Xs(Us) || (vs.sessionMeta.overrides = Us);
      const Hs = null === Qs || void 0 === Qs ? void 0 : Qs.sessionId;
      return null != Hs && (vs.sessionMeta.attributes.previousSession = Hs), vs
    }

    function IQ(ss) {
      let {
        fetchUserSession: Qs,
        storeUserSession: fs
      } = ss, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : As, ws = !1;
      return function(ss) {
        if (ws) return;
        const Ds = ss.session,
          Ks = Qs();
        let ls = null === Ds || void 0 === Ds ? void 0 : Ds.id;
        const Fs = null === Ds || void 0 === Ds ? void 0 : Ds.attributes,
          vs = null === Ds || void 0 === Ds ? void 0 : Ds.overrides,
          Us = null === Ks || void 0 === Ks ? void 0 : Ks.sessionMeta,
          Hs = null === Us || void 0 === Us ? void 0 : Us.overrides,
          as = !!vs && !NQ(vs, Hs),
          Bs = !!Fs && !NQ(Fs, null === Us || void 0 === Us ? void 0 : Us.attributes);
        if (Ds && ls !== (null === Ks || void 0 === Ks ? void 0 : Ks.sessionId) || Bs || as) {
          var Os, As;
          const ss = null != Ks && ls === Ks.sessionId,
            Qs = uQ(ss ? Ks : dQ({
              sessionId: ls,
              isSampled: BQ(Ts)
            }, Ts), Ks, Ts),
            Ds = null === Ks || void 0 === Ks || null === (Os = Ks.sessionMeta) || void 0 === Os || null === (Os = Os.attributes) || void 0 === Os ? void 0 : Os.previousSession;
          ss && null != Ds && Ds !== Qs.sessionId && (Qs.sessionMeta.attributes.previousSession = Ds), (null === (As = Qs.sessionMeta.attributes) || void 0 === As ? void 0 : As.previousSession) === Qs.sessionId && delete Qs.sessionMeta.attributes.previousSession, fs(Qs),
            function(ss, Qs) {
              let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var ws, Ds, Ks;
              if (!Qs) return;
              const ls = fs.serviceName,
                Fs = null !== (ws = null !== (Ds = Ts.serviceName) && void 0 !== Ds ? Ds : null === (Ks = ss.metas.value.app) || void 0 === Ks ? void 0 : Ks.name) && void 0 !== ws ? ws : "";
              ls && ls !== Fs && ss.api.pushEvent(ZQ, {
                serviceName: ls,
                previousServiceName: Fs
              })
            }(Ts, as, vs, Hs), ws = !0;
          try {
            Ts.api.setSession(Qs.sessionMeta)
          } finally {
            ws = !1
          }
        }
      }
    }

    function pQ(ss) {
      const Qs = {};
      for (const fs of Object.keys(ss)) {
        const Ts = ss[fs];
        void 0 !== Ts && (Qs[fs] = Ts)
      }
      return Qs
    }

    function xQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ss && void 0 !== ss ? ss : {}, function() {
        const ss = new WeakSet;
        return function(Qs, fs) {
          if (Ls(fs) && null !== fs) {
            if (ss.has(fs)) return null;
            ss.add(fs)
          }
          return fs
        }
      }())
    }

    function qQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qs = {};
      for (const [fs, Ts] of Object.entries(ss)) Qs[fs] = Ls(Ts) && null !== Ts ? xQ(Ts) : String(Ts);
      return Qs
    }
    var mQ = class ss {
      constructor() {
        var Qs = this;
        let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : As;
        this.context = fs, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ss => {
          this.adopting = !0;
          try {
            var Qs;
            null === (Qs = this.context.api) || void 0 === Qs || Qs.setSession(ss)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Qs.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = rQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: ls
        }), this.updateUserSession = JQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: ls
        }, fs), this.init()
      }
      static removeUserSession() {
        wQ(ws, ss.storageTypeLocal)
      }
      static storeUserSession(Qs) {
        TQ(ws, xQ(Qs), ss.storageTypeLocal)
      }
      static fetchUserSession() {
        const Qs = fQ(ws, ss.storageTypeLocal);
        return Qs ? JSON.parse(Qs) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Qs = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Qs && this.recordActivity(Qs)
          }
        })), this.context.metas.addListener(IQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    mQ.storageTypeLocal = sQ;
    var iQ = class ss {
      constructor() {
        var Qs = this;
        let fs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : As;
        this.context = fs, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Qs.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = rQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: ls
        }), this.updateUserSession = JQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: ls
        }, fs), this.init()
      }
      static removeUserSession() {
        wQ(ws, ss.storageTypeSession)
      }
      static storeUserSession(Qs) {
        TQ(ws, xQ(Qs), ss.storageTypeSession)
      }
      static fetchUserSession() {
        const Qs = fQ(ws, ss.storageTypeSession);
        return Qs ? JSON.parse(Qs) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const Qs = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            Qs && this.recordActivity(Qs)
          }
        })), this.context.metas.addListener(IQ({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    iQ.storageTypeSession = Ss;
    const VQ = new WeakMap;

    function EQ(ss) {
      let Qs = VQ.get(ss);
      if (!Qs) {
        let fs = [],
          Ts = [];
        Qs = {
          addSessionUpdateListener: ss => {
            fs.push(ss)
          },
          removeSessionUpdateListener: ss => {
            fs = fs.filter((Qs => Qs !== ss))
          },
          notifySessionUpdate: ss => {
            fs.forEach((Qs => Qs(ss)))
          },
          shouldCapture: () => Ts.every((ss => ss())),
          addCaptureFilter: ss => {
            Ts.push(ss)
          },
          removeCaptureFilter: ss => {
            Ts = Ts.filter((Qs => Qs !== ss))
          }
        }, VQ.set(ss, Qs)
      }
      return Qs
    }
    var zQ = class {
      constructor(ss, Qs, fs) {
        this.metas = ss, this.transports = Qs, this.onActivate = fs, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ss => {
          var Qs, fs, Ts;
          const ws = this.pending;
          var Ds, Ks;
          if ("overrides" === ss.type) return void(this.pending = {
            reset: null !== (Ds = null === ws || void 0 === ws ? void 0 : ws.reset) && void 0 !== Ds && Ds,
            inheritOverrides: null === (Ks = null === ws || void 0 === ws ? void 0 : ws.inheritOverrides) || void 0 === Ks || Ks,
            session: aQ(aQ({}, null === ws || void 0 === ws ? void 0 : ws.session), {}, {
              overrides: aQ(aQ({}, null === ws || void 0 === ws ? void 0 : ws.session.overrides), ss.overrides)
            })
          });
          const ls = ss.session,
            Fs = Xs(ls) || null != ls && "id" in ls && !ls.id,
            vs = null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.overrides) && void 0 !== Qs ? Qs : null === ws || void 0 === ws ? void 0 : ws.session.overrides;
          this.pending = {
            reset: Fs || !(null === ls || void 0 === ls ? void 0 : ls.id) && null !== (fs = null === ws || void 0 === ws ? void 0 : ws.reset) && void 0 !== fs && fs,
            inheritOverrides: !(!ss.overrides && void 0 !== (null === ls || void 0 === ls ? void 0 : ls.overrides)) && (null === (Ts = null === ws || void 0 === ws ? void 0 : ws.inheritOverrides) || void 0 === Ts || Ts),
            session: {
              id: null === ls || void 0 === ls ? void 0 : ls.id,
              attributes: (null === ls || void 0 === ls ? void 0 : ls.attributes) && aQ({}, ls.attributes),
              overrides: ss.overrides ? aQ(aQ({}, null === ws || void 0 === ws ? void 0 : ws.session.overrides), ss.overrides) : vs && aQ({}, vs)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ss, Qs;
        this.waiting = !0, EQ(this.metas).addSessionUpdateListener(this.recordUpdate), EQ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ss = (Qs = this.metas).addCaptureListener) || void 0 === ss || ss.call(Qs, this.activate), this.activate()
      }
      destroy() {
        var ss, Qs;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), EQ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ss = (Qs = this.metas).removeCaptureListener) || void 0 === ss || ss.call(Qs, this.activate), EQ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function YQ(ss) {
      return (null === ss || void 0 === ss ? void 0 : ss.persistent) ? mQ : iQ
    }

    function gQ() {}
    let bQ = function(ss) {
      return ss[ss.OFF = 0] = "OFF", ss[ss.ERROR = 1] = "ERROR", ss[ss.WARN = 2] = "WARN", ss[ss.INFO = 3] = "INFO", ss[ss.VERBOSE = 4] = "VERBOSE", ss
    }({});
    const WQ = {
        debug: gQ,
        error: gQ,
        info: gQ,
        prefix: "Faro",
        warn: gQ
      },
      XQ = 1;

    function RQ(ss) {
      return RQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, RQ(ss)
    }

    function PQ(ss) {
      var Qs = function(ss, Qs) {
        if ("object" != RQ(ss) || !ss) return ss;
        var fs = ss[Symbol.toPrimitive];
        if (void 0 !== fs) {
          var Ts = fs.call(ss, Qs || "default");
          if ("object" != RQ(Ts)) return Ts;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qs ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == RQ(Qs) ? Qs : Qs + ""
    }

    function oQ(ss, Qs, fs) {
      return (Qs = PQ(Qs)) in ss ? Object.defineProperty(ss, Qs, {
        value: fs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[Qs] = fs, ss
    }

    function SQ(ss, Qs) {
      var fs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var Ts = Object.getOwnPropertySymbols(ss);
        Qs && (Ts = Ts.filter((function(Qs) {
          return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
        }))), fs.push.apply(fs, Ts)
      }
      return fs
    }

    function sf(ss) {
      for (var Qs = 1; Qs < arguments.length; Qs++) {
        var fs = null != arguments[Qs] ? arguments[Qs] : {};
        Qs % 2 ? SQ(Object(fs), !0).forEach((function(Qs) {
          oQ(ss, Qs, fs[Qs])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(fs)) : SQ(Object(fs)).forEach((function(Qs) {
          Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(fs, Qs))
        }))
      }
      return ss
    }
    const Qf = sf({}, console);
    var ff = class {
        constructor() {
          this.unpatchedConsole = Qf, this.internalLogger = WQ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.internalLogger.debug(`${this.name}\n`, ...Qs)
        }
        logInfo() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.internalLogger.info(`${this.name}\n`, ...Qs)
        }
        logWarn() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.internalLogger.warn(`${this.name}\n`, ...Qs)
        }
        logError() {
          for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
          this.internalLogger.error(`${this.name}\n`, ...Qs)
        }
      },
      Tf = class extends ff {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const wf = "2.12.1";
    var Df = class extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = wf, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ss) {
        var Qs;
        const fs = ss.session;
        if (fs && fs.id !== (null === (Qs = this.notifiedSession) || void 0 === Qs ? void 0 : Qs.id)) {
          var Ts;
          if (this.isAdoptingSession()) return void(this.notifiedSession = fs);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Ts = fs.attributes) || void 0 === Ts ? void 0 : Ts.previousSession)) return this.api.pushEvent(hQ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = fs);
          this.notifiedSession = fs, this.api.pushEvent(CQ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ss, Qs, fs) {
        const Ts = null === fs || void 0 === fs ? void 0 : fs.session;
        let ws, Ds, Ks = ss.fetchUserSession();
        if (Qs.persistent && Qs.maxSessionPersistenceTime && Ks) {
          const ss = OQ();
          Ks.lastActivity < ss - Qs.maxSessionPersistenceTime && (mQ.removeUserSession(), Ks = null)
        }
        const ls = tQ(Ks);
        if ((null === fs || void 0 === fs ? void 0 : fs.reset) || !ls || (null === Ts || void 0 === Ts ? void 0 : Ts.id) && Ts.id !== (null === Ks || void 0 === Ks ? void 0 : Ks.sessionId)) {
          var Fs, vs, Us, Hs, as, Bs;
          Ds = dQ({
            sessionId: (null === fs || void 0 === fs ? void 0 : fs.reset) ? void 0 : null !== (Fs = null === Ts || void 0 === Ts ? void 0 : Ts.id) && void 0 !== Fs ? Fs : null === (vs = Qs.session) || void 0 === vs ? void 0 : vs.id,
            isSampled: BQ(this)
          }, this);
          const ss = Ds.sessionId,
            Os = fs && ls ? null === Ks || void 0 === Ks || null === (Us = Ks.sessionMeta) || void 0 === Us ? void 0 : Us.overrides : void 0,
            As = Os ? aQ(aQ({}, null === (Hs = Qs.session) || void 0 === Hs ? void 0 : Hs.overrides), Os) : null === (as = Qs.session) || void 0 === as ? void 0 : as.overrides;
          Ds.sessionMeta = aQ({
            id: ss,
            attributes: aQ({
              isSampled: Ds.isSampled.toString()
            }, null === (Bs = Qs.session) || void 0 === Bs ? void 0 : Bs.attributes)
          }, As ? {
            overrides: As
          } : {}), ws = CQ
        } else {
          var Os, As;
          const ss = null === Ks || void 0 === Ks ? void 0 : Ks.sessionId;
          Ds = dQ({
            sessionId: ss,
            isSampled: Ks.isSampled || !1,
            started: null === Ks || void 0 === Ks ? void 0 : Ks.started
          }, this);
          const fs = null === Ks || void 0 === Ks ? void 0 : Ks.sessionMeta,
            Ts = aQ(aQ({}, null === (Os = Qs.session) || void 0 === Os ? void 0 : Os.overrides), null === fs || void 0 === fs ? void 0 : fs.overrides);
          Ds.sessionMeta = aQ(aQ({}, Qs.session), {}, {
            id: ss,
            attributes: aQ(aQ(aQ({}, null === (As = Qs.session) || void 0 === As ? void 0 : As.attributes), null === fs || void 0 === fs ? void 0 : fs.attributes), {}, {
              isSampled: Ds.isSampled.toString()
            }),
            overrides: Ts
          }), ws = kQ
        }
        var Ms;
        if (Ts && (Ds.sessionMeta = aQ(aQ({}, Ds.sessionMeta), {}, {
            attributes: aQ(aQ(aQ({}, null === (Ms = Ds.sessionMeta) || void 0 === Ms ? void 0 : Ms.attributes), Ts.attributes), {}, {
              isSampled: Ds.isSampled.toString()
            })
          }), Ts.overrides)) {
          const ss = (null === fs || void 0 === fs ? void 0 : fs.inheritOverrides) ? aQ(aQ({}, Ds.sessionMeta.overrides), Ts.overrides) : Ts.overrides;
          Object.keys(ss).length > 0 ? Ds.sessionMeta.overrides = ss : delete Ds.sessionMeta.overrides
        }
        return {
          initialSession: Ds,
          lifecycleType: ws
        }
      }
      registerBeforeSendHook(ss) {
        var Qs;
        this.beforeSendHook = Qs => {
          var fs, Ts;
          const ws = null === (fs = Qs.meta.session) || void 0 === fs ? void 0 : fs.id;
          ws && !this.transports.isPaused() && ss(ws);
          const Ds = null === (Ts = Qs.meta.session) || void 0 === Ts ? void 0 : Ts.attributes;
          if (Ds && "true" === (null === Ds || void 0 === Ds ? void 0 : Ds.isSampled)) {
            var Ks;
            let ss = JSON.parse(JSON.stringify(Qs));
            const fs = null === (Ks = ss.meta.session) || void 0 === Ks ? void 0 : Ks.attributes;
            var ls;
            if (null === fs || void 0 === fs || delete fs.isSampled, 0 === Object.keys(null !== fs && void 0 !== fs ? fs : {}).length) null === (ls = ss.meta.session) || void 0 === ls || delete ls.attributes;
            return ss
          }
          return null
        }, null === (Qs = this.transports) || void 0 === Qs || Qs.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ss;
        this.logDebug("init session instrumentation");
        const Qs = document.prerendering;
        var fs;
        if ((null === (ss = this.config.sessionTracking) || void 0 === ss ? void 0 : ss.enabled) && (Qs || this.prerenderSession)) return null !== (fs = this.prerenderSession) && void 0 !== fs || (this.prerenderSession = new zQ(this.metas, this.transports, (ss => {
          this.prerenderSession = void 0, this.initializeSession(ss)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ss) {
        const Qs = this.config.sessionTracking;
        if (null === Qs || void 0 === Qs ? void 0 : Qs.enabled) {
          var fs, Ts;
          const ws = YQ(Qs),
            Ds = new ws(this);
          this.isAdoptingSession = Ds.isAdopting, this.registerBeforeSendHook(Ds.recordActivity);
          const {
            initialSession: Ks,
            lifecycleType: ls
          } = this.createInitialSession(ws, Qs, ss);
          ws.storeUserSession(Ks);
          const Fs = Ks.sessionMeta;
          this.notifiedSession = Fs, this.api.setSession(Fs), this.captureListener = () => {
            this.transports.isPaused() || Ds.updateSession({
              refreshActivity: !1
            })
          }, null === (fs = (Ts = this.metas).addCaptureListener) || void 0 === fs || fs.call(Ts, this.captureListener), ls === CQ && this.api.pushEvent(CQ, {}, void 0, {
            skipDedupe: !0
          }), ls === kQ && this.api.pushEvent(kQ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ss, Qs, fs;
        (null === (ss = this.prerenderSession) || void 0 === ss || ss.destroy(), this.captureListener) && (null === (Qs = (fs = this.metas).removeCaptureListener) || void 0 === Qs || Qs.call(fs, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Kf(ss, Qs, fs, Ts) {
      const ws = {
        filename: ss || document.location.href,
        function: Qs || "?"
      };
      return void 0 !== fs && (ws.lineno = fs), void 0 !== Ts && (ws.colno = Ts), ws
    }
    const lf = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ff = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      vf = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Uf = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Hf = "safari-extension",
      af = "safari-web-extension",
      Bf = /Minified React error #\d+;/i;

    function Of(ss, Qs) {
      const fs = null === ss || void 0 === ss ? void 0 : ss.includes(Hf),
        Ts = !fs && (null === ss || void 0 === ss ? void 0 : ss.includes("safari-web-extension"));
      return fs || Ts ? [(null === ss || void 0 === ss ? void 0 : ss.includes("@")) ? ss.split("@")[0] : ss, fs ? `${Hf}:${Qs}` : `${af}:${Qs}`] : [ss, Qs]
    }
    const Af = 1024;

    function Mf(ss) {
      let Qs = [];
      ss.stacktrace ? Qs = ss.stacktrace.split("\n").filter(((ss, Qs) => Qs % 2 === 0)) : ss.stack && (Qs = ss.stack.split("\n"));
      const fs = Qs.reduce(((Qs, fs, Ts) => {
        if (fs.length > Af) return Qs;
        let ws, Ds, Ks, ls, Fs;
        if (ws = lf.exec(fs)) {
          if (Ds = ws[1], Ks = ws[2], ls = ws[3], Fs = ws[4], null === Ks || void 0 === Ks ? void 0 : Ks.startsWith("eval")) {
            const ss = Ff.exec(Ks);
            ss && (Ks = ss[1], ls = ss[2], Fs = ss[3])
          }
          Ks = (null === Ks || void 0 === Ks ? void 0 : Ks.startsWith("address at ")) ? Ks.substring(11) : Ks, [Ds, Ks] = Of(Ds, Ks)
        } else if (ws = vf.exec(fs)) {
          if (Ds = ws[1], Ks = ws[3], ls = ws[4], Fs = ws[5], Ks && Ks.includes(" > eval")) {
            const ss = Uf.exec(Ks);
            ss && (Ds = Ds || "eval", Ks = ss[1], ls = ss[2])
          } else 0 === Ts && !Fs && Cs(ss.columnNumber) && (Fs = String(ss.columnNumber + 1));
          [Ds, Ks] = Of(Ds, Ks)
        }
        return (Ks || Ds) && Qs.push(Kf(Ks, Ds, ls ? Number(ls) : void 0, Fs ? Number(Fs) : void 0)), Qs
      }), []);
      return Bf.test(ss.message) ? fs.slice(1) : fs
    }

    function yf(ss) {
      return {
        frames: Mf(ss)
      }
    }
    const ef = "http-request-start",
      nf = "http-request-end";
    var Nf = class ss {
      constructor() {
        this.subscribers = []
      }
      subscribe(ss) {
        return this.subscribers.push(ss), {
          unsubscribe: () => this.unsubscribe(ss)
        }
      }
      unsubscribe(ss) {
        this.subscribers = this.subscribers.filter((Qs => Qs !== ss))
      }
      notify(ss) {
        this.subscribers.forEach((Qs => Qs(ss)))
      }
      first() {
        const Qs = new ss,
          fs = ss => {
            Qs.notify(ss), Ts.unsubscribe()
          },
          Ts = this.subscribe(fs),
          ws = Qs.unsubscribe.bind(Qs);
        return this.withUnsubscribeOverride(Qs, ws, fs)
      }
      takeWhile(Qs) {
        const fs = new ss,
          Ts = ss => {
            Qs(ss) ? fs.notify(ss) : fs.unsubscribe(Ts)
          };
        this.subscribe(Ts);
        const ws = fs.unsubscribe.bind(fs);
        return this.withUnsubscribeOverride(fs, ws, Ts)
      }
      filter(Qs) {
        const fs = new ss,
          Ts = ss => {
            Qs(ss) && fs.notify(ss)
          };
        this.subscribe(Ts);
        const ws = fs.unsubscribe.bind(fs);
        return this.withUnsubscribeOverride(fs, ws, Ts)
      }
      merge() {
        const Qs = new ss,
          fs = [];
        for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
        ws.forEach((ss => {
          const Ts = ss.subscribe((ss => {
            Qs.notify(ss)
          }));
          fs.push(Ts)
        }));
        const Ks = Qs.unsubscribeAll.bind(Qs);
        return Qs.unsubscribe = () => {
          fs.forEach((ss => ss.unsubscribe())), Ks()
        }, Qs
      }
      withUnsubscribeOverride(ss, Qs, fs) {
        return ss.unsubscribe = ss => {
          Qs(ss), this.unsubscribe(fs)
        }, ss
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Gf = function(ss) {
      return ss.TRACE = "trace", ss.DEBUG = "debug", ss.INFO = "info", ss.LOG = "log", ss.WARN = "warn", ss.ERROR = "error", ss
    }({});
    const jf = "log",
      Cf = ["trace", "debug", "info", "log", "warn", "error"];
    let kf, hf = !1;
    const Zf = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Lf = "Error",
      df = ss => ss.map((ss => Ls(ss) ? xQ(ss) : String(ss))).join(" ");

    function tf(ss) {
      let Qs, fs, Ts, ws, Ds = [];
      if (is(ss) && ss.error) Qs = ss.error.message, fs = ss.error.name, Ds = Mf(ss.error);
      else if ((Ts = Vs(ss)) || Es(ss)) {
        const {
          name: ws,
          message: Ds
        } = ss;
        fs = null !== ws && void 0 !== ws ? ws : Ts ? "DOMError" : "DOMException", Qs = Ds ? `${fs}: ${Ds}` : fs
      } else ms(ss) ? (fs = ss.name, Qs = ss.message, Ds = Mf(ss)) : (Ls(ss) || (ws = xs(ss))) && (fs = ws ? ss.constructor.name : void 0, Qs = `Non-Error exception captured with keys: ${Object.keys(ss)}`);
      return [Qs, fs, Ds]
    }

    function Jf(ss) {
      const [Qs, fs, Ts, ws, Ds] = ss;
      let Ks, ls, Fs = [];
      const vs = Gs(Qs),
        Us = Kf(fs, "?", Ts, ws);
      return Ds || !vs ? ([Ks, ls, Fs] = tf(null !== Ds && void 0 !== Ds ? Ds : Qs), 0 === Fs.length && (Fs = [Us])) : vs && ([Ks, ls] = function(ss) {
        var Qs, fs;
        const Ts = ss.match(Zf),
          ws = null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts[1]) && void 0 !== Qs ? Qs : Lf;
        return [null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts[2]) && void 0 !== fs ? fs : ss, ws]
      }(Qs), Fs = [Us]), {
        value: Ks,
        type: ls,
        stackFrames: Fs
      }
    }

    function rf(ss, Qs) {
      return ms(ss[0]) ? Jf(ss) : {
        value: Qs(ss)
      }
    }
    const uf = ss => ss.map((ss => {
      try {
        return String(ss)
      } catch (Qs) {
        return ""
      }
    })).join(" ");
    var If = class ss extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = wf, this.errorSerializer = uf
      }
      initialize() {
        var Qs, fs;
        const Ts = this.config.consoleInstrumentation,
          ws = (null === Ts || void 0 === Ts ? void 0 : Ts.serializeErrors) || !!(null === Ts || void 0 === Ts ? void 0 : Ts.errorSerializer);
        this.errorSerializer = ws ? null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.errorSerializer) && void 0 !== Qs ? Qs : df : uf;
        const Ds = null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.disabledLevels) && void 0 !== fs ? fs : ss.defaultDisabledLevels,
          Ks = function(ss) {
            if (kf || (kf = new Nf), !hf) {
              const Qs = null !== ss && void 0 !== ss ? ss : Qf;
              Cf.forEach((ss => {
                console[ss] = function() {
                  for (var fs, Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
                  kf.notify({
                    type: "console",
                    level: ss,
                    args: ws
                  }), null === (fs = Qs[ss]) || void 0 === fs || fs.apply(console, ws)
                }
              })), hf = !0
            }
            return kf
          }(this.unpatchedConsole);
        this.subscription = Ks.subscribe((Qs => {
          let {
            level: fs,
            args: ws
          } = Qs;
          if (!Ds.includes(fs)) try {
            if (fs !== Gf.ERROR || (null === Ts || void 0 === Ts ? void 0 : Ts.consoleErrorAsLog))
              if (fs === Gf.ERROR && (null === Ts || void 0 === Ts ? void 0 : Ts.consoleErrorAsLog)) {
                const {
                  value: Qs,
                  type: Ts,
                  stackFrames: Ds
                } = rf(ws, this.errorSerializer);
                this.api.pushLog(Qs ? [ss.consoleErrorPrefix + Qs] : ws, {
                  level: fs,
                  context: {
                    value: null !== Qs && void 0 !== Qs ? Qs : "",
                    type: null !== Ts && void 0 !== Ts ? Ts : "",
                    stackFrames: (null === Ds || void 0 === Ds ? void 0 : Ds.length) ? df(Ds) : ""
                  }
                })
              } else this.api.pushLog(ws, {
                level: fs
              });
            else {
              const {
                value: Qs,
                type: fs,
                stackFrames: Ts
              } = rf(ws, this.errorSerializer);
              if (Qs && !fs && !Ts) return void this.api.pushError(new Error(ss.consoleErrorPrefix + Qs));
              this.api.pushError(new Error(ss.consoleErrorPrefix + Qs), {
                type: fs,
                stackFrames: Ts
              })
            }
          } catch (Ks) {
            this.logError(Ks)
          }
        }))
      }
      destroy() {
        var ss;
        null === (ss = this.subscription) || void 0 === ss || ss.unsubscribe(), this.subscription = void 0
      }
    };
    If.defaultDisabledLevels = [Gf.DEBUG, Gf.TRACE, Gf.LOG], If.consoleErrorPrefix = "console.error: ";
    const pf = [];
    var xf = class extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = wf
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ss) {
            const Qs = window.onerror;
            window.onerror = function() {
              for (var fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
              try {
                const {
                  value: Qs,
                  type: fs,
                  stackFrames: ws
                } = Jf(Ts), Ds = Ts[4];
                if (Qs) {
                  const Ts = {
                    type: fs,
                    stackFrames: ws
                  };
                  null != Ds && (Ts.originalError = Ds), ss.pushError(new Error(Qs), Ts)
                }
              } finally {
                null === Qs || void 0 === Qs || Qs.apply(window, Ts)
              }
            }
          }(this.api),
          function(ss) {
            const Qs = Qs => {
              var fs;
              let Ts, ws, Ds = Qs;
              if (Ds.reason) Ds = Qs.reason;
              else if (null === (fs = Qs.detail) || void 0 === fs ? void 0 : fs.reason) {
                var Ks;
                Ds = null === (Ks = Qs.detail) || void 0 === Ks ? void 0 : Ks.reason
              }
              let ls = [];
              Is(Ds) ? (Ts = `Non-Error promise rejection captured with value: ${String(Ds)}`, ws = "UnhandledRejection") : [Ts, ws, ls] = tf(Ds), Ts && ss.pushError(new Error(Ts), {
                type: ws,
                stackFrames: ls
              })
            };
            window.addEventListener("unhandledrejection", Qs), pf.push(Qs)
          }(this.api)
      }
    };
    const qf = "unknown";
    var mf = class extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = wf, this.waitingForActivation = !1, this.sendViewChangedEvent = ss => {
          var Qs;
          if (this.waitingForActivation || document.prerendering) return;
          const fs = ss.view;
          if (fs && fs.name !== (null === (Qs = this.notifiedView) || void 0 === Qs ? void 0 : Qs.name)) {
            var Ts, ws, Ds;
            const ss = null !== (Ts = null === (ws = this.notifiedView) || void 0 === ws ? void 0 : ws.name) && void 0 !== Ts ? Ts : qf;
            this.notifiedView = fs, this.api.pushEvent(jQ, {
              fromView: ss,
              toView: null !== (Ds = fs.name) && void 0 !== Ds ? Ds : qf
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
    class Vf {
      t;
      o = 0;
      i = [];
      l(ss) {
        if (ss.hadRecentInput) return;
        const Qs = this.i[0],
          fs = this.i.at(-1);
        this.o && Qs && fs && ss.startTime - fs.startTime < 1e3 && ss.startTime - Qs.startTime < 5e3 ? (this.o += ss.value, this.i.push(ss)) : (this.o = ss.value, this.i = [ss]), this.t?.(ss)
      }
    }
    const Ef = () => {
        const ss = performance.getEntriesByType("navigation")[0];
        if (ss && ss.responseStart > 0 && ss.responseStart < performance.now()) return ss
      },
      zf = ss => {
        if ("loading" === document.readyState) return "loading";
        const Qs = Ef();
        if (Qs) {
          if (ss < Qs.domInteractive) return "loading";
          if (0 === Qs.domContentLoadedEventStart || ss < Qs.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Qs.domComplete || ss < Qs.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Yf = ss => {
        const Qs = ss.nodeName;
        return 1 === ss.nodeType ? Qs.toLowerCase() : Qs.toUpperCase().replace(/^#/, "")
      },
      gf = ss => {
        let Qs = "";
        try {
          for (; 9 !== ss?.nodeType;) {
            const fs = ss,
              Ts = fs.id ? "#" + fs.id : [Yf(fs), ...Array.from(fs.classList ?? []).sort()].join(".");
            if (Qs.length + Ts.length > 99) return Qs || Ts;
            if (Qs = Qs ? Ts + ">" + Qs : Ts, fs.id) break;
            ss = fs.parentNode
          }
        } catch {}
        return Qs
      },
      bf = new WeakMap;

    function Wf(ss, Qs) {
      let fs = bf.get(Qs);
      return fs || (fs = new WeakMap, bf.set(Qs, fs)), fs.get(ss) || fs.set(ss, new Qs), fs.get(ss)
    }
    let Xf = -1;
    const Rf = () => Xf,
      Pf = ss => {
        addEventListener("pageshow", (Qs => {
          Qs.persisted && (Xf = Qs.timeStamp, ss(Qs))
        }), !0)
      },
      of = (ss, Qs, fs, Ts) => {
        let ws, Ds;
        return Ks => {
          Qs.value >= 0 && (Ks || Ts) && (Ds = Qs.value - (ws ?? 0), (Ds || void 0 === ws) && (ws = Qs.value, Qs.delta = Ds, Qs.rating = ((ss, Qs) => ss > Qs[1] ? "poor" : ss > Qs[0] ? "needs-improvement" : "good")(Qs.value, fs), ss(Qs)))
        }
      },
      Sf = ss => {
        requestAnimationFrame((() => requestAnimationFrame((() => ss()))))
      },
      sT = () => Ef()?.activationStart ?? 0;
    let QT = -1;
    const fT = new Set,
      TT = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      wT = ss => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ss.type)
            for (const ss of fT) ss();
          isFinite(QT) || (QT = "visibilitychange" === ss.type ? ss.timeStamp : 0, removeEventListener("prerenderingchange", wT, !0))
        }
      },
      DT = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (QT = 1 / 0), QT < 0) {
          const ss = sT(),
            Qs = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Qs => "hidden" === Qs.name && Qs.startTime >= ss))?.startTime;
          QT = Qs ?? TT(), addEventListener("visibilitychange", wT, !0), addEventListener("prerenderingchange", wT, !0), Pf((() => {
            setTimeout((() => {
              QT = TT()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return QT
          },
          onHidden(ss) {
            fT.add(ss)
          }
        }
      },
      KT = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 ? arguments[4] : void 0,
          Ds = arguments.length > 5 ? arguments[5] : void 0,
          Ks = arguments.length > 6 ? arguments[6] : void 0;
        const ls = Ef(),
          Fs = ls?.navigationId || 0;
        let vs = "navigate";
        return fs ? vs = fs : Rf() >= 0 ? vs = "back-forward-cache" : ls && (document.prerendering || sT() > 0 ? vs = "prerender" : document.wasDiscarded ? vs = "restore" : ls.type && (vs = ls.type.replace(/_/g, "-"))), {
          name: ss,
          value: Qs,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: vs,
          navigationId: Ts || Fs,
          navigationInteractionId: ws,
          navigationURL: Ds || ls?.name,
          navigationStartTime: Ks || 0
        }
      },
      lT = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Ts = ss.filter((ss => PerformanceObserver.supportedEntryTypes.includes(ss)));
          if (Ts.length > 0) {
            const ss = new PerformanceObserver((ss => {
              queueMicrotask((() => {
                const fs = ss.getEntries();
                Ts.length > 1 && fs.sort(((ss, Qs) => ss.startTime + ss.duration - (Qs.startTime + Qs.duration))), Qs(fs)
              }))
            }));
            for (const Qs of Ts) ss.observe({
              type: Qs,
              buffered: !0,
              ...fs
            });
            return ss
          }
        } catch {}
      },
      FT = ss => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ss && ss.reportSoftNavs,
      vT = (ss, Qs) => {
        if (ss.set(Qs.navigationId, Qs), ss.size > 2) {
          const Qs = ss.keys().next().value;
          void 0 !== Qs && ss.delete(Qs)
        }
      },
      UT = ss => {
        let Qs = !1;
        return () => {
          Qs || (ss(), Qs = !0)
        }
      };
    class HT {
      u
    }
    const aT = ss => {
        document.prerendering ? addEventListener("prerenderingchange", ss, !0) : ss()
      },
      BT = [1800, 3e3],
      OT = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = FT(Qs);
        aT((() => {
          const Ts = Wf(Qs, HT),
            ws = DT();
          let Ds, Ks = KT("FCP");
          const ls = lT(["paint"], (ss => {
            for (const Qs of ss) "first-contentful-paint" === Qs.name && (ls.disconnect(), Qs.startTime < ws.firstHiddenTime && (Ks.value = Math.max(Qs.startTime - sT(), 0), Ks.entries.push(Qs), Ks.navigationId = Qs.navigationId || Ks.navigationId, Ds(!0)))
          }));
          ls && (Ds = of(ss, Ks, BT, Qs.reportAllChanges), Pf((fs => {
            Ks = KT("FCP", -1, "back-forward-cache", Ks.navigationId, Ks.navigationInteractionId, Ks.navigationURL, Rf()), Ds = of(ss, Ks, BT, Qs.reportAllChanges), Sf((() => {
              Ks.value = performance.now() - fs.timeStamp, Ds(!0)
            }))
          }))), fs && lT(["soft-navigation"], (fs => {
            fs.forEach((fs => {
              Ts.u && fs.navigationId && vT(Ts.u, fs);
              const ws = Math.max((fs.presentationTime || fs.paintTime || 0) - fs.startTime, 0);
              Ks = KT("FCP", ws, "soft-navigation", fs.navigationId, fs.interactionId, fs.name, fs.startTime), Ds = of(ss, Ks, BT, Qs.reportAllChanges), Ds(!0)
            }))
          }), Qs)
        }))
      },
      AT = [.1, .25],
      MT = ss => ss.find((ss => 1 === ss.node?.nodeType)) || ss[0];
    let yT = 0,
      eT = 1 / 0,
      nT = 0;
    const NT = ss => {
      for (const Qs of ss) Qs.interactionId && (eT = Math.min(eT, Qs.interactionId), nT = Math.max(nT, Qs.interactionId), yT = nT ? (nT - eT) / 7 + 1 : 0)
    };
    let cT;
    const GT = () => cT ? yT : performance.interactionCount ?? 0;
    class jT {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return GT() - this.h
      }
      D() {
        this.h = GT(), this.v.length = 0, this.p.clear()
      }
      S(ss) {
        const Qs = this.T(),
          fs = Math.min(this.v.length - 1, Math.floor(Qs / 50));
        return !Qs || -1 !== fs || "soft-navigation" !== ss && "back-forward-cache" !== ss ? this.v[fs] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ss) {
        if (this.m?.(ss), !ss.interactionId) return;
        const Qs = this.v.at(-1);
        let fs = this.p.get(ss.interactionId);
        if (fs || this.v.length < 10 || ss.duration > Qs.k) {
          if (fs ? ss.duration > fs.k ? (fs.entries = [ss], fs.k = ss.duration) : ss.duration === fs.k && ss.startTime === fs.entries[0].startTime && fs.entries.push(ss) : (fs = {
              id: ss.interactionId,
              entries: [ss],
              k: ss.duration
            }, this.p.set(fs.id, fs), this.v.push(fs)), this.v.sort(((ss, Qs) => Qs.k - ss.k)), this.v.length > 10) {
            const ss = this.v.splice(10);
            for (const Qs of ss) this.p.delete(Qs.id)
          }
          this.M?.(fs)
        }
      }
    }
    const CT = ss => {
        const Qs = "requestIdleCallback" in globalThis ? 1e3 : 0,
          fs = globalThis.requestIdleCallback || setTimeout,
          Ts = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ss();
        else {
          const ws = UT(ss);
          let Ds = -1;
          const Ks = () => {
            Ts(Ds), ws()
          };
          addEventListener("visibilitychange", Ks, {
            once: !0,
            capture: !0
          }), Ds = fs((() => {
            removeEventListener("visibilitychange", Ks, {
              capture: !0
            }), ws()
          }), {
            timeout: Qs
          })
        }
      },
      kT = [200, 500],
      hT = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = Wf(Qs = Object.assign({}, Qs), jT);
        let Ts = [],
          ws = [],
          Ds = 0;
        const Ks = new WeakMap,
          ls = new WeakMap;
        let Fs = !1;
        const vs = () => {
            Fs || (Fs = !0, CT(Us))
          },
          Us = () => {
            const ss = new Set(fs.v.map((ss => Ks.get(ss.entries[0])))),
              Qs = ws.length - 10;
            ws = ws.filter(((fs, Ts) => Ts >= Qs || ss.has(fs)));
            const ls = new Set;
            for (const fs of ws) {
              const ss = Hs(fs.startTime, fs.processingEnd);
              for (const Qs of ss) ls.add(Qs)
            }
            const vs = Ts.length - 10;
            Ts = Ts.filter(((ss, Qs) => ls.has(ss) || Qs >= vs && ss.startTime > Ds)), Fs = !1
          };
        fs.m = ss => {
          const fs = ss.startTime + ss.duration;
          let Ts;
          Ds = Math.max(Ds, ss.processingEnd);
          for (let Ds = ws.length - 1; Ds >= 0; Ds--) {
            const Ks = ws[Ds];
            if (Math.abs(fs - Ks.renderTime) <= 8) {
              Ts = Ks, Ts.startTime = Math.min(ss.startTime, Ts.startTime), Ts.processingStart = Math.min(ss.processingStart, Ts.processingStart), Ts.processingEnd = Math.max(ss.processingEnd, Ts.processingEnd), Qs.includeProcessedEventEntries && Ts.entries.push(ss);
              break
            }
          }
          Ts || (Ts = {
            startTime: ss.startTime,
            processingStart: ss.processingStart,
            processingEnd: ss.processingEnd,
            renderTime: fs,
            entries: Qs.includeProcessedEventEntries ? [ss] : []
          }, ws.push(Ts)), ss.interactionId && Ks.set(ss, Ts), vs()
        }, fs.M = ss => {
          if (!ls.get(ss)) {
            const fs = ss.entries.find((ss => ss.target))?.target;
            if (fs) {
              const Ts = Qs.generateTarget?.(fs) ?? gf(fs);
              ls.set(ss, Ts)
            } else {
              const Qs = ss.entries.find((ss => ss.targetSelector))?.targetSelector;
              Qs && ls.set(ss, Qs)
            }
          }
        };
        const Hs = (ss, Qs) => {
          const fs = [];
          for (const ws of Ts)
            if (!(ws.startTime + ws.duration < ss)) {
              if (ws.startTime > Qs) break;
              fs.push(ws)
            } return fs
        };
        lT(["long-animation-frame"], (ss => {
            Ts = Ts.concat(ss), vs()
          }), Qs),
          function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const fs = DT();
            aT((() => {
              "interactionCount" in performance || cT || (cT = lT(["event"], NT, {
                durationThreshold: 0
              }));
              let Ts, ws = KT("INP");
              const Ds = Wf(Qs, jT),
                Ks = (fs, Ks, ls, Fs, vs) => {
                  Ds.D(), ws = KT("INP", -1, fs, Ks, ls, Fs, vs), Ts = of(ss, ws, kT, Qs.reportAllChanges)
                },
                ls = () => {
                  const ss = Ds.S(ws.navigationType);
                  ss && ss.k !== ws.value && (ws.value = ss.k, ws.entries = ss.entries, Ts())
                },
                Fs = ss => {
                  ls(), Ts(!0), Ks("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                },
                vs = function(ss) {
                  let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  CT((() => {
                    for (const Qs of ss) "soft-navigation" !== Qs.entryType ? Ds.l(Qs) : Fs(Qs);
                    ls(), Qs && Ts(!0)
                  }))
                },
                Us = ["event", "first-input"];
              FT(Qs) && Us.push("soft-navigation");
              const Hs = lT(Us, vs, {
                ...Qs,
                durationThreshold: Qs.durationThreshold ?? 40
              });
              Ts = of(ss, ws, kT, Qs.reportAllChanges), Hs && (fs.onHidden((() => {
                vs(Hs.takeRecords(), !0)
              })), Pf((() => {
                Ks("back-forward-cache", ws.navigationId, ws.navigationInteractionId, ws.navigationURL, Rf())
              })))
            }))
          }((Qs => {
            ss((ss => {
              if (0 === ss.entries.length) {
                const Qs = ss.navigationStartTime || 0,
                  fs = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ss.value,
                    loadState: zf(Qs)
                  };
                return Object.assign(ss, {
                  attribution: fs
                })
              }
              const Qs = ss.entries[0],
                Ts = Ks.get(Qs),
                ws = Math.max(Ts.processingStart, Qs.startTime),
                Ds = Math.max(Qs.startTime + Qs.duration, ws),
                Fs = Math.min(Ts.processingEnd, Ds),
                vs = Ts.entries.sort(((ss, Qs) => ss.processingStart - Qs.processingStart)),
                Us = Hs(Qs.startTime, Fs),
                as = fs.p.get(Qs.interactionId),
                Bs = {
                  interactionTarget: ls.get(as),
                  interactionType: Qs.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Qs.startTime,
                  nextPaintTime: Ds,
                  processedEventEntries: vs,
                  longAnimationFrameEntries: Us,
                  inputDelay: ws - Qs.startTime,
                  processingDuration: Fs - ws,
                  presentationDelay: Ds - Fs,
                  loadState: zf(Qs.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ss => {
                const Qs = ss.interactionTime,
                  fs = ss.nextPaintTime;
                if (!ss.longAnimationFrameEntries?.length || !Qs || !fs) return;
                const Ts = ss.inputDelay,
                  ws = ss.processingDuration;
                let Ds, Ks, ls = 0,
                  Fs = 0,
                  vs = 0,
                  Us = 0;
                for (const Bs of ss.longAnimationFrameEntries) {
                  Fs = Fs + Bs.startTime + Bs.duration - Bs.styleAndLayoutStart;
                  for (const ss of Bs.scripts) {
                    const fs = ss.startTime + ss.duration;
                    if (fs < Qs) continue;
                    const vs = fs - Math.max(Qs, ss.startTime),
                      Hs = ss.duration ? vs / ss.duration * ss.forcedStyleAndLayoutDuration : 0;
                    ls += vs - Hs, Fs += Hs, vs > Us && (Ks = ss.startTime < Qs + Ts ? "input-delay" : ss.startTime >= Qs + Ts + ws ? "presentation-delay" : "processing-duration", Ds = ss, Us = vs)
                  }
                }
                const Hs = ss.longAnimationFrameEntries.at(-1),
                  as = Hs ? Hs.startTime + Hs.duration : 0;
                as >= Qs + Ts + ws && (vs = fs - as), Ds && Ks && (ss.longestScript = {
                  entry: Ds,
                  subpart: Ks,
                  intersectingDuration: Us
                }), ss.totalScriptDuration = ls, ss.totalStyleAndLayoutDuration = Fs, ss.totalPaintDuration = vs, ss.totalUnattributedDuration = fs - Qs - ls - Fs - vs
              })(Bs), Object.assign(ss, {
                attribution: Bs
              })
            })(Qs))
          }), Qs)
      };
    class ZT {
      m;
      u;
      l(ss) {
        this.m?.(ss)
      }
    }
    const LT = [2500, 4e3];
    let dT = 50;
    const tT = [];
    lT(["resource"], (ss => {
      for (const Qs of ss) tT.push(Qs), tT.length > dT && tT.shift()
    }));
    const JT = [800, 1800],
      rT = ss => {
        document.prerendering ? aT((() => rT(ss))) : "complete" !== document.readyState ? addEventListener("load", (() => rT(ss)), !0) : setTimeout(ss)
      },
      uT = "load_state",
      IT = "time_to_first_byte";
    var pT = class {
        constructor(ss, Qs) {
          this.corePushMeasurement = ss, this.webVitalConfig = Qs
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ss;
          ! function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const fs = Wf(Qs = Object.assign({}, Qs), Vf),
              Ts = new WeakMap;
            fs.t = ss => {
                if (ss?.sources?.length) {
                  const fs = MT(ss.sources),
                    ws = fs?.node;
                  if (ws) {
                    const ss = Qs.generateTarget?.(ws) ?? gf(ws);
                    Ts.set(fs, ss)
                  }
                }
              },
              function(ss) {
                let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const fs = DT();
                OT(UT((() => {
                  let Ts, ws = KT("CLS", 0);
                  const Ds = Wf(Qs, Vf),
                    Ks = (fs, Ks, ls, Fs, vs) => {
                      ws = KT("CLS", 0, fs, Ks, ls, Fs, vs), Ds.o = 0, Ts = of(ss, ws, AT, Qs.reportAllChanges)
                    },
                    ls = function() {
                      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Ds.o > ws.value && (ws.value = Ds.o, ws.entries = Ds.i), Ts(ss)
                    },
                    Fs = ss => {
                      ls(!0), Ks("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                    },
                    vs = ss => {
                      for (const Qs of ss) "soft-navigation" !== Qs.entryType ? Ds.l(Qs) : Fs(Qs);
                      ls()
                    },
                    Us = ["layout-shift"];
                  FT(Qs) && Us.push("soft-navigation");
                  const Hs = lT(Us, vs);
                  Hs && (Ts = of(ss, ws, AT, Qs.reportAllChanges), fs.onHidden((() => {
                    vs(Hs.takeRecords()), Ts(!0)
                  })), Pf((() => {
                    Ks("back-forward-cache", ws.navigationId, ws.navigationInteractionId, ws.navigationURL, Rf()), Sf(Ts)
                  })), setTimeout(Ts))
                })))
              }((Qs => {
                ss((ss => {
                  let Qs = {};
                  if (ss.entries.length) {
                    const fs = ss.entries.reduce(((ss, Qs) => ss.value > Qs.value ? ss : Qs));
                    if (fs?.sources?.length) {
                      const ss = MT(fs.sources);
                      ss && (Qs = {
                        largestShiftTarget: Ts.get(ss),
                        largestShiftTime: fs.startTime,
                        largestShiftValue: fs.value,
                        largestShiftSource: ss,
                        largestShiftEntry: fs,
                        loadState: zf(fs.startTime)
                      })
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Qs
                  })
                })(Qs))
              }), Qs)
          }((ss => {
            const {
              loadState: Qs,
              largestShiftValue: fs,
              largestShiftTime: Ts,
              largestShiftTarget: ws
            } = ss.attribution, Ds = this.buildInitialValues(ss);
            this.addIfPresent(Ds, "largest_shift_value", fs), this.addIfPresent(Ds, "largest_shift_time", Ts);
            const Ks = this.buildInitialContext(ss);
            this.addIfPresent(Ks, uT, Qs), this.addIfPresent(Ks, "largest_shift_target", ws), this.pushMeasurement(Ds, Ks)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureFCP() {
          var ss;
          ! function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const fs = Wf(Qs = Object.assign({}, Qs), HT);
            FT(Qs) && (fs.u = new Map), OT((Qs => {
              ss((ss => {
                let Qs = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ss.value,
                  loadState: zf(Rf())
                };
                if ("soft-navigation" !== ss.navigationType) {
                  if (ss.entries.length) {
                    const fs = Ef(),
                      Ts = ss.entries.at(-1);
                    if (fs) {
                      const ws = fs.responseStart,
                        Ds = fs.activationStart || 0,
                        Ks = Math.max(0, ws - Ds);
                      Qs = {
                        timeToFirstByte: Ks,
                        firstByteToFCP: ss.value - Ks,
                        loadState: zf(ss.entries[0].startTime),
                        navigationEntry: fs,
                        fcpEntry: Ts
                      }
                    }
                  }
                } else {
                  const Ts = fs.u?.get(ss.navigationId);
                  Ts && (Qs = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ss.value,
                    loadState: "complete",
                    navigationEntry: Ts
                  })
                }
                return Object.assign(ss, {
                  attribution: Qs
                })
              })(Qs))
            }), Qs)
          }((ss => {
            const {
              firstByteToFCP: Qs,
              timeToFirstByte: fs,
              loadState: Ts
            } = ss.attribution, ws = this.buildInitialValues(ss);
            this.addIfPresent(ws, "first_byte_to_fcp", Qs), this.addIfPresent(ws, IT, fs);
            const Ds = this.buildInitialContext(ss);
            this.addIfPresent(Ds, uT, Ts), this.pushMeasurement(ws, Ds)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureINP() {
          var ss;
          hT((ss => {
            var Qs;
            const {
              interactionTime: fs,
              presentationDelay: Ts,
              inputDelay: ws,
              processingDuration: Ds,
              nextPaintTime: Ks,
              loadState: ls,
              interactionTarget: Fs,
              interactionType: vs,
              totalScriptDuration: Us,
              totalStyleAndLayoutDuration: Hs,
              totalPaintDuration: as,
              totalUnattributedDuration: Bs,
              longestScript: Os
            } = ss.attribution, As = this.buildInitialValues(ss);
            this.addIfPresent(As, "interaction_time", fs), this.addIfPresent(As, "presentation_delay", Ts), this.addIfPresent(As, "input_delay", ws), this.addIfPresent(As, "processing_duration", Ds), this.addIfPresent(As, "next_paint_time", Ks), this.addNumberIfDefined(As, "total_script_duration", Us), this.addNumberIfDefined(As, "total_style_and_layout_duration", Hs), this.addNumberIfDefined(As, "total_paint_duration", as), this.addNumberIfDefined(As, "total_unattributed_duration", Bs), this.addNumberIfDefined(As, "longest_script_intersecting_duration", null === Os || void 0 === Os ? void 0 : Os.intersectingDuration);
            const Ms = this.buildInitialContext(ss);
            this.addIfPresent(Ms, uT, ls), this.addIfPresent(Ms, "interaction_target", Fs), this.addIfPresent(Ms, "interaction_type", vs), this.addIfPresent(Ms, "longest_script_subpart", null === Os || void 0 === Os ? void 0 : Os.subpart), this.addIfPresent(Ms, "longest_script_invoker_type", null === Os || void 0 === Os ? void 0 : Os.entry.invokerType), (null === (Qs = this.webVitalConfig) || void 0 === Qs ? void 0 : Qs.trackAttributionSources) && (this.addIfPresent(Ms, "longest_script_invoker", null === Os || void 0 === Os ? void 0 : Os.entry.invoker), this.addIfPresent(Ms, "longest_script_source_url", null === Os || void 0 === Os ? void 0 : Os.entry.sourceURL), this.addIfPresent(Ms, "longest_script_source_function_name", null === Os || void 0 === Os ? void 0 : Os.entry.sourceFunctionName), this.addIfPresent(Ms, "longest_script_source_char_position", void 0 !== (null === Os || void 0 === Os ? void 0 : Os.entry.sourceCharPosition) ? String(Os.entry.sourceCharPosition) : void 0)), this.pushMeasurement(As, Ms)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureLCP() {
          var ss;
          ! function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Qs = Object.assign({}, Qs)).resourceBufferSize && (dT = Qs.resourceBufferSize);
            const fs = Wf(Qs, ZT),
              Ts = new WeakMap;
            FT(Qs) && (fs.u = new Map), fs.m = ss => {
                const fs = ss.element;
                if (fs) {
                  const ws = Qs.generateTarget?.(fs) ?? gf(fs);
                  Ts.set(ss, ws)
                } else ss.id && Ts.set(ss, `#${ss.id}`)
              },
              function(ss) {
                let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  fs = !1;
                const Ts = FT(Qs);
                aT((() => {
                  let ws, Ds = DT(),
                    Ks = KT("LCP");
                  const ls = Wf(Qs, ZT),
                    Fs = (Ts, ls, Fs, vs, Us) => {
                      Ks = KT("LCP", -1, Ts, ls, Fs, vs, Us), ws = of(ss, Ks, LT, Qs.reportAllChanges), fs = !1, "soft-navigation" === Ts && (Ds = DT(!0))
                    },
                    vs = ss => {
                      ls.u && ss.navigationId && vT(ls.u, ss), fs || ws(!0), Fs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime);
                      const Qs = ss.getLargestInteractionContentfulPaint?.();
                      Qs && Us([Qs])
                    },
                    Us = ss => {
                      Qs.reportAllChanges || Ts || (ss = ss.slice(-1));
                      for (const Qs of ss) {
                        if (!Qs) continue;
                        if ("soft-navigation" === Qs.entryType) {
                          vs(Qs);
                          continue
                        }
                        let ss = 0,
                          fs = [],
                          Ts = Qs.startTime;
                        if ("largest-contentful-paint" === Qs.entryType) ss = Math.max(Qs.startTime - sT(), 0), ls.l(Qs), fs = [Qs];
                        else if ("interaction-contentful-paint" === Qs.entryType) {
                          const ws = Qs;
                          if (!Ks.navigationId) continue;
                          if ("interactionId" in ws && ws.interactionId != Ks.navigationInteractionId) continue;
                          Ts = ws.largestContentfulPaint?.renderTime || 0, ss = Math.max(Ts - Qs.startTime, 0), ws.largestContentfulPaint && (ls.l(ws.largestContentfulPaint), fs = [ws.largestContentfulPaint])
                        }
                        Ts < Ds.firstHiddenTime && (Ks.value = ss, Ks.entries = fs, ws())
                      }
                    },
                    Hs = ["largest-contentful-paint"];
                  Ts && Hs.push("interaction-contentful-paint", "soft-navigation");
                  const as = lT(Hs, Us);
                  if (as) {
                    ws = of(ss, Ks, LT, Qs.reportAllChanges);
                    const Ds = ["keydown", "click", "visibilitychange"],
                      ls = ss => {
                        if (ss.isTrusted && !fs) {
                          const ss = Ks.id;
                          CT((() => {
                            if (!fs) {
                              if (!Ts) {
                                as.disconnect();
                                for (const ss of Ds) removeEventListener(ss, ls, {
                                  capture: !0
                                })
                              }
                              ss === Ks.id && (fs = !0, ws(!0))
                            }
                          }))
                        }
                      };
                    for (const ss of Ds) addEventListener(ss, ls, {
                      capture: !0
                    });
                    Pf((Ts => {
                      Fs("back-forward-cache", Ks.navigationId, Ks.navigationInteractionId, Ks.navigationURL, Rf()), ws = of(ss, Ks, LT, Qs.reportAllChanges), Sf((() => {
                        Ks.value = performance.now() - Ts.timeStamp, fs = !0, ws(!0)
                      }))
                    }))
                  }
                }))
              }((Qs => {
                ss((ss => {
                  let Qs = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ss.value
                  };
                  if (ss.entries.length) {
                    const ws = ss.entries.at(-1),
                      Ds = ss => ss.name === ws.url && (ss.requestStart || ss.startTime) <= ws.startTime,
                      Ks = ws.url && (tT.findLast(Ds) || performance.getEntriesByType("resource").findLast(Ds));
                    let ls;
                    Qs.target = Ts.get(ws), Qs.lcpEntry = ws, ws.url && (Qs.url = ws.url), Ks && (Qs.lcpResourceEntry = Ks);
                    let Fs = 0,
                      vs = 0;
                    if ("soft-navigation" !== ss.navigationType ? (ls = Ef(), Fs = ls?.activationStart ?? 0, vs = ls?.responseStart ?? 0) : (Fs = ss.navigationStartTime || 0, ls = fs.u?.get(ss.navigationId)), ls) {
                      const fs = Math.max(0, vs - Fs),
                        Ts = Math.max(fs, Ks ? (Ks.requestStart || Ks.startTime) - Fs : 0),
                        ws = Math.min(ss.value, Math.max(Ts, Ks ? Ks.responseEnd - Fs : 0));
                      Qs = {
                        ...Qs,
                        timeToFirstByte: fs,
                        resourceLoadDelay: Ts - fs,
                        resourceLoadDuration: ws - Ts,
                        elementRenderDelay: ss.value - ws,
                        navigationEntry: ls
                      }
                    }
                  }
                  return Object.assign(ss, {
                    attribution: Qs
                  })
                })(Qs))
              }), Qs)
          }((ss => {
            var Qs;
            const {
              elementRenderDelay: fs,
              resourceLoadDelay: Ts,
              resourceLoadDuration: ws,
              timeToFirstByte: Ds,
              target: Ks,
              url: ls,
              lcpResourceEntry: Fs
            } = ss.attribution, vs = this.buildInitialValues(ss);
            this.addIfPresent(vs, "element_render_delay", fs), this.addIfPresent(vs, "resource_load_delay", Ts), this.addIfPresent(vs, "resource_load_duration", ws), this.addIfPresent(vs, IT, Ds);
            const Us = this.buildInitialContext(ss);
            this.addIfPresent(Us, "element", Ks), (null === (Qs = this.webVitalConfig) || void 0 === Qs ? void 0 : Qs.trackAttributionSources) && (this.addIfPresent(Us, "resource_url", ls), this.addIfPresent(Us, "resource_delivery_type", null === Fs || void 0 === Fs ? void 0 : Fs.deliveryType), this.addIfPresent(Us, "resource_initiator_type", null === Fs || void 0 === Fs ? void 0 : Fs.initiatorType)), this.pushMeasurement(vs, Us)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureTTFB() {
          var ss;
          ! function(ss) {
            ! function(ss) {
              let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const fs = FT(Qs);
              let Ts = KT("TTFB"),
                ws = of(ss, Ts, JT, Qs.reportAllChanges);
              rT((() => {
                const Ds = Ef();
                if (Ds) {
                  const Ks = Ds.responseStart;
                  Ts.value = Math.max(Ks - sT(), 0), Ts.entries = [Ds], ws(!0), Pf((() => {
                    Ts = KT("TTFB", 0, "back-forward-cache", Ts.navigationId, Ts.navigationInteractionId, Ts.navigationURL, Rf()), ws = of(ss, Ts, JT, Qs.reportAllChanges), ws(!0)
                  })), fs && lT(["soft-navigation"], (fs => {
                    fs.forEach((fs => {
                      fs.navigationId && (Ts = KT("TTFB", 0, "soft-navigation", fs.navigationId, fs.interactionId, fs.name, fs.startTime), Ts.entries = [fs], ws = of(ss, Ts, JT, Qs.reportAllChanges), ws(!0))
                    }))
                  }), Qs)
                }
              }))
            }((Qs => {
              ss((ss => {
                const Qs = ss.entries[0];
                let fs = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Qs
                };
                if (ss.entries.length && Qs instanceof PerformanceNavigationTiming) {
                  const Ts = Qs.activationStart || 0,
                    ws = Math.max((Qs.workerStart || Qs.fetchStart || 0) - Ts, 0),
                    Ds = Math.max(Qs.domainLookupStart - Ts, 0),
                    Ks = Math.max(Qs.connectStart - Ts, 0),
                    ls = Math.max(Qs.connectEnd - Ts, 0);
                  fs = {
                    waitingDuration: ws,
                    cacheDuration: Ds - ws,
                    dnsDuration: Ks - Ds,
                    connectionDuration: ls - Ks,
                    requestDuration: ss.value - ls,
                    navigationEntry: Qs
                  }
                }
                return Object.assign(ss, {
                  attribution: fs
                })
              })(Qs))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ss => {
            const {
              dnsDuration: Qs,
              connectionDuration: fs,
              requestDuration: Ts,
              waitingDuration: ws,
              cacheDuration: Ds
            } = ss.attribution, Ks = this.buildInitialValues(ss);
            this.addIfPresent(Ks, "dns_duration", Qs), this.addIfPresent(Ks, "connection_duration", fs), this.addIfPresent(Ks, "request_duration", Ts), this.addIfPresent(Ks, "waiting_duration", ws), this.addIfPresent(Ks, "cache_duration", Ds);
            const ls = this.buildInitialContext(ss);
            this.pushMeasurement(Ks, ls)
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
          var Qs;
          const fs = null !== (Qs = fQ("com.grafana.faro.lastNavigationId", Ss)) && void 0 !== Qs ? Qs : qf;
          return {
            id: ss.id,
            rating: ss.rating,
            navigation_type: ss.navigationType,
            navigation_entry_id: fs
          }
        }
        pushMeasurement(ss, Qs) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ss
          }, {
            context: Qs
          })
        }
        addIfPresent(ss, Qs, fs) {
          fs && (ss[Qs] = fs)
        }
        addNumberIfDefined(ss, Qs, fs) {
          void 0 !== fs && (ss[Qs] = fs)
        }
      },
      xT = class extends Tf {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = wf
        }
        initialize() {
          this.logDebug("Initializing"), new pT(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const qT = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function mT() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Qs of ss)
        if ("traceparent" === Qs.name) {
          if (!qT.test(Qs.description)) continue;
          const [, ss, fs] = Qs.description.split("-");
          if (null != ss && null != fs) return {
            traceId: ss,
            spanId: fs
          };
          break
        }
    }

    function iT(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: fs,
        monoNow: Ts
      } = Qs;
      return Math.min(fs, fs - (Ts - ss))
    }

    function VT(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [fs, Ts] of Object.entries(Qs)) {
        const Qs = ss[fs];
        return null != Qs && (ts(Ts) ? Ts.includes(Qs) : Qs === Ts)
      }
      return !0
    }

    function ET(ss) {
      const {
        connectEnd: Qs,
        connectStart: fs,
        decodedBodySize: Ts,
        domainLookupEnd: ws,
        domainLookupStart: Ds,
        duration: Ks,
        encodedBodySize: ls,
        fetchStart: Fs,
        initiatorType: vs,
        name: Us,
        nextHopProtocol: Hs,
        redirectEnd: as,
        redirectStart: Bs,
        renderBlockingStatus: Os,
        requestStart: As,
        responseEnd: Ms,
        responseStart: ys,
        responseStatus: es,
        secureConnectionStart: ns,
        transferSize: Ns,
        workerStart: cs
      } = ss;
      return {
        name: Us,
        httpHost: YT(Us),
        duration: gT(Ks),
        tcpHandshakeTime: gT(Qs - fs),
        dnsLookupTime: gT(ws - Ds),
        tlsNegotiationTime: gT(Qs - ns),
        responseStatus: gT(es),
        redirectTime: gT(as - Bs),
        requestTime: gT(ys - As),
        responseTime: gT(Ms - ys),
        fetchTime: gT(Ms - Fs),
        serviceWorkerTime: gT(cs > 0 ? Fs - cs : 0),
        decodedBodySize: gT(Ts),
        encodedBodySize: gT(ls),
        cacheHitStatus: function() {
          let ss = "fullLoad";
          0 === Ns ? Ts > 0 && (ss = "cache") : null != es ? 304 === es && (ss = "conditionalFetch") : ls > 0 && Ns < ls && (ss = "conditionalFetch");
          return ss
        }(),
        renderBlockingStatus: gT(Os),
        protocol: Hs,
        initiatorType: vs,
        visibilityState: document.visibilityState,
        ttfb: gT(ys - As),
        transferSize: gT(Ns)
      }
    }

    function zT(ss) {
      const {
        activationStart: Qs,
        domComplete: fs,
        domContentLoadedEventEnd: Ts,
        domContentLoadedEventStart: ws,
        domInteractive: Ds,
        fetchStart: Ks,
        loadEventEnd: ls,
        loadEventStart: Fs,
        responseStart: vs,
        type: Us
      } = ss, Hs = function() {
        var ss;
        return null != (null === (ss = performance.timing) || void 0 === ss ? void 0 : ss.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return aQ(aQ({}, ET(ss)), {}, {
        pageLoadTime: gT(fs - Ks),
        documentParsingTime: gT(Hs ? Ds - Hs : null),
        domProcessingTime: gT(fs - Ds),
        domContentLoadHandlerTime: gT(Ts - ws),
        onLoadTime: gT(ls - Fs),
        ttfb: gT(Math.max(vs - (null !== Qs && void 0 !== Qs ? Qs : 0), 0)),
        type: Us
      })
    }

    function YT(ss) {
      try {
        return new URL(ss).host || qf
      } catch (Qs) {
        return qf
      }
    }

    function gT(ss) {
      return null == ss ? qf : "number" === typeof ss ? Math.round(ss > 0 ? ss : 0).toString() : ss.toString()
    }
    const bT = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function WT(ss, Qs, fs, Ts, ws, Ds, Ks) {
      try {
        var ls = ss[Ds](Ks),
          Fs = ls.value
      } catch (ss) {
        return void fs(ss)
      }
      ls.done ? Qs(Fs) : Promise.resolve(Fs).then(Ts, ws)
    }

    function XT(ss) {
      return function() {
        var Qs = this,
          fs = arguments;
        return new Promise((function(Ts, ws) {
          var Ds = ss.apply(Qs, fs);

          function Ks(ss) {
            WT(Ds, Ts, ws, Ks, ls, "next", ss)
          }

          function ls(ss) {
            WT(Ds, Ts, ws, Ks, ls, "throw", ss)
          }
          Ks(void 0)
        }))
      }
    }
    const RT = new Nf;
    var PT = class extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = wf
      }
      initialize() {
        var ss = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Qs = !1;
        const fs = () => {
          ! function(ss) {
            if ("complete" === document.readyState) ss();
            else {
              const Qs = () => {
                "complete" === document.readyState && (ss(), document.removeEventListener("readystatechange", Qs))
              };
              document.addEventListener("readystatechange", Qs)
            }
          }(XT((function*() {
            if (Qs) return;
            const fs = ss.api.pushEvent,
              {
                faroNavigationId: Ts
              } = yield function(ss) {
                let Qs;
                const fs = new Promise((ss => {
                  Qs = ss
                }));
                return new PerformanceObserver((fs => {
                  var Ts;
                  const [ws] = fs.getEntries();
                  if (null == ws || Ps(ws.name)) return;
                  const Ds = ws.toJSON();
                  let Ks = mT(null === Ds || void 0 === Ds ? void 0 : Ds.serverTiming);
                  const ls = null !== (Ts = fQ("com.grafana.faro.lastNavigationId", Ss)) && void 0 !== Ts ? Ts : qf,
                    Fs = aQ(aQ({}, zT(Ds)), {}, {
                      faroNavigationId: nQ(),
                      faroPreviousNavigationId: ls
                    });
                  TQ("com.grafana.faro.lastNavigationId", Fs.faroNavigationId, Ss), ss("faro.performance.navigation", Fs, void 0, {
                    spanContext: Ks,
                    timestampOverwriteMs: iT(Ds.startTime)
                  }), Qs(Fs)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), fs
              }(fs);
            Qs || null == Ts || function(ss, Qs, fs, Ts) {
              const ws = Ts.trackResources;
              new PerformanceObserver((Ts => {
                const Ds = Ts.getEntries(),
                  Ks = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const ls of Ds) {
                  if (Ps(ls.name)) continue;
                  null === fs || void 0 === fs || fs.notify({
                    type: "resource"
                  });
                  const Ts = ls.toJSON();
                  let Ds = mT(null === Ts || void 0 === Ts ? void 0 : Ts.serverTiming);
                  (null == ws && VT(Ts, bT) || ws) && Qs("faro.performance.resource", aQ(aQ({}, ET(Ts)), {}, {
                    faroNavigationId: ss,
                    faroResourceId: nQ()
                  }), void 0, {
                    spanContext: Ds,
                    timestampOverwriteMs: iT(Ts.startTime, Ks)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Ts, fs, RT, ss.config)
          })))
        };
        this.cancelInitialization = () => {
          Qs = !0, document.removeEventListener("prerenderingchange", fs)
        }, document.prerendering ? document.addEventListener("prerenderingchange", fs, {
          once: !0
        }) : fs()
      }
      destroy() {
        var ss;
        null === (ss = this.cancelInitialization) || void 0 === ss || ss.call(this), this.cancelInitialization = void 0
      }
    };
    const oT = "data-faro-user-action-name",
      ST = oT.replace(/-name$/, "-timeout"),
      sw = 1e3;

    function Qw(ss) {
      return `data-${(ss.startsWith("data-")?ss.slice(5):ss).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function fw(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gQ;
      if (void 0 === ss) return Qs;
      let Ts = NaN;
      try {
        Ts = "string" === typeof ss && "" === ss.trim() ? NaN : Number(ss)
      } catch (ws) {}
      return !Number.isFinite(Ts) || Ts <= 0 ? (fs(`initialActivityTimeout must be a finite number greater than zero; using ${Qs} ms`), Qs) : Ts > 1e3 ? (fs(`initialActivityTimeout cannot exceed ${sw} ms; clamping to the maximum`), sw) : Ts
    }

    function Tw(ss, Qs, fs) {
      return void 0 !== ss && window.clearTimeout(ss), window.setTimeout((() => {
        Qs()
      }), fs)
    }

    function ww(ss) {
      return ss.type === nf
    }
    let Dw, Kw;

    function lw() {
      return Dw || (Dw = new Nf), Kw || (Kw = new MutationObserver(((ss, Qs) => {
        Dw.notify({
          type: "dom-mutation"
        })
      })), Kw.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Dw
    }
    const Fw = "fetch",
      vw = "xhr";
    let Uw, Hw, aw, Bw, Ow = !1;

    function Aw() {
      if (Uw) return Uw;

      function ss(ss) {
        Uw.notify({
          type: ef,
          request: ss
        })
      }

      function Qs(ss) {
        Uw.notify({
          type: nf,
          request: ss
        })
      }
      return Uw = new Nf, Ow || (! function(ss) {
        let {
          onRequestEnd: Qs,
          onRequestStart: fs
        } = ss;
        aw || (aw = window.fetch);
        window.fetch = function() {
          var ss, Ts;
          const ws = null !== (ss = os(arguments[0])) && void 0 !== ss ? ss : "",
            Ds = Ps(ws),
            Ks = (null !== (Ts = arguments[1]) && void 0 !== Ts ? Ts : {}).method,
            ls = nQ();
          return Ds || fs({
            url: ws,
            method: Ks,
            requestId: ls,
            apiType: Fw
          }), aw.apply(this, arguments).then((ss => (Ds || Qs({
            url: ws,
            method: Ks,
            requestId: ls,
            apiType: Fw
          }), ss))).catch((ss => {
            throw Ds || Qs({
              url: ws,
              method: Ks,
              requestId: ls,
              apiType: Fw
            }), ss
          }))
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Qs
      }), function(ss) {
        let {
          onRequestStart: Qs,
          onRequestEnd: fs
        } = ss;
        Hw || (Hw = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ss = arguments[1],
            Ts = Ps(ss),
            ws = arguments[0],
            Ds = nQ();
          this.addEventListener("loadstart", (function() {
            Ts || Qs({
              url: ss,
              method: ws,
              requestId: Ds,
              apiType: vw
            })
          })), this.addEventListener("load", (function() {
            Ts || fs({
              url: ss,
              method: ws,
              requestId: Ds,
              apiType: vw
            })
          })), this.addEventListener("error", (function() {
            Ts || fs({
              url: ss,
              method: ws,
              requestId: Ds,
              apiType: vw
            })
          })), this.addEventListener("abort", (function() {
            Ts || fs({
              url: ss,
              method: ws,
              requestId: Ds,
              apiType: vw
            })
          })), Hw.apply(this, arguments)
        }
      }({
        onRequestStart: ss,
        onRequestEnd: Qs
      }), Ow = !0), Uw
    }
    let Mw, yw = !1;
    let ew = function(ss) {
      return ss[ss.Started = 0] = "Started", ss[ss.Halted = 1] = "Halted", ss[ss.Cancelled = 2] = "Cancelled", ss[ss.Ended = 3] = "Ended", ss
    }({});
    var nw = class {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ss, this.logDebug = Qs, this.initialActivityTimeout = fs, this.http = Aw(), this.dom = lw(), this.perf = (Bw || (Bw = new Nf), yw || (Mw = RT.subscribe((ss => {
          "resource" === ss.type && Bw.notify({
            type: "resource-entry"
          })
        })), yw = !0), Bw), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Nf).merge(this.http, this.dom, this.perf).takeWhile((() => [ew.Started, ew.Halted].includes(this.userAction.getState()))).filter((ss => !!(this.userAction.getState() !== ew.Halted || ww(ss) && this.runningRequests.has(ss.request.requestId)))).subscribe((ss => {
          (function(ss) {
            return ss.type === ef
          })(ss) && this.runningRequests.set(ss.request.requestId, ss.request), ww(ss) && this.runningRequests.delete(ss.request.requestId), ww(ss) ? this.userAction.getState() === ew.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ss => [ew.Ended, ew.Cancelled].includes(ss))).first().subscribe((() => this.cleanup())), this.startupTid = Tw(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ew.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ew.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Tw(this.haltTid, (() => {
          this.userAction.getState() === ew.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ss, Qs;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ss = this.allMonitorsSub) || void 0 === ss || ss.unsubscribe(), null === (Qs = this.stateSub) || void 0 === Qs || Qs.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ss) {
        void 0 !== ss && window.clearTimeout(ss)
      }
    };

    function Nw(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gQ;
      var fs;
      const {
        api: Ts,
        config: ws,
        internalLogger: Ds
      } = ss, Ks = fw(null === (fs = ws.userActionsInstrumentation) || void 0 === fs ? void 0 : fs.initialActivityTimeout, 100, Qs);
      return {
        processUserEvent: function(ss) {
          var Qs, fs;
          const Ds = null !== (Qs = null === (fs = ws.userActionsInstrumentation) || void 0 === fs ? void 0 : fs.dataAttributeName) && void 0 !== Qs ? Qs : oT,
            Ks = ss.target;
          if (!(Ks instanceof Element)) return;
          const ls = function(ss, Qs) {
              let fs = ss;
              for (; fs;) {
                if (fs.hasAttribute(Qs)) return fs;
                fs = fs.parentElement
              }
              return null
            }(Ks, Qw(Ds)),
            Fs = function(ss, Qs) {
              if (!ss) return;
              const fs = function(ss) {
                  return Qw(ss).slice(5).replace(/-(.)/g, ((ss, Qs) => Qs.toUpperCase()))
                }(Qs),
                Ts = ss.dataset;
              for (const ws in Ts)
                if (ws === fs) return Ts[ws]
            }(ls, Ds);
          if (!ls || !Fs) return;
          const vs = function(ss, Qs) {
            const fs = ss.getAttribute(function(ss) {
              const Qs = Qw(ss);
              return Qs.endsWith("-name") ? `${Qs.slice(0,-5)}-timeout` : `${Qs}-timeout`
            }(Qs));
            return null === fs ? void 0 : Number(fs)
          }(ls, Ds);
          Ts.startUserAction(Fs, {}, {
            triggerName: ss.type,
            initialActivityTimeout: vs
          })
        },
        processUserActionStarted: function(ss, fs) {
          const Ts = ss,
            ws = fw(fs, Ks, Qs);
          new nw(Ts, Ds.debug, ws).attach()
        }
      }
    }
    const Gw = "user_action_start",
      jw = {
        Normal: "normal",
        Critical: "critical"
      };
    var Cw = class {
        constructor() {
          this.buffer = []
        }
        addItem(ss) {
          this.buffer.push(ss)
        }
        flushBuffer(ss) {
          if (ds(ss))
            for (const Qs of this.buffer) ss(Qs);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      kw = class extends Nf {
        constructor(ss) {
          let {
            name: Qs,
            parentId: fs,
            trigger: Ts,
            transports: ws,
            attributes: Ds,
            trackUserActionsExcludeItem: Ks,
            importance: ls = jw.Normal,
            pushEvent: Fs
          } = ss;
          super(), this.name = Qs, this.attributes = Ds, this.id = nQ(), this.trigger = Ts, this.parentId = null !== fs && void 0 !== fs ? fs : this.id, this.trackUserActionsExcludeItem = Ks, this.importance = ls, this._pushEvent = Fs, this._itemBuffer = new Cw, this._transports = ws, this._state = 0, this._start()
        }
        addItem(ss) {
          return 0 === this._state && (this._itemBuffer.addItem(ss), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = OQ(), this._startTimeMono = AQ())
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
          const ss = OQ(),
            Qs = AQ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ss => {
            if (function(ss, Qs) {
                return (null === Qs || void 0 === Qs ? void 0 : Qs(ss)) || "measurement" === ss.type && "web-vitals" === ss.payload.type
              }(ss, this.trackUserActionsExcludeItem)) return void this._transports.execute(ss);
            const Qs = sf(sf({}, ss), {}, {
              payload: sf(sf({}, ss.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Qs)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", sf({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ss.toString(),
            userActionDuration: Qs.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, qQ(this.attributes)), void 0, {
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
    const hw = new Nf;

    function Zw(ss, Qs) {
      return !!ss && (0 === (null === ss || void 0 === ss ? void 0 : ss.getState()) && (ss.addItem(Qs), !0))
    }
    var Lw = class extends Tf {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = wf
        }
        initialize() {
          const {
            processUserEvent: ss,
            processUserActionStarted: Qs
          } = Nw(As, (ss => this.logWarn(ss)));
          this._processUserEvent = ss, this._processKeydown = Qs => {
            [" ", "Enter"].includes(Qs.key) && ss(Qs)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = hw.subscribe((ss => {
            let {
              type: fs,
              userAction: Ts,
              initialActivityTimeout: ws
            } = ss;
            "user_action_start" === fs && Qs(Ts, ws)
          }))
        }
        destroy() {
          var ss;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ss = this._userActionSub) || void 0 === ss || ss.unsubscribe()
        }
      },
      dw = class extends Tf {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = wf, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ss) {
          const Qs = {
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
          this.api.pushEvent("securitypolicyviolation", qQ(Qs))
        }
      };
    var tw = class extends Nf {
      constructor(ss, Qs) {
        var fs, Ts, ws, Ds;
        super(), this._tracking = !1, this.eventsObservable = ss, this._options = {
          inactivityMs: null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.inactivityMs) && void 0 !== fs ? fs : 100,
          drainTimeoutMs: null !== (Ts = null === Qs || void 0 === Qs ? void 0 : Qs.drainTimeoutMs) && void 0 !== Ts ? Ts : 1e4,
          isOperationStart: null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.isOperationStart) && void 0 !== ws ? ws : () => {},
          isOperationEnd: null !== (Ds = null === Qs || void 0 === Qs ? void 0 : Qs.isOperationEnd) && void 0 !== Ds ? Ds : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ss => {
          var Qs;
          this._lastEventTime = AQ(), null === (Qs = this._currentEvents) || void 0 === Qs || Qs.push(ss);
          const fs = this._options.isOperationStart(ss);
          var Ts;
          fs && (null === (Ts = this._activeOperations) || void 0 === Ts || Ts.set(fs, !0));
          const ws = this._options.isOperationEnd(ss);
          var Ds;
          ws && (null === (Ds = this._activeOperations) || void 0 === Ds || Ds.delete(ws));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = AQ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ss;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ss = this.hasActiveOperations() ? AQ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ss
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Jw(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Jw(this._drainTid, (() => {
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

    function Jw(ss, Qs, fs) {
      return ss && clearTimeout(ss), ss = setTimeout((() => {
        Qs()
      }), fs)
    }
    let rw;
    const uw = new Set,
      Iw = new Map;
    let pw, xw, qw, mw, iw, Vw, Ew, zw, Yw = !1;
    var gw = class extends Tf {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = wf
      }
      initialize() {
        const ss = Aw(),
          Qs = lw(),
          fs = function() {
            function ss(ss, Qs) {
              const fs = null !== Qs && void 0 !== Qs ? Qs : location.href;
              fs !== xw && (pw.notify({
                type: "url-change",
                from: xw,
                to: fs,
                trigger: ss
              }), xw = fs)
            }
            if (pw || (pw = new Nf, xw = location.href), !Yw)
              if ("navigation" in window && "NavigateEvent" in window) {
                Ew = Qs => {
                  try {
                    const fs = null === Qs || void 0 === Qs ? void 0 : Qs.destination;
                    (null === fs || void 0 === fs ? void 0 : fs.sameDocument) && "string" === typeof fs.url && ss("navigate", fs.url)
                  } catch (fs) {}
                }, window.navigation.addEventListener("navigate", Ew);
                const Qs = window.NavigateEvent;
                Qs && Qs.prototype && "function" === typeof Qs.prototype.intercept && (zw || (zw = Qs.prototype.intercept), Qs.prototype.intercept = function(Qs) {
                  try {
                    const Qs = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      fs = null === this || void 0 === this ? void 0 : this.destination;
                    Qs && fs && !1 === fs.sameDocument && "string" === typeof fs.url && ss("navigate-intercept", fs.url)
                  } catch (fs) {}
                  return zw.call(this, Qs)
                }), Yw = !0
              } else qw || (qw = window.history.pushState), window.history.pushState = function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                const ws = qw.apply(window.history, fs);
                return ss("pushState"), ws
              }, mw || (mw = window.history.replaceState), window.history.replaceState = function() {
                for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
                const ws = mw.apply(window.history, fs);
                return ss("replaceState"), ws
              }, iw = () => ss("popstate"), Vw = () => ss("hashchange"), window.addEventListener("popstate", iw), window.addEventListener("hashchange", Vw), Yw = !0;
            return pw
          }(),
          Ts = (ws = ["pointerdown", "keydown"], rw || (rw = new Nf), ws.forEach((ss => {
            if (!uw.has(ss)) {
              const Qs = () => {
                rw.notify({
                  type: "interaction",
                  name: ss
                })
              };
              window.addEventListener(ss, Qs), uw.add(ss), Iw.set(ss, Qs)
            }
          })), rw);
        var ws;
        const Ds = new tw((new Nf).merge(ss, Qs, fs), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ss => function(ss) {
            return ss.type === ef
          }(ss) ? ss.request.requestId : void 0,
          isOperationEnd: ss => function(ss) {
            return ss.type === nf
          }(ss) ? ss.request.requestId : void 0
        });
        Ds.filter((ss => "tracking-ended" === ss.message)).subscribe((ss => {
          var Qs, fs;
          if ((null === (Qs = ss.events) || void 0 === Qs ? void 0 : Qs.some((ss => "url-change" === ss.type))) && (null === (fs = ss.events) || void 0 === fs ? void 0 : fs.some((ss => "dom-mutation" === ss.type)))) {
            var Ts;
            const Qs = null === (Ts = ss.events) || void 0 === Ts ? void 0 : Ts.find((ss => "url-change" === ss.type));
            As.api.pushEvent("faro.navigation", {
              fromUrl: null === Qs || void 0 === Qs ? void 0 : Qs.from,
              toUrl: null === Qs || void 0 === Qs ? void 0 : Qs.to,
              sameDocument: String(!0),
              duration: ss.duration
            })
          }
        })), Ts.subscribe((() => {
          Ds.startTracking()
        }))
      }
    };

    function bw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qs = [new Lw, new xf, new xT, new Df, new mf, new gw];
      return !1 !== ss.enablePerformanceInstrumentation && Qs.unshift(new PT), !1 !== ss.enableContentSecurityPolicyInstrumentation && Qs.push(new dw), !1 !== ss.captureConsole && Qs.push(new If), Qs
    }
    var Ww = fs(7863);
    let Xw, Rw;

    function Pw() {
      const ss = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Xw === ss && Rw || (Rw = new Ww.UAParser(ss).getResult(), Xw = ss), Rw
    }
    const ow = () => {
        const {
          browser: ss,
          os: Qs,
          ua: fs
        } = Pw(), {
          name: Ts,
          version: ws
        } = ss, {
          name: Ds,
          version: Ks
        } = Qs, ls = navigator.language, Fs = fs.includes("Mobi"), vs = function() {
          if (!Ts || !ws) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Ts && void 0 !== Ts ? Ts : qf,
            version: null !== ws && void 0 !== ws ? ws : qf,
            os: `${null!==Ds&&void 0!==Ds?Ds:qf} ${null!==Ks&&void 0!==Ks?Ks:qf}`,
            userAgent: null !== fs && void 0 !== fs ? fs : qf,
            language: null !== ls && void 0 !== ls ? ls : qf,
            mobile: Fs,
            brands: null !== vs && void 0 !== vs ? vs : qf,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Sw = () => {
        const {
          name: ss,
          version: Qs
        } = Pw().os;
        if (!ss && !Qs) return {};
        const fs = {};
        return ss && (fs.name = ss), Qs && (fs.version = Qs), {
          os: fs
        }
      };

    function sD(ss) {
      var Qs, fs, Ts;
      return {
        id: null !== (Qs = null === (fs = As.config) || void 0 === fs || null === (fs = fs.sessionTracking) || void 0 === fs || null === (Ts = fs.generateSessionId) || void 0 === Ts ? void 0 : Ts.call(fs)) && void 0 !== Qs ? Qs : nQ(),
        attributes: ss
      }
    }
    const QD = () => ({
      sdk: {
        name: "faro-web",
        version: wf
      }
    });
    var fD = class extends ff {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let TD = function(ss) {
      return ss.EXCEPTION = "exception", ss.LOG = "log", ss.MEASUREMENT = "measurement", ss.TRACE = "trace", ss.EVENT = "event", ss
    }({});
    const wD = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function DD(ss, Qs) {
      var fs, Ts;
      if (void 0 === Qs) return ss;
      if (void 0 === ss) return {
        resourceSpans: Qs
      };
      const ws = null === (fs = ss.resourceSpans) || void 0 === fs ? void 0 : fs[0];
      if (void 0 === ws) return ss;
      const Ds = (null === ws || void 0 === ws ? void 0 : ws.scopeSpans) || [],
        Ks = (null === Qs || void 0 === Qs || null === (Ts = Qs[0]) || void 0 === Ts ? void 0 : Ts.scopeSpans) || [];
      return sf(sf({}, ss), {}, {
        resourceSpans: [sf(sf({}, ws), {}, {
          scopeSpans: [...Ds, ...Ks]
        })]
      })
    }

    function KD(ss) {
      let Qs = {
        meta: {}
      };
      return void 0 !== ss[0] && (Qs.meta = ss[0].meta), ss.forEach((ss => {
        switch (ss.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const fs = wD[ss.type],
              Ts = Qs[fs];
            Qs = sf(sf({}, Qs), {}, {
              [fs]: void 0 === Ts ? [ss.payload] : [...Ts, ss.payload]
            });
            break
          }
          case "trace":
            Qs = sf(sf({}, Qs), {}, {
              traces: DD(Qs.traces, ss.payload.resourceSpans)
            })
        }
      })), Qs
    }
    var lD = class extends fD {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-console", this.version = wf
      }
      send(ss) {
        var Qs;
        return this.unpatchedConsole[null !== (Qs = this.options.level) && void 0 !== Qs ? Qs : Gf.DEBUG]("New event", KD([ss]))
      }
    };
    const FD = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      vD = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      UD = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      HD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      aD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      BD = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function OD(ss) {
      let {
        weekday: Qs,
        day: fs,
        month: Ts,
        year: ws,
        hour: Ds,
        minute: Ks,
        second: ls
      } = ss;
      if (ws < 1900 || fs < 1 || Ds > 23 || Ks > 59 || ls > 60) return;
      const Fs = 60 === ls,
        vs = new Date(0);
      return vs.setUTCFullYear(ws, Ts, fs), vs.setUTCHours(Ds, Ks, Fs ? 59 : ls, 0), vs.getUTCDay() === Qs && vs.getUTCDate() === fs && vs.getUTCMonth() === Ts && vs.getUTCFullYear() === ws && vs.getUTCHours() === Ds && vs.getUTCMinutes() === Ks && vs.getUTCSeconds() === (Fs ? 59 : ls) ? vs.getTime() + (Fs ? 1e3 : 0) : void 0
    }
    var AD = class {
      constructor(ss) {
        this.options = ss, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ss = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Qs = this.sequence++;
        let fs = !1;
        return {
          deliver: function() {
            var fs = XT((function*(fs) {
              const Ts = ss.options.getNow();
              let ws, Ds = 0;
              for (;;) {
                var Ks, ls, Fs;
                const vs = ss.options.retry.maxAttempts - Ds,
                  Us = yield ss.runAttempt((() => fs(vs, ss.unloading)), Ds > 0);
                if (Ds += Us.attemptsMade, "success" === Us.kind) return {
                  kind: "success",
                  attempts: Ds,
                  elapsedTimeMs: ss.options.getNow() - Ts
                };
                if (ws = Us.failure, "terminal" === Us.kind || ss.unloading) return {
                  kind: "terminal",
                  attempts: Ds,
                  elapsedTimeMs: ss.options.getNow() - Ts,
                  failure: ws
                };
                if (Ds >= ss.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Ds,
                  elapsedTimeMs: ss.options.getNow() - Ts,
                  failure: ws,
                  reason: "retries-exhausted"
                };
                if (null != Us.retryAfterMs && Us.retryAfterMs > ss.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Ds,
                  elapsedTimeMs: ss.options.getNow() - Ts,
                  failure: ws,
                  reason: "retry-after-too-long"
                };
                const Hs = Math.min(null !== (Ks = Us.retryAfterMs) && void 0 !== Ks ? Ks : ss.options.retry.initialBackoffMs * Math.pow(ss.options.retry.backoffMultiplier, Ds - 1), ss.options.retry.maxBackoffMs);
                if (null === (ls = (Fs = ss.options).onRetry) || void 0 === ls || ls.call(Fs, Hs, Ds + 1), yield ss.waitForTurn(Qs, Hs)) {
                  const Qs = ss.options.retry.maxAttempts - Ds,
                    ws = yield ss.runAttempt((() => fs(Qs, !0)));
                  return Ds += ws.attemptsMade, {
                    kind: "success" === ws.kind ? "success" : "terminal",
                    attempts: Ds,
                    elapsedTimeMs: ss.options.getNow() - Ts,
                    failure: "success" === ws.kind ? void 0 : ws.failure
                  }
                }
              }
            }));
            return function(ss) {
              return fs.apply(this, arguments)
            }
          }(),
          release: () => {
            fs || (fs = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ss = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Qs of ss) Qs.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((fs, Ts) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Qs = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ss().then((ss => {
                Qs(), fs(ss)
              }), (ss => {
                Qs(), Ts(ss)
              }))
            },
            isRedelivery: Qs
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ss = this.options.getNow(),
            Qs = this.attemptQueue.findIndex((Qs => {
              let {
                isRedelivery: fs
              } = Qs;
              return this.unloading || !fs || ss >= this.nextSendAt
            }));
          if (Qs < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ss)));
          const [fs] = this.attemptQueue.splice(Qs, 1);
          fs.isRedelivery && !this.unloading && (this.nextSendAt = ss + 1), fs.run()
        }
      }
      waitForTurn(ss, Qs) {
        const fs = Math.min(Qs * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Qs => {
          this.waiting.push({
            sequence: ss,
            readyAt: this.options.getNow() + fs,
            resolve: Qs
          }), this.waiting.sort(((ss, Qs) => ss.readyAt === Qs.readyAt ? ss.sequence - Qs.sequence : ss.readyAt - Qs.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ss = this.waiting[0],
          Qs = ss.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Qs = this.waiting.indexOf(ss);
          Qs >= 0 && this.waiting.splice(Qs, 1), ss.resolve(!1), this.scheduleNext()
        }), Math.max(0, Qs - this.options.getNow()))
      }
    };

    function MD(ss, Qs) {
      if (null == ss) return {};
      var fs, Ts, ws = function(ss, Qs) {
        if (null == ss) return {};
        var fs = {};
        for (var Ts in ss)
          if ({}.hasOwnProperty.call(ss, Ts)) {
            if (Qs.includes(Ts)) continue;
            fs[Ts] = ss[Ts]
          } return fs
      }(ss, Qs);
      if (Object.getOwnPropertySymbols) {
        var Ds = Object.getOwnPropertySymbols(ss);
        for (Ts = 0; Ts < Ds.length; Ts++) fs = Ds[Ts], Qs.includes(fs) || {}.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
      }
      return ws
    }

    function yD(ss) {
      const {
        size: Qs,
        concurrency: fs
      } = ss, Ts = [];
      let ws = 0;
      const Ds = () => {
        if (ws < fs && Ts.length) {
          const {
            producer: ss,
            resolve: Qs,
            reject: fs
          } = Ts.shift();
          ws++, ss().then((ss => {
            ws--, Ds(), Qs(ss)
          }), (ss => {
            ws--, Ds(), fs(ss)
          }))
        }
      };
      return {
        add: ss => {
          if (Ts.length + ws >= Qs) throw new Error("Task buffer full");
          return new Promise(((Qs, fs) => {
            Ts.push({
              producer: ss,
              resolve: Qs,
              reject: fs
            }), Ds()
          }))
        }
      }
    }
    const eD = ["headers"],
      nD = ["keepalive", "signal"],
      ND = new Set([408, 425, 429, 500, 502, 503, 504]),
      cD = new Set([429, 503]);
    let GD = 0,
      jD = 0;
    var CD = class extends Error {};
    var kD = class extends fD {
      constructor(ss) {
        var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys;
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = wf, this.pendingCustomSends = 0, this.getNow = null !== (Qs = ss.getNow) && void 0 !== Qs ? Qs : Date.now, this.requestTimeoutMs = null !== (fs = ss.requestTimeoutMs) && void 0 !== fs ? fs : 1e4, this.compressionEnabled = null !== (Ts = ss.requestCompression) && void 0 !== Ts && Ts && "undefined" !== typeof CompressionStream, ss.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new AD({
          bufferSize: null !== (ws = ss.bufferSize) && void 0 !== ws ? ws : 30,
          concurrency: null !== (Ds = ss.concurrency) && void 0 !== Ds ? Ds : 5,
          retry: {
            maxAttempts: null !== (Ks = null === (ls = ss.retry) || void 0 === ls ? void 0 : ls.maxAttempts) && void 0 !== Ks ? Ks : 3,
            initialBackoffMs: null !== (Fs = null !== (vs = null === (Us = ss.retry) || void 0 === Us ? void 0 : Us.initialBackoffMs) && void 0 !== vs ? vs : ss.defaultRateLimitBackoffMs) && void 0 !== Fs ? Fs : 1e3,
            maxBackoffMs: null !== (Hs = null === (as = ss.retry) || void 0 === as ? void 0 : as.maxBackoffMs) && void 0 !== Hs ? Hs : 3e4,
            backoffMultiplier: null !== (Bs = null === (Os = ss.retry) || void 0 === Os ? void 0 : Os.backoffMultiplier) && void 0 !== Bs ? Bs : 2
          },
          getNow: this.getNow,
          getRandom: null !== (As = ss.getRandom) && void 0 !== As ? As : Math.random,
          onRetry: (ss, Qs) => {
            this.logDebug(`Retrying failed request after ${ss}ms. Attempt ${Qs}.`)
          }
        }), this.customPromiseBuffer = yD({
          size: null !== (Ms = ss.bufferSize) && void 0 !== Ms ? Ms : 30,
          concurrency: null !== (ys = ss.concurrency) && void 0 !== ys ? ys : 5
        }), this.defaultPromiseBuffer = {
          add: ss => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ss);
            const Qs = this.deliveryQueue.reserve();
            if (!Qs) throw new Error("Task buffer full");
            return this.runBufferedTask(Qs, ss)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ss) {
        var Qs = this;
        return XT((function*() {
          const fs = Qs.promiseBuffer;
          if (fs !== Qs.defaultPromiseBuffer || fs.add !== Qs.defaultBufferAdd) {
            Qs.pendingCustomSends++;
            try {
              yield fs.add((() => Qs.deliver(ss)))
            } catch (Ts) {
              Qs.logError("Permanent delivery failure", {
                error: Ts,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Qs.pendingCustomSends--
            }
          } else yield Qs.deliver(ss)
        }))()
      }
      runBufferedTask(ss, Qs) {
        return XT((function*() {
          let fs;
          try {
            return yield ss.deliver(XT((function*() {
              return fs = yield Qs(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), fs
          } finally {
            ss.release()
          }
        }))()
      }
      deliver(ss) {
        var Qs = this;
        return XT((function*() {
          const fs = Qs.deliveryQueue.reserve();
          if (fs) try {
            const Ts = yield Qs.prepareRequest(ss), ws = yield fs.deliver(((ss, fs) => Qs.performAttempt(Ts, ss, fs)));
            "terminal" === ws.kind && Qs.logError("retries-exhausted" === ws.reason ? "Delivery retries exhausted" : "Permanent delivery failure", aQ(aQ({}, ws.failure), {}, {
              reason: ws.reason,
              attempts: ws.attempts,
              elapsedTimeMs: ws.elapsedTimeMs
            }))
          } catch (Ts) {
            Qs.logError("Permanent delivery failure", {
              error: Ts,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            fs.release()
          } else Qs.logError("Permanent delivery failure", {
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
        var Qs = this;
        return XT((function*() {
          var fs, Ts;
          const ws = KD(ss),
            Ds = null === (fs = ws.meta.session) || void 0 === fs ? void 0 : fs.id,
            Ks = JSON.stringify(ws),
            ls = null !== (Ts = Qs.options.requestOptions) && void 0 !== Ts ? Ts : {},
            {
              headers: Fs = {}
            } = ls,
            vs = MD(ls, eD),
            {
              keepalive: Us,
              signal: Hs
            } = vs,
            as = MD(vs, nD),
            Bs = {};
          for (const [ss, Qs] of Object.entries(Fs)) Bs[ss] = "function" === typeof Qs ? yield Qs(): Qs;
          let Os = Ks,
            As = function(ss) {
              return "undefined" === typeof TextEncoder ? ss.length : (new TextEncoder).encode(ss).byteLength
            }(Ks);
          const Ms = {};
          return Qs.compressionEnabled && (Os = yield Qs.compress(Ks), As = Os.size, Ms["Content-Encoding"] = "gzip"), {
            bodySize: As,
            sessionId: Ds,
            requestInit: aQ({
              method: "POST",
              headers: aQ(aQ(aQ(aQ(aQ({
                "Content-Type": "application/json"
              }, Ms), Bs), Qs.options.apiKey ? {
                "x-api-key": Qs.options.apiKey
              } : {}), Ds ? {
                "x-faro-session-id": Ds
              } : {}), {}, {
                "Idempotency-Key": nQ(20)
              }),
              body: Os
            }, as)
          }
        }))()
      }
      performAttempt(ss, Qs, fs) {
        var Ts = this;
        return XT((function*() {
          var ws;
          const Ds = null === (ws = Ts.options.requestOptions) || void 0 === ws ? void 0 : ws.signal;
          if (null === Ds || void 0 === Ds ? void 0 : Ds.aborted) return {
            kind: "terminal",
            failure: {
              error: Ds.reason
            },
            attemptsMade: 0
          };
          let Ks = 0;
          try {
            var ls;
            const ws = yield Ts.fetchWithKeepaliveFallback(ss.requestInit, ss.bodySize, !!fs || (null === (ls = Ts.options.requestOptions) || void 0 === ls ? void 0 : ls.keepalive), Qs, (() => Ks++));
            if (Ts.handleResponse(ws, ss.sessionId), ws.status >= 200 && ws.status < 300) return {
              kind: "success",
              attemptsMade: Ks
            };
            const Ds = {
              status: ws.status
            };
            return !ND.has(ws.status) || fs ? {
              kind: "terminal",
              failure: Ds,
              attemptsMade: Ks
            } : {
              kind: "retry",
              failure: Ds,
              attemptsMade: Ks,
              retryAfterMs: cD.has(ws.status) ? Ts.getRetryAfterDelayMs(ws) : void 0
            }
          } catch (Fs) {
            const ss = {
              error: Fs
            };
            return (null === Ds || void 0 === Ds ? void 0 : Ds.aborted) || !Ts.isFetchNetworkError(Fs) || fs ? {
              kind: "terminal",
              failure: ss,
              attemptsMade: Ks
            } : {
              kind: "retry",
              failure: ss,
              attemptsMade: Ks
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ss, Qs, fs, Ts, ws) {
        var Ds = this;
        return XT((function*() {
          const Ks = Ds.getNow(),
            ls = Ds.reserveKeepalive(Qs, fs);
          try {
            return yield Ds.fetchWithTimeout(aQ(aQ({}, ss), {}, {
              keepalive: ls.keepalive
            }), Ds.requestTimeoutMs, ws)
          } catch (vs) {
            var Fs;
            if (ls.keepalive && Ts > 1 && Ds.isFetchNetworkError(vs) && !(vs instanceof CD) && !(null === (Fs = Ds.options.requestOptions) || void 0 === Fs || null === (Fs = Fs.signal) || void 0 === Fs ? void 0 : Fs.aborted)) {
              Ds.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Qs = Ds.requestTimeoutMs - (Ds.getNow() - Ks);
              return Ds.fetchWithTimeout(aQ(aQ({}, ss), {}, {
                keepalive: !1
              }), Qs, ws)
            }
            throw vs
          } finally {
            ls.release()
          }
        }))()
      }
      fetchWithTimeout(ss, Qs, fs) {
        var Ts = this;
        return XT((function*() {
          var ws;
          const Ds = null === (ws = Ts.options.requestOptions) || void 0 === ws ? void 0 : ws.signal;
          if (Ts.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return fs(), fetch(Ts.options.url, aQ(aQ({}, ss), {}, {
            signal: Ds
          }));
          if (Qs <= 0) throw new CD("Request timed out");
          const Ks = new AbortController,
            ls = () => Ks.abort(null === Ds || void 0 === Ds ? void 0 : Ds.reason);
          null === Ds || void 0 === Ds || Ds.addEventListener("abort", ls, {
            once: !0
          });
          let Fs = !1;
          const vs = setTimeout((() => {
            Fs = !0, Ks.abort()
          }), Qs);
          try {
            return fs(), yield fetch(Ts.options.url, aQ(aQ({}, ss), {}, {
              signal: Ks.signal
            }))
          } catch (Us) {
            if (Fs && !(null === Ds || void 0 === Ds ? void 0 : Ds.aborted)) throw new CD("Request timed out");
            throw Us
          } finally {
            clearTimeout(vs), null === Ds || void 0 === Ds || Ds.removeEventListener("abort", ls)
          }
        }))()
      }
      getRetryAfterDelayMs(ss) {
        const Qs = ss.headers.get("Retry-After");
        if (!Qs) return;
        if (/^\d+$/.test(Qs)) {
          const ss = 1e3 * Number(Qs);
          return Number.isFinite(ss) ? ss : Number.POSITIVE_INFINITY
        }
        const fs = this.getNow(),
          Ts = function(ss, Qs) {
            const fs = FD.exec(ss);
            if (fs) {
              const [, ss, Qs, Ts, ws, Ds, Ks, ls] = fs;
              return OD({
                weekday: HD.indexOf(ss),
                day: Number(Qs),
                month: BD.indexOf(Ts),
                year: Number(ws),
                hour: Number(Ds),
                minute: Number(Ks),
                second: Number(ls)
              })
            }
            const Ts = vD.exec(ss);
            if (Ts) {
              const [, ss, fs, Ks, ls, Fs, vs, Us] = Ts, Hs = new Date(Qs);
              if (Number.isNaN(Hs.getTime())) return;
              const as = Hs.getUTCFullYear();
              let Bs = 100 * Math.floor(as / 100) + Number(ls);
              Bs < as && (Bs += 100);
              const Os = BD.indexOf(Ks),
                As = {
                  month: Os,
                  day: Number(fs),
                  hour: Number(Fs),
                  minute: Number(vs),
                  second: Number(Us),
                  millisecond: 0
                },
                Ms = {
                  month: Hs.getUTCMonth(),
                  day: Hs.getUTCDate(),
                  hour: Hs.getUTCHours(),
                  minute: Hs.getUTCMinutes(),
                  second: Hs.getUTCSeconds(),
                  millisecond: Hs.getUTCMilliseconds()
                };
              return (Bs > as + 50 || Bs === as + 50 && (Ds = Ms, ((ws = As).month - Ds.month || ws.day - Ds.day || ws.hour - Ds.hour || ws.minute - Ds.minute || ws.second - Ds.second || ws.millisecond - Ds.millisecond) > 0)) && (Bs -= 100), OD({
                weekday: aD.indexOf(ss),
                day: Number(fs),
                month: Os,
                year: Bs,
                hour: Number(Fs),
                minute: Number(vs),
                second: Number(Us)
              })
            }
            var ws, Ds;
            const Ks = UD.exec(ss);
            if (!Ks) return;
            const [, ls, Fs, vs, Us, Hs, as, Bs, Os] = Ks;
            return OD({
              weekday: HD.indexOf(ls),
              day: Number(null !== vs && void 0 !== vs ? vs : Us),
              month: BD.indexOf(Fs),
              year: Number(Os),
              hour: Number(Hs),
              minute: Number(as),
              second: Number(Bs)
            })
          }(Qs, fs);
        return null == Ts ? void 0 : Math.max(0, Ts - fs)
      }
      reserveKeepalive(ss, Qs) {
        if (!1 === Qs || ss > 6e4 || GD + ss > 6e4 || jD >= 9) return {
          keepalive: !1,
          release: gQ
        };
        GD += ss, jD++;
        let fs = !1;
        return {
          keepalive: !0,
          release: () => {
            fs || (fs = !0, GD -= ss, jD--)
          }
        }
      }
      handleResponse(ss, Qs) {
        202 === ss.status && "invalid" === ss.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Qs), ss.text().catch(gQ)
      }
      isFetchNetworkError(ss) {
        return ss instanceof TypeError || ss instanceof CD || ss instanceof DOMException && "AbortError" === ss.name
      }
      compress(ss) {
        return XT((function*() {
          const Qs = [],
            fs = new ReadableStream({
              start(Qs) {
                Qs.enqueue((new TextEncoder).encode(ss)), Qs.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ss,
              value: Ts
            } = yield fs.read();
            if (ss) return new Blob(Qs);
            Qs.push(Ts)
          }
        }))()
      }
      extendFaroSession(ss, Qs, fs) {
        var Ts, ws;
        const Ds = ss.sessionTracking;
        if (!(null === Ds || void 0 === Ds ? void 0 : Ds.enabled)) return void Qs("Session expired.");
        const {
          fetchUserSession: Ks,
          storeUserSession: ls
        } = YQ(Ds), Fs = null === (Ts = this.metas.value.session) || void 0 === Ts ? void 0 : Ts.id, vs = null === (ws = Ks()) || void 0 === ws ? void 0 : ws.sessionId;
        fs && fs === Fs && fs === vs ? (JQ({
          fetchUserSession: Ks,
          storeUserSession: ls
        })({
          forceSessionExtend: !0
        }), Qs("Session expired; created new session.")) : Qs("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const hD = () => {
      const ss = window.k6;
      return {
        k6: aQ({
          isK6Browser: !0
        }, (null === ss || void 0 === ss ? void 0 : ss.testRunId) && {
          testRunId: null === ss || void 0 === ss ? void 0 : ss.testRunId
        })
      }
    };
    let ZD, LD;

    function dD() {
      let {
        generatePageId: ss,
        initialPageMeta: Qs
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const fs = location.href;
        return ds(ss) && ZD !== fs && (ZD = fs, LD = ss(location)), {
          page: aQ(aQ({
            url: fs
          }, LD ? {
            id: LD
          } : {}), Qs)
        }
      }
    }

    function tD() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qf,
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const fs = WQ;
      return Qs > 0 && (fs.error = Qs >= 1 ? function() {
        for (var Qs = arguments.length, Ts = new Array(Qs), ws = 0; ws < Qs; ws++) Ts[ws] = arguments[ws];
        ss.error(`${fs.prefix}\n`, ...Ts)
      } : gQ, fs.warn = Qs >= 2 ? function() {
        for (var Qs = arguments.length, Ts = new Array(Qs), ws = 0; ws < Qs; ws++) Ts[ws] = arguments[ws];
        ss.warn(`${fs.prefix}\n`, ...Ts)
      } : gQ, fs.info = Qs >= 3 ? function() {
        for (var Qs = arguments.length, Ts = new Array(Qs), ws = 0; ws < Qs; ws++) Ts[ws] = arguments[ws];
        ss.info(`${fs.prefix}\n`, ...Ts)
      } : gQ, fs.debug = Qs >= 4 ? function() {
        for (var Qs = arguments.length, Ts = new Array(Qs), ws = 0; ws < Qs; ws++) Ts[ws] = arguments[ws];
        ss.debug(`${fs.prefix}\n`, ...Ts)
      } : gQ), fs
    }
    const JD = "faro",
      rD = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      uD = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function ID(ss) {
      var Qs, fs, ws, Ds, Ks, ls;
      const Fs = [],
        Us = tD(ss.unpatchedConsole, ss.internalLoggerLevel);
      ss.transports ? ((ss.url || ss.apiKey) && Us.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Fs.push(...ss.transports)) : ss.url ? Fs.push(new kD({
        url: ss.url,
        apiKey: ss.apiKey,
        requestCompression: ss.requestCompression
      })) : Us.error('either "url" or "transports" must be defined');
      const {
        dedupe: Hs = !0,
        eventDomain: as = Ts,
        globalObjectKey: Bs = JD,
        instrumentations: Os = bw(),
        internalLoggerLevel: As = XQ,
        isolate: Ms = !1,
        logArgsSerializer: ys = uf,
        metas: es = xD(ss),
        paused: ns = !1,
        preventGlobalExposure: Ns = !1,
        unpatchedConsole: cs = Qf,
        url: Gs,
        experimental: Cs
      } = ss, ks = MD(ss, uD), hs = null !== (Qs = null === Cs || void 0 === Cs ? void 0 : Cs.trackNavigation) && void 0 !== Qs && Qs, Zs = {
        dataAttributeName: Qw(null !== (fs = null === (ws = ss.userActionsInstrumentation) || void 0 === ws ? void 0 : ws.dataAttributeName) && void 0 !== fs ? fs : oT),
        excludeItem: null === (Ds = ss.userActionsInstrumentation) || void 0 === Ds ? void 0 : Ds.excludeItem,
        initialActivityTimeout: fw(null === (Ks = ss.userActionsInstrumentation) || void 0 === Ks ? void 0 : Ks.initialActivityTimeout, 100, (ss => Us.warn(ss)))
      };
      return aQ(aQ({}, ks), {}, {
        batching: aQ(aQ({}, rD), ss.batching),
        dedupe: Hs,
        globalObjectKey: Bs,
        instrumentations: pD(Os, ss),
        internalLoggerLevel: As,
        isolate: Ms,
        logArgsSerializer: ys,
        metas: es,
        parseStacktrace: yf,
        paused: ns,
        preventGlobalExposure: Ns,
        transports: Fs,
        unpatchedConsole: cs,
        eventDomain: as,
        ignoreUrls: [...null !== (ls = ss.ignoreUrls) && void 0 !== ls ? ls : [], ...Gs ? [Gs] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: aQ(aQ(aQ({}, vs), ss.sessionTracking), qD({
          trackGeolocation: ss.trackGeolocation,
          sessionTracking: ss.sessionTracking
        })),
        userActionsInstrumentation: Zs,
        experimental: {
          trackNavigation: hs
        }
      })
    }

    function pD(ss, Qs) {
      let {
        experimental: fs
      } = Qs;
      var Ts;
      const ws = null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.trackNavigation) && void 0 !== Ts && Ts;
      return ss.filter((ss => !("@grafana/faro-web-sdk:instrumentation-navigation" === ss.name && !ws)))
    }

    function xD(ss) {
      var Qs, fs, Ts;
      const {
        page: ws,
        generatePageId: Ds
      } = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.pageTracking) && void 0 !== Qs ? Qs : {}, Ks = [ow, Sw, dD({
        generatePageId: Ds,
        initialPageMeta: ws
      }), ...null !== (fs = ss.metas) && void 0 !== fs ? fs : [], QD];
      return Ls(null === (Ts = window) || void 0 === Ts ? void 0 : Ts.k6) ? [...Ks, hD] : Ks
    }

    function qD(ss) {
      let {
        trackGeolocation: Qs,
        sessionTracking: fs
      } = ss;
      var Ts;
      const ws = {};
      return hs(Qs) && (ws.geoLocationTrackingEnabled = Qs), Xs(ws) ? {} : {
        session: aQ(aQ({}, null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.session) && void 0 !== Ts ? Ts : {}), {}, {
          overrides: ws
        })
      }
    }
    const mD = new WeakSet;

    function iD(ss) {
      return mD.add(ss), ss
    }

    function VD(ss, Qs) {
      if (ss.capture) return iD(ss.capture(Qs));
      const fs = iD(ss.value);
      return null === Qs || void 0 === Qs || Qs(), fs
    }

    function ED(ss) {
      const Qs = `__faroBundleId_${ss}`,
        fs = null === Us || void 0 === Us ? void 0 : Us[Qs];
      if ("string" === typeof fs && "" !== fs) return fs;
      const Ts = "undefined" !== typeof window ? window[Qs] : void 0;
      return "string" === typeof Ts && "" !== Ts ? Ts : void 0
    }

    function zD(ss) {
      var Qs, fs;
      const Ts = ss.config.app.name,
        ws = Ts ? function(ss) {
          return null === Us || void 0 === Us ? void 0 : Us[`__faroGitHash_${ss}`]
        }(Ts) : void 0,
        Ds = {
          sdk: {
            version: wf,
            name: "faro"
          },
          app: sf({
            bundleId: Ts && ED(Ts)
          }, void 0 !== ws ? {
            gitHash: ws
          } : {})
        },
        Ks = null === (Qs = ss.config.sessionTracking) || void 0 === Qs ? void 0 : Qs.session;
      Ks && ss.api.setSession(Ks), ss.config.app && (Ds.app = sf(sf({}, ss.config.app), Ds.app)), ss.config.user && (Ds.user = ss.config.user), ss.config.view && (Ds.view = ss.config.view), ss.metas.add(Ds, ...null !== (fs = ss.config.metas) && void 0 !== fs ? fs : [])
    }
    var YD = class {
      constructor(ss, Qs) {
        var fs, Ts;
        this.signalBuffer = [], this.itemLimit = null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.itemLimit) && void 0 !== fs ? fs : 50, this.sendTimeout = null !== (Ts = null === Qs || void 0 === Qs ? void 0 : Qs.sendTimeout) && void 0 !== Ts ? Ts : 250, this.paused = (null === Qs || void 0 === Qs ? void 0 : Qs.paused) || !1, this.sendFn = ss, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Qs = new Map;
        return ss.forEach((ss => {
          const fs = JSON.stringify(ss.meta);
          let Ts = Qs.get(fs);
          Ts = void 0 === Ts ? [ss] : [...Ts, ss], Qs.set(fs, Ts)
        })), Array.from(Qs.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ss = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ss).forEach(this.sendFn)
        } catch (Qs) {
          throw this.signalBuffer = [...ss, ...this.signalBuffer], this.trimBufferToLimit(), Qs
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function gD(ss, Qs, fs, Ts) {
      var ws;
      Qs.debug("Initializing transports");
      const Ds = [];
      let Ks = [];
      const ls = ss => {
        let Qs = ss;
        for (const Ts of Ks) {
          const ss = Qs.map(Ts).filter(Boolean);
          if (0 === ss.length) return [];
          Qs = bD(ss, fs)
        }
        return Qs
      };
      let Fs;
      (null === (ws = fs.batching) || void 0 === ws ? void 0 : ws.enabled) && (Fs = new YD((ss => {
        const fs = ls(ss);
        if (0 !== fs.length)
          for (const Ts of Ds) Qs.debug(`Transporting item using ${Ts.name}\n`, fs), Ts.isBatched() && Ts.send(fs)
      }), {
        sendTimeout: fs.batching.sendTimeout,
        itemLimit: fs.batching.itemLimit,
        paused: fs.paused
      }));
      return {
        add: function() {
          Qs.debug("Adding transports");
          for (var ws = arguments.length, Ks = new Array(ws), ls = 0; ls < ws; ls++) Ks[ls] = arguments[ls];
          Ks.forEach((ws => {
            Qs.debug(`Adding "${ws.name}" transport`), Ds.some((ss => ss === ws)) ? Qs.warn(`Transport ${ws.name} is already added`) : (ws.unpatchedConsole = ss, ws.internalLogger = Qs, ws.config = fs, ws.metas = Ts, Ds.push(ws))
          }))
        },
        addBeforeSendHooks: function() {
          Qs.debug("Adding beforeSendHooks\n", Ks);
          for (var ss = arguments.length, fs = new Array(ss), Ts = 0; Ts < ss; Ts++) fs[Ts] = arguments[Ts];
          fs.forEach((ss => {
            ss && Ks.push(ss)
          }))
        },
        getBeforeSendHooks: () => [...Ks],
        execute: ss => {
          var ws;
          if (!fs.paused && EQ(Ts).shouldCapture()) {
            if (Hs = ss.meta, !mD.has(Hs)) {
              var Ks, vs, Us;
              const Qs = null === (Ks = Ts.value.session) || void 0 === Ks ? void 0 : Ks.id,
                ws = VD(Ts);
              if (fs.paused) return;
              const Ds = sf({}, ss.meta);
              (null === (vs = Ds.session) || void 0 === vs ? void 0 : vs.id) === Qs && (null === (Us = ws.session) || void 0 === Us ? void 0 : Us.id) !== Qs && (void 0 === ws.session ? delete Ds.session : Ds.session = ws.session), ss = sf(sf({}, ss), {}, {
                meta: iD(Ds)
              })
            }
            var Hs;
            (null === (ws = fs.batching) || void 0 === ws ? void 0 : ws.enabled) && (null === Fs || void 0 === Fs || Fs.addItem(ss)), (ss => {
              var Ts;
              if ((null === (Ts = fs.batching) || void 0 === Ts ? void 0 : Ts.enabled) && Ds.every((ss => ss.isBatched()))) return;
              const [ws] = ls([ss]);
              if (void 0 !== ws)
                for (const ls of Ds) {
                  var Ks;
                  Qs.debug(`Transporting item using ${ls.name}\n`, ws), ls.isBatched() ? (null === (Ks = fs.batching) || void 0 === Ks ? void 0 : Ks.enabled) || ls.send([ws]) : ls.send(ws)
                }
            })(ss)
          }
        },
        isPaused: () => fs.paused,
        pause: () => {
          Qs.debug("Pausing transports"), null === Fs || void 0 === Fs || Fs.pause(), fs.paused = !0
        },
        remove: function() {
          Qs.debug("Removing transports");
          for (var ss = arguments.length, fs = new Array(ss), Ts = 0; Ts < ss; Ts++) fs[Ts] = arguments[Ts];
          fs.forEach((ss => {
            Qs.debug(`Removing "${ss.name}" transport`);
            const fs = Ds.indexOf(ss); - 1 !== fs ? Ds.splice(fs, 1) : Qs.warn(`Transport "${ss.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ss = arguments.length, fs = new Array(ss), Ts = 0; Ts < ss; Ts++) fs[Ts] = arguments[Ts];
          Qs.debug("Removing beforeSendHooks"), Ks = Ks.filter((ss => !fs.includes(ss)))
        },
        get transports() {
          return [...Ds]
        },
        unpause: () => {
          Qs.debug("Unpausing transports"), null === Fs || void 0 === Fs || Fs.start(), fs.paused = !1
        }
      }
    }

    function bD(ss, Qs) {
      if (Qs.preserveOriginalError)
        for (const fs of ss) "exception" === fs.type && delete fs.payload.originalError;
      return ss
    }
    let WD = Qf;

    function XD(ss) {
      var Qs;
      return WD = null !== (Qs = ss.unpatchedConsole) && void 0 !== Qs ? Qs : WD, WD
    }
    let RD, PD = WQ;

    function oD(ss, Qs) {
      return PD = tD(ss, Qs.internalLoggerLevel), PD
    }

    function SD(ss) {
      let {
        internalLogger: Qs,
        config: fs,
        metas: Ts,
        transports: ws,
        tracesApi: Ds,
        userActionsApi: Ks
      } = ss;
      var ls;
      Qs.debug("Initializing exceptions API");
      let Fs = null;
      RD = null !== (ls = fs.parseStacktrace) && void 0 !== ls ? ls : RD;
      const vs = ss => {
          Qs.debug("Changing stacktrace parser"), RD = null !== ss && void 0 !== ss ? ss : RD
        },
        {
          ignoreErrors: Us = [],
          preserveOriginalError: Hs
        } = fs;
      return vs(fs.parseStacktrace), {
        changeStacktraceParser: vs,
        getStacktraceParser: () => RD,
        pushError: function(ss) {
          let {
            skipDedupe: ls,
            stackFrames: vs,
            type: as,
            context: Bs,
            spanContext: Os,
            timestampOverwriteMs: As,
            originalError: Ms,
            fingerprint: ys,
            fatal: es
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ss, Qs) {
              const {
                message: fs,
                name: Ts,
                stack: ws
              } = Qs;
              return Ds = ss, Ks = fs + " " + Ts + " " + ws, Ds.some((ss => Gs(ss) ? Ks.includes(ss) : !!Ks.match(ss)));
              var Ds, Ks
            }(Us, null !== Ms && void 0 !== Ms ? Ms : ss)) try {
            var ns, Ns;
            if (!EQ(Ts).shouldCapture()) return;
            const Us = qQ(sf(sf({}, function(ss) {
                let Qs = ss.cause;
                ms(Qs) ? Qs = ss.cause.toString() : null !== Qs && (Ls(ss.cause) || ts(ss.cause)) ? Qs = xQ(ss.cause) : null != Qs && (Qs = ss.cause.toString());
                return null == Qs ? {} : {
                  cause: Qs
                }
              }(null !== Ms && void 0 !== Ms ? Ms : ss)), null !== Bs && void 0 !== Bs ? Bs : {})),
              Gs = sf(sf(sf(sf({
                type: as || ss.name || "Error",
                value: ss.message,
                timestamp: As ? yQ(As) : MQ(),
                trace: Os ? {
                  trace_id: Os.traceId,
                  span_id: Os.spanId
                } : Ds.getTraceContext()
              }, Xs(Us) ? {} : {
                context: Us
              }), Hs ? {
                originalError: Ms
              } : {}), ys ? {
                fingerprint: ys
              } : {}), void 0 !== es ? {
                fatal: es
              } : {});
            vs = null !== (ns = vs) && void 0 !== ns ? ns : ss.stack ? null === RD || void 0 === RD ? void 0 : RD(ss).frames : void 0, (null === vs || void 0 === vs ? void 0 : vs.length) && (Gs.stacktrace = {
              frames: vs
            });
            const Cs = {
              type: Gs.type,
              value: Gs.value,
              stacktrace: Gs.stacktrace,
              context: Gs.context,
              fingerprint: Gs.fingerprint,
              fatal: null !== (Ns = Gs.fatal) && void 0 !== Ns && Ns
            };
            if (!ls && fs.dedupe && !cs(Fs) && NQ(Cs, Fs)) return void Qs.debug("Skipping error push because it is the same as the last one\n", Gs);
            const ks = Fs,
              hs = VD(Ts);
            if (Fs !== ks && !ls && fs.dedupe && NQ(Cs, Fs)) return;
            Fs = Cs;
            const Zs = {
              meta: hs,
              payload: Gs,
              type: "exception"
            };
            Qs.debug("Pushing exception\n", Zs), Zw(Ks.getActiveUserAction(), Zs) || ws.execute(Zs)
          } catch (Cs) {
            Qs.error("Error pushing event", Cs)
          }
        }
      }
    }

    function sK(ss, Qs, fs, Ts, ws) {
      Qs.debug("Initializing API");
      let Ds = null;
      const Ks = function(ss) {
          let {
            transports: Qs,
            internalLogger: fs,
            config: Ts,
            pushEvent: ws
          } = ss;
          var Ds;
          const Ks = null === (Ds = Ts.userActionsInstrumentation) || void 0 === Ds ? void 0 : Ds.excludeItem;
          let ls;
          const Fs = () => ls;
          return {
            startUserAction: (ss, Ts, Ds) => {
              if (void 0 === Fs()) {
                const fs = new kw({
                  name: ss,
                  transports: Qs,
                  attributes: Ts,
                  trigger: (null === Ds || void 0 === Ds ? void 0 : Ds.triggerName) || "faroApiCall",
                  importance: (null === Ds || void 0 === Ds ? void 0 : Ds.importance) || jw.Normal,
                  trackUserActionsExcludeItem: Ks,
                  pushEvent: ws
                });
                return fs.filter((ss => [3, 2].includes(ss))).first().subscribe((() => {
                  ls = void 0
                })), hw.notify({
                  type: Gw,
                  userAction: fs,
                  initialActivityTimeout: null === Ds || void 0 === Ds ? void 0 : Ds.initialActivityTimeout
                }), ls = fs, ls
              }
              fs.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Fs
          }
        }({
          transports: ws,
          config: fs,
          internalLogger: Qs,
          pushEvent: (ss, fs, Ts, ws) => {
            Ds ? Ds(ss, fs, Ts, ws) : Qs.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ss,
              attributes: fs,
              domain: Ts,
              options: ws
            })
          }
        }),
        ls = function(ss, Qs, fs, Ts, ws) {
          let Ds;
          return Qs.debug("Initializing traces API"), {
            getOTEL: () => Ds,
            getTraceContext: () => {
              const ss = null === Ds || void 0 === Ds ? void 0 : Ds.trace.getSpanContext(Ds.context.active());
              return ss ? {
                trace_id: ss.traceId,
                span_id: ss.spanId
              } : void 0
            },
            initOTEL: (ss, fs) => {
              Qs.debug("Initializing OpenTelemetry"), Ds = {
                trace: ss,
                context: fs
              }
            },
            isOTELInitialized: () => !!Ds,
            pushTraces: ss => {
              try {
                if (!EQ(Ts).shouldCapture()) return;
                const fs = {
                  type: "trace",
                  payload: ss,
                  meta: VD(Ts)
                };
                Qs.debug("Pushing trace\n", fs), ws.execute(fs)
              } catch (fs) {
                Qs.error("Error pushing trace\n", fs)
              }
            }
          }
        }(0, Qs, 0, Ts, ws),
        Fs = {
          unpatchedConsole: ss,
          internalLogger: Qs,
          userActionsApi: Ks,
          config: fs,
          metas: Ts,
          transports: ws,
          tracesApi: ls
        },
        vs = function(ss) {
          let {
            internalLogger: Qs,
            config: fs,
            metas: Ts,
            transports: ws,
            tracesApi: Ds,
            userActionsApi: Ks
          } = ss, ls = null;
          return {
            pushEvent: function(ss, Fs, vs) {
              let {
                skipDedupe: Us,
                spanContext: Hs,
                timestampOverwriteMs: as,
                customPayloadTransformer: Bs = ss => ss
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!EQ(Ts).shouldCapture()) return;
                const Os = qQ(Fs),
                  As = Bs({
                    name: ss,
                    domain: null !== vs && void 0 !== vs ? vs : fs.eventDomain,
                    attributes: Xs(Os) ? void 0 : Os,
                    timestamp: as ? yQ(as) : MQ(),
                    trace: Hs ? {
                      trace_id: Hs.traceId,
                      span_id: Hs.spanId
                    } : Ds.getTraceContext()
                  }),
                  Ms = {
                    name: As.name,
                    attributes: As.attributes,
                    domain: As.domain
                  };
                if (!Us && fs.dedupe && !cs(ls) && NQ(Ms, ls)) return void Qs.debug("Skipping event push because it is the same as the last one\n", As);
                const ys = ls,
                  es = VD(Ts);
                if (ls !== ys && !Us && fs.dedupe && NQ(Ms, ls)) return;
                ls = Ms;
                const ns = {
                  meta: es,
                  payload: As,
                  type: "event"
                };
                Qs.debug("Pushing event\n", ns), Zw(Ks.getActiveUserAction(), ns) || ws.execute(ns)
              } catch (Os) {
                Qs.error("Error pushing event", Os)
              }
            }
          }
        }(Fs);
      return Ds = vs.pushEvent, sf(sf(sf(sf(sf(sf(sf({}, ls), SD(Fs)), function(ss) {
        let Qs, fs, Ts, ws, {
          internalLogger: Ds,
          metas: Ks
        } = ss;
        Ds.debug("Initializing meta API");
        const ls = ss => {
            fs && Ks.remove(fs), fs = {
              user: ss
            }, Ks.add(fs)
          },
          Fs = (ss, fs) => {
            var Ts;
            const ws = null === fs || void 0 === fs ? void 0 : fs.overrides,
              Ds = ws ? {
                overrides: sf(sf({}, null === Qs || void 0 === Qs || null === (Ts = Qs.session) || void 0 === Ts ? void 0 : Ts.overrides), ws)
              } : {};
            Qs && Ks.remove(Qs), Qs = {
              session: sf(sf({}, Xs(ss) ? void 0 : ss), Ds)
            }, Ks.add(Qs)
          },
          vs = (ss, Qs) => {
            EQ(Ks).notifySessionUpdate({
              type: "replace",
              session: ss,
              overrides: null === Qs || void 0 === Qs ? void 0 : Qs.overrides
            }), Fs(ss, Qs)
          },
          Us = () => Ks.value.session,
          Hs = () => Ks.value.page;
        return {
          setUser: ls,
          resetUser: ls,
          setSession: vs,
          resetSession: vs,
          getSession: Us,
          setView: (ss, Qs) => {
            var fs;
            if ((null === Qs || void 0 === Qs ? void 0 : Qs.overrides) && (EQ(Ks).notifySessionUpdate({
                type: "overrides",
                overrides: Qs.overrides
              }), Fs(Us(), {
                overrides: Qs.overrides
              })), (null === Ts || void 0 === Ts || null === (fs = Ts.view) || void 0 === fs ? void 0 : fs.name) === (null === ss || void 0 === ss ? void 0 : ss.name)) return;
            const ws = Ts;
            Ts = {
              view: ss
            }, Ks.add(Ts), ws && Ks.remove(ws)
          },
          getView: () => Ks.value.view,
          setPage: ss => {
            var Qs;
            const fs = Gs(ss) ? sf(sf({}, null !== (Qs = null === ws || void 0 === ws ? void 0 : ws.page) && void 0 !== Qs ? Qs : Hs()), {}, {
              id: ss
            }) : ss;
            ws && Ks.remove(ws), ws = {
              page: fs
            }, Ks.add(ws)
          },
          getPage: Hs
        }
      }(Fs)), function(ss) {
        let {
          internalLogger: Qs,
          config: fs,
          metas: Ts,
          transports: ws,
          tracesApi: Ds,
          userActionsApi: Ks
        } = ss;
        var ls;
        Qs.debug("Initializing logs API");
        let Fs = null;
        const vs = null !== (ls = fs.logArgsSerializer) && void 0 !== ls ? ls : uf;
        return {
          pushLog: function(ss) {
            let {
              context: ls,
              level: Us,
              skipDedupe: Hs,
              spanContext: as,
              timestampOverwriteMs: Bs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!EQ(Ts).shouldCapture()) return;
              const Os = qQ(ls),
                As = {
                  message: vs(ss),
                  level: null !== Us && void 0 !== Us ? Us : "log",
                  context: Xs(Os) ? void 0 : Os,
                  timestamp: Bs ? yQ(Bs) : MQ(),
                  trace: as ? {
                    trace_id: as.traceId,
                    span_id: as.spanId
                  } : Ds.getTraceContext()
                },
                Ms = {
                  message: As.message,
                  level: As.level,
                  context: As.context
                };
              if (!Hs && fs.dedupe && !cs(Fs) && NQ(Ms, Fs)) return void Qs.debug("Skipping log push because it is the same as the last one\n", As);
              const ys = Fs,
                es = VD(Ts);
              if (Fs !== ys && !Hs && fs.dedupe && NQ(Ms, Fs)) return;
              Fs = Ms;
              const ns = {
                type: "log",
                payload: As,
                meta: es
              };
              Qs.debug("Pushing log\n", ns), Zw(Ks.getActiveUserAction(), ns) || ws.execute(ns)
            } catch (Os) {
              Qs.error("Error pushing log\n", Os)
            }
          }
        }
      }(Fs)), function(ss) {
        let {
          internalLogger: Qs,
          config: fs,
          metas: Ts,
          transports: ws,
          tracesApi: Ds,
          userActionsApi: Ks
        } = ss;
        Qs.debug("Initializing measurements API");
        let ls = null;
        return {
          pushMeasurement: function(ss) {
            let {
              skipDedupe: Fs,
              context: vs,
              spanContext: Us,
              timestampOverwriteMs: Hs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!EQ(Ts).shouldCapture()) return;
              const as = qQ(vs),
                Bs = sf(sf({}, ss), {}, {
                  trace: Us ? {
                    trace_id: Us.traceId,
                    span_id: Us.spanId
                  } : Ds.getTraceContext(),
                  timestamp: Hs ? yQ(Hs) : MQ(),
                  context: Xs(as) ? void 0 : as
                }),
                Os = {
                  type: Bs.type,
                  values: Bs.values,
                  context: Bs.context
                };
              if (!Fs && fs.dedupe && !cs(ls) && NQ(Os, ls)) return void Qs.debug("Skipping measurement push because it is the same as the last one\n", Bs);
              const As = ls,
                Ms = VD(Ts);
              if (ls !== As && !Fs && fs.dedupe && NQ(Os, ls)) return;
              ls = Os;
              const ys = {
                type: "measurement",
                payload: Bs,
                meta: Ms
              };
              Qs.debug("Pushing measurement\n", ys), Zw(Ks.getActiveUserAction(), ys) || ws.execute(ys)
            } catch (as) {
              Qs.error("Error pushing measurement\n", as)
            }
          }
        }
      }(Fs)), vs), Ks)
    }

    function QK(ss) {
      const Qs = XD(ss),
        fs = oD(Qs, ss);
      if (Os() && !ss.isolate) return void fs.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      fs.debug("Initializing");
      const Ts = function(ss, Qs) {
          let fs, Ts = [],
            ws = [],
            Ds = [],
            Ks = 0,
            ls = 0;
          const Fs = () => Ts.reduce(((ss, Qs) => Object.assign(ss, ds(Qs) ? Qs() : Qs)), {}),
            vs = () => {
              if (ws.length) {
                const ss = Fs();
                ws.forEach((Qs => Qs(ss)))
              }
            };
          return {
            add: function() {
              for (var ss = arguments.length, fs = new Array(ss), ws = 0; ws < ss; ws++) fs[ws] = arguments[ws];
              Qs.debug("Adding metas\n", fs), Ts.push(...fs), vs()
            },
            remove: function() {
              for (var ss = arguments.length, fs = new Array(ss), ws = 0; ws < ss; ws++) fs[ws] = arguments[ws];
              Qs.debug("Removing metas\n", fs), Ts = Ts.filter((ss => !fs.includes(ss))), vs()
            },
            addListener: ss => {
              Qs.debug("Adding metas listener\n", ss), ws.push(ss)
            },
            removeListener: ss => {
              Qs.debug("Removing metas listener\n", ss), ws = ws.filter((Qs => Qs !== ss))
            },
            capture: ss => {
              var Qs;
              const Ts = void 0 !== fs,
                ws = null !== (Qs = fs) && void 0 !== Qs ? Qs : Ds;
              Ts || (fs = ws, Ks = 0, ls = ws.length);
              try {
                for (; Ks < ls;) {
                  const ss = ws[Ks++];
                  null === ss || void 0 === ss || ss()
                }
                const Qs = iD(Fs());
                return null === ss || void 0 === ss || ss(), Qs
              } finally {
                Ts || (fs = void 0)
              }
            },
            addCaptureListener: ss => {
              Ds.push(ss)
            },
            removeCaptureListener: ss => {
              Ds = Ds.filter((Qs => Qs !== ss))
            },
            get value() {
              return Fs()
            }
          }
        }(0, fs),
        ws = gD(Qs, fs, ss, Ts),
        Ds = sK(Qs, fs, ss, Ts, ws),
        Ks = function(ss, Qs, fs, Ts, ws, Ds) {
          Qs.debug("Initializing instrumentations");
          const Ks = [];
          return {
            add: function() {
              Qs.debug("Adding instrumentations");
              for (var ls = arguments.length, Fs = new Array(ls), vs = 0; vs < ls; vs++) Fs[vs] = arguments[vs];
              Fs.forEach((ls => {
                Qs.debug(`Adding "${ls.name}" instrumentation`), Ks.some((ss => ss.name === ls.name)) ? Qs.warn(`Instrumentation ${ls.name} is already added`) : (ls.unpatchedConsole = ss, ls.internalLogger = Qs, ls.config = fs, ls.metas = Ts, ls.transports = ws, ls.api = Ds, Ks.push(ls), ls.initialize())
              }))
            },
            get instrumentations() {
              return [...Ks]
            },
            remove: function() {
              Qs.debug("Removing instrumentations");
              for (var ss = arguments.length, fs = new Array(ss), Ts = 0; Ts < ss; Ts++) fs[Ts] = arguments[Ts];
              fs.forEach((ss => {
                var fs, Ts;
                Qs.debug(`Removing "${ss.name}" instrumentation`);
                const ws = Ks.reduce(((Qs, fs, Ts) => null === Qs && fs.name === ss.name ? Ts : null), null);
                null !== ws ? (null === (fs = (Ts = Ks[ws]).destroy) || void 0 === fs || fs.call(Ts), Ks.splice(ws, 1)) : Qs.warn(`Instrumentation "${ss.name}" is not added`)
              }))
            }
          }
        }(Qs, fs, ss, Ts, ws, Ds),
        ls = Ms(Qs, fs, ss, Ts, ws, Ds, Ks);
      return zD(ls),
        function(ss) {
          ss.transports.add(...ss.config.transports), ss.transports.addBeforeSendHooks(ss.config.beforeSend)
        }(ls),
        function(ss) {
          ss.instrumentations.add(...ss.config.instrumentations)
        }(ls), ls
    }

    function fK(ss) {
      const Qs = ID(ss);
      if (Qs) return QK(Qs)
    }
  },
  7863: function(ss, Qs, fs) {
    var Ts;
    ! function(ws, Ds) {
      var Ks = "function",
        ls = "undefined",
        Fs = "object",
        vs = "string",
        Us = "major",
        Hs = "model",
        as = "name",
        Bs = "type",
        Os = "vendor",
        As = "version",
        Ms = "architecture",
        ys = "console",
        es = "mobile",
        ns = "tablet",
        Ns = "smarttv",
        cs = "wearable",
        Gs = "embedded",
        Cs = "Amazon",
        ks = "Apple",
        hs = "ASUS",
        Zs = "BlackBerry",
        Ls = "Browser",
        ds = "Chrome",
        ts = "Firefox",
        rs = "Google",
        us = "Honor",
        Is = "Huawei",
        ps = "LG",
        xs = "Microsoft",
        qs = "Motorola",
        ms = "Nvidia",
        is = "OnePlus",
        Vs = "Opera",
        Es = "OPPO",
        zs = "Samsung",
        Ys = "Sharp",
        gs = "Sony",
        bs = "Xiaomi",
        Ws = "Zebra",
        Xs = "Facebook",
        Rs = "Chromium OS",
        Ps = "Mac OS",
        os = " Browser",
        Ss = function(ss) {
          for (var Qs = {}, fs = 0; fs < ss.length; fs++) Qs[ss[fs].toUpperCase()] = ss[fs];
          return Qs
        },
        sQ = function(ss, Qs) {
          return typeof ss === vs && -1 !== QQ(Qs).indexOf(QQ(ss))
        },
        QQ = function(ss) {
          return ss.toLowerCase()
        },
        fQ = function(ss, Qs) {
          if (typeof ss === vs) return ss = ss.replace(/^\s\s*/, ""), typeof Qs === ls ? ss : ss.substring(0, 500)
        },
        TQ = function(ss, Qs) {
          for (var fs, Ts, ws, ls, vs, Us, Hs = 0; Hs < Qs.length && !vs;) {
            var as = Qs[Hs],
              Bs = Qs[Hs + 1];
            for (fs = Ts = 0; fs < as.length && !vs && as[fs];)
              if (vs = as[fs++].exec(ss))
                for (ws = 0; ws < Bs.length; ws++) Us = vs[++Ts], typeof(ls = Bs[ws]) === Fs && ls.length > 0 ? 2 === ls.length ? typeof ls[1] == Ks ? this[ls[0]] = ls[1].call(this, Us) : this[ls[0]] = ls[1] : 3 === ls.length ? typeof ls[1] !== Ks || ls[1].exec && ls[1].test ? this[ls[0]] = Us ? Us.replace(ls[1], ls[2]) : Ds : this[ls[0]] = Us ? ls[1].call(this, Us, ls[2]) : Ds : 4 === ls.length && (this[ls[0]] = Us ? ls[3].call(this, Us.replace(ls[1], ls[2])) : Ds) : this[ls] = Us || Ds;
            Hs += 2
          }
        },
        wQ = function(ss, Qs) {
          for (var fs in Qs)
            if (typeof Qs[fs] === Fs && Qs[fs].length > 0) {
              for (var Ts = 0; Ts < Qs[fs].length; Ts++)
                if (sQ(Qs[fs][Ts], ss)) return "?" === fs ? Ds : fs
            } else if (sQ(Qs[fs], ss)) return "?" === fs ? Ds : fs;
          return Qs.hasOwnProperty("*") ? Qs["*"] : ss
        },
        DQ = {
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
        KQ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [As, [as, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [As, [as, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [as, As],
            [/opios[\/ ]+([\w\.]+)/i],
            [As, [as, Vs + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [As, [as, Vs + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [As, [as, Vs]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [As, [as, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [As, [as, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [as, As],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [As, [as, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [As, [as, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [As, [as, "UC" + Ls]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [As, [as, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [As, [as, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [As, [as, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [As, [as, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [As, [as, "Smart Lenovo " + Ls]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [as, /(.+)/, "$1 Secure " + Ls], As
            ],
            [/\bfocus\/([\w\.]+)/i],
            [As, [as, ts + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [As, [as, Vs + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [As, [as, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [As, [as, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [As, [as, Vs + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [As, [as, "MIUI" + os]],
            [/fxios\/([\w\.-]+)/i],
            [As, [as, ts]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [As, [as, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [as, /(.+)/, "$1Browser"], As
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [as, /(.+)/, "$1" + os], As
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [As, [as, zs + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [As, [as, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [as, "Sogou Mobile"], As
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [as, As],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [as],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [As, as],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [as, Xs], As
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [as, As],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [As, [as, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [As, [as, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [As, [as, ds + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [as, ds + " WebView"], As
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [As, [as, "Android " + Ls]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [as, As],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [As, [as, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [As, as],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [as, [As, wQ, {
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
            [as, As],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [as, "Netscape"], As
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [as, As],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [As, [as, ts + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [as, [As, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [as, [As, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Ms, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Ms, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Ms, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Ms, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Ms, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Ms, /ower/, "", QQ]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Ms, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Ms, QQ]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Hs, [Os, zs],
              [Bs, ns]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Hs, [Os, zs],
              [Bs, es]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Hs, [Os, ks],
              [Bs, es]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Hs, [Os, ks],
              [Bs, ns]
            ],
            [/(macintosh);/i],
            [Hs, [Os, ks]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Hs, [Os, Ys],
              [Bs, es]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Hs, [Os, us],
              [Bs, ns]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Hs, [Os, us],
              [Bs, es]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Hs, [Os, Is],
              [Bs, ns]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Hs, [Os, Is],
              [Bs, es]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Hs, /_/g, " "],
              [Os, bs],
              [Bs, ns]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Hs, /_/g, " "],
              [Os, bs],
              [Bs, es]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Hs, [Os, Es],
              [Bs, es]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Hs, [Os, wQ, {
                OnePlus: ["304", "403", "203"],
                "*": Es
              }],
              [Bs, ns]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Hs, [Os, "Vivo"],
              [Bs, es]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Hs, [Os, "Realme"],
              [Bs, es]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Hs, [Os, qs],
              [Bs, es]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Hs, [Os, qs],
              [Bs, ns]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Hs, [Os, ps],
              [Bs, ns]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Hs, [Os, ps],
              [Bs, es]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Hs, [Os, "Lenovo"],
              [Bs, ns]
            ],
            [/(nokia) (t[12][01])/i],
            [Os, Hs, [Bs, ns]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Hs, /_/g, " "],
              [Bs, es],
              [Os, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Hs, [Os, rs],
              [Bs, ns]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Hs, [Os, rs],
              [Bs, es]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Hs, [Os, gs],
              [Bs, es]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Hs, "Xperia Tablet"],
              [Os, gs],
              [Bs, ns]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Hs, [Os, is],
              [Bs, es]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Hs, [Os, Cs],
              [Bs, ns]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Hs, /(.+)/g, "Fire Phone $1"],
              [Os, Cs],
              [Bs, es]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Hs, Os, [Bs, ns]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Hs, [Os, Zs],
              [Bs, es]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Hs, [Os, hs],
              [Bs, ns]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Hs, [Os, hs],
              [Bs, es]
            ],
            [/(nexus 9)/i],
            [Hs, [Os, "HTC"],
              [Bs, ns]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Os, [Hs, /_/g, " "],
              [Bs, es]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Hs, [Os, "TCL"],
              [Bs, ns]
            ],
            [/(itel) ((\w+))/i],
            [
              [Os, QQ], Hs, [Bs, wQ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Hs, [Os, "Acer"],
              [Bs, ns]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Hs, [Os, "Meizu"],
              [Bs, es]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Hs, [Os, "Ulefone"],
              [Bs, es]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Hs, [Os, "Energizer"],
              [Bs, es]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Hs, [Os, "Cat"],
              [Bs, es]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Hs, [Os, "Smartfren"],
              [Bs, es]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Hs, [Os, "Nothing"],
              [Bs, es]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Hs, [Os, "Archos"],
              [Bs, ns]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Hs, [Os, "Archos"],
              [Bs, es]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Os, Hs, [Bs, ns]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Os, Hs, [Bs, es]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Os, Hs, [Bs, ns]],
            [/(surface duo)/i],
            [Hs, [Os, xs],
              [Bs, ns]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Hs, [Os, "Fairphone"],
              [Bs, es]
            ],
            [/(u304aa)/i],
            [Hs, [Os, "AT&T"],
              [Bs, es]
            ],
            [/\bsie-(\w*)/i],
            [Hs, [Os, "Siemens"],
              [Bs, es]
            ],
            [/\b(rct\w+) b/i],
            [Hs, [Os, "RCA"],
              [Bs, ns]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Hs, [Os, "Dell"],
              [Bs, ns]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Hs, [Os, "Verizon"],
              [Bs, ns]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Hs, [Os, "Barnes & Noble"],
              [Bs, ns]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Hs, [Os, "NuVision"],
              [Bs, ns]
            ],
            [/\b(k88) b/i],
            [Hs, [Os, "ZTE"],
              [Bs, ns]
            ],
            [/\b(nx\d{3}j) b/i],
            [Hs, [Os, "ZTE"],
              [Bs, es]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Hs, [Os, "Swiss"],
              [Bs, es]
            ],
            [/\b(zur\d{3}) b/i],
            [Hs, [Os, "Swiss"],
              [Bs, ns]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Hs, [Os, "Zeki"],
              [Bs, ns]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Os, "Dragon Touch"], Hs, [Bs, ns]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Hs, [Os, "Insignia"],
              [Bs, ns]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Hs, [Os, "NextBook"],
              [Bs, ns]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Os, "Voice"], Hs, [Bs, es]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Os, "LvTel"], Hs, [Bs, es]
            ],
            [/\b(ph-1) /i],
            [Hs, [Os, "Essential"],
              [Bs, es]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Hs, [Os, "Envizen"],
              [Bs, ns]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Hs, [Os, "MachSpeed"],
              [Bs, ns]
            ],
            [/\btu_(1491) b/i],
            [Hs, [Os, "Rotor"],
              [Bs, ns]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Hs, [Os, ms],
              [Bs, ns]
            ],
            [/(sprint) (\w+)/i],
            [Os, Hs, [Bs, es]],
            [/(kin\.[onetw]{3})/i],
            [
              [Hs, /\./g, " "],
              [Os, xs],
              [Bs, es]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Hs, [Os, Ws],
              [Bs, ns]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Hs, [Os, Ws],
              [Bs, es]
            ],
            [/smart-tv.+(samsung)/i],
            [Os, [Bs, Ns]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Hs, /^/, "SmartTV"],
              [Os, zs],
              [Bs, Ns]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Os, ps],
              [Bs, Ns]
            ],
            [/(apple) ?tv/i],
            [Os, [Hs, ks + " TV"],
              [Bs, Ns]
            ],
            [/crkey/i],
            [
              [Hs, ds + "cast"],
              [Os, rs],
              [Bs, Ns]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Hs, [Os, Cs],
              [Bs, Ns]
            ],
            [/(shield \w+ tv)/i],
            [Hs, [Os, ms],
              [Bs, Ns]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Hs, [Os, Ys],
              [Bs, Ns]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Hs, [Os, gs],
              [Bs, Ns]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Hs, [Os, bs],
              [Bs, Ns]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Os, Hs, [Bs, Ns]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Os, fQ],
              [Hs, fQ],
              [Bs, Ns]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Hs, [Bs, Ns]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Bs, Ns]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Os, Hs, [Bs, ys]],
            [/droid.+; (shield)( bui|\))/i],
            [Hs, [Os, ms],
              [Bs, ys]
            ],
            [/(playstation \w+)/i],
            [Hs, [Os, gs],
              [Bs, ys]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Hs, [Os, xs],
              [Bs, ys]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Hs, [Os, zs],
              [Bs, cs]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Os, Hs, [Bs, cs]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Hs, [Os, Es],
              [Bs, cs]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Hs, [Os, ks],
              [Bs, cs]
            ],
            [/(opwwe\d{3})/i],
            [Hs, [Os, is],
              [Bs, cs]
            ],
            [/(moto 360)/i],
            [Hs, [Os, qs],
              [Bs, cs]
            ],
            [/(smartwatch 3)/i],
            [Hs, [Os, gs],
              [Bs, cs]
            ],
            [/(g watch r)/i],
            [Hs, [Os, ps],
              [Bs, cs]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Hs, [Os, Ws],
              [Bs, cs]
            ],
            [/droid.+; (glass) \d/i],
            [Hs, [Os, rs],
              [Bs, cs]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Os, Hs, [Bs, cs]],
            [/; (quest( \d| pro)?)/i],
            [Hs, [Os, Xs],
              [Bs, cs]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Os, [Bs, Gs]],
            [/(aeobc)\b/i],
            [Hs, [Os, Cs],
              [Bs, Gs]
            ],
            [/(homepod).+mac os/i],
            [Hs, [Os, ks],
              [Bs, Gs]
            ],
            [/windows iot/i],
            [
              [Bs, Gs]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Hs, [Bs, es]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Hs, [Bs, ns]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Bs, ns]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Bs, es]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Hs, [Os, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [As, [as, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [as, As],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [As, [as, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [as, As],
            [/ladybird\//i],
            [
              [as, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [As, as]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [as, As],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [as, [As, wQ, DQ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [As, wQ, DQ],
              [as, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [As, /_/g, "."],
              [as, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [as, Ps],
              [As, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [As, as],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [as, /(.+)/, "$1 Touch"], As
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [as, As],
            [/\(bb(10);/i],
            [As, [as, Zs]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [As, [as, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [As, [as, ts + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [As, [as, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [As, [as, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [As, [as, ds + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [as, Rs], As
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [as, As],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [as, "Solaris"], As
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [as, As]
          ]
        },
        lQ = function(ss, Qs) {
          if (typeof ss === Fs && (Qs = ss, ss = Ds), !(this instanceof lQ)) return new lQ(ss, Qs).getResult();
          var fs = typeof ws !== ls && ws.navigator ? ws.navigator : Ds,
            Ts = ss || (fs && fs.userAgent ? fs.userAgent : ""),
            ys = fs && fs.userAgentData ? fs.userAgentData : Ds,
            Ns = Qs ? function(ss, Qs) {
              var fs = {};
              for (var Ts in ss) Qs[Ts] && Qs[Ts].length % 2 === 0 ? fs[Ts] = Qs[Ts].concat(ss[Ts]) : fs[Ts] = ss[Ts];
              return fs
            }(KQ, Qs) : KQ,
            cs = fs && fs.userAgent == Ts;
          return this.getBrowser = function() {
            var ss, Qs = {};
            return Qs[as] = Ds, Qs[As] = Ds, TQ.call(Qs, Ts, Ns.browser), Qs[Us] = typeof(ss = Qs[As]) === vs ? ss.replace(/[^\d\.]/g, "").split(".")[0] : Ds, cs && fs && fs.brave && typeof fs.brave.isBrave == Ks && (Qs[as] = "Brave"), Qs
          }, this.getCPU = function() {
            var ss = {};
            return ss[Ms] = Ds, TQ.call(ss, Ts, Ns.cpu), ss
          }, this.getDevice = function() {
            var ss = {};
            return ss[Os] = Ds, ss[Hs] = Ds, ss[Bs] = Ds, TQ.call(ss, Ts, Ns.device), cs && !ss[Bs] && ys && ys.mobile && (ss[Bs] = es), cs && "Macintosh" == ss[Hs] && fs && typeof fs.standalone !== ls && fs.maxTouchPoints && fs.maxTouchPoints > 2 && (ss[Hs] = "iPad", ss[Bs] = ns), ss
          }, this.tO = function() {
            var ss = {};
            return ss[as] = Ds, ss[As] = Ds, TQ.call(ss, Ts, Ns.engine), ss
          }, this.getOS = function() {
            var ss = {};
            return ss[as] = Ds, ss[As] = Ds, TQ.call(ss, Ts, Ns.os), cs && !ss[as] && ys && ys.platform && "Unknown" != ys.platform && (ss[as] = ys.platform.replace(/chrome os/i, Rs).replace(/macos/i, Ps)), ss
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.tO(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Ts
          }, this.setUA = function(ss) {
            return Ts = typeof ss === vs && ss.length > 500 ? fQ(ss, 500) : ss, this
          }, this.setUA(Ts), this
        };
      lQ.VERSION = "1.0.41", lQ.BROWSER = Ss([as, As, Us]), lQ.CPU = Ss([Ms]), lQ.DEVICE = Ss([Hs, Os, Bs, ys, es, Ns, ns, cs, Gs]), lQ.ENGINE = lQ.OS = Ss([as, As]), typeof Qs !== ls ? (ss.exports && (Qs = ss.exports = lQ), Qs.UAParser = lQ) : fs.amdO ? (Ts = function() {
        return lQ
      }.call(Qs, fs, Qs, ss)) === Ds || (ss.exports = Ts) : typeof ws !== ls && (ws.UAParser = lQ);
      var FQ = typeof ws !== ls && (ws.jQuery || ws.Zepto);
      if (FQ && !FQ.ua) {
        var vQ = new lQ;
        FQ.ua = vQ.getResult(), FQ.ua.get = function() {
          return vQ.getUA()
        }, FQ.ua.set = function(ss) {
          vQ.setUA(ss);
          var Qs = vQ.getResult();
          for (var fs in Qs) FQ.ua[fs] = Qs[fs]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);