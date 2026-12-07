export const id = 41;
export const ids = [41];
export const modules = {
  8706: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BaseExtension: () => bQ,
      BaseInstrumentation: () => LQ,
      BaseTransport: () => vV,
      CSPInstrumentation: () => PV,
      ConsoleInstrumentation: () => oQ,
      ConsoleTransport: () => QH,
      EVENT_CLICK: () => lL,
      EVENT_NAVIGATION: () => NL,
      EVENT_ROUTE_CHANGE: () => JL,
      EVENT_SESSION_EXTEND: () => PL,
      EVENT_SESSION_RESUME: () => zL,
      EVENT_SESSION_START: () => xL,
      EVENT_VIEW_CHANGED: () => sL,
      ErrorsInstrumentation: () => IQ,
      FetchTransport: () => NH,
      InternalLoggerLevel: () => yL,
      LogLevel: () => lQ,
      MAX_SESSION_PERSISTENCE_TIME: () => fb,
      NavigationInstrumentation: () => CV,
      Observable: () => aQ,
      PerformanceInstrumentation: () => DY,
      PersistentSessionsManager: () => BL,
      SESSION_EXPIRATION_TIME: () => Hb,
      SESSION_INACTIVITY_TIME: () => Sb,
      STORAGE_KEY: () => Vb,
      SessionInstrumentation: () => YQ,
      TransportItemType: () => RV,
      UserActionInstrumentation: () => zV,
      UserActionState: () => GV,
      VERSION: () => QQ,
      ViewInstrumentation: () => OQ,
      VolatileSessionsManager: () => hL,
      WebVitalsInstrumentation: () => jY,
      allLogLevels: () => sQ,
      browserMeta: () => DV,
      buildStackFrame: () => VQ,
      captureMetas: () => OH,
      createInternalLogger: () => gH,
      createPromiseBuffer: () => wH,
      createSession: () => ZV,
      deepEqual: () => aL,
      defaultEventDomain: () => Yb,
      defaultExceptionType: () => gQ,
      defaultGlobalObjectKey: () => JH,
      defaultInternalLoggerLevel: () => DL,
      defaultLogLevel: () => NQ,
      faro: () => Tb,
      genShortID: () => iL,
      getCurrentTimestamp: () => GL,
      getDataFromSafariExtensions: () => wQ,
      getIgnoreUrls: () => Ub,
      getInternalFaroFromGlobalObject: () => wb,
      getStackFramesFromError: () => GQ,
      getTransportBody: () => LH,
      getUrlFromResource: () => nb,
      getWebInstrumentations: () => qV,
      globalObject: () => Ab,
      initializeFaro: () => vH,
      internalGlobalObjectKey: () => Fb,
      isArray: () => pb,
      isBoolean: () => gb,
      isDomError: () => tb,
      isDomException: () => Cb,
      isElement: () => ub,
      isElementDefined: () => qb,
      sF: () => Db,
      isError: () => Bb,
      isErrorDefined: () => Ob,
      isErrorEvent: () => hb,
      isEvent: () => Eb,
      isEventDefined: () => Ib,
      isFunction: () => Kb,
      isInstanceOf: () => lb,
      isInt: () => Pb,
      isInternalFaroOnGlobalObject: () => Gb,
      isMap: () => yb,
      isMapDefined: () => cb,
      isNull: () => sb,
      isNumber: () => zb,
      isObject: () => eb,
      isPrimitive: () => jb,
      isRegExp: () => Mb,
      isString: () => xb,
      isSymbol: () => Jb,
      isSyntheticEvent: () => Wb,
      isThenable: () => ob,
      isToString: () => ab,
      isTypeof: () => ib,
      isUndefined: () => Nb,
      makeCoreConfig: () => pH,
      noop: () => cL,
      osMeta: () => UV,
      parseStacktrace: () => TQ,
      sdkMeta: () => nV,
      setInternalFaroOnGlobalObject: () => Xb,
      transportItemTypeToBodyKey: () => dV,
      unknownString: () => EQ,
      userActionDataAttribute: () => UY,
      userActionTimeoutDataAttribute: () => ZY
    });
    const Yb = "browser",
      Vb = "com.grafana.faro.session",
      Hb = 144e5,
      Sb = 9e5,
      rb = 1e3,
      fb = Sb,
      mb = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: fb
      };
    const Ab = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Qb.g ? Qb.g : "undefined" !== typeof self ? self : void 0;
    const Fb = "_faroInternal";

    function wb() {
      return Ab[Fb]
    }

    function Xb(bb) {
      bb.config.isolate ? bb.internalLogger.debug("Skipping registering internal Faro instance on global object") : (bb.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Ab, Fb, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: bb
      }))
    }

    function Gb() {
      return Fb in Ab
    }
    let Tb = {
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

    function kb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      return Lb.debug("Initializing Faro"), Tb = {
          api: Hb,
          config: Qb,
          instrumentations: Sb,
          internalLogger: Lb,
          metas: Yb,
          pause: Vb.pause,
          transports: Vb,
          unpatchedConsole: bb,
          unpause: Vb.unpause
        }, Xb(Tb),
        function(bb) {
          if (bb.config.preventGlobalExposure) bb.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (bb.internalLogger.debug(`Registering public faro reference in the global scope using "${bb.config.globalObjectKey}" key`), bb.config.globalObjectKey in Ab) return void bb.internalLogger.warn(`Skipping global registration due to key "${bb.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Ab, bb.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: bb
            })
          }
        }(Tb), Tb
    }

    function ib(bb, Lb) {
      return typeof bb === Lb
    }

    function ab(bb, Lb) {
      return Object.prototype.toString.call(bb) === `[object ${Lb}]`
    }

    function lb(bb, Lb) {
      try {
        return bb instanceof Lb
      } catch (Qb) {
        return !1
      }
    }
    const Nb = bb => ib(bb, "undefined"),
      sb = bb => ib(bb, "null"),
      xb = bb => ib(bb, "string"),
      zb = bb => ib(bb, "number") && !isNaN(bb) || ib(bb, "bigint"),
      Pb = bb => zb(bb) && Number.isInteger(bb),
      gb = bb => ib(bb, "boolean"),
      Jb = bb => ib(bb, "symbol"),
      eb = bb => !sb(bb) && ib(bb, "object"),
      Kb = bb => ib(bb, "function"),
      pb = bb => ab(bb, "Array"),
      Mb = bb => ab(bb, "RegExp"),
      ob = bb => Kb(null === bb || void 0 === bb ? void 0 : bb.then),
      jb = bb => !eb(bb) && !Kb(bb),
      Ib = "undefined" !== typeof Event,
      Eb = bb => Ib && lb(bb, Event),
      Ob = "undefined" !== typeof Error,
      Bb = bb => Ob && lb(bb, Error),
      hb = bb => ab(bb, "ErrorEvent"),
      tb = bb => ab(bb, "DOMError"),
      Cb = bb => ab(bb, "DOMException"),
      qb = "undefined" !== typeof Element,
      ub = bb => qb && lb(bb, Element),
      cb = "undefined" !== typeof Map,
      yb = bb => cb && lb(bb, Map),
      Wb = bb => eb(bb) && "nativeEvent" in bb && "preventDefault" in bb && "stopPropagation" in bb;

    function Db(bb) {
      return null == bb || (pb(bb) || xb(bb) ? 0 === bb.length : !!eb(bb) && 0 === Object.keys(bb).length)
    }

    function Ub() {
      return Tb.transports.transports.flatMap((bb => bb.getIgnoreUrls()))
    }

    function Zb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Ub().some((Lb => bb && null != bb.match(Lb)))
    }

    function nb(bb) {
      return xb(bb) ? bb : bb instanceof URL ? bb.href : !Db(bb) && Kb(null === bb || void 0 === bb ? void 0 : bb.toString) ? bb.toString() : void 0
    }
    const vb = "sessionStorage",
      Rb = "localStorage";

    function db(bb) {
      try {
        let Lb;
        Lb = window[bb];
        const Qb = "__faro_storage_test__";
        return Lb.setItem(Qb, Qb), Lb.removeItem(Qb), !0
      } catch (Qb) {
        var Lb;
        return null === (Lb = Tb.internalLogger) || void 0 === Lb || Lb.info(`Web storage of type ${bb} is not available. Reason: ${Qb}`), !1
      }
    }

    function bL(bb, Lb) {
      return HL(Lb) ? window[Lb].getItem(bb) : null
    }

    function LL(bb, Lb, Qb) {
      if (HL(Qb)) try {
        window[Qb].setItem(bb, Lb)
      } catch (Yb) {}
    }

    function QL(bb, Lb) {
      HL(Lb) && window[Lb].removeItem(bb)
    }
    const YL = db(Rb),
      VL = db(vb);

    function HL(bb) {
      return bb === Rb ? YL : bb === vb && VL
    }

    function SL(bb) {
      return SL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, SL(bb)
    }

    function rL(bb) {
      var Lb = function(bb, Lb) {
        if ("object" != SL(bb) || !bb) return bb;
        var Qb = bb[Symbol.toPrimitive];
        if (void 0 !== Qb) {
          var Yb = Qb.call(bb, Lb || "default");
          if ("object" != SL(Yb)) return Yb;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lb ? String : Number)(bb)
      }(bb, "string");
      return "symbol" == SL(Lb) ? Lb : Lb + ""
    }

    function fL(bb, Lb, Qb) {
      return (Lb = rL(Lb)) in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function mL(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function AL(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? mL(Object(Qb), !0).forEach((function(Lb) {
          fL(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : mL(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }

    function FL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb;
      var Lb, Qb, Yb;
      const Vb = bb.config.sessionTracking,
        Hb = null !== (Lb = null !== (Qb = null === Vb || void 0 === Vb || null === (Yb = Vb.sampler) || void 0 === Yb ? void 0 : Yb.call(Vb, {
          metas: bb.metas.value
        })) && void 0 !== Qb ? Qb : null === Vb || void 0 === Vb ? void 0 : Vb.samplingRate) && void 0 !== Lb ? Lb : 1,
        Sb = "number" === typeof Hb ? function(bb) {
          return Math.min(1, Math.max(0, bb))
        }(Hb) : 0;
      if (!(Sb > 0)) return !1;
      if (1 === Sb) return !0;
      try {
        const bb = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === bb || void 0 === bb ? void 0 : bb.getRandomValues)) {
          const Lb = new Uint32Array(1);
          return bb.getRandomValues(Lb), Lb[0] / Math.pow(2, 32) < Sb
        }
      } catch (rb) {}
      return Math.random() < Sb
    }

    function wL() {
      return Date.now()
    }

    function XL() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function GL() {
      return (new Date).toISOString()
    }

    function TL(bb) {
      return new Date(bb).toISOString()
    }
    const kL = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function iL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Lb = new Uint32Array(bb),
        Qb = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Qb || void 0 === Qb ? void 0 : Qb.getRandomValues) Qb.getRandomValues(Lb);
      else
        for (let Vb = 0; Vb < bb; Vb++) Lb[Vb] = Math.floor(4294967296 * Math.random());
      let Yb = "";
      for (let Vb = 0; Vb < bb; Vb++) Yb += kL[Lb[Vb] % 59];
      return Yb
    }

    function aL(bb, Lb) {
      if (bb === Lb) return !0;
      if (ib(bb, "number") && isNaN(bb)) return ib(Lb, "number") && isNaN(Lb);
      const Qb = pb(bb),
        Yb = pb(Lb);
      if (Qb !== Yb) return !1;
      if (Qb && Yb) {
        const Qb = bb.length;
        if (Qb !== Lb.length) return !1;
        for (let Yb = Qb; 0 !== Yb--;)
          if (!aL(bb[Yb], Lb[Yb])) return !1;
        return !0
      }
      const Vb = eb(bb),
        Hb = eb(Lb);
      if (Vb !== Hb) return !1;
      if (bb && Lb && Vb && Hb) {
        const Qb = Object.keys(bb),
          Yb = Object.keys(Lb);
        if (Qb.length !== Yb.length) return !1;
        for (let bb of Qb)
          if (!Yb.includes(bb)) return !1;
        for (let Vb of Qb)
          if (!aL(bb[Vb], Lb[Vb])) return !1;
        return !0
      }
      return !1
    }
    const lL = "click",
      NL = "navigation",
      sL = "view_changed",
      xL = "session_start",
      zL = "session_resume",
      PL = "session_extend",
      gL = "service_name_override",
      JL = "route_change";

    function eL() {
      let {
        sessionId: bb,
        started: Lb,
        lastActivity: Qb,
        isSampled: Yb = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Vb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tb;
      var Hb;
      const Sb = wL(),
        rb = null === (Hb = Vb.config) || void 0 === Hb || null === (Hb = Hb.sessionTracking) || void 0 === Hb ? void 0 : Hb.generateSessionId;
      return null == bb && (bb = "function" === typeof rb ? rb() : iL()), {
        sessionId: bb,
        lastActivity: null !== Qb && void 0 !== Qb ? Qb : Sb,
        started: null !== Lb && void 0 !== Lb ? Lb : Sb,
        isSampled: Yb
      }
    }

    function KL(bb) {
      if (null == bb) return !1;
      const Lb = wL();
      return Lb - bb.started < 144e5 && Lb - bb.lastActivity < Sb
    }

    function pL(bb) {
      let {
        fetchUserSession: Lb,
        storeUserSession: Qb,
        adoptSession: Yb,
        updateInterval: Vb = 0
      } = bb, rb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tb, fb = 0;
      return function() {
        let {
          forceSessionExtend: bb = !1,
          refreshActivity: mb = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Ab, Fb;
        if (!Lb || !Qb) return;
        const wb = wL();
        if (!bb && wb < fb && fb - wb <= Vb) return;
        const Xb = rb.config.sessionTracking,
          Gb = null === Xb || void 0 === Xb ? void 0 : Xb.persistent;
        if (Gb && !YL || !Gb && !VL) return;
        const Tb = Lb();
        if (fb = Math.min(wb + Vb, (null !== (Ab = null === Tb || void 0 === Tb ? void 0 : Tb.started) && void 0 !== Ab ? Ab : wb) + Hb, (null !== (Fb = null === Tb || void 0 === Tb ? void 0 : Tb.lastActivity) && void 0 !== Fb ? Fb : wb) + Sb), !1 === bb && KL(Tb)) {
          var kb;
          mb && Qb(AL(AL({}, Tb), {}, {
            lastActivity: wb
          }));
          const bb = null === (kb = rb.metas.value.session) || void 0 === kb ? void 0 : kb.id;
          null != Yb && null != Tb.sessionMeta && Tb.sessionId !== bb && Yb(Tb.sessionMeta)
        } else {
          var ib, ab, lb;
          let bb = oL(eL({
            isSampled: FL(rb)
          }, rb), Tb, rb);
          fb = wb + Vb, Qb(bb), null === (ib = rb.api) || void 0 === ib || ib.setSession(bb.sessionMeta), null === Xb || void 0 === Xb || null === (ab = Xb.onSessionChange) || void 0 === ab || ab.call(Xb, null !== (lb = null === Tb || void 0 === Tb ? void 0 : Tb.sessionMeta) && void 0 !== lb ? lb : null, bb.sessionMeta)
        }
      }
    }

    function ML(bb) {
      let Lb, {
          fetchUserSession: Qb,
          storeUserSession: Yb,
          updateInterval: Vb = 0
        } = bb,
        Hb = 0;
      return bb => {
        const Sb = wL();
        if (bb === Lb && Sb < Hb && Hb - Sb <= Vb) return;
        Lb = bb, Hb = Sb + Vb;
        const rb = Qb();
        (null === rb || void 0 === rb ? void 0 : rb.sessionId) === bb && KL(rb) && Yb(AL(AL({}, rb), {}, {
          lastActivity: Sb
        }))
      }
    }

    function oL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tb;
      var Yb, Vb, Hb, Sb, rb, fb;
      const mb = AL(AL({}, bb), {}, {
          sessionMeta: {
            id: bb.sessionId,
            attributes: IL(AL(AL(AL({}, null === (Yb = Qb.config.sessionTracking) || void 0 === Yb || null === (Yb = Yb.session) || void 0 === Yb ? void 0 : Yb.attributes), null !== (Vb = null === (Hb = Qb.metas.value.session) || void 0 === Hb ? void 0 : Hb.attributes) && void 0 !== Vb ? Vb : {}), {}, {
              isSampled: bb.isSampled.toString()
            }))
          }
        }),
        Ab = null !== (Sb = null === (rb = Qb.metas.value.session) || void 0 === rb ? void 0 : rb.overrides) && void 0 !== Sb ? Sb : null === Lb || void 0 === Lb || null === (fb = Lb.sessionMeta) || void 0 === fb ? void 0 : fb.overrides;
      Db(Ab) || (mb.sessionMeta.overrides = Ab);
      const Fb = null === Lb || void 0 === Lb ? void 0 : Lb.sessionId;
      return null != Fb && (mb.sessionMeta.attributes.previousSession = Fb), mb
    }

    function jL(bb) {
      let {
        fetchUserSession: Lb,
        storeUserSession: Qb
      } = bb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tb, Vb = !1;
      return function(bb) {
        if (Vb) return;
        const Hb = bb.session,
          Sb = Lb();
        let rb = null === Hb || void 0 === Hb ? void 0 : Hb.id;
        const fb = null === Hb || void 0 === Hb ? void 0 : Hb.attributes,
          mb = null === Hb || void 0 === Hb ? void 0 : Hb.overrides,
          Ab = null === Sb || void 0 === Sb ? void 0 : Sb.sessionMeta,
          Fb = null === Ab || void 0 === Ab ? void 0 : Ab.overrides,
          wb = !!mb && !aL(mb, Fb),
          Xb = !!fb && !aL(fb, null === Ab || void 0 === Ab ? void 0 : Ab.attributes);
        if (Hb && rb !== (null === Sb || void 0 === Sb ? void 0 : Sb.sessionId) || Xb || wb) {
          var Gb, Tb;
          const bb = null != Sb && rb === Sb.sessionId,
            Lb = oL(bb ? Sb : eL({
              sessionId: rb,
              isSampled: FL(Yb)
            }, Yb), Sb, Yb),
            Hb = null === Sb || void 0 === Sb || null === (Gb = Sb.sessionMeta) || void 0 === Gb || null === (Gb = Gb.attributes) || void 0 === Gb ? void 0 : Gb.previousSession;
          bb && null != Hb && Hb !== Lb.sessionId && (Lb.sessionMeta.attributes.previousSession = Hb), (null === (Tb = Lb.sessionMeta.attributes) || void 0 === Tb ? void 0 : Tb.previousSession) === Lb.sessionId && delete Lb.sessionMeta.attributes.previousSession, Qb(Lb),
            function(bb, Lb) {
              let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Vb, Hb, Sb;
              if (!Lb) return;
              const rb = Qb.serviceName,
                fb = null !== (Vb = null !== (Hb = Yb.serviceName) && void 0 !== Hb ? Hb : null === (Sb = bb.metas.value.app) || void 0 === Sb ? void 0 : Sb.name) && void 0 !== Vb ? Vb : "";
              rb && rb !== fb && bb.api.pushEvent(gL, {
                serviceName: rb,
                previousServiceName: fb
              })
            }(Yb, wb, mb, Fb), Vb = !0;
          try {
            Yb.api.setSession(Lb.sessionMeta)
          } finally {
            Vb = !1
          }
        }
      }
    }

    function IL(bb) {
      const Lb = {};
      for (const Qb of Object.keys(bb)) {
        const Yb = bb[Qb];
        void 0 !== Yb && (Lb[Qb] = Yb)
      }
      return Lb
    }

    function EL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== bb && void 0 !== bb ? bb : {}, function() {
        const bb = new WeakSet;
        return function(Lb, Qb) {
          if (eb(Qb) && null !== Qb) {
            if (bb.has(Qb)) return null;
            bb.add(Qb)
          }
          return Qb
        }
      }())
    }

    function OL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lb = {};
      for (const [Qb, Yb] of Object.entries(bb)) Lb[Qb] = eb(Yb) && null !== Yb ? EL(Yb) : String(Yb);
      return Lb
    }
    var BL = class bb {
      constructor() {
        var Lb = this;
        let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb;
        this.context = Qb, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = bb => {
          this.adopting = !0;
          try {
            var Lb;
            null === (Lb = this.context.api) || void 0 === Lb || Lb.setSession(bb)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: bb = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Lb.updateUserSession({
            refreshActivity: bb
          })
        }, this.recordActivity = ML({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession,
          updateInterval: rb
        }), this.updateUserSession = pL({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: rb
        }, Qb), this.init()
      }
      static removeUserSession() {
        QL(Vb, bb.storageTypeLocal)
      }
      static storeUserSession(Lb) {
        LL(Vb, EL(Lb), bb.storageTypeLocal)
      }
      static fetchUserSession() {
        const Lb = bL(Vb, bb.storageTypeLocal);
        return Lb ? JSON.parse(Lb) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var bb;
            this.updateSession({
              refreshActivity: !1
            });
            const Lb = null === (bb = this.context.api) || void 0 === bb || null === (bb = bb.getSession()) || void 0 === bb ? void 0 : bb.id;
            Lb && this.recordActivity(Lb)
          }
        })), this.context.metas.addListener(jL({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession
        }, this.context))
      }
    };
    BL.storageTypeLocal = Rb;
    var hL = class bb {
      constructor() {
        var Lb = this;
        let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb;
        this.context = Qb, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: bb = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Lb.updateUserSession({
            refreshActivity: bb
          })
        }, this.recordActivity = ML({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession,
          updateInterval: rb
        }), this.updateUserSession = pL({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession,
          updateInterval: rb
        }, Qb), this.init()
      }
      static removeUserSession() {
        QL(Vb, bb.storageTypeSession)
      }
      static storeUserSession(Lb) {
        LL(Vb, EL(Lb), bb.storageTypeSession)
      }
      static fetchUserSession() {
        const Lb = bL(Vb, bb.storageTypeSession);
        return Lb ? JSON.parse(Lb) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var bb;
            this.updateSession({
              refreshActivity: !1
            });
            const Lb = null === (bb = this.context.api) || void 0 === bb || null === (bb = bb.getSession()) || void 0 === bb ? void 0 : bb.id;
            Lb && this.recordActivity(Lb)
          }
        })), this.context.metas.addListener(jL({
          fetchUserSession: bb.fetchUserSession,
          storeUserSession: bb.storeUserSession
        }, this.context))
      }
    };
    hL.storageTypeSession = vb;
    const tL = new WeakMap;

    function CL(bb) {
      let Lb = tL.get(bb);
      if (!Lb) {
        let Qb = [],
          Yb = [];
        Lb = {
          addSessionUpdateListener: bb => {
            Qb.push(bb)
          },
          removeSessionUpdateListener: bb => {
            Qb = Qb.filter((Lb => Lb !== bb))
          },
          notifySessionUpdate: bb => {
            Qb.forEach((Lb => Lb(bb)))
          },
          shouldCapture: () => Yb.every((bb => bb())),
          addCaptureFilter: bb => {
            Yb.push(bb)
          },
          removeCaptureFilter: bb => {
            Yb = Yb.filter((Lb => Lb !== bb))
          }
        }, tL.set(bb, Lb)
      }
      return Lb
    }
    var qL = class {
      constructor(bb, Lb, Qb) {
        this.metas = bb, this.transports = Lb, this.onActivate = Qb, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = bb => {
          var Lb, Qb, Yb;
          const Vb = this.pending;
          var Hb, Sb;
          if ("overrides" === bb.type) return void(this.pending = {
            reset: null !== (Hb = null === Vb || void 0 === Vb ? void 0 : Vb.reset) && void 0 !== Hb && Hb,
            inheritOverrides: null === (Sb = null === Vb || void 0 === Vb ? void 0 : Vb.inheritOverrides) || void 0 === Sb || Sb,
            session: AL(AL({}, null === Vb || void 0 === Vb ? void 0 : Vb.session), {}, {
              overrides: AL(AL({}, null === Vb || void 0 === Vb ? void 0 : Vb.session.overrides), bb.overrides)
            })
          });
          const rb = bb.session,
            fb = Db(rb) || null != rb && "id" in rb && !rb.id,
            mb = null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.overrides) && void 0 !== Lb ? Lb : null === Vb || void 0 === Vb ? void 0 : Vb.session.overrides;
          this.pending = {
            reset: fb || !(null === rb || void 0 === rb ? void 0 : rb.id) && null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.reset) && void 0 !== Qb && Qb,
            inheritOverrides: !(!bb.overrides && void 0 !== (null === rb || void 0 === rb ? void 0 : rb.overrides)) && (null === (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.inheritOverrides) || void 0 === Yb || Yb),
            session: {
              id: null === rb || void 0 === rb ? void 0 : rb.id,
              attributes: (null === rb || void 0 === rb ? void 0 : rb.attributes) && AL({}, rb.attributes),
              overrides: bb.overrides ? AL(AL({}, null === Vb || void 0 === Vb ? void 0 : Vb.session.overrides), bb.overrides) : mb && AL({}, mb)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var bb, Lb;
        this.waiting = !0, CL(this.metas).addSessionUpdateListener(this.recordUpdate), CL(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (bb = (Lb = this.metas).addCaptureListener) || void 0 === bb || bb.call(Lb, this.activate), this.activate()
      }
      destroy() {
        var bb, Lb;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), CL(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (bb = (Lb = this.metas).removeCaptureListener) || void 0 === bb || bb.call(Lb, this.activate), CL(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function uL(bb) {
      return (null === bb || void 0 === bb ? void 0 : bb.persistent) ? BL : hL
    }

    function cL() {}
    let yL = function(bb) {
      return bb[bb.OFF = 0] = "OFF", bb[bb.ERROR = 1] = "ERROR", bb[bb.WARN = 2] = "WARN", bb[bb.INFO = 3] = "INFO", bb[bb.VERBOSE = 4] = "VERBOSE", bb
    }({});
    const WL = {
        debug: cL,
        error: cL,
        info: cL,
        prefix: "Faro",
        warn: cL
      },
      DL = 1;

    function UL(bb) {
      return UL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, UL(bb)
    }

    function ZL(bb) {
      var Lb = function(bb, Lb) {
        if ("object" != UL(bb) || !bb) return bb;
        var Qb = bb[Symbol.toPrimitive];
        if (void 0 !== Qb) {
          var Yb = Qb.call(bb, Lb || "default");
          if ("object" != UL(Yb)) return Yb;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lb ? String : Number)(bb)
      }(bb, "string");
      return "symbol" == UL(Lb) ? Lb : Lb + ""
    }

    function nL(bb, Lb, Qb) {
      return (Lb = ZL(Lb)) in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function vL(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function RL(bb) {
      for (var Lb = 1; Lb < arguments.length; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? vL(Object(Qb), !0).forEach((function(Lb) {
          nL(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : vL(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }
    const dL = RL({}, console);
    var bQ = class {
        constructor() {
          this.unpatchedConsole = dL, this.internalLogger = WL, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.internalLogger.debug(`${this.name}\n`, ...Lb)
        }
        logInfo() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.internalLogger.info(`${this.name}\n`, ...Lb)
        }
        logWarn() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.internalLogger.warn(`${this.name}\n`, ...Lb)
        }
        logError() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.internalLogger.error(`${this.name}\n`, ...Lb)
        }
      },
      LQ = class extends bQ {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const QQ = "2.12.1";
    var YQ = class extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = QQ, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(bb) {
        var Lb;
        const Qb = bb.session;
        if (Qb && Qb.id !== (null === (Lb = this.notifiedSession) || void 0 === Lb ? void 0 : Lb.id)) {
          var Yb;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Qb);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Yb = Qb.attributes) || void 0 === Yb ? void 0 : Yb.previousSession)) return this.api.pushEvent(PL, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Qb);
          this.notifiedSession = Qb, this.api.pushEvent(xL, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(bb, Lb, Qb) {
        const Yb = null === Qb || void 0 === Qb ? void 0 : Qb.session;
        let Vb, Hb, Sb = bb.fetchUserSession();
        if (Lb.persistent && Lb.maxSessionPersistenceTime && Sb) {
          const bb = wL();
          Sb.lastActivity < bb - Lb.maxSessionPersistenceTime && (BL.removeUserSession(), Sb = null)
        }
        const rb = KL(Sb);
        if ((null === Qb || void 0 === Qb ? void 0 : Qb.reset) || !rb || (null === Yb || void 0 === Yb ? void 0 : Yb.id) && Yb.id !== (null === Sb || void 0 === Sb ? void 0 : Sb.sessionId)) {
          var fb, mb, Ab, Fb, wb, Xb;
          Hb = eL({
            sessionId: (null === Qb || void 0 === Qb ? void 0 : Qb.reset) ? void 0 : null !== (fb = null === Yb || void 0 === Yb ? void 0 : Yb.id) && void 0 !== fb ? fb : null === (mb = Lb.session) || void 0 === mb ? void 0 : mb.id,
            isSampled: FL(this)
          }, this);
          const bb = Hb.sessionId,
            Gb = Qb && rb ? null === Sb || void 0 === Sb || null === (Ab = Sb.sessionMeta) || void 0 === Ab ? void 0 : Ab.overrides : void 0,
            Tb = Gb ? AL(AL({}, null === (Fb = Lb.session) || void 0 === Fb ? void 0 : Fb.overrides), Gb) : null === (wb = Lb.session) || void 0 === wb ? void 0 : wb.overrides;
          Hb.sessionMeta = AL({
            id: bb,
            attributes: AL({
              isSampled: Hb.isSampled.toString()
            }, null === (Xb = Lb.session) || void 0 === Xb ? void 0 : Xb.attributes)
          }, Tb ? {
            overrides: Tb
          } : {}), Vb = xL
        } else {
          var Gb, Tb;
          const bb = null === Sb || void 0 === Sb ? void 0 : Sb.sessionId;
          Hb = eL({
            sessionId: bb,
            isSampled: Sb.isSampled || !1,
            started: null === Sb || void 0 === Sb ? void 0 : Sb.started
          }, this);
          const Qb = null === Sb || void 0 === Sb ? void 0 : Sb.sessionMeta,
            Yb = AL(AL({}, null === (Gb = Lb.session) || void 0 === Gb ? void 0 : Gb.overrides), null === Qb || void 0 === Qb ? void 0 : Qb.overrides);
          Hb.sessionMeta = AL(AL({}, Lb.session), {}, {
            id: bb,
            attributes: AL(AL(AL({}, null === (Tb = Lb.session) || void 0 === Tb ? void 0 : Tb.attributes), null === Qb || void 0 === Qb ? void 0 : Qb.attributes), {}, {
              isSampled: Hb.isSampled.toString()
            }),
            overrides: Yb
          }), Vb = zL
        }
        var kb;
        if (Yb && (Hb.sessionMeta = AL(AL({}, Hb.sessionMeta), {}, {
            attributes: AL(AL(AL({}, null === (kb = Hb.sessionMeta) || void 0 === kb ? void 0 : kb.attributes), Yb.attributes), {}, {
              isSampled: Hb.isSampled.toString()
            })
          }), Yb.overrides)) {
          const bb = (null === Qb || void 0 === Qb ? void 0 : Qb.inheritOverrides) ? AL(AL({}, Hb.sessionMeta.overrides), Yb.overrides) : Yb.overrides;
          Object.keys(bb).length > 0 ? Hb.sessionMeta.overrides = bb : delete Hb.sessionMeta.overrides
        }
        return {
          initialSession: Hb,
          lifecycleType: Vb
        }
      }
      registerBeforeSendHook(bb) {
        var Lb;
        this.beforeSendHook = Lb => {
          var Qb, Yb;
          const Vb = null === (Qb = Lb.meta.session) || void 0 === Qb ? void 0 : Qb.id;
          Vb && !this.transports.isPaused() && bb(Vb);
          const Hb = null === (Yb = Lb.meta.session) || void 0 === Yb ? void 0 : Yb.attributes;
          if (Hb && "true" === (null === Hb || void 0 === Hb ? void 0 : Hb.isSampled)) {
            var Sb;
            let bb = JSON.parse(JSON.stringify(Lb));
            const Qb = null === (Sb = bb.meta.session) || void 0 === Sb ? void 0 : Sb.attributes;
            var rb;
            if (null === Qb || void 0 === Qb || delete Qb.isSampled, 0 === Object.keys(null !== Qb && void 0 !== Qb ? Qb : {}).length) null === (rb = bb.meta.session) || void 0 === rb || delete rb.attributes;
            return bb
          }
          return null
        }, null === (Lb = this.transports) || void 0 === Lb || Lb.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var bb;
        this.logDebug("init session instrumentation");
        const Lb = document.prerendering;
        var Qb;
        if ((null === (bb = this.config.sessionTracking) || void 0 === bb ? void 0 : bb.enabled) && (Lb || this.prerenderSession)) return null !== (Qb = this.prerenderSession) && void 0 !== Qb || (this.prerenderSession = new qL(this.metas, this.transports, (bb => {
          this.prerenderSession = void 0, this.initializeSession(bb)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(bb) {
        const Lb = this.config.sessionTracking;
        if (null === Lb || void 0 === Lb ? void 0 : Lb.enabled) {
          var Qb, Yb;
          const Vb = uL(Lb),
            Hb = new Vb(this);
          this.isAdoptingSession = Hb.isAdopting, this.registerBeforeSendHook(Hb.recordActivity);
          const {
            initialSession: Sb,
            lifecycleType: rb
          } = this.createInitialSession(Vb, Lb, bb);
          Vb.storeUserSession(Sb);
          const fb = Sb.sessionMeta;
          this.notifiedSession = fb, this.api.setSession(fb), this.captureListener = () => {
            this.transports.isPaused() || Hb.updateSession({
              refreshActivity: !1
            })
          }, null === (Qb = (Yb = this.metas).addCaptureListener) || void 0 === Qb || Qb.call(Yb, this.captureListener), rb === xL && this.api.pushEvent(xL, {}, void 0, {
            skipDedupe: !0
          }), rb === zL && this.api.pushEvent(zL, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var bb, Lb, Qb;
        (null === (bb = this.prerenderSession) || void 0 === bb || bb.destroy(), this.captureListener) && (null === (Lb = (Qb = this.metas).removeCaptureListener) || void 0 === Lb || Lb.call(Qb, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function VQ(bb, Lb, Qb, Yb) {
      const Vb = {
        filename: bb || document.location.href,
        function: Lb || "?"
      };
      return void 0 !== Qb && (Vb.lineno = Qb), void 0 !== Yb && (Vb.colno = Yb), Vb
    }
    const HQ = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      SQ = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      rQ = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      fQ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      mQ = "safari-extension",
      AQ = "safari-web-extension",
      FQ = /Minified React error #\d+;/i;

    function wQ(bb, Lb) {
      const Qb = null === bb || void 0 === bb ? void 0 : bb.includes(mQ),
        Yb = !Qb && (null === bb || void 0 === bb ? void 0 : bb.includes("safari-web-extension"));
      return Qb || Yb ? [(null === bb || void 0 === bb ? void 0 : bb.includes("@")) ? bb.split("@")[0] : bb, Qb ? `${mQ}:${Lb}` : `${AQ}:${Lb}`] : [bb, Lb]
    }
    const XQ = 1024;

    function GQ(bb) {
      let Lb = [];
      bb.stacktrace ? Lb = bb.stacktrace.split("\n").filter(((bb, Lb) => Lb % 2 === 0)) : bb.stack && (Lb = bb.stack.split("\n"));
      const Qb = Lb.reduce(((Lb, Qb, Yb) => {
        if (Qb.length > XQ) return Lb;
        let Vb, Hb, Sb, rb, fb;
        if (Vb = HQ.exec(Qb)) {
          if (Hb = Vb[1], Sb = Vb[2], rb = Vb[3], fb = Vb[4], null === Sb || void 0 === Sb ? void 0 : Sb.startsWith("eval")) {
            const bb = SQ.exec(Sb);
            bb && (Sb = bb[1], rb = bb[2], fb = bb[3])
          }
          Sb = (null === Sb || void 0 === Sb ? void 0 : Sb.startsWith("address at ")) ? Sb.substring(11) : Sb, [Hb, Sb] = wQ(Hb, Sb)
        } else if (Vb = rQ.exec(Qb)) {
          if (Hb = Vb[1], Sb = Vb[3], rb = Vb[4], fb = Vb[5], Sb && Sb.includes(" > eval")) {
            const bb = fQ.exec(Sb);
            bb && (Hb = Hb || "eval", Sb = bb[1], rb = bb[2])
          } else 0 === Yb && !fb && zb(bb.columnNumber) && (fb = String(bb.columnNumber + 1));
          [Hb, Sb] = wQ(Hb, Sb)
        }
        return (Sb || Hb) && Lb.push(VQ(Sb, Hb, rb ? Number(rb) : void 0, fb ? Number(fb) : void 0)), Lb
      }), []);
      return FQ.test(bb.message) ? Qb.slice(1) : Qb
    }

    function TQ(bb) {
      return {
        frames: GQ(bb)
      }
    }
    const kQ = "http-request-start",
      iQ = "http-request-end";
    var aQ = class bb {
      constructor() {
        this.subscribers = []
      }
      subscribe(bb) {
        return this.subscribers.push(bb), {
          unsubscribe: () => this.unsubscribe(bb)
        }
      }
      unsubscribe(bb) {
        this.subscribers = this.subscribers.filter((Lb => Lb !== bb))
      }
      notify(bb) {
        this.subscribers.forEach((Lb => Lb(bb)))
      }
      first() {
        const Lb = new bb,
          Qb = bb => {
            Lb.notify(bb), Yb.unsubscribe()
          },
          Yb = this.subscribe(Qb),
          Vb = Lb.unsubscribe.bind(Lb);
        return this.withUnsubscribeOverride(Lb, Vb, Qb)
      }
      takeWhile(Lb) {
        const Qb = new bb,
          Yb = bb => {
            Lb(bb) ? Qb.notify(bb) : Qb.unsubscribe(Yb)
          };
        this.subscribe(Yb);
        const Vb = Qb.unsubscribe.bind(Qb);
        return this.withUnsubscribeOverride(Qb, Vb, Yb)
      }
      filter(Lb) {
        const Qb = new bb,
          Yb = bb => {
            Lb(bb) && Qb.notify(bb)
          };
        this.subscribe(Yb);
        const Vb = Qb.unsubscribe.bind(Qb);
        return this.withUnsubscribeOverride(Qb, Vb, Yb)
      }
      merge() {
        const Lb = new bb,
          Qb = [];
        for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
        Vb.forEach((bb => {
          const Yb = bb.subscribe((bb => {
            Lb.notify(bb)
          }));
          Qb.push(Yb)
        }));
        const Sb = Lb.unsubscribeAll.bind(Lb);
        return Lb.unsubscribe = () => {
          Qb.forEach((bb => bb.unsubscribe())), Sb()
        }, Lb
      }
      withUnsubscribeOverride(bb, Lb, Qb) {
        return bb.unsubscribe = bb => {
          Lb(bb), this.unsubscribe(Qb)
        }, bb
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let lQ = function(bb) {
      return bb.TRACE = "trace", bb.DEBUG = "debug", bb.INFO = "info", bb.LOG = "log", bb.WARN = "warn", bb.ERROR = "error", bb
    }({});
    const NQ = "log",
      sQ = ["trace", "debug", "info", "log", "warn", "error"];
    let xQ, zQ = !1;
    const PQ = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      gQ = "Error",
      JQ = bb => bb.map((bb => eb(bb) ? EL(bb) : String(bb))).join(" ");

    function eQ(bb) {
      let Lb, Qb, Yb, Vb, Hb = [];
      if (hb(bb) && bb.error) Lb = bb.error.message, Qb = bb.error.name, Hb = GQ(bb.error);
      else if ((Yb = tb(bb)) || Cb(bb)) {
        const {
          name: Vb,
          message: Hb
        } = bb;
        Qb = null !== Vb && void 0 !== Vb ? Vb : Yb ? "DOMError" : "DOMException", Lb = Hb ? `${Qb}: ${Hb}` : Qb
      } else Bb(bb) ? (Qb = bb.name, Lb = bb.message, Hb = GQ(bb)) : (eb(bb) || (Vb = Eb(bb))) && (Qb = Vb ? bb.constructor.name : void 0, Lb = `Non-Error exception captured with keys: ${Object.keys(bb)}`);
      return [Lb, Qb, Hb]
    }

    function KQ(bb) {
      const [Lb, Qb, Yb, Vb, Hb] = bb;
      let Sb, rb, fb = [];
      const mb = xb(Lb),
        Ab = VQ(Qb, "?", Yb, Vb);
      return Hb || !mb ? ([Sb, rb, fb] = eQ(null !== Hb && void 0 !== Hb ? Hb : Lb), 0 === fb.length && (fb = [Ab])) : mb && ([Sb, rb] = function(bb) {
        var Lb, Qb;
        const Yb = bb.match(PQ),
          Vb = null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb[1]) && void 0 !== Lb ? Lb : gQ;
        return [null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb[2]) && void 0 !== Qb ? Qb : bb, Vb]
      }(Lb), fb = [Ab]), {
        value: Sb,
        type: rb,
        stackFrames: fb
      }
    }

    function pQ(bb, Lb) {
      return Bb(bb[0]) ? KQ(bb) : {
        value: Lb(bb)
      }
    }
    const MQ = bb => bb.map((bb => {
      try {
        return String(bb)
      } catch (Lb) {
        return ""
      }
    })).join(" ");
    var oQ = class bb extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = QQ, this.errorSerializer = MQ
      }
      initialize() {
        var Lb, Qb;
        const Yb = this.config.consoleInstrumentation,
          Vb = (null === Yb || void 0 === Yb ? void 0 : Yb.serializeErrors) || !!(null === Yb || void 0 === Yb ? void 0 : Yb.errorSerializer);
        this.errorSerializer = Vb ? null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.errorSerializer) && void 0 !== Lb ? Lb : JQ : MQ;
        const Hb = null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.disabledLevels) && void 0 !== Qb ? Qb : bb.defaultDisabledLevels,
          Sb = function(bb) {
            if (xQ || (xQ = new aQ), !zQ) {
              const Lb = null !== bb && void 0 !== bb ? bb : dL;
              sQ.forEach((bb => {
                console[bb] = function() {
                  for (var Qb, Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
                  xQ.notify({
                    type: "console",
                    level: bb,
                    args: Vb
                  }), null === (Qb = Lb[bb]) || void 0 === Qb || Qb.apply(console, Vb)
                }
              })), zQ = !0
            }
            return xQ
          }(this.unpatchedConsole);
        this.subscription = Sb.subscribe((Lb => {
          let {
            level: Qb,
            args: Vb
          } = Lb;
          if (!Hb.includes(Qb)) try {
            if (Qb !== lQ.ERROR || (null === Yb || void 0 === Yb ? void 0 : Yb.consoleErrorAsLog))
              if (Qb === lQ.ERROR && (null === Yb || void 0 === Yb ? void 0 : Yb.consoleErrorAsLog)) {
                const {
                  value: Lb,
                  type: Yb,
                  stackFrames: Hb
                } = pQ(Vb, this.errorSerializer);
                this.api.pushLog(Lb ? [bb.consoleErrorPrefix + Lb] : Vb, {
                  level: Qb,
                  context: {
                    value: null !== Lb && void 0 !== Lb ? Lb : "",
                    type: null !== Yb && void 0 !== Yb ? Yb : "",
                    stackFrames: (null === Hb || void 0 === Hb ? void 0 : Hb.length) ? JQ(Hb) : ""
                  }
                })
              } else this.api.pushLog(Vb, {
                level: Qb
              });
            else {
              const {
                value: Lb,
                type: Qb,
                stackFrames: Yb
              } = pQ(Vb, this.errorSerializer);
              if (Lb && !Qb && !Yb) return void this.api.pushError(new Error(bb.consoleErrorPrefix + Lb));
              this.api.pushError(new Error(bb.consoleErrorPrefix + Lb), {
                type: Qb,
                stackFrames: Yb
              })
            }
          } catch (Sb) {
            this.logError(Sb)
          }
        }))
      }
      destroy() {
        var bb;
        null === (bb = this.subscription) || void 0 === bb || bb.unsubscribe(), this.subscription = void 0
      }
    };
    oQ.defaultDisabledLevels = [lQ.DEBUG, lQ.TRACE, lQ.LOG], oQ.consoleErrorPrefix = "console.error: ";
    const jQ = [];
    var IQ = class extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = QQ
      }
      initialize() {
        this.logDebug("Initializing"),
          function(bb) {
            const Lb = window.onerror;
            window.onerror = function() {
              for (var Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
              try {
                const {
                  value: Lb,
                  type: Qb,
                  stackFrames: Vb
                } = KQ(Yb), Hb = Yb[4];
                if (Lb) {
                  const Yb = {
                    type: Qb,
                    stackFrames: Vb
                  };
                  null != Hb && (Yb.originalError = Hb), bb.pushError(new Error(Lb), Yb)
                }
              } finally {
                null === Lb || void 0 === Lb || Lb.apply(window, Yb)
              }
            }
          }(this.api),
          function(bb) {
            const Lb = Lb => {
              var Qb;
              let Yb, Vb, Hb = Lb;
              if (Hb.reason) Hb = Lb.reason;
              else if (null === (Qb = Lb.detail) || void 0 === Qb ? void 0 : Qb.reason) {
                var Sb;
                Hb = null === (Sb = Lb.detail) || void 0 === Sb ? void 0 : Sb.reason
              }
              let rb = [];
              jb(Hb) ? (Yb = `Non-Error promise rejection captured with value: ${String(Hb)}`, Vb = "UnhandledRejection") : [Yb, Vb, rb] = eQ(Hb), Yb && bb.pushError(new Error(Yb), {
                type: Vb,
                stackFrames: rb
              })
            };
            window.addEventListener("unhandledrejection", Lb), jQ.push(Lb)
          }(this.api)
      }
    };
    const EQ = "unknown";
    var OQ = class extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = QQ, this.waitingForActivation = !1, this.sendViewChangedEvent = bb => {
          var Lb;
          if (this.waitingForActivation || document.prerendering) return;
          const Qb = bb.view;
          if (Qb && Qb.name !== (null === (Lb = this.notifiedView) || void 0 === Lb ? void 0 : Lb.name)) {
            var Yb, Vb, Hb;
            const bb = null !== (Yb = null === (Vb = this.notifiedView) || void 0 === Vb ? void 0 : Vb.name) && void 0 !== Yb ? Yb : EQ;
            this.notifiedView = Qb, this.api.pushEvent(sL, {
              fromView: bb,
              toView: null !== (Hb = Qb.name) && void 0 !== Hb ? Hb : EQ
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
    class BQ {
      t;
      o = 0;
      i = [];
      l(bb) {
        if (bb.hadRecentInput) return;
        const Lb = this.i[0],
          Qb = this.i.at(-1);
        this.o && Lb && Qb && bb.startTime - Qb.startTime < 1e3 && bb.startTime - Lb.startTime < 5e3 ? (this.o += bb.value, this.i.push(bb)) : (this.o = bb.value, this.i = [bb]), this.t?.(bb)
      }
    }
    const hQ = () => {
        const bb = performance.getEntriesByType("navigation")[0];
        if (bb && bb.responseStart > 0 && bb.responseStart < performance.now()) return bb
      },
      tQ = bb => {
        if ("loading" === document.readyState) return "loading";
        const Lb = hQ();
        if (Lb) {
          if (bb < Lb.domInteractive) return "loading";
          if (0 === Lb.domContentLoadedEventStart || bb < Lb.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Lb.domComplete || bb < Lb.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      CQ = bb => {
        const Lb = bb.nodeName;
        return 1 === bb.nodeType ? Lb.toLowerCase() : Lb.toUpperCase().replace(/^#/, "")
      },
      qQ = bb => {
        let Lb = "";
        try {
          for (; 9 !== bb?.nodeType;) {
            const Qb = bb,
              Yb = Qb.id ? "#" + Qb.id : [CQ(Qb), ...Array.from(Qb.classList ?? []).sort()].join(".");
            if (Lb.length + Yb.length > 99) return Lb || Yb;
            if (Lb = Lb ? Yb + ">" + Lb : Yb, Qb.id) break;
            bb = Qb.parentNode
          }
        } catch {}
        return Lb
      },
      uQ = new WeakMap;

    function cQ(bb, Lb) {
      let Qb = uQ.get(Lb);
      return Qb || (Qb = new WeakMap, uQ.set(Lb, Qb)), Qb.get(bb) || Qb.set(bb, new Lb), Qb.get(bb)
    }
    let yQ = -1;
    const WQ = () => yQ,
      DQ = bb => {
        addEventListener("pageshow", (Lb => {
          Lb.persisted && (yQ = Lb.timeStamp, bb(Lb))
        }), !0)
      },
      UQ = (bb, Lb, Qb, Yb) => {
        let Vb, Hb;
        return Sb => {
          Lb.value >= 0 && (Sb || Yb) && (Hb = Lb.value - (Vb ?? 0), (Hb || void 0 === Vb) && (Vb = Lb.value, Lb.delta = Hb, Lb.rating = ((bb, Lb) => bb > Lb[1] ? "poor" : bb > Lb[0] ? "needs-improvement" : "good")(Lb.value, Qb), bb(Lb)))
        }
      },
      ZQ = bb => {
        requestAnimationFrame((() => requestAnimationFrame((() => bb()))))
      },
      nQ = () => hQ()?.activationStart ?? 0;
    let vQ = -1;
    const RQ = new Set,
      dQ = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      bY = bb => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === bb.type)
            for (const bb of RQ) bb();
          isFinite(vQ) || (vQ = "visibilitychange" === bb.type ? bb.timeStamp : 0, removeEventListener("prerenderingchange", bY, !0))
        }
      },
      LY = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (vQ = 1 / 0), vQ < 0) {
          const bb = nQ(),
            Lb = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Lb => "hidden" === Lb.name && Lb.startTime >= bb))?.startTime;
          vQ = Lb ?? dQ(), addEventListener("visibilitychange", bY, !0), addEventListener("prerenderingchange", bY, !0), DQ((() => {
            setTimeout((() => {
              vQ = dQ()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return vQ
          },
          onHidden(bb) {
            RQ.add(bb)
          }
        }
      },
      QY = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0,
          Hb = arguments.length > 5 ? arguments[5] : void 0,
          Sb = arguments.length > 6 ? arguments[6] : void 0;
        const rb = hQ(),
          fb = rb?.navigationId || 0;
        let mb = "navigate";
        return Qb ? mb = Qb : WQ() >= 0 ? mb = "back-forward-cache" : rb && (document.prerendering || nQ() > 0 ? mb = "prerender" : document.wasDiscarded ? mb = "restore" : rb.type && (mb = rb.type.replace(/_/g, "-"))), {
          name: bb,
          value: Lb,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: mb,
          navigationId: Yb || fb,
          navigationInteractionId: Vb,
          navigationURL: Hb || rb?.name,
          navigationStartTime: Sb || 0
        }
      },
      YY = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Yb = bb.filter((bb => PerformanceObserver.supportedEntryTypes.includes(bb)));
          if (Yb.length > 0) {
            const bb = new PerformanceObserver((bb => {
              queueMicrotask((() => {
                const Qb = bb.getEntries();
                Yb.length > 1 && Qb.sort(((bb, Lb) => bb.startTime + bb.duration - (Lb.startTime + Lb.duration))), Lb(Qb)
              }))
            }));
            for (const Lb of Yb) bb.observe({
              type: Lb,
              buffered: !0,
              ...Qb
            });
            return bb
          }
        } catch {}
      },
      VY = bb => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && bb && bb.reportSoftNavs,
      HY = (bb, Lb) => {
        if (bb.set(Lb.navigationId, Lb), bb.size > 2) {
          const Lb = bb.keys().next().value;
          void 0 !== Lb && bb.delete(Lb)
        }
      },
      SY = bb => {
        let Lb = !1;
        return () => {
          Lb || (bb(), Lb = !0)
        }
      };
    class rY {
      u
    }
    const fY = bb => {
        document.prerendering ? addEventListener("prerenderingchange", bb, !0) : bb()
      },
      mY = [1800, 3e3],
      AY = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = VY(Lb);
        fY((() => {
          const Yb = cQ(Lb, rY),
            Vb = LY();
          let Hb, Sb = QY("FCP");
          const rb = YY(["paint"], (bb => {
            for (const Lb of bb) "first-contentful-paint" === Lb.name && (rb.disconnect(), Lb.startTime < Vb.firstHiddenTime && (Sb.value = Math.max(Lb.startTime - nQ(), 0), Sb.entries.push(Lb), Sb.navigationId = Lb.navigationId || Sb.navigationId, Hb(!0)))
          }));
          rb && (Hb = UQ(bb, Sb, mY, Lb.reportAllChanges), DQ((Qb => {
            Sb = QY("FCP", -1, "back-forward-cache", Sb.navigationId, Sb.navigationInteractionId, Sb.navigationURL, WQ()), Hb = UQ(bb, Sb, mY, Lb.reportAllChanges), ZQ((() => {
              Sb.value = performance.now() - Qb.timeStamp, Hb(!0)
            }))
          }))), Qb && YY(["soft-navigation"], (Qb => {
            Qb.forEach((Qb => {
              Yb.u && Qb.navigationId && HY(Yb.u, Qb);
              const Vb = Math.max((Qb.presentationTime || Qb.paintTime || 0) - Qb.startTime, 0);
              Sb = QY("FCP", Vb, "soft-navigation", Qb.navigationId, Qb.interactionId, Qb.name, Qb.startTime), Hb = UQ(bb, Sb, mY, Lb.reportAllChanges), Hb(!0)
            }))
          }), Lb)
        }))
      },
      FY = [.1, .25],
      wY = bb => bb.find((bb => 1 === bb.node?.nodeType)) || bb[0];
    let XY = 0,
      GY = 1 / 0,
      TY = 0;
    const kY = bb => {
      for (const Lb of bb) Lb.interactionId && (GY = Math.min(GY, Lb.interactionId), TY = Math.max(TY, Lb.interactionId), XY = TY ? (TY - GY) / 7 + 1 : 0)
    };
    let iY;
    const aY = () => iY ? XY : performance.interactionCount ?? 0;
    class lY {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return aY() - this.h
      }
      D() {
        this.h = aY(), this.v.length = 0, this.p.clear()
      }
      S(bb) {
        const Lb = this.T(),
          Qb = Math.min(this.v.length - 1, Math.floor(Lb / 50));
        return !Lb || -1 !== Qb || "soft-navigation" !== bb && "back-forward-cache" !== bb ? this.v[Qb] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(bb) {
        if (this.m?.(bb), !bb.interactionId) return;
        const Lb = this.v.at(-1);
        let Qb = this.p.get(bb.interactionId);
        if (Qb || this.v.length < 10 || bb.duration > Lb.k) {
          if (Qb ? bb.duration > Qb.k ? (Qb.entries = [bb], Qb.k = bb.duration) : bb.duration === Qb.k && bb.startTime === Qb.entries[0].startTime && Qb.entries.push(bb) : (Qb = {
              id: bb.interactionId,
              entries: [bb],
              k: bb.duration
            }, this.p.set(Qb.id, Qb), this.v.push(Qb)), this.v.sort(((bb, Lb) => Lb.k - bb.k)), this.v.length > 10) {
            const bb = this.v.splice(10);
            for (const Lb of bb) this.p.delete(Lb.id)
          }
          this.M?.(Qb)
        }
      }
    }
    const NY = bb => {
        const Lb = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Qb = globalThis.requestIdleCallback || setTimeout,
          Yb = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) bb();
        else {
          const Vb = SY(bb);
          let Hb = -1;
          const Sb = () => {
            Yb(Hb), Vb()
          };
          addEventListener("visibilitychange", Sb, {
            once: !0,
            capture: !0
          }), Hb = Qb((() => {
            removeEventListener("visibilitychange", Sb, {
              capture: !0
            }), Vb()
          }), {
            timeout: Lb
          })
        }
      },
      sY = [200, 500],
      xY = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = cQ(Lb = Object.assign({}, Lb), lY);
        let Yb = [],
          Vb = [],
          Hb = 0;
        const Sb = new WeakMap,
          rb = new WeakMap;
        let fb = !1;
        const mb = () => {
            fb || (fb = !0, NY(Ab))
          },
          Ab = () => {
            const bb = new Set(Qb.v.map((bb => Sb.get(bb.entries[0])))),
              Lb = Vb.length - 10;
            Vb = Vb.filter(((Qb, Yb) => Yb >= Lb || bb.has(Qb)));
            const rb = new Set;
            for (const Qb of Vb) {
              const bb = Fb(Qb.startTime, Qb.processingEnd);
              for (const Lb of bb) rb.add(Lb)
            }
            const mb = Yb.length - 10;
            Yb = Yb.filter(((bb, Lb) => rb.has(bb) || Lb >= mb && bb.startTime > Hb)), fb = !1
          };
        Qb.m = bb => {
          const Qb = bb.startTime + bb.duration;
          let Yb;
          Hb = Math.max(Hb, bb.processingEnd);
          for (let Hb = Vb.length - 1; Hb >= 0; Hb--) {
            const Sb = Vb[Hb];
            if (Math.abs(Qb - Sb.renderTime) <= 8) {
              Yb = Sb, Yb.startTime = Math.min(bb.startTime, Yb.startTime), Yb.processingStart = Math.min(bb.processingStart, Yb.processingStart), Yb.processingEnd = Math.max(bb.processingEnd, Yb.processingEnd), Lb.includeProcessedEventEntries && Yb.entries.push(bb);
              break
            }
          }
          Yb || (Yb = {
            startTime: bb.startTime,
            processingStart: bb.processingStart,
            processingEnd: bb.processingEnd,
            renderTime: Qb,
            entries: Lb.includeProcessedEventEntries ? [bb] : []
          }, Vb.push(Yb)), bb.interactionId && Sb.set(bb, Yb), mb()
        }, Qb.M = bb => {
          if (!rb.get(bb)) {
            const Qb = bb.entries.find((bb => bb.target))?.target;
            if (Qb) {
              const Yb = Lb.generateTarget?.(Qb) ?? qQ(Qb);
              rb.set(bb, Yb)
            } else {
              const Lb = bb.entries.find((bb => bb.targetSelector))?.targetSelector;
              Lb && rb.set(bb, Lb)
            }
          }
        };
        const Fb = (bb, Lb) => {
          const Qb = [];
          for (const Vb of Yb)
            if (!(Vb.startTime + Vb.duration < bb)) {
              if (Vb.startTime > Lb) break;
              Qb.push(Vb)
            } return Qb
        };
        YY(["long-animation-frame"], (bb => {
            Yb = Yb.concat(bb), mb()
          }), Lb),
          function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Qb = LY();
            fY((() => {
              "interactionCount" in performance || iY || (iY = YY(["event"], kY, {
                durationThreshold: 0
              }));
              let Yb, Vb = QY("INP");
              const Hb = cQ(Lb, lY),
                Sb = (Qb, Sb, rb, fb, mb) => {
                  Hb.D(), Vb = QY("INP", -1, Qb, Sb, rb, fb, mb), Yb = UQ(bb, Vb, sY, Lb.reportAllChanges)
                },
                rb = () => {
                  const bb = Hb.S(Vb.navigationType);
                  bb && bb.k !== Vb.value && (Vb.value = bb.k, Vb.entries = bb.entries, Yb())
                },
                fb = bb => {
                  rb(), Yb(!0), Sb("soft-navigation", bb.navigationId, bb.interactionId, bb.name, bb.startTime)
                },
                mb = function(bb) {
                  let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  NY((() => {
                    for (const Lb of bb) "soft-navigation" !== Lb.entryType ? Hb.l(Lb) : fb(Lb);
                    rb(), Lb && Yb(!0)
                  }))
                },
                Ab = ["event", "first-input"];
              VY(Lb) && Ab.push("soft-navigation");
              const Fb = YY(Ab, mb, {
                ...Lb,
                durationThreshold: Lb.durationThreshold ?? 40
              });
              Yb = UQ(bb, Vb, sY, Lb.reportAllChanges), Fb && (Qb.onHidden((() => {
                mb(Fb.takeRecords(), !0)
              })), DQ((() => {
                Sb("back-forward-cache", Vb.navigationId, Vb.navigationInteractionId, Vb.navigationURL, WQ())
              })))
            }))
          }((Lb => {
            bb((bb => {
              if (0 === bb.entries.length) {
                const Lb = bb.navigationStartTime || 0,
                  Qb = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: bb.value,
                    loadState: tQ(Lb)
                  };
                return Object.assign(bb, {
                  attribution: Qb
                })
              }
              const Lb = bb.entries[0],
                Yb = Sb.get(Lb),
                Vb = Math.max(Yb.processingStart, Lb.startTime),
                Hb = Math.max(Lb.startTime + Lb.duration, Vb),
                fb = Math.min(Yb.processingEnd, Hb),
                mb = Yb.entries.sort(((bb, Lb) => bb.processingStart - Lb.processingStart)),
                Ab = Fb(Lb.startTime, fb),
                wb = Qb.p.get(Lb.interactionId),
                Xb = {
                  interactionTarget: rb.get(wb),
                  interactionType: Lb.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Lb.startTime,
                  nextPaintTime: Hb,
                  processedEventEntries: mb,
                  longAnimationFrameEntries: Ab,
                  inputDelay: Vb - Lb.startTime,
                  processingDuration: fb - Vb,
                  presentationDelay: Hb - fb,
                  loadState: tQ(Lb.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (bb => {
                const Lb = bb.interactionTime,
                  Qb = bb.nextPaintTime;
                if (!bb.longAnimationFrameEntries?.length || !Lb || !Qb) return;
                const Yb = bb.inputDelay,
                  Vb = bb.processingDuration;
                let Hb, Sb, rb = 0,
                  fb = 0,
                  mb = 0,
                  Ab = 0;
                for (const Xb of bb.longAnimationFrameEntries) {
                  fb = fb + Xb.startTime + Xb.duration - Xb.styleAndLayoutStart;
                  for (const bb of Xb.scripts) {
                    const Qb = bb.startTime + bb.duration;
                    if (Qb < Lb) continue;
                    const mb = Qb - Math.max(Lb, bb.startTime),
                      Fb = bb.duration ? mb / bb.duration * bb.forcedStyleAndLayoutDuration : 0;
                    rb += mb - Fb, fb += Fb, mb > Ab && (Sb = bb.startTime < Lb + Yb ? "input-delay" : bb.startTime >= Lb + Yb + Vb ? "presentation-delay" : "processing-duration", Hb = bb, Ab = mb)
                  }
                }
                const Fb = bb.longAnimationFrameEntries.at(-1),
                  wb = Fb ? Fb.startTime + Fb.duration : 0;
                wb >= Lb + Yb + Vb && (mb = Qb - wb), Hb && Sb && (bb.longestScript = {
                  entry: Hb,
                  subpart: Sb,
                  intersectingDuration: Ab
                }), bb.totalScriptDuration = rb, bb.totalStyleAndLayoutDuration = fb, bb.totalPaintDuration = mb, bb.totalUnattributedDuration = Qb - Lb - rb - fb - mb
              })(Xb), Object.assign(bb, {
                attribution: Xb
              })
            })(Lb))
          }), Lb)
      };
    class zY {
      m;
      u;
      l(bb) {
        this.m?.(bb)
      }
    }
    const PY = [2500, 4e3];
    let gY = 50;
    const JY = [];
    YY(["resource"], (bb => {
      for (const Lb of bb) JY.push(Lb), JY.length > gY && JY.shift()
    }));
    const eY = [800, 1800],
      KY = bb => {
        document.prerendering ? fY((() => KY(bb))) : "complete" !== document.readyState ? addEventListener("load", (() => KY(bb)), !0) : setTimeout(bb)
      },
      pY = "load_state",
      MY = "time_to_first_byte";
    var oY = class {
        constructor(bb, Lb) {
          this.corePushMeasurement = bb, this.webVitalConfig = Lb
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var bb;
          ! function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Qb = cQ(Lb = Object.assign({}, Lb), BQ),
              Yb = new WeakMap;
            Qb.t = bb => {
                if (bb?.sources?.length) {
                  const Qb = wY(bb.sources),
                    Vb = Qb?.node;
                  if (Vb) {
                    const bb = Lb.generateTarget?.(Vb) ?? qQ(Vb);
                    Yb.set(Qb, bb)
                  }
                }
              },
              function(bb) {
                let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Qb = LY();
                AY(SY((() => {
                  let Yb, Vb = QY("CLS", 0);
                  const Hb = cQ(Lb, BQ),
                    Sb = (Qb, Sb, rb, fb, mb) => {
                      Vb = QY("CLS", 0, Qb, Sb, rb, fb, mb), Hb.o = 0, Yb = UQ(bb, Vb, FY, Lb.reportAllChanges)
                    },
                    rb = function() {
                      let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Hb.o > Vb.value && (Vb.value = Hb.o, Vb.entries = Hb.i), Yb(bb)
                    },
                    fb = bb => {
                      rb(!0), Sb("soft-navigation", bb.navigationId, bb.interactionId, bb.name, bb.startTime)
                    },
                    mb = bb => {
                      for (const Lb of bb) "soft-navigation" !== Lb.entryType ? Hb.l(Lb) : fb(Lb);
                      rb()
                    },
                    Ab = ["layout-shift"];
                  VY(Lb) && Ab.push("soft-navigation");
                  const Fb = YY(Ab, mb);
                  Fb && (Yb = UQ(bb, Vb, FY, Lb.reportAllChanges), Qb.onHidden((() => {
                    mb(Fb.takeRecords()), Yb(!0)
                  })), DQ((() => {
                    Sb("back-forward-cache", Vb.navigationId, Vb.navigationInteractionId, Vb.navigationURL, WQ()), ZQ(Yb)
                  })), setTimeout(Yb))
                })))
              }((Lb => {
                bb((bb => {
                  let Lb = {};
                  if (bb.entries.length) {
                    const Qb = bb.entries.reduce(((bb, Lb) => bb.value > Lb.value ? bb : Lb));
                    if (Qb?.sources?.length) {
                      const bb = wY(Qb.sources);
                      bb && (Lb = {
                        largestShiftTarget: Yb.get(bb),
                        largestShiftTime: Qb.startTime,
                        largestShiftValue: Qb.value,
                        largestShiftSource: bb,
                        largestShiftEntry: Qb,
                        loadState: tQ(Qb.startTime)
                      })
                    }
                  }
                  return Object.assign(bb, {
                    attribution: Lb
                  })
                })(Lb))
              }), Lb)
          }((bb => {
            const {
              loadState: Lb,
              largestShiftValue: Qb,
              largestShiftTime: Yb,
              largestShiftTarget: Vb
            } = bb.attribution, Hb = this.buildInitialValues(bb);
            this.addIfPresent(Hb, "largest_shift_value", Qb), this.addIfPresent(Hb, "largest_shift_time", Yb);
            const Sb = this.buildInitialContext(bb);
            this.addIfPresent(Sb, pY, Lb), this.addIfPresent(Sb, "largest_shift_target", Vb), this.pushMeasurement(Hb, Sb)
          }), {
            reportAllChanges: null === (bb = this.webVitalConfig) || void 0 === bb ? void 0 : bb.reportAllChanges
          })
        }
        measureFCP() {
          var bb;
          ! function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Qb = cQ(Lb = Object.assign({}, Lb), rY);
            VY(Lb) && (Qb.u = new Map), AY((Lb => {
              bb((bb => {
                let Lb = {
                  timeToFirstByte: 0,
                  firstByteToFCP: bb.value,
                  loadState: tQ(WQ())
                };
                if ("soft-navigation" !== bb.navigationType) {
                  if (bb.entries.length) {
                    const Qb = hQ(),
                      Yb = bb.entries.at(-1);
                    if (Qb) {
                      const Vb = Qb.responseStart,
                        Hb = Qb.activationStart || 0,
                        Sb = Math.max(0, Vb - Hb);
                      Lb = {
                        timeToFirstByte: Sb,
                        firstByteToFCP: bb.value - Sb,
                        loadState: tQ(bb.entries[0].startTime),
                        navigationEntry: Qb,
                        fcpEntry: Yb
                      }
                    }
                  }
                } else {
                  const Yb = Qb.u?.get(bb.navigationId);
                  Yb && (Lb = {
                    timeToFirstByte: 0,
                    firstByteToFCP: bb.value,
                    loadState: "complete",
                    navigationEntry: Yb
                  })
                }
                return Object.assign(bb, {
                  attribution: Lb
                })
              })(Lb))
            }), Lb)
          }((bb => {
            const {
              firstByteToFCP: Lb,
              timeToFirstByte: Qb,
              loadState: Yb
            } = bb.attribution, Vb = this.buildInitialValues(bb);
            this.addIfPresent(Vb, "first_byte_to_fcp", Lb), this.addIfPresent(Vb, MY, Qb);
            const Hb = this.buildInitialContext(bb);
            this.addIfPresent(Hb, pY, Yb), this.pushMeasurement(Vb, Hb)
          }), {
            reportAllChanges: null === (bb = this.webVitalConfig) || void 0 === bb ? void 0 : bb.reportAllChanges
          })
        }
        measureINP() {
          var bb;
          xY((bb => {
            var Lb;
            const {
              interactionTime: Qb,
              presentationDelay: Yb,
              inputDelay: Vb,
              processingDuration: Hb,
              nextPaintTime: Sb,
              loadState: rb,
              interactionTarget: fb,
              interactionType: mb,
              totalScriptDuration: Ab,
              totalStyleAndLayoutDuration: Fb,
              totalPaintDuration: wb,
              totalUnattributedDuration: Xb,
              longestScript: Gb
            } = bb.attribution, Tb = this.buildInitialValues(bb);
            this.addIfPresent(Tb, "interaction_time", Qb), this.addIfPresent(Tb, "presentation_delay", Yb), this.addIfPresent(Tb, "input_delay", Vb), this.addIfPresent(Tb, "processing_duration", Hb), this.addIfPresent(Tb, "next_paint_time", Sb), this.addNumberIfDefined(Tb, "total_script_duration", Ab), this.addNumberIfDefined(Tb, "total_style_and_layout_duration", Fb), this.addNumberIfDefined(Tb, "total_paint_duration", wb), this.addNumberIfDefined(Tb, "total_unattributed_duration", Xb), this.addNumberIfDefined(Tb, "longest_script_intersecting_duration", null === Gb || void 0 === Gb ? void 0 : Gb.intersectingDuration);
            const kb = this.buildInitialContext(bb);
            this.addIfPresent(kb, pY, rb), this.addIfPresent(kb, "interaction_target", fb), this.addIfPresent(kb, "interaction_type", mb), this.addIfPresent(kb, "longest_script_subpart", null === Gb || void 0 === Gb ? void 0 : Gb.subpart), this.addIfPresent(kb, "longest_script_invoker_type", null === Gb || void 0 === Gb ? void 0 : Gb.entry.invokerType), (null === (Lb = this.webVitalConfig) || void 0 === Lb ? void 0 : Lb.trackAttributionSources) && (this.addIfPresent(kb, "longest_script_invoker", null === Gb || void 0 === Gb ? void 0 : Gb.entry.invoker), this.addIfPresent(kb, "longest_script_source_url", null === Gb || void 0 === Gb ? void 0 : Gb.entry.sourceURL), this.addIfPresent(kb, "longest_script_source_function_name", null === Gb || void 0 === Gb ? void 0 : Gb.entry.sourceFunctionName), this.addIfPresent(kb, "longest_script_source_char_position", void 0 !== (null === Gb || void 0 === Gb ? void 0 : Gb.entry.sourceCharPosition) ? String(Gb.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Tb, kb)
          }), {
            reportAllChanges: null === (bb = this.webVitalConfig) || void 0 === bb ? void 0 : bb.reportAllChanges
          })
        }
        measureLCP() {
          var bb;
          ! function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Lb = Object.assign({}, Lb)).resourceBufferSize && (gY = Lb.resourceBufferSize);
            const Qb = cQ(Lb, zY),
              Yb = new WeakMap;
            VY(Lb) && (Qb.u = new Map), Qb.m = bb => {
                const Qb = bb.element;
                if (Qb) {
                  const Vb = Lb.generateTarget?.(Qb) ?? qQ(Qb);
                  Yb.set(bb, Vb)
                } else bb.id && Yb.set(bb, `#${bb.id}`)
              },
              function(bb) {
                let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Qb = !1;
                const Yb = VY(Lb);
                fY((() => {
                  let Vb, Hb = LY(),
                    Sb = QY("LCP");
                  const rb = cQ(Lb, zY),
                    fb = (Yb, rb, fb, mb, Ab) => {
                      Sb = QY("LCP", -1, Yb, rb, fb, mb, Ab), Vb = UQ(bb, Sb, PY, Lb.reportAllChanges), Qb = !1, "soft-navigation" === Yb && (Hb = LY(!0))
                    },
                    mb = bb => {
                      rb.u && bb.navigationId && HY(rb.u, bb), Qb || Vb(!0), fb("soft-navigation", bb.navigationId, bb.interactionId, bb.name, bb.startTime);
                      const Lb = bb.getLargestInteractionContentfulPaint?.();
                      Lb && Ab([Lb])
                    },
                    Ab = bb => {
                      Lb.reportAllChanges || Yb || (bb = bb.slice(-1));
                      for (const Lb of bb) {
                        if (!Lb) continue;
                        if ("soft-navigation" === Lb.entryType) {
                          mb(Lb);
                          continue
                        }
                        let bb = 0,
                          Qb = [],
                          Yb = Lb.startTime;
                        if ("largest-contentful-paint" === Lb.entryType) bb = Math.max(Lb.startTime - nQ(), 0), rb.l(Lb), Qb = [Lb];
                        else if ("interaction-contentful-paint" === Lb.entryType) {
                          const Vb = Lb;
                          if (!Sb.navigationId) continue;
                          if ("interactionId" in Vb && Vb.interactionId != Sb.navigationInteractionId) continue;
                          Yb = Vb.largestContentfulPaint?.renderTime || 0, bb = Math.max(Yb - Lb.startTime, 0), Vb.largestContentfulPaint && (rb.l(Vb.largestContentfulPaint), Qb = [Vb.largestContentfulPaint])
                        }
                        Yb < Hb.firstHiddenTime && (Sb.value = bb, Sb.entries = Qb, Vb())
                      }
                    },
                    Fb = ["largest-contentful-paint"];
                  Yb && Fb.push("interaction-contentful-paint", "soft-navigation");
                  const wb = YY(Fb, Ab);
                  if (wb) {
                    Vb = UQ(bb, Sb, PY, Lb.reportAllChanges);
                    const Hb = ["keydown", "click", "visibilitychange"],
                      rb = bb => {
                        if (bb.isTrusted && !Qb) {
                          const bb = Sb.id;
                          NY((() => {
                            if (!Qb) {
                              if (!Yb) {
                                wb.disconnect();
                                for (const bb of Hb) removeEventListener(bb, rb, {
                                  capture: !0
                                })
                              }
                              bb === Sb.id && (Qb = !0, Vb(!0))
                            }
                          }))
                        }
                      };
                    for (const bb of Hb) addEventListener(bb, rb, {
                      capture: !0
                    });
                    DQ((Yb => {
                      fb("back-forward-cache", Sb.navigationId, Sb.navigationInteractionId, Sb.navigationURL, WQ()), Vb = UQ(bb, Sb, PY, Lb.reportAllChanges), ZQ((() => {
                        Sb.value = performance.now() - Yb.timeStamp, Qb = !0, Vb(!0)
                      }))
                    }))
                  }
                }))
              }((Lb => {
                bb((bb => {
                  let Lb = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: bb.value
                  };
                  if (bb.entries.length) {
                    const Vb = bb.entries.at(-1),
                      Hb = bb => bb.name === Vb.url && (bb.requestStart || bb.startTime) <= Vb.startTime,
                      Sb = Vb.url && (JY.findLast(Hb) || performance.getEntriesByType("resource").findLast(Hb));
                    let rb;
                    Lb.target = Yb.get(Vb), Lb.lcpEntry = Vb, Vb.url && (Lb.url = Vb.url), Sb && (Lb.lcpResourceEntry = Sb);
                    let fb = 0,
                      mb = 0;
                    if ("soft-navigation" !== bb.navigationType ? (rb = hQ(), fb = rb?.activationStart ?? 0, mb = rb?.responseStart ?? 0) : (fb = bb.navigationStartTime || 0, rb = Qb.u?.get(bb.navigationId)), rb) {
                      const Qb = Math.max(0, mb - fb),
                        Yb = Math.max(Qb, Sb ? (Sb.requestStart || Sb.startTime) - fb : 0),
                        Vb = Math.min(bb.value, Math.max(Yb, Sb ? Sb.responseEnd - fb : 0));
                      Lb = {
                        ...Lb,
                        timeToFirstByte: Qb,
                        resourceLoadDelay: Yb - Qb,
                        resourceLoadDuration: Vb - Yb,
                        elementRenderDelay: bb.value - Vb,
                        navigationEntry: rb
                      }
                    }
                  }
                  return Object.assign(bb, {
                    attribution: Lb
                  })
                })(Lb))
              }), Lb)
          }((bb => {
            var Lb;
            const {
              elementRenderDelay: Qb,
              resourceLoadDelay: Yb,
              resourceLoadDuration: Vb,
              timeToFirstByte: Hb,
              target: Sb,
              url: rb,
              lcpResourceEntry: fb
            } = bb.attribution, mb = this.buildInitialValues(bb);
            this.addIfPresent(mb, "element_render_delay", Qb), this.addIfPresent(mb, "resource_load_delay", Yb), this.addIfPresent(mb, "resource_load_duration", Vb), this.addIfPresent(mb, MY, Hb);
            const Ab = this.buildInitialContext(bb);
            this.addIfPresent(Ab, "element", Sb), (null === (Lb = this.webVitalConfig) || void 0 === Lb ? void 0 : Lb.trackAttributionSources) && (this.addIfPresent(Ab, "resource_url", rb), this.addIfPresent(Ab, "resource_delivery_type", null === fb || void 0 === fb ? void 0 : fb.deliveryType), this.addIfPresent(Ab, "resource_initiator_type", null === fb || void 0 === fb ? void 0 : fb.initiatorType)), this.pushMeasurement(mb, Ab)
          }), {
            reportAllChanges: null === (bb = this.webVitalConfig) || void 0 === bb ? void 0 : bb.reportAllChanges
          })
        }
        measureTTFB() {
          var bb;
          ! function(bb) {
            ! function(bb) {
              let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Qb = VY(Lb);
              let Yb = QY("TTFB"),
                Vb = UQ(bb, Yb, eY, Lb.reportAllChanges);
              KY((() => {
                const Hb = hQ();
                if (Hb) {
                  const Sb = Hb.responseStart;
                  Yb.value = Math.max(Sb - nQ(), 0), Yb.entries = [Hb], Vb(!0), DQ((() => {
                    Yb = QY("TTFB", 0, "back-forward-cache", Yb.navigationId, Yb.navigationInteractionId, Yb.navigationURL, WQ()), Vb = UQ(bb, Yb, eY, Lb.reportAllChanges), Vb(!0)
                  })), Qb && YY(["soft-navigation"], (Qb => {
                    Qb.forEach((Qb => {
                      Qb.navigationId && (Yb = QY("TTFB", 0, "soft-navigation", Qb.navigationId, Qb.interactionId, Qb.name, Qb.startTime), Yb.entries = [Qb], Vb = UQ(bb, Yb, eY, Lb.reportAllChanges), Vb(!0))
                    }))
                  }), Lb)
                }
              }))
            }((Lb => {
              bb((bb => {
                const Lb = bb.entries[0];
                let Qb = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Lb
                };
                if (bb.entries.length && Lb instanceof PerformanceNavigationTiming) {
                  const Yb = Lb.activationStart || 0,
                    Vb = Math.max((Lb.workerStart || Lb.fetchStart || 0) - Yb, 0),
                    Hb = Math.max(Lb.domainLookupStart - Yb, 0),
                    Sb = Math.max(Lb.connectStart - Yb, 0),
                    rb = Math.max(Lb.connectEnd - Yb, 0);
                  Qb = {
                    waitingDuration: Vb,
                    cacheDuration: Hb - Vb,
                    dnsDuration: Sb - Hb,
                    connectionDuration: rb - Sb,
                    requestDuration: bb.value - rb,
                    navigationEntry: Lb
                  }
                }
                return Object.assign(bb, {
                  attribution: Qb
                })
              })(Lb))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((bb => {
            const {
              dnsDuration: Lb,
              connectionDuration: Qb,
              requestDuration: Yb,
              waitingDuration: Vb,
              cacheDuration: Hb
            } = bb.attribution, Sb = this.buildInitialValues(bb);
            this.addIfPresent(Sb, "dns_duration", Lb), this.addIfPresent(Sb, "connection_duration", Qb), this.addIfPresent(Sb, "request_duration", Yb), this.addIfPresent(Sb, "waiting_duration", Vb), this.addIfPresent(Sb, "cache_duration", Hb);
            const rb = this.buildInitialContext(bb);
            this.pushMeasurement(Sb, rb)
          }), {
            reportAllChanges: null === (bb = this.webVitalConfig) || void 0 === bb ? void 0 : bb.reportAllChanges
          })
        }
        buildInitialValues(bb) {
          return {
            [bb.name.toLowerCase()]: bb.value,
            delta: bb.delta
          }
        }
        buildInitialContext(bb) {
          var Lb;
          const Qb = null !== (Lb = bL("com.grafana.faro.lastNavigationId", vb)) && void 0 !== Lb ? Lb : EQ;
          return {
            id: bb.id,
            rating: bb.rating,
            navigation_type: bb.navigationType,
            navigation_entry_id: Qb
          }
        }
        pushMeasurement(bb, Lb) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: bb
          }, {
            context: Lb
          })
        }
        addIfPresent(bb, Lb, Qb) {
          Qb && (bb[Lb] = Qb)
        }
        addNumberIfDefined(bb, Lb, Qb) {
          void 0 !== Qb && (bb[Lb] = Qb)
        }
      },
      jY = class extends LQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = QQ
        }
        initialize() {
          this.logDebug("Initializing"), new oY(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const IY = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function EY() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Lb of bb)
        if ("traceparent" === Lb.name) {
          if (!IY.test(Lb.description)) continue;
          const [, bb, Qb] = Lb.description.split("-");
          if (null != bb && null != Qb) return {
            traceId: bb,
            spanId: Qb
          };
          break
        }
    }

    function OY(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Qb,
        monoNow: Yb
      } = Lb;
      return Math.min(Qb, Qb - (Yb - bb))
    }

    function BY(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Qb, Yb] of Object.entries(Lb)) {
        const Lb = bb[Qb];
        return null != Lb && (pb(Yb) ? Yb.includes(Lb) : Lb === Yb)
      }
      return !0
    }

    function hY(bb) {
      const {
        connectEnd: Lb,
        connectStart: Qb,
        decodedBodySize: Yb,
        domainLookupEnd: Vb,
        domainLookupStart: Hb,
        duration: Sb,
        encodedBodySize: rb,
        fetchStart: fb,
        initiatorType: mb,
        name: Ab,
        nextHopProtocol: Fb,
        redirectEnd: wb,
        redirectStart: Xb,
        renderBlockingStatus: Gb,
        requestStart: Tb,
        responseEnd: kb,
        responseStart: ib,
        responseStatus: ab,
        secureConnectionStart: lb,
        transferSize: Nb,
        workerStart: sb
      } = bb;
      return {
        name: Ab,
        httpHost: CY(Ab),
        duration: qY(Sb),
        tcpHandshakeTime: qY(Lb - Qb),
        dnsLookupTime: qY(Vb - Hb),
        tlsNegotiationTime: qY(Lb - lb),
        responseStatus: qY(ab),
        redirectTime: qY(wb - Xb),
        requestTime: qY(ib - Tb),
        responseTime: qY(kb - ib),
        fetchTime: qY(kb - fb),
        serviceWorkerTime: qY(sb > 0 ? fb - sb : 0),
        decodedBodySize: qY(Yb),
        encodedBodySize: qY(rb),
        cacheHitStatus: function() {
          let bb = "fullLoad";
          0 === Nb ? Yb > 0 && (bb = "cache") : null != ab ? 304 === ab && (bb = "conditionalFetch") : rb > 0 && Nb < rb && (bb = "conditionalFetch");
          return bb
        }(),
        renderBlockingStatus: qY(Gb),
        protocol: Fb,
        initiatorType: mb,
        visibilityState: document.visibilityState,
        ttfb: qY(ib - Tb),
        transferSize: qY(Nb)
      }
    }

    function tY(bb) {
      const {
        activationStart: Lb,
        domComplete: Qb,
        domContentLoadedEventEnd: Yb,
        domContentLoadedEventStart: Vb,
        domInteractive: Hb,
        fetchStart: Sb,
        loadEventEnd: rb,
        loadEventStart: fb,
        responseStart: mb,
        type: Ab
      } = bb, Fb = function() {
        var bb;
        return null != (null === (bb = performance.timing) || void 0 === bb ? void 0 : bb.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return AL(AL({}, hY(bb)), {}, {
        pageLoadTime: qY(Qb - Sb),
        documentParsingTime: qY(Fb ? Hb - Fb : null),
        domProcessingTime: qY(Qb - Hb),
        domContentLoadHandlerTime: qY(Yb - Vb),
        onLoadTime: qY(rb - fb),
        ttfb: qY(Math.max(mb - (null !== Lb && void 0 !== Lb ? Lb : 0), 0)),
        type: Ab
      })
    }

    function CY(bb) {
      try {
        return new URL(bb).host || EQ
      } catch (Lb) {
        return EQ
      }
    }

    function qY(bb) {
      return null == bb ? EQ : "number" === typeof bb ? Math.round(bb > 0 ? bb : 0).toString() : bb.toString()
    }
    const uY = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function cY(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      try {
        var rb = bb[Hb](Sb),
          fb = rb.value
      } catch (bb) {
        return void Qb(bb)
      }
      rb.done ? Lb(fb) : Promise.resolve(fb).then(Yb, Vb)
    }

    function yY(bb) {
      return function() {
        var Lb = this,
          Qb = arguments;
        return new Promise((function(Yb, Vb) {
          var Hb = bb.apply(Lb, Qb);

          function Sb(bb) {
            cY(Hb, Yb, Vb, Sb, rb, "next", bb)
          }

          function rb(bb) {
            cY(Hb, Yb, Vb, Sb, rb, "throw", bb)
          }
          Sb(void 0)
        }))
      }
    }
    const WY = new aQ;
    var DY = class extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = QQ
      }
      initialize() {
        var bb = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Lb = !1;
        const Qb = () => {
          ! function(bb) {
            if ("complete" === document.readyState) bb();
            else {
              const Lb = () => {
                "complete" === document.readyState && (bb(), document.removeEventListener("readystatechange", Lb))
              };
              document.addEventListener("readystatechange", Lb)
            }
          }(yY((function*() {
            if (Lb) return;
            const Qb = bb.api.pushEvent,
              {
                faroNavigationId: Yb
              } = yield function(bb) {
                let Lb;
                const Qb = new Promise((bb => {
                  Lb = bb
                }));
                return new PerformanceObserver((Qb => {
                  var Yb;
                  const [Vb] = Qb.getEntries();
                  if (null == Vb || Zb(Vb.name)) return;
                  const Hb = Vb.toJSON();
                  let Sb = EY(null === Hb || void 0 === Hb ? void 0 : Hb.serverTiming);
                  const rb = null !== (Yb = bL("com.grafana.faro.lastNavigationId", vb)) && void 0 !== Yb ? Yb : EQ,
                    fb = AL(AL({}, tY(Hb)), {}, {
                      faroNavigationId: iL(),
                      faroPreviousNavigationId: rb
                    });
                  LL("com.grafana.faro.lastNavigationId", fb.faroNavigationId, vb), bb("faro.performance.navigation", fb, void 0, {
                    spanContext: Sb,
                    timestampOverwriteMs: OY(Hb.startTime)
                  }), Lb(fb)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Qb
              }(Qb);
            Lb || null == Yb || function(bb, Lb, Qb, Yb) {
              const Vb = Yb.trackResources;
              new PerformanceObserver((Yb => {
                const Hb = Yb.getEntries(),
                  Sb = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const rb of Hb) {
                  if (Zb(rb.name)) continue;
                  null === Qb || void 0 === Qb || Qb.notify({
                    type: "resource"
                  });
                  const Yb = rb.toJSON();
                  let Hb = EY(null === Yb || void 0 === Yb ? void 0 : Yb.serverTiming);
                  (null == Vb && BY(Yb, uY) || Vb) && Lb("faro.performance.resource", AL(AL({}, hY(Yb)), {}, {
                    faroNavigationId: bb,
                    faroResourceId: iL()
                  }), void 0, {
                    spanContext: Hb,
                    timestampOverwriteMs: OY(Yb.startTime, Sb)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Yb, Qb, WY, bb.config)
          })))
        };
        this.cancelInitialization = () => {
          Lb = !0, document.removeEventListener("prerenderingchange", Qb)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Qb, {
          once: !0
        }) : Qb()
      }
      destroy() {
        var bb;
        null === (bb = this.cancelInitialization) || void 0 === bb || bb.call(this), this.cancelInitialization = void 0
      }
    };
    const UY = "data-faro-user-action-name",
      ZY = UY.replace(/-name$/, "-timeout"),
      nY = 1e3;

    function vY(bb) {
      return `data-${(bb.startsWith("data-")?bb.slice(5):bb).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function RY(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cL;
      if (void 0 === bb) return Lb;
      let Yb = NaN;
      try {
        Yb = "string" === typeof bb && "" === bb.trim() ? NaN : Number(bb)
      } catch (Vb) {}
      return !Number.isFinite(Yb) || Yb <= 0 ? (Qb(`initialActivityTimeout must be a finite number greater than zero; using ${Lb} ms`), Lb) : Yb > 1e3 ? (Qb(`initialActivityTimeout cannot exceed ${nY} ms; clamping to the maximum`), nY) : Yb
    }

    function dY(bb, Lb, Qb) {
      return void 0 !== bb && window.clearTimeout(bb), window.setTimeout((() => {
        Lb()
      }), Qb)
    }

    function bV(bb) {
      return bb.type === iQ
    }
    let LV, QV;

    function YV() {
      return LV || (LV = new aQ), QV || (QV = new MutationObserver(((bb, Lb) => {
        LV.notify({
          type: "dom-mutation"
        })
      })), QV.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), LV
    }
    const VV = "fetch",
      HV = "xhr";
    let SV, rV, fV, mV, AV = !1;

    function FV() {
      if (SV) return SV;

      function bb(bb) {
        SV.notify({
          type: kQ,
          request: bb
        })
      }

      function Lb(bb) {
        SV.notify({
          type: iQ,
          request: bb
        })
      }
      return SV = new aQ, AV || (! function(bb) {
        let {
          onRequestEnd: Lb,
          onRequestStart: Qb
        } = bb;
        fV || (fV = window.fetch);
        window.fetch = function() {
          var bb, Yb;
          const Vb = null !== (bb = nb(arguments[0])) && void 0 !== bb ? bb : "",
            Hb = Zb(Vb),
            Sb = (null !== (Yb = arguments[1]) && void 0 !== Yb ? Yb : {}).method,
            rb = iL();
          return Hb || Qb({
            url: Vb,
            method: Sb,
            requestId: rb,
            apiType: VV
          }), fV.apply(this, arguments).then((bb => (Hb || Lb({
            url: Vb,
            method: Sb,
            requestId: rb,
            apiType: VV
          }), bb))).catch((bb => {
            throw Hb || Lb({
              url: Vb,
              method: Sb,
              requestId: rb,
              apiType: VV
            }), bb
          }))
        }
      }({
        onRequestStart: bb,
        onRequestEnd: Lb
      }), function(bb) {
        let {
          onRequestStart: Lb,
          onRequestEnd: Qb
        } = bb;
        rV || (rV = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const bb = arguments[1],
            Yb = Zb(bb),
            Vb = arguments[0],
            Hb = iL();
          this.addEventListener("loadstart", (function() {
            Yb || Lb({
              url: bb,
              method: Vb,
              requestId: Hb,
              apiType: HV
            })
          })), this.addEventListener("load", (function() {
            Yb || Qb({
              url: bb,
              method: Vb,
              requestId: Hb,
              apiType: HV
            })
          })), this.addEventListener("error", (function() {
            Yb || Qb({
              url: bb,
              method: Vb,
              requestId: Hb,
              apiType: HV
            })
          })), this.addEventListener("abort", (function() {
            Yb || Qb({
              url: bb,
              method: Vb,
              requestId: Hb,
              apiType: HV
            })
          })), rV.apply(this, arguments)
        }
      }({
        onRequestStart: bb,
        onRequestEnd: Lb
      }), AV = !0), SV
    }
    let wV, XV = !1;
    let GV = function(bb) {
      return bb[bb.Started = 0] = "Started", bb[bb.Halted = 1] = "Halted", bb[bb.Cancelled = 2] = "Cancelled", bb[bb.Ended = 3] = "Ended", bb
    }({});
    var TV = class {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = bb, this.logDebug = Lb, this.initialActivityTimeout = Qb, this.http = FV(), this.dom = YV(), this.perf = (mV || (mV = new aQ), XV || (wV = WY.subscribe((bb => {
          "resource" === bb.type && mV.notify({
            type: "resource-entry"
          })
        })), XV = !0), mV), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new aQ).merge(this.http, this.dom, this.perf).takeWhile((() => [GV.Started, GV.Halted].includes(this.userAction.getState()))).filter((bb => !!(this.userAction.getState() !== GV.Halted || bV(bb) && this.runningRequests.has(bb.request.requestId)))).subscribe((bb => {
          (function(bb) {
            return bb.type === kQ
          })(bb) && this.runningRequests.set(bb.request.requestId, bb.request), bV(bb) && this.runningRequests.delete(bb.request.requestId), bV(bb) ? this.userAction.getState() === GV.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((bb => [GV.Ended, GV.Cancelled].includes(bb))).first().subscribe((() => this.cleanup())), this.startupTid = dY(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === GV.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === GV.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = dY(this.haltTid, (() => {
          this.userAction.getState() === GV.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var bb, Lb;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (bb = this.allMonitorsSub) || void 0 === bb || bb.unsubscribe(), null === (Lb = this.stateSub) || void 0 === Lb || Lb.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(bb) {
        void 0 !== bb && window.clearTimeout(bb)
      }
    };

    function kV(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cL;
      var Qb;
      const {
        api: Yb,
        config: Vb,
        internalLogger: Hb
      } = bb, Sb = RY(null === (Qb = Vb.userActionsInstrumentation) || void 0 === Qb ? void 0 : Qb.initialActivityTimeout, 100, Lb);
      return {
        processUserEvent: function(bb) {
          var Lb, Qb;
          const Hb = null !== (Lb = null === (Qb = Vb.userActionsInstrumentation) || void 0 === Qb ? void 0 : Qb.dataAttributeName) && void 0 !== Lb ? Lb : UY,
            Sb = bb.target;
          if (!(Sb instanceof Element)) return;
          const rb = function(bb, Lb) {
              let Qb = bb;
              for (; Qb;) {
                if (Qb.hasAttribute(Lb)) return Qb;
                Qb = Qb.parentElement
              }
              return null
            }(Sb, vY(Hb)),
            fb = function(bb, Lb) {
              if (!bb) return;
              const Qb = function(bb) {
                  return vY(bb).slice(5).replace(/-(.)/g, ((bb, Lb) => Lb.toUpperCase()))
                }(Lb),
                Yb = bb.dataset;
              for (const Vb in Yb)
                if (Vb === Qb) return Yb[Vb]
            }(rb, Hb);
          if (!rb || !fb) return;
          const mb = function(bb, Lb) {
            const Qb = bb.getAttribute(function(bb) {
              const Lb = vY(bb);
              return Lb.endsWith("-name") ? `${Lb.slice(0,-5)}-timeout` : `${Lb}-timeout`
            }(Lb));
            return null === Qb ? void 0 : Number(Qb)
          }(rb, Hb);
          Yb.startUserAction(fb, {}, {
            triggerName: bb.type,
            initialActivityTimeout: mb
          })
        },
        processUserActionStarted: function(bb, Qb) {
          const Yb = bb,
            Vb = RY(Qb, Sb, Lb);
          new TV(Yb, Hb.debug, Vb).attach()
        }
      }
    }
    const iV = "user_action_start",
      aV = {
        Normal: "normal",
        Critical: "critical"
      };
    var lV = class {
        constructor() {
          this.buffer = []
        }
        addItem(bb) {
          this.buffer.push(bb)
        }
        flushBuffer(bb) {
          if (Kb(bb))
            for (const Lb of this.buffer) bb(Lb);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      NV = class extends aQ {
        constructor(bb) {
          let {
            name: Lb,
            parentId: Qb,
            trigger: Yb,
            transports: Vb,
            attributes: Hb,
            trackUserActionsExcludeItem: Sb,
            importance: rb = aV.Normal,
            pushEvent: fb
          } = bb;
          super(), this.name = Lb, this.attributes = Hb, this.id = iL(), this.trigger = Yb, this.parentId = null !== Qb && void 0 !== Qb ? Qb : this.id, this.trackUserActionsExcludeItem = Sb, this.importance = rb, this._pushEvent = fb, this._itemBuffer = new lV, this._transports = Vb, this._state = 0, this._start()
        }
        addItem(bb) {
          return 0 === this._state && (this._itemBuffer.addItem(bb), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = wL(), this._startTimeMono = XL())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((bb => {
            this._transports.execute(bb)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const bb = wL(),
            Lb = XL() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((bb => {
            if (function(bb, Lb) {
                return (null === Lb || void 0 === Lb ? void 0 : Lb(bb)) || "measurement" === bb.type && "web-vitals" === bb.payload.type
              }(bb, this.trackUserActionsExcludeItem)) return void this._transports.execute(bb);
            const Lb = RL(RL({}, bb), {}, {
              payload: RL(RL({}, bb.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Lb)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", RL({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: bb.toString(),
            userActionDuration: Lb.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, OL(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: bb => (bb.action = {
              id: this.id,
              name: this.name
            }, bb)
          })
        }
        getState() {
          return this._state
        }
      };
    const sV = new aQ;

    function xV(bb, Lb) {
      return !!bb && (0 === (null === bb || void 0 === bb ? void 0 : bb.getState()) && (bb.addItem(Lb), !0))
    }
    var zV = class extends LQ {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = QQ
        }
        initialize() {
          const {
            processUserEvent: bb,
            processUserActionStarted: Lb
          } = kV(Tb, (bb => this.logWarn(bb)));
          this._processUserEvent = bb, this._processKeydown = Lb => {
            [" ", "Enter"].includes(Lb.key) && bb(Lb)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = sV.subscribe((bb => {
            let {
              type: Qb,
              userAction: Yb,
              initialActivityTimeout: Vb
            } = bb;
            "user_action_start" === Qb && Lb(Yb, Vb)
          }))
        }
        destroy() {
          var bb;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (bb = this._userActionSub) || void 0 === bb || bb.unsubscribe()
        }
      },
      PV = class extends LQ {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = QQ, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(bb) {
          const Lb = {
            blockedURI: bb.blockedURI,
            columnNumber: bb.columnNumber,
            disposition: bb.disposition,
            documentURI: bb.documentURI,
            effectiveDirective: bb.effectiveDirective,
            lineNumber: bb.lineNumber,
            originalPolicy: bb.originalPolicy,
            referrer: bb.referrer,
            sample: bb.sample,
            sourceFile: bb.sourceFile,
            statusCode: bb.statusCode,
            violatedDirective: bb.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", OL(Lb))
        }
      };
    var gV = class extends aQ {
      constructor(bb, Lb) {
        var Qb, Yb, Vb, Hb;
        super(), this._tracking = !1, this.eventsObservable = bb, this._options = {
          inactivityMs: null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.inactivityMs) && void 0 !== Qb ? Qb : 100,
          drainTimeoutMs: null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.drainTimeoutMs) && void 0 !== Yb ? Yb : 1e4,
          isOperationStart: null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.isOperationStart) && void 0 !== Vb ? Vb : () => {},
          isOperationEnd: null !== (Hb = null === Lb || void 0 === Lb ? void 0 : Lb.isOperationEnd) && void 0 !== Hb ? Hb : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((bb => {
          var Lb;
          this._lastEventTime = XL(), null === (Lb = this._currentEvents) || void 0 === Lb || Lb.push(bb);
          const Qb = this._options.isOperationStart(bb);
          var Yb;
          Qb && (null === (Yb = this._activeOperations) || void 0 === Yb || Yb.set(Qb, !0));
          const Vb = this._options.isOperationEnd(bb);
          var Hb;
          Vb && (null === (Hb = this._activeOperations) || void 0 === Hb || Hb.delete(Vb));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = XL(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let bb;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), bb = this.hasActiveOperations() ? XL() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: bb
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = JV(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = JV(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(bb) {
        bb && clearTimeout(bb)
      }
    };

    function JV(bb, Lb, Qb) {
      return bb && clearTimeout(bb), bb = setTimeout((() => {
        Lb()
      }), Qb)
    }
    let eV;
    const KV = new Set,
      pV = new Map;
    let MV, oV, jV, IV, EV, OV, BV, hV, tV = !1;
    var CV = class extends LQ {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = QQ
      }
      initialize() {
        const bb = FV(),
          Lb = YV(),
          Qb = function() {
            function bb(bb, Lb) {
              const Qb = null !== Lb && void 0 !== Lb ? Lb : location.href;
              Qb !== oV && (MV.notify({
                type: "url-change",
                from: oV,
                to: Qb,
                trigger: bb
              }), oV = Qb)
            }
            if (MV || (MV = new aQ, oV = location.href), !tV)
              if ("navigation" in window && "NavigateEvent" in window) {
                BV = Lb => {
                  try {
                    const Qb = null === Lb || void 0 === Lb ? void 0 : Lb.destination;
                    (null === Qb || void 0 === Qb ? void 0 : Qb.sameDocument) && "string" === typeof Qb.url && bb("navigate", Qb.url)
                  } catch (Qb) {}
                }, window.navigation.addEventListener("navigate", BV);
                const Lb = window.NavigateEvent;
                Lb && Lb.prototype && "function" === typeof Lb.prototype.intercept && (hV || (hV = Lb.prototype.intercept), Lb.prototype.intercept = function(Lb) {
                  try {
                    const Lb = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Qb = null === this || void 0 === this ? void 0 : this.destination;
                    Lb && Qb && !1 === Qb.sameDocument && "string" === typeof Qb.url && bb("navigate-intercept", Qb.url)
                  } catch (Qb) {}
                  return hV.call(this, Lb)
                }), tV = !0
              } else jV || (jV = window.history.pushState), window.history.pushState = function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                const Vb = jV.apply(window.history, Qb);
                return bb("pushState"), Vb
              }, IV || (IV = window.history.replaceState), window.history.replaceState = function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                const Vb = IV.apply(window.history, Qb);
                return bb("replaceState"), Vb
              }, EV = () => bb("popstate"), OV = () => bb("hashchange"), window.addEventListener("popstate", EV), window.addEventListener("hashchange", OV), tV = !0;
            return MV
          }(),
          Yb = (Vb = ["pointerdown", "keydown"], eV || (eV = new aQ), Vb.forEach((bb => {
            if (!KV.has(bb)) {
              const Lb = () => {
                eV.notify({
                  type: "interaction",
                  name: bb
                })
              };
              window.addEventListener(bb, Lb), KV.add(bb), pV.set(bb, Lb)
            }
          })), eV);
        var Vb;
        const Hb = new gV((new aQ).merge(bb, Lb, Qb), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: bb => function(bb) {
            return bb.type === kQ
          }(bb) ? bb.request.requestId : void 0,
          isOperationEnd: bb => function(bb) {
            return bb.type === iQ
          }(bb) ? bb.request.requestId : void 0
        });
        Hb.filter((bb => "tracking-ended" === bb.message)).subscribe((bb => {
          var Lb, Qb;
          if ((null === (Lb = bb.events) || void 0 === Lb ? void 0 : Lb.some((bb => "url-change" === bb.type))) && (null === (Qb = bb.events) || void 0 === Qb ? void 0 : Qb.some((bb => "dom-mutation" === bb.type)))) {
            var Yb;
            const Lb = null === (Yb = bb.events) || void 0 === Yb ? void 0 : Yb.find((bb => "url-change" === bb.type));
            Tb.api.pushEvent("faro.navigation", {
              fromUrl: null === Lb || void 0 === Lb ? void 0 : Lb.from,
              toUrl: null === Lb || void 0 === Lb ? void 0 : Lb.to,
              sameDocument: String(!0),
              duration: bb.duration
            })
          }
        })), Yb.subscribe((() => {
          Hb.startTracking()
        }))
      }
    };

    function qV() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lb = [new zV, new IQ, new jY, new YQ, new OQ, new CV];
      return !1 !== bb.enablePerformanceInstrumentation && Lb.unshift(new DY), !1 !== bb.enableContentSecurityPolicyInstrumentation && Lb.push(new PV), !1 !== bb.captureConsole && Lb.push(new oQ), Lb
    }
    var uV = Qb(8715);
    let cV, yV;

    function WV() {
      const bb = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return cV === bb && yV || (yV = new uV.UAParser(bb).getResult(), cV = bb), yV
    }
    const DV = () => {
        const {
          browser: bb,
          os: Lb,
          ua: Qb
        } = WV(), {
          name: Yb,
          version: Vb
        } = bb, {
          name: Hb,
          version: Sb
        } = Lb, rb = navigator.language, fb = Qb.includes("Mobi"), mb = function() {
          if (!Yb || !Vb) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Yb && void 0 !== Yb ? Yb : EQ,
            version: null !== Vb && void 0 !== Vb ? Vb : EQ,
            os: `${null!==Hb&&void 0!==Hb?Hb:EQ} ${null!==Sb&&void 0!==Sb?Sb:EQ}`,
            userAgent: null !== Qb && void 0 !== Qb ? Qb : EQ,
            language: null !== rb && void 0 !== rb ? rb : EQ,
            mobile: fb,
            brands: null !== mb && void 0 !== mb ? mb : EQ,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      UV = () => {
        const {
          name: bb,
          version: Lb
        } = WV().os;
        if (!bb && !Lb) return {};
        const Qb = {};
        return bb && (Qb.name = bb), Lb && (Qb.version = Lb), {
          os: Qb
        }
      };

    function ZV(bb) {
      var Lb, Qb, Yb;
      return {
        id: null !== (Lb = null === (Qb = Tb.config) || void 0 === Qb || null === (Qb = Qb.sessionTracking) || void 0 === Qb || null === (Yb = Qb.generateSessionId) || void 0 === Yb ? void 0 : Yb.call(Qb)) && void 0 !== Lb ? Lb : iL(),
        attributes: bb
      }
    }
    const nV = () => ({
      sdk: {
        name: "faro-web",
        version: QQ
      }
    });
    var vV = class extends bQ {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let RV = function(bb) {
      return bb.EXCEPTION = "exception", bb.LOG = "log", bb.MEASUREMENT = "measurement", bb.TRACE = "trace", bb.EVENT = "event", bb
    }({});
    const dV = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function bH(bb, Lb) {
      var Qb, Yb;
      if (void 0 === Lb) return bb;
      if (void 0 === bb) return {
        resourceSpans: Lb
      };
      const Vb = null === (Qb = bb.resourceSpans) || void 0 === Qb ? void 0 : Qb[0];
      if (void 0 === Vb) return bb;
      const Hb = (null === Vb || void 0 === Vb ? void 0 : Vb.scopeSpans) || [],
        Sb = (null === Lb || void 0 === Lb || null === (Yb = Lb[0]) || void 0 === Yb ? void 0 : Yb.scopeSpans) || [];
      return RL(RL({}, bb), {}, {
        resourceSpans: [RL(RL({}, Vb), {}, {
          scopeSpans: [...Hb, ...Sb]
        })]
      })
    }

    function LH(bb) {
      let Lb = {
        meta: {}
      };
      return void 0 !== bb[0] && (Lb.meta = bb[0].meta), bb.forEach((bb => {
        switch (bb.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Qb = dV[bb.type],
              Yb = Lb[Qb];
            Lb = RL(RL({}, Lb), {}, {
              [Qb]: void 0 === Yb ? [bb.payload] : [...Yb, bb.payload]
            });
            break
          }
          case "trace":
            Lb = RL(RL({}, Lb), {}, {
              traces: bH(Lb.traces, bb.payload.resourceSpans)
            })
        }
      })), Lb
    }
    var QH = class extends vV {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = bb, this.name = "@grafana/faro-web-sdk:transport-console", this.version = QQ
      }
      send(bb) {
        var Lb;
        return this.unpatchedConsole[null !== (Lb = this.options.level) && void 0 !== Lb ? Lb : lQ.DEBUG]("New event", LH([bb]))
      }
    };
    const YH = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      VH = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      HH = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      SH = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      rH = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      fH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function mH(bb) {
      let {
        weekday: Lb,
        day: Qb,
        month: Yb,
        year: Vb,
        hour: Hb,
        minute: Sb,
        second: rb
      } = bb;
      if (Vb < 1900 || Qb < 1 || Hb > 23 || Sb > 59 || rb > 60) return;
      const fb = 60 === rb,
        mb = new Date(0);
      return mb.setUTCFullYear(Vb, Yb, Qb), mb.setUTCHours(Hb, Sb, fb ? 59 : rb, 0), mb.getUTCDay() === Lb && mb.getUTCDate() === Qb && mb.getUTCMonth() === Yb && mb.getUTCFullYear() === Vb && mb.getUTCHours() === Hb && mb.getUTCMinutes() === Sb && mb.getUTCSeconds() === (fb ? 59 : rb) ? mb.getTime() + (fb ? 1e3 : 0) : void 0
    }
    var AH = class {
      constructor(bb) {
        this.options = bb, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var bb = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Lb = this.sequence++;
        let Qb = !1;
        return {
          deliver: function() {
            var Qb = yY((function*(Qb) {
              const Yb = bb.options.getNow();
              let Vb, Hb = 0;
              for (;;) {
                var Sb, rb, fb;
                const mb = bb.options.retry.maxAttempts - Hb,
                  Ab = yield bb.runAttempt((() => Qb(mb, bb.unloading)), Hb > 0);
                if (Hb += Ab.attemptsMade, "success" === Ab.kind) return {
                  kind: "success",
                  attempts: Hb,
                  elapsedTimeMs: bb.options.getNow() - Yb
                };
                if (Vb = Ab.failure, "terminal" === Ab.kind || bb.unloading) return {
                  kind: "terminal",
                  attempts: Hb,
                  elapsedTimeMs: bb.options.getNow() - Yb,
                  failure: Vb
                };
                if (Hb >= bb.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Hb,
                  elapsedTimeMs: bb.options.getNow() - Yb,
                  failure: Vb,
                  reason: "retries-exhausted"
                };
                if (null != Ab.retryAfterMs && Ab.retryAfterMs > bb.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Hb,
                  elapsedTimeMs: bb.options.getNow() - Yb,
                  failure: Vb,
                  reason: "retry-after-too-long"
                };
                const Fb = Math.min(null !== (Sb = Ab.retryAfterMs) && void 0 !== Sb ? Sb : bb.options.retry.initialBackoffMs * Math.pow(bb.options.retry.backoffMultiplier, Hb - 1), bb.options.retry.maxBackoffMs);
                if (null === (rb = (fb = bb.options).onRetry) || void 0 === rb || rb.call(fb, Fb, Hb + 1), yield bb.waitForTurn(Lb, Fb)) {
                  const Lb = bb.options.retry.maxAttempts - Hb,
                    Vb = yield bb.runAttempt((() => Qb(Lb, !0)));
                  return Hb += Vb.attemptsMade, {
                    kind: "success" === Vb.kind ? "success" : "terminal",
                    attempts: Hb,
                    elapsedTimeMs: bb.options.getNow() - Yb,
                    failure: "success" === Vb.kind ? void 0 : Vb.failure
                  }
                }
              }
            }));
            return function(bb) {
              return Qb.apply(this, arguments)
            }
          }(),
          release: () => {
            Qb || (Qb = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const bb = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Lb of bb) Lb.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Qb, Yb) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Lb = () => {
                this.inProgress--, this.runNextAttempt()
              };
              bb().then((bb => {
                Lb(), Qb(bb)
              }), (bb => {
                Lb(), Yb(bb)
              }))
            },
            isRedelivery: Lb
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const bb = this.options.getNow(),
            Lb = this.attemptQueue.findIndex((Lb => {
              let {
                isRedelivery: Qb
              } = Lb;
              return this.unloading || !Qb || bb >= this.nextSendAt
            }));
          if (Lb < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - bb)));
          const [Qb] = this.attemptQueue.splice(Lb, 1);
          Qb.isRedelivery && !this.unloading && (this.nextSendAt = bb + 1), Qb.run()
        }
      }
      waitForTurn(bb, Lb) {
        const Qb = Math.min(Lb * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Lb => {
          this.waiting.push({
            sequence: bb,
            readyAt: this.options.getNow() + Qb,
            resolve: Lb
          }), this.waiting.sort(((bb, Lb) => bb.readyAt === Lb.readyAt ? bb.sequence - Lb.sequence : bb.readyAt - Lb.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const bb = this.waiting[0],
          Lb = bb.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Lb = this.waiting.indexOf(bb);
          Lb >= 0 && this.waiting.splice(Lb, 1), bb.resolve(!1), this.scheduleNext()
        }), Math.max(0, Lb - this.options.getNow()))
      }
    };

    function FH(bb, Lb) {
      if (null == bb) return {};
      var Qb, Yb, Vb = function(bb, Lb) {
        if (null == bb) return {};
        var Qb = {};
        for (var Yb in bb)
          if ({}.hasOwnProperty.call(bb, Yb)) {
            if (Lb.includes(Yb)) continue;
            Qb[Yb] = bb[Yb]
          } return Qb
      }(bb, Lb);
      if (Object.getOwnPropertySymbols) {
        var Hb = Object.getOwnPropertySymbols(bb);
        for (Yb = 0; Yb < Hb.length; Yb++) Qb = Hb[Yb], Lb.includes(Qb) || {}.propertyIsEnumerable.call(bb, Qb) && (Vb[Qb] = bb[Qb])
      }
      return Vb
    }

    function wH(bb) {
      const {
        size: Lb,
        concurrency: Qb
      } = bb, Yb = [];
      let Vb = 0;
      const Hb = () => {
        if (Vb < Qb && Yb.length) {
          const {
            producer: bb,
            resolve: Lb,
            reject: Qb
          } = Yb.shift();
          Vb++, bb().then((bb => {
            Vb--, Hb(), Lb(bb)
          }), (bb => {
            Vb--, Hb(), Qb(bb)
          }))
        }
      };
      return {
        add: bb => {
          if (Yb.length + Vb >= Lb) throw new Error("Task buffer full");
          return new Promise(((Lb, Qb) => {
            Yb.push({
              producer: bb,
              resolve: Lb,
              reject: Qb
            }), Hb()
          }))
        }
      }
    }
    const XH = ["headers"],
      GH = ["keepalive", "signal"],
      TH = new Set([408, 425, 429, 500, 502, 503, 504]),
      kH = new Set([429, 503]);
    let iH = 0,
      aH = 0;
    var lH = class extends Error {};
    var NH = class extends vV {
      constructor(bb) {
        var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib;
        super(), this.options = bb, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = QQ, this.pendingCustomSends = 0, this.getNow = null !== (Lb = bb.getNow) && void 0 !== Lb ? Lb : Date.now, this.requestTimeoutMs = null !== (Qb = bb.requestTimeoutMs) && void 0 !== Qb ? Qb : 1e4, this.compressionEnabled = null !== (Yb = bb.requestCompression) && void 0 !== Yb && Yb && "undefined" !== typeof CompressionStream, bb.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new AH({
          bufferSize: null !== (Vb = bb.bufferSize) && void 0 !== Vb ? Vb : 30,
          concurrency: null !== (Hb = bb.concurrency) && void 0 !== Hb ? Hb : 5,
          retry: {
            maxAttempts: null !== (Sb = null === (rb = bb.retry) || void 0 === rb ? void 0 : rb.maxAttempts) && void 0 !== Sb ? Sb : 3,
            initialBackoffMs: null !== (fb = null !== (mb = null === (Ab = bb.retry) || void 0 === Ab ? void 0 : Ab.initialBackoffMs) && void 0 !== mb ? mb : bb.defaultRateLimitBackoffMs) && void 0 !== fb ? fb : 1e3,
            maxBackoffMs: null !== (Fb = null === (wb = bb.retry) || void 0 === wb ? void 0 : wb.maxBackoffMs) && void 0 !== Fb ? Fb : 3e4,
            backoffMultiplier: null !== (Xb = null === (Gb = bb.retry) || void 0 === Gb ? void 0 : Gb.backoffMultiplier) && void 0 !== Xb ? Xb : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Tb = bb.getRandom) && void 0 !== Tb ? Tb : Math.random,
          onRetry: (bb, Lb) => {
            this.logDebug(`Retrying failed request after ${bb}ms. Attempt ${Lb}.`)
          }
        }), this.customPromiseBuffer = wH({
          size: null !== (kb = bb.bufferSize) && void 0 !== kb ? kb : 30,
          concurrency: null !== (ib = bb.concurrency) && void 0 !== ib ? ib : 5
        }), this.defaultPromiseBuffer = {
          add: bb => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(bb);
            const Lb = this.deliveryQueue.reserve();
            if (!Lb) throw new Error("Task buffer full");
            return this.runBufferedTask(Lb, bb)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (bb => {
          bb.persisted && this.deliveryQueue.resume()
        })))
      }
      send(bb) {
        var Lb = this;
        return yY((function*() {
          const Qb = Lb.promiseBuffer;
          if (Qb !== Lb.defaultPromiseBuffer || Qb.add !== Lb.defaultBufferAdd) {
            Lb.pendingCustomSends++;
            try {
              yield Qb.add((() => Lb.deliver(bb)))
            } catch (Yb) {
              Lb.logError("Permanent delivery failure", {
                error: Yb,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Lb.pendingCustomSends--
            }
          } else yield Lb.deliver(bb)
        }))()
      }
      runBufferedTask(bb, Lb) {
        return yY((function*() {
          let Qb;
          try {
            return yield bb.deliver(yY((function*() {
              return Qb = yield Lb(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Qb
          } finally {
            bb.release()
          }
        }))()
      }
      deliver(bb) {
        var Lb = this;
        return yY((function*() {
          const Qb = Lb.deliveryQueue.reserve();
          if (Qb) try {
            const Yb = yield Lb.prepareRequest(bb), Vb = yield Qb.deliver(((bb, Qb) => Lb.performAttempt(Yb, bb, Qb)));
            "terminal" === Vb.kind && Lb.logError("retries-exhausted" === Vb.reason ? "Delivery retries exhausted" : "Permanent delivery failure", AL(AL({}, Vb.failure), {}, {
              reason: Vb.reason,
              attempts: Vb.attempts,
              elapsedTimeMs: Vb.elapsedTimeMs
            }))
          } catch (Yb) {
            Lb.logError("Permanent delivery failure", {
              error: Yb,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Qb.release()
          } else Lb.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var bb;
        return [this.options.url].concat(null !== (bb = this.config.ignoreUrls) && void 0 !== bb ? bb : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(bb) {
        var Lb = this;
        return yY((function*() {
          var Qb, Yb;
          const Vb = LH(bb),
            Hb = null === (Qb = Vb.meta.session) || void 0 === Qb ? void 0 : Qb.id,
            Sb = JSON.stringify(Vb),
            rb = null !== (Yb = Lb.options.requestOptions) && void 0 !== Yb ? Yb : {},
            {
              headers: fb = {}
            } = rb,
            mb = FH(rb, XH),
            {
              keepalive: Ab,
              signal: Fb
            } = mb,
            wb = FH(mb, GH),
            Xb = {};
          for (const [bb, Lb] of Object.entries(fb)) Xb[bb] = "function" === typeof Lb ? yield Lb(): Lb;
          let Gb = Sb,
            Tb = function(bb) {
              return "undefined" === typeof TextEncoder ? bb.length : (new TextEncoder).encode(bb).byteLength
            }(Sb);
          const kb = {};
          return Lb.compressionEnabled && (Gb = yield Lb.compress(Sb), Tb = Gb.size, kb["Content-Encoding"] = "gzip"), {
            bodySize: Tb,
            sessionId: Hb,
            requestInit: AL({
              method: "POST",
              headers: AL(AL(AL(AL(AL({
                "Content-Type": "application/json"
              }, kb), Xb), Lb.options.apiKey ? {
                "x-api-key": Lb.options.apiKey
              } : {}), Hb ? {
                "x-faro-session-id": Hb
              } : {}), {}, {
                "Idempotency-Key": iL(20)
              }),
              body: Gb
            }, wb)
          }
        }))()
      }
      performAttempt(bb, Lb, Qb) {
        var Yb = this;
        return yY((function*() {
          var Vb;
          const Hb = null === (Vb = Yb.options.requestOptions) || void 0 === Vb ? void 0 : Vb.signal;
          if (null === Hb || void 0 === Hb ? void 0 : Hb.aborted) return {
            kind: "terminal",
            failure: {
              error: Hb.reason
            },
            attemptsMade: 0
          };
          let Sb = 0;
          try {
            var rb;
            const Vb = yield Yb.fetchWithKeepaliveFallback(bb.requestInit, bb.bodySize, !!Qb || (null === (rb = Yb.options.requestOptions) || void 0 === rb ? void 0 : rb.keepalive), Lb, (() => Sb++));
            if (Yb.handleResponse(Vb, bb.sessionId), Vb.status >= 200 && Vb.status < 300) return {
              kind: "success",
              attemptsMade: Sb
            };
            const Hb = {
              status: Vb.status
            };
            return !TH.has(Vb.status) || Qb ? {
              kind: "terminal",
              failure: Hb,
              attemptsMade: Sb
            } : {
              kind: "retry",
              failure: Hb,
              attemptsMade: Sb,
              retryAfterMs: kH.has(Vb.status) ? Yb.getRetryAfterDelayMs(Vb) : void 0
            }
          } catch (fb) {
            const bb = {
              error: fb
            };
            return (null === Hb || void 0 === Hb ? void 0 : Hb.aborted) || !Yb.isFetchNetworkError(fb) || Qb ? {
              kind: "terminal",
              failure: bb,
              attemptsMade: Sb
            } : {
              kind: "retry",
              failure: bb,
              attemptsMade: Sb
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(bb, Lb, Qb, Yb, Vb) {
        var Hb = this;
        return yY((function*() {
          const Sb = Hb.getNow(),
            rb = Hb.reserveKeepalive(Lb, Qb);
          try {
            return yield Hb.fetchWithTimeout(AL(AL({}, bb), {}, {
              keepalive: rb.keepalive
            }), Hb.requestTimeoutMs, Vb)
          } catch (mb) {
            var fb;
            if (rb.keepalive && Yb > 1 && Hb.isFetchNetworkError(mb) && !(mb instanceof lH) && !(null === (fb = Hb.options.requestOptions) || void 0 === fb || null === (fb = fb.signal) || void 0 === fb ? void 0 : fb.aborted)) {
              Hb.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Lb = Hb.requestTimeoutMs - (Hb.getNow() - Sb);
              return Hb.fetchWithTimeout(AL(AL({}, bb), {}, {
                keepalive: !1
              }), Lb, Vb)
            }
            throw mb
          } finally {
            rb.release()
          }
        }))()
      }
      fetchWithTimeout(bb, Lb, Qb) {
        var Yb = this;
        return yY((function*() {
          var Vb;
          const Hb = null === (Vb = Yb.options.requestOptions) || void 0 === Vb ? void 0 : Vb.signal;
          if (Yb.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Qb(), fetch(Yb.options.url, AL(AL({}, bb), {}, {
            signal: Hb
          }));
          if (Lb <= 0) throw new lH("Request timed out");
          const Sb = new AbortController,
            rb = () => Sb.abort(null === Hb || void 0 === Hb ? void 0 : Hb.reason);
          null === Hb || void 0 === Hb || Hb.addEventListener("abort", rb, {
            once: !0
          });
          let fb = !1;
          const mb = setTimeout((() => {
            fb = !0, Sb.abort()
          }), Lb);
          try {
            return Qb(), yield fetch(Yb.options.url, AL(AL({}, bb), {}, {
              signal: Sb.signal
            }))
          } catch (Ab) {
            if (fb && !(null === Hb || void 0 === Hb ? void 0 : Hb.aborted)) throw new lH("Request timed out");
            throw Ab
          } finally {
            clearTimeout(mb), null === Hb || void 0 === Hb || Hb.removeEventListener("abort", rb)
          }
        }))()
      }
      getRetryAfterDelayMs(bb) {
        const Lb = bb.headers.get("Retry-After");
        if (!Lb) return;
        if (/^\d+$/.test(Lb)) {
          const bb = 1e3 * Number(Lb);
          return Number.isFinite(bb) ? bb : Number.POSITIVE_INFINITY
        }
        const Qb = this.getNow(),
          Yb = function(bb, Lb) {
            const Qb = YH.exec(bb);
            if (Qb) {
              const [, bb, Lb, Yb, Vb, Hb, Sb, rb] = Qb;
              return mH({
                weekday: SH.indexOf(bb),
                day: Number(Lb),
                month: fH.indexOf(Yb),
                year: Number(Vb),
                hour: Number(Hb),
                minute: Number(Sb),
                second: Number(rb)
              })
            }
            const Yb = VH.exec(bb);
            if (Yb) {
              const [, bb, Qb, Sb, rb, fb, mb, Ab] = Yb, Fb = new Date(Lb);
              if (Number.isNaN(Fb.getTime())) return;
              const wb = Fb.getUTCFullYear();
              let Xb = 100 * Math.floor(wb / 100) + Number(rb);
              Xb < wb && (Xb += 100);
              const Gb = fH.indexOf(Sb),
                Tb = {
                  month: Gb,
                  day: Number(Qb),
                  hour: Number(fb),
                  minute: Number(mb),
                  second: Number(Ab),
                  millisecond: 0
                },
                kb = {
                  month: Fb.getUTCMonth(),
                  day: Fb.getUTCDate(),
                  hour: Fb.getUTCHours(),
                  minute: Fb.getUTCMinutes(),
                  second: Fb.getUTCSeconds(),
                  millisecond: Fb.getUTCMilliseconds()
                };
              return (Xb > wb + 50 || Xb === wb + 50 && (Hb = kb, ((Vb = Tb).month - Hb.month || Vb.day - Hb.day || Vb.hour - Hb.hour || Vb.minute - Hb.minute || Vb.second - Hb.second || Vb.millisecond - Hb.millisecond) > 0)) && (Xb -= 100), mH({
                weekday: rH.indexOf(bb),
                day: Number(Qb),
                month: Gb,
                year: Xb,
                hour: Number(fb),
                minute: Number(mb),
                second: Number(Ab)
              })
            }
            var Vb, Hb;
            const Sb = HH.exec(bb);
            if (!Sb) return;
            const [, rb, fb, mb, Ab, Fb, wb, Xb, Gb] = Sb;
            return mH({
              weekday: SH.indexOf(rb),
              day: Number(null !== mb && void 0 !== mb ? mb : Ab),
              month: fH.indexOf(fb),
              year: Number(Gb),
              hour: Number(Fb),
              minute: Number(wb),
              second: Number(Xb)
            })
          }(Lb, Qb);
        return null == Yb ? void 0 : Math.max(0, Yb - Qb)
      }
      reserveKeepalive(bb, Lb) {
        if (!1 === Lb || bb > 6e4 || iH + bb > 6e4 || aH >= 9) return {
          keepalive: !1,
          release: cL
        };
        iH += bb, aH++;
        let Qb = !1;
        return {
          keepalive: !0,
          release: () => {
            Qb || (Qb = !0, iH -= bb, aH--)
          }
        }
      }
      handleResponse(bb, Lb) {
        202 === bb.status && "invalid" === bb.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Lb), bb.text().catch(cL)
      }
      isFetchNetworkError(bb) {
        return bb instanceof TypeError || bb instanceof lH || bb instanceof DOMException && "AbortError" === bb.name
      }
      compress(bb) {
        return yY((function*() {
          const Lb = [],
            Qb = new ReadableStream({
              start(Lb) {
                Lb.enqueue((new TextEncoder).encode(bb)), Lb.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: bb,
              value: Yb
            } = yield Qb.read();
            if (bb) return new Blob(Lb);
            Lb.push(Yb)
          }
        }))()
      }
      extendFaroSession(bb, Lb, Qb) {
        var Yb, Vb;
        const Hb = bb.sessionTracking;
        if (!(null === Hb || void 0 === Hb ? void 0 : Hb.enabled)) return void Lb("Session expired.");
        const {
          fetchUserSession: Sb,
          storeUserSession: rb
        } = uL(Hb), fb = null === (Yb = this.metas.value.session) || void 0 === Yb ? void 0 : Yb.id, mb = null === (Vb = Sb()) || void 0 === Vb ? void 0 : Vb.sessionId;
        Qb && Qb === fb && Qb === mb ? (pL({
          fetchUserSession: Sb,
          storeUserSession: rb
        })({
          forceSessionExtend: !0
        }), Lb("Session expired; created new session.")) : Lb("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const sH = () => {
      const bb = window.k6;
      return {
        k6: AL({
          isK6Browser: !0
        }, (null === bb || void 0 === bb ? void 0 : bb.testRunId) && {
          testRunId: null === bb || void 0 === bb ? void 0 : bb.testRunId
        })
      }
    };
    let xH, zH;

    function PH() {
      let {
        generatePageId: bb,
        initialPageMeta: Lb
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Qb = location.href;
        return Kb(bb) && xH !== Qb && (xH = Qb, zH = bb(location)), {
          page: AL(AL({
            url: Qb
          }, zH ? {
            id: zH
          } : {}), Lb)
        }
      }
    }

    function gH() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dL,
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qb = WL;
      return Lb > 0 && (Qb.error = Lb >= 1 ? function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        bb.error(`${Qb.prefix}\n`, ...Yb)
      } : cL, Qb.warn = Lb >= 2 ? function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        bb.warn(`${Qb.prefix}\n`, ...Yb)
      } : cL, Qb.info = Lb >= 3 ? function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        bb.info(`${Qb.prefix}\n`, ...Yb)
      } : cL, Qb.debug = Lb >= 4 ? function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        bb.debug(`${Qb.prefix}\n`, ...Yb)
      } : cL), Qb
    }
    const JH = "faro",
      eH = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      KH = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function pH(bb) {
      var Lb, Qb, Vb, Hb, Sb, rb;
      const fb = [],
        Ab = gH(bb.unpatchedConsole, bb.internalLoggerLevel);
      bb.transports ? ((bb.url || bb.apiKey) && Ab.error('if "transports" is defined, "url" and "apiKey" should not be defined'), fb.push(...bb.transports)) : bb.url ? fb.push(new NH({
        url: bb.url,
        apiKey: bb.apiKey,
        requestCompression: bb.requestCompression
      })) : Ab.error('either "url" or "transports" must be defined');
      const {
        dedupe: Fb = !0,
        eventDomain: wb = Yb,
        globalObjectKey: Xb = JH,
        instrumentations: Gb = qV(),
        internalLoggerLevel: Tb = DL,
        isolate: kb = !1,
        logArgsSerializer: ib = MQ,
        metas: ab = oH(bb),
        paused: lb = !1,
        preventGlobalExposure: Nb = !1,
        unpatchedConsole: sb = dL,
        url: xb,
        experimental: zb
      } = bb, Pb = FH(bb, KH), gb = null !== (Lb = null === zb || void 0 === zb ? void 0 : zb.trackNavigation) && void 0 !== Lb && Lb, Jb = {
        dataAttributeName: vY(null !== (Qb = null === (Vb = bb.userActionsInstrumentation) || void 0 === Vb ? void 0 : Vb.dataAttributeName) && void 0 !== Qb ? Qb : UY),
        excludeItem: null === (Hb = bb.userActionsInstrumentation) || void 0 === Hb ? void 0 : Hb.excludeItem,
        initialActivityTimeout: RY(null === (Sb = bb.userActionsInstrumentation) || void 0 === Sb ? void 0 : Sb.initialActivityTimeout, 100, (bb => Ab.warn(bb)))
      };
      return AL(AL({}, Pb), {}, {
        batching: AL(AL({}, eH), bb.batching),
        dedupe: Fb,
        globalObjectKey: Xb,
        instrumentations: MH(Gb, bb),
        internalLoggerLevel: Tb,
        isolate: kb,
        logArgsSerializer: ib,
        metas: ab,
        parseStacktrace: TQ,
        paused: lb,
        preventGlobalExposure: Nb,
        transports: fb,
        unpatchedConsole: sb,
        eventDomain: wb,
        ignoreUrls: [...null !== (rb = bb.ignoreUrls) && void 0 !== rb ? rb : [], ...xb ? [xb] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: AL(AL(AL({}, mb), bb.sessionTracking), jH({
          trackGeolocation: bb.trackGeolocation,
          sessionTracking: bb.sessionTracking
        })),
        userActionsInstrumentation: Jb,
        experimental: {
          trackNavigation: gb
        }
      })
    }

    function MH(bb, Lb) {
      let {
        experimental: Qb
      } = Lb;
      var Yb;
      const Vb = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.trackNavigation) && void 0 !== Yb && Yb;
      return bb.filter((bb => !("@grafana/faro-web-sdk:instrumentation-navigation" === bb.name && !Vb)))
    }

    function oH(bb) {
      var Lb, Qb, Yb;
      const {
        page: Vb,
        generatePageId: Hb
      } = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.pageTracking) && void 0 !== Lb ? Lb : {}, Sb = [DV, UV, PH({
        generatePageId: Hb,
        initialPageMeta: Vb
      }), ...null !== (Qb = bb.metas) && void 0 !== Qb ? Qb : [], nV];
      return eb(null === (Yb = window) || void 0 === Yb ? void 0 : Yb.k6) ? [...Sb, sH] : Sb
    }

    function jH(bb) {
      let {
        trackGeolocation: Lb,
        sessionTracking: Qb
      } = bb;
      var Yb;
      const Vb = {};
      return gb(Lb) && (Vb.geoLocationTrackingEnabled = Lb), Db(Vb) ? {} : {
        session: AL(AL({}, null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.session) && void 0 !== Yb ? Yb : {}), {}, {
          overrides: Vb
        })
      }
    }
    const IH = new WeakSet;

    function EH(bb) {
      return IH.add(bb), bb
    }

    function OH(bb, Lb) {
      if (bb.capture) return EH(bb.capture(Lb));
      const Qb = EH(bb.value);
      return null === Lb || void 0 === Lb || Lb(), Qb
    }

    function BH(bb) {
      const Lb = `__faroBundleId_${bb}`,
        Qb = null === Ab || void 0 === Ab ? void 0 : Ab[Lb];
      if ("string" === typeof Qb && "" !== Qb) return Qb;
      const Yb = "undefined" !== typeof window ? window[Lb] : void 0;
      return "string" === typeof Yb && "" !== Yb ? Yb : void 0
    }

    function hH(bb) {
      var Lb, Qb;
      const Yb = bb.config.app.name,
        Vb = Yb ? function(bb) {
          return null === Ab || void 0 === Ab ? void 0 : Ab[`__faroGitHash_${bb}`]
        }(Yb) : void 0,
        Hb = {
          sdk: {
            version: QQ,
            name: "faro"
          },
          app: RL({
            bundleId: Yb && BH(Yb)
          }, void 0 !== Vb ? {
            gitHash: Vb
          } : {})
        },
        Sb = null === (Lb = bb.config.sessionTracking) || void 0 === Lb ? void 0 : Lb.session;
      Sb && bb.api.setSession(Sb), bb.config.app && (Hb.app = RL(RL({}, bb.config.app), Hb.app)), bb.config.user && (Hb.user = bb.config.user), bb.config.view && (Hb.view = bb.config.view), bb.metas.add(Hb, ...null !== (Qb = bb.config.metas) && void 0 !== Qb ? Qb : [])
    }
    var tH = class {
      constructor(bb, Lb) {
        var Qb, Yb;
        this.signalBuffer = [], this.itemLimit = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.itemLimit) && void 0 !== Qb ? Qb : 50, this.sendTimeout = null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.sendTimeout) && void 0 !== Yb ? Yb : 250, this.paused = (null === Lb || void 0 === Lb ? void 0 : Lb.paused) || !1, this.sendFn = bb, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(bb) {
        this.paused || (this.signalBuffer.push(bb), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(bb) {
        const Lb = new Map;
        return bb.forEach((bb => {
          const Qb = JSON.stringify(bb.meta);
          let Yb = Lb.get(Qb);
          Yb = void 0 === Yb ? [bb] : [...Yb, bb], Lb.set(Qb, Yb)
        })), Array.from(Lb.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const bb = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(bb).forEach(this.sendFn)
        } catch (Lb) {
          throw this.signalBuffer = [...bb, ...this.signalBuffer], this.trimBufferToLimit(), Lb
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function CH(bb, Lb, Qb, Yb) {
      var Vb;
      Lb.debug("Initializing transports");
      const Hb = [];
      let Sb = [];
      const rb = bb => {
        let Lb = bb;
        for (const Yb of Sb) {
          const bb = Lb.map(Yb).filter(Boolean);
          if (0 === bb.length) return [];
          Lb = qH(bb, Qb)
        }
        return Lb
      };
      let fb;
      (null === (Vb = Qb.batching) || void 0 === Vb ? void 0 : Vb.enabled) && (fb = new tH((bb => {
        const Qb = rb(bb);
        if (0 !== Qb.length)
          for (const Yb of Hb) Lb.debug(`Transporting item using ${Yb.name}\n`, Qb), Yb.isBatched() && Yb.send(Qb)
      }), {
        sendTimeout: Qb.batching.sendTimeout,
        itemLimit: Qb.batching.itemLimit,
        paused: Qb.paused
      }));
      return {
        add: function() {
          Lb.debug("Adding transports");
          for (var Vb = arguments.length, Sb = new Array(Vb), rb = 0; rb < Vb; rb++) Sb[rb] = arguments[rb];
          Sb.forEach((Vb => {
            Lb.debug(`Adding "${Vb.name}" transport`), Hb.some((bb => bb === Vb)) ? Lb.warn(`Transport ${Vb.name} is already added`) : (Vb.unpatchedConsole = bb, Vb.internalLogger = Lb, Vb.config = Qb, Vb.metas = Yb, Hb.push(Vb))
          }))
        },
        addBeforeSendHooks: function() {
          Lb.debug("Adding beforeSendHooks\n", Sb);
          for (var bb = arguments.length, Qb = new Array(bb), Yb = 0; Yb < bb; Yb++) Qb[Yb] = arguments[Yb];
          Qb.forEach((bb => {
            bb && Sb.push(bb)
          }))
        },
        getBeforeSendHooks: () => [...Sb],
        execute: bb => {
          var Vb;
          if (!Qb.paused && CL(Yb).shouldCapture()) {
            if (Fb = bb.meta, !IH.has(Fb)) {
              var Sb, mb, Ab;
              const Lb = null === (Sb = Yb.value.session) || void 0 === Sb ? void 0 : Sb.id,
                Vb = OH(Yb);
              if (Qb.paused) return;
              const Hb = RL({}, bb.meta);
              (null === (mb = Hb.session) || void 0 === mb ? void 0 : mb.id) === Lb && (null === (Ab = Vb.session) || void 0 === Ab ? void 0 : Ab.id) !== Lb && (void 0 === Vb.session ? delete Hb.session : Hb.session = Vb.session), bb = RL(RL({}, bb), {}, {
                meta: EH(Hb)
              })
            }
            var Fb;
            (null === (Vb = Qb.batching) || void 0 === Vb ? void 0 : Vb.enabled) && (null === fb || void 0 === fb || fb.addItem(bb)), (bb => {
              var Yb;
              if ((null === (Yb = Qb.batching) || void 0 === Yb ? void 0 : Yb.enabled) && Hb.every((bb => bb.isBatched()))) return;
              const [Vb] = rb([bb]);
              if (void 0 !== Vb)
                for (const rb of Hb) {
                  var Sb;
                  Lb.debug(`Transporting item using ${rb.name}\n`, Vb), rb.isBatched() ? (null === (Sb = Qb.batching) || void 0 === Sb ? void 0 : Sb.enabled) || rb.send([Vb]) : rb.send(Vb)
                }
            })(bb)
          }
        },
        isPaused: () => Qb.paused,
        pause: () => {
          Lb.debug("Pausing transports"), null === fb || void 0 === fb || fb.pause(), Qb.paused = !0
        },
        remove: function() {
          Lb.debug("Removing transports");
          for (var bb = arguments.length, Qb = new Array(bb), Yb = 0; Yb < bb; Yb++) Qb[Yb] = arguments[Yb];
          Qb.forEach((bb => {
            Lb.debug(`Removing "${bb.name}" transport`);
            const Qb = Hb.indexOf(bb); - 1 !== Qb ? Hb.splice(Qb, 1) : Lb.warn(`Transport "${bb.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var bb = arguments.length, Qb = new Array(bb), Yb = 0; Yb < bb; Yb++) Qb[Yb] = arguments[Yb];
          Lb.debug("Removing beforeSendHooks"), Sb = Sb.filter((bb => !Qb.includes(bb)))
        },
        get transports() {
          return [...Hb]
        },
        unpause: () => {
          Lb.debug("Unpausing transports"), null === fb || void 0 === fb || fb.start(), Qb.paused = !1
        }
      }
    }

    function qH(bb, Lb) {
      if (Lb.preserveOriginalError)
        for (const Qb of bb) "exception" === Qb.type && delete Qb.payload.originalError;
      return bb
    }
    let uH = dL;

    function cH(bb) {
      var Lb;
      return uH = null !== (Lb = bb.unpatchedConsole) && void 0 !== Lb ? Lb : uH, uH
    }
    let yH, WH = WL;

    function DH(bb, Lb) {
      return WH = gH(bb, Lb.internalLoggerLevel), WH
    }

    function UH(bb) {
      let {
        internalLogger: Lb,
        config: Qb,
        metas: Yb,
        transports: Vb,
        tracesApi: Hb,
        userActionsApi: Sb
      } = bb;
      var rb;
      Lb.debug("Initializing exceptions API");
      let fb = null;
      yH = null !== (rb = Qb.parseStacktrace) && void 0 !== rb ? rb : yH;
      const mb = bb => {
          Lb.debug("Changing stacktrace parser"), yH = null !== bb && void 0 !== bb ? bb : yH
        },
        {
          ignoreErrors: Ab = [],
          preserveOriginalError: Fb
        } = Qb;
      return mb(Qb.parseStacktrace), {
        changeStacktraceParser: mb,
        getStacktraceParser: () => yH,
        pushError: function(bb) {
          let {
            skipDedupe: rb,
            stackFrames: mb,
            type: wb,
            context: Xb,
            spanContext: Gb,
            timestampOverwriteMs: Tb,
            originalError: kb,
            fingerprint: ib,
            fatal: ab
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(bb, Lb) {
              const {
                message: Qb,
                name: Yb,
                stack: Vb
              } = Lb;
              return Hb = bb, Sb = Qb + " " + Yb + " " + Vb, Hb.some((bb => xb(bb) ? Sb.includes(bb) : !!Sb.match(bb)));
              var Hb, Sb
            }(Ab, null !== kb && void 0 !== kb ? kb : bb)) try {
            var lb, Nb;
            if (!CL(Yb).shouldCapture()) return;
            const Ab = OL(RL(RL({}, function(bb) {
                let Lb = bb.cause;
                Bb(Lb) ? Lb = bb.cause.toString() : null !== Lb && (eb(bb.cause) || pb(bb.cause)) ? Lb = EL(bb.cause) : null != Lb && (Lb = bb.cause.toString());
                return null == Lb ? {} : {
                  cause: Lb
                }
              }(null !== kb && void 0 !== kb ? kb : bb)), null !== Xb && void 0 !== Xb ? Xb : {})),
              xb = RL(RL(RL(RL({
                type: wb || bb.name || "Error",
                value: bb.message,
                timestamp: Tb ? TL(Tb) : GL(),
                trace: Gb ? {
                  trace_id: Gb.traceId,
                  span_id: Gb.spanId
                } : Hb.getTraceContext()
              }, Db(Ab) ? {} : {
                context: Ab
              }), Fb ? {
                originalError: kb
              } : {}), ib ? {
                fingerprint: ib
              } : {}), void 0 !== ab ? {
                fatal: ab
              } : {});
            mb = null !== (lb = mb) && void 0 !== lb ? lb : bb.stack ? null === yH || void 0 === yH ? void 0 : yH(bb).frames : void 0, (null === mb || void 0 === mb ? void 0 : mb.length) && (xb.stacktrace = {
              frames: mb
            });
            const zb = {
              type: xb.type,
              value: xb.value,
              stacktrace: xb.stacktrace,
              context: xb.context,
              fingerprint: xb.fingerprint,
              fatal: null !== (Nb = xb.fatal) && void 0 !== Nb && Nb
            };
            if (!rb && Qb.dedupe && !sb(fb) && aL(zb, fb)) return void Lb.debug("Skipping error push because it is the same as the last one\n", xb);
            const Pb = fb,
              gb = OH(Yb);
            if (fb !== Pb && !rb && Qb.dedupe && aL(zb, fb)) return;
            fb = zb;
            const Jb = {
              meta: gb,
              payload: xb,
              type: "exception"
            };
            Lb.debug("Pushing exception\n", Jb), xV(Sb.getActiveUserAction(), Jb) || Vb.execute(Jb)
          } catch (zb) {
            Lb.error("Error pushing event", zb)
          }
        }
      }
    }

    function ZH(bb, Lb, Qb, Yb, Vb) {
      Lb.debug("Initializing API");
      let Hb = null;
      const Sb = function(bb) {
          let {
            transports: Lb,
            internalLogger: Qb,
            config: Yb,
            pushEvent: Vb
          } = bb;
          var Hb;
          const Sb = null === (Hb = Yb.userActionsInstrumentation) || void 0 === Hb ? void 0 : Hb.excludeItem;
          let rb;
          const fb = () => rb;
          return {
            startUserAction: (bb, Yb, Hb) => {
              if (void 0 === fb()) {
                const Qb = new NV({
                  name: bb,
                  transports: Lb,
                  attributes: Yb,
                  trigger: (null === Hb || void 0 === Hb ? void 0 : Hb.triggerName) || "faroApiCall",
                  importance: (null === Hb || void 0 === Hb ? void 0 : Hb.importance) || aV.Normal,
                  trackUserActionsExcludeItem: Sb,
                  pushEvent: Vb
                });
                return Qb.filter((bb => [3, 2].includes(bb))).first().subscribe((() => {
                  rb = void 0
                })), sV.notify({
                  type: iV,
                  userAction: Qb,
                  initialActivityTimeout: null === Hb || void 0 === Hb ? void 0 : Hb.initialActivityTimeout
                }), rb = Qb, rb
              }
              Qb.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: fb
          }
        }({
          transports: Vb,
          config: Qb,
          internalLogger: Lb,
          pushEvent: (bb, Qb, Yb, Vb) => {
            Hb ? Hb(bb, Qb, Yb, Vb) : Lb.warn("pushEventImpl is not initialized. Event dropped:", {
              name: bb,
              attributes: Qb,
              domain: Yb,
              options: Vb
            })
          }
        }),
        rb = function(bb, Lb, Qb, Yb, Vb) {
          let Hb;
          return Lb.debug("Initializing traces API"), {
            getOTEL: () => Hb,
            getTraceContext: () => {
              const bb = null === Hb || void 0 === Hb ? void 0 : Hb.trace.getSpanContext(Hb.context.active());
              return bb ? {
                trace_id: bb.traceId,
                span_id: bb.spanId
              } : void 0
            },
            initOTEL: (bb, Qb) => {
              Lb.debug("Initializing OpenTelemetry"), Hb = {
                trace: bb,
                context: Qb
              }
            },
            isOTELInitialized: () => !!Hb,
            pushTraces: bb => {
              try {
                if (!CL(Yb).shouldCapture()) return;
                const Qb = {
                  type: "trace",
                  payload: bb,
                  meta: OH(Yb)
                };
                Lb.debug("Pushing trace\n", Qb), Vb.execute(Qb)
              } catch (Qb) {
                Lb.error("Error pushing trace\n", Qb)
              }
            }
          }
        }(0, Lb, 0, Yb, Vb),
        fb = {
          unpatchedConsole: bb,
          internalLogger: Lb,
          userActionsApi: Sb,
          config: Qb,
          metas: Yb,
          transports: Vb,
          tracesApi: rb
        },
        mb = function(bb) {
          let {
            internalLogger: Lb,
            config: Qb,
            metas: Yb,
            transports: Vb,
            tracesApi: Hb,
            userActionsApi: Sb
          } = bb, rb = null;
          return {
            pushEvent: function(bb, fb, mb) {
              let {
                skipDedupe: Ab,
                spanContext: Fb,
                timestampOverwriteMs: wb,
                customPayloadTransformer: Xb = bb => bb
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!CL(Yb).shouldCapture()) return;
                const Gb = OL(fb),
                  Tb = Xb({
                    name: bb,
                    domain: null !== mb && void 0 !== mb ? mb : Qb.eventDomain,
                    attributes: Db(Gb) ? void 0 : Gb,
                    timestamp: wb ? TL(wb) : GL(),
                    trace: Fb ? {
                      trace_id: Fb.traceId,
                      span_id: Fb.spanId
                    } : Hb.getTraceContext()
                  }),
                  kb = {
                    name: Tb.name,
                    attributes: Tb.attributes,
                    domain: Tb.domain
                  };
                if (!Ab && Qb.dedupe && !sb(rb) && aL(kb, rb)) return void Lb.debug("Skipping event push because it is the same as the last one\n", Tb);
                const ib = rb,
                  ab = OH(Yb);
                if (rb !== ib && !Ab && Qb.dedupe && aL(kb, rb)) return;
                rb = kb;
                const lb = {
                  meta: ab,
                  payload: Tb,
                  type: "event"
                };
                Lb.debug("Pushing event\n", lb), xV(Sb.getActiveUserAction(), lb) || Vb.execute(lb)
              } catch (Gb) {
                Lb.error("Error pushing event", Gb)
              }
            }
          }
        }(fb);
      return Hb = mb.pushEvent, RL(RL(RL(RL(RL(RL(RL({}, rb), UH(fb)), function(bb) {
        let Lb, Qb, Yb, Vb, {
          internalLogger: Hb,
          metas: Sb
        } = bb;
        Hb.debug("Initializing meta API");
        const rb = bb => {
            Qb && Sb.remove(Qb), Qb = {
              user: bb
            }, Sb.add(Qb)
          },
          fb = (bb, Qb) => {
            var Yb;
            const Vb = null === Qb || void 0 === Qb ? void 0 : Qb.overrides,
              Hb = Vb ? {
                overrides: RL(RL({}, null === Lb || void 0 === Lb || null === (Yb = Lb.session) || void 0 === Yb ? void 0 : Yb.overrides), Vb)
              } : {};
            Lb && Sb.remove(Lb), Lb = {
              session: RL(RL({}, Db(bb) ? void 0 : bb), Hb)
            }, Sb.add(Lb)
          },
          mb = (bb, Lb) => {
            CL(Sb).notifySessionUpdate({
              type: "replace",
              session: bb,
              overrides: null === Lb || void 0 === Lb ? void 0 : Lb.overrides
            }), fb(bb, Lb)
          },
          Ab = () => Sb.value.session,
          Fb = () => Sb.value.page;
        return {
          setUser: rb,
          resetUser: rb,
          setSession: mb,
          resetSession: mb,
          getSession: Ab,
          setView: (bb, Lb) => {
            var Qb;
            if ((null === Lb || void 0 === Lb ? void 0 : Lb.overrides) && (CL(Sb).notifySessionUpdate({
                type: "overrides",
                overrides: Lb.overrides
              }), fb(Ab(), {
                overrides: Lb.overrides
              })), (null === Yb || void 0 === Yb || null === (Qb = Yb.view) || void 0 === Qb ? void 0 : Qb.name) === (null === bb || void 0 === bb ? void 0 : bb.name)) return;
            const Vb = Yb;
            Yb = {
              view: bb
            }, Sb.add(Yb), Vb && Sb.remove(Vb)
          },
          getView: () => Sb.value.view,
          setPage: bb => {
            var Lb;
            const Qb = xb(bb) ? RL(RL({}, null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.page) && void 0 !== Lb ? Lb : Fb()), {}, {
              id: bb
            }) : bb;
            Vb && Sb.remove(Vb), Vb = {
              page: Qb
            }, Sb.add(Vb)
          },
          getPage: Fb
        }
      }(fb)), function(bb) {
        let {
          internalLogger: Lb,
          config: Qb,
          metas: Yb,
          transports: Vb,
          tracesApi: Hb,
          userActionsApi: Sb
        } = bb;
        var rb;
        Lb.debug("Initializing logs API");
        let fb = null;
        const mb = null !== (rb = Qb.logArgsSerializer) && void 0 !== rb ? rb : MQ;
        return {
          pushLog: function(bb) {
            let {
              context: rb,
              level: Ab,
              skipDedupe: Fb,
              spanContext: wb,
              timestampOverwriteMs: Xb
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!CL(Yb).shouldCapture()) return;
              const Gb = OL(rb),
                Tb = {
                  message: mb(bb),
                  level: null !== Ab && void 0 !== Ab ? Ab : "log",
                  context: Db(Gb) ? void 0 : Gb,
                  timestamp: Xb ? TL(Xb) : GL(),
                  trace: wb ? {
                    trace_id: wb.traceId,
                    span_id: wb.spanId
                  } : Hb.getTraceContext()
                },
                kb = {
                  message: Tb.message,
                  level: Tb.level,
                  context: Tb.context
                };
              if (!Fb && Qb.dedupe && !sb(fb) && aL(kb, fb)) return void Lb.debug("Skipping log push because it is the same as the last one\n", Tb);
              const ib = fb,
                ab = OH(Yb);
              if (fb !== ib && !Fb && Qb.dedupe && aL(kb, fb)) return;
              fb = kb;
              const lb = {
                type: "log",
                payload: Tb,
                meta: ab
              };
              Lb.debug("Pushing log\n", lb), xV(Sb.getActiveUserAction(), lb) || Vb.execute(lb)
            } catch (Gb) {
              Lb.error("Error pushing log\n", Gb)
            }
          }
        }
      }(fb)), function(bb) {
        let {
          internalLogger: Lb,
          config: Qb,
          metas: Yb,
          transports: Vb,
          tracesApi: Hb,
          userActionsApi: Sb
        } = bb;
        Lb.debug("Initializing measurements API");
        let rb = null;
        return {
          pushMeasurement: function(bb) {
            let {
              skipDedupe: fb,
              context: mb,
              spanContext: Ab,
              timestampOverwriteMs: Fb
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!CL(Yb).shouldCapture()) return;
              const wb = OL(mb),
                Xb = RL(RL({}, bb), {}, {
                  trace: Ab ? {
                    trace_id: Ab.traceId,
                    span_id: Ab.spanId
                  } : Hb.getTraceContext(),
                  timestamp: Fb ? TL(Fb) : GL(),
                  context: Db(wb) ? void 0 : wb
                }),
                Gb = {
                  type: Xb.type,
                  values: Xb.values,
                  context: Xb.context
                };
              if (!fb && Qb.dedupe && !sb(rb) && aL(Gb, rb)) return void Lb.debug("Skipping measurement push because it is the same as the last one\n", Xb);
              const Tb = rb,
                kb = OH(Yb);
              if (rb !== Tb && !fb && Qb.dedupe && aL(Gb, rb)) return;
              rb = Gb;
              const ib = {
                type: "measurement",
                payload: Xb,
                meta: kb
              };
              Lb.debug("Pushing measurement\n", ib), xV(Sb.getActiveUserAction(), ib) || Vb.execute(ib)
            } catch (wb) {
              Lb.error("Error pushing measurement\n", wb)
            }
          }
        }
      }(fb)), mb), Sb)
    }

    function nH(bb) {
      const Lb = cH(bb),
        Qb = DH(Lb, bb);
      if (Gb() && !bb.isolate) return void Qb.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Qb.debug("Initializing");
      const Yb = function(bb, Lb) {
          let Qb, Yb = [],
            Vb = [],
            Hb = [],
            Sb = 0,
            rb = 0;
          const fb = () => Yb.reduce(((bb, Lb) => Object.assign(bb, Kb(Lb) ? Lb() : Lb)), {}),
            mb = () => {
              if (Vb.length) {
                const bb = fb();
                Vb.forEach((Lb => Lb(bb)))
              }
            };
          return {
            add: function() {
              for (var bb = arguments.length, Qb = new Array(bb), Vb = 0; Vb < bb; Vb++) Qb[Vb] = arguments[Vb];
              Lb.debug("Adding metas\n", Qb), Yb.push(...Qb), mb()
            },
            remove: function() {
              for (var bb = arguments.length, Qb = new Array(bb), Vb = 0; Vb < bb; Vb++) Qb[Vb] = arguments[Vb];
              Lb.debug("Removing metas\n", Qb), Yb = Yb.filter((bb => !Qb.includes(bb))), mb()
            },
            addListener: bb => {
              Lb.debug("Adding metas listener\n", bb), Vb.push(bb)
            },
            removeListener: bb => {
              Lb.debug("Removing metas listener\n", bb), Vb = Vb.filter((Lb => Lb !== bb))
            },
            capture: bb => {
              var Lb;
              const Yb = void 0 !== Qb,
                Vb = null !== (Lb = Qb) && void 0 !== Lb ? Lb : Hb;
              Yb || (Qb = Vb, Sb = 0, rb = Vb.length);
              try {
                for (; Sb < rb;) {
                  const bb = Vb[Sb++];
                  null === bb || void 0 === bb || bb()
                }
                const Lb = EH(fb());
                return null === bb || void 0 === bb || bb(), Lb
              } finally {
                Yb || (Qb = void 0)
              }
            },
            addCaptureListener: bb => {
              Hb.push(bb)
            },
            removeCaptureListener: bb => {
              Hb = Hb.filter((Lb => Lb !== bb))
            },
            get value() {
              return fb()
            }
          }
        }(0, Qb),
        Vb = CH(Lb, Qb, bb, Yb),
        Hb = ZH(Lb, Qb, bb, Yb, Vb),
        Sb = function(bb, Lb, Qb, Yb, Vb, Hb) {
          Lb.debug("Initializing instrumentations");
          const Sb = [];
          return {
            add: function() {
              Lb.debug("Adding instrumentations");
              for (var rb = arguments.length, fb = new Array(rb), mb = 0; mb < rb; mb++) fb[mb] = arguments[mb];
              fb.forEach((rb => {
                Lb.debug(`Adding "${rb.name}" instrumentation`), Sb.some((bb => bb.name === rb.name)) ? Lb.warn(`Instrumentation ${rb.name} is already added`) : (rb.unpatchedConsole = bb, rb.internalLogger = Lb, rb.config = Qb, rb.metas = Yb, rb.transports = Vb, rb.api = Hb, Sb.push(rb), rb.initialize())
              }))
            },
            get instrumentations() {
              return [...Sb]
            },
            remove: function() {
              Lb.debug("Removing instrumentations");
              for (var bb = arguments.length, Qb = new Array(bb), Yb = 0; Yb < bb; Yb++) Qb[Yb] = arguments[Yb];
              Qb.forEach((bb => {
                var Qb, Yb;
                Lb.debug(`Removing "${bb.name}" instrumentation`);
                const Vb = Sb.reduce(((Lb, Qb, Yb) => null === Lb && Qb.name === bb.name ? Yb : null), null);
                null !== Vb ? (null === (Qb = (Yb = Sb[Vb]).destroy) || void 0 === Qb || Qb.call(Yb), Sb.splice(Vb, 1)) : Lb.warn(`Instrumentation "${bb.name}" is not added`)
              }))
            }
          }
        }(Lb, Qb, bb, Yb, Vb, Hb),
        rb = kb(Lb, Qb, bb, Yb, Vb, Hb, Sb);
      return hH(rb),
        function(bb) {
          bb.transports.add(...bb.config.transports), bb.transports.addBeforeSendHooks(bb.config.beforeSend)
        }(rb),
        function(bb) {
          bb.instrumentations.add(...bb.config.instrumentations)
        }(rb), rb
    }

    function vH(bb) {
      const Lb = pH(bb);
      if (Lb) return nH(Lb)
    }
  },
  8715: function(bb, Lb, Qb) {
    var Yb;
    ! function(Vb, Hb) {
      var Sb = "function",
        rb = "undefined",
        fb = "object",
        mb = "string",
        Ab = "major",
        Fb = "model",
        wb = "name",
        Xb = "type",
        Gb = "vendor",
        Tb = "version",
        kb = "architecture",
        ib = "console",
        ab = "mobile",
        lb = "tablet",
        Nb = "smarttv",
        sb = "wearable",
        xb = "embedded",
        zb = "Amazon",
        Pb = "Apple",
        gb = "ASUS",
        Jb = "BlackBerry",
        eb = "Browser",
        Kb = "Chrome",
        pb = "Firefox",
        Mb = "Google",
        ob = "Honor",
        jb = "Huawei",
        Ib = "LG",
        Eb = "Microsoft",
        Ob = "Motorola",
        Bb = "Nvidia",
        hb = "OnePlus",
        tb = "Opera",
        Cb = "OPPO",
        qb = "Samsung",
        ub = "Sharp",
        cb = "Sony",
        yb = "Xiaomi",
        Wb = "Zebra",
        Db = "Facebook",
        Ub = "Chromium OS",
        Zb = "Mac OS",
        nb = " Browser",
        vb = function(bb) {
          for (var Lb = {}, Qb = 0; Qb < bb.length; Qb++) Lb[bb[Qb].toUpperCase()] = bb[Qb];
          return Lb
        },
        Rb = function(bb, Lb) {
          return typeof bb === mb && -1 !== db(Lb).indexOf(db(bb))
        },
        db = function(bb) {
          return bb.toLowerCase()
        },
        bL = function(bb, Lb) {
          if (typeof bb === mb) return bb = bb.replace(/^\s\s*/, ""), typeof Lb === rb ? bb : bb.substring(0, 500)
        },
        LL = function(bb, Lb) {
          for (var Qb, Yb, Vb, rb, mb, Ab, Fb = 0; Fb < Lb.length && !mb;) {
            var wb = Lb[Fb],
              Xb = Lb[Fb + 1];
            for (Qb = Yb = 0; Qb < wb.length && !mb && wb[Qb];)
              if (mb = wb[Qb++].exec(bb))
                for (Vb = 0; Vb < Xb.length; Vb++) Ab = mb[++Yb], typeof(rb = Xb[Vb]) === fb && rb.length > 0 ? 2 === rb.length ? typeof rb[1] == Sb ? this[rb[0]] = rb[1].call(this, Ab) : this[rb[0]] = rb[1] : 3 === rb.length ? typeof rb[1] !== Sb || rb[1].exec && rb[1].test ? this[rb[0]] = Ab ? Ab.replace(rb[1], rb[2]) : Hb : this[rb[0]] = Ab ? rb[1].call(this, Ab, rb[2]) : Hb : 4 === rb.length && (this[rb[0]] = Ab ? rb[3].call(this, Ab.replace(rb[1], rb[2])) : Hb) : this[rb] = Ab || Hb;
            Fb += 2
          }
        },
        QL = function(bb, Lb) {
          for (var Qb in Lb)
            if (typeof Lb[Qb] === fb && Lb[Qb].length > 0) {
              for (var Yb = 0; Yb < Lb[Qb].length; Yb++)
                if (Rb(Lb[Qb][Yb], bb)) return "?" === Qb ? Hb : Qb
            } else if (Rb(Lb[Qb], bb)) return "?" === Qb ? Hb : Qb;
          return Lb.hasOwnProperty("*") ? Lb["*"] : bb
        },
        YL = {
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
        VL = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Tb, [wb, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Tb, [wb, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [wb, Tb],
            [/opios[\/ ]+([\w\.]+)/i],
            [Tb, [wb, tb + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Tb, [wb, tb + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Tb, [wb, tb]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Tb, [wb, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Tb, [wb, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [wb, Tb],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Tb, [wb, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Tb, [wb, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Tb, [wb, "UC" + eb]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Tb, [wb, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Tb, [wb, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Tb, [wb, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Tb, [wb, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Tb, [wb, "Smart Lenovo " + eb]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [wb, /(.+)/, "$1 Secure " + eb], Tb
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Tb, [wb, pb + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Tb, [wb, tb + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Tb, [wb, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Tb, [wb, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Tb, [wb, tb + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Tb, [wb, "MIUI" + nb]],
            [/fxios\/([\w\.-]+)/i],
            [Tb, [wb, pb]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Tb, [wb, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [wb, /(.+)/, "$1Browser"], Tb
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [wb, /(.+)/, "$1" + nb], Tb
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Tb, [wb, qb + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Tb, [wb, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [wb, "Sogou Mobile"], Tb
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [wb, Tb],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [wb],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Tb, wb],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [wb, Db], Tb
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [wb, Tb],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Tb, [wb, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Tb, [wb, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Tb, [wb, Kb + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [wb, Kb + " WebView"], Tb
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Tb, [wb, "Android " + eb]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [wb, Tb],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Tb, [wb, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Tb, wb],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [wb, [Tb, QL, {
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
            [wb, Tb],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [wb, "Netscape"], Tb
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [wb, Tb],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Tb, [wb, pb + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [wb, [Tb, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [wb, [Tb, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [kb, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [kb, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [kb, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [kb, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [kb, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [kb, /ower/, "", db]
            ],
            [/ sun4\w[;\)]/i],
            [
              [kb, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [kb, db]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Fb, [Gb, qb],
              [Xb, lb]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Fb, [Gb, qb],
              [Xb, ab]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Fb, [Gb, Pb],
              [Xb, ab]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Fb, [Gb, Pb],
              [Xb, lb]
            ],
            [/(macintosh);/i],
            [Fb, [Gb, Pb]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Fb, [Gb, ub],
              [Xb, ab]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Fb, [Gb, ob],
              [Xb, lb]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Fb, [Gb, ob],
              [Xb, ab]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Fb, [Gb, jb],
              [Xb, lb]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Fb, [Gb, jb],
              [Xb, ab]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Fb, /_/g, " "],
              [Gb, yb],
              [Xb, lb]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Fb, /_/g, " "],
              [Gb, yb],
              [Xb, ab]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Fb, [Gb, Cb],
              [Xb, ab]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Fb, [Gb, QL, {
                OnePlus: ["304", "403", "203"],
                "*": Cb
              }],
              [Xb, lb]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Fb, [Gb, "Vivo"],
              [Xb, ab]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Fb, [Gb, "Realme"],
              [Xb, ab]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Fb, [Gb, Ob],
              [Xb, ab]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Fb, [Gb, Ob],
              [Xb, lb]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Fb, [Gb, Ib],
              [Xb, lb]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Fb, [Gb, Ib],
              [Xb, ab]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Fb, [Gb, "Lenovo"],
              [Xb, lb]
            ],
            [/(nokia) (t[12][01])/i],
            [Gb, Fb, [Xb, lb]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Fb, /_/g, " "],
              [Xb, ab],
              [Gb, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Fb, [Gb, Mb],
              [Xb, lb]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Fb, [Gb, Mb],
              [Xb, ab]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Fb, [Gb, cb],
              [Xb, ab]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Fb, "Xperia Tablet"],
              [Gb, cb],
              [Xb, lb]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Fb, [Gb, hb],
              [Xb, ab]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Fb, [Gb, zb],
              [Xb, lb]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Fb, /(.+)/g, "Fire Phone $1"],
              [Gb, zb],
              [Xb, ab]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Fb, Gb, [Xb, lb]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Fb, [Gb, Jb],
              [Xb, ab]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Fb, [Gb, gb],
              [Xb, lb]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Fb, [Gb, gb],
              [Xb, ab]
            ],
            [/(nexus 9)/i],
            [Fb, [Gb, "HTC"],
              [Xb, lb]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Gb, [Fb, /_/g, " "],
              [Xb, ab]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Fb, [Gb, "TCL"],
              [Xb, lb]
            ],
            [/(itel) ((\w+))/i],
            [
              [Gb, db], Fb, [Xb, QL, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Fb, [Gb, "Acer"],
              [Xb, lb]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Fb, [Gb, "Meizu"],
              [Xb, ab]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Fb, [Gb, "Ulefone"],
              [Xb, ab]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Fb, [Gb, "Energizer"],
              [Xb, ab]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Fb, [Gb, "Cat"],
              [Xb, ab]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Fb, [Gb, "Smartfren"],
              [Xb, ab]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Fb, [Gb, "Nothing"],
              [Xb, ab]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Fb, [Gb, "Archos"],
              [Xb, lb]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Fb, [Gb, "Archos"],
              [Xb, ab]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Gb, Fb, [Xb, lb]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Gb, Fb, [Xb, ab]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Gb, Fb, [Xb, lb]],
            [/(surface duo)/i],
            [Fb, [Gb, Eb],
              [Xb, lb]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Fb, [Gb, "Fairphone"],
              [Xb, ab]
            ],
            [/(u304aa)/i],
            [Fb, [Gb, "AT&T"],
              [Xb, ab]
            ],
            [/\bsie-(\w*)/i],
            [Fb, [Gb, "Siemens"],
              [Xb, ab]
            ],
            [/\b(rct\w+) b/i],
            [Fb, [Gb, "RCA"],
              [Xb, lb]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Fb, [Gb, "Dell"],
              [Xb, lb]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Fb, [Gb, "Verizon"],
              [Xb, lb]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Fb, [Gb, "Barnes & Noble"],
              [Xb, lb]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Fb, [Gb, "NuVision"],
              [Xb, lb]
            ],
            [/\b(k88) b/i],
            [Fb, [Gb, "ZTE"],
              [Xb, lb]
            ],
            [/\b(nx\d{3}j) b/i],
            [Fb, [Gb, "ZTE"],
              [Xb, ab]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Fb, [Gb, "Swiss"],
              [Xb, ab]
            ],
            [/\b(zur\d{3}) b/i],
            [Fb, [Gb, "Swiss"],
              [Xb, lb]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Fb, [Gb, "Zeki"],
              [Xb, lb]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Gb, "Dragon Touch"], Fb, [Xb, lb]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Fb, [Gb, "Insignia"],
              [Xb, lb]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Fb, [Gb, "NextBook"],
              [Xb, lb]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Gb, "Voice"], Fb, [Xb, ab]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Gb, "LvTel"], Fb, [Xb, ab]
            ],
            [/\b(ph-1) /i],
            [Fb, [Gb, "Essential"],
              [Xb, ab]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Fb, [Gb, "Envizen"],
              [Xb, lb]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Fb, [Gb, "MachSpeed"],
              [Xb, lb]
            ],
            [/\btu_(1491) b/i],
            [Fb, [Gb, "Rotor"],
              [Xb, lb]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Fb, [Gb, Bb],
              [Xb, lb]
            ],
            [/(sprint) (\w+)/i],
            [Gb, Fb, [Xb, ab]],
            [/(kin\.[onetw]{3})/i],
            [
              [Fb, /\./g, " "],
              [Gb, Eb],
              [Xb, ab]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Fb, [Gb, Wb],
              [Xb, lb]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Fb, [Gb, Wb],
              [Xb, ab]
            ],
            [/smart-tv.+(samsung)/i],
            [Gb, [Xb, Nb]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Fb, /^/, "SmartTV"],
              [Gb, qb],
              [Xb, Nb]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Gb, Ib],
              [Xb, Nb]
            ],
            [/(apple) ?tv/i],
            [Gb, [Fb, Pb + " TV"],
              [Xb, Nb]
            ],
            [/crkey/i],
            [
              [Fb, Kb + "cast"],
              [Gb, Mb],
              [Xb, Nb]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Fb, [Gb, zb],
              [Xb, Nb]
            ],
            [/(shield \w+ tv)/i],
            [Fb, [Gb, Bb],
              [Xb, Nb]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Fb, [Gb, ub],
              [Xb, Nb]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Fb, [Gb, cb],
              [Xb, Nb]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Fb, [Gb, yb],
              [Xb, Nb]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Gb, Fb, [Xb, Nb]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Gb, bL],
              [Fb, bL],
              [Xb, Nb]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Fb, [Xb, Nb]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Xb, Nb]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Gb, Fb, [Xb, ib]],
            [/droid.+; (shield)( bui|\))/i],
            [Fb, [Gb, Bb],
              [Xb, ib]
            ],
            [/(playstation \w+)/i],
            [Fb, [Gb, cb],
              [Xb, ib]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Fb, [Gb, Eb],
              [Xb, ib]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Fb, [Gb, qb],
              [Xb, sb]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Gb, Fb, [Xb, sb]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Fb, [Gb, Cb],
              [Xb, sb]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Fb, [Gb, Pb],
              [Xb, sb]
            ],
            [/(opwwe\d{3})/i],
            [Fb, [Gb, hb],
              [Xb, sb]
            ],
            [/(moto 360)/i],
            [Fb, [Gb, Ob],
              [Xb, sb]
            ],
            [/(smartwatch 3)/i],
            [Fb, [Gb, cb],
              [Xb, sb]
            ],
            [/(g watch r)/i],
            [Fb, [Gb, Ib],
              [Xb, sb]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Fb, [Gb, Wb],
              [Xb, sb]
            ],
            [/droid.+; (glass) \d/i],
            [Fb, [Gb, Mb],
              [Xb, sb]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Gb, Fb, [Xb, sb]],
            [/; (quest( \d| pro)?)/i],
            [Fb, [Gb, Db],
              [Xb, sb]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Gb, [Xb, xb]],
            [/(aeobc)\b/i],
            [Fb, [Gb, zb],
              [Xb, xb]
            ],
            [/(homepod).+mac os/i],
            [Fb, [Gb, Pb],
              [Xb, xb]
            ],
            [/windows iot/i],
            [
              [Xb, xb]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Fb, [Xb, ab]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Fb, [Xb, lb]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Xb, lb]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Xb, ab]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Fb, [Gb, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Tb, [wb, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [wb, Tb],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Tb, [wb, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [wb, Tb],
            [/ladybird\//i],
            [
              [wb, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Tb, wb]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [wb, Tb],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [wb, [Tb, QL, YL]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Tb, QL, YL],
              [wb, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Tb, /_/g, "."],
              [wb, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [wb, Zb],
              [Tb, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Tb, wb],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [wb, /(.+)/, "$1 Touch"], Tb
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [wb, Tb],
            [/\(bb(10);/i],
            [Tb, [wb, Jb]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Tb, [wb, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Tb, [wb, pb + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Tb, [wb, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Tb, [wb, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Tb, [wb, Kb + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [wb, Ub], Tb
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [wb, Tb],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [wb, "Solaris"], Tb
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [wb, Tb]
          ]
        },
        HL = function(bb, Lb) {
          if (typeof bb === fb && (Lb = bb, bb = Hb), !(this instanceof HL)) return new HL(bb, Lb).getResult();
          var Qb = typeof Vb !== rb && Vb.navigator ? Vb.navigator : Hb,
            Yb = bb || (Qb && Qb.userAgent ? Qb.userAgent : ""),
            ib = Qb && Qb.userAgentData ? Qb.userAgentData : Hb,
            Nb = Lb ? function(bb, Lb) {
              var Qb = {};
              for (var Yb in bb) Lb[Yb] && Lb[Yb].length % 2 === 0 ? Qb[Yb] = Lb[Yb].concat(bb[Yb]) : Qb[Yb] = bb[Yb];
              return Qb
            }(VL, Lb) : VL,
            sb = Qb && Qb.userAgent == Yb;
          return this.getBrowser = function() {
            var bb, Lb = {};
            return Lb[wb] = Hb, Lb[Tb] = Hb, LL.call(Lb, Yb, Nb.browser), Lb[Ab] = typeof(bb = Lb[Tb]) === mb ? bb.replace(/[^\d\.]/g, "").split(".")[0] : Hb, sb && Qb && Qb.brave && typeof Qb.brave.isBrave == Sb && (Lb[wb] = "Brave"), Lb
          }, this.getCPU = function() {
            var bb = {};
            return bb[kb] = Hb, LL.call(bb, Yb, Nb.cpu), bb
          }, this.getDevice = function() {
            var bb = {};
            return bb[Gb] = Hb, bb[Fb] = Hb, bb[Xb] = Hb, LL.call(bb, Yb, Nb.device), sb && !bb[Xb] && ib && ib.mobile && (bb[Xb] = ab), sb && "Macintosh" == bb[Fb] && Qb && typeof Qb.standalone !== rb && Qb.maxTouchPoints && Qb.maxTouchPoints > 2 && (bb[Fb] = "iPad", bb[Xb] = lb), bb
          }, this.MG = function() {
            var bb = {};
            return bb[wb] = Hb, bb[Tb] = Hb, LL.call(bb, Yb, Nb.engine), bb
          }, this.getOS = function() {
            var bb = {};
            return bb[wb] = Hb, bb[Tb] = Hb, LL.call(bb, Yb, Nb.os), sb && !bb[wb] && ib && ib.platform && "Unknown" != ib.platform && (bb[wb] = ib.platform.replace(/chrome os/i, Ub).replace(/macos/i, Zb)), bb
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.MG(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Yb
          }, this.setUA = function(bb) {
            return Yb = typeof bb === mb && bb.length > 500 ? bL(bb, 500) : bb, this
          }, this.setUA(Yb), this
        };
      HL.VERSION = "1.0.41", HL.BROWSER = vb([wb, Tb, Ab]), HL.CPU = vb([kb]), HL.DEVICE = vb([Fb, Gb, Xb, ib, ab, Nb, lb, sb, xb]), HL.ENGINE = HL.OS = vb([wb, Tb]), typeof Lb !== rb ? (bb.exports && (Lb = bb.exports = HL), Lb.UAParser = HL) : Qb.amdO ? (Yb = function() {
        return HL
      }.call(Lb, Qb, Lb, bb)) === Hb || (bb.exports = Yb) : typeof Vb !== rb && (Vb.UAParser = HL);
      var SL = typeof Vb !== rb && (Vb.jQuery || Vb.Zepto);
      if (SL && !SL.ua) {
        var rL = new HL;
        SL.ua = rL.getResult(), SL.ua.get = function() {
          return rL.getUA()
        }, SL.ua.set = function(bb) {
          rL.setUA(bb);
          var Lb = rL.getResult();
          for (var Qb in Lb) SL.ua[Qb] = Lb[Qb]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);