export const id = 42;
export const ids = [42];
export const modules = {
  10483: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BaseExtension: () => Ue,
      BaseInstrumentation: () => je,
      BaseTransport: () => UO,
      CSPInstrumentation: () => XF,
      ConsoleInstrumentation: () => Ze,
      ConsoleTransport: () => OO,
      EVENT_CLICK: () => tj,
      EVENT_NAVIGATION: () => Hj,
      EVENT_ROUTE_CHANGE: () => Nj,
      EVENT_SESSION_EXTEND: () => Sj,
      EVENT_SESSION_RESUME: () => Lj,
      EVENT_SESSION_START: () => Rj,
      EVENT_VIEW_CHANGED: () => Dj,
      ErrorsInstrumentation: () => Ye,
      FetchTransport: () => LO,
      InternalLoggerLevel: () => mj,
      LogLevel: () => te,
      MAX_SESSION_PERSISTENCE_TIME: () => TU,
      NavigationInstrumentation: () => CF,
      Observable: () => fe,
      PerformanceInstrumentation: () => xn,
      PersistentSessionsManager: () => hj,
      SESSION_EXPIRATION_TIME: () => OU,
      SESSION_INACTIVITY_TIME: () => pU,
      STORAGE_KEY: () => FU,
      SessionInstrumentation: () => ne,
      TransportItemType: () => jO,
      UserActionInstrumentation: () => NF,
      UserActionState: () => zF,
      VERSION: () => ee,
      ViewInstrumentation: () => Ge,
      VolatileSessionsManager: () => Vj,
      WebVitalsInstrumentation: () => In,
      allLogLevels: () => De,
      browserMeta: () => xF,
      buildStackFrame: () => Fe,
      captureMetas: () => yO,
      createInternalLogger: () => oO,
      createPromiseBuffer: () => WO,
      createSession: () => PF,
      deepEqual: () => fj,
      defaultEventDomain: () => nU,
      defaultExceptionType: () => ce,
      defaultGlobalObjectKey: () => EO,
      defaultInternalLoggerLevel: () => sj,
      defaultLogLevel: () => He,
      faro: () => WU,
      genShortID: () => zj,
      getCurrentTimestamp: () => Jj,
      getDataFromSafariExtensions: () => Ae,
      getIgnoreUrls: () => bU,
      getInternalFaroFromGlobalObject: () => AU,
      getStackFramesFromError: () => Je,
      getTransportBody: () => FO,
      getUrlFromResource: () => xU,
      getWebInstrumentations: () => mF,
      globalObject: () => qU,
      initializeFaro: () => Up,
      internalGlobalObjectKey: () => uU,
      isArray: () => EU,
      isBoolean: () => cU,
      isDomError: () => yU,
      isDomException: () => iU,
      isElement: () => QU,
      isElementDefined: () => gU,
      isEmpty: () => sU,
      isError: () => hU,
      isErrorDefined: () => GU,
      isErrorEvent: () => VU,
      isEvent: () => IU,
      isEventDefined: () => YU,
      isFunction: () => oU,
      isInstanceOf: () => tU,
      isInt: () => SU,
      isInternalFaroOnGlobalObject: () => JU,
      isMap: () => mU,
      isMapDefined: () => CU,
      isNull: () => DU,
      isNumber: () => LU,
      isObject: () => XU,
      isPrimitive: () => rU,
      isRegExp: () => BU,
      isString: () => RU,
      isSymbol: () => NU,
      isSyntheticEvent: () => kU,
      isThenable: () => ZU,
      isToString: () => fU,
      isTypeof: () => zU,
      isUndefined: () => HU,
      makeCoreConfig: () => rO,
      noop: () => Cj,
      osMeta: () => vF,
      parseStacktrace: () => We,
      sdkMeta: () => dF,
      setInternalFaroOnGlobalObject: () => lU,
      transportItemTypeToBodyKey: () => eO,
      unknownString: () => Ie,
      userActionDataAttribute: () => vn,
      userActionTimeoutDataAttribute: () => Pn
    });
    const nU = "browser",
      FU = "com.grafana.faro.session",
      OU = 144e5,
      pU = 9e5,
      KU = 1e3,
      TU = pU,
      wU = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: TU
      };
    const qU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof eU.g ? eU.g : "undefined" !== typeof self ? self : void 0;
    const uU = "_faroInternal";

    function AU() {
      return qU[uU]
    }

    function lU(UU) {
      UU.config.isolate ? UU.internalLogger.debug("Skipping registering internal Faro instance on global object") : (UU.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(qU, uU, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: UU
      }))
    }

    function JU() {
      return uU in qU
    }
    let WU = {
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

    function aU(UU, jU, eU, nU, FU, OU, pU) {
      return jU.debug("Initializing Faro"), WU = {
          api: OU,
          config: eU,
          instrumentations: pU,
          internalLogger: jU,
          metas: nU,
          pause: FU.pause,
          transports: FU,
          unpatchedConsole: UU,
          unpause: FU.unpause
        }, lU(WU),
        function(UU) {
          if (UU.config.preventGlobalExposure) UU.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (UU.internalLogger.debug(`Registering public faro reference in the global scope using "${UU.config.globalObjectKey}" key`), UU.config.globalObjectKey in qU) return void UU.internalLogger.warn(`Skipping global registration due to key "${UU.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(qU, UU.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: UU
            })
          }
        }(WU), WU
    }

    function zU(UU, jU) {
      return typeof UU === jU
    }

    function fU(UU, jU) {
      return Object.prototype.toString.call(UU) === `[object ${jU}]`
    }

    function tU(UU, jU) {
      try {
        return UU instanceof jU
      } catch (eU) {
        return !1
      }
    }
    const HU = UU => zU(UU, "undefined"),
      DU = UU => zU(UU, "null"),
      RU = UU => zU(UU, "string"),
      LU = UU => zU(UU, "number") && !isNaN(UU) || zU(UU, "bigint"),
      SU = UU => LU(UU) && Number.isInteger(UU),
      cU = UU => zU(UU, "boolean"),
      NU = UU => zU(UU, "symbol"),
      XU = UU => !DU(UU) && zU(UU, "object"),
      oU = UU => zU(UU, "function"),
      EU = UU => fU(UU, "Array"),
      BU = UU => fU(UU, "RegExp"),
      ZU = UU => oU(null === UU || void 0 === UU ? void 0 : UU.then),
      rU = UU => !XU(UU) && !oU(UU),
      YU = "undefined" !== typeof Event,
      IU = UU => YU && tU(UU, Event),
      GU = "undefined" !== typeof Error,
      hU = UU => GU && tU(UU, Error),
      VU = UU => fU(UU, "ErrorEvent"),
      yU = UU => fU(UU, "DOMError"),
      iU = UU => fU(UU, "DOMException"),
      gU = "undefined" !== typeof Element,
      QU = UU => gU && tU(UU, Element),
      CU = "undefined" !== typeof Map,
      mU = UU => CU && tU(UU, Map),
      kU = UU => XU(UU) && "nativeEvent" in UU && "preventDefault" in UU && "stopPropagation" in UU;

    function sU(UU) {
      return null == UU || (EU(UU) || RU(UU) ? 0 === UU.length : !!XU(UU) && 0 === Object.keys(UU).length)
    }

    function bU() {
      return WU.transports.transports.flatMap((UU => UU.getIgnoreUrls()))
    }

    function MU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return bU().some((jU => UU && null != UU.match(jU)))
    }

    function xU(UU) {
      return RU(UU) ? UU : UU instanceof URL ? UU.href : !sU(UU) && oU(null === UU || void 0 === UU ? void 0 : UU.toString) ? UU.toString() : void 0
    }
    const vU = "sessionStorage",
      PU = "localStorage";

    function dU(UU) {
      try {
        let jU;
        jU = window[UU];
        const eU = "__faro_storage_test__";
        return jU.setItem(eU, eU), jU.removeItem(eU), !0
      } catch (eU) {
        var jU;
        return null === (jU = WU.internalLogger) || void 0 === jU || jU.info(`Web storage of type ${UU} is not available. Reason: ${eU}`), !1
      }
    }

    function Uj(UU, jU) {
      return Oj(jU) ? window[jU].getItem(UU) : null
    }

    function jj(UU, jU, eU) {
      if (Oj(eU)) try {
        window[eU].setItem(UU, jU)
      } catch (nU) {}
    }

    function ej(UU, jU) {
      Oj(jU) && window[jU].removeItem(UU)
    }
    const nj = dU(PU),
      Fj = dU(vU);

    function Oj(UU) {
      return UU === PU ? nj : UU === vU && Fj
    }

    function pj(UU) {
      return pj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pj(UU)
    }

    function Kj(UU) {
      var jU = function(UU, jU) {
        if ("object" != pj(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != pj(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == pj(jU) ? jU : jU + ""
    }

    function Tj(UU, jU, eU) {
      return (jU = Kj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function wj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function qj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? wj(Object(eU), !0).forEach((function(jU) {
          Tj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : wj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function uj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
      var jU, eU, nU;
      const FU = UU.config.sessionTracking,
        OU = null !== (jU = null !== (eU = null === FU || void 0 === FU || null === (nU = FU.sampler) || void 0 === nU ? void 0 : nU.call(FU, {
          metas: UU.metas.value
        })) && void 0 !== eU ? eU : null === FU || void 0 === FU ? void 0 : FU.samplingRate) && void 0 !== jU ? jU : 1,
        pU = "number" === typeof OU ? function(UU) {
          return Math.min(1, Math.max(0, UU))
        }(OU) : 0;
      if (!(pU > 0)) return !1;
      if (1 === pU) return !0;
      try {
        const UU = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === UU || void 0 === UU ? void 0 : UU.getRandomValues)) {
          const jU = new Uint32Array(1);
          return UU.getRandomValues(jU), jU[0] / Math.pow(2, 32) < pU
        }
      } catch (KU) {}
      return Math.random() < pU
    }

    function Aj() {
      return Date.now()
    }

    function lj() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Jj() {
      return (new Date).toISOString()
    }

    function Wj(UU) {
      return new Date(UU).toISOString()
    }
    const aj = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function zj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const jU = new Uint32Array(UU),
        eU = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === eU || void 0 === eU ? void 0 : eU.getRandomValues) eU.getRandomValues(jU);
      else
        for (let FU = 0; FU < UU; FU++) jU[FU] = Math.floor(4294967296 * Math.random());
      let nU = "";
      for (let FU = 0; FU < UU; FU++) nU += aj[jU[FU] % 59];
      return nU
    }

    function fj(UU, jU) {
      if (UU === jU) return !0;
      if (zU(UU, "number") && isNaN(UU)) return zU(jU, "number") && isNaN(jU);
      const eU = EU(UU),
        nU = EU(jU);
      if (eU !== nU) return !1;
      if (eU && nU) {
        const eU = UU.length;
        if (eU !== jU.length) return !1;
        for (let nU = eU; 0 !== nU--;)
          if (!fj(UU[nU], jU[nU])) return !1;
        return !0
      }
      const FU = XU(UU),
        OU = XU(jU);
      if (FU !== OU) return !1;
      if (UU && jU && FU && OU) {
        const eU = Object.keys(UU),
          nU = Object.keys(jU);
        if (eU.length !== nU.length) return !1;
        for (let UU of eU)
          if (!nU.includes(UU)) return !1;
        for (let FU of eU)
          if (!fj(UU[FU], jU[FU])) return !1;
        return !0
      }
      return !1
    }
    const tj = "click",
      Hj = "navigation",
      Dj = "view_changed",
      Rj = "session_start",
      Lj = "session_resume",
      Sj = "session_extend",
      cj = "service_name_override",
      Nj = "route_change";

    function Xj() {
      let {
        sessionId: UU,
        started: jU,
        lastActivity: eU,
        isSampled: nU = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU;
      var OU;
      const pU = Aj(),
        KU = null === (OU = FU.config) || void 0 === OU || null === (OU = OU.sessionTracking) || void 0 === OU ? void 0 : OU.generateSessionId;
      return null == UU && (UU = "function" === typeof KU ? KU() : zj()), {
        sessionId: UU,
        lastActivity: null !== eU && void 0 !== eU ? eU : pU,
        started: null !== jU && void 0 !== jU ? jU : pU,
        isSampled: nU
      }
    }

    function oj(UU) {
      if (null == UU) return !1;
      const jU = Aj();
      return jU - UU.started < 144e5 && jU - UU.lastActivity < pU
    }

    function Ej(UU) {
      let {
        fetchUserSession: jU,
        storeUserSession: eU,
        adoptSession: nU,
        updateInterval: FU = 0
      } = UU, KU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU, TU = 0;
      return function() {
        let {
          forceSessionExtend: UU = !1,
          refreshActivity: wU = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var qU, uU;
        if (!jU || !eU) return;
        const AU = Aj();
        if (!UU && AU < TU && TU - AU <= FU) return;
        const lU = KU.config.sessionTracking,
          JU = null === lU || void 0 === lU ? void 0 : lU.persistent;
        if (JU && !nj || !JU && !Fj) return;
        const WU = jU();
        if (TU = Math.min(AU + FU, (null !== (qU = null === WU || void 0 === WU ? void 0 : WU.started) && void 0 !== qU ? qU : AU) + OU, (null !== (uU = null === WU || void 0 === WU ? void 0 : WU.lastActivity) && void 0 !== uU ? uU : AU) + pU), !1 === UU && oj(WU)) {
          var aU;
          wU && eU(qj(qj({}, WU), {}, {
            lastActivity: AU
          }));
          const UU = null === (aU = KU.metas.value.session) || void 0 === aU ? void 0 : aU.id;
          null != nU && null != WU.sessionMeta && WU.sessionId !== UU && nU(WU.sessionMeta)
        } else {
          var zU, fU, tU;
          let UU = Zj(Xj({
            isSampled: uj(KU)
          }, KU), WU, KU);
          TU = AU + FU, eU(UU), null === (zU = KU.api) || void 0 === zU || zU.setSession(UU.sessionMeta), null === lU || void 0 === lU || null === (fU = lU.onSessionChange) || void 0 === fU || fU.call(lU, null !== (tU = null === WU || void 0 === WU ? void 0 : WU.sessionMeta) && void 0 !== tU ? tU : null, UU.sessionMeta)
        }
      }
    }

    function Bj(UU) {
      let jU, {
          fetchUserSession: eU,
          storeUserSession: nU,
          updateInterval: FU = 0
        } = UU,
        OU = 0;
      return UU => {
        const pU = Aj();
        if (UU === jU && pU < OU && OU - pU <= FU) return;
        jU = UU, OU = pU + FU;
        const KU = eU();
        (null === KU || void 0 === KU ? void 0 : KU.sessionId) === UU && oj(KU) && nU(qj(qj({}, KU), {}, {
          lastActivity: pU
        }))
      }
    }

    function Zj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WU;
      var nU, FU, OU, pU, KU, TU;
      const wU = qj(qj({}, UU), {}, {
          sessionMeta: {
            id: UU.sessionId,
            attributes: Yj(qj(qj(qj({}, null === (nU = eU.config.sessionTracking) || void 0 === nU || null === (nU = nU.session) || void 0 === nU ? void 0 : nU.attributes), null !== (FU = null === (OU = eU.metas.value.session) || void 0 === OU ? void 0 : OU.attributes) && void 0 !== FU ? FU : {}), {}, {
              isSampled: UU.isSampled.toString()
            }))
          }
        }),
        qU = null !== (pU = null === (KU = eU.metas.value.session) || void 0 === KU ? void 0 : KU.overrides) && void 0 !== pU ? pU : null === jU || void 0 === jU || null === (TU = jU.sessionMeta) || void 0 === TU ? void 0 : TU.overrides;
      sU(qU) || (wU.sessionMeta.overrides = qU);
      const uU = null === jU || void 0 === jU ? void 0 : jU.sessionId;
      return null != uU && (wU.sessionMeta.attributes.previousSession = uU), wU
    }

    function rj(UU) {
      let {
        fetchUserSession: jU,
        storeUserSession: eU
      } = UU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU, FU = !1;
      return function(UU) {
        if (FU) return;
        const OU = UU.session,
          pU = jU();
        let KU = null === OU || void 0 === OU ? void 0 : OU.id;
        const TU = null === OU || void 0 === OU ? void 0 : OU.attributes,
          wU = null === OU || void 0 === OU ? void 0 : OU.overrides,
          qU = null === pU || void 0 === pU ? void 0 : pU.sessionMeta,
          uU = null === qU || void 0 === qU ? void 0 : qU.overrides,
          AU = !!wU && !fj(wU, uU),
          lU = !!TU && !fj(TU, null === qU || void 0 === qU ? void 0 : qU.attributes);
        if (OU && KU !== (null === pU || void 0 === pU ? void 0 : pU.sessionId) || lU || AU) {
          var JU, WU;
          const UU = null != pU && KU === pU.sessionId,
            jU = Zj(UU ? pU : Xj({
              sessionId: KU,
              isSampled: uj(nU)
            }, nU), pU, nU),
            OU = null === pU || void 0 === pU || null === (JU = pU.sessionMeta) || void 0 === JU || null === (JU = JU.attributes) || void 0 === JU ? void 0 : JU.previousSession;
          UU && null != OU && OU !== jU.sessionId && (jU.sessionMeta.attributes.previousSession = OU), (null === (WU = jU.sessionMeta.attributes) || void 0 === WU ? void 0 : WU.previousSession) === jU.sessionId && delete jU.sessionMeta.attributes.previousSession, eU(jU),
            function(UU, jU) {
              let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var FU, OU, pU;
              if (!jU) return;
              const KU = eU.serviceName,
                TU = null !== (FU = null !== (OU = nU.serviceName) && void 0 !== OU ? OU : null === (pU = UU.metas.value.app) || void 0 === pU ? void 0 : pU.name) && void 0 !== FU ? FU : "";
              KU && KU !== TU && UU.api.pushEvent(cj, {
                serviceName: KU,
                previousServiceName: TU
              })
            }(nU, AU, wU, uU), FU = !0;
          try {
            nU.api.setSession(jU.sessionMeta)
          } finally {
            FU = !1
          }
        }
      }
    }

    function Yj(UU) {
      const jU = {};
      for (const eU of Object.keys(UU)) {
        const nU = UU[eU];
        void 0 !== nU && (jU[eU] = nU)
      }
      return jU
    }

    function Ij() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== UU && void 0 !== UU ? UU : {}, function() {
        const UU = new WeakSet;
        return function(jU, eU) {
          if (XU(eU) && null !== eU) {
            if (UU.has(eU)) return null;
            UU.add(eU)
          }
          return eU
        }
      }())
    }

    function Gj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jU = {};
      for (const [eU, nU] of Object.entries(UU)) jU[eU] = XU(nU) && null !== nU ? Ij(nU) : String(nU);
      return jU
    }
    var hj = class UU {
      constructor() {
        var jU = this;
        let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
        this.context = eU, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = UU => {
          this.adopting = !0;
          try {
            var jU;
            null === (jU = this.context.api) || void 0 === jU || jU.setSession(UU)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Bj({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: KU
        }), this.updateUserSession = Ej({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: KU
        }, eU), this.init()
      }
      static removeUserSession() {
        ej(FU, UU.storageTypeLocal)
      }
      static storeUserSession(jU) {
        jj(FU, Ij(jU), UU.storageTypeLocal)
      }
      static fetchUserSession() {
        const jU = Uj(FU, UU.storageTypeLocal);
        return jU ? JSON.parse(jU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const jU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            jU && this.recordActivity(jU)
          }
        })), this.context.metas.addListener(rj({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    hj.storageTypeLocal = PU;
    var Vj = class UU {
      constructor() {
        var jU = this;
        let eU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
        this.context = eU, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Bj({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: KU
        }), this.updateUserSession = Ej({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: KU
        }, eU), this.init()
      }
      static removeUserSession() {
        ej(FU, UU.storageTypeSession)
      }
      static storeUserSession(jU) {
        jj(FU, Ij(jU), UU.storageTypeSession)
      }
      static fetchUserSession() {
        const jU = Uj(FU, UU.storageTypeSession);
        return jU ? JSON.parse(jU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const jU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            jU && this.recordActivity(jU)
          }
        })), this.context.metas.addListener(rj({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    Vj.storageTypeSession = vU;
    const yj = new WeakMap;

    function ij(UU) {
      let jU = yj.get(UU);
      if (!jU) {
        let eU = [],
          nU = [];
        jU = {
          addSessionUpdateListener: UU => {
            eU.push(UU)
          },
          removeSessionUpdateListener: UU => {
            eU = eU.filter((jU => jU !== UU))
          },
          notifySessionUpdate: UU => {
            eU.forEach((jU => jU(UU)))
          },
          shouldCapture: () => nU.every((UU => UU())),
          addCaptureFilter: UU => {
            nU.push(UU)
          },
          removeCaptureFilter: UU => {
            nU = nU.filter((jU => jU !== UU))
          }
        }, yj.set(UU, jU)
      }
      return jU
    }
    var gj = class {
      constructor(UU, jU, eU) {
        this.metas = UU, this.transports = jU, this.onActivate = eU, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = UU => {
          var jU, eU, nU;
          const FU = this.pending;
          var OU, pU;
          if ("overrides" === UU.type) return void(this.pending = {
            reset: null !== (OU = null === FU || void 0 === FU ? void 0 : FU.reset) && void 0 !== OU && OU,
            inheritOverrides: null === (pU = null === FU || void 0 === FU ? void 0 : FU.inheritOverrides) || void 0 === pU || pU,
            session: qj(qj({}, null === FU || void 0 === FU ? void 0 : FU.session), {}, {
              overrides: qj(qj({}, null === FU || void 0 === FU ? void 0 : FU.session.overrides), UU.overrides)
            })
          });
          const KU = UU.session,
            TU = sU(KU) || null != KU && "id" in KU && !KU.id,
            wU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.overrides) && void 0 !== jU ? jU : null === FU || void 0 === FU ? void 0 : FU.session.overrides;
          this.pending = {
            reset: TU || !(null === KU || void 0 === KU ? void 0 : KU.id) && null !== (eU = null === FU || void 0 === FU ? void 0 : FU.reset) && void 0 !== eU && eU,
            inheritOverrides: !(!UU.overrides && void 0 !== (null === KU || void 0 === KU ? void 0 : KU.overrides)) && (null === (nU = null === FU || void 0 === FU ? void 0 : FU.inheritOverrides) || void 0 === nU || nU),
            session: {
              id: null === KU || void 0 === KU ? void 0 : KU.id,
              attributes: (null === KU || void 0 === KU ? void 0 : KU.attributes) && qj({}, KU.attributes),
              overrides: UU.overrides ? qj(qj({}, null === FU || void 0 === FU ? void 0 : FU.session.overrides), UU.overrides) : wU && qj({}, wU)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var UU, jU;
        this.waiting = !0, ij(this.metas).addSessionUpdateListener(this.recordUpdate), ij(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (UU = (jU = this.metas).addCaptureListener) || void 0 === UU || UU.call(jU, this.activate), this.activate()
      }
      destroy() {
        var UU, jU;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), ij(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (UU = (jU = this.metas).removeCaptureListener) || void 0 === UU || UU.call(jU, this.activate), ij(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Qj(UU) {
      return (null === UU || void 0 === UU ? void 0 : UU.persistent) ? hj : Vj
    }

    function Cj() {}
    let mj = function(UU) {
      return UU[UU.OFF = 0] = "OFF", UU[UU.ERROR = 1] = "ERROR", UU[UU.WARN = 2] = "WARN", UU[UU.INFO = 3] = "INFO", UU[UU.VERBOSE = 4] = "VERBOSE", UU
    }({});
    const kj = {
        debug: Cj,
        error: Cj,
        info: Cj,
        prefix: "Faro",
        warn: Cj
      },
      sj = 1;

    function bj(UU) {
      return bj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, bj(UU)
    }

    function Mj(UU) {
      var jU = function(UU, jU) {
        if ("object" != bj(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != bj(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == bj(jU) ? jU : jU + ""
    }

    function xj(UU, jU, eU) {
      return (jU = Mj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function vj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function Pj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? vj(Object(eU), !0).forEach((function(jU) {
          xj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : vj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }
    const dj = Pj({}, console);
    var Ue = class {
        constructor() {
          this.unpatchedConsole = dj, this.internalLogger = kj, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.internalLogger.debug(`${this.name}\n`, ...jU)
        }
        logInfo() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.internalLogger.info(`${this.name}\n`, ...jU)
        }
        logWarn() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.internalLogger.warn(`${this.name}\n`, ...jU)
        }
        logError() {
          for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
          this.internalLogger.error(`${this.name}\n`, ...jU)
        }
      },
      je = class extends Ue {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ee = "2.12.1";
    var ne = class extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ee, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(UU) {
        var jU;
        const eU = UU.session;
        if (eU && eU.id !== (null === (jU = this.notifiedSession) || void 0 === jU ? void 0 : jU.id)) {
          var nU;
          if (this.isAdoptingSession()) return void(this.notifiedSession = eU);
          if (this.notifiedSession && this.notifiedSession.id === (null === (nU = eU.attributes) || void 0 === nU ? void 0 : nU.previousSession)) return this.api.pushEvent(Sj, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = eU);
          this.notifiedSession = eU, this.api.pushEvent(Rj, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(UU, jU, eU) {
        const nU = null === eU || void 0 === eU ? void 0 : eU.session;
        let FU, OU, pU = UU.fetchUserSession();
        if (jU.persistent && jU.maxSessionPersistenceTime && pU) {
          const UU = Aj();
          pU.lastActivity < UU - jU.maxSessionPersistenceTime && (hj.removeUserSession(), pU = null)
        }
        const KU = oj(pU);
        if ((null === eU || void 0 === eU ? void 0 : eU.reset) || !KU || (null === nU || void 0 === nU ? void 0 : nU.id) && nU.id !== (null === pU || void 0 === pU ? void 0 : pU.sessionId)) {
          var TU, wU, qU, uU, AU, lU;
          OU = Xj({
            sessionId: (null === eU || void 0 === eU ? void 0 : eU.reset) ? void 0 : null !== (TU = null === nU || void 0 === nU ? void 0 : nU.id) && void 0 !== TU ? TU : null === (wU = jU.session) || void 0 === wU ? void 0 : wU.id,
            isSampled: uj(this)
          }, this);
          const UU = OU.sessionId,
            JU = eU && KU ? null === pU || void 0 === pU || null === (qU = pU.sessionMeta) || void 0 === qU ? void 0 : qU.overrides : void 0,
            WU = JU ? qj(qj({}, null === (uU = jU.session) || void 0 === uU ? void 0 : uU.overrides), JU) : null === (AU = jU.session) || void 0 === AU ? void 0 : AU.overrides;
          OU.sessionMeta = qj({
            id: UU,
            attributes: qj({
              isSampled: OU.isSampled.toString()
            }, null === (lU = jU.session) || void 0 === lU ? void 0 : lU.attributes)
          }, WU ? {
            overrides: WU
          } : {}), FU = Rj
        } else {
          var JU, WU;
          const UU = null === pU || void 0 === pU ? void 0 : pU.sessionId;
          OU = Xj({
            sessionId: UU,
            isSampled: pU.isSampled || !1,
            started: null === pU || void 0 === pU ? void 0 : pU.started
          }, this);
          const eU = null === pU || void 0 === pU ? void 0 : pU.sessionMeta,
            nU = qj(qj({}, null === (JU = jU.session) || void 0 === JU ? void 0 : JU.overrides), null === eU || void 0 === eU ? void 0 : eU.overrides);
          OU.sessionMeta = qj(qj({}, jU.session), {}, {
            id: UU,
            attributes: qj(qj(qj({}, null === (WU = jU.session) || void 0 === WU ? void 0 : WU.attributes), null === eU || void 0 === eU ? void 0 : eU.attributes), {}, {
              isSampled: OU.isSampled.toString()
            }),
            overrides: nU
          }), FU = Lj
        }
        var aU;
        if (nU && (OU.sessionMeta = qj(qj({}, OU.sessionMeta), {}, {
            attributes: qj(qj(qj({}, null === (aU = OU.sessionMeta) || void 0 === aU ? void 0 : aU.attributes), nU.attributes), {}, {
              isSampled: OU.isSampled.toString()
            })
          }), nU.overrides)) {
          const UU = (null === eU || void 0 === eU ? void 0 : eU.inheritOverrides) ? qj(qj({}, OU.sessionMeta.overrides), nU.overrides) : nU.overrides;
          Object.keys(UU).length > 0 ? OU.sessionMeta.overrides = UU : delete OU.sessionMeta.overrides
        }
        return {
          initialSession: OU,
          lifecycleType: FU
        }
      }
      registerBeforeSendHook(UU) {
        var jU;
        this.beforeSendHook = jU => {
          var eU, nU;
          const FU = null === (eU = jU.meta.session) || void 0 === eU ? void 0 : eU.id;
          FU && !this.transports.isPaused() && UU(FU);
          const OU = null === (nU = jU.meta.session) || void 0 === nU ? void 0 : nU.attributes;
          if (OU && "true" === (null === OU || void 0 === OU ? void 0 : OU.isSampled)) {
            var pU;
            let UU = JSON.parse(JSON.stringify(jU));
            const eU = null === (pU = UU.meta.session) || void 0 === pU ? void 0 : pU.attributes;
            var KU;
            if (null === eU || void 0 === eU || delete eU.isSampled, 0 === Object.keys(null !== eU && void 0 !== eU ? eU : {}).length) null === (KU = UU.meta.session) || void 0 === KU || delete KU.attributes;
            return UU
          }
          return null
        }, null === (jU = this.transports) || void 0 === jU || jU.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var UU;
        this.logDebug("init session instrumentation");
        const jU = document.prerendering;
        var eU;
        if ((null === (UU = this.config.sessionTracking) || void 0 === UU ? void 0 : UU.enabled) && (jU || this.prerenderSession)) return null !== (eU = this.prerenderSession) && void 0 !== eU || (this.prerenderSession = new gj(this.metas, this.transports, (UU => {
          this.prerenderSession = void 0, this.initializeSession(UU)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(UU) {
        const jU = this.config.sessionTracking;
        if (null === jU || void 0 === jU ? void 0 : jU.enabled) {
          var eU, nU;
          const FU = Qj(jU),
            OU = new FU(this);
          this.isAdoptingSession = OU.isAdopting, this.registerBeforeSendHook(OU.recordActivity);
          const {
            initialSession: pU,
            lifecycleType: KU
          } = this.createInitialSession(FU, jU, UU);
          FU.storeUserSession(pU);
          const TU = pU.sessionMeta;
          this.notifiedSession = TU, this.api.setSession(TU), this.captureListener = () => {
            this.transports.isPaused() || OU.updateSession({
              refreshActivity: !1
            })
          }, null === (eU = (nU = this.metas).addCaptureListener) || void 0 === eU || eU.call(nU, this.captureListener), KU === Rj && this.api.pushEvent(Rj, {}, void 0, {
            skipDedupe: !0
          }), KU === Lj && this.api.pushEvent(Lj, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var UU, jU, eU;
        (null === (UU = this.prerenderSession) || void 0 === UU || UU.destroy(), this.captureListener) && (null === (jU = (eU = this.metas).removeCaptureListener) || void 0 === jU || jU.call(eU, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Fe(UU, jU, eU, nU) {
      const FU = {
        filename: UU || document.location.href,
        function: jU || "?"
      };
      return void 0 !== eU && (FU.lineno = eU), void 0 !== nU && (FU.colno = nU), FU
    }
    const Oe = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      pe = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ke = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Te = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      we = "safari-extension",
      qe = "safari-web-extension",
      ue = /Minified React error #\d+;/i;

    function Ae(UU, jU) {
      const eU = null === UU || void 0 === UU ? void 0 : UU.includes(we),
        nU = !eU && (null === UU || void 0 === UU ? void 0 : UU.includes("safari-web-extension"));
      return eU || nU ? [(null === UU || void 0 === UU ? void 0 : UU.includes("@")) ? UU.split("@")[0] : UU, eU ? `${we}:${jU}` : `${qe}:${jU}`] : [UU, jU]
    }
    const le = 1024;

    function Je(UU) {
      let jU = [];
      UU.stacktrace ? jU = UU.stacktrace.split("\n").filter(((UU, jU) => jU % 2 === 0)) : UU.stack && (jU = UU.stack.split("\n"));
      const eU = jU.reduce(((jU, eU, nU) => {
        if (eU.length > le) return jU;
        let FU, OU, pU, KU, TU;
        if (FU = Oe.exec(eU)) {
          if (OU = FU[1], pU = FU[2], KU = FU[3], TU = FU[4], null === pU || void 0 === pU ? void 0 : pU.startsWith("eval")) {
            const UU = pe.exec(pU);
            UU && (pU = UU[1], KU = UU[2], TU = UU[3])
          }
          pU = (null === pU || void 0 === pU ? void 0 : pU.startsWith("address at ")) ? pU.substring(11) : pU, [OU, pU] = Ae(OU, pU)
        } else if (FU = Ke.exec(eU)) {
          if (OU = FU[1], pU = FU[3], KU = FU[4], TU = FU[5], pU && pU.includes(" > eval")) {
            const UU = Te.exec(pU);
            UU && (OU = OU || "eval", pU = UU[1], KU = UU[2])
          } else 0 === nU && !TU && LU(UU.columnNumber) && (TU = String(UU.columnNumber + 1));
          [OU, pU] = Ae(OU, pU)
        }
        return (pU || OU) && jU.push(Fe(pU, OU, KU ? Number(KU) : void 0, TU ? Number(TU) : void 0)), jU
      }), []);
      return ue.test(UU.message) ? eU.slice(1) : eU
    }

    function We(UU) {
      return {
        frames: Je(UU)
      }
    }
    const ae = "http-request-start",
      ze = "http-request-end";
    var fe = class UU {
      constructor() {
        this.subscribers = []
      }
      subscribe(UU) {
        return this.subscribers.push(UU), {
          unsubscribe: () => this.unsubscribe(UU)
        }
      }
      unsubscribe(UU) {
        this.subscribers = this.subscribers.filter((jU => jU !== UU))
      }
      notify(UU) {
        this.subscribers.forEach((jU => jU(UU)))
      }
      first() {
        const jU = new UU,
          eU = UU => {
            jU.notify(UU), nU.unsubscribe()
          },
          nU = this.subscribe(eU),
          FU = jU.unsubscribe.bind(jU);
        return this.withUnsubscribeOverride(jU, FU, eU)
      }
      takeWhile(jU) {
        const eU = new UU,
          nU = UU => {
            jU(UU) ? eU.notify(UU) : eU.unsubscribe(nU)
          };
        this.subscribe(nU);
        const FU = eU.unsubscribe.bind(eU);
        return this.withUnsubscribeOverride(eU, FU, nU)
      }
      filter(jU) {
        const eU = new UU,
          nU = UU => {
            jU(UU) && eU.notify(UU)
          };
        this.subscribe(nU);
        const FU = eU.unsubscribe.bind(eU);
        return this.withUnsubscribeOverride(eU, FU, nU)
      }
      merge() {
        const jU = new UU,
          eU = [];
        for (var nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
        FU.forEach((UU => {
          const nU = UU.subscribe((UU => {
            jU.notify(UU)
          }));
          eU.push(nU)
        }));
        const pU = jU.unsubscribeAll.bind(jU);
        return jU.unsubscribe = () => {
          eU.forEach((UU => UU.unsubscribe())), pU()
        }, jU
      }
      withUnsubscribeOverride(UU, jU, eU) {
        return UU.unsubscribe = UU => {
          jU(UU), this.unsubscribe(eU)
        }, UU
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let te = function(UU) {
      return UU.TRACE = "trace", UU.DEBUG = "debug", UU.INFO = "info", UU.LOG = "log", UU.WARN = "warn", UU.ERROR = "error", UU
    }({});
    const He = "log",
      De = ["trace", "debug", "info", "log", "warn", "error"];
    let Re, Le = !1;
    const Se = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      ce = "Error",
      Ne = UU => UU.map((UU => XU(UU) ? Ij(UU) : String(UU))).join(" ");

    function Xe(UU) {
      let jU, eU, nU, FU, OU = [];
      if (VU(UU) && UU.error) jU = UU.error.message, eU = UU.error.name, OU = Je(UU.error);
      else if ((nU = yU(UU)) || iU(UU)) {
        const {
          name: FU,
          message: OU
        } = UU;
        eU = null !== FU && void 0 !== FU ? FU : nU ? "DOMError" : "DOMException", jU = OU ? `${eU}: ${OU}` : eU
      } else hU(UU) ? (eU = UU.name, jU = UU.message, OU = Je(UU)) : (XU(UU) || (FU = IU(UU))) && (eU = FU ? UU.constructor.name : void 0, jU = `Non-Error exception captured with keys: ${Object.keys(UU)}`);
      return [jU, eU, OU]
    }

    function oe(UU) {
      const [jU, eU, nU, FU, OU] = UU;
      let pU, KU, TU = [];
      const wU = RU(jU),
        qU = Fe(eU, "?", nU, FU);
      return OU || !wU ? ([pU, KU, TU] = Xe(null !== OU && void 0 !== OU ? OU : jU), 0 === TU.length && (TU = [qU])) : wU && ([pU, KU] = function(UU) {
        var jU, eU;
        const nU = UU.match(Se),
          FU = null !== (jU = null === nU || void 0 === nU ? void 0 : nU[1]) && void 0 !== jU ? jU : ce;
        return [null !== (eU = null === nU || void 0 === nU ? void 0 : nU[2]) && void 0 !== eU ? eU : UU, FU]
      }(jU), TU = [qU]), {
        value: pU,
        type: KU,
        stackFrames: TU
      }
    }

    function Ee(UU, jU) {
      return hU(UU[0]) ? oe(UU) : {
        value: jU(UU)
      }
    }
    const Be = UU => UU.map((UU => {
      try {
        return String(UU)
      } catch (jU) {
        return ""
      }
    })).join(" ");
    var Ze = class UU extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ee, this.errorSerializer = Be
      }
      initialize() {
        var jU, eU;
        const nU = this.config.consoleInstrumentation,
          FU = (null === nU || void 0 === nU ? void 0 : nU.serializeErrors) || !!(null === nU || void 0 === nU ? void 0 : nU.errorSerializer);
        this.errorSerializer = FU ? null !== (jU = null === nU || void 0 === nU ? void 0 : nU.errorSerializer) && void 0 !== jU ? jU : Ne : Be;
        const OU = null !== (eU = null === nU || void 0 === nU ? void 0 : nU.disabledLevels) && void 0 !== eU ? eU : UU.defaultDisabledLevels,
          pU = function(UU) {
            if (Re || (Re = new fe), !Le) {
              const jU = null !== UU && void 0 !== UU ? UU : dj;
              De.forEach((UU => {
                console[UU] = function() {
                  for (var eU, nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
                  Re.notify({
                    type: "console",
                    level: UU,
                    args: FU
                  }), null === (eU = jU[UU]) || void 0 === eU || eU.apply(console, FU)
                }
              })), Le = !0
            }
            return Re
          }(this.unpatchedConsole);
        this.subscription = pU.subscribe((jU => {
          let {
            level: eU,
            args: FU
          } = jU;
          if (!OU.includes(eU)) try {
            if (eU !== te.ERROR || (null === nU || void 0 === nU ? void 0 : nU.consoleErrorAsLog))
              if (eU === te.ERROR && (null === nU || void 0 === nU ? void 0 : nU.consoleErrorAsLog)) {
                const {
                  value: jU,
                  type: nU,
                  stackFrames: OU
                } = Ee(FU, this.errorSerializer);
                this.api.pushLog(jU ? [UU.consoleErrorPrefix + jU] : FU, {
                  level: eU,
                  context: {
                    value: null !== jU && void 0 !== jU ? jU : "",
                    type: null !== nU && void 0 !== nU ? nU : "",
                    stackFrames: (null === OU || void 0 === OU ? void 0 : OU.length) ? Ne(OU) : ""
                  }
                })
              } else this.api.pushLog(FU, {
                level: eU
              });
            else {
              const {
                value: jU,
                type: eU,
                stackFrames: nU
              } = Ee(FU, this.errorSerializer);
              if (jU && !eU && !nU) return void this.api.pushError(new Error(UU.consoleErrorPrefix + jU));
              this.api.pushError(new Error(UU.consoleErrorPrefix + jU), {
                type: eU,
                stackFrames: nU
              })
            }
          } catch (pU) {
            this.logError(pU)
          }
        }))
      }
      destroy() {
        var UU;
        null === (UU = this.subscription) || void 0 === UU || UU.unsubscribe(), this.subscription = void 0
      }
    };
    Ze.defaultDisabledLevels = [te.DEBUG, te.TRACE, te.LOG], Ze.consoleErrorPrefix = "console.error: ";
    const re = [];
    var Ye = class extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ee
      }
      initialize() {
        this.logDebug("Initializing"),
          function(UU) {
            const jU = window.onerror;
            window.onerror = function() {
              for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
              try {
                const {
                  value: jU,
                  type: eU,
                  stackFrames: FU
                } = oe(nU), OU = nU[4];
                if (jU) {
                  const nU = {
                    type: eU,
                    stackFrames: FU
                  };
                  null != OU && (nU.originalError = OU), UU.pushError(new Error(jU), nU)
                }
              } finally {
                null === jU || void 0 === jU || jU.apply(window, nU)
              }
            }
          }(this.api),
          function(UU) {
            const jU = jU => {
              var eU;
              let nU, FU, OU = jU;
              if (OU.reason) OU = jU.reason;
              else if (null === (eU = jU.detail) || void 0 === eU ? void 0 : eU.reason) {
                var pU;
                OU = null === (pU = jU.detail) || void 0 === pU ? void 0 : pU.reason
              }
              let KU = [];
              rU(OU) ? (nU = `Non-Error promise rejection captured with value: ${String(OU)}`, FU = "UnhandledRejection") : [nU, FU, KU] = Xe(OU), nU && UU.pushError(new Error(nU), {
                type: FU,
                stackFrames: KU
              })
            };
            window.addEventListener("unhandledrejection", jU), re.push(jU)
          }(this.api)
      }
    };
    const Ie = "unknown";
    var Ge = class extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ee, this.waitingForActivation = !1, this.sendViewChangedEvent = UU => {
          var jU;
          if (this.waitingForActivation || document.prerendering) return;
          const eU = UU.view;
          if (eU && eU.name !== (null === (jU = this.notifiedView) || void 0 === jU ? void 0 : jU.name)) {
            var nU, FU, OU;
            const UU = null !== (nU = null === (FU = this.notifiedView) || void 0 === FU ? void 0 : FU.name) && void 0 !== nU ? nU : Ie;
            this.notifiedView = eU, this.api.pushEvent(Dj, {
              fromView: UU,
              toView: null !== (OU = eU.name) && void 0 !== OU ? OU : Ie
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
    class he {
      t;
      o = 0;
      i = [];
      l(UU) {
        if (UU.hadRecentInput) return;
        const jU = this.i[0],
          eU = this.i.at(-1);
        this.o && jU && eU && UU.startTime - eU.startTime < 1e3 && UU.startTime - jU.startTime < 5e3 ? (this.o += UU.value, this.i.push(UU)) : (this.o = UU.value, this.i = [UU]), this.t?.(UU)
      }
    }
    const Ve = () => {
        const UU = performance.getEntriesByType("navigation")[0];
        if (UU && UU.responseStart > 0 && UU.responseStart < performance.now()) return UU
      },
      ye = UU => {
        if ("loading" === document.readyState) return "loading";
        const jU = Ve();
        if (jU) {
          if (UU < jU.domInteractive) return "loading";
          if (0 === jU.domContentLoadedEventStart || UU < jU.domContentLoadedEventStart) return "dom-interactive";
          if (0 === jU.domComplete || UU < jU.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      ie = UU => {
        const jU = UU.nodeName;
        return 1 === UU.nodeType ? jU.toLowerCase() : jU.toUpperCase().replace(/^#/, "")
      },
      ge = UU => {
        let jU = "";
        try {
          for (; 9 !== UU?.nodeType;) {
            const eU = UU,
              nU = eU.id ? "#" + eU.id : [ie(eU), ...Array.from(eU.classList ?? []).sort()].join(".");
            if (jU.length + nU.length > 99) return jU || nU;
            if (jU = jU ? nU + ">" + jU : nU, eU.id) break;
            UU = eU.parentNode
          }
        } catch {}
        return jU
      },
      Qe = new WeakMap;

    function Ce(UU, jU) {
      let eU = Qe.get(jU);
      return eU || (eU = new WeakMap, Qe.set(jU, eU)), eU.get(UU) || eU.set(UU, new jU), eU.get(UU)
    }
    let me = -1;
    const ke = () => me,
      se = UU => {
        addEventListener("pageshow", (jU => {
          jU.persisted && (me = jU.timeStamp, UU(jU))
        }), !0)
      },
      be = (UU, jU, eU, nU) => {
        let FU, OU;
        return pU => {
          jU.value >= 0 && (pU || nU) && (OU = jU.value - (FU ?? 0), (OU || void 0 === FU) && (FU = jU.value, jU.delta = OU, jU.rating = ((UU, jU) => UU > jU[1] ? "poor" : UU > jU[0] ? "needs-improvement" : "good")(jU.value, eU), UU(jU)))
        }
      },
      Me = UU => {
        requestAnimationFrame((() => requestAnimationFrame((() => UU()))))
      },
      xe = () => Ve()?.activationStart ?? 0;
    let ve = -1;
    const Pe = new Set,
      de = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Un = UU => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === UU.type)
            for (const UU of Pe) UU();
          isFinite(ve) || (ve = "visibilitychange" === UU.type ? UU.timeStamp : 0, removeEventListener("prerenderingchange", Un, !0))
        }
      },
      jn = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (ve = 1 / 0), ve < 0) {
          const UU = xe(),
            jU = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((jU => "hidden" === jU.name && jU.startTime >= UU))?.startTime;
          ve = jU ?? de(), addEventListener("visibilitychange", Un, !0), addEventListener("prerenderingchange", Un, !0), se((() => {
            setTimeout((() => {
              ve = de()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return ve
          },
          onHidden(UU) {
            Pe.add(UU)
          }
        }
      },
      en = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eU = arguments.length > 2 ? arguments[2] : void 0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          FU = arguments.length > 4 ? arguments[4] : void 0,
          OU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0;
        const KU = Ve(),
          TU = KU?.navigationId || 0;
        let wU = "navigate";
        return eU ? wU = eU : ke() >= 0 ? wU = "back-forward-cache" : KU && (document.prerendering || xe() > 0 ? wU = "prerender" : document.wasDiscarded ? wU = "restore" : KU.type && (wU = KU.type.replace(/_/g, "-"))), {
          name: UU,
          value: jU,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: wU,
          navigationId: nU || TU,
          navigationInteractionId: FU,
          navigationURL: OU || KU?.name,
          navigationStartTime: pU || 0
        }
      },
      nn = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const nU = UU.filter((UU => PerformanceObserver.supportedEntryTypes.includes(UU)));
          if (nU.length > 0) {
            const UU = new PerformanceObserver((UU => {
              queueMicrotask((() => {
                const eU = UU.getEntries();
                nU.length > 1 && eU.sort(((UU, jU) => UU.startTime + UU.duration - (jU.startTime + jU.duration))), jU(eU)
              }))
            }));
            for (const jU of nU) UU.observe({
              type: jU,
              buffered: !0,
              ...eU
            });
            return UU
          }
        } catch {}
      },
      Fn = UU => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && UU && UU.reportSoftNavs,
      On = (UU, jU) => {
        if (UU.set(jU.navigationId, jU), UU.size > 2) {
          const jU = UU.keys().next().value;
          void 0 !== jU && UU.delete(jU)
        }
      },
      pn = UU => {
        let jU = !1;
        return () => {
          jU || (UU(), jU = !0)
        }
      };
    class Kn {
      u
    }
    const Tn = UU => {
        document.prerendering ? addEventListener("prerenderingchange", UU, !0) : UU()
      },
      wn = [1800, 3e3],
      qn = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = Fn(jU);
        Tn((() => {
          const nU = Ce(jU, Kn),
            FU = jn();
          let OU, pU = en("FCP");
          const KU = nn(["paint"], (UU => {
            for (const jU of UU) "first-contentful-paint" === jU.name && (KU.disconnect(), jU.startTime < FU.firstHiddenTime && (pU.value = Math.max(jU.startTime - xe(), 0), pU.entries.push(jU), pU.navigationId = jU.navigationId || pU.navigationId, OU(!0)))
          }));
          KU && (OU = be(UU, pU, wn, jU.reportAllChanges), se((eU => {
            pU = en("FCP", -1, "back-forward-cache", pU.navigationId, pU.navigationInteractionId, pU.navigationURL, ke()), OU = be(UU, pU, wn, jU.reportAllChanges), Me((() => {
              pU.value = performance.now() - eU.timeStamp, OU(!0)
            }))
          }))), eU && nn(["soft-navigation"], (eU => {
            eU.forEach((eU => {
              nU.u && eU.navigationId && On(nU.u, eU);
              const FU = Math.max((eU.presentationTime || eU.paintTime || 0) - eU.startTime, 0);
              pU = en("FCP", FU, "soft-navigation", eU.navigationId, eU.interactionId, eU.name, eU.startTime), OU = be(UU, pU, wn, jU.reportAllChanges), OU(!0)
            }))
          }), jU)
        }))
      },
      un = [.1, .25],
      An = UU => UU.find((UU => 1 === UU.node?.nodeType)) || UU[0];
    let Jn = 0,
      Wn = 1 / 0,
      an = 0;
    const zn = UU => {
      for (const jU of UU) jU.interactionId && (Wn = Math.min(Wn, jU.interactionId), an = Math.max(an, jU.interactionId), Jn = an ? (an - Wn) / 7 + 1 : 0)
    };
    let fn;
    const tn = () => fn ? Jn : performance.interactionCount ?? 0;
    class Hn {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return tn() - this.h
      }
      D() {
        this.h = tn(), this.v.length = 0, this.p.clear()
      }
      S(UU) {
        const jU = this.T(),
          eU = Math.min(this.v.length - 1, Math.floor(jU / 50));
        return !jU || -1 !== eU || "soft-navigation" !== UU && "back-forward-cache" !== UU ? this.v[eU] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(UU) {
        if (this.m?.(UU), !UU.interactionId) return;
        const jU = this.v.at(-1);
        let eU = this.p.get(UU.interactionId);
        if (eU || this.v.length < 10 || UU.duration > jU.k) {
          if (eU ? UU.duration > eU.k ? (eU.entries = [UU], eU.k = UU.duration) : UU.duration === eU.k && UU.startTime === eU.entries[0].startTime && eU.entries.push(UU) : (eU = {
              id: UU.interactionId,
              entries: [UU],
              k: UU.duration
            }, this.p.set(eU.id, eU), this.v.push(eU)), this.v.sort(((UU, jU) => jU.k - UU.k)), this.v.length > 10) {
            const UU = this.v.splice(10);
            for (const jU of UU) this.p.delete(jU.id)
          }
          this.M?.(eU)
        }
      }
    }
    const Dn = UU => {
        const jU = "requestIdleCallback" in globalThis ? 1e3 : 0,
          eU = globalThis.requestIdleCallback || setTimeout,
          nU = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) UU();
        else {
          const FU = pn(UU);
          let OU = -1;
          const pU = () => {
            nU(OU), FU()
          };
          addEventListener("visibilitychange", pU, {
            once: !0,
            capture: !0
          }), OU = eU((() => {
            removeEventListener("visibilitychange", pU, {
              capture: !0
            }), FU()
          }), {
            timeout: jU
          })
        }
      },
      Rn = [200, 500],
      Ln = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = Ce(jU = Object.assign({}, jU), Hn);
        let nU = [],
          FU = [],
          OU = 0;
        const pU = new WeakMap,
          KU = new WeakMap;
        let TU = !1;
        const wU = () => {
            TU || (TU = !0, Dn(qU))
          },
          qU = () => {
            const UU = new Set(eU.v.map((UU => pU.get(UU.entries[0])))),
              jU = FU.length - 10;
            FU = FU.filter(((eU, nU) => nU >= jU || UU.has(eU)));
            const KU = new Set;
            for (const eU of FU) {
              const UU = uU(eU.startTime, eU.processingEnd);
              for (const jU of UU) KU.add(jU)
            }
            const wU = nU.length - 10;
            nU = nU.filter(((UU, jU) => KU.has(UU) || jU >= wU && UU.startTime > OU)), TU = !1
          };
        eU.m = UU => {
          const eU = UU.startTime + UU.duration;
          let nU;
          OU = Math.max(OU, UU.processingEnd);
          for (let OU = FU.length - 1; OU >= 0; OU--) {
            const pU = FU[OU];
            if (Math.abs(eU - pU.renderTime) <= 8) {
              nU = pU, nU.startTime = Math.min(UU.startTime, nU.startTime), nU.processingStart = Math.min(UU.processingStart, nU.processingStart), nU.processingEnd = Math.max(UU.processingEnd, nU.processingEnd), jU.includeProcessedEventEntries && nU.entries.push(UU);
              break
            }
          }
          nU || (nU = {
            startTime: UU.startTime,
            processingStart: UU.processingStart,
            processingEnd: UU.processingEnd,
            renderTime: eU,
            entries: jU.includeProcessedEventEntries ? [UU] : []
          }, FU.push(nU)), UU.interactionId && pU.set(UU, nU), wU()
        }, eU.M = UU => {
          if (!KU.get(UU)) {
            const eU = UU.entries.find((UU => UU.target))?.target;
            if (eU) {
              const nU = jU.generateTarget?.(eU) ?? ge(eU);
              KU.set(UU, nU)
            } else {
              const jU = UU.entries.find((UU => UU.targetSelector))?.targetSelector;
              jU && KU.set(UU, jU)
            }
          }
        };
        const uU = (UU, jU) => {
          const eU = [];
          for (const FU of nU)
            if (!(FU.startTime + FU.duration < UU)) {
              if (FU.startTime > jU) break;
              eU.push(FU)
            } return eU
        };
        nn(["long-animation-frame"], (UU => {
            nU = nU.concat(UU), wU()
          }), jU),
          function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const eU = jn();
            Tn((() => {
              "interactionCount" in performance || fn || (fn = nn(["event"], zn, {
                durationThreshold: 0
              }));
              let nU, FU = en("INP");
              const OU = Ce(jU, Hn),
                pU = (eU, pU, KU, TU, wU) => {
                  OU.D(), FU = en("INP", -1, eU, pU, KU, TU, wU), nU = be(UU, FU, Rn, jU.reportAllChanges)
                },
                KU = () => {
                  const UU = OU.S(FU.navigationType);
                  UU && UU.k !== FU.value && (FU.value = UU.k, FU.entries = UU.entries, nU())
                },
                TU = UU => {
                  KU(), nU(!0), pU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                },
                wU = function(UU) {
                  let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Dn((() => {
                    for (const jU of UU) "soft-navigation" !== jU.entryType ? OU.l(jU) : TU(jU);
                    KU(), jU && nU(!0)
                  }))
                },
                qU = ["event", "first-input"];
              Fn(jU) && qU.push("soft-navigation");
              const uU = nn(qU, wU, {
                ...jU,
                durationThreshold: jU.durationThreshold ?? 40
              });
              nU = be(UU, FU, Rn, jU.reportAllChanges), uU && (eU.onHidden((() => {
                wU(uU.takeRecords(), !0)
              })), se((() => {
                pU("back-forward-cache", FU.navigationId, FU.navigationInteractionId, FU.navigationURL, ke())
              })))
            }))
          }((jU => {
            UU((UU => {
              if (0 === UU.entries.length) {
                const jU = UU.navigationStartTime || 0,
                  eU = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: UU.value,
                    loadState: ye(jU)
                  };
                return Object.assign(UU, {
                  attribution: eU
                })
              }
              const jU = UU.entries[0],
                nU = pU.get(jU),
                FU = Math.max(nU.processingStart, jU.startTime),
                OU = Math.max(jU.startTime + jU.duration, FU),
                TU = Math.min(nU.processingEnd, OU),
                wU = nU.entries.sort(((UU, jU) => UU.processingStart - jU.processingStart)),
                qU = uU(jU.startTime, TU),
                AU = eU.p.get(jU.interactionId),
                lU = {
                  interactionTarget: KU.get(AU),
                  interactionType: jU.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: jU.startTime,
                  nextPaintTime: OU,
                  processedEventEntries: wU,
                  longAnimationFrameEntries: qU,
                  inputDelay: FU - jU.startTime,
                  processingDuration: TU - FU,
                  presentationDelay: OU - TU,
                  loadState: ye(jU.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (UU => {
                const jU = UU.interactionTime,
                  eU = UU.nextPaintTime;
                if (!UU.longAnimationFrameEntries?.length || !jU || !eU) return;
                const nU = UU.inputDelay,
                  FU = UU.processingDuration;
                let OU, pU, KU = 0,
                  TU = 0,
                  wU = 0,
                  qU = 0;
                for (const lU of UU.longAnimationFrameEntries) {
                  TU = TU + lU.startTime + lU.duration - lU.styleAndLayoutStart;
                  for (const UU of lU.scripts) {
                    const eU = UU.startTime + UU.duration;
                    if (eU < jU) continue;
                    const wU = eU - Math.max(jU, UU.startTime),
                      uU = UU.duration ? wU / UU.duration * UU.forcedStyleAndLayoutDuration : 0;
                    KU += wU - uU, TU += uU, wU > qU && (pU = UU.startTime < jU + nU ? "input-delay" : UU.startTime >= jU + nU + FU ? "presentation-delay" : "processing-duration", OU = UU, qU = wU)
                  }
                }
                const uU = UU.longAnimationFrameEntries.at(-1),
                  AU = uU ? uU.startTime + uU.duration : 0;
                AU >= jU + nU + FU && (wU = eU - AU), OU && pU && (UU.longestScript = {
                  entry: OU,
                  subpart: pU,
                  intersectingDuration: qU
                }), UU.totalScriptDuration = KU, UU.totalStyleAndLayoutDuration = TU, UU.totalPaintDuration = wU, UU.totalUnattributedDuration = eU - jU - KU - TU - wU
              })(lU), Object.assign(UU, {
                attribution: lU
              })
            })(jU))
          }), jU)
      };
    class Sn {
      m;
      u;
      l(UU) {
        this.m?.(UU)
      }
    }
    const cn = [2500, 4e3];
    let Nn = 50;
    const Xn = [];
    nn(["resource"], (UU => {
      for (const jU of UU) Xn.push(jU), Xn.length > Nn && Xn.shift()
    }));
    const En = [800, 1800],
      Bn = UU => {
        document.prerendering ? Tn((() => Bn(UU))) : "complete" !== document.readyState ? addEventListener("load", (() => Bn(UU)), !0) : setTimeout(UU)
      },
      Zn = "load_state",
      rn = "time_to_first_byte";
    var Yn = class {
        constructor(UU, jU) {
          this.corePushMeasurement = UU, this.webVitalConfig = jU
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var UU;
          ! function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eU = Ce(jU = Object.assign({}, jU), he),
              nU = new WeakMap;
            eU.t = UU => {
                if (UU?.sources?.length) {
                  const eU = An(UU.sources),
                    FU = eU?.node;
                  if (FU) {
                    const UU = jU.generateTarget?.(FU) ?? ge(FU);
                    nU.set(eU, UU)
                  }
                }
              },
              function(UU) {
                let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const eU = jn();
                qn(pn((() => {
                  let nU, FU = en("CLS", 0);
                  const OU = Ce(jU, he),
                    pU = (eU, pU, KU, TU, wU) => {
                      FU = en("CLS", 0, eU, pU, KU, TU, wU), OU.o = 0, nU = be(UU, FU, un, jU.reportAllChanges)
                    },
                    KU = function() {
                      let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      OU.o > FU.value && (FU.value = OU.o, FU.entries = OU.i), nU(UU)
                    },
                    TU = UU => {
                      KU(!0), pU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                    },
                    wU = UU => {
                      for (const jU of UU) "soft-navigation" !== jU.entryType ? OU.l(jU) : TU(jU);
                      KU()
                    },
                    qU = ["layout-shift"];
                  Fn(jU) && qU.push("soft-navigation");
                  const uU = nn(qU, wU);
                  uU && (nU = be(UU, FU, un, jU.reportAllChanges), eU.onHidden((() => {
                    wU(uU.takeRecords()), nU(!0)
                  })), se((() => {
                    pU("back-forward-cache", FU.navigationId, FU.navigationInteractionId, FU.navigationURL, ke()), Me(nU)
                  })), setTimeout(nU))
                })))
              }((jU => {
                UU((UU => {
                  let jU = {};
                  if (UU.entries.length) {
                    const eU = UU.entries.reduce(((UU, jU) => UU.value > jU.value ? UU : jU));
                    if (eU?.sources?.length) {
                      const UU = An(eU.sources);
                      UU && (jU = {
                        largestShiftTarget: nU.get(UU),
                        largestShiftTime: eU.startTime,
                        largestShiftValue: eU.value,
                        largestShiftSource: UU,
                        largestShiftEntry: eU,
                        loadState: ye(eU.startTime)
                      })
                    }
                  }
                  return Object.assign(UU, {
                    attribution: jU
                  })
                })(jU))
              }), jU)
          }((UU => {
            const {
              loadState: jU,
              largestShiftValue: eU,
              largestShiftTime: nU,
              largestShiftTarget: FU
            } = UU.attribution, OU = this.buildInitialValues(UU);
            this.addIfPresent(OU, "largest_shift_value", eU), this.addIfPresent(OU, "largest_shift_time", nU);
            const pU = this.buildInitialContext(UU);
            this.addIfPresent(pU, Zn, jU), this.addIfPresent(pU, "largest_shift_target", FU), this.pushMeasurement(OU, pU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureFCP() {
          var UU;
          ! function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eU = Ce(jU = Object.assign({}, jU), Kn);
            Fn(jU) && (eU.u = new Map), qn((jU => {
              UU((UU => {
                let jU = {
                  timeToFirstByte: 0,
                  firstByteToFCP: UU.value,
                  loadState: ye(ke())
                };
                if ("soft-navigation" !== UU.navigationType) {
                  if (UU.entries.length) {
                    const eU = Ve(),
                      nU = UU.entries.at(-1);
                    if (eU) {
                      const FU = eU.responseStart,
                        OU = eU.activationStart || 0,
                        pU = Math.max(0, FU - OU);
                      jU = {
                        timeToFirstByte: pU,
                        firstByteToFCP: UU.value - pU,
                        loadState: ye(UU.entries[0].startTime),
                        navigationEntry: eU,
                        fcpEntry: nU
                      }
                    }
                  }
                } else {
                  const nU = eU.u?.get(UU.navigationId);
                  nU && (jU = {
                    timeToFirstByte: 0,
                    firstByteToFCP: UU.value,
                    loadState: "complete",
                    navigationEntry: nU
                  })
                }
                return Object.assign(UU, {
                  attribution: jU
                })
              })(jU))
            }), jU)
          }((UU => {
            const {
              firstByteToFCP: jU,
              timeToFirstByte: eU,
              loadState: nU
            } = UU.attribution, FU = this.buildInitialValues(UU);
            this.addIfPresent(FU, "first_byte_to_fcp", jU), this.addIfPresent(FU, rn, eU);
            const OU = this.buildInitialContext(UU);
            this.addIfPresent(OU, Zn, nU), this.pushMeasurement(FU, OU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureINP() {
          var UU;
          Ln((UU => {
            var jU;
            const {
              interactionTime: eU,
              presentationDelay: nU,
              inputDelay: FU,
              processingDuration: OU,
              nextPaintTime: pU,
              loadState: KU,
              interactionTarget: TU,
              interactionType: wU,
              totalScriptDuration: qU,
              totalStyleAndLayoutDuration: uU,
              totalPaintDuration: AU,
              totalUnattributedDuration: lU,
              longestScript: JU
            } = UU.attribution, WU = this.buildInitialValues(UU);
            this.addIfPresent(WU, "interaction_time", eU), this.addIfPresent(WU, "presentation_delay", nU), this.addIfPresent(WU, "input_delay", FU), this.addIfPresent(WU, "processing_duration", OU), this.addIfPresent(WU, "next_paint_time", pU), this.addNumberIfDefined(WU, "total_script_duration", qU), this.addNumberIfDefined(WU, "total_style_and_layout_duration", uU), this.addNumberIfDefined(WU, "total_paint_duration", AU), this.addNumberIfDefined(WU, "total_unattributed_duration", lU), this.addNumberIfDefined(WU, "longest_script_intersecting_duration", null === JU || void 0 === JU ? void 0 : JU.intersectingDuration);
            const aU = this.buildInitialContext(UU);
            this.addIfPresent(aU, Zn, KU), this.addIfPresent(aU, "interaction_target", TU), this.addIfPresent(aU, "interaction_type", wU), this.addIfPresent(aU, "longest_script_subpart", null === JU || void 0 === JU ? void 0 : JU.subpart), this.addIfPresent(aU, "longest_script_invoker_type", null === JU || void 0 === JU ? void 0 : JU.entry.invokerType), (null === (jU = this.webVitalConfig) || void 0 === jU ? void 0 : jU.trackAttributionSources) && (this.addIfPresent(aU, "longest_script_invoker", null === JU || void 0 === JU ? void 0 : JU.entry.invoker), this.addIfPresent(aU, "longest_script_source_url", null === JU || void 0 === JU ? void 0 : JU.entry.sourceURL), this.addIfPresent(aU, "longest_script_source_function_name", null === JU || void 0 === JU ? void 0 : JU.entry.sourceFunctionName), this.addIfPresent(aU, "longest_script_source_char_position", void 0 !== (null === JU || void 0 === JU ? void 0 : JU.entry.sourceCharPosition) ? String(JU.entry.sourceCharPosition) : void 0)), this.pushMeasurement(WU, aU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureLCP() {
          var UU;
          ! function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (jU = Object.assign({}, jU)).resourceBufferSize && (Nn = jU.resourceBufferSize);
            const eU = Ce(jU, Sn),
              nU = new WeakMap;
            Fn(jU) && (eU.u = new Map), eU.m = UU => {
                const eU = UU.element;
                if (eU) {
                  const FU = jU.generateTarget?.(eU) ?? ge(eU);
                  nU.set(UU, FU)
                } else UU.id && nU.set(UU, `#${UU.id}`)
              },
              function(UU) {
                let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  eU = !1;
                const nU = Fn(jU);
                Tn((() => {
                  let FU, OU = jn(),
                    pU = en("LCP");
                  const KU = Ce(jU, Sn),
                    TU = (nU, KU, TU, wU, qU) => {
                      pU = en("LCP", -1, nU, KU, TU, wU, qU), FU = be(UU, pU, cn, jU.reportAllChanges), eU = !1, "soft-navigation" === nU && (OU = jn(!0))
                    },
                    wU = UU => {
                      KU.u && UU.navigationId && On(KU.u, UU), eU || FU(!0), TU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime);
                      const jU = UU.getLargestInteractionContentfulPaint?.();
                      jU && qU([jU])
                    },
                    qU = UU => {
                      jU.reportAllChanges || nU || (UU = UU.slice(-1));
                      for (const jU of UU) {
                        if (!jU) continue;
                        if ("soft-navigation" === jU.entryType) {
                          wU(jU);
                          continue
                        }
                        let UU = 0,
                          eU = [],
                          nU = jU.startTime;
                        if ("largest-contentful-paint" === jU.entryType) UU = Math.max(jU.startTime - xe(), 0), KU.l(jU), eU = [jU];
                        else if ("interaction-contentful-paint" === jU.entryType) {
                          const FU = jU;
                          if (!pU.navigationId) continue;
                          if ("interactionId" in FU && FU.interactionId != pU.navigationInteractionId) continue;
                          nU = FU.largestContentfulPaint?.renderTime || 0, UU = Math.max(nU - jU.startTime, 0), FU.largestContentfulPaint && (KU.l(FU.largestContentfulPaint), eU = [FU.largestContentfulPaint])
                        }
                        nU < OU.firstHiddenTime && (pU.value = UU, pU.entries = eU, FU())
                      }
                    },
                    uU = ["largest-contentful-paint"];
                  nU && uU.push("interaction-contentful-paint", "soft-navigation");
                  const AU = nn(uU, qU);
                  if (AU) {
                    FU = be(UU, pU, cn, jU.reportAllChanges);
                    const OU = ["keydown", "click", "visibilitychange"],
                      KU = UU => {
                        if (UU.isTrusted && !eU) {
                          const UU = pU.id;
                          Dn((() => {
                            if (!eU) {
                              if (!nU) {
                                AU.disconnect();
                                for (const UU of OU) removeEventListener(UU, KU, {
                                  capture: !0
                                })
                              }
                              UU === pU.id && (eU = !0, FU(!0))
                            }
                          }))
                        }
                      };
                    for (const UU of OU) addEventListener(UU, KU, {
                      capture: !0
                    });
                    se((nU => {
                      TU("back-forward-cache", pU.navigationId, pU.navigationInteractionId, pU.navigationURL, ke()), FU = be(UU, pU, cn, jU.reportAllChanges), Me((() => {
                        pU.value = performance.now() - nU.timeStamp, eU = !0, FU(!0)
                      }))
                    }))
                  }
                }))
              }((jU => {
                UU((UU => {
                  let jU = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: UU.value
                  };
                  if (UU.entries.length) {
                    const FU = UU.entries.at(-1),
                      OU = UU => UU.name === FU.url && (UU.requestStart || UU.startTime) <= FU.startTime,
                      pU = FU.url && (Xn.findLast(OU) || performance.getEntriesByType("resource").findLast(OU));
                    let KU;
                    jU.target = nU.get(FU), jU.lcpEntry = FU, FU.url && (jU.url = FU.url), pU && (jU.lcpResourceEntry = pU);
                    let TU = 0,
                      wU = 0;
                    if ("soft-navigation" !== UU.navigationType ? (KU = Ve(), TU = KU?.activationStart ?? 0, wU = KU?.responseStart ?? 0) : (TU = UU.navigationStartTime || 0, KU = eU.u?.get(UU.navigationId)), KU) {
                      const eU = Math.max(0, wU - TU),
                        nU = Math.max(eU, pU ? (pU.requestStart || pU.startTime) - TU : 0),
                        FU = Math.min(UU.value, Math.max(nU, pU ? pU.responseEnd - TU : 0));
                      jU = {
                        ...jU,
                        timeToFirstByte: eU,
                        resourceLoadDelay: nU - eU,
                        resourceLoadDuration: FU - nU,
                        elementRenderDelay: UU.value - FU,
                        navigationEntry: KU
                      }
                    }
                  }
                  return Object.assign(UU, {
                    attribution: jU
                  })
                })(jU))
              }), jU)
          }((UU => {
            var jU;
            const {
              elementRenderDelay: eU,
              resourceLoadDelay: nU,
              resourceLoadDuration: FU,
              timeToFirstByte: OU,
              target: pU,
              url: KU,
              lcpResourceEntry: TU
            } = UU.attribution, wU = this.buildInitialValues(UU);
            this.addIfPresent(wU, "element_render_delay", eU), this.addIfPresent(wU, "resource_load_delay", nU), this.addIfPresent(wU, "resource_load_duration", FU), this.addIfPresent(wU, rn, OU);
            const qU = this.buildInitialContext(UU);
            this.addIfPresent(qU, "element", pU), (null === (jU = this.webVitalConfig) || void 0 === jU ? void 0 : jU.trackAttributionSources) && (this.addIfPresent(qU, "resource_url", KU), this.addIfPresent(qU, "resource_delivery_type", null === TU || void 0 === TU ? void 0 : TU.deliveryType), this.addIfPresent(qU, "resource_initiator_type", null === TU || void 0 === TU ? void 0 : TU.initiatorType)), this.pushMeasurement(wU, qU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureTTFB() {
          var UU;
          ! function(UU) {
            ! function(UU) {
              let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const eU = Fn(jU);
              let nU = en("TTFB"),
                FU = be(UU, nU, En, jU.reportAllChanges);
              Bn((() => {
                const OU = Ve();
                if (OU) {
                  const pU = OU.responseStart;
                  nU.value = Math.max(pU - xe(), 0), nU.entries = [OU], FU(!0), se((() => {
                    nU = en("TTFB", 0, "back-forward-cache", nU.navigationId, nU.navigationInteractionId, nU.navigationURL, ke()), FU = be(UU, nU, En, jU.reportAllChanges), FU(!0)
                  })), eU && nn(["soft-navigation"], (eU => {
                    eU.forEach((eU => {
                      eU.navigationId && (nU = en("TTFB", 0, "soft-navigation", eU.navigationId, eU.interactionId, eU.name, eU.startTime), nU.entries = [eU], FU = be(UU, nU, En, jU.reportAllChanges), FU(!0))
                    }))
                  }), jU)
                }
              }))
            }((jU => {
              UU((UU => {
                const jU = UU.entries[0];
                let eU = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: jU
                };
                if (UU.entries.length && jU instanceof PerformanceNavigationTiming) {
                  const nU = jU.activationStart || 0,
                    FU = Math.max((jU.workerStart || jU.fetchStart || 0) - nU, 0),
                    OU = Math.max(jU.domainLookupStart - nU, 0),
                    pU = Math.max(jU.connectStart - nU, 0),
                    KU = Math.max(jU.connectEnd - nU, 0);
                  eU = {
                    waitingDuration: FU,
                    cacheDuration: OU - FU,
                    dnsDuration: pU - OU,
                    connectionDuration: KU - pU,
                    requestDuration: UU.value - KU,
                    navigationEntry: jU
                  }
                }
                return Object.assign(UU, {
                  attribution: eU
                })
              })(jU))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((UU => {
            const {
              dnsDuration: jU,
              connectionDuration: eU,
              requestDuration: nU,
              waitingDuration: FU,
              cacheDuration: OU
            } = UU.attribution, pU = this.buildInitialValues(UU);
            this.addIfPresent(pU, "dns_duration", jU), this.addIfPresent(pU, "connection_duration", eU), this.addIfPresent(pU, "request_duration", nU), this.addIfPresent(pU, "waiting_duration", FU), this.addIfPresent(pU, "cache_duration", OU);
            const KU = this.buildInitialContext(UU);
            this.pushMeasurement(pU, KU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        buildInitialValues(UU) {
          return {
            [UU.name.toLowerCase()]: UU.value,
            delta: UU.delta
          }
        }
        buildInitialContext(UU) {
          var jU;
          const eU = null !== (jU = Uj("com.grafana.faro.lastNavigationId", vU)) && void 0 !== jU ? jU : Ie;
          return {
            id: UU.id,
            rating: UU.rating,
            navigation_type: UU.navigationType,
            navigation_entry_id: eU
          }
        }
        pushMeasurement(UU, jU) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: UU
          }, {
            context: jU
          })
        }
        addIfPresent(UU, jU, eU) {
          eU && (UU[jU] = eU)
        }
        addNumberIfDefined(UU, jU, eU) {
          void 0 !== eU && (UU[jU] = eU)
        }
      },
      In = class extends je {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ee
        }
        initialize() {
          this.logDebug("Initializing"), new Yn(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Gn = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function hn() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const jU of UU)
        if ("traceparent" === jU.name) {
          if (!Gn.test(jU.description)) continue;
          const [, UU, eU] = jU.description.split("-");
          if (null != UU && null != eU) return {
            traceId: UU,
            spanId: eU
          };
          break
        }
    }

    function Vn(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: eU,
        monoNow: nU
      } = jU;
      return Math.min(eU, eU - (nU - UU))
    }

    function yn(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [eU, nU] of Object.entries(jU)) {
        const jU = UU[eU];
        return null != jU && (EU(nU) ? nU.includes(jU) : jU === nU)
      }
      return !0
    }

    function gn(UU) {
      const {
        connectEnd: jU,
        connectStart: eU,
        decodedBodySize: nU,
        domainLookupEnd: FU,
        domainLookupStart: OU,
        duration: pU,
        encodedBodySize: KU,
        fetchStart: TU,
        initiatorType: wU,
        name: qU,
        nextHopProtocol: uU,
        redirectEnd: AU,
        redirectStart: lU,
        renderBlockingStatus: JU,
        requestStart: WU,
        responseEnd: aU,
        responseStart: zU,
        responseStatus: fU,
        secureConnectionStart: tU,
        transferSize: HU,
        workerStart: DU
      } = UU;
      return {
        name: qU,
        httpHost: Cn(qU),
        duration: mn(pU),
        tcpHandshakeTime: mn(jU - eU),
        dnsLookupTime: mn(FU - OU),
        tlsNegotiationTime: mn(jU - tU),
        responseStatus: mn(fU),
        redirectTime: mn(AU - lU),
        requestTime: mn(zU - WU),
        responseTime: mn(aU - zU),
        fetchTime: mn(aU - TU),
        serviceWorkerTime: mn(DU > 0 ? TU - DU : 0),
        decodedBodySize: mn(nU),
        encodedBodySize: mn(KU),
        cacheHitStatus: function() {
          let UU = "fullLoad";
          0 === HU ? nU > 0 && (UU = "cache") : null != fU ? 304 === fU && (UU = "conditionalFetch") : KU > 0 && HU < KU && (UU = "conditionalFetch");
          return UU
        }(),
        renderBlockingStatus: mn(JU),
        protocol: uU,
        initiatorType: wU,
        visibilityState: document.visibilityState,
        ttfb: mn(zU - WU),
        transferSize: mn(HU)
      }
    }

    function Qn(UU) {
      const {
        activationStart: jU,
        domComplete: eU,
        domContentLoadedEventEnd: nU,
        domContentLoadedEventStart: FU,
        domInteractive: OU,
        fetchStart: pU,
        loadEventEnd: KU,
        loadEventStart: TU,
        responseStart: wU,
        type: qU
      } = UU, uU = function() {
        var UU;
        return null != (null === (UU = performance.timing) || void 0 === UU ? void 0 : UU.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return qj(qj({}, gn(UU)), {}, {
        pageLoadTime: mn(eU - pU),
        documentParsingTime: mn(uU ? OU - uU : null),
        domProcessingTime: mn(eU - OU),
        domContentLoadHandlerTime: mn(nU - FU),
        onLoadTime: mn(KU - TU),
        ttfb: mn(Math.max(wU - (null !== jU && void 0 !== jU ? jU : 0), 0)),
        type: qU
      })
    }

    function Cn(UU) {
      try {
        return new URL(UU).host || Ie
      } catch (jU) {
        return Ie
      }
    }

    function mn(UU) {
      return null == UU ? Ie : "number" === typeof UU ? Math.round(UU > 0 ? UU : 0).toString() : UU.toString()
    }
    const kn = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function sn(UU, jU, eU, nU, FU, OU, pU) {
      try {
        var KU = UU[OU](pU),
          TU = KU.value
      } catch (UU) {
        return void eU(UU)
      }
      KU.done ? jU(TU) : Promise.resolve(TU).then(nU, FU)
    }

    function bn(UU) {
      return function() {
        var jU = this,
          eU = arguments;
        return new Promise((function(nU, FU) {
          var OU = UU.apply(jU, eU);

          function pU(UU) {
            sn(OU, nU, FU, pU, KU, "next", UU)
          }

          function KU(UU) {
            sn(OU, nU, FU, pU, KU, "throw", UU)
          }
          pU(void 0)
        }))
      }
    }
    const Mn = new fe;
    var xn = class extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ee
      }
      initialize() {
        var UU = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let jU = !1;
        const eU = () => {
          ! function(UU) {
            if ("complete" === document.readyState) UU();
            else {
              const jU = () => {
                "complete" === document.readyState && (UU(), document.removeEventListener("readystatechange", jU))
              };
              document.addEventListener("readystatechange", jU)
            }
          }(bn((function*() {
            if (jU) return;
            const eU = UU.api.pushEvent,
              {
                faroNavigationId: nU
              } = yield function(UU) {
                let jU;
                const eU = new Promise((UU => {
                  jU = UU
                }));
                return new PerformanceObserver((eU => {
                  var nU;
                  const [FU] = eU.getEntries();
                  if (null == FU || MU(FU.name)) return;
                  const OU = FU.toJSON();
                  let pU = hn(null === OU || void 0 === OU ? void 0 : OU.serverTiming);
                  const KU = null !== (nU = Uj("com.grafana.faro.lastNavigationId", vU)) && void 0 !== nU ? nU : Ie,
                    TU = qj(qj({}, Qn(OU)), {}, {
                      faroNavigationId: zj(),
                      faroPreviousNavigationId: KU
                    });
                  jj("com.grafana.faro.lastNavigationId", TU.faroNavigationId, vU), UU("faro.performance.navigation", TU, void 0, {
                    spanContext: pU,
                    timestampOverwriteMs: Vn(OU.startTime)
                  }), jU(TU)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), eU
              }(eU);
            jU || null == nU || function(UU, jU, eU, nU) {
              const FU = nU.trackResources;
              new PerformanceObserver((nU => {
                const OU = nU.getEntries(),
                  pU = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const KU of OU) {
                  if (MU(KU.name)) continue;
                  null === eU || void 0 === eU || eU.notify({
                    type: "resource"
                  });
                  const nU = KU.toJSON();
                  let OU = hn(null === nU || void 0 === nU ? void 0 : nU.serverTiming);
                  (null == FU && yn(nU, kn) || FU) && jU("faro.performance.resource", qj(qj({}, gn(nU)), {}, {
                    faroNavigationId: UU,
                    faroResourceId: zj()
                  }), void 0, {
                    spanContext: OU,
                    timestampOverwriteMs: Vn(nU.startTime, pU)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(nU, eU, Mn, UU.config)
          })))
        };
        this.cancelInitialization = () => {
          jU = !0, document.removeEventListener("prerenderingchange", eU)
        }, document.prerendering ? document.addEventListener("prerenderingchange", eU, {
          once: !0
        }) : eU()
      }
      destroy() {
        var UU;
        null === (UU = this.cancelInitialization) || void 0 === UU || UU.call(this), this.cancelInitialization = void 0
      }
    };
    const vn = "data-faro-user-action-name",
      Pn = vn.replace(/-name$/, "-timeout"),
      dn = 1e3;

    function UF(UU) {
      return `data-${(UU.startsWith("data-")?UU.slice(5):UU).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function jF(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cj;
      if (void 0 === UU) return jU;
      let nU = NaN;
      try {
        nU = "string" === typeof UU && "" === UU.trim() ? NaN : Number(UU)
      } catch (FU) {}
      return !Number.isFinite(nU) || nU <= 0 ? (eU(`initialActivityTimeout must be a finite number greater than zero; using ${jU} ms`), jU) : nU > 1e3 ? (eU(`initialActivityTimeout cannot exceed ${dn} ms; clamping to the maximum`), dn) : nU
    }

    function eF(UU, jU, eU) {
      return void 0 !== UU && window.clearTimeout(UU), window.setTimeout((() => {
        jU()
      }), eU)
    }

    function nF(UU) {
      return UU.type === ze
    }
    let FF, OF;

    function pF() {
      return FF || (FF = new fe), OF || (OF = new MutationObserver(((UU, jU) => {
        FF.notify({
          type: "dom-mutation"
        })
      })), OF.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), FF
    }
    const KF = "fetch",
      TF = "xhr";
    let wF, qF, uF, AF, lF = !1;

    function JF() {
      if (wF) return wF;

      function UU(UU) {
        wF.notify({
          type: ae,
          request: UU
        })
      }

      function jU(UU) {
        wF.notify({
          type: ze,
          request: UU
        })
      }
      return wF = new fe, lF || (! function(UU) {
        let {
          onRequestEnd: jU,
          onRequestStart: eU
        } = UU;
        uF || (uF = window.fetch);
        window.fetch = function() {
          var UU, nU;
          const FU = null !== (UU = xU(arguments[0])) && void 0 !== UU ? UU : "",
            OU = MU(FU),
            pU = (null !== (nU = arguments[1]) && void 0 !== nU ? nU : {}).method,
            KU = zj();
          return OU || eU({
            url: FU,
            method: pU,
            requestId: KU,
            apiType: KF
          }), uF.apply(this, arguments).then((UU => (OU || jU({
            url: FU,
            method: pU,
            requestId: KU,
            apiType: KF
          }), UU))).catch((UU => {
            throw OU || jU({
              url: FU,
              method: pU,
              requestId: KU,
              apiType: KF
            }), UU
          }))
        }
      }({
        onRequestStart: UU,
        onRequestEnd: jU
      }), function(UU) {
        let {
          onRequestStart: jU,
          onRequestEnd: eU
        } = UU;
        qF || (qF = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const UU = arguments[1],
            nU = MU(UU),
            FU = arguments[0],
            OU = zj();
          this.addEventListener("loadstart", (function() {
            nU || jU({
              url: UU,
              method: FU,
              requestId: OU,
              apiType: TF
            })
          })), this.addEventListener("load", (function() {
            nU || eU({
              url: UU,
              method: FU,
              requestId: OU,
              apiType: TF
            })
          })), this.addEventListener("error", (function() {
            nU || eU({
              url: UU,
              method: FU,
              requestId: OU,
              apiType: TF
            })
          })), this.addEventListener("abort", (function() {
            nU || eU({
              url: UU,
              method: FU,
              requestId: OU,
              apiType: TF
            })
          })), qF.apply(this, arguments)
        }
      }({
        onRequestStart: UU,
        onRequestEnd: jU
      }), lF = !0), wF
    }
    let WF, aF = !1;
    let zF = function(UU) {
      return UU[UU.Started = 0] = "Started", UU[UU.Halted = 1] = "Halted", UU[UU.Cancelled = 2] = "Cancelled", UU[UU.Ended = 3] = "Ended", UU
    }({});
    var fF = class {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = UU, this.logDebug = jU, this.initialActivityTimeout = eU, this.http = JF(), this.dom = pF(), this.perf = (AF || (AF = new fe), aF || (WF = Mn.subscribe((UU => {
          "resource" === UU.type && AF.notify({
            type: "resource-entry"
          })
        })), aF = !0), AF), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new fe).merge(this.http, this.dom, this.perf).takeWhile((() => [zF.Started, zF.Halted].includes(this.userAction.getState()))).filter((UU => !!(this.userAction.getState() !== zF.Halted || nF(UU) && this.runningRequests.has(UU.request.requestId)))).subscribe((UU => {
          (function(UU) {
            return UU.type === ae
          })(UU) && this.runningRequests.set(UU.request.requestId, UU.request), nF(UU) && this.runningRequests.delete(UU.request.requestId), nF(UU) ? this.userAction.getState() === zF.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((UU => [zF.Ended, zF.Cancelled].includes(UU))).first().subscribe((() => this.cleanup())), this.startupTid = eF(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === zF.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === zF.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = eF(this.haltTid, (() => {
          this.userAction.getState() === zF.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var UU, jU;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (UU = this.allMonitorsSub) || void 0 === UU || UU.unsubscribe(), null === (jU = this.stateSub) || void 0 === jU || jU.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(UU) {
        void 0 !== UU && window.clearTimeout(UU)
      }
    };

    function tF(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cj;
      var eU;
      const {
        api: nU,
        config: FU,
        internalLogger: OU
      } = UU, pU = jF(null === (eU = FU.userActionsInstrumentation) || void 0 === eU ? void 0 : eU.initialActivityTimeout, 100, jU);
      return {
        processUserEvent: function(UU) {
          var jU, eU;
          const OU = null !== (jU = null === (eU = FU.userActionsInstrumentation) || void 0 === eU ? void 0 : eU.dataAttributeName) && void 0 !== jU ? jU : vn,
            pU = UU.target;
          if (!(pU instanceof Element)) return;
          const KU = function(UU, jU) {
              let eU = UU;
              for (; eU;) {
                if (eU.hasAttribute(jU)) return eU;
                eU = eU.parentElement
              }
              return null
            }(pU, UF(OU)),
            TU = function(UU, jU) {
              if (!UU) return;
              const eU = function(UU) {
                  return UF(UU).slice(5).replace(/-(.)/g, ((UU, jU) => jU.toUpperCase()))
                }(jU),
                nU = UU.dataset;
              for (const FU in nU)
                if (FU === eU) return nU[FU]
            }(KU, OU);
          if (!KU || !TU) return;
          const wU = function(UU, jU) {
            const eU = UU.getAttribute(function(UU) {
              const jU = UF(UU);
              return jU.endsWith("-name") ? `${jU.slice(0,-5)}-timeout` : `${jU}-timeout`
            }(jU));
            return null === eU ? void 0 : Number(eU)
          }(KU, OU);
          nU.startUserAction(TU, {}, {
            triggerName: UU.type,
            initialActivityTimeout: wU
          })
        },
        processUserActionStarted: function(UU, eU) {
          const nU = UU,
            FU = jF(eU, pU, jU);
          new fF(nU, OU.debug, FU).attach()
        }
      }
    }
    const HF = "user_action_start",
      DF = {
        Normal: "normal",
        Critical: "critical"
      };
    var RF = class {
        constructor() {
          this.buffer = []
        }
        addItem(UU) {
          this.buffer.push(UU)
        }
        flushBuffer(UU) {
          if (oU(UU))
            for (const jU of this.buffer) UU(jU);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      LF = class extends fe {
        constructor(UU) {
          let {
            name: jU,
            parentId: eU,
            trigger: nU,
            transports: FU,
            attributes: OU,
            trackUserActionsExcludeItem: pU,
            importance: KU = DF.Normal,
            pushEvent: TU
          } = UU;
          super(), this.name = jU, this.attributes = OU, this.id = zj(), this.trigger = nU, this.parentId = null !== eU && void 0 !== eU ? eU : this.id, this.trackUserActionsExcludeItem = pU, this.importance = KU, this._pushEvent = TU, this._itemBuffer = new RF, this._transports = FU, this._state = 0, this._start()
        }
        addItem(UU) {
          return 0 === this._state && (this._itemBuffer.addItem(UU), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Aj(), this._startTimeMono = lj())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((UU => {
            this._transports.execute(UU)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const UU = Aj(),
            jU = lj() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((UU => {
            if (function(UU, jU) {
                return (null === jU || void 0 === jU ? void 0 : jU(UU)) || "measurement" === UU.type && "web-vitals" === UU.payload.type
              }(UU, this.trackUserActionsExcludeItem)) return void this._transports.execute(UU);
            const jU = Pj(Pj({}, UU), {}, {
              payload: Pj(Pj({}, UU.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(jU)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Pj({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: UU.toString(),
            userActionDuration: jU.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Gj(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: UU => (UU.action = {
              id: this.id,
              name: this.name
            }, UU)
          })
        }
        getState() {
          return this._state
        }
      };
    const SF = new fe;

    function cF(UU, jU) {
      return !!UU && (0 === (null === UU || void 0 === UU ? void 0 : UU.getState()) && (UU.addItem(jU), !0))
    }
    var NF = class extends je {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ee
        }
        initialize() {
          const {
            processUserEvent: UU,
            processUserActionStarted: jU
          } = tF(WU, (UU => this.logWarn(UU)));
          this._processUserEvent = UU, this._processKeydown = jU => {
            [" ", "Enter"].includes(jU.key) && UU(jU)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = SF.subscribe((UU => {
            let {
              type: eU,
              userAction: nU,
              initialActivityTimeout: FU
            } = UU;
            "user_action_start" === eU && jU(nU, FU)
          }))
        }
        destroy() {
          var UU;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (UU = this._userActionSub) || void 0 === UU || UU.unsubscribe()
        }
      },
      XF = class extends je {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ee, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(UU) {
          const jU = {
            blockedURI: UU.blockedURI,
            columnNumber: UU.columnNumber,
            disposition: UU.disposition,
            documentURI: UU.documentURI,
            effectiveDirective: UU.effectiveDirective,
            lineNumber: UU.lineNumber,
            originalPolicy: UU.originalPolicy,
            referrer: UU.referrer,
            sample: UU.sample,
            sourceFile: UU.sourceFile,
            statusCode: UU.statusCode,
            violatedDirective: UU.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Gj(jU))
        }
      };
    var oF = class extends fe {
      constructor(UU, jU) {
        var eU, nU, FU, OU;
        super(), this._tracking = !1, this.eventsObservable = UU, this._options = {
          inactivityMs: null !== (eU = null === jU || void 0 === jU ? void 0 : jU.inactivityMs) && void 0 !== eU ? eU : 100,
          drainTimeoutMs: null !== (nU = null === jU || void 0 === jU ? void 0 : jU.drainTimeoutMs) && void 0 !== nU ? nU : 1e4,
          isOperationStart: null !== (FU = null === jU || void 0 === jU ? void 0 : jU.isOperationStart) && void 0 !== FU ? FU : () => {},
          isOperationEnd: null !== (OU = null === jU || void 0 === jU ? void 0 : jU.isOperationEnd) && void 0 !== OU ? OU : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((UU => {
          var jU;
          this._lastEventTime = lj(), null === (jU = this._currentEvents) || void 0 === jU || jU.push(UU);
          const eU = this._options.isOperationStart(UU);
          var nU;
          eU && (null === (nU = this._activeOperations) || void 0 === nU || nU.set(eU, !0));
          const FU = this._options.isOperationEnd(UU);
          var OU;
          FU && (null === (OU = this._activeOperations) || void 0 === OU || OU.delete(FU));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = lj(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let UU;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), UU = this.hasActiveOperations() ? lj() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: UU
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = EF(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = EF(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(UU) {
        UU && clearTimeout(UU)
      }
    };

    function EF(UU, jU, eU) {
      return UU && clearTimeout(UU), UU = setTimeout((() => {
        jU()
      }), eU)
    }
    let BF;
    const ZF = new Set,
      rF = new Map;
    let YF, IF, GF, hF, VF, yF, iF, gF, QF = !1;
    var CF = class extends je {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ee
      }
      initialize() {
        const UU = JF(),
          jU = pF(),
          eU = function() {
            function UU(UU, jU) {
              const eU = null !== jU && void 0 !== jU ? jU : location.href;
              eU !== IF && (YF.notify({
                type: "url-change",
                from: IF,
                to: eU,
                trigger: UU
              }), IF = eU)
            }
            if (YF || (YF = new fe, IF = location.href), !QF)
              if ("navigation" in window && "NavigateEvent" in window) {
                iF = jU => {
                  try {
                    const eU = null === jU || void 0 === jU ? void 0 : jU.destination;
                    (null === eU || void 0 === eU ? void 0 : eU.sameDocument) && "string" === typeof eU.url && UU("navigate", eU.url)
                  } catch (eU) {}
                }, window.navigation.addEventListener("navigate", iF);
                const jU = window.NavigateEvent;
                jU && jU.prototype && "function" === typeof jU.prototype.intercept && (gF || (gF = jU.prototype.intercept), jU.prototype.intercept = function(jU) {
                  try {
                    const jU = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      eU = null === this || void 0 === this ? void 0 : this.destination;
                    jU && eU && !1 === eU.sameDocument && "string" === typeof eU.url && UU("navigate-intercept", eU.url)
                  } catch (eU) {}
                  return gF.call(this, jU)
                }), QF = !0
              } else GF || (GF = window.history.pushState), window.history.pushState = function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                const FU = GF.apply(window.history, eU);
                return UU("pushState"), FU
              }, hF || (hF = window.history.replaceState), window.history.replaceState = function() {
                for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
                const FU = hF.apply(window.history, eU);
                return UU("replaceState"), FU
              }, VF = () => UU("popstate"), yF = () => UU("hashchange"), window.addEventListener("popstate", VF), window.addEventListener("hashchange", yF), QF = !0;
            return YF
          }(),
          nU = (FU = ["pointerdown", "keydown"], BF || (BF = new fe), FU.forEach((UU => {
            if (!ZF.has(UU)) {
              const jU = () => {
                BF.notify({
                  type: "interaction",
                  name: UU
                })
              };
              window.addEventListener(UU, jU), ZF.add(UU), rF.set(UU, jU)
            }
          })), BF);
        var FU;
        const OU = new oF((new fe).merge(UU, jU, eU), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: UU => function(UU) {
            return UU.type === ae
          }(UU) ? UU.request.requestId : void 0,
          isOperationEnd: UU => function(UU) {
            return UU.type === ze
          }(UU) ? UU.request.requestId : void 0
        });
        OU.filter((UU => "tracking-ended" === UU.message)).subscribe((UU => {
          var jU, eU;
          if ((null === (jU = UU.events) || void 0 === jU ? void 0 : jU.some((UU => "url-change" === UU.type))) && (null === (eU = UU.events) || void 0 === eU ? void 0 : eU.some((UU => "dom-mutation" === UU.type)))) {
            var nU;
            const jU = null === (nU = UU.events) || void 0 === nU ? void 0 : nU.find((UU => "url-change" === UU.type));
            WU.api.pushEvent("faro.navigation", {
              fromUrl: null === jU || void 0 === jU ? void 0 : jU.from,
              toUrl: null === jU || void 0 === jU ? void 0 : jU.to,
              sameDocument: String(!0),
              duration: UU.duration
            })
          }
        })), nU.subscribe((() => {
          OU.startTracking()
        }))
      }
    };

    function mF() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jU = [new NF, new Ye, new In, new ne, new Ge, new CF];
      return !1 !== UU.enablePerformanceInstrumentation && jU.unshift(new xn), !1 !== UU.enableContentSecurityPolicyInstrumentation && jU.push(new XF), !1 !== UU.captureConsole && jU.push(new Ze), jU
    }
    var kF = eU(10488);
    let sF, bF;

    function MF() {
      const UU = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return sF === UU && bF || (bF = new kF.UAParser(UU).getResult(), sF = UU), bF
    }
    const xF = () => {
        const {
          browser: UU,
          os: jU,
          ua: eU
        } = MF(), {
          name: nU,
          version: FU
        } = UU, {
          name: OU,
          version: pU
        } = jU, KU = navigator.language, TU = eU.includes("Mobi"), wU = function() {
          if (!nU || !FU) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== nU && void 0 !== nU ? nU : Ie,
            version: null !== FU && void 0 !== FU ? FU : Ie,
            os: `${null!==OU&&void 0!==OU?OU:Ie} ${null!==pU&&void 0!==pU?pU:Ie}`,
            userAgent: null !== eU && void 0 !== eU ? eU : Ie,
            language: null !== KU && void 0 !== KU ? KU : Ie,
            mobile: TU,
            brands: null !== wU && void 0 !== wU ? wU : Ie,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      vF = () => {
        const {
          name: UU,
          version: jU
        } = MF().os;
        if (!UU && !jU) return {};
        const eU = {};
        return UU && (eU.name = UU), jU && (eU.version = jU), {
          os: eU
        }
      };

    function PF(UU) {
      var jU, eU, nU;
      return {
        id: null !== (jU = null === (eU = WU.config) || void 0 === eU || null === (eU = eU.sessionTracking) || void 0 === eU || null === (nU = eU.generateSessionId) || void 0 === nU ? void 0 : nU.call(eU)) && void 0 !== jU ? jU : zj(),
        attributes: UU
      }
    }
    const dF = () => ({
      sdk: {
        name: "faro-web",
        version: ee
      }
    });
    var UO = class extends Ue {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let jO = function(UU) {
      return UU.EXCEPTION = "exception", UU.LOG = "log", UU.MEASUREMENT = "measurement", UU.TRACE = "trace", UU.EVENT = "event", UU
    }({});
    const eO = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function nO(UU, jU) {
      var eU, nU;
      if (void 0 === jU) return UU;
      if (void 0 === UU) return {
        resourceSpans: jU
      };
      const FU = null === (eU = UU.resourceSpans) || void 0 === eU ? void 0 : eU[0];
      if (void 0 === FU) return UU;
      const OU = (null === FU || void 0 === FU ? void 0 : FU.scopeSpans) || [],
        pU = (null === jU || void 0 === jU || null === (nU = jU[0]) || void 0 === nU ? void 0 : nU.scopeSpans) || [];
      return Pj(Pj({}, UU), {}, {
        resourceSpans: [Pj(Pj({}, FU), {}, {
          scopeSpans: [...OU, ...pU]
        })]
      })
    }

    function FO(UU) {
      let jU = {
        meta: {}
      };
      return void 0 !== UU[0] && (jU.meta = UU[0].meta), UU.forEach((UU => {
        switch (UU.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const eU = eO[UU.type],
              nU = jU[eU];
            jU = Pj(Pj({}, jU), {}, {
              [eU]: void 0 === nU ? [UU.payload] : [...nU, UU.payload]
            });
            break
          }
          case "trace":
            jU = Pj(Pj({}, jU), {}, {
              traces: nO(jU.traces, UU.payload.resourceSpans)
            })
        }
      })), jU
    }
    var OO = class extends UO {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ee
      }
      send(UU) {
        var jU;
        return this.unpatchedConsole[null !== (jU = this.options.level) && void 0 !== jU ? jU : te.DEBUG]("New event", FO([UU]))
      }
    };
    const pO = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      KO = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      TO = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      wO = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      qO = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      uO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function AO(UU) {
      let {
        weekday: jU,
        day: eU,
        month: nU,
        year: FU,
        hour: OU,
        minute: pU,
        second: KU
      } = UU;
      if (FU < 1900 || eU < 1 || OU > 23 || pU > 59 || KU > 60) return;
      const TU = 60 === KU,
        wU = new Date(0);
      return wU.setUTCFullYear(FU, nU, eU), wU.setUTCHours(OU, pU, TU ? 59 : KU, 0), wU.getUTCDay() === jU && wU.getUTCDate() === eU && wU.getUTCMonth() === nU && wU.getUTCFullYear() === FU && wU.getUTCHours() === OU && wU.getUTCMinutes() === pU && wU.getUTCSeconds() === (TU ? 59 : KU) ? wU.getTime() + (TU ? 1e3 : 0) : void 0
    }
    var lO = class {
      constructor(UU) {
        this.options = UU, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var UU = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const jU = this.sequence++;
        let eU = !1;
        return {
          deliver: function() {
            var eU = bn((function*(eU) {
              const nU = UU.options.getNow();
              let FU, OU = 0;
              for (;;) {
                var pU, KU, TU;
                const wU = UU.options.retry.maxAttempts - OU,
                  qU = yield UU.runAttempt((() => eU(wU, UU.unloading)), OU > 0);
                if (OU += qU.attemptsMade, "success" === qU.kind) return {
                  kind: "success",
                  attempts: OU,
                  elapsedTimeMs: UU.options.getNow() - nU
                };
                if (FU = qU.failure, "terminal" === qU.kind || UU.unloading) return {
                  kind: "terminal",
                  attempts: OU,
                  elapsedTimeMs: UU.options.getNow() - nU,
                  failure: FU
                };
                if (OU >= UU.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: OU,
                  elapsedTimeMs: UU.options.getNow() - nU,
                  failure: FU,
                  reason: "retries-exhausted"
                };
                if (null != qU.retryAfterMs && qU.retryAfterMs > UU.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: OU,
                  elapsedTimeMs: UU.options.getNow() - nU,
                  failure: FU,
                  reason: "retry-after-too-long"
                };
                const uU = Math.min(null !== (pU = qU.retryAfterMs) && void 0 !== pU ? pU : UU.options.retry.initialBackoffMs * Math.pow(UU.options.retry.backoffMultiplier, OU - 1), UU.options.retry.maxBackoffMs);
                if (null === (KU = (TU = UU.options).onRetry) || void 0 === KU || KU.call(TU, uU, OU + 1), yield UU.waitForTurn(jU, uU)) {
                  const jU = UU.options.retry.maxAttempts - OU,
                    FU = yield UU.runAttempt((() => eU(jU, !0)));
                  return OU += FU.attemptsMade, {
                    kind: "success" === FU.kind ? "success" : "terminal",
                    attempts: OU,
                    elapsedTimeMs: UU.options.getNow() - nU,
                    failure: "success" === FU.kind ? void 0 : FU.failure
                  }
                }
              }
            }));
            return function(UU) {
              return eU.apply(this, arguments)
            }
          }(),
          release: () => {
            eU || (eU = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const UU = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const jU of UU) jU.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((eU, nU) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const jU = () => {
                this.inProgress--, this.runNextAttempt()
              };
              UU().then((UU => {
                jU(), eU(UU)
              }), (UU => {
                jU(), nU(UU)
              }))
            },
            isRedelivery: jU
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const UU = this.options.getNow(),
            jU = this.attemptQueue.findIndex((jU => {
              let {
                isRedelivery: eU
              } = jU;
              return this.unloading || !eU || UU >= this.nextSendAt
            }));
          if (jU < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - UU)));
          const [eU] = this.attemptQueue.splice(jU, 1);
          eU.isRedelivery && !this.unloading && (this.nextSendAt = UU + 1), eU.run()
        }
      }
      waitForTurn(UU, jU) {
        const eU = Math.min(jU * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((jU => {
          this.waiting.push({
            sequence: UU,
            readyAt: this.options.getNow() + eU,
            resolve: jU
          }), this.waiting.sort(((UU, jU) => UU.readyAt === jU.readyAt ? UU.sequence - jU.sequence : UU.readyAt - jU.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const UU = this.waiting[0],
          jU = UU.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const jU = this.waiting.indexOf(UU);
          jU >= 0 && this.waiting.splice(jU, 1), UU.resolve(!1), this.scheduleNext()
        }), Math.max(0, jU - this.options.getNow()))
      }
    };

    function JO(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if ({}.hasOwnProperty.call(UU, nU)) {
            if (jU.includes(nU)) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.includes(eU) || {}.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function WO(UU) {
      const {
        size: jU,
        concurrency: eU
      } = UU, nU = [];
      let FU = 0;
      const OU = () => {
        if (FU < eU && nU.length) {
          const {
            producer: UU,
            resolve: jU,
            reject: eU
          } = nU.shift();
          FU++, UU().then((UU => {
            FU--, OU(), jU(UU)
          }), (UU => {
            FU--, OU(), eU(UU)
          }))
        }
      };
      return {
        add: UU => {
          if (nU.length + FU >= jU) throw new Error("Task buffer full");
          return new Promise(((jU, eU) => {
            nU.push({
              producer: UU,
              resolve: jU,
              reject: eU
            }), OU()
          }))
        }
      }
    }
    const aO = ["headers"],
      zO = ["keepalive", "signal"],
      fO = new Set([408, 425, 429, 500, 502, 503, 504]),
      tO = new Set([429, 503]);
    let HO = 0,
      DO = 0;
    var RO = class extends Error {};
    var LO = class extends UO {
      constructor(UU) {
        var jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU, zU;
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ee, this.pendingCustomSends = 0, this.getNow = null !== (jU = UU.getNow) && void 0 !== jU ? jU : Date.now, this.requestTimeoutMs = null !== (eU = UU.requestTimeoutMs) && void 0 !== eU ? eU : 1e4, this.compressionEnabled = null !== (nU = UU.requestCompression) && void 0 !== nU && nU && "undefined" !== typeof CompressionStream, UU.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new lO({
          bufferSize: null !== (FU = UU.bufferSize) && void 0 !== FU ? FU : 30,
          concurrency: null !== (OU = UU.concurrency) && void 0 !== OU ? OU : 5,
          retry: {
            maxAttempts: null !== (pU = null === (KU = UU.retry) || void 0 === KU ? void 0 : KU.maxAttempts) && void 0 !== pU ? pU : 3,
            initialBackoffMs: null !== (TU = null !== (wU = null === (qU = UU.retry) || void 0 === qU ? void 0 : qU.initialBackoffMs) && void 0 !== wU ? wU : UU.defaultRateLimitBackoffMs) && void 0 !== TU ? TU : 1e3,
            maxBackoffMs: null !== (uU = null === (AU = UU.retry) || void 0 === AU ? void 0 : AU.maxBackoffMs) && void 0 !== uU ? uU : 3e4,
            backoffMultiplier: null !== (lU = null === (JU = UU.retry) || void 0 === JU ? void 0 : JU.backoffMultiplier) && void 0 !== lU ? lU : 2
          },
          getNow: this.getNow,
          getRandom: null !== (WU = UU.getRandom) && void 0 !== WU ? WU : Math.random,
          onRetry: (UU, jU) => {
            this.logDebug(`Retrying failed request after ${UU}ms. Attempt ${jU}.`)
          }
        }), this.customPromiseBuffer = WO({
          size: null !== (aU = UU.bufferSize) && void 0 !== aU ? aU : 30,
          concurrency: null !== (zU = UU.concurrency) && void 0 !== zU ? zU : 5
        }), this.defaultPromiseBuffer = {
          add: UU => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(UU);
            const jU = this.deliveryQueue.reserve();
            if (!jU) throw new Error("Task buffer full");
            return this.runBufferedTask(jU, UU)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.deliveryQueue.resume()
        })))
      }
      send(UU) {
        var jU = this;
        return bn((function*() {
          const eU = jU.promiseBuffer;
          if (eU !== jU.defaultPromiseBuffer || eU.add !== jU.defaultBufferAdd) {
            jU.pendingCustomSends++;
            try {
              yield eU.add((() => jU.deliver(UU)))
            } catch (nU) {
              jU.logError("Permanent delivery failure", {
                error: nU,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              jU.pendingCustomSends--
            }
          } else yield jU.deliver(UU)
        }))()
      }
      runBufferedTask(UU, jU) {
        return bn((function*() {
          let eU;
          try {
            return yield UU.deliver(bn((function*() {
              return eU = yield jU(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), eU
          } finally {
            UU.release()
          }
        }))()
      }
      deliver(UU) {
        var jU = this;
        return bn((function*() {
          const eU = jU.deliveryQueue.reserve();
          if (eU) try {
            const nU = yield jU.prepareRequest(UU), FU = yield eU.deliver(((UU, eU) => jU.performAttempt(nU, UU, eU)));
            "terminal" === FU.kind && jU.logError("retries-exhausted" === FU.reason ? "Delivery retries exhausted" : "Permanent delivery failure", qj(qj({}, FU.failure), {}, {
              reason: FU.reason,
              attempts: FU.attempts,
              elapsedTimeMs: FU.elapsedTimeMs
            }))
          } catch (nU) {
            jU.logError("Permanent delivery failure", {
              error: nU,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            eU.release()
          } else jU.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var UU;
        return [this.options.url].concat(null !== (UU = this.config.ignoreUrls) && void 0 !== UU ? UU : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(UU) {
        var jU = this;
        return bn((function*() {
          var eU, nU;
          const FU = FO(UU),
            OU = null === (eU = FU.meta.session) || void 0 === eU ? void 0 : eU.id,
            pU = JSON.stringify(FU),
            KU = null !== (nU = jU.options.requestOptions) && void 0 !== nU ? nU : {},
            {
              headers: TU = {}
            } = KU,
            wU = JO(KU, aO),
            {
              keepalive: qU,
              signal: uU
            } = wU,
            AU = JO(wU, zO),
            lU = {};
          for (const [UU, jU] of Object.entries(TU)) lU[UU] = "function" === typeof jU ? yield jU(): jU;
          let JU = pU,
            WU = function(UU) {
              return "undefined" === typeof TextEncoder ? UU.length : (new TextEncoder).encode(UU).byteLength
            }(pU);
          const aU = {};
          return jU.compressionEnabled && (JU = yield jU.compress(pU), WU = JU.size, aU["Content-Encoding"] = "gzip"), {
            bodySize: WU,
            sessionId: OU,
            requestInit: qj({
              method: "POST",
              headers: qj(qj(qj(qj(qj({
                "Content-Type": "application/json"
              }, aU), lU), jU.options.apiKey ? {
                "x-api-key": jU.options.apiKey
              } : {}), OU ? {
                "x-faro-session-id": OU
              } : {}), {}, {
                "Idempotency-Key": zj(20)
              }),
              body: JU
            }, AU)
          }
        }))()
      }
      performAttempt(UU, jU, eU) {
        var nU = this;
        return bn((function*() {
          var FU;
          const OU = null === (FU = nU.options.requestOptions) || void 0 === FU ? void 0 : FU.signal;
          if (null === OU || void 0 === OU ? void 0 : OU.aborted) return {
            kind: "terminal",
            failure: {
              error: OU.reason
            },
            attemptsMade: 0
          };
          let pU = 0;
          try {
            var KU;
            const FU = yield nU.fetchWithKeepaliveFallback(UU.requestInit, UU.bodySize, !!eU || (null === (KU = nU.options.requestOptions) || void 0 === KU ? void 0 : KU.keepalive), jU, (() => pU++));
            if (nU.handleResponse(FU, UU.sessionId), FU.status >= 200 && FU.status < 300) return {
              kind: "success",
              attemptsMade: pU
            };
            const OU = {
              status: FU.status
            };
            return !fO.has(FU.status) || eU ? {
              kind: "terminal",
              failure: OU,
              attemptsMade: pU
            } : {
              kind: "retry",
              failure: OU,
              attemptsMade: pU,
              retryAfterMs: tO.has(FU.status) ? nU.getRetryAfterDelayMs(FU) : void 0
            }
          } catch (TU) {
            const UU = {
              error: TU
            };
            return (null === OU || void 0 === OU ? void 0 : OU.aborted) || !nU.isFetchNetworkError(TU) || eU ? {
              kind: "terminal",
              failure: UU,
              attemptsMade: pU
            } : {
              kind: "retry",
              failure: UU,
              attemptsMade: pU
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(UU, jU, eU, nU, FU) {
        var OU = this;
        return bn((function*() {
          const pU = OU.getNow(),
            KU = OU.reserveKeepalive(jU, eU);
          try {
            return yield OU.fetchWithTimeout(qj(qj({}, UU), {}, {
              keepalive: KU.keepalive
            }), OU.requestTimeoutMs, FU)
          } catch (wU) {
            var TU;
            if (KU.keepalive && nU > 1 && OU.isFetchNetworkError(wU) && !(wU instanceof RO) && !(null === (TU = OU.options.requestOptions) || void 0 === TU || null === (TU = TU.signal) || void 0 === TU ? void 0 : TU.aborted)) {
              OU.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const jU = OU.requestTimeoutMs - (OU.getNow() - pU);
              return OU.fetchWithTimeout(qj(qj({}, UU), {}, {
                keepalive: !1
              }), jU, FU)
            }
            throw wU
          } finally {
            KU.release()
          }
        }))()
      }
      fetchWithTimeout(UU, jU, eU) {
        var nU = this;
        return bn((function*() {
          var FU;
          const OU = null === (FU = nU.options.requestOptions) || void 0 === FU ? void 0 : FU.signal;
          if (nU.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return eU(), fetch(nU.options.url, qj(qj({}, UU), {}, {
            signal: OU
          }));
          if (jU <= 0) throw new RO("Request timed out");
          const pU = new AbortController,
            KU = () => pU.abort(null === OU || void 0 === OU ? void 0 : OU.reason);
          null === OU || void 0 === OU || OU.addEventListener("abort", KU, {
            once: !0
          });
          let TU = !1;
          const wU = setTimeout((() => {
            TU = !0, pU.abort()
          }), jU);
          try {
            return eU(), yield fetch(nU.options.url, qj(qj({}, UU), {}, {
              signal: pU.signal
            }))
          } catch (qU) {
            if (TU && !(null === OU || void 0 === OU ? void 0 : OU.aborted)) throw new RO("Request timed out");
            throw qU
          } finally {
            clearTimeout(wU), null === OU || void 0 === OU || OU.removeEventListener("abort", KU)
          }
        }))()
      }
      getRetryAfterDelayMs(UU) {
        const jU = UU.headers.get("Retry-After");
        if (!jU) return;
        if (/^\d+$/.test(jU)) {
          const UU = 1e3 * Number(jU);
          return Number.isFinite(UU) ? UU : Number.POSITIVE_INFINITY
        }
        const eU = this.getNow(),
          nU = function(UU, jU) {
            const eU = pO.exec(UU);
            if (eU) {
              const [, UU, jU, nU, FU, OU, pU, KU] = eU;
              return AO({
                weekday: wO.indexOf(UU),
                day: Number(jU),
                month: uO.indexOf(nU),
                year: Number(FU),
                hour: Number(OU),
                minute: Number(pU),
                second: Number(KU)
              })
            }
            const nU = KO.exec(UU);
            if (nU) {
              const [, UU, eU, pU, KU, TU, wU, qU] = nU, uU = new Date(jU);
              if (Number.isNaN(uU.getTime())) return;
              const AU = uU.getUTCFullYear();
              let lU = 100 * Math.floor(AU / 100) + Number(KU);
              lU < AU && (lU += 100);
              const JU = uO.indexOf(pU),
                WU = {
                  month: JU,
                  day: Number(eU),
                  hour: Number(TU),
                  minute: Number(wU),
                  second: Number(qU),
                  millisecond: 0
                },
                aU = {
                  month: uU.getUTCMonth(),
                  day: uU.getUTCDate(),
                  hour: uU.getUTCHours(),
                  minute: uU.getUTCMinutes(),
                  second: uU.getUTCSeconds(),
                  millisecond: uU.getUTCMilliseconds()
                };
              return (lU > AU + 50 || lU === AU + 50 && (OU = aU, ((FU = WU).month - OU.month || FU.day - OU.day || FU.hour - OU.hour || FU.minute - OU.minute || FU.second - OU.second || FU.millisecond - OU.millisecond) > 0)) && (lU -= 100), AO({
                weekday: qO.indexOf(UU),
                day: Number(eU),
                month: JU,
                year: lU,
                hour: Number(TU),
                minute: Number(wU),
                second: Number(qU)
              })
            }
            var FU, OU;
            const pU = TO.exec(UU);
            if (!pU) return;
            const [, KU, TU, wU, qU, uU, AU, lU, JU] = pU;
            return AO({
              weekday: wO.indexOf(KU),
              day: Number(null !== wU && void 0 !== wU ? wU : qU),
              month: uO.indexOf(TU),
              year: Number(JU),
              hour: Number(uU),
              minute: Number(AU),
              second: Number(lU)
            })
          }(jU, eU);
        return null == nU ? void 0 : Math.max(0, nU - eU)
      }
      reserveKeepalive(UU, jU) {
        if (!1 === jU || UU > 6e4 || HO + UU > 6e4 || DO >= 9) return {
          keepalive: !1,
          release: Cj
        };
        HO += UU, DO++;
        let eU = !1;
        return {
          keepalive: !0,
          release: () => {
            eU || (eU = !0, HO -= UU, DO--)
          }
        }
      }
      handleResponse(UU, jU) {
        202 === UU.status && "invalid" === UU.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), jU), UU.text().catch(Cj)
      }
      isFetchNetworkError(UU) {
        return UU instanceof TypeError || UU instanceof RO || UU instanceof DOMException && "AbortError" === UU.name
      }
      compress(UU) {
        return bn((function*() {
          const jU = [],
            eU = new ReadableStream({
              start(jU) {
                jU.enqueue((new TextEncoder).encode(UU)), jU.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: UU,
              value: nU
            } = yield eU.read();
            if (UU) return new Blob(jU);
            jU.push(nU)
          }
        }))()
      }
      extendFaroSession(UU, jU, eU) {
        var nU, FU;
        const OU = UU.sessionTracking;
        if (!(null === OU || void 0 === OU ? void 0 : OU.enabled)) return void jU("Session expired.");
        const {
          fetchUserSession: pU,
          storeUserSession: KU
        } = Qj(OU), TU = null === (nU = this.metas.value.session) || void 0 === nU ? void 0 : nU.id, wU = null === (FU = pU()) || void 0 === FU ? void 0 : FU.sessionId;
        eU && eU === TU && eU === wU ? (Ej({
          fetchUserSession: pU,
          storeUserSession: KU
        })({
          forceSessionExtend: !0
        }), jU("Session expired; created new session.")) : jU("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const SO = () => {
      const UU = window.k6;
      return {
        k6: qj({
          isK6Browser: !0
        }, (null === UU || void 0 === UU ? void 0 : UU.testRunId) && {
          testRunId: null === UU || void 0 === UU ? void 0 : UU.testRunId
        })
      }
    };
    let cO, NO;

    function XO() {
      let {
        generatePageId: UU,
        initialPageMeta: jU
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const eU = location.href;
        return oU(UU) && cO !== eU && (cO = eU, NO = UU(location)), {
          page: qj(qj({
            url: eU
          }, NO ? {
            id: NO
          } : {}), jU)
        }
      }
    }

    function oO() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj,
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eU = kj;
      return jU > 0 && (eU.error = jU >= 1 ? function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        UU.error(`${eU.prefix}\n`, ...nU)
      } : Cj, eU.warn = jU >= 2 ? function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        UU.warn(`${eU.prefix}\n`, ...nU)
      } : Cj, eU.info = jU >= 3 ? function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        UU.info(`${eU.prefix}\n`, ...nU)
      } : Cj, eU.debug = jU >= 4 ? function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        UU.debug(`${eU.prefix}\n`, ...nU)
      } : Cj), eU
    }
    const EO = "faro",
      BO = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      ZO = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function rO(UU) {
      var jU, eU, FU, OU, pU, KU;
      const TU = [],
        qU = oO(UU.unpatchedConsole, UU.internalLoggerLevel);
      UU.transports ? ((UU.url || UU.apiKey) && qU.error('if "transports" is defined, "url" and "apiKey" should not be defined'), TU.push(...UU.transports)) : UU.url ? TU.push(new LO({
        url: UU.url,
        apiKey: UU.apiKey,
        requestCompression: UU.requestCompression
      })) : qU.error('either "url" or "transports" must be defined');
      const {
        dedupe: uU = !0,
        eventDomain: AU = nU,
        globalObjectKey: lU = EO,
        instrumentations: JU = mF(),
        internalLoggerLevel: WU = sj,
        isolate: aU = !1,
        logArgsSerializer: zU = Be,
        metas: fU = IO(UU),
        paused: tU = !1,
        preventGlobalExposure: HU = !1,
        unpatchedConsole: DU = dj,
        url: RU,
        experimental: LU
      } = UU, SU = JO(UU, ZO), cU = null !== (jU = null === LU || void 0 === LU ? void 0 : LU.trackNavigation) && void 0 !== jU && jU, NU = {
        dataAttributeName: UF(null !== (eU = null === (FU = UU.userActionsInstrumentation) || void 0 === FU ? void 0 : FU.dataAttributeName) && void 0 !== eU ? eU : vn),
        excludeItem: null === (OU = UU.userActionsInstrumentation) || void 0 === OU ? void 0 : OU.excludeItem,
        initialActivityTimeout: jF(null === (pU = UU.userActionsInstrumentation) || void 0 === pU ? void 0 : pU.initialActivityTimeout, 100, (UU => qU.warn(UU)))
      };
      return qj(qj({}, SU), {}, {
        batching: qj(qj({}, BO), UU.batching),
        dedupe: uU,
        globalObjectKey: lU,
        instrumentations: YO(JU, UU),
        internalLoggerLevel: WU,
        isolate: aU,
        logArgsSerializer: zU,
        metas: fU,
        parseStacktrace: We,
        paused: tU,
        preventGlobalExposure: HU,
        transports: TU,
        unpatchedConsole: DU,
        eventDomain: AU,
        ignoreUrls: [...null !== (KU = UU.ignoreUrls) && void 0 !== KU ? KU : [], ...RU ? [RU] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: qj(qj(qj({}, wU), UU.sessionTracking), GO({
          trackGeolocation: UU.trackGeolocation,
          sessionTracking: UU.sessionTracking
        })),
        userActionsInstrumentation: NU,
        experimental: {
          trackNavigation: cU
        }
      })
    }

    function YO(UU, jU) {
      let {
        experimental: eU
      } = jU;
      var nU;
      const FU = null !== (nU = null === eU || void 0 === eU ? void 0 : eU.trackNavigation) && void 0 !== nU && nU;
      return UU.filter((UU => !("@grafana/faro-web-sdk:instrumentation-navigation" === UU.name && !FU)))
    }

    function IO(UU) {
      var jU, eU, nU;
      const {
        page: FU,
        generatePageId: OU
      } = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.pageTracking) && void 0 !== jU ? jU : {}, pU = [xF, vF, XO({
        generatePageId: OU,
        initialPageMeta: FU
      }), ...null !== (eU = UU.metas) && void 0 !== eU ? eU : [], dF];
      return XU(null === (nU = window) || void 0 === nU ? void 0 : nU.k6) ? [...pU, SO] : pU
    }

    function GO(UU) {
      let {
        trackGeolocation: jU,
        sessionTracking: eU
      } = UU;
      var nU;
      const FU = {};
      return cU(jU) && (FU.geoLocationTrackingEnabled = jU), sU(FU) ? {} : {
        session: qj(qj({}, null !== (nU = null === eU || void 0 === eU ? void 0 : eU.session) && void 0 !== nU ? nU : {}), {}, {
          overrides: FU
        })
      }
    }
    const hO = new WeakSet;

    function VO(UU) {
      return hO.add(UU), UU
    }

    function yO(UU, jU) {
      if (UU.capture) return VO(UU.capture(jU));
      const eU = VO(UU.value);
      return null === jU || void 0 === jU || jU(), eU
    }

    function iO(UU) {
      const jU = `__faroBundleId_${UU}`,
        eU = null === qU || void 0 === qU ? void 0 : qU[jU];
      if ("string" === typeof eU && "" !== eU) return eU;
      const nU = "undefined" !== typeof window ? window[jU] : void 0;
      return "string" === typeof nU && "" !== nU ? nU : void 0
    }

    function gO(UU) {
      var jU, eU;
      const nU = UU.config.app.name,
        FU = nU ? function(UU) {
          return null === qU || void 0 === qU ? void 0 : qU[`__faroGitHash_${UU}`]
        }(nU) : void 0,
        OU = {
          sdk: {
            version: ee,
            name: "faro"
          },
          app: Pj({
            bundleId: nU && iO(nU)
          }, void 0 !== FU ? {
            gitHash: FU
          } : {})
        },
        pU = null === (jU = UU.config.sessionTracking) || void 0 === jU ? void 0 : jU.session;
      pU && UU.api.setSession(pU), UU.config.app && (OU.app = Pj(Pj({}, UU.config.app), OU.app)), UU.config.user && (OU.user = UU.config.user), UU.config.view && (OU.view = UU.config.view), UU.metas.add(OU, ...null !== (eU = UU.config.metas) && void 0 !== eU ? eU : [])
    }
    var QO = class {
      constructor(UU, jU) {
        var eU, nU;
        this.signalBuffer = [], this.itemLimit = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.itemLimit) && void 0 !== eU ? eU : 50, this.sendTimeout = null !== (nU = null === jU || void 0 === jU ? void 0 : jU.sendTimeout) && void 0 !== nU ? nU : 250, this.paused = (null === jU || void 0 === jU ? void 0 : jU.paused) || !1, this.sendFn = UU, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(UU) {
        this.paused || (this.signalBuffer.push(UU), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(UU) {
        const jU = new Map;
        return UU.forEach((UU => {
          const eU = JSON.stringify(UU.meta);
          let nU = jU.get(eU);
          nU = void 0 === nU ? [UU] : [...nU, UU], jU.set(eU, nU)
        })), Array.from(jU.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const UU = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(UU).forEach(this.sendFn)
        } catch (jU) {
          throw this.signalBuffer = [...UU, ...this.signalBuffer], this.trimBufferToLimit(), jU
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function CO(UU, jU, eU, nU) {
      var FU;
      jU.debug("Initializing transports");
      const OU = [];
      let pU = [];
      const KU = UU => {
        let jU = UU;
        for (const nU of pU) {
          const UU = jU.map(nU).filter(Boolean);
          if (0 === UU.length) return [];
          jU = mO(UU, eU)
        }
        return jU
      };
      let TU;
      (null === (FU = eU.batching) || void 0 === FU ? void 0 : FU.enabled) && (TU = new QO((UU => {
        const eU = KU(UU);
        if (0 !== eU.length)
          for (const nU of OU) jU.debug(`Transporting item using ${nU.name}\n`, eU), nU.isBatched() && nU.send(eU)
      }), {
        sendTimeout: eU.batching.sendTimeout,
        itemLimit: eU.batching.itemLimit,
        paused: eU.paused
      }));
      return {
        add: function() {
          jU.debug("Adding transports");
          for (var FU = arguments.length, pU = new Array(FU), KU = 0; KU < FU; KU++) pU[KU] = arguments[KU];
          pU.forEach((FU => {
            jU.debug(`Adding "${FU.name}" transport`), OU.some((UU => UU === FU)) ? jU.warn(`Transport ${FU.name} is already added`) : (FU.unpatchedConsole = UU, FU.internalLogger = jU, FU.config = eU, FU.metas = nU, OU.push(FU))
          }))
        },
        addBeforeSendHooks: function() {
          jU.debug("Adding beforeSendHooks\n", pU);
          for (var UU = arguments.length, eU = new Array(UU), nU = 0; nU < UU; nU++) eU[nU] = arguments[nU];
          eU.forEach((UU => {
            UU && pU.push(UU)
          }))
        },
        getBeforeSendHooks: () => [...pU],
        execute: UU => {
          var FU;
          if (!eU.paused && ij(nU).shouldCapture()) {
            if (uU = UU.meta, !hO.has(uU)) {
              var pU, wU, qU;
              const jU = null === (pU = nU.value.session) || void 0 === pU ? void 0 : pU.id,
                FU = yO(nU);
              if (eU.paused) return;
              const OU = Pj({}, UU.meta);
              (null === (wU = OU.session) || void 0 === wU ? void 0 : wU.id) === jU && (null === (qU = FU.session) || void 0 === qU ? void 0 : qU.id) !== jU && (void 0 === FU.session ? delete OU.session : OU.session = FU.session), UU = Pj(Pj({}, UU), {}, {
                meta: VO(OU)
              })
            }
            var uU;
            (null === (FU = eU.batching) || void 0 === FU ? void 0 : FU.enabled) && (null === TU || void 0 === TU || TU.addItem(UU)), (UU => {
              var nU;
              if ((null === (nU = eU.batching) || void 0 === nU ? void 0 : nU.enabled) && OU.every((UU => UU.isBatched()))) return;
              const [FU] = KU([UU]);
              if (void 0 !== FU)
                for (const KU of OU) {
                  var pU;
                  jU.debug(`Transporting item using ${KU.name}\n`, FU), KU.isBatched() ? (null === (pU = eU.batching) || void 0 === pU ? void 0 : pU.enabled) || KU.send([FU]) : KU.send(FU)
                }
            })(UU)
          }
        },
        isPaused: () => eU.paused,
        pause: () => {
          jU.debug("Pausing transports"), null === TU || void 0 === TU || TU.pause(), eU.paused = !0
        },
        remove: function() {
          jU.debug("Removing transports");
          for (var UU = arguments.length, eU = new Array(UU), nU = 0; nU < UU; nU++) eU[nU] = arguments[nU];
          eU.forEach((UU => {
            jU.debug(`Removing "${UU.name}" transport`);
            const eU = OU.indexOf(UU); - 1 !== eU ? OU.splice(eU, 1) : jU.warn(`Transport "${UU.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var UU = arguments.length, eU = new Array(UU), nU = 0; nU < UU; nU++) eU[nU] = arguments[nU];
          jU.debug("Removing beforeSendHooks"), pU = pU.filter((UU => !eU.includes(UU)))
        },
        get transports() {
          return [...OU]
        },
        unpause: () => {
          jU.debug("Unpausing transports"), null === TU || void 0 === TU || TU.start(), eU.paused = !1
        }
      }
    }

    function mO(UU, jU) {
      if (jU.preserveOriginalError)
        for (const eU of UU) "exception" === eU.type && delete eU.payload.originalError;
      return UU
    }
    let kO = dj;

    function sO(UU) {
      var jU;
      return kO = null !== (jU = UU.unpatchedConsole) && void 0 !== jU ? jU : kO, kO
    }
    let bO, MO = kj;

    function xO(UU, jU) {
      return MO = oO(UU, jU.internalLoggerLevel), MO
    }

    function vO(UU) {
      let {
        internalLogger: jU,
        config: eU,
        metas: nU,
        transports: FU,
        tracesApi: OU,
        userActionsApi: pU
      } = UU;
      var KU;
      jU.debug("Initializing exceptions API");
      let TU = null;
      bO = null !== (KU = eU.parseStacktrace) && void 0 !== KU ? KU : bO;
      const wU = UU => {
          jU.debug("Changing stacktrace parser"), bO = null !== UU && void 0 !== UU ? UU : bO
        },
        {
          ignoreErrors: qU = [],
          preserveOriginalError: uU
        } = eU;
      return wU(eU.parseStacktrace), {
        changeStacktraceParser: wU,
        getStacktraceParser: () => bO,
        pushError: function(UU) {
          let {
            skipDedupe: KU,
            stackFrames: wU,
            type: AU,
            context: lU,
            spanContext: JU,
            timestampOverwriteMs: WU,
            originalError: aU,
            fingerprint: zU,
            fatal: fU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(UU, jU) {
              const {
                message: eU,
                name: nU,
                stack: FU
              } = jU;
              return OU = UU, pU = eU + " " + nU + " " + FU, OU.some((UU => RU(UU) ? pU.includes(UU) : !!pU.match(UU)));
              var OU, pU
            }(qU, null !== aU && void 0 !== aU ? aU : UU)) try {
            var tU, HU;
            if (!ij(nU).shouldCapture()) return;
            const qU = Gj(Pj(Pj({}, function(UU) {
                let jU = UU.cause;
                hU(jU) ? jU = UU.cause.toString() : null !== jU && (XU(UU.cause) || EU(UU.cause)) ? jU = Ij(UU.cause) : null != jU && (jU = UU.cause.toString());
                return null == jU ? {} : {
                  cause: jU
                }
              }(null !== aU && void 0 !== aU ? aU : UU)), null !== lU && void 0 !== lU ? lU : {})),
              RU = Pj(Pj(Pj(Pj({
                type: AU || UU.name || "Error",
                value: UU.message,
                timestamp: WU ? Wj(WU) : Jj(),
                trace: JU ? {
                  trace_id: JU.traceId,
                  span_id: JU.spanId
                } : OU.getTraceContext()
              }, sU(qU) ? {} : {
                context: qU
              }), uU ? {
                originalError: aU
              } : {}), zU ? {
                fingerprint: zU
              } : {}), void 0 !== fU ? {
                fatal: fU
              } : {});
            wU = null !== (tU = wU) && void 0 !== tU ? tU : UU.stack ? null === bO || void 0 === bO ? void 0 : bO(UU).frames : void 0, (null === wU || void 0 === wU ? void 0 : wU.length) && (RU.stacktrace = {
              frames: wU
            });
            const LU = {
              type: RU.type,
              value: RU.value,
              stacktrace: RU.stacktrace,
              context: RU.context,
              fingerprint: RU.fingerprint,
              fatal: null !== (HU = RU.fatal) && void 0 !== HU && HU
            };
            if (!KU && eU.dedupe && !DU(TU) && fj(LU, TU)) return void jU.debug("Skipping error push because it is the same as the last one\n", RU);
            const SU = TU,
              cU = yO(nU);
            if (TU !== SU && !KU && eU.dedupe && fj(LU, TU)) return;
            TU = LU;
            const NU = {
              meta: cU,
              payload: RU,
              type: "exception"
            };
            jU.debug("Pushing exception\n", NU), cF(pU.getActiveUserAction(), NU) || FU.execute(NU)
          } catch (LU) {
            jU.error("Error pushing event", LU)
          }
        }
      }
    }

    function PO(UU, jU, eU, nU, FU) {
      jU.debug("Initializing API");
      let OU = null;
      const pU = function(UU) {
          let {
            transports: jU,
            internalLogger: eU,
            config: nU,
            pushEvent: FU
          } = UU;
          var OU;
          const pU = null === (OU = nU.userActionsInstrumentation) || void 0 === OU ? void 0 : OU.excludeItem;
          let KU;
          const TU = () => KU;
          return {
            startUserAction: (UU, nU, OU) => {
              if (void 0 === TU()) {
                const eU = new LF({
                  name: UU,
                  transports: jU,
                  attributes: nU,
                  trigger: (null === OU || void 0 === OU ? void 0 : OU.triggerName) || "faroApiCall",
                  importance: (null === OU || void 0 === OU ? void 0 : OU.importance) || DF.Normal,
                  trackUserActionsExcludeItem: pU,
                  pushEvent: FU
                });
                return eU.filter((UU => [3, 2].includes(UU))).first().subscribe((() => {
                  KU = void 0
                })), SF.notify({
                  type: HF,
                  userAction: eU,
                  initialActivityTimeout: null === OU || void 0 === OU ? void 0 : OU.initialActivityTimeout
                }), KU = eU, KU
              }
              eU.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: TU
          }
        }({
          transports: FU,
          config: eU,
          internalLogger: jU,
          pushEvent: (UU, eU, nU, FU) => {
            OU ? OU(UU, eU, nU, FU) : jU.warn("pushEventImpl is not initialized. Event dropped:", {
              name: UU,
              attributes: eU,
              domain: nU,
              options: FU
            })
          }
        }),
        KU = function(UU, jU, eU, nU, FU) {
          let OU;
          return jU.debug("Initializing traces API"), {
            getOTEL: () => OU,
            getTraceContext: () => {
              const UU = null === OU || void 0 === OU ? void 0 : OU.trace.getSpanContext(OU.context.active());
              return UU ? {
                trace_id: UU.traceId,
                span_id: UU.spanId
              } : void 0
            },
            initOTEL: (UU, eU) => {
              jU.debug("Initializing OpenTelemetry"), OU = {
                trace: UU,
                context: eU
              }
            },
            isOTELInitialized: () => !!OU,
            pushTraces: UU => {
              try {
                if (!ij(nU).shouldCapture()) return;
                const eU = {
                  type: "trace",
                  payload: UU,
                  meta: yO(nU)
                };
                jU.debug("Pushing trace\n", eU), FU.execute(eU)
              } catch (eU) {
                jU.error("Error pushing trace\n", eU)
              }
            }
          }
        }(0, jU, 0, nU, FU),
        TU = {
          unpatchedConsole: UU,
          internalLogger: jU,
          userActionsApi: pU,
          config: eU,
          metas: nU,
          transports: FU,
          tracesApi: KU
        },
        wU = function(UU) {
          let {
            internalLogger: jU,
            config: eU,
            metas: nU,
            transports: FU,
            tracesApi: OU,
            userActionsApi: pU
          } = UU, KU = null;
          return {
            pushEvent: function(UU, TU, wU) {
              let {
                skipDedupe: qU,
                spanContext: uU,
                timestampOverwriteMs: AU,
                customPayloadTransformer: lU = UU => UU
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!ij(nU).shouldCapture()) return;
                const JU = Gj(TU),
                  WU = lU({
                    name: UU,
                    domain: null !== wU && void 0 !== wU ? wU : eU.eventDomain,
                    attributes: sU(JU) ? void 0 : JU,
                    timestamp: AU ? Wj(AU) : Jj(),
                    trace: uU ? {
                      trace_id: uU.traceId,
                      span_id: uU.spanId
                    } : OU.getTraceContext()
                  }),
                  aU = {
                    name: WU.name,
                    attributes: WU.attributes,
                    domain: WU.domain
                  };
                if (!qU && eU.dedupe && !DU(KU) && fj(aU, KU)) return void jU.debug("Skipping event push because it is the same as the last one\n", WU);
                const zU = KU,
                  fU = yO(nU);
                if (KU !== zU && !qU && eU.dedupe && fj(aU, KU)) return;
                KU = aU;
                const tU = {
                  meta: fU,
                  payload: WU,
                  type: "event"
                };
                jU.debug("Pushing event\n", tU), cF(pU.getActiveUserAction(), tU) || FU.execute(tU)
              } catch (JU) {
                jU.error("Error pushing event", JU)
              }
            }
          }
        }(TU);
      return OU = wU.pushEvent, Pj(Pj(Pj(Pj(Pj(Pj(Pj({}, KU), vO(TU)), function(UU) {
        let jU, eU, nU, FU, {
          internalLogger: OU,
          metas: pU
        } = UU;
        OU.debug("Initializing meta API");
        const KU = UU => {
            eU && pU.remove(eU), eU = {
              user: UU
            }, pU.add(eU)
          },
          TU = (UU, eU) => {
            var nU;
            const FU = null === eU || void 0 === eU ? void 0 : eU.overrides,
              OU = FU ? {
                overrides: Pj(Pj({}, null === jU || void 0 === jU || null === (nU = jU.session) || void 0 === nU ? void 0 : nU.overrides), FU)
              } : {};
            jU && pU.remove(jU), jU = {
              session: Pj(Pj({}, sU(UU) ? void 0 : UU), OU)
            }, pU.add(jU)
          },
          wU = (UU, jU) => {
            ij(pU).notifySessionUpdate({
              type: "replace",
              session: UU,
              overrides: null === jU || void 0 === jU ? void 0 : jU.overrides
            }), TU(UU, jU)
          },
          qU = () => pU.value.session,
          uU = () => pU.value.page;
        return {
          setUser: KU,
          resetUser: KU,
          setSession: wU,
          resetSession: wU,
          getSession: qU,
          setView: (UU, jU) => {
            var eU;
            if ((null === jU || void 0 === jU ? void 0 : jU.overrides) && (ij(pU).notifySessionUpdate({
                type: "overrides",
                overrides: jU.overrides
              }), TU(qU(), {
                overrides: jU.overrides
              })), (null === nU || void 0 === nU || null === (eU = nU.view) || void 0 === eU ? void 0 : eU.name) === (null === UU || void 0 === UU ? void 0 : UU.name)) return;
            const FU = nU;
            nU = {
              view: UU
            }, pU.add(nU), FU && pU.remove(FU)
          },
          getView: () => pU.value.view,
          setPage: UU => {
            var jU;
            const eU = RU(UU) ? Pj(Pj({}, null !== (jU = null === FU || void 0 === FU ? void 0 : FU.page) && void 0 !== jU ? jU : uU()), {}, {
              id: UU
            }) : UU;
            FU && pU.remove(FU), FU = {
              page: eU
            }, pU.add(FU)
          },
          getPage: uU
        }
      }(TU)), function(UU) {
        let {
          internalLogger: jU,
          config: eU,
          metas: nU,
          transports: FU,
          tracesApi: OU,
          userActionsApi: pU
        } = UU;
        var KU;
        jU.debug("Initializing logs API");
        let TU = null;
        const wU = null !== (KU = eU.logArgsSerializer) && void 0 !== KU ? KU : Be;
        return {
          pushLog: function(UU) {
            let {
              context: KU,
              level: qU,
              skipDedupe: uU,
              spanContext: AU,
              timestampOverwriteMs: lU
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!ij(nU).shouldCapture()) return;
              const JU = Gj(KU),
                WU = {
                  message: wU(UU),
                  level: null !== qU && void 0 !== qU ? qU : "log",
                  context: sU(JU) ? void 0 : JU,
                  timestamp: lU ? Wj(lU) : Jj(),
                  trace: AU ? {
                    trace_id: AU.traceId,
                    span_id: AU.spanId
                  } : OU.getTraceContext()
                },
                aU = {
                  message: WU.message,
                  level: WU.level,
                  context: WU.context
                };
              if (!uU && eU.dedupe && !DU(TU) && fj(aU, TU)) return void jU.debug("Skipping log push because it is the same as the last one\n", WU);
              const zU = TU,
                fU = yO(nU);
              if (TU !== zU && !uU && eU.dedupe && fj(aU, TU)) return;
              TU = aU;
              const tU = {
                type: "log",
                payload: WU,
                meta: fU
              };
              jU.debug("Pushing log\n", tU), cF(pU.getActiveUserAction(), tU) || FU.execute(tU)
            } catch (JU) {
              jU.error("Error pushing log\n", JU)
            }
          }
        }
      }(TU)), function(UU) {
        let {
          internalLogger: jU,
          config: eU,
          metas: nU,
          transports: FU,
          tracesApi: OU,
          userActionsApi: pU
        } = UU;
        jU.debug("Initializing measurements API");
        let KU = null;
        return {
          pushMeasurement: function(UU) {
            let {
              skipDedupe: TU,
              context: wU,
              spanContext: qU,
              timestampOverwriteMs: uU
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!ij(nU).shouldCapture()) return;
              const AU = Gj(wU),
                lU = Pj(Pj({}, UU), {}, {
                  trace: qU ? {
                    trace_id: qU.traceId,
                    span_id: qU.spanId
                  } : OU.getTraceContext(),
                  timestamp: uU ? Wj(uU) : Jj(),
                  context: sU(AU) ? void 0 : AU
                }),
                JU = {
                  type: lU.type,
                  values: lU.values,
                  context: lU.context
                };
              if (!TU && eU.dedupe && !DU(KU) && fj(JU, KU)) return void jU.debug("Skipping measurement push because it is the same as the last one\n", lU);
              const WU = KU,
                aU = yO(nU);
              if (KU !== WU && !TU && eU.dedupe && fj(JU, KU)) return;
              KU = JU;
              const zU = {
                type: "measurement",
                payload: lU,
                meta: aU
              };
              jU.debug("Pushing measurement\n", zU), cF(pU.getActiveUserAction(), zU) || FU.execute(zU)
            } catch (AU) {
              jU.error("Error pushing measurement\n", AU)
            }
          }
        }
      }(TU)), wU), pU)
    }

    function dO(UU) {
      const jU = sO(UU),
        eU = xO(jU, UU);
      if (JU() && !UU.isolate) return void eU.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      eU.debug("Initializing");
      const nU = function(UU, jU) {
          let eU, nU = [],
            FU = [],
            OU = [],
            pU = 0,
            KU = 0;
          const TU = () => nU.reduce(((UU, jU) => Object.assign(UU, oU(jU) ? jU() : jU)), {}),
            wU = () => {
              if (FU.length) {
                const UU = TU();
                FU.forEach((jU => jU(UU)))
              }
            };
          return {
            add: function() {
              for (var UU = arguments.length, eU = new Array(UU), FU = 0; FU < UU; FU++) eU[FU] = arguments[FU];
              jU.debug("Adding metas\n", eU), nU.push(...eU), wU()
            },
            remove: function() {
              for (var UU = arguments.length, eU = new Array(UU), FU = 0; FU < UU; FU++) eU[FU] = arguments[FU];
              jU.debug("Removing metas\n", eU), nU = nU.filter((UU => !eU.includes(UU))), wU()
            },
            addListener: UU => {
              jU.debug("Adding metas listener\n", UU), FU.push(UU)
            },
            removeListener: UU => {
              jU.debug("Removing metas listener\n", UU), FU = FU.filter((jU => jU !== UU))
            },
            capture: UU => {
              var jU;
              const nU = void 0 !== eU,
                FU = null !== (jU = eU) && void 0 !== jU ? jU : OU;
              nU || (eU = FU, pU = 0, KU = FU.length);
              try {
                for (; pU < KU;) {
                  const UU = FU[pU++];
                  null === UU || void 0 === UU || UU()
                }
                const jU = VO(TU());
                return null === UU || void 0 === UU || UU(), jU
              } finally {
                nU || (eU = void 0)
              }
            },
            addCaptureListener: UU => {
              OU.push(UU)
            },
            removeCaptureListener: UU => {
              OU = OU.filter((jU => jU !== UU))
            },
            get value() {
              return TU()
            }
          }
        }(0, eU),
        FU = CO(jU, eU, UU, nU),
        OU = PO(jU, eU, UU, nU, FU),
        pU = function(UU, jU, eU, nU, FU, OU) {
          jU.debug("Initializing instrumentations");
          const pU = [];
          return {
            add: function() {
              jU.debug("Adding instrumentations");
              for (var KU = arguments.length, TU = new Array(KU), wU = 0; wU < KU; wU++) TU[wU] = arguments[wU];
              TU.forEach((KU => {
                jU.debug(`Adding "${KU.name}" instrumentation`), pU.some((UU => UU.name === KU.name)) ? jU.warn(`Instrumentation ${KU.name} is already added`) : (KU.unpatchedConsole = UU, KU.internalLogger = jU, KU.config = eU, KU.metas = nU, KU.transports = FU, KU.api = OU, pU.push(KU), KU.initialize())
              }))
            },
            get instrumentations() {
              return [...pU]
            },
            remove: function() {
              jU.debug("Removing instrumentations");
              for (var UU = arguments.length, eU = new Array(UU), nU = 0; nU < UU; nU++) eU[nU] = arguments[nU];
              eU.forEach((UU => {
                var eU, nU;
                jU.debug(`Removing "${UU.name}" instrumentation`);
                const FU = pU.reduce(((jU, eU, nU) => null === jU && eU.name === UU.name ? nU : null), null);
                null !== FU ? (null === (eU = (nU = pU[FU]).destroy) || void 0 === eU || eU.call(nU), pU.splice(FU, 1)) : jU.warn(`Instrumentation "${UU.name}" is not added`)
              }))
            }
          }
        }(jU, eU, UU, nU, FU, OU),
        KU = aU(jU, eU, UU, nU, FU, OU, pU);
      return gO(KU),
        function(UU) {
          UU.transports.add(...UU.config.transports), UU.transports.addBeforeSendHooks(UU.config.beforeSend)
        }(KU),
        function(UU) {
          UU.instrumentations.add(...UU.config.instrumentations)
        }(KU), KU
    }

    function Up(UU) {
      const jU = rO(UU);
      if (jU) return dO(jU)
    }
  },
  10488: function(UU, jU, eU) {
    var nU;
    ! function(FU, OU) {
      var pU = "function",
        KU = "undefined",
        TU = "object",
        wU = "string",
        qU = "major",
        uU = "model",
        AU = "name",
        lU = "type",
        JU = "vendor",
        WU = "version",
        aU = "architecture",
        zU = "console",
        fU = "mobile",
        tU = "tablet",
        HU = "smarttv",
        DU = "wearable",
        RU = "embedded",
        LU = "Amazon",
        SU = "Apple",
        cU = "ASUS",
        NU = "BlackBerry",
        XU = "Browser",
        oU = "Chrome",
        EU = "Firefox",
        BU = "Google",
        ZU = "Honor",
        rU = "Huawei",
        YU = "LG",
        IU = "Microsoft",
        GU = "Motorola",
        hU = "Nvidia",
        VU = "OnePlus",
        yU = "Opera",
        iU = "OPPO",
        gU = "Samsung",
        QU = "Sharp",
        CU = "Sony",
        mU = "Xiaomi",
        kU = "Zebra",
        sU = "Facebook",
        bU = "Chromium OS",
        MU = "Mac OS",
        xU = " Browser",
        vU = function(UU) {
          for (var jU = {}, eU = 0; eU < UU.length; eU++) jU[UU[eU].toUpperCase()] = UU[eU];
          return jU
        },
        PU = function(UU, jU) {
          return typeof UU === wU && -1 !== dU(jU).indexOf(dU(UU))
        },
        dU = function(UU) {
          return UU.toLowerCase()
        },
        Uj = function(UU, jU) {
          if (typeof UU === wU) return UU = UU.replace(/^\s\s*/, ""), typeof jU === KU ? UU : UU.substring(0, 500)
        },
        jj = function(UU, jU) {
          for (var eU, nU, FU, KU, wU, qU, uU = 0; uU < jU.length && !wU;) {
            var AU = jU[uU],
              lU = jU[uU + 1];
            for (eU = nU = 0; eU < AU.length && !wU && AU[eU];)
              if (wU = AU[eU++].exec(UU))
                for (FU = 0; FU < lU.length; FU++) qU = wU[++nU], typeof(KU = lU[FU]) === TU && KU.length > 0 ? 2 === KU.length ? typeof KU[1] == pU ? this[KU[0]] = KU[1].call(this, qU) : this[KU[0]] = KU[1] : 3 === KU.length ? typeof KU[1] !== pU || KU[1].exec && KU[1].test ? this[KU[0]] = qU ? qU.replace(KU[1], KU[2]) : OU : this[KU[0]] = qU ? KU[1].call(this, qU, KU[2]) : OU : 4 === KU.length && (this[KU[0]] = qU ? KU[3].call(this, qU.replace(KU[1], KU[2])) : OU) : this[KU] = qU || OU;
            uU += 2
          }
        },
        ej = function(UU, jU) {
          for (var eU in jU)
            if (typeof jU[eU] === TU && jU[eU].length > 0) {
              for (var nU = 0; nU < jU[eU].length; nU++)
                if (PU(jU[eU][nU], UU)) return "?" === eU ? OU : eU
            } else if (PU(jU[eU], UU)) return "?" === eU ? OU : eU;
          return jU.hasOwnProperty("*") ? jU["*"] : UU
        },
        nj = {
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
        Fj = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [WU, [AU, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [WU, [AU, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [AU, WU],
            [/opios[\/ ]+([\w\.]+)/i],
            [WU, [AU, yU + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [WU, [AU, yU + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [WU, [AU, yU]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [WU, [AU, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [WU, [AU, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [AU, WU],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [WU, [AU, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [WU, [AU, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [WU, [AU, "UC" + XU]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [WU, [AU, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [WU, [AU, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [WU, [AU, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [WU, [AU, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [WU, [AU, "Smart Lenovo " + XU]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1 Secure " + XU], WU
            ],
            [/\bfocus\/([\w\.]+)/i],
            [WU, [AU, EU + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [WU, [AU, yU + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [WU, [AU, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [WU, [AU, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [WU, [AU, yU + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [WU, [AU, "MIUI" + xU]],
            [/fxios\/([\w\.-]+)/i],
            [WU, [AU, EU]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [WU, [AU, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1Browser"], WU
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [AU, /(.+)/, "$1" + xU], WU
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [WU, [AU, gU + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [WU, [AU, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [AU, "Sogou Mobile"], WU
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [AU, WU],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [AU],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [WU, AU],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [AU, sU], WU
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [AU, WU],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [WU, [AU, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [WU, [AU, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [WU, [AU, oU + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [AU, oU + " WebView"], WU
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [WU, [AU, "Android " + XU]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [AU, WU],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [WU, [AU, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [WU, AU],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [AU, [WU, ej, {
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
            [AU, WU],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [AU, "Netscape"], WU
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [AU, WU],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [WU, [AU, EU + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [AU, [WU, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [AU, [WU, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [aU, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [aU, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [aU, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [aU, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [aU, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [aU, /ower/, "", dU]
            ],
            [/ sun4\w[;\)]/i],
            [
              [aU, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [aU, dU]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [uU, [JU, gU],
              [lU, tU]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [uU, [JU, gU],
              [lU, fU]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [uU, [JU, SU],
              [lU, fU]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [uU, [JU, SU],
              [lU, tU]
            ],
            [/(macintosh);/i],
            [uU, [JU, SU]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [uU, [JU, QU],
              [lU, fU]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [uU, [JU, ZU],
              [lU, tU]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [uU, [JU, ZU],
              [lU, fU]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [uU, [JU, rU],
              [lU, tU]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [uU, [JU, rU],
              [lU, fU]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [uU, /_/g, " "],
              [JU, mU],
              [lU, tU]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [uU, /_/g, " "],
              [JU, mU],
              [lU, fU]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [uU, [JU, iU],
              [lU, fU]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [uU, [JU, ej, {
                OnePlus: ["304", "403", "203"],
                "*": iU
              }],
              [lU, tU]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [uU, [JU, "Vivo"],
              [lU, fU]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [uU, [JU, "Realme"],
              [lU, fU]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [uU, [JU, GU],
              [lU, fU]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [uU, [JU, GU],
              [lU, tU]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [uU, [JU, YU],
              [lU, tU]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [uU, [JU, YU],
              [lU, fU]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [uU, [JU, "Lenovo"],
              [lU, tU]
            ],
            [/(nokia) (t[12][01])/i],
            [JU, uU, [lU, tU]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [uU, /_/g, " "],
              [lU, fU],
              [JU, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [uU, [JU, BU],
              [lU, tU]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [uU, [JU, BU],
              [lU, fU]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [uU, [JU, CU],
              [lU, fU]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [uU, "Xperia Tablet"],
              [JU, CU],
              [lU, tU]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [uU, [JU, VU],
              [lU, fU]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [uU, [JU, LU],
              [lU, tU]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [uU, /(.+)/g, "Fire Phone $1"],
              [JU, LU],
              [lU, fU]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [uU, JU, [lU, tU]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [uU, [JU, NU],
              [lU, fU]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [uU, [JU, cU],
              [lU, tU]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [uU, [JU, cU],
              [lU, fU]
            ],
            [/(nexus 9)/i],
            [uU, [JU, "HTC"],
              [lU, tU]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [JU, [uU, /_/g, " "],
              [lU, fU]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [uU, [JU, "TCL"],
              [lU, tU]
            ],
            [/(itel) ((\w+))/i],
            [
              [JU, dU], uU, [lU, ej, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [uU, [JU, "Acer"],
              [lU, tU]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [uU, [JU, "Meizu"],
              [lU, fU]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [uU, [JU, "Ulefone"],
              [lU, fU]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [uU, [JU, "Energizer"],
              [lU, fU]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [uU, [JU, "Cat"],
              [lU, fU]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [uU, [JU, "Smartfren"],
              [lU, fU]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [uU, [JU, "Nothing"],
              [lU, fU]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [uU, [JU, "Archos"],
              [lU, tU]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [uU, [JU, "Archos"],
              [lU, fU]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [JU, uU, [lU, tU]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [JU, uU, [lU, fU]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [JU, uU, [lU, tU]],
            [/(surface duo)/i],
            [uU, [JU, IU],
              [lU, tU]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [uU, [JU, "Fairphone"],
              [lU, fU]
            ],
            [/(u304aa)/i],
            [uU, [JU, "AT&T"],
              [lU, fU]
            ],
            [/\bsie-(\w*)/i],
            [uU, [JU, "Siemens"],
              [lU, fU]
            ],
            [/\b(rct\w+) b/i],
            [uU, [JU, "RCA"],
              [lU, tU]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [uU, [JU, "Dell"],
              [lU, tU]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [uU, [JU, "Verizon"],
              [lU, tU]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [uU, [JU, "Barnes & Noble"],
              [lU, tU]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [uU, [JU, "NuVision"],
              [lU, tU]
            ],
            [/\b(k88) b/i],
            [uU, [JU, "ZTE"],
              [lU, tU]
            ],
            [/\b(nx\d{3}j) b/i],
            [uU, [JU, "ZTE"],
              [lU, fU]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [uU, [JU, "Swiss"],
              [lU, fU]
            ],
            [/\b(zur\d{3}) b/i],
            [uU, [JU, "Swiss"],
              [lU, tU]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [uU, [JU, "Zeki"],
              [lU, tU]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [JU, "Dragon Touch"], uU, [lU, tU]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [uU, [JU, "Insignia"],
              [lU, tU]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [uU, [JU, "NextBook"],
              [lU, tU]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [JU, "Voice"], uU, [lU, fU]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [JU, "LvTel"], uU, [lU, fU]
            ],
            [/\b(ph-1) /i],
            [uU, [JU, "Essential"],
              [lU, fU]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [uU, [JU, "Envizen"],
              [lU, tU]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [uU, [JU, "MachSpeed"],
              [lU, tU]
            ],
            [/\btu_(1491) b/i],
            [uU, [JU, "Rotor"],
              [lU, tU]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [uU, [JU, hU],
              [lU, tU]
            ],
            [/(sprint) (\w+)/i],
            [JU, uU, [lU, fU]],
            [/(kin\.[onetw]{3})/i],
            [
              [uU, /\./g, " "],
              [JU, IU],
              [lU, fU]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [uU, [JU, kU],
              [lU, tU]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [uU, [JU, kU],
              [lU, fU]
            ],
            [/smart-tv.+(samsung)/i],
            [JU, [lU, HU]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [uU, /^/, "SmartTV"],
              [JU, gU],
              [lU, HU]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [JU, YU],
              [lU, HU]
            ],
            [/(apple) ?tv/i],
            [JU, [uU, SU + " TV"],
              [lU, HU]
            ],
            [/crkey/i],
            [
              [uU, oU + "cast"],
              [JU, BU],
              [lU, HU]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [uU, [JU, LU],
              [lU, HU]
            ],
            [/(shield \w+ tv)/i],
            [uU, [JU, hU],
              [lU, HU]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [uU, [JU, QU],
              [lU, HU]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [uU, [JU, CU],
              [lU, HU]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [uU, [JU, mU],
              [lU, HU]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [JU, uU, [lU, HU]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [JU, Uj],
              [uU, Uj],
              [lU, HU]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [uU, [lU, HU]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [lU, HU]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [JU, uU, [lU, zU]],
            [/droid.+; (shield)( bui|\))/i],
            [uU, [JU, hU],
              [lU, zU]
            ],
            [/(playstation \w+)/i],
            [uU, [JU, CU],
              [lU, zU]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [uU, [JU, IU],
              [lU, zU]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [uU, [JU, gU],
              [lU, DU]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [JU, uU, [lU, DU]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [uU, [JU, iU],
              [lU, DU]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [uU, [JU, SU],
              [lU, DU]
            ],
            [/(opwwe\d{3})/i],
            [uU, [JU, VU],
              [lU, DU]
            ],
            [/(moto 360)/i],
            [uU, [JU, GU],
              [lU, DU]
            ],
            [/(smartwatch 3)/i],
            [uU, [JU, CU],
              [lU, DU]
            ],
            [/(g watch r)/i],
            [uU, [JU, YU],
              [lU, DU]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [uU, [JU, kU],
              [lU, DU]
            ],
            [/droid.+; (glass) \d/i],
            [uU, [JU, BU],
              [lU, DU]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [JU, uU, [lU, DU]],
            [/; (quest( \d| pro)?)/i],
            [uU, [JU, sU],
              [lU, DU]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [JU, [lU, RU]],
            [/(aeobc)\b/i],
            [uU, [JU, LU],
              [lU, RU]
            ],
            [/(homepod).+mac os/i],
            [uU, [JU, SU],
              [lU, RU]
            ],
            [/windows iot/i],
            [
              [lU, RU]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [uU, [lU, fU]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [uU, [lU, tU]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [lU, tU]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [lU, fU]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [uU, [JU, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [WU, [AU, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [AU, WU],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [WU, [AU, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [AU, WU],
            [/ladybird\//i],
            [
              [AU, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [WU, AU]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [AU, WU],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [AU, [WU, ej, nj]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [WU, ej, nj],
              [AU, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [WU, /_/g, "."],
              [AU, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [AU, MU],
              [WU, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [WU, AU],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [AU, /(.+)/, "$1 Touch"], WU
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [AU, WU],
            [/\(bb(10);/i],
            [WU, [AU, NU]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [WU, [AU, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [WU, [AU, EU + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [WU, [AU, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [WU, [AU, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [WU, [AU, oU + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [AU, bU], WU
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [AU, WU],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [AU, "Solaris"], WU
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [AU, WU]
          ]
        },
        Oj = function(UU, jU) {
          if (typeof UU === TU && (jU = UU, UU = OU), !(this instanceof Oj)) return new Oj(UU, jU).getResult();
          var eU = typeof FU !== KU && FU.navigator ? FU.navigator : OU,
            nU = UU || (eU && eU.userAgent ? eU.userAgent : ""),
            zU = eU && eU.userAgentData ? eU.userAgentData : OU,
            HU = jU ? function(UU, jU) {
              var eU = {};
              for (var nU in UU) jU[nU] && jU[nU].length % 2 === 0 ? eU[nU] = jU[nU].concat(UU[nU]) : eU[nU] = UU[nU];
              return eU
            }(Fj, jU) : Fj,
            DU = eU && eU.userAgent == nU;
          return this.getBrowser = function() {
            var UU, jU = {};
            return jU[AU] = OU, jU[WU] = OU, jj.call(jU, nU, HU.browser), jU[qU] = typeof(UU = jU[WU]) === wU ? UU.replace(/[^\d\.]/g, "").split(".")[0] : OU, DU && eU && eU.brave && typeof eU.brave.isBrave == pU && (jU[AU] = "Brave"), jU
          }, this.getCPU = function() {
            var UU = {};
            return UU[aU] = OU, jj.call(UU, nU, HU.cpu), UU
          }, this.getDevice = function() {
            var UU = {};
            return UU[JU] = OU, UU[uU] = OU, UU[lU] = OU, jj.call(UU, nU, HU.device), DU && !UU[lU] && zU && zU.mobile && (UU[lU] = fU), DU && "Macintosh" == UU[uU] && eU && typeof eU.standalone !== KU && eU.maxTouchPoints && eU.maxTouchPoints > 2 && (UU[uU] = "iPad", UU[lU] = tU), UU
          }, this.ZH = function() {
            var UU = {};
            return UU[AU] = OU, UU[WU] = OU, jj.call(UU, nU, HU.engine), UU
          }, this.getOS = function() {
            var UU = {};
            return UU[AU] = OU, UU[WU] = OU, jj.call(UU, nU, HU.os), DU && !UU[AU] && zU && zU.platform && "Unknown" != zU.platform && (UU[AU] = zU.platform.replace(/chrome os/i, bU).replace(/macos/i, MU)), UU
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.ZH(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return nU
          }, this.setUA = function(UU) {
            return nU = typeof UU === wU && UU.length > 500 ? Uj(UU, 500) : UU, this
          }, this.setUA(nU), this
        };
      Oj.VERSION = "1.0.41", Oj.BROWSER = vU([AU, WU, qU]), Oj.CPU = vU([aU]), Oj.DEVICE = vU([uU, JU, lU, zU, fU, HU, tU, DU, RU]), Oj.ENGINE = Oj.OS = vU([AU, WU]), typeof jU !== KU ? (UU.exports && (jU = UU.exports = Oj), jU.UAParser = Oj) : eU.amdO ? (nU = function() {
        return Oj
      }.call(jU, eU, jU, UU)) === OU || (UU.exports = nU) : typeof FU !== KU && (FU.UAParser = Oj);
      var pj = typeof FU !== KU && (FU.jQuery || FU.Zepto);
      if (pj && !pj.ua) {
        var Kj = new Oj;
        pj.ua = Kj.getResult(), pj.ua.get = function() {
          return Kj.getUA()
        }, pj.ua.set = function(UU) {
          Kj.setUA(UU);
          var jU = Kj.getResult();
          for (var eU in jU) pj.ua[eU] = jU[eU]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);