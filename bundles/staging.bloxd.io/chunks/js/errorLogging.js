export const id = 42;
export const ids = [42];
export const modules = {
  9373: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BaseExtension: () => Zg,
      BaseInstrumentation: () => Tg,
      BaseTransport: () => pz,
      CSPInstrumentation: () => sT,
      ConsoleInstrumentation: () => mg,
      ConsoleTransport: () => zz,
      EVENT_CLICK: () => So,
      EVENT_NAVIGATION: () => Ro,
      EVENT_ROUTE_CHANGE: () => Lo,
      EVENT_SESSION_EXTEND: () => so,
      EVENT_SESSION_RESUME: () => yo,
      EVENT_SESSION_START: () => Ao,
      EVENT_VIEW_CHANGED: () => Fo,
      ErrorsInstrumentation: () => cg,
      FetchTransport: () => Rz,
      InternalLoggerLevel: () => ho,
      LogLevel: () => Sg,
      MAX_SESSION_PERSISTENCE_TIME: () => ap,
      NavigationInstrumentation: () => YT,
      Observable: () => vg,
      PerformanceInstrumentation: () => eZ,
      PersistentSessionsManager: () => Po,
      SESSION_EXPIRATION_TIME: () => zp,
      SESSION_INACTIVITY_TIME: () => Op,
      STORAGE_KEY: () => Tp,
      SessionInstrumentation: () => Og,
      TransportItemType: () => oz,
      UserActionInstrumentation: () => yT,
      UserActionState: () => UT,
      VERSION: () => zg,
      ViewInstrumentation: () => wg,
      VolatileSessionsManager: () => Ho,
      WebVitalsInstrumentation: () => WZ,
      allLogLevels: () => Fg,
      browserMeta: () => eT,
      buildStackFrame: () => Dg,
      captureMetas: () => wz,
      createInternalLogger: () => Jz,
      createPromiseBuffer: () => Cz,
      createSession: () => KT,
      deepEqual: () => vo,
      defaultEventDomain: () => Zp,
      defaultExceptionType: () => Jg,
      defaultGlobalObjectKey: () => Lz,
      defaultInternalLoggerLevel: () => eo,
      defaultLogLevel: () => Rg,
      faro: () => Cp,
      genShortID: () => Vo,
      getCurrentTimestamp: () => io,
      getDataFromSafariExtensions: () => Cg,
      getIgnoreUrls: () => tp,
      getInternalFaroFromGlobalObject: () => bp,
      getStackFramesFromError: () => Ug,
      getTransportBody: () => Tz,
      getUrlFromResource: () => fp,
      getWebInstrumentations: () => xT,
      globalObject: () => Ip,
      initializeFaro: () => pO,
      internalGlobalObjectKey: () => lp,
      isArray: () => Lp,
      isBoolean: () => Ap,
      isDomError: () => wp,
      isDomException: () => Pp,
      isElement: () => Yp,
      isElementDefined: () => Hp,
      isEmpty: () => hp,
      isError: () => cp,
      isErrorDefined: () => Wp,
      isErrorEvent: () => Gp,
      isEvent: () => mp,
      isEventDefined: () => Xp,
      isFunction: () => Jp,
      isInstanceOf: () => dp,
      isInt: () => Fp,
      isInternalFaroOnGlobalObject: () => qp,
      isMap: () => Qp,
      isMapDefined: () => xp,
      isNull: () => vp,
      isNumber: () => Rp,
      isObject: () => sp,
      isPrimitive: () => np,
      isRegExp: () => kp,
      isString: () => Sp,
      isSymbol: () => yp,
      isSyntheticEvent: () => Ep,
      isThenable: () => Mp,
      isToString: () => rp,
      isTypeof: () => Up,
      isUndefined: () => Vp,
      makeCoreConfig: () => nz,
      noop: () => Eo,
      osMeta: () => fT,
      parseStacktrace: () => rg,
      sdkMeta: () => NT,
      setInternalFaroOnGlobalObject: () => jp,
      transportItemTypeToBodyKey: () => gz,
      unknownString: () => Gg,
      userActionDataAttribute: () => fZ,
      userActionTimeoutDataAttribute: () => KZ
    });
    const Zp = "browser",
      Tp = "com.grafana.faro.session",
      zp = 144e5,
      Op = 9e5,
      Dp = 1e3,
      ap = Op,
      Bp = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: ap
      };
    const Ip = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof gp.g ? gp.g : "undefined" !== typeof self ? self : void 0;
    const lp = "_faroInternal";

    function bp() {
      return Ip[lp]
    }

    function jp(pp) {
      pp.config.isolate ? pp.internalLogger.debug("Skipping registering internal Faro instance on global object") : (pp.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Ip, lp, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: pp
      }))
    }

    function qp() {
      return lp in Ip
    }
    let Cp = {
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

    function ip(pp, op, gp, Zp, Tp, zp, Op) {
      return op.debug("Initializing Faro"), Cp = {
          api: zp,
          config: gp,
          instrumentations: Op,
          internalLogger: op,
          metas: Zp,
          pause: Tp.pause,
          transports: Tp,
          unpatchedConsole: pp,
          unpause: Tp.unpause
        }, jp(Cp),
        function(pp) {
          if (pp.config.preventGlobalExposure) pp.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (pp.internalLogger.debug(`Registering public faro reference in the global scope using "${pp.config.globalObjectKey}" key`), pp.config.globalObjectKey in Ip) return void pp.internalLogger.warn(`Skipping global registration due to key "${pp.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Ip, pp.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: pp
            })
          }
        }(Cp), Cp
    }

    function Up(pp, op) {
      return typeof pp === op
    }

    function rp(pp, op) {
      return Object.prototype.toString.call(pp) === `[object ${op}]`
    }

    function dp(pp, op) {
      try {
        return pp instanceof op
      } catch (gp) {
        return !1
      }
    }
    const Vp = pp => Up(pp, "undefined"),
      vp = pp => Up(pp, "null"),
      Sp = pp => Up(pp, "string"),
      Rp = pp => Up(pp, "number") && !isNaN(pp) || Up(pp, "bigint"),
      Fp = pp => Rp(pp) && Number.isInteger(pp),
      Ap = pp => Up(pp, "boolean"),
      yp = pp => Up(pp, "symbol"),
      sp = pp => !vp(pp) && Up(pp, "object"),
      Jp = pp => Up(pp, "function"),
      Lp = pp => rp(pp, "Array"),
      kp = pp => rp(pp, "RegExp"),
      Mp = pp => Jp(null === pp || void 0 === pp ? void 0 : pp.then),
      np = pp => !sp(pp) && !Jp(pp),
      Xp = "undefined" !== typeof Event,
      mp = pp => Xp && dp(pp, Event),
      Wp = "undefined" !== typeof Error,
      cp = pp => Wp && dp(pp, Error),
      Gp = pp => rp(pp, "ErrorEvent"),
      wp = pp => rp(pp, "DOMError"),
      Pp = pp => rp(pp, "DOMException"),
      Hp = "undefined" !== typeof Element,
      Yp = pp => Hp && dp(pp, Element),
      xp = "undefined" !== typeof Map,
      Qp = pp => xp && dp(pp, Map),
      Ep = pp => sp(pp) && "nativeEvent" in pp && "preventDefault" in pp && "stopPropagation" in pp;

    function hp(pp) {
      return null == pp || (Lp(pp) || Sp(pp) ? 0 === pp.length : !!sp(pp) && 0 === Object.keys(pp).length)
    }

    function tp() {
      return Cp.transports.transports.flatMap((pp => pp.getIgnoreUrls()))
    }

    function ep() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return tp().some((op => pp && null != pp.match(op)))
    }

    function fp(pp) {
      return Sp(pp) ? pp : pp instanceof URL ? pp.href : !hp(pp) && Jp(null === pp || void 0 === pp ? void 0 : pp.toString) ? pp.toString() : void 0
    }
    const Kp = "sessionStorage",
      Np = "localStorage";

    function po(pp) {
      try {
        let op;
        op = window[pp];
        const gp = "__faro_storage_test__";
        return op.setItem(gp, gp), op.removeItem(gp), !0
      } catch (gp) {
        var op;
        return null === (op = Cp.internalLogger) || void 0 === op || op.info(`Web storage of type ${pp} is not available. Reason: ${gp}`), !1
      }
    }

    function oo(pp, op) {
      return Oo(op) ? window[op].getItem(pp) : null
    }

    function go(pp, op, gp) {
      if (Oo(gp)) try {
        window[gp].setItem(pp, op)
      } catch (Zp) {}
    }

    function Zo(pp, op) {
      Oo(op) && window[op].removeItem(pp)
    }
    const To = po(Np),
      zo = po(Kp);

    function Oo(pp) {
      return pp === Np ? To : pp === Kp && zo
    }

    function Do(pp) {
      return Do = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, Do(pp)
    }

    function ao(pp) {
      var op = function(pp, op) {
        if ("object" != Do(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != Do(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == Do(op) ? op : op + ""
    }

    function Bo(pp, op, gp) {
      return (op = ao(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function Io(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function bo(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? Io(Object(gp), !0).forEach((function(op) {
          Bo(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Io(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }

    function jo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cp;
      var op, gp, Zp;
      const Tp = pp.config.sessionTracking,
        zp = null !== (op = null !== (gp = null === Tp || void 0 === Tp || null === (Zp = Tp.sampler) || void 0 === Zp ? void 0 : Zp.call(Tp, {
          metas: pp.metas.value
        })) && void 0 !== gp ? gp : null === Tp || void 0 === Tp ? void 0 : Tp.samplingRate) && void 0 !== op ? op : 1,
        Op = "number" === typeof zp ? function(pp) {
          return Math.min(1, Math.max(0, pp))
        }(zp) : 0;
      if (!(Op > 0)) return !1;
      if (1 === Op) return !0;
      try {
        const pp = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === pp || void 0 === pp ? void 0 : pp.getRandomValues)) {
          const op = new Uint32Array(1);
          return pp.getRandomValues(op), op[0] / Math.pow(2, 32) < Op
        }
      } catch (Dp) {}
      return Math.random() < Op
    }

    function qo() {
      return Date.now()
    }

    function Co() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function io() {
      return (new Date).toISOString()
    }

    function Uo(pp) {
      return new Date(pp).toISOString()
    }
    const ro = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Vo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const op = new Uint32Array(pp),
        gp = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === gp || void 0 === gp ? void 0 : gp.getRandomValues) gp.getRandomValues(op);
      else
        for (let Tp = 0; Tp < pp; Tp++) op[Tp] = Math.floor(4294967296 * Math.random());
      let Zp = "";
      for (let Tp = 0; Tp < pp; Tp++) Zp += ro[op[Tp] % 59];
      return Zp
    }

    function vo(pp, op) {
      if (pp === op) return !0;
      if (Up(pp, "number") && isNaN(pp)) return Up(op, "number") && isNaN(op);
      const gp = Lp(pp),
        Zp = Lp(op);
      if (gp !== Zp) return !1;
      if (gp && Zp) {
        const gp = pp.length;
        if (gp !== op.length) return !1;
        for (let Zp = gp; 0 !== Zp--;)
          if (!vo(pp[Zp], op[Zp])) return !1;
        return !0
      }
      const Tp = sp(pp),
        zp = sp(op);
      if (Tp !== zp) return !1;
      if (pp && op && Tp && zp) {
        const gp = Object.keys(pp),
          Zp = Object.keys(op);
        if (gp.length !== Zp.length) return !1;
        for (let pp of gp)
          if (!Zp.includes(pp)) return !1;
        for (let Tp of gp)
          if (!vo(pp[Tp], op[Tp])) return !1;
        return !0
      }
      return !1
    }
    const So = "click",
      Ro = "navigation",
      Fo = "view_changed",
      Ao = "session_start",
      yo = "session_resume",
      so = "session_extend",
      Jo = "service_name_override",
      Lo = "route_change";

    function ko() {
      let {
        sessionId: pp,
        started: op,
        lastActivity: gp,
        isSampled: Zp = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Tp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cp;
      var zp;
      const Op = qo(),
        Dp = null === (zp = Tp.config) || void 0 === zp || null === (zp = zp.sessionTracking) || void 0 === zp ? void 0 : zp.generateSessionId;
      return null == pp && (pp = "function" === typeof Dp ? Dp() : Vo()), {
        sessionId: pp,
        lastActivity: null !== gp && void 0 !== gp ? gp : Op,
        started: null !== op && void 0 !== op ? op : Op,
        isSampled: Zp
      }
    }

    function Mo(pp) {
      if (null == pp) return !1;
      const op = qo();
      return op - pp.started < 144e5 && op - pp.lastActivity < Op
    }

    function no(pp) {
      let {
        fetchUserSession: op,
        storeUserSession: gp,
        adoptSession: Zp,
        updateInterval: Tp = 0
      } = pp, Dp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cp, ap = 0;
      return function() {
        let {
          forceSessionExtend: pp = !1,
          refreshActivity: Bp = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Ip, lp;
        if (!op || !gp) return;
        const bp = qo();
        if (!pp && bp < ap && ap - bp <= Tp) return;
        const jp = Dp.config.sessionTracking,
          qp = null === jp || void 0 === jp ? void 0 : jp.persistent;
        if (qp && !To || !qp && !zo) return;
        const Cp = op();
        if (ap = Math.min(bp + Tp, (null !== (Ip = null === Cp || void 0 === Cp ? void 0 : Cp.started) && void 0 !== Ip ? Ip : bp) + zp, (null !== (lp = null === Cp || void 0 === Cp ? void 0 : Cp.lastActivity) && void 0 !== lp ? lp : bp) + Op), !1 === pp && Mo(Cp)) {
          var ip;
          Bp && gp(bo(bo({}, Cp), {}, {
            lastActivity: bp
          }));
          const pp = null === (ip = Dp.metas.value.session) || void 0 === ip ? void 0 : ip.id;
          null != Zp && null != Cp.sessionMeta && Cp.sessionId !== pp && Zp(Cp.sessionMeta)
        } else {
          var Up, rp, dp;
          let pp = mo(ko({
            isSampled: jo(Dp)
          }, Dp), Cp, Dp);
          ap = bp + Tp, gp(pp), null === (Up = Dp.api) || void 0 === Up || Up.setSession(pp.sessionMeta), null === jp || void 0 === jp || null === (rp = jp.onSessionChange) || void 0 === rp || rp.call(jp, null !== (dp = null === Cp || void 0 === Cp ? void 0 : Cp.sessionMeta) && void 0 !== dp ? dp : null, pp.sessionMeta)
        }
      }
    }

    function Xo(pp) {
      let op, {
          fetchUserSession: gp,
          storeUserSession: Zp,
          updateInterval: Tp = 0
        } = pp,
        zp = 0;
      return pp => {
        const Op = qo();
        if (pp === op && Op < zp && zp - Op <= Tp) return;
        op = pp, zp = Op + Tp;
        const Dp = gp();
        (null === Dp || void 0 === Dp ? void 0 : Dp.sessionId) === pp && Mo(Dp) && Zp(bo(bo({}, Dp), {}, {
          lastActivity: Op
        }))
      }
    }

    function mo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cp;
      var Zp, Tp, zp, Op, Dp, ap;
      const Bp = bo(bo({}, pp), {}, {
          sessionMeta: {
            id: pp.sessionId,
            attributes: co(bo(bo(bo({}, null === (Zp = gp.config.sessionTracking) || void 0 === Zp || null === (Zp = Zp.session) || void 0 === Zp ? void 0 : Zp.attributes), null !== (Tp = null === (zp = gp.metas.value.session) || void 0 === zp ? void 0 : zp.attributes) && void 0 !== Tp ? Tp : {}), {}, {
              isSampled: pp.isSampled.toString()
            }))
          }
        }),
        Ip = null !== (Op = null === (Dp = gp.metas.value.session) || void 0 === Dp ? void 0 : Dp.overrides) && void 0 !== Op ? Op : null === op || void 0 === op || null === (ap = op.sessionMeta) || void 0 === ap ? void 0 : ap.overrides;
      hp(Ip) || (Bp.sessionMeta.overrides = Ip);
      const lp = null === op || void 0 === op ? void 0 : op.sessionId;
      return null != lp && (Bp.sessionMeta.attributes.previousSession = lp), Bp
    }

    function Wo(pp) {
      let {
        fetchUserSession: op,
        storeUserSession: gp
      } = pp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cp, Tp = !1;
      return function(pp) {
        if (Tp) return;
        const zp = pp.session,
          Op = op();
        let Dp = null === zp || void 0 === zp ? void 0 : zp.id;
        const ap = null === zp || void 0 === zp ? void 0 : zp.attributes,
          Bp = null === zp || void 0 === zp ? void 0 : zp.overrides,
          Ip = null === Op || void 0 === Op ? void 0 : Op.sessionMeta,
          lp = null === Ip || void 0 === Ip ? void 0 : Ip.overrides,
          bp = !!Bp && !vo(Bp, lp),
          jp = !!ap && !vo(ap, null === Ip || void 0 === Ip ? void 0 : Ip.attributes);
        if (zp && Dp !== (null === Op || void 0 === Op ? void 0 : Op.sessionId) || jp || bp) {
          var qp, Cp;
          const pp = null != Op && Dp === Op.sessionId,
            op = mo(pp ? Op : ko({
              sessionId: Dp,
              isSampled: jo(Zp)
            }, Zp), Op, Zp),
            zp = null === Op || void 0 === Op || null === (qp = Op.sessionMeta) || void 0 === qp || null === (qp = qp.attributes) || void 0 === qp ? void 0 : qp.previousSession;
          pp && null != zp && zp !== op.sessionId && (op.sessionMeta.attributes.previousSession = zp), (null === (Cp = op.sessionMeta.attributes) || void 0 === Cp ? void 0 : Cp.previousSession) === op.sessionId && delete op.sessionMeta.attributes.previousSession, gp(op),
            function(pp, op) {
              let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Tp, zp, Op;
              if (!op) return;
              const Dp = gp.serviceName,
                ap = null !== (Tp = null !== (zp = Zp.serviceName) && void 0 !== zp ? zp : null === (Op = pp.metas.value.app) || void 0 === Op ? void 0 : Op.name) && void 0 !== Tp ? Tp : "";
              Dp && Dp !== ap && pp.api.pushEvent(Jo, {
                serviceName: Dp,
                previousServiceName: ap
              })
            }(Zp, bp, Bp, lp), Tp = !0;
          try {
            Zp.api.setSession(op.sessionMeta)
          } finally {
            Tp = !1
          }
        }
      }
    }

    function co(pp) {
      const op = {};
      for (const gp of Object.keys(pp)) {
        const Zp = pp[gp];
        void 0 !== Zp && (op[gp] = Zp)
      }
      return op
    }

    function Go() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== pp && void 0 !== pp ? pp : {}, function() {
        const pp = new WeakSet;
        return function(op, gp) {
          if (sp(gp) && null !== gp) {
            if (pp.has(gp)) return null;
            pp.add(gp)
          }
          return gp
        }
      }())
    }

    function wo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const op = {};
      for (const [gp, Zp] of Object.entries(pp)) op[gp] = sp(Zp) && null !== Zp ? Go(Zp) : String(Zp);
      return op
    }
    var Po = class pp {
      constructor() {
        var op = this;
        let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cp;
        this.context = gp, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = pp => {
          this.adopting = !0;
          try {
            var op;
            null === (op = this.context.api) || void 0 === op || op.setSession(pp)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: pp = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return op.updateUserSession({
            refreshActivity: pp
          })
        }, this.recordActivity = Xo({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession,
          updateInterval: Dp
        }), this.updateUserSession = no({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Dp
        }, gp), this.init()
      }
      static removeUserSession() {
        Zo(Tp, pp.storageTypeLocal)
      }
      static storeUserSession(op) {
        go(Tp, Go(op), pp.storageTypeLocal)
      }
      static fetchUserSession() {
        const op = oo(Tp, pp.storageTypeLocal);
        return op ? JSON.parse(op) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var pp;
            this.updateSession({
              refreshActivity: !1
            });
            const op = null === (pp = this.context.api) || void 0 === pp || null === (pp = pp.getSession()) || void 0 === pp ? void 0 : pp.id;
            op && this.recordActivity(op)
          }
        })), this.context.metas.addListener(Wo({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession
        }, this.context))
      }
    };
    Po.storageTypeLocal = Np;
    var Ho = class pp {
      constructor() {
        var op = this;
        let gp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cp;
        this.context = gp, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: pp = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return op.updateUserSession({
            refreshActivity: pp
          })
        }, this.recordActivity = Xo({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession,
          updateInterval: Dp
        }), this.updateUserSession = no({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession,
          updateInterval: Dp
        }, gp), this.init()
      }
      static removeUserSession() {
        Zo(Tp, pp.storageTypeSession)
      }
      static storeUserSession(op) {
        go(Tp, Go(op), pp.storageTypeSession)
      }
      static fetchUserSession() {
        const op = oo(Tp, pp.storageTypeSession);
        return op ? JSON.parse(op) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var pp;
            this.updateSession({
              refreshActivity: !1
            });
            const op = null === (pp = this.context.api) || void 0 === pp || null === (pp = pp.getSession()) || void 0 === pp ? void 0 : pp.id;
            op && this.recordActivity(op)
          }
        })), this.context.metas.addListener(Wo({
          fetchUserSession: pp.fetchUserSession,
          storeUserSession: pp.storeUserSession
        }, this.context))
      }
    };
    Ho.storageTypeSession = Kp;
    const uo = new WeakMap;

    function Yo(pp) {
      let op = uo.get(pp);
      if (!op) {
        let gp = [],
          Zp = [];
        op = {
          addSessionUpdateListener: pp => {
            gp.push(pp)
          },
          removeSessionUpdateListener: pp => {
            gp = gp.filter((op => op !== pp))
          },
          notifySessionUpdate: pp => {
            gp.forEach((op => op(pp)))
          },
          shouldCapture: () => Zp.every((pp => pp())),
          addCaptureFilter: pp => {
            Zp.push(pp)
          },
          removeCaptureFilter: pp => {
            Zp = Zp.filter((op => op !== pp))
          }
        }, uo.set(pp, op)
      }
      return op
    }
    var xo = class {
      constructor(pp, op, gp) {
        this.metas = pp, this.transports = op, this.onActivate = gp, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = pp => {
          var op, gp, Zp;
          const Tp = this.pending;
          var zp, Op;
          if ("overrides" === pp.type) return void(this.pending = {
            reset: null !== (zp = null === Tp || void 0 === Tp ? void 0 : Tp.reset) && void 0 !== zp && zp,
            inheritOverrides: null === (Op = null === Tp || void 0 === Tp ? void 0 : Tp.inheritOverrides) || void 0 === Op || Op,
            session: bo(bo({}, null === Tp || void 0 === Tp ? void 0 : Tp.session), {}, {
              overrides: bo(bo({}, null === Tp || void 0 === Tp ? void 0 : Tp.session.overrides), pp.overrides)
            })
          });
          const Dp = pp.session,
            ap = hp(Dp) || null != Dp && "id" in Dp && !Dp.id,
            Bp = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.overrides) && void 0 !== op ? op : null === Tp || void 0 === Tp ? void 0 : Tp.session.overrides;
          this.pending = {
            reset: ap || !(null === Dp || void 0 === Dp ? void 0 : Dp.id) && null !== (gp = null === Tp || void 0 === Tp ? void 0 : Tp.reset) && void 0 !== gp && gp,
            inheritOverrides: !(!pp.overrides && void 0 !== (null === Dp || void 0 === Dp ? void 0 : Dp.overrides)) && (null === (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.inheritOverrides) || void 0 === Zp || Zp),
            session: {
              id: null === Dp || void 0 === Dp ? void 0 : Dp.id,
              attributes: (null === Dp || void 0 === Dp ? void 0 : Dp.attributes) && bo({}, Dp.attributes),
              overrides: pp.overrides ? bo(bo({}, null === Tp || void 0 === Tp ? void 0 : Tp.session.overrides), pp.overrides) : Bp && bo({}, Bp)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var pp, op;
        this.waiting = !0, Yo(this.metas).addSessionUpdateListener(this.recordUpdate), Yo(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (pp = (op = this.metas).addCaptureListener) || void 0 === pp || pp.call(op, this.activate), this.activate()
      }
      destroy() {
        var pp, op;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Yo(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (pp = (op = this.metas).removeCaptureListener) || void 0 === pp || pp.call(op, this.activate), Yo(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Qo(pp) {
      return (null === pp || void 0 === pp ? void 0 : pp.persistent) ? Po : Ho
    }

    function Eo() {}
    let ho = function(pp) {
      return pp[pp.OFF = 0] = "OFF", pp[pp.ERROR = 1] = "ERROR", pp[pp.WARN = 2] = "WARN", pp[pp.INFO = 3] = "INFO", pp[pp.VERBOSE = 4] = "VERBOSE", pp
    }({});
    const to = {
        debug: Eo,
        error: Eo,
        info: Eo,
        prefix: "Faro",
        warn: Eo
      },
      eo = 1;

    function fo(pp) {
      return fo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, fo(pp)
    }

    function Ko(pp) {
      var op = function(pp, op) {
        if ("object" != fo(pp) || !pp) return pp;
        var gp = pp[Symbol.toPrimitive];
        if (void 0 !== gp) {
          var Zp = gp.call(pp, op || "default");
          if ("object" != fo(Zp)) return Zp;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === op ? String : Number)(pp)
      }(pp, "string");
      return "symbol" == fo(op) ? op : op + ""
    }

    function No(pp, op, gp) {
      return (op = Ko(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function pg(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function og(pp) {
      for (var op = 1; op < arguments.length; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? pg(Object(gp), !0).forEach((function(op) {
          No(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : pg(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }
    const gg = og({}, console);
    var Zg = class {
        constructor() {
          this.unpatchedConsole = gg, this.internalLogger = to, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.internalLogger.debug(`${this.name}\n`, ...op)
        }
        logInfo() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.internalLogger.info(`${this.name}\n`, ...op)
        }
        logWarn() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.internalLogger.warn(`${this.name}\n`, ...op)
        }
        logError() {
          for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
          this.internalLogger.error(`${this.name}\n`, ...op)
        }
      },
      Tg = class extends Zg {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const zg = "2.12.1";
    var Og = class extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = zg, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(pp) {
        var op;
        const gp = pp.session;
        if (gp && gp.id !== (null === (op = this.notifiedSession) || void 0 === op ? void 0 : op.id)) {
          var Zp;
          if (this.isAdoptingSession()) return void(this.notifiedSession = gp);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Zp = gp.attributes) || void 0 === Zp ? void 0 : Zp.previousSession)) return this.api.pushEvent(so, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = gp);
          this.notifiedSession = gp, this.api.pushEvent(Ao, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(pp, op, gp) {
        const Zp = null === gp || void 0 === gp ? void 0 : gp.session;
        let Tp, zp, Op = pp.fetchUserSession();
        if (op.persistent && op.maxSessionPersistenceTime && Op) {
          const pp = qo();
          Op.lastActivity < pp - op.maxSessionPersistenceTime && (Po.removeUserSession(), Op = null)
        }
        const Dp = Mo(Op);
        if ((null === gp || void 0 === gp ? void 0 : gp.reset) || !Dp || (null === Zp || void 0 === Zp ? void 0 : Zp.id) && Zp.id !== (null === Op || void 0 === Op ? void 0 : Op.sessionId)) {
          var ap, Bp, Ip, lp, bp, jp;
          zp = ko({
            sessionId: (null === gp || void 0 === gp ? void 0 : gp.reset) ? void 0 : null !== (ap = null === Zp || void 0 === Zp ? void 0 : Zp.id) && void 0 !== ap ? ap : null === (Bp = op.session) || void 0 === Bp ? void 0 : Bp.id,
            isSampled: jo(this)
          }, this);
          const pp = zp.sessionId,
            qp = gp && Dp ? null === Op || void 0 === Op || null === (Ip = Op.sessionMeta) || void 0 === Ip ? void 0 : Ip.overrides : void 0,
            Cp = qp ? bo(bo({}, null === (lp = op.session) || void 0 === lp ? void 0 : lp.overrides), qp) : null === (bp = op.session) || void 0 === bp ? void 0 : bp.overrides;
          zp.sessionMeta = bo({
            id: pp,
            attributes: bo({
              isSampled: zp.isSampled.toString()
            }, null === (jp = op.session) || void 0 === jp ? void 0 : jp.attributes)
          }, Cp ? {
            overrides: Cp
          } : {}), Tp = Ao
        } else {
          var qp, Cp;
          const pp = null === Op || void 0 === Op ? void 0 : Op.sessionId;
          zp = ko({
            sessionId: pp,
            isSampled: Op.isSampled || !1,
            started: null === Op || void 0 === Op ? void 0 : Op.started
          }, this);
          const gp = null === Op || void 0 === Op ? void 0 : Op.sessionMeta,
            Zp = bo(bo({}, null === (qp = op.session) || void 0 === qp ? void 0 : qp.overrides), null === gp || void 0 === gp ? void 0 : gp.overrides);
          zp.sessionMeta = bo(bo({}, op.session), {}, {
            id: pp,
            attributes: bo(bo(bo({}, null === (Cp = op.session) || void 0 === Cp ? void 0 : Cp.attributes), null === gp || void 0 === gp ? void 0 : gp.attributes), {}, {
              isSampled: zp.isSampled.toString()
            }),
            overrides: Zp
          }), Tp = yo
        }
        var ip;
        if (Zp && (zp.sessionMeta = bo(bo({}, zp.sessionMeta), {}, {
            attributes: bo(bo(bo({}, null === (ip = zp.sessionMeta) || void 0 === ip ? void 0 : ip.attributes), Zp.attributes), {}, {
              isSampled: zp.isSampled.toString()
            })
          }), Zp.overrides)) {
          const pp = (null === gp || void 0 === gp ? void 0 : gp.inheritOverrides) ? bo(bo({}, zp.sessionMeta.overrides), Zp.overrides) : Zp.overrides;
          Object.keys(pp).length > 0 ? zp.sessionMeta.overrides = pp : delete zp.sessionMeta.overrides
        }
        return {
          initialSession: zp,
          lifecycleType: Tp
        }
      }
      registerBeforeSendHook(pp) {
        var op;
        this.beforeSendHook = op => {
          var gp, Zp;
          const Tp = null === (gp = op.meta.session) || void 0 === gp ? void 0 : gp.id;
          Tp && !this.transports.isPaused() && pp(Tp);
          const zp = null === (Zp = op.meta.session) || void 0 === Zp ? void 0 : Zp.attributes;
          if (zp && "true" === (null === zp || void 0 === zp ? void 0 : zp.isSampled)) {
            var Op;
            let pp = JSON.parse(JSON.stringify(op));
            const gp = null === (Op = pp.meta.session) || void 0 === Op ? void 0 : Op.attributes;
            var Dp;
            if (null === gp || void 0 === gp || delete gp.isSampled, 0 === Object.keys(null !== gp && void 0 !== gp ? gp : {}).length) null === (Dp = pp.meta.session) || void 0 === Dp || delete Dp.attributes;
            return pp
          }
          return null
        }, null === (op = this.transports) || void 0 === op || op.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var pp;
        this.logDebug("init session instrumentation");
        const op = document.prerendering;
        var gp;
        if ((null === (pp = this.config.sessionTracking) || void 0 === pp ? void 0 : pp.enabled) && (op || this.prerenderSession)) return null !== (gp = this.prerenderSession) && void 0 !== gp || (this.prerenderSession = new xo(this.metas, this.transports, (pp => {
          this.prerenderSession = void 0, this.initializeSession(pp)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(pp) {
        const op = this.config.sessionTracking;
        if (null === op || void 0 === op ? void 0 : op.enabled) {
          var gp, Zp;
          const Tp = Qo(op),
            zp = new Tp(this);
          this.isAdoptingSession = zp.isAdopting, this.registerBeforeSendHook(zp.recordActivity);
          const {
            initialSession: Op,
            lifecycleType: Dp
          } = this.createInitialSession(Tp, op, pp);
          Tp.storeUserSession(Op);
          const ap = Op.sessionMeta;
          this.notifiedSession = ap, this.api.setSession(ap), this.captureListener = () => {
            this.transports.isPaused() || zp.updateSession({
              refreshActivity: !1
            })
          }, null === (gp = (Zp = this.metas).addCaptureListener) || void 0 === gp || gp.call(Zp, this.captureListener), Dp === Ao && this.api.pushEvent(Ao, {}, void 0, {
            skipDedupe: !0
          }), Dp === yo && this.api.pushEvent(yo, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var pp, op, gp;
        (null === (pp = this.prerenderSession) || void 0 === pp || pp.destroy(), this.captureListener) && (null === (op = (gp = this.metas).removeCaptureListener) || void 0 === op || op.call(gp, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Dg(pp, op, gp, Zp) {
      const Tp = {
        filename: pp || document.location.href,
        function: op || "?"
      };
      return void 0 !== gp && (Tp.lineno = gp), void 0 !== Zp && (Tp.colno = Zp), Tp
    }
    const ag = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Bg = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ig = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      lg = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      bg = "safari-extension",
      jg = "safari-web-extension",
      qg = /Minified React error #\d+;/i;

    function Cg(pp, op) {
      const gp = null === pp || void 0 === pp ? void 0 : pp.includes(bg),
        Zp = !gp && (null === pp || void 0 === pp ? void 0 : pp.includes("safari-web-extension"));
      return gp || Zp ? [(null === pp || void 0 === pp ? void 0 : pp.includes("@")) ? pp.split("@")[0] : pp, gp ? `${bg}:${op}` : `${jg}:${op}`] : [pp, op]
    }
    const ig = 1024;

    function Ug(pp) {
      let op = [];
      pp.stacktrace ? op = pp.stacktrace.split("\n").filter(((pp, op) => op % 2 === 0)) : pp.stack && (op = pp.stack.split("\n"));
      const gp = op.reduce(((op, gp, Zp) => {
        if (gp.length > ig) return op;
        let Tp, zp, Op, Dp, ap;
        if (Tp = ag.exec(gp)) {
          if (zp = Tp[1], Op = Tp[2], Dp = Tp[3], ap = Tp[4], null === Op || void 0 === Op ? void 0 : Op.startsWith("eval")) {
            const pp = Bg.exec(Op);
            pp && (Op = pp[1], Dp = pp[2], ap = pp[3])
          }
          Op = (null === Op || void 0 === Op ? void 0 : Op.startsWith("address at ")) ? Op.substring(11) : Op, [zp, Op] = Cg(zp, Op)
        } else if (Tp = Ig.exec(gp)) {
          if (zp = Tp[1], Op = Tp[3], Dp = Tp[4], ap = Tp[5], Op && Op.includes(" > eval")) {
            const pp = lg.exec(Op);
            pp && (zp = zp || "eval", Op = pp[1], Dp = pp[2])
          } else 0 === Zp && !ap && Rp(pp.columnNumber) && (ap = String(pp.columnNumber + 1));
          [zp, Op] = Cg(zp, Op)
        }
        return (Op || zp) && op.push(Dg(Op, zp, Dp ? Number(Dp) : void 0, ap ? Number(ap) : void 0)), op
      }), []);
      return qg.test(pp.message) ? gp.slice(1) : gp
    }

    function rg(pp) {
      return {
        frames: Ug(pp)
      }
    }
    const dg = "http-request-start",
      Vg = "http-request-end";
    var vg = class pp {
      constructor() {
        this.subscribers = []
      }
      subscribe(pp) {
        return this.subscribers.push(pp), {
          unsubscribe: () => this.unsubscribe(pp)
        }
      }
      unsubscribe(pp) {
        this.subscribers = this.subscribers.filter((op => op !== pp))
      }
      notify(pp) {
        this.subscribers.forEach((op => op(pp)))
      }
      first() {
        const op = new pp,
          gp = pp => {
            op.notify(pp), Zp.unsubscribe()
          },
          Zp = this.subscribe(gp),
          Tp = op.unsubscribe.bind(op);
        return this.withUnsubscribeOverride(op, Tp, gp)
      }
      takeWhile(op) {
        const gp = new pp,
          Zp = pp => {
            op(pp) ? gp.notify(pp) : gp.unsubscribe(Zp)
          };
        this.subscribe(Zp);
        const Tp = gp.unsubscribe.bind(gp);
        return this.withUnsubscribeOverride(gp, Tp, Zp)
      }
      filter(op) {
        const gp = new pp,
          Zp = pp => {
            op(pp) && gp.notify(pp)
          };
        this.subscribe(Zp);
        const Tp = gp.unsubscribe.bind(gp);
        return this.withUnsubscribeOverride(gp, Tp, Zp)
      }
      merge() {
        const op = new pp,
          gp = [];
        for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
        Tp.forEach((pp => {
          const Zp = pp.subscribe((pp => {
            op.notify(pp)
          }));
          gp.push(Zp)
        }));
        const Op = op.unsubscribeAll.bind(op);
        return op.unsubscribe = () => {
          gp.forEach((pp => pp.unsubscribe())), Op()
        }, op
      }
      withUnsubscribeOverride(pp, op, gp) {
        return pp.unsubscribe = pp => {
          op(pp), this.unsubscribe(gp)
        }, pp
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Sg = function(pp) {
      return pp.TRACE = "trace", pp.DEBUG = "debug", pp.INFO = "info", pp.LOG = "log", pp.WARN = "warn", pp.ERROR = "error", pp
    }({});
    const Rg = "log",
      Fg = ["trace", "debug", "info", "log", "warn", "error"];
    let Ag, yg = !1;
    const sg = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Jg = "Error",
      Lg = pp => pp.map((pp => sp(pp) ? Go(pp) : String(pp))).join(" ");

    function kg(pp) {
      let op, gp, Zp, Tp, zp = [];
      if (Gp(pp) && pp.error) op = pp.error.message, gp = pp.error.name, zp = Ug(pp.error);
      else if ((Zp = wp(pp)) || Pp(pp)) {
        const {
          name: Tp,
          message: zp
        } = pp;
        gp = null !== Tp && void 0 !== Tp ? Tp : Zp ? "DOMError" : "DOMException", op = zp ? `${gp}: ${zp}` : gp
      } else cp(pp) ? (gp = pp.name, op = pp.message, zp = Ug(pp)) : (sp(pp) || (Tp = mp(pp))) && (gp = Tp ? pp.constructor.name : void 0, op = `Non-Error exception captured with keys: ${Object.keys(pp)}`);
      return [op, gp, zp]
    }

    function Mg(pp) {
      const [op, gp, Zp, Tp, zp] = pp;
      let Op, Dp, ap = [];
      const Bp = Sp(op),
        Ip = Dg(gp, "?", Zp, Tp);
      return zp || !Bp ? ([Op, Dp, ap] = kg(null !== zp && void 0 !== zp ? zp : op), 0 === ap.length && (ap = [Ip])) : Bp && ([Op, Dp] = function(pp) {
        var op, gp;
        const Zp = pp.match(sg),
          Tp = null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== op ? op : Jg;
        return [null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp[2]) && void 0 !== gp ? gp : pp, Tp]
      }(op), ap = [Ip]), {
        value: Op,
        type: Dp,
        stackFrames: ap
      }
    }

    function ng(pp, op) {
      return cp(pp[0]) ? Mg(pp) : {
        value: op(pp)
      }
    }
    const Xg = pp => pp.map((pp => {
      try {
        return String(pp)
      } catch (op) {
        return ""
      }
    })).join(" ");
    var mg = class pp extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = zg, this.errorSerializer = Xg
      }
      initialize() {
        var op, gp;
        const Zp = this.config.consoleInstrumentation,
          Tp = (null === Zp || void 0 === Zp ? void 0 : Zp.serializeErrors) || !!(null === Zp || void 0 === Zp ? void 0 : Zp.errorSerializer);
        this.errorSerializer = Tp ? null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.errorSerializer) && void 0 !== op ? op : Lg : Xg;
        const zp = null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.disabledLevels) && void 0 !== gp ? gp : pp.defaultDisabledLevels,
          Op = function(pp) {
            if (Ag || (Ag = new vg), !yg) {
              const op = null !== pp && void 0 !== pp ? pp : gg;
              Fg.forEach((pp => {
                console[pp] = function() {
                  for (var gp, Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
                  Ag.notify({
                    type: "console",
                    level: pp,
                    args: Tp
                  }), null === (gp = op[pp]) || void 0 === gp || gp.apply(console, Tp)
                }
              })), yg = !0
            }
            return Ag
          }(this.unpatchedConsole);
        this.subscription = Op.subscribe((op => {
          let {
            level: gp,
            args: Tp
          } = op;
          if (!zp.includes(gp)) try {
            if (gp !== Sg.ERROR || (null === Zp || void 0 === Zp ? void 0 : Zp.consoleErrorAsLog))
              if (gp === Sg.ERROR && (null === Zp || void 0 === Zp ? void 0 : Zp.consoleErrorAsLog)) {
                const {
                  value: op,
                  type: Zp,
                  stackFrames: zp
                } = ng(Tp, this.errorSerializer);
                this.api.pushLog(op ? [pp.consoleErrorPrefix + op] : Tp, {
                  level: gp,
                  context: {
                    value: null !== op && void 0 !== op ? op : "",
                    type: null !== Zp && void 0 !== Zp ? Zp : "",
                    stackFrames: (null === zp || void 0 === zp ? void 0 : zp.length) ? Lg(zp) : ""
                  }
                })
              } else this.api.pushLog(Tp, {
                level: gp
              });
            else {
              const {
                value: op,
                type: gp,
                stackFrames: Zp
              } = ng(Tp, this.errorSerializer);
              if (op && !gp && !Zp) return void this.api.pushError(new Error(pp.consoleErrorPrefix + op));
              this.api.pushError(new Error(pp.consoleErrorPrefix + op), {
                type: gp,
                stackFrames: Zp
              })
            }
          } catch (Op) {
            this.logError(Op)
          }
        }))
      }
      destroy() {
        var pp;
        null === (pp = this.subscription) || void 0 === pp || pp.unsubscribe(), this.subscription = void 0
      }
    };
    mg.defaultDisabledLevels = [Sg.DEBUG, Sg.TRACE, Sg.LOG], mg.consoleErrorPrefix = "console.error: ";
    const Wg = [];
    var cg = class extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = zg
      }
      initialize() {
        this.logDebug("Initializing"),
          function(pp) {
            const op = window.onerror;
            window.onerror = function() {
              for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
              try {
                const {
                  value: op,
                  type: gp,
                  stackFrames: Tp
                } = Mg(Zp), zp = Zp[4];
                if (op) {
                  const Zp = {
                    type: gp,
                    stackFrames: Tp
                  };
                  null != zp && (Zp.originalError = zp), pp.pushError(new Error(op), Zp)
                }
              } finally {
                null === op || void 0 === op || op.apply(window, Zp)
              }
            }
          }(this.api),
          function(pp) {
            const op = op => {
              var gp;
              let Zp, Tp, zp = op;
              if (zp.reason) zp = op.reason;
              else if (null === (gp = op.detail) || void 0 === gp ? void 0 : gp.reason) {
                var Op;
                zp = null === (Op = op.detail) || void 0 === Op ? void 0 : Op.reason
              }
              let Dp = [];
              np(zp) ? (Zp = `Non-Error promise rejection captured with value: ${String(zp)}`, Tp = "UnhandledRejection") : [Zp, Tp, Dp] = kg(zp), Zp && pp.pushError(new Error(Zp), {
                type: Tp,
                stackFrames: Dp
              })
            };
            window.addEventListener("unhandledrejection", op), Wg.push(op)
          }(this.api)
      }
    };
    const Gg = "unknown";
    var wg = class extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = zg, this.waitingForActivation = !1, this.sendViewChangedEvent = pp => {
          var op;
          if (this.waitingForActivation || document.prerendering) return;
          const gp = pp.view;
          if (gp && gp.name !== (null === (op = this.notifiedView) || void 0 === op ? void 0 : op.name)) {
            var Zp, Tp, zp;
            const pp = null !== (Zp = null === (Tp = this.notifiedView) || void 0 === Tp ? void 0 : Tp.name) && void 0 !== Zp ? Zp : Gg;
            this.notifiedView = gp, this.api.pushEvent(Fo, {
              fromView: pp,
              toView: null !== (zp = gp.name) && void 0 !== zp ? zp : Gg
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
    class Pg {
      t;
      o = 0;
      i = [];
      l(pp) {
        if (pp.hadRecentInput) return;
        const op = this.i[0],
          gp = this.i.at(-1);
        this.o && op && gp && pp.startTime - gp.startTime < 1e3 && pp.startTime - op.startTime < 5e3 ? (this.o += pp.value, this.i.push(pp)) : (this.o = pp.value, this.i = [pp]), this.t?.(pp)
      }
    }
    const Hg = () => {
        const pp = performance.getEntriesByType("navigation")[0];
        if (pp && pp.responseStart > 0 && pp.responseStart < performance.now()) return pp
      },
      ug = pp => {
        if ("loading" === document.readyState) return "loading";
        const op = Hg();
        if (op) {
          if (pp < op.domInteractive) return "loading";
          if (0 === op.domContentLoadedEventStart || pp < op.domContentLoadedEventStart) return "dom-interactive";
          if (0 === op.domComplete || pp < op.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Yg = pp => {
        const op = pp.nodeName;
        return 1 === pp.nodeType ? op.toLowerCase() : op.toUpperCase().replace(/^#/, "")
      },
      xg = pp => {
        let op = "";
        try {
          for (; 9 !== pp?.nodeType;) {
            const gp = pp,
              Zp = gp.id ? "#" + gp.id : [Yg(gp), ...Array.from(gp.classList ?? []).sort()].join(".");
            if (op.length + Zp.length > 99) return op || Zp;
            if (op = op ? Zp + ">" + op : Zp, gp.id) break;
            pp = gp.parentNode
          }
        } catch {}
        return op
      },
      Qg = new WeakMap;

    function Eg(pp, op) {
      let gp = Qg.get(op);
      return gp || (gp = new WeakMap, Qg.set(op, gp)), gp.get(pp) || gp.set(pp, new op), gp.get(pp)
    }
    let hg = -1;
    const tg = () => hg,
      eg = pp => {
        addEventListener("pageshow", (op => {
          op.persisted && (hg = op.timeStamp, pp(op))
        }), !0)
      },
      fg = (pp, op, gp, Zp) => {
        let Tp, zp;
        return Op => {
          op.value >= 0 && (Op || Zp) && (zp = op.value - (Tp ?? 0), (zp || void 0 === Tp) && (Tp = op.value, op.delta = zp, op.rating = ((pp, op) => pp > op[1] ? "poor" : pp > op[0] ? "needs-improvement" : "good")(op.value, gp), pp(op)))
        }
      },
      Kg = pp => {
        requestAnimationFrame((() => requestAnimationFrame((() => pp()))))
      },
      Ng = () => Hg()?.activationStart ?? 0;
    let pZ = -1;
    const oZ = new Set,
      gZ = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      ZZ = pp => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === pp.type)
            for (const pp of oZ) pp();
          isFinite(pZ) || (pZ = "visibilitychange" === pp.type ? pp.timeStamp : 0, removeEventListener("prerenderingchange", ZZ, !0))
        }
      },
      TZ = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (pZ = 1 / 0), pZ < 0) {
          const pp = Ng(),
            op = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((op => "hidden" === op.name && op.startTime >= pp))?.startTime;
          pZ = op ?? gZ(), addEventListener("visibilitychange", ZZ, !0), addEventListener("prerenderingchange", ZZ, !0), eg((() => {
            setTimeout((() => {
              pZ = gZ()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return pZ
          },
          onHidden(pp) {
            oZ.add(pp)
          }
        }
      },
      zZ = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gp = arguments.length > 2 ? arguments[2] : void 0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Tp = arguments.length > 4 ? arguments[4] : void 0,
          zp = arguments.length > 5 ? arguments[5] : void 0,
          Op = arguments.length > 6 ? arguments[6] : void 0;
        const Dp = Hg(),
          ap = Dp?.navigationId || 0;
        let Bp = "navigate";
        return gp ? Bp = gp : tg() >= 0 ? Bp = "back-forward-cache" : Dp && (document.prerendering || Ng() > 0 ? Bp = "prerender" : document.wasDiscarded ? Bp = "restore" : Dp.type && (Bp = Dp.type.replace(/_/g, "-"))), {
          name: pp,
          value: op,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Bp,
          navigationId: Zp || ap,
          navigationInteractionId: Tp,
          navigationURL: zp || Dp?.name,
          navigationStartTime: Op || 0
        }
      },
      OZ = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Zp = pp.filter((pp => PerformanceObserver.supportedEntryTypes.includes(pp)));
          if (Zp.length > 0) {
            const pp = new PerformanceObserver((pp => {
              queueMicrotask((() => {
                const gp = pp.getEntries();
                Zp.length > 1 && gp.sort(((pp, op) => pp.startTime + pp.duration - (op.startTime + op.duration))), op(gp)
              }))
            }));
            for (const op of Zp) pp.observe({
              type: op,
              buffered: !0,
              ...gp
            });
            return pp
          }
        } catch {}
      },
      DZ = pp => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && pp && pp.reportSoftNavs,
      aZ = (pp, op) => {
        if (pp.set(op.navigationId, op), pp.size > 2) {
          const op = pp.keys().next().value;
          void 0 !== op && pp.delete(op)
        }
      },
      BZ = pp => {
        let op = !1;
        return () => {
          op || (pp(), op = !0)
        }
      };
    class IZ {
      u
    }
    const lZ = pp => {
        document.prerendering ? addEventListener("prerenderingchange", pp, !0) : pp()
      },
      bZ = [1800, 3e3],
      jZ = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = DZ(op);
        lZ((() => {
          const Zp = Eg(op, IZ),
            Tp = TZ();
          let zp, Op = zZ("FCP");
          const Dp = OZ(["paint"], (pp => {
            for (const op of pp) "first-contentful-paint" === op.name && (Dp.disconnect(), op.startTime < Tp.firstHiddenTime && (Op.value = Math.max(op.startTime - Ng(), 0), Op.entries.push(op), Op.navigationId = op.navigationId || Op.navigationId, zp(!0)))
          }));
          Dp && (zp = fg(pp, Op, bZ, op.reportAllChanges), eg((gp => {
            Op = zZ("FCP", -1, "back-forward-cache", Op.navigationId, Op.navigationInteractionId, Op.navigationURL, tg()), zp = fg(pp, Op, bZ, op.reportAllChanges), Kg((() => {
              Op.value = performance.now() - gp.timeStamp, zp(!0)
            }))
          }))), gp && OZ(["soft-navigation"], (gp => {
            gp.forEach((gp => {
              Zp.u && gp.navigationId && aZ(Zp.u, gp);
              const Tp = Math.max((gp.presentationTime || gp.paintTime || 0) - gp.startTime, 0);
              Op = zZ("FCP", Tp, "soft-navigation", gp.navigationId, gp.interactionId, gp.name, gp.startTime), zp = fg(pp, Op, bZ, op.reportAllChanges), zp(!0)
            }))
          }), op)
        }))
      },
      qZ = [.1, .25],
      CZ = pp => pp.find((pp => 1 === pp.node?.nodeType)) || pp[0];
    let iZ = 0,
      UZ = 1 / 0,
      rZ = 0;
    const dZ = pp => {
      for (const op of pp) op.interactionId && (UZ = Math.min(UZ, op.interactionId), rZ = Math.max(rZ, op.interactionId), iZ = rZ ? (rZ - UZ) / 7 + 1 : 0)
    };
    let VZ;
    const vZ = () => VZ ? iZ : performance.interactionCount ?? 0;
    class SZ {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return vZ() - this.h
      }
      D() {
        this.h = vZ(), this.v.length = 0, this.p.clear()
      }
      S(pp) {
        const op = this.T(),
          gp = Math.min(this.v.length - 1, Math.floor(op / 50));
        return !op || -1 !== gp || "soft-navigation" !== pp && "back-forward-cache" !== pp ? this.v[gp] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(pp) {
        if (this.m?.(pp), !pp.interactionId) return;
        const op = this.v.at(-1);
        let gp = this.p.get(pp.interactionId);
        if (gp || this.v.length < 10 || pp.duration > op.k) {
          if (gp ? pp.duration > gp.k ? (gp.entries = [pp], gp.k = pp.duration) : pp.duration === gp.k && pp.startTime === gp.entries[0].startTime && gp.entries.push(pp) : (gp = {
              id: pp.interactionId,
              entries: [pp],
              k: pp.duration
            }, this.p.set(gp.id, gp), this.v.push(gp)), this.v.sort(((pp, op) => op.k - pp.k)), this.v.length > 10) {
            const pp = this.v.splice(10);
            for (const op of pp) this.p.delete(op.id)
          }
          this.M?.(gp)
        }
      }
    }
    const RZ = pp => {
        const op = "requestIdleCallback" in globalThis ? 1e3 : 0,
          gp = globalThis.requestIdleCallback || setTimeout,
          Zp = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) pp();
        else {
          const Tp = BZ(pp);
          let zp = -1;
          const Op = () => {
            Zp(zp), Tp()
          };
          addEventListener("visibilitychange", Op, {
            once: !0,
            capture: !0
          }), zp = gp((() => {
            removeEventListener("visibilitychange", Op, {
              capture: !0
            }), Tp()
          }), {
            timeout: op
          })
        }
      },
      FZ = [200, 500],
      AZ = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = Eg(op = Object.assign({}, op), SZ);
        let Zp = [],
          Tp = [],
          zp = 0;
        const Op = new WeakMap,
          Dp = new WeakMap;
        let ap = !1;
        const Bp = () => {
            ap || (ap = !0, RZ(Ip))
          },
          Ip = () => {
            const pp = new Set(gp.v.map((pp => Op.get(pp.entries[0])))),
              op = Tp.length - 10;
            Tp = Tp.filter(((gp, Zp) => Zp >= op || pp.has(gp)));
            const Dp = new Set;
            for (const gp of Tp) {
              const pp = lp(gp.startTime, gp.processingEnd);
              for (const op of pp) Dp.add(op)
            }
            const Bp = Zp.length - 10;
            Zp = Zp.filter(((pp, op) => Dp.has(pp) || op >= Bp && pp.startTime > zp)), ap = !1
          };
        gp.m = pp => {
          const gp = pp.startTime + pp.duration;
          let Zp;
          zp = Math.max(zp, pp.processingEnd);
          for (let zp = Tp.length - 1; zp >= 0; zp--) {
            const Op = Tp[zp];
            if (Math.abs(gp - Op.renderTime) <= 8) {
              Zp = Op, Zp.startTime = Math.min(pp.startTime, Zp.startTime), Zp.processingStart = Math.min(pp.processingStart, Zp.processingStart), Zp.processingEnd = Math.max(pp.processingEnd, Zp.processingEnd), op.includeProcessedEventEntries && Zp.entries.push(pp);
              break
            }
          }
          Zp || (Zp = {
            startTime: pp.startTime,
            processingStart: pp.processingStart,
            processingEnd: pp.processingEnd,
            renderTime: gp,
            entries: op.includeProcessedEventEntries ? [pp] : []
          }, Tp.push(Zp)), pp.interactionId && Op.set(pp, Zp), Bp()
        }, gp.M = pp => {
          if (!Dp.get(pp)) {
            const gp = pp.entries.find((pp => pp.target))?.target;
            if (gp) {
              const Zp = op.generateTarget?.(gp) ?? xg(gp);
              Dp.set(pp, Zp)
            } else {
              const op = pp.entries.find((pp => pp.targetSelector))?.targetSelector;
              op && Dp.set(pp, op)
            }
          }
        };
        const lp = (pp, op) => {
          const gp = [];
          for (const Tp of Zp)
            if (!(Tp.startTime + Tp.duration < pp)) {
              if (Tp.startTime > op) break;
              gp.push(Tp)
            } return gp
        };
        OZ(["long-animation-frame"], (pp => {
            Zp = Zp.concat(pp), Bp()
          }), op),
          function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const gp = TZ();
            lZ((() => {
              "interactionCount" in performance || VZ || (VZ = OZ(["event"], dZ, {
                durationThreshold: 0
              }));
              let Zp, Tp = zZ("INP");
              const zp = Eg(op, SZ),
                Op = (gp, Op, Dp, ap, Bp) => {
                  zp.D(), Tp = zZ("INP", -1, gp, Op, Dp, ap, Bp), Zp = fg(pp, Tp, FZ, op.reportAllChanges)
                },
                Dp = () => {
                  const pp = zp.S(Tp.navigationType);
                  pp && pp.k !== Tp.value && (Tp.value = pp.k, Tp.entries = pp.entries, Zp())
                },
                ap = pp => {
                  Dp(), Zp(!0), Op("soft-navigation", pp.navigationId, pp.interactionId, pp.name, pp.startTime)
                },
                Bp = function(pp) {
                  let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  RZ((() => {
                    for (const op of pp) "soft-navigation" !== op.entryType ? zp.l(op) : ap(op);
                    Dp(), op && Zp(!0)
                  }))
                },
                Ip = ["event", "first-input"];
              DZ(op) && Ip.push("soft-navigation");
              const lp = OZ(Ip, Bp, {
                ...op,
                durationThreshold: op.durationThreshold ?? 40
              });
              Zp = fg(pp, Tp, FZ, op.reportAllChanges), lp && (gp.onHidden((() => {
                Bp(lp.takeRecords(), !0)
              })), eg((() => {
                Op("back-forward-cache", Tp.navigationId, Tp.navigationInteractionId, Tp.navigationURL, tg())
              })))
            }))
          }((op => {
            pp((pp => {
              if (0 === pp.entries.length) {
                const op = pp.navigationStartTime || 0,
                  gp = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: pp.value,
                    loadState: ug(op)
                  };
                return Object.assign(pp, {
                  attribution: gp
                })
              }
              const op = pp.entries[0],
                Zp = Op.get(op),
                Tp = Math.max(Zp.processingStart, op.startTime),
                zp = Math.max(op.startTime + op.duration, Tp),
                ap = Math.min(Zp.processingEnd, zp),
                Bp = Zp.entries.sort(((pp, op) => pp.processingStart - op.processingStart)),
                Ip = lp(op.startTime, ap),
                bp = gp.p.get(op.interactionId),
                jp = {
                  interactionTarget: Dp.get(bp),
                  interactionType: op.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: op.startTime,
                  nextPaintTime: zp,
                  processedEventEntries: Bp,
                  longAnimationFrameEntries: Ip,
                  inputDelay: Tp - op.startTime,
                  processingDuration: ap - Tp,
                  presentationDelay: zp - ap,
                  loadState: ug(op.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (pp => {
                const op = pp.interactionTime,
                  gp = pp.nextPaintTime;
                if (!pp.longAnimationFrameEntries?.length || !op || !gp) return;
                const Zp = pp.inputDelay,
                  Tp = pp.processingDuration;
                let zp, Op, Dp = 0,
                  ap = 0,
                  Bp = 0,
                  Ip = 0;
                for (const jp of pp.longAnimationFrameEntries) {
                  ap = ap + jp.startTime + jp.duration - jp.styleAndLayoutStart;
                  for (const pp of jp.scripts) {
                    const gp = pp.startTime + pp.duration;
                    if (gp < op) continue;
                    const Bp = gp - Math.max(op, pp.startTime),
                      lp = pp.duration ? Bp / pp.duration * pp.forcedStyleAndLayoutDuration : 0;
                    Dp += Bp - lp, ap += lp, Bp > Ip && (Op = pp.startTime < op + Zp ? "input-delay" : pp.startTime >= op + Zp + Tp ? "presentation-delay" : "processing-duration", zp = pp, Ip = Bp)
                  }
                }
                const lp = pp.longAnimationFrameEntries.at(-1),
                  bp = lp ? lp.startTime + lp.duration : 0;
                bp >= op + Zp + Tp && (Bp = gp - bp), zp && Op && (pp.longestScript = {
                  entry: zp,
                  subpart: Op,
                  intersectingDuration: Ip
                }), pp.totalScriptDuration = Dp, pp.totalStyleAndLayoutDuration = ap, pp.totalPaintDuration = Bp, pp.totalUnattributedDuration = gp - op - Dp - ap - Bp
              })(jp), Object.assign(pp, {
                attribution: jp
              })
            })(op))
          }), op)
      };
    class yZ {
      m;
      u;
      l(pp) {
        this.m?.(pp)
      }
    }
    const sZ = [2500, 4e3];
    let JZ = 50;
    const LZ = [];
    OZ(["resource"], (pp => {
      for (const op of pp) LZ.push(op), LZ.length > JZ && LZ.shift()
    }));
    const kZ = [800, 1800],
      MZ = pp => {
        document.prerendering ? lZ((() => MZ(pp))) : "complete" !== document.readyState ? addEventListener("load", (() => MZ(pp)), !0) : setTimeout(pp)
      },
      nZ = "load_state",
      XZ = "time_to_first_byte";
    var mZ = class {
        constructor(pp, op) {
          this.corePushMeasurement = pp, this.webVitalConfig = op
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var pp;
          ! function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const gp = Eg(op = Object.assign({}, op), Pg),
              Zp = new WeakMap;
            gp.t = pp => {
                if (pp?.sources?.length) {
                  const gp = CZ(pp.sources),
                    Tp = gp?.node;
                  if (Tp) {
                    const pp = op.generateTarget?.(Tp) ?? xg(Tp);
                    Zp.set(gp, pp)
                  }
                }
              },
              function(pp) {
                let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const gp = TZ();
                jZ(BZ((() => {
                  let Zp, Tp = zZ("CLS", 0);
                  const zp = Eg(op, Pg),
                    Op = (gp, Op, Dp, ap, Bp) => {
                      Tp = zZ("CLS", 0, gp, Op, Dp, ap, Bp), zp.o = 0, Zp = fg(pp, Tp, qZ, op.reportAllChanges)
                    },
                    Dp = function() {
                      let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      zp.o > Tp.value && (Tp.value = zp.o, Tp.entries = zp.i), Zp(pp)
                    },
                    ap = pp => {
                      Dp(!0), Op("soft-navigation", pp.navigationId, pp.interactionId, pp.name, pp.startTime)
                    },
                    Bp = pp => {
                      for (const op of pp) "soft-navigation" !== op.entryType ? zp.l(op) : ap(op);
                      Dp()
                    },
                    Ip = ["layout-shift"];
                  DZ(op) && Ip.push("soft-navigation");
                  const lp = OZ(Ip, Bp);
                  lp && (Zp = fg(pp, Tp, qZ, op.reportAllChanges), gp.onHidden((() => {
                    Bp(lp.takeRecords()), Zp(!0)
                  })), eg((() => {
                    Op("back-forward-cache", Tp.navigationId, Tp.navigationInteractionId, Tp.navigationURL, tg()), Kg(Zp)
                  })), setTimeout(Zp))
                })))
              }((op => {
                pp((pp => {
                  let op = {};
                  if (pp.entries.length) {
                    const gp = pp.entries.reduce(((pp, op) => pp.value > op.value ? pp : op));
                    if (gp?.sources?.length) {
                      const pp = CZ(gp.sources);
                      pp && (op = {
                        largestShiftTarget: Zp.get(pp),
                        largestShiftTime: gp.startTime,
                        largestShiftValue: gp.value,
                        largestShiftSource: pp,
                        largestShiftEntry: gp,
                        loadState: ug(gp.startTime)
                      })
                    }
                  }
                  return Object.assign(pp, {
                    attribution: op
                  })
                })(op))
              }), op)
          }((pp => {
            const {
              loadState: op,
              largestShiftValue: gp,
              largestShiftTime: Zp,
              largestShiftTarget: Tp
            } = pp.attribution, zp = this.buildInitialValues(pp);
            this.addIfPresent(zp, "largest_shift_value", gp), this.addIfPresent(zp, "largest_shift_time", Zp);
            const Op = this.buildInitialContext(pp);
            this.addIfPresent(Op, nZ, op), this.addIfPresent(Op, "largest_shift_target", Tp), this.pushMeasurement(zp, Op)
          }), {
            reportAllChanges: null === (pp = this.webVitalConfig) || void 0 === pp ? void 0 : pp.reportAllChanges
          })
        }
        measureFCP() {
          var pp;
          ! function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const gp = Eg(op = Object.assign({}, op), IZ);
            DZ(op) && (gp.u = new Map), jZ((op => {
              pp((pp => {
                let op = {
                  timeToFirstByte: 0,
                  firstByteToFCP: pp.value,
                  loadState: ug(tg())
                };
                if ("soft-navigation" !== pp.navigationType) {
                  if (pp.entries.length) {
                    const gp = Hg(),
                      Zp = pp.entries.at(-1);
                    if (gp) {
                      const Tp = gp.responseStart,
                        zp = gp.activationStart || 0,
                        Op = Math.max(0, Tp - zp);
                      op = {
                        timeToFirstByte: Op,
                        firstByteToFCP: pp.value - Op,
                        loadState: ug(pp.entries[0].startTime),
                        navigationEntry: gp,
                        fcpEntry: Zp
                      }
                    }
                  }
                } else {
                  const Zp = gp.u?.get(pp.navigationId);
                  Zp && (op = {
                    timeToFirstByte: 0,
                    firstByteToFCP: pp.value,
                    loadState: "complete",
                    navigationEntry: Zp
                  })
                }
                return Object.assign(pp, {
                  attribution: op
                })
              })(op))
            }), op)
          }((pp => {
            const {
              firstByteToFCP: op,
              timeToFirstByte: gp,
              loadState: Zp
            } = pp.attribution, Tp = this.buildInitialValues(pp);
            this.addIfPresent(Tp, "first_byte_to_fcp", op), this.addIfPresent(Tp, XZ, gp);
            const zp = this.buildInitialContext(pp);
            this.addIfPresent(zp, nZ, Zp), this.pushMeasurement(Tp, zp)
          }), {
            reportAllChanges: null === (pp = this.webVitalConfig) || void 0 === pp ? void 0 : pp.reportAllChanges
          })
        }
        measureINP() {
          var pp;
          AZ((pp => {
            var op;
            const {
              interactionTime: gp,
              presentationDelay: Zp,
              inputDelay: Tp,
              processingDuration: zp,
              nextPaintTime: Op,
              loadState: Dp,
              interactionTarget: ap,
              interactionType: Bp,
              totalScriptDuration: Ip,
              totalStyleAndLayoutDuration: lp,
              totalPaintDuration: bp,
              totalUnattributedDuration: jp,
              longestScript: qp
            } = pp.attribution, Cp = this.buildInitialValues(pp);
            this.addIfPresent(Cp, "interaction_time", gp), this.addIfPresent(Cp, "presentation_delay", Zp), this.addIfPresent(Cp, "input_delay", Tp), this.addIfPresent(Cp, "processing_duration", zp), this.addIfPresent(Cp, "next_paint_time", Op), this.addNumberIfDefined(Cp, "total_script_duration", Ip), this.addNumberIfDefined(Cp, "total_style_and_layout_duration", lp), this.addNumberIfDefined(Cp, "total_paint_duration", bp), this.addNumberIfDefined(Cp, "total_unattributed_duration", jp), this.addNumberIfDefined(Cp, "longest_script_intersecting_duration", null === qp || void 0 === qp ? void 0 : qp.intersectingDuration);
            const ip = this.buildInitialContext(pp);
            this.addIfPresent(ip, nZ, Dp), this.addIfPresent(ip, "interaction_target", ap), this.addIfPresent(ip, "interaction_type", Bp), this.addIfPresent(ip, "longest_script_subpart", null === qp || void 0 === qp ? void 0 : qp.subpart), this.addIfPresent(ip, "longest_script_invoker_type", null === qp || void 0 === qp ? void 0 : qp.entry.invokerType), (null === (op = this.webVitalConfig) || void 0 === op ? void 0 : op.trackAttributionSources) && (this.addIfPresent(ip, "longest_script_invoker", null === qp || void 0 === qp ? void 0 : qp.entry.invoker), this.addIfPresent(ip, "longest_script_source_url", null === qp || void 0 === qp ? void 0 : qp.entry.sourceURL), this.addIfPresent(ip, "longest_script_source_function_name", null === qp || void 0 === qp ? void 0 : qp.entry.sourceFunctionName), this.addIfPresent(ip, "longest_script_source_char_position", void 0 !== (null === qp || void 0 === qp ? void 0 : qp.entry.sourceCharPosition) ? String(qp.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Cp, ip)
          }), {
            reportAllChanges: null === (pp = this.webVitalConfig) || void 0 === pp ? void 0 : pp.reportAllChanges
          })
        }
        measureLCP() {
          var pp;
          ! function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (op = Object.assign({}, op)).resourceBufferSize && (JZ = op.resourceBufferSize);
            const gp = Eg(op, yZ),
              Zp = new WeakMap;
            DZ(op) && (gp.u = new Map), gp.m = pp => {
                const gp = pp.element;
                if (gp) {
                  const Tp = op.generateTarget?.(gp) ?? xg(gp);
                  Zp.set(pp, Tp)
                } else pp.id && Zp.set(pp, `#${pp.id}`)
              },
              function(pp) {
                let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  gp = !1;
                const Zp = DZ(op);
                lZ((() => {
                  let Tp, zp = TZ(),
                    Op = zZ("LCP");
                  const Dp = Eg(op, yZ),
                    ap = (Zp, Dp, ap, Bp, Ip) => {
                      Op = zZ("LCP", -1, Zp, Dp, ap, Bp, Ip), Tp = fg(pp, Op, sZ, op.reportAllChanges), gp = !1, "soft-navigation" === Zp && (zp = TZ(!0))
                    },
                    Bp = pp => {
                      Dp.u && pp.navigationId && aZ(Dp.u, pp), gp || Tp(!0), ap("soft-navigation", pp.navigationId, pp.interactionId, pp.name, pp.startTime);
                      const op = pp.getLargestInteractionContentfulPaint?.();
                      op && Ip([op])
                    },
                    Ip = pp => {
                      op.reportAllChanges || Zp || (pp = pp.slice(-1));
                      for (const op of pp) {
                        if (!op) continue;
                        if ("soft-navigation" === op.entryType) {
                          Bp(op);
                          continue
                        }
                        let pp = 0,
                          gp = [],
                          Zp = op.startTime;
                        if ("largest-contentful-paint" === op.entryType) pp = Math.max(op.startTime - Ng(), 0), Dp.l(op), gp = [op];
                        else if ("interaction-contentful-paint" === op.entryType) {
                          const Tp = op;
                          if (!Op.navigationId) continue;
                          if ("interactionId" in Tp && Tp.interactionId != Op.navigationInteractionId) continue;
                          Zp = Tp.largestContentfulPaint?.renderTime || 0, pp = Math.max(Zp - op.startTime, 0), Tp.largestContentfulPaint && (Dp.l(Tp.largestContentfulPaint), gp = [Tp.largestContentfulPaint])
                        }
                        Zp < zp.firstHiddenTime && (Op.value = pp, Op.entries = gp, Tp())
                      }
                    },
                    lp = ["largest-contentful-paint"];
                  Zp && lp.push("interaction-contentful-paint", "soft-navigation");
                  const bp = OZ(lp, Ip);
                  if (bp) {
                    Tp = fg(pp, Op, sZ, op.reportAllChanges);
                    const zp = ["keydown", "click", "visibilitychange"],
                      Dp = pp => {
                        if (pp.isTrusted && !gp) {
                          const pp = Op.id;
                          RZ((() => {
                            if (!gp) {
                              if (!Zp) {
                                bp.disconnect();
                                for (const pp of zp) removeEventListener(pp, Dp, {
                                  capture: !0
                                })
                              }
                              pp === Op.id && (gp = !0, Tp(!0))
                            }
                          }))
                        }
                      };
                    for (const pp of zp) addEventListener(pp, Dp, {
                      capture: !0
                    });
                    eg((Zp => {
                      ap("back-forward-cache", Op.navigationId, Op.navigationInteractionId, Op.navigationURL, tg()), Tp = fg(pp, Op, sZ, op.reportAllChanges), Kg((() => {
                        Op.value = performance.now() - Zp.timeStamp, gp = !0, Tp(!0)
                      }))
                    }))
                  }
                }))
              }((op => {
                pp((pp => {
                  let op = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: pp.value
                  };
                  if (pp.entries.length) {
                    const Tp = pp.entries.at(-1),
                      zp = pp => pp.name === Tp.url && (pp.requestStart || pp.startTime) <= Tp.startTime,
                      Op = Tp.url && (LZ.findLast(zp) || performance.getEntriesByType("resource").findLast(zp));
                    let Dp;
                    op.target = Zp.get(Tp), op.lcpEntry = Tp, Tp.url && (op.url = Tp.url), Op && (op.lcpResourceEntry = Op);
                    let ap = 0,
                      Bp = 0;
                    if ("soft-navigation" !== pp.navigationType ? (Dp = Hg(), ap = Dp?.activationStart ?? 0, Bp = Dp?.responseStart ?? 0) : (ap = pp.navigationStartTime || 0, Dp = gp.u?.get(pp.navigationId)), Dp) {
                      const gp = Math.max(0, Bp - ap),
                        Zp = Math.max(gp, Op ? (Op.requestStart || Op.startTime) - ap : 0),
                        Tp = Math.min(pp.value, Math.max(Zp, Op ? Op.responseEnd - ap : 0));
                      op = {
                        ...op,
                        timeToFirstByte: gp,
                        resourceLoadDelay: Zp - gp,
                        resourceLoadDuration: Tp - Zp,
                        elementRenderDelay: pp.value - Tp,
                        navigationEntry: Dp
                      }
                    }
                  }
                  return Object.assign(pp, {
                    attribution: op
                  })
                })(op))
              }), op)
          }((pp => {
            var op;
            const {
              elementRenderDelay: gp,
              resourceLoadDelay: Zp,
              resourceLoadDuration: Tp,
              timeToFirstByte: zp,
              target: Op,
              url: Dp,
              lcpResourceEntry: ap
            } = pp.attribution, Bp = this.buildInitialValues(pp);
            this.addIfPresent(Bp, "element_render_delay", gp), this.addIfPresent(Bp, "resource_load_delay", Zp), this.addIfPresent(Bp, "resource_load_duration", Tp), this.addIfPresent(Bp, XZ, zp);
            const Ip = this.buildInitialContext(pp);
            this.addIfPresent(Ip, "element", Op), (null === (op = this.webVitalConfig) || void 0 === op ? void 0 : op.trackAttributionSources) && (this.addIfPresent(Ip, "resource_url", Dp), this.addIfPresent(Ip, "resource_delivery_type", null === ap || void 0 === ap ? void 0 : ap.deliveryType), this.addIfPresent(Ip, "resource_initiator_type", null === ap || void 0 === ap ? void 0 : ap.initiatorType)), this.pushMeasurement(Bp, Ip)
          }), {
            reportAllChanges: null === (pp = this.webVitalConfig) || void 0 === pp ? void 0 : pp.reportAllChanges
          })
        }
        measureTTFB() {
          var pp;
          ! function(pp) {
            ! function(pp) {
              let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const gp = DZ(op);
              let Zp = zZ("TTFB"),
                Tp = fg(pp, Zp, kZ, op.reportAllChanges);
              MZ((() => {
                const zp = Hg();
                if (zp) {
                  const Op = zp.responseStart;
                  Zp.value = Math.max(Op - Ng(), 0), Zp.entries = [zp], Tp(!0), eg((() => {
                    Zp = zZ("TTFB", 0, "back-forward-cache", Zp.navigationId, Zp.navigationInteractionId, Zp.navigationURL, tg()), Tp = fg(pp, Zp, kZ, op.reportAllChanges), Tp(!0)
                  })), gp && OZ(["soft-navigation"], (gp => {
                    gp.forEach((gp => {
                      gp.navigationId && (Zp = zZ("TTFB", 0, "soft-navigation", gp.navigationId, gp.interactionId, gp.name, gp.startTime), Zp.entries = [gp], Tp = fg(pp, Zp, kZ, op.reportAllChanges), Tp(!0))
                    }))
                  }), op)
                }
              }))
            }((op => {
              pp((pp => {
                const op = pp.entries[0];
                let gp = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: op
                };
                if (pp.entries.length && op instanceof PerformanceNavigationTiming) {
                  const Zp = op.activationStart || 0,
                    Tp = Math.max((op.workerStart || op.fetchStart || 0) - Zp, 0),
                    zp = Math.max(op.domainLookupStart - Zp, 0),
                    Op = Math.max(op.connectStart - Zp, 0),
                    Dp = Math.max(op.connectEnd - Zp, 0);
                  gp = {
                    waitingDuration: Tp,
                    cacheDuration: zp - Tp,
                    dnsDuration: Op - zp,
                    connectionDuration: Dp - Op,
                    requestDuration: pp.value - Dp,
                    navigationEntry: op
                  }
                }
                return Object.assign(pp, {
                  attribution: gp
                })
              })(op))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((pp => {
            const {
              dnsDuration: op,
              connectionDuration: gp,
              requestDuration: Zp,
              waitingDuration: Tp,
              cacheDuration: zp
            } = pp.attribution, Op = this.buildInitialValues(pp);
            this.addIfPresent(Op, "dns_duration", op), this.addIfPresent(Op, "connection_duration", gp), this.addIfPresent(Op, "request_duration", Zp), this.addIfPresent(Op, "waiting_duration", Tp), this.addIfPresent(Op, "cache_duration", zp);
            const Dp = this.buildInitialContext(pp);
            this.pushMeasurement(Op, Dp)
          }), {
            reportAllChanges: null === (pp = this.webVitalConfig) || void 0 === pp ? void 0 : pp.reportAllChanges
          })
        }
        buildInitialValues(pp) {
          return {
            [pp.name.toLowerCase()]: pp.value,
            delta: pp.delta
          }
        }
        buildInitialContext(pp) {
          var op;
          const gp = null !== (op = oo("com.grafana.faro.lastNavigationId", Kp)) && void 0 !== op ? op : Gg;
          return {
            id: pp.id,
            rating: pp.rating,
            navigation_type: pp.navigationType,
            navigation_entry_id: gp
          }
        }
        pushMeasurement(pp, op) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: pp
          }, {
            context: op
          })
        }
        addIfPresent(pp, op, gp) {
          gp && (pp[op] = gp)
        }
        addNumberIfDefined(pp, op, gp) {
          void 0 !== gp && (pp[op] = gp)
        }
      },
      WZ = class extends Tg {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = zg
        }
        initialize() {
          this.logDebug("Initializing"), new mZ(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const cZ = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function GZ() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const op of pp)
        if ("traceparent" === op.name) {
          if (!cZ.test(op.description)) continue;
          const [, pp, gp] = op.description.split("-");
          if (null != pp && null != gp) return {
            traceId: pp,
            spanId: gp
          };
          break
        }
    }

    function wZ(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: gp,
        monoNow: Zp
      } = op;
      return Math.min(gp, gp - (Zp - pp))
    }

    function PZ(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [gp, Zp] of Object.entries(op)) {
        const op = pp[gp];
        return null != op && (Lp(Zp) ? Zp.includes(op) : op === Zp)
      }
      return !0
    }

    function HZ(pp) {
      const {
        connectEnd: op,
        connectStart: gp,
        decodedBodySize: Zp,
        domainLookupEnd: Tp,
        domainLookupStart: zp,
        duration: Op,
        encodedBodySize: Dp,
        fetchStart: ap,
        initiatorType: Bp,
        name: Ip,
        nextHopProtocol: lp,
        redirectEnd: bp,
        redirectStart: jp,
        renderBlockingStatus: qp,
        requestStart: Cp,
        responseEnd: ip,
        responseStart: Up,
        responseStatus: rp,
        secureConnectionStart: dp,
        transferSize: Vp,
        workerStart: vp
      } = pp;
      return {
        name: Ip,
        httpHost: YZ(Ip),
        duration: xZ(Op),
        tcpHandshakeTime: xZ(op - gp),
        dnsLookupTime: xZ(Tp - zp),
        tlsNegotiationTime: xZ(op - dp),
        responseStatus: xZ(rp),
        redirectTime: xZ(bp - jp),
        requestTime: xZ(Up - Cp),
        responseTime: xZ(ip - Up),
        fetchTime: xZ(ip - ap),
        serviceWorkerTime: xZ(vp > 0 ? ap - vp : 0),
        decodedBodySize: xZ(Zp),
        encodedBodySize: xZ(Dp),
        cacheHitStatus: function() {
          let pp = "fullLoad";
          0 === Vp ? Zp > 0 && (pp = "cache") : null != rp ? 304 === rp && (pp = "conditionalFetch") : Dp > 0 && Vp < Dp && (pp = "conditionalFetch");
          return pp
        }(),
        renderBlockingStatus: xZ(qp),
        protocol: lp,
        initiatorType: Bp,
        visibilityState: document.visibilityState,
        ttfb: xZ(Up - Cp),
        transferSize: xZ(Vp)
      }
    }

    function uZ(pp) {
      const {
        activationStart: op,
        domComplete: gp,
        domContentLoadedEventEnd: Zp,
        domContentLoadedEventStart: Tp,
        domInteractive: zp,
        fetchStart: Op,
        loadEventEnd: Dp,
        loadEventStart: ap,
        responseStart: Bp,
        type: Ip
      } = pp, lp = function() {
        var pp;
        return null != (null === (pp = performance.timing) || void 0 === pp ? void 0 : pp.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return bo(bo({}, HZ(pp)), {}, {
        pageLoadTime: xZ(gp - Op),
        documentParsingTime: xZ(lp ? zp - lp : null),
        domProcessingTime: xZ(gp - zp),
        domContentLoadHandlerTime: xZ(Zp - Tp),
        onLoadTime: xZ(Dp - ap),
        ttfb: xZ(Math.max(Bp - (null !== op && void 0 !== op ? op : 0), 0)),
        type: Ip
      })
    }

    function YZ(pp) {
      try {
        return new URL(pp).host || Gg
      } catch (op) {
        return Gg
      }
    }

    function xZ(pp) {
      return null == pp ? Gg : "number" === typeof pp ? Math.round(pp > 0 ? pp : 0).toString() : pp.toString()
    }
    const QZ = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function EZ(pp, op, gp, Zp, Tp, zp, Op) {
      try {
        var Dp = pp[zp](Op),
          ap = Dp.value
      } catch (pp) {
        return void gp(pp)
      }
      Dp.done ? op(ap) : Promise.resolve(ap).then(Zp, Tp)
    }

    function hZ(pp) {
      return function() {
        var op = this,
          gp = arguments;
        return new Promise((function(Zp, Tp) {
          var zp = pp.apply(op, gp);

          function Op(pp) {
            EZ(zp, Zp, Tp, Op, Dp, "next", pp)
          }

          function Dp(pp) {
            EZ(zp, Zp, Tp, Op, Dp, "throw", pp)
          }
          Op(void 0)
        }))
      }
    }
    const tZ = new vg;
    var eZ = class extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = zg
      }
      initialize() {
        var pp = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let op = !1;
        const gp = () => {
          ! function(pp) {
            if ("complete" === document.readyState) pp();
            else {
              const op = () => {
                "complete" === document.readyState && (pp(), document.removeEventListener("readystatechange", op))
              };
              document.addEventListener("readystatechange", op)
            }
          }(hZ((function*() {
            if (op) return;
            const gp = pp.api.pushEvent,
              {
                faroNavigationId: Zp
              } = yield function(pp) {
                let op;
                const gp = new Promise((pp => {
                  op = pp
                }));
                return new PerformanceObserver((gp => {
                  var Zp;
                  const [Tp] = gp.getEntries();
                  if (null == Tp || ep(Tp.name)) return;
                  const zp = Tp.toJSON();
                  let Op = GZ(null === zp || void 0 === zp ? void 0 : zp.serverTiming);
                  const Dp = null !== (Zp = oo("com.grafana.faro.lastNavigationId", Kp)) && void 0 !== Zp ? Zp : Gg,
                    ap = bo(bo({}, uZ(zp)), {}, {
                      faroNavigationId: Vo(),
                      faroPreviousNavigationId: Dp
                    });
                  go("com.grafana.faro.lastNavigationId", ap.faroNavigationId, Kp), pp("faro.performance.navigation", ap, void 0, {
                    spanContext: Op,
                    timestampOverwriteMs: wZ(zp.startTime)
                  }), op(ap)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), gp
              }(gp);
            op || null == Zp || function(pp, op, gp, Zp) {
              const Tp = Zp.trackResources;
              new PerformanceObserver((Zp => {
                const zp = Zp.getEntries(),
                  Op = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Dp of zp) {
                  if (ep(Dp.name)) continue;
                  null === gp || void 0 === gp || gp.notify({
                    type: "resource"
                  });
                  const Zp = Dp.toJSON();
                  let zp = GZ(null === Zp || void 0 === Zp ? void 0 : Zp.serverTiming);
                  (null == Tp && PZ(Zp, QZ) || Tp) && op("faro.performance.resource", bo(bo({}, HZ(Zp)), {}, {
                    faroNavigationId: pp,
                    faroResourceId: Vo()
                  }), void 0, {
                    spanContext: zp,
                    timestampOverwriteMs: wZ(Zp.startTime, Op)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Zp, gp, tZ, pp.config)
          })))
        };
        this.cancelInitialization = () => {
          op = !0, document.removeEventListener("prerenderingchange", gp)
        }, document.prerendering ? document.addEventListener("prerenderingchange", gp, {
          once: !0
        }) : gp()
      }
      destroy() {
        var pp;
        null === (pp = this.cancelInitialization) || void 0 === pp || pp.call(this), this.cancelInitialization = void 0
      }
    };
    const fZ = "data-faro-user-action-name",
      KZ = fZ.replace(/-name$/, "-timeout"),
      NZ = 1e3;

    function pT(pp) {
      return `data-${(pp.startsWith("data-")?pp.slice(5):pp).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function oT(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Eo;
      if (void 0 === pp) return op;
      let Zp = NaN;
      try {
        Zp = "string" === typeof pp && "" === pp.trim() ? NaN : Number(pp)
      } catch (Tp) {}
      return !Number.isFinite(Zp) || Zp <= 0 ? (gp(`initialActivityTimeout must be a finite number greater than zero; using ${op} ms`), op) : Zp > 1e3 ? (gp(`initialActivityTimeout cannot exceed ${NZ} ms; clamping to the maximum`), NZ) : Zp
    }

    function gT(pp, op, gp) {
      return void 0 !== pp && window.clearTimeout(pp), window.setTimeout((() => {
        op()
      }), gp)
    }

    function ZT(pp) {
      return pp.type === Vg
    }
    let TT, zT;

    function OT() {
      return TT || (TT = new vg), zT || (zT = new MutationObserver(((pp, op) => {
        TT.notify({
          type: "dom-mutation"
        })
      })), zT.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), TT
    }
    const DT = "fetch",
      aT = "xhr";
    let BT, IT, lT, bT, jT = !1;

    function qT() {
      if (BT) return BT;

      function pp(pp) {
        BT.notify({
          type: dg,
          request: pp
        })
      }

      function op(pp) {
        BT.notify({
          type: Vg,
          request: pp
        })
      }
      return BT = new vg, jT || (! function(pp) {
        let {
          onRequestEnd: op,
          onRequestStart: gp
        } = pp;
        lT || (lT = window.fetch);
        window.fetch = function() {
          var pp, Zp;
          const Tp = null !== (pp = fp(arguments[0])) && void 0 !== pp ? pp : "",
            zp = ep(Tp),
            Op = (null !== (Zp = arguments[1]) && void 0 !== Zp ? Zp : {}).method,
            Dp = Vo();
          return zp || gp({
            url: Tp,
            method: Op,
            requestId: Dp,
            apiType: DT
          }), lT.apply(this, arguments).then((pp => (zp || op({
            url: Tp,
            method: Op,
            requestId: Dp,
            apiType: DT
          }), pp))).catch((pp => {
            throw zp || op({
              url: Tp,
              method: Op,
              requestId: Dp,
              apiType: DT
            }), pp
          }))
        }
      }({
        onRequestStart: pp,
        onRequestEnd: op
      }), function(pp) {
        let {
          onRequestStart: op,
          onRequestEnd: gp
        } = pp;
        IT || (IT = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const pp = arguments[1],
            Zp = ep(pp),
            Tp = arguments[0],
            zp = Vo();
          this.addEventListener("loadstart", (function() {
            Zp || op({
              url: pp,
              method: Tp,
              requestId: zp,
              apiType: aT
            })
          })), this.addEventListener("load", (function() {
            Zp || gp({
              url: pp,
              method: Tp,
              requestId: zp,
              apiType: aT
            })
          })), this.addEventListener("error", (function() {
            Zp || gp({
              url: pp,
              method: Tp,
              requestId: zp,
              apiType: aT
            })
          })), this.addEventListener("abort", (function() {
            Zp || gp({
              url: pp,
              method: Tp,
              requestId: zp,
              apiType: aT
            })
          })), IT.apply(this, arguments)
        }
      }({
        onRequestStart: pp,
        onRequestEnd: op
      }), jT = !0), BT
    }
    let CT, iT = !1;
    let UT = function(pp) {
      return pp[pp.Started = 0] = "Started", pp[pp.Halted = 1] = "Halted", pp[pp.Cancelled = 2] = "Cancelled", pp[pp.Ended = 3] = "Ended", pp
    }({});
    var rT = class {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = pp, this.logDebug = op, this.initialActivityTimeout = gp, this.http = qT(), this.dom = OT(), this.perf = (bT || (bT = new vg), iT || (CT = tZ.subscribe((pp => {
          "resource" === pp.type && bT.notify({
            type: "resource-entry"
          })
        })), iT = !0), bT), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new vg).merge(this.http, this.dom, this.perf).takeWhile((() => [UT.Started, UT.Halted].includes(this.userAction.getState()))).filter((pp => !!(this.userAction.getState() !== UT.Halted || ZT(pp) && this.runningRequests.has(pp.request.requestId)))).subscribe((pp => {
          (function(pp) {
            return pp.type === dg
          })(pp) && this.runningRequests.set(pp.request.requestId, pp.request), ZT(pp) && this.runningRequests.delete(pp.request.requestId), ZT(pp) ? this.userAction.getState() === UT.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((pp => [UT.Ended, UT.Cancelled].includes(pp))).first().subscribe((() => this.cleanup())), this.startupTid = gT(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === UT.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === UT.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = gT(this.haltTid, (() => {
          this.userAction.getState() === UT.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var pp, op;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (pp = this.allMonitorsSub) || void 0 === pp || pp.unsubscribe(), null === (op = this.stateSub) || void 0 === op || op.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(pp) {
        void 0 !== pp && window.clearTimeout(pp)
      }
    };

    function dT(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Eo;
      var gp;
      const {
        api: Zp,
        config: Tp,
        internalLogger: zp
      } = pp, Op = oT(null === (gp = Tp.userActionsInstrumentation) || void 0 === gp ? void 0 : gp.initialActivityTimeout, 100, op);
      return {
        processUserEvent: function(pp) {
          var op, gp;
          const zp = null !== (op = null === (gp = Tp.userActionsInstrumentation) || void 0 === gp ? void 0 : gp.dataAttributeName) && void 0 !== op ? op : fZ,
            Op = pp.target;
          if (!(Op instanceof Element)) return;
          const Dp = function(pp, op) {
              let gp = pp;
              for (; gp;) {
                if (gp.hasAttribute(op)) return gp;
                gp = gp.parentElement
              }
              return null
            }(Op, pT(zp)),
            ap = function(pp, op) {
              if (!pp) return;
              const gp = function(pp) {
                  return pT(pp).slice(5).replace(/-(.)/g, ((pp, op) => op.toUpperCase()))
                }(op),
                Zp = pp.dataset;
              for (const Tp in Zp)
                if (Tp === gp) return Zp[Tp]
            }(Dp, zp);
          if (!Dp || !ap) return;
          const Bp = function(pp, op) {
            const gp = pp.getAttribute(function(pp) {
              const op = pT(pp);
              return op.endsWith("-name") ? `${op.slice(0,-5)}-timeout` : `${op}-timeout`
            }(op));
            return null === gp ? void 0 : Number(gp)
          }(Dp, zp);
          Zp.startUserAction(ap, {}, {
            triggerName: pp.type,
            initialActivityTimeout: Bp
          })
        },
        processUserActionStarted: function(pp, gp) {
          const Zp = pp,
            Tp = oT(gp, Op, op);
          new rT(Zp, zp.debug, Tp).attach()
        }
      }
    }
    const VT = "user_action_start",
      vT = {
        Normal: "normal",
        Critical: "critical"
      };
    var ST = class {
        constructor() {
          this.buffer = []
        }
        addItem(pp) {
          this.buffer.push(pp)
        }
        flushBuffer(pp) {
          if (Jp(pp))
            for (const op of this.buffer) pp(op);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      RT = class extends vg {
        constructor(pp) {
          let {
            name: op,
            parentId: gp,
            trigger: Zp,
            transports: Tp,
            attributes: zp,
            trackUserActionsExcludeItem: Op,
            importance: Dp = vT.Normal,
            pushEvent: ap
          } = pp;
          super(), this.name = op, this.attributes = zp, this.id = Vo(), this.trigger = Zp, this.parentId = null !== gp && void 0 !== gp ? gp : this.id, this.trackUserActionsExcludeItem = Op, this.importance = Dp, this._pushEvent = ap, this._itemBuffer = new ST, this._transports = Tp, this._state = 0, this._start()
        }
        addItem(pp) {
          return 0 === this._state && (this._itemBuffer.addItem(pp), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = qo(), this._startTimeMono = Co())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((pp => {
            this._transports.execute(pp)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const pp = qo(),
            op = Co() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((pp => {
            if (function(pp, op) {
                return (null === op || void 0 === op ? void 0 : op(pp)) || "measurement" === pp.type && "web-vitals" === pp.payload.type
              }(pp, this.trackUserActionsExcludeItem)) return void this._transports.execute(pp);
            const op = og(og({}, pp), {}, {
              payload: og(og({}, pp.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(op)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", og({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: pp.toString(),
            userActionDuration: op.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, wo(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: pp => (pp.action = {
              id: this.id,
              name: this.name
            }, pp)
          })
        }
        getState() {
          return this._state
        }
      };
    const FT = new vg;

    function AT(pp, op) {
      return !!pp && (0 === (null === pp || void 0 === pp ? void 0 : pp.getState()) && (pp.addItem(op), !0))
    }
    var yT = class extends Tg {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = zg
        }
        initialize() {
          const {
            processUserEvent: pp,
            processUserActionStarted: op
          } = dT(Cp, (pp => this.logWarn(pp)));
          this._processUserEvent = pp, this._processKeydown = op => {
            [" ", "Enter"].includes(op.key) && pp(op)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = FT.subscribe((pp => {
            let {
              type: gp,
              userAction: Zp,
              initialActivityTimeout: Tp
            } = pp;
            "user_action_start" === gp && op(Zp, Tp)
          }))
        }
        destroy() {
          var pp;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (pp = this._userActionSub) || void 0 === pp || pp.unsubscribe()
        }
      },
      sT = class extends Tg {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = zg, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(pp) {
          const op = {
            blockedURI: pp.blockedURI,
            columnNumber: pp.columnNumber,
            disposition: pp.disposition,
            documentURI: pp.documentURI,
            effectiveDirective: pp.effectiveDirective,
            lineNumber: pp.lineNumber,
            originalPolicy: pp.originalPolicy,
            referrer: pp.referrer,
            sample: pp.sample,
            sourceFile: pp.sourceFile,
            statusCode: pp.statusCode,
            violatedDirective: pp.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", wo(op))
        }
      };
    var JT = class extends vg {
      constructor(pp, op) {
        var gp, Zp, Tp, zp;
        super(), this._tracking = !1, this.eventsObservable = pp, this._options = {
          inactivityMs: null !== (gp = null === op || void 0 === op ? void 0 : op.inactivityMs) && void 0 !== gp ? gp : 100,
          drainTimeoutMs: null !== (Zp = null === op || void 0 === op ? void 0 : op.drainTimeoutMs) && void 0 !== Zp ? Zp : 1e4,
          isOperationStart: null !== (Tp = null === op || void 0 === op ? void 0 : op.isOperationStart) && void 0 !== Tp ? Tp : () => {},
          isOperationEnd: null !== (zp = null === op || void 0 === op ? void 0 : op.isOperationEnd) && void 0 !== zp ? zp : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((pp => {
          var op;
          this._lastEventTime = Co(), null === (op = this._currentEvents) || void 0 === op || op.push(pp);
          const gp = this._options.isOperationStart(pp);
          var Zp;
          gp && (null === (Zp = this._activeOperations) || void 0 === Zp || Zp.set(gp, !0));
          const Tp = this._options.isOperationEnd(pp);
          var zp;
          Tp && (null === (zp = this._activeOperations) || void 0 === zp || zp.delete(Tp));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Co(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let pp;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), pp = this.hasActiveOperations() ? Co() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: pp
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = LT(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = LT(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(pp) {
        pp && clearTimeout(pp)
      }
    };

    function LT(pp, op, gp) {
      return pp && clearTimeout(pp), pp = setTimeout((() => {
        op()
      }), gp)
    }
    let kT;
    const MT = new Set,
      nT = new Map;
    let XT, mT, WT, cT, GT, wT, PT, HT, uT = !1;
    var YT = class extends Tg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = zg
      }
      initialize() {
        const pp = qT(),
          op = OT(),
          gp = function() {
            function pp(pp, op) {
              const gp = null !== op && void 0 !== op ? op : location.href;
              gp !== mT && (XT.notify({
                type: "url-change",
                from: mT,
                to: gp,
                trigger: pp
              }), mT = gp)
            }
            if (XT || (XT = new vg, mT = location.href), !uT)
              if ("navigation" in window && "NavigateEvent" in window) {
                PT = op => {
                  try {
                    const gp = null === op || void 0 === op ? void 0 : op.destination;
                    (null === gp || void 0 === gp ? void 0 : gp.sameDocument) && "string" === typeof gp.url && pp("navigate", gp.url)
                  } catch (gp) {}
                }, window.navigation.addEventListener("navigate", PT);
                const op = window.NavigateEvent;
                op && op.prototype && "function" === typeof op.prototype.intercept && (HT || (HT = op.prototype.intercept), op.prototype.intercept = function(op) {
                  try {
                    const op = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      gp = null === this || void 0 === this ? void 0 : this.destination;
                    op && gp && !1 === gp.sameDocument && "string" === typeof gp.url && pp("navigate-intercept", gp.url)
                  } catch (gp) {}
                  return HT.call(this, op)
                }), uT = !0
              } else WT || (WT = window.history.pushState), window.history.pushState = function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                const Tp = WT.apply(window.history, gp);
                return pp("pushState"), Tp
              }, cT || (cT = window.history.replaceState), window.history.replaceState = function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                const Tp = cT.apply(window.history, gp);
                return pp("replaceState"), Tp
              }, GT = () => pp("popstate"), wT = () => pp("hashchange"), window.addEventListener("popstate", GT), window.addEventListener("hashchange", wT), uT = !0;
            return XT
          }(),
          Zp = (Tp = ["pointerdown", "keydown"], kT || (kT = new vg), Tp.forEach((pp => {
            if (!MT.has(pp)) {
              const op = () => {
                kT.notify({
                  type: "interaction",
                  name: pp
                })
              };
              window.addEventListener(pp, op), MT.add(pp), nT.set(pp, op)
            }
          })), kT);
        var Tp;
        const zp = new JT((new vg).merge(pp, op, gp), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: pp => function(pp) {
            return pp.type === dg
          }(pp) ? pp.request.requestId : void 0,
          isOperationEnd: pp => function(pp) {
            return pp.type === Vg
          }(pp) ? pp.request.requestId : void 0
        });
        zp.filter((pp => "tracking-ended" === pp.message)).subscribe((pp => {
          var op, gp;
          if ((null === (op = pp.events) || void 0 === op ? void 0 : op.some((pp => "url-change" === pp.type))) && (null === (gp = pp.events) || void 0 === gp ? void 0 : gp.some((pp => "dom-mutation" === pp.type)))) {
            var Zp;
            const op = null === (Zp = pp.events) || void 0 === Zp ? void 0 : Zp.find((pp => "url-change" === pp.type));
            Cp.api.pushEvent("faro.navigation", {
              fromUrl: null === op || void 0 === op ? void 0 : op.from,
              toUrl: null === op || void 0 === op ? void 0 : op.to,
              sameDocument: String(!0),
              duration: pp.duration
            })
          }
        })), Zp.subscribe((() => {
          zp.startTracking()
        }))
      }
    };

    function xT() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const op = [new yT, new cg, new WZ, new Og, new wg, new YT];
      return !1 !== pp.enablePerformanceInstrumentation && op.unshift(new eZ), !1 !== pp.enableContentSecurityPolicyInstrumentation && op.push(new sT), !1 !== pp.captureConsole && op.push(new mg), op
    }
    var QT = gp(9380);
    let ET, hT;

    function tT() {
      const pp = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ET === pp && hT || (hT = new QT.UAParser(pp).getResult(), ET = pp), hT
    }
    const eT = () => {
        const {
          browser: pp,
          os: op,
          ua: gp
        } = tT(), {
          name: Zp,
          version: Tp
        } = pp, {
          name: zp,
          version: Op
        } = op, Dp = navigator.language, ap = gp.includes("Mobi"), Bp = function() {
          if (!Zp || !Tp) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Zp && void 0 !== Zp ? Zp : Gg,
            version: null !== Tp && void 0 !== Tp ? Tp : Gg,
            os: `${null!==zp&&void 0!==zp?zp:Gg} ${null!==Op&&void 0!==Op?Op:Gg}`,
            userAgent: null !== gp && void 0 !== gp ? gp : Gg,
            language: null !== Dp && void 0 !== Dp ? Dp : Gg,
            mobile: ap,
            brands: null !== Bp && void 0 !== Bp ? Bp : Gg,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      fT = () => {
        const {
          name: pp,
          version: op
        } = tT().os;
        if (!pp && !op) return {};
        const gp = {};
        return pp && (gp.name = pp), op && (gp.version = op), {
          os: gp
        }
      };

    function KT(pp) {
      var op, gp, Zp;
      return {
        id: null !== (op = null === (gp = Cp.config) || void 0 === gp || null === (gp = gp.sessionTracking) || void 0 === gp || null === (Zp = gp.generateSessionId) || void 0 === Zp ? void 0 : Zp.call(gp)) && void 0 !== op ? op : Vo(),
        attributes: pp
      }
    }
    const NT = () => ({
      sdk: {
        name: "faro-web",
        version: zg
      }
    });
    var pz = class extends Zg {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let oz = function(pp) {
      return pp.EXCEPTION = "exception", pp.LOG = "log", pp.MEASUREMENT = "measurement", pp.TRACE = "trace", pp.EVENT = "event", pp
    }({});
    const gz = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Zz(pp, op) {
      var gp, Zp;
      if (void 0 === op) return pp;
      if (void 0 === pp) return {
        resourceSpans: op
      };
      const Tp = null === (gp = pp.resourceSpans) || void 0 === gp ? void 0 : gp[0];
      if (void 0 === Tp) return pp;
      const zp = (null === Tp || void 0 === Tp ? void 0 : Tp.scopeSpans) || [],
        Op = (null === op || void 0 === op || null === (Zp = op[0]) || void 0 === Zp ? void 0 : Zp.scopeSpans) || [];
      return og(og({}, pp), {}, {
        resourceSpans: [og(og({}, Tp), {}, {
          scopeSpans: [...zp, ...Op]
        })]
      })
    }

    function Tz(pp) {
      let op = {
        meta: {}
      };
      return void 0 !== pp[0] && (op.meta = pp[0].meta), pp.forEach((pp => {
        switch (pp.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const gp = gz[pp.type],
              Zp = op[gp];
            op = og(og({}, op), {}, {
              [gp]: void 0 === Zp ? [pp.payload] : [...Zp, pp.payload]
            });
            break
          }
          case "trace":
            op = og(og({}, op), {}, {
              traces: Zz(op.traces, pp.payload.resourceSpans)
            })
        }
      })), op
    }
    var zz = class extends pz {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = pp, this.name = "@grafana/faro-web-sdk:transport-console", this.version = zg
      }
      send(pp) {
        var op;
        return this.unpatchedConsole[null !== (op = this.options.level) && void 0 !== op ? op : Sg.DEBUG]("New event", Tz([pp]))
      }
    };
    const Oz = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Dz = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      az = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Bz = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Iz = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      lz = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function bz(pp) {
      let {
        weekday: op,
        day: gp,
        month: Zp,
        year: Tp,
        hour: zp,
        minute: Op,
        second: Dp
      } = pp;
      if (Tp < 1900 || gp < 1 || zp > 23 || Op > 59 || Dp > 60) return;
      const ap = 60 === Dp,
        Bp = new Date(0);
      return Bp.setUTCFullYear(Tp, Zp, gp), Bp.setUTCHours(zp, Op, ap ? 59 : Dp, 0), Bp.getUTCDay() === op && Bp.getUTCDate() === gp && Bp.getUTCMonth() === Zp && Bp.getUTCFullYear() === Tp && Bp.getUTCHours() === zp && Bp.getUTCMinutes() === Op && Bp.getUTCSeconds() === (ap ? 59 : Dp) ? Bp.getTime() + (ap ? 1e3 : 0) : void 0
    }
    var jz = class {
      constructor(pp) {
        this.options = pp, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var pp = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const op = this.sequence++;
        let gp = !1;
        return {
          deliver: function() {
            var gp = hZ((function*(gp) {
              const Zp = pp.options.getNow();
              let Tp, zp = 0;
              for (;;) {
                var Op, Dp, ap;
                const Bp = pp.options.retry.maxAttempts - zp,
                  Ip = yield pp.runAttempt((() => gp(Bp, pp.unloading)), zp > 0);
                if (zp += Ip.attemptsMade, "success" === Ip.kind) return {
                  kind: "success",
                  attempts: zp,
                  elapsedTimeMs: pp.options.getNow() - Zp
                };
                if (Tp = Ip.failure, "terminal" === Ip.kind || pp.unloading) return {
                  kind: "terminal",
                  attempts: zp,
                  elapsedTimeMs: pp.options.getNow() - Zp,
                  failure: Tp
                };
                if (zp >= pp.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: zp,
                  elapsedTimeMs: pp.options.getNow() - Zp,
                  failure: Tp,
                  reason: "retries-exhausted"
                };
                if (null != Ip.retryAfterMs && Ip.retryAfterMs > pp.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: zp,
                  elapsedTimeMs: pp.options.getNow() - Zp,
                  failure: Tp,
                  reason: "retry-after-too-long"
                };
                const lp = Math.min(null !== (Op = Ip.retryAfterMs) && void 0 !== Op ? Op : pp.options.retry.initialBackoffMs * Math.pow(pp.options.retry.backoffMultiplier, zp - 1), pp.options.retry.maxBackoffMs);
                if (null === (Dp = (ap = pp.options).onRetry) || void 0 === Dp || Dp.call(ap, lp, zp + 1), yield pp.waitForTurn(op, lp)) {
                  const op = pp.options.retry.maxAttempts - zp,
                    Tp = yield pp.runAttempt((() => gp(op, !0)));
                  return zp += Tp.attemptsMade, {
                    kind: "success" === Tp.kind ? "success" : "terminal",
                    attempts: zp,
                    elapsedTimeMs: pp.options.getNow() - Zp,
                    failure: "success" === Tp.kind ? void 0 : Tp.failure
                  }
                }
              }
            }));
            return function(pp) {
              return gp.apply(this, arguments)
            }
          }(),
          release: () => {
            gp || (gp = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const pp = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const op of pp) op.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((gp, Zp) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const op = () => {
                this.inProgress--, this.runNextAttempt()
              };
              pp().then((pp => {
                op(), gp(pp)
              }), (pp => {
                op(), Zp(pp)
              }))
            },
            isRedelivery: op
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const pp = this.options.getNow(),
            op = this.attemptQueue.findIndex((op => {
              let {
                isRedelivery: gp
              } = op;
              return this.unloading || !gp || pp >= this.nextSendAt
            }));
          if (op < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - pp)));
          const [gp] = this.attemptQueue.splice(op, 1);
          gp.isRedelivery && !this.unloading && (this.nextSendAt = pp + 1), gp.run()
        }
      }
      waitForTurn(pp, op) {
        const gp = Math.min(op * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((op => {
          this.waiting.push({
            sequence: pp,
            readyAt: this.options.getNow() + gp,
            resolve: op
          }), this.waiting.sort(((pp, op) => pp.readyAt === op.readyAt ? pp.sequence - op.sequence : pp.readyAt - op.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const pp = this.waiting[0],
          op = pp.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const op = this.waiting.indexOf(pp);
          op >= 0 && this.waiting.splice(op, 1), pp.resolve(!1), this.scheduleNext()
        }), Math.max(0, op - this.options.getNow()))
      }
    };

    function qz(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if ({}.hasOwnProperty.call(pp, Zp)) {
            if (op.includes(Zp)) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.includes(gp) || {}.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }

    function Cz(pp) {
      const {
        size: op,
        concurrency: gp
      } = pp, Zp = [];
      let Tp = 0;
      const zp = () => {
        if (Tp < gp && Zp.length) {
          const {
            producer: pp,
            resolve: op,
            reject: gp
          } = Zp.shift();
          Tp++, pp().then((pp => {
            Tp--, zp(), op(pp)
          }), (pp => {
            Tp--, zp(), gp(pp)
          }))
        }
      };
      return {
        add: pp => {
          if (Zp.length + Tp >= op) throw new Error("Task buffer full");
          return new Promise(((op, gp) => {
            Zp.push({
              producer: pp,
              resolve: op,
              reject: gp
            }), zp()
          }))
        }
      }
    }
    const iz = ["headers"],
      Uz = ["keepalive", "signal"],
      rz = new Set([408, 425, 429, 500, 502, 503, 504]),
      dz = new Set([429, 503]);
    let Vz = 0,
      vz = 0;
    var Sz = class extends Error {};
    var Rz = class extends pz {
      constructor(pp) {
        var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up;
        super(), this.options = pp, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = zg, this.pendingCustomSends = 0, this.getNow = null !== (op = pp.getNow) && void 0 !== op ? op : Date.now, this.requestTimeoutMs = null !== (gp = pp.requestTimeoutMs) && void 0 !== gp ? gp : 1e4, this.compressionEnabled = null !== (Zp = pp.requestCompression) && void 0 !== Zp && Zp && "undefined" !== typeof CompressionStream, pp.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new jz({
          bufferSize: null !== (Tp = pp.bufferSize) && void 0 !== Tp ? Tp : 30,
          concurrency: null !== (zp = pp.concurrency) && void 0 !== zp ? zp : 5,
          retry: {
            maxAttempts: null !== (Op = null === (Dp = pp.retry) || void 0 === Dp ? void 0 : Dp.maxAttempts) && void 0 !== Op ? Op : 3,
            initialBackoffMs: null !== (ap = null !== (Bp = null === (Ip = pp.retry) || void 0 === Ip ? void 0 : Ip.initialBackoffMs) && void 0 !== Bp ? Bp : pp.defaultRateLimitBackoffMs) && void 0 !== ap ? ap : 1e3,
            maxBackoffMs: null !== (lp = null === (bp = pp.retry) || void 0 === bp ? void 0 : bp.maxBackoffMs) && void 0 !== lp ? lp : 3e4,
            backoffMultiplier: null !== (jp = null === (qp = pp.retry) || void 0 === qp ? void 0 : qp.backoffMultiplier) && void 0 !== jp ? jp : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Cp = pp.getRandom) && void 0 !== Cp ? Cp : Math.random,
          onRetry: (pp, op) => {
            this.logDebug(`Retrying failed request after ${pp}ms. Attempt ${op}.`)
          }
        }), this.customPromiseBuffer = Cz({
          size: null !== (ip = pp.bufferSize) && void 0 !== ip ? ip : 30,
          concurrency: null !== (Up = pp.concurrency) && void 0 !== Up ? Up : 5
        }), this.defaultPromiseBuffer = {
          add: pp => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(pp);
            const op = this.deliveryQueue.reserve();
            if (!op) throw new Error("Task buffer full");
            return this.runBufferedTask(op, pp)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (pp => {
          pp.persisted && this.deliveryQueue.resume()
        })))
      }
      send(pp) {
        var op = this;
        return hZ((function*() {
          const gp = op.promiseBuffer;
          if (gp !== op.defaultPromiseBuffer || gp.add !== op.defaultBufferAdd) {
            op.pendingCustomSends++;
            try {
              yield gp.add((() => op.deliver(pp)))
            } catch (Zp) {
              op.logError("Permanent delivery failure", {
                error: Zp,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              op.pendingCustomSends--
            }
          } else yield op.deliver(pp)
        }))()
      }
      runBufferedTask(pp, op) {
        return hZ((function*() {
          let gp;
          try {
            return yield pp.deliver(hZ((function*() {
              return gp = yield op(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), gp
          } finally {
            pp.release()
          }
        }))()
      }
      deliver(pp) {
        var op = this;
        return hZ((function*() {
          const gp = op.deliveryQueue.reserve();
          if (gp) try {
            const Zp = yield op.prepareRequest(pp), Tp = yield gp.deliver(((pp, gp) => op.performAttempt(Zp, pp, gp)));
            "terminal" === Tp.kind && op.logError("retries-exhausted" === Tp.reason ? "Delivery retries exhausted" : "Permanent delivery failure", bo(bo({}, Tp.failure), {}, {
              reason: Tp.reason,
              attempts: Tp.attempts,
              elapsedTimeMs: Tp.elapsedTimeMs
            }))
          } catch (Zp) {
            op.logError("Permanent delivery failure", {
              error: Zp,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            gp.release()
          } else op.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var pp;
        return [this.options.url].concat(null !== (pp = this.config.ignoreUrls) && void 0 !== pp ? pp : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(pp) {
        var op = this;
        return hZ((function*() {
          var gp, Zp;
          const Tp = Tz(pp),
            zp = null === (gp = Tp.meta.session) || void 0 === gp ? void 0 : gp.id,
            Op = JSON.stringify(Tp),
            Dp = null !== (Zp = op.options.requestOptions) && void 0 !== Zp ? Zp : {},
            {
              headers: ap = {}
            } = Dp,
            Bp = qz(Dp, iz),
            {
              keepalive: Ip,
              signal: lp
            } = Bp,
            bp = qz(Bp, Uz),
            jp = {};
          for (const [pp, op] of Object.entries(ap)) jp[pp] = "function" === typeof op ? yield op(): op;
          let qp = Op,
            Cp = function(pp) {
              return "undefined" === typeof TextEncoder ? pp.length : (new TextEncoder).encode(pp).byteLength
            }(Op);
          const ip = {};
          return op.compressionEnabled && (qp = yield op.compress(Op), Cp = qp.size, ip["Content-Encoding"] = "gzip"), {
            bodySize: Cp,
            sessionId: zp,
            requestInit: bo({
              method: "POST",
              headers: bo(bo(bo(bo(bo({
                "Content-Type": "application/json"
              }, ip), jp), op.options.apiKey ? {
                "x-api-key": op.options.apiKey
              } : {}), zp ? {
                "x-faro-session-id": zp
              } : {}), {}, {
                "Idempotency-Key": Vo(20)
              }),
              body: qp
            }, bp)
          }
        }))()
      }
      performAttempt(pp, op, gp) {
        var Zp = this;
        return hZ((function*() {
          var Tp;
          const zp = null === (Tp = Zp.options.requestOptions) || void 0 === Tp ? void 0 : Tp.signal;
          if (null === zp || void 0 === zp ? void 0 : zp.aborted) return {
            kind: "terminal",
            failure: {
              error: zp.reason
            },
            attemptsMade: 0
          };
          let Op = 0;
          try {
            var Dp;
            const Tp = yield Zp.fetchWithKeepaliveFallback(pp.requestInit, pp.bodySize, !!gp || (null === (Dp = Zp.options.requestOptions) || void 0 === Dp ? void 0 : Dp.keepalive), op, (() => Op++));
            if (Zp.handleResponse(Tp, pp.sessionId), Tp.status >= 200 && Tp.status < 300) return {
              kind: "success",
              attemptsMade: Op
            };
            const zp = {
              status: Tp.status
            };
            return !rz.has(Tp.status) || gp ? {
              kind: "terminal",
              failure: zp,
              attemptsMade: Op
            } : {
              kind: "retry",
              failure: zp,
              attemptsMade: Op,
              retryAfterMs: dz.has(Tp.status) ? Zp.getRetryAfterDelayMs(Tp) : void 0
            }
          } catch (ap) {
            const pp = {
              error: ap
            };
            return (null === zp || void 0 === zp ? void 0 : zp.aborted) || !Zp.isFetchNetworkError(ap) || gp ? {
              kind: "terminal",
              failure: pp,
              attemptsMade: Op
            } : {
              kind: "retry",
              failure: pp,
              attemptsMade: Op
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(pp, op, gp, Zp, Tp) {
        var zp = this;
        return hZ((function*() {
          const Op = zp.getNow(),
            Dp = zp.reserveKeepalive(op, gp);
          try {
            return yield zp.fetchWithTimeout(bo(bo({}, pp), {}, {
              keepalive: Dp.keepalive
            }), zp.requestTimeoutMs, Tp)
          } catch (Bp) {
            var ap;
            if (Dp.keepalive && Zp > 1 && zp.isFetchNetworkError(Bp) && !(Bp instanceof Sz) && !(null === (ap = zp.options.requestOptions) || void 0 === ap || null === (ap = ap.signal) || void 0 === ap ? void 0 : ap.aborted)) {
              zp.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const op = zp.requestTimeoutMs - (zp.getNow() - Op);
              return zp.fetchWithTimeout(bo(bo({}, pp), {}, {
                keepalive: !1
              }), op, Tp)
            }
            throw Bp
          } finally {
            Dp.release()
          }
        }))()
      }
      fetchWithTimeout(pp, op, gp) {
        var Zp = this;
        return hZ((function*() {
          var Tp;
          const zp = null === (Tp = Zp.options.requestOptions) || void 0 === Tp ? void 0 : Tp.signal;
          if (Zp.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return gp(), fetch(Zp.options.url, bo(bo({}, pp), {}, {
            signal: zp
          }));
          if (op <= 0) throw new Sz("Request timed out");
          const Op = new AbortController,
            Dp = () => Op.abort(null === zp || void 0 === zp ? void 0 : zp.reason);
          null === zp || void 0 === zp || zp.addEventListener("abort", Dp, {
            once: !0
          });
          let ap = !1;
          const Bp = setTimeout((() => {
            ap = !0, Op.abort()
          }), op);
          try {
            return gp(), yield fetch(Zp.options.url, bo(bo({}, pp), {}, {
              signal: Op.signal
            }))
          } catch (Ip) {
            if (ap && !(null === zp || void 0 === zp ? void 0 : zp.aborted)) throw new Sz("Request timed out");
            throw Ip
          } finally {
            clearTimeout(Bp), null === zp || void 0 === zp || zp.removeEventListener("abort", Dp)
          }
        }))()
      }
      getRetryAfterDelayMs(pp) {
        const op = pp.headers.get("Retry-After");
        if (!op) return;
        if (/^\d+$/.test(op)) {
          const pp = 1e3 * Number(op);
          return Number.isFinite(pp) ? pp : Number.POSITIVE_INFINITY
        }
        const gp = this.getNow(),
          Zp = function(pp, op) {
            const gp = Oz.exec(pp);
            if (gp) {
              const [, pp, op, Zp, Tp, zp, Op, Dp] = gp;
              return bz({
                weekday: Bz.indexOf(pp),
                day: Number(op),
                month: lz.indexOf(Zp),
                year: Number(Tp),
                hour: Number(zp),
                minute: Number(Op),
                second: Number(Dp)
              })
            }
            const Zp = Dz.exec(pp);
            if (Zp) {
              const [, pp, gp, Op, Dp, ap, Bp, Ip] = Zp, lp = new Date(op);
              if (Number.isNaN(lp.getTime())) return;
              const bp = lp.getUTCFullYear();
              let jp = 100 * Math.floor(bp / 100) + Number(Dp);
              jp < bp && (jp += 100);
              const qp = lz.indexOf(Op),
                Cp = {
                  month: qp,
                  day: Number(gp),
                  hour: Number(ap),
                  minute: Number(Bp),
                  second: Number(Ip),
                  millisecond: 0
                },
                ip = {
                  month: lp.getUTCMonth(),
                  day: lp.getUTCDate(),
                  hour: lp.getUTCHours(),
                  minute: lp.getUTCMinutes(),
                  second: lp.getUTCSeconds(),
                  millisecond: lp.getUTCMilliseconds()
                };
              return (jp > bp + 50 || jp === bp + 50 && (zp = ip, ((Tp = Cp).month - zp.month || Tp.day - zp.day || Tp.hour - zp.hour || Tp.minute - zp.minute || Tp.second - zp.second || Tp.millisecond - zp.millisecond) > 0)) && (jp -= 100), bz({
                weekday: Iz.indexOf(pp),
                day: Number(gp),
                month: qp,
                year: jp,
                hour: Number(ap),
                minute: Number(Bp),
                second: Number(Ip)
              })
            }
            var Tp, zp;
            const Op = az.exec(pp);
            if (!Op) return;
            const [, Dp, ap, Bp, Ip, lp, bp, jp, qp] = Op;
            return bz({
              weekday: Bz.indexOf(Dp),
              day: Number(null !== Bp && void 0 !== Bp ? Bp : Ip),
              month: lz.indexOf(ap),
              year: Number(qp),
              hour: Number(lp),
              minute: Number(bp),
              second: Number(jp)
            })
          }(op, gp);
        return null == Zp ? void 0 : Math.max(0, Zp - gp)
      }
      reserveKeepalive(pp, op) {
        if (!1 === op || pp > 6e4 || Vz + pp > 6e4 || vz >= 9) return {
          keepalive: !1,
          release: Eo
        };
        Vz += pp, vz++;
        let gp = !1;
        return {
          keepalive: !0,
          release: () => {
            gp || (gp = !0, Vz -= pp, vz--)
          }
        }
      }
      handleResponse(pp, op) {
        202 === pp.status && "invalid" === pp.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), op), pp.text().catch(Eo)
      }
      isFetchNetworkError(pp) {
        return pp instanceof TypeError || pp instanceof Sz || pp instanceof DOMException && "AbortError" === pp.name
      }
      compress(pp) {
        return hZ((function*() {
          const op = [],
            gp = new ReadableStream({
              start(op) {
                op.enqueue((new TextEncoder).encode(pp)), op.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: pp,
              value: Zp
            } = yield gp.read();
            if (pp) return new Blob(op);
            op.push(Zp)
          }
        }))()
      }
      extendFaroSession(pp, op, gp) {
        var Zp, Tp;
        const zp = pp.sessionTracking;
        if (!(null === zp || void 0 === zp ? void 0 : zp.enabled)) return void op("Session expired.");
        const {
          fetchUserSession: Op,
          storeUserSession: Dp
        } = Qo(zp), ap = null === (Zp = this.metas.value.session) || void 0 === Zp ? void 0 : Zp.id, Bp = null === (Tp = Op()) || void 0 === Tp ? void 0 : Tp.sessionId;
        gp && gp === ap && gp === Bp ? (no({
          fetchUserSession: Op,
          storeUserSession: Dp
        })({
          forceSessionExtend: !0
        }), op("Session expired; created new session.")) : op("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Fz = () => {
      const pp = window.k6;
      return {
        k6: bo({
          isK6Browser: !0
        }, (null === pp || void 0 === pp ? void 0 : pp.testRunId) && {
          testRunId: null === pp || void 0 === pp ? void 0 : pp.testRunId
        })
      }
    };
    let Az, yz;

    function sz() {
      let {
        generatePageId: pp,
        initialPageMeta: op
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const gp = location.href;
        return Jp(pp) && Az !== gp && (Az = gp, yz = pp(location)), {
          page: bo(bo({
            url: gp
          }, yz ? {
            id: yz
          } : {}), op)
        }
      }
    }

    function Jz() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gg,
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gp = to;
      return op > 0 && (gp.error = op >= 1 ? function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        pp.error(`${gp.prefix}\n`, ...Zp)
      } : Eo, gp.warn = op >= 2 ? function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        pp.warn(`${gp.prefix}\n`, ...Zp)
      } : Eo, gp.info = op >= 3 ? function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        pp.info(`${gp.prefix}\n`, ...Zp)
      } : Eo, gp.debug = op >= 4 ? function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        pp.debug(`${gp.prefix}\n`, ...Zp)
      } : Eo), gp
    }
    const Lz = "faro",
      kz = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Mz = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function nz(pp) {
      var op, gp, Tp, zp, Op, Dp;
      const ap = [],
        Ip = Jz(pp.unpatchedConsole, pp.internalLoggerLevel);
      pp.transports ? ((pp.url || pp.apiKey) && Ip.error('if "transports" is defined, "url" and "apiKey" should not be defined'), ap.push(...pp.transports)) : pp.url ? ap.push(new Rz({
        url: pp.url,
        apiKey: pp.apiKey,
        requestCompression: pp.requestCompression
      })) : Ip.error('either "url" or "transports" must be defined');
      const {
        dedupe: lp = !0,
        eventDomain: bp = Zp,
        globalObjectKey: jp = Lz,
        instrumentations: qp = xT(),
        internalLoggerLevel: Cp = eo,
        isolate: ip = !1,
        logArgsSerializer: Up = Xg,
        metas: rp = mz(pp),
        paused: dp = !1,
        preventGlobalExposure: Vp = !1,
        unpatchedConsole: vp = gg,
        url: Sp,
        experimental: Rp
      } = pp, Fp = qz(pp, Mz), Ap = null !== (op = null === Rp || void 0 === Rp ? void 0 : Rp.trackNavigation) && void 0 !== op && op, yp = {
        dataAttributeName: pT(null !== (gp = null === (Tp = pp.userActionsInstrumentation) || void 0 === Tp ? void 0 : Tp.dataAttributeName) && void 0 !== gp ? gp : fZ),
        excludeItem: null === (zp = pp.userActionsInstrumentation) || void 0 === zp ? void 0 : zp.excludeItem,
        initialActivityTimeout: oT(null === (Op = pp.userActionsInstrumentation) || void 0 === Op ? void 0 : Op.initialActivityTimeout, 100, (pp => Ip.warn(pp)))
      };
      return bo(bo({}, Fp), {}, {
        batching: bo(bo({}, kz), pp.batching),
        dedupe: lp,
        globalObjectKey: jp,
        instrumentations: Xz(qp, pp),
        internalLoggerLevel: Cp,
        isolate: ip,
        logArgsSerializer: Up,
        metas: rp,
        parseStacktrace: rg,
        paused: dp,
        preventGlobalExposure: Vp,
        transports: ap,
        unpatchedConsole: vp,
        eventDomain: bp,
        ignoreUrls: [...null !== (Dp = pp.ignoreUrls) && void 0 !== Dp ? Dp : [], ...Sp ? [Sp] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: bo(bo(bo({}, Bp), pp.sessionTracking), Wz({
          trackGeolocation: pp.trackGeolocation,
          sessionTracking: pp.sessionTracking
        })),
        userActionsInstrumentation: yp,
        experimental: {
          trackNavigation: Ap
        }
      })
    }

    function Xz(pp, op) {
      let {
        experimental: gp
      } = op;
      var Zp;
      const Tp = null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.trackNavigation) && void 0 !== Zp && Zp;
      return pp.filter((pp => !("@grafana/faro-web-sdk:instrumentation-navigation" === pp.name && !Tp)))
    }

    function mz(pp) {
      var op, gp, Zp;
      const {
        page: Tp,
        generatePageId: zp
      } = null !== (op = null === pp || void 0 === pp ? void 0 : pp.pageTracking) && void 0 !== op ? op : {}, Op = [eT, fT, sz({
        generatePageId: zp,
        initialPageMeta: Tp
      }), ...null !== (gp = pp.metas) && void 0 !== gp ? gp : [], NT];
      return sp(null === (Zp = window) || void 0 === Zp ? void 0 : Zp.k6) ? [...Op, Fz] : Op
    }

    function Wz(pp) {
      let {
        trackGeolocation: op,
        sessionTracking: gp
      } = pp;
      var Zp;
      const Tp = {};
      return Ap(op) && (Tp.geoLocationTrackingEnabled = op), hp(Tp) ? {} : {
        session: bo(bo({}, null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.session) && void 0 !== Zp ? Zp : {}), {}, {
          overrides: Tp
        })
      }
    }
    const cz = new WeakSet;

    function Gz(pp) {
      return cz.add(pp), pp
    }

    function wz(pp, op) {
      if (pp.capture) return Gz(pp.capture(op));
      const gp = Gz(pp.value);
      return null === op || void 0 === op || op(), gp
    }

    function Pz(pp) {
      const op = `__faroBundleId_${pp}`,
        gp = null === Ip || void 0 === Ip ? void 0 : Ip[op];
      if ("string" === typeof gp && "" !== gp) return gp;
      const Zp = "undefined" !== typeof window ? window[op] : void 0;
      return "string" === typeof Zp && "" !== Zp ? Zp : void 0
    }

    function Hz(pp) {
      var op, gp;
      const Zp = pp.config.app.name,
        Tp = Zp ? function(pp) {
          return null === Ip || void 0 === Ip ? void 0 : Ip[`__faroGitHash_${pp}`]
        }(Zp) : void 0,
        zp = {
          sdk: {
            version: zg,
            name: "faro"
          },
          app: og({
            bundleId: Zp && Pz(Zp)
          }, void 0 !== Tp ? {
            gitHash: Tp
          } : {})
        },
        Op = null === (op = pp.config.sessionTracking) || void 0 === op ? void 0 : op.session;
      Op && pp.api.setSession(Op), pp.config.app && (zp.app = og(og({}, pp.config.app), zp.app)), pp.config.user && (zp.user = pp.config.user), pp.config.view && (zp.view = pp.config.view), pp.metas.add(zp, ...null !== (gp = pp.config.metas) && void 0 !== gp ? gp : [])
    }
    var uz = class {
      constructor(pp, op) {
        var gp, Zp;
        this.signalBuffer = [], this.itemLimit = null !== (gp = null === op || void 0 === op ? void 0 : op.itemLimit) && void 0 !== gp ? gp : 50, this.sendTimeout = null !== (Zp = null === op || void 0 === op ? void 0 : op.sendTimeout) && void 0 !== Zp ? Zp : 250, this.paused = (null === op || void 0 === op ? void 0 : op.paused) || !1, this.sendFn = pp, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(pp) {
        this.paused || (this.signalBuffer.push(pp), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(pp) {
        const op = new Map;
        return pp.forEach((pp => {
          const gp = JSON.stringify(pp.meta);
          let Zp = op.get(gp);
          Zp = void 0 === Zp ? [pp] : [...Zp, pp], op.set(gp, Zp)
        })), Array.from(op.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const pp = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(pp).forEach(this.sendFn)
        } catch (op) {
          throw this.signalBuffer = [...pp, ...this.signalBuffer], this.trimBufferToLimit(), op
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Yz(pp, op, gp, Zp) {
      var Tp;
      op.debug("Initializing transports");
      const zp = [];
      let Op = [];
      const Dp = pp => {
        let op = pp;
        for (const Zp of Op) {
          const pp = op.map(Zp).filter(Boolean);
          if (0 === pp.length) return [];
          op = xz(pp, gp)
        }
        return op
      };
      let ap;
      (null === (Tp = gp.batching) || void 0 === Tp ? void 0 : Tp.enabled) && (ap = new uz((pp => {
        const gp = Dp(pp);
        if (0 !== gp.length)
          for (const Zp of zp) op.debug(`Transporting item using ${Zp.name}\n`, gp), Zp.isBatched() && Zp.send(gp)
      }), {
        sendTimeout: gp.batching.sendTimeout,
        itemLimit: gp.batching.itemLimit,
        paused: gp.paused
      }));
      return {
        add: function() {
          op.debug("Adding transports");
          for (var Tp = arguments.length, Op = new Array(Tp), Dp = 0; Dp < Tp; Dp++) Op[Dp] = arguments[Dp];
          Op.forEach((Tp => {
            op.debug(`Adding "${Tp.name}" transport`), zp.some((pp => pp === Tp)) ? op.warn(`Transport ${Tp.name} is already added`) : (Tp.unpatchedConsole = pp, Tp.internalLogger = op, Tp.config = gp, Tp.metas = Zp, zp.push(Tp))
          }))
        },
        addBeforeSendHooks: function() {
          op.debug("Adding beforeSendHooks\n", Op);
          for (var pp = arguments.length, gp = new Array(pp), Zp = 0; Zp < pp; Zp++) gp[Zp] = arguments[Zp];
          gp.forEach((pp => {
            pp && Op.push(pp)
          }))
        },
        getBeforeSendHooks: () => [...Op],
        execute: pp => {
          var Tp;
          if (!gp.paused && Yo(Zp).shouldCapture()) {
            if (lp = pp.meta, !cz.has(lp)) {
              var Op, Bp, Ip;
              const op = null === (Op = Zp.value.session) || void 0 === Op ? void 0 : Op.id,
                Tp = wz(Zp);
              if (gp.paused) return;
              const zp = og({}, pp.meta);
              (null === (Bp = zp.session) || void 0 === Bp ? void 0 : Bp.id) === op && (null === (Ip = Tp.session) || void 0 === Ip ? void 0 : Ip.id) !== op && (void 0 === Tp.session ? delete zp.session : zp.session = Tp.session), pp = og(og({}, pp), {}, {
                meta: Gz(zp)
              })
            }
            var lp;
            (null === (Tp = gp.batching) || void 0 === Tp ? void 0 : Tp.enabled) && (null === ap || void 0 === ap || ap.addItem(pp)), (pp => {
              var Zp;
              if ((null === (Zp = gp.batching) || void 0 === Zp ? void 0 : Zp.enabled) && zp.every((pp => pp.isBatched()))) return;
              const [Tp] = Dp([pp]);
              if (void 0 !== Tp)
                for (const Dp of zp) {
                  var Op;
                  op.debug(`Transporting item using ${Dp.name}\n`, Tp), Dp.isBatched() ? (null === (Op = gp.batching) || void 0 === Op ? void 0 : Op.enabled) || Dp.send([Tp]) : Dp.send(Tp)
                }
            })(pp)
          }
        },
        isPaused: () => gp.paused,
        pause: () => {
          op.debug("Pausing transports"), null === ap || void 0 === ap || ap.pause(), gp.paused = !0
        },
        remove: function() {
          op.debug("Removing transports");
          for (var pp = arguments.length, gp = new Array(pp), Zp = 0; Zp < pp; Zp++) gp[Zp] = arguments[Zp];
          gp.forEach((pp => {
            op.debug(`Removing "${pp.name}" transport`);
            const gp = zp.indexOf(pp); - 1 !== gp ? zp.splice(gp, 1) : op.warn(`Transport "${pp.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var pp = arguments.length, gp = new Array(pp), Zp = 0; Zp < pp; Zp++) gp[Zp] = arguments[Zp];
          op.debug("Removing beforeSendHooks"), Op = Op.filter((pp => !gp.includes(pp)))
        },
        get transports() {
          return [...zp]
        },
        unpause: () => {
          op.debug("Unpausing transports"), null === ap || void 0 === ap || ap.start(), gp.paused = !1
        }
      }
    }

    function xz(pp, op) {
      if (op.preserveOriginalError)
        for (const gp of pp) "exception" === gp.type && delete gp.payload.originalError;
      return pp
    }
    let Qz = gg;

    function Ez(pp) {
      var op;
      return Qz = null !== (op = pp.unpatchedConsole) && void 0 !== op ? op : Qz, Qz
    }
    let hz, tz = to;

    function ez(pp, op) {
      return tz = Jz(pp, op.internalLoggerLevel), tz
    }

    function fz(pp) {
      let {
        internalLogger: op,
        config: gp,
        metas: Zp,
        transports: Tp,
        tracesApi: zp,
        userActionsApi: Op
      } = pp;
      var Dp;
      op.debug("Initializing exceptions API");
      let ap = null;
      hz = null !== (Dp = gp.parseStacktrace) && void 0 !== Dp ? Dp : hz;
      const Bp = pp => {
          op.debug("Changing stacktrace parser"), hz = null !== pp && void 0 !== pp ? pp : hz
        },
        {
          ignoreErrors: Ip = [],
          preserveOriginalError: lp
        } = gp;
      return Bp(gp.parseStacktrace), {
        changeStacktraceParser: Bp,
        getStacktraceParser: () => hz,
        pushError: function(pp) {
          let {
            skipDedupe: Dp,
            stackFrames: Bp,
            type: bp,
            context: jp,
            spanContext: qp,
            timestampOverwriteMs: Cp,
            originalError: ip,
            fingerprint: Up,
            fatal: rp
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(pp, op) {
              const {
                message: gp,
                name: Zp,
                stack: Tp
              } = op;
              return zp = pp, Op = gp + " " + Zp + " " + Tp, zp.some((pp => Sp(pp) ? Op.includes(pp) : !!Op.match(pp)));
              var zp, Op
            }(Ip, null !== ip && void 0 !== ip ? ip : pp)) try {
            var dp, Vp;
            if (!Yo(Zp).shouldCapture()) return;
            const Ip = wo(og(og({}, function(pp) {
                let op = pp.cause;
                cp(op) ? op = pp.cause.toString() : null !== op && (sp(pp.cause) || Lp(pp.cause)) ? op = Go(pp.cause) : null != op && (op = pp.cause.toString());
                return null == op ? {} : {
                  cause: op
                }
              }(null !== ip && void 0 !== ip ? ip : pp)), null !== jp && void 0 !== jp ? jp : {})),
              Sp = og(og(og(og({
                type: bp || pp.name || "Error",
                value: pp.message,
                timestamp: Cp ? Uo(Cp) : io(),
                trace: qp ? {
                  trace_id: qp.traceId,
                  span_id: qp.spanId
                } : zp.getTraceContext()
              }, hp(Ip) ? {} : {
                context: Ip
              }), lp ? {
                originalError: ip
              } : {}), Up ? {
                fingerprint: Up
              } : {}), void 0 !== rp ? {
                fatal: rp
              } : {});
            Bp = null !== (dp = Bp) && void 0 !== dp ? dp : pp.stack ? null === hz || void 0 === hz ? void 0 : hz(pp).frames : void 0, (null === Bp || void 0 === Bp ? void 0 : Bp.length) && (Sp.stacktrace = {
              frames: Bp
            });
            const Rp = {
              type: Sp.type,
              value: Sp.value,
              stacktrace: Sp.stacktrace,
              context: Sp.context,
              fingerprint: Sp.fingerprint,
              fatal: null !== (Vp = Sp.fatal) && void 0 !== Vp && Vp
            };
            if (!Dp && gp.dedupe && !vp(ap) && vo(Rp, ap)) return void op.debug("Skipping error push because it is the same as the last one\n", Sp);
            const Fp = ap,
              Ap = wz(Zp);
            if (ap !== Fp && !Dp && gp.dedupe && vo(Rp, ap)) return;
            ap = Rp;
            const yp = {
              meta: Ap,
              payload: Sp,
              type: "exception"
            };
            op.debug("Pushing exception\n", yp), AT(Op.getActiveUserAction(), yp) || Tp.execute(yp)
          } catch (Rp) {
            op.error("Error pushing event", Rp)
          }
        }
      }
    }

    function Kz(pp, op, gp, Zp, Tp) {
      op.debug("Initializing API");
      let zp = null;
      const Op = function(pp) {
          let {
            transports: op,
            internalLogger: gp,
            config: Zp,
            pushEvent: Tp
          } = pp;
          var zp;
          const Op = null === (zp = Zp.userActionsInstrumentation) || void 0 === zp ? void 0 : zp.excludeItem;
          let Dp;
          const ap = () => Dp;
          return {
            startUserAction: (pp, Zp, zp) => {
              if (void 0 === ap()) {
                const gp = new RT({
                  name: pp,
                  transports: op,
                  attributes: Zp,
                  trigger: (null === zp || void 0 === zp ? void 0 : zp.triggerName) || "faroApiCall",
                  importance: (null === zp || void 0 === zp ? void 0 : zp.importance) || vT.Normal,
                  trackUserActionsExcludeItem: Op,
                  pushEvent: Tp
                });
                return gp.filter((pp => [3, 2].includes(pp))).first().subscribe((() => {
                  Dp = void 0
                })), FT.notify({
                  type: VT,
                  userAction: gp,
                  initialActivityTimeout: null === zp || void 0 === zp ? void 0 : zp.initialActivityTimeout
                }), Dp = gp, Dp
              }
              gp.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: ap
          }
        }({
          transports: Tp,
          config: gp,
          internalLogger: op,
          pushEvent: (pp, gp, Zp, Tp) => {
            zp ? zp(pp, gp, Zp, Tp) : op.warn("pushEventImpl is not initialized. Event dropped:", {
              name: pp,
              attributes: gp,
              domain: Zp,
              options: Tp
            })
          }
        }),
        Dp = function(pp, op, gp, Zp, Tp) {
          let zp;
          return op.debug("Initializing traces API"), {
            getOTEL: () => zp,
            getTraceContext: () => {
              const pp = null === zp || void 0 === zp ? void 0 : zp.trace.getSpanContext(zp.context.active());
              return pp ? {
                trace_id: pp.traceId,
                span_id: pp.spanId
              } : void 0
            },
            initOTEL: (pp, gp) => {
              op.debug("Initializing OpenTelemetry"), zp = {
                trace: pp,
                context: gp
              }
            },
            isOTELInitialized: () => !!zp,
            pushTraces: pp => {
              try {
                if (!Yo(Zp).shouldCapture()) return;
                const gp = {
                  type: "trace",
                  payload: pp,
                  meta: wz(Zp)
                };
                op.debug("Pushing trace\n", gp), Tp.execute(gp)
              } catch (gp) {
                op.error("Error pushing trace\n", gp)
              }
            }
          }
        }(0, op, 0, Zp, Tp),
        ap = {
          unpatchedConsole: pp,
          internalLogger: op,
          userActionsApi: Op,
          config: gp,
          metas: Zp,
          transports: Tp,
          tracesApi: Dp
        },
        Bp = function(pp) {
          let {
            internalLogger: op,
            config: gp,
            metas: Zp,
            transports: Tp,
            tracesApi: zp,
            userActionsApi: Op
          } = pp, Dp = null;
          return {
            pushEvent: function(pp, ap, Bp) {
              let {
                skipDedupe: Ip,
                spanContext: lp,
                timestampOverwriteMs: bp,
                customPayloadTransformer: jp = pp => pp
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Yo(Zp).shouldCapture()) return;
                const qp = wo(ap),
                  Cp = jp({
                    name: pp,
                    domain: null !== Bp && void 0 !== Bp ? Bp : gp.eventDomain,
                    attributes: hp(qp) ? void 0 : qp,
                    timestamp: bp ? Uo(bp) : io(),
                    trace: lp ? {
                      trace_id: lp.traceId,
                      span_id: lp.spanId
                    } : zp.getTraceContext()
                  }),
                  ip = {
                    name: Cp.name,
                    attributes: Cp.attributes,
                    domain: Cp.domain
                  };
                if (!Ip && gp.dedupe && !vp(Dp) && vo(ip, Dp)) return void op.debug("Skipping event push because it is the same as the last one\n", Cp);
                const Up = Dp,
                  rp = wz(Zp);
                if (Dp !== Up && !Ip && gp.dedupe && vo(ip, Dp)) return;
                Dp = ip;
                const dp = {
                  meta: rp,
                  payload: Cp,
                  type: "event"
                };
                op.debug("Pushing event\n", dp), AT(Op.getActiveUserAction(), dp) || Tp.execute(dp)
              } catch (qp) {
                op.error("Error pushing event", qp)
              }
            }
          }
        }(ap);
      return zp = Bp.pushEvent, og(og(og(og(og(og(og({}, Dp), fz(ap)), function(pp) {
        let op, gp, Zp, Tp, {
          internalLogger: zp,
          metas: Op
        } = pp;
        zp.debug("Initializing meta API");
        const Dp = pp => {
            gp && Op.remove(gp), gp = {
              user: pp
            }, Op.add(gp)
          },
          ap = (pp, gp) => {
            var Zp;
            const Tp = null === gp || void 0 === gp ? void 0 : gp.overrides,
              zp = Tp ? {
                overrides: og(og({}, null === op || void 0 === op || null === (Zp = op.session) || void 0 === Zp ? void 0 : Zp.overrides), Tp)
              } : {};
            op && Op.remove(op), op = {
              session: og(og({}, hp(pp) ? void 0 : pp), zp)
            }, Op.add(op)
          },
          Bp = (pp, op) => {
            Yo(Op).notifySessionUpdate({
              type: "replace",
              session: pp,
              overrides: null === op || void 0 === op ? void 0 : op.overrides
            }), ap(pp, op)
          },
          Ip = () => Op.value.session,
          lp = () => Op.value.page;
        return {
          setUser: Dp,
          resetUser: Dp,
          setSession: Bp,
          resetSession: Bp,
          getSession: Ip,
          setView: (pp, op) => {
            var gp;
            if ((null === op || void 0 === op ? void 0 : op.overrides) && (Yo(Op).notifySessionUpdate({
                type: "overrides",
                overrides: op.overrides
              }), ap(Ip(), {
                overrides: op.overrides
              })), (null === Zp || void 0 === Zp || null === (gp = Zp.view) || void 0 === gp ? void 0 : gp.name) === (null === pp || void 0 === pp ? void 0 : pp.name)) return;
            const Tp = Zp;
            Zp = {
              view: pp
            }, Op.add(Zp), Tp && Op.remove(Tp)
          },
          getView: () => Op.value.view,
          setPage: pp => {
            var op;
            const gp = Sp(pp) ? og(og({}, null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.page) && void 0 !== op ? op : lp()), {}, {
              id: pp
            }) : pp;
            Tp && Op.remove(Tp), Tp = {
              page: gp
            }, Op.add(Tp)
          },
          getPage: lp
        }
      }(ap)), function(pp) {
        let {
          internalLogger: op,
          config: gp,
          metas: Zp,
          transports: Tp,
          tracesApi: zp,
          userActionsApi: Op
        } = pp;
        var Dp;
        op.debug("Initializing logs API");
        let ap = null;
        const Bp = null !== (Dp = gp.logArgsSerializer) && void 0 !== Dp ? Dp : Xg;
        return {
          pushLog: function(pp) {
            let {
              context: Dp,
              level: Ip,
              skipDedupe: lp,
              spanContext: bp,
              timestampOverwriteMs: jp
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Yo(Zp).shouldCapture()) return;
              const qp = wo(Dp),
                Cp = {
                  message: Bp(pp),
                  level: null !== Ip && void 0 !== Ip ? Ip : "log",
                  context: hp(qp) ? void 0 : qp,
                  timestamp: jp ? Uo(jp) : io(),
                  trace: bp ? {
                    trace_id: bp.traceId,
                    span_id: bp.spanId
                  } : zp.getTraceContext()
                },
                ip = {
                  message: Cp.message,
                  level: Cp.level,
                  context: Cp.context
                };
              if (!lp && gp.dedupe && !vp(ap) && vo(ip, ap)) return void op.debug("Skipping log push because it is the same as the last one\n", Cp);
              const Up = ap,
                rp = wz(Zp);
              if (ap !== Up && !lp && gp.dedupe && vo(ip, ap)) return;
              ap = ip;
              const dp = {
                type: "log",
                payload: Cp,
                meta: rp
              };
              op.debug("Pushing log\n", dp), AT(Op.getActiveUserAction(), dp) || Tp.execute(dp)
            } catch (qp) {
              op.error("Error pushing log\n", qp)
            }
          }
        }
      }(ap)), function(pp) {
        let {
          internalLogger: op,
          config: gp,
          metas: Zp,
          transports: Tp,
          tracesApi: zp,
          userActionsApi: Op
        } = pp;
        op.debug("Initializing measurements API");
        let Dp = null;
        return {
          pushMeasurement: function(pp) {
            let {
              skipDedupe: ap,
              context: Bp,
              spanContext: Ip,
              timestampOverwriteMs: lp
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Yo(Zp).shouldCapture()) return;
              const bp = wo(Bp),
                jp = og(og({}, pp), {}, {
                  trace: Ip ? {
                    trace_id: Ip.traceId,
                    span_id: Ip.spanId
                  } : zp.getTraceContext(),
                  timestamp: lp ? Uo(lp) : io(),
                  context: hp(bp) ? void 0 : bp
                }),
                qp = {
                  type: jp.type,
                  values: jp.values,
                  context: jp.context
                };
              if (!ap && gp.dedupe && !vp(Dp) && vo(qp, Dp)) return void op.debug("Skipping measurement push because it is the same as the last one\n", jp);
              const Cp = Dp,
                ip = wz(Zp);
              if (Dp !== Cp && !ap && gp.dedupe && vo(qp, Dp)) return;
              Dp = qp;
              const Up = {
                type: "measurement",
                payload: jp,
                meta: ip
              };
              op.debug("Pushing measurement\n", Up), AT(Op.getActiveUserAction(), Up) || Tp.execute(Up)
            } catch (bp) {
              op.error("Error pushing measurement\n", bp)
            }
          }
        }
      }(ap)), Bp), Op)
    }

    function Nz(pp) {
      const op = Ez(pp),
        gp = ez(op, pp);
      if (qp() && !pp.isolate) return void gp.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      gp.debug("Initializing");
      const Zp = function(pp, op) {
          let gp, Zp = [],
            Tp = [],
            zp = [],
            Op = 0,
            Dp = 0;
          const ap = () => Zp.reduce(((pp, op) => Object.assign(pp, Jp(op) ? op() : op)), {}),
            Bp = () => {
              if (Tp.length) {
                const pp = ap();
                Tp.forEach((op => op(pp)))
              }
            };
          return {
            add: function() {
              for (var pp = arguments.length, gp = new Array(pp), Tp = 0; Tp < pp; Tp++) gp[Tp] = arguments[Tp];
              op.debug("Adding metas\n", gp), Zp.push(...gp), Bp()
            },
            remove: function() {
              for (var pp = arguments.length, gp = new Array(pp), Tp = 0; Tp < pp; Tp++) gp[Tp] = arguments[Tp];
              op.debug("Removing metas\n", gp), Zp = Zp.filter((pp => !gp.includes(pp))), Bp()
            },
            addListener: pp => {
              op.debug("Adding metas listener\n", pp), Tp.push(pp)
            },
            removeListener: pp => {
              op.debug("Removing metas listener\n", pp), Tp = Tp.filter((op => op !== pp))
            },
            capture: pp => {
              var op;
              const Zp = void 0 !== gp,
                Tp = null !== (op = gp) && void 0 !== op ? op : zp;
              Zp || (gp = Tp, Op = 0, Dp = Tp.length);
              try {
                for (; Op < Dp;) {
                  const pp = Tp[Op++];
                  null === pp || void 0 === pp || pp()
                }
                const op = Gz(ap());
                return null === pp || void 0 === pp || pp(), op
              } finally {
                Zp || (gp = void 0)
              }
            },
            addCaptureListener: pp => {
              zp.push(pp)
            },
            removeCaptureListener: pp => {
              zp = zp.filter((op => op !== pp))
            },
            get value() {
              return ap()
            }
          }
        }(0, gp),
        Tp = Yz(op, gp, pp, Zp),
        zp = Kz(op, gp, pp, Zp, Tp),
        Op = function(pp, op, gp, Zp, Tp, zp) {
          op.debug("Initializing instrumentations");
          const Op = [];
          return {
            add: function() {
              op.debug("Adding instrumentations");
              for (var Dp = arguments.length, ap = new Array(Dp), Bp = 0; Bp < Dp; Bp++) ap[Bp] = arguments[Bp];
              ap.forEach((Dp => {
                op.debug(`Adding "${Dp.name}" instrumentation`), Op.some((pp => pp.name === Dp.name)) ? op.warn(`Instrumentation ${Dp.name} is already added`) : (Dp.unpatchedConsole = pp, Dp.internalLogger = op, Dp.config = gp, Dp.metas = Zp, Dp.transports = Tp, Dp.api = zp, Op.push(Dp), Dp.initialize())
              }))
            },
            get instrumentations() {
              return [...Op]
            },
            remove: function() {
              op.debug("Removing instrumentations");
              for (var pp = arguments.length, gp = new Array(pp), Zp = 0; Zp < pp; Zp++) gp[Zp] = arguments[Zp];
              gp.forEach((pp => {
                var gp, Zp;
                op.debug(`Removing "${pp.name}" instrumentation`);
                const Tp = Op.reduce(((op, gp, Zp) => null === op && gp.name === pp.name ? Zp : null), null);
                null !== Tp ? (null === (gp = (Zp = Op[Tp]).destroy) || void 0 === gp || gp.call(Zp), Op.splice(Tp, 1)) : op.warn(`Instrumentation "${pp.name}" is not added`)
              }))
            }
          }
        }(op, gp, pp, Zp, Tp, zp),
        Dp = ip(op, gp, pp, Zp, Tp, zp, Op);
      return Hz(Dp),
        function(pp) {
          pp.transports.add(...pp.config.transports), pp.transports.addBeforeSendHooks(pp.config.beforeSend)
        }(Dp),
        function(pp) {
          pp.instrumentations.add(...pp.config.instrumentations)
        }(Dp), Dp
    }

    function pO(pp) {
      const op = nz(pp);
      if (op) return Nz(op)
    }
  },
  9380: function(pp, op, gp) {
    var Zp;
    ! function(Tp, zp) {
      var Op = "function",
        Dp = "undefined",
        ap = "object",
        Bp = "string",
        Ip = "major",
        lp = "model",
        bp = "name",
        jp = "type",
        qp = "vendor",
        Cp = "version",
        ip = "architecture",
        Up = "console",
        rp = "mobile",
        dp = "tablet",
        Vp = "smarttv",
        vp = "wearable",
        Sp = "embedded",
        Rp = "Amazon",
        Fp = "Apple",
        Ap = "ASUS",
        yp = "BlackBerry",
        sp = "Browser",
        Jp = "Chrome",
        Lp = "Firefox",
        kp = "Google",
        Mp = "Honor",
        np = "Huawei",
        Xp = "LG",
        mp = "Microsoft",
        Wp = "Motorola",
        cp = "Nvidia",
        Gp = "OnePlus",
        wp = "Opera",
        Pp = "OPPO",
        Hp = "Samsung",
        Yp = "Sharp",
        xp = "Sony",
        Qp = "Xiaomi",
        Ep = "Zebra",
        hp = "Facebook",
        tp = "Chromium OS",
        ep = "Mac OS",
        fp = " Browser",
        Kp = function(pp) {
          for (var op = {}, gp = 0; gp < pp.length; gp++) op[pp[gp].toUpperCase()] = pp[gp];
          return op
        },
        Np = function(pp, op) {
          return typeof pp === Bp && -1 !== po(op).indexOf(po(pp))
        },
        po = function(pp) {
          return pp.toLowerCase()
        },
        oo = function(pp, op) {
          if (typeof pp === Bp) return pp = pp.replace(/^\s\s*/, ""), typeof op === Dp ? pp : pp.substring(0, 500)
        },
        go = function(pp, op) {
          for (var gp, Zp, Tp, Dp, Bp, Ip, lp = 0; lp < op.length && !Bp;) {
            var bp = op[lp],
              jp = op[lp + 1];
            for (gp = Zp = 0; gp < bp.length && !Bp && bp[gp];)
              if (Bp = bp[gp++].exec(pp))
                for (Tp = 0; Tp < jp.length; Tp++) Ip = Bp[++Zp], typeof(Dp = jp[Tp]) === ap && Dp.length > 0 ? 2 === Dp.length ? typeof Dp[1] == Op ? this[Dp[0]] = Dp[1].call(this, Ip) : this[Dp[0]] = Dp[1] : 3 === Dp.length ? typeof Dp[1] !== Op || Dp[1].exec && Dp[1].test ? this[Dp[0]] = Ip ? Ip.replace(Dp[1], Dp[2]) : zp : this[Dp[0]] = Ip ? Dp[1].call(this, Ip, Dp[2]) : zp : 4 === Dp.length && (this[Dp[0]] = Ip ? Dp[3].call(this, Ip.replace(Dp[1], Dp[2])) : zp) : this[Dp] = Ip || zp;
            lp += 2
          }
        },
        Zo = function(pp, op) {
          for (var gp in op)
            if (typeof op[gp] === ap && op[gp].length > 0) {
              for (var Zp = 0; Zp < op[gp].length; Zp++)
                if (Np(op[gp][Zp], pp)) return "?" === gp ? zp : gp
            } else if (Np(op[gp], pp)) return "?" === gp ? zp : gp;
          return op.hasOwnProperty("*") ? op["*"] : pp
        },
        To = {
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
        zo = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Cp, [bp, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Cp, [bp, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [bp, Cp],
            [/opios[\/ ]+([\w\.]+)/i],
            [Cp, [bp, wp + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Cp, [bp, wp + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Cp, [bp, wp]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Cp, [bp, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Cp, [bp, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [bp, Cp],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Cp, [bp, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Cp, [bp, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Cp, [bp, "UC" + sp]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Cp, [bp, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Cp, [bp, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Cp, [bp, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Cp, [bp, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Cp, [bp, "Smart Lenovo " + sp]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [bp, /(.+)/, "$1 Secure " + sp], Cp
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Cp, [bp, Lp + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Cp, [bp, wp + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Cp, [bp, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Cp, [bp, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Cp, [bp, wp + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Cp, [bp, "MIUI" + fp]],
            [/fxios\/([\w\.-]+)/i],
            [Cp, [bp, Lp]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Cp, [bp, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [bp, /(.+)/, "$1Browser"], Cp
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [bp, /(.+)/, "$1" + fp], Cp
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Cp, [bp, Hp + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Cp, [bp, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [bp, "Sogou Mobile"], Cp
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [bp, Cp],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [bp],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Cp, bp],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [bp, hp], Cp
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [bp, Cp],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Cp, [bp, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Cp, [bp, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Cp, [bp, Jp + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [bp, Jp + " WebView"], Cp
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Cp, [bp, "Android " + sp]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [bp, Cp],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Cp, [bp, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Cp, bp],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [bp, [Cp, Zo, {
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
            [bp, Cp],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [bp, "Netscape"], Cp
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [bp, Cp],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Cp, [bp, Lp + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [bp, [Cp, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [bp, [Cp, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [ip, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [ip, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [ip, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [ip, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [ip, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [ip, /ower/, "", po]
            ],
            [/ sun4\w[;\)]/i],
            [
              [ip, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [ip, po]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [lp, [qp, Hp],
              [jp, dp]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [lp, [qp, Hp],
              [jp, rp]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [lp, [qp, Fp],
              [jp, rp]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [lp, [qp, Fp],
              [jp, dp]
            ],
            [/(macintosh);/i],
            [lp, [qp, Fp]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [lp, [qp, Yp],
              [jp, rp]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [lp, [qp, Mp],
              [jp, dp]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [lp, [qp, Mp],
              [jp, rp]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [lp, [qp, np],
              [jp, dp]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [lp, [qp, np],
              [jp, rp]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [lp, /_/g, " "],
              [qp, Qp],
              [jp, dp]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [lp, /_/g, " "],
              [qp, Qp],
              [jp, rp]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [lp, [qp, Pp],
              [jp, rp]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [lp, [qp, Zo, {
                OnePlus: ["304", "403", "203"],
                "*": Pp
              }],
              [jp, dp]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [lp, [qp, "Vivo"],
              [jp, rp]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [lp, [qp, "Realme"],
              [jp, rp]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [lp, [qp, Wp],
              [jp, rp]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [lp, [qp, Wp],
              [jp, dp]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [lp, [qp, Xp],
              [jp, dp]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [lp, [qp, Xp],
              [jp, rp]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [lp, [qp, "Lenovo"],
              [jp, dp]
            ],
            [/(nokia) (t[12][01])/i],
            [qp, lp, [jp, dp]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [lp, /_/g, " "],
              [jp, rp],
              [qp, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [lp, [qp, kp],
              [jp, dp]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [lp, [qp, kp],
              [jp, rp]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [lp, [qp, xp],
              [jp, rp]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [lp, "Xperia Tablet"],
              [qp, xp],
              [jp, dp]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [lp, [qp, Gp],
              [jp, rp]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [lp, [qp, Rp],
              [jp, dp]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [lp, /(.+)/g, "Fire Phone $1"],
              [qp, Rp],
              [jp, rp]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [lp, qp, [jp, dp]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [lp, [qp, yp],
              [jp, rp]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [lp, [qp, Ap],
              [jp, dp]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [lp, [qp, Ap],
              [jp, rp]
            ],
            [/(nexus 9)/i],
            [lp, [qp, "HTC"],
              [jp, dp]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [qp, [lp, /_/g, " "],
              [jp, rp]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [lp, [qp, "TCL"],
              [jp, dp]
            ],
            [/(itel) ((\w+))/i],
            [
              [qp, po], lp, [jp, Zo, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [lp, [qp, "Acer"],
              [jp, dp]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [lp, [qp, "Meizu"],
              [jp, rp]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [lp, [qp, "Ulefone"],
              [jp, rp]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [lp, [qp, "Energizer"],
              [jp, rp]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [lp, [qp, "Cat"],
              [jp, rp]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [lp, [qp, "Smartfren"],
              [jp, rp]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [lp, [qp, "Nothing"],
              [jp, rp]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [lp, [qp, "Archos"],
              [jp, dp]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [lp, [qp, "Archos"],
              [jp, rp]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [qp, lp, [jp, dp]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [qp, lp, [jp, rp]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [qp, lp, [jp, dp]],
            [/(surface duo)/i],
            [lp, [qp, mp],
              [jp, dp]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [lp, [qp, "Fairphone"],
              [jp, rp]
            ],
            [/(u304aa)/i],
            [lp, [qp, "AT&T"],
              [jp, rp]
            ],
            [/\bsie-(\w*)/i],
            [lp, [qp, "Siemens"],
              [jp, rp]
            ],
            [/\b(rct\w+) b/i],
            [lp, [qp, "RCA"],
              [jp, dp]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [lp, [qp, "Dell"],
              [jp, dp]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [lp, [qp, "Verizon"],
              [jp, dp]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [lp, [qp, "Barnes & Noble"],
              [jp, dp]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [lp, [qp, "NuVision"],
              [jp, dp]
            ],
            [/\b(k88) b/i],
            [lp, [qp, "ZTE"],
              [jp, dp]
            ],
            [/\b(nx\d{3}j) b/i],
            [lp, [qp, "ZTE"],
              [jp, rp]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [lp, [qp, "Swiss"],
              [jp, rp]
            ],
            [/\b(zur\d{3}) b/i],
            [lp, [qp, "Swiss"],
              [jp, dp]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [lp, [qp, "Zeki"],
              [jp, dp]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [qp, "Dragon Touch"], lp, [jp, dp]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [lp, [qp, "Insignia"],
              [jp, dp]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [lp, [qp, "NextBook"],
              [jp, dp]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [qp, "Voice"], lp, [jp, rp]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [qp, "LvTel"], lp, [jp, rp]
            ],
            [/\b(ph-1) /i],
            [lp, [qp, "Essential"],
              [jp, rp]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [lp, [qp, "Envizen"],
              [jp, dp]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [lp, [qp, "MachSpeed"],
              [jp, dp]
            ],
            [/\btu_(1491) b/i],
            [lp, [qp, "Rotor"],
              [jp, dp]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [lp, [qp, cp],
              [jp, dp]
            ],
            [/(sprint) (\w+)/i],
            [qp, lp, [jp, rp]],
            [/(kin\.[onetw]{3})/i],
            [
              [lp, /\./g, " "],
              [qp, mp],
              [jp, rp]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [lp, [qp, Ep],
              [jp, dp]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [lp, [qp, Ep],
              [jp, rp]
            ],
            [/smart-tv.+(samsung)/i],
            [qp, [jp, Vp]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [lp, /^/, "SmartTV"],
              [qp, Hp],
              [jp, Vp]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [qp, Xp],
              [jp, Vp]
            ],
            [/(apple) ?tv/i],
            [qp, [lp, Fp + " TV"],
              [jp, Vp]
            ],
            [/crkey/i],
            [
              [lp, Jp + "cast"],
              [qp, kp],
              [jp, Vp]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [lp, [qp, Rp],
              [jp, Vp]
            ],
            [/(shield \w+ tv)/i],
            [lp, [qp, cp],
              [jp, Vp]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [lp, [qp, Yp],
              [jp, Vp]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [lp, [qp, xp],
              [jp, Vp]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [lp, [qp, Qp],
              [jp, Vp]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [qp, lp, [jp, Vp]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [qp, oo],
              [lp, oo],
              [jp, Vp]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [lp, [jp, Vp]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [jp, Vp]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [qp, lp, [jp, Up]],
            [/droid.+; (shield)( bui|\))/i],
            [lp, [qp, cp],
              [jp, Up]
            ],
            [/(playstation \w+)/i],
            [lp, [qp, xp],
              [jp, Up]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [lp, [qp, mp],
              [jp, Up]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [lp, [qp, Hp],
              [jp, vp]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [qp, lp, [jp, vp]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [lp, [qp, Pp],
              [jp, vp]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [lp, [qp, Fp],
              [jp, vp]
            ],
            [/(opwwe\d{3})/i],
            [lp, [qp, Gp],
              [jp, vp]
            ],
            [/(moto 360)/i],
            [lp, [qp, Wp],
              [jp, vp]
            ],
            [/(smartwatch 3)/i],
            [lp, [qp, xp],
              [jp, vp]
            ],
            [/(g watch r)/i],
            [lp, [qp, Xp],
              [jp, vp]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [lp, [qp, Ep],
              [jp, vp]
            ],
            [/droid.+; (glass) \d/i],
            [lp, [qp, kp],
              [jp, vp]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [qp, lp, [jp, vp]],
            [/; (quest( \d| pro)?)/i],
            [lp, [qp, hp],
              [jp, vp]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [qp, [jp, Sp]],
            [/(aeobc)\b/i],
            [lp, [qp, Rp],
              [jp, Sp]
            ],
            [/(homepod).+mac os/i],
            [lp, [qp, Fp],
              [jp, Sp]
            ],
            [/windows iot/i],
            [
              [jp, Sp]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [lp, [jp, rp]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [lp, [jp, dp]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [jp, dp]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [jp, rp]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [lp, [qp, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Cp, [bp, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [bp, Cp],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Cp, [bp, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [bp, Cp],
            [/ladybird\//i],
            [
              [bp, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Cp, bp]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [bp, Cp],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [bp, [Cp, Zo, To]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Cp, Zo, To],
              [bp, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Cp, /_/g, "."],
              [bp, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [bp, ep],
              [Cp, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Cp, bp],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [bp, /(.+)/, "$1 Touch"], Cp
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [bp, Cp],
            [/\(bb(10);/i],
            [Cp, [bp, yp]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Cp, [bp, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Cp, [bp, Lp + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Cp, [bp, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Cp, [bp, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Cp, [bp, Jp + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [bp, tp], Cp
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [bp, Cp],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [bp, "Solaris"], Cp
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [bp, Cp]
          ]
        },
        Oo = function(pp, op) {
          if (typeof pp === ap && (op = pp, pp = zp), !(this instanceof Oo)) return new Oo(pp, op).getResult();
          var gp = typeof Tp !== Dp && Tp.navigator ? Tp.navigator : zp,
            Zp = pp || (gp && gp.userAgent ? gp.userAgent : ""),
            Up = gp && gp.userAgentData ? gp.userAgentData : zp,
            Vp = op ? function(pp, op) {
              var gp = {};
              for (var Zp in pp) op[Zp] && op[Zp].length % 2 === 0 ? gp[Zp] = op[Zp].concat(pp[Zp]) : gp[Zp] = pp[Zp];
              return gp
            }(zo, op) : zo,
            vp = gp && gp.userAgent == Zp;
          return this.getBrowser = function() {
            var pp, op = {};
            return op[bp] = zp, op[Cp] = zp, go.call(op, Zp, Vp.browser), op[Ip] = typeof(pp = op[Cp]) === Bp ? pp.replace(/[^\d\.]/g, "").split(".")[0] : zp, vp && gp && gp.brave && typeof gp.brave.isBrave == Op && (op[bp] = "Brave"), op
          }, this.getCPU = function() {
            var pp = {};
            return pp[ip] = zp, go.call(pp, Zp, Vp.cpu), pp
          }, this.getDevice = function() {
            var pp = {};
            return pp[qp] = zp, pp[lp] = zp, pp[jp] = zp, go.call(pp, Zp, Vp.device), vp && !pp[jp] && Up && Up.mobile && (pp[jp] = rp), vp && "Macintosh" == pp[lp] && gp && typeof gp.standalone !== Dp && gp.maxTouchPoints && gp.maxTouchPoints > 2 && (pp[lp] = "iPad", pp[jp] = dp), pp
          }, this.kU = function() {
            var pp = {};
            return pp[bp] = zp, pp[Cp] = zp, go.call(pp, Zp, Vp.engine), pp
          }, this.getOS = function() {
            var pp = {};
            return pp[bp] = zp, pp[Cp] = zp, go.call(pp, Zp, Vp.os), vp && !pp[bp] && Up && Up.platform && "Unknown" != Up.platform && (pp[bp] = Up.platform.replace(/chrome os/i, tp).replace(/macos/i, ep)), pp
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.kU(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Zp
          }, this.setUA = function(pp) {
            return Zp = typeof pp === Bp && pp.length > 500 ? oo(pp, 500) : pp, this
          }, this.setUA(Zp), this
        };
      Oo.VERSION = "1.0.41", Oo.BROWSER = Kp([bp, Cp, Ip]), Oo.CPU = Kp([ip]), Oo.DEVICE = Kp([lp, qp, jp, Up, rp, Vp, dp, vp, Sp]), Oo.ENGINE = Oo.OS = Kp([bp, Cp]), typeof op !== Dp ? (pp.exports && (op = pp.exports = Oo), op.UAParser = Oo) : gp.amdO ? (Zp = function() {
        return Oo
      }.call(op, gp, op, pp)) === zp || (pp.exports = Zp) : typeof Tp !== Dp && (Tp.UAParser = Oo);
      var Do = typeof Tp !== Dp && (Tp.jQuery || Tp.Zepto);
      if (Do && !Do.ua) {
        var ao = new Oo;
        Do.ua = ao.getResult(), Do.ua.get = function() {
          return ao.getUA()
        }, Do.ua.set = function(pp) {
          ao.setUA(pp);
          var op = ao.getResult();
          for (var gp in op) Do.ua[gp] = op[gp]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);