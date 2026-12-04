export const id = 41;
export const ids = [41];
export const modules = {
  8481: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BaseExtension: () => FI,
      BaseInstrumentation: () => cI,
      BaseTransport: () => vs,
      CSPInstrumentation: () => es,
      ConsoleInstrumentation: () => qI,
      ConsoleTransport: () => sA,
      EVENT_CLICK: () => Vc,
      EVENT_NAVIGATION: () => tc,
      EVENT_ROUTE_CHANGE: () => Dc,
      EVENT_SESSION_EXTEND: () => Mc,
      EVENT_SESSION_RESUME: () => fc,
      EVENT_SESSION_START: () => pc,
      EVENT_VIEW_CHANGED: () => Rc,
      ErrorsInstrumentation: () => TI,
      FetchTransport: () => pA,
      InternalLoggerLevel: () => nc,
      LogLevel: () => VI,
      MAX_SESSION_PERSISTENCE_TIME: () => bF,
      NavigationInstrumentation: () => Us,
      Observable: () => SI,
      PerformanceInstrumentation: () => jK,
      PersistentSessionsManager: () => yc,
      SESSION_EXPIRATION_TIME: () => AF,
      SESSION_INACTIVITY_TIME: () => uF,
      STORAGE_KEY: () => sF,
      SessionInstrumentation: () => KI,
      TransportItemType: () => FA,
      UserActionInstrumentation: () => Ms,
      UserActionState: () => Ys,
      VERSION: () => II,
      ViewInstrumentation: () => XI,
      VolatileSessionsManager: () => lc,
      WebVitalsInstrumentation: () => PK,
      allLogLevels: () => RI,
      browserMeta: () => ws,
      buildStackFrame: () => sI,
      captureMetas: () => lA,
      createInternalLogger: () => LA,
      createPromiseBuffer: () => YA,
      createSession: () => gs,
      deepEqual: () => Sc,
      defaultEventDomain: () => KF,
      defaultExceptionType: () => eI,
      defaultGlobalObjectKey: () => CA,
      defaultInternalLoggerLevel: () => jc,
      defaultLogLevel: () => tI,
      faro: () => zF,
      genShortID: () => Jc,
      getCurrentTimestamp: () => Yc,
      getDataFromSafariExtensions: () => kI,
      getIgnoreUrls: () => NF,
      getInternalFaroFromGlobalObject: () => kF,
      getStackFramesFromError: () => YI,
      getTransportBody: () => KA,
      getUrlFromResource: () => EF,
      getWebInstrumentations: () => hs,
      globalObject: () => rF,
      initializeFaro: () => vA,
      internalGlobalObjectKey: () => GF,
      isArray: () => xF,
      isBoolean: () => eF,
      isDomError: () => HF,
      isDomException: () => OF,
      isElement: () => hF,
      isElementDefined: () => UF,
      dG: () => jF,
      isError: () => yF,
      isErrorDefined: () => XF,
      isErrorEvent: () => lF,
      isEvent: () => dF,
      isEventDefined: () => TF,
      isFunction: () => CF,
      isInstanceOf: () => VF,
      isInt: () => MF,
      isInternalFaroOnGlobalObject: () => YF,
      isMap: () => nF,
      isMapDefined: () => mF,
      isNull: () => RF,
      isNumber: () => fF,
      isObject: () => LF,
      isPrimitive: () => PF,
      isRegExp: () => aF,
      isString: () => pF,
      isSymbol: () => DF,
      isSyntheticEvent: () => ZF,
      isThenable: () => qF,
      isToString: () => SF,
      isTypeof: () => JF,
      isUndefined: () => tF,
      makeCoreConfig: () => qA,
      noop: () => mc,
      osMeta: () => Es,
      parseStacktrace: () => zI,
      sdkMeta: () => Ws,
      setInternalFaroOnGlobalObject: () => QF,
      transportItemTypeToBodyKey: () => cA,
      unknownString: () => dI,
      userActionDataAttribute: () => NK,
      userActionTimeoutDataAttribute: () => wK
    });
    const KF = "browser",
      sF = "com.grafana.faro.session",
      AF = 144e5,
      uF = 9e5,
      iF = 1e3,
      bF = uF,
      oF = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: bF
      };
    const rF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof IF.g ? IF.g : "undefined" !== typeof self ? self : void 0;
    const GF = "_faroInternal";

    function kF() {
      return rF[GF]
    }

    function QF(FF) {
      FF.config.isolate ? FF.internalLogger.debug("Skipping registering internal Faro instance on global object") : (FF.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(rF, GF, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: FF
      }))
    }

    function YF() {
      return GF in rF
    }
    let zF = {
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

    function BF(FF, cF, IF, KF, sF, AF, uF) {
      return cF.debug("Initializing Faro"), zF = {
          api: AF,
          config: IF,
          instrumentations: uF,
          internalLogger: cF,
          metas: KF,
          pause: sF.pause,
          transports: sF,
          unpatchedConsole: FF,
          unpause: sF.unpause
        }, QF(zF),
        function(FF) {
          if (FF.config.preventGlobalExposure) FF.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (FF.internalLogger.debug(`Registering public faro reference in the global scope using "${FF.config.globalObjectKey}" key`), FF.config.globalObjectKey in rF) return void FF.internalLogger.warn(`Skipping global registration due to key "${FF.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(rF, FF.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: FF
            })
          }
        }(zF), zF
    }

    function JF(FF, cF) {
      return typeof FF === cF
    }

    function SF(FF, cF) {
      return Object.prototype.toString.call(FF) === `[object ${cF}]`
    }

    function VF(FF, cF) {
      try {
        return FF instanceof cF
      } catch (IF) {
        return !1
      }
    }
    const tF = FF => JF(FF, "undefined"),
      RF = FF => JF(FF, "null"),
      pF = FF => JF(FF, "string"),
      fF = FF => JF(FF, "number") && !isNaN(FF) || JF(FF, "bigint"),
      MF = FF => fF(FF) && Number.isInteger(FF),
      eF = FF => JF(FF, "boolean"),
      DF = FF => JF(FF, "symbol"),
      LF = FF => !RF(FF) && JF(FF, "object"),
      CF = FF => JF(FF, "function"),
      xF = FF => SF(FF, "Array"),
      aF = FF => SF(FF, "RegExp"),
      qF = FF => CF(null === FF || void 0 === FF ? void 0 : FF.then),
      PF = FF => !LF(FF) && !CF(FF),
      TF = "undefined" !== typeof Event,
      dF = FF => TF && VF(FF, Event),
      XF = "undefined" !== typeof Error,
      yF = FF => XF && VF(FF, Error),
      lF = FF => SF(FF, "ErrorEvent"),
      HF = FF => SF(FF, "DOMError"),
      OF = FF => SF(FF, "DOMException"),
      UF = "undefined" !== typeof Element,
      hF = FF => UF && VF(FF, Element),
      mF = "undefined" !== typeof Map,
      nF = FF => mF && VF(FF, Map),
      ZF = FF => LF(FF) && "nativeEvent" in FF && "preventDefault" in FF && "stopPropagation" in FF;

    function jF(FF) {
      return null == FF || (xF(FF) || pF(FF) ? 0 === FF.length : !!LF(FF) && 0 === Object.keys(FF).length)
    }

    function NF() {
      return zF.transports.transports.flatMap((FF => FF.getIgnoreUrls()))
    }

    function wF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return NF().some((cF => FF && null != FF.match(cF)))
    }

    function EF(FF) {
      return pF(FF) ? FF : FF instanceof URL ? FF.href : !jF(FF) && CF(null === FF || void 0 === FF ? void 0 : FF.toString) ? FF.toString() : void 0
    }
    const gF = "sessionStorage",
      WF = "localStorage";

    function vF(FF) {
      try {
        let cF;
        cF = window[FF];
        const IF = "__faro_storage_test__";
        return cF.setItem(IF, IF), cF.removeItem(IF), !0
      } catch (IF) {
        var cF;
        return null === (cF = zF.internalLogger) || void 0 === cF || cF.info(`Web storage of type ${FF} is not available. Reason: ${IF}`), !1
      }
    }

    function Fc(FF, cF) {
      return Ac(cF) ? window[cF].getItem(FF) : null
    }

    function cc(FF, cF, IF) {
      if (Ac(IF)) try {
        window[IF].setItem(FF, cF)
      } catch (KF) {}
    }

    function Ic(FF, cF) {
      Ac(cF) && window[cF].removeItem(FF)
    }
    const Kc = vF(WF),
      sc = vF(gF);

    function Ac(FF) {
      return FF === WF ? Kc : FF === gF && sc
    }

    function uc(FF) {
      return uc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, uc(FF)
    }

    function ic(FF) {
      var cF = function(FF, cF) {
        if ("object" != uc(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != uc(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == uc(cF) ? cF : cF + ""
    }

    function bc(FF, cF, IF) {
      return (cF = ic(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function oc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function rc(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? oc(Object(IF), !0).forEach((function(cF) {
          bc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : oc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Gc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zF;
      var cF, IF, KF;
      const sF = FF.config.sessionTracking,
        AF = null !== (cF = null !== (IF = null === sF || void 0 === sF || null === (KF = sF.sampler) || void 0 === KF ? void 0 : KF.call(sF, {
          metas: FF.metas.value
        })) && void 0 !== IF ? IF : null === sF || void 0 === sF ? void 0 : sF.samplingRate) && void 0 !== cF ? cF : 1,
        uF = "number" === typeof AF ? function(FF) {
          return Math.min(1, Math.max(0, FF))
        }(AF) : 0;
      if (!(uF > 0)) return !1;
      if (1 === uF) return !0;
      try {
        const FF = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === FF || void 0 === FF ? void 0 : FF.getRandomValues)) {
          const cF = new Uint32Array(1);
          return FF.getRandomValues(cF), cF[0] / Math.pow(2, 32) < uF
        }
      } catch (iF) {}
      return Math.random() < uF
    }

    function kc() {
      return Date.now()
    }

    function Qc() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Yc() {
      return (new Date).toISOString()
    }

    function zc(FF) {
      return new Date(FF).toISOString()
    }
    const Bc = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Jc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const cF = new Uint32Array(FF),
        IF = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === IF || void 0 === IF ? void 0 : IF.getRandomValues) IF.getRandomValues(cF);
      else
        for (let sF = 0; sF < FF; sF++) cF[sF] = Math.floor(4294967296 * Math.random());
      let KF = "";
      for (let sF = 0; sF < FF; sF++) KF += Bc[cF[sF] % 59];
      return KF
    }

    function Sc(FF, cF) {
      if (FF === cF) return !0;
      if (JF(FF, "number") && isNaN(FF)) return JF(cF, "number") && isNaN(cF);
      const IF = xF(FF),
        KF = xF(cF);
      if (IF !== KF) return !1;
      if (IF && KF) {
        const IF = FF.length;
        if (IF !== cF.length) return !1;
        for (let KF = IF; 0 !== KF--;)
          if (!Sc(FF[KF], cF[KF])) return !1;
        return !0
      }
      const sF = LF(FF),
        AF = LF(cF);
      if (sF !== AF) return !1;
      if (FF && cF && sF && AF) {
        const IF = Object.keys(FF),
          KF = Object.keys(cF);
        if (IF.length !== KF.length) return !1;
        for (let FF of IF)
          if (!KF.includes(FF)) return !1;
        for (let sF of IF)
          if (!Sc(FF[sF], cF[sF])) return !1;
        return !0
      }
      return !1
    }
    const Vc = "click",
      tc = "navigation",
      Rc = "view_changed",
      pc = "session_start",
      fc = "session_resume",
      Mc = "session_extend",
      ec = "service_name_override",
      Dc = "route_change";

    function Lc() {
      let {
        sessionId: FF,
        started: cF,
        lastActivity: IF,
        isSampled: KF = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, sF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF;
      var AF;
      const uF = kc(),
        iF = null === (AF = sF.config) || void 0 === AF || null === (AF = AF.sessionTracking) || void 0 === AF ? void 0 : AF.generateSessionId;
      return null == FF && (FF = "function" === typeof iF ? iF() : Jc()), {
        sessionId: FF,
        lastActivity: null !== IF && void 0 !== IF ? IF : uF,
        started: null !== cF && void 0 !== cF ? cF : uF,
        isSampled: KF
      }
    }

    function Cc(FF) {
      if (null == FF) return !1;
      const cF = kc();
      return cF - FF.started < 144e5 && cF - FF.lastActivity < uF
    }

    function xc(FF) {
      let {
        fetchUserSession: cF,
        storeUserSession: IF,
        adoptSession: KF,
        updateInterval: sF = 0
      } = FF, iF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF, bF = 0;
      return function() {
        let {
          forceSessionExtend: FF = !1,
          refreshActivity: oF = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var rF, GF;
        if (!cF || !IF) return;
        const kF = kc();
        if (!FF && kF < bF && bF - kF <= sF) return;
        const QF = iF.config.sessionTracking,
          YF = null === QF || void 0 === QF ? void 0 : QF.persistent;
        if (YF && !Kc || !YF && !sc) return;
        const zF = cF();
        if (bF = Math.min(kF + sF, (null !== (rF = null === zF || void 0 === zF ? void 0 : zF.started) && void 0 !== rF ? rF : kF) + AF, (null !== (GF = null === zF || void 0 === zF ? void 0 : zF.lastActivity) && void 0 !== GF ? GF : kF) + uF), !1 === FF && Cc(zF)) {
          var BF;
          oF && IF(rc(rc({}, zF), {}, {
            lastActivity: kF
          }));
          const FF = null === (BF = iF.metas.value.session) || void 0 === BF ? void 0 : BF.id;
          null != KF && null != zF.sessionMeta && zF.sessionId !== FF && KF(zF.sessionMeta)
        } else {
          var JF, SF, VF;
          let FF = qc(Lc({
            isSampled: Gc(iF)
          }, iF), zF, iF);
          bF = kF + sF, IF(FF), null === (JF = iF.api) || void 0 === JF || JF.setSession(FF.sessionMeta), null === QF || void 0 === QF || null === (SF = QF.onSessionChange) || void 0 === SF || SF.call(QF, null !== (VF = null === zF || void 0 === zF ? void 0 : zF.sessionMeta) && void 0 !== VF ? VF : null, FF.sessionMeta)
        }
      }
    }

    function ac(FF) {
      let cF, {
          fetchUserSession: IF,
          storeUserSession: KF,
          updateInterval: sF = 0
        } = FF,
        AF = 0;
      return FF => {
        const uF = kc();
        if (FF === cF && uF < AF && AF - uF <= sF) return;
        cF = FF, AF = uF + sF;
        const iF = IF();
        (null === iF || void 0 === iF ? void 0 : iF.sessionId) === FF && Cc(iF) && KF(rc(rc({}, iF), {}, {
          lastActivity: uF
        }))
      }
    }

    function qc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zF;
      var KF, sF, AF, uF, iF, bF;
      const oF = rc(rc({}, FF), {}, {
          sessionMeta: {
            id: FF.sessionId,
            attributes: Tc(rc(rc(rc({}, null === (KF = IF.config.sessionTracking) || void 0 === KF || null === (KF = KF.session) || void 0 === KF ? void 0 : KF.attributes), null !== (sF = null === (AF = IF.metas.value.session) || void 0 === AF ? void 0 : AF.attributes) && void 0 !== sF ? sF : {}), {}, {
              isSampled: FF.isSampled.toString()
            }))
          }
        }),
        rF = null !== (uF = null === (iF = IF.metas.value.session) || void 0 === iF ? void 0 : iF.overrides) && void 0 !== uF ? uF : null === cF || void 0 === cF || null === (bF = cF.sessionMeta) || void 0 === bF ? void 0 : bF.overrides;
      jF(rF) || (oF.sessionMeta.overrides = rF);
      const GF = null === cF || void 0 === cF ? void 0 : cF.sessionId;
      return null != GF && (oF.sessionMeta.attributes.previousSession = GF), oF
    }

    function Pc(FF) {
      let {
        fetchUserSession: cF,
        storeUserSession: IF
      } = FF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF, sF = !1;
      return function(FF) {
        if (sF) return;
        const AF = FF.session,
          uF = cF();
        let iF = null === AF || void 0 === AF ? void 0 : AF.id;
        const bF = null === AF || void 0 === AF ? void 0 : AF.attributes,
          oF = null === AF || void 0 === AF ? void 0 : AF.overrides,
          rF = null === uF || void 0 === uF ? void 0 : uF.sessionMeta,
          GF = null === rF || void 0 === rF ? void 0 : rF.overrides,
          kF = !!oF && !Sc(oF, GF),
          QF = !!bF && !Sc(bF, null === rF || void 0 === rF ? void 0 : rF.attributes);
        if (AF && iF !== (null === uF || void 0 === uF ? void 0 : uF.sessionId) || QF || kF) {
          var YF, zF;
          const FF = null != uF && iF === uF.sessionId,
            cF = qc(FF ? uF : Lc({
              sessionId: iF,
              isSampled: Gc(KF)
            }, KF), uF, KF),
            AF = null === uF || void 0 === uF || null === (YF = uF.sessionMeta) || void 0 === YF || null === (YF = YF.attributes) || void 0 === YF ? void 0 : YF.previousSession;
          FF && null != AF && AF !== cF.sessionId && (cF.sessionMeta.attributes.previousSession = AF), (null === (zF = cF.sessionMeta.attributes) || void 0 === zF ? void 0 : zF.previousSession) === cF.sessionId && delete cF.sessionMeta.attributes.previousSession, IF(cF),
            function(FF, cF) {
              let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var sF, AF, uF;
              if (!cF) return;
              const iF = IF.serviceName,
                bF = null !== (sF = null !== (AF = KF.serviceName) && void 0 !== AF ? AF : null === (uF = FF.metas.value.app) || void 0 === uF ? void 0 : uF.name) && void 0 !== sF ? sF : "";
              iF && iF !== bF && FF.api.pushEvent(ec, {
                serviceName: iF,
                previousServiceName: bF
              })
            }(KF, kF, oF, GF), sF = !0;
          try {
            KF.api.setSession(cF.sessionMeta)
          } finally {
            sF = !1
          }
        }
      }
    }

    function Tc(FF) {
      const cF = {};
      for (const IF of Object.keys(FF)) {
        const KF = FF[IF];
        void 0 !== KF && (cF[IF] = KF)
      }
      return cF
    }

    function dc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== FF && void 0 !== FF ? FF : {}, function() {
        const FF = new WeakSet;
        return function(cF, IF) {
          if (LF(IF) && null !== IF) {
            if (FF.has(IF)) return null;
            FF.add(IF)
          }
          return IF
        }
      }())
    }

    function Xc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const cF = {};
      for (const [IF, KF] of Object.entries(FF)) cF[IF] = LF(KF) && null !== KF ? dc(KF) : String(KF);
      return cF
    }
    var yc = class FF {
      constructor() {
        var cF = this;
        let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zF;
        this.context = IF, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = FF => {
          this.adopting = !0;
          try {
            var cF;
            null === (cF = this.context.api) || void 0 === cF || cF.setSession(FF)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return cF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = ac({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: iF
        }), this.updateUserSession = xc({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: iF
        }, IF), this.init()
      }
      static removeUserSession() {
        Ic(sF, FF.storageTypeLocal)
      }
      static storeUserSession(cF) {
        cc(sF, dc(cF), FF.storageTypeLocal)
      }
      static fetchUserSession() {
        const cF = Fc(sF, FF.storageTypeLocal);
        return cF ? JSON.parse(cF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const cF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            cF && this.recordActivity(cF)
          }
        })), this.context.metas.addListener(Pc({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    yc.storageTypeLocal = WF;
    var lc = class FF {
      constructor() {
        var cF = this;
        let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zF;
        this.context = IF, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return cF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = ac({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: iF
        }), this.updateUserSession = xc({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: iF
        }, IF), this.init()
      }
      static removeUserSession() {
        Ic(sF, FF.storageTypeSession)
      }
      static storeUserSession(cF) {
        cc(sF, dc(cF), FF.storageTypeSession)
      }
      static fetchUserSession() {
        const cF = Fc(sF, FF.storageTypeSession);
        return cF ? JSON.parse(cF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const cF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            cF && this.recordActivity(cF)
          }
        })), this.context.metas.addListener(Pc({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    lc.storageTypeSession = gF;
    const Hc = new WeakMap;

    function Oc(FF) {
      let cF = Hc.get(FF);
      if (!cF) {
        let IF = [],
          KF = [];
        cF = {
          addSessionUpdateListener: FF => {
            IF.push(FF)
          },
          removeSessionUpdateListener: FF => {
            IF = IF.filter((cF => cF !== FF))
          },
          notifySessionUpdate: FF => {
            IF.forEach((cF => cF(FF)))
          },
          shouldCapture: () => KF.every((FF => FF())),
          addCaptureFilter: FF => {
            KF.push(FF)
          },
          removeCaptureFilter: FF => {
            KF = KF.filter((cF => cF !== FF))
          }
        }, Hc.set(FF, cF)
      }
      return cF
    }
    var Uc = class {
      constructor(FF, cF, IF) {
        this.metas = FF, this.transports = cF, this.onActivate = IF, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = FF => {
          var cF, IF, KF;
          const sF = this.pending;
          var AF, uF;
          if ("overrides" === FF.type) return void(this.pending = {
            reset: null !== (AF = null === sF || void 0 === sF ? void 0 : sF.reset) && void 0 !== AF && AF,
            inheritOverrides: null === (uF = null === sF || void 0 === sF ? void 0 : sF.inheritOverrides) || void 0 === uF || uF,
            session: rc(rc({}, null === sF || void 0 === sF ? void 0 : sF.session), {}, {
              overrides: rc(rc({}, null === sF || void 0 === sF ? void 0 : sF.session.overrides), FF.overrides)
            })
          });
          const iF = FF.session,
            bF = jF(iF) || null != iF && "id" in iF && !iF.id,
            oF = null !== (cF = null === iF || void 0 === iF ? void 0 : iF.overrides) && void 0 !== cF ? cF : null === sF || void 0 === sF ? void 0 : sF.session.overrides;
          this.pending = {
            reset: bF || !(null === iF || void 0 === iF ? void 0 : iF.id) && null !== (IF = null === sF || void 0 === sF ? void 0 : sF.reset) && void 0 !== IF && IF,
            inheritOverrides: !(!FF.overrides && void 0 !== (null === iF || void 0 === iF ? void 0 : iF.overrides)) && (null === (KF = null === sF || void 0 === sF ? void 0 : sF.inheritOverrides) || void 0 === KF || KF),
            session: {
              id: null === iF || void 0 === iF ? void 0 : iF.id,
              attributes: (null === iF || void 0 === iF ? void 0 : iF.attributes) && rc({}, iF.attributes),
              overrides: FF.overrides ? rc(rc({}, null === sF || void 0 === sF ? void 0 : sF.session.overrides), FF.overrides) : oF && rc({}, oF)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var FF, cF;
        this.waiting = !0, Oc(this.metas).addSessionUpdateListener(this.recordUpdate), Oc(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (FF = (cF = this.metas).addCaptureListener) || void 0 === FF || FF.call(cF, this.activate), this.activate()
      }
      destroy() {
        var FF, cF;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Oc(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (FF = (cF = this.metas).removeCaptureListener) || void 0 === FF || FF.call(cF, this.activate), Oc(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function hc(FF) {
      return (null === FF || void 0 === FF ? void 0 : FF.persistent) ? yc : lc
    }

    function mc() {}
    let nc = function(FF) {
      return FF[FF.OFF = 0] = "OFF", FF[FF.ERROR = 1] = "ERROR", FF[FF.WARN = 2] = "WARN", FF[FF.INFO = 3] = "INFO", FF[FF.VERBOSE = 4] = "VERBOSE", FF
    }({});
    const Zc = {
        debug: mc,
        error: mc,
        info: mc,
        prefix: "Faro",
        warn: mc
      },
      jc = 1;

    function Nc(FF) {
      return Nc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Nc(FF)
    }

    function wc(FF) {
      var cF = function(FF, cF) {
        if ("object" != Nc(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != Nc(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == Nc(cF) ? cF : cF + ""
    }

    function Ec(FF, cF, IF) {
      return (cF = wc(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function gc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function Wc(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? gc(Object(IF), !0).forEach((function(cF) {
          Ec(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : gc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }
    const vc = Wc({}, console);
    var FI = class {
        constructor() {
          this.unpatchedConsole = vc, this.internalLogger = Zc, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.internalLogger.debug(`${this.name}\n`, ...cF)
        }
        logInfo() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.internalLogger.info(`${this.name}\n`, ...cF)
        }
        logWarn() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.internalLogger.warn(`${this.name}\n`, ...cF)
        }
        logError() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.internalLogger.error(`${this.name}\n`, ...cF)
        }
      },
      cI = class extends FI {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const II = "2.12.1";
    var KI = class extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = II, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(FF) {
        var cF;
        const IF = FF.session;
        if (IF && IF.id !== (null === (cF = this.notifiedSession) || void 0 === cF ? void 0 : cF.id)) {
          var KF;
          if (this.isAdoptingSession()) return void(this.notifiedSession = IF);
          if (this.notifiedSession && this.notifiedSession.id === (null === (KF = IF.attributes) || void 0 === KF ? void 0 : KF.previousSession)) return this.api.pushEvent(Mc, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = IF);
          this.notifiedSession = IF, this.api.pushEvent(pc, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(FF, cF, IF) {
        const KF = null === IF || void 0 === IF ? void 0 : IF.session;
        let sF, AF, uF = FF.fetchUserSession();
        if (cF.persistent && cF.maxSessionPersistenceTime && uF) {
          const FF = kc();
          uF.lastActivity < FF - cF.maxSessionPersistenceTime && (yc.removeUserSession(), uF = null)
        }
        const iF = Cc(uF);
        if ((null === IF || void 0 === IF ? void 0 : IF.reset) || !iF || (null === KF || void 0 === KF ? void 0 : KF.id) && KF.id !== (null === uF || void 0 === uF ? void 0 : uF.sessionId)) {
          var bF, oF, rF, GF, kF, QF;
          AF = Lc({
            sessionId: (null === IF || void 0 === IF ? void 0 : IF.reset) ? void 0 : null !== (bF = null === KF || void 0 === KF ? void 0 : KF.id) && void 0 !== bF ? bF : null === (oF = cF.session) || void 0 === oF ? void 0 : oF.id,
            isSampled: Gc(this)
          }, this);
          const FF = AF.sessionId,
            YF = IF && iF ? null === uF || void 0 === uF || null === (rF = uF.sessionMeta) || void 0 === rF ? void 0 : rF.overrides : void 0,
            zF = YF ? rc(rc({}, null === (GF = cF.session) || void 0 === GF ? void 0 : GF.overrides), YF) : null === (kF = cF.session) || void 0 === kF ? void 0 : kF.overrides;
          AF.sessionMeta = rc({
            id: FF,
            attributes: rc({
              isSampled: AF.isSampled.toString()
            }, null === (QF = cF.session) || void 0 === QF ? void 0 : QF.attributes)
          }, zF ? {
            overrides: zF
          } : {}), sF = pc
        } else {
          var YF, zF;
          const FF = null === uF || void 0 === uF ? void 0 : uF.sessionId;
          AF = Lc({
            sessionId: FF,
            isSampled: uF.isSampled || !1,
            started: null === uF || void 0 === uF ? void 0 : uF.started
          }, this);
          const IF = null === uF || void 0 === uF ? void 0 : uF.sessionMeta,
            KF = rc(rc({}, null === (YF = cF.session) || void 0 === YF ? void 0 : YF.overrides), null === IF || void 0 === IF ? void 0 : IF.overrides);
          AF.sessionMeta = rc(rc({}, cF.session), {}, {
            id: FF,
            attributes: rc(rc(rc({}, null === (zF = cF.session) || void 0 === zF ? void 0 : zF.attributes), null === IF || void 0 === IF ? void 0 : IF.attributes), {}, {
              isSampled: AF.isSampled.toString()
            }),
            overrides: KF
          }), sF = fc
        }
        var BF;
        if (KF && (AF.sessionMeta = rc(rc({}, AF.sessionMeta), {}, {
            attributes: rc(rc(rc({}, null === (BF = AF.sessionMeta) || void 0 === BF ? void 0 : BF.attributes), KF.attributes), {}, {
              isSampled: AF.isSampled.toString()
            })
          }), KF.overrides)) {
          const FF = (null === IF || void 0 === IF ? void 0 : IF.inheritOverrides) ? rc(rc({}, AF.sessionMeta.overrides), KF.overrides) : KF.overrides;
          Object.keys(FF).length > 0 ? AF.sessionMeta.overrides = FF : delete AF.sessionMeta.overrides
        }
        return {
          initialSession: AF,
          lifecycleType: sF
        }
      }
      registerBeforeSendHook(FF) {
        var cF;
        this.beforeSendHook = cF => {
          var IF, KF;
          const sF = null === (IF = cF.meta.session) || void 0 === IF ? void 0 : IF.id;
          sF && !this.transports.isPaused() && FF(sF);
          const AF = null === (KF = cF.meta.session) || void 0 === KF ? void 0 : KF.attributes;
          if (AF && "true" === (null === AF || void 0 === AF ? void 0 : AF.isSampled)) {
            var uF;
            let FF = JSON.parse(JSON.stringify(cF));
            const IF = null === (uF = FF.meta.session) || void 0 === uF ? void 0 : uF.attributes;
            var iF;
            if (null === IF || void 0 === IF || delete IF.isSampled, 0 === Object.keys(null !== IF && void 0 !== IF ? IF : {}).length) null === (iF = FF.meta.session) || void 0 === iF || delete iF.attributes;
            return FF
          }
          return null
        }, null === (cF = this.transports) || void 0 === cF || cF.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var FF;
        this.logDebug("init session instrumentation");
        const cF = document.prerendering;
        var IF;
        if ((null === (FF = this.config.sessionTracking) || void 0 === FF ? void 0 : FF.enabled) && (cF || this.prerenderSession)) return null !== (IF = this.prerenderSession) && void 0 !== IF || (this.prerenderSession = new Uc(this.metas, this.transports, (FF => {
          this.prerenderSession = void 0, this.initializeSession(FF)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(FF) {
        const cF = this.config.sessionTracking;
        if (null === cF || void 0 === cF ? void 0 : cF.enabled) {
          var IF, KF;
          const sF = hc(cF),
            AF = new sF(this);
          this.isAdoptingSession = AF.isAdopting, this.registerBeforeSendHook(AF.recordActivity);
          const {
            initialSession: uF,
            lifecycleType: iF
          } = this.createInitialSession(sF, cF, FF);
          sF.storeUserSession(uF);
          const bF = uF.sessionMeta;
          this.notifiedSession = bF, this.api.setSession(bF), this.captureListener = () => {
            this.transports.isPaused() || AF.updateSession({
              refreshActivity: !1
            })
          }, null === (IF = (KF = this.metas).addCaptureListener) || void 0 === IF || IF.call(KF, this.captureListener), iF === pc && this.api.pushEvent(pc, {}, void 0, {
            skipDedupe: !0
          }), iF === fc && this.api.pushEvent(fc, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var FF, cF, IF;
        (null === (FF = this.prerenderSession) || void 0 === FF || FF.destroy(), this.captureListener) && (null === (cF = (IF = this.metas).removeCaptureListener) || void 0 === cF || cF.call(IF, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function sI(FF, cF, IF, KF) {
      const sF = {
        filename: FF || document.location.href,
        function: cF || "?"
      };
      return void 0 !== IF && (sF.lineno = IF), void 0 !== KF && (sF.colno = KF), sF
    }
    const AI = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      uI = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      iI = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      bI = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      oI = "safari-extension",
      rI = "safari-web-extension",
      GI = /Minified React error #\d+;/i;

    function kI(FF, cF) {
      const IF = null === FF || void 0 === FF ? void 0 : FF.includes(oI),
        KF = !IF && (null === FF || void 0 === FF ? void 0 : FF.includes("safari-web-extension"));
      return IF || KF ? [(null === FF || void 0 === FF ? void 0 : FF.includes("@")) ? FF.split("@")[0] : FF, IF ? `${oI}:${cF}` : `${rI}:${cF}`] : [FF, cF]
    }
    const QI = 1024;

    function YI(FF) {
      let cF = [];
      FF.stacktrace ? cF = FF.stacktrace.split("\n").filter(((FF, cF) => cF % 2 === 0)) : FF.stack && (cF = FF.stack.split("\n"));
      const IF = cF.reduce(((cF, IF, KF) => {
        if (IF.length > QI) return cF;
        let sF, AF, uF, iF, bF;
        if (sF = AI.exec(IF)) {
          if (AF = sF[1], uF = sF[2], iF = sF[3], bF = sF[4], null === uF || void 0 === uF ? void 0 : uF.startsWith("eval")) {
            const FF = uI.exec(uF);
            FF && (uF = FF[1], iF = FF[2], bF = FF[3])
          }
          uF = (null === uF || void 0 === uF ? void 0 : uF.startsWith("address at ")) ? uF.substring(11) : uF, [AF, uF] = kI(AF, uF)
        } else if (sF = iI.exec(IF)) {
          if (AF = sF[1], uF = sF[3], iF = sF[4], bF = sF[5], uF && uF.includes(" > eval")) {
            const FF = bI.exec(uF);
            FF && (AF = AF || "eval", uF = FF[1], iF = FF[2])
          } else 0 === KF && !bF && fF(FF.columnNumber) && (bF = String(FF.columnNumber + 1));
          [AF, uF] = kI(AF, uF)
        }
        return (uF || AF) && cF.push(sI(uF, AF, iF ? Number(iF) : void 0, bF ? Number(bF) : void 0)), cF
      }), []);
      return GI.test(FF.message) ? IF.slice(1) : IF
    }

    function zI(FF) {
      return {
        frames: YI(FF)
      }
    }
    const BI = "http-request-start",
      JI = "http-request-end";
    var SI = class FF {
      constructor() {
        this.subscribers = []
      }
      subscribe(FF) {
        return this.subscribers.push(FF), {
          unsubscribe: () => this.unsubscribe(FF)
        }
      }
      unsubscribe(FF) {
        this.subscribers = this.subscribers.filter((cF => cF !== FF))
      }
      notify(FF) {
        this.subscribers.forEach((cF => cF(FF)))
      }
      first() {
        const cF = new FF,
          IF = FF => {
            cF.notify(FF), KF.unsubscribe()
          },
          KF = this.subscribe(IF),
          sF = cF.unsubscribe.bind(cF);
        return this.withUnsubscribeOverride(cF, sF, IF)
      }
      takeWhile(cF) {
        const IF = new FF,
          KF = FF => {
            cF(FF) ? IF.notify(FF) : IF.unsubscribe(KF)
          };
        this.subscribe(KF);
        const sF = IF.unsubscribe.bind(IF);
        return this.withUnsubscribeOverride(IF, sF, KF)
      }
      filter(cF) {
        const IF = new FF,
          KF = FF => {
            cF(FF) && IF.notify(FF)
          };
        this.subscribe(KF);
        const sF = IF.unsubscribe.bind(IF);
        return this.withUnsubscribeOverride(IF, sF, KF)
      }
      merge() {
        const cF = new FF,
          IF = [];
        for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
        sF.forEach((FF => {
          const KF = FF.subscribe((FF => {
            cF.notify(FF)
          }));
          IF.push(KF)
        }));
        const uF = cF.unsubscribeAll.bind(cF);
        return cF.unsubscribe = () => {
          IF.forEach((FF => FF.unsubscribe())), uF()
        }, cF
      }
      withUnsubscribeOverride(FF, cF, IF) {
        return FF.unsubscribe = FF => {
          cF(FF), this.unsubscribe(IF)
        }, FF
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let VI = function(FF) {
      return FF.TRACE = "trace", FF.DEBUG = "debug", FF.INFO = "info", FF.LOG = "log", FF.WARN = "warn", FF.ERROR = "error", FF
    }({});
    const tI = "log",
      RI = ["trace", "debug", "info", "log", "warn", "error"];
    let pI, fI = !1;
    const MI = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      eI = "Error",
      DI = FF => FF.map((FF => LF(FF) ? dc(FF) : String(FF))).join(" ");

    function LI(FF) {
      let cF, IF, KF, sF, AF = [];
      if (lF(FF) && FF.error) cF = FF.error.message, IF = FF.error.name, AF = YI(FF.error);
      else if ((KF = HF(FF)) || OF(FF)) {
        const {
          name: sF,
          message: AF
        } = FF;
        IF = null !== sF && void 0 !== sF ? sF : KF ? "DOMError" : "DOMException", cF = AF ? `${IF}: ${AF}` : IF
      } else yF(FF) ? (IF = FF.name, cF = FF.message, AF = YI(FF)) : (LF(FF) || (sF = dF(FF))) && (IF = sF ? FF.constructor.name : void 0, cF = `Non-Error exception captured with keys: ${Object.keys(FF)}`);
      return [cF, IF, AF]
    }

    function CI(FF) {
      const [cF, IF, KF, sF, AF] = FF;
      let uF, iF, bF = [];
      const oF = pF(cF),
        rF = sI(IF, "?", KF, sF);
      return AF || !oF ? ([uF, iF, bF] = LI(null !== AF && void 0 !== AF ? AF : cF), 0 === bF.length && (bF = [rF])) : oF && ([uF, iF] = function(FF) {
        var cF, IF;
        const KF = FF.match(MI),
          sF = null !== (cF = null === KF || void 0 === KF ? void 0 : KF[1]) && void 0 !== cF ? cF : eI;
        return [null !== (IF = null === KF || void 0 === KF ? void 0 : KF[2]) && void 0 !== IF ? IF : FF, sF]
      }(cF), bF = [rF]), {
        value: uF,
        type: iF,
        stackFrames: bF
      }
    }

    function xI(FF, cF) {
      return yF(FF[0]) ? CI(FF) : {
        value: cF(FF)
      }
    }
    const aI = FF => FF.map((FF => {
      try {
        return String(FF)
      } catch (cF) {
        return ""
      }
    })).join(" ");
    var qI = class FF extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = II, this.errorSerializer = aI
      }
      initialize() {
        var cF, IF;
        const KF = this.config.consoleInstrumentation,
          sF = (null === KF || void 0 === KF ? void 0 : KF.serializeErrors) || !!(null === KF || void 0 === KF ? void 0 : KF.errorSerializer);
        this.errorSerializer = sF ? null !== (cF = null === KF || void 0 === KF ? void 0 : KF.errorSerializer) && void 0 !== cF ? cF : DI : aI;
        const AF = null !== (IF = null === KF || void 0 === KF ? void 0 : KF.disabledLevels) && void 0 !== IF ? IF : FF.defaultDisabledLevels,
          uF = function(FF) {
            if (pI || (pI = new SI), !fI) {
              const cF = null !== FF && void 0 !== FF ? FF : vc;
              RI.forEach((FF => {
                console[FF] = function() {
                  for (var IF, KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
                  pI.notify({
                    type: "console",
                    level: FF,
                    args: sF
                  }), null === (IF = cF[FF]) || void 0 === IF || IF.apply(console, sF)
                }
              })), fI = !0
            }
            return pI
          }(this.unpatchedConsole);
        this.subscription = uF.subscribe((cF => {
          let {
            level: IF,
            args: sF
          } = cF;
          if (!AF.includes(IF)) try {
            if (IF !== VI.ERROR || (null === KF || void 0 === KF ? void 0 : KF.consoleErrorAsLog))
              if (IF === VI.ERROR && (null === KF || void 0 === KF ? void 0 : KF.consoleErrorAsLog)) {
                const {
                  value: cF,
                  type: KF,
                  stackFrames: AF
                } = xI(sF, this.errorSerializer);
                this.api.pushLog(cF ? [FF.consoleErrorPrefix + cF] : sF, {
                  level: IF,
                  context: {
                    value: null !== cF && void 0 !== cF ? cF : "",
                    type: null !== KF && void 0 !== KF ? KF : "",
                    stackFrames: (null === AF || void 0 === AF ? void 0 : AF.length) ? DI(AF) : ""
                  }
                })
              } else this.api.pushLog(sF, {
                level: IF
              });
            else {
              const {
                value: cF,
                type: IF,
                stackFrames: KF
              } = xI(sF, this.errorSerializer);
              if (cF && !IF && !KF) return void this.api.pushError(new Error(FF.consoleErrorPrefix + cF));
              this.api.pushError(new Error(FF.consoleErrorPrefix + cF), {
                type: IF,
                stackFrames: KF
              })
            }
          } catch (uF) {
            this.logError(uF)
          }
        }))
      }
      destroy() {
        var FF;
        null === (FF = this.subscription) || void 0 === FF || FF.unsubscribe(), this.subscription = void 0
      }
    };
    qI.defaultDisabledLevels = [VI.DEBUG, VI.TRACE, VI.LOG], qI.consoleErrorPrefix = "console.error: ";
    const PI = [];
    var TI = class extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = II
      }
      initialize() {
        this.logDebug("Initializing"),
          function(FF) {
            const cF = window.onerror;
            window.onerror = function() {
              for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
              try {
                const {
                  value: cF,
                  type: IF,
                  stackFrames: sF
                } = CI(KF), AF = KF[4];
                if (cF) {
                  const KF = {
                    type: IF,
                    stackFrames: sF
                  };
                  null != AF && (KF.originalError = AF), FF.pushError(new Error(cF), KF)
                }
              } finally {
                null === cF || void 0 === cF || cF.apply(window, KF)
              }
            }
          }(this.api),
          function(FF) {
            const cF = cF => {
              var IF;
              let KF, sF, AF = cF;
              if (AF.reason) AF = cF.reason;
              else if (null === (IF = cF.detail) || void 0 === IF ? void 0 : IF.reason) {
                var uF;
                AF = null === (uF = cF.detail) || void 0 === uF ? void 0 : uF.reason
              }
              let iF = [];
              PF(AF) ? (KF = `Non-Error promise rejection captured with value: ${String(AF)}`, sF = "UnhandledRejection") : [KF, sF, iF] = LI(AF), KF && FF.pushError(new Error(KF), {
                type: sF,
                stackFrames: iF
              })
            };
            window.addEventListener("unhandledrejection", cF), PI.push(cF)
          }(this.api)
      }
    };
    const dI = "unknown";
    var XI = class extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = II, this.waitingForActivation = !1, this.sendViewChangedEvent = FF => {
          var cF;
          if (this.waitingForActivation || document.prerendering) return;
          const IF = FF.view;
          if (IF && IF.name !== (null === (cF = this.notifiedView) || void 0 === cF ? void 0 : cF.name)) {
            var KF, sF, AF;
            const FF = null !== (KF = null === (sF = this.notifiedView) || void 0 === sF ? void 0 : sF.name) && void 0 !== KF ? KF : dI;
            this.notifiedView = IF, this.api.pushEvent(Rc, {
              fromView: FF,
              toView: null !== (AF = IF.name) && void 0 !== AF ? AF : dI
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
    class yI {
      t;
      o = 0;
      i = [];
      l(FF) {
        if (FF.hadRecentInput) return;
        const cF = this.i[0],
          IF = this.i.at(-1);
        this.o && cF && IF && FF.startTime - IF.startTime < 1e3 && FF.startTime - cF.startTime < 5e3 ? (this.o += FF.value, this.i.push(FF)) : (this.o = FF.value, this.i = [FF]), this.t?.(FF)
      }
    }
    const lI = () => {
        const FF = performance.getEntriesByType("navigation")[0];
        if (FF && FF.responseStart > 0 && FF.responseStart < performance.now()) return FF
      },
      HI = FF => {
        if ("loading" === document.readyState) return "loading";
        const cF = lI();
        if (cF) {
          if (FF < cF.domInteractive) return "loading";
          if (0 === cF.domContentLoadedEventStart || FF < cF.domContentLoadedEventStart) return "dom-interactive";
          if (0 === cF.domComplete || FF < cF.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      OI = FF => {
        const cF = FF.nodeName;
        return 1 === FF.nodeType ? cF.toLowerCase() : cF.toUpperCase().replace(/^#/, "")
      },
      UI = FF => {
        let cF = "";
        try {
          for (; 9 !== FF?.nodeType;) {
            const IF = FF,
              KF = IF.id ? "#" + IF.id : [OI(IF), ...Array.from(IF.classList ?? []).sort()].join(".");
            if (cF.length + KF.length > 99) return cF || KF;
            if (cF = cF ? KF + ">" + cF : KF, IF.id) break;
            FF = IF.parentNode
          }
        } catch {}
        return cF
      },
      hI = new WeakMap;

    function mI(FF, cF) {
      let IF = hI.get(cF);
      return IF || (IF = new WeakMap, hI.set(cF, IF)), IF.get(FF) || IF.set(FF, new cF), IF.get(FF)
    }
    let nI = -1;
    const ZI = () => nI,
      jI = FF => {
        addEventListener("pageshow", (cF => {
          cF.persisted && (nI = cF.timeStamp, FF(cF))
        }), !0)
      },
      NI = (FF, cF, IF, KF) => {
        let sF, AF;
        return uF => {
          cF.value >= 0 && (uF || KF) && (AF = cF.value - (sF ?? 0), (AF || void 0 === sF) && (sF = cF.value, cF.delta = AF, cF.rating = ((FF, cF) => FF > cF[1] ? "poor" : FF > cF[0] ? "needs-improvement" : "good")(cF.value, IF), FF(cF)))
        }
      },
      wI = FF => {
        requestAnimationFrame((() => requestAnimationFrame((() => FF()))))
      },
      EI = () => lI()?.activationStart ?? 0;
    let gI = -1;
    const WI = new Set,
      vI = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      FK = FF => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === FF.type)
            for (const FF of WI) FF();
          isFinite(gI) || (gI = "visibilitychange" === FF.type ? FF.timeStamp : 0, removeEventListener("prerenderingchange", FK, !0))
        }
      },
      cK = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (gI = 1 / 0), gI < 0) {
          const FF = EI(),
            cF = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((cF => "hidden" === cF.name && cF.startTime >= FF))?.startTime;
          gI = cF ?? vI(), addEventListener("visibilitychange", FK, !0), addEventListener("prerenderingchange", FK, !0), jI((() => {
            setTimeout((() => {
              gI = vI()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return gI
          },
          onHidden(FF) {
            WI.add(FF)
          }
        }
      },
      IK = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = arguments.length > 4 ? arguments[4] : void 0,
          AF = arguments.length > 5 ? arguments[5] : void 0,
          uF = arguments.length > 6 ? arguments[6] : void 0;
        const iF = lI(),
          bF = iF?.navigationId || 0;
        let oF = "navigate";
        return IF ? oF = IF : ZI() >= 0 ? oF = "back-forward-cache" : iF && (document.prerendering || EI() > 0 ? oF = "prerender" : document.wasDiscarded ? oF = "restore" : iF.type && (oF = iF.type.replace(/_/g, "-"))), {
          name: FF,
          value: cF,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: oF,
          navigationId: KF || bF,
          navigationInteractionId: sF,
          navigationURL: AF || iF?.name,
          navigationStartTime: uF || 0
        }
      },
      KK = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const KF = FF.filter((FF => PerformanceObserver.supportedEntryTypes.includes(FF)));
          if (KF.length > 0) {
            const FF = new PerformanceObserver((FF => {
              queueMicrotask((() => {
                const IF = FF.getEntries();
                KF.length > 1 && IF.sort(((FF, cF) => FF.startTime + FF.duration - (cF.startTime + cF.duration))), cF(IF)
              }))
            }));
            for (const cF of KF) FF.observe({
              type: cF,
              buffered: !0,
              ...IF
            });
            return FF
          }
        } catch {}
      },
      sK = FF => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && FF && FF.reportSoftNavs,
      AK = (FF, cF) => {
        if (FF.set(cF.navigationId, cF), FF.size > 2) {
          const cF = FF.keys().next().value;
          void 0 !== cF && FF.delete(cF)
        }
      },
      uK = FF => {
        let cF = !1;
        return () => {
          cF || (FF(), cF = !0)
        }
      };
    class iK {
      u
    }
    const bK = FF => {
        document.prerendering ? addEventListener("prerenderingchange", FF, !0) : FF()
      },
      oK = [1800, 3e3],
      rK = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = sK(cF);
        bK((() => {
          const KF = mI(cF, iK),
            sF = cK();
          let AF, uF = IK("FCP");
          const iF = KK(["paint"], (FF => {
            for (const cF of FF) "first-contentful-paint" === cF.name && (iF.disconnect(), cF.startTime < sF.firstHiddenTime && (uF.value = Math.max(cF.startTime - EI(), 0), uF.entries.push(cF), uF.navigationId = cF.navigationId || uF.navigationId, AF(!0)))
          }));
          iF && (AF = NI(FF, uF, oK, cF.reportAllChanges), jI((IF => {
            uF = IK("FCP", -1, "back-forward-cache", uF.navigationId, uF.navigationInteractionId, uF.navigationURL, ZI()), AF = NI(FF, uF, oK, cF.reportAllChanges), wI((() => {
              uF.value = performance.now() - IF.timeStamp, AF(!0)
            }))
          }))), IF && KK(["soft-navigation"], (IF => {
            IF.forEach((IF => {
              KF.u && IF.navigationId && AK(KF.u, IF);
              const sF = Math.max((IF.presentationTime || IF.paintTime || 0) - IF.startTime, 0);
              uF = IK("FCP", sF, "soft-navigation", IF.navigationId, IF.interactionId, IF.name, IF.startTime), AF = NI(FF, uF, oK, cF.reportAllChanges), AF(!0)
            }))
          }), cF)
        }))
      },
      GK = [.1, .25],
      kK = FF => FF.find((FF => 1 === FF.node?.nodeType)) || FF[0];
    let QK = 0,
      YK = 1 / 0,
      zK = 0;
    const BK = FF => {
      for (const cF of FF) cF.interactionId && (YK = Math.min(YK, cF.interactionId), zK = Math.max(zK, cF.interactionId), QK = zK ? (zK - YK) / 7 + 1 : 0)
    };
    let JK;
    const SK = () => JK ? QK : performance.interactionCount ?? 0;
    class VK {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return SK() - this.h
      }
      D() {
        this.h = SK(), this.v.length = 0, this.p.clear()
      }
      S(FF) {
        const cF = this.T(),
          IF = Math.min(this.v.length - 1, Math.floor(cF / 50));
        return !cF || -1 !== IF || "soft-navigation" !== FF && "back-forward-cache" !== FF ? this.v[IF] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(FF) {
        if (this.m?.(FF), !FF.interactionId) return;
        const cF = this.v.at(-1);
        let IF = this.p.get(FF.interactionId);
        if (IF || this.v.length < 10 || FF.duration > cF.k) {
          if (IF ? FF.duration > IF.k ? (IF.entries = [FF], IF.k = FF.duration) : FF.duration === IF.k && FF.startTime === IF.entries[0].startTime && IF.entries.push(FF) : (IF = {
              id: FF.interactionId,
              entries: [FF],
              k: FF.duration
            }, this.p.set(IF.id, IF), this.v.push(IF)), this.v.sort(((FF, cF) => cF.k - FF.k)), this.v.length > 10) {
            const FF = this.v.splice(10);
            for (const cF of FF) this.p.delete(cF.id)
          }
          this.M?.(IF)
        }
      }
    }
    const tK = FF => {
        const cF = "requestIdleCallback" in globalThis ? 1e3 : 0,
          IF = globalThis.requestIdleCallback || setTimeout,
          KF = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) FF();
        else {
          const sF = uK(FF);
          let AF = -1;
          const uF = () => {
            KF(AF), sF()
          };
          addEventListener("visibilitychange", uF, {
            once: !0,
            capture: !0
          }), AF = IF((() => {
            removeEventListener("visibilitychange", uF, {
              capture: !0
            }), sF()
          }), {
            timeout: cF
          })
        }
      },
      RK = [200, 500],
      pK = function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = mI(cF = Object.assign({}, cF), VK);
        let KF = [],
          sF = [],
          AF = 0;
        const uF = new WeakMap,
          iF = new WeakMap;
        let bF = !1;
        const oF = () => {
            bF || (bF = !0, tK(rF))
          },
          rF = () => {
            const FF = new Set(IF.v.map((FF => uF.get(FF.entries[0])))),
              cF = sF.length - 10;
            sF = sF.filter(((IF, KF) => KF >= cF || FF.has(IF)));
            const iF = new Set;
            for (const IF of sF) {
              const FF = GF(IF.startTime, IF.processingEnd);
              for (const cF of FF) iF.add(cF)
            }
            const oF = KF.length - 10;
            KF = KF.filter(((FF, cF) => iF.has(FF) || cF >= oF && FF.startTime > AF)), bF = !1
          };
        IF.m = FF => {
          const IF = FF.startTime + FF.duration;
          let KF;
          AF = Math.max(AF, FF.processingEnd);
          for (let AF = sF.length - 1; AF >= 0; AF--) {
            const uF = sF[AF];
            if (Math.abs(IF - uF.renderTime) <= 8) {
              KF = uF, KF.startTime = Math.min(FF.startTime, KF.startTime), KF.processingStart = Math.min(FF.processingStart, KF.processingStart), KF.processingEnd = Math.max(FF.processingEnd, KF.processingEnd), cF.includeProcessedEventEntries && KF.entries.push(FF);
              break
            }
          }
          KF || (KF = {
            startTime: FF.startTime,
            processingStart: FF.processingStart,
            processingEnd: FF.processingEnd,
            renderTime: IF,
            entries: cF.includeProcessedEventEntries ? [FF] : []
          }, sF.push(KF)), FF.interactionId && uF.set(FF, KF), oF()
        }, IF.M = FF => {
          if (!iF.get(FF)) {
            const IF = FF.entries.find((FF => FF.target))?.target;
            if (IF) {
              const KF = cF.generateTarget?.(IF) ?? UI(IF);
              iF.set(FF, KF)
            } else {
              const cF = FF.entries.find((FF => FF.targetSelector))?.targetSelector;
              cF && iF.set(FF, cF)
            }
          }
        };
        const GF = (FF, cF) => {
          const IF = [];
          for (const sF of KF)
            if (!(sF.startTime + sF.duration < FF)) {
              if (sF.startTime > cF) break;
              IF.push(sF)
            } return IF
        };
        KK(["long-animation-frame"], (FF => {
            KF = KF.concat(FF), oF()
          }), cF),
          function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const IF = cK();
            bK((() => {
              "interactionCount" in performance || JK || (JK = KK(["event"], BK, {
                durationThreshold: 0
              }));
              let KF, sF = IK("INP");
              const AF = mI(cF, VK),
                uF = (IF, uF, iF, bF, oF) => {
                  AF.D(), sF = IK("INP", -1, IF, uF, iF, bF, oF), KF = NI(FF, sF, RK, cF.reportAllChanges)
                },
                iF = () => {
                  const FF = AF.S(sF.navigationType);
                  FF && FF.k !== sF.value && (sF.value = FF.k, sF.entries = FF.entries, KF())
                },
                bF = FF => {
                  iF(), KF(!0), uF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                },
                oF = function(FF) {
                  let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  tK((() => {
                    for (const cF of FF) "soft-navigation" !== cF.entryType ? AF.l(cF) : bF(cF);
                    iF(), cF && KF(!0)
                  }))
                },
                rF = ["event", "first-input"];
              sK(cF) && rF.push("soft-navigation");
              const GF = KK(rF, oF, {
                ...cF,
                durationThreshold: cF.durationThreshold ?? 40
              });
              KF = NI(FF, sF, RK, cF.reportAllChanges), GF && (IF.onHidden((() => {
                oF(GF.takeRecords(), !0)
              })), jI((() => {
                uF("back-forward-cache", sF.navigationId, sF.navigationInteractionId, sF.navigationURL, ZI())
              })))
            }))
          }((cF => {
            FF((FF => {
              if (0 === FF.entries.length) {
                const cF = FF.navigationStartTime || 0,
                  IF = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: FF.value,
                    loadState: HI(cF)
                  };
                return Object.assign(FF, {
                  attribution: IF
                })
              }
              const cF = FF.entries[0],
                KF = uF.get(cF),
                sF = Math.max(KF.processingStart, cF.startTime),
                AF = Math.max(cF.startTime + cF.duration, sF),
                bF = Math.min(KF.processingEnd, AF),
                oF = KF.entries.sort(((FF, cF) => FF.processingStart - cF.processingStart)),
                rF = GF(cF.startTime, bF),
                kF = IF.p.get(cF.interactionId),
                QF = {
                  interactionTarget: iF.get(kF),
                  interactionType: cF.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: cF.startTime,
                  nextPaintTime: AF,
                  processedEventEntries: oF,
                  longAnimationFrameEntries: rF,
                  inputDelay: sF - cF.startTime,
                  processingDuration: bF - sF,
                  presentationDelay: AF - bF,
                  loadState: HI(cF.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (FF => {
                const cF = FF.interactionTime,
                  IF = FF.nextPaintTime;
                if (!FF.longAnimationFrameEntries?.length || !cF || !IF) return;
                const KF = FF.inputDelay,
                  sF = FF.processingDuration;
                let AF, uF, iF = 0,
                  bF = 0,
                  oF = 0,
                  rF = 0;
                for (const QF of FF.longAnimationFrameEntries) {
                  bF = bF + QF.startTime + QF.duration - QF.styleAndLayoutStart;
                  for (const FF of QF.scripts) {
                    const IF = FF.startTime + FF.duration;
                    if (IF < cF) continue;
                    const oF = IF - Math.max(cF, FF.startTime),
                      GF = FF.duration ? oF / FF.duration * FF.forcedStyleAndLayoutDuration : 0;
                    iF += oF - GF, bF += GF, oF > rF && (uF = FF.startTime < cF + KF ? "input-delay" : FF.startTime >= cF + KF + sF ? "presentation-delay" : "processing-duration", AF = FF, rF = oF)
                  }
                }
                const GF = FF.longAnimationFrameEntries.at(-1),
                  kF = GF ? GF.startTime + GF.duration : 0;
                kF >= cF + KF + sF && (oF = IF - kF), AF && uF && (FF.longestScript = {
                  entry: AF,
                  subpart: uF,
                  intersectingDuration: rF
                }), FF.totalScriptDuration = iF, FF.totalStyleAndLayoutDuration = bF, FF.totalPaintDuration = oF, FF.totalUnattributedDuration = IF - cF - iF - bF - oF
              })(QF), Object.assign(FF, {
                attribution: QF
              })
            })(cF))
          }), cF)
      };
    class fK {
      m;
      u;
      l(FF) {
        this.m?.(FF)
      }
    }
    const MK = [2500, 4e3];
    let eK = 50;
    const DK = [];
    KK(["resource"], (FF => {
      for (const cF of FF) DK.push(cF), DK.length > eK && DK.shift()
    }));
    const LK = [800, 1800],
      CK = FF => {
        document.prerendering ? bK((() => CK(FF))) : "complete" !== document.readyState ? addEventListener("load", (() => CK(FF)), !0) : setTimeout(FF)
      },
      xK = "load_state",
      aK = "time_to_first_byte";
    var qK = class {
        constructor(FF, cF) {
          this.corePushMeasurement = FF, this.webVitalConfig = cF
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var FF;
          ! function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const IF = mI(cF = Object.assign({}, cF), yI),
              KF = new WeakMap;
            IF.t = FF => {
                if (FF?.sources?.length) {
                  const IF = kK(FF.sources),
                    sF = IF?.node;
                  if (sF) {
                    const FF = cF.generateTarget?.(sF) ?? UI(sF);
                    KF.set(IF, FF)
                  }
                }
              },
              function(FF) {
                let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const IF = cK();
                rK(uK((() => {
                  let KF, sF = IK("CLS", 0);
                  const AF = mI(cF, yI),
                    uF = (IF, uF, iF, bF, oF) => {
                      sF = IK("CLS", 0, IF, uF, iF, bF, oF), AF.o = 0, KF = NI(FF, sF, GK, cF.reportAllChanges)
                    },
                    iF = function() {
                      let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      AF.o > sF.value && (sF.value = AF.o, sF.entries = AF.i), KF(FF)
                    },
                    bF = FF => {
                      iF(!0), uF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                    },
                    oF = FF => {
                      for (const cF of FF) "soft-navigation" !== cF.entryType ? AF.l(cF) : bF(cF);
                      iF()
                    },
                    rF = ["layout-shift"];
                  sK(cF) && rF.push("soft-navigation");
                  const GF = KK(rF, oF);
                  GF && (KF = NI(FF, sF, GK, cF.reportAllChanges), IF.onHidden((() => {
                    oF(GF.takeRecords()), KF(!0)
                  })), jI((() => {
                    uF("back-forward-cache", sF.navigationId, sF.navigationInteractionId, sF.navigationURL, ZI()), wI(KF)
                  })), setTimeout(KF))
                })))
              }((cF => {
                FF((FF => {
                  let cF = {};
                  if (FF.entries.length) {
                    const IF = FF.entries.reduce(((FF, cF) => FF.value > cF.value ? FF : cF));
                    if (IF?.sources?.length) {
                      const FF = kK(IF.sources);
                      FF && (cF = {
                        largestShiftTarget: KF.get(FF),
                        largestShiftTime: IF.startTime,
                        largestShiftValue: IF.value,
                        largestShiftSource: FF,
                        largestShiftEntry: IF,
                        loadState: HI(IF.startTime)
                      })
                    }
                  }
                  return Object.assign(FF, {
                    attribution: cF
                  })
                })(cF))
              }), cF)
          }((FF => {
            const {
              loadState: cF,
              largestShiftValue: IF,
              largestShiftTime: KF,
              largestShiftTarget: sF
            } = FF.attribution, AF = this.buildInitialValues(FF);
            this.addIfPresent(AF, "largest_shift_value", IF), this.addIfPresent(AF, "largest_shift_time", KF);
            const uF = this.buildInitialContext(FF);
            this.addIfPresent(uF, xK, cF), this.addIfPresent(uF, "largest_shift_target", sF), this.pushMeasurement(AF, uF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureFCP() {
          var FF;
          ! function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const IF = mI(cF = Object.assign({}, cF), iK);
            sK(cF) && (IF.u = new Map), rK((cF => {
              FF((FF => {
                let cF = {
                  timeToFirstByte: 0,
                  firstByteToFCP: FF.value,
                  loadState: HI(ZI())
                };
                if ("soft-navigation" !== FF.navigationType) {
                  if (FF.entries.length) {
                    const IF = lI(),
                      KF = FF.entries.at(-1);
                    if (IF) {
                      const sF = IF.responseStart,
                        AF = IF.activationStart || 0,
                        uF = Math.max(0, sF - AF);
                      cF = {
                        timeToFirstByte: uF,
                        firstByteToFCP: FF.value - uF,
                        loadState: HI(FF.entries[0].startTime),
                        navigationEntry: IF,
                        fcpEntry: KF
                      }
                    }
                  }
                } else {
                  const KF = IF.u?.get(FF.navigationId);
                  KF && (cF = {
                    timeToFirstByte: 0,
                    firstByteToFCP: FF.value,
                    loadState: "complete",
                    navigationEntry: KF
                  })
                }
                return Object.assign(FF, {
                  attribution: cF
                })
              })(cF))
            }), cF)
          }((FF => {
            const {
              firstByteToFCP: cF,
              timeToFirstByte: IF,
              loadState: KF
            } = FF.attribution, sF = this.buildInitialValues(FF);
            this.addIfPresent(sF, "first_byte_to_fcp", cF), this.addIfPresent(sF, aK, IF);
            const AF = this.buildInitialContext(FF);
            this.addIfPresent(AF, xK, KF), this.pushMeasurement(sF, AF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureINP() {
          var FF;
          pK((FF => {
            var cF;
            const {
              interactionTime: IF,
              presentationDelay: KF,
              inputDelay: sF,
              processingDuration: AF,
              nextPaintTime: uF,
              loadState: iF,
              interactionTarget: bF,
              interactionType: oF,
              totalScriptDuration: rF,
              totalStyleAndLayoutDuration: GF,
              totalPaintDuration: kF,
              totalUnattributedDuration: QF,
              longestScript: YF
            } = FF.attribution, zF = this.buildInitialValues(FF);
            this.addIfPresent(zF, "interaction_time", IF), this.addIfPresent(zF, "presentation_delay", KF), this.addIfPresent(zF, "input_delay", sF), this.addIfPresent(zF, "processing_duration", AF), this.addIfPresent(zF, "next_paint_time", uF), this.addNumberIfDefined(zF, "total_script_duration", rF), this.addNumberIfDefined(zF, "total_style_and_layout_duration", GF), this.addNumberIfDefined(zF, "total_paint_duration", kF), this.addNumberIfDefined(zF, "total_unattributed_duration", QF), this.addNumberIfDefined(zF, "longest_script_intersecting_duration", null === YF || void 0 === YF ? void 0 : YF.intersectingDuration);
            const BF = this.buildInitialContext(FF);
            this.addIfPresent(BF, xK, iF), this.addIfPresent(BF, "interaction_target", bF), this.addIfPresent(BF, "interaction_type", oF), this.addIfPresent(BF, "longest_script_subpart", null === YF || void 0 === YF ? void 0 : YF.subpart), this.addIfPresent(BF, "longest_script_invoker_type", null === YF || void 0 === YF ? void 0 : YF.entry.invokerType), (null === (cF = this.webVitalConfig) || void 0 === cF ? void 0 : cF.trackAttributionSources) && (this.addIfPresent(BF, "longest_script_invoker", null === YF || void 0 === YF ? void 0 : YF.entry.invoker), this.addIfPresent(BF, "longest_script_source_url", null === YF || void 0 === YF ? void 0 : YF.entry.sourceURL), this.addIfPresent(BF, "longest_script_source_function_name", null === YF || void 0 === YF ? void 0 : YF.entry.sourceFunctionName), this.addIfPresent(BF, "longest_script_source_char_position", void 0 !== (null === YF || void 0 === YF ? void 0 : YF.entry.sourceCharPosition) ? String(YF.entry.sourceCharPosition) : void 0)), this.pushMeasurement(zF, BF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureLCP() {
          var FF;
          ! function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (cF = Object.assign({}, cF)).resourceBufferSize && (eK = cF.resourceBufferSize);
            const IF = mI(cF, fK),
              KF = new WeakMap;
            sK(cF) && (IF.u = new Map), IF.m = FF => {
                const IF = FF.element;
                if (IF) {
                  const sF = cF.generateTarget?.(IF) ?? UI(IF);
                  KF.set(FF, sF)
                } else FF.id && KF.set(FF, `#${FF.id}`)
              },
              function(FF) {
                let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  IF = !1;
                const KF = sK(cF);
                bK((() => {
                  let sF, AF = cK(),
                    uF = IK("LCP");
                  const iF = mI(cF, fK),
                    bF = (KF, iF, bF, oF, rF) => {
                      uF = IK("LCP", -1, KF, iF, bF, oF, rF), sF = NI(FF, uF, MK, cF.reportAllChanges), IF = !1, "soft-navigation" === KF && (AF = cK(!0))
                    },
                    oF = FF => {
                      iF.u && FF.navigationId && AK(iF.u, FF), IF || sF(!0), bF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime);
                      const cF = FF.getLargestInteractionContentfulPaint?.();
                      cF && rF([cF])
                    },
                    rF = FF => {
                      cF.reportAllChanges || KF || (FF = FF.slice(-1));
                      for (const cF of FF) {
                        if (!cF) continue;
                        if ("soft-navigation" === cF.entryType) {
                          oF(cF);
                          continue
                        }
                        let FF = 0,
                          IF = [],
                          KF = cF.startTime;
                        if ("largest-contentful-paint" === cF.entryType) FF = Math.max(cF.startTime - EI(), 0), iF.l(cF), IF = [cF];
                        else if ("interaction-contentful-paint" === cF.entryType) {
                          const sF = cF;
                          if (!uF.navigationId) continue;
                          if ("interactionId" in sF && sF.interactionId != uF.navigationInteractionId) continue;
                          KF = sF.largestContentfulPaint?.renderTime || 0, FF = Math.max(KF - cF.startTime, 0), sF.largestContentfulPaint && (iF.l(sF.largestContentfulPaint), IF = [sF.largestContentfulPaint])
                        }
                        KF < AF.firstHiddenTime && (uF.value = FF, uF.entries = IF, sF())
                      }
                    },
                    GF = ["largest-contentful-paint"];
                  KF && GF.push("interaction-contentful-paint", "soft-navigation");
                  const kF = KK(GF, rF);
                  if (kF) {
                    sF = NI(FF, uF, MK, cF.reportAllChanges);
                    const AF = ["keydown", "click", "visibilitychange"],
                      iF = FF => {
                        if (FF.isTrusted && !IF) {
                          const FF = uF.id;
                          tK((() => {
                            if (!IF) {
                              if (!KF) {
                                kF.disconnect();
                                for (const FF of AF) removeEventListener(FF, iF, {
                                  capture: !0
                                })
                              }
                              FF === uF.id && (IF = !0, sF(!0))
                            }
                          }))
                        }
                      };
                    for (const FF of AF) addEventListener(FF, iF, {
                      capture: !0
                    });
                    jI((KF => {
                      bF("back-forward-cache", uF.navigationId, uF.navigationInteractionId, uF.navigationURL, ZI()), sF = NI(FF, uF, MK, cF.reportAllChanges), wI((() => {
                        uF.value = performance.now() - KF.timeStamp, IF = !0, sF(!0)
                      }))
                    }))
                  }
                }))
              }((cF => {
                FF((FF => {
                  let cF = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: FF.value
                  };
                  if (FF.entries.length) {
                    const sF = FF.entries.at(-1),
                      AF = FF => FF.name === sF.url && (FF.requestStart || FF.startTime) <= sF.startTime,
                      uF = sF.url && (DK.findLast(AF) || performance.getEntriesByType("resource").findLast(AF));
                    let iF;
                    cF.target = KF.get(sF), cF.lcpEntry = sF, sF.url && (cF.url = sF.url), uF && (cF.lcpResourceEntry = uF);
                    let bF = 0,
                      oF = 0;
                    if ("soft-navigation" !== FF.navigationType ? (iF = lI(), bF = iF?.activationStart ?? 0, oF = iF?.responseStart ?? 0) : (bF = FF.navigationStartTime || 0, iF = IF.u?.get(FF.navigationId)), iF) {
                      const IF = Math.max(0, oF - bF),
                        KF = Math.max(IF, uF ? (uF.requestStart || uF.startTime) - bF : 0),
                        sF = Math.min(FF.value, Math.max(KF, uF ? uF.responseEnd - bF : 0));
                      cF = {
                        ...cF,
                        timeToFirstByte: IF,
                        resourceLoadDelay: KF - IF,
                        resourceLoadDuration: sF - KF,
                        elementRenderDelay: FF.value - sF,
                        navigationEntry: iF
                      }
                    }
                  }
                  return Object.assign(FF, {
                    attribution: cF
                  })
                })(cF))
              }), cF)
          }((FF => {
            var cF;
            const {
              elementRenderDelay: IF,
              resourceLoadDelay: KF,
              resourceLoadDuration: sF,
              timeToFirstByte: AF,
              target: uF,
              url: iF,
              lcpResourceEntry: bF
            } = FF.attribution, oF = this.buildInitialValues(FF);
            this.addIfPresent(oF, "element_render_delay", IF), this.addIfPresent(oF, "resource_load_delay", KF), this.addIfPresent(oF, "resource_load_duration", sF), this.addIfPresent(oF, aK, AF);
            const rF = this.buildInitialContext(FF);
            this.addIfPresent(rF, "element", uF), (null === (cF = this.webVitalConfig) || void 0 === cF ? void 0 : cF.trackAttributionSources) && (this.addIfPresent(rF, "resource_url", iF), this.addIfPresent(rF, "resource_delivery_type", null === bF || void 0 === bF ? void 0 : bF.deliveryType), this.addIfPresent(rF, "resource_initiator_type", null === bF || void 0 === bF ? void 0 : bF.initiatorType)), this.pushMeasurement(oF, rF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureTTFB() {
          var FF;
          ! function(FF) {
            ! function(FF) {
              let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const IF = sK(cF);
              let KF = IK("TTFB"),
                sF = NI(FF, KF, LK, cF.reportAllChanges);
              CK((() => {
                const AF = lI();
                if (AF) {
                  const uF = AF.responseStart;
                  KF.value = Math.max(uF - EI(), 0), KF.entries = [AF], sF(!0), jI((() => {
                    KF = IK("TTFB", 0, "back-forward-cache", KF.navigationId, KF.navigationInteractionId, KF.navigationURL, ZI()), sF = NI(FF, KF, LK, cF.reportAllChanges), sF(!0)
                  })), IF && KK(["soft-navigation"], (IF => {
                    IF.forEach((IF => {
                      IF.navigationId && (KF = IK("TTFB", 0, "soft-navigation", IF.navigationId, IF.interactionId, IF.name, IF.startTime), KF.entries = [IF], sF = NI(FF, KF, LK, cF.reportAllChanges), sF(!0))
                    }))
                  }), cF)
                }
              }))
            }((cF => {
              FF((FF => {
                const cF = FF.entries[0];
                let IF = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: cF
                };
                if (FF.entries.length && cF instanceof PerformanceNavigationTiming) {
                  const KF = cF.activationStart || 0,
                    sF = Math.max((cF.workerStart || cF.fetchStart || 0) - KF, 0),
                    AF = Math.max(cF.domainLookupStart - KF, 0),
                    uF = Math.max(cF.connectStart - KF, 0),
                    iF = Math.max(cF.connectEnd - KF, 0);
                  IF = {
                    waitingDuration: sF,
                    cacheDuration: AF - sF,
                    dnsDuration: uF - AF,
                    connectionDuration: iF - uF,
                    requestDuration: FF.value - iF,
                    navigationEntry: cF
                  }
                }
                return Object.assign(FF, {
                  attribution: IF
                })
              })(cF))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((FF => {
            const {
              dnsDuration: cF,
              connectionDuration: IF,
              requestDuration: KF,
              waitingDuration: sF,
              cacheDuration: AF
            } = FF.attribution, uF = this.buildInitialValues(FF);
            this.addIfPresent(uF, "dns_duration", cF), this.addIfPresent(uF, "connection_duration", IF), this.addIfPresent(uF, "request_duration", KF), this.addIfPresent(uF, "waiting_duration", sF), this.addIfPresent(uF, "cache_duration", AF);
            const iF = this.buildInitialContext(FF);
            this.pushMeasurement(uF, iF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        buildInitialValues(FF) {
          return {
            [FF.name.toLowerCase()]: FF.value,
            delta: FF.delta
          }
        }
        buildInitialContext(FF) {
          var cF;
          const IF = null !== (cF = Fc("com.grafana.faro.lastNavigationId", gF)) && void 0 !== cF ? cF : dI;
          return {
            id: FF.id,
            rating: FF.rating,
            navigation_type: FF.navigationType,
            navigation_entry_id: IF
          }
        }
        pushMeasurement(FF, cF) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: FF
          }, {
            context: cF
          })
        }
        addIfPresent(FF, cF, IF) {
          IF && (FF[cF] = IF)
        }
        addNumberIfDefined(FF, cF, IF) {
          void 0 !== IF && (FF[cF] = IF)
        }
      },
      PK = class extends cI {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = II
        }
        initialize() {
          this.logDebug("Initializing"), new qK(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const TK = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function dK() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const cF of FF)
        if ("traceparent" === cF.name) {
          if (!TK.test(cF.description)) continue;
          const [, FF, IF] = cF.description.split("-");
          if (null != FF && null != IF) return {
            traceId: FF,
            spanId: IF
          };
          break
        }
    }

    function XK(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: IF,
        monoNow: KF
      } = cF;
      return Math.min(IF, IF - (KF - FF))
    }

    function yK(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [IF, KF] of Object.entries(cF)) {
        const cF = FF[IF];
        return null != cF && (xF(KF) ? KF.includes(cF) : cF === KF)
      }
      return !0
    }

    function lK(FF) {
      const {
        connectEnd: cF,
        connectStart: IF,
        decodedBodySize: KF,
        domainLookupEnd: sF,
        domainLookupStart: AF,
        duration: uF,
        encodedBodySize: iF,
        fetchStart: bF,
        initiatorType: oF,
        name: rF,
        nextHopProtocol: GF,
        redirectEnd: kF,
        redirectStart: QF,
        renderBlockingStatus: YF,
        requestStart: zF,
        responseEnd: BF,
        responseStart: JF,
        responseStatus: SF,
        secureConnectionStart: VF,
        transferSize: tF,
        workerStart: RF
      } = FF;
      return {
        name: rF,
        httpHost: OK(rF),
        duration: UK(uF),
        tcpHandshakeTime: UK(cF - IF),
        dnsLookupTime: UK(sF - AF),
        tlsNegotiationTime: UK(cF - VF),
        responseStatus: UK(SF),
        redirectTime: UK(kF - QF),
        requestTime: UK(JF - zF),
        responseTime: UK(BF - JF),
        fetchTime: UK(BF - bF),
        serviceWorkerTime: UK(RF > 0 ? bF - RF : 0),
        decodedBodySize: UK(KF),
        encodedBodySize: UK(iF),
        cacheHitStatus: function() {
          let FF = "fullLoad";
          0 === tF ? KF > 0 && (FF = "cache") : null != SF ? 304 === SF && (FF = "conditionalFetch") : iF > 0 && tF < iF && (FF = "conditionalFetch");
          return FF
        }(),
        renderBlockingStatus: UK(YF),
        protocol: GF,
        initiatorType: oF,
        visibilityState: document.visibilityState,
        ttfb: UK(JF - zF),
        transferSize: UK(tF)
      }
    }

    function HK(FF) {
      const {
        activationStart: cF,
        domComplete: IF,
        domContentLoadedEventEnd: KF,
        domContentLoadedEventStart: sF,
        domInteractive: AF,
        fetchStart: uF,
        loadEventEnd: iF,
        loadEventStart: bF,
        responseStart: oF,
        type: rF
      } = FF, GF = function() {
        var FF;
        return null != (null === (FF = performance.timing) || void 0 === FF ? void 0 : FF.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return rc(rc({}, lK(FF)), {}, {
        pageLoadTime: UK(IF - uF),
        documentParsingTime: UK(GF ? AF - GF : null),
        domProcessingTime: UK(IF - AF),
        domContentLoadHandlerTime: UK(KF - sF),
        onLoadTime: UK(iF - bF),
        ttfb: UK(Math.max(oF - (null !== cF && void 0 !== cF ? cF : 0), 0)),
        type: rF
      })
    }

    function OK(FF) {
      try {
        return new URL(FF).host || dI
      } catch (cF) {
        return dI
      }
    }

    function UK(FF) {
      return null == FF ? dI : "number" === typeof FF ? Math.round(FF > 0 ? FF : 0).toString() : FF.toString()
    }
    const hK = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function mK(FF, cF, IF, KF, sF, AF, uF) {
      try {
        var iF = FF[AF](uF),
          bF = iF.value
      } catch (FF) {
        return void IF(FF)
      }
      iF.done ? cF(bF) : Promise.resolve(bF).then(KF, sF)
    }

    function nK(FF) {
      return function() {
        var cF = this,
          IF = arguments;
        return new Promise((function(KF, sF) {
          var AF = FF.apply(cF, IF);

          function uF(FF) {
            mK(AF, KF, sF, uF, iF, "next", FF)
          }

          function iF(FF) {
            mK(AF, KF, sF, uF, iF, "throw", FF)
          }
          uF(void 0)
        }))
      }
    }
    const ZK = new SI;
    var jK = class extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = II
      }
      initialize() {
        var FF = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let cF = !1;
        const IF = () => {
          ! function(FF) {
            if ("complete" === document.readyState) FF();
            else {
              const cF = () => {
                "complete" === document.readyState && (FF(), document.removeEventListener("readystatechange", cF))
              };
              document.addEventListener("readystatechange", cF)
            }
          }(nK((function*() {
            if (cF) return;
            const IF = FF.api.pushEvent,
              {
                faroNavigationId: KF
              } = yield function(FF) {
                let cF;
                const IF = new Promise((FF => {
                  cF = FF
                }));
                return new PerformanceObserver((IF => {
                  var KF;
                  const [sF] = IF.getEntries();
                  if (null == sF || wF(sF.name)) return;
                  const AF = sF.toJSON();
                  let uF = dK(null === AF || void 0 === AF ? void 0 : AF.serverTiming);
                  const iF = null !== (KF = Fc("com.grafana.faro.lastNavigationId", gF)) && void 0 !== KF ? KF : dI,
                    bF = rc(rc({}, HK(AF)), {}, {
                      faroNavigationId: Jc(),
                      faroPreviousNavigationId: iF
                    });
                  cc("com.grafana.faro.lastNavigationId", bF.faroNavigationId, gF), FF("faro.performance.navigation", bF, void 0, {
                    spanContext: uF,
                    timestampOverwriteMs: XK(AF.startTime)
                  }), cF(bF)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), IF
              }(IF);
            cF || null == KF || function(FF, cF, IF, KF) {
              const sF = KF.trackResources;
              new PerformanceObserver((KF => {
                const AF = KF.getEntries(),
                  uF = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const iF of AF) {
                  if (wF(iF.name)) continue;
                  null === IF || void 0 === IF || IF.notify({
                    type: "resource"
                  });
                  const KF = iF.toJSON();
                  let AF = dK(null === KF || void 0 === KF ? void 0 : KF.serverTiming);
                  (null == sF && yK(KF, hK) || sF) && cF("faro.performance.resource", rc(rc({}, lK(KF)), {}, {
                    faroNavigationId: FF,
                    faroResourceId: Jc()
                  }), void 0, {
                    spanContext: AF,
                    timestampOverwriteMs: XK(KF.startTime, uF)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(KF, IF, ZK, FF.config)
          })))
        };
        this.cancelInitialization = () => {
          cF = !0, document.removeEventListener("prerenderingchange", IF)
        }, document.prerendering ? document.addEventListener("prerenderingchange", IF, {
          once: !0
        }) : IF()
      }
      destroy() {
        var FF;
        null === (FF = this.cancelInitialization) || void 0 === FF || FF.call(this), this.cancelInitialization = void 0
      }
    };
    const NK = "data-faro-user-action-name",
      wK = NK.replace(/-name$/, "-timeout"),
      EK = 1e3;

    function gK(FF) {
      return `data-${(FF.startsWith("data-")?FF.slice(5):FF).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function WK(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mc;
      if (void 0 === FF) return cF;
      let KF = NaN;
      try {
        KF = "string" === typeof FF && "" === FF.trim() ? NaN : Number(FF)
      } catch (sF) {}
      return !Number.isFinite(KF) || KF <= 0 ? (IF(`initialActivityTimeout must be a finite number greater than zero; using ${cF} ms`), cF) : KF > 1e3 ? (IF(`initialActivityTimeout cannot exceed ${EK} ms; clamping to the maximum`), EK) : KF
    }

    function vK(FF, cF, IF) {
      return void 0 !== FF && window.clearTimeout(FF), window.setTimeout((() => {
        cF()
      }), IF)
    }

    function Fs(FF) {
      return FF.type === JI
    }
    let cs, Is;

    function Ks() {
      return cs || (cs = new SI), Is || (Is = new MutationObserver(((FF, cF) => {
        cs.notify({
          type: "dom-mutation"
        })
      })), Is.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), cs
    }
    const ss = "fetch",
      As = "xhr";
    let us, is, bs, os, rs = !1;

    function Gs() {
      if (us) return us;

      function FF(FF) {
        us.notify({
          type: BI,
          request: FF
        })
      }

      function cF(FF) {
        us.notify({
          type: JI,
          request: FF
        })
      }
      return us = new SI, rs || (! function(FF) {
        let {
          onRequestEnd: cF,
          onRequestStart: IF
        } = FF;
        bs || (bs = window.fetch);
        window.fetch = function() {
          var FF, KF;
          const sF = null !== (FF = EF(arguments[0])) && void 0 !== FF ? FF : "",
            AF = wF(sF),
            uF = (null !== (KF = arguments[1]) && void 0 !== KF ? KF : {}).method,
            iF = Jc();
          return AF || IF({
            url: sF,
            method: uF,
            requestId: iF,
            apiType: ss
          }), bs.apply(this, arguments).then((FF => (AF || cF({
            url: sF,
            method: uF,
            requestId: iF,
            apiType: ss
          }), FF))).catch((FF => {
            throw AF || cF({
              url: sF,
              method: uF,
              requestId: iF,
              apiType: ss
            }), FF
          }))
        }
      }({
        onRequestStart: FF,
        onRequestEnd: cF
      }), function(FF) {
        let {
          onRequestStart: cF,
          onRequestEnd: IF
        } = FF;
        is || (is = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const FF = arguments[1],
            KF = wF(FF),
            sF = arguments[0],
            AF = Jc();
          this.addEventListener("loadstart", (function() {
            KF || cF({
              url: FF,
              method: sF,
              requestId: AF,
              apiType: As
            })
          })), this.addEventListener("load", (function() {
            KF || IF({
              url: FF,
              method: sF,
              requestId: AF,
              apiType: As
            })
          })), this.addEventListener("error", (function() {
            KF || IF({
              url: FF,
              method: sF,
              requestId: AF,
              apiType: As
            })
          })), this.addEventListener("abort", (function() {
            KF || IF({
              url: FF,
              method: sF,
              requestId: AF,
              apiType: As
            })
          })), is.apply(this, arguments)
        }
      }({
        onRequestStart: FF,
        onRequestEnd: cF
      }), rs = !0), us
    }
    let ks, Qs = !1;
    let Ys = function(FF) {
      return FF[FF.Started = 0] = "Started", FF[FF.Halted = 1] = "Halted", FF[FF.Cancelled = 2] = "Cancelled", FF[FF.Ended = 3] = "Ended", FF
    }({});
    var zs = class {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = FF, this.logDebug = cF, this.initialActivityTimeout = IF, this.http = Gs(), this.dom = Ks(), this.perf = (os || (os = new SI), Qs || (ks = ZK.subscribe((FF => {
          "resource" === FF.type && os.notify({
            type: "resource-entry"
          })
        })), Qs = !0), os), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new SI).merge(this.http, this.dom, this.perf).takeWhile((() => [Ys.Started, Ys.Halted].includes(this.userAction.getState()))).filter((FF => !!(this.userAction.getState() !== Ys.Halted || Fs(FF) && this.runningRequests.has(FF.request.requestId)))).subscribe((FF => {
          (function(FF) {
            return FF.type === BI
          })(FF) && this.runningRequests.set(FF.request.requestId, FF.request), Fs(FF) && this.runningRequests.delete(FF.request.requestId), Fs(FF) ? this.userAction.getState() === Ys.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((FF => [Ys.Ended, Ys.Cancelled].includes(FF))).first().subscribe((() => this.cleanup())), this.startupTid = vK(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ys.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ys.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = vK(this.haltTid, (() => {
          this.userAction.getState() === Ys.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var FF, cF;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (FF = this.allMonitorsSub) || void 0 === FF || FF.unsubscribe(), null === (cF = this.stateSub) || void 0 === cF || cF.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(FF) {
        void 0 !== FF && window.clearTimeout(FF)
      }
    };

    function Bs(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mc;
      var IF;
      const {
        api: KF,
        config: sF,
        internalLogger: AF
      } = FF, uF = WK(null === (IF = sF.userActionsInstrumentation) || void 0 === IF ? void 0 : IF.initialActivityTimeout, 100, cF);
      return {
        processUserEvent: function(FF) {
          var cF, IF;
          const AF = null !== (cF = null === (IF = sF.userActionsInstrumentation) || void 0 === IF ? void 0 : IF.dataAttributeName) && void 0 !== cF ? cF : NK,
            uF = FF.target;
          if (!(uF instanceof Element)) return;
          const iF = function(FF, cF) {
              let IF = FF;
              for (; IF;) {
                if (IF.hasAttribute(cF)) return IF;
                IF = IF.parentElement
              }
              return null
            }(uF, gK(AF)),
            bF = function(FF, cF) {
              if (!FF) return;
              const IF = function(FF) {
                  return gK(FF).slice(5).replace(/-(.)/g, ((FF, cF) => cF.toUpperCase()))
                }(cF),
                KF = FF.dataset;
              for (const sF in KF)
                if (sF === IF) return KF[sF]
            }(iF, AF);
          if (!iF || !bF) return;
          const oF = function(FF, cF) {
            const IF = FF.getAttribute(function(FF) {
              const cF = gK(FF);
              return cF.endsWith("-name") ? `${cF.slice(0,-5)}-timeout` : `${cF}-timeout`
            }(cF));
            return null === IF ? void 0 : Number(IF)
          }(iF, AF);
          KF.startUserAction(bF, {}, {
            triggerName: FF.type,
            initialActivityTimeout: oF
          })
        },
        processUserActionStarted: function(FF, IF) {
          const KF = FF,
            sF = WK(IF, uF, cF);
          new zs(KF, AF.debug, sF).attach()
        }
      }
    }
    const Ss = "user_action_start",
      Vs = {
        Normal: "normal",
        Critical: "critical"
      };
    var ts = class {
        constructor() {
          this.buffer = []
        }
        addItem(FF) {
          this.buffer.push(FF)
        }
        flushBuffer(FF) {
          if (CF(FF))
            for (const cF of this.buffer) FF(cF);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Rs = class extends SI {
        constructor(FF) {
          let {
            name: cF,
            parentId: IF,
            trigger: KF,
            transports: sF,
            attributes: AF,
            trackUserActionsExcludeItem: uF,
            importance: iF = Vs.Normal,
            pushEvent: bF
          } = FF;
          super(), this.name = cF, this.attributes = AF, this.id = Jc(), this.trigger = KF, this.parentId = null !== IF && void 0 !== IF ? IF : this.id, this.trackUserActionsExcludeItem = uF, this.importance = iF, this._pushEvent = bF, this._itemBuffer = new ts, this._transports = sF, this._state = 0, this._start()
        }
        addItem(FF) {
          return 0 === this._state && (this._itemBuffer.addItem(FF), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = kc(), this._startTimeMono = Qc())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((FF => {
            this._transports.execute(FF)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const FF = kc(),
            cF = Qc() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((FF => {
            if (function(FF, cF) {
                return (null === cF || void 0 === cF ? void 0 : cF(FF)) || "measurement" === FF.type && "web-vitals" === FF.payload.type
              }(FF, this.trackUserActionsExcludeItem)) return void this._transports.execute(FF);
            const cF = Wc(Wc({}, FF), {}, {
              payload: Wc(Wc({}, FF.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(cF)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Wc({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: FF.toString(),
            userActionDuration: cF.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Xc(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: FF => (FF.action = {
              id: this.id,
              name: this.name
            }, FF)
          })
        }
        getState() {
          return this._state
        }
      };
    const ps = new SI;

    function fs(FF, cF) {
      return !!FF && (0 === (null === FF || void 0 === FF ? void 0 : FF.getState()) && (FF.addItem(cF), !0))
    }
    var Ms = class extends cI {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = II
        }
        initialize() {
          const {
            processUserEvent: FF,
            processUserActionStarted: cF
          } = Bs(zF, (FF => this.logWarn(FF)));
          this._processUserEvent = FF, this._processKeydown = cF => {
            [" ", "Enter"].includes(cF.key) && FF(cF)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ps.subscribe((FF => {
            let {
              type: IF,
              userAction: KF,
              initialActivityTimeout: sF
            } = FF;
            "user_action_start" === IF && cF(KF, sF)
          }))
        }
        destroy() {
          var FF;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (FF = this._userActionSub) || void 0 === FF || FF.unsubscribe()
        }
      },
      es = class extends cI {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = II, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(FF) {
          const cF = {
            blockedURI: FF.blockedURI,
            columnNumber: FF.columnNumber,
            disposition: FF.disposition,
            documentURI: FF.documentURI,
            effectiveDirective: FF.effectiveDirective,
            lineNumber: FF.lineNumber,
            originalPolicy: FF.originalPolicy,
            referrer: FF.referrer,
            sample: FF.sample,
            sourceFile: FF.sourceFile,
            statusCode: FF.statusCode,
            violatedDirective: FF.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Xc(cF))
        }
      };
    var Ds = class extends SI {
      constructor(FF, cF) {
        var IF, KF, sF, AF;
        super(), this._tracking = !1, this.eventsObservable = FF, this._options = {
          inactivityMs: null !== (IF = null === cF || void 0 === cF ? void 0 : cF.inactivityMs) && void 0 !== IF ? IF : 100,
          drainTimeoutMs: null !== (KF = null === cF || void 0 === cF ? void 0 : cF.drainTimeoutMs) && void 0 !== KF ? KF : 1e4,
          isOperationStart: null !== (sF = null === cF || void 0 === cF ? void 0 : cF.isOperationStart) && void 0 !== sF ? sF : () => {},
          isOperationEnd: null !== (AF = null === cF || void 0 === cF ? void 0 : cF.isOperationEnd) && void 0 !== AF ? AF : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((FF => {
          var cF;
          this._lastEventTime = Qc(), null === (cF = this._currentEvents) || void 0 === cF || cF.push(FF);
          const IF = this._options.isOperationStart(FF);
          var KF;
          IF && (null === (KF = this._activeOperations) || void 0 === KF || KF.set(IF, !0));
          const sF = this._options.isOperationEnd(FF);
          var AF;
          sF && (null === (AF = this._activeOperations) || void 0 === AF || AF.delete(sF));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Qc(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let FF;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), FF = this.hasActiveOperations() ? Qc() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: FF
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ls(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ls(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(FF) {
        FF && clearTimeout(FF)
      }
    };

    function Ls(FF, cF, IF) {
      return FF && clearTimeout(FF), FF = setTimeout((() => {
        cF()
      }), IF)
    }
    let Cs;
    const xs = new Set,
      as = new Map;
    let qs, Ps, Ts, ds, Xs, ys, ls, Hs, Os = !1;
    var Us = class extends cI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = II
      }
      initialize() {
        const FF = Gs(),
          cF = Ks(),
          IF = function() {
            function FF(FF, cF) {
              const IF = null !== cF && void 0 !== cF ? cF : location.href;
              IF !== Ps && (qs.notify({
                type: "url-change",
                from: Ps,
                to: IF,
                trigger: FF
              }), Ps = IF)
            }
            if (qs || (qs = new SI, Ps = location.href), !Os)
              if ("navigation" in window && "NavigateEvent" in window) {
                ls = cF => {
                  try {
                    const IF = null === cF || void 0 === cF ? void 0 : cF.destination;
                    (null === IF || void 0 === IF ? void 0 : IF.sameDocument) && "string" === typeof IF.url && FF("navigate", IF.url)
                  } catch (IF) {}
                }, window.navigation.addEventListener("navigate", ls);
                const cF = window.NavigateEvent;
                cF && cF.prototype && "function" === typeof cF.prototype.intercept && (Hs || (Hs = cF.prototype.intercept), cF.prototype.intercept = function(cF) {
                  try {
                    const cF = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      IF = null === this || void 0 === this ? void 0 : this.destination;
                    cF && IF && !1 === IF.sameDocument && "string" === typeof IF.url && FF("navigate-intercept", IF.url)
                  } catch (IF) {}
                  return Hs.call(this, cF)
                }), Os = !0
              } else Ts || (Ts = window.history.pushState), window.history.pushState = function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                const sF = Ts.apply(window.history, IF);
                return FF("pushState"), sF
              }, ds || (ds = window.history.replaceState), window.history.replaceState = function() {
                for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
                const sF = ds.apply(window.history, IF);
                return FF("replaceState"), sF
              }, Xs = () => FF("popstate"), ys = () => FF("hashchange"), window.addEventListener("popstate", Xs), window.addEventListener("hashchange", ys), Os = !0;
            return qs
          }(),
          KF = (sF = ["pointerdown", "keydown"], Cs || (Cs = new SI), sF.forEach((FF => {
            if (!xs.has(FF)) {
              const cF = () => {
                Cs.notify({
                  type: "interaction",
                  name: FF
                })
              };
              window.addEventListener(FF, cF), xs.add(FF), as.set(FF, cF)
            }
          })), Cs);
        var sF;
        const AF = new Ds((new SI).merge(FF, cF, IF), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: FF => function(FF) {
            return FF.type === BI
          }(FF) ? FF.request.requestId : void 0,
          isOperationEnd: FF => function(FF) {
            return FF.type === JI
          }(FF) ? FF.request.requestId : void 0
        });
        AF.filter((FF => "tracking-ended" === FF.message)).subscribe((FF => {
          var cF, IF;
          if ((null === (cF = FF.events) || void 0 === cF ? void 0 : cF.some((FF => "url-change" === FF.type))) && (null === (IF = FF.events) || void 0 === IF ? void 0 : IF.some((FF => "dom-mutation" === FF.type)))) {
            var KF;
            const cF = null === (KF = FF.events) || void 0 === KF ? void 0 : KF.find((FF => "url-change" === FF.type));
            zF.api.pushEvent("faro.navigation", {
              fromUrl: null === cF || void 0 === cF ? void 0 : cF.from,
              toUrl: null === cF || void 0 === cF ? void 0 : cF.to,
              sameDocument: String(!0),
              duration: FF.duration
            })
          }
        })), KF.subscribe((() => {
          AF.startTracking()
        }))
      }
    };

    function hs() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const cF = [new Ms, new TI, new PK, new KI, new XI, new Us];
      return !1 !== FF.enablePerformanceInstrumentation && cF.unshift(new jK), !1 !== FF.enableContentSecurityPolicyInstrumentation && cF.push(new es), !1 !== FF.captureConsole && cF.push(new qI), cF
    }
    var ms = IF(8489);
    let ns, Zs;

    function Ns() {
      const FF = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ns === FF && Zs || (Zs = new ms.UAParser(FF).getResult(), ns = FF), Zs
    }
    const ws = () => {
        const {
          browser: FF,
          os: cF,
          ua: IF
        } = Ns(), {
          name: KF,
          version: sF
        } = FF, {
          name: AF,
          version: uF
        } = cF, iF = navigator.language, bF = IF.includes("Mobi"), oF = function() {
          if (!KF || !sF) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== KF && void 0 !== KF ? KF : dI,
            version: null !== sF && void 0 !== sF ? sF : dI,
            os: `${null!==AF&&void 0!==AF?AF:dI} ${null!==uF&&void 0!==uF?uF:dI}`,
            userAgent: null !== IF && void 0 !== IF ? IF : dI,
            language: null !== iF && void 0 !== iF ? iF : dI,
            mobile: bF,
            brands: null !== oF && void 0 !== oF ? oF : dI,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Es = () => {
        const {
          name: FF,
          version: cF
        } = Ns().os;
        if (!FF && !cF) return {};
        const IF = {};
        return FF && (IF.name = FF), cF && (IF.version = cF), {
          os: IF
        }
      };

    function gs(FF) {
      var cF, IF, KF;
      return {
        id: null !== (cF = null === (IF = zF.config) || void 0 === IF || null === (IF = IF.sessionTracking) || void 0 === IF || null === (KF = IF.generateSessionId) || void 0 === KF ? void 0 : KF.call(IF)) && void 0 !== cF ? cF : Jc(),
        attributes: FF
      }
    }
    const Ws = () => ({
      sdk: {
        name: "faro-web",
        version: II
      }
    });
    var vs = class extends FI {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let FA = function(FF) {
      return FF.EXCEPTION = "exception", FF.LOG = "log", FF.MEASUREMENT = "measurement", FF.TRACE = "trace", FF.EVENT = "event", FF
    }({});
    const cA = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function IA(FF, cF) {
      var IF, KF;
      if (void 0 === cF) return FF;
      if (void 0 === FF) return {
        resourceSpans: cF
      };
      const sF = null === (IF = FF.resourceSpans) || void 0 === IF ? void 0 : IF[0];
      if (void 0 === sF) return FF;
      const AF = (null === sF || void 0 === sF ? void 0 : sF.scopeSpans) || [],
        uF = (null === cF || void 0 === cF || null === (KF = cF[0]) || void 0 === KF ? void 0 : KF.scopeSpans) || [];
      return Wc(Wc({}, FF), {}, {
        resourceSpans: [Wc(Wc({}, sF), {}, {
          scopeSpans: [...AF, ...uF]
        })]
      })
    }

    function KA(FF) {
      let cF = {
        meta: {}
      };
      return void 0 !== FF[0] && (cF.meta = FF[0].meta), FF.forEach((FF => {
        switch (FF.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const IF = cA[FF.type],
              KF = cF[IF];
            cF = Wc(Wc({}, cF), {}, {
              [IF]: void 0 === KF ? [FF.payload] : [...KF, FF.payload]
            });
            break
          }
          case "trace":
            cF = Wc(Wc({}, cF), {}, {
              traces: IA(cF.traces, FF.payload.resourceSpans)
            })
        }
      })), cF
    }
    var sA = class extends vs {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-console", this.version = II
      }
      send(FF) {
        var cF;
        return this.unpatchedConsole[null !== (cF = this.options.level) && void 0 !== cF ? cF : VI.DEBUG]("New event", KA([FF]))
      }
    };
    const AA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      uA = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      iA = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      bA = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      oA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      rA = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function GA(FF) {
      let {
        weekday: cF,
        day: IF,
        month: KF,
        year: sF,
        hour: AF,
        minute: uF,
        second: iF
      } = FF;
      if (sF < 1900 || IF < 1 || AF > 23 || uF > 59 || iF > 60) return;
      const bF = 60 === iF,
        oF = new Date(0);
      return oF.setUTCFullYear(sF, KF, IF), oF.setUTCHours(AF, uF, bF ? 59 : iF, 0), oF.getUTCDay() === cF && oF.getUTCDate() === IF && oF.getUTCMonth() === KF && oF.getUTCFullYear() === sF && oF.getUTCHours() === AF && oF.getUTCMinutes() === uF && oF.getUTCSeconds() === (bF ? 59 : iF) ? oF.getTime() + (bF ? 1e3 : 0) : void 0
    }
    var kA = class {
      constructor(FF) {
        this.options = FF, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var FF = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const cF = this.sequence++;
        let IF = !1;
        return {
          deliver: function() {
            var IF = nK((function*(IF) {
              const KF = FF.options.getNow();
              let sF, AF = 0;
              for (;;) {
                var uF, iF, bF;
                const oF = FF.options.retry.maxAttempts - AF,
                  rF = yield FF.runAttempt((() => IF(oF, FF.unloading)), AF > 0);
                if (AF += rF.attemptsMade, "success" === rF.kind) return {
                  kind: "success",
                  attempts: AF,
                  elapsedTimeMs: FF.options.getNow() - KF
                };
                if (sF = rF.failure, "terminal" === rF.kind || FF.unloading) return {
                  kind: "terminal",
                  attempts: AF,
                  elapsedTimeMs: FF.options.getNow() - KF,
                  failure: sF
                };
                if (AF >= FF.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: AF,
                  elapsedTimeMs: FF.options.getNow() - KF,
                  failure: sF,
                  reason: "retries-exhausted"
                };
                if (null != rF.retryAfterMs && rF.retryAfterMs > FF.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: AF,
                  elapsedTimeMs: FF.options.getNow() - KF,
                  failure: sF,
                  reason: "retry-after-too-long"
                };
                const GF = Math.min(null !== (uF = rF.retryAfterMs) && void 0 !== uF ? uF : FF.options.retry.initialBackoffMs * Math.pow(FF.options.retry.backoffMultiplier, AF - 1), FF.options.retry.maxBackoffMs);
                if (null === (iF = (bF = FF.options).onRetry) || void 0 === iF || iF.call(bF, GF, AF + 1), yield FF.waitForTurn(cF, GF)) {
                  const cF = FF.options.retry.maxAttempts - AF,
                    sF = yield FF.runAttempt((() => IF(cF, !0)));
                  return AF += sF.attemptsMade, {
                    kind: "success" === sF.kind ? "success" : "terminal",
                    attempts: AF,
                    elapsedTimeMs: FF.options.getNow() - KF,
                    failure: "success" === sF.kind ? void 0 : sF.failure
                  }
                }
              }
            }));
            return function(FF) {
              return IF.apply(this, arguments)
            }
          }(),
          release: () => {
            IF || (IF = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const FF = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const cF of FF) cF.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((IF, KF) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const cF = () => {
                this.inProgress--, this.runNextAttempt()
              };
              FF().then((FF => {
                cF(), IF(FF)
              }), (FF => {
                cF(), KF(FF)
              }))
            },
            isRedelivery: cF
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const FF = this.options.getNow(),
            cF = this.attemptQueue.findIndex((cF => {
              let {
                isRedelivery: IF
              } = cF;
              return this.unloading || !IF || FF >= this.nextSendAt
            }));
          if (cF < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - FF)));
          const [IF] = this.attemptQueue.splice(cF, 1);
          IF.isRedelivery && !this.unloading && (this.nextSendAt = FF + 1), IF.run()
        }
      }
      waitForTurn(FF, cF) {
        const IF = Math.min(cF * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((cF => {
          this.waiting.push({
            sequence: FF,
            readyAt: this.options.getNow() + IF,
            resolve: cF
          }), this.waiting.sort(((FF, cF) => FF.readyAt === cF.readyAt ? FF.sequence - cF.sequence : FF.readyAt - cF.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const FF = this.waiting[0],
          cF = FF.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const cF = this.waiting.indexOf(FF);
          cF >= 0 && this.waiting.splice(cF, 1), FF.resolve(!1), this.scheduleNext()
        }), Math.max(0, cF - this.options.getNow()))
      }
    };

    function QA(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if ({}.hasOwnProperty.call(FF, KF)) {
            if (cF.includes(KF)) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.includes(IF) || {}.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function YA(FF) {
      const {
        size: cF,
        concurrency: IF
      } = FF, KF = [];
      let sF = 0;
      const AF = () => {
        if (sF < IF && KF.length) {
          const {
            producer: FF,
            resolve: cF,
            reject: IF
          } = KF.shift();
          sF++, FF().then((FF => {
            sF--, AF(), cF(FF)
          }), (FF => {
            sF--, AF(), IF(FF)
          }))
        }
      };
      return {
        add: FF => {
          if (KF.length + sF >= cF) throw new Error("Task buffer full");
          return new Promise(((cF, IF) => {
            KF.push({
              producer: FF,
              resolve: cF,
              reject: IF
            }), AF()
          }))
        }
      }
    }
    const zA = ["headers"],
      BA = ["keepalive", "signal"],
      JA = new Set([408, 425, 429, 500, 502, 503, 504]),
      SA = new Set([429, 503]);
    let VA = 0,
      tA = 0;
    var RA = class extends Error {};
    var pA = class extends vs {
      constructor(FF) {
        var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF;
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = II, this.pendingCustomSends = 0, this.getNow = null !== (cF = FF.getNow) && void 0 !== cF ? cF : Date.now, this.requestTimeoutMs = null !== (IF = FF.requestTimeoutMs) && void 0 !== IF ? IF : 1e4, this.compressionEnabled = null !== (KF = FF.requestCompression) && void 0 !== KF && KF && "undefined" !== typeof CompressionStream, FF.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new kA({
          bufferSize: null !== (sF = FF.bufferSize) && void 0 !== sF ? sF : 30,
          concurrency: null !== (AF = FF.concurrency) && void 0 !== AF ? AF : 5,
          retry: {
            maxAttempts: null !== (uF = null === (iF = FF.retry) || void 0 === iF ? void 0 : iF.maxAttempts) && void 0 !== uF ? uF : 3,
            initialBackoffMs: null !== (bF = null !== (oF = null === (rF = FF.retry) || void 0 === rF ? void 0 : rF.initialBackoffMs) && void 0 !== oF ? oF : FF.defaultRateLimitBackoffMs) && void 0 !== bF ? bF : 1e3,
            maxBackoffMs: null !== (GF = null === (kF = FF.retry) || void 0 === kF ? void 0 : kF.maxBackoffMs) && void 0 !== GF ? GF : 3e4,
            backoffMultiplier: null !== (QF = null === (YF = FF.retry) || void 0 === YF ? void 0 : YF.backoffMultiplier) && void 0 !== QF ? QF : 2
          },
          getNow: this.getNow,
          getRandom: null !== (zF = FF.getRandom) && void 0 !== zF ? zF : Math.random,
          onRetry: (FF, cF) => {
            this.logDebug(`Retrying failed request after ${FF}ms. Attempt ${cF}.`)
          }
        }), this.customPromiseBuffer = YA({
          size: null !== (BF = FF.bufferSize) && void 0 !== BF ? BF : 30,
          concurrency: null !== (JF = FF.concurrency) && void 0 !== JF ? JF : 5
        }), this.defaultPromiseBuffer = {
          add: FF => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(FF);
            const cF = this.deliveryQueue.reserve();
            if (!cF) throw new Error("Task buffer full");
            return this.runBufferedTask(cF, FF)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.deliveryQueue.resume()
        })))
      }
      send(FF) {
        var cF = this;
        return nK((function*() {
          const IF = cF.promiseBuffer;
          if (IF !== cF.defaultPromiseBuffer || IF.add !== cF.defaultBufferAdd) {
            cF.pendingCustomSends++;
            try {
              yield IF.add((() => cF.deliver(FF)))
            } catch (KF) {
              cF.logError("Permanent delivery failure", {
                error: KF,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              cF.pendingCustomSends--
            }
          } else yield cF.deliver(FF)
        }))()
      }
      runBufferedTask(FF, cF) {
        return nK((function*() {
          let IF;
          try {
            return yield FF.deliver(nK((function*() {
              return IF = yield cF(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), IF
          } finally {
            FF.release()
          }
        }))()
      }
      deliver(FF) {
        var cF = this;
        return nK((function*() {
          const IF = cF.deliveryQueue.reserve();
          if (IF) try {
            const KF = yield cF.prepareRequest(FF), sF = yield IF.deliver(((FF, IF) => cF.performAttempt(KF, FF, IF)));
            "terminal" === sF.kind && cF.logError("retries-exhausted" === sF.reason ? "Delivery retries exhausted" : "Permanent delivery failure", rc(rc({}, sF.failure), {}, {
              reason: sF.reason,
              attempts: sF.attempts,
              elapsedTimeMs: sF.elapsedTimeMs
            }))
          } catch (KF) {
            cF.logError("Permanent delivery failure", {
              error: KF,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            IF.release()
          } else cF.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var FF;
        return [this.options.url].concat(null !== (FF = this.config.ignoreUrls) && void 0 !== FF ? FF : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(FF) {
        var cF = this;
        return nK((function*() {
          var IF, KF;
          const sF = KA(FF),
            AF = null === (IF = sF.meta.session) || void 0 === IF ? void 0 : IF.id,
            uF = JSON.stringify(sF),
            iF = null !== (KF = cF.options.requestOptions) && void 0 !== KF ? KF : {},
            {
              headers: bF = {}
            } = iF,
            oF = QA(iF, zA),
            {
              keepalive: rF,
              signal: GF
            } = oF,
            kF = QA(oF, BA),
            QF = {};
          for (const [FF, cF] of Object.entries(bF)) QF[FF] = "function" === typeof cF ? yield cF(): cF;
          let YF = uF,
            zF = function(FF) {
              return "undefined" === typeof TextEncoder ? FF.length : (new TextEncoder).encode(FF).byteLength
            }(uF);
          const BF = {};
          return cF.compressionEnabled && (YF = yield cF.compress(uF), zF = YF.size, BF["Content-Encoding"] = "gzip"), {
            bodySize: zF,
            sessionId: AF,
            requestInit: rc({
              method: "POST",
              headers: rc(rc(rc(rc(rc({
                "Content-Type": "application/json"
              }, BF), QF), cF.options.apiKey ? {
                "x-api-key": cF.options.apiKey
              } : {}), AF ? {
                "x-faro-session-id": AF
              } : {}), {}, {
                "Idempotency-Key": Jc(20)
              }),
              body: YF
            }, kF)
          }
        }))()
      }
      performAttempt(FF, cF, IF) {
        var KF = this;
        return nK((function*() {
          var sF;
          const AF = null === (sF = KF.options.requestOptions) || void 0 === sF ? void 0 : sF.signal;
          if (null === AF || void 0 === AF ? void 0 : AF.aborted) return {
            kind: "terminal",
            failure: {
              error: AF.reason
            },
            attemptsMade: 0
          };
          let uF = 0;
          try {
            var iF;
            const sF = yield KF.fetchWithKeepaliveFallback(FF.requestInit, FF.bodySize, !!IF || (null === (iF = KF.options.requestOptions) || void 0 === iF ? void 0 : iF.keepalive), cF, (() => uF++));
            if (KF.handleResponse(sF, FF.sessionId), sF.status >= 200 && sF.status < 300) return {
              kind: "success",
              attemptsMade: uF
            };
            const AF = {
              status: sF.status
            };
            return !JA.has(sF.status) || IF ? {
              kind: "terminal",
              failure: AF,
              attemptsMade: uF
            } : {
              kind: "retry",
              failure: AF,
              attemptsMade: uF,
              retryAfterMs: SA.has(sF.status) ? KF.getRetryAfterDelayMs(sF) : void 0
            }
          } catch (bF) {
            const FF = {
              error: bF
            };
            return (null === AF || void 0 === AF ? void 0 : AF.aborted) || !KF.isFetchNetworkError(bF) || IF ? {
              kind: "terminal",
              failure: FF,
              attemptsMade: uF
            } : {
              kind: "retry",
              failure: FF,
              attemptsMade: uF
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(FF, cF, IF, KF, sF) {
        var AF = this;
        return nK((function*() {
          const uF = AF.getNow(),
            iF = AF.reserveKeepalive(cF, IF);
          try {
            return yield AF.fetchWithTimeout(rc(rc({}, FF), {}, {
              keepalive: iF.keepalive
            }), AF.requestTimeoutMs, sF)
          } catch (oF) {
            var bF;
            if (iF.keepalive && KF > 1 && AF.isFetchNetworkError(oF) && !(oF instanceof RA) && !(null === (bF = AF.options.requestOptions) || void 0 === bF || null === (bF = bF.signal) || void 0 === bF ? void 0 : bF.aborted)) {
              AF.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const cF = AF.requestTimeoutMs - (AF.getNow() - uF);
              return AF.fetchWithTimeout(rc(rc({}, FF), {}, {
                keepalive: !1
              }), cF, sF)
            }
            throw oF
          } finally {
            iF.release()
          }
        }))()
      }
      fetchWithTimeout(FF, cF, IF) {
        var KF = this;
        return nK((function*() {
          var sF;
          const AF = null === (sF = KF.options.requestOptions) || void 0 === sF ? void 0 : sF.signal;
          if (KF.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return IF(), fetch(KF.options.url, rc(rc({}, FF), {}, {
            signal: AF
          }));
          if (cF <= 0) throw new RA("Request timed out");
          const uF = new AbortController,
            iF = () => uF.abort(null === AF || void 0 === AF ? void 0 : AF.reason);
          null === AF || void 0 === AF || AF.addEventListener("abort", iF, {
            once: !0
          });
          let bF = !1;
          const oF = setTimeout((() => {
            bF = !0, uF.abort()
          }), cF);
          try {
            return IF(), yield fetch(KF.options.url, rc(rc({}, FF), {}, {
              signal: uF.signal
            }))
          } catch (rF) {
            if (bF && !(null === AF || void 0 === AF ? void 0 : AF.aborted)) throw new RA("Request timed out");
            throw rF
          } finally {
            clearTimeout(oF), null === AF || void 0 === AF || AF.removeEventListener("abort", iF)
          }
        }))()
      }
      getRetryAfterDelayMs(FF) {
        const cF = FF.headers.get("Retry-After");
        if (!cF) return;
        if (/^\d+$/.test(cF)) {
          const FF = 1e3 * Number(cF);
          return Number.isFinite(FF) ? FF : Number.POSITIVE_INFINITY
        }
        const IF = this.getNow(),
          KF = function(FF, cF) {
            const IF = AA.exec(FF);
            if (IF) {
              const [, FF, cF, KF, sF, AF, uF, iF] = IF;
              return GA({
                weekday: bA.indexOf(FF),
                day: Number(cF),
                month: rA.indexOf(KF),
                year: Number(sF),
                hour: Number(AF),
                minute: Number(uF),
                second: Number(iF)
              })
            }
            const KF = uA.exec(FF);
            if (KF) {
              const [, FF, IF, uF, iF, bF, oF, rF] = KF, GF = new Date(cF);
              if (Number.isNaN(GF.getTime())) return;
              const kF = GF.getUTCFullYear();
              let QF = 100 * Math.floor(kF / 100) + Number(iF);
              QF < kF && (QF += 100);
              const YF = rA.indexOf(uF),
                zF = {
                  month: YF,
                  day: Number(IF),
                  hour: Number(bF),
                  minute: Number(oF),
                  second: Number(rF),
                  millisecond: 0
                },
                BF = {
                  month: GF.getUTCMonth(),
                  day: GF.getUTCDate(),
                  hour: GF.getUTCHours(),
                  minute: GF.getUTCMinutes(),
                  second: GF.getUTCSeconds(),
                  millisecond: GF.getUTCMilliseconds()
                };
              return (QF > kF + 50 || QF === kF + 50 && (AF = BF, ((sF = zF).month - AF.month || sF.day - AF.day || sF.hour - AF.hour || sF.minute - AF.minute || sF.second - AF.second || sF.millisecond - AF.millisecond) > 0)) && (QF -= 100), GA({
                weekday: oA.indexOf(FF),
                day: Number(IF),
                month: YF,
                year: QF,
                hour: Number(bF),
                minute: Number(oF),
                second: Number(rF)
              })
            }
            var sF, AF;
            const uF = iA.exec(FF);
            if (!uF) return;
            const [, iF, bF, oF, rF, GF, kF, QF, YF] = uF;
            return GA({
              weekday: bA.indexOf(iF),
              day: Number(null !== oF && void 0 !== oF ? oF : rF),
              month: rA.indexOf(bF),
              year: Number(YF),
              hour: Number(GF),
              minute: Number(kF),
              second: Number(QF)
            })
          }(cF, IF);
        return null == KF ? void 0 : Math.max(0, KF - IF)
      }
      reserveKeepalive(FF, cF) {
        if (!1 === cF || FF > 6e4 || VA + FF > 6e4 || tA >= 9) return {
          keepalive: !1,
          release: mc
        };
        VA += FF, tA++;
        let IF = !1;
        return {
          keepalive: !0,
          release: () => {
            IF || (IF = !0, VA -= FF, tA--)
          }
        }
      }
      handleResponse(FF, cF) {
        202 === FF.status && "invalid" === FF.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), cF), FF.text().catch(mc)
      }
      isFetchNetworkError(FF) {
        return FF instanceof TypeError || FF instanceof RA || FF instanceof DOMException && "AbortError" === FF.name
      }
      compress(FF) {
        return nK((function*() {
          const cF = [],
            IF = new ReadableStream({
              start(cF) {
                cF.enqueue((new TextEncoder).encode(FF)), cF.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: FF,
              value: KF
            } = yield IF.read();
            if (FF) return new Blob(cF);
            cF.push(KF)
          }
        }))()
      }
      extendFaroSession(FF, cF, IF) {
        var KF, sF;
        const AF = FF.sessionTracking;
        if (!(null === AF || void 0 === AF ? void 0 : AF.enabled)) return void cF("Session expired.");
        const {
          fetchUserSession: uF,
          storeUserSession: iF
        } = hc(AF), bF = null === (KF = this.metas.value.session) || void 0 === KF ? void 0 : KF.id, oF = null === (sF = uF()) || void 0 === sF ? void 0 : sF.sessionId;
        IF && IF === bF && IF === oF ? (xc({
          fetchUserSession: uF,
          storeUserSession: iF
        })({
          forceSessionExtend: !0
        }), cF("Session expired; created new session.")) : cF("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const fA = () => {
      const FF = window.k6;
      return {
        k6: rc({
          isK6Browser: !0
        }, (null === FF || void 0 === FF ? void 0 : FF.testRunId) && {
          testRunId: null === FF || void 0 === FF ? void 0 : FF.testRunId
        })
      }
    };
    let MA, eA;

    function DA() {
      let {
        generatePageId: FF,
        initialPageMeta: cF
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const IF = location.href;
        return CF(FF) && MA !== IF && (MA = IF, eA = FF(location)), {
          page: rc(rc({
            url: IF
          }, eA ? {
            id: eA
          } : {}), cF)
        }
      }
    }

    function LA() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vc,
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const IF = Zc;
      return cF > 0 && (IF.error = cF >= 1 ? function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        FF.error(`${IF.prefix}\n`, ...KF)
      } : mc, IF.warn = cF >= 2 ? function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        FF.warn(`${IF.prefix}\n`, ...KF)
      } : mc, IF.info = cF >= 3 ? function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        FF.info(`${IF.prefix}\n`, ...KF)
      } : mc, IF.debug = cF >= 4 ? function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        FF.debug(`${IF.prefix}\n`, ...KF)
      } : mc), IF
    }
    const CA = "faro",
      xA = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      aA = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function qA(FF) {
      var cF, IF, sF, AF, uF, iF;
      const bF = [],
        rF = LA(FF.unpatchedConsole, FF.internalLoggerLevel);
      FF.transports ? ((FF.url || FF.apiKey) && rF.error('if "transports" is defined, "url" and "apiKey" should not be defined'), bF.push(...FF.transports)) : FF.url ? bF.push(new pA({
        url: FF.url,
        apiKey: FF.apiKey,
        requestCompression: FF.requestCompression
      })) : rF.error('either "url" or "transports" must be defined');
      const {
        dedupe: GF = !0,
        eventDomain: kF = KF,
        globalObjectKey: QF = CA,
        instrumentations: YF = hs(),
        internalLoggerLevel: zF = jc,
        isolate: BF = !1,
        logArgsSerializer: JF = aI,
        metas: SF = TA(FF),
        paused: VF = !1,
        preventGlobalExposure: tF = !1,
        unpatchedConsole: RF = vc,
        url: pF,
        experimental: fF
      } = FF, MF = QA(FF, aA), eF = null !== (cF = null === fF || void 0 === fF ? void 0 : fF.trackNavigation) && void 0 !== cF && cF, DF = {
        dataAttributeName: gK(null !== (IF = null === (sF = FF.userActionsInstrumentation) || void 0 === sF ? void 0 : sF.dataAttributeName) && void 0 !== IF ? IF : NK),
        excludeItem: null === (AF = FF.userActionsInstrumentation) || void 0 === AF ? void 0 : AF.excludeItem,
        initialActivityTimeout: WK(null === (uF = FF.userActionsInstrumentation) || void 0 === uF ? void 0 : uF.initialActivityTimeout, 100, (FF => rF.warn(FF)))
      };
      return rc(rc({}, MF), {}, {
        batching: rc(rc({}, xA), FF.batching),
        dedupe: GF,
        globalObjectKey: QF,
        instrumentations: PA(YF, FF),
        internalLoggerLevel: zF,
        isolate: BF,
        logArgsSerializer: JF,
        metas: SF,
        parseStacktrace: zI,
        paused: VF,
        preventGlobalExposure: tF,
        transports: bF,
        unpatchedConsole: RF,
        eventDomain: kF,
        ignoreUrls: [...null !== (iF = FF.ignoreUrls) && void 0 !== iF ? iF : [], ...pF ? [pF] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: rc(rc(rc({}, oF), FF.sessionTracking), dA({
          trackGeolocation: FF.trackGeolocation,
          sessionTracking: FF.sessionTracking
        })),
        userActionsInstrumentation: DF,
        experimental: {
          trackNavigation: eF
        }
      })
    }

    function PA(FF, cF) {
      let {
        experimental: IF
      } = cF;
      var KF;
      const sF = null !== (KF = null === IF || void 0 === IF ? void 0 : IF.trackNavigation) && void 0 !== KF && KF;
      return FF.filter((FF => !("@grafana/faro-web-sdk:instrumentation-navigation" === FF.name && !sF)))
    }

    function TA(FF) {
      var cF, IF, KF;
      const {
        page: sF,
        generatePageId: AF
      } = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.pageTracking) && void 0 !== cF ? cF : {}, uF = [ws, Es, DA({
        generatePageId: AF,
        initialPageMeta: sF
      }), ...null !== (IF = FF.metas) && void 0 !== IF ? IF : [], Ws];
      return LF(null === (KF = window) || void 0 === KF ? void 0 : KF.k6) ? [...uF, fA] : uF
    }

    function dA(FF) {
      let {
        trackGeolocation: cF,
        sessionTracking: IF
      } = FF;
      var KF;
      const sF = {};
      return eF(cF) && (sF.geoLocationTrackingEnabled = cF), jF(sF) ? {} : {
        session: rc(rc({}, null !== (KF = null === IF || void 0 === IF ? void 0 : IF.session) && void 0 !== KF ? KF : {}), {}, {
          overrides: sF
        })
      }
    }
    const XA = new WeakSet;

    function yA(FF) {
      return XA.add(FF), FF
    }

    function lA(FF, cF) {
      if (FF.capture) return yA(FF.capture(cF));
      const IF = yA(FF.value);
      return null === cF || void 0 === cF || cF(), IF
    }

    function HA(FF) {
      const cF = `__faroBundleId_${FF}`,
        IF = null === rF || void 0 === rF ? void 0 : rF[cF];
      if ("string" === typeof IF && "" !== IF) return IF;
      const KF = "undefined" !== typeof window ? window[cF] : void 0;
      return "string" === typeof KF && "" !== KF ? KF : void 0
    }

    function OA(FF) {
      var cF, IF;
      const KF = FF.config.app.name,
        sF = KF ? function(FF) {
          return null === rF || void 0 === rF ? void 0 : rF[`__faroGitHash_${FF}`]
        }(KF) : void 0,
        AF = {
          sdk: {
            version: II,
            name: "faro"
          },
          app: Wc({
            bundleId: KF && HA(KF)
          }, void 0 !== sF ? {
            gitHash: sF
          } : {})
        },
        uF = null === (cF = FF.config.sessionTracking) || void 0 === cF ? void 0 : cF.session;
      uF && FF.api.setSession(uF), FF.config.app && (AF.app = Wc(Wc({}, FF.config.app), AF.app)), FF.config.user && (AF.user = FF.config.user), FF.config.view && (AF.view = FF.config.view), FF.metas.add(AF, ...null !== (IF = FF.config.metas) && void 0 !== IF ? IF : [])
    }
    var UA = class {
      constructor(FF, cF) {
        var IF, KF;
        this.signalBuffer = [], this.itemLimit = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.itemLimit) && void 0 !== IF ? IF : 50, this.sendTimeout = null !== (KF = null === cF || void 0 === cF ? void 0 : cF.sendTimeout) && void 0 !== KF ? KF : 250, this.paused = (null === cF || void 0 === cF ? void 0 : cF.paused) || !1, this.sendFn = FF, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(FF) {
        this.paused || (this.signalBuffer.push(FF), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(FF) {
        const cF = new Map;
        return FF.forEach((FF => {
          const IF = JSON.stringify(FF.meta);
          let KF = cF.get(IF);
          KF = void 0 === KF ? [FF] : [...KF, FF], cF.set(IF, KF)
        })), Array.from(cF.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const FF = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(FF).forEach(this.sendFn)
        } catch (cF) {
          throw this.signalBuffer = [...FF, ...this.signalBuffer], this.trimBufferToLimit(), cF
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function hA(FF, cF, IF, KF) {
      var sF;
      cF.debug("Initializing transports");
      const AF = [];
      let uF = [];
      const iF = FF => {
        let cF = FF;
        for (const KF of uF) {
          const FF = cF.map(KF).filter(Boolean);
          if (0 === FF.length) return [];
          cF = mA(FF, IF)
        }
        return cF
      };
      let bF;
      (null === (sF = IF.batching) || void 0 === sF ? void 0 : sF.enabled) && (bF = new UA((FF => {
        const IF = iF(FF);
        if (0 !== IF.length)
          for (const KF of AF) cF.debug(`Transporting item using ${KF.name}\n`, IF), KF.isBatched() && KF.send(IF)
      }), {
        sendTimeout: IF.batching.sendTimeout,
        itemLimit: IF.batching.itemLimit,
        paused: IF.paused
      }));
      return {
        add: function() {
          cF.debug("Adding transports");
          for (var sF = arguments.length, uF = new Array(sF), iF = 0; iF < sF; iF++) uF[iF] = arguments[iF];
          uF.forEach((sF => {
            cF.debug(`Adding "${sF.name}" transport`), AF.some((FF => FF === sF)) ? cF.warn(`Transport ${sF.name} is already added`) : (sF.unpatchedConsole = FF, sF.internalLogger = cF, sF.config = IF, sF.metas = KF, AF.push(sF))
          }))
        },
        addBeforeSendHooks: function() {
          cF.debug("Adding beforeSendHooks\n", uF);
          for (var FF = arguments.length, IF = new Array(FF), KF = 0; KF < FF; KF++) IF[KF] = arguments[KF];
          IF.forEach((FF => {
            FF && uF.push(FF)
          }))
        },
        getBeforeSendHooks: () => [...uF],
        execute: FF => {
          var sF;
          if (!IF.paused && Oc(KF).shouldCapture()) {
            if (GF = FF.meta, !XA.has(GF)) {
              var uF, oF, rF;
              const cF = null === (uF = KF.value.session) || void 0 === uF ? void 0 : uF.id,
                sF = lA(KF);
              if (IF.paused) return;
              const AF = Wc({}, FF.meta);
              (null === (oF = AF.session) || void 0 === oF ? void 0 : oF.id) === cF && (null === (rF = sF.session) || void 0 === rF ? void 0 : rF.id) !== cF && (void 0 === sF.session ? delete AF.session : AF.session = sF.session), FF = Wc(Wc({}, FF), {}, {
                meta: yA(AF)
              })
            }
            var GF;
            (null === (sF = IF.batching) || void 0 === sF ? void 0 : sF.enabled) && (null === bF || void 0 === bF || bF.addItem(FF)), (FF => {
              var KF;
              if ((null === (KF = IF.batching) || void 0 === KF ? void 0 : KF.enabled) && AF.every((FF => FF.isBatched()))) return;
              const [sF] = iF([FF]);
              if (void 0 !== sF)
                for (const iF of AF) {
                  var uF;
                  cF.debug(`Transporting item using ${iF.name}\n`, sF), iF.isBatched() ? (null === (uF = IF.batching) || void 0 === uF ? void 0 : uF.enabled) || iF.send([sF]) : iF.send(sF)
                }
            })(FF)
          }
        },
        isPaused: () => IF.paused,
        pause: () => {
          cF.debug("Pausing transports"), null === bF || void 0 === bF || bF.pause(), IF.paused = !0
        },
        remove: function() {
          cF.debug("Removing transports");
          for (var FF = arguments.length, IF = new Array(FF), KF = 0; KF < FF; KF++) IF[KF] = arguments[KF];
          IF.forEach((FF => {
            cF.debug(`Removing "${FF.name}" transport`);
            const IF = AF.indexOf(FF); - 1 !== IF ? AF.splice(IF, 1) : cF.warn(`Transport "${FF.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var FF = arguments.length, IF = new Array(FF), KF = 0; KF < FF; KF++) IF[KF] = arguments[KF];
          cF.debug("Removing beforeSendHooks"), uF = uF.filter((FF => !IF.includes(FF)))
        },
        get transports() {
          return [...AF]
        },
        unpause: () => {
          cF.debug("Unpausing transports"), null === bF || void 0 === bF || bF.start(), IF.paused = !1
        }
      }
    }

    function mA(FF, cF) {
      if (cF.preserveOriginalError)
        for (const IF of FF) "exception" === IF.type && delete IF.payload.originalError;
      return FF
    }
    let nA = vc;

    function ZA(FF) {
      var cF;
      return nA = null !== (cF = FF.unpatchedConsole) && void 0 !== cF ? cF : nA, nA
    }
    let jA, NA = Zc;

    function wA(FF, cF) {
      return NA = LA(FF, cF.internalLoggerLevel), NA
    }

    function EA(FF) {
      let {
        internalLogger: cF,
        config: IF,
        metas: KF,
        transports: sF,
        tracesApi: AF,
        userActionsApi: uF
      } = FF;
      var iF;
      cF.debug("Initializing exceptions API");
      let bF = null;
      jA = null !== (iF = IF.parseStacktrace) && void 0 !== iF ? iF : jA;
      const oF = FF => {
          cF.debug("Changing stacktrace parser"), jA = null !== FF && void 0 !== FF ? FF : jA
        },
        {
          ignoreErrors: rF = [],
          preserveOriginalError: GF
        } = IF;
      return oF(IF.parseStacktrace), {
        changeStacktraceParser: oF,
        getStacktraceParser: () => jA,
        pushError: function(FF) {
          let {
            skipDedupe: iF,
            stackFrames: oF,
            type: kF,
            context: QF,
            spanContext: YF,
            timestampOverwriteMs: zF,
            originalError: BF,
            fingerprint: JF,
            fatal: SF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(FF, cF) {
              const {
                message: IF,
                name: KF,
                stack: sF
              } = cF;
              return AF = FF, uF = IF + " " + KF + " " + sF, AF.some((FF => pF(FF) ? uF.includes(FF) : !!uF.match(FF)));
              var AF, uF
            }(rF, null !== BF && void 0 !== BF ? BF : FF)) try {
            var VF, tF;
            if (!Oc(KF).shouldCapture()) return;
            const rF = Xc(Wc(Wc({}, function(FF) {
                let cF = FF.cause;
                yF(cF) ? cF = FF.cause.toString() : null !== cF && (LF(FF.cause) || xF(FF.cause)) ? cF = dc(FF.cause) : null != cF && (cF = FF.cause.toString());
                return null == cF ? {} : {
                  cause: cF
                }
              }(null !== BF && void 0 !== BF ? BF : FF)), null !== QF && void 0 !== QF ? QF : {})),
              pF = Wc(Wc(Wc(Wc({
                type: kF || FF.name || "Error",
                value: FF.message,
                timestamp: zF ? zc(zF) : Yc(),
                trace: YF ? {
                  trace_id: YF.traceId,
                  span_id: YF.spanId
                } : AF.getTraceContext()
              }, jF(rF) ? {} : {
                context: rF
              }), GF ? {
                originalError: BF
              } : {}), JF ? {
                fingerprint: JF
              } : {}), void 0 !== SF ? {
                fatal: SF
              } : {});
            oF = null !== (VF = oF) && void 0 !== VF ? VF : FF.stack ? null === jA || void 0 === jA ? void 0 : jA(FF).frames : void 0, (null === oF || void 0 === oF ? void 0 : oF.length) && (pF.stacktrace = {
              frames: oF
            });
            const fF = {
              type: pF.type,
              value: pF.value,
              stacktrace: pF.stacktrace,
              context: pF.context,
              fingerprint: pF.fingerprint,
              fatal: null !== (tF = pF.fatal) && void 0 !== tF && tF
            };
            if (!iF && IF.dedupe && !RF(bF) && Sc(fF, bF)) return void cF.debug("Skipping error push because it is the same as the last one\n", pF);
            const MF = bF,
              eF = lA(KF);
            if (bF !== MF && !iF && IF.dedupe && Sc(fF, bF)) return;
            bF = fF;
            const DF = {
              meta: eF,
              payload: pF,
              type: "exception"
            };
            cF.debug("Pushing exception\n", DF), fs(uF.getActiveUserAction(), DF) || sF.execute(DF)
          } catch (fF) {
            cF.error("Error pushing event", fF)
          }
        }
      }
    }

    function gA(FF, cF, IF, KF, sF) {
      cF.debug("Initializing API");
      let AF = null;
      const uF = function(FF) {
          let {
            transports: cF,
            internalLogger: IF,
            config: KF,
            pushEvent: sF
          } = FF;
          var AF;
          const uF = null === (AF = KF.userActionsInstrumentation) || void 0 === AF ? void 0 : AF.excludeItem;
          let iF;
          const bF = () => iF;
          return {
            startUserAction: (FF, KF, AF) => {
              if (void 0 === bF()) {
                const IF = new Rs({
                  name: FF,
                  transports: cF,
                  attributes: KF,
                  trigger: (null === AF || void 0 === AF ? void 0 : AF.triggerName) || "faroApiCall",
                  importance: (null === AF || void 0 === AF ? void 0 : AF.importance) || Vs.Normal,
                  trackUserActionsExcludeItem: uF,
                  pushEvent: sF
                });
                return IF.filter((FF => [3, 2].includes(FF))).first().subscribe((() => {
                  iF = void 0
                })), ps.notify({
                  type: Ss,
                  userAction: IF,
                  initialActivityTimeout: null === AF || void 0 === AF ? void 0 : AF.initialActivityTimeout
                }), iF = IF, iF
              }
              IF.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: bF
          }
        }({
          transports: sF,
          config: IF,
          internalLogger: cF,
          pushEvent: (FF, IF, KF, sF) => {
            AF ? AF(FF, IF, KF, sF) : cF.warn("pushEventImpl is not initialized. Event dropped:", {
              name: FF,
              attributes: IF,
              domain: KF,
              options: sF
            })
          }
        }),
        iF = function(FF, cF, IF, KF, sF) {
          let AF;
          return cF.debug("Initializing traces API"), {
            getOTEL: () => AF,
            getTraceContext: () => {
              const FF = null === AF || void 0 === AF ? void 0 : AF.trace.getSpanContext(AF.context.active());
              return FF ? {
                trace_id: FF.traceId,
                span_id: FF.spanId
              } : void 0
            },
            initOTEL: (FF, IF) => {
              cF.debug("Initializing OpenTelemetry"), AF = {
                trace: FF,
                context: IF
              }
            },
            isOTELInitialized: () => !!AF,
            pushTraces: FF => {
              try {
                if (!Oc(KF).shouldCapture()) return;
                const IF = {
                  type: "trace",
                  payload: FF,
                  meta: lA(KF)
                };
                cF.debug("Pushing trace\n", IF), sF.execute(IF)
              } catch (IF) {
                cF.error("Error pushing trace\n", IF)
              }
            }
          }
        }(0, cF, 0, KF, sF),
        bF = {
          unpatchedConsole: FF,
          internalLogger: cF,
          userActionsApi: uF,
          config: IF,
          metas: KF,
          transports: sF,
          tracesApi: iF
        },
        oF = function(FF) {
          let {
            internalLogger: cF,
            config: IF,
            metas: KF,
            transports: sF,
            tracesApi: AF,
            userActionsApi: uF
          } = FF, iF = null;
          return {
            pushEvent: function(FF, bF, oF) {
              let {
                skipDedupe: rF,
                spanContext: GF,
                timestampOverwriteMs: kF,
                customPayloadTransformer: QF = FF => FF
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Oc(KF).shouldCapture()) return;
                const YF = Xc(bF),
                  zF = QF({
                    name: FF,
                    domain: null !== oF && void 0 !== oF ? oF : IF.eventDomain,
                    attributes: jF(YF) ? void 0 : YF,
                    timestamp: kF ? zc(kF) : Yc(),
                    trace: GF ? {
                      trace_id: GF.traceId,
                      span_id: GF.spanId
                    } : AF.getTraceContext()
                  }),
                  BF = {
                    name: zF.name,
                    attributes: zF.attributes,
                    domain: zF.domain
                  };
                if (!rF && IF.dedupe && !RF(iF) && Sc(BF, iF)) return void cF.debug("Skipping event push because it is the same as the last one\n", zF);
                const JF = iF,
                  SF = lA(KF);
                if (iF !== JF && !rF && IF.dedupe && Sc(BF, iF)) return;
                iF = BF;
                const VF = {
                  meta: SF,
                  payload: zF,
                  type: "event"
                };
                cF.debug("Pushing event\n", VF), fs(uF.getActiveUserAction(), VF) || sF.execute(VF)
              } catch (YF) {
                cF.error("Error pushing event", YF)
              }
            }
          }
        }(bF);
      return AF = oF.pushEvent, Wc(Wc(Wc(Wc(Wc(Wc(Wc({}, iF), EA(bF)), function(FF) {
        let cF, IF, KF, sF, {
          internalLogger: AF,
          metas: uF
        } = FF;
        AF.debug("Initializing meta API");
        const iF = FF => {
            IF && uF.remove(IF), IF = {
              user: FF
            }, uF.add(IF)
          },
          bF = (FF, IF) => {
            var KF;
            const sF = null === IF || void 0 === IF ? void 0 : IF.overrides,
              AF = sF ? {
                overrides: Wc(Wc({}, null === cF || void 0 === cF || null === (KF = cF.session) || void 0 === KF ? void 0 : KF.overrides), sF)
              } : {};
            cF && uF.remove(cF), cF = {
              session: Wc(Wc({}, jF(FF) ? void 0 : FF), AF)
            }, uF.add(cF)
          },
          oF = (FF, cF) => {
            Oc(uF).notifySessionUpdate({
              type: "replace",
              session: FF,
              overrides: null === cF || void 0 === cF ? void 0 : cF.overrides
            }), bF(FF, cF)
          },
          rF = () => uF.value.session,
          GF = () => uF.value.page;
        return {
          setUser: iF,
          resetUser: iF,
          setSession: oF,
          resetSession: oF,
          getSession: rF,
          setView: (FF, cF) => {
            var IF;
            if ((null === cF || void 0 === cF ? void 0 : cF.overrides) && (Oc(uF).notifySessionUpdate({
                type: "overrides",
                overrides: cF.overrides
              }), bF(rF(), {
                overrides: cF.overrides
              })), (null === KF || void 0 === KF || null === (IF = KF.view) || void 0 === IF ? void 0 : IF.name) === (null === FF || void 0 === FF ? void 0 : FF.name)) return;
            const sF = KF;
            KF = {
              view: FF
            }, uF.add(KF), sF && uF.remove(sF)
          },
          getView: () => uF.value.view,
          setPage: FF => {
            var cF;
            const IF = pF(FF) ? Wc(Wc({}, null !== (cF = null === sF || void 0 === sF ? void 0 : sF.page) && void 0 !== cF ? cF : GF()), {}, {
              id: FF
            }) : FF;
            sF && uF.remove(sF), sF = {
              page: IF
            }, uF.add(sF)
          },
          getPage: GF
        }
      }(bF)), function(FF) {
        let {
          internalLogger: cF,
          config: IF,
          metas: KF,
          transports: sF,
          tracesApi: AF,
          userActionsApi: uF
        } = FF;
        var iF;
        cF.debug("Initializing logs API");
        let bF = null;
        const oF = null !== (iF = IF.logArgsSerializer) && void 0 !== iF ? iF : aI;
        return {
          pushLog: function(FF) {
            let {
              context: iF,
              level: rF,
              skipDedupe: GF,
              spanContext: kF,
              timestampOverwriteMs: QF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Oc(KF).shouldCapture()) return;
              const YF = Xc(iF),
                zF = {
                  message: oF(FF),
                  level: null !== rF && void 0 !== rF ? rF : "log",
                  context: jF(YF) ? void 0 : YF,
                  timestamp: QF ? zc(QF) : Yc(),
                  trace: kF ? {
                    trace_id: kF.traceId,
                    span_id: kF.spanId
                  } : AF.getTraceContext()
                },
                BF = {
                  message: zF.message,
                  level: zF.level,
                  context: zF.context
                };
              if (!GF && IF.dedupe && !RF(bF) && Sc(BF, bF)) return void cF.debug("Skipping log push because it is the same as the last one\n", zF);
              const JF = bF,
                SF = lA(KF);
              if (bF !== JF && !GF && IF.dedupe && Sc(BF, bF)) return;
              bF = BF;
              const VF = {
                type: "log",
                payload: zF,
                meta: SF
              };
              cF.debug("Pushing log\n", VF), fs(uF.getActiveUserAction(), VF) || sF.execute(VF)
            } catch (YF) {
              cF.error("Error pushing log\n", YF)
            }
          }
        }
      }(bF)), function(FF) {
        let {
          internalLogger: cF,
          config: IF,
          metas: KF,
          transports: sF,
          tracesApi: AF,
          userActionsApi: uF
        } = FF;
        cF.debug("Initializing measurements API");
        let iF = null;
        return {
          pushMeasurement: function(FF) {
            let {
              skipDedupe: bF,
              context: oF,
              spanContext: rF,
              timestampOverwriteMs: GF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Oc(KF).shouldCapture()) return;
              const kF = Xc(oF),
                QF = Wc(Wc({}, FF), {}, {
                  trace: rF ? {
                    trace_id: rF.traceId,
                    span_id: rF.spanId
                  } : AF.getTraceContext(),
                  timestamp: GF ? zc(GF) : Yc(),
                  context: jF(kF) ? void 0 : kF
                }),
                YF = {
                  type: QF.type,
                  values: QF.values,
                  context: QF.context
                };
              if (!bF && IF.dedupe && !RF(iF) && Sc(YF, iF)) return void cF.debug("Skipping measurement push because it is the same as the last one\n", QF);
              const zF = iF,
                BF = lA(KF);
              if (iF !== zF && !bF && IF.dedupe && Sc(YF, iF)) return;
              iF = YF;
              const JF = {
                type: "measurement",
                payload: QF,
                meta: BF
              };
              cF.debug("Pushing measurement\n", JF), fs(uF.getActiveUserAction(), JF) || sF.execute(JF)
            } catch (kF) {
              cF.error("Error pushing measurement\n", kF)
            }
          }
        }
      }(bF)), oF), uF)
    }

    function WA(FF) {
      const cF = ZA(FF),
        IF = wA(cF, FF);
      if (YF() && !FF.isolate) return void IF.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      IF.debug("Initializing");
      const KF = function(FF, cF) {
          let IF, KF = [],
            sF = [],
            AF = [],
            uF = 0,
            iF = 0;
          const bF = () => KF.reduce(((FF, cF) => Object.assign(FF, CF(cF) ? cF() : cF)), {}),
            oF = () => {
              if (sF.length) {
                const FF = bF();
                sF.forEach((cF => cF(FF)))
              }
            };
          return {
            add: function() {
              for (var FF = arguments.length, IF = new Array(FF), sF = 0; sF < FF; sF++) IF[sF] = arguments[sF];
              cF.debug("Adding metas\n", IF), KF.push(...IF), oF()
            },
            remove: function() {
              for (var FF = arguments.length, IF = new Array(FF), sF = 0; sF < FF; sF++) IF[sF] = arguments[sF];
              cF.debug("Removing metas\n", IF), KF = KF.filter((FF => !IF.includes(FF))), oF()
            },
            addListener: FF => {
              cF.debug("Adding metas listener\n", FF), sF.push(FF)
            },
            removeListener: FF => {
              cF.debug("Removing metas listener\n", FF), sF = sF.filter((cF => cF !== FF))
            },
            capture: FF => {
              var cF;
              const KF = void 0 !== IF,
                sF = null !== (cF = IF) && void 0 !== cF ? cF : AF;
              KF || (IF = sF, uF = 0, iF = sF.length);
              try {
                for (; uF < iF;) {
                  const FF = sF[uF++];
                  null === FF || void 0 === FF || FF()
                }
                const cF = yA(bF());
                return null === FF || void 0 === FF || FF(), cF
              } finally {
                KF || (IF = void 0)
              }
            },
            addCaptureListener: FF => {
              AF.push(FF)
            },
            removeCaptureListener: FF => {
              AF = AF.filter((cF => cF !== FF))
            },
            get value() {
              return bF()
            }
          }
        }(0, IF),
        sF = hA(cF, IF, FF, KF),
        AF = gA(cF, IF, FF, KF, sF),
        uF = function(FF, cF, IF, KF, sF, AF) {
          cF.debug("Initializing instrumentations");
          const uF = [];
          return {
            add: function() {
              cF.debug("Adding instrumentations");
              for (var iF = arguments.length, bF = new Array(iF), oF = 0; oF < iF; oF++) bF[oF] = arguments[oF];
              bF.forEach((iF => {
                cF.debug(`Adding "${iF.name}" instrumentation`), uF.some((FF => FF.name === iF.name)) ? cF.warn(`Instrumentation ${iF.name} is already added`) : (iF.unpatchedConsole = FF, iF.internalLogger = cF, iF.config = IF, iF.metas = KF, iF.transports = sF, iF.api = AF, uF.push(iF), iF.initialize())
              }))
            },
            get instrumentations() {
              return [...uF]
            },
            remove: function() {
              cF.debug("Removing instrumentations");
              for (var FF = arguments.length, IF = new Array(FF), KF = 0; KF < FF; KF++) IF[KF] = arguments[KF];
              IF.forEach((FF => {
                var IF, KF;
                cF.debug(`Removing "${FF.name}" instrumentation`);
                const sF = uF.reduce(((cF, IF, KF) => null === cF && IF.name === FF.name ? KF : null), null);
                null !== sF ? (null === (IF = (KF = uF[sF]).destroy) || void 0 === IF || IF.call(KF), uF.splice(sF, 1)) : cF.warn(`Instrumentation "${FF.name}" is not added`)
              }))
            }
          }
        }(cF, IF, FF, KF, sF, AF),
        iF = BF(cF, IF, FF, KF, sF, AF, uF);
      return OA(iF),
        function(FF) {
          FF.transports.add(...FF.config.transports), FF.transports.addBeforeSendHooks(FF.config.beforeSend)
        }(iF),
        function(FF) {
          FF.instrumentations.add(...FF.config.instrumentations)
        }(iF), iF
    }

    function vA(FF) {
      const cF = qA(FF);
      if (cF) return WA(cF)
    }
  },
  8489: function(FF, cF, IF) {
    var KF;
    ! function(sF, AF) {
      var uF = "function",
        iF = "undefined",
        bF = "object",
        oF = "string",
        rF = "major",
        GF = "model",
        kF = "name",
        QF = "type",
        YF = "vendor",
        zF = "version",
        BF = "architecture",
        JF = "console",
        SF = "mobile",
        VF = "tablet",
        tF = "smarttv",
        RF = "wearable",
        pF = "embedded",
        fF = "Amazon",
        MF = "Apple",
        eF = "ASUS",
        DF = "BlackBerry",
        LF = "Browser",
        CF = "Chrome",
        xF = "Firefox",
        aF = "Google",
        qF = "Honor",
        PF = "Huawei",
        TF = "LG",
        dF = "Microsoft",
        XF = "Motorola",
        yF = "Nvidia",
        lF = "OnePlus",
        HF = "Opera",
        OF = "OPPO",
        UF = "Samsung",
        hF = "Sharp",
        mF = "Sony",
        nF = "Xiaomi",
        ZF = "Zebra",
        jF = "Facebook",
        NF = "Chromium OS",
        wF = "Mac OS",
        EF = " Browser",
        gF = function(FF) {
          for (var cF = {}, IF = 0; IF < FF.length; IF++) cF[FF[IF].toUpperCase()] = FF[IF];
          return cF
        },
        WF = function(FF, cF) {
          return typeof FF === oF && -1 !== vF(cF).indexOf(vF(FF))
        },
        vF = function(FF) {
          return FF.toLowerCase()
        },
        Fc = function(FF, cF) {
          if (typeof FF === oF) return FF = FF.replace(/^\s\s*/, ""), typeof cF === iF ? FF : FF.substring(0, 500)
        },
        cc = function(FF, cF) {
          for (var IF, KF, sF, iF, oF, rF, GF = 0; GF < cF.length && !oF;) {
            var kF = cF[GF],
              QF = cF[GF + 1];
            for (IF = KF = 0; IF < kF.length && !oF && kF[IF];)
              if (oF = kF[IF++].exec(FF))
                for (sF = 0; sF < QF.length; sF++) rF = oF[++KF], typeof(iF = QF[sF]) === bF && iF.length > 0 ? 2 === iF.length ? typeof iF[1] == uF ? this[iF[0]] = iF[1].call(this, rF) : this[iF[0]] = iF[1] : 3 === iF.length ? typeof iF[1] !== uF || iF[1].exec && iF[1].test ? this[iF[0]] = rF ? rF.replace(iF[1], iF[2]) : AF : this[iF[0]] = rF ? iF[1].call(this, rF, iF[2]) : AF : 4 === iF.length && (this[iF[0]] = rF ? iF[3].call(this, rF.replace(iF[1], iF[2])) : AF) : this[iF] = rF || AF;
            GF += 2
          }
        },
        Ic = function(FF, cF) {
          for (var IF in cF)
            if (typeof cF[IF] === bF && cF[IF].length > 0) {
              for (var KF = 0; KF < cF[IF].length; KF++)
                if (WF(cF[IF][KF], FF)) return "?" === IF ? AF : IF
            } else if (WF(cF[IF], FF)) return "?" === IF ? AF : IF;
          return cF.hasOwnProperty("*") ? cF["*"] : FF
        },
        Kc = {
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
        sc = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [zF, [kF, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [zF, [kF, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [kF, zF],
            [/opios[\/ ]+([\w\.]+)/i],
            [zF, [kF, HF + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [zF, [kF, HF + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [zF, [kF, HF]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [zF, [kF, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [zF, [kF, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [kF, zF],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [zF, [kF, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [zF, [kF, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [zF, [kF, "UC" + LF]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [zF, [kF, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [zF, [kF, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [zF, [kF, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [zF, [kF, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [zF, [kF, "Smart Lenovo " + LF]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [kF, /(.+)/, "$1 Secure " + LF], zF
            ],
            [/\bfocus\/([\w\.]+)/i],
            [zF, [kF, xF + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [zF, [kF, HF + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [zF, [kF, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [zF, [kF, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [zF, [kF, HF + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [zF, [kF, "MIUI" + EF]],
            [/fxios\/([\w\.-]+)/i],
            [zF, [kF, xF]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [zF, [kF, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [kF, /(.+)/, "$1Browser"], zF
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [kF, /(.+)/, "$1" + EF], zF
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [zF, [kF, UF + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [zF, [kF, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [kF, "Sogou Mobile"], zF
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [kF, zF],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [kF],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [zF, kF],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [kF, jF], zF
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [kF, zF],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [zF, [kF, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [zF, [kF, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [zF, [kF, CF + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [kF, CF + " WebView"], zF
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [zF, [kF, "Android " + LF]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [kF, zF],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [zF, [kF, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [zF, kF],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [kF, [zF, Ic, {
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
            [kF, zF],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [kF, "Netscape"], zF
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [kF, zF],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [zF, [kF, xF + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [kF, [zF, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [kF, [zF, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [BF, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [BF, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [BF, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [BF, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [BF, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [BF, /ower/, "", vF]
            ],
            [/ sun4\w[;\)]/i],
            [
              [BF, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [BF, vF]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [GF, [YF, UF],
              [QF, VF]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [GF, [YF, UF],
              [QF, SF]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [GF, [YF, MF],
              [QF, SF]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [GF, [YF, MF],
              [QF, VF]
            ],
            [/(macintosh);/i],
            [GF, [YF, MF]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [GF, [YF, hF],
              [QF, SF]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [GF, [YF, qF],
              [QF, VF]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [GF, [YF, qF],
              [QF, SF]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [GF, [YF, PF],
              [QF, VF]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [GF, [YF, PF],
              [QF, SF]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [GF, /_/g, " "],
              [YF, nF],
              [QF, VF]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [GF, /_/g, " "],
              [YF, nF],
              [QF, SF]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [GF, [YF, OF],
              [QF, SF]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [GF, [YF, Ic, {
                OnePlus: ["304", "403", "203"],
                "*": OF
              }],
              [QF, VF]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [GF, [YF, "Vivo"],
              [QF, SF]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [GF, [YF, "Realme"],
              [QF, SF]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [GF, [YF, XF],
              [QF, SF]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [GF, [YF, XF],
              [QF, VF]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [GF, [YF, TF],
              [QF, VF]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [GF, [YF, TF],
              [QF, SF]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [GF, [YF, "Lenovo"],
              [QF, VF]
            ],
            [/(nokia) (t[12][01])/i],
            [YF, GF, [QF, VF]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [GF, /_/g, " "],
              [QF, SF],
              [YF, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [GF, [YF, aF],
              [QF, VF]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [GF, [YF, aF],
              [QF, SF]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [GF, [YF, mF],
              [QF, SF]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [GF, "Xperia Tablet"],
              [YF, mF],
              [QF, VF]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [GF, [YF, lF],
              [QF, SF]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [GF, [YF, fF],
              [QF, VF]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [GF, /(.+)/g, "Fire Phone $1"],
              [YF, fF],
              [QF, SF]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [GF, YF, [QF, VF]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [GF, [YF, DF],
              [QF, SF]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [GF, [YF, eF],
              [QF, VF]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [GF, [YF, eF],
              [QF, SF]
            ],
            [/(nexus 9)/i],
            [GF, [YF, "HTC"],
              [QF, VF]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [YF, [GF, /_/g, " "],
              [QF, SF]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [GF, [YF, "TCL"],
              [QF, VF]
            ],
            [/(itel) ((\w+))/i],
            [
              [YF, vF], GF, [QF, Ic, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [GF, [YF, "Acer"],
              [QF, VF]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [GF, [YF, "Meizu"],
              [QF, SF]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [GF, [YF, "Ulefone"],
              [QF, SF]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [GF, [YF, "Energizer"],
              [QF, SF]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [GF, [YF, "Cat"],
              [QF, SF]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [GF, [YF, "Smartfren"],
              [QF, SF]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [GF, [YF, "Nothing"],
              [QF, SF]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [GF, [YF, "Archos"],
              [QF, VF]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [GF, [YF, "Archos"],
              [QF, SF]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [YF, GF, [QF, VF]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [YF, GF, [QF, SF]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [YF, GF, [QF, VF]],
            [/(surface duo)/i],
            [GF, [YF, dF],
              [QF, VF]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [GF, [YF, "Fairphone"],
              [QF, SF]
            ],
            [/(u304aa)/i],
            [GF, [YF, "AT&T"],
              [QF, SF]
            ],
            [/\bsie-(\w*)/i],
            [GF, [YF, "Siemens"],
              [QF, SF]
            ],
            [/\b(rct\w+) b/i],
            [GF, [YF, "RCA"],
              [QF, VF]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [GF, [YF, "Dell"],
              [QF, VF]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [GF, [YF, "Verizon"],
              [QF, VF]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [GF, [YF, "Barnes & Noble"],
              [QF, VF]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [GF, [YF, "NuVision"],
              [QF, VF]
            ],
            [/\b(k88) b/i],
            [GF, [YF, "ZTE"],
              [QF, VF]
            ],
            [/\b(nx\d{3}j) b/i],
            [GF, [YF, "ZTE"],
              [QF, SF]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [GF, [YF, "Swiss"],
              [QF, SF]
            ],
            [/\b(zur\d{3}) b/i],
            [GF, [YF, "Swiss"],
              [QF, VF]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [GF, [YF, "Zeki"],
              [QF, VF]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [YF, "Dragon Touch"], GF, [QF, VF]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [GF, [YF, "Insignia"],
              [QF, VF]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [GF, [YF, "NextBook"],
              [QF, VF]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [YF, "Voice"], GF, [QF, SF]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [YF, "LvTel"], GF, [QF, SF]
            ],
            [/\b(ph-1) /i],
            [GF, [YF, "Essential"],
              [QF, SF]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [GF, [YF, "Envizen"],
              [QF, VF]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [GF, [YF, "MachSpeed"],
              [QF, VF]
            ],
            [/\btu_(1491) b/i],
            [GF, [YF, "Rotor"],
              [QF, VF]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [GF, [YF, yF],
              [QF, VF]
            ],
            [/(sprint) (\w+)/i],
            [YF, GF, [QF, SF]],
            [/(kin\.[onetw]{3})/i],
            [
              [GF, /\./g, " "],
              [YF, dF],
              [QF, SF]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [GF, [YF, ZF],
              [QF, VF]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [GF, [YF, ZF],
              [QF, SF]
            ],
            [/smart-tv.+(samsung)/i],
            [YF, [QF, tF]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [GF, /^/, "SmartTV"],
              [YF, UF],
              [QF, tF]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [YF, TF],
              [QF, tF]
            ],
            [/(apple) ?tv/i],
            [YF, [GF, MF + " TV"],
              [QF, tF]
            ],
            [/crkey/i],
            [
              [GF, CF + "cast"],
              [YF, aF],
              [QF, tF]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [GF, [YF, fF],
              [QF, tF]
            ],
            [/(shield \w+ tv)/i],
            [GF, [YF, yF],
              [QF, tF]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [GF, [YF, hF],
              [QF, tF]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [GF, [YF, mF],
              [QF, tF]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [GF, [YF, nF],
              [QF, tF]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [YF, GF, [QF, tF]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [YF, Fc],
              [GF, Fc],
              [QF, tF]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [GF, [QF, tF]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [QF, tF]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [YF, GF, [QF, JF]],
            [/droid.+; (shield)( bui|\))/i],
            [GF, [YF, yF],
              [QF, JF]
            ],
            [/(playstation \w+)/i],
            [GF, [YF, mF],
              [QF, JF]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [GF, [YF, dF],
              [QF, JF]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [GF, [YF, UF],
              [QF, RF]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [YF, GF, [QF, RF]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [GF, [YF, OF],
              [QF, RF]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [GF, [YF, MF],
              [QF, RF]
            ],
            [/(opwwe\d{3})/i],
            [GF, [YF, lF],
              [QF, RF]
            ],
            [/(moto 360)/i],
            [GF, [YF, XF],
              [QF, RF]
            ],
            [/(smartwatch 3)/i],
            [GF, [YF, mF],
              [QF, RF]
            ],
            [/(g watch r)/i],
            [GF, [YF, TF],
              [QF, RF]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [GF, [YF, ZF],
              [QF, RF]
            ],
            [/droid.+; (glass) \d/i],
            [GF, [YF, aF],
              [QF, RF]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [YF, GF, [QF, RF]],
            [/; (quest( \d| pro)?)/i],
            [GF, [YF, jF],
              [QF, RF]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [YF, [QF, pF]],
            [/(aeobc)\b/i],
            [GF, [YF, fF],
              [QF, pF]
            ],
            [/(homepod).+mac os/i],
            [GF, [YF, MF],
              [QF, pF]
            ],
            [/windows iot/i],
            [
              [QF, pF]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [GF, [QF, SF]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [GF, [QF, VF]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [QF, VF]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [QF, SF]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [GF, [YF, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [zF, [kF, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [kF, zF],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [zF, [kF, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [kF, zF],
            [/ladybird\//i],
            [
              [kF, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [zF, kF]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [kF, zF],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [kF, [zF, Ic, Kc]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [zF, Ic, Kc],
              [kF, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [zF, /_/g, "."],
              [kF, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [kF, wF],
              [zF, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [zF, kF],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [kF, /(.+)/, "$1 Touch"], zF
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [kF, zF],
            [/\(bb(10);/i],
            [zF, [kF, DF]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [zF, [kF, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [zF, [kF, xF + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [zF, [kF, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [zF, [kF, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [zF, [kF, CF + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [kF, NF], zF
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [kF, zF],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [kF, "Solaris"], zF
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [kF, zF]
          ]
        },
        Ac = function(FF, cF) {
          if (typeof FF === bF && (cF = FF, FF = AF), !(this instanceof Ac)) return new Ac(FF, cF).getResult();
          var IF = typeof sF !== iF && sF.navigator ? sF.navigator : AF,
            KF = FF || (IF && IF.userAgent ? IF.userAgent : ""),
            JF = IF && IF.userAgentData ? IF.userAgentData : AF,
            tF = cF ? function(FF, cF) {
              var IF = {};
              for (var KF in FF) cF[KF] && cF[KF].length % 2 === 0 ? IF[KF] = cF[KF].concat(FF[KF]) : IF[KF] = FF[KF];
              return IF
            }(sc, cF) : sc,
            RF = IF && IF.userAgent == KF;
          return this.getBrowser = function() {
            var FF, cF = {};
            return cF[kF] = AF, cF[zF] = AF, cc.call(cF, KF, tF.browser), cF[rF] = typeof(FF = cF[zF]) === oF ? FF.replace(/[^\d\.]/g, "").split(".")[0] : AF, RF && IF && IF.brave && typeof IF.brave.isBrave == uF && (cF[kF] = "Brave"), cF
          }, this.getCPU = function() {
            var FF = {};
            return FF[BF] = AF, cc.call(FF, KF, tF.cpu), FF
          }, this.getDevice = function() {
            var FF = {};
            return FF[YF] = AF, FF[GF] = AF, FF[QF] = AF, cc.call(FF, KF, tF.device), RF && !FF[QF] && JF && JF.mobile && (FF[QF] = SF), RF && "Macintosh" == FF[GF] && IF && typeof IF.standalone !== iF && IF.maxTouchPoints && IF.maxTouchPoints > 2 && (FF[GF] = "iPad", FF[QF] = VF), FF
          }, this.gY = function() {
            var FF = {};
            return FF[kF] = AF, FF[zF] = AF, cc.call(FF, KF, tF.engine), FF
          }, this.getOS = function() {
            var FF = {};
            return FF[kF] = AF, FF[zF] = AF, cc.call(FF, KF, tF.os), RF && !FF[kF] && JF && JF.platform && "Unknown" != JF.platform && (FF[kF] = JF.platform.replace(/chrome os/i, NF).replace(/macos/i, wF)), FF
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.gY(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return KF
          }, this.setUA = function(FF) {
            return KF = typeof FF === oF && FF.length > 500 ? Fc(FF, 500) : FF, this
          }, this.setUA(KF), this
        };
      Ac.VERSION = "1.0.41", Ac.BROWSER = gF([kF, zF, rF]), Ac.CPU = gF([BF]), Ac.DEVICE = gF([GF, YF, QF, JF, SF, tF, VF, RF, pF]), Ac.ENGINE = Ac.OS = gF([kF, zF]), typeof cF !== iF ? (FF.exports && (cF = FF.exports = Ac), cF.UAParser = Ac) : IF.amdO ? (KF = function() {
        return Ac
      }.call(cF, IF, cF, FF)) === AF || (FF.exports = KF) : typeof sF !== iF && (sF.UAParser = Ac);
      var uc = typeof sF !== iF && (sF.jQuery || sF.Zepto);
      if (uc && !uc.ua) {
        var ic = new Ac;
        uc.ua = ic.getResult(), uc.ua.get = function() {
          return ic.getUA()
        }, uc.ua.set = function(FF) {
          ic.setUA(FF);
          var cF = ic.getResult();
          for (var IF in cF) uc.ua[IF] = cF[IF]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);