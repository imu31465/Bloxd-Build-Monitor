export const id = 38;
export const ids = [38];
export const modules = {
  7646: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BaseExtension: () => jb,
      BaseInstrumentation: () => bb,
      BaseTransport: () => tK,
      CSPInstrumentation: () => Oq,
      ConsoleInstrumentation: () => sb,
      ConsoleTransport: () => KK,
      EVENT_CLICK: () => Rj,
      EVENT_NAVIGATION: () => zj,
      EVENT_ROUTE_CHANGE: () => Oj,
      EVENT_SESSION_EXTEND: () => Nj,
      EVENT_SESSION_RESUME: () => Yj,
      EVENT_SESSION_START: () => Bj,
      EVENT_VIEW_CHANGED: () => lj,
      ErrorsInstrumentation: () => eb,
      FetchTransport: () => BK,
      InternalLoggerLevel: () => Ej,
      LogLevel: () => Rb,
      MAX_SESSION_PERSISTENCE_TIME: () => Qt,
      NavigationInstrumentation: () => gq,
      Observable: () => ib,
      PerformanceInstrumentation: () => kd,
      PersistentSessionsManager: () => xj,
      SESSION_EXPIRATION_TIME: () => Kt,
      SESSION_INACTIVITY_TIME: () => Wt,
      STORAGE_KEY: () => qt,
      SessionInstrumentation: () => qb,
      TransportItemType: () => jK,
      UserActionInstrumentation: () => vq,
      UserActionState: () => oq,
      VERSION: () => db,
      ViewInstrumentation: () => Gb,
      VolatileSessionsManager: () => hj,
      WebVitalsInstrumentation: () => Ud,
      allLogLevels: () => lb,
      browserMeta: () => kq,
      buildStackFrame: () => Kb,
      captureMetas: () => hK,
      createInternalLogger: () => SK,
      createPromiseBuffer: () => TK,
      createSession: () => wq,
      deepEqual: () => ij,
      defaultEventDomain: () => dt,
      defaultExceptionType: () => vb,
      defaultGlobalObjectKey: () => MK,
      defaultInternalLoggerLevel: () => yj,
      defaultLogLevel: () => zb,
      faro: () => nt,
      genShortID: () => rj,
      getCurrentTimestamp: () => Tj,
      getDataFromSafariExtensions: () => pb,
      getIgnoreUrls: () => Lt,
      getInternalFaroFromGlobalObject: () => pt,
      getStackFramesFromError: () => Tb,
      getTransportBody: () => qK,
      getUrlFromResource: () => ft,
      getWebInstrumentations: () => Xq,
      globalObject: () => Jt,
      initializeFaro: () => tW,
      internalGlobalObjectKey: () => Vt,
      isArray: () => Ht,
      isBoolean: () => vt,
      isDomError: () => Zt,
      isDomException: () => Pt,
      isElement: () => gt,
      isElementDefined: () => ut,
      TJ: () => yt,
      isError: () => xt,
      isErrorDefined: () => Gt,
      isErrorEvent: () => ht,
      isEvent: () => Ut,
      isEventDefined: () => et,
      isFunction: () => Mt,
      isInstanceOf: () => Rt,
      isInt: () => Nt,
      isInternalFaroOnGlobalObject: () => Tt,
      isMap: () => Et,
      isMapDefined: () => Xt,
      isNull: () => lt,
      isNumber: () => Yt,
      isObject: () => St,
      isPrimitive: () => mt,
      isRegExp: () => ct,
      isString: () => Bt,
      isSymbol: () => Ot,
      isSyntheticEvent: () => Ft,
      isThenable: () => st,
      isToString: () => it,
      isTypeof: () => rt,
      isUndefined: () => zt,
      makeCoreConfig: () => sK,
      noop: () => Xj,
      osMeta: () => fq,
      parseStacktrace: () => nb,
      sdkMeta: () => Aq,
      setInternalFaroOnGlobalObject: () => It,
      transportItemTypeToBodyKey: () => bK,
      unknownString: () => Ub,
      userActionDataAttribute: () => fd,
      userActionTimeoutDataAttribute: () => wd
    });
    const dt = "browser",
      qt = "com.grafana.faro.session",
      Kt = 144e5,
      Wt = 9e5,
      Dt = 1e3,
      Qt = Wt,
      Ct = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Qt
      };
    const Jt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof bt.g ? bt.g : "undefined" !== typeof self ? self : void 0;
    const Vt = "_faroInternal";

    function pt() {
      return Jt[Vt]
    }

    function It(tt) {
      tt.config.isolate ? tt.internalLogger.debug("Skipping registering internal Faro instance on global object") : (tt.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Jt, Vt, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: tt
      }))
    }

    function Tt() {
      return Vt in Jt
    }
    let nt = {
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

    function ot(tt, jt, bt, dt, qt, Kt, Wt) {
      return jt.debug("Initializing Faro"), nt = {
          api: Kt,
          config: bt,
          instrumentations: Wt,
          internalLogger: jt,
          metas: dt,
          pause: qt.pause,
          transports: qt,
          unpatchedConsole: tt,
          unpause: qt.unpause
        }, It(nt),
        function(tt) {
          if (tt.config.preventGlobalExposure) tt.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (tt.internalLogger.debug(`Registering public faro reference in the global scope using "${tt.config.globalObjectKey}" key`), tt.config.globalObjectKey in Jt) return void tt.internalLogger.warn(`Skipping global registration due to key "${tt.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Jt, tt.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: tt
            })
          }
        }(nt), nt
    }

    function rt(tt, jt) {
      return typeof tt === jt
    }

    function it(tt, jt) {
      return Object.prototype.toString.call(tt) === `[object ${jt}]`
    }

    function Rt(tt, jt) {
      try {
        return tt instanceof jt
      } catch (bt) {
        return !1
      }
    }
    const zt = tt => rt(tt, "undefined"),
      lt = tt => rt(tt, "null"),
      Bt = tt => rt(tt, "string"),
      Yt = tt => rt(tt, "number") && !isNaN(tt) || rt(tt, "bigint"),
      Nt = tt => Yt(tt) && Number.isInteger(tt),
      vt = tt => rt(tt, "boolean"),
      Ot = tt => rt(tt, "symbol"),
      St = tt => !lt(tt) && rt(tt, "object"),
      Mt = tt => rt(tt, "function"),
      Ht = tt => it(tt, "Array"),
      ct = tt => it(tt, "RegExp"),
      st = tt => Mt(null === tt || void 0 === tt ? void 0 : tt.then),
      mt = tt => !St(tt) && !Mt(tt),
      et = "undefined" !== typeof Event,
      Ut = tt => et && Rt(tt, Event),
      Gt = "undefined" !== typeof Error,
      xt = tt => Gt && Rt(tt, Error),
      ht = tt => it(tt, "ErrorEvent"),
      Zt = tt => it(tt, "DOMError"),
      Pt = tt => it(tt, "DOMException"),
      ut = "undefined" !== typeof Element,
      gt = tt => ut && Rt(tt, Element),
      Xt = "undefined" !== typeof Map,
      Et = tt => Xt && Rt(tt, Map),
      Ft = tt => St(tt) && "nativeEvent" in tt && "preventDefault" in tt && "stopPropagation" in tt;

    function yt(tt) {
      return null == tt || (Ht(tt) || Bt(tt) ? 0 === tt.length : !!St(tt) && 0 === Object.keys(tt).length)
    }

    function Lt() {
      return nt.transports.transports.flatMap((tt => tt.getIgnoreUrls()))
    }

    function kt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Lt().some((jt => tt && null != tt.match(jt)))
    }

    function ft(tt) {
      return Bt(tt) ? tt : tt instanceof URL ? tt.href : !yt(tt) && Mt(null === tt || void 0 === tt ? void 0 : tt.toString) ? tt.toString() : void 0
    }
    const wt = "sessionStorage",
      At = "localStorage";

    function tj(tt) {
      try {
        let jt;
        jt = window[tt];
        const bt = "__faro_storage_test__";
        return jt.setItem(bt, bt), jt.removeItem(bt), !0
      } catch (bt) {
        var jt;
        return null === (jt = nt.internalLogger) || void 0 === jt || jt.info(`Web storage of type ${tt} is not available. Reason: ${bt}`), !1
      }
    }

    function jj(tt, jt) {
      return Wj(jt) ? window[jt].getItem(tt) : null
    }

    function bj(tt, jt, bt) {
      if (Wj(bt)) try {
        window[bt].setItem(tt, jt)
      } catch (dt) {}
    }

    function dj(tt, jt) {
      Wj(jt) && window[jt].removeItem(tt)
    }
    const qj = tj(At),
      Kj = tj(wt);

    function Wj(tt) {
      return tt === At ? qj : tt === wt && Kj
    }

    function Dj(tt) {
      return Dj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Dj(tt)
    }

    function aj(tt) {
      var jt = function(tt, jt) {
        if ("object" != Dj(tt) || !tt) return tt;
        var bt = tt[Symbol.toPrimitive];
        if (void 0 !== bt) {
          var dt = bt.call(tt, jt || "default");
          if ("object" != Dj(dt)) return dt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Dj(jt) ? jt : jt + ""
    }

    function Qj(tt, jt, bt) {
      return (jt = aj(jt)) in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function Cj(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function Jj(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? Cj(Object(bt), !0).forEach((function(jt) {
          Qj(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : Cj(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }

    function Vj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nt;
      var jt, bt, dt;
      const qt = tt.config.sessionTracking,
        Kt = null !== (jt = null !== (bt = null === qt || void 0 === qt || null === (dt = qt.sampler) || void 0 === dt ? void 0 : dt.call(qt, {
          metas: tt.metas.value
        })) && void 0 !== bt ? bt : null === qt || void 0 === qt ? void 0 : qt.samplingRate) && void 0 !== jt ? jt : 1,
        Wt = "number" === typeof Kt ? function(tt) {
          return Math.min(1, Math.max(0, tt))
        }(Kt) : 0;
      if (!(Wt > 0)) return !1;
      if (1 === Wt) return !0;
      try {
        const tt = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === tt || void 0 === tt ? void 0 : tt.getRandomValues)) {
          const jt = new Uint32Array(1);
          return tt.getRandomValues(jt), jt[0] / Math.pow(2, 32) < Wt
        }
      } catch (Dt) {}
      return Math.random() < Wt
    }

    function pj() {
      return Date.now()
    }

    function Ij() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Tj() {
      return (new Date).toISOString()
    }

    function nj(tt) {
      return new Date(tt).toISOString()
    }
    const oj = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function rj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const jt = new Uint32Array(tt),
        bt = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === bt || void 0 === bt ? void 0 : bt.getRandomValues) bt.getRandomValues(jt);
      else
        for (let qt = 0; qt < tt; qt++) jt[qt] = Math.floor(4294967296 * Math.random());
      let dt = "";
      for (let qt = 0; qt < tt; qt++) dt += oj[jt[qt] % 59];
      return dt
    }

    function ij(tt, jt) {
      if (tt === jt) return !0;
      if (rt(tt, "number") && isNaN(tt)) return rt(jt, "number") && isNaN(jt);
      const bt = Ht(tt),
        dt = Ht(jt);
      if (bt !== dt) return !1;
      if (bt && dt) {
        const bt = tt.length;
        if (bt !== jt.length) return !1;
        for (let dt = bt; 0 !== dt--;)
          if (!ij(tt[dt], jt[dt])) return !1;
        return !0
      }
      const qt = St(tt),
        Kt = St(jt);
      if (qt !== Kt) return !1;
      if (tt && jt && qt && Kt) {
        const bt = Object.keys(tt),
          dt = Object.keys(jt);
        if (bt.length !== dt.length) return !1;
        for (let tt of bt)
          if (!dt.includes(tt)) return !1;
        for (let qt of bt)
          if (!ij(tt[qt], jt[qt])) return !1;
        return !0
      }
      return !1
    }
    const Rj = "click",
      zj = "navigation",
      lj = "view_changed",
      Bj = "session_start",
      Yj = "session_resume",
      Nj = "session_extend",
      vj = "service_name_override",
      Oj = "route_change";

    function Sj() {
      let {
        sessionId: tt,
        started: jt,
        lastActivity: bt,
        isSampled: dt = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, qt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt;
      var Kt;
      const Wt = pj(),
        Dt = null === (Kt = qt.config) || void 0 === Kt || null === (Kt = Kt.sessionTracking) || void 0 === Kt ? void 0 : Kt.generateSessionId;
      return null == tt && (tt = "function" === typeof Dt ? Dt() : rj()), {
        sessionId: tt,
        lastActivity: null !== bt && void 0 !== bt ? bt : Wt,
        started: null !== jt && void 0 !== jt ? jt : Wt,
        isSampled: dt
      }
    }

    function Mj(tt) {
      if (null == tt) return !1;
      const jt = pj();
      return jt - tt.started < 144e5 && jt - tt.lastActivity < Wt
    }

    function Hj(tt) {
      let {
        fetchUserSession: jt,
        storeUserSession: bt,
        adoptSession: dt,
        updateInterval: qt = 0
      } = tt, Dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt, Qt = 0;
      return function() {
        let {
          forceSessionExtend: tt = !1,
          refreshActivity: Ct = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Jt, Vt;
        if (!jt || !bt) return;
        const pt = pj();
        if (!tt && pt < Qt && Qt - pt <= qt) return;
        const It = Dt.config.sessionTracking,
          Tt = null === It || void 0 === It ? void 0 : It.persistent;
        if (Tt && !qj || !Tt && !Kj) return;
        const nt = jt();
        if (Qt = Math.min(pt + qt, (null !== (Jt = null === nt || void 0 === nt ? void 0 : nt.started) && void 0 !== Jt ? Jt : pt) + Kt, (null !== (Vt = null === nt || void 0 === nt ? void 0 : nt.lastActivity) && void 0 !== Vt ? Vt : pt) + Wt), !1 === tt && Mj(nt)) {
          var ot;
          Ct && bt(Jj(Jj({}, nt), {}, {
            lastActivity: pt
          }));
          const tt = null === (ot = Dt.metas.value.session) || void 0 === ot ? void 0 : ot.id;
          null != dt && null != nt.sessionMeta && nt.sessionId !== tt && dt(nt.sessionMeta)
        } else {
          var rt, it, Rt;
          let tt = sj(Sj({
            isSampled: Vj(Dt)
          }, Dt), nt, Dt);
          Qt = pt + qt, bt(tt), null === (rt = Dt.api) || void 0 === rt || rt.setSession(tt.sessionMeta), null === It || void 0 === It || null === (it = It.onSessionChange) || void 0 === it || it.call(It, null !== (Rt = null === nt || void 0 === nt ? void 0 : nt.sessionMeta) && void 0 !== Rt ? Rt : null, tt.sessionMeta)
        }
      }
    }

    function cj(tt) {
      let jt, {
          fetchUserSession: bt,
          storeUserSession: dt,
          updateInterval: qt = 0
        } = tt,
        Kt = 0;
      return tt => {
        const Wt = pj();
        if (tt === jt && Wt < Kt && Kt - Wt <= qt) return;
        jt = tt, Kt = Wt + qt;
        const Dt = bt();
        (null === Dt || void 0 === Dt ? void 0 : Dt.sessionId) === tt && Mj(Dt) && dt(Jj(Jj({}, Dt), {}, {
          lastActivity: Wt
        }))
      }
    }

    function sj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nt;
      var dt, qt, Kt, Wt, Dt, Qt;
      const Ct = Jj(Jj({}, tt), {}, {
          sessionMeta: {
            id: tt.sessionId,
            attributes: ej(Jj(Jj(Jj({}, null === (dt = bt.config.sessionTracking) || void 0 === dt || null === (dt = dt.session) || void 0 === dt ? void 0 : dt.attributes), null !== (qt = null === (Kt = bt.metas.value.session) || void 0 === Kt ? void 0 : Kt.attributes) && void 0 !== qt ? qt : {}), {}, {
              isSampled: tt.isSampled.toString()
            }))
          }
        }),
        Jt = null !== (Wt = null === (Dt = bt.metas.value.session) || void 0 === Dt ? void 0 : Dt.overrides) && void 0 !== Wt ? Wt : null === jt || void 0 === jt || null === (Qt = jt.sessionMeta) || void 0 === Qt ? void 0 : Qt.overrides;
      yt(Jt) || (Ct.sessionMeta.overrides = Jt);
      const Vt = null === jt || void 0 === jt ? void 0 : jt.sessionId;
      return null != Vt && (Ct.sessionMeta.attributes.previousSession = Vt), Ct
    }

    function mj(tt) {
      let {
        fetchUserSession: jt,
        storeUserSession: bt
      } = tt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt, qt = !1;
      return function(tt) {
        if (qt) return;
        const Kt = tt.session,
          Wt = jt();
        let Dt = null === Kt || void 0 === Kt ? void 0 : Kt.id;
        const Qt = null === Kt || void 0 === Kt ? void 0 : Kt.attributes,
          Ct = null === Kt || void 0 === Kt ? void 0 : Kt.overrides,
          Jt = null === Wt || void 0 === Wt ? void 0 : Wt.sessionMeta,
          Vt = null === Jt || void 0 === Jt ? void 0 : Jt.overrides,
          pt = !!Ct && !ij(Ct, Vt),
          It = !!Qt && !ij(Qt, null === Jt || void 0 === Jt ? void 0 : Jt.attributes);
        if (Kt && Dt !== (null === Wt || void 0 === Wt ? void 0 : Wt.sessionId) || It || pt) {
          var Tt, nt;
          const tt = null != Wt && Dt === Wt.sessionId,
            jt = sj(tt ? Wt : Sj({
              sessionId: Dt,
              isSampled: Vj(dt)
            }, dt), Wt, dt),
            Kt = null === Wt || void 0 === Wt || null === (Tt = Wt.sessionMeta) || void 0 === Tt || null === (Tt = Tt.attributes) || void 0 === Tt ? void 0 : Tt.previousSession;
          tt && null != Kt && Kt !== jt.sessionId && (jt.sessionMeta.attributes.previousSession = Kt), (null === (nt = jt.sessionMeta.attributes) || void 0 === nt ? void 0 : nt.previousSession) === jt.sessionId && delete jt.sessionMeta.attributes.previousSession, bt(jt),
            function(tt, jt) {
              let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var qt, Kt, Wt;
              if (!jt) return;
              const Dt = bt.serviceName,
                Qt = null !== (qt = null !== (Kt = dt.serviceName) && void 0 !== Kt ? Kt : null === (Wt = tt.metas.value.app) || void 0 === Wt ? void 0 : Wt.name) && void 0 !== qt ? qt : "";
              Dt && Dt !== Qt && tt.api.pushEvent(vj, {
                serviceName: Dt,
                previousServiceName: Qt
              })
            }(dt, pt, Ct, Vt), qt = !0;
          try {
            dt.api.setSession(jt.sessionMeta)
          } finally {
            qt = !1
          }
        }
      }
    }

    function ej(tt) {
      const jt = {};
      for (const bt of Object.keys(tt)) {
        const dt = tt[bt];
        void 0 !== dt && (jt[bt] = dt)
      }
      return jt
    }

    function Uj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== tt && void 0 !== tt ? tt : {}, function() {
        const tt = new WeakSet;
        return function(jt, bt) {
          if (St(bt) && null !== bt) {
            if (tt.has(bt)) return null;
            tt.add(bt)
          }
          return bt
        }
      }())
    }

    function Gj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jt = {};
      for (const [bt, dt] of Object.entries(tt)) jt[bt] = St(dt) && null !== dt ? Uj(dt) : String(dt);
      return jt
    }
    var xj = class tt {
      constructor() {
        var jt = this;
        let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nt;
        this.context = bt, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = tt => {
          this.adopting = !0;
          try {
            var jt;
            null === (jt = this.context.api) || void 0 === jt || jt.setSession(tt)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = cj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Dt
        }), this.updateUserSession = Hj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Dt
        }, bt), this.init()
      }
      static removeUserSession() {
        dj(qt, tt.storageTypeLocal)
      }
      static storeUserSession(jt) {
        bj(qt, Uj(jt), tt.storageTypeLocal)
      }
      static fetchUserSession() {
        const jt = jj(qt, tt.storageTypeLocal);
        return jt ? JSON.parse(jt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const jt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            jt && this.recordActivity(jt)
          }
        })), this.context.metas.addListener(mj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    xj.storageTypeLocal = At;
    var hj = class tt {
      constructor() {
        var jt = this;
        let bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nt;
        this.context = bt, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = cj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Dt
        }), this.updateUserSession = Hj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Dt
        }, bt), this.init()
      }
      static removeUserSession() {
        dj(qt, tt.storageTypeSession)
      }
      static storeUserSession(jt) {
        bj(qt, Uj(jt), tt.storageTypeSession)
      }
      static fetchUserSession() {
        const jt = jj(qt, tt.storageTypeSession);
        return jt ? JSON.parse(jt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const jt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            jt && this.recordActivity(jt)
          }
        })), this.context.metas.addListener(mj({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    hj.storageTypeSession = wt;
    const Zj = new WeakMap;

    function Pj(tt) {
      let jt = Zj.get(tt);
      if (!jt) {
        let bt = [],
          dt = [];
        jt = {
          addSessionUpdateListener: tt => {
            bt.push(tt)
          },
          removeSessionUpdateListener: tt => {
            bt = bt.filter((jt => jt !== tt))
          },
          notifySessionUpdate: tt => {
            bt.forEach((jt => jt(tt)))
          },
          shouldCapture: () => dt.every((tt => tt())),
          addCaptureFilter: tt => {
            dt.push(tt)
          },
          removeCaptureFilter: tt => {
            dt = dt.filter((jt => jt !== tt))
          }
        }, Zj.set(tt, jt)
      }
      return jt
    }
    var uj = class {
      constructor(tt, jt, bt) {
        this.metas = tt, this.transports = jt, this.onActivate = bt, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = tt => {
          var jt, bt, dt;
          const qt = this.pending;
          var Kt, Wt;
          if ("overrides" === tt.type) return void(this.pending = {
            reset: null !== (Kt = null === qt || void 0 === qt ? void 0 : qt.reset) && void 0 !== Kt && Kt,
            inheritOverrides: null === (Wt = null === qt || void 0 === qt ? void 0 : qt.inheritOverrides) || void 0 === Wt || Wt,
            session: Jj(Jj({}, null === qt || void 0 === qt ? void 0 : qt.session), {}, {
              overrides: Jj(Jj({}, null === qt || void 0 === qt ? void 0 : qt.session.overrides), tt.overrides)
            })
          });
          const Dt = tt.session,
            Qt = yt(Dt) || null != Dt && "id" in Dt && !Dt.id,
            Ct = null !== (jt = null === Dt || void 0 === Dt ? void 0 : Dt.overrides) && void 0 !== jt ? jt : null === qt || void 0 === qt ? void 0 : qt.session.overrides;
          this.pending = {
            reset: Qt || !(null === Dt || void 0 === Dt ? void 0 : Dt.id) && null !== (bt = null === qt || void 0 === qt ? void 0 : qt.reset) && void 0 !== bt && bt,
            inheritOverrides: !(!tt.overrides && void 0 !== (null === Dt || void 0 === Dt ? void 0 : Dt.overrides)) && (null === (dt = null === qt || void 0 === qt ? void 0 : qt.inheritOverrides) || void 0 === dt || dt),
            session: {
              id: null === Dt || void 0 === Dt ? void 0 : Dt.id,
              attributes: (null === Dt || void 0 === Dt ? void 0 : Dt.attributes) && Jj({}, Dt.attributes),
              overrides: tt.overrides ? Jj(Jj({}, null === qt || void 0 === qt ? void 0 : qt.session.overrides), tt.overrides) : Ct && Jj({}, Ct)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var tt, jt;
        this.waiting = !0, Pj(this.metas).addSessionUpdateListener(this.recordUpdate), Pj(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (tt = (jt = this.metas).addCaptureListener) || void 0 === tt || tt.call(jt, this.activate), this.activate()
      }
      destroy() {
        var tt, jt;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Pj(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (tt = (jt = this.metas).removeCaptureListener) || void 0 === tt || tt.call(jt, this.activate), Pj(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function gj(tt) {
      return (null === tt || void 0 === tt ? void 0 : tt.persistent) ? xj : hj
    }

    function Xj() {}
    let Ej = function(tt) {
      return tt[tt.OFF = 0] = "OFF", tt[tt.ERROR = 1] = "ERROR", tt[tt.WARN = 2] = "WARN", tt[tt.INFO = 3] = "INFO", tt[tt.VERBOSE = 4] = "VERBOSE", tt
    }({});
    const Fj = {
        debug: Xj,
        error: Xj,
        info: Xj,
        prefix: "Faro",
        warn: Xj
      },
      yj = 1;

    function Lj(tt) {
      return Lj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Lj(tt)
    }

    function kj(tt) {
      var jt = function(tt, jt) {
        if ("object" != Lj(tt) || !tt) return tt;
        var bt = tt[Symbol.toPrimitive];
        if (void 0 !== bt) {
          var dt = bt.call(tt, jt || "default");
          if ("object" != Lj(dt)) return dt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Lj(jt) ? jt : jt + ""
    }

    function fj(tt, jt, bt) {
      return (jt = kj(jt)) in tt ? Object.defineProperty(tt, jt, {
        value: bt,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[jt] = bt, tt
    }

    function wj(tt, jt) {
      var bt = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var dt = Object.getOwnPropertySymbols(tt);
        jt && (dt = dt.filter((function(jt) {
          return Object.getOwnPropertyDescriptor(tt, jt).enumerable
        }))), bt.push.apply(bt, dt)
      }
      return bt
    }

    function Aj(tt) {
      for (var jt = 1; jt < arguments.length; jt++) {
        var bt = null != arguments[jt] ? arguments[jt] : {};
        jt % 2 ? wj(Object(bt), !0).forEach((function(jt) {
          fj(tt, jt, bt[jt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(bt)) : wj(Object(bt)).forEach((function(jt) {
          Object.defineProperty(tt, jt, Object.getOwnPropertyDescriptor(bt, jt))
        }))
      }
      return tt
    }
    const tb = Aj({}, console);
    var jb = class {
        constructor() {
          this.unpatchedConsole = tb, this.internalLogger = Fj, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.internalLogger.debug(`${this.name}\n`, ...jt)
        }
        logInfo() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.internalLogger.info(`${this.name}\n`, ...jt)
        }
        logWarn() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.internalLogger.warn(`${this.name}\n`, ...jt)
        }
        logError() {
          for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
          this.internalLogger.error(`${this.name}\n`, ...jt)
        }
      },
      bb = class extends jb {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const db = "2.12.1";
    var qb = class extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = db, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(tt) {
        var jt;
        const bt = tt.session;
        if (bt && bt.id !== (null === (jt = this.notifiedSession) || void 0 === jt ? void 0 : jt.id)) {
          var dt;
          if (this.isAdoptingSession()) return void(this.notifiedSession = bt);
          if (this.notifiedSession && this.notifiedSession.id === (null === (dt = bt.attributes) || void 0 === dt ? void 0 : dt.previousSession)) return this.api.pushEvent(Nj, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = bt);
          this.notifiedSession = bt, this.api.pushEvent(Bj, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(tt, jt, bt) {
        const dt = null === bt || void 0 === bt ? void 0 : bt.session;
        let qt, Kt, Wt = tt.fetchUserSession();
        if (jt.persistent && jt.maxSessionPersistenceTime && Wt) {
          const tt = pj();
          Wt.lastActivity < tt - jt.maxSessionPersistenceTime && (xj.removeUserSession(), Wt = null)
        }
        const Dt = Mj(Wt);
        if ((null === bt || void 0 === bt ? void 0 : bt.reset) || !Dt || (null === dt || void 0 === dt ? void 0 : dt.id) && dt.id !== (null === Wt || void 0 === Wt ? void 0 : Wt.sessionId)) {
          var Qt, Ct, Jt, Vt, pt, It;
          Kt = Sj({
            sessionId: (null === bt || void 0 === bt ? void 0 : bt.reset) ? void 0 : null !== (Qt = null === dt || void 0 === dt ? void 0 : dt.id) && void 0 !== Qt ? Qt : null === (Ct = jt.session) || void 0 === Ct ? void 0 : Ct.id,
            isSampled: Vj(this)
          }, this);
          const tt = Kt.sessionId,
            Tt = bt && Dt ? null === Wt || void 0 === Wt || null === (Jt = Wt.sessionMeta) || void 0 === Jt ? void 0 : Jt.overrides : void 0,
            nt = Tt ? Jj(Jj({}, null === (Vt = jt.session) || void 0 === Vt ? void 0 : Vt.overrides), Tt) : null === (pt = jt.session) || void 0 === pt ? void 0 : pt.overrides;
          Kt.sessionMeta = Jj({
            id: tt,
            attributes: Jj({
              isSampled: Kt.isSampled.toString()
            }, null === (It = jt.session) || void 0 === It ? void 0 : It.attributes)
          }, nt ? {
            overrides: nt
          } : {}), qt = Bj
        } else {
          var Tt, nt;
          const tt = null === Wt || void 0 === Wt ? void 0 : Wt.sessionId;
          Kt = Sj({
            sessionId: tt,
            isSampled: Wt.isSampled || !1,
            started: null === Wt || void 0 === Wt ? void 0 : Wt.started
          }, this);
          const bt = null === Wt || void 0 === Wt ? void 0 : Wt.sessionMeta,
            dt = Jj(Jj({}, null === (Tt = jt.session) || void 0 === Tt ? void 0 : Tt.overrides), null === bt || void 0 === bt ? void 0 : bt.overrides);
          Kt.sessionMeta = Jj(Jj({}, jt.session), {}, {
            id: tt,
            attributes: Jj(Jj(Jj({}, null === (nt = jt.session) || void 0 === nt ? void 0 : nt.attributes), null === bt || void 0 === bt ? void 0 : bt.attributes), {}, {
              isSampled: Kt.isSampled.toString()
            }),
            overrides: dt
          }), qt = Yj
        }
        var ot;
        if (dt && (Kt.sessionMeta = Jj(Jj({}, Kt.sessionMeta), {}, {
            attributes: Jj(Jj(Jj({}, null === (ot = Kt.sessionMeta) || void 0 === ot ? void 0 : ot.attributes), dt.attributes), {}, {
              isSampled: Kt.isSampled.toString()
            })
          }), dt.overrides)) {
          const tt = (null === bt || void 0 === bt ? void 0 : bt.inheritOverrides) ? Jj(Jj({}, Kt.sessionMeta.overrides), dt.overrides) : dt.overrides;
          Object.keys(tt).length > 0 ? Kt.sessionMeta.overrides = tt : delete Kt.sessionMeta.overrides
        }
        return {
          initialSession: Kt,
          lifecycleType: qt
        }
      }
      registerBeforeSendHook(tt) {
        var jt;
        this.beforeSendHook = jt => {
          var bt, dt;
          const qt = null === (bt = jt.meta.session) || void 0 === bt ? void 0 : bt.id;
          qt && !this.transports.isPaused() && tt(qt);
          const Kt = null === (dt = jt.meta.session) || void 0 === dt ? void 0 : dt.attributes;
          if (Kt && "true" === (null === Kt || void 0 === Kt ? void 0 : Kt.isSampled)) {
            var Wt;
            let tt = JSON.parse(JSON.stringify(jt));
            const bt = null === (Wt = tt.meta.session) || void 0 === Wt ? void 0 : Wt.attributes;
            var Dt;
            if (null === bt || void 0 === bt || delete bt.isSampled, 0 === Object.keys(null !== bt && void 0 !== bt ? bt : {}).length) null === (Dt = tt.meta.session) || void 0 === Dt || delete Dt.attributes;
            return tt
          }
          return null
        }, null === (jt = this.transports) || void 0 === jt || jt.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var tt;
        this.logDebug("init session instrumentation");
        const jt = document.prerendering;
        var bt;
        if ((null === (tt = this.config.sessionTracking) || void 0 === tt ? void 0 : tt.enabled) && (jt || this.prerenderSession)) return null !== (bt = this.prerenderSession) && void 0 !== bt || (this.prerenderSession = new uj(this.metas, this.transports, (tt => {
          this.prerenderSession = void 0, this.initializeSession(tt)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(tt) {
        const jt = this.config.sessionTracking;
        if (null === jt || void 0 === jt ? void 0 : jt.enabled) {
          var bt, dt;
          const qt = gj(jt),
            Kt = new qt(this);
          this.isAdoptingSession = Kt.isAdopting, this.registerBeforeSendHook(Kt.recordActivity);
          const {
            initialSession: Wt,
            lifecycleType: Dt
          } = this.createInitialSession(qt, jt, tt);
          qt.storeUserSession(Wt);
          const Qt = Wt.sessionMeta;
          this.notifiedSession = Qt, this.api.setSession(Qt), this.captureListener = () => {
            this.transports.isPaused() || Kt.updateSession({
              refreshActivity: !1
            })
          }, null === (bt = (dt = this.metas).addCaptureListener) || void 0 === bt || bt.call(dt, this.captureListener), Dt === Bj && this.api.pushEvent(Bj, {}, void 0, {
            skipDedupe: !0
          }), Dt === Yj && this.api.pushEvent(Yj, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var tt, jt, bt;
        (null === (tt = this.prerenderSession) || void 0 === tt || tt.destroy(), this.captureListener) && (null === (jt = (bt = this.metas).removeCaptureListener) || void 0 === jt || jt.call(bt, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Kb(tt, jt, bt, dt) {
      const qt = {
        filename: tt || document.location.href,
        function: jt || "?"
      };
      return void 0 !== bt && (qt.lineno = bt), void 0 !== dt && (qt.colno = dt), qt
    }
    const Wb = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Db = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      ab = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Qb = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Cb = "safari-extension",
      Jb = "safari-web-extension",
      Vb = /Minified React error #\d+;/i;

    function pb(tt, jt) {
      const bt = null === tt || void 0 === tt ? void 0 : tt.includes(Cb),
        dt = !bt && (null === tt || void 0 === tt ? void 0 : tt.includes("safari-web-extension"));
      return bt || dt ? [(null === tt || void 0 === tt ? void 0 : tt.includes("@")) ? tt.split("@")[0] : tt, bt ? `${Cb}:${jt}` : `${Jb}:${jt}`] : [tt, jt]
    }
    const Ib = 1024;

    function Tb(tt) {
      let jt = [];
      tt.stacktrace ? jt = tt.stacktrace.split("\n").filter(((tt, jt) => jt % 2 === 0)) : tt.stack && (jt = tt.stack.split("\n"));
      const bt = jt.reduce(((jt, bt, dt) => {
        if (bt.length > Ib) return jt;
        let qt, Kt, Wt, Dt, Qt;
        if (qt = Wb.exec(bt)) {
          if (Kt = qt[1], Wt = qt[2], Dt = qt[3], Qt = qt[4], null === Wt || void 0 === Wt ? void 0 : Wt.startsWith("eval")) {
            const tt = Db.exec(Wt);
            tt && (Wt = tt[1], Dt = tt[2], Qt = tt[3])
          }
          Wt = (null === Wt || void 0 === Wt ? void 0 : Wt.startsWith("address at ")) ? Wt.substring(11) : Wt, [Kt, Wt] = pb(Kt, Wt)
        } else if (qt = ab.exec(bt)) {
          if (Kt = qt[1], Wt = qt[3], Dt = qt[4], Qt = qt[5], Wt && Wt.includes(" > eval")) {
            const tt = Qb.exec(Wt);
            tt && (Kt = Kt || "eval", Wt = tt[1], Dt = tt[2])
          } else 0 === dt && !Qt && Yt(tt.columnNumber) && (Qt = String(tt.columnNumber + 1));
          [Kt, Wt] = pb(Kt, Wt)
        }
        return (Wt || Kt) && jt.push(Kb(Wt, Kt, Dt ? Number(Dt) : void 0, Qt ? Number(Qt) : void 0)), jt
      }), []);
      return Vb.test(tt.message) ? bt.slice(1) : bt
    }

    function nb(tt) {
      return {
        frames: Tb(tt)
      }
    }
    const ob = "http-request-start",
      rb = "http-request-end";
    var ib = class tt {
      constructor() {
        this.subscribers = []
      }
      subscribe(tt) {
        return this.subscribers.push(tt), {
          unsubscribe: () => this.unsubscribe(tt)
        }
      }
      unsubscribe(tt) {
        this.subscribers = this.subscribers.filter((jt => jt !== tt))
      }
      notify(tt) {
        this.subscribers.forEach((jt => jt(tt)))
      }
      first() {
        const jt = new tt,
          bt = tt => {
            jt.notify(tt), dt.unsubscribe()
          },
          dt = this.subscribe(bt),
          qt = jt.unsubscribe.bind(jt);
        return this.withUnsubscribeOverride(jt, qt, bt)
      }
      takeWhile(jt) {
        const bt = new tt,
          dt = tt => {
            jt(tt) ? bt.notify(tt) : bt.unsubscribe(dt)
          };
        this.subscribe(dt);
        const qt = bt.unsubscribe.bind(bt);
        return this.withUnsubscribeOverride(bt, qt, dt)
      }
      filter(jt) {
        const bt = new tt,
          dt = tt => {
            jt(tt) && bt.notify(tt)
          };
        this.subscribe(dt);
        const qt = bt.unsubscribe.bind(bt);
        return this.withUnsubscribeOverride(bt, qt, dt)
      }
      merge() {
        const jt = new tt,
          bt = [];
        for (var dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
        qt.forEach((tt => {
          const dt = tt.subscribe((tt => {
            jt.notify(tt)
          }));
          bt.push(dt)
        }));
        const Wt = jt.unsubscribeAll.bind(jt);
        return jt.unsubscribe = () => {
          bt.forEach((tt => tt.unsubscribe())), Wt()
        }, jt
      }
      withUnsubscribeOverride(tt, jt, bt) {
        return tt.unsubscribe = tt => {
          jt(tt), this.unsubscribe(bt)
        }, tt
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Rb = function(tt) {
      return tt.TRACE = "trace", tt.DEBUG = "debug", tt.INFO = "info", tt.LOG = "log", tt.WARN = "warn", tt.ERROR = "error", tt
    }({});
    const zb = "log",
      lb = ["trace", "debug", "info", "log", "warn", "error"];
    let Bb, Yb = !1;
    const Nb = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      vb = "Error",
      Ob = tt => tt.map((tt => St(tt) ? Uj(tt) : String(tt))).join(" ");

    function Sb(tt) {
      let jt, bt, dt, qt, Kt = [];
      if (ht(tt) && tt.error) jt = tt.error.message, bt = tt.error.name, Kt = Tb(tt.error);
      else if ((dt = Zt(tt)) || Pt(tt)) {
        const {
          name: qt,
          message: Kt
        } = tt;
        bt = null !== qt && void 0 !== qt ? qt : dt ? "DOMError" : "DOMException", jt = Kt ? `${bt}: ${Kt}` : bt
      } else xt(tt) ? (bt = tt.name, jt = tt.message, Kt = Tb(tt)) : (St(tt) || (qt = Ut(tt))) && (bt = qt ? tt.constructor.name : void 0, jt = `Non-Error exception captured with keys: ${Object.keys(tt)}`);
      return [jt, bt, Kt]
    }

    function Mb(tt) {
      const [jt, bt, dt, qt, Kt] = tt;
      let Wt, Dt, Qt = [];
      const Ct = Bt(jt),
        Jt = Kb(bt, "?", dt, qt);
      return Kt || !Ct ? ([Wt, Dt, Qt] = Sb(null !== Kt && void 0 !== Kt ? Kt : jt), 0 === Qt.length && (Qt = [Jt])) : Ct && ([Wt, Dt] = function(tt) {
        var jt, bt;
        const dt = tt.match(Nb),
          qt = null !== (jt = null === dt || void 0 === dt ? void 0 : dt[1]) && void 0 !== jt ? jt : vb;
        return [null !== (bt = null === dt || void 0 === dt ? void 0 : dt[2]) && void 0 !== bt ? bt : tt, qt]
      }(jt), Qt = [Jt]), {
        value: Wt,
        type: Dt,
        stackFrames: Qt
      }
    }

    function Hb(tt, jt) {
      return xt(tt[0]) ? Mb(tt) : {
        value: jt(tt)
      }
    }
    const cb = tt => tt.map((tt => {
      try {
        return String(tt)
      } catch (jt) {
        return ""
      }
    })).join(" ");
    var sb = class tt extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = db, this.errorSerializer = cb
      }
      initialize() {
        var jt, bt;
        const dt = this.config.consoleInstrumentation,
          qt = (null === dt || void 0 === dt ? void 0 : dt.serializeErrors) || !!(null === dt || void 0 === dt ? void 0 : dt.errorSerializer);
        this.errorSerializer = qt ? null !== (jt = null === dt || void 0 === dt ? void 0 : dt.errorSerializer) && void 0 !== jt ? jt : Ob : cb;
        const Kt = null !== (bt = null === dt || void 0 === dt ? void 0 : dt.disabledLevels) && void 0 !== bt ? bt : tt.defaultDisabledLevels,
          Wt = function(tt) {
            if (Bb || (Bb = new ib), !Yb) {
              const jt = null !== tt && void 0 !== tt ? tt : tb;
              lb.forEach((tt => {
                console[tt] = function() {
                  for (var bt, dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
                  Bb.notify({
                    type: "console",
                    level: tt,
                    args: qt
                  }), null === (bt = jt[tt]) || void 0 === bt || bt.apply(console, qt)
                }
              })), Yb = !0
            }
            return Bb
          }(this.unpatchedConsole);
        this.subscription = Wt.subscribe((jt => {
          let {
            level: bt,
            args: qt
          } = jt;
          if (!Kt.includes(bt)) try {
            if (bt !== Rb.ERROR || (null === dt || void 0 === dt ? void 0 : dt.consoleErrorAsLog))
              if (bt === Rb.ERROR && (null === dt || void 0 === dt ? void 0 : dt.consoleErrorAsLog)) {
                const {
                  value: jt,
                  type: dt,
                  stackFrames: Kt
                } = Hb(qt, this.errorSerializer);
                this.api.pushLog(jt ? [tt.consoleErrorPrefix + jt] : qt, {
                  level: bt,
                  context: {
                    value: null !== jt && void 0 !== jt ? jt : "",
                    type: null !== dt && void 0 !== dt ? dt : "",
                    stackFrames: (null === Kt || void 0 === Kt ? void 0 : Kt.length) ? Ob(Kt) : ""
                  }
                })
              } else this.api.pushLog(qt, {
                level: bt
              });
            else {
              const {
                value: jt,
                type: bt,
                stackFrames: dt
              } = Hb(qt, this.errorSerializer);
              if (jt && !bt && !dt) return void this.api.pushError(new Error(tt.consoleErrorPrefix + jt));
              this.api.pushError(new Error(tt.consoleErrorPrefix + jt), {
                type: bt,
                stackFrames: dt
              })
            }
          } catch (Wt) {
            this.logError(Wt)
          }
        }))
      }
      destroy() {
        var tt;
        null === (tt = this.subscription) || void 0 === tt || tt.unsubscribe(), this.subscription = void 0
      }
    };
    sb.defaultDisabledLevels = [Rb.DEBUG, Rb.TRACE, Rb.LOG], sb.consoleErrorPrefix = "console.error: ";
    const mb = [];
    var eb = class extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = db
      }
      initialize() {
        this.logDebug("Initializing"),
          function(tt) {
            const jt = window.onerror;
            window.onerror = function() {
              for (var bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
              try {
                const {
                  value: jt,
                  type: bt,
                  stackFrames: qt
                } = Mb(dt), Kt = dt[4];
                if (jt) {
                  const dt = {
                    type: bt,
                    stackFrames: qt
                  };
                  null != Kt && (dt.originalError = Kt), tt.pushError(new Error(jt), dt)
                }
              } finally {
                null === jt || void 0 === jt || jt.apply(window, dt)
              }
            }
          }(this.api),
          function(tt) {
            const jt = jt => {
              var bt;
              let dt, qt, Kt = jt;
              if (Kt.reason) Kt = jt.reason;
              else if (null === (bt = jt.detail) || void 0 === bt ? void 0 : bt.reason) {
                var Wt;
                Kt = null === (Wt = jt.detail) || void 0 === Wt ? void 0 : Wt.reason
              }
              let Dt = [];
              mt(Kt) ? (dt = `Non-Error promise rejection captured with value: ${String(Kt)}`, qt = "UnhandledRejection") : [dt, qt, Dt] = Sb(Kt), dt && tt.pushError(new Error(dt), {
                type: qt,
                stackFrames: Dt
              })
            };
            window.addEventListener("unhandledrejection", jt), mb.push(jt)
          }(this.api)
      }
    };
    const Ub = "unknown";
    var Gb = class extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = db, this.waitingForActivation = !1, this.sendViewChangedEvent = tt => {
          var jt;
          if (this.waitingForActivation || document.prerendering) return;
          const bt = tt.view;
          if (bt && bt.name !== (null === (jt = this.notifiedView) || void 0 === jt ? void 0 : jt.name)) {
            var dt, qt, Kt;
            const tt = null !== (dt = null === (qt = this.notifiedView) || void 0 === qt ? void 0 : qt.name) && void 0 !== dt ? dt : Ub;
            this.notifiedView = bt, this.api.pushEvent(lj, {
              fromView: tt,
              toView: null !== (Kt = bt.name) && void 0 !== Kt ? Kt : Ub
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
    class xb {
      t;
      o = 0;
      i = [];
      l(tt) {
        if (tt.hadRecentInput) return;
        const jt = this.i[0],
          bt = this.i.at(-1);
        this.o && jt && bt && tt.startTime - bt.startTime < 1e3 && tt.startTime - jt.startTime < 5e3 ? (this.o += tt.value, this.i.push(tt)) : (this.o = tt.value, this.i = [tt]), this.t?.(tt)
      }
    }
    const hb = () => {
        const tt = performance.getEntriesByType("navigation")[0];
        if (tt && tt.responseStart > 0 && tt.responseStart < performance.now()) return tt
      },
      Zb = tt => {
        if ("loading" === document.readyState) return "loading";
        const jt = hb();
        if (jt) {
          if (tt < jt.domInteractive) return "loading";
          if (0 === jt.domContentLoadedEventStart || tt < jt.domContentLoadedEventStart) return "dom-interactive";
          if (0 === jt.domComplete || tt < jt.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Pb = tt => {
        const jt = tt.nodeName;
        return 1 === tt.nodeType ? jt.toLowerCase() : jt.toUpperCase().replace(/^#/, "")
      },
      ub = tt => {
        let jt = "";
        try {
          for (; 9 !== tt?.nodeType;) {
            const bt = tt,
              dt = bt.id ? "#" + bt.id : [Pb(bt), ...Array.from(bt.classList ?? []).sort()].join(".");
            if (jt.length + dt.length > 99) return jt || dt;
            if (jt = jt ? dt + ">" + jt : dt, bt.id) break;
            tt = bt.parentNode
          }
        } catch {}
        return jt
      },
      gb = new WeakMap;

    function Xb(tt, jt) {
      let bt = gb.get(jt);
      return bt || (bt = new WeakMap, gb.set(jt, bt)), bt.get(tt) || bt.set(tt, new jt), bt.get(tt)
    }
    let Eb = -1;
    const Fb = () => Eb,
      yb = tt => {
        addEventListener("pageshow", (jt => {
          jt.persisted && (Eb = jt.timeStamp, tt(jt))
        }), !0)
      },
      Lb = (tt, jt, bt, dt) => {
        let qt, Kt;
        return Wt => {
          jt.value >= 0 && (Wt || dt) && (Kt = jt.value - (qt ?? 0), (Kt || void 0 === qt) && (qt = jt.value, jt.delta = Kt, jt.rating = ((tt, jt) => tt > jt[1] ? "poor" : tt > jt[0] ? "needs-improvement" : "good")(jt.value, bt), tt(jt)))
        }
      },
      kb = tt => {
        requestAnimationFrame((() => requestAnimationFrame((() => tt()))))
      },
      fb = () => hb()?.activationStart ?? 0;
    let wb = -1;
    const Ab = new Set,
      td = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      jd = tt => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === tt.type)
            for (const tt of Ab) tt();
          isFinite(wb) || (wb = "visibilitychange" === tt.type ? tt.timeStamp : 0, removeEventListener("prerenderingchange", jd, !0))
        }
      },
      bd = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (wb = 1 / 0), wb < 0) {
          const tt = fb(),
            jt = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((jt => "hidden" === jt.name && jt.startTime >= tt))?.startTime;
          wb = jt ?? td(), addEventListener("visibilitychange", jd, !0), addEventListener("prerenderingchange", jd, !0), yb((() => {
            setTimeout((() => {
              wb = td()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return wb
          },
          onHidden(tt) {
            Ab.add(tt)
          }
        }
      },
      dd = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = arguments.length > 4 ? arguments[4] : void 0,
          Kt = arguments.length > 5 ? arguments[5] : void 0,
          Wt = arguments.length > 6 ? arguments[6] : void 0;
        const Dt = hb(),
          Qt = Dt?.navigationId || 0;
        let Ct = "navigate";
        return bt ? Ct = bt : Fb() >= 0 ? Ct = "back-forward-cache" : Dt && (document.prerendering || fb() > 0 ? Ct = "prerender" : document.wasDiscarded ? Ct = "restore" : Dt.type && (Ct = Dt.type.replace(/_/g, "-"))), {
          name: tt,
          value: jt,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Ct,
          navigationId: dt || Qt,
          navigationInteractionId: qt,
          navigationURL: Kt || Dt?.name,
          navigationStartTime: Wt || 0
        }
      },
      qd = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const dt = tt.filter((tt => PerformanceObserver.supportedEntryTypes.includes(tt)));
          if (dt.length > 0) {
            const tt = new PerformanceObserver((tt => {
              queueMicrotask((() => {
                const bt = tt.getEntries();
                dt.length > 1 && bt.sort(((tt, jt) => tt.startTime + tt.duration - (jt.startTime + jt.duration))), jt(bt)
              }))
            }));
            for (const jt of dt) tt.observe({
              type: jt,
              buffered: !0,
              ...bt
            });
            return tt
          }
        } catch {}
      },
      Kd = tt => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && tt && tt.reportSoftNavs,
      Wd = (tt, jt) => {
        if (tt.set(jt.navigationId, jt), tt.size > 2) {
          const jt = tt.keys().next().value;
          void 0 !== jt && tt.delete(jt)
        }
      },
      Dd = tt => {
        let jt = !1;
        return () => {
          jt || (tt(), jt = !0)
        }
      };
    class Qd {
      u
    }
    const Cd = tt => {
        document.prerendering ? addEventListener("prerenderingchange", tt, !0) : tt()
      },
      Jd = [1800, 3e3],
      Vd = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = Kd(jt);
        Cd((() => {
          const dt = Xb(jt, Qd),
            qt = bd();
          let Kt, Wt = dd("FCP");
          const Dt = qd(["paint"], (tt => {
            for (const jt of tt) "first-contentful-paint" === jt.name && (Dt.disconnect(), jt.startTime < qt.firstHiddenTime && (Wt.value = Math.max(jt.startTime - fb(), 0), Wt.entries.push(jt), Wt.navigationId = jt.navigationId || Wt.navigationId, Kt(!0)))
          }));
          Dt && (Kt = Lb(tt, Wt, Jd, jt.reportAllChanges), yb((bt => {
            Wt = dd("FCP", -1, "back-forward-cache", Wt.navigationId, Wt.navigationInteractionId, Wt.navigationURL, Fb()), Kt = Lb(tt, Wt, Jd, jt.reportAllChanges), kb((() => {
              Wt.value = performance.now() - bt.timeStamp, Kt(!0)
            }))
          }))), bt && qd(["soft-navigation"], (bt => {
            bt.forEach((bt => {
              dt.u && bt.navigationId && Wd(dt.u, bt);
              const qt = Math.max((bt.presentationTime || bt.paintTime || 0) - bt.startTime, 0);
              Wt = dd("FCP", qt, "soft-navigation", bt.navigationId, bt.interactionId, bt.name, bt.startTime), Kt = Lb(tt, Wt, Jd, jt.reportAllChanges), Kt(!0)
            }))
          }), jt)
        }))
      },
      pd = [.1, .25],
      Id = tt => tt.find((tt => 1 === tt.node?.nodeType)) || tt[0];
    let Td = 0,
      nd = 1 / 0,
      od = 0;
    const rd = tt => {
      for (const jt of tt) jt.interactionId && (nd = Math.min(nd, jt.interactionId), od = Math.max(od, jt.interactionId), Td = od ? (od - nd) / 7 + 1 : 0)
    };
    let Rd;
    const zd = () => Rd ? Td : performance.interactionCount ?? 0;
    class ld {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return zd() - this.h
      }
      D() {
        this.h = zd(), this.v.length = 0, this.p.clear()
      }
      S(tt) {
        const jt = this.T(),
          bt = Math.min(this.v.length - 1, Math.floor(jt / 50));
        return !jt || -1 !== bt || "soft-navigation" !== tt && "back-forward-cache" !== tt ? this.v[bt] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(tt) {
        if (this.m?.(tt), !tt.interactionId) return;
        const jt = this.v.at(-1);
        let bt = this.p.get(tt.interactionId);
        if (bt || this.v.length < 10 || tt.duration > jt.k) {
          if (bt ? tt.duration > bt.k ? (bt.entries = [tt], bt.k = tt.duration) : tt.duration === bt.k && tt.startTime === bt.entries[0].startTime && bt.entries.push(tt) : (bt = {
              id: tt.interactionId,
              entries: [tt],
              k: tt.duration
            }, this.p.set(bt.id, bt), this.v.push(bt)), this.v.sort(((tt, jt) => jt.k - tt.k)), this.v.length > 10) {
            const tt = this.v.splice(10);
            for (const jt of tt) this.p.delete(jt.id)
          }
          this.M?.(bt)
        }
      }
    }
    const Bd = tt => {
        const jt = "requestIdleCallback" in globalThis ? 1e3 : 0,
          bt = globalThis.requestIdleCallback || setTimeout,
          dt = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) tt();
        else {
          const qt = Dd(tt);
          let Kt = -1;
          const Wt = () => {
            dt(Kt), qt()
          };
          addEventListener("visibilitychange", Wt, {
            once: !0,
            capture: !0
          }), Kt = bt((() => {
            removeEventListener("visibilitychange", Wt, {
              capture: !0
            }), qt()
          }), {
            timeout: jt
          })
        }
      },
      Yd = [200, 500],
      Nd = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = Xb(jt = Object.assign({}, jt), ld);
        let dt = [],
          qt = [],
          Kt = 0;
        const Wt = new WeakMap,
          Dt = new WeakMap;
        let Qt = !1;
        const Ct = () => {
            Qt || (Qt = !0, Bd(Jt))
          },
          Jt = () => {
            const tt = new Set(bt.v.map((tt => Wt.get(tt.entries[0])))),
              jt = qt.length - 10;
            qt = qt.filter(((bt, dt) => dt >= jt || tt.has(bt)));
            const Dt = new Set;
            for (const bt of qt) {
              const tt = Vt(bt.startTime, bt.processingEnd);
              for (const jt of tt) Dt.add(jt)
            }
            const Ct = dt.length - 10;
            dt = dt.filter(((tt, jt) => Dt.has(tt) || jt >= Ct && tt.startTime > Kt)), Qt = !1
          };
        bt.m = tt => {
          const bt = tt.startTime + tt.duration;
          let dt;
          Kt = Math.max(Kt, tt.processingEnd);
          for (let Kt = qt.length - 1; Kt >= 0; Kt--) {
            const Wt = qt[Kt];
            if (Math.abs(bt - Wt.renderTime) <= 8) {
              dt = Wt, dt.startTime = Math.min(tt.startTime, dt.startTime), dt.processingStart = Math.min(tt.processingStart, dt.processingStart), dt.processingEnd = Math.max(tt.processingEnd, dt.processingEnd), jt.includeProcessedEventEntries && dt.entries.push(tt);
              break
            }
          }
          dt || (dt = {
            startTime: tt.startTime,
            processingStart: tt.processingStart,
            processingEnd: tt.processingEnd,
            renderTime: bt,
            entries: jt.includeProcessedEventEntries ? [tt] : []
          }, qt.push(dt)), tt.interactionId && Wt.set(tt, dt), Ct()
        }, bt.M = tt => {
          if (!Dt.get(tt)) {
            const bt = tt.entries.find((tt => tt.target))?.target;
            if (bt) {
              const dt = jt.generateTarget?.(bt) ?? ub(bt);
              Dt.set(tt, dt)
            } else {
              const jt = tt.entries.find((tt => tt.targetSelector))?.targetSelector;
              jt && Dt.set(tt, jt)
            }
          }
        };
        const Vt = (tt, jt) => {
          const bt = [];
          for (const qt of dt)
            if (!(qt.startTime + qt.duration < tt)) {
              if (qt.startTime > jt) break;
              bt.push(qt)
            } return bt
        };
        qd(["long-animation-frame"], (tt => {
            dt = dt.concat(tt), Ct()
          }), jt),
          function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const bt = bd();
            Cd((() => {
              "interactionCount" in performance || Rd || (Rd = qd(["event"], rd, {
                durationThreshold: 0
              }));
              let dt, qt = dd("INP");
              const Kt = Xb(jt, ld),
                Wt = (bt, Wt, Dt, Qt, Ct) => {
                  Kt.D(), qt = dd("INP", -1, bt, Wt, Dt, Qt, Ct), dt = Lb(tt, qt, Yd, jt.reportAllChanges)
                },
                Dt = () => {
                  const tt = Kt.S(qt.navigationType);
                  tt && tt.k !== qt.value && (qt.value = tt.k, qt.entries = tt.entries, dt())
                },
                Qt = tt => {
                  Dt(), dt(!0), Wt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                },
                Ct = function(tt) {
                  let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Bd((() => {
                    for (const jt of tt) "soft-navigation" !== jt.entryType ? Kt.l(jt) : Qt(jt);
                    Dt(), jt && dt(!0)
                  }))
                },
                Jt = ["event", "first-input"];
              Kd(jt) && Jt.push("soft-navigation");
              const Vt = qd(Jt, Ct, {
                ...jt,
                durationThreshold: jt.durationThreshold ?? 40
              });
              dt = Lb(tt, qt, Yd, jt.reportAllChanges), Vt && (bt.onHidden((() => {
                Ct(Vt.takeRecords(), !0)
              })), yb((() => {
                Wt("back-forward-cache", qt.navigationId, qt.navigationInteractionId, qt.navigationURL, Fb())
              })))
            }))
          }((jt => {
            tt((tt => {
              if (0 === tt.entries.length) {
                const jt = tt.navigationStartTime || 0,
                  bt = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: tt.value,
                    loadState: Zb(jt)
                  };
                return Object.assign(tt, {
                  attribution: bt
                })
              }
              const jt = tt.entries[0],
                dt = Wt.get(jt),
                qt = Math.max(dt.processingStart, jt.startTime),
                Kt = Math.max(jt.startTime + jt.duration, qt),
                Qt = Math.min(dt.processingEnd, Kt),
                Ct = dt.entries.sort(((tt, jt) => tt.processingStart - jt.processingStart)),
                Jt = Vt(jt.startTime, Qt),
                pt = bt.p.get(jt.interactionId),
                It = {
                  interactionTarget: Dt.get(pt),
                  interactionType: jt.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: jt.startTime,
                  nextPaintTime: Kt,
                  processedEventEntries: Ct,
                  longAnimationFrameEntries: Jt,
                  inputDelay: qt - jt.startTime,
                  processingDuration: Qt - qt,
                  presentationDelay: Kt - Qt,
                  loadState: Zb(jt.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (tt => {
                const jt = tt.interactionTime,
                  bt = tt.nextPaintTime;
                if (!tt.longAnimationFrameEntries?.length || !jt || !bt) return;
                const dt = tt.inputDelay,
                  qt = tt.processingDuration;
                let Kt, Wt, Dt = 0,
                  Qt = 0,
                  Ct = 0,
                  Jt = 0;
                for (const It of tt.longAnimationFrameEntries) {
                  Qt = Qt + It.startTime + It.duration - It.styleAndLayoutStart;
                  for (const tt of It.scripts) {
                    const bt = tt.startTime + tt.duration;
                    if (bt < jt) continue;
                    const Ct = bt - Math.max(jt, tt.startTime),
                      Vt = tt.duration ? Ct / tt.duration * tt.forcedStyleAndLayoutDuration : 0;
                    Dt += Ct - Vt, Qt += Vt, Ct > Jt && (Wt = tt.startTime < jt + dt ? "input-delay" : tt.startTime >= jt + dt + qt ? "presentation-delay" : "processing-duration", Kt = tt, Jt = Ct)
                  }
                }
                const Vt = tt.longAnimationFrameEntries.at(-1),
                  pt = Vt ? Vt.startTime + Vt.duration : 0;
                pt >= jt + dt + qt && (Ct = bt - pt), Kt && Wt && (tt.longestScript = {
                  entry: Kt,
                  subpart: Wt,
                  intersectingDuration: Jt
                }), tt.totalScriptDuration = Dt, tt.totalStyleAndLayoutDuration = Qt, tt.totalPaintDuration = Ct, tt.totalUnattributedDuration = bt - jt - Dt - Qt - Ct
              })(It), Object.assign(tt, {
                attribution: It
              })
            })(jt))
          }), jt)
      };
    class vd {
      m;
      u;
      l(tt) {
        this.m?.(tt)
      }
    }
    const Od = [2500, 4e3];
    let Sd = 50;
    const Md = [];
    qd(["resource"], (tt => {
      for (const jt of tt) Md.push(jt), Md.length > Sd && Md.shift()
    }));
    const Hd = [800, 1800],
      cd = tt => {
        document.prerendering ? Cd((() => cd(tt))) : "complete" !== document.readyState ? addEventListener("load", (() => cd(tt)), !0) : setTimeout(tt)
      },
      sd = "load_state",
      md = "time_to_first_byte";
    var ed = class {
        constructor(tt, jt) {
          this.corePushMeasurement = tt, this.webVitalConfig = jt
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var tt;
          ! function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const bt = Xb(jt = Object.assign({}, jt), xb),
              dt = new WeakMap;
            bt.t = tt => {
                if (tt?.sources?.length) {
                  const bt = Id(tt.sources),
                    qt = bt?.node;
                  if (qt) {
                    const tt = jt.generateTarget?.(qt) ?? ub(qt);
                    dt.set(bt, tt)
                  }
                }
              },
              function(tt) {
                let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const bt = bd();
                Vd(Dd((() => {
                  let dt, qt = dd("CLS", 0);
                  const Kt = Xb(jt, xb),
                    Wt = (bt, Wt, Dt, Qt, Ct) => {
                      qt = dd("CLS", 0, bt, Wt, Dt, Qt, Ct), Kt.o = 0, dt = Lb(tt, qt, pd, jt.reportAllChanges)
                    },
                    Dt = function() {
                      let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Kt.o > qt.value && (qt.value = Kt.o, qt.entries = Kt.i), dt(tt)
                    },
                    Qt = tt => {
                      Dt(!0), Wt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                    },
                    Ct = tt => {
                      for (const jt of tt) "soft-navigation" !== jt.entryType ? Kt.l(jt) : Qt(jt);
                      Dt()
                    },
                    Jt = ["layout-shift"];
                  Kd(jt) && Jt.push("soft-navigation");
                  const Vt = qd(Jt, Ct);
                  Vt && (dt = Lb(tt, qt, pd, jt.reportAllChanges), bt.onHidden((() => {
                    Ct(Vt.takeRecords()), dt(!0)
                  })), yb((() => {
                    Wt("back-forward-cache", qt.navigationId, qt.navigationInteractionId, qt.navigationURL, Fb()), kb(dt)
                  })), setTimeout(dt))
                })))
              }((jt => {
                tt((tt => {
                  let jt = {};
                  if (tt.entries.length) {
                    const bt = tt.entries.reduce(((tt, jt) => tt.value > jt.value ? tt : jt));
                    if (bt?.sources?.length) {
                      const tt = Id(bt.sources);
                      tt && (jt = {
                        largestShiftTarget: dt.get(tt),
                        largestShiftTime: bt.startTime,
                        largestShiftValue: bt.value,
                        largestShiftSource: tt,
                        largestShiftEntry: bt,
                        loadState: Zb(bt.startTime)
                      })
                    }
                  }
                  return Object.assign(tt, {
                    attribution: jt
                  })
                })(jt))
              }), jt)
          }((tt => {
            const {
              loadState: jt,
              largestShiftValue: bt,
              largestShiftTime: dt,
              largestShiftTarget: qt
            } = tt.attribution, Kt = this.buildInitialValues(tt);
            this.addIfPresent(Kt, "largest_shift_value", bt), this.addIfPresent(Kt, "largest_shift_time", dt);
            const Wt = this.buildInitialContext(tt);
            this.addIfPresent(Wt, sd, jt), this.addIfPresent(Wt, "largest_shift_target", qt), this.pushMeasurement(Kt, Wt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureFCP() {
          var tt;
          ! function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const bt = Xb(jt = Object.assign({}, jt), Qd);
            Kd(jt) && (bt.u = new Map), Vd((jt => {
              tt((tt => {
                let jt = {
                  timeToFirstByte: 0,
                  firstByteToFCP: tt.value,
                  loadState: Zb(Fb())
                };
                if ("soft-navigation" !== tt.navigationType) {
                  if (tt.entries.length) {
                    const bt = hb(),
                      dt = tt.entries.at(-1);
                    if (bt) {
                      const qt = bt.responseStart,
                        Kt = bt.activationStart || 0,
                        Wt = Math.max(0, qt - Kt);
                      jt = {
                        timeToFirstByte: Wt,
                        firstByteToFCP: tt.value - Wt,
                        loadState: Zb(tt.entries[0].startTime),
                        navigationEntry: bt,
                        fcpEntry: dt
                      }
                    }
                  }
                } else {
                  const dt = bt.u?.get(tt.navigationId);
                  dt && (jt = {
                    timeToFirstByte: 0,
                    firstByteToFCP: tt.value,
                    loadState: "complete",
                    navigationEntry: dt
                  })
                }
                return Object.assign(tt, {
                  attribution: jt
                })
              })(jt))
            }), jt)
          }((tt => {
            const {
              firstByteToFCP: jt,
              timeToFirstByte: bt,
              loadState: dt
            } = tt.attribution, qt = this.buildInitialValues(tt);
            this.addIfPresent(qt, "first_byte_to_fcp", jt), this.addIfPresent(qt, md, bt);
            const Kt = this.buildInitialContext(tt);
            this.addIfPresent(Kt, sd, dt), this.pushMeasurement(qt, Kt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureINP() {
          var tt;
          Nd((tt => {
            var jt;
            const {
              interactionTime: bt,
              presentationDelay: dt,
              inputDelay: qt,
              processingDuration: Kt,
              nextPaintTime: Wt,
              loadState: Dt,
              interactionTarget: Qt,
              interactionType: Ct,
              totalScriptDuration: Jt,
              totalStyleAndLayoutDuration: Vt,
              totalPaintDuration: pt,
              totalUnattributedDuration: It,
              longestScript: Tt
            } = tt.attribution, nt = this.buildInitialValues(tt);
            this.addIfPresent(nt, "interaction_time", bt), this.addIfPresent(nt, "presentation_delay", dt), this.addIfPresent(nt, "input_delay", qt), this.addIfPresent(nt, "processing_duration", Kt), this.addIfPresent(nt, "next_paint_time", Wt), this.addNumberIfDefined(nt, "total_script_duration", Jt), this.addNumberIfDefined(nt, "total_style_and_layout_duration", Vt), this.addNumberIfDefined(nt, "total_paint_duration", pt), this.addNumberIfDefined(nt, "total_unattributed_duration", It), this.addNumberIfDefined(nt, "longest_script_intersecting_duration", null === Tt || void 0 === Tt ? void 0 : Tt.intersectingDuration);
            const ot = this.buildInitialContext(tt);
            this.addIfPresent(ot, sd, Dt), this.addIfPresent(ot, "interaction_target", Qt), this.addIfPresent(ot, "interaction_type", Ct), this.addIfPresent(ot, "longest_script_subpart", null === Tt || void 0 === Tt ? void 0 : Tt.subpart), this.addIfPresent(ot, "longest_script_invoker_type", null === Tt || void 0 === Tt ? void 0 : Tt.entry.invokerType), (null === (jt = this.webVitalConfig) || void 0 === jt ? void 0 : jt.trackAttributionSources) && (this.addIfPresent(ot, "longest_script_invoker", null === Tt || void 0 === Tt ? void 0 : Tt.entry.invoker), this.addIfPresent(ot, "longest_script_source_url", null === Tt || void 0 === Tt ? void 0 : Tt.entry.sourceURL), this.addIfPresent(ot, "longest_script_source_function_name", null === Tt || void 0 === Tt ? void 0 : Tt.entry.sourceFunctionName), this.addIfPresent(ot, "longest_script_source_char_position", void 0 !== (null === Tt || void 0 === Tt ? void 0 : Tt.entry.sourceCharPosition) ? String(Tt.entry.sourceCharPosition) : void 0)), this.pushMeasurement(nt, ot)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureLCP() {
          var tt;
          ! function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (jt = Object.assign({}, jt)).resourceBufferSize && (Sd = jt.resourceBufferSize);
            const bt = Xb(jt, vd),
              dt = new WeakMap;
            Kd(jt) && (bt.u = new Map), bt.m = tt => {
                const bt = tt.element;
                if (bt) {
                  const qt = jt.generateTarget?.(bt) ?? ub(bt);
                  dt.set(tt, qt)
                } else tt.id && dt.set(tt, `#${tt.id}`)
              },
              function(tt) {
                let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  bt = !1;
                const dt = Kd(jt);
                Cd((() => {
                  let qt, Kt = bd(),
                    Wt = dd("LCP");
                  const Dt = Xb(jt, vd),
                    Qt = (dt, Dt, Qt, Ct, Jt) => {
                      Wt = dd("LCP", -1, dt, Dt, Qt, Ct, Jt), qt = Lb(tt, Wt, Od, jt.reportAllChanges), bt = !1, "soft-navigation" === dt && (Kt = bd(!0))
                    },
                    Ct = tt => {
                      Dt.u && tt.navigationId && Wd(Dt.u, tt), bt || qt(!0), Qt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime);
                      const jt = tt.getLargestInteractionContentfulPaint?.();
                      jt && Jt([jt])
                    },
                    Jt = tt => {
                      jt.reportAllChanges || dt || (tt = tt.slice(-1));
                      for (const jt of tt) {
                        if (!jt) continue;
                        if ("soft-navigation" === jt.entryType) {
                          Ct(jt);
                          continue
                        }
                        let tt = 0,
                          bt = [],
                          dt = jt.startTime;
                        if ("largest-contentful-paint" === jt.entryType) tt = Math.max(jt.startTime - fb(), 0), Dt.l(jt), bt = [jt];
                        else if ("interaction-contentful-paint" === jt.entryType) {
                          const qt = jt;
                          if (!Wt.navigationId) continue;
                          if ("interactionId" in qt && qt.interactionId != Wt.navigationInteractionId) continue;
                          dt = qt.largestContentfulPaint?.renderTime || 0, tt = Math.max(dt - jt.startTime, 0), qt.largestContentfulPaint && (Dt.l(qt.largestContentfulPaint), bt = [qt.largestContentfulPaint])
                        }
                        dt < Kt.firstHiddenTime && (Wt.value = tt, Wt.entries = bt, qt())
                      }
                    },
                    Vt = ["largest-contentful-paint"];
                  dt && Vt.push("interaction-contentful-paint", "soft-navigation");
                  const pt = qd(Vt, Jt);
                  if (pt) {
                    qt = Lb(tt, Wt, Od, jt.reportAllChanges);
                    const Kt = ["keydown", "click", "visibilitychange"],
                      Dt = tt => {
                        if (tt.isTrusted && !bt) {
                          const tt = Wt.id;
                          Bd((() => {
                            if (!bt) {
                              if (!dt) {
                                pt.disconnect();
                                for (const tt of Kt) removeEventListener(tt, Dt, {
                                  capture: !0
                                })
                              }
                              tt === Wt.id && (bt = !0, qt(!0))
                            }
                          }))
                        }
                      };
                    for (const tt of Kt) addEventListener(tt, Dt, {
                      capture: !0
                    });
                    yb((dt => {
                      Qt("back-forward-cache", Wt.navigationId, Wt.navigationInteractionId, Wt.navigationURL, Fb()), qt = Lb(tt, Wt, Od, jt.reportAllChanges), kb((() => {
                        Wt.value = performance.now() - dt.timeStamp, bt = !0, qt(!0)
                      }))
                    }))
                  }
                }))
              }((jt => {
                tt((tt => {
                  let jt = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: tt.value
                  };
                  if (tt.entries.length) {
                    const qt = tt.entries.at(-1),
                      Kt = tt => tt.name === qt.url && (tt.requestStart || tt.startTime) <= qt.startTime,
                      Wt = qt.url && (Md.findLast(Kt) || performance.getEntriesByType("resource").findLast(Kt));
                    let Dt;
                    jt.target = dt.get(qt), jt.lcpEntry = qt, qt.url && (jt.url = qt.url), Wt && (jt.lcpResourceEntry = Wt);
                    let Qt = 0,
                      Ct = 0;
                    if ("soft-navigation" !== tt.navigationType ? (Dt = hb(), Qt = Dt?.activationStart ?? 0, Ct = Dt?.responseStart ?? 0) : (Qt = tt.navigationStartTime || 0, Dt = bt.u?.get(tt.navigationId)), Dt) {
                      const bt = Math.max(0, Ct - Qt),
                        dt = Math.max(bt, Wt ? (Wt.requestStart || Wt.startTime) - Qt : 0),
                        qt = Math.min(tt.value, Math.max(dt, Wt ? Wt.responseEnd - Qt : 0));
                      jt = {
                        ...jt,
                        timeToFirstByte: bt,
                        resourceLoadDelay: dt - bt,
                        resourceLoadDuration: qt - dt,
                        elementRenderDelay: tt.value - qt,
                        navigationEntry: Dt
                      }
                    }
                  }
                  return Object.assign(tt, {
                    attribution: jt
                  })
                })(jt))
              }), jt)
          }((tt => {
            var jt;
            const {
              elementRenderDelay: bt,
              resourceLoadDelay: dt,
              resourceLoadDuration: qt,
              timeToFirstByte: Kt,
              target: Wt,
              url: Dt,
              lcpResourceEntry: Qt
            } = tt.attribution, Ct = this.buildInitialValues(tt);
            this.addIfPresent(Ct, "element_render_delay", bt), this.addIfPresent(Ct, "resource_load_delay", dt), this.addIfPresent(Ct, "resource_load_duration", qt), this.addIfPresent(Ct, md, Kt);
            const Jt = this.buildInitialContext(tt);
            this.addIfPresent(Jt, "element", Wt), (null === (jt = this.webVitalConfig) || void 0 === jt ? void 0 : jt.trackAttributionSources) && (this.addIfPresent(Jt, "resource_url", Dt), this.addIfPresent(Jt, "resource_delivery_type", null === Qt || void 0 === Qt ? void 0 : Qt.deliveryType), this.addIfPresent(Jt, "resource_initiator_type", null === Qt || void 0 === Qt ? void 0 : Qt.initiatorType)), this.pushMeasurement(Ct, Jt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureTTFB() {
          var tt;
          ! function(tt) {
            ! function(tt) {
              let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const bt = Kd(jt);
              let dt = dd("TTFB"),
                qt = Lb(tt, dt, Hd, jt.reportAllChanges);
              cd((() => {
                const Kt = hb();
                if (Kt) {
                  const Wt = Kt.responseStart;
                  dt.value = Math.max(Wt - fb(), 0), dt.entries = [Kt], qt(!0), yb((() => {
                    dt = dd("TTFB", 0, "back-forward-cache", dt.navigationId, dt.navigationInteractionId, dt.navigationURL, Fb()), qt = Lb(tt, dt, Hd, jt.reportAllChanges), qt(!0)
                  })), bt && qd(["soft-navigation"], (bt => {
                    bt.forEach((bt => {
                      bt.navigationId && (dt = dd("TTFB", 0, "soft-navigation", bt.navigationId, bt.interactionId, bt.name, bt.startTime), dt.entries = [bt], qt = Lb(tt, dt, Hd, jt.reportAllChanges), qt(!0))
                    }))
                  }), jt)
                }
              }))
            }((jt => {
              tt((tt => {
                const jt = tt.entries[0];
                let bt = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: jt
                };
                if (tt.entries.length && jt instanceof PerformanceNavigationTiming) {
                  const dt = jt.activationStart || 0,
                    qt = Math.max((jt.workerStart || jt.fetchStart || 0) - dt, 0),
                    Kt = Math.max(jt.domainLookupStart - dt, 0),
                    Wt = Math.max(jt.connectStart - dt, 0),
                    Dt = Math.max(jt.connectEnd - dt, 0);
                  bt = {
                    waitingDuration: qt,
                    cacheDuration: Kt - qt,
                    dnsDuration: Wt - Kt,
                    connectionDuration: Dt - Wt,
                    requestDuration: tt.value - Dt,
                    navigationEntry: jt
                  }
                }
                return Object.assign(tt, {
                  attribution: bt
                })
              })(jt))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((tt => {
            const {
              dnsDuration: jt,
              connectionDuration: bt,
              requestDuration: dt,
              waitingDuration: qt,
              cacheDuration: Kt
            } = tt.attribution, Wt = this.buildInitialValues(tt);
            this.addIfPresent(Wt, "dns_duration", jt), this.addIfPresent(Wt, "connection_duration", bt), this.addIfPresent(Wt, "request_duration", dt), this.addIfPresent(Wt, "waiting_duration", qt), this.addIfPresent(Wt, "cache_duration", Kt);
            const Dt = this.buildInitialContext(tt);
            this.pushMeasurement(Wt, Dt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        buildInitialValues(tt) {
          return {
            [tt.name.toLowerCase()]: tt.value,
            delta: tt.delta
          }
        }
        buildInitialContext(tt) {
          var jt;
          const bt = null !== (jt = jj("com.grafana.faro.lastNavigationId", wt)) && void 0 !== jt ? jt : Ub;
          return {
            id: tt.id,
            rating: tt.rating,
            navigation_type: tt.navigationType,
            navigation_entry_id: bt
          }
        }
        pushMeasurement(tt, jt) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: tt
          }, {
            context: jt
          })
        }
        addIfPresent(tt, jt, bt) {
          bt && (tt[jt] = bt)
        }
        addNumberIfDefined(tt, jt, bt) {
          void 0 !== bt && (tt[jt] = bt)
        }
      },
      Ud = class extends bb {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = db
        }
        initialize() {
          this.logDebug("Initializing"), new ed(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Gd = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function xd() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const jt of tt)
        if ("traceparent" === jt.name) {
          if (!Gd.test(jt.description)) continue;
          const [, tt, bt] = jt.description.split("-");
          if (null != tt && null != bt) return {
            traceId: tt,
            spanId: bt
          };
          break
        }
    }

    function hd(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: bt,
        monoNow: dt
      } = jt;
      return Math.min(bt, bt - (dt - tt))
    }

    function Zd(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [bt, dt] of Object.entries(jt)) {
        const jt = tt[bt];
        return null != jt && (Ht(dt) ? dt.includes(jt) : jt === dt)
      }
      return !0
    }

    function Pd(tt) {
      const {
        connectEnd: jt,
        connectStart: bt,
        decodedBodySize: dt,
        domainLookupEnd: qt,
        domainLookupStart: Kt,
        duration: Wt,
        encodedBodySize: Dt,
        fetchStart: Qt,
        initiatorType: Ct,
        name: Jt,
        nextHopProtocol: Vt,
        redirectEnd: pt,
        redirectStart: It,
        renderBlockingStatus: Tt,
        requestStart: nt,
        responseEnd: ot,
        responseStart: rt,
        responseStatus: it,
        secureConnectionStart: Rt,
        transferSize: zt,
        workerStart: lt
      } = tt;
      return {
        name: Jt,
        httpHost: gd(Jt),
        duration: Xd(Wt),
        tcpHandshakeTime: Xd(jt - bt),
        dnsLookupTime: Xd(qt - Kt),
        tlsNegotiationTime: Xd(jt - Rt),
        responseStatus: Xd(it),
        redirectTime: Xd(pt - It),
        requestTime: Xd(rt - nt),
        responseTime: Xd(ot - rt),
        fetchTime: Xd(ot - Qt),
        serviceWorkerTime: Xd(lt > 0 ? Qt - lt : 0),
        decodedBodySize: Xd(dt),
        encodedBodySize: Xd(Dt),
        cacheHitStatus: function() {
          let tt = "fullLoad";
          0 === zt ? dt > 0 && (tt = "cache") : null != it ? 304 === it && (tt = "conditionalFetch") : Dt > 0 && zt < Dt && (tt = "conditionalFetch");
          return tt
        }(),
        renderBlockingStatus: Xd(Tt),
        protocol: Vt,
        initiatorType: Ct,
        visibilityState: document.visibilityState,
        ttfb: Xd(rt - nt),
        transferSize: Xd(zt)
      }
    }

    function ud(tt) {
      const {
        activationStart: jt,
        domComplete: bt,
        domContentLoadedEventEnd: dt,
        domContentLoadedEventStart: qt,
        domInteractive: Kt,
        fetchStart: Wt,
        loadEventEnd: Dt,
        loadEventStart: Qt,
        responseStart: Ct,
        type: Jt
      } = tt, Vt = function() {
        var tt;
        return null != (null === (tt = performance.timing) || void 0 === tt ? void 0 : tt.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Jj(Jj({}, Pd(tt)), {}, {
        pageLoadTime: Xd(bt - Wt),
        documentParsingTime: Xd(Vt ? Kt - Vt : null),
        domProcessingTime: Xd(bt - Kt),
        domContentLoadHandlerTime: Xd(dt - qt),
        onLoadTime: Xd(Dt - Qt),
        ttfb: Xd(Math.max(Ct - (null !== jt && void 0 !== jt ? jt : 0), 0)),
        type: Jt
      })
    }

    function gd(tt) {
      try {
        return new URL(tt).host || Ub
      } catch (jt) {
        return Ub
      }
    }

    function Xd(tt) {
      return null == tt ? Ub : "number" === typeof tt ? Math.round(tt > 0 ? tt : 0).toString() : tt.toString()
    }
    const Ed = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Fd(tt, jt, bt, dt, qt, Kt, Wt) {
      try {
        var Dt = tt[Kt](Wt),
          Qt = Dt.value
      } catch (tt) {
        return void bt(tt)
      }
      Dt.done ? jt(Qt) : Promise.resolve(Qt).then(dt, qt)
    }

    function yd(tt) {
      return function() {
        var jt = this,
          bt = arguments;
        return new Promise((function(dt, qt) {
          var Kt = tt.apply(jt, bt);

          function Wt(tt) {
            Fd(Kt, dt, qt, Wt, Dt, "next", tt)
          }

          function Dt(tt) {
            Fd(Kt, dt, qt, Wt, Dt, "throw", tt)
          }
          Wt(void 0)
        }))
      }
    }
    const Ld = new ib;
    var kd = class extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = db
      }
      initialize() {
        var tt = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let jt = !1;
        const bt = () => {
          ! function(tt) {
            if ("complete" === document.readyState) tt();
            else {
              const jt = () => {
                "complete" === document.readyState && (tt(), document.removeEventListener("readystatechange", jt))
              };
              document.addEventListener("readystatechange", jt)
            }
          }(yd((function*() {
            if (jt) return;
            const bt = tt.api.pushEvent,
              {
                faroNavigationId: dt
              } = yield function(tt) {
                let jt;
                const bt = new Promise((tt => {
                  jt = tt
                }));
                return new PerformanceObserver((bt => {
                  var dt;
                  const [qt] = bt.getEntries();
                  if (null == qt || kt(qt.name)) return;
                  const Kt = qt.toJSON();
                  let Wt = xd(null === Kt || void 0 === Kt ? void 0 : Kt.serverTiming);
                  const Dt = null !== (dt = jj("com.grafana.faro.lastNavigationId", wt)) && void 0 !== dt ? dt : Ub,
                    Qt = Jj(Jj({}, ud(Kt)), {}, {
                      faroNavigationId: rj(),
                      faroPreviousNavigationId: Dt
                    });
                  bj("com.grafana.faro.lastNavigationId", Qt.faroNavigationId, wt), tt("faro.performance.navigation", Qt, void 0, {
                    spanContext: Wt,
                    timestampOverwriteMs: hd(Kt.startTime)
                  }), jt(Qt)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), bt
              }(bt);
            jt || null == dt || function(tt, jt, bt, dt) {
              const qt = dt.trackResources;
              new PerformanceObserver((dt => {
                const Kt = dt.getEntries(),
                  Wt = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Dt of Kt) {
                  if (kt(Dt.name)) continue;
                  null === bt || void 0 === bt || bt.notify({
                    type: "resource"
                  });
                  const dt = Dt.toJSON();
                  let Kt = xd(null === dt || void 0 === dt ? void 0 : dt.serverTiming);
                  (null == qt && Zd(dt, Ed) || qt) && jt("faro.performance.resource", Jj(Jj({}, Pd(dt)), {}, {
                    faroNavigationId: tt,
                    faroResourceId: rj()
                  }), void 0, {
                    spanContext: Kt,
                    timestampOverwriteMs: hd(dt.startTime, Wt)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(dt, bt, Ld, tt.config)
          })))
        };
        this.cancelInitialization = () => {
          jt = !0, document.removeEventListener("prerenderingchange", bt)
        }, document.prerendering ? document.addEventListener("prerenderingchange", bt, {
          once: !0
        }) : bt()
      }
      destroy() {
        var tt;
        null === (tt = this.cancelInitialization) || void 0 === tt || tt.call(this), this.cancelInitialization = void 0
      }
    };
    const fd = "data-faro-user-action-name",
      wd = fd.replace(/-name$/, "-timeout"),
      Ad = 1e3;

    function tq(tt) {
      return `data-${(tt.startsWith("data-")?tt.slice(5):tt).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function jq(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xj;
      if (void 0 === tt) return jt;
      let dt = NaN;
      try {
        dt = "string" === typeof tt && "" === tt.trim() ? NaN : Number(tt)
      } catch (qt) {}
      return !Number.isFinite(dt) || dt <= 0 ? (bt(`initialActivityTimeout must be a finite number greater than zero; using ${jt} ms`), jt) : dt > 1e3 ? (bt(`initialActivityTimeout cannot exceed ${Ad} ms; clamping to the maximum`), Ad) : dt
    }

    function bq(tt, jt, bt) {
      return void 0 !== tt && window.clearTimeout(tt), window.setTimeout((() => {
        jt()
      }), bt)
    }

    function dq(tt) {
      return tt.type === rb
    }
    let qq, Kq;

    function Wq() {
      return qq || (qq = new ib), Kq || (Kq = new MutationObserver(((tt, jt) => {
        qq.notify({
          type: "dom-mutation"
        })
      })), Kq.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), qq
    }
    const Dq = "fetch",
      aq = "xhr";
    let Qq, Cq, Jq, Vq, pq = !1;

    function Iq() {
      if (Qq) return Qq;

      function tt(tt) {
        Qq.notify({
          type: ob,
          request: tt
        })
      }

      function jt(tt) {
        Qq.notify({
          type: rb,
          request: tt
        })
      }
      return Qq = new ib, pq || (! function(tt) {
        let {
          onRequestEnd: jt,
          onRequestStart: bt
        } = tt;
        Jq || (Jq = window.fetch);
        window.fetch = function() {
          var tt, dt;
          const qt = null !== (tt = ft(arguments[0])) && void 0 !== tt ? tt : "",
            Kt = kt(qt),
            Wt = (null !== (dt = arguments[1]) && void 0 !== dt ? dt : {}).method,
            Dt = rj();
          return Kt || bt({
            url: qt,
            method: Wt,
            requestId: Dt,
            apiType: Dq
          }), Jq.apply(this, arguments).then((tt => (Kt || jt({
            url: qt,
            method: Wt,
            requestId: Dt,
            apiType: Dq
          }), tt))).catch((tt => {
            throw Kt || jt({
              url: qt,
              method: Wt,
              requestId: Dt,
              apiType: Dq
            }), tt
          }))
        }
      }({
        onRequestStart: tt,
        onRequestEnd: jt
      }), function(tt) {
        let {
          onRequestStart: jt,
          onRequestEnd: bt
        } = tt;
        Cq || (Cq = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const tt = arguments[1],
            dt = kt(tt),
            qt = arguments[0],
            Kt = rj();
          this.addEventListener("loadstart", (function() {
            dt || jt({
              url: tt,
              method: qt,
              requestId: Kt,
              apiType: aq
            })
          })), this.addEventListener("load", (function() {
            dt || bt({
              url: tt,
              method: qt,
              requestId: Kt,
              apiType: aq
            })
          })), this.addEventListener("error", (function() {
            dt || bt({
              url: tt,
              method: qt,
              requestId: Kt,
              apiType: aq
            })
          })), this.addEventListener("abort", (function() {
            dt || bt({
              url: tt,
              method: qt,
              requestId: Kt,
              apiType: aq
            })
          })), Cq.apply(this, arguments)
        }
      }({
        onRequestStart: tt,
        onRequestEnd: jt
      }), pq = !0), Qq
    }
    let Tq, nq = !1;
    let oq = function(tt) {
      return tt[tt.Started = 0] = "Started", tt[tt.Halted = 1] = "Halted", tt[tt.Cancelled = 2] = "Cancelled", tt[tt.Ended = 3] = "Ended", tt
    }({});
    var rq = class {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = tt, this.logDebug = jt, this.initialActivityTimeout = bt, this.http = Iq(), this.dom = Wq(), this.perf = (Vq || (Vq = new ib), nq || (Tq = Ld.subscribe((tt => {
          "resource" === tt.type && Vq.notify({
            type: "resource-entry"
          })
        })), nq = !0), Vq), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new ib).merge(this.http, this.dom, this.perf).takeWhile((() => [oq.Started, oq.Halted].includes(this.userAction.getState()))).filter((tt => !!(this.userAction.getState() !== oq.Halted || dq(tt) && this.runningRequests.has(tt.request.requestId)))).subscribe((tt => {
          (function(tt) {
            return tt.type === ob
          })(tt) && this.runningRequests.set(tt.request.requestId, tt.request), dq(tt) && this.runningRequests.delete(tt.request.requestId), dq(tt) ? this.userAction.getState() === oq.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((tt => [oq.Ended, oq.Cancelled].includes(tt))).first().subscribe((() => this.cleanup())), this.startupTid = bq(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === oq.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === oq.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = bq(this.haltTid, (() => {
          this.userAction.getState() === oq.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var tt, jt;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (tt = this.allMonitorsSub) || void 0 === tt || tt.unsubscribe(), null === (jt = this.stateSub) || void 0 === jt || jt.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(tt) {
        void 0 !== tt && window.clearTimeout(tt)
      }
    };

    function iq(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xj;
      var bt;
      const {
        api: dt,
        config: qt,
        internalLogger: Kt
      } = tt, Wt = jq(null === (bt = qt.userActionsInstrumentation) || void 0 === bt ? void 0 : bt.initialActivityTimeout, 100, jt);
      return {
        processUserEvent: function(tt) {
          var jt, bt;
          const Kt = null !== (jt = null === (bt = qt.userActionsInstrumentation) || void 0 === bt ? void 0 : bt.dataAttributeName) && void 0 !== jt ? jt : fd,
            Wt = tt.target;
          if (!(Wt instanceof Element)) return;
          const Dt = function(tt, jt) {
              let bt = tt;
              for (; bt;) {
                if (bt.hasAttribute(jt)) return bt;
                bt = bt.parentElement
              }
              return null
            }(Wt, tq(Kt)),
            Qt = function(tt, jt) {
              if (!tt) return;
              const bt = function(tt) {
                  return tq(tt).slice(5).replace(/-(.)/g, ((tt, jt) => jt.toUpperCase()))
                }(jt),
                dt = tt.dataset;
              for (const qt in dt)
                if (qt === bt) return dt[qt]
            }(Dt, Kt);
          if (!Dt || !Qt) return;
          const Ct = function(tt, jt) {
            const bt = tt.getAttribute(function(tt) {
              const jt = tq(tt);
              return jt.endsWith("-name") ? `${jt.slice(0,-5)}-timeout` : `${jt}-timeout`
            }(jt));
            return null === bt ? void 0 : Number(bt)
          }(Dt, Kt);
          dt.startUserAction(Qt, {}, {
            triggerName: tt.type,
            initialActivityTimeout: Ct
          })
        },
        processUserActionStarted: function(tt, bt) {
          const dt = tt,
            qt = jq(bt, Wt, jt);
          new rq(dt, Kt.debug, qt).attach()
        }
      }
    }
    const Rq = "user_action_start",
      zq = {
        Normal: "normal",
        Critical: "critical"
      };
    var lq = class {
        constructor() {
          this.buffer = []
        }
        addItem(tt) {
          this.buffer.push(tt)
        }
        flushBuffer(tt) {
          if (Mt(tt))
            for (const jt of this.buffer) tt(jt);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Bq = class extends ib {
        constructor(tt) {
          let {
            name: jt,
            parentId: bt,
            trigger: dt,
            transports: qt,
            attributes: Kt,
            trackUserActionsExcludeItem: Wt,
            importance: Dt = zq.Normal,
            pushEvent: Qt
          } = tt;
          super(), this.name = jt, this.attributes = Kt, this.id = rj(), this.trigger = dt, this.parentId = null !== bt && void 0 !== bt ? bt : this.id, this.trackUserActionsExcludeItem = Wt, this.importance = Dt, this._pushEvent = Qt, this._itemBuffer = new lq, this._transports = qt, this._state = 0, this._start()
        }
        addItem(tt) {
          return 0 === this._state && (this._itemBuffer.addItem(tt), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = pj(), this._startTimeMono = Ij())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((tt => {
            this._transports.execute(tt)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const tt = pj(),
            jt = Ij() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((tt => {
            if (function(tt, jt) {
                return (null === jt || void 0 === jt ? void 0 : jt(tt)) || "measurement" === tt.type && "web-vitals" === tt.payload.type
              }(tt, this.trackUserActionsExcludeItem)) return void this._transports.execute(tt);
            const jt = Aj(Aj({}, tt), {}, {
              payload: Aj(Aj({}, tt.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(jt)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Aj({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: tt.toString(),
            userActionDuration: jt.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Gj(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: tt => (tt.action = {
              id: this.id,
              name: this.name
            }, tt)
          })
        }
        getState() {
          return this._state
        }
      };
    const Yq = new ib;

    function Nq(tt, jt) {
      return !!tt && (0 === (null === tt || void 0 === tt ? void 0 : tt.getState()) && (tt.addItem(jt), !0))
    }
    var vq = class extends bb {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = db
        }
        initialize() {
          const {
            processUserEvent: tt,
            processUserActionStarted: jt
          } = iq(nt, (tt => this.logWarn(tt)));
          this._processUserEvent = tt, this._processKeydown = jt => {
            [" ", "Enter"].includes(jt.key) && tt(jt)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Yq.subscribe((tt => {
            let {
              type: bt,
              userAction: dt,
              initialActivityTimeout: qt
            } = tt;
            "user_action_start" === bt && jt(dt, qt)
          }))
        }
        destroy() {
          var tt;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (tt = this._userActionSub) || void 0 === tt || tt.unsubscribe()
        }
      },
      Oq = class extends bb {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = db, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(tt) {
          const jt = {
            blockedURI: tt.blockedURI,
            columnNumber: tt.columnNumber,
            disposition: tt.disposition,
            documentURI: tt.documentURI,
            effectiveDirective: tt.effectiveDirective,
            lineNumber: tt.lineNumber,
            originalPolicy: tt.originalPolicy,
            referrer: tt.referrer,
            sample: tt.sample,
            sourceFile: tt.sourceFile,
            statusCode: tt.statusCode,
            violatedDirective: tt.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Gj(jt))
        }
      };
    var Sq = class extends ib {
      constructor(tt, jt) {
        var bt, dt, qt, Kt;
        super(), this._tracking = !1, this.eventsObservable = tt, this._options = {
          inactivityMs: null !== (bt = null === jt || void 0 === jt ? void 0 : jt.inactivityMs) && void 0 !== bt ? bt : 100,
          drainTimeoutMs: null !== (dt = null === jt || void 0 === jt ? void 0 : jt.drainTimeoutMs) && void 0 !== dt ? dt : 1e4,
          isOperationStart: null !== (qt = null === jt || void 0 === jt ? void 0 : jt.isOperationStart) && void 0 !== qt ? qt : () => {},
          isOperationEnd: null !== (Kt = null === jt || void 0 === jt ? void 0 : jt.isOperationEnd) && void 0 !== Kt ? Kt : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((tt => {
          var jt;
          this._lastEventTime = Ij(), null === (jt = this._currentEvents) || void 0 === jt || jt.push(tt);
          const bt = this._options.isOperationStart(tt);
          var dt;
          bt && (null === (dt = this._activeOperations) || void 0 === dt || dt.set(bt, !0));
          const qt = this._options.isOperationEnd(tt);
          var Kt;
          qt && (null === (Kt = this._activeOperations) || void 0 === Kt || Kt.delete(qt));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Ij(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let tt;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), tt = this.hasActiveOperations() ? Ij() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: tt
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Mq(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Mq(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(tt) {
        tt && clearTimeout(tt)
      }
    };

    function Mq(tt, jt, bt) {
      return tt && clearTimeout(tt), tt = setTimeout((() => {
        jt()
      }), bt)
    }
    let Hq;
    const cq = new Set,
      sq = new Map;
    let mq, eq, Uq, Gq, xq, hq, Zq, Pq, uq = !1;
    var gq = class extends bb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = db
      }
      initialize() {
        const tt = Iq(),
          jt = Wq(),
          bt = function() {
            function tt(tt, jt) {
              const bt = null !== jt && void 0 !== jt ? jt : location.href;
              bt !== eq && (mq.notify({
                type: "url-change",
                from: eq,
                to: bt,
                trigger: tt
              }), eq = bt)
            }
            if (mq || (mq = new ib, eq = location.href), !uq)
              if ("navigation" in window && "NavigateEvent" in window) {
                Zq = jt => {
                  try {
                    const bt = null === jt || void 0 === jt ? void 0 : jt.destination;
                    (null === bt || void 0 === bt ? void 0 : bt.sameDocument) && "string" === typeof bt.url && tt("navigate", bt.url)
                  } catch (bt) {}
                }, window.navigation.addEventListener("navigate", Zq);
                const jt = window.NavigateEvent;
                jt && jt.prototype && "function" === typeof jt.prototype.intercept && (Pq || (Pq = jt.prototype.intercept), jt.prototype.intercept = function(jt) {
                  try {
                    const jt = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      bt = null === this || void 0 === this ? void 0 : this.destination;
                    jt && bt && !1 === bt.sameDocument && "string" === typeof bt.url && tt("navigate-intercept", bt.url)
                  } catch (bt) {}
                  return Pq.call(this, jt)
                }), uq = !0
              } else Uq || (Uq = window.history.pushState), window.history.pushState = function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                const qt = Uq.apply(window.history, bt);
                return tt("pushState"), qt
              }, Gq || (Gq = window.history.replaceState), window.history.replaceState = function() {
                for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
                const qt = Gq.apply(window.history, bt);
                return tt("replaceState"), qt
              }, xq = () => tt("popstate"), hq = () => tt("hashchange"), window.addEventListener("popstate", xq), window.addEventListener("hashchange", hq), uq = !0;
            return mq
          }(),
          dt = (qt = ["pointerdown", "keydown"], Hq || (Hq = new ib), qt.forEach((tt => {
            if (!cq.has(tt)) {
              const jt = () => {
                Hq.notify({
                  type: "interaction",
                  name: tt
                })
              };
              window.addEventListener(tt, jt), cq.add(tt), sq.set(tt, jt)
            }
          })), Hq);
        var qt;
        const Kt = new Sq((new ib).merge(tt, jt, bt), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: tt => function(tt) {
            return tt.type === ob
          }(tt) ? tt.request.requestId : void 0,
          isOperationEnd: tt => function(tt) {
            return tt.type === rb
          }(tt) ? tt.request.requestId : void 0
        });
        Kt.filter((tt => "tracking-ended" === tt.message)).subscribe((tt => {
          var jt, bt;
          if ((null === (jt = tt.events) || void 0 === jt ? void 0 : jt.some((tt => "url-change" === tt.type))) && (null === (bt = tt.events) || void 0 === bt ? void 0 : bt.some((tt => "dom-mutation" === tt.type)))) {
            var dt;
            const jt = null === (dt = tt.events) || void 0 === dt ? void 0 : dt.find((tt => "url-change" === tt.type));
            nt.api.pushEvent("faro.navigation", {
              fromUrl: null === jt || void 0 === jt ? void 0 : jt.from,
              toUrl: null === jt || void 0 === jt ? void 0 : jt.to,
              sameDocument: String(!0),
              duration: tt.duration
            })
          }
        })), dt.subscribe((() => {
          Kt.startTracking()
        }))
      }
    };

    function Xq() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jt = [new vq, new eb, new Ud, new qb, new Gb, new gq];
      return !1 !== tt.enablePerformanceInstrumentation && jt.unshift(new kd), !1 !== tt.enableContentSecurityPolicyInstrumentation && jt.push(new Oq), !1 !== tt.captureConsole && jt.push(new sb), jt
    }
    var Eq = bt(7651);
    let Fq, yq;

    function Lq() {
      const tt = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Fq === tt && yq || (yq = new Eq.UAParser(tt).getResult(), Fq = tt), yq
    }
    const kq = () => {
        const {
          browser: tt,
          os: jt,
          ua: bt
        } = Lq(), {
          name: dt,
          version: qt
        } = tt, {
          name: Kt,
          version: Wt
        } = jt, Dt = navigator.language, Qt = bt.includes("Mobi"), Ct = function() {
          if (!dt || !qt) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== dt && void 0 !== dt ? dt : Ub,
            version: null !== qt && void 0 !== qt ? qt : Ub,
            os: `${null!==Kt&&void 0!==Kt?Kt:Ub} ${null!==Wt&&void 0!==Wt?Wt:Ub}`,
            userAgent: null !== bt && void 0 !== bt ? bt : Ub,
            language: null !== Dt && void 0 !== Dt ? Dt : Ub,
            mobile: Qt,
            brands: null !== Ct && void 0 !== Ct ? Ct : Ub,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      fq = () => {
        const {
          name: tt,
          version: jt
        } = Lq().os;
        if (!tt && !jt) return {};
        const bt = {};
        return tt && (bt.name = tt), jt && (bt.version = jt), {
          os: bt
        }
      };

    function wq(tt) {
      var jt, bt, dt;
      return {
        id: null !== (jt = null === (bt = nt.config) || void 0 === bt || null === (bt = bt.sessionTracking) || void 0 === bt || null === (dt = bt.generateSessionId) || void 0 === dt ? void 0 : dt.call(bt)) && void 0 !== jt ? jt : rj(),
        attributes: tt
      }
    }
    const Aq = () => ({
      sdk: {
        name: "faro-web",
        version: db
      }
    });
    var tK = class extends jb {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let jK = function(tt) {
      return tt.EXCEPTION = "exception", tt.LOG = "log", tt.MEASUREMENT = "measurement", tt.TRACE = "trace", tt.EVENT = "event", tt
    }({});
    const bK = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function dK(tt, jt) {
      var bt, dt;
      if (void 0 === jt) return tt;
      if (void 0 === tt) return {
        resourceSpans: jt
      };
      const qt = null === (bt = tt.resourceSpans) || void 0 === bt ? void 0 : bt[0];
      if (void 0 === qt) return tt;
      const Kt = (null === qt || void 0 === qt ? void 0 : qt.scopeSpans) || [],
        Wt = (null === jt || void 0 === jt || null === (dt = jt[0]) || void 0 === dt ? void 0 : dt.scopeSpans) || [];
      return Aj(Aj({}, tt), {}, {
        resourceSpans: [Aj(Aj({}, qt), {}, {
          scopeSpans: [...Kt, ...Wt]
        })]
      })
    }

    function qK(tt) {
      let jt = {
        meta: {}
      };
      return void 0 !== tt[0] && (jt.meta = tt[0].meta), tt.forEach((tt => {
        switch (tt.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const bt = bK[tt.type],
              dt = jt[bt];
            jt = Aj(Aj({}, jt), {}, {
              [bt]: void 0 === dt ? [tt.payload] : [...dt, tt.payload]
            });
            break
          }
          case "trace":
            jt = Aj(Aj({}, jt), {}, {
              traces: dK(jt.traces, tt.payload.resourceSpans)
            })
        }
      })), jt
    }
    var KK = class extends tK {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-console", this.version = db
      }
      send(tt) {
        var jt;
        return this.unpatchedConsole[null !== (jt = this.options.level) && void 0 !== jt ? jt : Rb.DEBUG]("New event", qK([tt]))
      }
    };
    const WK = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      DK = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      aK = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      QK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      CK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      JK = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function VK(tt) {
      let {
        weekday: jt,
        day: bt,
        month: dt,
        year: qt,
        hour: Kt,
        minute: Wt,
        second: Dt
      } = tt;
      if (qt < 1900 || bt < 1 || Kt > 23 || Wt > 59 || Dt > 60) return;
      const Qt = 60 === Dt,
        Ct = new Date(0);
      return Ct.setUTCFullYear(qt, dt, bt), Ct.setUTCHours(Kt, Wt, Qt ? 59 : Dt, 0), Ct.getUTCDay() === jt && Ct.getUTCDate() === bt && Ct.getUTCMonth() === dt && Ct.getUTCFullYear() === qt && Ct.getUTCHours() === Kt && Ct.getUTCMinutes() === Wt && Ct.getUTCSeconds() === (Qt ? 59 : Dt) ? Ct.getTime() + (Qt ? 1e3 : 0) : void 0
    }
    var pK = class {
      constructor(tt) {
        this.options = tt, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var tt = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const jt = this.sequence++;
        let bt = !1;
        return {
          deliver: function() {
            var bt = yd((function*(bt) {
              const dt = tt.options.getNow();
              let qt, Kt = 0;
              for (;;) {
                var Wt, Dt, Qt;
                const Ct = tt.options.retry.maxAttempts - Kt,
                  Jt = yield tt.runAttempt((() => bt(Ct, tt.unloading)), Kt > 0);
                if (Kt += Jt.attemptsMade, "success" === Jt.kind) return {
                  kind: "success",
                  attempts: Kt,
                  elapsedTimeMs: tt.options.getNow() - dt
                };
                if (qt = Jt.failure, "terminal" === Jt.kind || tt.unloading) return {
                  kind: "terminal",
                  attempts: Kt,
                  elapsedTimeMs: tt.options.getNow() - dt,
                  failure: qt
                };
                if (Kt >= tt.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Kt,
                  elapsedTimeMs: tt.options.getNow() - dt,
                  failure: qt,
                  reason: "retries-exhausted"
                };
                if (null != Jt.retryAfterMs && Jt.retryAfterMs > tt.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Kt,
                  elapsedTimeMs: tt.options.getNow() - dt,
                  failure: qt,
                  reason: "retry-after-too-long"
                };
                const Vt = Math.min(null !== (Wt = Jt.retryAfterMs) && void 0 !== Wt ? Wt : tt.options.retry.initialBackoffMs * Math.pow(tt.options.retry.backoffMultiplier, Kt - 1), tt.options.retry.maxBackoffMs);
                if (null === (Dt = (Qt = tt.options).onRetry) || void 0 === Dt || Dt.call(Qt, Vt, Kt + 1), yield tt.waitForTurn(jt, Vt)) {
                  const jt = tt.options.retry.maxAttempts - Kt,
                    qt = yield tt.runAttempt((() => bt(jt, !0)));
                  return Kt += qt.attemptsMade, {
                    kind: "success" === qt.kind ? "success" : "terminal",
                    attempts: Kt,
                    elapsedTimeMs: tt.options.getNow() - dt,
                    failure: "success" === qt.kind ? void 0 : qt.failure
                  }
                }
              }
            }));
            return function(tt) {
              return bt.apply(this, arguments)
            }
          }(),
          release: () => {
            bt || (bt = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const tt = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const jt of tt) jt.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((bt, dt) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const jt = () => {
                this.inProgress--, this.runNextAttempt()
              };
              tt().then((tt => {
                jt(), bt(tt)
              }), (tt => {
                jt(), dt(tt)
              }))
            },
            isRedelivery: jt
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const tt = this.options.getNow(),
            jt = this.attemptQueue.findIndex((jt => {
              let {
                isRedelivery: bt
              } = jt;
              return this.unloading || !bt || tt >= this.nextSendAt
            }));
          if (jt < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - tt)));
          const [bt] = this.attemptQueue.splice(jt, 1);
          bt.isRedelivery && !this.unloading && (this.nextSendAt = tt + 1), bt.run()
        }
      }
      waitForTurn(tt, jt) {
        const bt = Math.min(jt * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((jt => {
          this.waiting.push({
            sequence: tt,
            readyAt: this.options.getNow() + bt,
            resolve: jt
          }), this.waiting.sort(((tt, jt) => tt.readyAt === jt.readyAt ? tt.sequence - jt.sequence : tt.readyAt - jt.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const tt = this.waiting[0],
          jt = tt.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const jt = this.waiting.indexOf(tt);
          jt >= 0 && this.waiting.splice(jt, 1), tt.resolve(!1), this.scheduleNext()
        }), Math.max(0, jt - this.options.getNow()))
      }
    };

    function IK(tt, jt) {
      if (null == tt) return {};
      var bt, dt, qt = function(tt, jt) {
        if (null == tt) return {};
        var bt = {};
        for (var dt in tt)
          if ({}.hasOwnProperty.call(tt, dt)) {
            if (jt.includes(dt)) continue;
            bt[dt] = tt[dt]
          } return bt
      }(tt, jt);
      if (Object.getOwnPropertySymbols) {
        var Kt = Object.getOwnPropertySymbols(tt);
        for (dt = 0; dt < Kt.length; dt++) bt = Kt[dt], jt.includes(bt) || {}.propertyIsEnumerable.call(tt, bt) && (qt[bt] = tt[bt])
      }
      return qt
    }

    function TK(tt) {
      const {
        size: jt,
        concurrency: bt
      } = tt, dt = [];
      let qt = 0;
      const Kt = () => {
        if (qt < bt && dt.length) {
          const {
            producer: tt,
            resolve: jt,
            reject: bt
          } = dt.shift();
          qt++, tt().then((tt => {
            qt--, Kt(), jt(tt)
          }), (tt => {
            qt--, Kt(), bt(tt)
          }))
        }
      };
      return {
        add: tt => {
          if (dt.length + qt >= jt) throw new Error("Task buffer full");
          return new Promise(((jt, bt) => {
            dt.push({
              producer: tt,
              resolve: jt,
              reject: bt
            }), Kt()
          }))
        }
      }
    }
    const nK = ["headers"],
      oK = ["keepalive", "signal"],
      rK = new Set([408, 425, 429, 500, 502, 503, 504]),
      iK = new Set([429, 503]);
    let RK = 0,
      zK = 0;
    var lK = class extends Error {};
    var BK = class extends tK {
      constructor(tt) {
        var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt;
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = db, this.pendingCustomSends = 0, this.getNow = null !== (jt = tt.getNow) && void 0 !== jt ? jt : Date.now, this.requestTimeoutMs = null !== (bt = tt.requestTimeoutMs) && void 0 !== bt ? bt : 1e4, this.compressionEnabled = null !== (dt = tt.requestCompression) && void 0 !== dt && dt && "undefined" !== typeof CompressionStream, tt.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new pK({
          bufferSize: null !== (qt = tt.bufferSize) && void 0 !== qt ? qt : 30,
          concurrency: null !== (Kt = tt.concurrency) && void 0 !== Kt ? Kt : 5,
          retry: {
            maxAttempts: null !== (Wt = null === (Dt = tt.retry) || void 0 === Dt ? void 0 : Dt.maxAttempts) && void 0 !== Wt ? Wt : 3,
            initialBackoffMs: null !== (Qt = null !== (Ct = null === (Jt = tt.retry) || void 0 === Jt ? void 0 : Jt.initialBackoffMs) && void 0 !== Ct ? Ct : tt.defaultRateLimitBackoffMs) && void 0 !== Qt ? Qt : 1e3,
            maxBackoffMs: null !== (Vt = null === (pt = tt.retry) || void 0 === pt ? void 0 : pt.maxBackoffMs) && void 0 !== Vt ? Vt : 3e4,
            backoffMultiplier: null !== (It = null === (Tt = tt.retry) || void 0 === Tt ? void 0 : Tt.backoffMultiplier) && void 0 !== It ? It : 2
          },
          getNow: this.getNow,
          getRandom: null !== (nt = tt.getRandom) && void 0 !== nt ? nt : Math.random,
          onRetry: (tt, jt) => {
            this.logDebug(`Retrying failed request after ${tt}ms. Attempt ${jt}.`)
          }
        }), this.customPromiseBuffer = TK({
          size: null !== (ot = tt.bufferSize) && void 0 !== ot ? ot : 30,
          concurrency: null !== (rt = tt.concurrency) && void 0 !== rt ? rt : 5
        }), this.defaultPromiseBuffer = {
          add: tt => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(tt);
            const jt = this.deliveryQueue.reserve();
            if (!jt) throw new Error("Task buffer full");
            return this.runBufferedTask(jt, tt)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.deliveryQueue.resume()
        })))
      }
      send(tt) {
        var jt = this;
        return yd((function*() {
          const bt = jt.promiseBuffer;
          if (bt !== jt.defaultPromiseBuffer || bt.add !== jt.defaultBufferAdd) {
            jt.pendingCustomSends++;
            try {
              yield bt.add((() => jt.deliver(tt)))
            } catch (dt) {
              jt.logError("Permanent delivery failure", {
                error: dt,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              jt.pendingCustomSends--
            }
          } else yield jt.deliver(tt)
        }))()
      }
      runBufferedTask(tt, jt) {
        return yd((function*() {
          let bt;
          try {
            return yield tt.deliver(yd((function*() {
              return bt = yield jt(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), bt
          } finally {
            tt.release()
          }
        }))()
      }
      deliver(tt) {
        var jt = this;
        return yd((function*() {
          const bt = jt.deliveryQueue.reserve();
          if (bt) try {
            const dt = yield jt.prepareRequest(tt), qt = yield bt.deliver(((tt, bt) => jt.performAttempt(dt, tt, bt)));
            "terminal" === qt.kind && jt.logError("retries-exhausted" === qt.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Jj(Jj({}, qt.failure), {}, {
              reason: qt.reason,
              attempts: qt.attempts,
              elapsedTimeMs: qt.elapsedTimeMs
            }))
          } catch (dt) {
            jt.logError("Permanent delivery failure", {
              error: dt,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            bt.release()
          } else jt.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var tt;
        return [this.options.url].concat(null !== (tt = this.config.ignoreUrls) && void 0 !== tt ? tt : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(tt) {
        var jt = this;
        return yd((function*() {
          var bt, dt;
          const qt = qK(tt),
            Kt = null === (bt = qt.meta.session) || void 0 === bt ? void 0 : bt.id,
            Wt = JSON.stringify(qt),
            Dt = null !== (dt = jt.options.requestOptions) && void 0 !== dt ? dt : {},
            {
              headers: Qt = {}
            } = Dt,
            Ct = IK(Dt, nK),
            {
              keepalive: Jt,
              signal: Vt
            } = Ct,
            pt = IK(Ct, oK),
            It = {};
          for (const [tt, jt] of Object.entries(Qt)) It[tt] = "function" === typeof jt ? yield jt(): jt;
          let Tt = Wt,
            nt = function(tt) {
              return "undefined" === typeof TextEncoder ? tt.length : (new TextEncoder).encode(tt).byteLength
            }(Wt);
          const ot = {};
          return jt.compressionEnabled && (Tt = yield jt.compress(Wt), nt = Tt.size, ot["Content-Encoding"] = "gzip"), {
            bodySize: nt,
            sessionId: Kt,
            requestInit: Jj({
              method: "POST",
              headers: Jj(Jj(Jj(Jj(Jj({
                "Content-Type": "application/json"
              }, ot), It), jt.options.apiKey ? {
                "x-api-key": jt.options.apiKey
              } : {}), Kt ? {
                "x-faro-session-id": Kt
              } : {}), {}, {
                "Idempotency-Key": rj(20)
              }),
              body: Tt
            }, pt)
          }
        }))()
      }
      performAttempt(tt, jt, bt) {
        var dt = this;
        return yd((function*() {
          var qt;
          const Kt = null === (qt = dt.options.requestOptions) || void 0 === qt ? void 0 : qt.signal;
          if (null === Kt || void 0 === Kt ? void 0 : Kt.aborted) return {
            kind: "terminal",
            failure: {
              error: Kt.reason
            },
            attemptsMade: 0
          };
          let Wt = 0;
          try {
            var Dt;
            const qt = yield dt.fetchWithKeepaliveFallback(tt.requestInit, tt.bodySize, !!bt || (null === (Dt = dt.options.requestOptions) || void 0 === Dt ? void 0 : Dt.keepalive), jt, (() => Wt++));
            if (dt.handleResponse(qt, tt.sessionId), qt.status >= 200 && qt.status < 300) return {
              kind: "success",
              attemptsMade: Wt
            };
            const Kt = {
              status: qt.status
            };
            return !rK.has(qt.status) || bt ? {
              kind: "terminal",
              failure: Kt,
              attemptsMade: Wt
            } : {
              kind: "retry",
              failure: Kt,
              attemptsMade: Wt,
              retryAfterMs: iK.has(qt.status) ? dt.getRetryAfterDelayMs(qt) : void 0
            }
          } catch (Qt) {
            const tt = {
              error: Qt
            };
            return (null === Kt || void 0 === Kt ? void 0 : Kt.aborted) || !dt.isFetchNetworkError(Qt) || bt ? {
              kind: "terminal",
              failure: tt,
              attemptsMade: Wt
            } : {
              kind: "retry",
              failure: tt,
              attemptsMade: Wt
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(tt, jt, bt, dt, qt) {
        var Kt = this;
        return yd((function*() {
          const Wt = Kt.getNow(),
            Dt = Kt.reserveKeepalive(jt, bt);
          try {
            return yield Kt.fetchWithTimeout(Jj(Jj({}, tt), {}, {
              keepalive: Dt.keepalive
            }), Kt.requestTimeoutMs, qt)
          } catch (Ct) {
            var Qt;
            if (Dt.keepalive && dt > 1 && Kt.isFetchNetworkError(Ct) && !(Ct instanceof lK) && !(null === (Qt = Kt.options.requestOptions) || void 0 === Qt || null === (Qt = Qt.signal) || void 0 === Qt ? void 0 : Qt.aborted)) {
              Kt.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const jt = Kt.requestTimeoutMs - (Kt.getNow() - Wt);
              return Kt.fetchWithTimeout(Jj(Jj({}, tt), {}, {
                keepalive: !1
              }), jt, qt)
            }
            throw Ct
          } finally {
            Dt.release()
          }
        }))()
      }
      fetchWithTimeout(tt, jt, bt) {
        var dt = this;
        return yd((function*() {
          var qt;
          const Kt = null === (qt = dt.options.requestOptions) || void 0 === qt ? void 0 : qt.signal;
          if (dt.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return bt(), fetch(dt.options.url, Jj(Jj({}, tt), {}, {
            signal: Kt
          }));
          if (jt <= 0) throw new lK("Request timed out");
          const Wt = new AbortController,
            Dt = () => Wt.abort(null === Kt || void 0 === Kt ? void 0 : Kt.reason);
          null === Kt || void 0 === Kt || Kt.addEventListener("abort", Dt, {
            once: !0
          });
          let Qt = !1;
          const Ct = setTimeout((() => {
            Qt = !0, Wt.abort()
          }), jt);
          try {
            return bt(), yield fetch(dt.options.url, Jj(Jj({}, tt), {}, {
              signal: Wt.signal
            }))
          } catch (Jt) {
            if (Qt && !(null === Kt || void 0 === Kt ? void 0 : Kt.aborted)) throw new lK("Request timed out");
            throw Jt
          } finally {
            clearTimeout(Ct), null === Kt || void 0 === Kt || Kt.removeEventListener("abort", Dt)
          }
        }))()
      }
      getRetryAfterDelayMs(tt) {
        const jt = tt.headers.get("Retry-After");
        if (!jt) return;
        if (/^\d+$/.test(jt)) {
          const tt = 1e3 * Number(jt);
          return Number.isFinite(tt) ? tt : Number.POSITIVE_INFINITY
        }
        const bt = this.getNow(),
          dt = function(tt, jt) {
            const bt = WK.exec(tt);
            if (bt) {
              const [, tt, jt, dt, qt, Kt, Wt, Dt] = bt;
              return VK({
                weekday: QK.indexOf(tt),
                day: Number(jt),
                month: JK.indexOf(dt),
                year: Number(qt),
                hour: Number(Kt),
                minute: Number(Wt),
                second: Number(Dt)
              })
            }
            const dt = DK.exec(tt);
            if (dt) {
              const [, tt, bt, Wt, Dt, Qt, Ct, Jt] = dt, Vt = new Date(jt);
              if (Number.isNaN(Vt.getTime())) return;
              const pt = Vt.getUTCFullYear();
              let It = 100 * Math.floor(pt / 100) + Number(Dt);
              It < pt && (It += 100);
              const Tt = JK.indexOf(Wt),
                nt = {
                  month: Tt,
                  day: Number(bt),
                  hour: Number(Qt),
                  minute: Number(Ct),
                  second: Number(Jt),
                  millisecond: 0
                },
                ot = {
                  month: Vt.getUTCMonth(),
                  day: Vt.getUTCDate(),
                  hour: Vt.getUTCHours(),
                  minute: Vt.getUTCMinutes(),
                  second: Vt.getUTCSeconds(),
                  millisecond: Vt.getUTCMilliseconds()
                };
              return (It > pt + 50 || It === pt + 50 && (Kt = ot, ((qt = nt).month - Kt.month || qt.day - Kt.day || qt.hour - Kt.hour || qt.minute - Kt.minute || qt.second - Kt.second || qt.millisecond - Kt.millisecond) > 0)) && (It -= 100), VK({
                weekday: CK.indexOf(tt),
                day: Number(bt),
                month: Tt,
                year: It,
                hour: Number(Qt),
                minute: Number(Ct),
                second: Number(Jt)
              })
            }
            var qt, Kt;
            const Wt = aK.exec(tt);
            if (!Wt) return;
            const [, Dt, Qt, Ct, Jt, Vt, pt, It, Tt] = Wt;
            return VK({
              weekday: QK.indexOf(Dt),
              day: Number(null !== Ct && void 0 !== Ct ? Ct : Jt),
              month: JK.indexOf(Qt),
              year: Number(Tt),
              hour: Number(Vt),
              minute: Number(pt),
              second: Number(It)
            })
          }(jt, bt);
        return null == dt ? void 0 : Math.max(0, dt - bt)
      }
      reserveKeepalive(tt, jt) {
        if (!1 === jt || tt > 6e4 || RK + tt > 6e4 || zK >= 9) return {
          keepalive: !1,
          release: Xj
        };
        RK += tt, zK++;
        let bt = !1;
        return {
          keepalive: !0,
          release: () => {
            bt || (bt = !0, RK -= tt, zK--)
          }
        }
      }
      handleResponse(tt, jt) {
        202 === tt.status && "invalid" === tt.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), jt), tt.text().catch(Xj)
      }
      isFetchNetworkError(tt) {
        return tt instanceof TypeError || tt instanceof lK || tt instanceof DOMException && "AbortError" === tt.name
      }
      compress(tt) {
        return yd((function*() {
          const jt = [],
            bt = new ReadableStream({
              start(jt) {
                jt.enqueue((new TextEncoder).encode(tt)), jt.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: tt,
              value: dt
            } = yield bt.read();
            if (tt) return new Blob(jt);
            jt.push(dt)
          }
        }))()
      }
      extendFaroSession(tt, jt, bt) {
        var dt, qt;
        const Kt = tt.sessionTracking;
        if (!(null === Kt || void 0 === Kt ? void 0 : Kt.enabled)) return void jt("Session expired.");
        const {
          fetchUserSession: Wt,
          storeUserSession: Dt
        } = gj(Kt), Qt = null === (dt = this.metas.value.session) || void 0 === dt ? void 0 : dt.id, Ct = null === (qt = Wt()) || void 0 === qt ? void 0 : qt.sessionId;
        bt && bt === Qt && bt === Ct ? (Hj({
          fetchUserSession: Wt,
          storeUserSession: Dt
        })({
          forceSessionExtend: !0
        }), jt("Session expired; created new session.")) : jt("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const YK = () => {
      const tt = window.k6;
      return {
        k6: Jj({
          isK6Browser: !0
        }, (null === tt || void 0 === tt ? void 0 : tt.testRunId) && {
          testRunId: null === tt || void 0 === tt ? void 0 : tt.testRunId
        })
      }
    };
    let NK, vK;

    function OK() {
      let {
        generatePageId: tt,
        initialPageMeta: jt
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const bt = location.href;
        return Mt(tt) && NK !== bt && (NK = bt, vK = tt(location)), {
          page: Jj(Jj({
            url: bt
          }, vK ? {
            id: vK
          } : {}), jt)
        }
      }
    }

    function SK() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tb,
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bt = Fj;
      return jt > 0 && (bt.error = jt >= 1 ? function() {
        for (var jt = arguments.length, dt = new Array(jt), qt = 0; qt < jt; qt++) dt[qt] = arguments[qt];
        tt.error(`${bt.prefix}\n`, ...dt)
      } : Xj, bt.warn = jt >= 2 ? function() {
        for (var jt = arguments.length, dt = new Array(jt), qt = 0; qt < jt; qt++) dt[qt] = arguments[qt];
        tt.warn(`${bt.prefix}\n`, ...dt)
      } : Xj, bt.info = jt >= 3 ? function() {
        for (var jt = arguments.length, dt = new Array(jt), qt = 0; qt < jt; qt++) dt[qt] = arguments[qt];
        tt.info(`${bt.prefix}\n`, ...dt)
      } : Xj, bt.debug = jt >= 4 ? function() {
        for (var jt = arguments.length, dt = new Array(jt), qt = 0; qt < jt; qt++) dt[qt] = arguments[qt];
        tt.debug(`${bt.prefix}\n`, ...dt)
      } : Xj), bt
    }
    const MK = "faro",
      HK = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      cK = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function sK(tt) {
      var jt, bt, qt, Kt, Wt, Dt;
      const Qt = [],
        Jt = SK(tt.unpatchedConsole, tt.internalLoggerLevel);
      tt.transports ? ((tt.url || tt.apiKey) && Jt.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Qt.push(...tt.transports)) : tt.url ? Qt.push(new BK({
        url: tt.url,
        apiKey: tt.apiKey,
        requestCompression: tt.requestCompression
      })) : Jt.error('either "url" or "transports" must be defined');
      const {
        dedupe: Vt = !0,
        eventDomain: pt = dt,
        globalObjectKey: It = MK,
        instrumentations: Tt = Xq(),
        internalLoggerLevel: nt = yj,
        isolate: ot = !1,
        logArgsSerializer: rt = cb,
        metas: it = eK(tt),
        paused: Rt = !1,
        preventGlobalExposure: zt = !1,
        unpatchedConsole: lt = tb,
        url: Bt,
        experimental: Yt
      } = tt, Nt = IK(tt, cK), vt = null !== (jt = null === Yt || void 0 === Yt ? void 0 : Yt.trackNavigation) && void 0 !== jt && jt, Ot = {
        dataAttributeName: tq(null !== (bt = null === (qt = tt.userActionsInstrumentation) || void 0 === qt ? void 0 : qt.dataAttributeName) && void 0 !== bt ? bt : fd),
        excludeItem: null === (Kt = tt.userActionsInstrumentation) || void 0 === Kt ? void 0 : Kt.excludeItem,
        initialActivityTimeout: jq(null === (Wt = tt.userActionsInstrumentation) || void 0 === Wt ? void 0 : Wt.initialActivityTimeout, 100, (tt => Jt.warn(tt)))
      };
      return Jj(Jj({}, Nt), {}, {
        batching: Jj(Jj({}, HK), tt.batching),
        dedupe: Vt,
        globalObjectKey: It,
        instrumentations: mK(Tt, tt),
        internalLoggerLevel: nt,
        isolate: ot,
        logArgsSerializer: rt,
        metas: it,
        parseStacktrace: nb,
        paused: Rt,
        preventGlobalExposure: zt,
        transports: Qt,
        unpatchedConsole: lt,
        eventDomain: pt,
        ignoreUrls: [...null !== (Dt = tt.ignoreUrls) && void 0 !== Dt ? Dt : [], ...Bt ? [Bt] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Jj(Jj(Jj({}, Ct), tt.sessionTracking), UK({
          trackGeolocation: tt.trackGeolocation,
          sessionTracking: tt.sessionTracking
        })),
        userActionsInstrumentation: Ot,
        experimental: {
          trackNavigation: vt
        }
      })
    }

    function mK(tt, jt) {
      let {
        experimental: bt
      } = jt;
      var dt;
      const qt = null !== (dt = null === bt || void 0 === bt ? void 0 : bt.trackNavigation) && void 0 !== dt && dt;
      return tt.filter((tt => !("@grafana/faro-web-sdk:instrumentation-navigation" === tt.name && !qt)))
    }

    function eK(tt) {
      var jt, bt, dt;
      const {
        page: qt,
        generatePageId: Kt
      } = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.pageTracking) && void 0 !== jt ? jt : {}, Wt = [kq, fq, OK({
        generatePageId: Kt,
        initialPageMeta: qt
      }), ...null !== (bt = tt.metas) && void 0 !== bt ? bt : [], Aq];
      return St(null === (dt = window) || void 0 === dt ? void 0 : dt.k6) ? [...Wt, YK] : Wt
    }

    function UK(tt) {
      let {
        trackGeolocation: jt,
        sessionTracking: bt
      } = tt;
      var dt;
      const qt = {};
      return vt(jt) && (qt.geoLocationTrackingEnabled = jt), yt(qt) ? {} : {
        session: Jj(Jj({}, null !== (dt = null === bt || void 0 === bt ? void 0 : bt.session) && void 0 !== dt ? dt : {}), {}, {
          overrides: qt
        })
      }
    }
    const GK = new WeakSet;

    function xK(tt) {
      return GK.add(tt), tt
    }

    function hK(tt, jt) {
      if (tt.capture) return xK(tt.capture(jt));
      const bt = xK(tt.value);
      return null === jt || void 0 === jt || jt(), bt
    }

    function ZK(tt) {
      const jt = `__faroBundleId_${tt}`,
        bt = null === Jt || void 0 === Jt ? void 0 : Jt[jt];
      if ("string" === typeof bt && "" !== bt) return bt;
      const dt = "undefined" !== typeof window ? window[jt] : void 0;
      return "string" === typeof dt && "" !== dt ? dt : void 0
    }

    function PK(tt) {
      var jt, bt;
      const dt = tt.config.app.name,
        qt = dt ? function(tt) {
          return null === Jt || void 0 === Jt ? void 0 : Jt[`__faroGitHash_${tt}`]
        }(dt) : void 0,
        Kt = {
          sdk: {
            version: db,
            name: "faro"
          },
          app: Aj({
            bundleId: dt && ZK(dt)
          }, void 0 !== qt ? {
            gitHash: qt
          } : {})
        },
        Wt = null === (jt = tt.config.sessionTracking) || void 0 === jt ? void 0 : jt.session;
      Wt && tt.api.setSession(Wt), tt.config.app && (Kt.app = Aj(Aj({}, tt.config.app), Kt.app)), tt.config.user && (Kt.user = tt.config.user), tt.config.view && (Kt.view = tt.config.view), tt.metas.add(Kt, ...null !== (bt = tt.config.metas) && void 0 !== bt ? bt : [])
    }
    var uK = class {
      constructor(tt, jt) {
        var bt, dt;
        this.signalBuffer = [], this.itemLimit = null !== (bt = null === jt || void 0 === jt ? void 0 : jt.itemLimit) && void 0 !== bt ? bt : 50, this.sendTimeout = null !== (dt = null === jt || void 0 === jt ? void 0 : jt.sendTimeout) && void 0 !== dt ? dt : 250, this.paused = (null === jt || void 0 === jt ? void 0 : jt.paused) || !1, this.sendFn = tt, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(tt) {
        this.paused || (this.signalBuffer.push(tt), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(tt) {
        const jt = new Map;
        return tt.forEach((tt => {
          const bt = JSON.stringify(tt.meta);
          let dt = jt.get(bt);
          dt = void 0 === dt ? [tt] : [...dt, tt], jt.set(bt, dt)
        })), Array.from(jt.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const tt = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(tt).forEach(this.sendFn)
        } catch (jt) {
          throw this.signalBuffer = [...tt, ...this.signalBuffer], this.trimBufferToLimit(), jt
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function gK(tt, jt, bt, dt) {
      var qt;
      jt.debug("Initializing transports");
      const Kt = [];
      let Wt = [];
      const Dt = tt => {
        let jt = tt;
        for (const dt of Wt) {
          const tt = jt.map(dt).filter(Boolean);
          if (0 === tt.length) return [];
          jt = XK(tt, bt)
        }
        return jt
      };
      let Qt;
      (null === (qt = bt.batching) || void 0 === qt ? void 0 : qt.enabled) && (Qt = new uK((tt => {
        const bt = Dt(tt);
        if (0 !== bt.length)
          for (const dt of Kt) jt.debug(`Transporting item using ${dt.name}\n`, bt), dt.isBatched() && dt.send(bt)
      }), {
        sendTimeout: bt.batching.sendTimeout,
        itemLimit: bt.batching.itemLimit,
        paused: bt.paused
      }));
      return {
        add: function() {
          jt.debug("Adding transports");
          for (var qt = arguments.length, Wt = new Array(qt), Dt = 0; Dt < qt; Dt++) Wt[Dt] = arguments[Dt];
          Wt.forEach((qt => {
            jt.debug(`Adding "${qt.name}" transport`), Kt.some((tt => tt === qt)) ? jt.warn(`Transport ${qt.name} is already added`) : (qt.unpatchedConsole = tt, qt.internalLogger = jt, qt.config = bt, qt.metas = dt, Kt.push(qt))
          }))
        },
        addBeforeSendHooks: function() {
          jt.debug("Adding beforeSendHooks\n", Wt);
          for (var tt = arguments.length, bt = new Array(tt), dt = 0; dt < tt; dt++) bt[dt] = arguments[dt];
          bt.forEach((tt => {
            tt && Wt.push(tt)
          }))
        },
        getBeforeSendHooks: () => [...Wt],
        execute: tt => {
          var qt;
          if (!bt.paused && Pj(dt).shouldCapture()) {
            if (Vt = tt.meta, !GK.has(Vt)) {
              var Wt, Ct, Jt;
              const jt = null === (Wt = dt.value.session) || void 0 === Wt ? void 0 : Wt.id,
                qt = hK(dt);
              if (bt.paused) return;
              const Kt = Aj({}, tt.meta);
              (null === (Ct = Kt.session) || void 0 === Ct ? void 0 : Ct.id) === jt && (null === (Jt = qt.session) || void 0 === Jt ? void 0 : Jt.id) !== jt && (void 0 === qt.session ? delete Kt.session : Kt.session = qt.session), tt = Aj(Aj({}, tt), {}, {
                meta: xK(Kt)
              })
            }
            var Vt;
            (null === (qt = bt.batching) || void 0 === qt ? void 0 : qt.enabled) && (null === Qt || void 0 === Qt || Qt.addItem(tt)), (tt => {
              var dt;
              if ((null === (dt = bt.batching) || void 0 === dt ? void 0 : dt.enabled) && Kt.every((tt => tt.isBatched()))) return;
              const [qt] = Dt([tt]);
              if (void 0 !== qt)
                for (const Dt of Kt) {
                  var Wt;
                  jt.debug(`Transporting item using ${Dt.name}\n`, qt), Dt.isBatched() ? (null === (Wt = bt.batching) || void 0 === Wt ? void 0 : Wt.enabled) || Dt.send([qt]) : Dt.send(qt)
                }
            })(tt)
          }
        },
        isPaused: () => bt.paused,
        pause: () => {
          jt.debug("Pausing transports"), null === Qt || void 0 === Qt || Qt.pause(), bt.paused = !0
        },
        remove: function() {
          jt.debug("Removing transports");
          for (var tt = arguments.length, bt = new Array(tt), dt = 0; dt < tt; dt++) bt[dt] = arguments[dt];
          bt.forEach((tt => {
            jt.debug(`Removing "${tt.name}" transport`);
            const bt = Kt.indexOf(tt); - 1 !== bt ? Kt.splice(bt, 1) : jt.warn(`Transport "${tt.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var tt = arguments.length, bt = new Array(tt), dt = 0; dt < tt; dt++) bt[dt] = arguments[dt];
          jt.debug("Removing beforeSendHooks"), Wt = Wt.filter((tt => !bt.includes(tt)))
        },
        get transports() {
          return [...Kt]
        },
        unpause: () => {
          jt.debug("Unpausing transports"), null === Qt || void 0 === Qt || Qt.start(), bt.paused = !1
        }
      }
    }

    function XK(tt, jt) {
      if (jt.preserveOriginalError)
        for (const bt of tt) "exception" === bt.type && delete bt.payload.originalError;
      return tt
    }
    let EK = tb;

    function FK(tt) {
      var jt;
      return EK = null !== (jt = tt.unpatchedConsole) && void 0 !== jt ? jt : EK, EK
    }
    let yK, LK = Fj;

    function kK(tt, jt) {
      return LK = SK(tt, jt.internalLoggerLevel), LK
    }

    function fK(tt) {
      let {
        internalLogger: jt,
        config: bt,
        metas: dt,
        transports: qt,
        tracesApi: Kt,
        userActionsApi: Wt
      } = tt;
      var Dt;
      jt.debug("Initializing exceptions API");
      let Qt = null;
      yK = null !== (Dt = bt.parseStacktrace) && void 0 !== Dt ? Dt : yK;
      const Ct = tt => {
          jt.debug("Changing stacktrace parser"), yK = null !== tt && void 0 !== tt ? tt : yK
        },
        {
          ignoreErrors: Jt = [],
          preserveOriginalError: Vt
        } = bt;
      return Ct(bt.parseStacktrace), {
        changeStacktraceParser: Ct,
        getStacktraceParser: () => yK,
        pushError: function(tt) {
          let {
            skipDedupe: Dt,
            stackFrames: Ct,
            type: pt,
            context: It,
            spanContext: Tt,
            timestampOverwriteMs: nt,
            originalError: ot,
            fingerprint: rt,
            fatal: it
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(tt, jt) {
              const {
                message: bt,
                name: dt,
                stack: qt
              } = jt;
              return Kt = tt, Wt = bt + " " + dt + " " + qt, Kt.some((tt => Bt(tt) ? Wt.includes(tt) : !!Wt.match(tt)));
              var Kt, Wt
            }(Jt, null !== ot && void 0 !== ot ? ot : tt)) try {
            var Rt, zt;
            if (!Pj(dt).shouldCapture()) return;
            const Jt = Gj(Aj(Aj({}, function(tt) {
                let jt = tt.cause;
                xt(jt) ? jt = tt.cause.toString() : null !== jt && (St(tt.cause) || Ht(tt.cause)) ? jt = Uj(tt.cause) : null != jt && (jt = tt.cause.toString());
                return null == jt ? {} : {
                  cause: jt
                }
              }(null !== ot && void 0 !== ot ? ot : tt)), null !== It && void 0 !== It ? It : {})),
              Bt = Aj(Aj(Aj(Aj({
                type: pt || tt.name || "Error",
                value: tt.message,
                timestamp: nt ? nj(nt) : Tj(),
                trace: Tt ? {
                  trace_id: Tt.traceId,
                  span_id: Tt.spanId
                } : Kt.getTraceContext()
              }, yt(Jt) ? {} : {
                context: Jt
              }), Vt ? {
                originalError: ot
              } : {}), rt ? {
                fingerprint: rt
              } : {}), void 0 !== it ? {
                fatal: it
              } : {});
            Ct = null !== (Rt = Ct) && void 0 !== Rt ? Rt : tt.stack ? null === yK || void 0 === yK ? void 0 : yK(tt).frames : void 0, (null === Ct || void 0 === Ct ? void 0 : Ct.length) && (Bt.stacktrace = {
              frames: Ct
            });
            const Yt = {
              type: Bt.type,
              value: Bt.value,
              stacktrace: Bt.stacktrace,
              context: Bt.context,
              fingerprint: Bt.fingerprint,
              fatal: null !== (zt = Bt.fatal) && void 0 !== zt && zt
            };
            if (!Dt && bt.dedupe && !lt(Qt) && ij(Yt, Qt)) return void jt.debug("Skipping error push because it is the same as the last one\n", Bt);
            const Nt = Qt,
              vt = hK(dt);
            if (Qt !== Nt && !Dt && bt.dedupe && ij(Yt, Qt)) return;
            Qt = Yt;
            const Ot = {
              meta: vt,
              payload: Bt,
              type: "exception"
            };
            jt.debug("Pushing exception\n", Ot), Nq(Wt.getActiveUserAction(), Ot) || qt.execute(Ot)
          } catch (Yt) {
            jt.error("Error pushing event", Yt)
          }
        }
      }
    }

    function wK(tt, jt, bt, dt, qt) {
      jt.debug("Initializing API");
      let Kt = null;
      const Wt = function(tt) {
          let {
            transports: jt,
            internalLogger: bt,
            config: dt,
            pushEvent: qt
          } = tt;
          var Kt;
          const Wt = null === (Kt = dt.userActionsInstrumentation) || void 0 === Kt ? void 0 : Kt.excludeItem;
          let Dt;
          const Qt = () => Dt;
          return {
            startUserAction: (tt, dt, Kt) => {
              if (void 0 === Qt()) {
                const bt = new Bq({
                  name: tt,
                  transports: jt,
                  attributes: dt,
                  trigger: (null === Kt || void 0 === Kt ? void 0 : Kt.triggerName) || "faroApiCall",
                  importance: (null === Kt || void 0 === Kt ? void 0 : Kt.importance) || zq.Normal,
                  trackUserActionsExcludeItem: Wt,
                  pushEvent: qt
                });
                return bt.filter((tt => [3, 2].includes(tt))).first().subscribe((() => {
                  Dt = void 0
                })), Yq.notify({
                  type: Rq,
                  userAction: bt,
                  initialActivityTimeout: null === Kt || void 0 === Kt ? void 0 : Kt.initialActivityTimeout
                }), Dt = bt, Dt
              }
              bt.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Qt
          }
        }({
          transports: qt,
          config: bt,
          internalLogger: jt,
          pushEvent: (tt, bt, dt, qt) => {
            Kt ? Kt(tt, bt, dt, qt) : jt.warn("pushEventImpl is not initialized. Event dropped:", {
              name: tt,
              attributes: bt,
              domain: dt,
              options: qt
            })
          }
        }),
        Dt = function(tt, jt, bt, dt, qt) {
          let Kt;
          return jt.debug("Initializing traces API"), {
            getOTEL: () => Kt,
            getTraceContext: () => {
              const tt = null === Kt || void 0 === Kt ? void 0 : Kt.trace.getSpanContext(Kt.context.active());
              return tt ? {
                trace_id: tt.traceId,
                span_id: tt.spanId
              } : void 0
            },
            initOTEL: (tt, bt) => {
              jt.debug("Initializing OpenTelemetry"), Kt = {
                trace: tt,
                context: bt
              }
            },
            isOTELInitialized: () => !!Kt,
            pushTraces: tt => {
              try {
                if (!Pj(dt).shouldCapture()) return;
                const bt = {
                  type: "trace",
                  payload: tt,
                  meta: hK(dt)
                };
                jt.debug("Pushing trace\n", bt), qt.execute(bt)
              } catch (bt) {
                jt.error("Error pushing trace\n", bt)
              }
            }
          }
        }(0, jt, 0, dt, qt),
        Qt = {
          unpatchedConsole: tt,
          internalLogger: jt,
          userActionsApi: Wt,
          config: bt,
          metas: dt,
          transports: qt,
          tracesApi: Dt
        },
        Ct = function(tt) {
          let {
            internalLogger: jt,
            config: bt,
            metas: dt,
            transports: qt,
            tracesApi: Kt,
            userActionsApi: Wt
          } = tt, Dt = null;
          return {
            pushEvent: function(tt, Qt, Ct) {
              let {
                skipDedupe: Jt,
                spanContext: Vt,
                timestampOverwriteMs: pt,
                customPayloadTransformer: It = tt => tt
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Pj(dt).shouldCapture()) return;
                const Tt = Gj(Qt),
                  nt = It({
                    name: tt,
                    domain: null !== Ct && void 0 !== Ct ? Ct : bt.eventDomain,
                    attributes: yt(Tt) ? void 0 : Tt,
                    timestamp: pt ? nj(pt) : Tj(),
                    trace: Vt ? {
                      trace_id: Vt.traceId,
                      span_id: Vt.spanId
                    } : Kt.getTraceContext()
                  }),
                  ot = {
                    name: nt.name,
                    attributes: nt.attributes,
                    domain: nt.domain
                  };
                if (!Jt && bt.dedupe && !lt(Dt) && ij(ot, Dt)) return void jt.debug("Skipping event push because it is the same as the last one\n", nt);
                const rt = Dt,
                  it = hK(dt);
                if (Dt !== rt && !Jt && bt.dedupe && ij(ot, Dt)) return;
                Dt = ot;
                const Rt = {
                  meta: it,
                  payload: nt,
                  type: "event"
                };
                jt.debug("Pushing event\n", Rt), Nq(Wt.getActiveUserAction(), Rt) || qt.execute(Rt)
              } catch (Tt) {
                jt.error("Error pushing event", Tt)
              }
            }
          }
        }(Qt);
      return Kt = Ct.pushEvent, Aj(Aj(Aj(Aj(Aj(Aj(Aj({}, Dt), fK(Qt)), function(tt) {
        let jt, bt, dt, qt, {
          internalLogger: Kt,
          metas: Wt
        } = tt;
        Kt.debug("Initializing meta API");
        const Dt = tt => {
            bt && Wt.remove(bt), bt = {
              user: tt
            }, Wt.add(bt)
          },
          Qt = (tt, bt) => {
            var dt;
            const qt = null === bt || void 0 === bt ? void 0 : bt.overrides,
              Kt = qt ? {
                overrides: Aj(Aj({}, null === jt || void 0 === jt || null === (dt = jt.session) || void 0 === dt ? void 0 : dt.overrides), qt)
              } : {};
            jt && Wt.remove(jt), jt = {
              session: Aj(Aj({}, yt(tt) ? void 0 : tt), Kt)
            }, Wt.add(jt)
          },
          Ct = (tt, jt) => {
            Pj(Wt).notifySessionUpdate({
              type: "replace",
              session: tt,
              overrides: null === jt || void 0 === jt ? void 0 : jt.overrides
            }), Qt(tt, jt)
          },
          Jt = () => Wt.value.session,
          Vt = () => Wt.value.page;
        return {
          setUser: Dt,
          resetUser: Dt,
          setSession: Ct,
          resetSession: Ct,
          getSession: Jt,
          setView: (tt, jt) => {
            var bt;
            if ((null === jt || void 0 === jt ? void 0 : jt.overrides) && (Pj(Wt).notifySessionUpdate({
                type: "overrides",
                overrides: jt.overrides
              }), Qt(Jt(), {
                overrides: jt.overrides
              })), (null === dt || void 0 === dt || null === (bt = dt.view) || void 0 === bt ? void 0 : bt.name) === (null === tt || void 0 === tt ? void 0 : tt.name)) return;
            const qt = dt;
            dt = {
              view: tt
            }, Wt.add(dt), qt && Wt.remove(qt)
          },
          getView: () => Wt.value.view,
          setPage: tt => {
            var jt;
            const bt = Bt(tt) ? Aj(Aj({}, null !== (jt = null === qt || void 0 === qt ? void 0 : qt.page) && void 0 !== jt ? jt : Vt()), {}, {
              id: tt
            }) : tt;
            qt && Wt.remove(qt), qt = {
              page: bt
            }, Wt.add(qt)
          },
          getPage: Vt
        }
      }(Qt)), function(tt) {
        let {
          internalLogger: jt,
          config: bt,
          metas: dt,
          transports: qt,
          tracesApi: Kt,
          userActionsApi: Wt
        } = tt;
        var Dt;
        jt.debug("Initializing logs API");
        let Qt = null;
        const Ct = null !== (Dt = bt.logArgsSerializer) && void 0 !== Dt ? Dt : cb;
        return {
          pushLog: function(tt) {
            let {
              context: Dt,
              level: Jt,
              skipDedupe: Vt,
              spanContext: pt,
              timestampOverwriteMs: It
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Pj(dt).shouldCapture()) return;
              const Tt = Gj(Dt),
                nt = {
                  message: Ct(tt),
                  level: null !== Jt && void 0 !== Jt ? Jt : "log",
                  context: yt(Tt) ? void 0 : Tt,
                  timestamp: It ? nj(It) : Tj(),
                  trace: pt ? {
                    trace_id: pt.traceId,
                    span_id: pt.spanId
                  } : Kt.getTraceContext()
                },
                ot = {
                  message: nt.message,
                  level: nt.level,
                  context: nt.context
                };
              if (!Vt && bt.dedupe && !lt(Qt) && ij(ot, Qt)) return void jt.debug("Skipping log push because it is the same as the last one\n", nt);
              const rt = Qt,
                it = hK(dt);
              if (Qt !== rt && !Vt && bt.dedupe && ij(ot, Qt)) return;
              Qt = ot;
              const Rt = {
                type: "log",
                payload: nt,
                meta: it
              };
              jt.debug("Pushing log\n", Rt), Nq(Wt.getActiveUserAction(), Rt) || qt.execute(Rt)
            } catch (Tt) {
              jt.error("Error pushing log\n", Tt)
            }
          }
        }
      }(Qt)), function(tt) {
        let {
          internalLogger: jt,
          config: bt,
          metas: dt,
          transports: qt,
          tracesApi: Kt,
          userActionsApi: Wt
        } = tt;
        jt.debug("Initializing measurements API");
        let Dt = null;
        return {
          pushMeasurement: function(tt) {
            let {
              skipDedupe: Qt,
              context: Ct,
              spanContext: Jt,
              timestampOverwriteMs: Vt
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Pj(dt).shouldCapture()) return;
              const pt = Gj(Ct),
                It = Aj(Aj({}, tt), {}, {
                  trace: Jt ? {
                    trace_id: Jt.traceId,
                    span_id: Jt.spanId
                  } : Kt.getTraceContext(),
                  timestamp: Vt ? nj(Vt) : Tj(),
                  context: yt(pt) ? void 0 : pt
                }),
                Tt = {
                  type: It.type,
                  values: It.values,
                  context: It.context
                };
              if (!Qt && bt.dedupe && !lt(Dt) && ij(Tt, Dt)) return void jt.debug("Skipping measurement push because it is the same as the last one\n", It);
              const nt = Dt,
                ot = hK(dt);
              if (Dt !== nt && !Qt && bt.dedupe && ij(Tt, Dt)) return;
              Dt = Tt;
              const rt = {
                type: "measurement",
                payload: It,
                meta: ot
              };
              jt.debug("Pushing measurement\n", rt), Nq(Wt.getActiveUserAction(), rt) || qt.execute(rt)
            } catch (pt) {
              jt.error("Error pushing measurement\n", pt)
            }
          }
        }
      }(Qt)), Ct), Wt)
    }

    function AK(tt) {
      const jt = FK(tt),
        bt = kK(jt, tt);
      if (Tt() && !tt.isolate) return void bt.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      bt.debug("Initializing");
      const dt = function(tt, jt) {
          let bt, dt = [],
            qt = [],
            Kt = [],
            Wt = 0,
            Dt = 0;
          const Qt = () => dt.reduce(((tt, jt) => Object.assign(tt, Mt(jt) ? jt() : jt)), {}),
            Ct = () => {
              if (qt.length) {
                const tt = Qt();
                qt.forEach((jt => jt(tt)))
              }
            };
          return {
            add: function() {
              for (var tt = arguments.length, bt = new Array(tt), qt = 0; qt < tt; qt++) bt[qt] = arguments[qt];
              jt.debug("Adding metas\n", bt), dt.push(...bt), Ct()
            },
            remove: function() {
              for (var tt = arguments.length, bt = new Array(tt), qt = 0; qt < tt; qt++) bt[qt] = arguments[qt];
              jt.debug("Removing metas\n", bt), dt = dt.filter((tt => !bt.includes(tt))), Ct()
            },
            addListener: tt => {
              jt.debug("Adding metas listener\n", tt), qt.push(tt)
            },
            removeListener: tt => {
              jt.debug("Removing metas listener\n", tt), qt = qt.filter((jt => jt !== tt))
            },
            capture: tt => {
              var jt;
              const dt = void 0 !== bt,
                qt = null !== (jt = bt) && void 0 !== jt ? jt : Kt;
              dt || (bt = qt, Wt = 0, Dt = qt.length);
              try {
                for (; Wt < Dt;) {
                  const tt = qt[Wt++];
                  null === tt || void 0 === tt || tt()
                }
                const jt = xK(Qt());
                return null === tt || void 0 === tt || tt(), jt
              } finally {
                dt || (bt = void 0)
              }
            },
            addCaptureListener: tt => {
              Kt.push(tt)
            },
            removeCaptureListener: tt => {
              Kt = Kt.filter((jt => jt !== tt))
            },
            get value() {
              return Qt()
            }
          }
        }(0, bt),
        qt = gK(jt, bt, tt, dt),
        Kt = wK(jt, bt, tt, dt, qt),
        Wt = function(tt, jt, bt, dt, qt, Kt) {
          jt.debug("Initializing instrumentations");
          const Wt = [];
          return {
            add: function() {
              jt.debug("Adding instrumentations");
              for (var Dt = arguments.length, Qt = new Array(Dt), Ct = 0; Ct < Dt; Ct++) Qt[Ct] = arguments[Ct];
              Qt.forEach((Dt => {
                jt.debug(`Adding "${Dt.name}" instrumentation`), Wt.some((tt => tt.name === Dt.name)) ? jt.warn(`Instrumentation ${Dt.name} is already added`) : (Dt.unpatchedConsole = tt, Dt.internalLogger = jt, Dt.config = bt, Dt.metas = dt, Dt.transports = qt, Dt.api = Kt, Wt.push(Dt), Dt.initialize())
              }))
            },
            get instrumentations() {
              return [...Wt]
            },
            remove: function() {
              jt.debug("Removing instrumentations");
              for (var tt = arguments.length, bt = new Array(tt), dt = 0; dt < tt; dt++) bt[dt] = arguments[dt];
              bt.forEach((tt => {
                var bt, dt;
                jt.debug(`Removing "${tt.name}" instrumentation`);
                const qt = Wt.reduce(((jt, bt, dt) => null === jt && bt.name === tt.name ? dt : null), null);
                null !== qt ? (null === (bt = (dt = Wt[qt]).destroy) || void 0 === bt || bt.call(dt), Wt.splice(qt, 1)) : jt.warn(`Instrumentation "${tt.name}" is not added`)
              }))
            }
          }
        }(jt, bt, tt, dt, qt, Kt),
        Dt = ot(jt, bt, tt, dt, qt, Kt, Wt);
      return PK(Dt),
        function(tt) {
          tt.transports.add(...tt.config.transports), tt.transports.addBeforeSendHooks(tt.config.beforeSend)
        }(Dt),
        function(tt) {
          tt.instrumentations.add(...tt.config.instrumentations)
        }(Dt), Dt
    }

    function tW(tt) {
      const jt = sK(tt);
      if (jt) return AK(jt)
    }
  },
  7651: function(tt, jt, bt) {
    var dt;
    ! function(qt, Kt) {
      var Wt = "function",
        Dt = "undefined",
        Qt = "object",
        Ct = "string",
        Jt = "major",
        Vt = "model",
        pt = "name",
        It = "type",
        Tt = "vendor",
        nt = "version",
        ot = "architecture",
        rt = "console",
        it = "mobile",
        Rt = "tablet",
        zt = "smarttv",
        lt = "wearable",
        Bt = "embedded",
        Yt = "Amazon",
        Nt = "Apple",
        vt = "ASUS",
        Ot = "BlackBerry",
        St = "Browser",
        Mt = "Chrome",
        Ht = "Firefox",
        ct = "Google",
        st = "Honor",
        mt = "Huawei",
        et = "LG",
        Ut = "Microsoft",
        Gt = "Motorola",
        xt = "Nvidia",
        ht = "OnePlus",
        Zt = "Opera",
        Pt = "OPPO",
        ut = "Samsung",
        gt = "Sharp",
        Xt = "Sony",
        Et = "Xiaomi",
        Ft = "Zebra",
        yt = "Facebook",
        Lt = "Chromium OS",
        kt = "Mac OS",
        ft = " Browser",
        wt = function(tt) {
          for (var jt = {}, bt = 0; bt < tt.length; bt++) jt[tt[bt].toUpperCase()] = tt[bt];
          return jt
        },
        At = function(tt, jt) {
          return typeof tt === Ct && -1 !== tj(jt).indexOf(tj(tt))
        },
        tj = function(tt) {
          return tt.toLowerCase()
        },
        jj = function(tt, jt) {
          if (typeof tt === Ct) return tt = tt.replace(/^\s\s*/, ""), typeof jt === Dt ? tt : tt.substring(0, 500)
        },
        bj = function(tt, jt) {
          for (var bt, dt, qt, Dt, Ct, Jt, Vt = 0; Vt < jt.length && !Ct;) {
            var pt = jt[Vt],
              It = jt[Vt + 1];
            for (bt = dt = 0; bt < pt.length && !Ct && pt[bt];)
              if (Ct = pt[bt++].exec(tt))
                for (qt = 0; qt < It.length; qt++) Jt = Ct[++dt], typeof(Dt = It[qt]) === Qt && Dt.length > 0 ? 2 === Dt.length ? typeof Dt[1] == Wt ? this[Dt[0]] = Dt[1].call(this, Jt) : this[Dt[0]] = Dt[1] : 3 === Dt.length ? typeof Dt[1] !== Wt || Dt[1].exec && Dt[1].test ? this[Dt[0]] = Jt ? Jt.replace(Dt[1], Dt[2]) : Kt : this[Dt[0]] = Jt ? Dt[1].call(this, Jt, Dt[2]) : Kt : 4 === Dt.length && (this[Dt[0]] = Jt ? Dt[3].call(this, Jt.replace(Dt[1], Dt[2])) : Kt) : this[Dt] = Jt || Kt;
            Vt += 2
          }
        },
        dj = function(tt, jt) {
          for (var bt in jt)
            if (typeof jt[bt] === Qt && jt[bt].length > 0) {
              for (var dt = 0; dt < jt[bt].length; dt++)
                if (At(jt[bt][dt], tt)) return "?" === bt ? Kt : bt
            } else if (At(jt[bt], tt)) return "?" === bt ? Kt : bt;
          return jt.hasOwnProperty("*") ? jt["*"] : tt
        },
        qj = {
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
        Kj = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [nt, [pt, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [nt, [pt, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [pt, nt],
            [/opios[\/ ]+([\w\.]+)/i],
            [nt, [pt, Zt + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [nt, [pt, Zt + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [nt, [pt, Zt]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [nt, [pt, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [nt, [pt, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [pt, nt],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [nt, [pt, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [nt, [pt, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [nt, [pt, "UC" + St]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [nt, [pt, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [nt, [pt, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [nt, [pt, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [nt, [pt, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [nt, [pt, "Smart Lenovo " + St]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [pt, /(.+)/, "$1 Secure " + St], nt
            ],
            [/\bfocus\/([\w\.]+)/i],
            [nt, [pt, Ht + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [nt, [pt, Zt + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [nt, [pt, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [nt, [pt, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [nt, [pt, Zt + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [nt, [pt, "MIUI" + ft]],
            [/fxios\/([\w\.-]+)/i],
            [nt, [pt, Ht]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [nt, [pt, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [pt, /(.+)/, "$1Browser"], nt
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [pt, /(.+)/, "$1" + ft], nt
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [nt, [pt, ut + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [nt, [pt, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [pt, "Sogou Mobile"], nt
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [pt, nt],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [pt],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [nt, pt],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [pt, yt], nt
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [pt, nt],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [nt, [pt, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [nt, [pt, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [nt, [pt, Mt + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [pt, Mt + " WebView"], nt
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [nt, [pt, "Android " + St]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [pt, nt],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [nt, [pt, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [nt, pt],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [pt, [nt, dj, {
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
            [pt, nt],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [pt, "Netscape"], nt
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [pt, nt],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [nt, [pt, Ht + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [pt, [nt, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [pt, [nt, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [ot, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [ot, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [ot, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [ot, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [ot, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [ot, /ower/, "", tj]
            ],
            [/ sun4\w[;\)]/i],
            [
              [ot, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [ot, tj]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Vt, [Tt, ut],
              [It, Rt]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Vt, [Tt, ut],
              [It, it]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Vt, [Tt, Nt],
              [It, it]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Vt, [Tt, Nt],
              [It, Rt]
            ],
            [/(macintosh);/i],
            [Vt, [Tt, Nt]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Vt, [Tt, gt],
              [It, it]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Vt, [Tt, st],
              [It, Rt]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Vt, [Tt, st],
              [It, it]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Vt, [Tt, mt],
              [It, Rt]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Vt, [Tt, mt],
              [It, it]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Vt, /_/g, " "],
              [Tt, Et],
              [It, Rt]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Vt, /_/g, " "],
              [Tt, Et],
              [It, it]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Vt, [Tt, Pt],
              [It, it]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Vt, [Tt, dj, {
                OnePlus: ["304", "403", "203"],
                "*": Pt
              }],
              [It, Rt]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Vt, [Tt, "Vivo"],
              [It, it]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Vt, [Tt, "Realme"],
              [It, it]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Vt, [Tt, Gt],
              [It, it]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Vt, [Tt, Gt],
              [It, Rt]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Vt, [Tt, et],
              [It, Rt]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Vt, [Tt, et],
              [It, it]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Vt, [Tt, "Lenovo"],
              [It, Rt]
            ],
            [/(nokia) (t[12][01])/i],
            [Tt, Vt, [It, Rt]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Vt, /_/g, " "],
              [It, it],
              [Tt, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Vt, [Tt, ct],
              [It, Rt]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Vt, [Tt, ct],
              [It, it]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Vt, [Tt, Xt],
              [It, it]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Vt, "Xperia Tablet"],
              [Tt, Xt],
              [It, Rt]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Vt, [Tt, ht],
              [It, it]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Vt, [Tt, Yt],
              [It, Rt]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Vt, /(.+)/g, "Fire Phone $1"],
              [Tt, Yt],
              [It, it]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Vt, Tt, [It, Rt]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Vt, [Tt, Ot],
              [It, it]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Vt, [Tt, vt],
              [It, Rt]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Vt, [Tt, vt],
              [It, it]
            ],
            [/(nexus 9)/i],
            [Vt, [Tt, "HTC"],
              [It, Rt]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Tt, [Vt, /_/g, " "],
              [It, it]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Vt, [Tt, "TCL"],
              [It, Rt]
            ],
            [/(itel) ((\w+))/i],
            [
              [Tt, tj], Vt, [It, dj, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Vt, [Tt, "Acer"],
              [It, Rt]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Vt, [Tt, "Meizu"],
              [It, it]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Vt, [Tt, "Ulefone"],
              [It, it]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Vt, [Tt, "Energizer"],
              [It, it]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Vt, [Tt, "Cat"],
              [It, it]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Vt, [Tt, "Smartfren"],
              [It, it]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Vt, [Tt, "Nothing"],
              [It, it]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Vt, [Tt, "Archos"],
              [It, Rt]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Vt, [Tt, "Archos"],
              [It, it]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Tt, Vt, [It, Rt]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Tt, Vt, [It, it]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Tt, Vt, [It, Rt]],
            [/(surface duo)/i],
            [Vt, [Tt, Ut],
              [It, Rt]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Vt, [Tt, "Fairphone"],
              [It, it]
            ],
            [/(u304aa)/i],
            [Vt, [Tt, "AT&T"],
              [It, it]
            ],
            [/\bsie-(\w*)/i],
            [Vt, [Tt, "Siemens"],
              [It, it]
            ],
            [/\b(rct\w+) b/i],
            [Vt, [Tt, "RCA"],
              [It, Rt]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Vt, [Tt, "Dell"],
              [It, Rt]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Vt, [Tt, "Verizon"],
              [It, Rt]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Vt, [Tt, "Barnes & Noble"],
              [It, Rt]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Vt, [Tt, "NuVision"],
              [It, Rt]
            ],
            [/\b(k88) b/i],
            [Vt, [Tt, "ZTE"],
              [It, Rt]
            ],
            [/\b(nx\d{3}j) b/i],
            [Vt, [Tt, "ZTE"],
              [It, it]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Vt, [Tt, "Swiss"],
              [It, it]
            ],
            [/\b(zur\d{3}) b/i],
            [Vt, [Tt, "Swiss"],
              [It, Rt]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Vt, [Tt, "Zeki"],
              [It, Rt]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Tt, "Dragon Touch"], Vt, [It, Rt]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Vt, [Tt, "Insignia"],
              [It, Rt]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Vt, [Tt, "NextBook"],
              [It, Rt]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Tt, "Voice"], Vt, [It, it]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Tt, "LvTel"], Vt, [It, it]
            ],
            [/\b(ph-1) /i],
            [Vt, [Tt, "Essential"],
              [It, it]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Vt, [Tt, "Envizen"],
              [It, Rt]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Vt, [Tt, "MachSpeed"],
              [It, Rt]
            ],
            [/\btu_(1491) b/i],
            [Vt, [Tt, "Rotor"],
              [It, Rt]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Vt, [Tt, xt],
              [It, Rt]
            ],
            [/(sprint) (\w+)/i],
            [Tt, Vt, [It, it]],
            [/(kin\.[onetw]{3})/i],
            [
              [Vt, /\./g, " "],
              [Tt, Ut],
              [It, it]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Vt, [Tt, Ft],
              [It, Rt]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Vt, [Tt, Ft],
              [It, it]
            ],
            [/smart-tv.+(samsung)/i],
            [Tt, [It, zt]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Vt, /^/, "SmartTV"],
              [Tt, ut],
              [It, zt]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Tt, et],
              [It, zt]
            ],
            [/(apple) ?tv/i],
            [Tt, [Vt, Nt + " TV"],
              [It, zt]
            ],
            [/crkey/i],
            [
              [Vt, Mt + "cast"],
              [Tt, ct],
              [It, zt]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Vt, [Tt, Yt],
              [It, zt]
            ],
            [/(shield \w+ tv)/i],
            [Vt, [Tt, xt],
              [It, zt]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Vt, [Tt, gt],
              [It, zt]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Vt, [Tt, Xt],
              [It, zt]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Vt, [Tt, Et],
              [It, zt]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Tt, Vt, [It, zt]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Tt, jj],
              [Vt, jj],
              [It, zt]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Vt, [It, zt]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [It, zt]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Tt, Vt, [It, rt]],
            [/droid.+; (shield)( bui|\))/i],
            [Vt, [Tt, xt],
              [It, rt]
            ],
            [/(playstation \w+)/i],
            [Vt, [Tt, Xt],
              [It, rt]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Vt, [Tt, Ut],
              [It, rt]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Vt, [Tt, ut],
              [It, lt]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Tt, Vt, [It, lt]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Vt, [Tt, Pt],
              [It, lt]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Vt, [Tt, Nt],
              [It, lt]
            ],
            [/(opwwe\d{3})/i],
            [Vt, [Tt, ht],
              [It, lt]
            ],
            [/(moto 360)/i],
            [Vt, [Tt, Gt],
              [It, lt]
            ],
            [/(smartwatch 3)/i],
            [Vt, [Tt, Xt],
              [It, lt]
            ],
            [/(g watch r)/i],
            [Vt, [Tt, et],
              [It, lt]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Vt, [Tt, Ft],
              [It, lt]
            ],
            [/droid.+; (glass) \d/i],
            [Vt, [Tt, ct],
              [It, lt]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Tt, Vt, [It, lt]],
            [/; (quest( \d| pro)?)/i],
            [Vt, [Tt, yt],
              [It, lt]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Tt, [It, Bt]],
            [/(aeobc)\b/i],
            [Vt, [Tt, Yt],
              [It, Bt]
            ],
            [/(homepod).+mac os/i],
            [Vt, [Tt, Nt],
              [It, Bt]
            ],
            [/windows iot/i],
            [
              [It, Bt]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Vt, [It, it]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Vt, [It, Rt]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [It, Rt]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [It, it]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Vt, [Tt, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [nt, [pt, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [pt, nt],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [nt, [pt, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [pt, nt],
            [/ladybird\//i],
            [
              [pt, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [nt, pt]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [pt, nt],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [pt, [nt, dj, qj]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [nt, dj, qj],
              [pt, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [nt, /_/g, "."],
              [pt, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [pt, kt],
              [nt, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [nt, pt],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [pt, /(.+)/, "$1 Touch"], nt
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [pt, nt],
            [/\(bb(10);/i],
            [nt, [pt, Ot]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [nt, [pt, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [nt, [pt, Ht + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [nt, [pt, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [nt, [pt, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [nt, [pt, Mt + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [pt, Lt], nt
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [pt, nt],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [pt, "Solaris"], nt
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [pt, nt]
          ]
        },
        Wj = function(tt, jt) {
          if (typeof tt === Qt && (jt = tt, tt = Kt), !(this instanceof Wj)) return new Wj(tt, jt).getResult();
          var bt = typeof qt !== Dt && qt.navigator ? qt.navigator : Kt,
            dt = tt || (bt && bt.userAgent ? bt.userAgent : ""),
            rt = bt && bt.userAgentData ? bt.userAgentData : Kt,
            zt = jt ? function(tt, jt) {
              var bt = {};
              for (var dt in tt) jt[dt] && jt[dt].length % 2 === 0 ? bt[dt] = jt[dt].concat(tt[dt]) : bt[dt] = tt[dt];
              return bt
            }(Kj, jt) : Kj,
            lt = bt && bt.userAgent == dt;
          return this.getBrowser = function() {
            var tt, jt = {};
            return jt[pt] = Kt, jt[nt] = Kt, bj.call(jt, dt, zt.browser), jt[Jt] = typeof(tt = jt[nt]) === Ct ? tt.replace(/[^\d\.]/g, "").split(".")[0] : Kt, lt && bt && bt.brave && typeof bt.brave.isBrave == Wt && (jt[pt] = "Brave"), jt
          }, this.getCPU = function() {
            var tt = {};
            return tt[ot] = Kt, bj.call(tt, dt, zt.cpu), tt
          }, this.getDevice = function() {
            var tt = {};
            return tt[Tt] = Kt, tt[Vt] = Kt, tt[It] = Kt, bj.call(tt, dt, zt.device), lt && !tt[It] && rt && rt.mobile && (tt[It] = it), lt && "Macintosh" == tt[Vt] && bt && typeof bt.standalone !== Dt && bt.maxTouchPoints && bt.maxTouchPoints > 2 && (tt[Vt] = "iPad", tt[It] = Rt), tt
          }, this.HI = function() {
            var tt = {};
            return tt[pt] = Kt, tt[nt] = Kt, bj.call(tt, dt, zt.engine), tt
          }, this.getOS = function() {
            var tt = {};
            return tt[pt] = Kt, tt[nt] = Kt, bj.call(tt, dt, zt.os), lt && !tt[pt] && rt && rt.platform && "Unknown" != rt.platform && (tt[pt] = rt.platform.replace(/chrome os/i, Lt).replace(/macos/i, kt)), tt
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.HI(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return dt
          }, this.setUA = function(tt) {
            return dt = typeof tt === Ct && tt.length > 500 ? jj(tt, 500) : tt, this
          }, this.setUA(dt), this
        };
      Wj.VERSION = "1.0.41", Wj.BROWSER = wt([pt, nt, Jt]), Wj.CPU = wt([ot]), Wj.DEVICE = wt([Vt, Tt, It, rt, it, zt, Rt, lt, Bt]), Wj.ENGINE = Wj.OS = wt([pt, nt]), typeof jt !== Dt ? (tt.exports && (jt = tt.exports = Wj), jt.UAParser = Wj) : bt.amdO ? (dt = function() {
        return Wj
      }.call(jt, bt, jt, tt)) === Kt || (tt.exports = dt) : typeof qt !== Dt && (qt.UAParser = Wj);
      var Dj = typeof qt !== Dt && (qt.jQuery || qt.Zepto);
      if (Dj && !Dj.ua) {
        var aj = new Wj;
        Dj.ua = aj.getResult(), Dj.ua.get = function() {
          return aj.getUA()
        }, Dj.ua.set = function(tt) {
          aj.setUA(tt);
          var jt = aj.getResult();
          for (var bt in jt) Dj.ua[bt] = jt[bt]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);