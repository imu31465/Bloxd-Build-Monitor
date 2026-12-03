export const id = 41;
export const ids = [41];
export const modules = {
  8341: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BaseExtension: () => UF,
      BaseInstrumentation: () => uF,
      BaseTransport: () => Va,
      CSPInstrumentation: () => ha,
      ConsoleInstrumentation: () => SF,
      ConsoleTransport: () => tg,
      EVENT_CLICK: () => Cu,
      EVENT_NAVIGATION: () => vu,
      EVENT_ROUTE_CHANGE: () => Eu,
      EVENT_SESSION_EXTEND: () => Pu,
      EVENT_SESSION_RESUME: () => Gu,
      EVENT_SESSION_START: () => su,
      EVENT_VIEW_CHANGED: () => iu,
      ErrorsInstrumentation: () => jF,
      FetchTransport: () => ig,
      InternalLoggerLevel: () => lu,
      LogLevel: () => CF,
      MAX_SESSION_PERSISTENCE_TIME: () => NU,
      NavigationInstrumentation: () => Xa,
      Observable: () => qF,
      PerformanceInstrumentation: () => Ht,
      PersistentSessionsManager: () => Iu,
      SESSION_EXPIRATION_TIME: () => gU,
      SESSION_INACTIVITY_TIME: () => pU,
      STORAGE_KEY: () => aU,
      SessionInstrumentation: () => tF,
      TransportItemType: () => Da,
      UserActionInstrumentation: () => Pa,
      UserActionState: () => La,
      VERSION: () => FF,
      ViewInstrumentation: () => rF,
      VolatileSessionsManager: () => ku,
      WebVitalsInstrumentation: () => jt,
      allLogLevels: () => iF,
      browserMeta: () => Ha,
      buildStackFrame: () => aF,
      captureMetas: () => Ig,
      createInternalLogger: () => Eg,
      createPromiseBuffer: () => Kg,
      createSession: () => wa,
      deepEqual: () => qu,
      defaultEventDomain: () => tU,
      defaultExceptionType: () => hF,
      defaultGlobalObjectKey: () => yg,
      defaultInternalLoggerLevel: () => Tu,
      defaultLogLevel: () => vF,
      faro: () => LU,
      genShortID: () => bu,
      getCurrentTimestamp: () => xu,
      getDataFromSafariExtensions: () => WF,
      getIgnoreUrls: () => HU,
      getInternalFaroFromGlobalObject: () => WU,
      getStackFramesFromError: () => xF,
      getTransportBody: () => Fg,
      getUrlFromResource: () => wU,
      getWebInstrumentations: () => Ra,
      globalObject: () => AU,
      initializeFaro: () => Vg,
      internalGlobalObjectKey: () => oU,
      isArray: () => zU,
      isBoolean: () => hU,
      isDomError: () => BU,
      isDomException: () => MU,
      isElement: () => RU,
      isElementDefined: () => XU,
      zo: () => TU,
      isError: () => IU,
      isErrorDefined: () => rU,
      isErrorEvent: () => kU,
      isEvent: () => QU,
      isEventDefined: () => jU,
      isFunction: () => cU,
      isInstanceOf: () => CU,
      isInt: () => PU,
      isInternalFaroOnGlobalObject: () => xU,
      isMap: () => lU,
      isMapDefined: () => fU,
      isNull: () => iU,
      isNumber: () => GU,
      isObject: () => yU,
      isPrimitive: () => ZU,
      isRegExp: () => JU,
      isString: () => sU,
      isSymbol: () => EU,
      isSyntheticEvent: () => OU,
      isThenable: () => SU,
      isToString: () => qU,
      isTypeof: () => bU,
      isUndefined: () => vU,
      makeCoreConfig: () => Jg,
      noop: () => fu,
      osMeta: () => ma,
      parseStacktrace: () => LF,
      sdkMeta: () => Ya,
      setInternalFaroOnGlobalObject: () => KU,
      transportItemTypeToBodyKey: () => Ug,
      unknownString: () => QF,
      userActionDataAttribute: () => mt,
      userActionTimeoutDataAttribute: () => wt
    });
    const tU = "browser",
      aU = "com.grafana.faro.session",
      gU = 144e5,
      pU = 9e5,
      nU = 1e3,
      NU = pU,
      dU = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: NU
      };
    const AU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof FU.g ? FU.g : "undefined" !== typeof self ? self : void 0;
    const oU = "_faroInternal";

    function WU() {
      return AU[oU]
    }

    function KU(UU) {
      UU.config.isolate ? UU.internalLogger.debug("Skipping registering internal Faro instance on global object") : (UU.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(AU, oU, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: UU
      }))
    }

    function xU() {
      return oU in AU
    }
    let LU = {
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

    function eU(UU, uU, FU, tU, aU, gU, pU) {
      return uU.debug("Initializing Faro"), LU = {
          api: gU,
          config: FU,
          instrumentations: pU,
          internalLogger: uU,
          metas: tU,
          pause: aU.pause,
          transports: aU,
          unpatchedConsole: UU,
          unpause: aU.unpause
        }, KU(LU),
        function(UU) {
          if (UU.config.preventGlobalExposure) UU.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (UU.internalLogger.debug(`Registering public faro reference in the global scope using "${UU.config.globalObjectKey}" key`), UU.config.globalObjectKey in AU) return void UU.internalLogger.warn(`Skipping global registration due to key "${UU.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(AU, UU.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: UU
            })
          }
        }(LU), LU
    }

    function bU(UU, uU) {
      return typeof UU === uU
    }

    function qU(UU, uU) {
      return Object.prototype.toString.call(UU) === `[object ${uU}]`
    }

    function CU(UU, uU) {
      try {
        return UU instanceof uU
      } catch (FU) {
        return !1
      }
    }
    const vU = UU => bU(UU, "undefined"),
      iU = UU => bU(UU, "null"),
      sU = UU => bU(UU, "string"),
      GU = UU => bU(UU, "number") && !isNaN(UU) || bU(UU, "bigint"),
      PU = UU => GU(UU) && Number.isInteger(UU),
      hU = UU => bU(UU, "boolean"),
      EU = UU => bU(UU, "symbol"),
      yU = UU => !iU(UU) && bU(UU, "object"),
      cU = UU => bU(UU, "function"),
      zU = UU => qU(UU, "Array"),
      JU = UU => qU(UU, "RegExp"),
      SU = UU => cU(null === UU || void 0 === UU ? void 0 : UU.then),
      ZU = UU => !yU(UU) && !cU(UU),
      jU = "undefined" !== typeof Event,
      QU = UU => jU && CU(UU, Event),
      rU = "undefined" !== typeof Error,
      IU = UU => rU && CU(UU, Error),
      kU = UU => qU(UU, "ErrorEvent"),
      BU = UU => qU(UU, "DOMError"),
      MU = UU => qU(UU, "DOMException"),
      XU = "undefined" !== typeof Element,
      RU = UU => XU && CU(UU, Element),
      fU = "undefined" !== typeof Map,
      lU = UU => fU && CU(UU, Map),
      OU = UU => yU(UU) && "nativeEvent" in UU && "preventDefault" in UU && "stopPropagation" in UU;

    function TU(UU) {
      return null == UU || (zU(UU) || sU(UU) ? 0 === UU.length : !!yU(UU) && 0 === Object.keys(UU).length)
    }

    function HU() {
      return LU.transports.transports.flatMap((UU => UU.getIgnoreUrls()))
    }

    function mU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return HU().some((uU => UU && null != UU.match(uU)))
    }

    function wU(UU) {
      return sU(UU) ? UU : UU instanceof URL ? UU.href : !TU(UU) && cU(null === UU || void 0 === UU ? void 0 : UU.toString) ? UU.toString() : void 0
    }
    const YU = "sessionStorage",
      VU = "localStorage";

    function DU(UU) {
      try {
        let uU;
        uU = window[UU];
        const FU = "__faro_storage_test__";
        return uU.setItem(FU, FU), uU.removeItem(FU), !0
      } catch (FU) {
        var uU;
        return null === (uU = LU.internalLogger) || void 0 === uU || uU.info(`Web storage of type ${UU} is not available. Reason: ${FU}`), !1
      }
    }

    function Uu(UU, uU) {
      return gu(uU) ? window[uU].getItem(UU) : null
    }

    function uu(UU, uU, FU) {
      if (gu(FU)) try {
        window[FU].setItem(UU, uU)
      } catch (tU) {}
    }

    function Fu(UU, uU) {
      gu(uU) && window[uU].removeItem(UU)
    }
    const tu = DU(VU),
      au = DU(YU);

    function gu(UU) {
      return UU === VU ? tu : UU === YU && au
    }

    function pu(UU) {
      return pu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pu(UU)
    }

    function nu(UU) {
      var uU = function(UU, uU) {
        if ("object" != pu(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != pu(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == pu(uU) ? uU : uU + ""
    }

    function Nu(UU, uU, FU) {
      return (uU = nu(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function du(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function Au(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? du(Object(FU), !0).forEach((function(uU) {
          Nu(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : du(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function ou() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LU;
      var uU, FU, tU;
      const aU = UU.config.sessionTracking,
        gU = null !== (uU = null !== (FU = null === aU || void 0 === aU || null === (tU = aU.sampler) || void 0 === tU ? void 0 : tU.call(aU, {
          metas: UU.metas.value
        })) && void 0 !== FU ? FU : null === aU || void 0 === aU ? void 0 : aU.samplingRate) && void 0 !== uU ? uU : 1,
        pU = "number" === typeof gU ? function(UU) {
          return Math.min(1, Math.max(0, UU))
        }(gU) : 0;
      if (!(pU > 0)) return !1;
      if (1 === pU) return !0;
      try {
        const UU = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === UU || void 0 === UU ? void 0 : UU.getRandomValues)) {
          const uU = new Uint32Array(1);
          return UU.getRandomValues(uU), uU[0] / Math.pow(2, 32) < pU
        }
      } catch (nU) {}
      return Math.random() < pU
    }

    function Wu() {
      return Date.now()
    }

    function Ku() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function xu() {
      return (new Date).toISOString()
    }

    function Lu(UU) {
      return new Date(UU).toISOString()
    }
    const eu = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function bu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const uU = new Uint32Array(UU),
        FU = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === FU || void 0 === FU ? void 0 : FU.getRandomValues) FU.getRandomValues(uU);
      else
        for (let aU = 0; aU < UU; aU++) uU[aU] = Math.floor(4294967296 * Math.random());
      let tU = "";
      for (let aU = 0; aU < UU; aU++) tU += eu[uU[aU] % 59];
      return tU
    }

    function qu(UU, uU) {
      if (UU === uU) return !0;
      if (bU(UU, "number") && isNaN(UU)) return bU(uU, "number") && isNaN(uU);
      const FU = zU(UU),
        tU = zU(uU);
      if (FU !== tU) return !1;
      if (FU && tU) {
        const FU = UU.length;
        if (FU !== uU.length) return !1;
        for (let tU = FU; 0 !== tU--;)
          if (!qu(UU[tU], uU[tU])) return !1;
        return !0
      }
      const aU = yU(UU),
        gU = yU(uU);
      if (aU !== gU) return !1;
      if (UU && uU && aU && gU) {
        const FU = Object.keys(UU),
          tU = Object.keys(uU);
        if (FU.length !== tU.length) return !1;
        for (let UU of FU)
          if (!tU.includes(UU)) return !1;
        for (let aU of FU)
          if (!qu(UU[aU], uU[aU])) return !1;
        return !0
      }
      return !1
    }
    const Cu = "click",
      vu = "navigation",
      iu = "view_changed",
      su = "session_start",
      Gu = "session_resume",
      Pu = "session_extend",
      hu = "service_name_override",
      Eu = "route_change";

    function yu() {
      let {
        sessionId: UU,
        started: uU,
        lastActivity: FU,
        isSampled: tU = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LU;
      var gU;
      const pU = Wu(),
        nU = null === (gU = aU.config) || void 0 === gU || null === (gU = gU.sessionTracking) || void 0 === gU ? void 0 : gU.generateSessionId;
      return null == UU && (UU = "function" === typeof nU ? nU() : bu()), {
        sessionId: UU,
        lastActivity: null !== FU && void 0 !== FU ? FU : pU,
        started: null !== uU && void 0 !== uU ? uU : pU,
        isSampled: tU
      }
    }

    function cu(UU) {
      if (null == UU) return !1;
      const uU = Wu();
      return uU - UU.started < 144e5 && uU - UU.lastActivity < pU
    }

    function zu(UU) {
      let {
        fetchUserSession: uU,
        storeUserSession: FU,
        adoptSession: tU,
        updateInterval: aU = 0
      } = UU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LU, NU = 0;
      return function() {
        let {
          forceSessionExtend: UU = !1,
          refreshActivity: dU = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var AU, oU;
        if (!uU || !FU) return;
        const WU = Wu();
        if (!UU && WU < NU && NU - WU <= aU) return;
        const KU = nU.config.sessionTracking,
          xU = null === KU || void 0 === KU ? void 0 : KU.persistent;
        if (xU && !tu || !xU && !au) return;
        const LU = uU();
        if (NU = Math.min(WU + aU, (null !== (AU = null === LU || void 0 === LU ? void 0 : LU.started) && void 0 !== AU ? AU : WU) + gU, (null !== (oU = null === LU || void 0 === LU ? void 0 : LU.lastActivity) && void 0 !== oU ? oU : WU) + pU), !1 === UU && cu(LU)) {
          var eU;
          dU && FU(Au(Au({}, LU), {}, {
            lastActivity: WU
          }));
          const UU = null === (eU = nU.metas.value.session) || void 0 === eU ? void 0 : eU.id;
          null != tU && null != LU.sessionMeta && LU.sessionId !== UU && tU(LU.sessionMeta)
        } else {
          var bU, qU, CU;
          let UU = Su(yu({
            isSampled: ou(nU)
          }, nU), LU, nU);
          NU = WU + aU, FU(UU), null === (bU = nU.api) || void 0 === bU || bU.setSession(UU.sessionMeta), null === KU || void 0 === KU || null === (qU = KU.onSessionChange) || void 0 === qU || qU.call(KU, null !== (CU = null === LU || void 0 === LU ? void 0 : LU.sessionMeta) && void 0 !== CU ? CU : null, UU.sessionMeta)
        }
      }
    }

    function Ju(UU) {
      let uU, {
          fetchUserSession: FU,
          storeUserSession: tU,
          updateInterval: aU = 0
        } = UU,
        gU = 0;
      return UU => {
        const pU = Wu();
        if (UU === uU && pU < gU && gU - pU <= aU) return;
        uU = UU, gU = pU + aU;
        const nU = FU();
        (null === nU || void 0 === nU ? void 0 : nU.sessionId) === UU && cu(nU) && tU(Au(Au({}, nU), {}, {
          lastActivity: pU
        }))
      }
    }

    function Su(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LU;
      var tU, aU, gU, pU, nU, NU;
      const dU = Au(Au({}, UU), {}, {
          sessionMeta: {
            id: UU.sessionId,
            attributes: ju(Au(Au(Au({}, null === (tU = FU.config.sessionTracking) || void 0 === tU || null === (tU = tU.session) || void 0 === tU ? void 0 : tU.attributes), null !== (aU = null === (gU = FU.metas.value.session) || void 0 === gU ? void 0 : gU.attributes) && void 0 !== aU ? aU : {}), {}, {
              isSampled: UU.isSampled.toString()
            }))
          }
        }),
        AU = null !== (pU = null === (nU = FU.metas.value.session) || void 0 === nU ? void 0 : nU.overrides) && void 0 !== pU ? pU : null === uU || void 0 === uU || null === (NU = uU.sessionMeta) || void 0 === NU ? void 0 : NU.overrides;
      TU(AU) || (dU.sessionMeta.overrides = AU);
      const oU = null === uU || void 0 === uU ? void 0 : uU.sessionId;
      return null != oU && (dU.sessionMeta.attributes.previousSession = oU), dU
    }

    function Zu(UU) {
      let {
        fetchUserSession: uU,
        storeUserSession: FU
      } = UU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LU, aU = !1;
      return function(UU) {
        if (aU) return;
        const gU = UU.session,
          pU = uU();
        let nU = null === gU || void 0 === gU ? void 0 : gU.id;
        const NU = null === gU || void 0 === gU ? void 0 : gU.attributes,
          dU = null === gU || void 0 === gU ? void 0 : gU.overrides,
          AU = null === pU || void 0 === pU ? void 0 : pU.sessionMeta,
          oU = null === AU || void 0 === AU ? void 0 : AU.overrides,
          WU = !!dU && !qu(dU, oU),
          KU = !!NU && !qu(NU, null === AU || void 0 === AU ? void 0 : AU.attributes);
        if (gU && nU !== (null === pU || void 0 === pU ? void 0 : pU.sessionId) || KU || WU) {
          var xU, LU;
          const UU = null != pU && nU === pU.sessionId,
            uU = Su(UU ? pU : yu({
              sessionId: nU,
              isSampled: ou(tU)
            }, tU), pU, tU),
            gU = null === pU || void 0 === pU || null === (xU = pU.sessionMeta) || void 0 === xU || null === (xU = xU.attributes) || void 0 === xU ? void 0 : xU.previousSession;
          UU && null != gU && gU !== uU.sessionId && (uU.sessionMeta.attributes.previousSession = gU), (null === (LU = uU.sessionMeta.attributes) || void 0 === LU ? void 0 : LU.previousSession) === uU.sessionId && delete uU.sessionMeta.attributes.previousSession, FU(uU),
            function(UU, uU) {
              let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var aU, gU, pU;
              if (!uU) return;
              const nU = FU.serviceName,
                NU = null !== (aU = null !== (gU = tU.serviceName) && void 0 !== gU ? gU : null === (pU = UU.metas.value.app) || void 0 === pU ? void 0 : pU.name) && void 0 !== aU ? aU : "";
              nU && nU !== NU && UU.api.pushEvent(hu, {
                serviceName: nU,
                previousServiceName: NU
              })
            }(tU, WU, dU, oU), aU = !0;
          try {
            tU.api.setSession(uU.sessionMeta)
          } finally {
            aU = !1
          }
        }
      }
    }

    function ju(UU) {
      const uU = {};
      for (const FU of Object.keys(UU)) {
        const tU = UU[FU];
        void 0 !== tU && (uU[FU] = tU)
      }
      return uU
    }

    function Qu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== UU && void 0 !== UU ? UU : {}, function() {
        const UU = new WeakSet;
        return function(uU, FU) {
          if (yU(FU) && null !== FU) {
            if (UU.has(FU)) return null;
            UU.add(FU)
          }
          return FU
        }
      }())
    }

    function ru() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const uU = {};
      for (const [FU, tU] of Object.entries(UU)) uU[FU] = yU(tU) && null !== tU ? Qu(tU) : String(tU);
      return uU
    }
    var Iu = class UU {
      constructor() {
        var uU = this;
        let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LU;
        this.context = FU, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = UU => {
          this.adopting = !0;
          try {
            var uU;
            null === (uU = this.context.api) || void 0 === uU || uU.setSession(UU)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return uU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Ju({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: nU
        }), this.updateUserSession = zu({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: nU
        }, FU), this.init()
      }
      static removeUserSession() {
        Fu(aU, UU.storageTypeLocal)
      }
      static storeUserSession(uU) {
        uu(aU, Qu(uU), UU.storageTypeLocal)
      }
      static fetchUserSession() {
        const uU = Uu(aU, UU.storageTypeLocal);
        return uU ? JSON.parse(uU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const uU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            uU && this.recordActivity(uU)
          }
        })), this.context.metas.addListener(Zu({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    Iu.storageTypeLocal = VU;
    var ku = class UU {
      constructor() {
        var uU = this;
        let FU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LU;
        this.context = FU, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: UU = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return uU.updateUserSession({
            refreshActivity: UU
          })
        }, this.recordActivity = Ju({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: nU
        }), this.updateUserSession = zu({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession,
          updateInterval: nU
        }, FU), this.init()
      }
      static removeUserSession() {
        Fu(aU, UU.storageTypeSession)
      }
      static storeUserSession(uU) {
        uu(aU, Qu(uU), UU.storageTypeSession)
      }
      static fetchUserSession() {
        const uU = Uu(aU, UU.storageTypeSession);
        return uU ? JSON.parse(uU) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var UU;
            this.updateSession({
              refreshActivity: !1
            });
            const uU = null === (UU = this.context.api) || void 0 === UU || null === (UU = UU.getSession()) || void 0 === UU ? void 0 : UU.id;
            uU && this.recordActivity(uU)
          }
        })), this.context.metas.addListener(Zu({
          fetchUserSession: UU.fetchUserSession,
          storeUserSession: UU.storeUserSession
        }, this.context))
      }
    };
    ku.storageTypeSession = YU;
    const Bu = new WeakMap;

    function Mu(UU) {
      let uU = Bu.get(UU);
      if (!uU) {
        let FU = [],
          tU = [];
        uU = {
          addSessionUpdateListener: UU => {
            FU.push(UU)
          },
          removeSessionUpdateListener: UU => {
            FU = FU.filter((uU => uU !== UU))
          },
          notifySessionUpdate: UU => {
            FU.forEach((uU => uU(UU)))
          },
          shouldCapture: () => tU.every((UU => UU())),
          addCaptureFilter: UU => {
            tU.push(UU)
          },
          removeCaptureFilter: UU => {
            tU = tU.filter((uU => uU !== UU))
          }
        }, Bu.set(UU, uU)
      }
      return uU
    }
    var Xu = class {
      constructor(UU, uU, FU) {
        this.metas = UU, this.transports = uU, this.onActivate = FU, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = UU => {
          var uU, FU, tU;
          const aU = this.pending;
          var gU, pU;
          if ("overrides" === UU.type) return void(this.pending = {
            reset: null !== (gU = null === aU || void 0 === aU ? void 0 : aU.reset) && void 0 !== gU && gU,
            inheritOverrides: null === (pU = null === aU || void 0 === aU ? void 0 : aU.inheritOverrides) || void 0 === pU || pU,
            session: Au(Au({}, null === aU || void 0 === aU ? void 0 : aU.session), {}, {
              overrides: Au(Au({}, null === aU || void 0 === aU ? void 0 : aU.session.overrides), UU.overrides)
            })
          });
          const nU = UU.session,
            NU = TU(nU) || null != nU && "id" in nU && !nU.id,
            dU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.overrides) && void 0 !== uU ? uU : null === aU || void 0 === aU ? void 0 : aU.session.overrides;
          this.pending = {
            reset: NU || !(null === nU || void 0 === nU ? void 0 : nU.id) && null !== (FU = null === aU || void 0 === aU ? void 0 : aU.reset) && void 0 !== FU && FU,
            inheritOverrides: !(!UU.overrides && void 0 !== (null === nU || void 0 === nU ? void 0 : nU.overrides)) && (null === (tU = null === aU || void 0 === aU ? void 0 : aU.inheritOverrides) || void 0 === tU || tU),
            session: {
              id: null === nU || void 0 === nU ? void 0 : nU.id,
              attributes: (null === nU || void 0 === nU ? void 0 : nU.attributes) && Au({}, nU.attributes),
              overrides: UU.overrides ? Au(Au({}, null === aU || void 0 === aU ? void 0 : aU.session.overrides), UU.overrides) : dU && Au({}, dU)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var UU, uU;
        this.waiting = !0, Mu(this.metas).addSessionUpdateListener(this.recordUpdate), Mu(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (UU = (uU = this.metas).addCaptureListener) || void 0 === UU || UU.call(uU, this.activate), this.activate()
      }
      destroy() {
        var UU, uU;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Mu(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (UU = (uU = this.metas).removeCaptureListener) || void 0 === UU || UU.call(uU, this.activate), Mu(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Ru(UU) {
      return (null === UU || void 0 === UU ? void 0 : UU.persistent) ? Iu : ku
    }

    function fu() {}
    let lu = function(UU) {
      return UU[UU.OFF = 0] = "OFF", UU[UU.ERROR = 1] = "ERROR", UU[UU.WARN = 2] = "WARN", UU[UU.INFO = 3] = "INFO", UU[UU.VERBOSE = 4] = "VERBOSE", UU
    }({});
    const Ou = {
        debug: fu,
        error: fu,
        info: fu,
        prefix: "Faro",
        warn: fu
      },
      Tu = 1;

    function Hu(UU) {
      return Hu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Hu(UU)
    }

    function mu(UU) {
      var uU = function(UU, uU) {
        if ("object" != Hu(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != Hu(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == Hu(uU) ? uU : uU + ""
    }

    function wu(UU, uU, FU) {
      return (uU = mu(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function Yu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function Vu(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? Yu(Object(FU), !0).forEach((function(uU) {
          wu(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Yu(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }
    const Du = Vu({}, console);
    var UF = class {
        constructor() {
          this.unpatchedConsole = Du, this.internalLogger = Ou, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.internalLogger.debug(`${this.name}\n`, ...uU)
        }
        logInfo() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.internalLogger.info(`${this.name}\n`, ...uU)
        }
        logWarn() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.internalLogger.warn(`${this.name}\n`, ...uU)
        }
        logError() {
          for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
          this.internalLogger.error(`${this.name}\n`, ...uU)
        }
      },
      uF = class extends UF {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const FF = "2.12.1";
    var tF = class extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = FF, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(UU) {
        var uU;
        const FU = UU.session;
        if (FU && FU.id !== (null === (uU = this.notifiedSession) || void 0 === uU ? void 0 : uU.id)) {
          var tU;
          if (this.isAdoptingSession()) return void(this.notifiedSession = FU);
          if (this.notifiedSession && this.notifiedSession.id === (null === (tU = FU.attributes) || void 0 === tU ? void 0 : tU.previousSession)) return this.api.pushEvent(Pu, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = FU);
          this.notifiedSession = FU, this.api.pushEvent(su, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(UU, uU, FU) {
        const tU = null === FU || void 0 === FU ? void 0 : FU.session;
        let aU, gU, pU = UU.fetchUserSession();
        if (uU.persistent && uU.maxSessionPersistenceTime && pU) {
          const UU = Wu();
          pU.lastActivity < UU - uU.maxSessionPersistenceTime && (Iu.removeUserSession(), pU = null)
        }
        const nU = cu(pU);
        if ((null === FU || void 0 === FU ? void 0 : FU.reset) || !nU || (null === tU || void 0 === tU ? void 0 : tU.id) && tU.id !== (null === pU || void 0 === pU ? void 0 : pU.sessionId)) {
          var NU, dU, AU, oU, WU, KU;
          gU = yu({
            sessionId: (null === FU || void 0 === FU ? void 0 : FU.reset) ? void 0 : null !== (NU = null === tU || void 0 === tU ? void 0 : tU.id) && void 0 !== NU ? NU : null === (dU = uU.session) || void 0 === dU ? void 0 : dU.id,
            isSampled: ou(this)
          }, this);
          const UU = gU.sessionId,
            xU = FU && nU ? null === pU || void 0 === pU || null === (AU = pU.sessionMeta) || void 0 === AU ? void 0 : AU.overrides : void 0,
            LU = xU ? Au(Au({}, null === (oU = uU.session) || void 0 === oU ? void 0 : oU.overrides), xU) : null === (WU = uU.session) || void 0 === WU ? void 0 : WU.overrides;
          gU.sessionMeta = Au({
            id: UU,
            attributes: Au({
              isSampled: gU.isSampled.toString()
            }, null === (KU = uU.session) || void 0 === KU ? void 0 : KU.attributes)
          }, LU ? {
            overrides: LU
          } : {}), aU = su
        } else {
          var xU, LU;
          const UU = null === pU || void 0 === pU ? void 0 : pU.sessionId;
          gU = yu({
            sessionId: UU,
            isSampled: pU.isSampled || !1,
            started: null === pU || void 0 === pU ? void 0 : pU.started
          }, this);
          const FU = null === pU || void 0 === pU ? void 0 : pU.sessionMeta,
            tU = Au(Au({}, null === (xU = uU.session) || void 0 === xU ? void 0 : xU.overrides), null === FU || void 0 === FU ? void 0 : FU.overrides);
          gU.sessionMeta = Au(Au({}, uU.session), {}, {
            id: UU,
            attributes: Au(Au(Au({}, null === (LU = uU.session) || void 0 === LU ? void 0 : LU.attributes), null === FU || void 0 === FU ? void 0 : FU.attributes), {}, {
              isSampled: gU.isSampled.toString()
            }),
            overrides: tU
          }), aU = Gu
        }
        var eU;
        if (tU && (gU.sessionMeta = Au(Au({}, gU.sessionMeta), {}, {
            attributes: Au(Au(Au({}, null === (eU = gU.sessionMeta) || void 0 === eU ? void 0 : eU.attributes), tU.attributes), {}, {
              isSampled: gU.isSampled.toString()
            })
          }), tU.overrides)) {
          const UU = (null === FU || void 0 === FU ? void 0 : FU.inheritOverrides) ? Au(Au({}, gU.sessionMeta.overrides), tU.overrides) : tU.overrides;
          Object.keys(UU).length > 0 ? gU.sessionMeta.overrides = UU : delete gU.sessionMeta.overrides
        }
        return {
          initialSession: gU,
          lifecycleType: aU
        }
      }
      registerBeforeSendHook(UU) {
        var uU;
        this.beforeSendHook = uU => {
          var FU, tU;
          const aU = null === (FU = uU.meta.session) || void 0 === FU ? void 0 : FU.id;
          aU && !this.transports.isPaused() && UU(aU);
          const gU = null === (tU = uU.meta.session) || void 0 === tU ? void 0 : tU.attributes;
          if (gU && "true" === (null === gU || void 0 === gU ? void 0 : gU.isSampled)) {
            var pU;
            let UU = JSON.parse(JSON.stringify(uU));
            const FU = null === (pU = UU.meta.session) || void 0 === pU ? void 0 : pU.attributes;
            var nU;
            if (null === FU || void 0 === FU || delete FU.isSampled, 0 === Object.keys(null !== FU && void 0 !== FU ? FU : {}).length) null === (nU = UU.meta.session) || void 0 === nU || delete nU.attributes;
            return UU
          }
          return null
        }, null === (uU = this.transports) || void 0 === uU || uU.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var UU;
        this.logDebug("init session instrumentation");
        const uU = document.prerendering;
        var FU;
        if ((null === (UU = this.config.sessionTracking) || void 0 === UU ? void 0 : UU.enabled) && (uU || this.prerenderSession)) return null !== (FU = this.prerenderSession) && void 0 !== FU || (this.prerenderSession = new Xu(this.metas, this.transports, (UU => {
          this.prerenderSession = void 0, this.initializeSession(UU)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(UU) {
        const uU = this.config.sessionTracking;
        if (null === uU || void 0 === uU ? void 0 : uU.enabled) {
          var FU, tU;
          const aU = Ru(uU),
            gU = new aU(this);
          this.isAdoptingSession = gU.isAdopting, this.registerBeforeSendHook(gU.recordActivity);
          const {
            initialSession: pU,
            lifecycleType: nU
          } = this.createInitialSession(aU, uU, UU);
          aU.storeUserSession(pU);
          const NU = pU.sessionMeta;
          this.notifiedSession = NU, this.api.setSession(NU), this.captureListener = () => {
            this.transports.isPaused() || gU.updateSession({
              refreshActivity: !1
            })
          }, null === (FU = (tU = this.metas).addCaptureListener) || void 0 === FU || FU.call(tU, this.captureListener), nU === su && this.api.pushEvent(su, {}, void 0, {
            skipDedupe: !0
          }), nU === Gu && this.api.pushEvent(Gu, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var UU, uU, FU;
        (null === (UU = this.prerenderSession) || void 0 === UU || UU.destroy(), this.captureListener) && (null === (uU = (FU = this.metas).removeCaptureListener) || void 0 === uU || uU.call(FU, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function aF(UU, uU, FU, tU) {
      const aU = {
        filename: UU || document.location.href,
        function: uU || "?"
      };
      return void 0 !== FU && (aU.lineno = FU), void 0 !== tU && (aU.colno = tU), aU
    }
    const gF = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      pF = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      nF = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      NF = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      dF = "safari-extension",
      AF = "safari-web-extension",
      oF = /Minified React error #\d+;/i;

    function WF(UU, uU) {
      const FU = null === UU || void 0 === UU ? void 0 : UU.includes(dF),
        tU = !FU && (null === UU || void 0 === UU ? void 0 : UU.includes("safari-web-extension"));
      return FU || tU ? [(null === UU || void 0 === UU ? void 0 : UU.includes("@")) ? UU.split("@")[0] : UU, FU ? `${dF}:${uU}` : `${AF}:${uU}`] : [UU, uU]
    }
    const KF = 1024;

    function xF(UU) {
      let uU = [];
      UU.stacktrace ? uU = UU.stacktrace.split("\n").filter(((UU, uU) => uU % 2 === 0)) : UU.stack && (uU = UU.stack.split("\n"));
      const FU = uU.reduce(((uU, FU, tU) => {
        if (FU.length > KF) return uU;
        let aU, gU, pU, nU, NU;
        if (aU = gF.exec(FU)) {
          if (gU = aU[1], pU = aU[2], nU = aU[3], NU = aU[4], null === pU || void 0 === pU ? void 0 : pU.startsWith("eval")) {
            const UU = pF.exec(pU);
            UU && (pU = UU[1], nU = UU[2], NU = UU[3])
          }
          pU = (null === pU || void 0 === pU ? void 0 : pU.startsWith("address at ")) ? pU.substring(11) : pU, [gU, pU] = WF(gU, pU)
        } else if (aU = nF.exec(FU)) {
          if (gU = aU[1], pU = aU[3], nU = aU[4], NU = aU[5], pU && pU.includes(" > eval")) {
            const UU = NF.exec(pU);
            UU && (gU = gU || "eval", pU = UU[1], nU = UU[2])
          } else 0 === tU && !NU && GU(UU.columnNumber) && (NU = String(UU.columnNumber + 1));
          [gU, pU] = WF(gU, pU)
        }
        return (pU || gU) && uU.push(aF(pU, gU, nU ? Number(nU) : void 0, NU ? Number(NU) : void 0)), uU
      }), []);
      return oF.test(UU.message) ? FU.slice(1) : FU
    }

    function LF(UU) {
      return {
        frames: xF(UU)
      }
    }
    const eF = "http-request-start",
      bF = "http-request-end";
    var qF = class UU {
      constructor() {
        this.subscribers = []
      }
      subscribe(UU) {
        return this.subscribers.push(UU), {
          unsubscribe: () => this.unsubscribe(UU)
        }
      }
      unsubscribe(UU) {
        this.subscribers = this.subscribers.filter((uU => uU !== UU))
      }
      notify(UU) {
        this.subscribers.forEach((uU => uU(UU)))
      }
      first() {
        const uU = new UU,
          FU = UU => {
            uU.notify(UU), tU.unsubscribe()
          },
          tU = this.subscribe(FU),
          aU = uU.unsubscribe.bind(uU);
        return this.withUnsubscribeOverride(uU, aU, FU)
      }
      takeWhile(uU) {
        const FU = new UU,
          tU = UU => {
            uU(UU) ? FU.notify(UU) : FU.unsubscribe(tU)
          };
        this.subscribe(tU);
        const aU = FU.unsubscribe.bind(FU);
        return this.withUnsubscribeOverride(FU, aU, tU)
      }
      filter(uU) {
        const FU = new UU,
          tU = UU => {
            uU(UU) && FU.notify(UU)
          };
        this.subscribe(tU);
        const aU = FU.unsubscribe.bind(FU);
        return this.withUnsubscribeOverride(FU, aU, tU)
      }
      merge() {
        const uU = new UU,
          FU = [];
        for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
        aU.forEach((UU => {
          const tU = UU.subscribe((UU => {
            uU.notify(UU)
          }));
          FU.push(tU)
        }));
        const pU = uU.unsubscribeAll.bind(uU);
        return uU.unsubscribe = () => {
          FU.forEach((UU => UU.unsubscribe())), pU()
        }, uU
      }
      withUnsubscribeOverride(UU, uU, FU) {
        return UU.unsubscribe = UU => {
          uU(UU), this.unsubscribe(FU)
        }, UU
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let CF = function(UU) {
      return UU.TRACE = "trace", UU.DEBUG = "debug", UU.INFO = "info", UU.LOG = "log", UU.WARN = "warn", UU.ERROR = "error", UU
    }({});
    const vF = "log",
      iF = ["trace", "debug", "info", "log", "warn", "error"];
    let sF, GF = !1;
    const PF = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      hF = "Error",
      EF = UU => UU.map((UU => yU(UU) ? Qu(UU) : String(UU))).join(" ");

    function yF(UU) {
      let uU, FU, tU, aU, gU = [];
      if (kU(UU) && UU.error) uU = UU.error.message, FU = UU.error.name, gU = xF(UU.error);
      else if ((tU = BU(UU)) || MU(UU)) {
        const {
          name: aU,
          message: gU
        } = UU;
        FU = null !== aU && void 0 !== aU ? aU : tU ? "DOMError" : "DOMException", uU = gU ? `${FU}: ${gU}` : FU
      } else IU(UU) ? (FU = UU.name, uU = UU.message, gU = xF(UU)) : (yU(UU) || (aU = QU(UU))) && (FU = aU ? UU.constructor.name : void 0, uU = `Non-Error exception captured with keys: ${Object.keys(UU)}`);
      return [uU, FU, gU]
    }

    function cF(UU) {
      const [uU, FU, tU, aU, gU] = UU;
      let pU, nU, NU = [];
      const dU = sU(uU),
        AU = aF(FU, "?", tU, aU);
      return gU || !dU ? ([pU, nU, NU] = yF(null !== gU && void 0 !== gU ? gU : uU), 0 === NU.length && (NU = [AU])) : dU && ([pU, nU] = function(UU) {
        var uU, FU;
        const tU = UU.match(PF),
          aU = null !== (uU = null === tU || void 0 === tU ? void 0 : tU[1]) && void 0 !== uU ? uU : hF;
        return [null !== (FU = null === tU || void 0 === tU ? void 0 : tU[2]) && void 0 !== FU ? FU : UU, aU]
      }(uU), NU = [AU]), {
        value: pU,
        type: nU,
        stackFrames: NU
      }
    }

    function zF(UU, uU) {
      return IU(UU[0]) ? cF(UU) : {
        value: uU(UU)
      }
    }
    const JF = UU => UU.map((UU => {
      try {
        return String(UU)
      } catch (uU) {
        return ""
      }
    })).join(" ");
    var SF = class UU extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = FF, this.errorSerializer = JF
      }
      initialize() {
        var uU, FU;
        const tU = this.config.consoleInstrumentation,
          aU = (null === tU || void 0 === tU ? void 0 : tU.serializeErrors) || !!(null === tU || void 0 === tU ? void 0 : tU.errorSerializer);
        this.errorSerializer = aU ? null !== (uU = null === tU || void 0 === tU ? void 0 : tU.errorSerializer) && void 0 !== uU ? uU : EF : JF;
        const gU = null !== (FU = null === tU || void 0 === tU ? void 0 : tU.disabledLevels) && void 0 !== FU ? FU : UU.defaultDisabledLevels,
          pU = function(UU) {
            if (sF || (sF = new qF), !GF) {
              const uU = null !== UU && void 0 !== UU ? UU : Du;
              iF.forEach((UU => {
                console[UU] = function() {
                  for (var FU, tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
                  sF.notify({
                    type: "console",
                    level: UU,
                    args: aU
                  }), null === (FU = uU[UU]) || void 0 === FU || FU.apply(console, aU)
                }
              })), GF = !0
            }
            return sF
          }(this.unpatchedConsole);
        this.subscription = pU.subscribe((uU => {
          let {
            level: FU,
            args: aU
          } = uU;
          if (!gU.includes(FU)) try {
            if (FU !== CF.ERROR || (null === tU || void 0 === tU ? void 0 : tU.consoleErrorAsLog))
              if (FU === CF.ERROR && (null === tU || void 0 === tU ? void 0 : tU.consoleErrorAsLog)) {
                const {
                  value: uU,
                  type: tU,
                  stackFrames: gU
                } = zF(aU, this.errorSerializer);
                this.api.pushLog(uU ? [UU.consoleErrorPrefix + uU] : aU, {
                  level: FU,
                  context: {
                    value: null !== uU && void 0 !== uU ? uU : "",
                    type: null !== tU && void 0 !== tU ? tU : "",
                    stackFrames: (null === gU || void 0 === gU ? void 0 : gU.length) ? EF(gU) : ""
                  }
                })
              } else this.api.pushLog(aU, {
                level: FU
              });
            else {
              const {
                value: uU,
                type: FU,
                stackFrames: tU
              } = zF(aU, this.errorSerializer);
              if (uU && !FU && !tU) return void this.api.pushError(new Error(UU.consoleErrorPrefix + uU));
              this.api.pushError(new Error(UU.consoleErrorPrefix + uU), {
                type: FU,
                stackFrames: tU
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
    SF.defaultDisabledLevels = [CF.DEBUG, CF.TRACE, CF.LOG], SF.consoleErrorPrefix = "console.error: ";
    const ZF = [];
    var jF = class extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = FF
      }
      initialize() {
        this.logDebug("Initializing"),
          function(UU) {
            const uU = window.onerror;
            window.onerror = function() {
              for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
              try {
                const {
                  value: uU,
                  type: FU,
                  stackFrames: aU
                } = cF(tU), gU = tU[4];
                if (uU) {
                  const tU = {
                    type: FU,
                    stackFrames: aU
                  };
                  null != gU && (tU.originalError = gU), UU.pushError(new Error(uU), tU)
                }
              } finally {
                null === uU || void 0 === uU || uU.apply(window, tU)
              }
            }
          }(this.api),
          function(UU) {
            const uU = uU => {
              var FU;
              let tU, aU, gU = uU;
              if (gU.reason) gU = uU.reason;
              else if (null === (FU = uU.detail) || void 0 === FU ? void 0 : FU.reason) {
                var pU;
                gU = null === (pU = uU.detail) || void 0 === pU ? void 0 : pU.reason
              }
              let nU = [];
              ZU(gU) ? (tU = `Non-Error promise rejection captured with value: ${String(gU)}`, aU = "UnhandledRejection") : [tU, aU, nU] = yF(gU), tU && UU.pushError(new Error(tU), {
                type: aU,
                stackFrames: nU
              })
            };
            window.addEventListener("unhandledrejection", uU), ZF.push(uU)
          }(this.api)
      }
    };
    const QF = "unknown";
    var rF = class extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = FF, this.waitingForActivation = !1, this.sendViewChangedEvent = UU => {
          var uU;
          if (this.waitingForActivation || document.prerendering) return;
          const FU = UU.view;
          if (FU && FU.name !== (null === (uU = this.notifiedView) || void 0 === uU ? void 0 : uU.name)) {
            var tU, aU, gU;
            const UU = null !== (tU = null === (aU = this.notifiedView) || void 0 === aU ? void 0 : aU.name) && void 0 !== tU ? tU : QF;
            this.notifiedView = FU, this.api.pushEvent(iu, {
              fromView: UU,
              toView: null !== (gU = FU.name) && void 0 !== gU ? gU : QF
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
    class IF {
      t;
      o = 0;
      i = [];
      l(UU) {
        if (UU.hadRecentInput) return;
        const uU = this.i[0],
          FU = this.i.at(-1);
        this.o && uU && FU && UU.startTime - FU.startTime < 1e3 && UU.startTime - uU.startTime < 5e3 ? (this.o += UU.value, this.i.push(UU)) : (this.o = UU.value, this.i = [UU]), this.t?.(UU)
      }
    }
    const kF = () => {
        const UU = performance.getEntriesByType("navigation")[0];
        if (UU && UU.responseStart > 0 && UU.responseStart < performance.now()) return UU
      },
      BF = UU => {
        if ("loading" === document.readyState) return "loading";
        const uU = kF();
        if (uU) {
          if (UU < uU.domInteractive) return "loading";
          if (0 === uU.domContentLoadedEventStart || UU < uU.domContentLoadedEventStart) return "dom-interactive";
          if (0 === uU.domComplete || UU < uU.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      MF = UU => {
        const uU = UU.nodeName;
        return 1 === UU.nodeType ? uU.toLowerCase() : uU.toUpperCase().replace(/^#/, "")
      },
      XF = UU => {
        let uU = "";
        try {
          for (; 9 !== UU?.nodeType;) {
            const FU = UU,
              tU = FU.id ? "#" + FU.id : [MF(FU), ...Array.from(FU.classList ?? []).sort()].join(".");
            if (uU.length + tU.length > 99) return uU || tU;
            if (uU = uU ? tU + ">" + uU : tU, FU.id) break;
            UU = FU.parentNode
          }
        } catch {}
        return uU
      },
      RF = new WeakMap;

    function fF(UU, uU) {
      let FU = RF.get(uU);
      return FU || (FU = new WeakMap, RF.set(uU, FU)), FU.get(UU) || FU.set(UU, new uU), FU.get(UU)
    }
    let lF = -1;
    const OF = () => lF,
      TF = UU => {
        addEventListener("pageshow", (uU => {
          uU.persisted && (lF = uU.timeStamp, UU(uU))
        }), !0)
      },
      HF = (UU, uU, FU, tU) => {
        let aU, gU;
        return pU => {
          uU.value >= 0 && (pU || tU) && (gU = uU.value - (aU ?? 0), (gU || void 0 === aU) && (aU = uU.value, uU.delta = gU, uU.rating = ((UU, uU) => UU > uU[1] ? "poor" : UU > uU[0] ? "needs-improvement" : "good")(uU.value, FU), UU(uU)))
        }
      },
      mF = UU => {
        requestAnimationFrame((() => requestAnimationFrame((() => UU()))))
      },
      wF = () => kF()?.activationStart ?? 0;
    let YF = -1;
    const VF = new Set,
      DF = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Ut = UU => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === UU.type)
            for (const UU of VF) UU();
          isFinite(YF) || (YF = "visibilitychange" === UU.type ? UU.timeStamp : 0, removeEventListener("prerenderingchange", Ut, !0))
        }
      },
      ut = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (YF = 1 / 0), YF < 0) {
          const UU = wF(),
            uU = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((uU => "hidden" === uU.name && uU.startTime >= UU))?.startTime;
          YF = uU ?? DF(), addEventListener("visibilitychange", Ut, !0), addEventListener("prerenderingchange", Ut, !0), TF((() => {
            setTimeout((() => {
              YF = DF()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return YF
          },
          onHidden(UU) {
            VF.add(UU)
          }
        }
      },
      Ft = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = arguments.length > 4 ? arguments[4] : void 0,
          gU = arguments.length > 5 ? arguments[5] : void 0,
          pU = arguments.length > 6 ? arguments[6] : void 0;
        const nU = kF(),
          NU = nU?.navigationId || 0;
        let dU = "navigate";
        return FU ? dU = FU : OF() >= 0 ? dU = "back-forward-cache" : nU && (document.prerendering || wF() > 0 ? dU = "prerender" : document.wasDiscarded ? dU = "restore" : nU.type && (dU = nU.type.replace(/_/g, "-"))), {
          name: UU,
          value: uU,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: dU,
          navigationId: tU || NU,
          navigationInteractionId: aU,
          navigationURL: gU || nU?.name,
          navigationStartTime: pU || 0
        }
      },
      tt = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const tU = UU.filter((UU => PerformanceObserver.supportedEntryTypes.includes(UU)));
          if (tU.length > 0) {
            const UU = new PerformanceObserver((UU => {
              queueMicrotask((() => {
                const FU = UU.getEntries();
                tU.length > 1 && FU.sort(((UU, uU) => UU.startTime + UU.duration - (uU.startTime + uU.duration))), uU(FU)
              }))
            }));
            for (const uU of tU) UU.observe({
              type: uU,
              buffered: !0,
              ...FU
            });
            return UU
          }
        } catch {}
      },
      gt = UU => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && UU && UU.reportSoftNavs,
      pt = (UU, uU) => {
        if (UU.set(uU.navigationId, uU), UU.size > 2) {
          const uU = UU.keys().next().value;
          void 0 !== uU && UU.delete(uU)
        }
      },
      nt = UU => {
        let uU = !1;
        return () => {
          uU || (UU(), uU = !0)
        }
      };
    class Nt {
      u
    }
    const dt = UU => {
        document.prerendering ? addEventListener("prerenderingchange", UU, !0) : UU()
      },
      At = [1800, 3e3],
      ot = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = gt(uU);
        dt((() => {
          const tU = fF(uU, Nt),
            aU = ut();
          let gU, pU = Ft("FCP");
          const nU = tt(["paint"], (UU => {
            for (const uU of UU) "first-contentful-paint" === uU.name && (nU.disconnect(), uU.startTime < aU.firstHiddenTime && (pU.value = Math.max(uU.startTime - wF(), 0), pU.entries.push(uU), pU.navigationId = uU.navigationId || pU.navigationId, gU(!0)))
          }));
          nU && (gU = HF(UU, pU, At, uU.reportAllChanges), TF((FU => {
            pU = Ft("FCP", -1, "back-forward-cache", pU.navigationId, pU.navigationInteractionId, pU.navigationURL, OF()), gU = HF(UU, pU, At, uU.reportAllChanges), mF((() => {
              pU.value = performance.now() - FU.timeStamp, gU(!0)
            }))
          }))), FU && tt(["soft-navigation"], (FU => {
            FU.forEach((FU => {
              tU.u && FU.navigationId && pt(tU.u, FU);
              const aU = Math.max((FU.presentationTime || FU.paintTime || 0) - FU.startTime, 0);
              pU = Ft("FCP", aU, "soft-navigation", FU.navigationId, FU.interactionId, FU.name, FU.startTime), gU = HF(UU, pU, At, uU.reportAllChanges), gU(!0)
            }))
          }), uU)
        }))
      },
      Wt = [.1, .25],
      Kt = UU => UU.find((UU => 1 === UU.node?.nodeType)) || UU[0];
    let xt = 0,
      Lt = 1 / 0,
      et = 0;
    const bt = UU => {
      for (const uU of UU) uU.interactionId && (Lt = Math.min(Lt, uU.interactionId), et = Math.max(et, uU.interactionId), xt = et ? (et - Lt) / 7 + 1 : 0)
    };
    let qt;
    const Ct = () => qt ? xt : performance.interactionCount ?? 0;
    class vt {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Ct() - this.h
      }
      D() {
        this.h = Ct(), this.v.length = 0, this.p.clear()
      }
      S(UU) {
        const uU = this.T(),
          FU = Math.min(this.v.length - 1, Math.floor(uU / 50));
        return !uU || -1 !== FU || "soft-navigation" !== UU && "back-forward-cache" !== UU ? this.v[FU] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(UU) {
        if (this.m?.(UU), !UU.interactionId) return;
        const uU = this.v.at(-1);
        let FU = this.p.get(UU.interactionId);
        if (FU || this.v.length < 10 || UU.duration > uU.k) {
          if (FU ? UU.duration > FU.k ? (FU.entries = [UU], FU.k = UU.duration) : UU.duration === FU.k && UU.startTime === FU.entries[0].startTime && FU.entries.push(UU) : (FU = {
              id: UU.interactionId,
              entries: [UU],
              k: UU.duration
            }, this.p.set(FU.id, FU), this.v.push(FU)), this.v.sort(((UU, uU) => uU.k - UU.k)), this.v.length > 10) {
            const UU = this.v.splice(10);
            for (const uU of UU) this.p.delete(uU.id)
          }
          this.M?.(FU)
        }
      }
    }
    const it = UU => {
        const uU = "requestIdleCallback" in globalThis ? 1e3 : 0,
          FU = globalThis.requestIdleCallback || setTimeout,
          tU = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) UU();
        else {
          const aU = nt(UU);
          let gU = -1;
          const pU = () => {
            tU(gU), aU()
          };
          addEventListener("visibilitychange", pU, {
            once: !0,
            capture: !0
          }), gU = FU((() => {
            removeEventListener("visibilitychange", pU, {
              capture: !0
            }), aU()
          }), {
            timeout: uU
          })
        }
      },
      st = [200, 500],
      Gt = function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = fF(uU = Object.assign({}, uU), vt);
        let tU = [],
          aU = [],
          gU = 0;
        const pU = new WeakMap,
          nU = new WeakMap;
        let NU = !1;
        const dU = () => {
            NU || (NU = !0, it(AU))
          },
          AU = () => {
            const UU = new Set(FU.v.map((UU => pU.get(UU.entries[0])))),
              uU = aU.length - 10;
            aU = aU.filter(((FU, tU) => tU >= uU || UU.has(FU)));
            const nU = new Set;
            for (const FU of aU) {
              const UU = oU(FU.startTime, FU.processingEnd);
              for (const uU of UU) nU.add(uU)
            }
            const dU = tU.length - 10;
            tU = tU.filter(((UU, uU) => nU.has(UU) || uU >= dU && UU.startTime > gU)), NU = !1
          };
        FU.m = UU => {
          const FU = UU.startTime + UU.duration;
          let tU;
          gU = Math.max(gU, UU.processingEnd);
          for (let gU = aU.length - 1; gU >= 0; gU--) {
            const pU = aU[gU];
            if (Math.abs(FU - pU.renderTime) <= 8) {
              tU = pU, tU.startTime = Math.min(UU.startTime, tU.startTime), tU.processingStart = Math.min(UU.processingStart, tU.processingStart), tU.processingEnd = Math.max(UU.processingEnd, tU.processingEnd), uU.includeProcessedEventEntries && tU.entries.push(UU);
              break
            }
          }
          tU || (tU = {
            startTime: UU.startTime,
            processingStart: UU.processingStart,
            processingEnd: UU.processingEnd,
            renderTime: FU,
            entries: uU.includeProcessedEventEntries ? [UU] : []
          }, aU.push(tU)), UU.interactionId && pU.set(UU, tU), dU()
        }, FU.M = UU => {
          if (!nU.get(UU)) {
            const FU = UU.entries.find((UU => UU.target))?.target;
            if (FU) {
              const tU = uU.generateTarget?.(FU) ?? XF(FU);
              nU.set(UU, tU)
            } else {
              const uU = UU.entries.find((UU => UU.targetSelector))?.targetSelector;
              uU && nU.set(UU, uU)
            }
          }
        };
        const oU = (UU, uU) => {
          const FU = [];
          for (const aU of tU)
            if (!(aU.startTime + aU.duration < UU)) {
              if (aU.startTime > uU) break;
              FU.push(aU)
            } return FU
        };
        tt(["long-animation-frame"], (UU => {
            tU = tU.concat(UU), dU()
          }), uU),
          function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const FU = ut();
            dt((() => {
              "interactionCount" in performance || qt || (qt = tt(["event"], bt, {
                durationThreshold: 0
              }));
              let tU, aU = Ft("INP");
              const gU = fF(uU, vt),
                pU = (FU, pU, nU, NU, dU) => {
                  gU.D(), aU = Ft("INP", -1, FU, pU, nU, NU, dU), tU = HF(UU, aU, st, uU.reportAllChanges)
                },
                nU = () => {
                  const UU = gU.S(aU.navigationType);
                  UU && UU.k !== aU.value && (aU.value = UU.k, aU.entries = UU.entries, tU())
                },
                NU = UU => {
                  nU(), tU(!0), pU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                },
                dU = function(UU) {
                  let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  it((() => {
                    for (const uU of UU) "soft-navigation" !== uU.entryType ? gU.l(uU) : NU(uU);
                    nU(), uU && tU(!0)
                  }))
                },
                AU = ["event", "first-input"];
              gt(uU) && AU.push("soft-navigation");
              const oU = tt(AU, dU, {
                ...uU,
                durationThreshold: uU.durationThreshold ?? 40
              });
              tU = HF(UU, aU, st, uU.reportAllChanges), oU && (FU.onHidden((() => {
                dU(oU.takeRecords(), !0)
              })), TF((() => {
                pU("back-forward-cache", aU.navigationId, aU.navigationInteractionId, aU.navigationURL, OF())
              })))
            }))
          }((uU => {
            UU((UU => {
              if (0 === UU.entries.length) {
                const uU = UU.navigationStartTime || 0,
                  FU = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: UU.value,
                    loadState: BF(uU)
                  };
                return Object.assign(UU, {
                  attribution: FU
                })
              }
              const uU = UU.entries[0],
                tU = pU.get(uU),
                aU = Math.max(tU.processingStart, uU.startTime),
                gU = Math.max(uU.startTime + uU.duration, aU),
                NU = Math.min(tU.processingEnd, gU),
                dU = tU.entries.sort(((UU, uU) => UU.processingStart - uU.processingStart)),
                AU = oU(uU.startTime, NU),
                WU = FU.p.get(uU.interactionId),
                KU = {
                  interactionTarget: nU.get(WU),
                  interactionType: uU.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: uU.startTime,
                  nextPaintTime: gU,
                  processedEventEntries: dU,
                  longAnimationFrameEntries: AU,
                  inputDelay: aU - uU.startTime,
                  processingDuration: NU - aU,
                  presentationDelay: gU - NU,
                  loadState: BF(uU.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (UU => {
                const uU = UU.interactionTime,
                  FU = UU.nextPaintTime;
                if (!UU.longAnimationFrameEntries?.length || !uU || !FU) return;
                const tU = UU.inputDelay,
                  aU = UU.processingDuration;
                let gU, pU, nU = 0,
                  NU = 0,
                  dU = 0,
                  AU = 0;
                for (const KU of UU.longAnimationFrameEntries) {
                  NU = NU + KU.startTime + KU.duration - KU.styleAndLayoutStart;
                  for (const UU of KU.scripts) {
                    const FU = UU.startTime + UU.duration;
                    if (FU < uU) continue;
                    const dU = FU - Math.max(uU, UU.startTime),
                      oU = UU.duration ? dU / UU.duration * UU.forcedStyleAndLayoutDuration : 0;
                    nU += dU - oU, NU += oU, dU > AU && (pU = UU.startTime < uU + tU ? "input-delay" : UU.startTime >= uU + tU + aU ? "presentation-delay" : "processing-duration", gU = UU, AU = dU)
                  }
                }
                const oU = UU.longAnimationFrameEntries.at(-1),
                  WU = oU ? oU.startTime + oU.duration : 0;
                WU >= uU + tU + aU && (dU = FU - WU), gU && pU && (UU.longestScript = {
                  entry: gU,
                  subpart: pU,
                  intersectingDuration: AU
                }), UU.totalScriptDuration = nU, UU.totalStyleAndLayoutDuration = NU, UU.totalPaintDuration = dU, UU.totalUnattributedDuration = FU - uU - nU - NU - dU
              })(KU), Object.assign(UU, {
                attribution: KU
              })
            })(uU))
          }), uU)
      };
    class Pt {
      m;
      u;
      l(UU) {
        this.m?.(UU)
      }
    }
    const ht = [2500, 4e3];
    let Et = 50;
    const yt = [];
    tt(["resource"], (UU => {
      for (const uU of UU) yt.push(uU), yt.length > Et && yt.shift()
    }));
    const ct = [800, 1800],
      zt = UU => {
        document.prerendering ? dt((() => zt(UU))) : "complete" !== document.readyState ? addEventListener("load", (() => zt(UU)), !0) : setTimeout(UU)
      },
      Jt = "load_state",
      St = "time_to_first_byte";
    var Zt = class {
        constructor(UU, uU) {
          this.corePushMeasurement = UU, this.webVitalConfig = uU
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var UU;
          ! function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FU = fF(uU = Object.assign({}, uU), IF),
              tU = new WeakMap;
            FU.t = UU => {
                if (UU?.sources?.length) {
                  const FU = Kt(UU.sources),
                    aU = FU?.node;
                  if (aU) {
                    const UU = uU.generateTarget?.(aU) ?? XF(aU);
                    tU.set(FU, UU)
                  }
                }
              },
              function(UU) {
                let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const FU = ut();
                ot(nt((() => {
                  let tU, aU = Ft("CLS", 0);
                  const gU = fF(uU, IF),
                    pU = (FU, pU, nU, NU, dU) => {
                      aU = Ft("CLS", 0, FU, pU, nU, NU, dU), gU.o = 0, tU = HF(UU, aU, Wt, uU.reportAllChanges)
                    },
                    nU = function() {
                      let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      gU.o > aU.value && (aU.value = gU.o, aU.entries = gU.i), tU(UU)
                    },
                    NU = UU => {
                      nU(!0), pU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime)
                    },
                    dU = UU => {
                      for (const uU of UU) "soft-navigation" !== uU.entryType ? gU.l(uU) : NU(uU);
                      nU()
                    },
                    AU = ["layout-shift"];
                  gt(uU) && AU.push("soft-navigation");
                  const oU = tt(AU, dU);
                  oU && (tU = HF(UU, aU, Wt, uU.reportAllChanges), FU.onHidden((() => {
                    dU(oU.takeRecords()), tU(!0)
                  })), TF((() => {
                    pU("back-forward-cache", aU.navigationId, aU.navigationInteractionId, aU.navigationURL, OF()), mF(tU)
                  })), setTimeout(tU))
                })))
              }((uU => {
                UU((UU => {
                  let uU = {};
                  if (UU.entries.length) {
                    const FU = UU.entries.reduce(((UU, uU) => UU.value > uU.value ? UU : uU));
                    if (FU?.sources?.length) {
                      const UU = Kt(FU.sources);
                      UU && (uU = {
                        largestShiftTarget: tU.get(UU),
                        largestShiftTime: FU.startTime,
                        largestShiftValue: FU.value,
                        largestShiftSource: UU,
                        largestShiftEntry: FU,
                        loadState: BF(FU.startTime)
                      })
                    }
                  }
                  return Object.assign(UU, {
                    attribution: uU
                  })
                })(uU))
              }), uU)
          }((UU => {
            const {
              loadState: uU,
              largestShiftValue: FU,
              largestShiftTime: tU,
              largestShiftTarget: aU
            } = UU.attribution, gU = this.buildInitialValues(UU);
            this.addIfPresent(gU, "largest_shift_value", FU), this.addIfPresent(gU, "largest_shift_time", tU);
            const pU = this.buildInitialContext(UU);
            this.addIfPresent(pU, Jt, uU), this.addIfPresent(pU, "largest_shift_target", aU), this.pushMeasurement(gU, pU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureFCP() {
          var UU;
          ! function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FU = fF(uU = Object.assign({}, uU), Nt);
            gt(uU) && (FU.u = new Map), ot((uU => {
              UU((UU => {
                let uU = {
                  timeToFirstByte: 0,
                  firstByteToFCP: UU.value,
                  loadState: BF(OF())
                };
                if ("soft-navigation" !== UU.navigationType) {
                  if (UU.entries.length) {
                    const FU = kF(),
                      tU = UU.entries.at(-1);
                    if (FU) {
                      const aU = FU.responseStart,
                        gU = FU.activationStart || 0,
                        pU = Math.max(0, aU - gU);
                      uU = {
                        timeToFirstByte: pU,
                        firstByteToFCP: UU.value - pU,
                        loadState: BF(UU.entries[0].startTime),
                        navigationEntry: FU,
                        fcpEntry: tU
                      }
                    }
                  }
                } else {
                  const tU = FU.u?.get(UU.navigationId);
                  tU && (uU = {
                    timeToFirstByte: 0,
                    firstByteToFCP: UU.value,
                    loadState: "complete",
                    navigationEntry: tU
                  })
                }
                return Object.assign(UU, {
                  attribution: uU
                })
              })(uU))
            }), uU)
          }((UU => {
            const {
              firstByteToFCP: uU,
              timeToFirstByte: FU,
              loadState: tU
            } = UU.attribution, aU = this.buildInitialValues(UU);
            this.addIfPresent(aU, "first_byte_to_fcp", uU), this.addIfPresent(aU, St, FU);
            const gU = this.buildInitialContext(UU);
            this.addIfPresent(gU, Jt, tU), this.pushMeasurement(aU, gU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureINP() {
          var UU;
          Gt((UU => {
            var uU;
            const {
              interactionTime: FU,
              presentationDelay: tU,
              inputDelay: aU,
              processingDuration: gU,
              nextPaintTime: pU,
              loadState: nU,
              interactionTarget: NU,
              interactionType: dU,
              totalScriptDuration: AU,
              totalStyleAndLayoutDuration: oU,
              totalPaintDuration: WU,
              totalUnattributedDuration: KU,
              longestScript: xU
            } = UU.attribution, LU = this.buildInitialValues(UU);
            this.addIfPresent(LU, "interaction_time", FU), this.addIfPresent(LU, "presentation_delay", tU), this.addIfPresent(LU, "input_delay", aU), this.addIfPresent(LU, "processing_duration", gU), this.addIfPresent(LU, "next_paint_time", pU), this.addNumberIfDefined(LU, "total_script_duration", AU), this.addNumberIfDefined(LU, "total_style_and_layout_duration", oU), this.addNumberIfDefined(LU, "total_paint_duration", WU), this.addNumberIfDefined(LU, "total_unattributed_duration", KU), this.addNumberIfDefined(LU, "longest_script_intersecting_duration", null === xU || void 0 === xU ? void 0 : xU.intersectingDuration);
            const eU = this.buildInitialContext(UU);
            this.addIfPresent(eU, Jt, nU), this.addIfPresent(eU, "interaction_target", NU), this.addIfPresent(eU, "interaction_type", dU), this.addIfPresent(eU, "longest_script_subpart", null === xU || void 0 === xU ? void 0 : xU.subpart), this.addIfPresent(eU, "longest_script_invoker_type", null === xU || void 0 === xU ? void 0 : xU.entry.invokerType), (null === (uU = this.webVitalConfig) || void 0 === uU ? void 0 : uU.trackAttributionSources) && (this.addIfPresent(eU, "longest_script_invoker", null === xU || void 0 === xU ? void 0 : xU.entry.invoker), this.addIfPresent(eU, "longest_script_source_url", null === xU || void 0 === xU ? void 0 : xU.entry.sourceURL), this.addIfPresent(eU, "longest_script_source_function_name", null === xU || void 0 === xU ? void 0 : xU.entry.sourceFunctionName), this.addIfPresent(eU, "longest_script_source_char_position", void 0 !== (null === xU || void 0 === xU ? void 0 : xU.entry.sourceCharPosition) ? String(xU.entry.sourceCharPosition) : void 0)), this.pushMeasurement(LU, eU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureLCP() {
          var UU;
          ! function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (uU = Object.assign({}, uU)).resourceBufferSize && (Et = uU.resourceBufferSize);
            const FU = fF(uU, Pt),
              tU = new WeakMap;
            gt(uU) && (FU.u = new Map), FU.m = UU => {
                const FU = UU.element;
                if (FU) {
                  const aU = uU.generateTarget?.(FU) ?? XF(FU);
                  tU.set(UU, aU)
                } else UU.id && tU.set(UU, `#${UU.id}`)
              },
              function(UU) {
                let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  FU = !1;
                const tU = gt(uU);
                dt((() => {
                  let aU, gU = ut(),
                    pU = Ft("LCP");
                  const nU = fF(uU, Pt),
                    NU = (tU, nU, NU, dU, AU) => {
                      pU = Ft("LCP", -1, tU, nU, NU, dU, AU), aU = HF(UU, pU, ht, uU.reportAllChanges), FU = !1, "soft-navigation" === tU && (gU = ut(!0))
                    },
                    dU = UU => {
                      nU.u && UU.navigationId && pt(nU.u, UU), FU || aU(!0), NU("soft-navigation", UU.navigationId, UU.interactionId, UU.name, UU.startTime);
                      const uU = UU.getLargestInteractionContentfulPaint?.();
                      uU && AU([uU])
                    },
                    AU = UU => {
                      uU.reportAllChanges || tU || (UU = UU.slice(-1));
                      for (const uU of UU) {
                        if (!uU) continue;
                        if ("soft-navigation" === uU.entryType) {
                          dU(uU);
                          continue
                        }
                        let UU = 0,
                          FU = [],
                          tU = uU.startTime;
                        if ("largest-contentful-paint" === uU.entryType) UU = Math.max(uU.startTime - wF(), 0), nU.l(uU), FU = [uU];
                        else if ("interaction-contentful-paint" === uU.entryType) {
                          const aU = uU;
                          if (!pU.navigationId) continue;
                          if ("interactionId" in aU && aU.interactionId != pU.navigationInteractionId) continue;
                          tU = aU.largestContentfulPaint?.renderTime || 0, UU = Math.max(tU - uU.startTime, 0), aU.largestContentfulPaint && (nU.l(aU.largestContentfulPaint), FU = [aU.largestContentfulPaint])
                        }
                        tU < gU.firstHiddenTime && (pU.value = UU, pU.entries = FU, aU())
                      }
                    },
                    oU = ["largest-contentful-paint"];
                  tU && oU.push("interaction-contentful-paint", "soft-navigation");
                  const WU = tt(oU, AU);
                  if (WU) {
                    aU = HF(UU, pU, ht, uU.reportAllChanges);
                    const gU = ["keydown", "click", "visibilitychange"],
                      nU = UU => {
                        if (UU.isTrusted && !FU) {
                          const UU = pU.id;
                          it((() => {
                            if (!FU) {
                              if (!tU) {
                                WU.disconnect();
                                for (const UU of gU) removeEventListener(UU, nU, {
                                  capture: !0
                                })
                              }
                              UU === pU.id && (FU = !0, aU(!0))
                            }
                          }))
                        }
                      };
                    for (const UU of gU) addEventListener(UU, nU, {
                      capture: !0
                    });
                    TF((tU => {
                      NU("back-forward-cache", pU.navigationId, pU.navigationInteractionId, pU.navigationURL, OF()), aU = HF(UU, pU, ht, uU.reportAllChanges), mF((() => {
                        pU.value = performance.now() - tU.timeStamp, FU = !0, aU(!0)
                      }))
                    }))
                  }
                }))
              }((uU => {
                UU((UU => {
                  let uU = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: UU.value
                  };
                  if (UU.entries.length) {
                    const aU = UU.entries.at(-1),
                      gU = UU => UU.name === aU.url && (UU.requestStart || UU.startTime) <= aU.startTime,
                      pU = aU.url && (yt.findLast(gU) || performance.getEntriesByType("resource").findLast(gU));
                    let nU;
                    uU.target = tU.get(aU), uU.lcpEntry = aU, aU.url && (uU.url = aU.url), pU && (uU.lcpResourceEntry = pU);
                    let NU = 0,
                      dU = 0;
                    if ("soft-navigation" !== UU.navigationType ? (nU = kF(), NU = nU?.activationStart ?? 0, dU = nU?.responseStart ?? 0) : (NU = UU.navigationStartTime || 0, nU = FU.u?.get(UU.navigationId)), nU) {
                      const FU = Math.max(0, dU - NU),
                        tU = Math.max(FU, pU ? (pU.requestStart || pU.startTime) - NU : 0),
                        aU = Math.min(UU.value, Math.max(tU, pU ? pU.responseEnd - NU : 0));
                      uU = {
                        ...uU,
                        timeToFirstByte: FU,
                        resourceLoadDelay: tU - FU,
                        resourceLoadDuration: aU - tU,
                        elementRenderDelay: UU.value - aU,
                        navigationEntry: nU
                      }
                    }
                  }
                  return Object.assign(UU, {
                    attribution: uU
                  })
                })(uU))
              }), uU)
          }((UU => {
            var uU;
            const {
              elementRenderDelay: FU,
              resourceLoadDelay: tU,
              resourceLoadDuration: aU,
              timeToFirstByte: gU,
              target: pU,
              url: nU,
              lcpResourceEntry: NU
            } = UU.attribution, dU = this.buildInitialValues(UU);
            this.addIfPresent(dU, "element_render_delay", FU), this.addIfPresent(dU, "resource_load_delay", tU), this.addIfPresent(dU, "resource_load_duration", aU), this.addIfPresent(dU, St, gU);
            const AU = this.buildInitialContext(UU);
            this.addIfPresent(AU, "element", pU), (null === (uU = this.webVitalConfig) || void 0 === uU ? void 0 : uU.trackAttributionSources) && (this.addIfPresent(AU, "resource_url", nU), this.addIfPresent(AU, "resource_delivery_type", null === NU || void 0 === NU ? void 0 : NU.deliveryType), this.addIfPresent(AU, "resource_initiator_type", null === NU || void 0 === NU ? void 0 : NU.initiatorType)), this.pushMeasurement(dU, AU)
          }), {
            reportAllChanges: null === (UU = this.webVitalConfig) || void 0 === UU ? void 0 : UU.reportAllChanges
          })
        }
        measureTTFB() {
          var UU;
          ! function(UU) {
            ! function(UU) {
              let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const FU = gt(uU);
              let tU = Ft("TTFB"),
                aU = HF(UU, tU, ct, uU.reportAllChanges);
              zt((() => {
                const gU = kF();
                if (gU) {
                  const pU = gU.responseStart;
                  tU.value = Math.max(pU - wF(), 0), tU.entries = [gU], aU(!0), TF((() => {
                    tU = Ft("TTFB", 0, "back-forward-cache", tU.navigationId, tU.navigationInteractionId, tU.navigationURL, OF()), aU = HF(UU, tU, ct, uU.reportAllChanges), aU(!0)
                  })), FU && tt(["soft-navigation"], (FU => {
                    FU.forEach((FU => {
                      FU.navigationId && (tU = Ft("TTFB", 0, "soft-navigation", FU.navigationId, FU.interactionId, FU.name, FU.startTime), tU.entries = [FU], aU = HF(UU, tU, ct, uU.reportAllChanges), aU(!0))
                    }))
                  }), uU)
                }
              }))
            }((uU => {
              UU((UU => {
                const uU = UU.entries[0];
                let FU = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: uU
                };
                if (UU.entries.length && uU instanceof PerformanceNavigationTiming) {
                  const tU = uU.activationStart || 0,
                    aU = Math.max((uU.workerStart || uU.fetchStart || 0) - tU, 0),
                    gU = Math.max(uU.domainLookupStart - tU, 0),
                    pU = Math.max(uU.connectStart - tU, 0),
                    nU = Math.max(uU.connectEnd - tU, 0);
                  FU = {
                    waitingDuration: aU,
                    cacheDuration: gU - aU,
                    dnsDuration: pU - gU,
                    connectionDuration: nU - pU,
                    requestDuration: UU.value - nU,
                    navigationEntry: uU
                  }
                }
                return Object.assign(UU, {
                  attribution: FU
                })
              })(uU))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((UU => {
            const {
              dnsDuration: uU,
              connectionDuration: FU,
              requestDuration: tU,
              waitingDuration: aU,
              cacheDuration: gU
            } = UU.attribution, pU = this.buildInitialValues(UU);
            this.addIfPresent(pU, "dns_duration", uU), this.addIfPresent(pU, "connection_duration", FU), this.addIfPresent(pU, "request_duration", tU), this.addIfPresent(pU, "waiting_duration", aU), this.addIfPresent(pU, "cache_duration", gU);
            const nU = this.buildInitialContext(UU);
            this.pushMeasurement(pU, nU)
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
          var uU;
          const FU = null !== (uU = Uu("com.grafana.faro.lastNavigationId", YU)) && void 0 !== uU ? uU : QF;
          return {
            id: UU.id,
            rating: UU.rating,
            navigation_type: UU.navigationType,
            navigation_entry_id: FU
          }
        }
        pushMeasurement(UU, uU) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: UU
          }, {
            context: uU
          })
        }
        addIfPresent(UU, uU, FU) {
          FU && (UU[uU] = FU)
        }
        addNumberIfDefined(UU, uU, FU) {
          void 0 !== FU && (UU[uU] = FU)
        }
      },
      jt = class extends uF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = FF
        }
        initialize() {
          this.logDebug("Initializing"), new Zt(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Qt = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function rt() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const uU of UU)
        if ("traceparent" === uU.name) {
          if (!Qt.test(uU.description)) continue;
          const [, UU, FU] = uU.description.split("-");
          if (null != UU && null != FU) return {
            traceId: UU,
            spanId: FU
          };
          break
        }
    }

    function It(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: FU,
        monoNow: tU
      } = uU;
      return Math.min(FU, FU - (tU - UU))
    }

    function kt(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [FU, tU] of Object.entries(uU)) {
        const uU = UU[FU];
        return null != uU && (zU(tU) ? tU.includes(uU) : uU === tU)
      }
      return !0
    }

    function Bt(UU) {
      const {
        connectEnd: uU,
        connectStart: FU,
        decodedBodySize: tU,
        domainLookupEnd: aU,
        domainLookupStart: gU,
        duration: pU,
        encodedBodySize: nU,
        fetchStart: NU,
        initiatorType: dU,
        name: AU,
        nextHopProtocol: oU,
        redirectEnd: WU,
        redirectStart: KU,
        renderBlockingStatus: xU,
        requestStart: LU,
        responseEnd: eU,
        responseStart: bU,
        responseStatus: qU,
        secureConnectionStart: CU,
        transferSize: vU,
        workerStart: iU
      } = UU;
      return {
        name: AU,
        httpHost: Xt(AU),
        duration: Rt(pU),
        tcpHandshakeTime: Rt(uU - FU),
        dnsLookupTime: Rt(aU - gU),
        tlsNegotiationTime: Rt(uU - CU),
        responseStatus: Rt(qU),
        redirectTime: Rt(WU - KU),
        requestTime: Rt(bU - LU),
        responseTime: Rt(eU - bU),
        fetchTime: Rt(eU - NU),
        serviceWorkerTime: Rt(iU > 0 ? NU - iU : 0),
        decodedBodySize: Rt(tU),
        encodedBodySize: Rt(nU),
        cacheHitStatus: function() {
          let UU = "fullLoad";
          0 === vU ? tU > 0 && (UU = "cache") : null != qU ? 304 === qU && (UU = "conditionalFetch") : nU > 0 && vU < nU && (UU = "conditionalFetch");
          return UU
        }(),
        renderBlockingStatus: Rt(xU),
        protocol: oU,
        initiatorType: dU,
        visibilityState: document.visibilityState,
        ttfb: Rt(bU - LU),
        transferSize: Rt(vU)
      }
    }

    function Mt(UU) {
      const {
        activationStart: uU,
        domComplete: FU,
        domContentLoadedEventEnd: tU,
        domContentLoadedEventStart: aU,
        domInteractive: gU,
        fetchStart: pU,
        loadEventEnd: nU,
        loadEventStart: NU,
        responseStart: dU,
        type: AU
      } = UU, oU = function() {
        var UU;
        return null != (null === (UU = performance.timing) || void 0 === UU ? void 0 : UU.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Au(Au({}, Bt(UU)), {}, {
        pageLoadTime: Rt(FU - pU),
        documentParsingTime: Rt(oU ? gU - oU : null),
        domProcessingTime: Rt(FU - gU),
        domContentLoadHandlerTime: Rt(tU - aU),
        onLoadTime: Rt(nU - NU),
        ttfb: Rt(Math.max(dU - (null !== uU && void 0 !== uU ? uU : 0), 0)),
        type: AU
      })
    }

    function Xt(UU) {
      try {
        return new URL(UU).host || QF
      } catch (uU) {
        return QF
      }
    }

    function Rt(UU) {
      return null == UU ? QF : "number" === typeof UU ? Math.round(UU > 0 ? UU : 0).toString() : UU.toString()
    }
    const ft = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function lt(UU, uU, FU, tU, aU, gU, pU) {
      try {
        var nU = UU[gU](pU),
          NU = nU.value
      } catch (UU) {
        return void FU(UU)
      }
      nU.done ? uU(NU) : Promise.resolve(NU).then(tU, aU)
    }

    function Ot(UU) {
      return function() {
        var uU = this,
          FU = arguments;
        return new Promise((function(tU, aU) {
          var gU = UU.apply(uU, FU);

          function pU(UU) {
            lt(gU, tU, aU, pU, nU, "next", UU)
          }

          function nU(UU) {
            lt(gU, tU, aU, pU, nU, "throw", UU)
          }
          pU(void 0)
        }))
      }
    }
    const Tt = new qF;
    var Ht = class extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = FF
      }
      initialize() {
        var UU = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let uU = !1;
        const FU = () => {
          ! function(UU) {
            if ("complete" === document.readyState) UU();
            else {
              const uU = () => {
                "complete" === document.readyState && (UU(), document.removeEventListener("readystatechange", uU))
              };
              document.addEventListener("readystatechange", uU)
            }
          }(Ot((function*() {
            if (uU) return;
            const FU = UU.api.pushEvent,
              {
                faroNavigationId: tU
              } = yield function(UU) {
                let uU;
                const FU = new Promise((UU => {
                  uU = UU
                }));
                return new PerformanceObserver((FU => {
                  var tU;
                  const [aU] = FU.getEntries();
                  if (null == aU || mU(aU.name)) return;
                  const gU = aU.toJSON();
                  let pU = rt(null === gU || void 0 === gU ? void 0 : gU.serverTiming);
                  const nU = null !== (tU = Uu("com.grafana.faro.lastNavigationId", YU)) && void 0 !== tU ? tU : QF,
                    NU = Au(Au({}, Mt(gU)), {}, {
                      faroNavigationId: bu(),
                      faroPreviousNavigationId: nU
                    });
                  uu("com.grafana.faro.lastNavigationId", NU.faroNavigationId, YU), UU("faro.performance.navigation", NU, void 0, {
                    spanContext: pU,
                    timestampOverwriteMs: It(gU.startTime)
                  }), uU(NU)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), FU
              }(FU);
            uU || null == tU || function(UU, uU, FU, tU) {
              const aU = tU.trackResources;
              new PerformanceObserver((tU => {
                const gU = tU.getEntries(),
                  pU = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const nU of gU) {
                  if (mU(nU.name)) continue;
                  null === FU || void 0 === FU || FU.notify({
                    type: "resource"
                  });
                  const tU = nU.toJSON();
                  let gU = rt(null === tU || void 0 === tU ? void 0 : tU.serverTiming);
                  (null == aU && kt(tU, ft) || aU) && uU("faro.performance.resource", Au(Au({}, Bt(tU)), {}, {
                    faroNavigationId: UU,
                    faroResourceId: bu()
                  }), void 0, {
                    spanContext: gU,
                    timestampOverwriteMs: It(tU.startTime, pU)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(tU, FU, Tt, UU.config)
          })))
        };
        this.cancelInitialization = () => {
          uU = !0, document.removeEventListener("prerenderingchange", FU)
        }, document.prerendering ? document.addEventListener("prerenderingchange", FU, {
          once: !0
        }) : FU()
      }
      destroy() {
        var UU;
        null === (UU = this.cancelInitialization) || void 0 === UU || UU.call(this), this.cancelInitialization = void 0
      }
    };
    const mt = "data-faro-user-action-name",
      wt = mt.replace(/-name$/, "-timeout"),
      Yt = 1e3;

    function Vt(UU) {
      return `data-${(UU.startsWith("data-")?UU.slice(5):UU).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Dt(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fu;
      if (void 0 === UU) return uU;
      let tU = NaN;
      try {
        tU = "string" === typeof UU && "" === UU.trim() ? NaN : Number(UU)
      } catch (aU) {}
      return !Number.isFinite(tU) || tU <= 0 ? (FU(`initialActivityTimeout must be a finite number greater than zero; using ${uU} ms`), uU) : tU > 1e3 ? (FU(`initialActivityTimeout cannot exceed ${Yt} ms; clamping to the maximum`), Yt) : tU
    }

    function Ua(UU, uU, FU) {
      return void 0 !== UU && window.clearTimeout(UU), window.setTimeout((() => {
        uU()
      }), FU)
    }

    function ua(UU) {
      return UU.type === bF
    }
    let Fa, ta;

    function aa() {
      return Fa || (Fa = new qF), ta || (ta = new MutationObserver(((UU, uU) => {
        Fa.notify({
          type: "dom-mutation"
        })
      })), ta.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Fa
    }
    const ga = "fetch",
      pa = "xhr";
    let na, Na, da, Aa, oa = !1;

    function Wa() {
      if (na) return na;

      function UU(UU) {
        na.notify({
          type: eF,
          request: UU
        })
      }

      function uU(UU) {
        na.notify({
          type: bF,
          request: UU
        })
      }
      return na = new qF, oa || (! function(UU) {
        let {
          onRequestEnd: uU,
          onRequestStart: FU
        } = UU;
        da || (da = window.fetch);
        window.fetch = function() {
          var UU, tU;
          const aU = null !== (UU = wU(arguments[0])) && void 0 !== UU ? UU : "",
            gU = mU(aU),
            pU = (null !== (tU = arguments[1]) && void 0 !== tU ? tU : {}).method,
            nU = bu();
          return gU || FU({
            url: aU,
            method: pU,
            requestId: nU,
            apiType: ga
          }), da.apply(this, arguments).then((UU => (gU || uU({
            url: aU,
            method: pU,
            requestId: nU,
            apiType: ga
          }), UU))).catch((UU => {
            throw gU || uU({
              url: aU,
              method: pU,
              requestId: nU,
              apiType: ga
            }), UU
          }))
        }
      }({
        onRequestStart: UU,
        onRequestEnd: uU
      }), function(UU) {
        let {
          onRequestStart: uU,
          onRequestEnd: FU
        } = UU;
        Na || (Na = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const UU = arguments[1],
            tU = mU(UU),
            aU = arguments[0],
            gU = bu();
          this.addEventListener("loadstart", (function() {
            tU || uU({
              url: UU,
              method: aU,
              requestId: gU,
              apiType: pa
            })
          })), this.addEventListener("load", (function() {
            tU || FU({
              url: UU,
              method: aU,
              requestId: gU,
              apiType: pa
            })
          })), this.addEventListener("error", (function() {
            tU || FU({
              url: UU,
              method: aU,
              requestId: gU,
              apiType: pa
            })
          })), this.addEventListener("abort", (function() {
            tU || FU({
              url: UU,
              method: aU,
              requestId: gU,
              apiType: pa
            })
          })), Na.apply(this, arguments)
        }
      }({
        onRequestStart: UU,
        onRequestEnd: uU
      }), oa = !0), na
    }
    let Ka, xa = !1;
    let La = function(UU) {
      return UU[UU.Started = 0] = "Started", UU[UU.Halted = 1] = "Halted", UU[UU.Cancelled = 2] = "Cancelled", UU[UU.Ended = 3] = "Ended", UU
    }({});
    var ea = class {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = UU, this.logDebug = uU, this.initialActivityTimeout = FU, this.http = Wa(), this.dom = aa(), this.perf = (Aa || (Aa = new qF), xa || (Ka = Tt.subscribe((UU => {
          "resource" === UU.type && Aa.notify({
            type: "resource-entry"
          })
        })), xa = !0), Aa), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new qF).merge(this.http, this.dom, this.perf).takeWhile((() => [La.Started, La.Halted].includes(this.userAction.getState()))).filter((UU => !!(this.userAction.getState() !== La.Halted || ua(UU) && this.runningRequests.has(UU.request.requestId)))).subscribe((UU => {
          (function(UU) {
            return UU.type === eF
          })(UU) && this.runningRequests.set(UU.request.requestId, UU.request), ua(UU) && this.runningRequests.delete(UU.request.requestId), ua(UU) ? this.userAction.getState() === La.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((UU => [La.Ended, La.Cancelled].includes(UU))).first().subscribe((() => this.cleanup())), this.startupTid = Ua(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === La.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === La.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ua(this.haltTid, (() => {
          this.userAction.getState() === La.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var UU, uU;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (UU = this.allMonitorsSub) || void 0 === UU || UU.unsubscribe(), null === (uU = this.stateSub) || void 0 === uU || uU.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(UU) {
        void 0 !== UU && window.clearTimeout(UU)
      }
    };

    function ba(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fu;
      var FU;
      const {
        api: tU,
        config: aU,
        internalLogger: gU
      } = UU, pU = Dt(null === (FU = aU.userActionsInstrumentation) || void 0 === FU ? void 0 : FU.initialActivityTimeout, 100, uU);
      return {
        processUserEvent: function(UU) {
          var uU, FU;
          const gU = null !== (uU = null === (FU = aU.userActionsInstrumentation) || void 0 === FU ? void 0 : FU.dataAttributeName) && void 0 !== uU ? uU : mt,
            pU = UU.target;
          if (!(pU instanceof Element)) return;
          const nU = function(UU, uU) {
              let FU = UU;
              for (; FU;) {
                if (FU.hasAttribute(uU)) return FU;
                FU = FU.parentElement
              }
              return null
            }(pU, Vt(gU)),
            NU = function(UU, uU) {
              if (!UU) return;
              const FU = function(UU) {
                  return Vt(UU).slice(5).replace(/-(.)/g, ((UU, uU) => uU.toUpperCase()))
                }(uU),
                tU = UU.dataset;
              for (const aU in tU)
                if (aU === FU) return tU[aU]
            }(nU, gU);
          if (!nU || !NU) return;
          const dU = function(UU, uU) {
            const FU = UU.getAttribute(function(UU) {
              const uU = Vt(UU);
              return uU.endsWith("-name") ? `${uU.slice(0,-5)}-timeout` : `${uU}-timeout`
            }(uU));
            return null === FU ? void 0 : Number(FU)
          }(nU, gU);
          tU.startUserAction(NU, {}, {
            triggerName: UU.type,
            initialActivityTimeout: dU
          })
        },
        processUserActionStarted: function(UU, FU) {
          const tU = UU,
            aU = Dt(FU, pU, uU);
          new ea(tU, gU.debug, aU).attach()
        }
      }
    }
    const qa = "user_action_start",
      Ca = {
        Normal: "normal",
        Critical: "critical"
      };
    var va = class {
        constructor() {
          this.buffer = []
        }
        addItem(UU) {
          this.buffer.push(UU)
        }
        flushBuffer(UU) {
          if (cU(UU))
            for (const uU of this.buffer) UU(uU);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      ia = class extends qF {
        constructor(UU) {
          let {
            name: uU,
            parentId: FU,
            trigger: tU,
            transports: aU,
            attributes: gU,
            trackUserActionsExcludeItem: pU,
            importance: nU = Ca.Normal,
            pushEvent: NU
          } = UU;
          super(), this.name = uU, this.attributes = gU, this.id = bu(), this.trigger = tU, this.parentId = null !== FU && void 0 !== FU ? FU : this.id, this.trackUserActionsExcludeItem = pU, this.importance = nU, this._pushEvent = NU, this._itemBuffer = new va, this._transports = aU, this._state = 0, this._start()
        }
        addItem(UU) {
          return 0 === this._state && (this._itemBuffer.addItem(UU), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Wu(), this._startTimeMono = Ku())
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
          const UU = Wu(),
            uU = Ku() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((UU => {
            if (function(UU, uU) {
                return (null === uU || void 0 === uU ? void 0 : uU(UU)) || "measurement" === UU.type && "web-vitals" === UU.payload.type
              }(UU, this.trackUserActionsExcludeItem)) return void this._transports.execute(UU);
            const uU = Vu(Vu({}, UU), {}, {
              payload: Vu(Vu({}, UU.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(uU)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Vu({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: UU.toString(),
            userActionDuration: uU.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, ru(this.attributes)), void 0, {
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
    const sa = new qF;

    function Ga(UU, uU) {
      return !!UU && (0 === (null === UU || void 0 === UU ? void 0 : UU.getState()) && (UU.addItem(uU), !0))
    }
    var Pa = class extends uF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = FF
        }
        initialize() {
          const {
            processUserEvent: UU,
            processUserActionStarted: uU
          } = ba(LU, (UU => this.logWarn(UU)));
          this._processUserEvent = UU, this._processKeydown = uU => {
            [" ", "Enter"].includes(uU.key) && UU(uU)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = sa.subscribe((UU => {
            let {
              type: FU,
              userAction: tU,
              initialActivityTimeout: aU
            } = UU;
            "user_action_start" === FU && uU(tU, aU)
          }))
        }
        destroy() {
          var UU;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (UU = this._userActionSub) || void 0 === UU || UU.unsubscribe()
        }
      },
      ha = class extends uF {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = FF, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(UU) {
          const uU = {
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
          this.api.pushEvent("securitypolicyviolation", ru(uU))
        }
      };
    var Ea = class extends qF {
      constructor(UU, uU) {
        var FU, tU, aU, gU;
        super(), this._tracking = !1, this.eventsObservable = UU, this._options = {
          inactivityMs: null !== (FU = null === uU || void 0 === uU ? void 0 : uU.inactivityMs) && void 0 !== FU ? FU : 100,
          drainTimeoutMs: null !== (tU = null === uU || void 0 === uU ? void 0 : uU.drainTimeoutMs) && void 0 !== tU ? tU : 1e4,
          isOperationStart: null !== (aU = null === uU || void 0 === uU ? void 0 : uU.isOperationStart) && void 0 !== aU ? aU : () => {},
          isOperationEnd: null !== (gU = null === uU || void 0 === uU ? void 0 : uU.isOperationEnd) && void 0 !== gU ? gU : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((UU => {
          var uU;
          this._lastEventTime = Ku(), null === (uU = this._currentEvents) || void 0 === uU || uU.push(UU);
          const FU = this._options.isOperationStart(UU);
          var tU;
          FU && (null === (tU = this._activeOperations) || void 0 === tU || tU.set(FU, !0));
          const aU = this._options.isOperationEnd(UU);
          var gU;
          aU && (null === (gU = this._activeOperations) || void 0 === gU || gU.delete(aU));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Ku(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let UU;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), UU = this.hasActiveOperations() ? Ku() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: UU
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = ya(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = ya(this._drainTid, (() => {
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

    function ya(UU, uU, FU) {
      return UU && clearTimeout(UU), UU = setTimeout((() => {
        uU()
      }), FU)
    }
    let ca;
    const za = new Set,
      Ja = new Map;
    let Sa, Za, ja, Qa, ra, Ia, ka, Ba, Ma = !1;
    var Xa = class extends uF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = FF
      }
      initialize() {
        const UU = Wa(),
          uU = aa(),
          FU = function() {
            function UU(UU, uU) {
              const FU = null !== uU && void 0 !== uU ? uU : location.href;
              FU !== Za && (Sa.notify({
                type: "url-change",
                from: Za,
                to: FU,
                trigger: UU
              }), Za = FU)
            }
            if (Sa || (Sa = new qF, Za = location.href), !Ma)
              if ("navigation" in window && "NavigateEvent" in window) {
                ka = uU => {
                  try {
                    const FU = null === uU || void 0 === uU ? void 0 : uU.destination;
                    (null === FU || void 0 === FU ? void 0 : FU.sameDocument) && "string" === typeof FU.url && UU("navigate", FU.url)
                  } catch (FU) {}
                }, window.navigation.addEventListener("navigate", ka);
                const uU = window.NavigateEvent;
                uU && uU.prototype && "function" === typeof uU.prototype.intercept && (Ba || (Ba = uU.prototype.intercept), uU.prototype.intercept = function(uU) {
                  try {
                    const uU = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      FU = null === this || void 0 === this ? void 0 : this.destination;
                    uU && FU && !1 === FU.sameDocument && "string" === typeof FU.url && UU("navigate-intercept", FU.url)
                  } catch (FU) {}
                  return Ba.call(this, uU)
                }), Ma = !0
              } else ja || (ja = window.history.pushState), window.history.pushState = function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                const aU = ja.apply(window.history, FU);
                return UU("pushState"), aU
              }, Qa || (Qa = window.history.replaceState), window.history.replaceState = function() {
                for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
                const aU = Qa.apply(window.history, FU);
                return UU("replaceState"), aU
              }, ra = () => UU("popstate"), Ia = () => UU("hashchange"), window.addEventListener("popstate", ra), window.addEventListener("hashchange", Ia), Ma = !0;
            return Sa
          }(),
          tU = (aU = ["pointerdown", "keydown"], ca || (ca = new qF), aU.forEach((UU => {
            if (!za.has(UU)) {
              const uU = () => {
                ca.notify({
                  type: "interaction",
                  name: UU
                })
              };
              window.addEventListener(UU, uU), za.add(UU), Ja.set(UU, uU)
            }
          })), ca);
        var aU;
        const gU = new Ea((new qF).merge(UU, uU, FU), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: UU => function(UU) {
            return UU.type === eF
          }(UU) ? UU.request.requestId : void 0,
          isOperationEnd: UU => function(UU) {
            return UU.type === bF
          }(UU) ? UU.request.requestId : void 0
        });
        gU.filter((UU => "tracking-ended" === UU.message)).subscribe((UU => {
          var uU, FU;
          if ((null === (uU = UU.events) || void 0 === uU ? void 0 : uU.some((UU => "url-change" === UU.type))) && (null === (FU = UU.events) || void 0 === FU ? void 0 : FU.some((UU => "dom-mutation" === UU.type)))) {
            var tU;
            const uU = null === (tU = UU.events) || void 0 === tU ? void 0 : tU.find((UU => "url-change" === UU.type));
            LU.api.pushEvent("faro.navigation", {
              fromUrl: null === uU || void 0 === uU ? void 0 : uU.from,
              toUrl: null === uU || void 0 === uU ? void 0 : uU.to,
              sameDocument: String(!0),
              duration: UU.duration
            })
          }
        })), tU.subscribe((() => {
          gU.startTracking()
        }))
      }
    };

    function Ra() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const uU = [new Pa, new jF, new jt, new tF, new rF, new Xa];
      return !1 !== UU.enablePerformanceInstrumentation && uU.unshift(new Ht), !1 !== UU.enableContentSecurityPolicyInstrumentation && uU.push(new ha), !1 !== UU.captureConsole && uU.push(new SF), uU
    }
    var fa = FU(8343);
    let la, Oa;

    function Ta() {
      const UU = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return la === UU && Oa || (Oa = new fa.UAParser(UU).getResult(), la = UU), Oa
    }
    const Ha = () => {
        const {
          browser: UU,
          os: uU,
          ua: FU
        } = Ta(), {
          name: tU,
          version: aU
        } = UU, {
          name: gU,
          version: pU
        } = uU, nU = navigator.language, NU = FU.includes("Mobi"), dU = function() {
          if (!tU || !aU) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== tU && void 0 !== tU ? tU : QF,
            version: null !== aU && void 0 !== aU ? aU : QF,
            os: `${null!==gU&&void 0!==gU?gU:QF} ${null!==pU&&void 0!==pU?pU:QF}`,
            userAgent: null !== FU && void 0 !== FU ? FU : QF,
            language: null !== nU && void 0 !== nU ? nU : QF,
            mobile: NU,
            brands: null !== dU && void 0 !== dU ? dU : QF,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ma = () => {
        const {
          name: UU,
          version: uU
        } = Ta().os;
        if (!UU && !uU) return {};
        const FU = {};
        return UU && (FU.name = UU), uU && (FU.version = uU), {
          os: FU
        }
      };

    function wa(UU) {
      var uU, FU, tU;
      return {
        id: null !== (uU = null === (FU = LU.config) || void 0 === FU || null === (FU = FU.sessionTracking) || void 0 === FU || null === (tU = FU.generateSessionId) || void 0 === tU ? void 0 : tU.call(FU)) && void 0 !== uU ? uU : bu(),
        attributes: UU
      }
    }
    const Ya = () => ({
      sdk: {
        name: "faro-web",
        version: FF
      }
    });
    var Va = class extends UF {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Da = function(UU) {
      return UU.EXCEPTION = "exception", UU.LOG = "log", UU.MEASUREMENT = "measurement", UU.TRACE = "trace", UU.EVENT = "event", UU
    }({});
    const Ug = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function ug(UU, uU) {
      var FU, tU;
      if (void 0 === uU) return UU;
      if (void 0 === UU) return {
        resourceSpans: uU
      };
      const aU = null === (FU = UU.resourceSpans) || void 0 === FU ? void 0 : FU[0];
      if (void 0 === aU) return UU;
      const gU = (null === aU || void 0 === aU ? void 0 : aU.scopeSpans) || [],
        pU = (null === uU || void 0 === uU || null === (tU = uU[0]) || void 0 === tU ? void 0 : tU.scopeSpans) || [];
      return Vu(Vu({}, UU), {}, {
        resourceSpans: [Vu(Vu({}, aU), {}, {
          scopeSpans: [...gU, ...pU]
        })]
      })
    }

    function Fg(UU) {
      let uU = {
        meta: {}
      };
      return void 0 !== UU[0] && (uU.meta = UU[0].meta), UU.forEach((UU => {
        switch (UU.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const FU = Ug[UU.type],
              tU = uU[FU];
            uU = Vu(Vu({}, uU), {}, {
              [FU]: void 0 === tU ? [UU.payload] : [...tU, UU.payload]
            });
            break
          }
          case "trace":
            uU = Vu(Vu({}, uU), {}, {
              traces: ug(uU.traces, UU.payload.resourceSpans)
            })
        }
      })), uU
    }
    var tg = class extends Va {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-console", this.version = FF
      }
      send(UU) {
        var uU;
        return this.unpatchedConsole[null !== (uU = this.options.level) && void 0 !== uU ? uU : CF.DEBUG]("New event", Fg([UU]))
      }
    };
    const ag = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gg = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      pg = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      ng = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Ng = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      dg = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ag(UU) {
      let {
        weekday: uU,
        day: FU,
        month: tU,
        year: aU,
        hour: gU,
        minute: pU,
        second: nU
      } = UU;
      if (aU < 1900 || FU < 1 || gU > 23 || pU > 59 || nU > 60) return;
      const NU = 60 === nU,
        dU = new Date(0);
      return dU.setUTCFullYear(aU, tU, FU), dU.setUTCHours(gU, pU, NU ? 59 : nU, 0), dU.getUTCDay() === uU && dU.getUTCDate() === FU && dU.getUTCMonth() === tU && dU.getUTCFullYear() === aU && dU.getUTCHours() === gU && dU.getUTCMinutes() === pU && dU.getUTCSeconds() === (NU ? 59 : nU) ? dU.getTime() + (NU ? 1e3 : 0) : void 0
    }
    var og = class {
      constructor(UU) {
        this.options = UU, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var UU = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const uU = this.sequence++;
        let FU = !1;
        return {
          deliver: function() {
            var FU = Ot((function*(FU) {
              const tU = UU.options.getNow();
              let aU, gU = 0;
              for (;;) {
                var pU, nU, NU;
                const dU = UU.options.retry.maxAttempts - gU,
                  AU = yield UU.runAttempt((() => FU(dU, UU.unloading)), gU > 0);
                if (gU += AU.attemptsMade, "success" === AU.kind) return {
                  kind: "success",
                  attempts: gU,
                  elapsedTimeMs: UU.options.getNow() - tU
                };
                if (aU = AU.failure, "terminal" === AU.kind || UU.unloading) return {
                  kind: "terminal",
                  attempts: gU,
                  elapsedTimeMs: UU.options.getNow() - tU,
                  failure: aU
                };
                if (gU >= UU.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: gU,
                  elapsedTimeMs: UU.options.getNow() - tU,
                  failure: aU,
                  reason: "retries-exhausted"
                };
                if (null != AU.retryAfterMs && AU.retryAfterMs > UU.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: gU,
                  elapsedTimeMs: UU.options.getNow() - tU,
                  failure: aU,
                  reason: "retry-after-too-long"
                };
                const oU = Math.min(null !== (pU = AU.retryAfterMs) && void 0 !== pU ? pU : UU.options.retry.initialBackoffMs * Math.pow(UU.options.retry.backoffMultiplier, gU - 1), UU.options.retry.maxBackoffMs);
                if (null === (nU = (NU = UU.options).onRetry) || void 0 === nU || nU.call(NU, oU, gU + 1), yield UU.waitForTurn(uU, oU)) {
                  const uU = UU.options.retry.maxAttempts - gU,
                    aU = yield UU.runAttempt((() => FU(uU, !0)));
                  return gU += aU.attemptsMade, {
                    kind: "success" === aU.kind ? "success" : "terminal",
                    attempts: gU,
                    elapsedTimeMs: UU.options.getNow() - tU,
                    failure: "success" === aU.kind ? void 0 : aU.failure
                  }
                }
              }
            }));
            return function(UU) {
              return FU.apply(this, arguments)
            }
          }(),
          release: () => {
            FU || (FU = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const UU = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const uU of UU) uU.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((FU, tU) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const uU = () => {
                this.inProgress--, this.runNextAttempt()
              };
              UU().then((UU => {
                uU(), FU(UU)
              }), (UU => {
                uU(), tU(UU)
              }))
            },
            isRedelivery: uU
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const UU = this.options.getNow(),
            uU = this.attemptQueue.findIndex((uU => {
              let {
                isRedelivery: FU
              } = uU;
              return this.unloading || !FU || UU >= this.nextSendAt
            }));
          if (uU < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - UU)));
          const [FU] = this.attemptQueue.splice(uU, 1);
          FU.isRedelivery && !this.unloading && (this.nextSendAt = UU + 1), FU.run()
        }
      }
      waitForTurn(UU, uU) {
        const FU = Math.min(uU * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((uU => {
          this.waiting.push({
            sequence: UU,
            readyAt: this.options.getNow() + FU,
            resolve: uU
          }), this.waiting.sort(((UU, uU) => UU.readyAt === uU.readyAt ? UU.sequence - uU.sequence : UU.readyAt - uU.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const UU = this.waiting[0],
          uU = UU.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const uU = this.waiting.indexOf(UU);
          uU >= 0 && this.waiting.splice(uU, 1), UU.resolve(!1), this.scheduleNext()
        }), Math.max(0, uU - this.options.getNow()))
      }
    };

    function Wg(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if ({}.hasOwnProperty.call(UU, tU)) {
            if (uU.includes(tU)) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.includes(FU) || {}.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function Kg(UU) {
      const {
        size: uU,
        concurrency: FU
      } = UU, tU = [];
      let aU = 0;
      const gU = () => {
        if (aU < FU && tU.length) {
          const {
            producer: UU,
            resolve: uU,
            reject: FU
          } = tU.shift();
          aU++, UU().then((UU => {
            aU--, gU(), uU(UU)
          }), (UU => {
            aU--, gU(), FU(UU)
          }))
        }
      };
      return {
        add: UU => {
          if (tU.length + aU >= uU) throw new Error("Task buffer full");
          return new Promise(((uU, FU) => {
            tU.push({
              producer: UU,
              resolve: uU,
              reject: FU
            }), gU()
          }))
        }
      }
    }
    const xg = ["headers"],
      Lg = ["keepalive", "signal"],
      eg = new Set([408, 425, 429, 500, 502, 503, 504]),
      bg = new Set([429, 503]);
    let qg = 0,
      Cg = 0;
    var vg = class extends Error {};
    var ig = class extends Va {
      constructor(UU) {
        var uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU;
        super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = FF, this.pendingCustomSends = 0, this.getNow = null !== (uU = UU.getNow) && void 0 !== uU ? uU : Date.now, this.requestTimeoutMs = null !== (FU = UU.requestTimeoutMs) && void 0 !== FU ? FU : 1e4, this.compressionEnabled = null !== (tU = UU.requestCompression) && void 0 !== tU && tU && "undefined" !== typeof CompressionStream, UU.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new og({
          bufferSize: null !== (aU = UU.bufferSize) && void 0 !== aU ? aU : 30,
          concurrency: null !== (gU = UU.concurrency) && void 0 !== gU ? gU : 5,
          retry: {
            maxAttempts: null !== (pU = null === (nU = UU.retry) || void 0 === nU ? void 0 : nU.maxAttempts) && void 0 !== pU ? pU : 3,
            initialBackoffMs: null !== (NU = null !== (dU = null === (AU = UU.retry) || void 0 === AU ? void 0 : AU.initialBackoffMs) && void 0 !== dU ? dU : UU.defaultRateLimitBackoffMs) && void 0 !== NU ? NU : 1e3,
            maxBackoffMs: null !== (oU = null === (WU = UU.retry) || void 0 === WU ? void 0 : WU.maxBackoffMs) && void 0 !== oU ? oU : 3e4,
            backoffMultiplier: null !== (KU = null === (xU = UU.retry) || void 0 === xU ? void 0 : xU.backoffMultiplier) && void 0 !== KU ? KU : 2
          },
          getNow: this.getNow,
          getRandom: null !== (LU = UU.getRandom) && void 0 !== LU ? LU : Math.random,
          onRetry: (UU, uU) => {
            this.logDebug(`Retrying failed request after ${UU}ms. Attempt ${uU}.`)
          }
        }), this.customPromiseBuffer = Kg({
          size: null !== (eU = UU.bufferSize) && void 0 !== eU ? eU : 30,
          concurrency: null !== (bU = UU.concurrency) && void 0 !== bU ? bU : 5
        }), this.defaultPromiseBuffer = {
          add: UU => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(UU);
            const uU = this.deliveryQueue.reserve();
            if (!uU) throw new Error("Task buffer full");
            return this.runBufferedTask(uU, UU)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (UU => {
          UU.persisted && this.deliveryQueue.resume()
        })))
      }
      send(UU) {
        var uU = this;
        return Ot((function*() {
          const FU = uU.promiseBuffer;
          if (FU !== uU.defaultPromiseBuffer || FU.add !== uU.defaultBufferAdd) {
            uU.pendingCustomSends++;
            try {
              yield FU.add((() => uU.deliver(UU)))
            } catch (tU) {
              uU.logError("Permanent delivery failure", {
                error: tU,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              uU.pendingCustomSends--
            }
          } else yield uU.deliver(UU)
        }))()
      }
      runBufferedTask(UU, uU) {
        return Ot((function*() {
          let FU;
          try {
            return yield UU.deliver(Ot((function*() {
              return FU = yield uU(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), FU
          } finally {
            UU.release()
          }
        }))()
      }
      deliver(UU) {
        var uU = this;
        return Ot((function*() {
          const FU = uU.deliveryQueue.reserve();
          if (FU) try {
            const tU = yield uU.prepareRequest(UU), aU = yield FU.deliver(((UU, FU) => uU.performAttempt(tU, UU, FU)));
            "terminal" === aU.kind && uU.logError("retries-exhausted" === aU.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Au(Au({}, aU.failure), {}, {
              reason: aU.reason,
              attempts: aU.attempts,
              elapsedTimeMs: aU.elapsedTimeMs
            }))
          } catch (tU) {
            uU.logError("Permanent delivery failure", {
              error: tU,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            FU.release()
          } else uU.logError("Permanent delivery failure", {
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
        var uU = this;
        return Ot((function*() {
          var FU, tU;
          const aU = Fg(UU),
            gU = null === (FU = aU.meta.session) || void 0 === FU ? void 0 : FU.id,
            pU = JSON.stringify(aU),
            nU = null !== (tU = uU.options.requestOptions) && void 0 !== tU ? tU : {},
            {
              headers: NU = {}
            } = nU,
            dU = Wg(nU, xg),
            {
              keepalive: AU,
              signal: oU
            } = dU,
            WU = Wg(dU, Lg),
            KU = {};
          for (const [UU, uU] of Object.entries(NU)) KU[UU] = "function" === typeof uU ? yield uU(): uU;
          let xU = pU,
            LU = function(UU) {
              return "undefined" === typeof TextEncoder ? UU.length : (new TextEncoder).encode(UU).byteLength
            }(pU);
          const eU = {};
          return uU.compressionEnabled && (xU = yield uU.compress(pU), LU = xU.size, eU["Content-Encoding"] = "gzip"), {
            bodySize: LU,
            sessionId: gU,
            requestInit: Au({
              method: "POST",
              headers: Au(Au(Au(Au(Au({
                "Content-Type": "application/json"
              }, eU), KU), uU.options.apiKey ? {
                "x-api-key": uU.options.apiKey
              } : {}), gU ? {
                "x-faro-session-id": gU
              } : {}), {}, {
                "Idempotency-Key": bu(20)
              }),
              body: xU
            }, WU)
          }
        }))()
      }
      performAttempt(UU, uU, FU) {
        var tU = this;
        return Ot((function*() {
          var aU;
          const gU = null === (aU = tU.options.requestOptions) || void 0 === aU ? void 0 : aU.signal;
          if (null === gU || void 0 === gU ? void 0 : gU.aborted) return {
            kind: "terminal",
            failure: {
              error: gU.reason
            },
            attemptsMade: 0
          };
          let pU = 0;
          try {
            var nU;
            const aU = yield tU.fetchWithKeepaliveFallback(UU.requestInit, UU.bodySize, !!FU || (null === (nU = tU.options.requestOptions) || void 0 === nU ? void 0 : nU.keepalive), uU, (() => pU++));
            if (tU.handleResponse(aU, UU.sessionId), aU.status >= 200 && aU.status < 300) return {
              kind: "success",
              attemptsMade: pU
            };
            const gU = {
              status: aU.status
            };
            return !eg.has(aU.status) || FU ? {
              kind: "terminal",
              failure: gU,
              attemptsMade: pU
            } : {
              kind: "retry",
              failure: gU,
              attemptsMade: pU,
              retryAfterMs: bg.has(aU.status) ? tU.getRetryAfterDelayMs(aU) : void 0
            }
          } catch (NU) {
            const UU = {
              error: NU
            };
            return (null === gU || void 0 === gU ? void 0 : gU.aborted) || !tU.isFetchNetworkError(NU) || FU ? {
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
      fetchWithKeepaliveFallback(UU, uU, FU, tU, aU) {
        var gU = this;
        return Ot((function*() {
          const pU = gU.getNow(),
            nU = gU.reserveKeepalive(uU, FU);
          try {
            return yield gU.fetchWithTimeout(Au(Au({}, UU), {}, {
              keepalive: nU.keepalive
            }), gU.requestTimeoutMs, aU)
          } catch (dU) {
            var NU;
            if (nU.keepalive && tU > 1 && gU.isFetchNetworkError(dU) && !(dU instanceof vg) && !(null === (NU = gU.options.requestOptions) || void 0 === NU || null === (NU = NU.signal) || void 0 === NU ? void 0 : NU.aborted)) {
              gU.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const uU = gU.requestTimeoutMs - (gU.getNow() - pU);
              return gU.fetchWithTimeout(Au(Au({}, UU), {}, {
                keepalive: !1
              }), uU, aU)
            }
            throw dU
          } finally {
            nU.release()
          }
        }))()
      }
      fetchWithTimeout(UU, uU, FU) {
        var tU = this;
        return Ot((function*() {
          var aU;
          const gU = null === (aU = tU.options.requestOptions) || void 0 === aU ? void 0 : aU.signal;
          if (tU.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return FU(), fetch(tU.options.url, Au(Au({}, UU), {}, {
            signal: gU
          }));
          if (uU <= 0) throw new vg("Request timed out");
          const pU = new AbortController,
            nU = () => pU.abort(null === gU || void 0 === gU ? void 0 : gU.reason);
          null === gU || void 0 === gU || gU.addEventListener("abort", nU, {
            once: !0
          });
          let NU = !1;
          const dU = setTimeout((() => {
            NU = !0, pU.abort()
          }), uU);
          try {
            return FU(), yield fetch(tU.options.url, Au(Au({}, UU), {}, {
              signal: pU.signal
            }))
          } catch (AU) {
            if (NU && !(null === gU || void 0 === gU ? void 0 : gU.aborted)) throw new vg("Request timed out");
            throw AU
          } finally {
            clearTimeout(dU), null === gU || void 0 === gU || gU.removeEventListener("abort", nU)
          }
        }))()
      }
      getRetryAfterDelayMs(UU) {
        const uU = UU.headers.get("Retry-After");
        if (!uU) return;
        if (/^\d+$/.test(uU)) {
          const UU = 1e3 * Number(uU);
          return Number.isFinite(UU) ? UU : Number.POSITIVE_INFINITY
        }
        const FU = this.getNow(),
          tU = function(UU, uU) {
            const FU = ag.exec(UU);
            if (FU) {
              const [, UU, uU, tU, aU, gU, pU, nU] = FU;
              return Ag({
                weekday: ng.indexOf(UU),
                day: Number(uU),
                month: dg.indexOf(tU),
                year: Number(aU),
                hour: Number(gU),
                minute: Number(pU),
                second: Number(nU)
              })
            }
            const tU = gg.exec(UU);
            if (tU) {
              const [, UU, FU, pU, nU, NU, dU, AU] = tU, oU = new Date(uU);
              if (Number.isNaN(oU.getTime())) return;
              const WU = oU.getUTCFullYear();
              let KU = 100 * Math.floor(WU / 100) + Number(nU);
              KU < WU && (KU += 100);
              const xU = dg.indexOf(pU),
                LU = {
                  month: xU,
                  day: Number(FU),
                  hour: Number(NU),
                  minute: Number(dU),
                  second: Number(AU),
                  millisecond: 0
                },
                eU = {
                  month: oU.getUTCMonth(),
                  day: oU.getUTCDate(),
                  hour: oU.getUTCHours(),
                  minute: oU.getUTCMinutes(),
                  second: oU.getUTCSeconds(),
                  millisecond: oU.getUTCMilliseconds()
                };
              return (KU > WU + 50 || KU === WU + 50 && (gU = eU, ((aU = LU).month - gU.month || aU.day - gU.day || aU.hour - gU.hour || aU.minute - gU.minute || aU.second - gU.second || aU.millisecond - gU.millisecond) > 0)) && (KU -= 100), Ag({
                weekday: Ng.indexOf(UU),
                day: Number(FU),
                month: xU,
                year: KU,
                hour: Number(NU),
                minute: Number(dU),
                second: Number(AU)
              })
            }
            var aU, gU;
            const pU = pg.exec(UU);
            if (!pU) return;
            const [, nU, NU, dU, AU, oU, WU, KU, xU] = pU;
            return Ag({
              weekday: ng.indexOf(nU),
              day: Number(null !== dU && void 0 !== dU ? dU : AU),
              month: dg.indexOf(NU),
              year: Number(xU),
              hour: Number(oU),
              minute: Number(WU),
              second: Number(KU)
            })
          }(uU, FU);
        return null == tU ? void 0 : Math.max(0, tU - FU)
      }
      reserveKeepalive(UU, uU) {
        if (!1 === uU || UU > 6e4 || qg + UU > 6e4 || Cg >= 9) return {
          keepalive: !1,
          release: fu
        };
        qg += UU, Cg++;
        let FU = !1;
        return {
          keepalive: !0,
          release: () => {
            FU || (FU = !0, qg -= UU, Cg--)
          }
        }
      }
      handleResponse(UU, uU) {
        202 === UU.status && "invalid" === UU.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), uU), UU.text().catch(fu)
      }
      isFetchNetworkError(UU) {
        return UU instanceof TypeError || UU instanceof vg || UU instanceof DOMException && "AbortError" === UU.name
      }
      compress(UU) {
        return Ot((function*() {
          const uU = [],
            FU = new ReadableStream({
              start(uU) {
                uU.enqueue((new TextEncoder).encode(UU)), uU.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: UU,
              value: tU
            } = yield FU.read();
            if (UU) return new Blob(uU);
            uU.push(tU)
          }
        }))()
      }
      extendFaroSession(UU, uU, FU) {
        var tU, aU;
        const gU = UU.sessionTracking;
        if (!(null === gU || void 0 === gU ? void 0 : gU.enabled)) return void uU("Session expired.");
        const {
          fetchUserSession: pU,
          storeUserSession: nU
        } = Ru(gU), NU = null === (tU = this.metas.value.session) || void 0 === tU ? void 0 : tU.id, dU = null === (aU = pU()) || void 0 === aU ? void 0 : aU.sessionId;
        FU && FU === NU && FU === dU ? (zu({
          fetchUserSession: pU,
          storeUserSession: nU
        })({
          forceSessionExtend: !0
        }), uU("Session expired; created new session.")) : uU("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const sg = () => {
      const UU = window.k6;
      return {
        k6: Au({
          isK6Browser: !0
        }, (null === UU || void 0 === UU ? void 0 : UU.testRunId) && {
          testRunId: null === UU || void 0 === UU ? void 0 : UU.testRunId
        })
      }
    };
    let Gg, Pg;

    function hg() {
      let {
        generatePageId: UU,
        initialPageMeta: uU
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const FU = location.href;
        return cU(UU) && Gg !== FU && (Gg = FU, Pg = UU(location)), {
          page: Au(Au({
            url: FU
          }, Pg ? {
            id: Pg
          } : {}), uU)
        }
      }
    }

    function Eg() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Du,
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FU = Ou;
      return uU > 0 && (FU.error = uU >= 1 ? function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        UU.error(`${FU.prefix}\n`, ...tU)
      } : fu, FU.warn = uU >= 2 ? function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        UU.warn(`${FU.prefix}\n`, ...tU)
      } : fu, FU.info = uU >= 3 ? function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        UU.info(`${FU.prefix}\n`, ...tU)
      } : fu, FU.debug = uU >= 4 ? function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        UU.debug(`${FU.prefix}\n`, ...tU)
      } : fu), FU
    }
    const yg = "faro",
      cg = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      zg = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Jg(UU) {
      var uU, FU, aU, gU, pU, nU;
      const NU = [],
        AU = Eg(UU.unpatchedConsole, UU.internalLoggerLevel);
      UU.transports ? ((UU.url || UU.apiKey) && AU.error('if "transports" is defined, "url" and "apiKey" should not be defined'), NU.push(...UU.transports)) : UU.url ? NU.push(new ig({
        url: UU.url,
        apiKey: UU.apiKey,
        requestCompression: UU.requestCompression
      })) : AU.error('either "url" or "transports" must be defined');
      const {
        dedupe: oU = !0,
        eventDomain: WU = tU,
        globalObjectKey: KU = yg,
        instrumentations: xU = Ra(),
        internalLoggerLevel: LU = Tu,
        isolate: eU = !1,
        logArgsSerializer: bU = JF,
        metas: qU = Zg(UU),
        paused: CU = !1,
        preventGlobalExposure: vU = !1,
        unpatchedConsole: iU = Du,
        url: sU,
        experimental: GU
      } = UU, PU = Wg(UU, zg), hU = null !== (uU = null === GU || void 0 === GU ? void 0 : GU.trackNavigation) && void 0 !== uU && uU, EU = {
        dataAttributeName: Vt(null !== (FU = null === (aU = UU.userActionsInstrumentation) || void 0 === aU ? void 0 : aU.dataAttributeName) && void 0 !== FU ? FU : mt),
        excludeItem: null === (gU = UU.userActionsInstrumentation) || void 0 === gU ? void 0 : gU.excludeItem,
        initialActivityTimeout: Dt(null === (pU = UU.userActionsInstrumentation) || void 0 === pU ? void 0 : pU.initialActivityTimeout, 100, (UU => AU.warn(UU)))
      };
      return Au(Au({}, PU), {}, {
        batching: Au(Au({}, cg), UU.batching),
        dedupe: oU,
        globalObjectKey: KU,
        instrumentations: Sg(xU, UU),
        internalLoggerLevel: LU,
        isolate: eU,
        logArgsSerializer: bU,
        metas: qU,
        parseStacktrace: LF,
        paused: CU,
        preventGlobalExposure: vU,
        transports: NU,
        unpatchedConsole: iU,
        eventDomain: WU,
        ignoreUrls: [...null !== (nU = UU.ignoreUrls) && void 0 !== nU ? nU : [], ...sU ? [sU] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Au(Au(Au({}, dU), UU.sessionTracking), jg({
          trackGeolocation: UU.trackGeolocation,
          sessionTracking: UU.sessionTracking
        })),
        userActionsInstrumentation: EU,
        experimental: {
          trackNavigation: hU
        }
      })
    }

    function Sg(UU, uU) {
      let {
        experimental: FU
      } = uU;
      var tU;
      const aU = null !== (tU = null === FU || void 0 === FU ? void 0 : FU.trackNavigation) && void 0 !== tU && tU;
      return UU.filter((UU => !("@grafana/faro-web-sdk:instrumentation-navigation" === UU.name && !aU)))
    }

    function Zg(UU) {
      var uU, FU, tU;
      const {
        page: aU,
        generatePageId: gU
      } = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.pageTracking) && void 0 !== uU ? uU : {}, pU = [Ha, ma, hg({
        generatePageId: gU,
        initialPageMeta: aU
      }), ...null !== (FU = UU.metas) && void 0 !== FU ? FU : [], Ya];
      return yU(null === (tU = window) || void 0 === tU ? void 0 : tU.k6) ? [...pU, sg] : pU
    }

    function jg(UU) {
      let {
        trackGeolocation: uU,
        sessionTracking: FU
      } = UU;
      var tU;
      const aU = {};
      return hU(uU) && (aU.geoLocationTrackingEnabled = uU), TU(aU) ? {} : {
        session: Au(Au({}, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.session) && void 0 !== tU ? tU : {}), {}, {
          overrides: aU
        })
      }
    }
    const Qg = new WeakSet;

    function rg(UU) {
      return Qg.add(UU), UU
    }

    function Ig(UU, uU) {
      if (UU.capture) return rg(UU.capture(uU));
      const FU = rg(UU.value);
      return null === uU || void 0 === uU || uU(), FU
    }

    function kg(UU) {
      const uU = `__faroBundleId_${UU}`,
        FU = null === AU || void 0 === AU ? void 0 : AU[uU];
      if ("string" === typeof FU && "" !== FU) return FU;
      const tU = "undefined" !== typeof window ? window[uU] : void 0;
      return "string" === typeof tU && "" !== tU ? tU : void 0
    }

    function Bg(UU) {
      var uU, FU;
      const tU = UU.config.app.name,
        aU = tU ? function(UU) {
          return null === AU || void 0 === AU ? void 0 : AU[`__faroGitHash_${UU}`]
        }(tU) : void 0,
        gU = {
          sdk: {
            version: FF,
            name: "faro"
          },
          app: Vu({
            bundleId: tU && kg(tU)
          }, void 0 !== aU ? {
            gitHash: aU
          } : {})
        },
        pU = null === (uU = UU.config.sessionTracking) || void 0 === uU ? void 0 : uU.session;
      pU && UU.api.setSession(pU), UU.config.app && (gU.app = Vu(Vu({}, UU.config.app), gU.app)), UU.config.user && (gU.user = UU.config.user), UU.config.view && (gU.view = UU.config.view), UU.metas.add(gU, ...null !== (FU = UU.config.metas) && void 0 !== FU ? FU : [])
    }
    var Mg = class {
      constructor(UU, uU) {
        var FU, tU;
        this.signalBuffer = [], this.itemLimit = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.itemLimit) && void 0 !== FU ? FU : 50, this.sendTimeout = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.sendTimeout) && void 0 !== tU ? tU : 250, this.paused = (null === uU || void 0 === uU ? void 0 : uU.paused) || !1, this.sendFn = UU, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const uU = new Map;
        return UU.forEach((UU => {
          const FU = JSON.stringify(UU.meta);
          let tU = uU.get(FU);
          tU = void 0 === tU ? [UU] : [...tU, UU], uU.set(FU, tU)
        })), Array.from(uU.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const UU = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(UU).forEach(this.sendFn)
        } catch (uU) {
          throw this.signalBuffer = [...UU, ...this.signalBuffer], this.trimBufferToLimit(), uU
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Xg(UU, uU, FU, tU) {
      var aU;
      uU.debug("Initializing transports");
      const gU = [];
      let pU = [];
      const nU = UU => {
        let uU = UU;
        for (const tU of pU) {
          const UU = uU.map(tU).filter(Boolean);
          if (0 === UU.length) return [];
          uU = Rg(UU, FU)
        }
        return uU
      };
      let NU;
      (null === (aU = FU.batching) || void 0 === aU ? void 0 : aU.enabled) && (NU = new Mg((UU => {
        const FU = nU(UU);
        if (0 !== FU.length)
          for (const tU of gU) uU.debug(`Transporting item using ${tU.name}\n`, FU), tU.isBatched() && tU.send(FU)
      }), {
        sendTimeout: FU.batching.sendTimeout,
        itemLimit: FU.batching.itemLimit,
        paused: FU.paused
      }));
      return {
        add: function() {
          uU.debug("Adding transports");
          for (var aU = arguments.length, pU = new Array(aU), nU = 0; nU < aU; nU++) pU[nU] = arguments[nU];
          pU.forEach((aU => {
            uU.debug(`Adding "${aU.name}" transport`), gU.some((UU => UU === aU)) ? uU.warn(`Transport ${aU.name} is already added`) : (aU.unpatchedConsole = UU, aU.internalLogger = uU, aU.config = FU, aU.metas = tU, gU.push(aU))
          }))
        },
        addBeforeSendHooks: function() {
          uU.debug("Adding beforeSendHooks\n", pU);
          for (var UU = arguments.length, FU = new Array(UU), tU = 0; tU < UU; tU++) FU[tU] = arguments[tU];
          FU.forEach((UU => {
            UU && pU.push(UU)
          }))
        },
        getBeforeSendHooks: () => [...pU],
        execute: UU => {
          var aU;
          if (!FU.paused && Mu(tU).shouldCapture()) {
            if (oU = UU.meta, !Qg.has(oU)) {
              var pU, dU, AU;
              const uU = null === (pU = tU.value.session) || void 0 === pU ? void 0 : pU.id,
                aU = Ig(tU);
              if (FU.paused) return;
              const gU = Vu({}, UU.meta);
              (null === (dU = gU.session) || void 0 === dU ? void 0 : dU.id) === uU && (null === (AU = aU.session) || void 0 === AU ? void 0 : AU.id) !== uU && (void 0 === aU.session ? delete gU.session : gU.session = aU.session), UU = Vu(Vu({}, UU), {}, {
                meta: rg(gU)
              })
            }
            var oU;
            (null === (aU = FU.batching) || void 0 === aU ? void 0 : aU.enabled) && (null === NU || void 0 === NU || NU.addItem(UU)), (UU => {
              var tU;
              if ((null === (tU = FU.batching) || void 0 === tU ? void 0 : tU.enabled) && gU.every((UU => UU.isBatched()))) return;
              const [aU] = nU([UU]);
              if (void 0 !== aU)
                for (const nU of gU) {
                  var pU;
                  uU.debug(`Transporting item using ${nU.name}\n`, aU), nU.isBatched() ? (null === (pU = FU.batching) || void 0 === pU ? void 0 : pU.enabled) || nU.send([aU]) : nU.send(aU)
                }
            })(UU)
          }
        },
        isPaused: () => FU.paused,
        pause: () => {
          uU.debug("Pausing transports"), null === NU || void 0 === NU || NU.pause(), FU.paused = !0
        },
        remove: function() {
          uU.debug("Removing transports");
          for (var UU = arguments.length, FU = new Array(UU), tU = 0; tU < UU; tU++) FU[tU] = arguments[tU];
          FU.forEach((UU => {
            uU.debug(`Removing "${UU.name}" transport`);
            const FU = gU.indexOf(UU); - 1 !== FU ? gU.splice(FU, 1) : uU.warn(`Transport "${UU.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var UU = arguments.length, FU = new Array(UU), tU = 0; tU < UU; tU++) FU[tU] = arguments[tU];
          uU.debug("Removing beforeSendHooks"), pU = pU.filter((UU => !FU.includes(UU)))
        },
        get transports() {
          return [...gU]
        },
        unpause: () => {
          uU.debug("Unpausing transports"), null === NU || void 0 === NU || NU.start(), FU.paused = !1
        }
      }
    }

    function Rg(UU, uU) {
      if (uU.preserveOriginalError)
        for (const FU of UU) "exception" === FU.type && delete FU.payload.originalError;
      return UU
    }
    let fg = Du;

    function lg(UU) {
      var uU;
      return fg = null !== (uU = UU.unpatchedConsole) && void 0 !== uU ? uU : fg, fg
    }
    let Og, Tg = Ou;

    function Hg(UU, uU) {
      return Tg = Eg(UU, uU.internalLoggerLevel), Tg
    }

    function mg(UU) {
      let {
        internalLogger: uU,
        config: FU,
        metas: tU,
        transports: aU,
        tracesApi: gU,
        userActionsApi: pU
      } = UU;
      var nU;
      uU.debug("Initializing exceptions API");
      let NU = null;
      Og = null !== (nU = FU.parseStacktrace) && void 0 !== nU ? nU : Og;
      const dU = UU => {
          uU.debug("Changing stacktrace parser"), Og = null !== UU && void 0 !== UU ? UU : Og
        },
        {
          ignoreErrors: AU = [],
          preserveOriginalError: oU
        } = FU;
      return dU(FU.parseStacktrace), {
        changeStacktraceParser: dU,
        getStacktraceParser: () => Og,
        pushError: function(UU) {
          let {
            skipDedupe: nU,
            stackFrames: dU,
            type: WU,
            context: KU,
            spanContext: xU,
            timestampOverwriteMs: LU,
            originalError: eU,
            fingerprint: bU,
            fatal: qU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(UU, uU) {
              const {
                message: FU,
                name: tU,
                stack: aU
              } = uU;
              return gU = UU, pU = FU + " " + tU + " " + aU, gU.some((UU => sU(UU) ? pU.includes(UU) : !!pU.match(UU)));
              var gU, pU
            }(AU, null !== eU && void 0 !== eU ? eU : UU)) try {
            var CU, vU;
            if (!Mu(tU).shouldCapture()) return;
            const AU = ru(Vu(Vu({}, function(UU) {
                let uU = UU.cause;
                IU(uU) ? uU = UU.cause.toString() : null !== uU && (yU(UU.cause) || zU(UU.cause)) ? uU = Qu(UU.cause) : null != uU && (uU = UU.cause.toString());
                return null == uU ? {} : {
                  cause: uU
                }
              }(null !== eU && void 0 !== eU ? eU : UU)), null !== KU && void 0 !== KU ? KU : {})),
              sU = Vu(Vu(Vu(Vu({
                type: WU || UU.name || "Error",
                value: UU.message,
                timestamp: LU ? Lu(LU) : xu(),
                trace: xU ? {
                  trace_id: xU.traceId,
                  span_id: xU.spanId
                } : gU.getTraceContext()
              }, TU(AU) ? {} : {
                context: AU
              }), oU ? {
                originalError: eU
              } : {}), bU ? {
                fingerprint: bU
              } : {}), void 0 !== qU ? {
                fatal: qU
              } : {});
            dU = null !== (CU = dU) && void 0 !== CU ? CU : UU.stack ? null === Og || void 0 === Og ? void 0 : Og(UU).frames : void 0, (null === dU || void 0 === dU ? void 0 : dU.length) && (sU.stacktrace = {
              frames: dU
            });
            const GU = {
              type: sU.type,
              value: sU.value,
              stacktrace: sU.stacktrace,
              context: sU.context,
              fingerprint: sU.fingerprint,
              fatal: null !== (vU = sU.fatal) && void 0 !== vU && vU
            };
            if (!nU && FU.dedupe && !iU(NU) && qu(GU, NU)) return void uU.debug("Skipping error push because it is the same as the last one\n", sU);
            const PU = NU,
              hU = Ig(tU);
            if (NU !== PU && !nU && FU.dedupe && qu(GU, NU)) return;
            NU = GU;
            const EU = {
              meta: hU,
              payload: sU,
              type: "exception"
            };
            uU.debug("Pushing exception\n", EU), Ga(pU.getActiveUserAction(), EU) || aU.execute(EU)
          } catch (GU) {
            uU.error("Error pushing event", GU)
          }
        }
      }
    }

    function wg(UU, uU, FU, tU, aU) {
      uU.debug("Initializing API");
      let gU = null;
      const pU = function(UU) {
          let {
            transports: uU,
            internalLogger: FU,
            config: tU,
            pushEvent: aU
          } = UU;
          var gU;
          const pU = null === (gU = tU.userActionsInstrumentation) || void 0 === gU ? void 0 : gU.excludeItem;
          let nU;
          const NU = () => nU;
          return {
            startUserAction: (UU, tU, gU) => {
              if (void 0 === NU()) {
                const FU = new ia({
                  name: UU,
                  transports: uU,
                  attributes: tU,
                  trigger: (null === gU || void 0 === gU ? void 0 : gU.triggerName) || "faroApiCall",
                  importance: (null === gU || void 0 === gU ? void 0 : gU.importance) || Ca.Normal,
                  trackUserActionsExcludeItem: pU,
                  pushEvent: aU
                });
                return FU.filter((UU => [3, 2].includes(UU))).first().subscribe((() => {
                  nU = void 0
                })), sa.notify({
                  type: qa,
                  userAction: FU,
                  initialActivityTimeout: null === gU || void 0 === gU ? void 0 : gU.initialActivityTimeout
                }), nU = FU, nU
              }
              FU.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: NU
          }
        }({
          transports: aU,
          config: FU,
          internalLogger: uU,
          pushEvent: (UU, FU, tU, aU) => {
            gU ? gU(UU, FU, tU, aU) : uU.warn("pushEventImpl is not initialized. Event dropped:", {
              name: UU,
              attributes: FU,
              domain: tU,
              options: aU
            })
          }
        }),
        nU = function(UU, uU, FU, tU, aU) {
          let gU;
          return uU.debug("Initializing traces API"), {
            getOTEL: () => gU,
            getTraceContext: () => {
              const UU = null === gU || void 0 === gU ? void 0 : gU.trace.getSpanContext(gU.context.active());
              return UU ? {
                trace_id: UU.traceId,
                span_id: UU.spanId
              } : void 0
            },
            initOTEL: (UU, FU) => {
              uU.debug("Initializing OpenTelemetry"), gU = {
                trace: UU,
                context: FU
              }
            },
            isOTELInitialized: () => !!gU,
            pushTraces: UU => {
              try {
                if (!Mu(tU).shouldCapture()) return;
                const FU = {
                  type: "trace",
                  payload: UU,
                  meta: Ig(tU)
                };
                uU.debug("Pushing trace\n", FU), aU.execute(FU)
              } catch (FU) {
                uU.error("Error pushing trace\n", FU)
              }
            }
          }
        }(0, uU, 0, tU, aU),
        NU = {
          unpatchedConsole: UU,
          internalLogger: uU,
          userActionsApi: pU,
          config: FU,
          metas: tU,
          transports: aU,
          tracesApi: nU
        },
        dU = function(UU) {
          let {
            internalLogger: uU,
            config: FU,
            metas: tU,
            transports: aU,
            tracesApi: gU,
            userActionsApi: pU
          } = UU, nU = null;
          return {
            pushEvent: function(UU, NU, dU) {
              let {
                skipDedupe: AU,
                spanContext: oU,
                timestampOverwriteMs: WU,
                customPayloadTransformer: KU = UU => UU
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Mu(tU).shouldCapture()) return;
                const xU = ru(NU),
                  LU = KU({
                    name: UU,
                    domain: null !== dU && void 0 !== dU ? dU : FU.eventDomain,
                    attributes: TU(xU) ? void 0 : xU,
                    timestamp: WU ? Lu(WU) : xu(),
                    trace: oU ? {
                      trace_id: oU.traceId,
                      span_id: oU.spanId
                    } : gU.getTraceContext()
                  }),
                  eU = {
                    name: LU.name,
                    attributes: LU.attributes,
                    domain: LU.domain
                  };
                if (!AU && FU.dedupe && !iU(nU) && qu(eU, nU)) return void uU.debug("Skipping event push because it is the same as the last one\n", LU);
                const bU = nU,
                  qU = Ig(tU);
                if (nU !== bU && !AU && FU.dedupe && qu(eU, nU)) return;
                nU = eU;
                const CU = {
                  meta: qU,
                  payload: LU,
                  type: "event"
                };
                uU.debug("Pushing event\n", CU), Ga(pU.getActiveUserAction(), CU) || aU.execute(CU)
              } catch (xU) {
                uU.error("Error pushing event", xU)
              }
            }
          }
        }(NU);
      return gU = dU.pushEvent, Vu(Vu(Vu(Vu(Vu(Vu(Vu({}, nU), mg(NU)), function(UU) {
        let uU, FU, tU, aU, {
          internalLogger: gU,
          metas: pU
        } = UU;
        gU.debug("Initializing meta API");
        const nU = UU => {
            FU && pU.remove(FU), FU = {
              user: UU
            }, pU.add(FU)
          },
          NU = (UU, FU) => {
            var tU;
            const aU = null === FU || void 0 === FU ? void 0 : FU.overrides,
              gU = aU ? {
                overrides: Vu(Vu({}, null === uU || void 0 === uU || null === (tU = uU.session) || void 0 === tU ? void 0 : tU.overrides), aU)
              } : {};
            uU && pU.remove(uU), uU = {
              session: Vu(Vu({}, TU(UU) ? void 0 : UU), gU)
            }, pU.add(uU)
          },
          dU = (UU, uU) => {
            Mu(pU).notifySessionUpdate({
              type: "replace",
              session: UU,
              overrides: null === uU || void 0 === uU ? void 0 : uU.overrides
            }), NU(UU, uU)
          },
          AU = () => pU.value.session,
          oU = () => pU.value.page;
        return {
          setUser: nU,
          resetUser: nU,
          setSession: dU,
          resetSession: dU,
          getSession: AU,
          setView: (UU, uU) => {
            var FU;
            if ((null === uU || void 0 === uU ? void 0 : uU.overrides) && (Mu(pU).notifySessionUpdate({
                type: "overrides",
                overrides: uU.overrides
              }), NU(AU(), {
                overrides: uU.overrides
              })), (null === tU || void 0 === tU || null === (FU = tU.view) || void 0 === FU ? void 0 : FU.name) === (null === UU || void 0 === UU ? void 0 : UU.name)) return;
            const aU = tU;
            tU = {
              view: UU
            }, pU.add(tU), aU && pU.remove(aU)
          },
          getView: () => pU.value.view,
          setPage: UU => {
            var uU;
            const FU = sU(UU) ? Vu(Vu({}, null !== (uU = null === aU || void 0 === aU ? void 0 : aU.page) && void 0 !== uU ? uU : oU()), {}, {
              id: UU
            }) : UU;
            aU && pU.remove(aU), aU = {
              page: FU
            }, pU.add(aU)
          },
          getPage: oU
        }
      }(NU)), function(UU) {
        let {
          internalLogger: uU,
          config: FU,
          metas: tU,
          transports: aU,
          tracesApi: gU,
          userActionsApi: pU
        } = UU;
        var nU;
        uU.debug("Initializing logs API");
        let NU = null;
        const dU = null !== (nU = FU.logArgsSerializer) && void 0 !== nU ? nU : JF;
        return {
          pushLog: function(UU) {
            let {
              context: nU,
              level: AU,
              skipDedupe: oU,
              spanContext: WU,
              timestampOverwriteMs: KU
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Mu(tU).shouldCapture()) return;
              const xU = ru(nU),
                LU = {
                  message: dU(UU),
                  level: null !== AU && void 0 !== AU ? AU : "log",
                  context: TU(xU) ? void 0 : xU,
                  timestamp: KU ? Lu(KU) : xu(),
                  trace: WU ? {
                    trace_id: WU.traceId,
                    span_id: WU.spanId
                  } : gU.getTraceContext()
                },
                eU = {
                  message: LU.message,
                  level: LU.level,
                  context: LU.context
                };
              if (!oU && FU.dedupe && !iU(NU) && qu(eU, NU)) return void uU.debug("Skipping log push because it is the same as the last one\n", LU);
              const bU = NU,
                qU = Ig(tU);
              if (NU !== bU && !oU && FU.dedupe && qu(eU, NU)) return;
              NU = eU;
              const CU = {
                type: "log",
                payload: LU,
                meta: qU
              };
              uU.debug("Pushing log\n", CU), Ga(pU.getActiveUserAction(), CU) || aU.execute(CU)
            } catch (xU) {
              uU.error("Error pushing log\n", xU)
            }
          }
        }
      }(NU)), function(UU) {
        let {
          internalLogger: uU,
          config: FU,
          metas: tU,
          transports: aU,
          tracesApi: gU,
          userActionsApi: pU
        } = UU;
        uU.debug("Initializing measurements API");
        let nU = null;
        return {
          pushMeasurement: function(UU) {
            let {
              skipDedupe: NU,
              context: dU,
              spanContext: AU,
              timestampOverwriteMs: oU
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Mu(tU).shouldCapture()) return;
              const WU = ru(dU),
                KU = Vu(Vu({}, UU), {}, {
                  trace: AU ? {
                    trace_id: AU.traceId,
                    span_id: AU.spanId
                  } : gU.getTraceContext(),
                  timestamp: oU ? Lu(oU) : xu(),
                  context: TU(WU) ? void 0 : WU
                }),
                xU = {
                  type: KU.type,
                  values: KU.values,
                  context: KU.context
                };
              if (!NU && FU.dedupe && !iU(nU) && qu(xU, nU)) return void uU.debug("Skipping measurement push because it is the same as the last one\n", KU);
              const LU = nU,
                eU = Ig(tU);
              if (nU !== LU && !NU && FU.dedupe && qu(xU, nU)) return;
              nU = xU;
              const bU = {
                type: "measurement",
                payload: KU,
                meta: eU
              };
              uU.debug("Pushing measurement\n", bU), Ga(pU.getActiveUserAction(), bU) || aU.execute(bU)
            } catch (WU) {
              uU.error("Error pushing measurement\n", WU)
            }
          }
        }
      }(NU)), dU), pU)
    }

    function Yg(UU) {
      const uU = lg(UU),
        FU = Hg(uU, UU);
      if (xU() && !UU.isolate) return void FU.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      FU.debug("Initializing");
      const tU = function(UU, uU) {
          let FU, tU = [],
            aU = [],
            gU = [],
            pU = 0,
            nU = 0;
          const NU = () => tU.reduce(((UU, uU) => Object.assign(UU, cU(uU) ? uU() : uU)), {}),
            dU = () => {
              if (aU.length) {
                const UU = NU();
                aU.forEach((uU => uU(UU)))
              }
            };
          return {
            add: function() {
              for (var UU = arguments.length, FU = new Array(UU), aU = 0; aU < UU; aU++) FU[aU] = arguments[aU];
              uU.debug("Adding metas\n", FU), tU.push(...FU), dU()
            },
            remove: function() {
              for (var UU = arguments.length, FU = new Array(UU), aU = 0; aU < UU; aU++) FU[aU] = arguments[aU];
              uU.debug("Removing metas\n", FU), tU = tU.filter((UU => !FU.includes(UU))), dU()
            },
            addListener: UU => {
              uU.debug("Adding metas listener\n", UU), aU.push(UU)
            },
            removeListener: UU => {
              uU.debug("Removing metas listener\n", UU), aU = aU.filter((uU => uU !== UU))
            },
            capture: UU => {
              var uU;
              const tU = void 0 !== FU,
                aU = null !== (uU = FU) && void 0 !== uU ? uU : gU;
              tU || (FU = aU, pU = 0, nU = aU.length);
              try {
                for (; pU < nU;) {
                  const UU = aU[pU++];
                  null === UU || void 0 === UU || UU()
                }
                const uU = rg(NU());
                return null === UU || void 0 === UU || UU(), uU
              } finally {
                tU || (FU = void 0)
              }
            },
            addCaptureListener: UU => {
              gU.push(UU)
            },
            removeCaptureListener: UU => {
              gU = gU.filter((uU => uU !== UU))
            },
            get value() {
              return NU()
            }
          }
        }(0, FU),
        aU = Xg(uU, FU, UU, tU),
        gU = wg(uU, FU, UU, tU, aU),
        pU = function(UU, uU, FU, tU, aU, gU) {
          uU.debug("Initializing instrumentations");
          const pU = [];
          return {
            add: function() {
              uU.debug("Adding instrumentations");
              for (var nU = arguments.length, NU = new Array(nU), dU = 0; dU < nU; dU++) NU[dU] = arguments[dU];
              NU.forEach((nU => {
                uU.debug(`Adding "${nU.name}" instrumentation`), pU.some((UU => UU.name === nU.name)) ? uU.warn(`Instrumentation ${nU.name} is already added`) : (nU.unpatchedConsole = UU, nU.internalLogger = uU, nU.config = FU, nU.metas = tU, nU.transports = aU, nU.api = gU, pU.push(nU), nU.initialize())
              }))
            },
            get instrumentations() {
              return [...pU]
            },
            remove: function() {
              uU.debug("Removing instrumentations");
              for (var UU = arguments.length, FU = new Array(UU), tU = 0; tU < UU; tU++) FU[tU] = arguments[tU];
              FU.forEach((UU => {
                var FU, tU;
                uU.debug(`Removing "${UU.name}" instrumentation`);
                const aU = pU.reduce(((uU, FU, tU) => null === uU && FU.name === UU.name ? tU : null), null);
                null !== aU ? (null === (FU = (tU = pU[aU]).destroy) || void 0 === FU || FU.call(tU), pU.splice(aU, 1)) : uU.warn(`Instrumentation "${UU.name}" is not added`)
              }))
            }
          }
        }(uU, FU, UU, tU, aU, gU),
        nU = eU(uU, FU, UU, tU, aU, gU, pU);
      return Bg(nU),
        function(UU) {
          UU.transports.add(...UU.config.transports), UU.transports.addBeforeSendHooks(UU.config.beforeSend)
        }(nU),
        function(UU) {
          UU.instrumentations.add(...UU.config.instrumentations)
        }(nU), nU
    }

    function Vg(UU) {
      const uU = Jg(UU);
      if (uU) return Yg(uU)
    }
  },
  8343: function(UU, uU, FU) {
    var tU;
    ! function(aU, gU) {
      var pU = "function",
        nU = "undefined",
        NU = "object",
        dU = "string",
        AU = "major",
        oU = "model",
        WU = "name",
        KU = "type",
        xU = "vendor",
        LU = "version",
        eU = "architecture",
        bU = "console",
        qU = "mobile",
        CU = "tablet",
        vU = "smarttv",
        iU = "wearable",
        sU = "embedded",
        GU = "Amazon",
        PU = "Apple",
        hU = "ASUS",
        EU = "BlackBerry",
        yU = "Browser",
        cU = "Chrome",
        zU = "Firefox",
        JU = "Google",
        SU = "Honor",
        ZU = "Huawei",
        jU = "LG",
        QU = "Microsoft",
        rU = "Motorola",
        IU = "Nvidia",
        kU = "OnePlus",
        BU = "Opera",
        MU = "OPPO",
        XU = "Samsung",
        RU = "Sharp",
        fU = "Sony",
        lU = "Xiaomi",
        OU = "Zebra",
        TU = "Facebook",
        HU = "Chromium OS",
        mU = "Mac OS",
        wU = " Browser",
        YU = function(UU) {
          for (var uU = {}, FU = 0; FU < UU.length; FU++) uU[UU[FU].toUpperCase()] = UU[FU];
          return uU
        },
        VU = function(UU, uU) {
          return typeof UU === dU && -1 !== DU(uU).indexOf(DU(UU))
        },
        DU = function(UU) {
          return UU.toLowerCase()
        },
        Uu = function(UU, uU) {
          if (typeof UU === dU) return UU = UU.replace(/^\s\s*/, ""), typeof uU === nU ? UU : UU.substring(0, 500)
        },
        uu = function(UU, uU) {
          for (var FU, tU, aU, nU, dU, AU, oU = 0; oU < uU.length && !dU;) {
            var WU = uU[oU],
              KU = uU[oU + 1];
            for (FU = tU = 0; FU < WU.length && !dU && WU[FU];)
              if (dU = WU[FU++].exec(UU))
                for (aU = 0; aU < KU.length; aU++) AU = dU[++tU], typeof(nU = KU[aU]) === NU && nU.length > 0 ? 2 === nU.length ? typeof nU[1] == pU ? this[nU[0]] = nU[1].call(this, AU) : this[nU[0]] = nU[1] : 3 === nU.length ? typeof nU[1] !== pU || nU[1].exec && nU[1].test ? this[nU[0]] = AU ? AU.replace(nU[1], nU[2]) : gU : this[nU[0]] = AU ? nU[1].call(this, AU, nU[2]) : gU : 4 === nU.length && (this[nU[0]] = AU ? nU[3].call(this, AU.replace(nU[1], nU[2])) : gU) : this[nU] = AU || gU;
            oU += 2
          }
        },
        Fu = function(UU, uU) {
          for (var FU in uU)
            if (typeof uU[FU] === NU && uU[FU].length > 0) {
              for (var tU = 0; tU < uU[FU].length; tU++)
                if (VU(uU[FU][tU], UU)) return "?" === FU ? gU : FU
            } else if (VU(uU[FU], UU)) return "?" === FU ? gU : FU;
          return uU.hasOwnProperty("*") ? uU["*"] : UU
        },
        tu = {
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
        au = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [LU, [WU, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [LU, [WU, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [WU, LU],
            [/opios[\/ ]+([\w\.]+)/i],
            [LU, [WU, BU + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [LU, [WU, BU + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [LU, [WU, BU]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [LU, [WU, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [LU, [WU, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [WU, LU],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [LU, [WU, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [LU, [WU, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [LU, [WU, "UC" + yU]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [LU, [WU, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [LU, [WU, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [LU, [WU, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [LU, [WU, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [LU, [WU, "Smart Lenovo " + yU]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [WU, /(.+)/, "$1 Secure " + yU], LU
            ],
            [/\bfocus\/([\w\.]+)/i],
            [LU, [WU, zU + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [LU, [WU, BU + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [LU, [WU, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [LU, [WU, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [LU, [WU, BU + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [LU, [WU, "MIUI" + wU]],
            [/fxios\/([\w\.-]+)/i],
            [LU, [WU, zU]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [LU, [WU, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [WU, /(.+)/, "$1Browser"], LU
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [WU, /(.+)/, "$1" + wU], LU
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [LU, [WU, XU + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [LU, [WU, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [WU, "Sogou Mobile"], LU
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [WU, LU],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [WU],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [LU, WU],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [WU, TU], LU
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [WU, LU],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [LU, [WU, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [LU, [WU, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [LU, [WU, cU + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [WU, cU + " WebView"], LU
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [LU, [WU, "Android " + yU]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [WU, LU],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [LU, [WU, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [LU, WU],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [WU, [LU, Fu, {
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
            [WU, LU],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [WU, "Netscape"], LU
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [WU, LU],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [LU, [WU, zU + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [WU, [LU, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [WU, [LU, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [eU, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [eU, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [eU, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [eU, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [eU, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [eU, /ower/, "", DU]
            ],
            [/ sun4\w[;\)]/i],
            [
              [eU, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [eU, DU]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [oU, [xU, XU],
              [KU, CU]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [oU, [xU, XU],
              [KU, qU]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [oU, [xU, PU],
              [KU, qU]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [oU, [xU, PU],
              [KU, CU]
            ],
            [/(macintosh);/i],
            [oU, [xU, PU]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [oU, [xU, RU],
              [KU, qU]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [oU, [xU, SU],
              [KU, CU]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [oU, [xU, SU],
              [KU, qU]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [oU, [xU, ZU],
              [KU, CU]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [oU, [xU, ZU],
              [KU, qU]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [oU, /_/g, " "],
              [xU, lU],
              [KU, CU]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [oU, /_/g, " "],
              [xU, lU],
              [KU, qU]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [oU, [xU, MU],
              [KU, qU]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [oU, [xU, Fu, {
                OnePlus: ["304", "403", "203"],
                "*": MU
              }],
              [KU, CU]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [oU, [xU, "Vivo"],
              [KU, qU]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [oU, [xU, "Realme"],
              [KU, qU]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [oU, [xU, rU],
              [KU, qU]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [oU, [xU, rU],
              [KU, CU]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [oU, [xU, jU],
              [KU, CU]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [oU, [xU, jU],
              [KU, qU]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [oU, [xU, "Lenovo"],
              [KU, CU]
            ],
            [/(nokia) (t[12][01])/i],
            [xU, oU, [KU, CU]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [oU, /_/g, " "],
              [KU, qU],
              [xU, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [oU, [xU, JU],
              [KU, CU]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [oU, [xU, JU],
              [KU, qU]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [oU, [xU, fU],
              [KU, qU]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [oU, "Xperia Tablet"],
              [xU, fU],
              [KU, CU]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [oU, [xU, kU],
              [KU, qU]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [oU, [xU, GU],
              [KU, CU]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [oU, /(.+)/g, "Fire Phone $1"],
              [xU, GU],
              [KU, qU]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [oU, xU, [KU, CU]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [oU, [xU, EU],
              [KU, qU]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [oU, [xU, hU],
              [KU, CU]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [oU, [xU, hU],
              [KU, qU]
            ],
            [/(nexus 9)/i],
            [oU, [xU, "HTC"],
              [KU, CU]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [xU, [oU, /_/g, " "],
              [KU, qU]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [oU, [xU, "TCL"],
              [KU, CU]
            ],
            [/(itel) ((\w+))/i],
            [
              [xU, DU], oU, [KU, Fu, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [oU, [xU, "Acer"],
              [KU, CU]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [oU, [xU, "Meizu"],
              [KU, qU]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [oU, [xU, "Ulefone"],
              [KU, qU]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [oU, [xU, "Energizer"],
              [KU, qU]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [oU, [xU, "Cat"],
              [KU, qU]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [oU, [xU, "Smartfren"],
              [KU, qU]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [oU, [xU, "Nothing"],
              [KU, qU]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [oU, [xU, "Archos"],
              [KU, CU]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [oU, [xU, "Archos"],
              [KU, qU]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [xU, oU, [KU, CU]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [xU, oU, [KU, qU]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [xU, oU, [KU, CU]],
            [/(surface duo)/i],
            [oU, [xU, QU],
              [KU, CU]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [oU, [xU, "Fairphone"],
              [KU, qU]
            ],
            [/(u304aa)/i],
            [oU, [xU, "AT&T"],
              [KU, qU]
            ],
            [/\bsie-(\w*)/i],
            [oU, [xU, "Siemens"],
              [KU, qU]
            ],
            [/\b(rct\w+) b/i],
            [oU, [xU, "RCA"],
              [KU, CU]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [oU, [xU, "Dell"],
              [KU, CU]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [oU, [xU, "Verizon"],
              [KU, CU]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [oU, [xU, "Barnes & Noble"],
              [KU, CU]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [oU, [xU, "NuVision"],
              [KU, CU]
            ],
            [/\b(k88) b/i],
            [oU, [xU, "ZTE"],
              [KU, CU]
            ],
            [/\b(nx\d{3}j) b/i],
            [oU, [xU, "ZTE"],
              [KU, qU]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [oU, [xU, "Swiss"],
              [KU, qU]
            ],
            [/\b(zur\d{3}) b/i],
            [oU, [xU, "Swiss"],
              [KU, CU]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [oU, [xU, "Zeki"],
              [KU, CU]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [xU, "Dragon Touch"], oU, [KU, CU]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [oU, [xU, "Insignia"],
              [KU, CU]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [oU, [xU, "NextBook"],
              [KU, CU]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [xU, "Voice"], oU, [KU, qU]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [xU, "LvTel"], oU, [KU, qU]
            ],
            [/\b(ph-1) /i],
            [oU, [xU, "Essential"],
              [KU, qU]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [oU, [xU, "Envizen"],
              [KU, CU]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [oU, [xU, "MachSpeed"],
              [KU, CU]
            ],
            [/\btu_(1491) b/i],
            [oU, [xU, "Rotor"],
              [KU, CU]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [oU, [xU, IU],
              [KU, CU]
            ],
            [/(sprint) (\w+)/i],
            [xU, oU, [KU, qU]],
            [/(kin\.[onetw]{3})/i],
            [
              [oU, /\./g, " "],
              [xU, QU],
              [KU, qU]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [oU, [xU, OU],
              [KU, CU]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [oU, [xU, OU],
              [KU, qU]
            ],
            [/smart-tv.+(samsung)/i],
            [xU, [KU, vU]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [oU, /^/, "SmartTV"],
              [xU, XU],
              [KU, vU]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [xU, jU],
              [KU, vU]
            ],
            [/(apple) ?tv/i],
            [xU, [oU, PU + " TV"],
              [KU, vU]
            ],
            [/crkey/i],
            [
              [oU, cU + "cast"],
              [xU, JU],
              [KU, vU]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [oU, [xU, GU],
              [KU, vU]
            ],
            [/(shield \w+ tv)/i],
            [oU, [xU, IU],
              [KU, vU]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [oU, [xU, RU],
              [KU, vU]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [oU, [xU, fU],
              [KU, vU]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [oU, [xU, lU],
              [KU, vU]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [xU, oU, [KU, vU]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [xU, Uu],
              [oU, Uu],
              [KU, vU]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [oU, [KU, vU]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [KU, vU]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [xU, oU, [KU, bU]],
            [/droid.+; (shield)( bui|\))/i],
            [oU, [xU, IU],
              [KU, bU]
            ],
            [/(playstation \w+)/i],
            [oU, [xU, fU],
              [KU, bU]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [oU, [xU, QU],
              [KU, bU]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [oU, [xU, XU],
              [KU, iU]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [xU, oU, [KU, iU]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [oU, [xU, MU],
              [KU, iU]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [oU, [xU, PU],
              [KU, iU]
            ],
            [/(opwwe\d{3})/i],
            [oU, [xU, kU],
              [KU, iU]
            ],
            [/(moto 360)/i],
            [oU, [xU, rU],
              [KU, iU]
            ],
            [/(smartwatch 3)/i],
            [oU, [xU, fU],
              [KU, iU]
            ],
            [/(g watch r)/i],
            [oU, [xU, jU],
              [KU, iU]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [oU, [xU, OU],
              [KU, iU]
            ],
            [/droid.+; (glass) \d/i],
            [oU, [xU, JU],
              [KU, iU]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [xU, oU, [KU, iU]],
            [/; (quest( \d| pro)?)/i],
            [oU, [xU, TU],
              [KU, iU]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [xU, [KU, sU]],
            [/(aeobc)\b/i],
            [oU, [xU, GU],
              [KU, sU]
            ],
            [/(homepod).+mac os/i],
            [oU, [xU, PU],
              [KU, sU]
            ],
            [/windows iot/i],
            [
              [KU, sU]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [oU, [KU, qU]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [oU, [KU, CU]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [KU, CU]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [KU, qU]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [oU, [xU, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [LU, [WU, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [WU, LU],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [LU, [WU, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [WU, LU],
            [/ladybird\//i],
            [
              [WU, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [LU, WU]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [WU, LU],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [WU, [LU, Fu, tu]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [LU, Fu, tu],
              [WU, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [LU, /_/g, "."],
              [WU, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [WU, mU],
              [LU, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [LU, WU],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [WU, /(.+)/, "$1 Touch"], LU
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [WU, LU],
            [/\(bb(10);/i],
            [LU, [WU, EU]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [LU, [WU, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [LU, [WU, zU + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [LU, [WU, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [LU, [WU, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [LU, [WU, cU + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [WU, HU], LU
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [WU, LU],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [WU, "Solaris"], LU
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [WU, LU]
          ]
        },
        gu = function(UU, uU) {
          if (typeof UU === NU && (uU = UU, UU = gU), !(this instanceof gu)) return new gu(UU, uU).getResult();
          var FU = typeof aU !== nU && aU.navigator ? aU.navigator : gU,
            tU = UU || (FU && FU.userAgent ? FU.userAgent : ""),
            bU = FU && FU.userAgentData ? FU.userAgentData : gU,
            vU = uU ? function(UU, uU) {
              var FU = {};
              for (var tU in UU) uU[tU] && uU[tU].length % 2 === 0 ? FU[tU] = uU[tU].concat(UU[tU]) : FU[tU] = UU[tU];
              return FU
            }(au, uU) : au,
            iU = FU && FU.userAgent == tU;
          return this.getBrowser = function() {
            var UU, uU = {};
            return uU[WU] = gU, uU[LU] = gU, uu.call(uU, tU, vU.browser), uU[AU] = typeof(UU = uU[LU]) === dU ? UU.replace(/[^\d\.]/g, "").split(".")[0] : gU, iU && FU && FU.brave && typeof FU.brave.isBrave == pU && (uU[WU] = "Brave"), uU
          }, this.getCPU = function() {
            var UU = {};
            return UU[eU] = gU, uu.call(UU, tU, vU.cpu), UU
          }, this.getDevice = function() {
            var UU = {};
            return UU[xU] = gU, UU[oU] = gU, UU[KU] = gU, uu.call(UU, tU, vU.device), iU && !UU[KU] && bU && bU.mobile && (UU[KU] = qU), iU && "Macintosh" == UU[oU] && FU && typeof FU.standalone !== nU && FU.maxTouchPoints && FU.maxTouchPoints > 2 && (UU[oU] = "iPad", UU[KU] = CU), UU
          }, this.uL = function() {
            var UU = {};
            return UU[WU] = gU, UU[LU] = gU, uu.call(UU, tU, vU.engine), UU
          }, this.getOS = function() {
            var UU = {};
            return UU[WU] = gU, UU[LU] = gU, uu.call(UU, tU, vU.os), iU && !UU[WU] && bU && bU.platform && "Unknown" != bU.platform && (UU[WU] = bU.platform.replace(/chrome os/i, HU).replace(/macos/i, mU)), UU
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.uL(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return tU
          }, this.setUA = function(UU) {
            return tU = typeof UU === dU && UU.length > 500 ? Uu(UU, 500) : UU, this
          }, this.setUA(tU), this
        };
      gu.VERSION = "1.0.41", gu.BROWSER = YU([WU, LU, AU]), gu.CPU = YU([eU]), gu.DEVICE = YU([oU, xU, KU, bU, qU, vU, CU, iU, sU]), gu.ENGINE = gu.OS = YU([WU, LU]), typeof uU !== nU ? (UU.exports && (uU = UU.exports = gu), uU.UAParser = gu) : FU.amdO ? (tU = function() {
        return gu
      }.call(uU, FU, uU, UU)) === gU || (UU.exports = tU) : typeof aU !== nU && (aU.UAParser = gu);
      var pu = typeof aU !== nU && (aU.jQuery || aU.Zepto);
      if (pu && !pu.ua) {
        var nu = new gu;
        pu.ua = nu.getResult(), pu.ua.get = function() {
          return nu.getUA()
        }, pu.ua.set = function(UU) {
          nu.setUA(UU);
          var uU = nu.getResult();
          for (var FU in uU) pu.ua[FU] = uU[FU]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);