export const id = 41;
export const ids = [41];
export const modules = {
  8942: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BaseExtension: () => uG,
      BaseInstrumentation: () => nG,
      BaseTransport: () => uc,
      CSPInstrumentation: () => On,
      ConsoleInstrumentation: () => TG,
      ConsoleTransport: () => Kc,
      EVENT_CLICK: () => mw,
      EVENT_NAVIGATION: () => gw,
      EVENT_ROUTE_CHANGE: () => Ow,
      EVENT_SESSION_EXTEND: () => Fw,
      EVENT_SESSION_RESUME: () => yw,
      EVENT_SESSION_START: () => Dw,
      EVENT_VIEW_CHANGED: () => rw,
      ErrorsInstrumentation: () => SG,
      FetchTransport: () => yc,
      InternalLoggerLevel: () => fw,
      LogLevel: () => mG,
      MAX_SESSION_PERSISTENCE_TIME: () => bs,
      NavigationInstrumentation: () => Yn,
      Observable: () => CG,
      PerformanceInstrumentation: () => Xu,
      PersistentSessionsManager: () => Ww,
      SESSION_EXPIRATION_TIME: () => cs,
      SESSION_INACTIVITY_TIME: () => Es,
      STORAGE_KEY: () => ns,
      SessionInstrumentation: () => EG,
      TransportItemType: () => nc,
      UserActionInstrumentation: () => zn,
      UserActionState: () => Qn,
      VERSION: () => cG,
      ViewInstrumentation: () => RG,
      VolatileSessionsManager: () => Vw,
      WebVitalsInstrumentation: () => hu,
      allLogLevels: () => rG,
      browserMeta: () => dn,
      buildStackFrame: () => JG,
      captureMetas: () => Lc,
      createInternalLogger: () => ec,
      createPromiseBuffer: () => Qc,
      createSession: () => wc,
      deepEqual: () => Cw,
      defaultEventDomain: () => us,
      defaultExceptionType: () => zG,
      defaultGlobalObjectKey: () => Bc,
      defaultInternalLoggerLevel: () => Xw,
      defaultLogLevel: () => gG,
      faro: () => ks,
      genShortID: () => lw,
      getCurrentTimestamp: () => kw,
      getDataFromSafariExtensions: () => xG,
      getIgnoreUrls: () => Xs,
      getInternalFaroFromGlobalObject: () => Ps,
      getStackFramesFromError: () => kG,
      getTransportBody: () => Jc,
      getUrlFromResource: () => ds,
      getWebInstrumentations: () => an,
      globalObject: () => Zs,
      initializeFaro: () => uE,
      internalGlobalObjectKey: () => Us,
      isArray: () => es,
      isBoolean: () => Fs,
      isDomError: () => Vs,
      isDomException: () => Ls,
      isElement: () => vs,
      isElementDefined: () => ps,
      eo: () => Ns,
      isError: () => Rs,
      isErrorDefined: () => ts,
      isErrorEvent: () => Ws,
      isEvent: () => Ss,
      isEventDefined: () => hs,
      isFunction: () => Is,
      isInstanceOf: () => Cs,
      isInt: () => ys,
      isInternalFaroOnGlobalObject: () => qs,
      isMap: () => as,
      isMapDefined: () => Ys,
      isNull: () => gs,
      isNumber: () => Ds,
      isObject: () => Os,
      isPrimitive: () => Ts,
      isRegExp: () => Bs,
      isString: () => rs,
      isSymbol: () => zs,
      isSyntheticEvent: () => fs,
      isThenable: () => Hs,
      isToString: () => ls,
      isTypeof: () => Ms,
      isUndefined: () => ms,
      makeCoreConfig: () => hc,
      noop: () => aw,
      osMeta: () => sc,
      parseStacktrace: () => QG,
      sdkMeta: () => Gc,
      setInternalFaroOnGlobalObject: () => xs,
      transportItemTypeToBodyKey: () => cc,
      unknownString: () => tG,
      userActionDataAttribute: () => Au,
      userActionTimeoutDataAttribute: () => du
    });
    const us = "browser",
      ns = "com.grafana.faro.session",
      cs = 144e5,
      Es = 9e5,
      Ks = 1e3,
      bs = Es,
      os = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: bs
      };
    const Zs = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Gs.g ? Gs.g : "undefined" !== typeof self ? self : void 0;
    const Us = "_faroInternal";

    function Ps() {
      return Zs[Us]
    }

    function xs(ss) {
      ss.config.isolate ? ss.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ss.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Zs, Us, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ss
      }))
    }

    function qs() {
      return Us in Zs
    }
    let ks = {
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

    function Qs(ss, ws, Gs, us, ns, cs, Es) {
      return ws.debug("Initializing Faro"), ks = {
          api: cs,
          config: Gs,
          instrumentations: Es,
          internalLogger: ws,
          metas: us,
          pause: ns.pause,
          transports: ns,
          unpatchedConsole: ss,
          unpause: ns.unpause
        }, xs(ks),
        function(ss) {
          if (ss.config.preventGlobalExposure) ss.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ss.internalLogger.debug(`Registering public faro reference in the global scope using "${ss.config.globalObjectKey}" key`), ss.config.globalObjectKey in Zs) return void ss.internalLogger.warn(`Skipping global registration due to key "${ss.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Zs, ss.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ss
            })
          }
        }(ks), ks
    }

    function Ms(ss, ws) {
      return typeof ss === ws
    }

    function ls(ss, ws) {
      return Object.prototype.toString.call(ss) === `[object ${ws}]`
    }

    function Cs(ss, ws) {
      try {
        return ss instanceof ws
      } catch (Gs) {
        return !1
      }
    }
    const ms = ss => Ms(ss, "undefined"),
      gs = ss => Ms(ss, "null"),
      rs = ss => Ms(ss, "string"),
      Ds = ss => Ms(ss, "number") && !isNaN(ss) || Ms(ss, "bigint"),
      ys = ss => Ds(ss) && Number.isInteger(ss),
      Fs = ss => Ms(ss, "boolean"),
      zs = ss => Ms(ss, "symbol"),
      Os = ss => !gs(ss) && Ms(ss, "object"),
      Is = ss => Ms(ss, "function"),
      es = ss => ls(ss, "Array"),
      Bs = ss => ls(ss, "RegExp"),
      Hs = ss => Is(null === ss || void 0 === ss ? void 0 : ss.then),
      Ts = ss => !Os(ss) && !Is(ss),
      hs = "undefined" !== typeof Event,
      Ss = ss => hs && Cs(ss, Event),
      ts = "undefined" !== typeof Error,
      Rs = ss => ts && Cs(ss, Error),
      Ws = ss => ls(ss, "ErrorEvent"),
      Vs = ss => ls(ss, "DOMError"),
      Ls = ss => ls(ss, "DOMException"),
      ps = "undefined" !== typeof Element,
      vs = ss => ps && Cs(ss, Element),
      Ys = "undefined" !== typeof Map,
      as = ss => Ys && Cs(ss, Map),
      fs = ss => Os(ss) && "nativeEvent" in ss && "preventDefault" in ss && "stopPropagation" in ss;

    function Ns(ss) {
      return null == ss || (es(ss) || rs(ss) ? 0 === ss.length : !!Os(ss) && 0 === Object.keys(ss).length)
    }

    function Xs() {
      return ks.transports.transports.flatMap((ss => ss.getIgnoreUrls()))
    }

    function As() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Xs().some((ws => ss && null != ss.match(ws)))
    }

    function ds(ss) {
      return rs(ss) ? ss : ss instanceof URL ? ss.href : !Ns(ss) && Is(null === ss || void 0 === ss ? void 0 : ss.toString) ? ss.toString() : void 0
    }
    const is = "sessionStorage",
      sw = "localStorage";

    function ww(ss) {
      try {
        let ws;
        ws = window[ss];
        const Gs = "__faro_storage_test__";
        return ws.setItem(Gs, Gs), ws.removeItem(Gs), !0
      } catch (Gs) {
        var ws;
        return null === (ws = ks.internalLogger) || void 0 === ws || ws.info(`Web storage of type ${ss} is not available. Reason: ${Gs}`), !1
      }
    }

    function Gw(ss, ws) {
      return Kw(ws) ? window[ws].getItem(ss) : null
    }

    function uw(ss, ws, Gs) {
      if (Kw(Gs)) try {
        window[Gs].setItem(ss, ws)
      } catch (us) {}
    }

    function nw(ss, ws) {
      Kw(ws) && window[ws].removeItem(ss)
    }
    const Ew = ww(sw),
      Jw = ww(is);

    function Kw(ss) {
      return ss === sw ? Ew : ss === is && Jw
    }

    function jw(ss) {
      return jw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, jw(ss)
    }

    function bw(ss) {
      var ws = function(ss, ws) {
        if ("object" != jw(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != jw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == jw(ws) ? ws : ws + ""
    }

    function ow(ss, ws, Gs) {
      return (ws = bw(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function Zw(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function Uw(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? Zw(Object(Gs), !0).forEach((function(ws) {
          ow(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Zw(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }

    function Pw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks;
      var ws, Gs, us;
      const ns = ss.config.sessionTracking,
        cs = null !== (ws = null !== (Gs = null === ns || void 0 === ns || null === (us = ns.sampler) || void 0 === us ? void 0 : us.call(ns, {
          metas: ss.metas.value
        })) && void 0 !== Gs ? Gs : null === ns || void 0 === ns ? void 0 : ns.samplingRate) && void 0 !== ws ? ws : 1,
        Es = "number" === typeof cs ? function(ss) {
          return Math.min(1, Math.max(0, ss))
        }(cs) : 0;
      if (!(Es > 0)) return !1;
      if (1 === Es) return !0;
      try {
        const ss = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ss || void 0 === ss ? void 0 : ss.getRandomValues)) {
          const ws = new Uint32Array(1);
          return ss.getRandomValues(ws), ws[0] / Math.pow(2, 32) < Es
        }
      } catch (Ks) {}
      return Math.random() < Es
    }

    function xw() {
      return Date.now()
    }

    function qw() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function kw() {
      return (new Date).toISOString()
    }

    function Qw(ss) {
      return new Date(ss).toISOString()
    }
    const Mw = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function lw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ws = new Uint32Array(ss),
        Gs = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Gs || void 0 === Gs ? void 0 : Gs.getRandomValues) Gs.getRandomValues(ws);
      else
        for (let ns = 0; ns < ss; ns++) ws[ns] = Math.floor(4294967296 * Math.random());
      let us = "";
      for (let ns = 0; ns < ss; ns++) us += Mw[ws[ns] % 59];
      return us
    }

    function Cw(ss, ws) {
      if (ss === ws) return !0;
      if (Ms(ss, "number") && isNaN(ss)) return Ms(ws, "number") && isNaN(ws);
      const Gs = es(ss),
        us = es(ws);
      if (Gs !== us) return !1;
      if (Gs && us) {
        const Gs = ss.length;
        if (Gs !== ws.length) return !1;
        for (let us = Gs; 0 !== us--;)
          if (!Cw(ss[us], ws[us])) return !1;
        return !0
      }
      const ns = Os(ss),
        cs = Os(ws);
      if (ns !== cs) return !1;
      if (ss && ws && ns && cs) {
        const Gs = Object.keys(ss),
          us = Object.keys(ws);
        if (Gs.length !== us.length) return !1;
        for (let ss of Gs)
          if (!us.includes(ss)) return !1;
        for (let ns of Gs)
          if (!Cw(ss[ns], ws[ns])) return !1;
        return !0
      }
      return !1
    }
    const mw = "click",
      gw = "navigation",
      rw = "view_changed",
      Dw = "session_start",
      yw = "session_resume",
      Fw = "session_extend",
      zw = "service_name_override",
      Ow = "route_change";

    function Iw() {
      let {
        sessionId: ss,
        started: ws,
        lastActivity: Gs,
        isSampled: us = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, ns = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks;
      var cs;
      const Es = xw(),
        Ks = null === (cs = ns.config) || void 0 === cs || null === (cs = cs.sessionTracking) || void 0 === cs ? void 0 : cs.generateSessionId;
      return null == ss && (ss = "function" === typeof Ks ? Ks() : lw()), {
        sessionId: ss,
        lastActivity: null !== Gs && void 0 !== Gs ? Gs : Es,
        started: null !== ws && void 0 !== ws ? ws : Es,
        isSampled: us
      }
    }

    function ew(ss) {
      if (null == ss) return !1;
      const ws = xw();
      return ws - ss.started < 144e5 && ws - ss.lastActivity < Es
    }

    function Bw(ss) {
      let {
        fetchUserSession: ws,
        storeUserSession: Gs,
        adoptSession: us,
        updateInterval: ns = 0
      } = ss, Ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks, bs = 0;
      return function() {
        let {
          forceSessionExtend: ss = !1,
          refreshActivity: os = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Zs, Us;
        if (!ws || !Gs) return;
        const Ps = xw();
        if (!ss && Ps < bs && bs - Ps <= ns) return;
        const xs = Ks.config.sessionTracking,
          qs = null === xs || void 0 === xs ? void 0 : xs.persistent;
        if (qs && !Ew || !qs && !Jw) return;
        const ks = ws();
        if (bs = Math.min(Ps + ns, (null !== (Zs = null === ks || void 0 === ks ? void 0 : ks.started) && void 0 !== Zs ? Zs : Ps) + cs, (null !== (Us = null === ks || void 0 === ks ? void 0 : ks.lastActivity) && void 0 !== Us ? Us : Ps) + Es), !1 === ss && ew(ks)) {
          var Qs;
          os && Gs(Uw(Uw({}, ks), {}, {
            lastActivity: Ps
          }));
          const ss = null === (Qs = Ks.metas.value.session) || void 0 === Qs ? void 0 : Qs.id;
          null != us && null != ks.sessionMeta && ks.sessionId !== ss && us(ks.sessionMeta)
        } else {
          var Ms, ls, Cs;
          let ss = Tw(Iw({
            isSampled: Pw(Ks)
          }, Ks), ks, Ks);
          bs = Ps + ns, Gs(ss), null === (Ms = Ks.api) || void 0 === Ms || Ms.setSession(ss.sessionMeta), null === xs || void 0 === xs || null === (ls = xs.onSessionChange) || void 0 === ls || ls.call(xs, null !== (Cs = null === ks || void 0 === ks ? void 0 : ks.sessionMeta) && void 0 !== Cs ? Cs : null, ss.sessionMeta)
        }
      }
    }

    function Hw(ss) {
      let ws, {
          fetchUserSession: Gs,
          storeUserSession: us,
          updateInterval: ns = 0
        } = ss,
        cs = 0;
      return ss => {
        const Es = xw();
        if (ss === ws && Es < cs && cs - Es <= ns) return;
        ws = ss, cs = Es + ns;
        const Ks = Gs();
        (null === Ks || void 0 === Ks ? void 0 : Ks.sessionId) === ss && ew(Ks) && us(Uw(Uw({}, Ks), {}, {
          lastActivity: Es
        }))
      }
    }

    function Tw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
      var us, ns, cs, Es, Ks, bs;
      const os = Uw(Uw({}, ss), {}, {
          sessionMeta: {
            id: ss.sessionId,
            attributes: Sw(Uw(Uw(Uw({}, null === (us = Gs.config.sessionTracking) || void 0 === us || null === (us = us.session) || void 0 === us ? void 0 : us.attributes), null !== (ns = null === (cs = Gs.metas.value.session) || void 0 === cs ? void 0 : cs.attributes) && void 0 !== ns ? ns : {}), {}, {
              isSampled: ss.isSampled.toString()
            }))
          }
        }),
        Zs = null !== (Es = null === (Ks = Gs.metas.value.session) || void 0 === Ks ? void 0 : Ks.overrides) && void 0 !== Es ? Es : null === ws || void 0 === ws || null === (bs = ws.sessionMeta) || void 0 === bs ? void 0 : bs.overrides;
      Ns(Zs) || (os.sessionMeta.overrides = Zs);
      const Us = null === ws || void 0 === ws ? void 0 : ws.sessionId;
      return null != Us && (os.sessionMeta.attributes.previousSession = Us), os
    }

    function hw(ss) {
      let {
        fetchUserSession: ws,
        storeUserSession: Gs
      } = ss, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks, ns = !1;
      return function(ss) {
        if (ns) return;
        const cs = ss.session,
          Es = ws();
        let Ks = null === cs || void 0 === cs ? void 0 : cs.id;
        const bs = null === cs || void 0 === cs ? void 0 : cs.attributes,
          os = null === cs || void 0 === cs ? void 0 : cs.overrides,
          Zs = null === Es || void 0 === Es ? void 0 : Es.sessionMeta,
          Us = null === Zs || void 0 === Zs ? void 0 : Zs.overrides,
          Ps = !!os && !Cw(os, Us),
          xs = !!bs && !Cw(bs, null === Zs || void 0 === Zs ? void 0 : Zs.attributes);
        if (cs && Ks !== (null === Es || void 0 === Es ? void 0 : Es.sessionId) || xs || Ps) {
          var qs, ks;
          const ss = null != Es && Ks === Es.sessionId,
            ws = Tw(ss ? Es : Iw({
              sessionId: Ks,
              isSampled: Pw(us)
            }, us), Es, us),
            cs = null === Es || void 0 === Es || null === (qs = Es.sessionMeta) || void 0 === qs || null === (qs = qs.attributes) || void 0 === qs ? void 0 : qs.previousSession;
          ss && null != cs && cs !== ws.sessionId && (ws.sessionMeta.attributes.previousSession = cs), (null === (ks = ws.sessionMeta.attributes) || void 0 === ks ? void 0 : ks.previousSession) === ws.sessionId && delete ws.sessionMeta.attributes.previousSession, Gs(ws),
            function(ss, ws) {
              let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var ns, cs, Es;
              if (!ws) return;
              const Ks = Gs.serviceName,
                bs = null !== (ns = null !== (cs = us.serviceName) && void 0 !== cs ? cs : null === (Es = ss.metas.value.app) || void 0 === Es ? void 0 : Es.name) && void 0 !== ns ? ns : "";
              Ks && Ks !== bs && ss.api.pushEvent(zw, {
                serviceName: Ks,
                previousServiceName: bs
              })
            }(us, Ps, os, Us), ns = !0;
          try {
            us.api.setSession(ws.sessionMeta)
          } finally {
            ns = !1
          }
        }
      }
    }

    function Sw(ss) {
      const ws = {};
      for (const Gs of Object.keys(ss)) {
        const us = ss[Gs];
        void 0 !== us && (ws[Gs] = us)
      }
      return ws
    }

    function tw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ss && void 0 !== ss ? ss : {}, function() {
        const ss = new WeakSet;
        return function(ws, Gs) {
          if (Os(Gs) && null !== Gs) {
            if (ss.has(Gs)) return null;
            ss.add(Gs)
          }
          return Gs
        }
      }())
    }

    function Rw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ws = {};
      for (const [Gs, us] of Object.entries(ss)) ws[Gs] = Os(us) && null !== us ? tw(us) : String(us);
      return ws
    }
    var Ww = class ss {
      constructor() {
        var ws = this;
        let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks;
        this.context = Gs, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ss => {
          this.adopting = !0;
          try {
            var ws;
            null === (ws = this.context.api) || void 0 === ws || ws.setSession(ss)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ws.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = Hw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Ks
        }), this.updateUserSession = Bw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Ks
        }, Gs), this.init()
      }
      static removeUserSession() {
        nw(ns, ss.storageTypeLocal)
      }
      static storeUserSession(ws) {
        uw(ns, tw(ws), ss.storageTypeLocal)
      }
      static fetchUserSession() {
        const ws = Gw(ns, ss.storageTypeLocal);
        return ws ? JSON.parse(ws) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const ws = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            ws && this.recordActivity(ws)
          }
        })), this.context.metas.addListener(hw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    Ww.storageTypeLocal = sw;
    var Vw = class ss {
      constructor() {
        var ws = this;
        let Gs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks;
        this.context = Gs, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ss = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ws.updateUserSession({
            refreshActivity: ss
          })
        }, this.recordActivity = Hw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Ks
        }), this.updateUserSession = Bw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession,
          updateInterval: Ks
        }, Gs), this.init()
      }
      static removeUserSession() {
        nw(ns, ss.storageTypeSession)
      }
      static storeUserSession(ws) {
        uw(ns, tw(ws), ss.storageTypeSession)
      }
      static fetchUserSession() {
        const ws = Gw(ns, ss.storageTypeSession);
        return ws ? JSON.parse(ws) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ss;
            this.updateSession({
              refreshActivity: !1
            });
            const ws = null === (ss = this.context.api) || void 0 === ss || null === (ss = ss.getSession()) || void 0 === ss ? void 0 : ss.id;
            ws && this.recordActivity(ws)
          }
        })), this.context.metas.addListener(hw({
          fetchUserSession: ss.fetchUserSession,
          storeUserSession: ss.storeUserSession
        }, this.context))
      }
    };
    Vw.storageTypeSession = is;
    const Lw = new WeakMap;

    function pw(ss) {
      let ws = Lw.get(ss);
      if (!ws) {
        let Gs = [],
          us = [];
        ws = {
          addSessionUpdateListener: ss => {
            Gs.push(ss)
          },
          removeSessionUpdateListener: ss => {
            Gs = Gs.filter((ws => ws !== ss))
          },
          notifySessionUpdate: ss => {
            Gs.forEach((ws => ws(ss)))
          },
          shouldCapture: () => us.every((ss => ss())),
          addCaptureFilter: ss => {
            us.push(ss)
          },
          removeCaptureFilter: ss => {
            us = us.filter((ws => ws !== ss))
          }
        }, Lw.set(ss, ws)
      }
      return ws
    }
    var vw = class {
      constructor(ss, ws, Gs) {
        this.metas = ss, this.transports = ws, this.onActivate = Gs, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ss => {
          var ws, Gs, us;
          const ns = this.pending;
          var cs, Es;
          if ("overrides" === ss.type) return void(this.pending = {
            reset: null !== (cs = null === ns || void 0 === ns ? void 0 : ns.reset) && void 0 !== cs && cs,
            inheritOverrides: null === (Es = null === ns || void 0 === ns ? void 0 : ns.inheritOverrides) || void 0 === Es || Es,
            session: Uw(Uw({}, null === ns || void 0 === ns ? void 0 : ns.session), {}, {
              overrides: Uw(Uw({}, null === ns || void 0 === ns ? void 0 : ns.session.overrides), ss.overrides)
            })
          });
          const Ks = ss.session,
            bs = Ns(Ks) || null != Ks && "id" in Ks && !Ks.id,
            os = null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.overrides) && void 0 !== ws ? ws : null === ns || void 0 === ns ? void 0 : ns.session.overrides;
          this.pending = {
            reset: bs || !(null === Ks || void 0 === Ks ? void 0 : Ks.id) && null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.reset) && void 0 !== Gs && Gs,
            inheritOverrides: !(!ss.overrides && void 0 !== (null === Ks || void 0 === Ks ? void 0 : Ks.overrides)) && (null === (us = null === ns || void 0 === ns ? void 0 : ns.inheritOverrides) || void 0 === us || us),
            session: {
              id: null === Ks || void 0 === Ks ? void 0 : Ks.id,
              attributes: (null === Ks || void 0 === Ks ? void 0 : Ks.attributes) && Uw({}, Ks.attributes),
              overrides: ss.overrides ? Uw(Uw({}, null === ns || void 0 === ns ? void 0 : ns.session.overrides), ss.overrides) : os && Uw({}, os)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ss, ws;
        this.waiting = !0, pw(this.metas).addSessionUpdateListener(this.recordUpdate), pw(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ss = (ws = this.metas).addCaptureListener) || void 0 === ss || ss.call(ws, this.activate), this.activate()
      }
      destroy() {
        var ss, ws;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), pw(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ss = (ws = this.metas).removeCaptureListener) || void 0 === ss || ss.call(ws, this.activate), pw(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Yw(ss) {
      return (null === ss || void 0 === ss ? void 0 : ss.persistent) ? Ww : Vw
    }

    function aw() {}
    let fw = function(ss) {
      return ss[ss.OFF = 0] = "OFF", ss[ss.ERROR = 1] = "ERROR", ss[ss.WARN = 2] = "WARN", ss[ss.INFO = 3] = "INFO", ss[ss.VERBOSE = 4] = "VERBOSE", ss
    }({});
    const Nw = {
        debug: aw,
        error: aw,
        info: aw,
        prefix: "Faro",
        warn: aw
      },
      Xw = 1;

    function Aw(ss) {
      return Aw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
        return typeof ss
      } : function(ss) {
        return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
      }, Aw(ss)
    }

    function dw(ss) {
      var ws = function(ss, ws) {
        if ("object" != Aw(ss) || !ss) return ss;
        var Gs = ss[Symbol.toPrimitive];
        if (void 0 !== Gs) {
          var us = Gs.call(ss, ws || "default");
          if ("object" != Aw(us)) return us;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ws ? String : Number)(ss)
      }(ss, "string");
      return "symbol" == Aw(ws) ? ws : ws + ""
    }

    function iw(ss, ws, Gs) {
      return (ws = dw(ws)) in ss ? Object.defineProperty(ss, ws, {
        value: Gs,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ss[ws] = Gs, ss
    }

    function sG(ss, ws) {
      var Gs = Object.keys(ss);
      if (Object.getOwnPropertySymbols) {
        var us = Object.getOwnPropertySymbols(ss);
        ws && (us = us.filter((function(ws) {
          return Object.getOwnPropertyDescriptor(ss, ws).enumerable
        }))), Gs.push.apply(Gs, us)
      }
      return Gs
    }

    function wG(ss) {
      for (var ws = 1; ws < arguments.length; ws++) {
        var Gs = null != arguments[ws] ? arguments[ws] : {};
        ws % 2 ? sG(Object(Gs), !0).forEach((function(ws) {
          iw(ss, ws, Gs[ws])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : sG(Object(Gs)).forEach((function(ws) {
          Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
        }))
      }
      return ss
    }
    const GG = wG({}, console);
    var uG = class {
        constructor() {
          this.unpatchedConsole = GG, this.internalLogger = Nw, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.internalLogger.debug(`${this.name}\n`, ...ws)
        }
        logInfo() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.internalLogger.info(`${this.name}\n`, ...ws)
        }
        logWarn() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.internalLogger.warn(`${this.name}\n`, ...ws)
        }
        logError() {
          for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
          this.internalLogger.error(`${this.name}\n`, ...ws)
        }
      },
      nG = class extends uG {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const cG = "2.12.1";
    var EG = class extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = cG, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ss) {
        var ws;
        const Gs = ss.session;
        if (Gs && Gs.id !== (null === (ws = this.notifiedSession) || void 0 === ws ? void 0 : ws.id)) {
          var us;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Gs);
          if (this.notifiedSession && this.notifiedSession.id === (null === (us = Gs.attributes) || void 0 === us ? void 0 : us.previousSession)) return this.api.pushEvent(Fw, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Gs);
          this.notifiedSession = Gs, this.api.pushEvent(Dw, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ss, ws, Gs) {
        const us = null === Gs || void 0 === Gs ? void 0 : Gs.session;
        let ns, cs, Es = ss.fetchUserSession();
        if (ws.persistent && ws.maxSessionPersistenceTime && Es) {
          const ss = xw();
          Es.lastActivity < ss - ws.maxSessionPersistenceTime && (Ww.removeUserSession(), Es = null)
        }
        const Ks = ew(Es);
        if ((null === Gs || void 0 === Gs ? void 0 : Gs.reset) || !Ks || (null === us || void 0 === us ? void 0 : us.id) && us.id !== (null === Es || void 0 === Es ? void 0 : Es.sessionId)) {
          var bs, os, Zs, Us, Ps, xs;
          cs = Iw({
            sessionId: (null === Gs || void 0 === Gs ? void 0 : Gs.reset) ? void 0 : null !== (bs = null === us || void 0 === us ? void 0 : us.id) && void 0 !== bs ? bs : null === (os = ws.session) || void 0 === os ? void 0 : os.id,
            isSampled: Pw(this)
          }, this);
          const ss = cs.sessionId,
            qs = Gs && Ks ? null === Es || void 0 === Es || null === (Zs = Es.sessionMeta) || void 0 === Zs ? void 0 : Zs.overrides : void 0,
            ks = qs ? Uw(Uw({}, null === (Us = ws.session) || void 0 === Us ? void 0 : Us.overrides), qs) : null === (Ps = ws.session) || void 0 === Ps ? void 0 : Ps.overrides;
          cs.sessionMeta = Uw({
            id: ss,
            attributes: Uw({
              isSampled: cs.isSampled.toString()
            }, null === (xs = ws.session) || void 0 === xs ? void 0 : xs.attributes)
          }, ks ? {
            overrides: ks
          } : {}), ns = Dw
        } else {
          var qs, ks;
          const ss = null === Es || void 0 === Es ? void 0 : Es.sessionId;
          cs = Iw({
            sessionId: ss,
            isSampled: Es.isSampled || !1,
            started: null === Es || void 0 === Es ? void 0 : Es.started
          }, this);
          const Gs = null === Es || void 0 === Es ? void 0 : Es.sessionMeta,
            us = Uw(Uw({}, null === (qs = ws.session) || void 0 === qs ? void 0 : qs.overrides), null === Gs || void 0 === Gs ? void 0 : Gs.overrides);
          cs.sessionMeta = Uw(Uw({}, ws.session), {}, {
            id: ss,
            attributes: Uw(Uw(Uw({}, null === (ks = ws.session) || void 0 === ks ? void 0 : ks.attributes), null === Gs || void 0 === Gs ? void 0 : Gs.attributes), {}, {
              isSampled: cs.isSampled.toString()
            }),
            overrides: us
          }), ns = yw
        }
        var Qs;
        if (us && (cs.sessionMeta = Uw(Uw({}, cs.sessionMeta), {}, {
            attributes: Uw(Uw(Uw({}, null === (Qs = cs.sessionMeta) || void 0 === Qs ? void 0 : Qs.attributes), us.attributes), {}, {
              isSampled: cs.isSampled.toString()
            })
          }), us.overrides)) {
          const ss = (null === Gs || void 0 === Gs ? void 0 : Gs.inheritOverrides) ? Uw(Uw({}, cs.sessionMeta.overrides), us.overrides) : us.overrides;
          Object.keys(ss).length > 0 ? cs.sessionMeta.overrides = ss : delete cs.sessionMeta.overrides
        }
        return {
          initialSession: cs,
          lifecycleType: ns
        }
      }
      registerBeforeSendHook(ss) {
        var ws;
        this.beforeSendHook = ws => {
          var Gs, us;
          const ns = null === (Gs = ws.meta.session) || void 0 === Gs ? void 0 : Gs.id;
          ns && !this.transports.isPaused() && ss(ns);
          const cs = null === (us = ws.meta.session) || void 0 === us ? void 0 : us.attributes;
          if (cs && "true" === (null === cs || void 0 === cs ? void 0 : cs.isSampled)) {
            var Es;
            let ss = JSON.parse(JSON.stringify(ws));
            const Gs = null === (Es = ss.meta.session) || void 0 === Es ? void 0 : Es.attributes;
            var Ks;
            if (null === Gs || void 0 === Gs || delete Gs.isSampled, 0 === Object.keys(null !== Gs && void 0 !== Gs ? Gs : {}).length) null === (Ks = ss.meta.session) || void 0 === Ks || delete Ks.attributes;
            return ss
          }
          return null
        }, null === (ws = this.transports) || void 0 === ws || ws.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ss;
        this.logDebug("init session instrumentation");
        const ws = document.prerendering;
        var Gs;
        if ((null === (ss = this.config.sessionTracking) || void 0 === ss ? void 0 : ss.enabled) && (ws || this.prerenderSession)) return null !== (Gs = this.prerenderSession) && void 0 !== Gs || (this.prerenderSession = new vw(this.metas, this.transports, (ss => {
          this.prerenderSession = void 0, this.initializeSession(ss)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ss) {
        const ws = this.config.sessionTracking;
        if (null === ws || void 0 === ws ? void 0 : ws.enabled) {
          var Gs, us;
          const ns = Yw(ws),
            cs = new ns(this);
          this.isAdoptingSession = cs.isAdopting, this.registerBeforeSendHook(cs.recordActivity);
          const {
            initialSession: Es,
            lifecycleType: Ks
          } = this.createInitialSession(ns, ws, ss);
          ns.storeUserSession(Es);
          const bs = Es.sessionMeta;
          this.notifiedSession = bs, this.api.setSession(bs), this.captureListener = () => {
            this.transports.isPaused() || cs.updateSession({
              refreshActivity: !1
            })
          }, null === (Gs = (us = this.metas).addCaptureListener) || void 0 === Gs || Gs.call(us, this.captureListener), Ks === Dw && this.api.pushEvent(Dw, {}, void 0, {
            skipDedupe: !0
          }), Ks === yw && this.api.pushEvent(yw, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ss, ws, Gs;
        (null === (ss = this.prerenderSession) || void 0 === ss || ss.destroy(), this.captureListener) && (null === (ws = (Gs = this.metas).removeCaptureListener) || void 0 === ws || ws.call(Gs, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function JG(ss, ws, Gs, us) {
      const ns = {
        filename: ss || document.location.href,
        function: ws || "?"
      };
      return void 0 !== Gs && (ns.lineno = Gs), void 0 !== us && (ns.colno = us), ns
    }
    const KG = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      jG = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      bG = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      oG = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ZG = "safari-extension",
      UG = "safari-web-extension",
      PG = /Minified React error #\d+;/i;

    function xG(ss, ws) {
      const Gs = null === ss || void 0 === ss ? void 0 : ss.includes(ZG),
        us = !Gs && (null === ss || void 0 === ss ? void 0 : ss.includes("safari-web-extension"));
      return Gs || us ? [(null === ss || void 0 === ss ? void 0 : ss.includes("@")) ? ss.split("@")[0] : ss, Gs ? `${ZG}:${ws}` : `${UG}:${ws}`] : [ss, ws]
    }
    const qG = 1024;

    function kG(ss) {
      let ws = [];
      ss.stacktrace ? ws = ss.stacktrace.split("\n").filter(((ss, ws) => ws % 2 === 0)) : ss.stack && (ws = ss.stack.split("\n"));
      const Gs = ws.reduce(((ws, Gs, us) => {
        if (Gs.length > qG) return ws;
        let ns, cs, Es, Ks, bs;
        if (ns = KG.exec(Gs)) {
          if (cs = ns[1], Es = ns[2], Ks = ns[3], bs = ns[4], null === Es || void 0 === Es ? void 0 : Es.startsWith("eval")) {
            const ss = jG.exec(Es);
            ss && (Es = ss[1], Ks = ss[2], bs = ss[3])
          }
          Es = (null === Es || void 0 === Es ? void 0 : Es.startsWith("address at ")) ? Es.substring(11) : Es, [cs, Es] = xG(cs, Es)
        } else if (ns = bG.exec(Gs)) {
          if (cs = ns[1], Es = ns[3], Ks = ns[4], bs = ns[5], Es && Es.includes(" > eval")) {
            const ss = oG.exec(Es);
            ss && (cs = cs || "eval", Es = ss[1], Ks = ss[2])
          } else 0 === us && !bs && Ds(ss.columnNumber) && (bs = String(ss.columnNumber + 1));
          [cs, Es] = xG(cs, Es)
        }
        return (Es || cs) && ws.push(JG(Es, cs, Ks ? Number(Ks) : void 0, bs ? Number(bs) : void 0)), ws
      }), []);
      return PG.test(ss.message) ? Gs.slice(1) : Gs
    }

    function QG(ss) {
      return {
        frames: kG(ss)
      }
    }
    const MG = "http-request-start",
      lG = "http-request-end";
    var CG = class ss {
      constructor() {
        this.subscribers = []
      }
      subscribe(ss) {
        return this.subscribers.push(ss), {
          unsubscribe: () => this.unsubscribe(ss)
        }
      }
      unsubscribe(ss) {
        this.subscribers = this.subscribers.filter((ws => ws !== ss))
      }
      notify(ss) {
        this.subscribers.forEach((ws => ws(ss)))
      }
      first() {
        const ws = new ss,
          Gs = ss => {
            ws.notify(ss), us.unsubscribe()
          },
          us = this.subscribe(Gs),
          ns = ws.unsubscribe.bind(ws);
        return this.withUnsubscribeOverride(ws, ns, Gs)
      }
      takeWhile(ws) {
        const Gs = new ss,
          us = ss => {
            ws(ss) ? Gs.notify(ss) : Gs.unsubscribe(us)
          };
        this.subscribe(us);
        const ns = Gs.unsubscribe.bind(Gs);
        return this.withUnsubscribeOverride(Gs, ns, us)
      }
      filter(ws) {
        const Gs = new ss,
          us = ss => {
            ws(ss) && Gs.notify(ss)
          };
        this.subscribe(us);
        const ns = Gs.unsubscribe.bind(Gs);
        return this.withUnsubscribeOverride(Gs, ns, us)
      }
      merge() {
        const ws = new ss,
          Gs = [];
        for (var us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
        ns.forEach((ss => {
          const us = ss.subscribe((ss => {
            ws.notify(ss)
          }));
          Gs.push(us)
        }));
        const Es = ws.unsubscribeAll.bind(ws);
        return ws.unsubscribe = () => {
          Gs.forEach((ss => ss.unsubscribe())), Es()
        }, ws
      }
      withUnsubscribeOverride(ss, ws, Gs) {
        return ss.unsubscribe = ss => {
          ws(ss), this.unsubscribe(Gs)
        }, ss
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let mG = function(ss) {
      return ss.TRACE = "trace", ss.DEBUG = "debug", ss.INFO = "info", ss.LOG = "log", ss.WARN = "warn", ss.ERROR = "error", ss
    }({});
    const gG = "log",
      rG = ["trace", "debug", "info", "log", "warn", "error"];
    let DG, yG = !1;
    const FG = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      zG = "Error",
      OG = ss => ss.map((ss => Os(ss) ? tw(ss) : String(ss))).join(" ");

    function IG(ss) {
      let ws, Gs, us, ns, cs = [];
      if (Ws(ss) && ss.error) ws = ss.error.message, Gs = ss.error.name, cs = kG(ss.error);
      else if ((us = Vs(ss)) || Ls(ss)) {
        const {
          name: ns,
          message: cs
        } = ss;
        Gs = null !== ns && void 0 !== ns ? ns : us ? "DOMError" : "DOMException", ws = cs ? `${Gs}: ${cs}` : Gs
      } else Rs(ss) ? (Gs = ss.name, ws = ss.message, cs = kG(ss)) : (Os(ss) || (ns = Ss(ss))) && (Gs = ns ? ss.constructor.name : void 0, ws = `Non-Error exception captured with keys: ${Object.keys(ss)}`);
      return [ws, Gs, cs]
    }

    function eG(ss) {
      const [ws, Gs, us, ns, cs] = ss;
      let Es, Ks, bs = [];
      const os = rs(ws),
        Zs = JG(Gs, "?", us, ns);
      return cs || !os ? ([Es, Ks, bs] = IG(null !== cs && void 0 !== cs ? cs : ws), 0 === bs.length && (bs = [Zs])) : os && ([Es, Ks] = function(ss) {
        var ws, Gs;
        const us = ss.match(FG),
          ns = null !== (ws = null === us || void 0 === us ? void 0 : us[1]) && void 0 !== ws ? ws : zG;
        return [null !== (Gs = null === us || void 0 === us ? void 0 : us[2]) && void 0 !== Gs ? Gs : ss, ns]
      }(ws), bs = [Zs]), {
        value: Es,
        type: Ks,
        stackFrames: bs
      }
    }

    function BG(ss, ws) {
      return Rs(ss[0]) ? eG(ss) : {
        value: ws(ss)
      }
    }
    const HG = ss => ss.map((ss => {
      try {
        return String(ss)
      } catch (ws) {
        return ""
      }
    })).join(" ");
    var TG = class ss extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = cG, this.errorSerializer = HG
      }
      initialize() {
        var ws, Gs;
        const us = this.config.consoleInstrumentation,
          ns = (null === us || void 0 === us ? void 0 : us.serializeErrors) || !!(null === us || void 0 === us ? void 0 : us.errorSerializer);
        this.errorSerializer = ns ? null !== (ws = null === us || void 0 === us ? void 0 : us.errorSerializer) && void 0 !== ws ? ws : OG : HG;
        const cs = null !== (Gs = null === us || void 0 === us ? void 0 : us.disabledLevels) && void 0 !== Gs ? Gs : ss.defaultDisabledLevels,
          Es = function(ss) {
            if (DG || (DG = new CG), !yG) {
              const ws = null !== ss && void 0 !== ss ? ss : GG;
              rG.forEach((ss => {
                console[ss] = function() {
                  for (var Gs, us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
                  DG.notify({
                    type: "console",
                    level: ss,
                    args: ns
                  }), null === (Gs = ws[ss]) || void 0 === Gs || Gs.apply(console, ns)
                }
              })), yG = !0
            }
            return DG
          }(this.unpatchedConsole);
        this.subscription = Es.subscribe((ws => {
          let {
            level: Gs,
            args: ns
          } = ws;
          if (!cs.includes(Gs)) try {
            if (Gs !== mG.ERROR || (null === us || void 0 === us ? void 0 : us.consoleErrorAsLog))
              if (Gs === mG.ERROR && (null === us || void 0 === us ? void 0 : us.consoleErrorAsLog)) {
                const {
                  value: ws,
                  type: us,
                  stackFrames: cs
                } = BG(ns, this.errorSerializer);
                this.api.pushLog(ws ? [ss.consoleErrorPrefix + ws] : ns, {
                  level: Gs,
                  context: {
                    value: null !== ws && void 0 !== ws ? ws : "",
                    type: null !== us && void 0 !== us ? us : "",
                    stackFrames: (null === cs || void 0 === cs ? void 0 : cs.length) ? OG(cs) : ""
                  }
                })
              } else this.api.pushLog(ns, {
                level: Gs
              });
            else {
              const {
                value: ws,
                type: Gs,
                stackFrames: us
              } = BG(ns, this.errorSerializer);
              if (ws && !Gs && !us) return void this.api.pushError(new Error(ss.consoleErrorPrefix + ws));
              this.api.pushError(new Error(ss.consoleErrorPrefix + ws), {
                type: Gs,
                stackFrames: us
              })
            }
          } catch (Es) {
            this.logError(Es)
          }
        }))
      }
      destroy() {
        var ss;
        null === (ss = this.subscription) || void 0 === ss || ss.unsubscribe(), this.subscription = void 0
      }
    };
    TG.defaultDisabledLevels = [mG.DEBUG, mG.TRACE, mG.LOG], TG.consoleErrorPrefix = "console.error: ";
    const hG = [];
    var SG = class extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = cG
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ss) {
            const ws = window.onerror;
            window.onerror = function() {
              for (var Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
              try {
                const {
                  value: ws,
                  type: Gs,
                  stackFrames: ns
                } = eG(us), cs = us[4];
                if (ws) {
                  const us = {
                    type: Gs,
                    stackFrames: ns
                  };
                  null != cs && (us.originalError = cs), ss.pushError(new Error(ws), us)
                }
              } finally {
                null === ws || void 0 === ws || ws.apply(window, us)
              }
            }
          }(this.api),
          function(ss) {
            const ws = ws => {
              var Gs;
              let us, ns, cs = ws;
              if (cs.reason) cs = ws.reason;
              else if (null === (Gs = ws.detail) || void 0 === Gs ? void 0 : Gs.reason) {
                var Es;
                cs = null === (Es = ws.detail) || void 0 === Es ? void 0 : Es.reason
              }
              let Ks = [];
              Ts(cs) ? (us = `Non-Error promise rejection captured with value: ${String(cs)}`, ns = "UnhandledRejection") : [us, ns, Ks] = IG(cs), us && ss.pushError(new Error(us), {
                type: ns,
                stackFrames: Ks
              })
            };
            window.addEventListener("unhandledrejection", ws), hG.push(ws)
          }(this.api)
      }
    };
    const tG = "unknown";
    var RG = class extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = cG, this.waitingForActivation = !1, this.sendViewChangedEvent = ss => {
          var ws;
          if (this.waitingForActivation || document.prerendering) return;
          const Gs = ss.view;
          if (Gs && Gs.name !== (null === (ws = this.notifiedView) || void 0 === ws ? void 0 : ws.name)) {
            var us, ns, cs;
            const ss = null !== (us = null === (ns = this.notifiedView) || void 0 === ns ? void 0 : ns.name) && void 0 !== us ? us : tG;
            this.notifiedView = Gs, this.api.pushEvent(rw, {
              fromView: ss,
              toView: null !== (cs = Gs.name) && void 0 !== cs ? cs : tG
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
    class WG {
      t;
      o = 0;
      i = [];
      l(ss) {
        if (ss.hadRecentInput) return;
        const ws = this.i[0],
          Gs = this.i.at(-1);
        this.o && ws && Gs && ss.startTime - Gs.startTime < 1e3 && ss.startTime - ws.startTime < 5e3 ? (this.o += ss.value, this.i.push(ss)) : (this.o = ss.value, this.i = [ss]), this.t?.(ss)
      }
    }
    const VG = () => {
        const ss = performance.getEntriesByType("navigation")[0];
        if (ss && ss.responseStart > 0 && ss.responseStart < performance.now()) return ss
      },
      LG = ss => {
        if ("loading" === document.readyState) return "loading";
        const ws = VG();
        if (ws) {
          if (ss < ws.domInteractive) return "loading";
          if (0 === ws.domContentLoadedEventStart || ss < ws.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ws.domComplete || ss < ws.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      pG = ss => {
        const ws = ss.nodeName;
        return 1 === ss.nodeType ? ws.toLowerCase() : ws.toUpperCase().replace(/^#/, "")
      },
      vG = ss => {
        let ws = "";
        try {
          for (; 9 !== ss?.nodeType;) {
            const Gs = ss,
              us = Gs.id ? "#" + Gs.id : [pG(Gs), ...Array.from(Gs.classList ?? []).sort()].join(".");
            if (ws.length + us.length > 99) return ws || us;
            if (ws = ws ? us + ">" + ws : us, Gs.id) break;
            ss = Gs.parentNode
          }
        } catch {}
        return ws
      },
      YG = new WeakMap;

    function aG(ss, ws) {
      let Gs = YG.get(ws);
      return Gs || (Gs = new WeakMap, YG.set(ws, Gs)), Gs.get(ss) || Gs.set(ss, new ws), Gs.get(ss)
    }
    let fG = -1;
    const NG = () => fG,
      XG = ss => {
        addEventListener("pageshow", (ws => {
          ws.persisted && (fG = ws.timeStamp, ss(ws))
        }), !0)
      },
      AG = (ss, ws, Gs, us) => {
        let ns, cs;
        return Es => {
          ws.value >= 0 && (Es || us) && (cs = ws.value - (ns ?? 0), (cs || void 0 === ns) && (ns = ws.value, ws.delta = cs, ws.rating = ((ss, ws) => ss > ws[1] ? "poor" : ss > ws[0] ? "needs-improvement" : "good")(ws.value, Gs), ss(ws)))
        }
      },
      dG = ss => {
        requestAnimationFrame((() => requestAnimationFrame((() => ss()))))
      },
      iG = () => VG()?.activationStart ?? 0;
    let su = -1;
    const wu = new Set,
      Gu = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      uu = ss => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ss.type)
            for (const ss of wu) ss();
          isFinite(su) || (su = "visibilitychange" === ss.type ? ss.timeStamp : 0, removeEventListener("prerenderingchange", uu, !0))
        }
      },
      nu = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (su = 1 / 0), su < 0) {
          const ss = iG(),
            ws = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ws => "hidden" === ws.name && ws.startTime >= ss))?.startTime;
          su = ws ?? Gu(), addEventListener("visibilitychange", uu, !0), addEventListener("prerenderingchange", uu, !0), XG((() => {
            setTimeout((() => {
              su = Gu()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return su
          },
          onHidden(ss) {
            wu.add(ss)
          }
        }
      },
      cu = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Es = arguments.length > 6 ? arguments[6] : void 0;
        const Ks = VG(),
          bs = Ks?.navigationId || 0;
        let os = "navigate";
        return Gs ? os = Gs : NG() >= 0 ? os = "back-forward-cache" : Ks && (document.prerendering || iG() > 0 ? os = "prerender" : document.wasDiscarded ? os = "restore" : Ks.type && (os = Ks.type.replace(/_/g, "-"))), {
          name: ss,
          value: ws,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: os,
          navigationId: us || bs,
          navigationInteractionId: ns,
          navigationURL: cs || Ks?.name,
          navigationStartTime: Es || 0
        }
      },
      Eu = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const us = ss.filter((ss => PerformanceObserver.supportedEntryTypes.includes(ss)));
          if (us.length > 0) {
            const ss = new PerformanceObserver((ss => {
              queueMicrotask((() => {
                const Gs = ss.getEntries();
                us.length > 1 && Gs.sort(((ss, ws) => ss.startTime + ss.duration - (ws.startTime + ws.duration))), ws(Gs)
              }))
            }));
            for (const ws of us) ss.observe({
              type: ws,
              buffered: !0,
              ...Gs
            });
            return ss
          }
        } catch {}
      },
      Ju = ss => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ss && ss.reportSoftNavs,
      Ku = (ss, ws) => {
        if (ss.set(ws.navigationId, ws), ss.size > 2) {
          const ws = ss.keys().next().value;
          void 0 !== ws && ss.delete(ws)
        }
      },
      ju = ss => {
        let ws = !1;
        return () => {
          ws || (ss(), ws = !0)
        }
      };
    class bu {
      u
    }
    const ou = ss => {
        document.prerendering ? addEventListener("prerenderingchange", ss, !0) : ss()
      },
      Zu = [1800, 3e3],
      Uu = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = Ju(ws);
        ou((() => {
          const us = aG(ws, bu),
            ns = nu();
          let cs, Es = cu("FCP");
          const Ks = Eu(["paint"], (ss => {
            for (const ws of ss) "first-contentful-paint" === ws.name && (Ks.disconnect(), ws.startTime < ns.firstHiddenTime && (Es.value = Math.max(ws.startTime - iG(), 0), Es.entries.push(ws), Es.navigationId = ws.navigationId || Es.navigationId, cs(!0)))
          }));
          Ks && (cs = AG(ss, Es, Zu, ws.reportAllChanges), XG((Gs => {
            Es = cu("FCP", -1, "back-forward-cache", Es.navigationId, Es.navigationInteractionId, Es.navigationURL, NG()), cs = AG(ss, Es, Zu, ws.reportAllChanges), dG((() => {
              Es.value = performance.now() - Gs.timeStamp, cs(!0)
            }))
          }))), Gs && Eu(["soft-navigation"], (Gs => {
            Gs.forEach((Gs => {
              us.u && Gs.navigationId && Ku(us.u, Gs);
              const ns = Math.max((Gs.presentationTime || Gs.paintTime || 0) - Gs.startTime, 0);
              Es = cu("FCP", ns, "soft-navigation", Gs.navigationId, Gs.interactionId, Gs.name, Gs.startTime), cs = AG(ss, Es, Zu, ws.reportAllChanges), cs(!0)
            }))
          }), ws)
        }))
      },
      Pu = [.1, .25],
      xu = ss => ss.find((ss => 1 === ss.node?.nodeType)) || ss[0];
    let qu = 0,
      ku = 1 / 0,
      Qu = 0;
    const Mu = ss => {
      for (const ws of ss) ws.interactionId && (ku = Math.min(ku, ws.interactionId), Qu = Math.max(Qu, ws.interactionId), qu = Qu ? (Qu - ku) / 7 + 1 : 0)
    };
    let lu;
    const Cu = () => lu ? qu : performance.interactionCount ?? 0;
    class mu {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Cu() - this.h
      }
      D() {
        this.h = Cu(), this.v.length = 0, this.p.clear()
      }
      S(ss) {
        const ws = this.T(),
          Gs = Math.min(this.v.length - 1, Math.floor(ws / 50));
        return !ws || -1 !== Gs || "soft-navigation" !== ss && "back-forward-cache" !== ss ? this.v[Gs] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ss) {
        if (this.m?.(ss), !ss.interactionId) return;
        const ws = this.v.at(-1);
        let Gs = this.p.get(ss.interactionId);
        if (Gs || this.v.length < 10 || ss.duration > ws.k) {
          if (Gs ? ss.duration > Gs.k ? (Gs.entries = [ss], Gs.k = ss.duration) : ss.duration === Gs.k && ss.startTime === Gs.entries[0].startTime && Gs.entries.push(ss) : (Gs = {
              id: ss.interactionId,
              entries: [ss],
              k: ss.duration
            }, this.p.set(Gs.id, Gs), this.v.push(Gs)), this.v.sort(((ss, ws) => ws.k - ss.k)), this.v.length > 10) {
            const ss = this.v.splice(10);
            for (const ws of ss) this.p.delete(ws.id)
          }
          this.M?.(Gs)
        }
      }
    }
    const gu = ss => {
        const ws = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Gs = globalThis.requestIdleCallback || setTimeout,
          us = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ss();
        else {
          const ns = ju(ss);
          let cs = -1;
          const Es = () => {
            us(cs), ns()
          };
          addEventListener("visibilitychange", Es, {
            once: !0,
            capture: !0
          }), cs = Gs((() => {
            removeEventListener("visibilitychange", Es, {
              capture: !0
            }), ns()
          }), {
            timeout: ws
          })
        }
      },
      ru = [200, 500],
      Du = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = aG(ws = Object.assign({}, ws), mu);
        let us = [],
          ns = [],
          cs = 0;
        const Es = new WeakMap,
          Ks = new WeakMap;
        let bs = !1;
        const os = () => {
            bs || (bs = !0, gu(Zs))
          },
          Zs = () => {
            const ss = new Set(Gs.v.map((ss => Es.get(ss.entries[0])))),
              ws = ns.length - 10;
            ns = ns.filter(((Gs, us) => us >= ws || ss.has(Gs)));
            const Ks = new Set;
            for (const Gs of ns) {
              const ss = Us(Gs.startTime, Gs.processingEnd);
              for (const ws of ss) Ks.add(ws)
            }
            const os = us.length - 10;
            us = us.filter(((ss, ws) => Ks.has(ss) || ws >= os && ss.startTime > cs)), bs = !1
          };
        Gs.m = ss => {
          const Gs = ss.startTime + ss.duration;
          let us;
          cs = Math.max(cs, ss.processingEnd);
          for (let cs = ns.length - 1; cs >= 0; cs--) {
            const Es = ns[cs];
            if (Math.abs(Gs - Es.renderTime) <= 8) {
              us = Es, us.startTime = Math.min(ss.startTime, us.startTime), us.processingStart = Math.min(ss.processingStart, us.processingStart), us.processingEnd = Math.max(ss.processingEnd, us.processingEnd), ws.includeProcessedEventEntries && us.entries.push(ss);
              break
            }
          }
          us || (us = {
            startTime: ss.startTime,
            processingStart: ss.processingStart,
            processingEnd: ss.processingEnd,
            renderTime: Gs,
            entries: ws.includeProcessedEventEntries ? [ss] : []
          }, ns.push(us)), ss.interactionId && Es.set(ss, us), os()
        }, Gs.M = ss => {
          if (!Ks.get(ss)) {
            const Gs = ss.entries.find((ss => ss.target))?.target;
            if (Gs) {
              const us = ws.generateTarget?.(Gs) ?? vG(Gs);
              Ks.set(ss, us)
            } else {
              const ws = ss.entries.find((ss => ss.targetSelector))?.targetSelector;
              ws && Ks.set(ss, ws)
            }
          }
        };
        const Us = (ss, ws) => {
          const Gs = [];
          for (const ns of us)
            if (!(ns.startTime + ns.duration < ss)) {
              if (ns.startTime > ws) break;
              Gs.push(ns)
            } return Gs
        };
        Eu(["long-animation-frame"], (ss => {
            us = us.concat(ss), os()
          }), ws),
          function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Gs = nu();
            ou((() => {
              "interactionCount" in performance || lu || (lu = Eu(["event"], Mu, {
                durationThreshold: 0
              }));
              let us, ns = cu("INP");
              const cs = aG(ws, mu),
                Es = (Gs, Es, Ks, bs, os) => {
                  cs.D(), ns = cu("INP", -1, Gs, Es, Ks, bs, os), us = AG(ss, ns, ru, ws.reportAllChanges)
                },
                Ks = () => {
                  const ss = cs.S(ns.navigationType);
                  ss && ss.k !== ns.value && (ns.value = ss.k, ns.entries = ss.entries, us())
                },
                bs = ss => {
                  Ks(), us(!0), Es("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                },
                os = function(ss) {
                  let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  gu((() => {
                    for (const ws of ss) "soft-navigation" !== ws.entryType ? cs.l(ws) : bs(ws);
                    Ks(), ws && us(!0)
                  }))
                },
                Zs = ["event", "first-input"];
              Ju(ws) && Zs.push("soft-navigation");
              const Us = Eu(Zs, os, {
                ...ws,
                durationThreshold: ws.durationThreshold ?? 40
              });
              us = AG(ss, ns, ru, ws.reportAllChanges), Us && (Gs.onHidden((() => {
                os(Us.takeRecords(), !0)
              })), XG((() => {
                Es("back-forward-cache", ns.navigationId, ns.navigationInteractionId, ns.navigationURL, NG())
              })))
            }))
          }((ws => {
            ss((ss => {
              if (0 === ss.entries.length) {
                const ws = ss.navigationStartTime || 0,
                  Gs = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ss.value,
                    loadState: LG(ws)
                  };
                return Object.assign(ss, {
                  attribution: Gs
                })
              }
              const ws = ss.entries[0],
                us = Es.get(ws),
                ns = Math.max(us.processingStart, ws.startTime),
                cs = Math.max(ws.startTime + ws.duration, ns),
                bs = Math.min(us.processingEnd, cs),
                os = us.entries.sort(((ss, ws) => ss.processingStart - ws.processingStart)),
                Zs = Us(ws.startTime, bs),
                Ps = Gs.p.get(ws.interactionId),
                xs = {
                  interactionTarget: Ks.get(Ps),
                  interactionType: ws.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ws.startTime,
                  nextPaintTime: cs,
                  processedEventEntries: os,
                  longAnimationFrameEntries: Zs,
                  inputDelay: ns - ws.startTime,
                  processingDuration: bs - ns,
                  presentationDelay: cs - bs,
                  loadState: LG(ws.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ss => {
                const ws = ss.interactionTime,
                  Gs = ss.nextPaintTime;
                if (!ss.longAnimationFrameEntries?.length || !ws || !Gs) return;
                const us = ss.inputDelay,
                  ns = ss.processingDuration;
                let cs, Es, Ks = 0,
                  bs = 0,
                  os = 0,
                  Zs = 0;
                for (const xs of ss.longAnimationFrameEntries) {
                  bs = bs + xs.startTime + xs.duration - xs.styleAndLayoutStart;
                  for (const ss of xs.scripts) {
                    const Gs = ss.startTime + ss.duration;
                    if (Gs < ws) continue;
                    const os = Gs - Math.max(ws, ss.startTime),
                      Us = ss.duration ? os / ss.duration * ss.forcedStyleAndLayoutDuration : 0;
                    Ks += os - Us, bs += Us, os > Zs && (Es = ss.startTime < ws + us ? "input-delay" : ss.startTime >= ws + us + ns ? "presentation-delay" : "processing-duration", cs = ss, Zs = os)
                  }
                }
                const Us = ss.longAnimationFrameEntries.at(-1),
                  Ps = Us ? Us.startTime + Us.duration : 0;
                Ps >= ws + us + ns && (os = Gs - Ps), cs && Es && (ss.longestScript = {
                  entry: cs,
                  subpart: Es,
                  intersectingDuration: Zs
                }), ss.totalScriptDuration = Ks, ss.totalStyleAndLayoutDuration = bs, ss.totalPaintDuration = os, ss.totalUnattributedDuration = Gs - ws - Ks - bs - os
              })(xs), Object.assign(ss, {
                attribution: xs
              })
            })(ws))
          }), ws)
      };
    class yu {
      m;
      u;
      l(ss) {
        this.m?.(ss)
      }
    }
    const Fu = [2500, 4e3];
    let zu = 50;
    const Ou = [];
    Eu(["resource"], (ss => {
      for (const ws of ss) Ou.push(ws), Ou.length > zu && Ou.shift()
    }));
    const Iu = [800, 1800],
      eu = ss => {
        document.prerendering ? ou((() => eu(ss))) : "complete" !== document.readyState ? addEventListener("load", (() => eu(ss)), !0) : setTimeout(ss)
      },
      Bu = "load_state",
      Hu = "time_to_first_byte";
    var Tu = class {
        constructor(ss, ws) {
          this.corePushMeasurement = ss, this.webVitalConfig = ws
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ss;
          ! function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Gs = aG(ws = Object.assign({}, ws), WG),
              us = new WeakMap;
            Gs.t = ss => {
                if (ss?.sources?.length) {
                  const Gs = xu(ss.sources),
                    ns = Gs?.node;
                  if (ns) {
                    const ss = ws.generateTarget?.(ns) ?? vG(ns);
                    us.set(Gs, ss)
                  }
                }
              },
              function(ss) {
                let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Gs = nu();
                Uu(ju((() => {
                  let us, ns = cu("CLS", 0);
                  const cs = aG(ws, WG),
                    Es = (Gs, Es, Ks, bs, os) => {
                      ns = cu("CLS", 0, Gs, Es, Ks, bs, os), cs.o = 0, us = AG(ss, ns, Pu, ws.reportAllChanges)
                    },
                    Ks = function() {
                      let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      cs.o > ns.value && (ns.value = cs.o, ns.entries = cs.i), us(ss)
                    },
                    bs = ss => {
                      Ks(!0), Es("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime)
                    },
                    os = ss => {
                      for (const ws of ss) "soft-navigation" !== ws.entryType ? cs.l(ws) : bs(ws);
                      Ks()
                    },
                    Zs = ["layout-shift"];
                  Ju(ws) && Zs.push("soft-navigation");
                  const Us = Eu(Zs, os);
                  Us && (us = AG(ss, ns, Pu, ws.reportAllChanges), Gs.onHidden((() => {
                    os(Us.takeRecords()), us(!0)
                  })), XG((() => {
                    Es("back-forward-cache", ns.navigationId, ns.navigationInteractionId, ns.navigationURL, NG()), dG(us)
                  })), setTimeout(us))
                })))
              }((ws => {
                ss((ss => {
                  let ws = {};
                  if (ss.entries.length) {
                    const Gs = ss.entries.reduce(((ss, ws) => ss.value > ws.value ? ss : ws));
                    if (Gs?.sources?.length) {
                      const ss = xu(Gs.sources);
                      ss && (ws = {
                        largestShiftTarget: us.get(ss),
                        largestShiftTime: Gs.startTime,
                        largestShiftValue: Gs.value,
                        largestShiftSource: ss,
                        largestShiftEntry: Gs,
                        loadState: LG(Gs.startTime)
                      })
                    }
                  }
                  return Object.assign(ss, {
                    attribution: ws
                  })
                })(ws))
              }), ws)
          }((ss => {
            const {
              loadState: ws,
              largestShiftValue: Gs,
              largestShiftTime: us,
              largestShiftTarget: ns
            } = ss.attribution, cs = this.buildInitialValues(ss);
            this.addIfPresent(cs, "largest_shift_value", Gs), this.addIfPresent(cs, "largest_shift_time", us);
            const Es = this.buildInitialContext(ss);
            this.addIfPresent(Es, Bu, ws), this.addIfPresent(Es, "largest_shift_target", ns), this.pushMeasurement(cs, Es)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureFCP() {
          var ss;
          ! function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Gs = aG(ws = Object.assign({}, ws), bu);
            Ju(ws) && (Gs.u = new Map), Uu((ws => {
              ss((ss => {
                let ws = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ss.value,
                  loadState: LG(NG())
                };
                if ("soft-navigation" !== ss.navigationType) {
                  if (ss.entries.length) {
                    const Gs = VG(),
                      us = ss.entries.at(-1);
                    if (Gs) {
                      const ns = Gs.responseStart,
                        cs = Gs.activationStart || 0,
                        Es = Math.max(0, ns - cs);
                      ws = {
                        timeToFirstByte: Es,
                        firstByteToFCP: ss.value - Es,
                        loadState: LG(ss.entries[0].startTime),
                        navigationEntry: Gs,
                        fcpEntry: us
                      }
                    }
                  }
                } else {
                  const us = Gs.u?.get(ss.navigationId);
                  us && (ws = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ss.value,
                    loadState: "complete",
                    navigationEntry: us
                  })
                }
                return Object.assign(ss, {
                  attribution: ws
                })
              })(ws))
            }), ws)
          }((ss => {
            const {
              firstByteToFCP: ws,
              timeToFirstByte: Gs,
              loadState: us
            } = ss.attribution, ns = this.buildInitialValues(ss);
            this.addIfPresent(ns, "first_byte_to_fcp", ws), this.addIfPresent(ns, Hu, Gs);
            const cs = this.buildInitialContext(ss);
            this.addIfPresent(cs, Bu, us), this.pushMeasurement(ns, cs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureINP() {
          var ss;
          Du((ss => {
            var ws;
            const {
              interactionTime: Gs,
              presentationDelay: us,
              inputDelay: ns,
              processingDuration: cs,
              nextPaintTime: Es,
              loadState: Ks,
              interactionTarget: bs,
              interactionType: os,
              totalScriptDuration: Zs,
              totalStyleAndLayoutDuration: Us,
              totalPaintDuration: Ps,
              totalUnattributedDuration: xs,
              longestScript: qs
            } = ss.attribution, ks = this.buildInitialValues(ss);
            this.addIfPresent(ks, "interaction_time", Gs), this.addIfPresent(ks, "presentation_delay", us), this.addIfPresent(ks, "input_delay", ns), this.addIfPresent(ks, "processing_duration", cs), this.addIfPresent(ks, "next_paint_time", Es), this.addNumberIfDefined(ks, "total_script_duration", Zs), this.addNumberIfDefined(ks, "total_style_and_layout_duration", Us), this.addNumberIfDefined(ks, "total_paint_duration", Ps), this.addNumberIfDefined(ks, "total_unattributed_duration", xs), this.addNumberIfDefined(ks, "longest_script_intersecting_duration", null === qs || void 0 === qs ? void 0 : qs.intersectingDuration);
            const Qs = this.buildInitialContext(ss);
            this.addIfPresent(Qs, Bu, Ks), this.addIfPresent(Qs, "interaction_target", bs), this.addIfPresent(Qs, "interaction_type", os), this.addIfPresent(Qs, "longest_script_subpart", null === qs || void 0 === qs ? void 0 : qs.subpart), this.addIfPresent(Qs, "longest_script_invoker_type", null === qs || void 0 === qs ? void 0 : qs.entry.invokerType), (null === (ws = this.webVitalConfig) || void 0 === ws ? void 0 : ws.trackAttributionSources) && (this.addIfPresent(Qs, "longest_script_invoker", null === qs || void 0 === qs ? void 0 : qs.entry.invoker), this.addIfPresent(Qs, "longest_script_source_url", null === qs || void 0 === qs ? void 0 : qs.entry.sourceURL), this.addIfPresent(Qs, "longest_script_source_function_name", null === qs || void 0 === qs ? void 0 : qs.entry.sourceFunctionName), this.addIfPresent(Qs, "longest_script_source_char_position", void 0 !== (null === qs || void 0 === qs ? void 0 : qs.entry.sourceCharPosition) ? String(qs.entry.sourceCharPosition) : void 0)), this.pushMeasurement(ks, Qs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureLCP() {
          var ss;
          ! function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ws = Object.assign({}, ws)).resourceBufferSize && (zu = ws.resourceBufferSize);
            const Gs = aG(ws, yu),
              us = new WeakMap;
            Ju(ws) && (Gs.u = new Map), Gs.m = ss => {
                const Gs = ss.element;
                if (Gs) {
                  const ns = ws.generateTarget?.(Gs) ?? vG(Gs);
                  us.set(ss, ns)
                } else ss.id && us.set(ss, `#${ss.id}`)
              },
              function(ss) {
                let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Gs = !1;
                const us = Ju(ws);
                ou((() => {
                  let ns, cs = nu(),
                    Es = cu("LCP");
                  const Ks = aG(ws, yu),
                    bs = (us, Ks, bs, os, Zs) => {
                      Es = cu("LCP", -1, us, Ks, bs, os, Zs), ns = AG(ss, Es, Fu, ws.reportAllChanges), Gs = !1, "soft-navigation" === us && (cs = nu(!0))
                    },
                    os = ss => {
                      Ks.u && ss.navigationId && Ku(Ks.u, ss), Gs || ns(!0), bs("soft-navigation", ss.navigationId, ss.interactionId, ss.name, ss.startTime);
                      const ws = ss.getLargestInteractionContentfulPaint?.();
                      ws && Zs([ws])
                    },
                    Zs = ss => {
                      ws.reportAllChanges || us || (ss = ss.slice(-1));
                      for (const ws of ss) {
                        if (!ws) continue;
                        if ("soft-navigation" === ws.entryType) {
                          os(ws);
                          continue
                        }
                        let ss = 0,
                          Gs = [],
                          us = ws.startTime;
                        if ("largest-contentful-paint" === ws.entryType) ss = Math.max(ws.startTime - iG(), 0), Ks.l(ws), Gs = [ws];
                        else if ("interaction-contentful-paint" === ws.entryType) {
                          const ns = ws;
                          if (!Es.navigationId) continue;
                          if ("interactionId" in ns && ns.interactionId != Es.navigationInteractionId) continue;
                          us = ns.largestContentfulPaint?.renderTime || 0, ss = Math.max(us - ws.startTime, 0), ns.largestContentfulPaint && (Ks.l(ns.largestContentfulPaint), Gs = [ns.largestContentfulPaint])
                        }
                        us < cs.firstHiddenTime && (Es.value = ss, Es.entries = Gs, ns())
                      }
                    },
                    Us = ["largest-contentful-paint"];
                  us && Us.push("interaction-contentful-paint", "soft-navigation");
                  const Ps = Eu(Us, Zs);
                  if (Ps) {
                    ns = AG(ss, Es, Fu, ws.reportAllChanges);
                    const cs = ["keydown", "click", "visibilitychange"],
                      Ks = ss => {
                        if (ss.isTrusted && !Gs) {
                          const ss = Es.id;
                          gu((() => {
                            if (!Gs) {
                              if (!us) {
                                Ps.disconnect();
                                for (const ss of cs) removeEventListener(ss, Ks, {
                                  capture: !0
                                })
                              }
                              ss === Es.id && (Gs = !0, ns(!0))
                            }
                          }))
                        }
                      };
                    for (const ss of cs) addEventListener(ss, Ks, {
                      capture: !0
                    });
                    XG((us => {
                      bs("back-forward-cache", Es.navigationId, Es.navigationInteractionId, Es.navigationURL, NG()), ns = AG(ss, Es, Fu, ws.reportAllChanges), dG((() => {
                        Es.value = performance.now() - us.timeStamp, Gs = !0, ns(!0)
                      }))
                    }))
                  }
                }))
              }((ws => {
                ss((ss => {
                  let ws = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ss.value
                  };
                  if (ss.entries.length) {
                    const ns = ss.entries.at(-1),
                      cs = ss => ss.name === ns.url && (ss.requestStart || ss.startTime) <= ns.startTime,
                      Es = ns.url && (Ou.findLast(cs) || performance.getEntriesByType("resource").findLast(cs));
                    let Ks;
                    ws.target = us.get(ns), ws.lcpEntry = ns, ns.url && (ws.url = ns.url), Es && (ws.lcpResourceEntry = Es);
                    let bs = 0,
                      os = 0;
                    if ("soft-navigation" !== ss.navigationType ? (Ks = VG(), bs = Ks?.activationStart ?? 0, os = Ks?.responseStart ?? 0) : (bs = ss.navigationStartTime || 0, Ks = Gs.u?.get(ss.navigationId)), Ks) {
                      const Gs = Math.max(0, os - bs),
                        us = Math.max(Gs, Es ? (Es.requestStart || Es.startTime) - bs : 0),
                        ns = Math.min(ss.value, Math.max(us, Es ? Es.responseEnd - bs : 0));
                      ws = {
                        ...ws,
                        timeToFirstByte: Gs,
                        resourceLoadDelay: us - Gs,
                        resourceLoadDuration: ns - us,
                        elementRenderDelay: ss.value - ns,
                        navigationEntry: Ks
                      }
                    }
                  }
                  return Object.assign(ss, {
                    attribution: ws
                  })
                })(ws))
              }), ws)
          }((ss => {
            var ws;
            const {
              elementRenderDelay: Gs,
              resourceLoadDelay: us,
              resourceLoadDuration: ns,
              timeToFirstByte: cs,
              target: Es,
              url: Ks,
              lcpResourceEntry: bs
            } = ss.attribution, os = this.buildInitialValues(ss);
            this.addIfPresent(os, "element_render_delay", Gs), this.addIfPresent(os, "resource_load_delay", us), this.addIfPresent(os, "resource_load_duration", ns), this.addIfPresent(os, Hu, cs);
            const Zs = this.buildInitialContext(ss);
            this.addIfPresent(Zs, "element", Es), (null === (ws = this.webVitalConfig) || void 0 === ws ? void 0 : ws.trackAttributionSources) && (this.addIfPresent(Zs, "resource_url", Ks), this.addIfPresent(Zs, "resource_delivery_type", null === bs || void 0 === bs ? void 0 : bs.deliveryType), this.addIfPresent(Zs, "resource_initiator_type", null === bs || void 0 === bs ? void 0 : bs.initiatorType)), this.pushMeasurement(os, Zs)
          }), {
            reportAllChanges: null === (ss = this.webVitalConfig) || void 0 === ss ? void 0 : ss.reportAllChanges
          })
        }
        measureTTFB() {
          var ss;
          ! function(ss) {
            ! function(ss) {
              let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Gs = Ju(ws);
              let us = cu("TTFB"),
                ns = AG(ss, us, Iu, ws.reportAllChanges);
              eu((() => {
                const cs = VG();
                if (cs) {
                  const Es = cs.responseStart;
                  us.value = Math.max(Es - iG(), 0), us.entries = [cs], ns(!0), XG((() => {
                    us = cu("TTFB", 0, "back-forward-cache", us.navigationId, us.navigationInteractionId, us.navigationURL, NG()), ns = AG(ss, us, Iu, ws.reportAllChanges), ns(!0)
                  })), Gs && Eu(["soft-navigation"], (Gs => {
                    Gs.forEach((Gs => {
                      Gs.navigationId && (us = cu("TTFB", 0, "soft-navigation", Gs.navigationId, Gs.interactionId, Gs.name, Gs.startTime), us.entries = [Gs], ns = AG(ss, us, Iu, ws.reportAllChanges), ns(!0))
                    }))
                  }), ws)
                }
              }))
            }((ws => {
              ss((ss => {
                const ws = ss.entries[0];
                let Gs = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ws
                };
                if (ss.entries.length && ws instanceof PerformanceNavigationTiming) {
                  const us = ws.activationStart || 0,
                    ns = Math.max((ws.workerStart || ws.fetchStart || 0) - us, 0),
                    cs = Math.max(ws.domainLookupStart - us, 0),
                    Es = Math.max(ws.connectStart - us, 0),
                    Ks = Math.max(ws.connectEnd - us, 0);
                  Gs = {
                    waitingDuration: ns,
                    cacheDuration: cs - ns,
                    dnsDuration: Es - cs,
                    connectionDuration: Ks - Es,
                    requestDuration: ss.value - Ks,
                    navigationEntry: ws
                  }
                }
                return Object.assign(ss, {
                  attribution: Gs
                })
              })(ws))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ss => {
            const {
              dnsDuration: ws,
              connectionDuration: Gs,
              requestDuration: us,
              waitingDuration: ns,
              cacheDuration: cs
            } = ss.attribution, Es = this.buildInitialValues(ss);
            this.addIfPresent(Es, "dns_duration", ws), this.addIfPresent(Es, "connection_duration", Gs), this.addIfPresent(Es, "request_duration", us), this.addIfPresent(Es, "waiting_duration", ns), this.addIfPresent(Es, "cache_duration", cs);
            const Ks = this.buildInitialContext(ss);
            this.pushMeasurement(Es, Ks)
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
          var ws;
          const Gs = null !== (ws = Gw("com.grafana.faro.lastNavigationId", is)) && void 0 !== ws ? ws : tG;
          return {
            id: ss.id,
            rating: ss.rating,
            navigation_type: ss.navigationType,
            navigation_entry_id: Gs
          }
        }
        pushMeasurement(ss, ws) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ss
          }, {
            context: ws
          })
        }
        addIfPresent(ss, ws, Gs) {
          Gs && (ss[ws] = Gs)
        }
        addNumberIfDefined(ss, ws, Gs) {
          void 0 !== Gs && (ss[ws] = Gs)
        }
      },
      hu = class extends nG {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = cG
        }
        initialize() {
          this.logDebug("Initializing"), new Tu(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Su = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function tu() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ws of ss)
        if ("traceparent" === ws.name) {
          if (!Su.test(ws.description)) continue;
          const [, ss, Gs] = ws.description.split("-");
          if (null != ss && null != Gs) return {
            traceId: ss,
            spanId: Gs
          };
          break
        }
    }

    function Ru(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Gs,
        monoNow: us
      } = ws;
      return Math.min(Gs, Gs - (us - ss))
    }

    function Wu(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Gs, us] of Object.entries(ws)) {
        const ws = ss[Gs];
        return null != ws && (es(us) ? us.includes(ws) : ws === us)
      }
      return !0
    }

    function Vu(ss) {
      const {
        connectEnd: ws,
        connectStart: Gs,
        decodedBodySize: us,
        domainLookupEnd: ns,
        domainLookupStart: cs,
        duration: Es,
        encodedBodySize: Ks,
        fetchStart: bs,
        initiatorType: os,
        name: Zs,
        nextHopProtocol: Us,
        redirectEnd: Ps,
        redirectStart: xs,
        renderBlockingStatus: qs,
        requestStart: ks,
        responseEnd: Qs,
        responseStart: Ms,
        responseStatus: ls,
        secureConnectionStart: Cs,
        transferSize: ms,
        workerStart: gs
      } = ss;
      return {
        name: Zs,
        httpHost: pu(Zs),
        duration: vu(Es),
        tcpHandshakeTime: vu(ws - Gs),
        dnsLookupTime: vu(ns - cs),
        tlsNegotiationTime: vu(ws - Cs),
        responseStatus: vu(ls),
        redirectTime: vu(Ps - xs),
        requestTime: vu(Ms - ks),
        responseTime: vu(Qs - Ms),
        fetchTime: vu(Qs - bs),
        serviceWorkerTime: vu(gs > 0 ? bs - gs : 0),
        decodedBodySize: vu(us),
        encodedBodySize: vu(Ks),
        cacheHitStatus: function() {
          let ss = "fullLoad";
          0 === ms ? us > 0 && (ss = "cache") : null != ls ? 304 === ls && (ss = "conditionalFetch") : Ks > 0 && ms < Ks && (ss = "conditionalFetch");
          return ss
        }(),
        renderBlockingStatus: vu(qs),
        protocol: Us,
        initiatorType: os,
        visibilityState: document.visibilityState,
        ttfb: vu(Ms - ks),
        transferSize: vu(ms)
      }
    }

    function Lu(ss) {
      const {
        activationStart: ws,
        domComplete: Gs,
        domContentLoadedEventEnd: us,
        domContentLoadedEventStart: ns,
        domInteractive: cs,
        fetchStart: Es,
        loadEventEnd: Ks,
        loadEventStart: bs,
        responseStart: os,
        type: Zs
      } = ss, Us = function() {
        var ss;
        return null != (null === (ss = performance.timing) || void 0 === ss ? void 0 : ss.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Uw(Uw({}, Vu(ss)), {}, {
        pageLoadTime: vu(Gs - Es),
        documentParsingTime: vu(Us ? cs - Us : null),
        domProcessingTime: vu(Gs - cs),
        domContentLoadHandlerTime: vu(us - ns),
        onLoadTime: vu(Ks - bs),
        ttfb: vu(Math.max(os - (null !== ws && void 0 !== ws ? ws : 0), 0)),
        type: Zs
      })
    }

    function pu(ss) {
      try {
        return new URL(ss).host || tG
      } catch (ws) {
        return tG
      }
    }

    function vu(ss) {
      return null == ss ? tG : "number" === typeof ss ? Math.round(ss > 0 ? ss : 0).toString() : ss.toString()
    }
    const Yu = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function au(ss, ws, Gs, us, ns, cs, Es) {
      try {
        var Ks = ss[cs](Es),
          bs = Ks.value
      } catch (ss) {
        return void Gs(ss)
      }
      Ks.done ? ws(bs) : Promise.resolve(bs).then(us, ns)
    }

    function fu(ss) {
      return function() {
        var ws = this,
          Gs = arguments;
        return new Promise((function(us, ns) {
          var cs = ss.apply(ws, Gs);

          function Es(ss) {
            au(cs, us, ns, Es, Ks, "next", ss)
          }

          function Ks(ss) {
            au(cs, us, ns, Es, Ks, "throw", ss)
          }
          Es(void 0)
        }))
      }
    }
    const Nu = new CG;
    var Xu = class extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = cG
      }
      initialize() {
        var ss = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ws = !1;
        const Gs = () => {
          ! function(ss) {
            if ("complete" === document.readyState) ss();
            else {
              const ws = () => {
                "complete" === document.readyState && (ss(), document.removeEventListener("readystatechange", ws))
              };
              document.addEventListener("readystatechange", ws)
            }
          }(fu((function*() {
            if (ws) return;
            const Gs = ss.api.pushEvent,
              {
                faroNavigationId: us
              } = yield function(ss) {
                let ws;
                const Gs = new Promise((ss => {
                  ws = ss
                }));
                return new PerformanceObserver((Gs => {
                  var us;
                  const [ns] = Gs.getEntries();
                  if (null == ns || As(ns.name)) return;
                  const cs = ns.toJSON();
                  let Es = tu(null === cs || void 0 === cs ? void 0 : cs.serverTiming);
                  const Ks = null !== (us = Gw("com.grafana.faro.lastNavigationId", is)) && void 0 !== us ? us : tG,
                    bs = Uw(Uw({}, Lu(cs)), {}, {
                      faroNavigationId: lw(),
                      faroPreviousNavigationId: Ks
                    });
                  uw("com.grafana.faro.lastNavigationId", bs.faroNavigationId, is), ss("faro.performance.navigation", bs, void 0, {
                    spanContext: Es,
                    timestampOverwriteMs: Ru(cs.startTime)
                  }), ws(bs)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Gs
              }(Gs);
            ws || null == us || function(ss, ws, Gs, us) {
              const ns = us.trackResources;
              new PerformanceObserver((us => {
                const cs = us.getEntries(),
                  Es = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Ks of cs) {
                  if (As(Ks.name)) continue;
                  null === Gs || void 0 === Gs || Gs.notify({
                    type: "resource"
                  });
                  const us = Ks.toJSON();
                  let cs = tu(null === us || void 0 === us ? void 0 : us.serverTiming);
                  (null == ns && Wu(us, Yu) || ns) && ws("faro.performance.resource", Uw(Uw({}, Vu(us)), {}, {
                    faroNavigationId: ss,
                    faroResourceId: lw()
                  }), void 0, {
                    spanContext: cs,
                    timestampOverwriteMs: Ru(us.startTime, Es)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(us, Gs, Nu, ss.config)
          })))
        };
        this.cancelInitialization = () => {
          ws = !0, document.removeEventListener("prerenderingchange", Gs)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Gs, {
          once: !0
        }) : Gs()
      }
      destroy() {
        var ss;
        null === (ss = this.cancelInitialization) || void 0 === ss || ss.call(this), this.cancelInitialization = void 0
      }
    };
    const Au = "data-faro-user-action-name",
      du = Au.replace(/-name$/, "-timeout"),
      iu = 1e3;

    function sn(ss) {
      return `data-${(ss.startsWith("data-")?ss.slice(5):ss).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function wn(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aw;
      if (void 0 === ss) return ws;
      let us = NaN;
      try {
        us = "string" === typeof ss && "" === ss.trim() ? NaN : Number(ss)
      } catch (ns) {}
      return !Number.isFinite(us) || us <= 0 ? (Gs(`initialActivityTimeout must be a finite number greater than zero; using ${ws} ms`), ws) : us > 1e3 ? (Gs(`initialActivityTimeout cannot exceed ${iu} ms; clamping to the maximum`), iu) : us
    }

    function Gn(ss, ws, Gs) {
      return void 0 !== ss && window.clearTimeout(ss), window.setTimeout((() => {
        ws()
      }), Gs)
    }

    function un(ss) {
      return ss.type === lG
    }
    let nn, cn;

    function En() {
      return nn || (nn = new CG), cn || (cn = new MutationObserver(((ss, ws) => {
        nn.notify({
          type: "dom-mutation"
        })
      })), cn.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), nn
    }
    const Jn = "fetch",
      Kn = "xhr";
    let jn, bn, Zn, Un, Pn = !1;

    function xn() {
      if (jn) return jn;

      function ss(ss) {
        jn.notify({
          type: MG,
          request: ss
        })
      }

      function ws(ss) {
        jn.notify({
          type: lG,
          request: ss
        })
      }
      return jn = new CG, Pn || (! function(ss) {
        let {
          onRequestEnd: ws,
          onRequestStart: Gs
        } = ss;
        Zn || (Zn = window.fetch);
        window.fetch = function() {
          var ss, us;
          const ns = null !== (ss = ds(arguments[0])) && void 0 !== ss ? ss : "",
            cs = As(ns),
            Es = (null !== (us = arguments[1]) && void 0 !== us ? us : {}).method,
            Ks = lw();
          return cs || Gs({
            url: ns,
            method: Es,
            requestId: Ks,
            apiType: Jn
          }), Zn.apply(this, arguments).then((ss => (cs || ws({
            url: ns,
            method: Es,
            requestId: Ks,
            apiType: Jn
          }), ss))).catch((ss => {
            throw cs || ws({
              url: ns,
              method: Es,
              requestId: Ks,
              apiType: Jn
            }), ss
          }))
        }
      }({
        onRequestStart: ss,
        onRequestEnd: ws
      }), function(ss) {
        let {
          onRequestStart: ws,
          onRequestEnd: Gs
        } = ss;
        bn || (bn = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ss = arguments[1],
            us = As(ss),
            ns = arguments[0],
            cs = lw();
          this.addEventListener("loadstart", (function() {
            us || ws({
              url: ss,
              method: ns,
              requestId: cs,
              apiType: Kn
            })
          })), this.addEventListener("load", (function() {
            us || Gs({
              url: ss,
              method: ns,
              requestId: cs,
              apiType: Kn
            })
          })), this.addEventListener("error", (function() {
            us || Gs({
              url: ss,
              method: ns,
              requestId: cs,
              apiType: Kn
            })
          })), this.addEventListener("abort", (function() {
            us || Gs({
              url: ss,
              method: ns,
              requestId: cs,
              apiType: Kn
            })
          })), bn.apply(this, arguments)
        }
      }({
        onRequestStart: ss,
        onRequestEnd: ws
      }), Pn = !0), jn
    }
    let qn, kn = !1;
    let Qn = function(ss) {
      return ss[ss.Started = 0] = "Started", ss[ss.Halted = 1] = "Halted", ss[ss.Cancelled = 2] = "Cancelled", ss[ss.Ended = 3] = "Ended", ss
    }({});
    var Mn = class {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ss, this.logDebug = ws, this.initialActivityTimeout = Gs, this.http = xn(), this.dom = En(), this.perf = (Un || (Un = new CG), kn || (qn = Nu.subscribe((ss => {
          "resource" === ss.type && Un.notify({
            type: "resource-entry"
          })
        })), kn = !0), Un), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new CG).merge(this.http, this.dom, this.perf).takeWhile((() => [Qn.Started, Qn.Halted].includes(this.userAction.getState()))).filter((ss => !!(this.userAction.getState() !== Qn.Halted || un(ss) && this.runningRequests.has(ss.request.requestId)))).subscribe((ss => {
          (function(ss) {
            return ss.type === MG
          })(ss) && this.runningRequests.set(ss.request.requestId, ss.request), un(ss) && this.runningRequests.delete(ss.request.requestId), un(ss) ? this.userAction.getState() === Qn.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ss => [Qn.Ended, Qn.Cancelled].includes(ss))).first().subscribe((() => this.cleanup())), this.startupTid = Gn(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Qn.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Qn.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Gn(this.haltTid, (() => {
          this.userAction.getState() === Qn.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ss, ws;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ss = this.allMonitorsSub) || void 0 === ss || ss.unsubscribe(), null === (ws = this.stateSub) || void 0 === ws || ws.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ss) {
        void 0 !== ss && window.clearTimeout(ss)
      }
    };

    function Cn(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aw;
      var Gs;
      const {
        api: us,
        config: ns,
        internalLogger: cs
      } = ss, Es = wn(null === (Gs = ns.userActionsInstrumentation) || void 0 === Gs ? void 0 : Gs.initialActivityTimeout, 100, ws);
      return {
        processUserEvent: function(ss) {
          var ws, Gs;
          const cs = null !== (ws = null === (Gs = ns.userActionsInstrumentation) || void 0 === Gs ? void 0 : Gs.dataAttributeName) && void 0 !== ws ? ws : Au,
            Es = ss.target;
          if (!(Es instanceof Element)) return;
          const Ks = function(ss, ws) {
              let Gs = ss;
              for (; Gs;) {
                if (Gs.hasAttribute(ws)) return Gs;
                Gs = Gs.parentElement
              }
              return null
            }(Es, sn(cs)),
            bs = function(ss, ws) {
              if (!ss) return;
              const Gs = function(ss) {
                  return sn(ss).slice(5).replace(/-(.)/g, ((ss, ws) => ws.toUpperCase()))
                }(ws),
                us = ss.dataset;
              for (const ns in us)
                if (ns === Gs) return us[ns]
            }(Ks, cs);
          if (!Ks || !bs) return;
          const os = function(ss, ws) {
            const Gs = ss.getAttribute(function(ss) {
              const ws = sn(ss);
              return ws.endsWith("-name") ? `${ws.slice(0,-5)}-timeout` : `${ws}-timeout`
            }(ws));
            return null === Gs ? void 0 : Number(Gs)
          }(Ks, cs);
          us.startUserAction(bs, {}, {
            triggerName: ss.type,
            initialActivityTimeout: os
          })
        },
        processUserActionStarted: function(ss, Gs) {
          const us = ss,
            ns = wn(Gs, Es, ws);
          new Mn(us, cs.debug, ns).attach()
        }
      }
    }
    const mn = "user_action_start",
      gn = {
        Normal: "normal",
        Critical: "critical"
      };
    var rn = class {
        constructor() {
          this.buffer = []
        }
        addItem(ss) {
          this.buffer.push(ss)
        }
        flushBuffer(ss) {
          if (Is(ss))
            for (const ws of this.buffer) ss(ws);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Dn = class extends CG {
        constructor(ss) {
          let {
            name: ws,
            parentId: Gs,
            trigger: us,
            transports: ns,
            attributes: cs,
            trackUserActionsExcludeItem: Es,
            importance: Ks = gn.Normal,
            pushEvent: bs
          } = ss;
          super(), this.name = ws, this.attributes = cs, this.id = lw(), this.trigger = us, this.parentId = null !== Gs && void 0 !== Gs ? Gs : this.id, this.trackUserActionsExcludeItem = Es, this.importance = Ks, this._pushEvent = bs, this._itemBuffer = new rn, this._transports = ns, this._state = 0, this._start()
        }
        addItem(ss) {
          return 0 === this._state && (this._itemBuffer.addItem(ss), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = xw(), this._startTimeMono = qw())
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
          const ss = xw(),
            ws = qw() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ss => {
            if (function(ss, ws) {
                return (null === ws || void 0 === ws ? void 0 : ws(ss)) || "measurement" === ss.type && "web-vitals" === ss.payload.type
              }(ss, this.trackUserActionsExcludeItem)) return void this._transports.execute(ss);
            const ws = wG(wG({}, ss), {}, {
              payload: wG(wG({}, ss.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ws)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", wG({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ss.toString(),
            userActionDuration: ws.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Rw(this.attributes)), void 0, {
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
    const yn = new CG;

    function Fn(ss, ws) {
      return !!ss && (0 === (null === ss || void 0 === ss ? void 0 : ss.getState()) && (ss.addItem(ws), !0))
    }
    var zn = class extends nG {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = cG
        }
        initialize() {
          const {
            processUserEvent: ss,
            processUserActionStarted: ws
          } = Cn(ks, (ss => this.logWarn(ss)));
          this._processUserEvent = ss, this._processKeydown = ws => {
            [" ", "Enter"].includes(ws.key) && ss(ws)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = yn.subscribe((ss => {
            let {
              type: Gs,
              userAction: us,
              initialActivityTimeout: ns
            } = ss;
            "user_action_start" === Gs && ws(us, ns)
          }))
        }
        destroy() {
          var ss;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ss = this._userActionSub) || void 0 === ss || ss.unsubscribe()
        }
      },
      On = class extends nG {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = cG, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ss) {
          const ws = {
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
          this.api.pushEvent("securitypolicyviolation", Rw(ws))
        }
      };
    var In = class extends CG {
      constructor(ss, ws) {
        var Gs, us, ns, cs;
        super(), this._tracking = !1, this.eventsObservable = ss, this._options = {
          inactivityMs: null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.inactivityMs) && void 0 !== Gs ? Gs : 100,
          drainTimeoutMs: null !== (us = null === ws || void 0 === ws ? void 0 : ws.drainTimeoutMs) && void 0 !== us ? us : 1e4,
          isOperationStart: null !== (ns = null === ws || void 0 === ws ? void 0 : ws.isOperationStart) && void 0 !== ns ? ns : () => {},
          isOperationEnd: null !== (cs = null === ws || void 0 === ws ? void 0 : ws.isOperationEnd) && void 0 !== cs ? cs : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ss => {
          var ws;
          this._lastEventTime = qw(), null === (ws = this._currentEvents) || void 0 === ws || ws.push(ss);
          const Gs = this._options.isOperationStart(ss);
          var us;
          Gs && (null === (us = this._activeOperations) || void 0 === us || us.set(Gs, !0));
          const ns = this._options.isOperationEnd(ss);
          var cs;
          ns && (null === (cs = this._activeOperations) || void 0 === cs || cs.delete(ns));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = qw(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ss;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ss = this.hasActiveOperations() ? qw() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ss
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = en(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = en(this._drainTid, (() => {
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

    function en(ss, ws, Gs) {
      return ss && clearTimeout(ss), ss = setTimeout((() => {
        ws()
      }), Gs)
    }
    let Bn;
    const Hn = new Set,
      Tn = new Map;
    let hn, Sn, tn, Rn, Wn, Vn, Ln, pn, vn = !1;
    var Yn = class extends nG {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = cG
      }
      initialize() {
        const ss = xn(),
          ws = En(),
          Gs = function() {
            function ss(ss, ws) {
              const Gs = null !== ws && void 0 !== ws ? ws : location.href;
              Gs !== Sn && (hn.notify({
                type: "url-change",
                from: Sn,
                to: Gs,
                trigger: ss
              }), Sn = Gs)
            }
            if (hn || (hn = new CG, Sn = location.href), !vn)
              if ("navigation" in window && "NavigateEvent" in window) {
                Ln = ws => {
                  try {
                    const Gs = null === ws || void 0 === ws ? void 0 : ws.destination;
                    (null === Gs || void 0 === Gs ? void 0 : Gs.sameDocument) && "string" === typeof Gs.url && ss("navigate", Gs.url)
                  } catch (Gs) {}
                }, window.navigation.addEventListener("navigate", Ln);
                const ws = window.NavigateEvent;
                ws && ws.prototype && "function" === typeof ws.prototype.intercept && (pn || (pn = ws.prototype.intercept), ws.prototype.intercept = function(ws) {
                  try {
                    const ws = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Gs = null === this || void 0 === this ? void 0 : this.destination;
                    ws && Gs && !1 === Gs.sameDocument && "string" === typeof Gs.url && ss("navigate-intercept", Gs.url)
                  } catch (Gs) {}
                  return pn.call(this, ws)
                }), vn = !0
              } else tn || (tn = window.history.pushState), window.history.pushState = function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                const ns = tn.apply(window.history, Gs);
                return ss("pushState"), ns
              }, Rn || (Rn = window.history.replaceState), window.history.replaceState = function() {
                for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
                const ns = Rn.apply(window.history, Gs);
                return ss("replaceState"), ns
              }, Wn = () => ss("popstate"), Vn = () => ss("hashchange"), window.addEventListener("popstate", Wn), window.addEventListener("hashchange", Vn), vn = !0;
            return hn
          }(),
          us = (ns = ["pointerdown", "keydown"], Bn || (Bn = new CG), ns.forEach((ss => {
            if (!Hn.has(ss)) {
              const ws = () => {
                Bn.notify({
                  type: "interaction",
                  name: ss
                })
              };
              window.addEventListener(ss, ws), Hn.add(ss), Tn.set(ss, ws)
            }
          })), Bn);
        var ns;
        const cs = new In((new CG).merge(ss, ws, Gs), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ss => function(ss) {
            return ss.type === MG
          }(ss) ? ss.request.requestId : void 0,
          isOperationEnd: ss => function(ss) {
            return ss.type === lG
          }(ss) ? ss.request.requestId : void 0
        });
        cs.filter((ss => "tracking-ended" === ss.message)).subscribe((ss => {
          var ws, Gs;
          if ((null === (ws = ss.events) || void 0 === ws ? void 0 : ws.some((ss => "url-change" === ss.type))) && (null === (Gs = ss.events) || void 0 === Gs ? void 0 : Gs.some((ss => "dom-mutation" === ss.type)))) {
            var us;
            const ws = null === (us = ss.events) || void 0 === us ? void 0 : us.find((ss => "url-change" === ss.type));
            ks.api.pushEvent("faro.navigation", {
              fromUrl: null === ws || void 0 === ws ? void 0 : ws.from,
              toUrl: null === ws || void 0 === ws ? void 0 : ws.to,
              sameDocument: String(!0),
              duration: ss.duration
            })
          }
        })), us.subscribe((() => {
          cs.startTracking()
        }))
      }
    };

    function an() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ws = [new zn, new SG, new hu, new EG, new RG, new Yn];
      return !1 !== ss.enablePerformanceInstrumentation && ws.unshift(new Xu), !1 !== ss.enableContentSecurityPolicyInstrumentation && ws.push(new On), !1 !== ss.captureConsole && ws.push(new TG), ws
    }
    var fn = Gs(8950);
    let Nn, Xn;

    function An() {
      const ss = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Nn === ss && Xn || (Xn = new fn.UAParser(ss).getResult(), Nn = ss), Xn
    }
    const dn = () => {
        const {
          browser: ss,
          os: ws,
          ua: Gs
        } = An(), {
          name: us,
          version: ns
        } = ss, {
          name: cs,
          version: Es
        } = ws, Ks = navigator.language, bs = Gs.includes("Mobi"), os = function() {
          if (!us || !ns) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== us && void 0 !== us ? us : tG,
            version: null !== ns && void 0 !== ns ? ns : tG,
            os: `${null!==cs&&void 0!==cs?cs:tG} ${null!==Es&&void 0!==Es?Es:tG}`,
            userAgent: null !== Gs && void 0 !== Gs ? Gs : tG,
            language: null !== Ks && void 0 !== Ks ? Ks : tG,
            mobile: bs,
            brands: null !== os && void 0 !== os ? os : tG,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      sc = () => {
        const {
          name: ss,
          version: ws
        } = An().os;
        if (!ss && !ws) return {};
        const Gs = {};
        return ss && (Gs.name = ss), ws && (Gs.version = ws), {
          os: Gs
        }
      };

    function wc(ss) {
      var ws, Gs, us;
      return {
        id: null !== (ws = null === (Gs = ks.config) || void 0 === Gs || null === (Gs = Gs.sessionTracking) || void 0 === Gs || null === (us = Gs.generateSessionId) || void 0 === us ? void 0 : us.call(Gs)) && void 0 !== ws ? ws : lw(),
        attributes: ss
      }
    }
    const Gc = () => ({
      sdk: {
        name: "faro-web",
        version: cG
      }
    });
    var uc = class extends uG {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let nc = function(ss) {
      return ss.EXCEPTION = "exception", ss.LOG = "log", ss.MEASUREMENT = "measurement", ss.TRACE = "trace", ss.EVENT = "event", ss
    }({});
    const cc = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Ec(ss, ws) {
      var Gs, us;
      if (void 0 === ws) return ss;
      if (void 0 === ss) return {
        resourceSpans: ws
      };
      const ns = null === (Gs = ss.resourceSpans) || void 0 === Gs ? void 0 : Gs[0];
      if (void 0 === ns) return ss;
      const cs = (null === ns || void 0 === ns ? void 0 : ns.scopeSpans) || [],
        Es = (null === ws || void 0 === ws || null === (us = ws[0]) || void 0 === us ? void 0 : us.scopeSpans) || [];
      return wG(wG({}, ss), {}, {
        resourceSpans: [wG(wG({}, ns), {}, {
          scopeSpans: [...cs, ...Es]
        })]
      })
    }

    function Jc(ss) {
      let ws = {
        meta: {}
      };
      return void 0 !== ss[0] && (ws.meta = ss[0].meta), ss.forEach((ss => {
        switch (ss.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Gs = cc[ss.type],
              us = ws[Gs];
            ws = wG(wG({}, ws), {}, {
              [Gs]: void 0 === us ? [ss.payload] : [...us, ss.payload]
            });
            break
          }
          case "trace":
            ws = wG(wG({}, ws), {}, {
              traces: Ec(ws.traces, ss.payload.resourceSpans)
            })
        }
      })), ws
    }
    var Kc = class extends uc {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-console", this.version = cG
      }
      send(ss) {
        var ws;
        return this.unpatchedConsole[null !== (ws = this.options.level) && void 0 !== ws ? ws : mG.DEBUG]("New event", Jc([ss]))
      }
    };
    const jc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      bc = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      oc = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Zc = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Uc = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Pc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function xc(ss) {
      let {
        weekday: ws,
        day: Gs,
        month: us,
        year: ns,
        hour: cs,
        minute: Es,
        second: Ks
      } = ss;
      if (ns < 1900 || Gs < 1 || cs > 23 || Es > 59 || Ks > 60) return;
      const bs = 60 === Ks,
        os = new Date(0);
      return os.setUTCFullYear(ns, us, Gs), os.setUTCHours(cs, Es, bs ? 59 : Ks, 0), os.getUTCDay() === ws && os.getUTCDate() === Gs && os.getUTCMonth() === us && os.getUTCFullYear() === ns && os.getUTCHours() === cs && os.getUTCMinutes() === Es && os.getUTCSeconds() === (bs ? 59 : Ks) ? os.getTime() + (bs ? 1e3 : 0) : void 0
    }
    var qc = class {
      constructor(ss) {
        this.options = ss, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ss = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ws = this.sequence++;
        let Gs = !1;
        return {
          deliver: function() {
            var Gs = fu((function*(Gs) {
              const us = ss.options.getNow();
              let ns, cs = 0;
              for (;;) {
                var Es, Ks, bs;
                const os = ss.options.retry.maxAttempts - cs,
                  Zs = yield ss.runAttempt((() => Gs(os, ss.unloading)), cs > 0);
                if (cs += Zs.attemptsMade, "success" === Zs.kind) return {
                  kind: "success",
                  attempts: cs,
                  elapsedTimeMs: ss.options.getNow() - us
                };
                if (ns = Zs.failure, "terminal" === Zs.kind || ss.unloading) return {
                  kind: "terminal",
                  attempts: cs,
                  elapsedTimeMs: ss.options.getNow() - us,
                  failure: ns
                };
                if (cs >= ss.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: cs,
                  elapsedTimeMs: ss.options.getNow() - us,
                  failure: ns,
                  reason: "retries-exhausted"
                };
                if (null != Zs.retryAfterMs && Zs.retryAfterMs > ss.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: cs,
                  elapsedTimeMs: ss.options.getNow() - us,
                  failure: ns,
                  reason: "retry-after-too-long"
                };
                const Us = Math.min(null !== (Es = Zs.retryAfterMs) && void 0 !== Es ? Es : ss.options.retry.initialBackoffMs * Math.pow(ss.options.retry.backoffMultiplier, cs - 1), ss.options.retry.maxBackoffMs);
                if (null === (Ks = (bs = ss.options).onRetry) || void 0 === Ks || Ks.call(bs, Us, cs + 1), yield ss.waitForTurn(ws, Us)) {
                  const ws = ss.options.retry.maxAttempts - cs,
                    ns = yield ss.runAttempt((() => Gs(ws, !0)));
                  return cs += ns.attemptsMade, {
                    kind: "success" === ns.kind ? "success" : "terminal",
                    attempts: cs,
                    elapsedTimeMs: ss.options.getNow() - us,
                    failure: "success" === ns.kind ? void 0 : ns.failure
                  }
                }
              }
            }));
            return function(ss) {
              return Gs.apply(this, arguments)
            }
          }(),
          release: () => {
            Gs || (Gs = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ss = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ws of ss) ws.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Gs, us) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ws = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ss().then((ss => {
                ws(), Gs(ss)
              }), (ss => {
                ws(), us(ss)
              }))
            },
            isRedelivery: ws
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ss = this.options.getNow(),
            ws = this.attemptQueue.findIndex((ws => {
              let {
                isRedelivery: Gs
              } = ws;
              return this.unloading || !Gs || ss >= this.nextSendAt
            }));
          if (ws < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ss)));
          const [Gs] = this.attemptQueue.splice(ws, 1);
          Gs.isRedelivery && !this.unloading && (this.nextSendAt = ss + 1), Gs.run()
        }
      }
      waitForTurn(ss, ws) {
        const Gs = Math.min(ws * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ws => {
          this.waiting.push({
            sequence: ss,
            readyAt: this.options.getNow() + Gs,
            resolve: ws
          }), this.waiting.sort(((ss, ws) => ss.readyAt === ws.readyAt ? ss.sequence - ws.sequence : ss.readyAt - ws.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ss = this.waiting[0],
          ws = ss.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ws = this.waiting.indexOf(ss);
          ws >= 0 && this.waiting.splice(ws, 1), ss.resolve(!1), this.scheduleNext()
        }), Math.max(0, ws - this.options.getNow()))
      }
    };

    function kc(ss, ws) {
      if (null == ss) return {};
      var Gs, us, ns = function(ss, ws) {
        if (null == ss) return {};
        var Gs = {};
        for (var us in ss)
          if ({}.hasOwnProperty.call(ss, us)) {
            if (ws.includes(us)) continue;
            Gs[us] = ss[us]
          } return Gs
      }(ss, ws);
      if (Object.getOwnPropertySymbols) {
        var cs = Object.getOwnPropertySymbols(ss);
        for (us = 0; us < cs.length; us++) Gs = cs[us], ws.includes(Gs) || {}.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
      }
      return ns
    }

    function Qc(ss) {
      const {
        size: ws,
        concurrency: Gs
      } = ss, us = [];
      let ns = 0;
      const cs = () => {
        if (ns < Gs && us.length) {
          const {
            producer: ss,
            resolve: ws,
            reject: Gs
          } = us.shift();
          ns++, ss().then((ss => {
            ns--, cs(), ws(ss)
          }), (ss => {
            ns--, cs(), Gs(ss)
          }))
        }
      };
      return {
        add: ss => {
          if (us.length + ns >= ws) throw new Error("Task buffer full");
          return new Promise(((ws, Gs) => {
            us.push({
              producer: ss,
              resolve: ws,
              reject: Gs
            }), cs()
          }))
        }
      }
    }
    const Mc = ["headers"],
      lc = ["keepalive", "signal"],
      Cc = new Set([408, 425, 429, 500, 502, 503, 504]),
      mc = new Set([429, 503]);
    let gc = 0,
      rc = 0;
    var Dc = class extends Error {};
    var yc = class extends uc {
      constructor(ss) {
        var ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms;
        super(), this.options = ss, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = cG, this.pendingCustomSends = 0, this.getNow = null !== (ws = ss.getNow) && void 0 !== ws ? ws : Date.now, this.requestTimeoutMs = null !== (Gs = ss.requestTimeoutMs) && void 0 !== Gs ? Gs : 1e4, this.compressionEnabled = null !== (us = ss.requestCompression) && void 0 !== us && us && "undefined" !== typeof CompressionStream, ss.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new qc({
          bufferSize: null !== (ns = ss.bufferSize) && void 0 !== ns ? ns : 30,
          concurrency: null !== (cs = ss.concurrency) && void 0 !== cs ? cs : 5,
          retry: {
            maxAttempts: null !== (Es = null === (Ks = ss.retry) || void 0 === Ks ? void 0 : Ks.maxAttempts) && void 0 !== Es ? Es : 3,
            initialBackoffMs: null !== (bs = null !== (os = null === (Zs = ss.retry) || void 0 === Zs ? void 0 : Zs.initialBackoffMs) && void 0 !== os ? os : ss.defaultRateLimitBackoffMs) && void 0 !== bs ? bs : 1e3,
            maxBackoffMs: null !== (Us = null === (Ps = ss.retry) || void 0 === Ps ? void 0 : Ps.maxBackoffMs) && void 0 !== Us ? Us : 3e4,
            backoffMultiplier: null !== (xs = null === (qs = ss.retry) || void 0 === qs ? void 0 : qs.backoffMultiplier) && void 0 !== xs ? xs : 2
          },
          getNow: this.getNow,
          getRandom: null !== (ks = ss.getRandom) && void 0 !== ks ? ks : Math.random,
          onRetry: (ss, ws) => {
            this.logDebug(`Retrying failed request after ${ss}ms. Attempt ${ws}.`)
          }
        }), this.customPromiseBuffer = Qc({
          size: null !== (Qs = ss.bufferSize) && void 0 !== Qs ? Qs : 30,
          concurrency: null !== (Ms = ss.concurrency) && void 0 !== Ms ? Ms : 5
        }), this.defaultPromiseBuffer = {
          add: ss => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ss);
            const ws = this.deliveryQueue.reserve();
            if (!ws) throw new Error("Task buffer full");
            return this.runBufferedTask(ws, ss)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ss => {
          ss.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ss) {
        var ws = this;
        return fu((function*() {
          const Gs = ws.promiseBuffer;
          if (Gs !== ws.defaultPromiseBuffer || Gs.add !== ws.defaultBufferAdd) {
            ws.pendingCustomSends++;
            try {
              yield Gs.add((() => ws.deliver(ss)))
            } catch (us) {
              ws.logError("Permanent delivery failure", {
                error: us,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ws.pendingCustomSends--
            }
          } else yield ws.deliver(ss)
        }))()
      }
      runBufferedTask(ss, ws) {
        return fu((function*() {
          let Gs;
          try {
            return yield ss.deliver(fu((function*() {
              return Gs = yield ws(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Gs
          } finally {
            ss.release()
          }
        }))()
      }
      deliver(ss) {
        var ws = this;
        return fu((function*() {
          const Gs = ws.deliveryQueue.reserve();
          if (Gs) try {
            const us = yield ws.prepareRequest(ss), ns = yield Gs.deliver(((ss, Gs) => ws.performAttempt(us, ss, Gs)));
            "terminal" === ns.kind && ws.logError("retries-exhausted" === ns.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Uw(Uw({}, ns.failure), {}, {
              reason: ns.reason,
              attempts: ns.attempts,
              elapsedTimeMs: ns.elapsedTimeMs
            }))
          } catch (us) {
            ws.logError("Permanent delivery failure", {
              error: us,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Gs.release()
          } else ws.logError("Permanent delivery failure", {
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
        var ws = this;
        return fu((function*() {
          var Gs, us;
          const ns = Jc(ss),
            cs = null === (Gs = ns.meta.session) || void 0 === Gs ? void 0 : Gs.id,
            Es = JSON.stringify(ns),
            Ks = null !== (us = ws.options.requestOptions) && void 0 !== us ? us : {},
            {
              headers: bs = {}
            } = Ks,
            os = kc(Ks, Mc),
            {
              keepalive: Zs,
              signal: Us
            } = os,
            Ps = kc(os, lc),
            xs = {};
          for (const [ss, ws] of Object.entries(bs)) xs[ss] = "function" === typeof ws ? yield ws(): ws;
          let qs = Es,
            ks = function(ss) {
              return "undefined" === typeof TextEncoder ? ss.length : (new TextEncoder).encode(ss).byteLength
            }(Es);
          const Qs = {};
          return ws.compressionEnabled && (qs = yield ws.compress(Es), ks = qs.size, Qs["Content-Encoding"] = "gzip"), {
            bodySize: ks,
            sessionId: cs,
            requestInit: Uw({
              method: "POST",
              headers: Uw(Uw(Uw(Uw(Uw({
                "Content-Type": "application/json"
              }, Qs), xs), ws.options.apiKey ? {
                "x-api-key": ws.options.apiKey
              } : {}), cs ? {
                "x-faro-session-id": cs
              } : {}), {}, {
                "Idempotency-Key": lw(20)
              }),
              body: qs
            }, Ps)
          }
        }))()
      }
      performAttempt(ss, ws, Gs) {
        var us = this;
        return fu((function*() {
          var ns;
          const cs = null === (ns = us.options.requestOptions) || void 0 === ns ? void 0 : ns.signal;
          if (null === cs || void 0 === cs ? void 0 : cs.aborted) return {
            kind: "terminal",
            failure: {
              error: cs.reason
            },
            attemptsMade: 0
          };
          let Es = 0;
          try {
            var Ks;
            const ns = yield us.fetchWithKeepaliveFallback(ss.requestInit, ss.bodySize, !!Gs || (null === (Ks = us.options.requestOptions) || void 0 === Ks ? void 0 : Ks.keepalive), ws, (() => Es++));
            if (us.handleResponse(ns, ss.sessionId), ns.status >= 200 && ns.status < 300) return {
              kind: "success",
              attemptsMade: Es
            };
            const cs = {
              status: ns.status
            };
            return !Cc.has(ns.status) || Gs ? {
              kind: "terminal",
              failure: cs,
              attemptsMade: Es
            } : {
              kind: "retry",
              failure: cs,
              attemptsMade: Es,
              retryAfterMs: mc.has(ns.status) ? us.getRetryAfterDelayMs(ns) : void 0
            }
          } catch (bs) {
            const ss = {
              error: bs
            };
            return (null === cs || void 0 === cs ? void 0 : cs.aborted) || !us.isFetchNetworkError(bs) || Gs ? {
              kind: "terminal",
              failure: ss,
              attemptsMade: Es
            } : {
              kind: "retry",
              failure: ss,
              attemptsMade: Es
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ss, ws, Gs, us, ns) {
        var cs = this;
        return fu((function*() {
          const Es = cs.getNow(),
            Ks = cs.reserveKeepalive(ws, Gs);
          try {
            return yield cs.fetchWithTimeout(Uw(Uw({}, ss), {}, {
              keepalive: Ks.keepalive
            }), cs.requestTimeoutMs, ns)
          } catch (os) {
            var bs;
            if (Ks.keepalive && us > 1 && cs.isFetchNetworkError(os) && !(os instanceof Dc) && !(null === (bs = cs.options.requestOptions) || void 0 === bs || null === (bs = bs.signal) || void 0 === bs ? void 0 : bs.aborted)) {
              cs.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ws = cs.requestTimeoutMs - (cs.getNow() - Es);
              return cs.fetchWithTimeout(Uw(Uw({}, ss), {}, {
                keepalive: !1
              }), ws, ns)
            }
            throw os
          } finally {
            Ks.release()
          }
        }))()
      }
      fetchWithTimeout(ss, ws, Gs) {
        var us = this;
        return fu((function*() {
          var ns;
          const cs = null === (ns = us.options.requestOptions) || void 0 === ns ? void 0 : ns.signal;
          if (us.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Gs(), fetch(us.options.url, Uw(Uw({}, ss), {}, {
            signal: cs
          }));
          if (ws <= 0) throw new Dc("Request timed out");
          const Es = new AbortController,
            Ks = () => Es.abort(null === cs || void 0 === cs ? void 0 : cs.reason);
          null === cs || void 0 === cs || cs.addEventListener("abort", Ks, {
            once: !0
          });
          let bs = !1;
          const os = setTimeout((() => {
            bs = !0, Es.abort()
          }), ws);
          try {
            return Gs(), yield fetch(us.options.url, Uw(Uw({}, ss), {}, {
              signal: Es.signal
            }))
          } catch (Zs) {
            if (bs && !(null === cs || void 0 === cs ? void 0 : cs.aborted)) throw new Dc("Request timed out");
            throw Zs
          } finally {
            clearTimeout(os), null === cs || void 0 === cs || cs.removeEventListener("abort", Ks)
          }
        }))()
      }
      getRetryAfterDelayMs(ss) {
        const ws = ss.headers.get("Retry-After");
        if (!ws) return;
        if (/^\d+$/.test(ws)) {
          const ss = 1e3 * Number(ws);
          return Number.isFinite(ss) ? ss : Number.POSITIVE_INFINITY
        }
        const Gs = this.getNow(),
          us = function(ss, ws) {
            const Gs = jc.exec(ss);
            if (Gs) {
              const [, ss, ws, us, ns, cs, Es, Ks] = Gs;
              return xc({
                weekday: Zc.indexOf(ss),
                day: Number(ws),
                month: Pc.indexOf(us),
                year: Number(ns),
                hour: Number(cs),
                minute: Number(Es),
                second: Number(Ks)
              })
            }
            const us = bc.exec(ss);
            if (us) {
              const [, ss, Gs, Es, Ks, bs, os, Zs] = us, Us = new Date(ws);
              if (Number.isNaN(Us.getTime())) return;
              const Ps = Us.getUTCFullYear();
              let xs = 100 * Math.floor(Ps / 100) + Number(Ks);
              xs < Ps && (xs += 100);
              const qs = Pc.indexOf(Es),
                ks = {
                  month: qs,
                  day: Number(Gs),
                  hour: Number(bs),
                  minute: Number(os),
                  second: Number(Zs),
                  millisecond: 0
                },
                Qs = {
                  month: Us.getUTCMonth(),
                  day: Us.getUTCDate(),
                  hour: Us.getUTCHours(),
                  minute: Us.getUTCMinutes(),
                  second: Us.getUTCSeconds(),
                  millisecond: Us.getUTCMilliseconds()
                };
              return (xs > Ps + 50 || xs === Ps + 50 && (cs = Qs, ((ns = ks).month - cs.month || ns.day - cs.day || ns.hour - cs.hour || ns.minute - cs.minute || ns.second - cs.second || ns.millisecond - cs.millisecond) > 0)) && (xs -= 100), xc({
                weekday: Uc.indexOf(ss),
                day: Number(Gs),
                month: qs,
                year: xs,
                hour: Number(bs),
                minute: Number(os),
                second: Number(Zs)
              })
            }
            var ns, cs;
            const Es = oc.exec(ss);
            if (!Es) return;
            const [, Ks, bs, os, Zs, Us, Ps, xs, qs] = Es;
            return xc({
              weekday: Zc.indexOf(Ks),
              day: Number(null !== os && void 0 !== os ? os : Zs),
              month: Pc.indexOf(bs),
              year: Number(qs),
              hour: Number(Us),
              minute: Number(Ps),
              second: Number(xs)
            })
          }(ws, Gs);
        return null == us ? void 0 : Math.max(0, us - Gs)
      }
      reserveKeepalive(ss, ws) {
        if (!1 === ws || ss > 6e4 || gc + ss > 6e4 || rc >= 9) return {
          keepalive: !1,
          release: aw
        };
        gc += ss, rc++;
        let Gs = !1;
        return {
          keepalive: !0,
          release: () => {
            Gs || (Gs = !0, gc -= ss, rc--)
          }
        }
      }
      handleResponse(ss, ws) {
        202 === ss.status && "invalid" === ss.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ws), ss.text().catch(aw)
      }
      isFetchNetworkError(ss) {
        return ss instanceof TypeError || ss instanceof Dc || ss instanceof DOMException && "AbortError" === ss.name
      }
      compress(ss) {
        return fu((function*() {
          const ws = [],
            Gs = new ReadableStream({
              start(ws) {
                ws.enqueue((new TextEncoder).encode(ss)), ws.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ss,
              value: us
            } = yield Gs.read();
            if (ss) return new Blob(ws);
            ws.push(us)
          }
        }))()
      }
      extendFaroSession(ss, ws, Gs) {
        var us, ns;
        const cs = ss.sessionTracking;
        if (!(null === cs || void 0 === cs ? void 0 : cs.enabled)) return void ws("Session expired.");
        const {
          fetchUserSession: Es,
          storeUserSession: Ks
        } = Yw(cs), bs = null === (us = this.metas.value.session) || void 0 === us ? void 0 : us.id, os = null === (ns = Es()) || void 0 === ns ? void 0 : ns.sessionId;
        Gs && Gs === bs && Gs === os ? (Bw({
          fetchUserSession: Es,
          storeUserSession: Ks
        })({
          forceSessionExtend: !0
        }), ws("Session expired; created new session.")) : ws("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Fc = () => {
      const ss = window.k6;
      return {
        k6: Uw({
          isK6Browser: !0
        }, (null === ss || void 0 === ss ? void 0 : ss.testRunId) && {
          testRunId: null === ss || void 0 === ss ? void 0 : ss.testRunId
        })
      }
    };
    let zc, Oc;

    function Ic() {
      let {
        generatePageId: ss,
        initialPageMeta: ws
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Gs = location.href;
        return Is(ss) && zc !== Gs && (zc = Gs, Oc = ss(location)), {
          page: Uw(Uw({
            url: Gs
          }, Oc ? {
            id: Oc
          } : {}), ws)
        }
      }
    }

    function ec() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GG,
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gs = Nw;
      return ws > 0 && (Gs.error = ws >= 1 ? function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        ss.error(`${Gs.prefix}\n`, ...us)
      } : aw, Gs.warn = ws >= 2 ? function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        ss.warn(`${Gs.prefix}\n`, ...us)
      } : aw, Gs.info = ws >= 3 ? function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        ss.info(`${Gs.prefix}\n`, ...us)
      } : aw, Gs.debug = ws >= 4 ? function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        ss.debug(`${Gs.prefix}\n`, ...us)
      } : aw), Gs
    }
    const Bc = "faro",
      Hc = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Tc = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function hc(ss) {
      var ws, Gs, ns, cs, Es, Ks;
      const bs = [],
        Zs = ec(ss.unpatchedConsole, ss.internalLoggerLevel);
      ss.transports ? ((ss.url || ss.apiKey) && Zs.error('if "transports" is defined, "url" and "apiKey" should not be defined'), bs.push(...ss.transports)) : ss.url ? bs.push(new yc({
        url: ss.url,
        apiKey: ss.apiKey,
        requestCompression: ss.requestCompression
      })) : Zs.error('either "url" or "transports" must be defined');
      const {
        dedupe: Us = !0,
        eventDomain: Ps = us,
        globalObjectKey: xs = Bc,
        instrumentations: qs = an(),
        internalLoggerLevel: ks = Xw,
        isolate: Qs = !1,
        logArgsSerializer: Ms = HG,
        metas: ls = tc(ss),
        paused: Cs = !1,
        preventGlobalExposure: ms = !1,
        unpatchedConsole: gs = GG,
        url: rs,
        experimental: Ds
      } = ss, ys = kc(ss, Tc), Fs = null !== (ws = null === Ds || void 0 === Ds ? void 0 : Ds.trackNavigation) && void 0 !== ws && ws, zs = {
        dataAttributeName: sn(null !== (Gs = null === (ns = ss.userActionsInstrumentation) || void 0 === ns ? void 0 : ns.dataAttributeName) && void 0 !== Gs ? Gs : Au),
        excludeItem: null === (cs = ss.userActionsInstrumentation) || void 0 === cs ? void 0 : cs.excludeItem,
        initialActivityTimeout: wn(null === (Es = ss.userActionsInstrumentation) || void 0 === Es ? void 0 : Es.initialActivityTimeout, 100, (ss => Zs.warn(ss)))
      };
      return Uw(Uw({}, ys), {}, {
        batching: Uw(Uw({}, Hc), ss.batching),
        dedupe: Us,
        globalObjectKey: xs,
        instrumentations: Sc(qs, ss),
        internalLoggerLevel: ks,
        isolate: Qs,
        logArgsSerializer: Ms,
        metas: ls,
        parseStacktrace: QG,
        paused: Cs,
        preventGlobalExposure: ms,
        transports: bs,
        unpatchedConsole: gs,
        eventDomain: Ps,
        ignoreUrls: [...null !== (Ks = ss.ignoreUrls) && void 0 !== Ks ? Ks : [], ...rs ? [rs] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Uw(Uw(Uw({}, os), ss.sessionTracking), Rc({
          trackGeolocation: ss.trackGeolocation,
          sessionTracking: ss.sessionTracking
        })),
        userActionsInstrumentation: zs,
        experimental: {
          trackNavigation: Fs
        }
      })
    }

    function Sc(ss, ws) {
      let {
        experimental: Gs
      } = ws;
      var us;
      const ns = null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.trackNavigation) && void 0 !== us && us;
      return ss.filter((ss => !("@grafana/faro-web-sdk:instrumentation-navigation" === ss.name && !ns)))
    }

    function tc(ss) {
      var ws, Gs, us;
      const {
        page: ns,
        generatePageId: cs
      } = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.pageTracking) && void 0 !== ws ? ws : {}, Es = [dn, sc, Ic({
        generatePageId: cs,
        initialPageMeta: ns
      }), ...null !== (Gs = ss.metas) && void 0 !== Gs ? Gs : [], Gc];
      return Os(null === (us = window) || void 0 === us ? void 0 : us.k6) ? [...Es, Fc] : Es
    }

    function Rc(ss) {
      let {
        trackGeolocation: ws,
        sessionTracking: Gs
      } = ss;
      var us;
      const ns = {};
      return Fs(ws) && (ns.geoLocationTrackingEnabled = ws), Ns(ns) ? {} : {
        session: Uw(Uw({}, null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.session) && void 0 !== us ? us : {}), {}, {
          overrides: ns
        })
      }
    }
    const Wc = new WeakSet;

    function Vc(ss) {
      return Wc.add(ss), ss
    }

    function Lc(ss, ws) {
      if (ss.capture) return Vc(ss.capture(ws));
      const Gs = Vc(ss.value);
      return null === ws || void 0 === ws || ws(), Gs
    }

    function pc(ss) {
      const ws = `__faroBundleId_${ss}`,
        Gs = null === Zs || void 0 === Zs ? void 0 : Zs[ws];
      if ("string" === typeof Gs && "" !== Gs) return Gs;
      const us = "undefined" !== typeof window ? window[ws] : void 0;
      return "string" === typeof us && "" !== us ? us : void 0
    }

    function vc(ss) {
      var ws, Gs;
      const us = ss.config.app.name,
        ns = us ? function(ss) {
          return null === Zs || void 0 === Zs ? void 0 : Zs[`__faroGitHash_${ss}`]
        }(us) : void 0,
        cs = {
          sdk: {
            version: cG,
            name: "faro"
          },
          app: wG({
            bundleId: us && pc(us)
          }, void 0 !== ns ? {
            gitHash: ns
          } : {})
        },
        Es = null === (ws = ss.config.sessionTracking) || void 0 === ws ? void 0 : ws.session;
      Es && ss.api.setSession(Es), ss.config.app && (cs.app = wG(wG({}, ss.config.app), cs.app)), ss.config.user && (cs.user = ss.config.user), ss.config.view && (cs.view = ss.config.view), ss.metas.add(cs, ...null !== (Gs = ss.config.metas) && void 0 !== Gs ? Gs : [])
    }
    var Yc = class {
      constructor(ss, ws) {
        var Gs, us;
        this.signalBuffer = [], this.itemLimit = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.itemLimit) && void 0 !== Gs ? Gs : 50, this.sendTimeout = null !== (us = null === ws || void 0 === ws ? void 0 : ws.sendTimeout) && void 0 !== us ? us : 250, this.paused = (null === ws || void 0 === ws ? void 0 : ws.paused) || !1, this.sendFn = ss, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const ws = new Map;
        return ss.forEach((ss => {
          const Gs = JSON.stringify(ss.meta);
          let us = ws.get(Gs);
          us = void 0 === us ? [ss] : [...us, ss], ws.set(Gs, us)
        })), Array.from(ws.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ss = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ss).forEach(this.sendFn)
        } catch (ws) {
          throw this.signalBuffer = [...ss, ...this.signalBuffer], this.trimBufferToLimit(), ws
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function ac(ss, ws, Gs, us) {
      var ns;
      ws.debug("Initializing transports");
      const cs = [];
      let Es = [];
      const Ks = ss => {
        let ws = ss;
        for (const us of Es) {
          const ss = ws.map(us).filter(Boolean);
          if (0 === ss.length) return [];
          ws = fc(ss, Gs)
        }
        return ws
      };
      let bs;
      (null === (ns = Gs.batching) || void 0 === ns ? void 0 : ns.enabled) && (bs = new Yc((ss => {
        const Gs = Ks(ss);
        if (0 !== Gs.length)
          for (const us of cs) ws.debug(`Transporting item using ${us.name}\n`, Gs), us.isBatched() && us.send(Gs)
      }), {
        sendTimeout: Gs.batching.sendTimeout,
        itemLimit: Gs.batching.itemLimit,
        paused: Gs.paused
      }));
      return {
        add: function() {
          ws.debug("Adding transports");
          for (var ns = arguments.length, Es = new Array(ns), Ks = 0; Ks < ns; Ks++) Es[Ks] = arguments[Ks];
          Es.forEach((ns => {
            ws.debug(`Adding "${ns.name}" transport`), cs.some((ss => ss === ns)) ? ws.warn(`Transport ${ns.name} is already added`) : (ns.unpatchedConsole = ss, ns.internalLogger = ws, ns.config = Gs, ns.metas = us, cs.push(ns))
          }))
        },
        addBeforeSendHooks: function() {
          ws.debug("Adding beforeSendHooks\n", Es);
          for (var ss = arguments.length, Gs = new Array(ss), us = 0; us < ss; us++) Gs[us] = arguments[us];
          Gs.forEach((ss => {
            ss && Es.push(ss)
          }))
        },
        getBeforeSendHooks: () => [...Es],
        execute: ss => {
          var ns;
          if (!Gs.paused && pw(us).shouldCapture()) {
            if (Us = ss.meta, !Wc.has(Us)) {
              var Es, os, Zs;
              const ws = null === (Es = us.value.session) || void 0 === Es ? void 0 : Es.id,
                ns = Lc(us);
              if (Gs.paused) return;
              const cs = wG({}, ss.meta);
              (null === (os = cs.session) || void 0 === os ? void 0 : os.id) === ws && (null === (Zs = ns.session) || void 0 === Zs ? void 0 : Zs.id) !== ws && (void 0 === ns.session ? delete cs.session : cs.session = ns.session), ss = wG(wG({}, ss), {}, {
                meta: Vc(cs)
              })
            }
            var Us;
            (null === (ns = Gs.batching) || void 0 === ns ? void 0 : ns.enabled) && (null === bs || void 0 === bs || bs.addItem(ss)), (ss => {
              var us;
              if ((null === (us = Gs.batching) || void 0 === us ? void 0 : us.enabled) && cs.every((ss => ss.isBatched()))) return;
              const [ns] = Ks([ss]);
              if (void 0 !== ns)
                for (const Ks of cs) {
                  var Es;
                  ws.debug(`Transporting item using ${Ks.name}\n`, ns), Ks.isBatched() ? (null === (Es = Gs.batching) || void 0 === Es ? void 0 : Es.enabled) || Ks.send([ns]) : Ks.send(ns)
                }
            })(ss)
          }
        },
        isPaused: () => Gs.paused,
        pause: () => {
          ws.debug("Pausing transports"), null === bs || void 0 === bs || bs.pause(), Gs.paused = !0
        },
        remove: function() {
          ws.debug("Removing transports");
          for (var ss = arguments.length, Gs = new Array(ss), us = 0; us < ss; us++) Gs[us] = arguments[us];
          Gs.forEach((ss => {
            ws.debug(`Removing "${ss.name}" transport`);
            const Gs = cs.indexOf(ss); - 1 !== Gs ? cs.splice(Gs, 1) : ws.warn(`Transport "${ss.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ss = arguments.length, Gs = new Array(ss), us = 0; us < ss; us++) Gs[us] = arguments[us];
          ws.debug("Removing beforeSendHooks"), Es = Es.filter((ss => !Gs.includes(ss)))
        },
        get transports() {
          return [...cs]
        },
        unpause: () => {
          ws.debug("Unpausing transports"), null === bs || void 0 === bs || bs.start(), Gs.paused = !1
        }
      }
    }

    function fc(ss, ws) {
      if (ws.preserveOriginalError)
        for (const Gs of ss) "exception" === Gs.type && delete Gs.payload.originalError;
      return ss
    }
    let Nc = GG;

    function Xc(ss) {
      var ws;
      return Nc = null !== (ws = ss.unpatchedConsole) && void 0 !== ws ? ws : Nc, Nc
    }
    let Ac, dc = Nw;

    function ic(ss, ws) {
      return dc = ec(ss, ws.internalLoggerLevel), dc
    }

    function sE(ss) {
      let {
        internalLogger: ws,
        config: Gs,
        metas: us,
        transports: ns,
        tracesApi: cs,
        userActionsApi: Es
      } = ss;
      var Ks;
      ws.debug("Initializing exceptions API");
      let bs = null;
      Ac = null !== (Ks = Gs.parseStacktrace) && void 0 !== Ks ? Ks : Ac;
      const os = ss => {
          ws.debug("Changing stacktrace parser"), Ac = null !== ss && void 0 !== ss ? ss : Ac
        },
        {
          ignoreErrors: Zs = [],
          preserveOriginalError: Us
        } = Gs;
      return os(Gs.parseStacktrace), {
        changeStacktraceParser: os,
        getStacktraceParser: () => Ac,
        pushError: function(ss) {
          let {
            skipDedupe: Ks,
            stackFrames: os,
            type: Ps,
            context: xs,
            spanContext: qs,
            timestampOverwriteMs: ks,
            originalError: Qs,
            fingerprint: Ms,
            fatal: ls
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ss, ws) {
              const {
                message: Gs,
                name: us,
                stack: ns
              } = ws;
              return cs = ss, Es = Gs + " " + us + " " + ns, cs.some((ss => rs(ss) ? Es.includes(ss) : !!Es.match(ss)));
              var cs, Es
            }(Zs, null !== Qs && void 0 !== Qs ? Qs : ss)) try {
            var Cs, ms;
            if (!pw(us).shouldCapture()) return;
            const Zs = Rw(wG(wG({}, function(ss) {
                let ws = ss.cause;
                Rs(ws) ? ws = ss.cause.toString() : null !== ws && (Os(ss.cause) || es(ss.cause)) ? ws = tw(ss.cause) : null != ws && (ws = ss.cause.toString());
                return null == ws ? {} : {
                  cause: ws
                }
              }(null !== Qs && void 0 !== Qs ? Qs : ss)), null !== xs && void 0 !== xs ? xs : {})),
              rs = wG(wG(wG(wG({
                type: Ps || ss.name || "Error",
                value: ss.message,
                timestamp: ks ? Qw(ks) : kw(),
                trace: qs ? {
                  trace_id: qs.traceId,
                  span_id: qs.spanId
                } : cs.getTraceContext()
              }, Ns(Zs) ? {} : {
                context: Zs
              }), Us ? {
                originalError: Qs
              } : {}), Ms ? {
                fingerprint: Ms
              } : {}), void 0 !== ls ? {
                fatal: ls
              } : {});
            os = null !== (Cs = os) && void 0 !== Cs ? Cs : ss.stack ? null === Ac || void 0 === Ac ? void 0 : Ac(ss).frames : void 0, (null === os || void 0 === os ? void 0 : os.length) && (rs.stacktrace = {
              frames: os
            });
            const Ds = {
              type: rs.type,
              value: rs.value,
              stacktrace: rs.stacktrace,
              context: rs.context,
              fingerprint: rs.fingerprint,
              fatal: null !== (ms = rs.fatal) && void 0 !== ms && ms
            };
            if (!Ks && Gs.dedupe && !gs(bs) && Cw(Ds, bs)) return void ws.debug("Skipping error push because it is the same as the last one\n", rs);
            const ys = bs,
              Fs = Lc(us);
            if (bs !== ys && !Ks && Gs.dedupe && Cw(Ds, bs)) return;
            bs = Ds;
            const zs = {
              meta: Fs,
              payload: rs,
              type: "exception"
            };
            ws.debug("Pushing exception\n", zs), Fn(Es.getActiveUserAction(), zs) || ns.execute(zs)
          } catch (Ds) {
            ws.error("Error pushing event", Ds)
          }
        }
      }
    }

    function wE(ss, ws, Gs, us, ns) {
      ws.debug("Initializing API");
      let cs = null;
      const Es = function(ss) {
          let {
            transports: ws,
            internalLogger: Gs,
            config: us,
            pushEvent: ns
          } = ss;
          var cs;
          const Es = null === (cs = us.userActionsInstrumentation) || void 0 === cs ? void 0 : cs.excludeItem;
          let Ks;
          const bs = () => Ks;
          return {
            startUserAction: (ss, us, cs) => {
              if (void 0 === bs()) {
                const Gs = new Dn({
                  name: ss,
                  transports: ws,
                  attributes: us,
                  trigger: (null === cs || void 0 === cs ? void 0 : cs.triggerName) || "faroApiCall",
                  importance: (null === cs || void 0 === cs ? void 0 : cs.importance) || gn.Normal,
                  trackUserActionsExcludeItem: Es,
                  pushEvent: ns
                });
                return Gs.filter((ss => [3, 2].includes(ss))).first().subscribe((() => {
                  Ks = void 0
                })), yn.notify({
                  type: mn,
                  userAction: Gs,
                  initialActivityTimeout: null === cs || void 0 === cs ? void 0 : cs.initialActivityTimeout
                }), Ks = Gs, Ks
              }
              Gs.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: bs
          }
        }({
          transports: ns,
          config: Gs,
          internalLogger: ws,
          pushEvent: (ss, Gs, us, ns) => {
            cs ? cs(ss, Gs, us, ns) : ws.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ss,
              attributes: Gs,
              domain: us,
              options: ns
            })
          }
        }),
        Ks = function(ss, ws, Gs, us, ns) {
          let cs;
          return ws.debug("Initializing traces API"), {
            getOTEL: () => cs,
            getTraceContext: () => {
              const ss = null === cs || void 0 === cs ? void 0 : cs.trace.getSpanContext(cs.context.active());
              return ss ? {
                trace_id: ss.traceId,
                span_id: ss.spanId
              } : void 0
            },
            initOTEL: (ss, Gs) => {
              ws.debug("Initializing OpenTelemetry"), cs = {
                trace: ss,
                context: Gs
              }
            },
            isOTELInitialized: () => !!cs,
            pushTraces: ss => {
              try {
                if (!pw(us).shouldCapture()) return;
                const Gs = {
                  type: "trace",
                  payload: ss,
                  meta: Lc(us)
                };
                ws.debug("Pushing trace\n", Gs), ns.execute(Gs)
              } catch (Gs) {
                ws.error("Error pushing trace\n", Gs)
              }
            }
          }
        }(0, ws, 0, us, ns),
        bs = {
          unpatchedConsole: ss,
          internalLogger: ws,
          userActionsApi: Es,
          config: Gs,
          metas: us,
          transports: ns,
          tracesApi: Ks
        },
        os = function(ss) {
          let {
            internalLogger: ws,
            config: Gs,
            metas: us,
            transports: ns,
            tracesApi: cs,
            userActionsApi: Es
          } = ss, Ks = null;
          return {
            pushEvent: function(ss, bs, os) {
              let {
                skipDedupe: Zs,
                spanContext: Us,
                timestampOverwriteMs: Ps,
                customPayloadTransformer: xs = ss => ss
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!pw(us).shouldCapture()) return;
                const qs = Rw(bs),
                  ks = xs({
                    name: ss,
                    domain: null !== os && void 0 !== os ? os : Gs.eventDomain,
                    attributes: Ns(qs) ? void 0 : qs,
                    timestamp: Ps ? Qw(Ps) : kw(),
                    trace: Us ? {
                      trace_id: Us.traceId,
                      span_id: Us.spanId
                    } : cs.getTraceContext()
                  }),
                  Qs = {
                    name: ks.name,
                    attributes: ks.attributes,
                    domain: ks.domain
                  };
                if (!Zs && Gs.dedupe && !gs(Ks) && Cw(Qs, Ks)) return void ws.debug("Skipping event push because it is the same as the last one\n", ks);
                const Ms = Ks,
                  ls = Lc(us);
                if (Ks !== Ms && !Zs && Gs.dedupe && Cw(Qs, Ks)) return;
                Ks = Qs;
                const Cs = {
                  meta: ls,
                  payload: ks,
                  type: "event"
                };
                ws.debug("Pushing event\n", Cs), Fn(Es.getActiveUserAction(), Cs) || ns.execute(Cs)
              } catch (qs) {
                ws.error("Error pushing event", qs)
              }
            }
          }
        }(bs);
      return cs = os.pushEvent, wG(wG(wG(wG(wG(wG(wG({}, Ks), sE(bs)), function(ss) {
        let ws, Gs, us, ns, {
          internalLogger: cs,
          metas: Es
        } = ss;
        cs.debug("Initializing meta API");
        const Ks = ss => {
            Gs && Es.remove(Gs), Gs = {
              user: ss
            }, Es.add(Gs)
          },
          bs = (ss, Gs) => {
            var us;
            const ns = null === Gs || void 0 === Gs ? void 0 : Gs.overrides,
              cs = ns ? {
                overrides: wG(wG({}, null === ws || void 0 === ws || null === (us = ws.session) || void 0 === us ? void 0 : us.overrides), ns)
              } : {};
            ws && Es.remove(ws), ws = {
              session: wG(wG({}, Ns(ss) ? void 0 : ss), cs)
            }, Es.add(ws)
          },
          os = (ss, ws) => {
            pw(Es).notifySessionUpdate({
              type: "replace",
              session: ss,
              overrides: null === ws || void 0 === ws ? void 0 : ws.overrides
            }), bs(ss, ws)
          },
          Zs = () => Es.value.session,
          Us = () => Es.value.page;
        return {
          setUser: Ks,
          resetUser: Ks,
          setSession: os,
          resetSession: os,
          getSession: Zs,
          setView: (ss, ws) => {
            var Gs;
            if ((null === ws || void 0 === ws ? void 0 : ws.overrides) && (pw(Es).notifySessionUpdate({
                type: "overrides",
                overrides: ws.overrides
              }), bs(Zs(), {
                overrides: ws.overrides
              })), (null === us || void 0 === us || null === (Gs = us.view) || void 0 === Gs ? void 0 : Gs.name) === (null === ss || void 0 === ss ? void 0 : ss.name)) return;
            const ns = us;
            us = {
              view: ss
            }, Es.add(us), ns && Es.remove(ns)
          },
          getView: () => Es.value.view,
          setPage: ss => {
            var ws;
            const Gs = rs(ss) ? wG(wG({}, null !== (ws = null === ns || void 0 === ns ? void 0 : ns.page) && void 0 !== ws ? ws : Us()), {}, {
              id: ss
            }) : ss;
            ns && Es.remove(ns), ns = {
              page: Gs
            }, Es.add(ns)
          },
          getPage: Us
        }
      }(bs)), function(ss) {
        let {
          internalLogger: ws,
          config: Gs,
          metas: us,
          transports: ns,
          tracesApi: cs,
          userActionsApi: Es
        } = ss;
        var Ks;
        ws.debug("Initializing logs API");
        let bs = null;
        const os = null !== (Ks = Gs.logArgsSerializer) && void 0 !== Ks ? Ks : HG;
        return {
          pushLog: function(ss) {
            let {
              context: Ks,
              level: Zs,
              skipDedupe: Us,
              spanContext: Ps,
              timestampOverwriteMs: xs
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!pw(us).shouldCapture()) return;
              const qs = Rw(Ks),
                ks = {
                  message: os(ss),
                  level: null !== Zs && void 0 !== Zs ? Zs : "log",
                  context: Ns(qs) ? void 0 : qs,
                  timestamp: xs ? Qw(xs) : kw(),
                  trace: Ps ? {
                    trace_id: Ps.traceId,
                    span_id: Ps.spanId
                  } : cs.getTraceContext()
                },
                Qs = {
                  message: ks.message,
                  level: ks.level,
                  context: ks.context
                };
              if (!Us && Gs.dedupe && !gs(bs) && Cw(Qs, bs)) return void ws.debug("Skipping log push because it is the same as the last one\n", ks);
              const Ms = bs,
                ls = Lc(us);
              if (bs !== Ms && !Us && Gs.dedupe && Cw(Qs, bs)) return;
              bs = Qs;
              const Cs = {
                type: "log",
                payload: ks,
                meta: ls
              };
              ws.debug("Pushing log\n", Cs), Fn(Es.getActiveUserAction(), Cs) || ns.execute(Cs)
            } catch (qs) {
              ws.error("Error pushing log\n", qs)
            }
          }
        }
      }(bs)), function(ss) {
        let {
          internalLogger: ws,
          config: Gs,
          metas: us,
          transports: ns,
          tracesApi: cs,
          userActionsApi: Es
        } = ss;
        ws.debug("Initializing measurements API");
        let Ks = null;
        return {
          pushMeasurement: function(ss) {
            let {
              skipDedupe: bs,
              context: os,
              spanContext: Zs,
              timestampOverwriteMs: Us
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!pw(us).shouldCapture()) return;
              const Ps = Rw(os),
                xs = wG(wG({}, ss), {}, {
                  trace: Zs ? {
                    trace_id: Zs.traceId,
                    span_id: Zs.spanId
                  } : cs.getTraceContext(),
                  timestamp: Us ? Qw(Us) : kw(),
                  context: Ns(Ps) ? void 0 : Ps
                }),
                qs = {
                  type: xs.type,
                  values: xs.values,
                  context: xs.context
                };
              if (!bs && Gs.dedupe && !gs(Ks) && Cw(qs, Ks)) return void ws.debug("Skipping measurement push because it is the same as the last one\n", xs);
              const ks = Ks,
                Qs = Lc(us);
              if (Ks !== ks && !bs && Gs.dedupe && Cw(qs, Ks)) return;
              Ks = qs;
              const Ms = {
                type: "measurement",
                payload: xs,
                meta: Qs
              };
              ws.debug("Pushing measurement\n", Ms), Fn(Es.getActiveUserAction(), Ms) || ns.execute(Ms)
            } catch (Ps) {
              ws.error("Error pushing measurement\n", Ps)
            }
          }
        }
      }(bs)), os), Es)
    }

    function GE(ss) {
      const ws = Xc(ss),
        Gs = ic(ws, ss);
      if (qs() && !ss.isolate) return void Gs.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Gs.debug("Initializing");
      const us = function(ss, ws) {
          let Gs, us = [],
            ns = [],
            cs = [],
            Es = 0,
            Ks = 0;
          const bs = () => us.reduce(((ss, ws) => Object.assign(ss, Is(ws) ? ws() : ws)), {}),
            os = () => {
              if (ns.length) {
                const ss = bs();
                ns.forEach((ws => ws(ss)))
              }
            };
          return {
            add: function() {
              for (var ss = arguments.length, Gs = new Array(ss), ns = 0; ns < ss; ns++) Gs[ns] = arguments[ns];
              ws.debug("Adding metas\n", Gs), us.push(...Gs), os()
            },
            remove: function() {
              for (var ss = arguments.length, Gs = new Array(ss), ns = 0; ns < ss; ns++) Gs[ns] = arguments[ns];
              ws.debug("Removing metas\n", Gs), us = us.filter((ss => !Gs.includes(ss))), os()
            },
            addListener: ss => {
              ws.debug("Adding metas listener\n", ss), ns.push(ss)
            },
            removeListener: ss => {
              ws.debug("Removing metas listener\n", ss), ns = ns.filter((ws => ws !== ss))
            },
            capture: ss => {
              var ws;
              const us = void 0 !== Gs,
                ns = null !== (ws = Gs) && void 0 !== ws ? ws : cs;
              us || (Gs = ns, Es = 0, Ks = ns.length);
              try {
                for (; Es < Ks;) {
                  const ss = ns[Es++];
                  null === ss || void 0 === ss || ss()
                }
                const ws = Vc(bs());
                return null === ss || void 0 === ss || ss(), ws
              } finally {
                us || (Gs = void 0)
              }
            },
            addCaptureListener: ss => {
              cs.push(ss)
            },
            removeCaptureListener: ss => {
              cs = cs.filter((ws => ws !== ss))
            },
            get value() {
              return bs()
            }
          }
        }(0, Gs),
        ns = ac(ws, Gs, ss, us),
        cs = wE(ws, Gs, ss, us, ns),
        Es = function(ss, ws, Gs, us, ns, cs) {
          ws.debug("Initializing instrumentations");
          const Es = [];
          return {
            add: function() {
              ws.debug("Adding instrumentations");
              for (var Ks = arguments.length, bs = new Array(Ks), os = 0; os < Ks; os++) bs[os] = arguments[os];
              bs.forEach((Ks => {
                ws.debug(`Adding "${Ks.name}" instrumentation`), Es.some((ss => ss.name === Ks.name)) ? ws.warn(`Instrumentation ${Ks.name} is already added`) : (Ks.unpatchedConsole = ss, Ks.internalLogger = ws, Ks.config = Gs, Ks.metas = us, Ks.transports = ns, Ks.api = cs, Es.push(Ks), Ks.initialize())
              }))
            },
            get instrumentations() {
              return [...Es]
            },
            remove: function() {
              ws.debug("Removing instrumentations");
              for (var ss = arguments.length, Gs = new Array(ss), us = 0; us < ss; us++) Gs[us] = arguments[us];
              Gs.forEach((ss => {
                var Gs, us;
                ws.debug(`Removing "${ss.name}" instrumentation`);
                const ns = Es.reduce(((ws, Gs, us) => null === ws && Gs.name === ss.name ? us : null), null);
                null !== ns ? (null === (Gs = (us = Es[ns]).destroy) || void 0 === Gs || Gs.call(us), Es.splice(ns, 1)) : ws.warn(`Instrumentation "${ss.name}" is not added`)
              }))
            }
          }
        }(ws, Gs, ss, us, ns, cs),
        Ks = Qs(ws, Gs, ss, us, ns, cs, Es);
      return vc(Ks),
        function(ss) {
          ss.transports.add(...ss.config.transports), ss.transports.addBeforeSendHooks(ss.config.beforeSend)
        }(Ks),
        function(ss) {
          ss.instrumentations.add(...ss.config.instrumentations)
        }(Ks), Ks
    }

    function uE(ss) {
      const ws = hc(ss);
      if (ws) return GE(ws)
    }
  },
  8950: function(ss, ws, Gs) {
    var us;
    ! function(ns, cs) {
      var Es = "function",
        Ks = "undefined",
        bs = "object",
        os = "string",
        Zs = "major",
        Us = "model",
        Ps = "name",
        xs = "type",
        qs = "vendor",
        ks = "version",
        Qs = "architecture",
        Ms = "console",
        ls = "mobile",
        Cs = "tablet",
        ms = "smarttv",
        gs = "wearable",
        rs = "embedded",
        Ds = "Amazon",
        ys = "Apple",
        Fs = "ASUS",
        zs = "BlackBerry",
        Os = "Browser",
        Is = "Chrome",
        es = "Firefox",
        Bs = "Google",
        Hs = "Honor",
        Ts = "Huawei",
        hs = "LG",
        Ss = "Microsoft",
        ts = "Motorola",
        Rs = "Nvidia",
        Ws = "OnePlus",
        Vs = "Opera",
        Ls = "OPPO",
        ps = "Samsung",
        vs = "Sharp",
        Ys = "Sony",
        as = "Xiaomi",
        fs = "Zebra",
        Ns = "Facebook",
        Xs = "Chromium OS",
        As = "Mac OS",
        ds = " Browser",
        is = function(ss) {
          for (var ws = {}, Gs = 0; Gs < ss.length; Gs++) ws[ss[Gs].toUpperCase()] = ss[Gs];
          return ws
        },
        sw = function(ss, ws) {
          return typeof ss === os && -1 !== ww(ws).indexOf(ww(ss))
        },
        ww = function(ss) {
          return ss.toLowerCase()
        },
        Gw = function(ss, ws) {
          if (typeof ss === os) return ss = ss.replace(/^\s\s*/, ""), typeof ws === Ks ? ss : ss.substring(0, 500)
        },
        uw = function(ss, ws) {
          for (var Gs, us, ns, Ks, os, Zs, Us = 0; Us < ws.length && !os;) {
            var Ps = ws[Us],
              xs = ws[Us + 1];
            for (Gs = us = 0; Gs < Ps.length && !os && Ps[Gs];)
              if (os = Ps[Gs++].exec(ss))
                for (ns = 0; ns < xs.length; ns++) Zs = os[++us], typeof(Ks = xs[ns]) === bs && Ks.length > 0 ? 2 === Ks.length ? typeof Ks[1] == Es ? this[Ks[0]] = Ks[1].call(this, Zs) : this[Ks[0]] = Ks[1] : 3 === Ks.length ? typeof Ks[1] !== Es || Ks[1].exec && Ks[1].test ? this[Ks[0]] = Zs ? Zs.replace(Ks[1], Ks[2]) : cs : this[Ks[0]] = Zs ? Ks[1].call(this, Zs, Ks[2]) : cs : 4 === Ks.length && (this[Ks[0]] = Zs ? Ks[3].call(this, Zs.replace(Ks[1], Ks[2])) : cs) : this[Ks] = Zs || cs;
            Us += 2
          }
        },
        nw = function(ss, ws) {
          for (var Gs in ws)
            if (typeof ws[Gs] === bs && ws[Gs].length > 0) {
              for (var us = 0; us < ws[Gs].length; us++)
                if (sw(ws[Gs][us], ss)) return "?" === Gs ? cs : Gs
            } else if (sw(ws[Gs], ss)) return "?" === Gs ? cs : Gs;
          return ws.hasOwnProperty("*") ? ws["*"] : ss
        },
        Ew = {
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
        Jw = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [ks, [Ps, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [ks, [Ps, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Ps, ks],
            [/opios[\/ ]+([\w\.]+)/i],
            [ks, [Ps, Vs + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [ks, [Ps, Vs + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [ks, [Ps, Vs]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [ks, [Ps, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [ks, [Ps, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Ps, ks],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [ks, [Ps, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [ks, [Ps, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [ks, [Ps, "UC" + Os]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [ks, [Ps, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [ks, [Ps, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [ks, [Ps, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [ks, [Ps, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [ks, [Ps, "Smart Lenovo " + Os]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Ps, /(.+)/, "$1 Secure " + Os], ks
            ],
            [/\bfocus\/([\w\.]+)/i],
            [ks, [Ps, es + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [ks, [Ps, Vs + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [ks, [Ps, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [ks, [Ps, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [ks, [Ps, Vs + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [ks, [Ps, "MIUI" + ds]],
            [/fxios\/([\w\.-]+)/i],
            [ks, [Ps, es]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [ks, [Ps, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Ps, /(.+)/, "$1Browser"], ks
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Ps, /(.+)/, "$1" + ds], ks
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [ks, [Ps, ps + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [ks, [Ps, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Ps, "Sogou Mobile"], ks
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Ps, ks],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Ps],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [ks, Ps],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Ps, Ns], ks
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Ps, ks],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [ks, [Ps, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [ks, [Ps, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [ks, [Ps, Is + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Ps, Is + " WebView"], ks
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [ks, [Ps, "Android " + Os]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Ps, ks],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [ks, [Ps, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [ks, Ps],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Ps, [ks, nw, {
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
            [Ps, ks],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Ps, "Netscape"], ks
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Ps, ks],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [ks, [Ps, es + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Ps, [ks, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Ps, [ks, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Qs, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Qs, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Qs, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Qs, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Qs, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Qs, /ower/, "", ww]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Qs, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Qs, ww]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Us, [qs, ps],
              [xs, Cs]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Us, [qs, ps],
              [xs, ls]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Us, [qs, ys],
              [xs, ls]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Us, [qs, ys],
              [xs, Cs]
            ],
            [/(macintosh);/i],
            [Us, [qs, ys]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Us, [qs, vs],
              [xs, ls]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Us, [qs, Hs],
              [xs, Cs]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Us, [qs, Hs],
              [xs, ls]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Us, [qs, Ts],
              [xs, Cs]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Us, [qs, Ts],
              [xs, ls]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Us, /_/g, " "],
              [qs, as],
              [xs, Cs]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Us, /_/g, " "],
              [qs, as],
              [xs, ls]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Us, [qs, Ls],
              [xs, ls]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Us, [qs, nw, {
                OnePlus: ["304", "403", "203"],
                "*": Ls
              }],
              [xs, Cs]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Us, [qs, "Vivo"],
              [xs, ls]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Us, [qs, "Realme"],
              [xs, ls]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Us, [qs, ts],
              [xs, ls]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Us, [qs, ts],
              [xs, Cs]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Us, [qs, hs],
              [xs, Cs]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Us, [qs, hs],
              [xs, ls]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Us, [qs, "Lenovo"],
              [xs, Cs]
            ],
            [/(nokia) (t[12][01])/i],
            [qs, Us, [xs, Cs]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Us, /_/g, " "],
              [xs, ls],
              [qs, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Us, [qs, Bs],
              [xs, Cs]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Us, [qs, Bs],
              [xs, ls]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Us, [qs, Ys],
              [xs, ls]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Us, "Xperia Tablet"],
              [qs, Ys],
              [xs, Cs]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Us, [qs, Ws],
              [xs, ls]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Us, [qs, Ds],
              [xs, Cs]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Us, /(.+)/g, "Fire Phone $1"],
              [qs, Ds],
              [xs, ls]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Us, qs, [xs, Cs]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Us, [qs, zs],
              [xs, ls]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Us, [qs, Fs],
              [xs, Cs]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Us, [qs, Fs],
              [xs, ls]
            ],
            [/(nexus 9)/i],
            [Us, [qs, "HTC"],
              [xs, Cs]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [qs, [Us, /_/g, " "],
              [xs, ls]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Us, [qs, "TCL"],
              [xs, Cs]
            ],
            [/(itel) ((\w+))/i],
            [
              [qs, ww], Us, [xs, nw, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Us, [qs, "Acer"],
              [xs, Cs]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Us, [qs, "Meizu"],
              [xs, ls]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Us, [qs, "Ulefone"],
              [xs, ls]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Us, [qs, "Energizer"],
              [xs, ls]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Us, [qs, "Cat"],
              [xs, ls]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Us, [qs, "Smartfren"],
              [xs, ls]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Us, [qs, "Nothing"],
              [xs, ls]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Us, [qs, "Archos"],
              [xs, Cs]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Us, [qs, "Archos"],
              [xs, ls]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [qs, Us, [xs, Cs]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [qs, Us, [xs, ls]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [qs, Us, [xs, Cs]],
            [/(surface duo)/i],
            [Us, [qs, Ss],
              [xs, Cs]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Us, [qs, "Fairphone"],
              [xs, ls]
            ],
            [/(u304aa)/i],
            [Us, [qs, "AT&T"],
              [xs, ls]
            ],
            [/\bsie-(\w*)/i],
            [Us, [qs, "Siemens"],
              [xs, ls]
            ],
            [/\b(rct\w+) b/i],
            [Us, [qs, "RCA"],
              [xs, Cs]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Us, [qs, "Dell"],
              [xs, Cs]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Us, [qs, "Verizon"],
              [xs, Cs]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Us, [qs, "Barnes & Noble"],
              [xs, Cs]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Us, [qs, "NuVision"],
              [xs, Cs]
            ],
            [/\b(k88) b/i],
            [Us, [qs, "ZTE"],
              [xs, Cs]
            ],
            [/\b(nx\d{3}j) b/i],
            [Us, [qs, "ZTE"],
              [xs, ls]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Us, [qs, "Swiss"],
              [xs, ls]
            ],
            [/\b(zur\d{3}) b/i],
            [Us, [qs, "Swiss"],
              [xs, Cs]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Us, [qs, "Zeki"],
              [xs, Cs]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [qs, "Dragon Touch"], Us, [xs, Cs]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Us, [qs, "Insignia"],
              [xs, Cs]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Us, [qs, "NextBook"],
              [xs, Cs]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [qs, "Voice"], Us, [xs, ls]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [qs, "LvTel"], Us, [xs, ls]
            ],
            [/\b(ph-1) /i],
            [Us, [qs, "Essential"],
              [xs, ls]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Us, [qs, "Envizen"],
              [xs, Cs]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Us, [qs, "MachSpeed"],
              [xs, Cs]
            ],
            [/\btu_(1491) b/i],
            [Us, [qs, "Rotor"],
              [xs, Cs]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Us, [qs, Rs],
              [xs, Cs]
            ],
            [/(sprint) (\w+)/i],
            [qs, Us, [xs, ls]],
            [/(kin\.[onetw]{3})/i],
            [
              [Us, /\./g, " "],
              [qs, Ss],
              [xs, ls]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Us, [qs, fs],
              [xs, Cs]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Us, [qs, fs],
              [xs, ls]
            ],
            [/smart-tv.+(samsung)/i],
            [qs, [xs, ms]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Us, /^/, "SmartTV"],
              [qs, ps],
              [xs, ms]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [qs, hs],
              [xs, ms]
            ],
            [/(apple) ?tv/i],
            [qs, [Us, ys + " TV"],
              [xs, ms]
            ],
            [/crkey/i],
            [
              [Us, Is + "cast"],
              [qs, Bs],
              [xs, ms]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Us, [qs, Ds],
              [xs, ms]
            ],
            [/(shield \w+ tv)/i],
            [Us, [qs, Rs],
              [xs, ms]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Us, [qs, vs],
              [xs, ms]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Us, [qs, Ys],
              [xs, ms]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Us, [qs, as],
              [xs, ms]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [qs, Us, [xs, ms]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [qs, Gw],
              [Us, Gw],
              [xs, ms]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Us, [xs, ms]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [xs, ms]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [qs, Us, [xs, Ms]],
            [/droid.+; (shield)( bui|\))/i],
            [Us, [qs, Rs],
              [xs, Ms]
            ],
            [/(playstation \w+)/i],
            [Us, [qs, Ys],
              [xs, Ms]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Us, [qs, Ss],
              [xs, Ms]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Us, [qs, ps],
              [xs, gs]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [qs, Us, [xs, gs]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Us, [qs, Ls],
              [xs, gs]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Us, [qs, ys],
              [xs, gs]
            ],
            [/(opwwe\d{3})/i],
            [Us, [qs, Ws],
              [xs, gs]
            ],
            [/(moto 360)/i],
            [Us, [qs, ts],
              [xs, gs]
            ],
            [/(smartwatch 3)/i],
            [Us, [qs, Ys],
              [xs, gs]
            ],
            [/(g watch r)/i],
            [Us, [qs, hs],
              [xs, gs]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Us, [qs, fs],
              [xs, gs]
            ],
            [/droid.+; (glass) \d/i],
            [Us, [qs, Bs],
              [xs, gs]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [qs, Us, [xs, gs]],
            [/; (quest( \d| pro)?)/i],
            [Us, [qs, Ns],
              [xs, gs]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [qs, [xs, rs]],
            [/(aeobc)\b/i],
            [Us, [qs, Ds],
              [xs, rs]
            ],
            [/(homepod).+mac os/i],
            [Us, [qs, ys],
              [xs, rs]
            ],
            [/windows iot/i],
            [
              [xs, rs]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Us, [xs, ls]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Us, [xs, Cs]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [xs, Cs]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [xs, ls]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Us, [qs, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [ks, [Ps, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Ps, ks],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [ks, [Ps, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Ps, ks],
            [/ladybird\//i],
            [
              [Ps, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [ks, Ps]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Ps, ks],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Ps, [ks, nw, Ew]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [ks, nw, Ew],
              [Ps, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [ks, /_/g, "."],
              [Ps, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Ps, As],
              [ks, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [ks, Ps],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Ps, /(.+)/, "$1 Touch"], ks
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Ps, ks],
            [/\(bb(10);/i],
            [ks, [Ps, zs]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [ks, [Ps, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [ks, [Ps, es + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [ks, [Ps, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [ks, [Ps, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [ks, [Ps, Is + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Ps, Xs], ks
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Ps, ks],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Ps, "Solaris"], ks
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Ps, ks]
          ]
        },
        Kw = function(ss, ws) {
          if (typeof ss === bs && (ws = ss, ss = cs), !(this instanceof Kw)) return new Kw(ss, ws).getResult();
          var Gs = typeof ns !== Ks && ns.navigator ? ns.navigator : cs,
            us = ss || (Gs && Gs.userAgent ? Gs.userAgent : ""),
            Ms = Gs && Gs.userAgentData ? Gs.userAgentData : cs,
            ms = ws ? function(ss, ws) {
              var Gs = {};
              for (var us in ss) ws[us] && ws[us].length % 2 === 0 ? Gs[us] = ws[us].concat(ss[us]) : Gs[us] = ss[us];
              return Gs
            }(Jw, ws) : Jw,
            gs = Gs && Gs.userAgent == us;
          return this.getBrowser = function() {
            var ss, ws = {};
            return ws[Ps] = cs, ws[ks] = cs, uw.call(ws, us, ms.browser), ws[Zs] = typeof(ss = ws[ks]) === os ? ss.replace(/[^\d\.]/g, "").split(".")[0] : cs, gs && Gs && Gs.brave && typeof Gs.brave.isBrave == Es && (ws[Ps] = "Brave"), ws
          }, this.getCPU = function() {
            var ss = {};
            return ss[Qs] = cs, uw.call(ss, us, ms.cpu), ss
          }, this.getDevice = function() {
            var ss = {};
            return ss[qs] = cs, ss[Us] = cs, ss[xs] = cs, uw.call(ss, us, ms.device), gs && !ss[xs] && Ms && Ms.mobile && (ss[xs] = ls), gs && "Macintosh" == ss[Us] && Gs && typeof Gs.standalone !== Ks && Gs.maxTouchPoints && Gs.maxTouchPoints > 2 && (ss[Us] = "iPad", ss[xs] = Cs), ss
          }, this.NP = function() {
            var ss = {};
            return ss[Ps] = cs, ss[ks] = cs, uw.call(ss, us, ms.engine), ss
          }, this.getOS = function() {
            var ss = {};
            return ss[Ps] = cs, ss[ks] = cs, uw.call(ss, us, ms.os), gs && !ss[Ps] && Ms && Ms.platform && "Unknown" != Ms.platform && (ss[Ps] = Ms.platform.replace(/chrome os/i, Xs).replace(/macos/i, As)), ss
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.NP(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return us
          }, this.setUA = function(ss) {
            return us = typeof ss === os && ss.length > 500 ? Gw(ss, 500) : ss, this
          }, this.setUA(us), this
        };
      Kw.VERSION = "1.0.41", Kw.BROWSER = is([Ps, ks, Zs]), Kw.CPU = is([Qs]), Kw.DEVICE = is([Us, qs, xs, Ms, ls, ms, Cs, gs, rs]), Kw.ENGINE = Kw.OS = is([Ps, ks]), typeof ws !== Ks ? (ss.exports && (ws = ss.exports = Kw), ws.UAParser = Kw) : Gs.amdO ? (us = function() {
        return Kw
      }.call(ws, Gs, ws, ss)) === cs || (ss.exports = us) : typeof ns !== Ks && (ns.UAParser = Kw);
      var jw = typeof ns !== Ks && (ns.jQuery || ns.Zepto);
      if (jw && !jw.ua) {
        var bw = new Kw;
        jw.ua = bw.getResult(), jw.ua.get = function() {
          return bw.getUA()
        }, jw.ua.set = function(ss) {
          bw.setUA(ss);
          var ws = bw.getResult();
          for (var Gs in ws) jw.ua[Gs] = ws[Gs]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);