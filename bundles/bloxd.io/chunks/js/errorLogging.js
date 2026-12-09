export const id = 41;
export const ids = [41];
export const modules = {
  9039: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BaseExtension: () => hh,
      BaseInstrumentation: () => Lh,
      BaseTransport: () => JR,
      CSPInstrumentation: () => CR,
      ConsoleInstrumentation: () => uh,
      ConsoleTransport: () => RA,
      EVENT_CLICK: () => Ip,
      EVENT_NAVIGATION: () => Qp,
      EVENT_ROUTE_CHANGE: () => jp,
      EVENT_SESSION_EXTEND: () => Mp,
      EVENT_SESSION_RESUME: () => Dp,
      EVENT_SESSION_START: () => Bp,
      EVENT_VIEW_CHANGED: () => Yp,
      ErrorsInstrumentation: () => gh,
      FetchTransport: () => YA,
      InternalLoggerLevel: () => Vp,
      LogLevel: () => Qh,
      MAX_SESSION_PERSISTENCE_TIME: () => Gt,
      NavigationInstrumentation: () => NR,
      Observable: () => Ih,
      PerformanceInstrumentation: () => zL,
      PersistentSessionsManager: () => vp,
      SESSION_EXPIRATION_TIME: () => At,
      SESSION_INACTIVITY_TIME: () => bt,
      STORAGE_KEY: () => Rt,
      SessionInstrumentation: () => Ah,
      TransportItemType: () => tA,
      UserActionInstrumentation: () => MR,
      UserActionState: () => KR,
      VERSION: () => Rh,
      ViewInstrumentation: () => nh,
      VolatileSessionsManager: () => Zp,
      WebVitalsInstrumentation: () => PL,
      allLogLevels: () => Bh,
      browserMeta: () => zR,
      buildStackFrame: () => bh,
      captureMetas: () => nA,
      createInternalLogger: () => jA,
      createPromiseBuffer: () => rA,
      createSession: () => ER,
      deepEqual: () => op,
      defaultEventDomain: () => Lt,
      defaultExceptionType: () => jh,
      defaultGlobalObjectKey: () => lA,
      defaultInternalLoggerLevel: () => zp,
      defaultLogLevel: () => Yh,
      faro: () => ft,
      genShortID: () => qp,
      getCurrentTimestamp: () => fp,
      getDataFromSafariExtensions: () => rh,
      getIgnoreUrls: () => ct,
      getInternalFaroFromGlobalObject: () => Tt,
      getStackFramesFromError: () => Kh,
      getTransportBody: () => LA,
      getUrlFromResource: () => Et,
      getWebInstrumentations: () => wR,
      globalObject: () => kt,
      initializeFaro: () => JA,
      internalGlobalObjectKey: () => mt,
      isArray: () => Xt,
      isBoolean: () => Mt,
      isDomError: () => vt,
      isDomException: () => Zt,
      isElement: () => Nt,
      isElementDefined: () => yt,
      Cm: () => Vt,
      isError: () => Ft,
      isErrorDefined: () => gt,
      isErrorEvent: () => nt,
      isEvent: () => Pt,
      isEventDefined: () => ut,
      isFunction: () => lt,
      isInstanceOf: () => ot,
      isInt: () => Dt,
      isInternalFaroOnGlobalObject: () => rt,
      isMap: () => xt,
      isMapDefined: () => wt,
      isNull: () => Qt,
      isNumber: () => Bt,
      isObject: () => jt,
      isPrimitive: () => Wt,
      isRegExp: () => st,
      isString: () => Yt,
      isSymbol: () => Ct,
      isSyntheticEvent: () => Ht,
      isThenable: () => dt,
      isToString: () => qt,
      isTypeof: () => it,
      isUndefined: () => It,
      makeCoreConfig: () => dA,
      noop: () => Hp,
      osMeta: () => aR,
      parseStacktrace: () => ih,
      sdkMeta: () => SR,
      setInternalFaroOnGlobalObject: () => Ot,
      transportItemTypeToBodyKey: () => pA,
      unknownString: () => Fh,
      userActionDataAttribute: () => aL,
      userActionTimeoutDataAttribute: () => EL
    });
    const Lt = "browser",
      Rt = "com.grafana.faro.session",
      At = 144e5,
      bt = 9e5,
      Ut = 1e3,
      Gt = bt,
      et = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Gt
      };
    const kt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof ht.g ? ht.g : "undefined" !== typeof self ? self : void 0;
    const mt = "_faroInternal";

    function Tt() {
      return kt[mt]
    }

    function Ot(tt) {
      tt.config.isolate ? tt.internalLogger.debug("Skipping registering internal Faro instance on global object") : (tt.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(kt, mt, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: tt
      }))
    }

    function rt() {
      return mt in kt
    }
    let ft = {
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

    function Kt(tt, pt, ht, Lt, Rt, At, bt) {
      return pt.debug("Initializing Faro"), ft = {
          api: At,
          config: ht,
          instrumentations: bt,
          internalLogger: pt,
          metas: Lt,
          pause: Rt.pause,
          transports: Rt,
          unpatchedConsole: tt,
          unpause: Rt.unpause
        }, Ot(ft),
        function(tt) {
          if (tt.config.preventGlobalExposure) tt.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (tt.internalLogger.debug(`Registering public faro reference in the global scope using "${tt.config.globalObjectKey}" key`), tt.config.globalObjectKey in kt) return void tt.internalLogger.warn(`Skipping global registration due to key "${tt.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(kt, tt.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: tt
            })
          }
        }(ft), ft
    }

    function it(tt, pt) {
      return typeof tt === pt
    }

    function qt(tt, pt) {
      return Object.prototype.toString.call(tt) === `[object ${pt}]`
    }

    function ot(tt, pt) {
      try {
        return tt instanceof pt
      } catch (ht) {
        return !1
      }
    }
    const It = tt => it(tt, "undefined"),
      Qt = tt => it(tt, "null"),
      Yt = tt => it(tt, "string"),
      Bt = tt => it(tt, "number") && !isNaN(tt) || it(tt, "bigint"),
      Dt = tt => Bt(tt) && Number.isInteger(tt),
      Mt = tt => it(tt, "boolean"),
      Ct = tt => it(tt, "symbol"),
      jt = tt => !Qt(tt) && it(tt, "object"),
      lt = tt => it(tt, "function"),
      Xt = tt => qt(tt, "Array"),
      st = tt => qt(tt, "RegExp"),
      dt = tt => lt(null === tt || void 0 === tt ? void 0 : tt.then),
      Wt = tt => !jt(tt) && !lt(tt),
      ut = "undefined" !== typeof Event,
      Pt = tt => ut && ot(tt, Event),
      gt = "undefined" !== typeof Error,
      Ft = tt => gt && ot(tt, Error),
      nt = tt => qt(tt, "ErrorEvent"),
      vt = tt => qt(tt, "DOMError"),
      Zt = tt => qt(tt, "DOMException"),
      yt = "undefined" !== typeof Element,
      Nt = tt => yt && ot(tt, Element),
      wt = "undefined" !== typeof Map,
      xt = tt => wt && ot(tt, Map),
      Ht = tt => jt(tt) && "nativeEvent" in tt && "preventDefault" in tt && "stopPropagation" in tt;

    function Vt(tt) {
      return null == tt || (Xt(tt) || Yt(tt) ? 0 === tt.length : !!jt(tt) && 0 === Object.keys(tt).length)
    }

    function ct() {
      return ft.transports.transports.flatMap((tt => tt.getIgnoreUrls()))
    }

    function zt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return ct().some((pt => tt && null != tt.match(pt)))
    }

    function Et(tt) {
      return Yt(tt) ? tt : tt instanceof URL ? tt.href : !Vt(tt) && lt(null === tt || void 0 === tt ? void 0 : tt.toString) ? tt.toString() : void 0
    }
    const St = "sessionStorage",
      Jt = "localStorage";

    function tp(tt) {
      try {
        let pt;
        pt = window[tt];
        const ht = "__faro_storage_test__";
        return pt.setItem(ht, ht), pt.removeItem(ht), !0
      } catch (ht) {
        var pt;
        return null === (pt = ft.internalLogger) || void 0 === pt || pt.info(`Web storage of type ${tt} is not available. Reason: ${ht}`), !1
      }
    }

    function pp(tt, pt) {
      return bp(pt) ? window[pt].getItem(tt) : null
    }

    function hp(tt, pt, ht) {
      if (bp(ht)) try {
        window[ht].setItem(tt, pt)
      } catch (Lt) {}
    }

    function Lp(tt, pt) {
      bp(pt) && window[pt].removeItem(tt)
    }
    const Rp = tp(Jt),
      Ap = tp(St);

    function bp(tt) {
      return tt === Jt ? Rp : tt === St && Ap
    }

    function Up(tt) {
      return Up = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, Up(tt)
    }

    function Gp(tt) {
      var pt = function(tt, pt) {
        if ("object" != Up(tt) || !tt) return tt;
        var ht = tt[Symbol.toPrimitive];
        if (void 0 !== ht) {
          var Lt = ht.call(tt, pt || "default");
          if ("object" != Up(Lt)) return Lt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === pt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == Up(pt) ? pt : pt + ""
    }

    function ep(tt, pt, ht) {
      return (pt = Gp(pt)) in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function kp(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function mp(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? kp(Object(ht), !0).forEach((function(pt) {
          ep(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : kp(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }

    function Tp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft;
      var pt, ht, Lt;
      const Rt = tt.config.sessionTracking,
        At = null !== (pt = null !== (ht = null === Rt || void 0 === Rt || null === (Lt = Rt.sampler) || void 0 === Lt ? void 0 : Lt.call(Rt, {
          metas: tt.metas.value
        })) && void 0 !== ht ? ht : null === Rt || void 0 === Rt ? void 0 : Rt.samplingRate) && void 0 !== pt ? pt : 1,
        bt = "number" === typeof At ? function(tt) {
          return Math.min(1, Math.max(0, tt))
        }(At) : 0;
      if (!(bt > 0)) return !1;
      if (1 === bt) return !0;
      try {
        const tt = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === tt || void 0 === tt ? void 0 : tt.getRandomValues)) {
          const pt = new Uint32Array(1);
          return tt.getRandomValues(pt), pt[0] / Math.pow(2, 32) < bt
        }
      } catch (Ut) {}
      return Math.random() < bt
    }

    function Op() {
      return Date.now()
    }

    function rp() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function fp() {
      return (new Date).toISOString()
    }

    function Kp(tt) {
      return new Date(tt).toISOString()
    }
    const ip = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function qp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const pt = new Uint32Array(tt),
        ht = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === ht || void 0 === ht ? void 0 : ht.getRandomValues) ht.getRandomValues(pt);
      else
        for (let Rt = 0; Rt < tt; Rt++) pt[Rt] = Math.floor(4294967296 * Math.random());
      let Lt = "";
      for (let Rt = 0; Rt < tt; Rt++) Lt += ip[pt[Rt] % 59];
      return Lt
    }

    function op(tt, pt) {
      if (tt === pt) return !0;
      if (it(tt, "number") && isNaN(tt)) return it(pt, "number") && isNaN(pt);
      const ht = Xt(tt),
        Lt = Xt(pt);
      if (ht !== Lt) return !1;
      if (ht && Lt) {
        const ht = tt.length;
        if (ht !== pt.length) return !1;
        for (let Lt = ht; 0 !== Lt--;)
          if (!op(tt[Lt], pt[Lt])) return !1;
        return !0
      }
      const Rt = jt(tt),
        At = jt(pt);
      if (Rt !== At) return !1;
      if (tt && pt && Rt && At) {
        const ht = Object.keys(tt),
          Lt = Object.keys(pt);
        if (ht.length !== Lt.length) return !1;
        for (let tt of ht)
          if (!Lt.includes(tt)) return !1;
        for (let Rt of ht)
          if (!op(tt[Rt], pt[Rt])) return !1;
        return !0
      }
      return !1
    }
    const Ip = "click",
      Qp = "navigation",
      Yp = "view_changed",
      Bp = "session_start",
      Dp = "session_resume",
      Mp = "session_extend",
      Cp = "service_name_override",
      jp = "route_change";

    function lp() {
      let {
        sessionId: tt,
        started: pt,
        lastActivity: ht,
        isSampled: Lt = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ft;
      var At;
      const bt = Op(),
        Ut = null === (At = Rt.config) || void 0 === At || null === (At = At.sessionTracking) || void 0 === At ? void 0 : At.generateSessionId;
      return null == tt && (tt = "function" === typeof Ut ? Ut() : qp()), {
        sessionId: tt,
        lastActivity: null !== ht && void 0 !== ht ? ht : bt,
        started: null !== pt && void 0 !== pt ? pt : bt,
        isSampled: Lt
      }
    }

    function Xp(tt) {
      if (null == tt) return !1;
      const pt = Op();
      return pt - tt.started < 144e5 && pt - tt.lastActivity < bt
    }

    function sp(tt) {
      let {
        fetchUserSession: pt,
        storeUserSession: ht,
        adoptSession: Lt,
        updateInterval: Rt = 0
      } = tt, Ut = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ft, Gt = 0;
      return function() {
        let {
          forceSessionExtend: tt = !1,
          refreshActivity: et = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var kt, mt;
        if (!pt || !ht) return;
        const Tt = Op();
        if (!tt && Tt < Gt && Gt - Tt <= Rt) return;
        const Ot = Ut.config.sessionTracking,
          rt = null === Ot || void 0 === Ot ? void 0 : Ot.persistent;
        if (rt && !Rp || !rt && !Ap) return;
        const ft = pt();
        if (Gt = Math.min(Tt + Rt, (null !== (kt = null === ft || void 0 === ft ? void 0 : ft.started) && void 0 !== kt ? kt : Tt) + At, (null !== (mt = null === ft || void 0 === ft ? void 0 : ft.lastActivity) && void 0 !== mt ? mt : Tt) + bt), !1 === tt && Xp(ft)) {
          var Kt;
          et && ht(mp(mp({}, ft), {}, {
            lastActivity: Tt
          }));
          const tt = null === (Kt = Ut.metas.value.session) || void 0 === Kt ? void 0 : Kt.id;
          null != Lt && null != ft.sessionMeta && ft.sessionId !== tt && Lt(ft.sessionMeta)
        } else {
          var it, qt, ot;
          let tt = Wp(lp({
            isSampled: Tp(Ut)
          }, Ut), ft, Ut);
          Gt = Tt + Rt, ht(tt), null === (it = Ut.api) || void 0 === it || it.setSession(tt.sessionMeta), null === Ot || void 0 === Ot || null === (qt = Ot.onSessionChange) || void 0 === qt || qt.call(Ot, null !== (ot = null === ft || void 0 === ft ? void 0 : ft.sessionMeta) && void 0 !== ot ? ot : null, tt.sessionMeta)
        }
      }
    }

    function dp(tt) {
      let pt, {
          fetchUserSession: ht,
          storeUserSession: Lt,
          updateInterval: Rt = 0
        } = tt,
        At = 0;
      return tt => {
        const bt = Op();
        if (tt === pt && bt < At && At - bt <= Rt) return;
        pt = tt, At = bt + Rt;
        const Ut = ht();
        (null === Ut || void 0 === Ut ? void 0 : Ut.sessionId) === tt && Xp(Ut) && Lt(mp(mp({}, Ut), {}, {
          lastActivity: bt
        }))
      }
    }

    function Wp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ft;
      var Lt, Rt, At, bt, Ut, Gt;
      const et = mp(mp({}, tt), {}, {
          sessionMeta: {
            id: tt.sessionId,
            attributes: gp(mp(mp(mp({}, null === (Lt = ht.config.sessionTracking) || void 0 === Lt || null === (Lt = Lt.session) || void 0 === Lt ? void 0 : Lt.attributes), null !== (Rt = null === (At = ht.metas.value.session) || void 0 === At ? void 0 : At.attributes) && void 0 !== Rt ? Rt : {}), {}, {
              isSampled: tt.isSampled.toString()
            }))
          }
        }),
        kt = null !== (bt = null === (Ut = ht.metas.value.session) || void 0 === Ut ? void 0 : Ut.overrides) && void 0 !== bt ? bt : null === pt || void 0 === pt || null === (Gt = pt.sessionMeta) || void 0 === Gt ? void 0 : Gt.overrides;
      Vt(kt) || (et.sessionMeta.overrides = kt);
      const mt = null === pt || void 0 === pt ? void 0 : pt.sessionId;
      return null != mt && (et.sessionMeta.attributes.previousSession = mt), et
    }

    function Pp(tt) {
      let {
        fetchUserSession: pt,
        storeUserSession: ht
      } = tt, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ft, Rt = !1;
      return function(tt) {
        if (Rt) return;
        const At = tt.session,
          bt = pt();
        let Ut = null === At || void 0 === At ? void 0 : At.id;
        const Gt = null === At || void 0 === At ? void 0 : At.attributes,
          et = null === At || void 0 === At ? void 0 : At.overrides,
          kt = null === bt || void 0 === bt ? void 0 : bt.sessionMeta,
          mt = null === kt || void 0 === kt ? void 0 : kt.overrides,
          Tt = !!et && !op(et, mt),
          Ot = !!Gt && !op(Gt, null === kt || void 0 === kt ? void 0 : kt.attributes);
        if (At && Ut !== (null === bt || void 0 === bt ? void 0 : bt.sessionId) || Ot || Tt) {
          var rt, ft;
          const tt = null != bt && Ut === bt.sessionId,
            pt = Wp(tt ? bt : lp({
              sessionId: Ut,
              isSampled: Tp(Lt)
            }, Lt), bt, Lt),
            At = null === bt || void 0 === bt || null === (rt = bt.sessionMeta) || void 0 === rt || null === (rt = rt.attributes) || void 0 === rt ? void 0 : rt.previousSession;
          tt && null != At && At !== pt.sessionId && (pt.sessionMeta.attributes.previousSession = At), (null === (ft = pt.sessionMeta.attributes) || void 0 === ft ? void 0 : ft.previousSession) === pt.sessionId && delete pt.sessionMeta.attributes.previousSession, ht(pt),
            function(tt, pt) {
              let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Rt, At, bt;
              if (!pt) return;
              const Ut = ht.serviceName,
                Gt = null !== (Rt = null !== (At = Lt.serviceName) && void 0 !== At ? At : null === (bt = tt.metas.value.app) || void 0 === bt ? void 0 : bt.name) && void 0 !== Rt ? Rt : "";
              Ut && Ut !== Gt && tt.api.pushEvent(Cp, {
                serviceName: Ut,
                previousServiceName: Gt
              })
            }(Lt, Tt, et, mt), Rt = !0;
          try {
            Lt.api.setSession(pt.sessionMeta)
          } finally {
            Rt = !1
          }
        }
      }
    }

    function gp(tt) {
      const pt = {};
      for (const ht of Object.keys(tt)) {
        const Lt = tt[ht];
        void 0 !== Lt && (pt[ht] = Lt)
      }
      return pt
    }

    function Fp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== tt && void 0 !== tt ? tt : {}, function() {
        const tt = new WeakSet;
        return function(pt, ht) {
          if (jt(ht) && null !== ht) {
            if (tt.has(ht)) return null;
            tt.add(ht)
          }
          return ht
        }
      }())
    }

    function np() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pt = {};
      for (const [ht, Lt] of Object.entries(tt)) pt[ht] = jt(Lt) && null !== Lt ? Fp(Lt) : String(Lt);
      return pt
    }
    var vp = class tt {
      constructor() {
        var pt = this;
        let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft;
        this.context = ht, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = tt => {
          this.adopting = !0;
          try {
            var pt;
            null === (pt = this.context.api) || void 0 === pt || pt.setSession(tt)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = dp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Ut
        }), this.updateUserSession = sp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Ut
        }, ht), this.init()
      }
      static removeUserSession() {
        Lp(Rt, tt.storageTypeLocal)
      }
      static storeUserSession(pt) {
        hp(Rt, Fp(pt), tt.storageTypeLocal)
      }
      static fetchUserSession() {
        const pt = pp(Rt, tt.storageTypeLocal);
        return pt ? JSON.parse(pt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const pt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            pt && this.recordActivity(pt)
          }
        })), this.context.metas.addListener(Pp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    vp.storageTypeLocal = Jt;
    var Zp = class tt {
      constructor() {
        var pt = this;
        let ht = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ft;
        this.context = ht, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: tt = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return pt.updateUserSession({
            refreshActivity: tt
          })
        }, this.recordActivity = dp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Ut
        }), this.updateUserSession = sp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession,
          updateInterval: Ut
        }, ht), this.init()
      }
      static removeUserSession() {
        Lp(Rt, tt.storageTypeSession)
      }
      static storeUserSession(pt) {
        hp(Rt, Fp(pt), tt.storageTypeSession)
      }
      static fetchUserSession() {
        const pt = pp(Rt, tt.storageTypeSession);
        return pt ? JSON.parse(pt) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var tt;
            this.updateSession({
              refreshActivity: !1
            });
            const pt = null === (tt = this.context.api) || void 0 === tt || null === (tt = tt.getSession()) || void 0 === tt ? void 0 : tt.id;
            pt && this.recordActivity(pt)
          }
        })), this.context.metas.addListener(Pp({
          fetchUserSession: tt.fetchUserSession,
          storeUserSession: tt.storeUserSession
        }, this.context))
      }
    };
    Zp.storageTypeSession = St;
    const yp = new WeakMap;

    function Np(tt) {
      let pt = yp.get(tt);
      if (!pt) {
        let ht = [],
          Lt = [];
        pt = {
          addSessionUpdateListener: tt => {
            ht.push(tt)
          },
          removeSessionUpdateListener: tt => {
            ht = ht.filter((pt => pt !== tt))
          },
          notifySessionUpdate: tt => {
            ht.forEach((pt => pt(tt)))
          },
          shouldCapture: () => Lt.every((tt => tt())),
          addCaptureFilter: tt => {
            Lt.push(tt)
          },
          removeCaptureFilter: tt => {
            Lt = Lt.filter((pt => pt !== tt))
          }
        }, yp.set(tt, pt)
      }
      return pt
    }
    var wp = class {
      constructor(tt, pt, ht) {
        this.metas = tt, this.transports = pt, this.onActivate = ht, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = tt => {
          var pt, ht, Lt;
          const Rt = this.pending;
          var At, bt;
          if ("overrides" === tt.type) return void(this.pending = {
            reset: null !== (At = null === Rt || void 0 === Rt ? void 0 : Rt.reset) && void 0 !== At && At,
            inheritOverrides: null === (bt = null === Rt || void 0 === Rt ? void 0 : Rt.inheritOverrides) || void 0 === bt || bt,
            session: mp(mp({}, null === Rt || void 0 === Rt ? void 0 : Rt.session), {}, {
              overrides: mp(mp({}, null === Rt || void 0 === Rt ? void 0 : Rt.session.overrides), tt.overrides)
            })
          });
          const Ut = tt.session,
            Gt = Vt(Ut) || null != Ut && "id" in Ut && !Ut.id,
            et = null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.overrides) && void 0 !== pt ? pt : null === Rt || void 0 === Rt ? void 0 : Rt.session.overrides;
          this.pending = {
            reset: Gt || !(null === Ut || void 0 === Ut ? void 0 : Ut.id) && null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.reset) && void 0 !== ht && ht,
            inheritOverrides: !(!tt.overrides && void 0 !== (null === Ut || void 0 === Ut ? void 0 : Ut.overrides)) && (null === (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.inheritOverrides) || void 0 === Lt || Lt),
            session: {
              id: null === Ut || void 0 === Ut ? void 0 : Ut.id,
              attributes: (null === Ut || void 0 === Ut ? void 0 : Ut.attributes) && mp({}, Ut.attributes),
              overrides: tt.overrides ? mp(mp({}, null === Rt || void 0 === Rt ? void 0 : Rt.session.overrides), tt.overrides) : et && mp({}, et)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var tt, pt;
        this.waiting = !0, Np(this.metas).addSessionUpdateListener(this.recordUpdate), Np(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (tt = (pt = this.metas).addCaptureListener) || void 0 === tt || tt.call(pt, this.activate), this.activate()
      }
      destroy() {
        var tt, pt;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Np(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (tt = (pt = this.metas).removeCaptureListener) || void 0 === tt || tt.call(pt, this.activate), Np(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function xp(tt) {
      return (null === tt || void 0 === tt ? void 0 : tt.persistent) ? vp : Zp
    }

    function Hp() {}
    let Vp = function(tt) {
      return tt[tt.OFF = 0] = "OFF", tt[tt.ERROR = 1] = "ERROR", tt[tt.WARN = 2] = "WARN", tt[tt.INFO = 3] = "INFO", tt[tt.VERBOSE = 4] = "VERBOSE", tt
    }({});
    const cp = {
        debug: Hp,
        error: Hp,
        info: Hp,
        prefix: "Faro",
        warn: Hp
      },
      zp = 1;

    function ap(tt) {
      return ap = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, ap(tt)
    }

    function Ep(tt) {
      var pt = function(tt, pt) {
        if ("object" != ap(tt) || !tt) return tt;
        var ht = tt[Symbol.toPrimitive];
        if (void 0 !== ht) {
          var Lt = ht.call(tt, pt || "default");
          if ("object" != ap(Lt)) return Lt;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === pt ? String : Number)(tt)
      }(tt, "string");
      return "symbol" == ap(pt) ? pt : pt + ""
    }

    function Sp(tt, pt, ht) {
      return (pt = Ep(pt)) in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function Jp(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function th(tt) {
      for (var pt = 1; pt < arguments.length; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? Jp(Object(ht), !0).forEach((function(pt) {
          Sp(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : Jp(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }
    const ph = th({}, console);
    var hh = class {
        constructor() {
          this.unpatchedConsole = ph, this.internalLogger = cp, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.internalLogger.debug(`${this.name}\n`, ...pt)
        }
        logInfo() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.internalLogger.info(`${this.name}\n`, ...pt)
        }
        logWarn() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.internalLogger.warn(`${this.name}\n`, ...pt)
        }
        logError() {
          for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
          this.internalLogger.error(`${this.name}\n`, ...pt)
        }
      },
      Lh = class extends hh {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const Rh = "2.12.1";
    var Ah = class extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = Rh, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(tt) {
        var pt;
        const ht = tt.session;
        if (ht && ht.id !== (null === (pt = this.notifiedSession) || void 0 === pt ? void 0 : pt.id)) {
          var Lt;
          if (this.isAdoptingSession()) return void(this.notifiedSession = ht);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Lt = ht.attributes) || void 0 === Lt ? void 0 : Lt.previousSession)) return this.api.pushEvent(Mp, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = ht);
          this.notifiedSession = ht, this.api.pushEvent(Bp, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(tt, pt, ht) {
        const Lt = null === ht || void 0 === ht ? void 0 : ht.session;
        let Rt, At, bt = tt.fetchUserSession();
        if (pt.persistent && pt.maxSessionPersistenceTime && bt) {
          const tt = Op();
          bt.lastActivity < tt - pt.maxSessionPersistenceTime && (vp.removeUserSession(), bt = null)
        }
        const Ut = Xp(bt);
        if ((null === ht || void 0 === ht ? void 0 : ht.reset) || !Ut || (null === Lt || void 0 === Lt ? void 0 : Lt.id) && Lt.id !== (null === bt || void 0 === bt ? void 0 : bt.sessionId)) {
          var Gt, et, kt, mt, Tt, Ot;
          At = lp({
            sessionId: (null === ht || void 0 === ht ? void 0 : ht.reset) ? void 0 : null !== (Gt = null === Lt || void 0 === Lt ? void 0 : Lt.id) && void 0 !== Gt ? Gt : null === (et = pt.session) || void 0 === et ? void 0 : et.id,
            isSampled: Tp(this)
          }, this);
          const tt = At.sessionId,
            rt = ht && Ut ? null === bt || void 0 === bt || null === (kt = bt.sessionMeta) || void 0 === kt ? void 0 : kt.overrides : void 0,
            ft = rt ? mp(mp({}, null === (mt = pt.session) || void 0 === mt ? void 0 : mt.overrides), rt) : null === (Tt = pt.session) || void 0 === Tt ? void 0 : Tt.overrides;
          At.sessionMeta = mp({
            id: tt,
            attributes: mp({
              isSampled: At.isSampled.toString()
            }, null === (Ot = pt.session) || void 0 === Ot ? void 0 : Ot.attributes)
          }, ft ? {
            overrides: ft
          } : {}), Rt = Bp
        } else {
          var rt, ft;
          const tt = null === bt || void 0 === bt ? void 0 : bt.sessionId;
          At = lp({
            sessionId: tt,
            isSampled: bt.isSampled || !1,
            started: null === bt || void 0 === bt ? void 0 : bt.started
          }, this);
          const ht = null === bt || void 0 === bt ? void 0 : bt.sessionMeta,
            Lt = mp(mp({}, null === (rt = pt.session) || void 0 === rt ? void 0 : rt.overrides), null === ht || void 0 === ht ? void 0 : ht.overrides);
          At.sessionMeta = mp(mp({}, pt.session), {}, {
            id: tt,
            attributes: mp(mp(mp({}, null === (ft = pt.session) || void 0 === ft ? void 0 : ft.attributes), null === ht || void 0 === ht ? void 0 : ht.attributes), {}, {
              isSampled: At.isSampled.toString()
            }),
            overrides: Lt
          }), Rt = Dp
        }
        var Kt;
        if (Lt && (At.sessionMeta = mp(mp({}, At.sessionMeta), {}, {
            attributes: mp(mp(mp({}, null === (Kt = At.sessionMeta) || void 0 === Kt ? void 0 : Kt.attributes), Lt.attributes), {}, {
              isSampled: At.isSampled.toString()
            })
          }), Lt.overrides)) {
          const tt = (null === ht || void 0 === ht ? void 0 : ht.inheritOverrides) ? mp(mp({}, At.sessionMeta.overrides), Lt.overrides) : Lt.overrides;
          Object.keys(tt).length > 0 ? At.sessionMeta.overrides = tt : delete At.sessionMeta.overrides
        }
        return {
          initialSession: At,
          lifecycleType: Rt
        }
      }
      registerBeforeSendHook(tt) {
        var pt;
        this.beforeSendHook = pt => {
          var ht, Lt;
          const Rt = null === (ht = pt.meta.session) || void 0 === ht ? void 0 : ht.id;
          Rt && !this.transports.isPaused() && tt(Rt);
          const At = null === (Lt = pt.meta.session) || void 0 === Lt ? void 0 : Lt.attributes;
          if (At && "true" === (null === At || void 0 === At ? void 0 : At.isSampled)) {
            var bt;
            let tt = JSON.parse(JSON.stringify(pt));
            const ht = null === (bt = tt.meta.session) || void 0 === bt ? void 0 : bt.attributes;
            var Ut;
            if (null === ht || void 0 === ht || delete ht.isSampled, 0 === Object.keys(null !== ht && void 0 !== ht ? ht : {}).length) null === (Ut = tt.meta.session) || void 0 === Ut || delete Ut.attributes;
            return tt
          }
          return null
        }, null === (pt = this.transports) || void 0 === pt || pt.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var tt;
        this.logDebug("init session instrumentation");
        const pt = document.prerendering;
        var ht;
        if ((null === (tt = this.config.sessionTracking) || void 0 === tt ? void 0 : tt.enabled) && (pt || this.prerenderSession)) return null !== (ht = this.prerenderSession) && void 0 !== ht || (this.prerenderSession = new wp(this.metas, this.transports, (tt => {
          this.prerenderSession = void 0, this.initializeSession(tt)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(tt) {
        const pt = this.config.sessionTracking;
        if (null === pt || void 0 === pt ? void 0 : pt.enabled) {
          var ht, Lt;
          const Rt = xp(pt),
            At = new Rt(this);
          this.isAdoptingSession = At.isAdopting, this.registerBeforeSendHook(At.recordActivity);
          const {
            initialSession: bt,
            lifecycleType: Ut
          } = this.createInitialSession(Rt, pt, tt);
          Rt.storeUserSession(bt);
          const Gt = bt.sessionMeta;
          this.notifiedSession = Gt, this.api.setSession(Gt), this.captureListener = () => {
            this.transports.isPaused() || At.updateSession({
              refreshActivity: !1
            })
          }, null === (ht = (Lt = this.metas).addCaptureListener) || void 0 === ht || ht.call(Lt, this.captureListener), Ut === Bp && this.api.pushEvent(Bp, {}, void 0, {
            skipDedupe: !0
          }), Ut === Dp && this.api.pushEvent(Dp, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var tt, pt, ht;
        (null === (tt = this.prerenderSession) || void 0 === tt || tt.destroy(), this.captureListener) && (null === (pt = (ht = this.metas).removeCaptureListener) || void 0 === pt || pt.call(ht, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function bh(tt, pt, ht, Lt) {
      const Rt = {
        filename: tt || document.location.href,
        function: pt || "?"
      };
      return void 0 !== ht && (Rt.lineno = ht), void 0 !== Lt && (Rt.colno = Lt), Rt
    }
    const Uh = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Gh = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      eh = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      kh = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      mh = "safari-extension",
      Th = "safari-web-extension",
      Oh = /Minified React error #\d+;/i;

    function rh(tt, pt) {
      const ht = null === tt || void 0 === tt ? void 0 : tt.includes(mh),
        Lt = !ht && (null === tt || void 0 === tt ? void 0 : tt.includes("safari-web-extension"));
      return ht || Lt ? [(null === tt || void 0 === tt ? void 0 : tt.includes("@")) ? tt.split("@")[0] : tt, ht ? `${mh}:${pt}` : `${Th}:${pt}`] : [tt, pt]
    }
    const fh = 1024;

    function Kh(tt) {
      let pt = [];
      tt.stacktrace ? pt = tt.stacktrace.split("\n").filter(((tt, pt) => pt % 2 === 0)) : tt.stack && (pt = tt.stack.split("\n"));
      const ht = pt.reduce(((pt, ht, Lt) => {
        if (ht.length > fh) return pt;
        let Rt, At, bt, Ut, Gt;
        if (Rt = Uh.exec(ht)) {
          if (At = Rt[1], bt = Rt[2], Ut = Rt[3], Gt = Rt[4], null === bt || void 0 === bt ? void 0 : bt.startsWith("eval")) {
            const tt = Gh.exec(bt);
            tt && (bt = tt[1], Ut = tt[2], Gt = tt[3])
          }
          bt = (null === bt || void 0 === bt ? void 0 : bt.startsWith("address at ")) ? bt.substring(11) : bt, [At, bt] = rh(At, bt)
        } else if (Rt = eh.exec(ht)) {
          if (At = Rt[1], bt = Rt[3], Ut = Rt[4], Gt = Rt[5], bt && bt.includes(" > eval")) {
            const tt = kh.exec(bt);
            tt && (At = At || "eval", bt = tt[1], Ut = tt[2])
          } else 0 === Lt && !Gt && Bt(tt.columnNumber) && (Gt = String(tt.columnNumber + 1));
          [At, bt] = rh(At, bt)
        }
        return (bt || At) && pt.push(bh(bt, At, Ut ? Number(Ut) : void 0, Gt ? Number(Gt) : void 0)), pt
      }), []);
      return Oh.test(tt.message) ? ht.slice(1) : ht
    }

    function ih(tt) {
      return {
        frames: Kh(tt)
      }
    }
    const qh = "http-request-start",
      oh = "http-request-end";
    var Ih = class tt {
      constructor() {
        this.subscribers = []
      }
      subscribe(tt) {
        return this.subscribers.push(tt), {
          unsubscribe: () => this.unsubscribe(tt)
        }
      }
      unsubscribe(tt) {
        this.subscribers = this.subscribers.filter((pt => pt !== tt))
      }
      notify(tt) {
        this.subscribers.forEach((pt => pt(tt)))
      }
      first() {
        const pt = new tt,
          ht = tt => {
            pt.notify(tt), Lt.unsubscribe()
          },
          Lt = this.subscribe(ht),
          Rt = pt.unsubscribe.bind(pt);
        return this.withUnsubscribeOverride(pt, Rt, ht)
      }
      takeWhile(pt) {
        const ht = new tt,
          Lt = tt => {
            pt(tt) ? ht.notify(tt) : ht.unsubscribe(Lt)
          };
        this.subscribe(Lt);
        const Rt = ht.unsubscribe.bind(ht);
        return this.withUnsubscribeOverride(ht, Rt, Lt)
      }
      filter(pt) {
        const ht = new tt,
          Lt = tt => {
            pt(tt) && ht.notify(tt)
          };
        this.subscribe(Lt);
        const Rt = ht.unsubscribe.bind(ht);
        return this.withUnsubscribeOverride(ht, Rt, Lt)
      }
      merge() {
        const pt = new tt,
          ht = [];
        for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
        Rt.forEach((tt => {
          const Lt = tt.subscribe((tt => {
            pt.notify(tt)
          }));
          ht.push(Lt)
        }));
        const bt = pt.unsubscribeAll.bind(pt);
        return pt.unsubscribe = () => {
          ht.forEach((tt => tt.unsubscribe())), bt()
        }, pt
      }
      withUnsubscribeOverride(tt, pt, ht) {
        return tt.unsubscribe = tt => {
          pt(tt), this.unsubscribe(ht)
        }, tt
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Qh = function(tt) {
      return tt.TRACE = "trace", tt.DEBUG = "debug", tt.INFO = "info", tt.LOG = "log", tt.WARN = "warn", tt.ERROR = "error", tt
    }({});
    const Yh = "log",
      Bh = ["trace", "debug", "info", "log", "warn", "error"];
    let Dh, Mh = !1;
    const Ch = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      jh = "Error",
      lh = tt => tt.map((tt => jt(tt) ? Fp(tt) : String(tt))).join(" ");

    function Xh(tt) {
      let pt, ht, Lt, Rt, At = [];
      if (nt(tt) && tt.error) pt = tt.error.message, ht = tt.error.name, At = Kh(tt.error);
      else if ((Lt = vt(tt)) || Zt(tt)) {
        const {
          name: Rt,
          message: At
        } = tt;
        ht = null !== Rt && void 0 !== Rt ? Rt : Lt ? "DOMError" : "DOMException", pt = At ? `${ht}: ${At}` : ht
      } else Ft(tt) ? (ht = tt.name, pt = tt.message, At = Kh(tt)) : (jt(tt) || (Rt = Pt(tt))) && (ht = Rt ? tt.constructor.name : void 0, pt = `Non-Error exception captured with keys: ${Object.keys(tt)}`);
      return [pt, ht, At]
    }

    function sh(tt) {
      const [pt, ht, Lt, Rt, At] = tt;
      let bt, Ut, Gt = [];
      const et = Yt(pt),
        kt = bh(ht, "?", Lt, Rt);
      return At || !et ? ([bt, Ut, Gt] = Xh(null !== At && void 0 !== At ? At : pt), 0 === Gt.length && (Gt = [kt])) : et && ([bt, Ut] = function(tt) {
        var pt, ht;
        const Lt = tt.match(Ch),
          Rt = null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== pt ? pt : jh;
        return [null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== ht ? ht : tt, Rt]
      }(pt), Gt = [kt]), {
        value: bt,
        type: Ut,
        stackFrames: Gt
      }
    }

    function dh(tt, pt) {
      return Ft(tt[0]) ? sh(tt) : {
        value: pt(tt)
      }
    }
    const Wh = tt => tt.map((tt => {
      try {
        return String(tt)
      } catch (pt) {
        return ""
      }
    })).join(" ");
    var uh = class tt extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = Rh, this.errorSerializer = Wh
      }
      initialize() {
        var pt, ht;
        const Lt = this.config.consoleInstrumentation,
          Rt = (null === Lt || void 0 === Lt ? void 0 : Lt.serializeErrors) || !!(null === Lt || void 0 === Lt ? void 0 : Lt.errorSerializer);
        this.errorSerializer = Rt ? null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.errorSerializer) && void 0 !== pt ? pt : lh : Wh;
        const At = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.disabledLevels) && void 0 !== ht ? ht : tt.defaultDisabledLevels,
          bt = function(tt) {
            if (Dh || (Dh = new Ih), !Mh) {
              const pt = null !== tt && void 0 !== tt ? tt : ph;
              Bh.forEach((tt => {
                console[tt] = function() {
                  for (var ht, Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
                  Dh.notify({
                    type: "console",
                    level: tt,
                    args: Rt
                  }), null === (ht = pt[tt]) || void 0 === ht || ht.apply(console, Rt)
                }
              })), Mh = !0
            }
            return Dh
          }(this.unpatchedConsole);
        this.subscription = bt.subscribe((pt => {
          let {
            level: ht,
            args: Rt
          } = pt;
          if (!At.includes(ht)) try {
            if (ht !== Qh.ERROR || (null === Lt || void 0 === Lt ? void 0 : Lt.consoleErrorAsLog))
              if (ht === Qh.ERROR && (null === Lt || void 0 === Lt ? void 0 : Lt.consoleErrorAsLog)) {
                const {
                  value: pt,
                  type: Lt,
                  stackFrames: At
                } = dh(Rt, this.errorSerializer);
                this.api.pushLog(pt ? [tt.consoleErrorPrefix + pt] : Rt, {
                  level: ht,
                  context: {
                    value: null !== pt && void 0 !== pt ? pt : "",
                    type: null !== Lt && void 0 !== Lt ? Lt : "",
                    stackFrames: (null === At || void 0 === At ? void 0 : At.length) ? lh(At) : ""
                  }
                })
              } else this.api.pushLog(Rt, {
                level: ht
              });
            else {
              const {
                value: pt,
                type: ht,
                stackFrames: Lt
              } = dh(Rt, this.errorSerializer);
              if (pt && !ht && !Lt) return void this.api.pushError(new Error(tt.consoleErrorPrefix + pt));
              this.api.pushError(new Error(tt.consoleErrorPrefix + pt), {
                type: ht,
                stackFrames: Lt
              })
            }
          } catch (bt) {
            this.logError(bt)
          }
        }))
      }
      destroy() {
        var tt;
        null === (tt = this.subscription) || void 0 === tt || tt.unsubscribe(), this.subscription = void 0
      }
    };
    uh.defaultDisabledLevels = [Qh.DEBUG, Qh.TRACE, Qh.LOG], uh.consoleErrorPrefix = "console.error: ";
    const Ph = [];
    var gh = class extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = Rh
      }
      initialize() {
        this.logDebug("Initializing"),
          function(tt) {
            const pt = window.onerror;
            window.onerror = function() {
              for (var ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
              try {
                const {
                  value: pt,
                  type: ht,
                  stackFrames: Rt
                } = sh(Lt), At = Lt[4];
                if (pt) {
                  const Lt = {
                    type: ht,
                    stackFrames: Rt
                  };
                  null != At && (Lt.originalError = At), tt.pushError(new Error(pt), Lt)
                }
              } finally {
                null === pt || void 0 === pt || pt.apply(window, Lt)
              }
            }
          }(this.api),
          function(tt) {
            const pt = pt => {
              var ht;
              let Lt, Rt, At = pt;
              if (At.reason) At = pt.reason;
              else if (null === (ht = pt.detail) || void 0 === ht ? void 0 : ht.reason) {
                var bt;
                At = null === (bt = pt.detail) || void 0 === bt ? void 0 : bt.reason
              }
              let Ut = [];
              Wt(At) ? (Lt = `Non-Error promise rejection captured with value: ${String(At)}`, Rt = "UnhandledRejection") : [Lt, Rt, Ut] = Xh(At), Lt && tt.pushError(new Error(Lt), {
                type: Rt,
                stackFrames: Ut
              })
            };
            window.addEventListener("unhandledrejection", pt), Ph.push(pt)
          }(this.api)
      }
    };
    const Fh = "unknown";
    var nh = class extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = Rh, this.waitingForActivation = !1, this.sendViewChangedEvent = tt => {
          var pt;
          if (this.waitingForActivation || document.prerendering) return;
          const ht = tt.view;
          if (ht && ht.name !== (null === (pt = this.notifiedView) || void 0 === pt ? void 0 : pt.name)) {
            var Lt, Rt, At;
            const tt = null !== (Lt = null === (Rt = this.notifiedView) || void 0 === Rt ? void 0 : Rt.name) && void 0 !== Lt ? Lt : Fh;
            this.notifiedView = ht, this.api.pushEvent(Yp, {
              fromView: tt,
              toView: null !== (At = ht.name) && void 0 !== At ? At : Fh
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
    class vh {
      t;
      o = 0;
      i = [];
      l(tt) {
        if (tt.hadRecentInput) return;
        const pt = this.i[0],
          ht = this.i.at(-1);
        this.o && pt && ht && tt.startTime - ht.startTime < 1e3 && tt.startTime - pt.startTime < 5e3 ? (this.o += tt.value, this.i.push(tt)) : (this.o = tt.value, this.i = [tt]), this.t?.(tt)
      }
    }
    const Zh = () => {
        const tt = performance.getEntriesByType("navigation")[0];
        if (tt && tt.responseStart > 0 && tt.responseStart < performance.now()) return tt
      },
      yh = tt => {
        if ("loading" === document.readyState) return "loading";
        const pt = Zh();
        if (pt) {
          if (tt < pt.domInteractive) return "loading";
          if (0 === pt.domContentLoadedEventStart || tt < pt.domContentLoadedEventStart) return "dom-interactive";
          if (0 === pt.domComplete || tt < pt.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Nh = tt => {
        const pt = tt.nodeName;
        return 1 === tt.nodeType ? pt.toLowerCase() : pt.toUpperCase().replace(/^#/, "")
      },
      wh = tt => {
        let pt = "";
        try {
          for (; 9 !== tt?.nodeType;) {
            const ht = tt,
              Lt = ht.id ? "#" + ht.id : [Nh(ht), ...Array.from(ht.classList ?? []).sort()].join(".");
            if (pt.length + Lt.length > 99) return pt || Lt;
            if (pt = pt ? Lt + ">" + pt : Lt, ht.id) break;
            tt = ht.parentNode
          }
        } catch {}
        return pt
      },
      xh = new WeakMap;

    function Hh(tt, pt) {
      let ht = xh.get(pt);
      return ht || (ht = new WeakMap, xh.set(pt, ht)), ht.get(tt) || ht.set(tt, new pt), ht.get(tt)
    }
    let Vh = -1;
    const ch = () => Vh,
      zh = tt => {
        addEventListener("pageshow", (pt => {
          pt.persisted && (Vh = pt.timeStamp, tt(pt))
        }), !0)
      },
      ah = (tt, pt, ht, Lt) => {
        let Rt, At;
        return bt => {
          pt.value >= 0 && (bt || Lt) && (At = pt.value - (Rt ?? 0), (At || void 0 === Rt) && (Rt = pt.value, pt.delta = At, pt.rating = ((tt, pt) => tt > pt[1] ? "poor" : tt > pt[0] ? "needs-improvement" : "good")(pt.value, ht), tt(pt)))
        }
      },
      Eh = tt => {
        requestAnimationFrame((() => requestAnimationFrame((() => tt()))))
      },
      Sh = () => Zh()?.activationStart ?? 0;
    let Jh = -1;
    const tL = new Set,
      pL = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      hL = tt => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === tt.type)
            for (const tt of tL) tt();
          isFinite(Jh) || (Jh = "visibilitychange" === tt.type ? tt.timeStamp : 0, removeEventListener("prerenderingchange", hL, !0))
        }
      },
      LL = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Jh = 1 / 0), Jh < 0) {
          const tt = Sh(),
            pt = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((pt => "hidden" === pt.name && pt.startTime >= tt))?.startTime;
          Jh = pt ?? pL(), addEventListener("visibilitychange", hL, !0), addEventListener("prerenderingchange", hL, !0), zh((() => {
            setTimeout((() => {
              Jh = pL()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Jh
          },
          onHidden(tt) {
            tL.add(tt)
          }
        }
      },
      RL = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0,
          At = arguments.length > 5 ? arguments[5] : void 0,
          bt = arguments.length > 6 ? arguments[6] : void 0;
        const Ut = Zh(),
          Gt = Ut?.navigationId || 0;
        let et = "navigate";
        return ht ? et = ht : ch() >= 0 ? et = "back-forward-cache" : Ut && (document.prerendering || Sh() > 0 ? et = "prerender" : document.wasDiscarded ? et = "restore" : Ut.type && (et = Ut.type.replace(/_/g, "-"))), {
          name: tt,
          value: pt,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: et,
          navigationId: Lt || Gt,
          navigationInteractionId: Rt,
          navigationURL: At || Ut?.name,
          navigationStartTime: bt || 0
        }
      },
      AL = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Lt = tt.filter((tt => PerformanceObserver.supportedEntryTypes.includes(tt)));
          if (Lt.length > 0) {
            const tt = new PerformanceObserver((tt => {
              queueMicrotask((() => {
                const ht = tt.getEntries();
                Lt.length > 1 && ht.sort(((tt, pt) => tt.startTime + tt.duration - (pt.startTime + pt.duration))), pt(ht)
              }))
            }));
            for (const pt of Lt) tt.observe({
              type: pt,
              buffered: !0,
              ...ht
            });
            return tt
          }
        } catch {}
      },
      bL = tt => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && tt && tt.reportSoftNavs,
      UL = (tt, pt) => {
        if (tt.set(pt.navigationId, pt), tt.size > 2) {
          const pt = tt.keys().next().value;
          void 0 !== pt && tt.delete(pt)
        }
      },
      GL = tt => {
        let pt = !1;
        return () => {
          pt || (tt(), pt = !0)
        }
      };
    class eL {
      u
    }
    const kL = tt => {
        document.prerendering ? addEventListener("prerenderingchange", tt, !0) : tt()
      },
      mL = [1800, 3e3],
      TL = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = bL(pt);
        kL((() => {
          const Lt = Hh(pt, eL),
            Rt = LL();
          let At, bt = RL("FCP");
          const Ut = AL(["paint"], (tt => {
            for (const pt of tt) "first-contentful-paint" === pt.name && (Ut.disconnect(), pt.startTime < Rt.firstHiddenTime && (bt.value = Math.max(pt.startTime - Sh(), 0), bt.entries.push(pt), bt.navigationId = pt.navigationId || bt.navigationId, At(!0)))
          }));
          Ut && (At = ah(tt, bt, mL, pt.reportAllChanges), zh((ht => {
            bt = RL("FCP", -1, "back-forward-cache", bt.navigationId, bt.navigationInteractionId, bt.navigationURL, ch()), At = ah(tt, bt, mL, pt.reportAllChanges), Eh((() => {
              bt.value = performance.now() - ht.timeStamp, At(!0)
            }))
          }))), ht && AL(["soft-navigation"], (ht => {
            ht.forEach((ht => {
              Lt.u && ht.navigationId && UL(Lt.u, ht);
              const Rt = Math.max((ht.presentationTime || ht.paintTime || 0) - ht.startTime, 0);
              bt = RL("FCP", Rt, "soft-navigation", ht.navigationId, ht.interactionId, ht.name, ht.startTime), At = ah(tt, bt, mL, pt.reportAllChanges), At(!0)
            }))
          }), pt)
        }))
      },
      OL = [.1, .25],
      rL = tt => tt.find((tt => 1 === tt.node?.nodeType)) || tt[0];
    let fL = 0,
      KL = 1 / 0,
      iL = 0;
    const qL = tt => {
      for (const pt of tt) pt.interactionId && (KL = Math.min(KL, pt.interactionId), iL = Math.max(iL, pt.interactionId), fL = iL ? (iL - KL) / 7 + 1 : 0)
    };
    let oL;
    const IL = () => oL ? fL : performance.interactionCount ?? 0;
    class QL {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return IL() - this.h
      }
      D() {
        this.h = IL(), this.v.length = 0, this.p.clear()
      }
      S(tt) {
        const pt = this.T(),
          ht = Math.min(this.v.length - 1, Math.floor(pt / 50));
        return !pt || -1 !== ht || "soft-navigation" !== tt && "back-forward-cache" !== tt ? this.v[ht] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(tt) {
        if (this.m?.(tt), !tt.interactionId) return;
        const pt = this.v.at(-1);
        let ht = this.p.get(tt.interactionId);
        if (ht || this.v.length < 10 || tt.duration > pt.k) {
          if (ht ? tt.duration > ht.k ? (ht.entries = [tt], ht.k = tt.duration) : tt.duration === ht.k && tt.startTime === ht.entries[0].startTime && ht.entries.push(tt) : (ht = {
              id: tt.interactionId,
              entries: [tt],
              k: tt.duration
            }, this.p.set(ht.id, ht), this.v.push(ht)), this.v.sort(((tt, pt) => pt.k - tt.k)), this.v.length > 10) {
            const tt = this.v.splice(10);
            for (const pt of tt) this.p.delete(pt.id)
          }
          this.M?.(ht)
        }
      }
    }
    const YL = tt => {
        const pt = "requestIdleCallback" in globalThis ? 1e3 : 0,
          ht = globalThis.requestIdleCallback || setTimeout,
          Lt = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) tt();
        else {
          const Rt = GL(tt);
          let At = -1;
          const bt = () => {
            Lt(At), Rt()
          };
          addEventListener("visibilitychange", bt, {
            once: !0,
            capture: !0
          }), At = ht((() => {
            removeEventListener("visibilitychange", bt, {
              capture: !0
            }), Rt()
          }), {
            timeout: pt
          })
        }
      },
      BL = [200, 500],
      DL = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = Hh(pt = Object.assign({}, pt), QL);
        let Lt = [],
          Rt = [],
          At = 0;
        const bt = new WeakMap,
          Ut = new WeakMap;
        let Gt = !1;
        const et = () => {
            Gt || (Gt = !0, YL(kt))
          },
          kt = () => {
            const tt = new Set(ht.v.map((tt => bt.get(tt.entries[0])))),
              pt = Rt.length - 10;
            Rt = Rt.filter(((ht, Lt) => Lt >= pt || tt.has(ht)));
            const Ut = new Set;
            for (const ht of Rt) {
              const tt = mt(ht.startTime, ht.processingEnd);
              for (const pt of tt) Ut.add(pt)
            }
            const et = Lt.length - 10;
            Lt = Lt.filter(((tt, pt) => Ut.has(tt) || pt >= et && tt.startTime > At)), Gt = !1
          };
        ht.m = tt => {
          const ht = tt.startTime + tt.duration;
          let Lt;
          At = Math.max(At, tt.processingEnd);
          for (let At = Rt.length - 1; At >= 0; At--) {
            const bt = Rt[At];
            if (Math.abs(ht - bt.renderTime) <= 8) {
              Lt = bt, Lt.startTime = Math.min(tt.startTime, Lt.startTime), Lt.processingStart = Math.min(tt.processingStart, Lt.processingStart), Lt.processingEnd = Math.max(tt.processingEnd, Lt.processingEnd), pt.includeProcessedEventEntries && Lt.entries.push(tt);
              break
            }
          }
          Lt || (Lt = {
            startTime: tt.startTime,
            processingStart: tt.processingStart,
            processingEnd: tt.processingEnd,
            renderTime: ht,
            entries: pt.includeProcessedEventEntries ? [tt] : []
          }, Rt.push(Lt)), tt.interactionId && bt.set(tt, Lt), et()
        }, ht.M = tt => {
          if (!Ut.get(tt)) {
            const ht = tt.entries.find((tt => tt.target))?.target;
            if (ht) {
              const Lt = pt.generateTarget?.(ht) ?? wh(ht);
              Ut.set(tt, Lt)
            } else {
              const pt = tt.entries.find((tt => tt.targetSelector))?.targetSelector;
              pt && Ut.set(tt, pt)
            }
          }
        };
        const mt = (tt, pt) => {
          const ht = [];
          for (const Rt of Lt)
            if (!(Rt.startTime + Rt.duration < tt)) {
              if (Rt.startTime > pt) break;
              ht.push(Rt)
            } return ht
        };
        AL(["long-animation-frame"], (tt => {
            Lt = Lt.concat(tt), et()
          }), pt),
          function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const ht = LL();
            kL((() => {
              "interactionCount" in performance || oL || (oL = AL(["event"], qL, {
                durationThreshold: 0
              }));
              let Lt, Rt = RL("INP");
              const At = Hh(pt, QL),
                bt = (ht, bt, Ut, Gt, et) => {
                  At.D(), Rt = RL("INP", -1, ht, bt, Ut, Gt, et), Lt = ah(tt, Rt, BL, pt.reportAllChanges)
                },
                Ut = () => {
                  const tt = At.S(Rt.navigationType);
                  tt && tt.k !== Rt.value && (Rt.value = tt.k, Rt.entries = tt.entries, Lt())
                },
                Gt = tt => {
                  Ut(), Lt(!0), bt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                },
                et = function(tt) {
                  let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  YL((() => {
                    for (const pt of tt) "soft-navigation" !== pt.entryType ? At.l(pt) : Gt(pt);
                    Ut(), pt && Lt(!0)
                  }))
                },
                kt = ["event", "first-input"];
              bL(pt) && kt.push("soft-navigation");
              const mt = AL(kt, et, {
                ...pt,
                durationThreshold: pt.durationThreshold ?? 40
              });
              Lt = ah(tt, Rt, BL, pt.reportAllChanges), mt && (ht.onHidden((() => {
                et(mt.takeRecords(), !0)
              })), zh((() => {
                bt("back-forward-cache", Rt.navigationId, Rt.navigationInteractionId, Rt.navigationURL, ch())
              })))
            }))
          }((pt => {
            tt((tt => {
              if (0 === tt.entries.length) {
                const pt = tt.navigationStartTime || 0,
                  ht = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: tt.value,
                    loadState: yh(pt)
                  };
                return Object.assign(tt, {
                  attribution: ht
                })
              }
              const pt = tt.entries[0],
                Lt = bt.get(pt),
                Rt = Math.max(Lt.processingStart, pt.startTime),
                At = Math.max(pt.startTime + pt.duration, Rt),
                Gt = Math.min(Lt.processingEnd, At),
                et = Lt.entries.sort(((tt, pt) => tt.processingStart - pt.processingStart)),
                kt = mt(pt.startTime, Gt),
                Tt = ht.p.get(pt.interactionId),
                Ot = {
                  interactionTarget: Ut.get(Tt),
                  interactionType: pt.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: pt.startTime,
                  nextPaintTime: At,
                  processedEventEntries: et,
                  longAnimationFrameEntries: kt,
                  inputDelay: Rt - pt.startTime,
                  processingDuration: Gt - Rt,
                  presentationDelay: At - Gt,
                  loadState: yh(pt.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (tt => {
                const pt = tt.interactionTime,
                  ht = tt.nextPaintTime;
                if (!tt.longAnimationFrameEntries?.length || !pt || !ht) return;
                const Lt = tt.inputDelay,
                  Rt = tt.processingDuration;
                let At, bt, Ut = 0,
                  Gt = 0,
                  et = 0,
                  kt = 0;
                for (const Ot of tt.longAnimationFrameEntries) {
                  Gt = Gt + Ot.startTime + Ot.duration - Ot.styleAndLayoutStart;
                  for (const tt of Ot.scripts) {
                    const ht = tt.startTime + tt.duration;
                    if (ht < pt) continue;
                    const et = ht - Math.max(pt, tt.startTime),
                      mt = tt.duration ? et / tt.duration * tt.forcedStyleAndLayoutDuration : 0;
                    Ut += et - mt, Gt += mt, et > kt && (bt = tt.startTime < pt + Lt ? "input-delay" : tt.startTime >= pt + Lt + Rt ? "presentation-delay" : "processing-duration", At = tt, kt = et)
                  }
                }
                const mt = tt.longAnimationFrameEntries.at(-1),
                  Tt = mt ? mt.startTime + mt.duration : 0;
                Tt >= pt + Lt + Rt && (et = ht - Tt), At && bt && (tt.longestScript = {
                  entry: At,
                  subpart: bt,
                  intersectingDuration: kt
                }), tt.totalScriptDuration = Ut, tt.totalStyleAndLayoutDuration = Gt, tt.totalPaintDuration = et, tt.totalUnattributedDuration = ht - pt - Ut - Gt - et
              })(Ot), Object.assign(tt, {
                attribution: Ot
              })
            })(pt))
          }), pt)
      };
    class ML {
      m;
      u;
      l(tt) {
        this.m?.(tt)
      }
    }
    const CL = [2500, 4e3];
    let jL = 50;
    const lL = [];
    AL(["resource"], (tt => {
      for (const pt of tt) lL.push(pt), lL.length > jL && lL.shift()
    }));
    const XL = [800, 1800],
      sL = tt => {
        document.prerendering ? kL((() => sL(tt))) : "complete" !== document.readyState ? addEventListener("load", (() => sL(tt)), !0) : setTimeout(tt)
      },
      dL = "load_state",
      WL = "time_to_first_byte";
    var uL = class {
        constructor(tt, pt) {
          this.corePushMeasurement = tt, this.webVitalConfig = pt
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var tt;
          ! function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const ht = Hh(pt = Object.assign({}, pt), vh),
              Lt = new WeakMap;
            ht.t = tt => {
                if (tt?.sources?.length) {
                  const ht = rL(tt.sources),
                    Rt = ht?.node;
                  if (Rt) {
                    const tt = pt.generateTarget?.(Rt) ?? wh(Rt);
                    Lt.set(ht, tt)
                  }
                }
              },
              function(tt) {
                let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const ht = LL();
                TL(GL((() => {
                  let Lt, Rt = RL("CLS", 0);
                  const At = Hh(pt, vh),
                    bt = (ht, bt, Ut, Gt, et) => {
                      Rt = RL("CLS", 0, ht, bt, Ut, Gt, et), At.o = 0, Lt = ah(tt, Rt, OL, pt.reportAllChanges)
                    },
                    Ut = function() {
                      let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      At.o > Rt.value && (Rt.value = At.o, Rt.entries = At.i), Lt(tt)
                    },
                    Gt = tt => {
                      Ut(!0), bt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime)
                    },
                    et = tt => {
                      for (const pt of tt) "soft-navigation" !== pt.entryType ? At.l(pt) : Gt(pt);
                      Ut()
                    },
                    kt = ["layout-shift"];
                  bL(pt) && kt.push("soft-navigation");
                  const mt = AL(kt, et);
                  mt && (Lt = ah(tt, Rt, OL, pt.reportAllChanges), ht.onHidden((() => {
                    et(mt.takeRecords()), Lt(!0)
                  })), zh((() => {
                    bt("back-forward-cache", Rt.navigationId, Rt.navigationInteractionId, Rt.navigationURL, ch()), Eh(Lt)
                  })), setTimeout(Lt))
                })))
              }((pt => {
                tt((tt => {
                  let pt = {};
                  if (tt.entries.length) {
                    const ht = tt.entries.reduce(((tt, pt) => tt.value > pt.value ? tt : pt));
                    if (ht?.sources?.length) {
                      const tt = rL(ht.sources);
                      tt && (pt = {
                        largestShiftTarget: Lt.get(tt),
                        largestShiftTime: ht.startTime,
                        largestShiftValue: ht.value,
                        largestShiftSource: tt,
                        largestShiftEntry: ht,
                        loadState: yh(ht.startTime)
                      })
                    }
                  }
                  return Object.assign(tt, {
                    attribution: pt
                  })
                })(pt))
              }), pt)
          }((tt => {
            const {
              loadState: pt,
              largestShiftValue: ht,
              largestShiftTime: Lt,
              largestShiftTarget: Rt
            } = tt.attribution, At = this.buildInitialValues(tt);
            this.addIfPresent(At, "largest_shift_value", ht), this.addIfPresent(At, "largest_shift_time", Lt);
            const bt = this.buildInitialContext(tt);
            this.addIfPresent(bt, dL, pt), this.addIfPresent(bt, "largest_shift_target", Rt), this.pushMeasurement(At, bt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureFCP() {
          var tt;
          ! function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const ht = Hh(pt = Object.assign({}, pt), eL);
            bL(pt) && (ht.u = new Map), TL((pt => {
              tt((tt => {
                let pt = {
                  timeToFirstByte: 0,
                  firstByteToFCP: tt.value,
                  loadState: yh(ch())
                };
                if ("soft-navigation" !== tt.navigationType) {
                  if (tt.entries.length) {
                    const ht = Zh(),
                      Lt = tt.entries.at(-1);
                    if (ht) {
                      const Rt = ht.responseStart,
                        At = ht.activationStart || 0,
                        bt = Math.max(0, Rt - At);
                      pt = {
                        timeToFirstByte: bt,
                        firstByteToFCP: tt.value - bt,
                        loadState: yh(tt.entries[0].startTime),
                        navigationEntry: ht,
                        fcpEntry: Lt
                      }
                    }
                  }
                } else {
                  const Lt = ht.u?.get(tt.navigationId);
                  Lt && (pt = {
                    timeToFirstByte: 0,
                    firstByteToFCP: tt.value,
                    loadState: "complete",
                    navigationEntry: Lt
                  })
                }
                return Object.assign(tt, {
                  attribution: pt
                })
              })(pt))
            }), pt)
          }((tt => {
            const {
              firstByteToFCP: pt,
              timeToFirstByte: ht,
              loadState: Lt
            } = tt.attribution, Rt = this.buildInitialValues(tt);
            this.addIfPresent(Rt, "first_byte_to_fcp", pt), this.addIfPresent(Rt, WL, ht);
            const At = this.buildInitialContext(tt);
            this.addIfPresent(At, dL, Lt), this.pushMeasurement(Rt, At)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureINP() {
          var tt;
          DL((tt => {
            var pt;
            const {
              interactionTime: ht,
              presentationDelay: Lt,
              inputDelay: Rt,
              processingDuration: At,
              nextPaintTime: bt,
              loadState: Ut,
              interactionTarget: Gt,
              interactionType: et,
              totalScriptDuration: kt,
              totalStyleAndLayoutDuration: mt,
              totalPaintDuration: Tt,
              totalUnattributedDuration: Ot,
              longestScript: rt
            } = tt.attribution, ft = this.buildInitialValues(tt);
            this.addIfPresent(ft, "interaction_time", ht), this.addIfPresent(ft, "presentation_delay", Lt), this.addIfPresent(ft, "input_delay", Rt), this.addIfPresent(ft, "processing_duration", At), this.addIfPresent(ft, "next_paint_time", bt), this.addNumberIfDefined(ft, "total_script_duration", kt), this.addNumberIfDefined(ft, "total_style_and_layout_duration", mt), this.addNumberIfDefined(ft, "total_paint_duration", Tt), this.addNumberIfDefined(ft, "total_unattributed_duration", Ot), this.addNumberIfDefined(ft, "longest_script_intersecting_duration", null === rt || void 0 === rt ? void 0 : rt.intersectingDuration);
            const Kt = this.buildInitialContext(tt);
            this.addIfPresent(Kt, dL, Ut), this.addIfPresent(Kt, "interaction_target", Gt), this.addIfPresent(Kt, "interaction_type", et), this.addIfPresent(Kt, "longest_script_subpart", null === rt || void 0 === rt ? void 0 : rt.subpart), this.addIfPresent(Kt, "longest_script_invoker_type", null === rt || void 0 === rt ? void 0 : rt.entry.invokerType), (null === (pt = this.webVitalConfig) || void 0 === pt ? void 0 : pt.trackAttributionSources) && (this.addIfPresent(Kt, "longest_script_invoker", null === rt || void 0 === rt ? void 0 : rt.entry.invoker), this.addIfPresent(Kt, "longest_script_source_url", null === rt || void 0 === rt ? void 0 : rt.entry.sourceURL), this.addIfPresent(Kt, "longest_script_source_function_name", null === rt || void 0 === rt ? void 0 : rt.entry.sourceFunctionName), this.addIfPresent(Kt, "longest_script_source_char_position", void 0 !== (null === rt || void 0 === rt ? void 0 : rt.entry.sourceCharPosition) ? String(rt.entry.sourceCharPosition) : void 0)), this.pushMeasurement(ft, Kt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureLCP() {
          var tt;
          ! function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (pt = Object.assign({}, pt)).resourceBufferSize && (jL = pt.resourceBufferSize);
            const ht = Hh(pt, ML),
              Lt = new WeakMap;
            bL(pt) && (ht.u = new Map), ht.m = tt => {
                const ht = tt.element;
                if (ht) {
                  const Rt = pt.generateTarget?.(ht) ?? wh(ht);
                  Lt.set(tt, Rt)
                } else tt.id && Lt.set(tt, `#${tt.id}`)
              },
              function(tt) {
                let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  ht = !1;
                const Lt = bL(pt);
                kL((() => {
                  let Rt, At = LL(),
                    bt = RL("LCP");
                  const Ut = Hh(pt, ML),
                    Gt = (Lt, Ut, Gt, et, kt) => {
                      bt = RL("LCP", -1, Lt, Ut, Gt, et, kt), Rt = ah(tt, bt, CL, pt.reportAllChanges), ht = !1, "soft-navigation" === Lt && (At = LL(!0))
                    },
                    et = tt => {
                      Ut.u && tt.navigationId && UL(Ut.u, tt), ht || Rt(!0), Gt("soft-navigation", tt.navigationId, tt.interactionId, tt.name, tt.startTime);
                      const pt = tt.getLargestInteractionContentfulPaint?.();
                      pt && kt([pt])
                    },
                    kt = tt => {
                      pt.reportAllChanges || Lt || (tt = tt.slice(-1));
                      for (const pt of tt) {
                        if (!pt) continue;
                        if ("soft-navigation" === pt.entryType) {
                          et(pt);
                          continue
                        }
                        let tt = 0,
                          ht = [],
                          Lt = pt.startTime;
                        if ("largest-contentful-paint" === pt.entryType) tt = Math.max(pt.startTime - Sh(), 0), Ut.l(pt), ht = [pt];
                        else if ("interaction-contentful-paint" === pt.entryType) {
                          const Rt = pt;
                          if (!bt.navigationId) continue;
                          if ("interactionId" in Rt && Rt.interactionId != bt.navigationInteractionId) continue;
                          Lt = Rt.largestContentfulPaint?.renderTime || 0, tt = Math.max(Lt - pt.startTime, 0), Rt.largestContentfulPaint && (Ut.l(Rt.largestContentfulPaint), ht = [Rt.largestContentfulPaint])
                        }
                        Lt < At.firstHiddenTime && (bt.value = tt, bt.entries = ht, Rt())
                      }
                    },
                    mt = ["largest-contentful-paint"];
                  Lt && mt.push("interaction-contentful-paint", "soft-navigation");
                  const Tt = AL(mt, kt);
                  if (Tt) {
                    Rt = ah(tt, bt, CL, pt.reportAllChanges);
                    const At = ["keydown", "click", "visibilitychange"],
                      Ut = tt => {
                        if (tt.isTrusted && !ht) {
                          const tt = bt.id;
                          YL((() => {
                            if (!ht) {
                              if (!Lt) {
                                Tt.disconnect();
                                for (const tt of At) removeEventListener(tt, Ut, {
                                  capture: !0
                                })
                              }
                              tt === bt.id && (ht = !0, Rt(!0))
                            }
                          }))
                        }
                      };
                    for (const tt of At) addEventListener(tt, Ut, {
                      capture: !0
                    });
                    zh((Lt => {
                      Gt("back-forward-cache", bt.navigationId, bt.navigationInteractionId, bt.navigationURL, ch()), Rt = ah(tt, bt, CL, pt.reportAllChanges), Eh((() => {
                        bt.value = performance.now() - Lt.timeStamp, ht = !0, Rt(!0)
                      }))
                    }))
                  }
                }))
              }((pt => {
                tt((tt => {
                  let pt = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: tt.value
                  };
                  if (tt.entries.length) {
                    const Rt = tt.entries.at(-1),
                      At = tt => tt.name === Rt.url && (tt.requestStart || tt.startTime) <= Rt.startTime,
                      bt = Rt.url && (lL.findLast(At) || performance.getEntriesByType("resource").findLast(At));
                    let Ut;
                    pt.target = Lt.get(Rt), pt.lcpEntry = Rt, Rt.url && (pt.url = Rt.url), bt && (pt.lcpResourceEntry = bt);
                    let Gt = 0,
                      et = 0;
                    if ("soft-navigation" !== tt.navigationType ? (Ut = Zh(), Gt = Ut?.activationStart ?? 0, et = Ut?.responseStart ?? 0) : (Gt = tt.navigationStartTime || 0, Ut = ht.u?.get(tt.navigationId)), Ut) {
                      const ht = Math.max(0, et - Gt),
                        Lt = Math.max(ht, bt ? (bt.requestStart || bt.startTime) - Gt : 0),
                        Rt = Math.min(tt.value, Math.max(Lt, bt ? bt.responseEnd - Gt : 0));
                      pt = {
                        ...pt,
                        timeToFirstByte: ht,
                        resourceLoadDelay: Lt - ht,
                        resourceLoadDuration: Rt - Lt,
                        elementRenderDelay: tt.value - Rt,
                        navigationEntry: Ut
                      }
                    }
                  }
                  return Object.assign(tt, {
                    attribution: pt
                  })
                })(pt))
              }), pt)
          }((tt => {
            var pt;
            const {
              elementRenderDelay: ht,
              resourceLoadDelay: Lt,
              resourceLoadDuration: Rt,
              timeToFirstByte: At,
              target: bt,
              url: Ut,
              lcpResourceEntry: Gt
            } = tt.attribution, et = this.buildInitialValues(tt);
            this.addIfPresent(et, "element_render_delay", ht), this.addIfPresent(et, "resource_load_delay", Lt), this.addIfPresent(et, "resource_load_duration", Rt), this.addIfPresent(et, WL, At);
            const kt = this.buildInitialContext(tt);
            this.addIfPresent(kt, "element", bt), (null === (pt = this.webVitalConfig) || void 0 === pt ? void 0 : pt.trackAttributionSources) && (this.addIfPresent(kt, "resource_url", Ut), this.addIfPresent(kt, "resource_delivery_type", null === Gt || void 0 === Gt ? void 0 : Gt.deliveryType), this.addIfPresent(kt, "resource_initiator_type", null === Gt || void 0 === Gt ? void 0 : Gt.initiatorType)), this.pushMeasurement(et, kt)
          }), {
            reportAllChanges: null === (tt = this.webVitalConfig) || void 0 === tt ? void 0 : tt.reportAllChanges
          })
        }
        measureTTFB() {
          var tt;
          ! function(tt) {
            ! function(tt) {
              let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const ht = bL(pt);
              let Lt = RL("TTFB"),
                Rt = ah(tt, Lt, XL, pt.reportAllChanges);
              sL((() => {
                const At = Zh();
                if (At) {
                  const bt = At.responseStart;
                  Lt.value = Math.max(bt - Sh(), 0), Lt.entries = [At], Rt(!0), zh((() => {
                    Lt = RL("TTFB", 0, "back-forward-cache", Lt.navigationId, Lt.navigationInteractionId, Lt.navigationURL, ch()), Rt = ah(tt, Lt, XL, pt.reportAllChanges), Rt(!0)
                  })), ht && AL(["soft-navigation"], (ht => {
                    ht.forEach((ht => {
                      ht.navigationId && (Lt = RL("TTFB", 0, "soft-navigation", ht.navigationId, ht.interactionId, ht.name, ht.startTime), Lt.entries = [ht], Rt = ah(tt, Lt, XL, pt.reportAllChanges), Rt(!0))
                    }))
                  }), pt)
                }
              }))
            }((pt => {
              tt((tt => {
                const pt = tt.entries[0];
                let ht = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: pt
                };
                if (tt.entries.length && pt instanceof PerformanceNavigationTiming) {
                  const Lt = pt.activationStart || 0,
                    Rt = Math.max((pt.workerStart || pt.fetchStart || 0) - Lt, 0),
                    At = Math.max(pt.domainLookupStart - Lt, 0),
                    bt = Math.max(pt.connectStart - Lt, 0),
                    Ut = Math.max(pt.connectEnd - Lt, 0);
                  ht = {
                    waitingDuration: Rt,
                    cacheDuration: At - Rt,
                    dnsDuration: bt - At,
                    connectionDuration: Ut - bt,
                    requestDuration: tt.value - Ut,
                    navigationEntry: pt
                  }
                }
                return Object.assign(tt, {
                  attribution: ht
                })
              })(pt))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((tt => {
            const {
              dnsDuration: pt,
              connectionDuration: ht,
              requestDuration: Lt,
              waitingDuration: Rt,
              cacheDuration: At
            } = tt.attribution, bt = this.buildInitialValues(tt);
            this.addIfPresent(bt, "dns_duration", pt), this.addIfPresent(bt, "connection_duration", ht), this.addIfPresent(bt, "request_duration", Lt), this.addIfPresent(bt, "waiting_duration", Rt), this.addIfPresent(bt, "cache_duration", At);
            const Ut = this.buildInitialContext(tt);
            this.pushMeasurement(bt, Ut)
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
          var pt;
          const ht = null !== (pt = pp("com.grafana.faro.lastNavigationId", St)) && void 0 !== pt ? pt : Fh;
          return {
            id: tt.id,
            rating: tt.rating,
            navigation_type: tt.navigationType,
            navigation_entry_id: ht
          }
        }
        pushMeasurement(tt, pt) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: tt
          }, {
            context: pt
          })
        }
        addIfPresent(tt, pt, ht) {
          ht && (tt[pt] = ht)
        }
        addNumberIfDefined(tt, pt, ht) {
          void 0 !== ht && (tt[pt] = ht)
        }
      },
      PL = class extends Lh {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = Rh
        }
        initialize() {
          this.logDebug("Initializing"), new uL(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const gL = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function FL() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const pt of tt)
        if ("traceparent" === pt.name) {
          if (!gL.test(pt.description)) continue;
          const [, tt, ht] = pt.description.split("-");
          if (null != tt && null != ht) return {
            traceId: tt,
            spanId: ht
          };
          break
        }
    }

    function nL(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: ht,
        monoNow: Lt
      } = pt;
      return Math.min(ht, ht - (Lt - tt))
    }

    function vL(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [ht, Lt] of Object.entries(pt)) {
        const pt = tt[ht];
        return null != pt && (Xt(Lt) ? Lt.includes(pt) : pt === Lt)
      }
      return !0
    }

    function ZL(tt) {
      const {
        connectEnd: pt,
        connectStart: ht,
        decodedBodySize: Lt,
        domainLookupEnd: Rt,
        domainLookupStart: At,
        duration: bt,
        encodedBodySize: Ut,
        fetchStart: Gt,
        initiatorType: et,
        name: kt,
        nextHopProtocol: mt,
        redirectEnd: Tt,
        redirectStart: Ot,
        renderBlockingStatus: rt,
        requestStart: ft,
        responseEnd: Kt,
        responseStart: it,
        responseStatus: qt,
        secureConnectionStart: ot,
        transferSize: It,
        workerStart: Qt
      } = tt;
      return {
        name: kt,
        httpHost: NL(kt),
        duration: wL(bt),
        tcpHandshakeTime: wL(pt - ht),
        dnsLookupTime: wL(Rt - At),
        tlsNegotiationTime: wL(pt - ot),
        responseStatus: wL(qt),
        redirectTime: wL(Tt - Ot),
        requestTime: wL(it - ft),
        responseTime: wL(Kt - it),
        fetchTime: wL(Kt - Gt),
        serviceWorkerTime: wL(Qt > 0 ? Gt - Qt : 0),
        decodedBodySize: wL(Lt),
        encodedBodySize: wL(Ut),
        cacheHitStatus: function() {
          let tt = "fullLoad";
          0 === It ? Lt > 0 && (tt = "cache") : null != qt ? 304 === qt && (tt = "conditionalFetch") : Ut > 0 && It < Ut && (tt = "conditionalFetch");
          return tt
        }(),
        renderBlockingStatus: wL(rt),
        protocol: mt,
        initiatorType: et,
        visibilityState: document.visibilityState,
        ttfb: wL(it - ft),
        transferSize: wL(It)
      }
    }

    function yL(tt) {
      const {
        activationStart: pt,
        domComplete: ht,
        domContentLoadedEventEnd: Lt,
        domContentLoadedEventStart: Rt,
        domInteractive: At,
        fetchStart: bt,
        loadEventEnd: Ut,
        loadEventStart: Gt,
        responseStart: et,
        type: kt
      } = tt, mt = function() {
        var tt;
        return null != (null === (tt = performance.timing) || void 0 === tt ? void 0 : tt.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return mp(mp({}, ZL(tt)), {}, {
        pageLoadTime: wL(ht - bt),
        documentParsingTime: wL(mt ? At - mt : null),
        domProcessingTime: wL(ht - At),
        domContentLoadHandlerTime: wL(Lt - Rt),
        onLoadTime: wL(Ut - Gt),
        ttfb: wL(Math.max(et - (null !== pt && void 0 !== pt ? pt : 0), 0)),
        type: kt
      })
    }

    function NL(tt) {
      try {
        return new URL(tt).host || Fh
      } catch (pt) {
        return Fh
      }
    }

    function wL(tt) {
      return null == tt ? Fh : "number" === typeof tt ? Math.round(tt > 0 ? tt : 0).toString() : tt.toString()
    }
    const xL = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function HL(tt, pt, ht, Lt, Rt, At, bt) {
      try {
        var Ut = tt[At](bt),
          Gt = Ut.value
      } catch (tt) {
        return void ht(tt)
      }
      Ut.done ? pt(Gt) : Promise.resolve(Gt).then(Lt, Rt)
    }

    function VL(tt) {
      return function() {
        var pt = this,
          ht = arguments;
        return new Promise((function(Lt, Rt) {
          var At = tt.apply(pt, ht);

          function bt(tt) {
            HL(At, Lt, Rt, bt, Ut, "next", tt)
          }

          function Ut(tt) {
            HL(At, Lt, Rt, bt, Ut, "throw", tt)
          }
          bt(void 0)
        }))
      }
    }
    const cL = new Ih;
    var zL = class extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = Rh
      }
      initialize() {
        var tt = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let pt = !1;
        const ht = () => {
          ! function(tt) {
            if ("complete" === document.readyState) tt();
            else {
              const pt = () => {
                "complete" === document.readyState && (tt(), document.removeEventListener("readystatechange", pt))
              };
              document.addEventListener("readystatechange", pt)
            }
          }(VL((function*() {
            if (pt) return;
            const ht = tt.api.pushEvent,
              {
                faroNavigationId: Lt
              } = yield function(tt) {
                let pt;
                const ht = new Promise((tt => {
                  pt = tt
                }));
                return new PerformanceObserver((ht => {
                  var Lt;
                  const [Rt] = ht.getEntries();
                  if (null == Rt || zt(Rt.name)) return;
                  const At = Rt.toJSON();
                  let bt = FL(null === At || void 0 === At ? void 0 : At.serverTiming);
                  const Ut = null !== (Lt = pp("com.grafana.faro.lastNavigationId", St)) && void 0 !== Lt ? Lt : Fh,
                    Gt = mp(mp({}, yL(At)), {}, {
                      faroNavigationId: qp(),
                      faroPreviousNavigationId: Ut
                    });
                  hp("com.grafana.faro.lastNavigationId", Gt.faroNavigationId, St), tt("faro.performance.navigation", Gt, void 0, {
                    spanContext: bt,
                    timestampOverwriteMs: nL(At.startTime)
                  }), pt(Gt)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), ht
              }(ht);
            pt || null == Lt || function(tt, pt, ht, Lt) {
              const Rt = Lt.trackResources;
              new PerformanceObserver((Lt => {
                const At = Lt.getEntries(),
                  bt = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Ut of At) {
                  if (zt(Ut.name)) continue;
                  null === ht || void 0 === ht || ht.notify({
                    type: "resource"
                  });
                  const Lt = Ut.toJSON();
                  let At = FL(null === Lt || void 0 === Lt ? void 0 : Lt.serverTiming);
                  (null == Rt && vL(Lt, xL) || Rt) && pt("faro.performance.resource", mp(mp({}, ZL(Lt)), {}, {
                    faroNavigationId: tt,
                    faroResourceId: qp()
                  }), void 0, {
                    spanContext: At,
                    timestampOverwriteMs: nL(Lt.startTime, bt)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Lt, ht, cL, tt.config)
          })))
        };
        this.cancelInitialization = () => {
          pt = !0, document.removeEventListener("prerenderingchange", ht)
        }, document.prerendering ? document.addEventListener("prerenderingchange", ht, {
          once: !0
        }) : ht()
      }
      destroy() {
        var tt;
        null === (tt = this.cancelInitialization) || void 0 === tt || tt.call(this), this.cancelInitialization = void 0
      }
    };
    const aL = "data-faro-user-action-name",
      EL = aL.replace(/-name$/, "-timeout"),
      SL = 1e3;

    function JL(tt) {
      return `data-${(tt.startsWith("data-")?tt.slice(5):tt).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function tR(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hp;
      if (void 0 === tt) return pt;
      let Lt = NaN;
      try {
        Lt = "string" === typeof tt && "" === tt.trim() ? NaN : Number(tt)
      } catch (Rt) {}
      return !Number.isFinite(Lt) || Lt <= 0 ? (ht(`initialActivityTimeout must be a finite number greater than zero; using ${pt} ms`), pt) : Lt > 1e3 ? (ht(`initialActivityTimeout cannot exceed ${SL} ms; clamping to the maximum`), SL) : Lt
    }

    function pR(tt, pt, ht) {
      return void 0 !== tt && window.clearTimeout(tt), window.setTimeout((() => {
        pt()
      }), ht)
    }

    function hR(tt) {
      return tt.type === oh
    }
    let LR, RR;

    function AR() {
      return LR || (LR = new Ih), RR || (RR = new MutationObserver(((tt, pt) => {
        LR.notify({
          type: "dom-mutation"
        })
      })), RR.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), LR
    }
    const bR = "fetch",
      UR = "xhr";
    let GR, eR, kR, mR, TR = !1;

    function OR() {
      if (GR) return GR;

      function tt(tt) {
        GR.notify({
          type: qh,
          request: tt
        })
      }

      function pt(tt) {
        GR.notify({
          type: oh,
          request: tt
        })
      }
      return GR = new Ih, TR || (! function(tt) {
        let {
          onRequestEnd: pt,
          onRequestStart: ht
        } = tt;
        kR || (kR = window.fetch);
        window.fetch = function() {
          var tt, Lt;
          const Rt = null !== (tt = Et(arguments[0])) && void 0 !== tt ? tt : "",
            At = zt(Rt),
            bt = (null !== (Lt = arguments[1]) && void 0 !== Lt ? Lt : {}).method,
            Ut = qp();
          return At || ht({
            url: Rt,
            method: bt,
            requestId: Ut,
            apiType: bR
          }), kR.apply(this, arguments).then((tt => (At || pt({
            url: Rt,
            method: bt,
            requestId: Ut,
            apiType: bR
          }), tt))).catch((tt => {
            throw At || pt({
              url: Rt,
              method: bt,
              requestId: Ut,
              apiType: bR
            }), tt
          }))
        }
      }({
        onRequestStart: tt,
        onRequestEnd: pt
      }), function(tt) {
        let {
          onRequestStart: pt,
          onRequestEnd: ht
        } = tt;
        eR || (eR = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const tt = arguments[1],
            Lt = zt(tt),
            Rt = arguments[0],
            At = qp();
          this.addEventListener("loadstart", (function() {
            Lt || pt({
              url: tt,
              method: Rt,
              requestId: At,
              apiType: UR
            })
          })), this.addEventListener("load", (function() {
            Lt || ht({
              url: tt,
              method: Rt,
              requestId: At,
              apiType: UR
            })
          })), this.addEventListener("error", (function() {
            Lt || ht({
              url: tt,
              method: Rt,
              requestId: At,
              apiType: UR
            })
          })), this.addEventListener("abort", (function() {
            Lt || ht({
              url: tt,
              method: Rt,
              requestId: At,
              apiType: UR
            })
          })), eR.apply(this, arguments)
        }
      }({
        onRequestStart: tt,
        onRequestEnd: pt
      }), TR = !0), GR
    }
    let rR, fR = !1;
    let KR = function(tt) {
      return tt[tt.Started = 0] = "Started", tt[tt.Halted = 1] = "Halted", tt[tt.Cancelled = 2] = "Cancelled", tt[tt.Ended = 3] = "Ended", tt
    }({});
    var iR = class {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = tt, this.logDebug = pt, this.initialActivityTimeout = ht, this.http = OR(), this.dom = AR(), this.perf = (mR || (mR = new Ih), fR || (rR = cL.subscribe((tt => {
          "resource" === tt.type && mR.notify({
            type: "resource-entry"
          })
        })), fR = !0), mR), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Ih).merge(this.http, this.dom, this.perf).takeWhile((() => [KR.Started, KR.Halted].includes(this.userAction.getState()))).filter((tt => !!(this.userAction.getState() !== KR.Halted || hR(tt) && this.runningRequests.has(tt.request.requestId)))).subscribe((tt => {
          (function(tt) {
            return tt.type === qh
          })(tt) && this.runningRequests.set(tt.request.requestId, tt.request), hR(tt) && this.runningRequests.delete(tt.request.requestId), hR(tt) ? this.userAction.getState() === KR.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((tt => [KR.Ended, KR.Cancelled].includes(tt))).first().subscribe((() => this.cleanup())), this.startupTid = pR(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === KR.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === KR.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = pR(this.haltTid, (() => {
          this.userAction.getState() === KR.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var tt, pt;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (tt = this.allMonitorsSub) || void 0 === tt || tt.unsubscribe(), null === (pt = this.stateSub) || void 0 === pt || pt.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(tt) {
        void 0 !== tt && window.clearTimeout(tt)
      }
    };

    function qR(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hp;
      var ht;
      const {
        api: Lt,
        config: Rt,
        internalLogger: At
      } = tt, bt = tR(null === (ht = Rt.userActionsInstrumentation) || void 0 === ht ? void 0 : ht.initialActivityTimeout, 100, pt);
      return {
        processUserEvent: function(tt) {
          var pt, ht;
          const At = null !== (pt = null === (ht = Rt.userActionsInstrumentation) || void 0 === ht ? void 0 : ht.dataAttributeName) && void 0 !== pt ? pt : aL,
            bt = tt.target;
          if (!(bt instanceof Element)) return;
          const Ut = function(tt, pt) {
              let ht = tt;
              for (; ht;) {
                if (ht.hasAttribute(pt)) return ht;
                ht = ht.parentElement
              }
              return null
            }(bt, JL(At)),
            Gt = function(tt, pt) {
              if (!tt) return;
              const ht = function(tt) {
                  return JL(tt).slice(5).replace(/-(.)/g, ((tt, pt) => pt.toUpperCase()))
                }(pt),
                Lt = tt.dataset;
              for (const Rt in Lt)
                if (Rt === ht) return Lt[Rt]
            }(Ut, At);
          if (!Ut || !Gt) return;
          const et = function(tt, pt) {
            const ht = tt.getAttribute(function(tt) {
              const pt = JL(tt);
              return pt.endsWith("-name") ? `${pt.slice(0,-5)}-timeout` : `${pt}-timeout`
            }(pt));
            return null === ht ? void 0 : Number(ht)
          }(Ut, At);
          Lt.startUserAction(Gt, {}, {
            triggerName: tt.type,
            initialActivityTimeout: et
          })
        },
        processUserActionStarted: function(tt, ht) {
          const Lt = tt,
            Rt = tR(ht, bt, pt);
          new iR(Lt, At.debug, Rt).attach()
        }
      }
    }
    const oR = "user_action_start",
      IR = {
        Normal: "normal",
        Critical: "critical"
      };
    var QR = class {
        constructor() {
          this.buffer = []
        }
        addItem(tt) {
          this.buffer.push(tt)
        }
        flushBuffer(tt) {
          if (lt(tt))
            for (const pt of this.buffer) tt(pt);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      YR = class extends Ih {
        constructor(tt) {
          let {
            name: pt,
            parentId: ht,
            trigger: Lt,
            transports: Rt,
            attributes: At,
            trackUserActionsExcludeItem: bt,
            importance: Ut = IR.Normal,
            pushEvent: Gt
          } = tt;
          super(), this.name = pt, this.attributes = At, this.id = qp(), this.trigger = Lt, this.parentId = null !== ht && void 0 !== ht ? ht : this.id, this.trackUserActionsExcludeItem = bt, this.importance = Ut, this._pushEvent = Gt, this._itemBuffer = new QR, this._transports = Rt, this._state = 0, this._start()
        }
        addItem(tt) {
          return 0 === this._state && (this._itemBuffer.addItem(tt), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Op(), this._startTimeMono = rp())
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
          const tt = Op(),
            pt = rp() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((tt => {
            if (function(tt, pt) {
                return (null === pt || void 0 === pt ? void 0 : pt(tt)) || "measurement" === tt.type && "web-vitals" === tt.payload.type
              }(tt, this.trackUserActionsExcludeItem)) return void this._transports.execute(tt);
            const pt = th(th({}, tt), {}, {
              payload: th(th({}, tt.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(pt)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", th({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: tt.toString(),
            userActionDuration: pt.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, np(this.attributes)), void 0, {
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
    const BR = new Ih;

    function DR(tt, pt) {
      return !!tt && (0 === (null === tt || void 0 === tt ? void 0 : tt.getState()) && (tt.addItem(pt), !0))
    }
    var MR = class extends Lh {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = Rh
        }
        initialize() {
          const {
            processUserEvent: tt,
            processUserActionStarted: pt
          } = qR(ft, (tt => this.logWarn(tt)));
          this._processUserEvent = tt, this._processKeydown = pt => {
            [" ", "Enter"].includes(pt.key) && tt(pt)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = BR.subscribe((tt => {
            let {
              type: ht,
              userAction: Lt,
              initialActivityTimeout: Rt
            } = tt;
            "user_action_start" === ht && pt(Lt, Rt)
          }))
        }
        destroy() {
          var tt;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (tt = this._userActionSub) || void 0 === tt || tt.unsubscribe()
        }
      },
      CR = class extends Lh {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = Rh, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(tt) {
          const pt = {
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
          this.api.pushEvent("securitypolicyviolation", np(pt))
        }
      };
    var jR = class extends Ih {
      constructor(tt, pt) {
        var ht, Lt, Rt, At;
        super(), this._tracking = !1, this.eventsObservable = tt, this._options = {
          inactivityMs: null !== (ht = null === pt || void 0 === pt ? void 0 : pt.inactivityMs) && void 0 !== ht ? ht : 100,
          drainTimeoutMs: null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.drainTimeoutMs) && void 0 !== Lt ? Lt : 1e4,
          isOperationStart: null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.isOperationStart) && void 0 !== Rt ? Rt : () => {},
          isOperationEnd: null !== (At = null === pt || void 0 === pt ? void 0 : pt.isOperationEnd) && void 0 !== At ? At : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((tt => {
          var pt;
          this._lastEventTime = rp(), null === (pt = this._currentEvents) || void 0 === pt || pt.push(tt);
          const ht = this._options.isOperationStart(tt);
          var Lt;
          ht && (null === (Lt = this._activeOperations) || void 0 === Lt || Lt.set(ht, !0));
          const Rt = this._options.isOperationEnd(tt);
          var At;
          Rt && (null === (At = this._activeOperations) || void 0 === At || At.delete(Rt));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = rp(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let tt;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), tt = this.hasActiveOperations() ? rp() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: tt
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = lR(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = lR(this._drainTid, (() => {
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

    function lR(tt, pt, ht) {
      return tt && clearTimeout(tt), tt = setTimeout((() => {
        pt()
      }), ht)
    }
    let XR;
    const sR = new Set,
      dR = new Map;
    let WR, uR, PR, gR, FR, nR, vR, ZR, yR = !1;
    var NR = class extends Lh {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = Rh
      }
      initialize() {
        const tt = OR(),
          pt = AR(),
          ht = function() {
            function tt(tt, pt) {
              const ht = null !== pt && void 0 !== pt ? pt : location.href;
              ht !== uR && (WR.notify({
                type: "url-change",
                from: uR,
                to: ht,
                trigger: tt
              }), uR = ht)
            }
            if (WR || (WR = new Ih, uR = location.href), !yR)
              if ("navigation" in window && "NavigateEvent" in window) {
                vR = pt => {
                  try {
                    const ht = null === pt || void 0 === pt ? void 0 : pt.destination;
                    (null === ht || void 0 === ht ? void 0 : ht.sameDocument) && "string" === typeof ht.url && tt("navigate", ht.url)
                  } catch (ht) {}
                }, window.navigation.addEventListener("navigate", vR);
                const pt = window.NavigateEvent;
                pt && pt.prototype && "function" === typeof pt.prototype.intercept && (ZR || (ZR = pt.prototype.intercept), pt.prototype.intercept = function(pt) {
                  try {
                    const pt = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      ht = null === this || void 0 === this ? void 0 : this.destination;
                    pt && ht && !1 === ht.sameDocument && "string" === typeof ht.url && tt("navigate-intercept", ht.url)
                  } catch (ht) {}
                  return ZR.call(this, pt)
                }), yR = !0
              } else PR || (PR = window.history.pushState), window.history.pushState = function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                const Rt = PR.apply(window.history, ht);
                return tt("pushState"), Rt
              }, gR || (gR = window.history.replaceState), window.history.replaceState = function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                const Rt = gR.apply(window.history, ht);
                return tt("replaceState"), Rt
              }, FR = () => tt("popstate"), nR = () => tt("hashchange"), window.addEventListener("popstate", FR), window.addEventListener("hashchange", nR), yR = !0;
            return WR
          }(),
          Lt = (Rt = ["pointerdown", "keydown"], XR || (XR = new Ih), Rt.forEach((tt => {
            if (!sR.has(tt)) {
              const pt = () => {
                XR.notify({
                  type: "interaction",
                  name: tt
                })
              };
              window.addEventListener(tt, pt), sR.add(tt), dR.set(tt, pt)
            }
          })), XR);
        var Rt;
        const At = new jR((new Ih).merge(tt, pt, ht), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: tt => function(tt) {
            return tt.type === qh
          }(tt) ? tt.request.requestId : void 0,
          isOperationEnd: tt => function(tt) {
            return tt.type === oh
          }(tt) ? tt.request.requestId : void 0
        });
        At.filter((tt => "tracking-ended" === tt.message)).subscribe((tt => {
          var pt, ht;
          if ((null === (pt = tt.events) || void 0 === pt ? void 0 : pt.some((tt => "url-change" === tt.type))) && (null === (ht = tt.events) || void 0 === ht ? void 0 : ht.some((tt => "dom-mutation" === tt.type)))) {
            var Lt;
            const pt = null === (Lt = tt.events) || void 0 === Lt ? void 0 : Lt.find((tt => "url-change" === tt.type));
            ft.api.pushEvent("faro.navigation", {
              fromUrl: null === pt || void 0 === pt ? void 0 : pt.from,
              toUrl: null === pt || void 0 === pt ? void 0 : pt.to,
              sameDocument: String(!0),
              duration: tt.duration
            })
          }
        })), Lt.subscribe((() => {
          At.startTracking()
        }))
      }
    };

    function wR() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const pt = [new MR, new gh, new PL, new Ah, new nh, new NR];
      return !1 !== tt.enablePerformanceInstrumentation && pt.unshift(new zL), !1 !== tt.enableContentSecurityPolicyInstrumentation && pt.push(new CR), !1 !== tt.captureConsole && pt.push(new uh), pt
    }
    var xR = ht(9048);
    let HR, VR;

    function cR() {
      const tt = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return HR === tt && VR || (VR = new xR.UAParser(tt).getResult(), HR = tt), VR
    }
    const zR = () => {
        const {
          browser: tt,
          os: pt,
          ua: ht
        } = cR(), {
          name: Lt,
          version: Rt
        } = tt, {
          name: At,
          version: bt
        } = pt, Ut = navigator.language, Gt = ht.includes("Mobi"), et = function() {
          if (!Lt || !Rt) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Lt && void 0 !== Lt ? Lt : Fh,
            version: null !== Rt && void 0 !== Rt ? Rt : Fh,
            os: `${null!==At&&void 0!==At?At:Fh} ${null!==bt&&void 0!==bt?bt:Fh}`,
            userAgent: null !== ht && void 0 !== ht ? ht : Fh,
            language: null !== Ut && void 0 !== Ut ? Ut : Fh,
            mobile: Gt,
            brands: null !== et && void 0 !== et ? et : Fh,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      aR = () => {
        const {
          name: tt,
          version: pt
        } = cR().os;
        if (!tt && !pt) return {};
        const ht = {};
        return tt && (ht.name = tt), pt && (ht.version = pt), {
          os: ht
        }
      };

    function ER(tt) {
      var pt, ht, Lt;
      return {
        id: null !== (pt = null === (ht = ft.config) || void 0 === ht || null === (ht = ht.sessionTracking) || void 0 === ht || null === (Lt = ht.generateSessionId) || void 0 === Lt ? void 0 : Lt.call(ht)) && void 0 !== pt ? pt : qp(),
        attributes: tt
      }
    }
    const SR = () => ({
      sdk: {
        name: "faro-web",
        version: Rh
      }
    });
    var JR = class extends hh {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let tA = function(tt) {
      return tt.EXCEPTION = "exception", tt.LOG = "log", tt.MEASUREMENT = "measurement", tt.TRACE = "trace", tt.EVENT = "event", tt
    }({});
    const pA = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function hA(tt, pt) {
      var ht, Lt;
      if (void 0 === pt) return tt;
      if (void 0 === tt) return {
        resourceSpans: pt
      };
      const Rt = null === (ht = tt.resourceSpans) || void 0 === ht ? void 0 : ht[0];
      if (void 0 === Rt) return tt;
      const At = (null === Rt || void 0 === Rt ? void 0 : Rt.scopeSpans) || [],
        bt = (null === pt || void 0 === pt || null === (Lt = pt[0]) || void 0 === Lt ? void 0 : Lt.scopeSpans) || [];
      return th(th({}, tt), {}, {
        resourceSpans: [th(th({}, Rt), {}, {
          scopeSpans: [...At, ...bt]
        })]
      })
    }

    function LA(tt) {
      let pt = {
        meta: {}
      };
      return void 0 !== tt[0] && (pt.meta = tt[0].meta), tt.forEach((tt => {
        switch (tt.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const ht = pA[tt.type],
              Lt = pt[ht];
            pt = th(th({}, pt), {}, {
              [ht]: void 0 === Lt ? [tt.payload] : [...Lt, tt.payload]
            });
            break
          }
          case "trace":
            pt = th(th({}, pt), {}, {
              traces: hA(pt.traces, tt.payload.resourceSpans)
            })
        }
      })), pt
    }
    var RA = class extends JR {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-console", this.version = Rh
      }
      send(tt) {
        var pt;
        return this.unpatchedConsole[null !== (pt = this.options.level) && void 0 !== pt ? pt : Qh.DEBUG]("New event", LA([tt]))
      }
    };
    const AA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      bA = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      UA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      GA = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      eA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      kA = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function mA(tt) {
      let {
        weekday: pt,
        day: ht,
        month: Lt,
        year: Rt,
        hour: At,
        minute: bt,
        second: Ut
      } = tt;
      if (Rt < 1900 || ht < 1 || At > 23 || bt > 59 || Ut > 60) return;
      const Gt = 60 === Ut,
        et = new Date(0);
      return et.setUTCFullYear(Rt, Lt, ht), et.setUTCHours(At, bt, Gt ? 59 : Ut, 0), et.getUTCDay() === pt && et.getUTCDate() === ht && et.getUTCMonth() === Lt && et.getUTCFullYear() === Rt && et.getUTCHours() === At && et.getUTCMinutes() === bt && et.getUTCSeconds() === (Gt ? 59 : Ut) ? et.getTime() + (Gt ? 1e3 : 0) : void 0
    }
    var TA = class {
      constructor(tt) {
        this.options = tt, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var tt = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const pt = this.sequence++;
        let ht = !1;
        return {
          deliver: function() {
            var ht = VL((function*(ht) {
              const Lt = tt.options.getNow();
              let Rt, At = 0;
              for (;;) {
                var bt, Ut, Gt;
                const et = tt.options.retry.maxAttempts - At,
                  kt = yield tt.runAttempt((() => ht(et, tt.unloading)), At > 0);
                if (At += kt.attemptsMade, "success" === kt.kind) return {
                  kind: "success",
                  attempts: At,
                  elapsedTimeMs: tt.options.getNow() - Lt
                };
                if (Rt = kt.failure, "terminal" === kt.kind || tt.unloading) return {
                  kind: "terminal",
                  attempts: At,
                  elapsedTimeMs: tt.options.getNow() - Lt,
                  failure: Rt
                };
                if (At >= tt.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: At,
                  elapsedTimeMs: tt.options.getNow() - Lt,
                  failure: Rt,
                  reason: "retries-exhausted"
                };
                if (null != kt.retryAfterMs && kt.retryAfterMs > tt.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: At,
                  elapsedTimeMs: tt.options.getNow() - Lt,
                  failure: Rt,
                  reason: "retry-after-too-long"
                };
                const mt = Math.min(null !== (bt = kt.retryAfterMs) && void 0 !== bt ? bt : tt.options.retry.initialBackoffMs * Math.pow(tt.options.retry.backoffMultiplier, At - 1), tt.options.retry.maxBackoffMs);
                if (null === (Ut = (Gt = tt.options).onRetry) || void 0 === Ut || Ut.call(Gt, mt, At + 1), yield tt.waitForTurn(pt, mt)) {
                  const pt = tt.options.retry.maxAttempts - At,
                    Rt = yield tt.runAttempt((() => ht(pt, !0)));
                  return At += Rt.attemptsMade, {
                    kind: "success" === Rt.kind ? "success" : "terminal",
                    attempts: At,
                    elapsedTimeMs: tt.options.getNow() - Lt,
                    failure: "success" === Rt.kind ? void 0 : Rt.failure
                  }
                }
              }
            }));
            return function(tt) {
              return ht.apply(this, arguments)
            }
          }(),
          release: () => {
            ht || (ht = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const tt = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const pt of tt) pt.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((ht, Lt) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const pt = () => {
                this.inProgress--, this.runNextAttempt()
              };
              tt().then((tt => {
                pt(), ht(tt)
              }), (tt => {
                pt(), Lt(tt)
              }))
            },
            isRedelivery: pt
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const tt = this.options.getNow(),
            pt = this.attemptQueue.findIndex((pt => {
              let {
                isRedelivery: ht
              } = pt;
              return this.unloading || !ht || tt >= this.nextSendAt
            }));
          if (pt < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - tt)));
          const [ht] = this.attemptQueue.splice(pt, 1);
          ht.isRedelivery && !this.unloading && (this.nextSendAt = tt + 1), ht.run()
        }
      }
      waitForTurn(tt, pt) {
        const ht = Math.min(pt * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((pt => {
          this.waiting.push({
            sequence: tt,
            readyAt: this.options.getNow() + ht,
            resolve: pt
          }), this.waiting.sort(((tt, pt) => tt.readyAt === pt.readyAt ? tt.sequence - pt.sequence : tt.readyAt - pt.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const tt = this.waiting[0],
          pt = tt.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const pt = this.waiting.indexOf(tt);
          pt >= 0 && this.waiting.splice(pt, 1), tt.resolve(!1), this.scheduleNext()
        }), Math.max(0, pt - this.options.getNow()))
      }
    };

    function OA(tt, pt) {
      if (null == tt) return {};
      var ht, Lt, Rt = function(tt, pt) {
        if (null == tt) return {};
        var ht = {};
        for (var Lt in tt)
          if ({}.hasOwnProperty.call(tt, Lt)) {
            if (pt.includes(Lt)) continue;
            ht[Lt] = tt[Lt]
          } return ht
      }(tt, pt);
      if (Object.getOwnPropertySymbols) {
        var At = Object.getOwnPropertySymbols(tt);
        for (Lt = 0; Lt < At.length; Lt++) ht = At[Lt], pt.includes(ht) || {}.propertyIsEnumerable.call(tt, ht) && (Rt[ht] = tt[ht])
      }
      return Rt
    }

    function rA(tt) {
      const {
        size: pt,
        concurrency: ht
      } = tt, Lt = [];
      let Rt = 0;
      const At = () => {
        if (Rt < ht && Lt.length) {
          const {
            producer: tt,
            resolve: pt,
            reject: ht
          } = Lt.shift();
          Rt++, tt().then((tt => {
            Rt--, At(), pt(tt)
          }), (tt => {
            Rt--, At(), ht(tt)
          }))
        }
      };
      return {
        add: tt => {
          if (Lt.length + Rt >= pt) throw new Error("Task buffer full");
          return new Promise(((pt, ht) => {
            Lt.push({
              producer: tt,
              resolve: pt,
              reject: ht
            }), At()
          }))
        }
      }
    }
    const fA = ["headers"],
      KA = ["keepalive", "signal"],
      iA = new Set([408, 425, 429, 500, 502, 503, 504]),
      qA = new Set([429, 503]);
    let oA = 0,
      IA = 0;
    var QA = class extends Error {};
    var YA = class extends JR {
      constructor(tt) {
        var pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it;
        super(), this.options = tt, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = Rh, this.pendingCustomSends = 0, this.getNow = null !== (pt = tt.getNow) && void 0 !== pt ? pt : Date.now, this.requestTimeoutMs = null !== (ht = tt.requestTimeoutMs) && void 0 !== ht ? ht : 1e4, this.compressionEnabled = null !== (Lt = tt.requestCompression) && void 0 !== Lt && Lt && "undefined" !== typeof CompressionStream, tt.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new TA({
          bufferSize: null !== (Rt = tt.bufferSize) && void 0 !== Rt ? Rt : 30,
          concurrency: null !== (At = tt.concurrency) && void 0 !== At ? At : 5,
          retry: {
            maxAttempts: null !== (bt = null === (Ut = tt.retry) || void 0 === Ut ? void 0 : Ut.maxAttempts) && void 0 !== bt ? bt : 3,
            initialBackoffMs: null !== (Gt = null !== (et = null === (kt = tt.retry) || void 0 === kt ? void 0 : kt.initialBackoffMs) && void 0 !== et ? et : tt.defaultRateLimitBackoffMs) && void 0 !== Gt ? Gt : 1e3,
            maxBackoffMs: null !== (mt = null === (Tt = tt.retry) || void 0 === Tt ? void 0 : Tt.maxBackoffMs) && void 0 !== mt ? mt : 3e4,
            backoffMultiplier: null !== (Ot = null === (rt = tt.retry) || void 0 === rt ? void 0 : rt.backoffMultiplier) && void 0 !== Ot ? Ot : 2
          },
          getNow: this.getNow,
          getRandom: null !== (ft = tt.getRandom) && void 0 !== ft ? ft : Math.random,
          onRetry: (tt, pt) => {
            this.logDebug(`Retrying failed request after ${tt}ms. Attempt ${pt}.`)
          }
        }), this.customPromiseBuffer = rA({
          size: null !== (Kt = tt.bufferSize) && void 0 !== Kt ? Kt : 30,
          concurrency: null !== (it = tt.concurrency) && void 0 !== it ? it : 5
        }), this.defaultPromiseBuffer = {
          add: tt => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(tt);
            const pt = this.deliveryQueue.reserve();
            if (!pt) throw new Error("Task buffer full");
            return this.runBufferedTask(pt, tt)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (tt => {
          tt.persisted && this.deliveryQueue.resume()
        })))
      }
      send(tt) {
        var pt = this;
        return VL((function*() {
          const ht = pt.promiseBuffer;
          if (ht !== pt.defaultPromiseBuffer || ht.add !== pt.defaultBufferAdd) {
            pt.pendingCustomSends++;
            try {
              yield ht.add((() => pt.deliver(tt)))
            } catch (Lt) {
              pt.logError("Permanent delivery failure", {
                error: Lt,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              pt.pendingCustomSends--
            }
          } else yield pt.deliver(tt)
        }))()
      }
      runBufferedTask(tt, pt) {
        return VL((function*() {
          let ht;
          try {
            return yield tt.deliver(VL((function*() {
              return ht = yield pt(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), ht
          } finally {
            tt.release()
          }
        }))()
      }
      deliver(tt) {
        var pt = this;
        return VL((function*() {
          const ht = pt.deliveryQueue.reserve();
          if (ht) try {
            const Lt = yield pt.prepareRequest(tt), Rt = yield ht.deliver(((tt, ht) => pt.performAttempt(Lt, tt, ht)));
            "terminal" === Rt.kind && pt.logError("retries-exhausted" === Rt.reason ? "Delivery retries exhausted" : "Permanent delivery failure", mp(mp({}, Rt.failure), {}, {
              reason: Rt.reason,
              attempts: Rt.attempts,
              elapsedTimeMs: Rt.elapsedTimeMs
            }))
          } catch (Lt) {
            pt.logError("Permanent delivery failure", {
              error: Lt,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            ht.release()
          } else pt.logError("Permanent delivery failure", {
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
        var pt = this;
        return VL((function*() {
          var ht, Lt;
          const Rt = LA(tt),
            At = null === (ht = Rt.meta.session) || void 0 === ht ? void 0 : ht.id,
            bt = JSON.stringify(Rt),
            Ut = null !== (Lt = pt.options.requestOptions) && void 0 !== Lt ? Lt : {},
            {
              headers: Gt = {}
            } = Ut,
            et = OA(Ut, fA),
            {
              keepalive: kt,
              signal: mt
            } = et,
            Tt = OA(et, KA),
            Ot = {};
          for (const [tt, pt] of Object.entries(Gt)) Ot[tt] = "function" === typeof pt ? yield pt(): pt;
          let rt = bt,
            ft = function(tt) {
              return "undefined" === typeof TextEncoder ? tt.length : (new TextEncoder).encode(tt).byteLength
            }(bt);
          const Kt = {};
          return pt.compressionEnabled && (rt = yield pt.compress(bt), ft = rt.size, Kt["Content-Encoding"] = "gzip"), {
            bodySize: ft,
            sessionId: At,
            requestInit: mp({
              method: "POST",
              headers: mp(mp(mp(mp(mp({
                "Content-Type": "application/json"
              }, Kt), Ot), pt.options.apiKey ? {
                "x-api-key": pt.options.apiKey
              } : {}), At ? {
                "x-faro-session-id": At
              } : {}), {}, {
                "Idempotency-Key": qp(20)
              }),
              body: rt
            }, Tt)
          }
        }))()
      }
      performAttempt(tt, pt, ht) {
        var Lt = this;
        return VL((function*() {
          var Rt;
          const At = null === (Rt = Lt.options.requestOptions) || void 0 === Rt ? void 0 : Rt.signal;
          if (null === At || void 0 === At ? void 0 : At.aborted) return {
            kind: "terminal",
            failure: {
              error: At.reason
            },
            attemptsMade: 0
          };
          let bt = 0;
          try {
            var Ut;
            const Rt = yield Lt.fetchWithKeepaliveFallback(tt.requestInit, tt.bodySize, !!ht || (null === (Ut = Lt.options.requestOptions) || void 0 === Ut ? void 0 : Ut.keepalive), pt, (() => bt++));
            if (Lt.handleResponse(Rt, tt.sessionId), Rt.status >= 200 && Rt.status < 300) return {
              kind: "success",
              attemptsMade: bt
            };
            const At = {
              status: Rt.status
            };
            return !iA.has(Rt.status) || ht ? {
              kind: "terminal",
              failure: At,
              attemptsMade: bt
            } : {
              kind: "retry",
              failure: At,
              attemptsMade: bt,
              retryAfterMs: qA.has(Rt.status) ? Lt.getRetryAfterDelayMs(Rt) : void 0
            }
          } catch (Gt) {
            const tt = {
              error: Gt
            };
            return (null === At || void 0 === At ? void 0 : At.aborted) || !Lt.isFetchNetworkError(Gt) || ht ? {
              kind: "terminal",
              failure: tt,
              attemptsMade: bt
            } : {
              kind: "retry",
              failure: tt,
              attemptsMade: bt
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(tt, pt, ht, Lt, Rt) {
        var At = this;
        return VL((function*() {
          const bt = At.getNow(),
            Ut = At.reserveKeepalive(pt, ht);
          try {
            return yield At.fetchWithTimeout(mp(mp({}, tt), {}, {
              keepalive: Ut.keepalive
            }), At.requestTimeoutMs, Rt)
          } catch (et) {
            var Gt;
            if (Ut.keepalive && Lt > 1 && At.isFetchNetworkError(et) && !(et instanceof QA) && !(null === (Gt = At.options.requestOptions) || void 0 === Gt || null === (Gt = Gt.signal) || void 0 === Gt ? void 0 : Gt.aborted)) {
              At.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const pt = At.requestTimeoutMs - (At.getNow() - bt);
              return At.fetchWithTimeout(mp(mp({}, tt), {}, {
                keepalive: !1
              }), pt, Rt)
            }
            throw et
          } finally {
            Ut.release()
          }
        }))()
      }
      fetchWithTimeout(tt, pt, ht) {
        var Lt = this;
        return VL((function*() {
          var Rt;
          const At = null === (Rt = Lt.options.requestOptions) || void 0 === Rt ? void 0 : Rt.signal;
          if (Lt.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return ht(), fetch(Lt.options.url, mp(mp({}, tt), {}, {
            signal: At
          }));
          if (pt <= 0) throw new QA("Request timed out");
          const bt = new AbortController,
            Ut = () => bt.abort(null === At || void 0 === At ? void 0 : At.reason);
          null === At || void 0 === At || At.addEventListener("abort", Ut, {
            once: !0
          });
          let Gt = !1;
          const et = setTimeout((() => {
            Gt = !0, bt.abort()
          }), pt);
          try {
            return ht(), yield fetch(Lt.options.url, mp(mp({}, tt), {}, {
              signal: bt.signal
            }))
          } catch (kt) {
            if (Gt && !(null === At || void 0 === At ? void 0 : At.aborted)) throw new QA("Request timed out");
            throw kt
          } finally {
            clearTimeout(et), null === At || void 0 === At || At.removeEventListener("abort", Ut)
          }
        }))()
      }
      getRetryAfterDelayMs(tt) {
        const pt = tt.headers.get("Retry-After");
        if (!pt) return;
        if (/^\d+$/.test(pt)) {
          const tt = 1e3 * Number(pt);
          return Number.isFinite(tt) ? tt : Number.POSITIVE_INFINITY
        }
        const ht = this.getNow(),
          Lt = function(tt, pt) {
            const ht = AA.exec(tt);
            if (ht) {
              const [, tt, pt, Lt, Rt, At, bt, Ut] = ht;
              return mA({
                weekday: GA.indexOf(tt),
                day: Number(pt),
                month: kA.indexOf(Lt),
                year: Number(Rt),
                hour: Number(At),
                minute: Number(bt),
                second: Number(Ut)
              })
            }
            const Lt = bA.exec(tt);
            if (Lt) {
              const [, tt, ht, bt, Ut, Gt, et, kt] = Lt, mt = new Date(pt);
              if (Number.isNaN(mt.getTime())) return;
              const Tt = mt.getUTCFullYear();
              let Ot = 100 * Math.floor(Tt / 100) + Number(Ut);
              Ot < Tt && (Ot += 100);
              const rt = kA.indexOf(bt),
                ft = {
                  month: rt,
                  day: Number(ht),
                  hour: Number(Gt),
                  minute: Number(et),
                  second: Number(kt),
                  millisecond: 0
                },
                Kt = {
                  month: mt.getUTCMonth(),
                  day: mt.getUTCDate(),
                  hour: mt.getUTCHours(),
                  minute: mt.getUTCMinutes(),
                  second: mt.getUTCSeconds(),
                  millisecond: mt.getUTCMilliseconds()
                };
              return (Ot > Tt + 50 || Ot === Tt + 50 && (At = Kt, ((Rt = ft).month - At.month || Rt.day - At.day || Rt.hour - At.hour || Rt.minute - At.minute || Rt.second - At.second || Rt.millisecond - At.millisecond) > 0)) && (Ot -= 100), mA({
                weekday: eA.indexOf(tt),
                day: Number(ht),
                month: rt,
                year: Ot,
                hour: Number(Gt),
                minute: Number(et),
                second: Number(kt)
              })
            }
            var Rt, At;
            const bt = UA.exec(tt);
            if (!bt) return;
            const [, Ut, Gt, et, kt, mt, Tt, Ot, rt] = bt;
            return mA({
              weekday: GA.indexOf(Ut),
              day: Number(null !== et && void 0 !== et ? et : kt),
              month: kA.indexOf(Gt),
              year: Number(rt),
              hour: Number(mt),
              minute: Number(Tt),
              second: Number(Ot)
            })
          }(pt, ht);
        return null == Lt ? void 0 : Math.max(0, Lt - ht)
      }
      reserveKeepalive(tt, pt) {
        if (!1 === pt || tt > 6e4 || oA + tt > 6e4 || IA >= 9) return {
          keepalive: !1,
          release: Hp
        };
        oA += tt, IA++;
        let ht = !1;
        return {
          keepalive: !0,
          release: () => {
            ht || (ht = !0, oA -= tt, IA--)
          }
        }
      }
      handleResponse(tt, pt) {
        202 === tt.status && "invalid" === tt.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), pt), tt.text().catch(Hp)
      }
      isFetchNetworkError(tt) {
        return tt instanceof TypeError || tt instanceof QA || tt instanceof DOMException && "AbortError" === tt.name
      }
      compress(tt) {
        return VL((function*() {
          const pt = [],
            ht = new ReadableStream({
              start(pt) {
                pt.enqueue((new TextEncoder).encode(tt)), pt.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: tt,
              value: Lt
            } = yield ht.read();
            if (tt) return new Blob(pt);
            pt.push(Lt)
          }
        }))()
      }
      extendFaroSession(tt, pt, ht) {
        var Lt, Rt;
        const At = tt.sessionTracking;
        if (!(null === At || void 0 === At ? void 0 : At.enabled)) return void pt("Session expired.");
        const {
          fetchUserSession: bt,
          storeUserSession: Ut
        } = xp(At), Gt = null === (Lt = this.metas.value.session) || void 0 === Lt ? void 0 : Lt.id, et = null === (Rt = bt()) || void 0 === Rt ? void 0 : Rt.sessionId;
        ht && ht === Gt && ht === et ? (sp({
          fetchUserSession: bt,
          storeUserSession: Ut
        })({
          forceSessionExtend: !0
        }), pt("Session expired; created new session.")) : pt("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const BA = () => {
      const tt = window.k6;
      return {
        k6: mp({
          isK6Browser: !0
        }, (null === tt || void 0 === tt ? void 0 : tt.testRunId) && {
          testRunId: null === tt || void 0 === tt ? void 0 : tt.testRunId
        })
      }
    };
    let DA, MA;

    function CA() {
      let {
        generatePageId: tt,
        initialPageMeta: pt
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const ht = location.href;
        return lt(tt) && DA !== ht && (DA = ht, MA = tt(location)), {
          page: mp(mp({
            url: ht
          }, MA ? {
            id: MA
          } : {}), pt)
        }
      }
    }

    function jA() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ph,
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ht = cp;
      return pt > 0 && (ht.error = pt >= 1 ? function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        tt.error(`${ht.prefix}\n`, ...Lt)
      } : Hp, ht.warn = pt >= 2 ? function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        tt.warn(`${ht.prefix}\n`, ...Lt)
      } : Hp, ht.info = pt >= 3 ? function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        tt.info(`${ht.prefix}\n`, ...Lt)
      } : Hp, ht.debug = pt >= 4 ? function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        tt.debug(`${ht.prefix}\n`, ...Lt)
      } : Hp), ht
    }
    const lA = "faro",
      XA = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      sA = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function dA(tt) {
      var pt, ht, Rt, At, bt, Ut;
      const Gt = [],
        kt = jA(tt.unpatchedConsole, tt.internalLoggerLevel);
      tt.transports ? ((tt.url || tt.apiKey) && kt.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Gt.push(...tt.transports)) : tt.url ? Gt.push(new YA({
        url: tt.url,
        apiKey: tt.apiKey,
        requestCompression: tt.requestCompression
      })) : kt.error('either "url" or "transports" must be defined');
      const {
        dedupe: mt = !0,
        eventDomain: Tt = Lt,
        globalObjectKey: Ot = lA,
        instrumentations: rt = wR(),
        internalLoggerLevel: ft = zp,
        isolate: Kt = !1,
        logArgsSerializer: it = Wh,
        metas: qt = uA(tt),
        paused: ot = !1,
        preventGlobalExposure: It = !1,
        unpatchedConsole: Qt = ph,
        url: Yt,
        experimental: Bt
      } = tt, Dt = OA(tt, sA), Mt = null !== (pt = null === Bt || void 0 === Bt ? void 0 : Bt.trackNavigation) && void 0 !== pt && pt, Ct = {
        dataAttributeName: JL(null !== (ht = null === (Rt = tt.userActionsInstrumentation) || void 0 === Rt ? void 0 : Rt.dataAttributeName) && void 0 !== ht ? ht : aL),
        excludeItem: null === (At = tt.userActionsInstrumentation) || void 0 === At ? void 0 : At.excludeItem,
        initialActivityTimeout: tR(null === (bt = tt.userActionsInstrumentation) || void 0 === bt ? void 0 : bt.initialActivityTimeout, 100, (tt => kt.warn(tt)))
      };
      return mp(mp({}, Dt), {}, {
        batching: mp(mp({}, XA), tt.batching),
        dedupe: mt,
        globalObjectKey: Ot,
        instrumentations: WA(rt, tt),
        internalLoggerLevel: ft,
        isolate: Kt,
        logArgsSerializer: it,
        metas: qt,
        parseStacktrace: ih,
        paused: ot,
        preventGlobalExposure: It,
        transports: Gt,
        unpatchedConsole: Qt,
        eventDomain: Tt,
        ignoreUrls: [...null !== (Ut = tt.ignoreUrls) && void 0 !== Ut ? Ut : [], ...Yt ? [Yt] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: mp(mp(mp({}, et), tt.sessionTracking), PA({
          trackGeolocation: tt.trackGeolocation,
          sessionTracking: tt.sessionTracking
        })),
        userActionsInstrumentation: Ct,
        experimental: {
          trackNavigation: Mt
        }
      })
    }

    function WA(tt, pt) {
      let {
        experimental: ht
      } = pt;
      var Lt;
      const Rt = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.trackNavigation) && void 0 !== Lt && Lt;
      return tt.filter((tt => !("@grafana/faro-web-sdk:instrumentation-navigation" === tt.name && !Rt)))
    }

    function uA(tt) {
      var pt, ht, Lt;
      const {
        page: Rt,
        generatePageId: At
      } = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.pageTracking) && void 0 !== pt ? pt : {}, bt = [zR, aR, CA({
        generatePageId: At,
        initialPageMeta: Rt
      }), ...null !== (ht = tt.metas) && void 0 !== ht ? ht : [], SR];
      return jt(null === (Lt = window) || void 0 === Lt ? void 0 : Lt.k6) ? [...bt, BA] : bt
    }

    function PA(tt) {
      let {
        trackGeolocation: pt,
        sessionTracking: ht
      } = tt;
      var Lt;
      const Rt = {};
      return Mt(pt) && (Rt.geoLocationTrackingEnabled = pt), Vt(Rt) ? {} : {
        session: mp(mp({}, null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.session) && void 0 !== Lt ? Lt : {}), {}, {
          overrides: Rt
        })
      }
    }
    const gA = new WeakSet;

    function FA(tt) {
      return gA.add(tt), tt
    }

    function nA(tt, pt) {
      if (tt.capture) return FA(tt.capture(pt));
      const ht = FA(tt.value);
      return null === pt || void 0 === pt || pt(), ht
    }

    function vA(tt) {
      const pt = `__faroBundleId_${tt}`,
        ht = null === kt || void 0 === kt ? void 0 : kt[pt];
      if ("string" === typeof ht && "" !== ht) return ht;
      const Lt = "undefined" !== typeof window ? window[pt] : void 0;
      return "string" === typeof Lt && "" !== Lt ? Lt : void 0
    }

    function ZA(tt) {
      var pt, ht;
      const Lt = tt.config.app.name,
        Rt = Lt ? function(tt) {
          return null === kt || void 0 === kt ? void 0 : kt[`__faroGitHash_${tt}`]
        }(Lt) : void 0,
        At = {
          sdk: {
            version: Rh,
            name: "faro"
          },
          app: th({
            bundleId: Lt && vA(Lt)
          }, void 0 !== Rt ? {
            gitHash: Rt
          } : {})
        },
        bt = null === (pt = tt.config.sessionTracking) || void 0 === pt ? void 0 : pt.session;
      bt && tt.api.setSession(bt), tt.config.app && (At.app = th(th({}, tt.config.app), At.app)), tt.config.user && (At.user = tt.config.user), tt.config.view && (At.view = tt.config.view), tt.metas.add(At, ...null !== (ht = tt.config.metas) && void 0 !== ht ? ht : [])
    }
    var yA = class {
      constructor(tt, pt) {
        var ht, Lt;
        this.signalBuffer = [], this.itemLimit = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.itemLimit) && void 0 !== ht ? ht : 50, this.sendTimeout = null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.sendTimeout) && void 0 !== Lt ? Lt : 250, this.paused = (null === pt || void 0 === pt ? void 0 : pt.paused) || !1, this.sendFn = tt, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const pt = new Map;
        return tt.forEach((tt => {
          const ht = JSON.stringify(tt.meta);
          let Lt = pt.get(ht);
          Lt = void 0 === Lt ? [tt] : [...Lt, tt], pt.set(ht, Lt)
        })), Array.from(pt.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const tt = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(tt).forEach(this.sendFn)
        } catch (pt) {
          throw this.signalBuffer = [...tt, ...this.signalBuffer], this.trimBufferToLimit(), pt
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function NA(tt, pt, ht, Lt) {
      var Rt;
      pt.debug("Initializing transports");
      const At = [];
      let bt = [];
      const Ut = tt => {
        let pt = tt;
        for (const Lt of bt) {
          const tt = pt.map(Lt).filter(Boolean);
          if (0 === tt.length) return [];
          pt = wA(tt, ht)
        }
        return pt
      };
      let Gt;
      (null === (Rt = ht.batching) || void 0 === Rt ? void 0 : Rt.enabled) && (Gt = new yA((tt => {
        const ht = Ut(tt);
        if (0 !== ht.length)
          for (const Lt of At) pt.debug(`Transporting item using ${Lt.name}\n`, ht), Lt.isBatched() && Lt.send(ht)
      }), {
        sendTimeout: ht.batching.sendTimeout,
        itemLimit: ht.batching.itemLimit,
        paused: ht.paused
      }));
      return {
        add: function() {
          pt.debug("Adding transports");
          for (var Rt = arguments.length, bt = new Array(Rt), Ut = 0; Ut < Rt; Ut++) bt[Ut] = arguments[Ut];
          bt.forEach((Rt => {
            pt.debug(`Adding "${Rt.name}" transport`), At.some((tt => tt === Rt)) ? pt.warn(`Transport ${Rt.name} is already added`) : (Rt.unpatchedConsole = tt, Rt.internalLogger = pt, Rt.config = ht, Rt.metas = Lt, At.push(Rt))
          }))
        },
        addBeforeSendHooks: function() {
          pt.debug("Adding beforeSendHooks\n", bt);
          for (var tt = arguments.length, ht = new Array(tt), Lt = 0; Lt < tt; Lt++) ht[Lt] = arguments[Lt];
          ht.forEach((tt => {
            tt && bt.push(tt)
          }))
        },
        getBeforeSendHooks: () => [...bt],
        execute: tt => {
          var Rt;
          if (!ht.paused && Np(Lt).shouldCapture()) {
            if (mt = tt.meta, !gA.has(mt)) {
              var bt, et, kt;
              const pt = null === (bt = Lt.value.session) || void 0 === bt ? void 0 : bt.id,
                Rt = nA(Lt);
              if (ht.paused) return;
              const At = th({}, tt.meta);
              (null === (et = At.session) || void 0 === et ? void 0 : et.id) === pt && (null === (kt = Rt.session) || void 0 === kt ? void 0 : kt.id) !== pt && (void 0 === Rt.session ? delete At.session : At.session = Rt.session), tt = th(th({}, tt), {}, {
                meta: FA(At)
              })
            }
            var mt;
            (null === (Rt = ht.batching) || void 0 === Rt ? void 0 : Rt.enabled) && (null === Gt || void 0 === Gt || Gt.addItem(tt)), (tt => {
              var Lt;
              if ((null === (Lt = ht.batching) || void 0 === Lt ? void 0 : Lt.enabled) && At.every((tt => tt.isBatched()))) return;
              const [Rt] = Ut([tt]);
              if (void 0 !== Rt)
                for (const Ut of At) {
                  var bt;
                  pt.debug(`Transporting item using ${Ut.name}\n`, Rt), Ut.isBatched() ? (null === (bt = ht.batching) || void 0 === bt ? void 0 : bt.enabled) || Ut.send([Rt]) : Ut.send(Rt)
                }
            })(tt)
          }
        },
        isPaused: () => ht.paused,
        pause: () => {
          pt.debug("Pausing transports"), null === Gt || void 0 === Gt || Gt.pause(), ht.paused = !0
        },
        remove: function() {
          pt.debug("Removing transports");
          for (var tt = arguments.length, ht = new Array(tt), Lt = 0; Lt < tt; Lt++) ht[Lt] = arguments[Lt];
          ht.forEach((tt => {
            pt.debug(`Removing "${tt.name}" transport`);
            const ht = At.indexOf(tt); - 1 !== ht ? At.splice(ht, 1) : pt.warn(`Transport "${tt.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var tt = arguments.length, ht = new Array(tt), Lt = 0; Lt < tt; Lt++) ht[Lt] = arguments[Lt];
          pt.debug("Removing beforeSendHooks"), bt = bt.filter((tt => !ht.includes(tt)))
        },
        get transports() {
          return [...At]
        },
        unpause: () => {
          pt.debug("Unpausing transports"), null === Gt || void 0 === Gt || Gt.start(), ht.paused = !1
        }
      }
    }

    function wA(tt, pt) {
      if (pt.preserveOriginalError)
        for (const ht of tt) "exception" === ht.type && delete ht.payload.originalError;
      return tt
    }
    let xA = ph;

    function HA(tt) {
      var pt;
      return xA = null !== (pt = tt.unpatchedConsole) && void 0 !== pt ? pt : xA, xA
    }
    let VA, cA = cp;

    function zA(tt, pt) {
      return cA = jA(tt, pt.internalLoggerLevel), cA
    }

    function aA(tt) {
      let {
        internalLogger: pt,
        config: ht,
        metas: Lt,
        transports: Rt,
        tracesApi: At,
        userActionsApi: bt
      } = tt;
      var Ut;
      pt.debug("Initializing exceptions API");
      let Gt = null;
      VA = null !== (Ut = ht.parseStacktrace) && void 0 !== Ut ? Ut : VA;
      const et = tt => {
          pt.debug("Changing stacktrace parser"), VA = null !== tt && void 0 !== tt ? tt : VA
        },
        {
          ignoreErrors: kt = [],
          preserveOriginalError: mt
        } = ht;
      return et(ht.parseStacktrace), {
        changeStacktraceParser: et,
        getStacktraceParser: () => VA,
        pushError: function(tt) {
          let {
            skipDedupe: Ut,
            stackFrames: et,
            type: Tt,
            context: Ot,
            spanContext: rt,
            timestampOverwriteMs: ft,
            originalError: Kt,
            fingerprint: it,
            fatal: qt
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(tt, pt) {
              const {
                message: ht,
                name: Lt,
                stack: Rt
              } = pt;
              return At = tt, bt = ht + " " + Lt + " " + Rt, At.some((tt => Yt(tt) ? bt.includes(tt) : !!bt.match(tt)));
              var At, bt
            }(kt, null !== Kt && void 0 !== Kt ? Kt : tt)) try {
            var ot, It;
            if (!Np(Lt).shouldCapture()) return;
            const kt = np(th(th({}, function(tt) {
                let pt = tt.cause;
                Ft(pt) ? pt = tt.cause.toString() : null !== pt && (jt(tt.cause) || Xt(tt.cause)) ? pt = Fp(tt.cause) : null != pt && (pt = tt.cause.toString());
                return null == pt ? {} : {
                  cause: pt
                }
              }(null !== Kt && void 0 !== Kt ? Kt : tt)), null !== Ot && void 0 !== Ot ? Ot : {})),
              Yt = th(th(th(th({
                type: Tt || tt.name || "Error",
                value: tt.message,
                timestamp: ft ? Kp(ft) : fp(),
                trace: rt ? {
                  trace_id: rt.traceId,
                  span_id: rt.spanId
                } : At.getTraceContext()
              }, Vt(kt) ? {} : {
                context: kt
              }), mt ? {
                originalError: Kt
              } : {}), it ? {
                fingerprint: it
              } : {}), void 0 !== qt ? {
                fatal: qt
              } : {});
            et = null !== (ot = et) && void 0 !== ot ? ot : tt.stack ? null === VA || void 0 === VA ? void 0 : VA(tt).frames : void 0, (null === et || void 0 === et ? void 0 : et.length) && (Yt.stacktrace = {
              frames: et
            });
            const Bt = {
              type: Yt.type,
              value: Yt.value,
              stacktrace: Yt.stacktrace,
              context: Yt.context,
              fingerprint: Yt.fingerprint,
              fatal: null !== (It = Yt.fatal) && void 0 !== It && It
            };
            if (!Ut && ht.dedupe && !Qt(Gt) && op(Bt, Gt)) return void pt.debug("Skipping error push because it is the same as the last one\n", Yt);
            const Dt = Gt,
              Mt = nA(Lt);
            if (Gt !== Dt && !Ut && ht.dedupe && op(Bt, Gt)) return;
            Gt = Bt;
            const Ct = {
              meta: Mt,
              payload: Yt,
              type: "exception"
            };
            pt.debug("Pushing exception\n", Ct), DR(bt.getActiveUserAction(), Ct) || Rt.execute(Ct)
          } catch (Bt) {
            pt.error("Error pushing event", Bt)
          }
        }
      }
    }

    function EA(tt, pt, ht, Lt, Rt) {
      pt.debug("Initializing API");
      let At = null;
      const bt = function(tt) {
          let {
            transports: pt,
            internalLogger: ht,
            config: Lt,
            pushEvent: Rt
          } = tt;
          var At;
          const bt = null === (At = Lt.userActionsInstrumentation) || void 0 === At ? void 0 : At.excludeItem;
          let Ut;
          const Gt = () => Ut;
          return {
            startUserAction: (tt, Lt, At) => {
              if (void 0 === Gt()) {
                const ht = new YR({
                  name: tt,
                  transports: pt,
                  attributes: Lt,
                  trigger: (null === At || void 0 === At ? void 0 : At.triggerName) || "faroApiCall",
                  importance: (null === At || void 0 === At ? void 0 : At.importance) || IR.Normal,
                  trackUserActionsExcludeItem: bt,
                  pushEvent: Rt
                });
                return ht.filter((tt => [3, 2].includes(tt))).first().subscribe((() => {
                  Ut = void 0
                })), BR.notify({
                  type: oR,
                  userAction: ht,
                  initialActivityTimeout: null === At || void 0 === At ? void 0 : At.initialActivityTimeout
                }), Ut = ht, Ut
              }
              ht.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Gt
          }
        }({
          transports: Rt,
          config: ht,
          internalLogger: pt,
          pushEvent: (tt, ht, Lt, Rt) => {
            At ? At(tt, ht, Lt, Rt) : pt.warn("pushEventImpl is not initialized. Event dropped:", {
              name: tt,
              attributes: ht,
              domain: Lt,
              options: Rt
            })
          }
        }),
        Ut = function(tt, pt, ht, Lt, Rt) {
          let At;
          return pt.debug("Initializing traces API"), {
            getOTEL: () => At,
            getTraceContext: () => {
              const tt = null === At || void 0 === At ? void 0 : At.trace.getSpanContext(At.context.active());
              return tt ? {
                trace_id: tt.traceId,
                span_id: tt.spanId
              } : void 0
            },
            initOTEL: (tt, ht) => {
              pt.debug("Initializing OpenTelemetry"), At = {
                trace: tt,
                context: ht
              }
            },
            isOTELInitialized: () => !!At,
            pushTraces: tt => {
              try {
                if (!Np(Lt).shouldCapture()) return;
                const ht = {
                  type: "trace",
                  payload: tt,
                  meta: nA(Lt)
                };
                pt.debug("Pushing trace\n", ht), Rt.execute(ht)
              } catch (ht) {
                pt.error("Error pushing trace\n", ht)
              }
            }
          }
        }(0, pt, 0, Lt, Rt),
        Gt = {
          unpatchedConsole: tt,
          internalLogger: pt,
          userActionsApi: bt,
          config: ht,
          metas: Lt,
          transports: Rt,
          tracesApi: Ut
        },
        et = function(tt) {
          let {
            internalLogger: pt,
            config: ht,
            metas: Lt,
            transports: Rt,
            tracesApi: At,
            userActionsApi: bt
          } = tt, Ut = null;
          return {
            pushEvent: function(tt, Gt, et) {
              let {
                skipDedupe: kt,
                spanContext: mt,
                timestampOverwriteMs: Tt,
                customPayloadTransformer: Ot = tt => tt
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Np(Lt).shouldCapture()) return;
                const rt = np(Gt),
                  ft = Ot({
                    name: tt,
                    domain: null !== et && void 0 !== et ? et : ht.eventDomain,
                    attributes: Vt(rt) ? void 0 : rt,
                    timestamp: Tt ? Kp(Tt) : fp(),
                    trace: mt ? {
                      trace_id: mt.traceId,
                      span_id: mt.spanId
                    } : At.getTraceContext()
                  }),
                  Kt = {
                    name: ft.name,
                    attributes: ft.attributes,
                    domain: ft.domain
                  };
                if (!kt && ht.dedupe && !Qt(Ut) && op(Kt, Ut)) return void pt.debug("Skipping event push because it is the same as the last one\n", ft);
                const it = Ut,
                  qt = nA(Lt);
                if (Ut !== it && !kt && ht.dedupe && op(Kt, Ut)) return;
                Ut = Kt;
                const ot = {
                  meta: qt,
                  payload: ft,
                  type: "event"
                };
                pt.debug("Pushing event\n", ot), DR(bt.getActiveUserAction(), ot) || Rt.execute(ot)
              } catch (rt) {
                pt.error("Error pushing event", rt)
              }
            }
          }
        }(Gt);
      return At = et.pushEvent, th(th(th(th(th(th(th({}, Ut), aA(Gt)), function(tt) {
        let pt, ht, Lt, Rt, {
          internalLogger: At,
          metas: bt
        } = tt;
        At.debug("Initializing meta API");
        const Ut = tt => {
            ht && bt.remove(ht), ht = {
              user: tt
            }, bt.add(ht)
          },
          Gt = (tt, ht) => {
            var Lt;
            const Rt = null === ht || void 0 === ht ? void 0 : ht.overrides,
              At = Rt ? {
                overrides: th(th({}, null === pt || void 0 === pt || null === (Lt = pt.session) || void 0 === Lt ? void 0 : Lt.overrides), Rt)
              } : {};
            pt && bt.remove(pt), pt = {
              session: th(th({}, Vt(tt) ? void 0 : tt), At)
            }, bt.add(pt)
          },
          et = (tt, pt) => {
            Np(bt).notifySessionUpdate({
              type: "replace",
              session: tt,
              overrides: null === pt || void 0 === pt ? void 0 : pt.overrides
            }), Gt(tt, pt)
          },
          kt = () => bt.value.session,
          mt = () => bt.value.page;
        return {
          setUser: Ut,
          resetUser: Ut,
          setSession: et,
          resetSession: et,
          getSession: kt,
          setView: (tt, pt) => {
            var ht;
            if ((null === pt || void 0 === pt ? void 0 : pt.overrides) && (Np(bt).notifySessionUpdate({
                type: "overrides",
                overrides: pt.overrides
              }), Gt(kt(), {
                overrides: pt.overrides
              })), (null === Lt || void 0 === Lt || null === (ht = Lt.view) || void 0 === ht ? void 0 : ht.name) === (null === tt || void 0 === tt ? void 0 : tt.name)) return;
            const Rt = Lt;
            Lt = {
              view: tt
            }, bt.add(Lt), Rt && bt.remove(Rt)
          },
          getView: () => bt.value.view,
          setPage: tt => {
            var pt;
            const ht = Yt(tt) ? th(th({}, null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.page) && void 0 !== pt ? pt : mt()), {}, {
              id: tt
            }) : tt;
            Rt && bt.remove(Rt), Rt = {
              page: ht
            }, bt.add(Rt)
          },
          getPage: mt
        }
      }(Gt)), function(tt) {
        let {
          internalLogger: pt,
          config: ht,
          metas: Lt,
          transports: Rt,
          tracesApi: At,
          userActionsApi: bt
        } = tt;
        var Ut;
        pt.debug("Initializing logs API");
        let Gt = null;
        const et = null !== (Ut = ht.logArgsSerializer) && void 0 !== Ut ? Ut : Wh;
        return {
          pushLog: function(tt) {
            let {
              context: Ut,
              level: kt,
              skipDedupe: mt,
              spanContext: Tt,
              timestampOverwriteMs: Ot
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Np(Lt).shouldCapture()) return;
              const rt = np(Ut),
                ft = {
                  message: et(tt),
                  level: null !== kt && void 0 !== kt ? kt : "log",
                  context: Vt(rt) ? void 0 : rt,
                  timestamp: Ot ? Kp(Ot) : fp(),
                  trace: Tt ? {
                    trace_id: Tt.traceId,
                    span_id: Tt.spanId
                  } : At.getTraceContext()
                },
                Kt = {
                  message: ft.message,
                  level: ft.level,
                  context: ft.context
                };
              if (!mt && ht.dedupe && !Qt(Gt) && op(Kt, Gt)) return void pt.debug("Skipping log push because it is the same as the last one\n", ft);
              const it = Gt,
                qt = nA(Lt);
              if (Gt !== it && !mt && ht.dedupe && op(Kt, Gt)) return;
              Gt = Kt;
              const ot = {
                type: "log",
                payload: ft,
                meta: qt
              };
              pt.debug("Pushing log\n", ot), DR(bt.getActiveUserAction(), ot) || Rt.execute(ot)
            } catch (rt) {
              pt.error("Error pushing log\n", rt)
            }
          }
        }
      }(Gt)), function(tt) {
        let {
          internalLogger: pt,
          config: ht,
          metas: Lt,
          transports: Rt,
          tracesApi: At,
          userActionsApi: bt
        } = tt;
        pt.debug("Initializing measurements API");
        let Ut = null;
        return {
          pushMeasurement: function(tt) {
            let {
              skipDedupe: Gt,
              context: et,
              spanContext: kt,
              timestampOverwriteMs: mt
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Np(Lt).shouldCapture()) return;
              const Tt = np(et),
                Ot = th(th({}, tt), {}, {
                  trace: kt ? {
                    trace_id: kt.traceId,
                    span_id: kt.spanId
                  } : At.getTraceContext(),
                  timestamp: mt ? Kp(mt) : fp(),
                  context: Vt(Tt) ? void 0 : Tt
                }),
                rt = {
                  type: Ot.type,
                  values: Ot.values,
                  context: Ot.context
                };
              if (!Gt && ht.dedupe && !Qt(Ut) && op(rt, Ut)) return void pt.debug("Skipping measurement push because it is the same as the last one\n", Ot);
              const ft = Ut,
                Kt = nA(Lt);
              if (Ut !== ft && !Gt && ht.dedupe && op(rt, Ut)) return;
              Ut = rt;
              const it = {
                type: "measurement",
                payload: Ot,
                meta: Kt
              };
              pt.debug("Pushing measurement\n", it), DR(bt.getActiveUserAction(), it) || Rt.execute(it)
            } catch (Tt) {
              pt.error("Error pushing measurement\n", Tt)
            }
          }
        }
      }(Gt)), et), bt)
    }

    function SA(tt) {
      const pt = HA(tt),
        ht = zA(pt, tt);
      if (rt() && !tt.isolate) return void ht.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      ht.debug("Initializing");
      const Lt = function(tt, pt) {
          let ht, Lt = [],
            Rt = [],
            At = [],
            bt = 0,
            Ut = 0;
          const Gt = () => Lt.reduce(((tt, pt) => Object.assign(tt, lt(pt) ? pt() : pt)), {}),
            et = () => {
              if (Rt.length) {
                const tt = Gt();
                Rt.forEach((pt => pt(tt)))
              }
            };
          return {
            add: function() {
              for (var tt = arguments.length, ht = new Array(tt), Rt = 0; Rt < tt; Rt++) ht[Rt] = arguments[Rt];
              pt.debug("Adding metas\n", ht), Lt.push(...ht), et()
            },
            remove: function() {
              for (var tt = arguments.length, ht = new Array(tt), Rt = 0; Rt < tt; Rt++) ht[Rt] = arguments[Rt];
              pt.debug("Removing metas\n", ht), Lt = Lt.filter((tt => !ht.includes(tt))), et()
            },
            addListener: tt => {
              pt.debug("Adding metas listener\n", tt), Rt.push(tt)
            },
            removeListener: tt => {
              pt.debug("Removing metas listener\n", tt), Rt = Rt.filter((pt => pt !== tt))
            },
            capture: tt => {
              var pt;
              const Lt = void 0 !== ht,
                Rt = null !== (pt = ht) && void 0 !== pt ? pt : At;
              Lt || (ht = Rt, bt = 0, Ut = Rt.length);
              try {
                for (; bt < Ut;) {
                  const tt = Rt[bt++];
                  null === tt || void 0 === tt || tt()
                }
                const pt = FA(Gt());
                return null === tt || void 0 === tt || tt(), pt
              } finally {
                Lt || (ht = void 0)
              }
            },
            addCaptureListener: tt => {
              At.push(tt)
            },
            removeCaptureListener: tt => {
              At = At.filter((pt => pt !== tt))
            },
            get value() {
              return Gt()
            }
          }
        }(0, ht),
        Rt = NA(pt, ht, tt, Lt),
        At = EA(pt, ht, tt, Lt, Rt),
        bt = function(tt, pt, ht, Lt, Rt, At) {
          pt.debug("Initializing instrumentations");
          const bt = [];
          return {
            add: function() {
              pt.debug("Adding instrumentations");
              for (var Ut = arguments.length, Gt = new Array(Ut), et = 0; et < Ut; et++) Gt[et] = arguments[et];
              Gt.forEach((Ut => {
                pt.debug(`Adding "${Ut.name}" instrumentation`), bt.some((tt => tt.name === Ut.name)) ? pt.warn(`Instrumentation ${Ut.name} is already added`) : (Ut.unpatchedConsole = tt, Ut.internalLogger = pt, Ut.config = ht, Ut.metas = Lt, Ut.transports = Rt, Ut.api = At, bt.push(Ut), Ut.initialize())
              }))
            },
            get instrumentations() {
              return [...bt]
            },
            remove: function() {
              pt.debug("Removing instrumentations");
              for (var tt = arguments.length, ht = new Array(tt), Lt = 0; Lt < tt; Lt++) ht[Lt] = arguments[Lt];
              ht.forEach((tt => {
                var ht, Lt;
                pt.debug(`Removing "${tt.name}" instrumentation`);
                const Rt = bt.reduce(((pt, ht, Lt) => null === pt && ht.name === tt.name ? Lt : null), null);
                null !== Rt ? (null === (ht = (Lt = bt[Rt]).destroy) || void 0 === ht || ht.call(Lt), bt.splice(Rt, 1)) : pt.warn(`Instrumentation "${tt.name}" is not added`)
              }))
            }
          }
        }(pt, ht, tt, Lt, Rt, At),
        Ut = Kt(pt, ht, tt, Lt, Rt, At, bt);
      return ZA(Ut),
        function(tt) {
          tt.transports.add(...tt.config.transports), tt.transports.addBeforeSendHooks(tt.config.beforeSend)
        }(Ut),
        function(tt) {
          tt.instrumentations.add(...tt.config.instrumentations)
        }(Ut), Ut
    }

    function JA(tt) {
      const pt = dA(tt);
      if (pt) return SA(pt)
    }
  },
  9048: function(tt, pt, ht) {
    var Lt;
    ! function(Rt, At) {
      var bt = "function",
        Ut = "undefined",
        Gt = "object",
        et = "string",
        kt = "major",
        mt = "model",
        Tt = "name",
        Ot = "type",
        rt = "vendor",
        ft = "version",
        Kt = "architecture",
        it = "console",
        qt = "mobile",
        ot = "tablet",
        It = "smarttv",
        Qt = "wearable",
        Yt = "embedded",
        Bt = "Amazon",
        Dt = "Apple",
        Mt = "ASUS",
        Ct = "BlackBerry",
        jt = "Browser",
        lt = "Chrome",
        Xt = "Firefox",
        st = "Google",
        dt = "Honor",
        Wt = "Huawei",
        ut = "LG",
        Pt = "Microsoft",
        gt = "Motorola",
        Ft = "Nvidia",
        nt = "OnePlus",
        vt = "Opera",
        Zt = "OPPO",
        yt = "Samsung",
        Nt = "Sharp",
        wt = "Sony",
        xt = "Xiaomi",
        Ht = "Zebra",
        Vt = "Facebook",
        ct = "Chromium OS",
        zt = "Mac OS",
        Et = " Browser",
        St = function(tt) {
          for (var pt = {}, ht = 0; ht < tt.length; ht++) pt[tt[ht].toUpperCase()] = tt[ht];
          return pt
        },
        Jt = function(tt, pt) {
          return typeof tt === et && -1 !== tp(pt).indexOf(tp(tt))
        },
        tp = function(tt) {
          return tt.toLowerCase()
        },
        pp = function(tt, pt) {
          if (typeof tt === et) return tt = tt.replace(/^\s\s*/, ""), typeof pt === Ut ? tt : tt.substring(0, 500)
        },
        hp = function(tt, pt) {
          for (var ht, Lt, Rt, Ut, et, kt, mt = 0; mt < pt.length && !et;) {
            var Tt = pt[mt],
              Ot = pt[mt + 1];
            for (ht = Lt = 0; ht < Tt.length && !et && Tt[ht];)
              if (et = Tt[ht++].exec(tt))
                for (Rt = 0; Rt < Ot.length; Rt++) kt = et[++Lt], typeof(Ut = Ot[Rt]) === Gt && Ut.length > 0 ? 2 === Ut.length ? typeof Ut[1] == bt ? this[Ut[0]] = Ut[1].call(this, kt) : this[Ut[0]] = Ut[1] : 3 === Ut.length ? typeof Ut[1] !== bt || Ut[1].exec && Ut[1].test ? this[Ut[0]] = kt ? kt.replace(Ut[1], Ut[2]) : At : this[Ut[0]] = kt ? Ut[1].call(this, kt, Ut[2]) : At : 4 === Ut.length && (this[Ut[0]] = kt ? Ut[3].call(this, kt.replace(Ut[1], Ut[2])) : At) : this[Ut] = kt || At;
            mt += 2
          }
        },
        Lp = function(tt, pt) {
          for (var ht in pt)
            if (typeof pt[ht] === Gt && pt[ht].length > 0) {
              for (var Lt = 0; Lt < pt[ht].length; Lt++)
                if (Jt(pt[ht][Lt], tt)) return "?" === ht ? At : ht
            } else if (Jt(pt[ht], tt)) return "?" === ht ? At : ht;
          return pt.hasOwnProperty("*") ? pt["*"] : tt
        },
        Rp = {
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
        Ap = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [ft, [Tt, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [ft, [Tt, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Tt, ft],
            [/opios[\/ ]+([\w\.]+)/i],
            [ft, [Tt, vt + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [ft, [Tt, vt + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [ft, [Tt, vt]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [ft, [Tt, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [ft, [Tt, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Tt, ft],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [ft, [Tt, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [ft, [Tt, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [ft, [Tt, "UC" + jt]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [ft, [Tt, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [ft, [Tt, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [ft, [Tt, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [ft, [Tt, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [ft, [Tt, "Smart Lenovo " + jt]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Tt, /(.+)/, "$1 Secure " + jt], ft
            ],
            [/\bfocus\/([\w\.]+)/i],
            [ft, [Tt, Xt + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [ft, [Tt, vt + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [ft, [Tt, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [ft, [Tt, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [ft, [Tt, vt + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [ft, [Tt, "MIUI" + Et]],
            [/fxios\/([\w\.-]+)/i],
            [ft, [Tt, Xt]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [ft, [Tt, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Tt, /(.+)/, "$1Browser"], ft
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Tt, /(.+)/, "$1" + Et], ft
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [ft, [Tt, yt + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [ft, [Tt, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Tt, "Sogou Mobile"], ft
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Tt, ft],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Tt],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [ft, Tt],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Tt, Vt], ft
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Tt, ft],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [ft, [Tt, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [ft, [Tt, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [ft, [Tt, lt + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Tt, lt + " WebView"], ft
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [ft, [Tt, "Android " + jt]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Tt, ft],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [ft, [Tt, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [ft, Tt],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Tt, [ft, Lp, {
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
            [Tt, ft],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Tt, "Netscape"], ft
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Tt, ft],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [ft, [Tt, Xt + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Tt, [ft, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Tt, [ft, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Kt, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Kt, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Kt, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Kt, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Kt, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Kt, /ower/, "", tp]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Kt, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Kt, tp]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [mt, [rt, yt],
              [Ot, ot]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [mt, [rt, yt],
              [Ot, qt]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [mt, [rt, Dt],
              [Ot, qt]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [mt, [rt, Dt],
              [Ot, ot]
            ],
            [/(macintosh);/i],
            [mt, [rt, Dt]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [mt, [rt, Nt],
              [Ot, qt]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [mt, [rt, dt],
              [Ot, ot]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [mt, [rt, dt],
              [Ot, qt]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [mt, [rt, Wt],
              [Ot, ot]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [mt, [rt, Wt],
              [Ot, qt]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [mt, /_/g, " "],
              [rt, xt],
              [Ot, ot]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [mt, /_/g, " "],
              [rt, xt],
              [Ot, qt]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [mt, [rt, Zt],
              [Ot, qt]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [mt, [rt, Lp, {
                OnePlus: ["304", "403", "203"],
                "*": Zt
              }],
              [Ot, ot]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [mt, [rt, "Vivo"],
              [Ot, qt]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [mt, [rt, "Realme"],
              [Ot, qt]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [mt, [rt, gt],
              [Ot, qt]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [mt, [rt, gt],
              [Ot, ot]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [mt, [rt, ut],
              [Ot, ot]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [mt, [rt, ut],
              [Ot, qt]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [mt, [rt, "Lenovo"],
              [Ot, ot]
            ],
            [/(nokia) (t[12][01])/i],
            [rt, mt, [Ot, ot]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [mt, /_/g, " "],
              [Ot, qt],
              [rt, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [mt, [rt, st],
              [Ot, ot]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [mt, [rt, st],
              [Ot, qt]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [mt, [rt, wt],
              [Ot, qt]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [mt, "Xperia Tablet"],
              [rt, wt],
              [Ot, ot]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [mt, [rt, nt],
              [Ot, qt]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [mt, [rt, Bt],
              [Ot, ot]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [mt, /(.+)/g, "Fire Phone $1"],
              [rt, Bt],
              [Ot, qt]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [mt, rt, [Ot, ot]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [mt, [rt, Ct],
              [Ot, qt]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [mt, [rt, Mt],
              [Ot, ot]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [mt, [rt, Mt],
              [Ot, qt]
            ],
            [/(nexus 9)/i],
            [mt, [rt, "HTC"],
              [Ot, ot]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [rt, [mt, /_/g, " "],
              [Ot, qt]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [mt, [rt, "TCL"],
              [Ot, ot]
            ],
            [/(itel) ((\w+))/i],
            [
              [rt, tp], mt, [Ot, Lp, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [mt, [rt, "Acer"],
              [Ot, ot]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [mt, [rt, "Meizu"],
              [Ot, qt]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [mt, [rt, "Ulefone"],
              [Ot, qt]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [mt, [rt, "Energizer"],
              [Ot, qt]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [mt, [rt, "Cat"],
              [Ot, qt]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [mt, [rt, "Smartfren"],
              [Ot, qt]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [mt, [rt, "Nothing"],
              [Ot, qt]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [mt, [rt, "Archos"],
              [Ot, ot]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [mt, [rt, "Archos"],
              [Ot, qt]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [rt, mt, [Ot, ot]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [rt, mt, [Ot, qt]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [rt, mt, [Ot, ot]],
            [/(surface duo)/i],
            [mt, [rt, Pt],
              [Ot, ot]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [mt, [rt, "Fairphone"],
              [Ot, qt]
            ],
            [/(u304aa)/i],
            [mt, [rt, "AT&T"],
              [Ot, qt]
            ],
            [/\bsie-(\w*)/i],
            [mt, [rt, "Siemens"],
              [Ot, qt]
            ],
            [/\b(rct\w+) b/i],
            [mt, [rt, "RCA"],
              [Ot, ot]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [mt, [rt, "Dell"],
              [Ot, ot]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [mt, [rt, "Verizon"],
              [Ot, ot]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [mt, [rt, "Barnes & Noble"],
              [Ot, ot]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [mt, [rt, "NuVision"],
              [Ot, ot]
            ],
            [/\b(k88) b/i],
            [mt, [rt, "ZTE"],
              [Ot, ot]
            ],
            [/\b(nx\d{3}j) b/i],
            [mt, [rt, "ZTE"],
              [Ot, qt]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [mt, [rt, "Swiss"],
              [Ot, qt]
            ],
            [/\b(zur\d{3}) b/i],
            [mt, [rt, "Swiss"],
              [Ot, ot]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [mt, [rt, "Zeki"],
              [Ot, ot]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [rt, "Dragon Touch"], mt, [Ot, ot]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [mt, [rt, "Insignia"],
              [Ot, ot]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [mt, [rt, "NextBook"],
              [Ot, ot]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [rt, "Voice"], mt, [Ot, qt]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [rt, "LvTel"], mt, [Ot, qt]
            ],
            [/\b(ph-1) /i],
            [mt, [rt, "Essential"],
              [Ot, qt]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [mt, [rt, "Envizen"],
              [Ot, ot]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [mt, [rt, "MachSpeed"],
              [Ot, ot]
            ],
            [/\btu_(1491) b/i],
            [mt, [rt, "Rotor"],
              [Ot, ot]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [mt, [rt, Ft],
              [Ot, ot]
            ],
            [/(sprint) (\w+)/i],
            [rt, mt, [Ot, qt]],
            [/(kin\.[onetw]{3})/i],
            [
              [mt, /\./g, " "],
              [rt, Pt],
              [Ot, qt]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [mt, [rt, Ht],
              [Ot, ot]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [mt, [rt, Ht],
              [Ot, qt]
            ],
            [/smart-tv.+(samsung)/i],
            [rt, [Ot, It]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [mt, /^/, "SmartTV"],
              [rt, yt],
              [Ot, It]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [rt, ut],
              [Ot, It]
            ],
            [/(apple) ?tv/i],
            [rt, [mt, Dt + " TV"],
              [Ot, It]
            ],
            [/crkey/i],
            [
              [mt, lt + "cast"],
              [rt, st],
              [Ot, It]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [mt, [rt, Bt],
              [Ot, It]
            ],
            [/(shield \w+ tv)/i],
            [mt, [rt, Ft],
              [Ot, It]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [mt, [rt, Nt],
              [Ot, It]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [mt, [rt, wt],
              [Ot, It]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [mt, [rt, xt],
              [Ot, It]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [rt, mt, [Ot, It]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [rt, pp],
              [mt, pp],
              [Ot, It]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [mt, [Ot, It]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Ot, It]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [rt, mt, [Ot, it]],
            [/droid.+; (shield)( bui|\))/i],
            [mt, [rt, Ft],
              [Ot, it]
            ],
            [/(playstation \w+)/i],
            [mt, [rt, wt],
              [Ot, it]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [mt, [rt, Pt],
              [Ot, it]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [mt, [rt, yt],
              [Ot, Qt]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [rt, mt, [Ot, Qt]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [mt, [rt, Zt],
              [Ot, Qt]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [mt, [rt, Dt],
              [Ot, Qt]
            ],
            [/(opwwe\d{3})/i],
            [mt, [rt, nt],
              [Ot, Qt]
            ],
            [/(moto 360)/i],
            [mt, [rt, gt],
              [Ot, Qt]
            ],
            [/(smartwatch 3)/i],
            [mt, [rt, wt],
              [Ot, Qt]
            ],
            [/(g watch r)/i],
            [mt, [rt, ut],
              [Ot, Qt]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [mt, [rt, Ht],
              [Ot, Qt]
            ],
            [/droid.+; (glass) \d/i],
            [mt, [rt, st],
              [Ot, Qt]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [rt, mt, [Ot, Qt]],
            [/; (quest( \d| pro)?)/i],
            [mt, [rt, Vt],
              [Ot, Qt]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [rt, [Ot, Yt]],
            [/(aeobc)\b/i],
            [mt, [rt, Bt],
              [Ot, Yt]
            ],
            [/(homepod).+mac os/i],
            [mt, [rt, Dt],
              [Ot, Yt]
            ],
            [/windows iot/i],
            [
              [Ot, Yt]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [mt, [Ot, qt]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [mt, [Ot, ot]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Ot, ot]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Ot, qt]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [mt, [rt, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [ft, [Tt, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Tt, ft],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [ft, [Tt, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Tt, ft],
            [/ladybird\//i],
            [
              [Tt, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [ft, Tt]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Tt, ft],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Tt, [ft, Lp, Rp]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [ft, Lp, Rp],
              [Tt, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [ft, /_/g, "."],
              [Tt, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Tt, zt],
              [ft, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [ft, Tt],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Tt, /(.+)/, "$1 Touch"], ft
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Tt, ft],
            [/\(bb(10);/i],
            [ft, [Tt, Ct]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [ft, [Tt, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [ft, [Tt, Xt + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [ft, [Tt, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [ft, [Tt, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [ft, [Tt, lt + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Tt, ct], ft
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Tt, ft],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Tt, "Solaris"], ft
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Tt, ft]
          ]
        },
        bp = function(tt, pt) {
          if (typeof tt === Gt && (pt = tt, tt = At), !(this instanceof bp)) return new bp(tt, pt).getResult();
          var ht = typeof Rt !== Ut && Rt.navigator ? Rt.navigator : At,
            Lt = tt || (ht && ht.userAgent ? ht.userAgent : ""),
            it = ht && ht.userAgentData ? ht.userAgentData : At,
            It = pt ? function(tt, pt) {
              var ht = {};
              for (var Lt in tt) pt[Lt] && pt[Lt].length % 2 === 0 ? ht[Lt] = pt[Lt].concat(tt[Lt]) : ht[Lt] = tt[Lt];
              return ht
            }(Ap, pt) : Ap,
            Qt = ht && ht.userAgent == Lt;
          return this.getBrowser = function() {
            var tt, pt = {};
            return pt[Tt] = At, pt[ft] = At, hp.call(pt, Lt, It.browser), pt[kt] = typeof(tt = pt[ft]) === et ? tt.replace(/[^\d\.]/g, "").split(".")[0] : At, Qt && ht && ht.brave && typeof ht.brave.isBrave == bt && (pt[Tt] = "Brave"), pt
          }, this.getCPU = function() {
            var tt = {};
            return tt[Kt] = At, hp.call(tt, Lt, It.cpu), tt
          }, this.getDevice = function() {
            var tt = {};
            return tt[rt] = At, tt[mt] = At, tt[Ot] = At, hp.call(tt, Lt, It.device), Qt && !tt[Ot] && it && it.mobile && (tt[Ot] = qt), Qt && "Macintosh" == tt[mt] && ht && typeof ht.standalone !== Ut && ht.maxTouchPoints && ht.maxTouchPoints > 2 && (tt[mt] = "iPad", tt[Ot] = ot), tt
          }, this.Vr = function() {
            var tt = {};
            return tt[Tt] = At, tt[ft] = At, hp.call(tt, Lt, It.engine), tt
          }, this.getOS = function() {
            var tt = {};
            return tt[Tt] = At, tt[ft] = At, hp.call(tt, Lt, It.os), Qt && !tt[Tt] && it && it.platform && "Unknown" != it.platform && (tt[Tt] = it.platform.replace(/chrome os/i, ct).replace(/macos/i, zt)), tt
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.Vr(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Lt
          }, this.setUA = function(tt) {
            return Lt = typeof tt === et && tt.length > 500 ? pp(tt, 500) : tt, this
          }, this.setUA(Lt), this
        };
      bp.VERSION = "1.0.41", bp.BROWSER = St([Tt, ft, kt]), bp.CPU = St([Kt]), bp.DEVICE = St([mt, rt, Ot, it, qt, It, ot, Qt, Yt]), bp.ENGINE = bp.OS = St([Tt, ft]), typeof pt !== Ut ? (tt.exports && (pt = tt.exports = bp), pt.UAParser = bp) : ht.amdO ? (Lt = function() {
        return bp
      }.call(pt, ht, pt, tt)) === At || (tt.exports = Lt) : typeof Rt !== Ut && (Rt.UAParser = bp);
      var Up = typeof Rt !== Ut && (Rt.jQuery || Rt.Zepto);
      if (Up && !Up.ua) {
        var Gp = new bp;
        Up.ua = Gp.getResult(), Up.ua.get = function() {
          return Gp.getUA()
        }, Up.ua.set = function(tt) {
          Gp.setUA(tt);
          var pt = Gp.getResult();
          for (var ht in pt) Up.ua[ht] = pt[ht]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);