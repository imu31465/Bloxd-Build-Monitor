export const id = 41;
export const ids = [41];
export const modules = {
  8777: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BaseExtension: () => PR,
      BaseInstrumentation: () => JR,
      BaseTransport: () => uf,
      CSPInstrumentation: () => hf,
      ConsoleInstrumentation: () => rR,
      ConsoleTransport: () => ss,
      EVENT_CLICK: () => HJ,
      EVENT_NAVIGATION: () => ZJ,
      EVENT_ROUTE_CHANGE: () => YJ,
      EVENT_SESSION_EXTEND: () => hJ,
      EVENT_SESSION_RESUME: () => TJ,
      EVENT_SESSION_START: () => DJ,
      EVENT_VIEW_CHANGED: () => nJ,
      ErrorsInstrumentation: () => oR,
      FetchTransport: () => hs,
      InternalLoggerLevel: () => QJ,
      LogLevel: () => HR,
      MAX_SESSION_PERSISTENCE_TIME: () => lP,
      NavigationInstrumentation: () => Kf,
      Observable: () => LR,
      PerformanceInstrumentation: () => MA,
      PersistentSessionsManager: () => FJ,
      SESSION_EXPIRATION_TIME: () => sP,
      SESSION_INACTIVITY_TIME: () => SP,
      STORAGE_KEY: () => fP,
      SessionInstrumentation: () => AR,
      TransportItemType: () => Ps,
      UserActionInstrumentation: () => Tf,
      UserActionState: () => yf,
      VERSION: () => RR,
      ViewInstrumentation: () => cR,
      VolatileSessionsManager: () => kJ,
      WebVitalsInstrumentation: () => XA,
      allLogLevels: () => nR,
      browserMeta: () => tf,
      buildStackFrame: () => fR,
      captureMetas: () => es,
      createInternalLogger: () => ms,
      createPromiseBuffer: () => ps,
      createSession: () => Vf,
      deepEqual: () => LJ,
      defaultEventDomain: () => AP,
      defaultExceptionType: () => aR,
      defaultGlobalObjectKey: () => Os,
      defaultInternalLoggerLevel: () => MJ,
      defaultLogLevel: () => ZR,
      faro: () => zP,
      genShortID: () => xJ,
      getCurrentTimestamp: () => yJ,
      getDataFromSafariExtensions: () => jR,
      getIgnoreUrls: () => UP,
      getInternalFaroFromGlobalObject: () => jP,
      getStackFramesFromError: () => yR,
      getTransportBody: () => fs,
      getUrlFromResource: () => bP,
      getWebInstrumentations: () => Bf,
      globalObject: () => IP,
      initializeFaro: () => JS,
      internalGlobalObjectKey: () => gP,
      isArray: () => mP,
      isBoolean: () => aP,
      isDomError: () => qP,
      isDomException: () => eP,
      isElement: () => KP,
      isElementDefined: () => dP,
      ig: () => MP,
      isError: () => FP,
      isErrorDefined: () => cP,
      isErrorEvent: () => kP,
      isEvent: () => NP,
      isEventDefined: () => oP,
      isFunction: () => WP,
      isInstanceOf: () => HP,
      isInt: () => hP,
      isInternalFaroOnGlobalObject: () => yP,
      isMap: () => QP,
      isMapDefined: () => BP,
      isNull: () => nP,
      isNumber: () => TP,
      isObject: () => iP,
      isPrimitive: () => XP,
      isRegExp: () => OP,
      isString: () => DP,
      isSymbol: () => YP,
      isSyntheticEvent: () => CP,
      isThenable: () => rP,
      isToString: () => LP,
      isTypeof: () => xP,
      isUndefined: () => ZP,
      makeCoreConfig: () => os,
      noop: () => BJ,
      osMeta: () => bf,
      parseStacktrace: () => zR,
      sdkMeta: () => Ef,
      setInternalFaroOnGlobalObject: () => vP,
      transportItemTypeToBodyKey: () => Rs,
      unknownString: () => NR,
      userActionDataAttribute: () => UA,
      userActionTimeoutDataAttribute: () => tA
    });
    const AP = "browser",
      fP = "com.grafana.faro.session",
      sP = 144e5,
      SP = 9e5,
      GP = 1e3,
      lP = SP,
      wP = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: lP
      };
    const IP = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof RP.g ? RP.g : "undefined" !== typeof self ? self : void 0;
    const gP = "_faroInternal";

    function jP() {
      return IP[gP]
    }

    function vP(PP) {
      PP.config.isolate ? PP.internalLogger.debug("Skipping registering internal Faro instance on global object") : (PP.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(IP, gP, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: PP
      }))
    }

    function yP() {
      return gP in IP
    }
    let zP = {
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

    function pP(PP, JP, RP, AP, fP, sP, SP) {
      return JP.debug("Initializing Faro"), zP = {
          api: sP,
          config: RP,
          instrumentations: SP,
          internalLogger: JP,
          metas: AP,
          pause: fP.pause,
          transports: fP,
          unpatchedConsole: PP,
          unpause: fP.unpause
        }, vP(zP),
        function(PP) {
          if (PP.config.preventGlobalExposure) PP.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (PP.internalLogger.debug(`Registering public faro reference in the global scope using "${PP.config.globalObjectKey}" key`), PP.config.globalObjectKey in IP) return void PP.internalLogger.warn(`Skipping global registration due to key "${PP.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(IP, PP.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: PP
            })
          }
        }(zP), zP
    }

    function xP(PP, JP) {
      return typeof PP === JP
    }

    function LP(PP, JP) {
      return Object.prototype.toString.call(PP) === `[object ${JP}]`
    }

    function HP(PP, JP) {
      try {
        return PP instanceof JP
      } catch (RP) {
        return !1
      }
    }
    const ZP = PP => xP(PP, "undefined"),
      nP = PP => xP(PP, "null"),
      DP = PP => xP(PP, "string"),
      TP = PP => xP(PP, "number") && !isNaN(PP) || xP(PP, "bigint"),
      hP = PP => TP(PP) && Number.isInteger(PP),
      aP = PP => xP(PP, "boolean"),
      YP = PP => xP(PP, "symbol"),
      iP = PP => !nP(PP) && xP(PP, "object"),
      WP = PP => xP(PP, "function"),
      mP = PP => LP(PP, "Array"),
      OP = PP => LP(PP, "RegExp"),
      rP = PP => WP(null === PP || void 0 === PP ? void 0 : PP.then),
      XP = PP => !iP(PP) && !WP(PP),
      oP = "undefined" !== typeof Event,
      NP = PP => oP && HP(PP, Event),
      cP = "undefined" !== typeof Error,
      FP = PP => cP && HP(PP, Error),
      kP = PP => LP(PP, "ErrorEvent"),
      qP = PP => LP(PP, "DOMError"),
      eP = PP => LP(PP, "DOMException"),
      dP = "undefined" !== typeof Element,
      KP = PP => dP && HP(PP, Element),
      BP = "undefined" !== typeof Map,
      QP = PP => BP && HP(PP, Map),
      CP = PP => iP(PP) && "nativeEvent" in PP && "preventDefault" in PP && "stopPropagation" in PP;

    function MP(PP) {
      return null == PP || (mP(PP) || DP(PP) ? 0 === PP.length : !!iP(PP) && 0 === Object.keys(PP).length)
    }

    function UP() {
      return zP.transports.transports.flatMap((PP => PP.getIgnoreUrls()))
    }

    function tP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return UP().some((JP => PP && null != PP.match(JP)))
    }

    function bP(PP) {
      return DP(PP) ? PP : PP instanceof URL ? PP.href : !MP(PP) && WP(null === PP || void 0 === PP ? void 0 : PP.toString) ? PP.toString() : void 0
    }
    const VP = "sessionStorage",
      EP = "localStorage";

    function uP(PP) {
      try {
        let JP;
        JP = window[PP];
        const RP = "__faro_storage_test__";
        return JP.setItem(RP, RP), JP.removeItem(RP), !0
      } catch (RP) {
        var JP;
        return null === (JP = zP.internalLogger) || void 0 === JP || JP.info(`Web storage of type ${PP} is not available. Reason: ${RP}`), !1
      }
    }

    function PJ(PP, JP) {
      return sJ(JP) ? window[JP].getItem(PP) : null
    }

    function JJ(PP, JP, RP) {
      if (sJ(RP)) try {
        window[RP].setItem(PP, JP)
      } catch (AP) {}
    }

    function RJ(PP, JP) {
      sJ(JP) && window[JP].removeItem(PP)
    }
    const AJ = uP(EP),
      fJ = uP(VP);

    function sJ(PP) {
      return PP === EP ? AJ : PP === VP && fJ
    }

    function SJ(PP) {
      return SJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, SJ(PP)
    }

    function GJ(PP) {
      var JP = function(PP, JP) {
        if ("object" != SJ(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != SJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == SJ(JP) ? JP : JP + ""
    }

    function lJ(PP, JP, RP) {
      return (JP = GJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function wJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function IJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? wJ(Object(RP), !0).forEach((function(JP) {
          lJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : wJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function gJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP;
      var JP, RP, AP;
      const fP = PP.config.sessionTracking,
        sP = null !== (JP = null !== (RP = null === fP || void 0 === fP || null === (AP = fP.sampler) || void 0 === AP ? void 0 : AP.call(fP, {
          metas: PP.metas.value
        })) && void 0 !== RP ? RP : null === fP || void 0 === fP ? void 0 : fP.samplingRate) && void 0 !== JP ? JP : 1,
        SP = "number" === typeof sP ? function(PP) {
          return Math.min(1, Math.max(0, PP))
        }(sP) : 0;
      if (!(SP > 0)) return !1;
      if (1 === SP) return !0;
      try {
        const PP = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === PP || void 0 === PP ? void 0 : PP.getRandomValues)) {
          const JP = new Uint32Array(1);
          return PP.getRandomValues(JP), JP[0] / Math.pow(2, 32) < SP
        }
      } catch (GP) {}
      return Math.random() < SP
    }

    function jJ() {
      return Date.now()
    }

    function vJ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function yJ() {
      return (new Date).toISOString()
    }

    function zJ(PP) {
      return new Date(PP).toISOString()
    }
    const pJ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function xJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const JP = new Uint32Array(PP),
        RP = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === RP || void 0 === RP ? void 0 : RP.getRandomValues) RP.getRandomValues(JP);
      else
        for (let fP = 0; fP < PP; fP++) JP[fP] = Math.floor(4294967296 * Math.random());
      let AP = "";
      for (let fP = 0; fP < PP; fP++) AP += pJ[JP[fP] % 59];
      return AP
    }

    function LJ(PP, JP) {
      if (PP === JP) return !0;
      if (xP(PP, "number") && isNaN(PP)) return xP(JP, "number") && isNaN(JP);
      const RP = mP(PP),
        AP = mP(JP);
      if (RP !== AP) return !1;
      if (RP && AP) {
        const RP = PP.length;
        if (RP !== JP.length) return !1;
        for (let AP = RP; 0 !== AP--;)
          if (!LJ(PP[AP], JP[AP])) return !1;
        return !0
      }
      const fP = iP(PP),
        sP = iP(JP);
      if (fP !== sP) return !1;
      if (PP && JP && fP && sP) {
        const RP = Object.keys(PP),
          AP = Object.keys(JP);
        if (RP.length !== AP.length) return !1;
        for (let PP of RP)
          if (!AP.includes(PP)) return !1;
        for (let fP of RP)
          if (!LJ(PP[fP], JP[fP])) return !1;
        return !0
      }
      return !1
    }
    const HJ = "click",
      ZJ = "navigation",
      nJ = "view_changed",
      DJ = "session_start",
      TJ = "session_resume",
      hJ = "session_extend",
      aJ = "service_name_override",
      YJ = "route_change";

    function iJ() {
      let {
        sessionId: PP,
        started: JP,
        lastActivity: RP,
        isSampled: AP = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, fP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zP;
      var sP;
      const SP = jJ(),
        GP = null === (sP = fP.config) || void 0 === sP || null === (sP = sP.sessionTracking) || void 0 === sP ? void 0 : sP.generateSessionId;
      return null == PP && (PP = "function" === typeof GP ? GP() : xJ()), {
        sessionId: PP,
        lastActivity: null !== RP && void 0 !== RP ? RP : SP,
        started: null !== JP && void 0 !== JP ? JP : SP,
        isSampled: AP
      }
    }

    function WJ(PP) {
      if (null == PP) return !1;
      const JP = jJ();
      return JP - PP.started < 144e5 && JP - PP.lastActivity < SP
    }

    function mJ(PP) {
      let {
        fetchUserSession: JP,
        storeUserSession: RP,
        adoptSession: AP,
        updateInterval: fP = 0
      } = PP, GP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zP, lP = 0;
      return function() {
        let {
          forceSessionExtend: PP = !1,
          refreshActivity: wP = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var IP, gP;
        if (!JP || !RP) return;
        const jP = jJ();
        if (!PP && jP < lP && lP - jP <= fP) return;
        const vP = GP.config.sessionTracking,
          yP = null === vP || void 0 === vP ? void 0 : vP.persistent;
        if (yP && !AJ || !yP && !fJ) return;
        const zP = JP();
        if (lP = Math.min(jP + fP, (null !== (IP = null === zP || void 0 === zP ? void 0 : zP.started) && void 0 !== IP ? IP : jP) + sP, (null !== (gP = null === zP || void 0 === zP ? void 0 : zP.lastActivity) && void 0 !== gP ? gP : jP) + SP), !1 === PP && WJ(zP)) {
          var pP;
          wP && RP(IJ(IJ({}, zP), {}, {
            lastActivity: jP
          }));
          const PP = null === (pP = GP.metas.value.session) || void 0 === pP ? void 0 : pP.id;
          null != AP && null != zP.sessionMeta && zP.sessionId !== PP && AP(zP.sessionMeta)
        } else {
          var xP, LP, HP;
          let PP = rJ(iJ({
            isSampled: gJ(GP)
          }, GP), zP, GP);
          lP = jP + fP, RP(PP), null === (xP = GP.api) || void 0 === xP || xP.setSession(PP.sessionMeta), null === vP || void 0 === vP || null === (LP = vP.onSessionChange) || void 0 === LP || LP.call(vP, null !== (HP = null === zP || void 0 === zP ? void 0 : zP.sessionMeta) && void 0 !== HP ? HP : null, PP.sessionMeta)
        }
      }
    }

    function OJ(PP) {
      let JP, {
          fetchUserSession: RP,
          storeUserSession: AP,
          updateInterval: fP = 0
        } = PP,
        sP = 0;
      return PP => {
        const SP = jJ();
        if (PP === JP && SP < sP && sP - SP <= fP) return;
        JP = PP, sP = SP + fP;
        const GP = RP();
        (null === GP || void 0 === GP ? void 0 : GP.sessionId) === PP && WJ(GP) && AP(IJ(IJ({}, GP), {}, {
          lastActivity: SP
        }))
      }
    }

    function rJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zP;
      var AP, fP, sP, SP, GP, lP;
      const wP = IJ(IJ({}, PP), {}, {
          sessionMeta: {
            id: PP.sessionId,
            attributes: oJ(IJ(IJ(IJ({}, null === (AP = RP.config.sessionTracking) || void 0 === AP || null === (AP = AP.session) || void 0 === AP ? void 0 : AP.attributes), null !== (fP = null === (sP = RP.metas.value.session) || void 0 === sP ? void 0 : sP.attributes) && void 0 !== fP ? fP : {}), {}, {
              isSampled: PP.isSampled.toString()
            }))
          }
        }),
        IP = null !== (SP = null === (GP = RP.metas.value.session) || void 0 === GP ? void 0 : GP.overrides) && void 0 !== SP ? SP : null === JP || void 0 === JP || null === (lP = JP.sessionMeta) || void 0 === lP ? void 0 : lP.overrides;
      MP(IP) || (wP.sessionMeta.overrides = IP);
      const gP = null === JP || void 0 === JP ? void 0 : JP.sessionId;
      return null != gP && (wP.sessionMeta.attributes.previousSession = gP), wP
    }

    function XJ(PP) {
      let {
        fetchUserSession: JP,
        storeUserSession: RP
      } = PP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zP, fP = !1;
      return function(PP) {
        if (fP) return;
        const sP = PP.session,
          SP = JP();
        let GP = null === sP || void 0 === sP ? void 0 : sP.id;
        const lP = null === sP || void 0 === sP ? void 0 : sP.attributes,
          wP = null === sP || void 0 === sP ? void 0 : sP.overrides,
          IP = null === SP || void 0 === SP ? void 0 : SP.sessionMeta,
          gP = null === IP || void 0 === IP ? void 0 : IP.overrides,
          jP = !!wP && !LJ(wP, gP),
          vP = !!lP && !LJ(lP, null === IP || void 0 === IP ? void 0 : IP.attributes);
        if (sP && GP !== (null === SP || void 0 === SP ? void 0 : SP.sessionId) || vP || jP) {
          var yP, zP;
          const PP = null != SP && GP === SP.sessionId,
            JP = rJ(PP ? SP : iJ({
              sessionId: GP,
              isSampled: gJ(AP)
            }, AP), SP, AP),
            sP = null === SP || void 0 === SP || null === (yP = SP.sessionMeta) || void 0 === yP || null === (yP = yP.attributes) || void 0 === yP ? void 0 : yP.previousSession;
          PP && null != sP && sP !== JP.sessionId && (JP.sessionMeta.attributes.previousSession = sP), (null === (zP = JP.sessionMeta.attributes) || void 0 === zP ? void 0 : zP.previousSession) === JP.sessionId && delete JP.sessionMeta.attributes.previousSession, RP(JP),
            function(PP, JP) {
              let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var fP, sP, SP;
              if (!JP) return;
              const GP = RP.serviceName,
                lP = null !== (fP = null !== (sP = AP.serviceName) && void 0 !== sP ? sP : null === (SP = PP.metas.value.app) || void 0 === SP ? void 0 : SP.name) && void 0 !== fP ? fP : "";
              GP && GP !== lP && PP.api.pushEvent(aJ, {
                serviceName: GP,
                previousServiceName: lP
              })
            }(AP, jP, wP, gP), fP = !0;
          try {
            AP.api.setSession(JP.sessionMeta)
          } finally {
            fP = !1
          }
        }
      }
    }

    function oJ(PP) {
      const JP = {};
      for (const RP of Object.keys(PP)) {
        const AP = PP[RP];
        void 0 !== AP && (JP[RP] = AP)
      }
      return JP
    }

    function NJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== PP && void 0 !== PP ? PP : {}, function() {
        const PP = new WeakSet;
        return function(JP, RP) {
          if (iP(RP) && null !== RP) {
            if (PP.has(RP)) return null;
            PP.add(RP)
          }
          return RP
        }
      }())
    }

    function cJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JP = {};
      for (const [RP, AP] of Object.entries(PP)) JP[RP] = iP(AP) && null !== AP ? NJ(AP) : String(AP);
      return JP
    }
    var FJ = class PP {
      constructor() {
        var JP = this;
        let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP;
        this.context = RP, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = PP => {
          this.adopting = !0;
          try {
            var JP;
            null === (JP = this.context.api) || void 0 === JP || JP.setSession(PP)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: PP = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JP.updateUserSession({
            refreshActivity: PP
          })
        }, this.recordActivity = OJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession,
          updateInterval: GP
        }), this.updateUserSession = mJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: GP
        }, RP), this.init()
      }
      static removeUserSession() {
        RJ(fP, PP.storageTypeLocal)
      }
      static storeUserSession(JP) {
        JJ(fP, NJ(JP), PP.storageTypeLocal)
      }
      static fetchUserSession() {
        const JP = PJ(fP, PP.storageTypeLocal);
        return JP ? JSON.parse(JP) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var PP;
            this.updateSession({
              refreshActivity: !1
            });
            const JP = null === (PP = this.context.api) || void 0 === PP || null === (PP = PP.getSession()) || void 0 === PP ? void 0 : PP.id;
            JP && this.recordActivity(JP)
          }
        })), this.context.metas.addListener(XJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession
        }, this.context))
      }
    };
    FJ.storageTypeLocal = EP;
    var kJ = class PP {
      constructor() {
        var JP = this;
        let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP;
        this.context = RP, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: PP = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JP.updateUserSession({
            refreshActivity: PP
          })
        }, this.recordActivity = OJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession,
          updateInterval: GP
        }), this.updateUserSession = mJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession,
          updateInterval: GP
        }, RP), this.init()
      }
      static removeUserSession() {
        RJ(fP, PP.storageTypeSession)
      }
      static storeUserSession(JP) {
        JJ(fP, NJ(JP), PP.storageTypeSession)
      }
      static fetchUserSession() {
        const JP = PJ(fP, PP.storageTypeSession);
        return JP ? JSON.parse(JP) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var PP;
            this.updateSession({
              refreshActivity: !1
            });
            const JP = null === (PP = this.context.api) || void 0 === PP || null === (PP = PP.getSession()) || void 0 === PP ? void 0 : PP.id;
            JP && this.recordActivity(JP)
          }
        })), this.context.metas.addListener(XJ({
          fetchUserSession: PP.fetchUserSession,
          storeUserSession: PP.storeUserSession
        }, this.context))
      }
    };
    kJ.storageTypeSession = VP;
    const qJ = new WeakMap;

    function eJ(PP) {
      let JP = qJ.get(PP);
      if (!JP) {
        let RP = [],
          AP = [];
        JP = {
          addSessionUpdateListener: PP => {
            RP.push(PP)
          },
          removeSessionUpdateListener: PP => {
            RP = RP.filter((JP => JP !== PP))
          },
          notifySessionUpdate: PP => {
            RP.forEach((JP => JP(PP)))
          },
          shouldCapture: () => AP.every((PP => PP())),
          addCaptureFilter: PP => {
            AP.push(PP)
          },
          removeCaptureFilter: PP => {
            AP = AP.filter((JP => JP !== PP))
          }
        }, qJ.set(PP, JP)
      }
      return JP
    }
    var dJ = class {
      constructor(PP, JP, RP) {
        this.metas = PP, this.transports = JP, this.onActivate = RP, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = PP => {
          var JP, RP, AP;
          const fP = this.pending;
          var sP, SP;
          if ("overrides" === PP.type) return void(this.pending = {
            reset: null !== (sP = null === fP || void 0 === fP ? void 0 : fP.reset) && void 0 !== sP && sP,
            inheritOverrides: null === (SP = null === fP || void 0 === fP ? void 0 : fP.inheritOverrides) || void 0 === SP || SP,
            session: IJ(IJ({}, null === fP || void 0 === fP ? void 0 : fP.session), {}, {
              overrides: IJ(IJ({}, null === fP || void 0 === fP ? void 0 : fP.session.overrides), PP.overrides)
            })
          });
          const GP = PP.session,
            lP = MP(GP) || null != GP && "id" in GP && !GP.id,
            wP = null !== (JP = null === GP || void 0 === GP ? void 0 : GP.overrides) && void 0 !== JP ? JP : null === fP || void 0 === fP ? void 0 : fP.session.overrides;
          this.pending = {
            reset: lP || !(null === GP || void 0 === GP ? void 0 : GP.id) && null !== (RP = null === fP || void 0 === fP ? void 0 : fP.reset) && void 0 !== RP && RP,
            inheritOverrides: !(!PP.overrides && void 0 !== (null === GP || void 0 === GP ? void 0 : GP.overrides)) && (null === (AP = null === fP || void 0 === fP ? void 0 : fP.inheritOverrides) || void 0 === AP || AP),
            session: {
              id: null === GP || void 0 === GP ? void 0 : GP.id,
              attributes: (null === GP || void 0 === GP ? void 0 : GP.attributes) && IJ({}, GP.attributes),
              overrides: PP.overrides ? IJ(IJ({}, null === fP || void 0 === fP ? void 0 : fP.session.overrides), PP.overrides) : wP && IJ({}, wP)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var PP, JP;
        this.waiting = !0, eJ(this.metas).addSessionUpdateListener(this.recordUpdate), eJ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (PP = (JP = this.metas).addCaptureListener) || void 0 === PP || PP.call(JP, this.activate), this.activate()
      }
      destroy() {
        var PP, JP;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), eJ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (PP = (JP = this.metas).removeCaptureListener) || void 0 === PP || PP.call(JP, this.activate), eJ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function KJ(PP) {
      return (null === PP || void 0 === PP ? void 0 : PP.persistent) ? FJ : kJ
    }

    function BJ() {}
    let QJ = function(PP) {
      return PP[PP.OFF = 0] = "OFF", PP[PP.ERROR = 1] = "ERROR", PP[PP.WARN = 2] = "WARN", PP[PP.INFO = 3] = "INFO", PP[PP.VERBOSE = 4] = "VERBOSE", PP
    }({});
    const CJ = {
        debug: BJ,
        error: BJ,
        info: BJ,
        prefix: "Faro",
        warn: BJ
      },
      MJ = 1;

    function UJ(PP) {
      return UJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, UJ(PP)
    }

    function tJ(PP) {
      var JP = function(PP, JP) {
        if ("object" != UJ(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != UJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == UJ(JP) ? JP : JP + ""
    }

    function bJ(PP, JP, RP) {
      return (JP = tJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function VJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function EJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? VJ(Object(RP), !0).forEach((function(JP) {
          bJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : VJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }
    const uJ = EJ({}, console);
    var PR = class {
        constructor() {
          this.unpatchedConsole = uJ, this.internalLogger = CJ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.internalLogger.debug(`${this.name}\n`, ...JP)
        }
        logInfo() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.internalLogger.info(`${this.name}\n`, ...JP)
        }
        logWarn() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.internalLogger.warn(`${this.name}\n`, ...JP)
        }
        logError() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.internalLogger.error(`${this.name}\n`, ...JP)
        }
      },
      JR = class extends PR {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const RR = "2.12.1";
    var AR = class extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = RR, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(PP) {
        var JP;
        const RP = PP.session;
        if (RP && RP.id !== (null === (JP = this.notifiedSession) || void 0 === JP ? void 0 : JP.id)) {
          var AP;
          if (this.isAdoptingSession()) return void(this.notifiedSession = RP);
          if (this.notifiedSession && this.notifiedSession.id === (null === (AP = RP.attributes) || void 0 === AP ? void 0 : AP.previousSession)) return this.api.pushEvent(hJ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = RP);
          this.notifiedSession = RP, this.api.pushEvent(DJ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(PP, JP, RP) {
        const AP = null === RP || void 0 === RP ? void 0 : RP.session;
        let fP, sP, SP = PP.fetchUserSession();
        if (JP.persistent && JP.maxSessionPersistenceTime && SP) {
          const PP = jJ();
          SP.lastActivity < PP - JP.maxSessionPersistenceTime && (FJ.removeUserSession(), SP = null)
        }
        const GP = WJ(SP);
        if ((null === RP || void 0 === RP ? void 0 : RP.reset) || !GP || (null === AP || void 0 === AP ? void 0 : AP.id) && AP.id !== (null === SP || void 0 === SP ? void 0 : SP.sessionId)) {
          var lP, wP, IP, gP, jP, vP;
          sP = iJ({
            sessionId: (null === RP || void 0 === RP ? void 0 : RP.reset) ? void 0 : null !== (lP = null === AP || void 0 === AP ? void 0 : AP.id) && void 0 !== lP ? lP : null === (wP = JP.session) || void 0 === wP ? void 0 : wP.id,
            isSampled: gJ(this)
          }, this);
          const PP = sP.sessionId,
            yP = RP && GP ? null === SP || void 0 === SP || null === (IP = SP.sessionMeta) || void 0 === IP ? void 0 : IP.overrides : void 0,
            zP = yP ? IJ(IJ({}, null === (gP = JP.session) || void 0 === gP ? void 0 : gP.overrides), yP) : null === (jP = JP.session) || void 0 === jP ? void 0 : jP.overrides;
          sP.sessionMeta = IJ({
            id: PP,
            attributes: IJ({
              isSampled: sP.isSampled.toString()
            }, null === (vP = JP.session) || void 0 === vP ? void 0 : vP.attributes)
          }, zP ? {
            overrides: zP
          } : {}), fP = DJ
        } else {
          var yP, zP;
          const PP = null === SP || void 0 === SP ? void 0 : SP.sessionId;
          sP = iJ({
            sessionId: PP,
            isSampled: SP.isSampled || !1,
            started: null === SP || void 0 === SP ? void 0 : SP.started
          }, this);
          const RP = null === SP || void 0 === SP ? void 0 : SP.sessionMeta,
            AP = IJ(IJ({}, null === (yP = JP.session) || void 0 === yP ? void 0 : yP.overrides), null === RP || void 0 === RP ? void 0 : RP.overrides);
          sP.sessionMeta = IJ(IJ({}, JP.session), {}, {
            id: PP,
            attributes: IJ(IJ(IJ({}, null === (zP = JP.session) || void 0 === zP ? void 0 : zP.attributes), null === RP || void 0 === RP ? void 0 : RP.attributes), {}, {
              isSampled: sP.isSampled.toString()
            }),
            overrides: AP
          }), fP = TJ
        }
        var pP;
        if (AP && (sP.sessionMeta = IJ(IJ({}, sP.sessionMeta), {}, {
            attributes: IJ(IJ(IJ({}, null === (pP = sP.sessionMeta) || void 0 === pP ? void 0 : pP.attributes), AP.attributes), {}, {
              isSampled: sP.isSampled.toString()
            })
          }), AP.overrides)) {
          const PP = (null === RP || void 0 === RP ? void 0 : RP.inheritOverrides) ? IJ(IJ({}, sP.sessionMeta.overrides), AP.overrides) : AP.overrides;
          Object.keys(PP).length > 0 ? sP.sessionMeta.overrides = PP : delete sP.sessionMeta.overrides
        }
        return {
          initialSession: sP,
          lifecycleType: fP
        }
      }
      registerBeforeSendHook(PP) {
        var JP;
        this.beforeSendHook = JP => {
          var RP, AP;
          const fP = null === (RP = JP.meta.session) || void 0 === RP ? void 0 : RP.id;
          fP && !this.transports.isPaused() && PP(fP);
          const sP = null === (AP = JP.meta.session) || void 0 === AP ? void 0 : AP.attributes;
          if (sP && "true" === (null === sP || void 0 === sP ? void 0 : sP.isSampled)) {
            var SP;
            let PP = JSON.parse(JSON.stringify(JP));
            const RP = null === (SP = PP.meta.session) || void 0 === SP ? void 0 : SP.attributes;
            var GP;
            if (null === RP || void 0 === RP || delete RP.isSampled, 0 === Object.keys(null !== RP && void 0 !== RP ? RP : {}).length) null === (GP = PP.meta.session) || void 0 === GP || delete GP.attributes;
            return PP
          }
          return null
        }, null === (JP = this.transports) || void 0 === JP || JP.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var PP;
        this.logDebug("init session instrumentation");
        const JP = document.prerendering;
        var RP;
        if ((null === (PP = this.config.sessionTracking) || void 0 === PP ? void 0 : PP.enabled) && (JP || this.prerenderSession)) return null !== (RP = this.prerenderSession) && void 0 !== RP || (this.prerenderSession = new dJ(this.metas, this.transports, (PP => {
          this.prerenderSession = void 0, this.initializeSession(PP)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(PP) {
        const JP = this.config.sessionTracking;
        if (null === JP || void 0 === JP ? void 0 : JP.enabled) {
          var RP, AP;
          const fP = KJ(JP),
            sP = new fP(this);
          this.isAdoptingSession = sP.isAdopting, this.registerBeforeSendHook(sP.recordActivity);
          const {
            initialSession: SP,
            lifecycleType: GP
          } = this.createInitialSession(fP, JP, PP);
          fP.storeUserSession(SP);
          const lP = SP.sessionMeta;
          this.notifiedSession = lP, this.api.setSession(lP), this.captureListener = () => {
            this.transports.isPaused() || sP.updateSession({
              refreshActivity: !1
            })
          }, null === (RP = (AP = this.metas).addCaptureListener) || void 0 === RP || RP.call(AP, this.captureListener), GP === DJ && this.api.pushEvent(DJ, {}, void 0, {
            skipDedupe: !0
          }), GP === TJ && this.api.pushEvent(TJ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var PP, JP, RP;
        (null === (PP = this.prerenderSession) || void 0 === PP || PP.destroy(), this.captureListener) && (null === (JP = (RP = this.metas).removeCaptureListener) || void 0 === JP || JP.call(RP, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function fR(PP, JP, RP, AP) {
      const fP = {
        filename: PP || document.location.href,
        function: JP || "?"
      };
      return void 0 !== RP && (fP.lineno = RP), void 0 !== AP && (fP.colno = AP), fP
    }
    const sR = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      SR = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      GR = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      lR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      wR = "safari-extension",
      IR = "safari-web-extension",
      gR = /Minified React error #\d+;/i;

    function jR(PP, JP) {
      const RP = null === PP || void 0 === PP ? void 0 : PP.includes(wR),
        AP = !RP && (null === PP || void 0 === PP ? void 0 : PP.includes("safari-web-extension"));
      return RP || AP ? [(null === PP || void 0 === PP ? void 0 : PP.includes("@")) ? PP.split("@")[0] : PP, RP ? `${wR}:${JP}` : `${IR}:${JP}`] : [PP, JP]
    }
    const vR = 1024;

    function yR(PP) {
      let JP = [];
      PP.stacktrace ? JP = PP.stacktrace.split("\n").filter(((PP, JP) => JP % 2 === 0)) : PP.stack && (JP = PP.stack.split("\n"));
      const RP = JP.reduce(((JP, RP, AP) => {
        if (RP.length > vR) return JP;
        let fP, sP, SP, GP, lP;
        if (fP = sR.exec(RP)) {
          if (sP = fP[1], SP = fP[2], GP = fP[3], lP = fP[4], null === SP || void 0 === SP ? void 0 : SP.startsWith("eval")) {
            const PP = SR.exec(SP);
            PP && (SP = PP[1], GP = PP[2], lP = PP[3])
          }
          SP = (null === SP || void 0 === SP ? void 0 : SP.startsWith("address at ")) ? SP.substring(11) : SP, [sP, SP] = jR(sP, SP)
        } else if (fP = GR.exec(RP)) {
          if (sP = fP[1], SP = fP[3], GP = fP[4], lP = fP[5], SP && SP.includes(" > eval")) {
            const PP = lR.exec(SP);
            PP && (sP = sP || "eval", SP = PP[1], GP = PP[2])
          } else 0 === AP && !lP && TP(PP.columnNumber) && (lP = String(PP.columnNumber + 1));
          [sP, SP] = jR(sP, SP)
        }
        return (SP || sP) && JP.push(fR(SP, sP, GP ? Number(GP) : void 0, lP ? Number(lP) : void 0)), JP
      }), []);
      return gR.test(PP.message) ? RP.slice(1) : RP
    }

    function zR(PP) {
      return {
        frames: yR(PP)
      }
    }
    const pR = "http-request-start",
      xR = "http-request-end";
    var LR = class PP {
      constructor() {
        this.subscribers = []
      }
      subscribe(PP) {
        return this.subscribers.push(PP), {
          unsubscribe: () => this.unsubscribe(PP)
        }
      }
      unsubscribe(PP) {
        this.subscribers = this.subscribers.filter((JP => JP !== PP))
      }
      notify(PP) {
        this.subscribers.forEach((JP => JP(PP)))
      }
      first() {
        const JP = new PP,
          RP = PP => {
            JP.notify(PP), AP.unsubscribe()
          },
          AP = this.subscribe(RP),
          fP = JP.unsubscribe.bind(JP);
        return this.withUnsubscribeOverride(JP, fP, RP)
      }
      takeWhile(JP) {
        const RP = new PP,
          AP = PP => {
            JP(PP) ? RP.notify(PP) : RP.unsubscribe(AP)
          };
        this.subscribe(AP);
        const fP = RP.unsubscribe.bind(RP);
        return this.withUnsubscribeOverride(RP, fP, AP)
      }
      filter(JP) {
        const RP = new PP,
          AP = PP => {
            JP(PP) && RP.notify(PP)
          };
        this.subscribe(AP);
        const fP = RP.unsubscribe.bind(RP);
        return this.withUnsubscribeOverride(RP, fP, AP)
      }
      merge() {
        const JP = new PP,
          RP = [];
        for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
        fP.forEach((PP => {
          const AP = PP.subscribe((PP => {
            JP.notify(PP)
          }));
          RP.push(AP)
        }));
        const SP = JP.unsubscribeAll.bind(JP);
        return JP.unsubscribe = () => {
          RP.forEach((PP => PP.unsubscribe())), SP()
        }, JP
      }
      withUnsubscribeOverride(PP, JP, RP) {
        return PP.unsubscribe = PP => {
          JP(PP), this.unsubscribe(RP)
        }, PP
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let HR = function(PP) {
      return PP.TRACE = "trace", PP.DEBUG = "debug", PP.INFO = "info", PP.LOG = "log", PP.WARN = "warn", PP.ERROR = "error", PP
    }({});
    const ZR = "log",
      nR = ["trace", "debug", "info", "log", "warn", "error"];
    let DR, TR = !1;
    const hR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      aR = "Error",
      YR = PP => PP.map((PP => iP(PP) ? NJ(PP) : String(PP))).join(" ");

    function iR(PP) {
      let JP, RP, AP, fP, sP = [];
      if (kP(PP) && PP.error) JP = PP.error.message, RP = PP.error.name, sP = yR(PP.error);
      else if ((AP = qP(PP)) || eP(PP)) {
        const {
          name: fP,
          message: sP
        } = PP;
        RP = null !== fP && void 0 !== fP ? fP : AP ? "DOMError" : "DOMException", JP = sP ? `${RP}: ${sP}` : RP
      } else FP(PP) ? (RP = PP.name, JP = PP.message, sP = yR(PP)) : (iP(PP) || (fP = NP(PP))) && (RP = fP ? PP.constructor.name : void 0, JP = `Non-Error exception captured with keys: ${Object.keys(PP)}`);
      return [JP, RP, sP]
    }

    function WR(PP) {
      const [JP, RP, AP, fP, sP] = PP;
      let SP, GP, lP = [];
      const wP = DP(JP),
        IP = fR(RP, "?", AP, fP);
      return sP || !wP ? ([SP, GP, lP] = iR(null !== sP && void 0 !== sP ? sP : JP), 0 === lP.length && (lP = [IP])) : wP && ([SP, GP] = function(PP) {
        var JP, RP;
        const AP = PP.match(hR),
          fP = null !== (JP = null === AP || void 0 === AP ? void 0 : AP[1]) && void 0 !== JP ? JP : aR;
        return [null !== (RP = null === AP || void 0 === AP ? void 0 : AP[2]) && void 0 !== RP ? RP : PP, fP]
      }(JP), lP = [IP]), {
        value: SP,
        type: GP,
        stackFrames: lP
      }
    }

    function mR(PP, JP) {
      return FP(PP[0]) ? WR(PP) : {
        value: JP(PP)
      }
    }
    const OR = PP => PP.map((PP => {
      try {
        return String(PP)
      } catch (JP) {
        return ""
      }
    })).join(" ");
    var rR = class PP extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = RR, this.errorSerializer = OR
      }
      initialize() {
        var JP, RP;
        const AP = this.config.consoleInstrumentation,
          fP = (null === AP || void 0 === AP ? void 0 : AP.serializeErrors) || !!(null === AP || void 0 === AP ? void 0 : AP.errorSerializer);
        this.errorSerializer = fP ? null !== (JP = null === AP || void 0 === AP ? void 0 : AP.errorSerializer) && void 0 !== JP ? JP : YR : OR;
        const sP = null !== (RP = null === AP || void 0 === AP ? void 0 : AP.disabledLevels) && void 0 !== RP ? RP : PP.defaultDisabledLevels,
          SP = function(PP) {
            if (DR || (DR = new LR), !TR) {
              const JP = null !== PP && void 0 !== PP ? PP : uJ;
              nR.forEach((PP => {
                console[PP] = function() {
                  for (var RP, AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
                  DR.notify({
                    type: "console",
                    level: PP,
                    args: fP
                  }), null === (RP = JP[PP]) || void 0 === RP || RP.apply(console, fP)
                }
              })), TR = !0
            }
            return DR
          }(this.unpatchedConsole);
        this.subscription = SP.subscribe((JP => {
          let {
            level: RP,
            args: fP
          } = JP;
          if (!sP.includes(RP)) try {
            if (RP !== HR.ERROR || (null === AP || void 0 === AP ? void 0 : AP.consoleErrorAsLog))
              if (RP === HR.ERROR && (null === AP || void 0 === AP ? void 0 : AP.consoleErrorAsLog)) {
                const {
                  value: JP,
                  type: AP,
                  stackFrames: sP
                } = mR(fP, this.errorSerializer);
                this.api.pushLog(JP ? [PP.consoleErrorPrefix + JP] : fP, {
                  level: RP,
                  context: {
                    value: null !== JP && void 0 !== JP ? JP : "",
                    type: null !== AP && void 0 !== AP ? AP : "",
                    stackFrames: (null === sP || void 0 === sP ? void 0 : sP.length) ? YR(sP) : ""
                  }
                })
              } else this.api.pushLog(fP, {
                level: RP
              });
            else {
              const {
                value: JP,
                type: RP,
                stackFrames: AP
              } = mR(fP, this.errorSerializer);
              if (JP && !RP && !AP) return void this.api.pushError(new Error(PP.consoleErrorPrefix + JP));
              this.api.pushError(new Error(PP.consoleErrorPrefix + JP), {
                type: RP,
                stackFrames: AP
              })
            }
          } catch (SP) {
            this.logError(SP)
          }
        }))
      }
      destroy() {
        var PP;
        null === (PP = this.subscription) || void 0 === PP || PP.unsubscribe(), this.subscription = void 0
      }
    };
    rR.defaultDisabledLevels = [HR.DEBUG, HR.TRACE, HR.LOG], rR.consoleErrorPrefix = "console.error: ";
    const XR = [];
    var oR = class extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = RR
      }
      initialize() {
        this.logDebug("Initializing"),
          function(PP) {
            const JP = window.onerror;
            window.onerror = function() {
              for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
              try {
                const {
                  value: JP,
                  type: RP,
                  stackFrames: fP
                } = WR(AP), sP = AP[4];
                if (JP) {
                  const AP = {
                    type: RP,
                    stackFrames: fP
                  };
                  null != sP && (AP.originalError = sP), PP.pushError(new Error(JP), AP)
                }
              } finally {
                null === JP || void 0 === JP || JP.apply(window, AP)
              }
            }
          }(this.api),
          function(PP) {
            const JP = JP => {
              var RP;
              let AP, fP, sP = JP;
              if (sP.reason) sP = JP.reason;
              else if (null === (RP = JP.detail) || void 0 === RP ? void 0 : RP.reason) {
                var SP;
                sP = null === (SP = JP.detail) || void 0 === SP ? void 0 : SP.reason
              }
              let GP = [];
              XP(sP) ? (AP = `Non-Error promise rejection captured with value: ${String(sP)}`, fP = "UnhandledRejection") : [AP, fP, GP] = iR(sP), AP && PP.pushError(new Error(AP), {
                type: fP,
                stackFrames: GP
              })
            };
            window.addEventListener("unhandledrejection", JP), XR.push(JP)
          }(this.api)
      }
    };
    const NR = "unknown";
    var cR = class extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = RR, this.waitingForActivation = !1, this.sendViewChangedEvent = PP => {
          var JP;
          if (this.waitingForActivation || document.prerendering) return;
          const RP = PP.view;
          if (RP && RP.name !== (null === (JP = this.notifiedView) || void 0 === JP ? void 0 : JP.name)) {
            var AP, fP, sP;
            const PP = null !== (AP = null === (fP = this.notifiedView) || void 0 === fP ? void 0 : fP.name) && void 0 !== AP ? AP : NR;
            this.notifiedView = RP, this.api.pushEvent(nJ, {
              fromView: PP,
              toView: null !== (sP = RP.name) && void 0 !== sP ? sP : NR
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
    class FR {
      t;
      o = 0;
      i = [];
      l(PP) {
        if (PP.hadRecentInput) return;
        const JP = this.i[0],
          RP = this.i.at(-1);
        this.o && JP && RP && PP.startTime - RP.startTime < 1e3 && PP.startTime - JP.startTime < 5e3 ? (this.o += PP.value, this.i.push(PP)) : (this.o = PP.value, this.i = [PP]), this.t?.(PP)
      }
    }
    const kR = () => {
        const PP = performance.getEntriesByType("navigation")[0];
        if (PP && PP.responseStart > 0 && PP.responseStart < performance.now()) return PP
      },
      qR = PP => {
        if ("loading" === document.readyState) return "loading";
        const JP = kR();
        if (JP) {
          if (PP < JP.domInteractive) return "loading";
          if (0 === JP.domContentLoadedEventStart || PP < JP.domContentLoadedEventStart) return "dom-interactive";
          if (0 === JP.domComplete || PP < JP.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      eR = PP => {
        const JP = PP.nodeName;
        return 1 === PP.nodeType ? JP.toLowerCase() : JP.toUpperCase().replace(/^#/, "")
      },
      dR = PP => {
        let JP = "";
        try {
          for (; 9 !== PP?.nodeType;) {
            const RP = PP,
              AP = RP.id ? "#" + RP.id : [eR(RP), ...Array.from(RP.classList ?? []).sort()].join(".");
            if (JP.length + AP.length > 99) return JP || AP;
            if (JP = JP ? AP + ">" + JP : AP, RP.id) break;
            PP = RP.parentNode
          }
        } catch {}
        return JP
      },
      KR = new WeakMap;

    function BR(PP, JP) {
      let RP = KR.get(JP);
      return RP || (RP = new WeakMap, KR.set(JP, RP)), RP.get(PP) || RP.set(PP, new JP), RP.get(PP)
    }
    let QR = -1;
    const CR = () => QR,
      MR = PP => {
        addEventListener("pageshow", (JP => {
          JP.persisted && (QR = JP.timeStamp, PP(JP))
        }), !0)
      },
      UR = (PP, JP, RP, AP) => {
        let fP, sP;
        return SP => {
          JP.value >= 0 && (SP || AP) && (sP = JP.value - (fP ?? 0), (sP || void 0 === fP) && (fP = JP.value, JP.delta = sP, JP.rating = ((PP, JP) => PP > JP[1] ? "poor" : PP > JP[0] ? "needs-improvement" : "good")(JP.value, RP), PP(JP)))
        }
      },
      tR = PP => {
        requestAnimationFrame((() => requestAnimationFrame((() => PP()))))
      },
      bR = () => kR()?.activationStart ?? 0;
    let VR = -1;
    const ER = new Set,
      uR = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      PA = PP => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === PP.type)
            for (const PP of ER) PP();
          isFinite(VR) || (VR = "visibilitychange" === PP.type ? PP.timeStamp : 0, removeEventListener("prerenderingchange", PA, !0))
        }
      },
      JA = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (VR = 1 / 0), VR < 0) {
          const PP = bR(),
            JP = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((JP => "hidden" === JP.name && JP.startTime >= PP))?.startTime;
          VR = JP ?? uR(), addEventListener("visibilitychange", PA, !0), addEventListener("prerenderingchange", PA, !0), MR((() => {
            setTimeout((() => {
              VR = uR()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return VR
          },
          onHidden(PP) {
            ER.add(PP)
          }
        }
      },
      RA = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = arguments.length > 4 ? arguments[4] : void 0,
          sP = arguments.length > 5 ? arguments[5] : void 0,
          SP = arguments.length > 6 ? arguments[6] : void 0;
        const GP = kR(),
          lP = GP?.navigationId || 0;
        let wP = "navigate";
        return RP ? wP = RP : CR() >= 0 ? wP = "back-forward-cache" : GP && (document.prerendering || bR() > 0 ? wP = "prerender" : document.wasDiscarded ? wP = "restore" : GP.type && (wP = GP.type.replace(/_/g, "-"))), {
          name: PP,
          value: JP,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: wP,
          navigationId: AP || lP,
          navigationInteractionId: fP,
          navigationURL: sP || GP?.name,
          navigationStartTime: SP || 0
        }
      },
      AA = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const AP = PP.filter((PP => PerformanceObserver.supportedEntryTypes.includes(PP)));
          if (AP.length > 0) {
            const PP = new PerformanceObserver((PP => {
              queueMicrotask((() => {
                const RP = PP.getEntries();
                AP.length > 1 && RP.sort(((PP, JP) => PP.startTime + PP.duration - (JP.startTime + JP.duration))), JP(RP)
              }))
            }));
            for (const JP of AP) PP.observe({
              type: JP,
              buffered: !0,
              ...RP
            });
            return PP
          }
        } catch {}
      },
      fA = PP => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && PP && PP.reportSoftNavs,
      sA = (PP, JP) => {
        if (PP.set(JP.navigationId, JP), PP.size > 2) {
          const JP = PP.keys().next().value;
          void 0 !== JP && PP.delete(JP)
        }
      },
      SA = PP => {
        let JP = !1;
        return () => {
          JP || (PP(), JP = !0)
        }
      };
    class GA {
      u
    }
    const lA = PP => {
        document.prerendering ? addEventListener("prerenderingchange", PP, !0) : PP()
      },
      wA = [1800, 3e3],
      IA = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = fA(JP);
        lA((() => {
          const AP = BR(JP, GA),
            fP = JA();
          let sP, SP = RA("FCP");
          const GP = AA(["paint"], (PP => {
            for (const JP of PP) "first-contentful-paint" === JP.name && (GP.disconnect(), JP.startTime < fP.firstHiddenTime && (SP.value = Math.max(JP.startTime - bR(), 0), SP.entries.push(JP), SP.navigationId = JP.navigationId || SP.navigationId, sP(!0)))
          }));
          GP && (sP = UR(PP, SP, wA, JP.reportAllChanges), MR((RP => {
            SP = RA("FCP", -1, "back-forward-cache", SP.navigationId, SP.navigationInteractionId, SP.navigationURL, CR()), sP = UR(PP, SP, wA, JP.reportAllChanges), tR((() => {
              SP.value = performance.now() - RP.timeStamp, sP(!0)
            }))
          }))), RP && AA(["soft-navigation"], (RP => {
            RP.forEach((RP => {
              AP.u && RP.navigationId && sA(AP.u, RP);
              const fP = Math.max((RP.presentationTime || RP.paintTime || 0) - RP.startTime, 0);
              SP = RA("FCP", fP, "soft-navigation", RP.navigationId, RP.interactionId, RP.name, RP.startTime), sP = UR(PP, SP, wA, JP.reportAllChanges), sP(!0)
            }))
          }), JP)
        }))
      },
      gA = [.1, .25],
      jA = PP => PP.find((PP => 1 === PP.node?.nodeType)) || PP[0];
    let vA = 0,
      yA = 1 / 0,
      zA = 0;
    const pA = PP => {
      for (const JP of PP) JP.interactionId && (yA = Math.min(yA, JP.interactionId), zA = Math.max(zA, JP.interactionId), vA = zA ? (zA - yA) / 7 + 1 : 0)
    };
    let xA;
    const LA = () => xA ? vA : performance.interactionCount ?? 0;
    class HA {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return LA() - this.h
      }
      D() {
        this.h = LA(), this.v.length = 0, this.p.clear()
      }
      S(PP) {
        const JP = this.T(),
          RP = Math.min(this.v.length - 1, Math.floor(JP / 50));
        return !JP || -1 !== RP || "soft-navigation" !== PP && "back-forward-cache" !== PP ? this.v[RP] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(PP) {
        if (this.m?.(PP), !PP.interactionId) return;
        const JP = this.v.at(-1);
        let RP = this.p.get(PP.interactionId);
        if (RP || this.v.length < 10 || PP.duration > JP.k) {
          if (RP ? PP.duration > RP.k ? (RP.entries = [PP], RP.k = PP.duration) : PP.duration === RP.k && PP.startTime === RP.entries[0].startTime && RP.entries.push(PP) : (RP = {
              id: PP.interactionId,
              entries: [PP],
              k: PP.duration
            }, this.p.set(RP.id, RP), this.v.push(RP)), this.v.sort(((PP, JP) => JP.k - PP.k)), this.v.length > 10) {
            const PP = this.v.splice(10);
            for (const JP of PP) this.p.delete(JP.id)
          }
          this.M?.(RP)
        }
      }
    }
    const ZA = PP => {
        const JP = "requestIdleCallback" in globalThis ? 1e3 : 0,
          RP = globalThis.requestIdleCallback || setTimeout,
          AP = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) PP();
        else {
          const fP = SA(PP);
          let sP = -1;
          const SP = () => {
            AP(sP), fP()
          };
          addEventListener("visibilitychange", SP, {
            once: !0,
            capture: !0
          }), sP = RP((() => {
            removeEventListener("visibilitychange", SP, {
              capture: !0
            }), fP()
          }), {
            timeout: JP
          })
        }
      },
      nA = [200, 500],
      DA = function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = BR(JP = Object.assign({}, JP), HA);
        let AP = [],
          fP = [],
          sP = 0;
        const SP = new WeakMap,
          GP = new WeakMap;
        let lP = !1;
        const wP = () => {
            lP || (lP = !0, ZA(IP))
          },
          IP = () => {
            const PP = new Set(RP.v.map((PP => SP.get(PP.entries[0])))),
              JP = fP.length - 10;
            fP = fP.filter(((RP, AP) => AP >= JP || PP.has(RP)));
            const GP = new Set;
            for (const RP of fP) {
              const PP = gP(RP.startTime, RP.processingEnd);
              for (const JP of PP) GP.add(JP)
            }
            const wP = AP.length - 10;
            AP = AP.filter(((PP, JP) => GP.has(PP) || JP >= wP && PP.startTime > sP)), lP = !1
          };
        RP.m = PP => {
          const RP = PP.startTime + PP.duration;
          let AP;
          sP = Math.max(sP, PP.processingEnd);
          for (let sP = fP.length - 1; sP >= 0; sP--) {
            const SP = fP[sP];
            if (Math.abs(RP - SP.renderTime) <= 8) {
              AP = SP, AP.startTime = Math.min(PP.startTime, AP.startTime), AP.processingStart = Math.min(PP.processingStart, AP.processingStart), AP.processingEnd = Math.max(PP.processingEnd, AP.processingEnd), JP.includeProcessedEventEntries && AP.entries.push(PP);
              break
            }
          }
          AP || (AP = {
            startTime: PP.startTime,
            processingStart: PP.processingStart,
            processingEnd: PP.processingEnd,
            renderTime: RP,
            entries: JP.includeProcessedEventEntries ? [PP] : []
          }, fP.push(AP)), PP.interactionId && SP.set(PP, AP), wP()
        }, RP.M = PP => {
          if (!GP.get(PP)) {
            const RP = PP.entries.find((PP => PP.target))?.target;
            if (RP) {
              const AP = JP.generateTarget?.(RP) ?? dR(RP);
              GP.set(PP, AP)
            } else {
              const JP = PP.entries.find((PP => PP.targetSelector))?.targetSelector;
              JP && GP.set(PP, JP)
            }
          }
        };
        const gP = (PP, JP) => {
          const RP = [];
          for (const fP of AP)
            if (!(fP.startTime + fP.duration < PP)) {
              if (fP.startTime > JP) break;
              RP.push(fP)
            } return RP
        };
        AA(["long-animation-frame"], (PP => {
            AP = AP.concat(PP), wP()
          }), JP),
          function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const RP = JA();
            lA((() => {
              "interactionCount" in performance || xA || (xA = AA(["event"], pA, {
                durationThreshold: 0
              }));
              let AP, fP = RA("INP");
              const sP = BR(JP, HA),
                SP = (RP, SP, GP, lP, wP) => {
                  sP.D(), fP = RA("INP", -1, RP, SP, GP, lP, wP), AP = UR(PP, fP, nA, JP.reportAllChanges)
                },
                GP = () => {
                  const PP = sP.S(fP.navigationType);
                  PP && PP.k !== fP.value && (fP.value = PP.k, fP.entries = PP.entries, AP())
                },
                lP = PP => {
                  GP(), AP(!0), SP("soft-navigation", PP.navigationId, PP.interactionId, PP.name, PP.startTime)
                },
                wP = function(PP) {
                  let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ZA((() => {
                    for (const JP of PP) "soft-navigation" !== JP.entryType ? sP.l(JP) : lP(JP);
                    GP(), JP && AP(!0)
                  }))
                },
                IP = ["event", "first-input"];
              fA(JP) && IP.push("soft-navigation");
              const gP = AA(IP, wP, {
                ...JP,
                durationThreshold: JP.durationThreshold ?? 40
              });
              AP = UR(PP, fP, nA, JP.reportAllChanges), gP && (RP.onHidden((() => {
                wP(gP.takeRecords(), !0)
              })), MR((() => {
                SP("back-forward-cache", fP.navigationId, fP.navigationInteractionId, fP.navigationURL, CR())
              })))
            }))
          }((JP => {
            PP((PP => {
              if (0 === PP.entries.length) {
                const JP = PP.navigationStartTime || 0,
                  RP = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: PP.value,
                    loadState: qR(JP)
                  };
                return Object.assign(PP, {
                  attribution: RP
                })
              }
              const JP = PP.entries[0],
                AP = SP.get(JP),
                fP = Math.max(AP.processingStart, JP.startTime),
                sP = Math.max(JP.startTime + JP.duration, fP),
                lP = Math.min(AP.processingEnd, sP),
                wP = AP.entries.sort(((PP, JP) => PP.processingStart - JP.processingStart)),
                IP = gP(JP.startTime, lP),
                jP = RP.p.get(JP.interactionId),
                vP = {
                  interactionTarget: GP.get(jP),
                  interactionType: JP.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: JP.startTime,
                  nextPaintTime: sP,
                  processedEventEntries: wP,
                  longAnimationFrameEntries: IP,
                  inputDelay: fP - JP.startTime,
                  processingDuration: lP - fP,
                  presentationDelay: sP - lP,
                  loadState: qR(JP.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (PP => {
                const JP = PP.interactionTime,
                  RP = PP.nextPaintTime;
                if (!PP.longAnimationFrameEntries?.length || !JP || !RP) return;
                const AP = PP.inputDelay,
                  fP = PP.processingDuration;
                let sP, SP, GP = 0,
                  lP = 0,
                  wP = 0,
                  IP = 0;
                for (const vP of PP.longAnimationFrameEntries) {
                  lP = lP + vP.startTime + vP.duration - vP.styleAndLayoutStart;
                  for (const PP of vP.scripts) {
                    const RP = PP.startTime + PP.duration;
                    if (RP < JP) continue;
                    const wP = RP - Math.max(JP, PP.startTime),
                      gP = PP.duration ? wP / PP.duration * PP.forcedStyleAndLayoutDuration : 0;
                    GP += wP - gP, lP += gP, wP > IP && (SP = PP.startTime < JP + AP ? "input-delay" : PP.startTime >= JP + AP + fP ? "presentation-delay" : "processing-duration", sP = PP, IP = wP)
                  }
                }
                const gP = PP.longAnimationFrameEntries.at(-1),
                  jP = gP ? gP.startTime + gP.duration : 0;
                jP >= JP + AP + fP && (wP = RP - jP), sP && SP && (PP.longestScript = {
                  entry: sP,
                  subpart: SP,
                  intersectingDuration: IP
                }), PP.totalScriptDuration = GP, PP.totalStyleAndLayoutDuration = lP, PP.totalPaintDuration = wP, PP.totalUnattributedDuration = RP - JP - GP - lP - wP
              })(vP), Object.assign(PP, {
                attribution: vP
              })
            })(JP))
          }), JP)
      };
    class TA {
      m;
      u;
      l(PP) {
        this.m?.(PP)
      }
    }
    const hA = [2500, 4e3];
    let aA = 50;
    const YA = [];
    AA(["resource"], (PP => {
      for (const JP of PP) YA.push(JP), YA.length > aA && YA.shift()
    }));
    const iA = [800, 1800],
      WA = PP => {
        document.prerendering ? lA((() => WA(PP))) : "complete" !== document.readyState ? addEventListener("load", (() => WA(PP)), !0) : setTimeout(PP)
      },
      mA = "load_state",
      OA = "time_to_first_byte";
    var rA = class {
        constructor(PP, JP) {
          this.corePushMeasurement = PP, this.webVitalConfig = JP
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var PP;
          ! function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const RP = BR(JP = Object.assign({}, JP), FR),
              AP = new WeakMap;
            RP.t = PP => {
                if (PP?.sources?.length) {
                  const RP = jA(PP.sources),
                    fP = RP?.node;
                  if (fP) {
                    const PP = JP.generateTarget?.(fP) ?? dR(fP);
                    AP.set(RP, PP)
                  }
                }
              },
              function(PP) {
                let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const RP = JA();
                IA(SA((() => {
                  let AP, fP = RA("CLS", 0);
                  const sP = BR(JP, FR),
                    SP = (RP, SP, GP, lP, wP) => {
                      fP = RA("CLS", 0, RP, SP, GP, lP, wP), sP.o = 0, AP = UR(PP, fP, gA, JP.reportAllChanges)
                    },
                    GP = function() {
                      let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      sP.o > fP.value && (fP.value = sP.o, fP.entries = sP.i), AP(PP)
                    },
                    lP = PP => {
                      GP(!0), SP("soft-navigation", PP.navigationId, PP.interactionId, PP.name, PP.startTime)
                    },
                    wP = PP => {
                      for (const JP of PP) "soft-navigation" !== JP.entryType ? sP.l(JP) : lP(JP);
                      GP()
                    },
                    IP = ["layout-shift"];
                  fA(JP) && IP.push("soft-navigation");
                  const gP = AA(IP, wP);
                  gP && (AP = UR(PP, fP, gA, JP.reportAllChanges), RP.onHidden((() => {
                    wP(gP.takeRecords()), AP(!0)
                  })), MR((() => {
                    SP("back-forward-cache", fP.navigationId, fP.navigationInteractionId, fP.navigationURL, CR()), tR(AP)
                  })), setTimeout(AP))
                })))
              }((JP => {
                PP((PP => {
                  let JP = {};
                  if (PP.entries.length) {
                    const RP = PP.entries.reduce(((PP, JP) => PP.value > JP.value ? PP : JP));
                    if (RP?.sources?.length) {
                      const PP = jA(RP.sources);
                      PP && (JP = {
                        largestShiftTarget: AP.get(PP),
                        largestShiftTime: RP.startTime,
                        largestShiftValue: RP.value,
                        largestShiftSource: PP,
                        largestShiftEntry: RP,
                        loadState: qR(RP.startTime)
                      })
                    }
                  }
                  return Object.assign(PP, {
                    attribution: JP
                  })
                })(JP))
              }), JP)
          }((PP => {
            const {
              loadState: JP,
              largestShiftValue: RP,
              largestShiftTime: AP,
              largestShiftTarget: fP
            } = PP.attribution, sP = this.buildInitialValues(PP);
            this.addIfPresent(sP, "largest_shift_value", RP), this.addIfPresent(sP, "largest_shift_time", AP);
            const SP = this.buildInitialContext(PP);
            this.addIfPresent(SP, mA, JP), this.addIfPresent(SP, "largest_shift_target", fP), this.pushMeasurement(sP, SP)
          }), {
            reportAllChanges: null === (PP = this.webVitalConfig) || void 0 === PP ? void 0 : PP.reportAllChanges
          })
        }
        measureFCP() {
          var PP;
          ! function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const RP = BR(JP = Object.assign({}, JP), GA);
            fA(JP) && (RP.u = new Map), IA((JP => {
              PP((PP => {
                let JP = {
                  timeToFirstByte: 0,
                  firstByteToFCP: PP.value,
                  loadState: qR(CR())
                };
                if ("soft-navigation" !== PP.navigationType) {
                  if (PP.entries.length) {
                    const RP = kR(),
                      AP = PP.entries.at(-1);
                    if (RP) {
                      const fP = RP.responseStart,
                        sP = RP.activationStart || 0,
                        SP = Math.max(0, fP - sP);
                      JP = {
                        timeToFirstByte: SP,
                        firstByteToFCP: PP.value - SP,
                        loadState: qR(PP.entries[0].startTime),
                        navigationEntry: RP,
                        fcpEntry: AP
                      }
                    }
                  }
                } else {
                  const AP = RP.u?.get(PP.navigationId);
                  AP && (JP = {
                    timeToFirstByte: 0,
                    firstByteToFCP: PP.value,
                    loadState: "complete",
                    navigationEntry: AP
                  })
                }
                return Object.assign(PP, {
                  attribution: JP
                })
              })(JP))
            }), JP)
          }((PP => {
            const {
              firstByteToFCP: JP,
              timeToFirstByte: RP,
              loadState: AP
            } = PP.attribution, fP = this.buildInitialValues(PP);
            this.addIfPresent(fP, "first_byte_to_fcp", JP), this.addIfPresent(fP, OA, RP);
            const sP = this.buildInitialContext(PP);
            this.addIfPresent(sP, mA, AP), this.pushMeasurement(fP, sP)
          }), {
            reportAllChanges: null === (PP = this.webVitalConfig) || void 0 === PP ? void 0 : PP.reportAllChanges
          })
        }
        measureINP() {
          var PP;
          DA((PP => {
            var JP;
            const {
              interactionTime: RP,
              presentationDelay: AP,
              inputDelay: fP,
              processingDuration: sP,
              nextPaintTime: SP,
              loadState: GP,
              interactionTarget: lP,
              interactionType: wP,
              totalScriptDuration: IP,
              totalStyleAndLayoutDuration: gP,
              totalPaintDuration: jP,
              totalUnattributedDuration: vP,
              longestScript: yP
            } = PP.attribution, zP = this.buildInitialValues(PP);
            this.addIfPresent(zP, "interaction_time", RP), this.addIfPresent(zP, "presentation_delay", AP), this.addIfPresent(zP, "input_delay", fP), this.addIfPresent(zP, "processing_duration", sP), this.addIfPresent(zP, "next_paint_time", SP), this.addNumberIfDefined(zP, "total_script_duration", IP), this.addNumberIfDefined(zP, "total_style_and_layout_duration", gP), this.addNumberIfDefined(zP, "total_paint_duration", jP), this.addNumberIfDefined(zP, "total_unattributed_duration", vP), this.addNumberIfDefined(zP, "longest_script_intersecting_duration", null === yP || void 0 === yP ? void 0 : yP.intersectingDuration);
            const pP = this.buildInitialContext(PP);
            this.addIfPresent(pP, mA, GP), this.addIfPresent(pP, "interaction_target", lP), this.addIfPresent(pP, "interaction_type", wP), this.addIfPresent(pP, "longest_script_subpart", null === yP || void 0 === yP ? void 0 : yP.subpart), this.addIfPresent(pP, "longest_script_invoker_type", null === yP || void 0 === yP ? void 0 : yP.entry.invokerType), (null === (JP = this.webVitalConfig) || void 0 === JP ? void 0 : JP.trackAttributionSources) && (this.addIfPresent(pP, "longest_script_invoker", null === yP || void 0 === yP ? void 0 : yP.entry.invoker), this.addIfPresent(pP, "longest_script_source_url", null === yP || void 0 === yP ? void 0 : yP.entry.sourceURL), this.addIfPresent(pP, "longest_script_source_function_name", null === yP || void 0 === yP ? void 0 : yP.entry.sourceFunctionName), this.addIfPresent(pP, "longest_script_source_char_position", void 0 !== (null === yP || void 0 === yP ? void 0 : yP.entry.sourceCharPosition) ? String(yP.entry.sourceCharPosition) : void 0)), this.pushMeasurement(zP, pP)
          }), {
            reportAllChanges: null === (PP = this.webVitalConfig) || void 0 === PP ? void 0 : PP.reportAllChanges
          })
        }
        measureLCP() {
          var PP;
          ! function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (JP = Object.assign({}, JP)).resourceBufferSize && (aA = JP.resourceBufferSize);
            const RP = BR(JP, TA),
              AP = new WeakMap;
            fA(JP) && (RP.u = new Map), RP.m = PP => {
                const RP = PP.element;
                if (RP) {
                  const fP = JP.generateTarget?.(RP) ?? dR(RP);
                  AP.set(PP, fP)
                } else PP.id && AP.set(PP, `#${PP.id}`)
              },
              function(PP) {
                let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  RP = !1;
                const AP = fA(JP);
                lA((() => {
                  let fP, sP = JA(),
                    SP = RA("LCP");
                  const GP = BR(JP, TA),
                    lP = (AP, GP, lP, wP, IP) => {
                      SP = RA("LCP", -1, AP, GP, lP, wP, IP), fP = UR(PP, SP, hA, JP.reportAllChanges), RP = !1, "soft-navigation" === AP && (sP = JA(!0))
                    },
                    wP = PP => {
                      GP.u && PP.navigationId && sA(GP.u, PP), RP || fP(!0), lP("soft-navigation", PP.navigationId, PP.interactionId, PP.name, PP.startTime);
                      const JP = PP.getLargestInteractionContentfulPaint?.();
                      JP && IP([JP])
                    },
                    IP = PP => {
                      JP.reportAllChanges || AP || (PP = PP.slice(-1));
                      for (const JP of PP) {
                        if (!JP) continue;
                        if ("soft-navigation" === JP.entryType) {
                          wP(JP);
                          continue
                        }
                        let PP = 0,
                          RP = [],
                          AP = JP.startTime;
                        if ("largest-contentful-paint" === JP.entryType) PP = Math.max(JP.startTime - bR(), 0), GP.l(JP), RP = [JP];
                        else if ("interaction-contentful-paint" === JP.entryType) {
                          const fP = JP;
                          if (!SP.navigationId) continue;
                          if ("interactionId" in fP && fP.interactionId != SP.navigationInteractionId) continue;
                          AP = fP.largestContentfulPaint?.renderTime || 0, PP = Math.max(AP - JP.startTime, 0), fP.largestContentfulPaint && (GP.l(fP.largestContentfulPaint), RP = [fP.largestContentfulPaint])
                        }
                        AP < sP.firstHiddenTime && (SP.value = PP, SP.entries = RP, fP())
                      }
                    },
                    gP = ["largest-contentful-paint"];
                  AP && gP.push("interaction-contentful-paint", "soft-navigation");
                  const jP = AA(gP, IP);
                  if (jP) {
                    fP = UR(PP, SP, hA, JP.reportAllChanges);
                    const sP = ["keydown", "click", "visibilitychange"],
                      GP = PP => {
                        if (PP.isTrusted && !RP) {
                          const PP = SP.id;
                          ZA((() => {
                            if (!RP) {
                              if (!AP) {
                                jP.disconnect();
                                for (const PP of sP) removeEventListener(PP, GP, {
                                  capture: !0
                                })
                              }
                              PP === SP.id && (RP = !0, fP(!0))
                            }
                          }))
                        }
                      };
                    for (const PP of sP) addEventListener(PP, GP, {
                      capture: !0
                    });
                    MR((AP => {
                      lP("back-forward-cache", SP.navigationId, SP.navigationInteractionId, SP.navigationURL, CR()), fP = UR(PP, SP, hA, JP.reportAllChanges), tR((() => {
                        SP.value = performance.now() - AP.timeStamp, RP = !0, fP(!0)
                      }))
                    }))
                  }
                }))
              }((JP => {
                PP((PP => {
                  let JP = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: PP.value
                  };
                  if (PP.entries.length) {
                    const fP = PP.entries.at(-1),
                      sP = PP => PP.name === fP.url && (PP.requestStart || PP.startTime) <= fP.startTime,
                      SP = fP.url && (YA.findLast(sP) || performance.getEntriesByType("resource").findLast(sP));
                    let GP;
                    JP.target = AP.get(fP), JP.lcpEntry = fP, fP.url && (JP.url = fP.url), SP && (JP.lcpResourceEntry = SP);
                    let lP = 0,
                      wP = 0;
                    if ("soft-navigation" !== PP.navigationType ? (GP = kR(), lP = GP?.activationStart ?? 0, wP = GP?.responseStart ?? 0) : (lP = PP.navigationStartTime || 0, GP = RP.u?.get(PP.navigationId)), GP) {
                      const RP = Math.max(0, wP - lP),
                        AP = Math.max(RP, SP ? (SP.requestStart || SP.startTime) - lP : 0),
                        fP = Math.min(PP.value, Math.max(AP, SP ? SP.responseEnd - lP : 0));
                      JP = {
                        ...JP,
                        timeToFirstByte: RP,
                        resourceLoadDelay: AP - RP,
                        resourceLoadDuration: fP - AP,
                        elementRenderDelay: PP.value - fP,
                        navigationEntry: GP
                      }
                    }
                  }
                  return Object.assign(PP, {
                    attribution: JP
                  })
                })(JP))
              }), JP)
          }((PP => {
            var JP;
            const {
              elementRenderDelay: RP,
              resourceLoadDelay: AP,
              resourceLoadDuration: fP,
              timeToFirstByte: sP,
              target: SP,
              url: GP,
              lcpResourceEntry: lP
            } = PP.attribution, wP = this.buildInitialValues(PP);
            this.addIfPresent(wP, "element_render_delay", RP), this.addIfPresent(wP, "resource_load_delay", AP), this.addIfPresent(wP, "resource_load_duration", fP), this.addIfPresent(wP, OA, sP);
            const IP = this.buildInitialContext(PP);
            this.addIfPresent(IP, "element", SP), (null === (JP = this.webVitalConfig) || void 0 === JP ? void 0 : JP.trackAttributionSources) && (this.addIfPresent(IP, "resource_url", GP), this.addIfPresent(IP, "resource_delivery_type", null === lP || void 0 === lP ? void 0 : lP.deliveryType), this.addIfPresent(IP, "resource_initiator_type", null === lP || void 0 === lP ? void 0 : lP.initiatorType)), this.pushMeasurement(wP, IP)
          }), {
            reportAllChanges: null === (PP = this.webVitalConfig) || void 0 === PP ? void 0 : PP.reportAllChanges
          })
        }
        measureTTFB() {
          var PP;
          ! function(PP) {
            ! function(PP) {
              let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const RP = fA(JP);
              let AP = RA("TTFB"),
                fP = UR(PP, AP, iA, JP.reportAllChanges);
              WA((() => {
                const sP = kR();
                if (sP) {
                  const SP = sP.responseStart;
                  AP.value = Math.max(SP - bR(), 0), AP.entries = [sP], fP(!0), MR((() => {
                    AP = RA("TTFB", 0, "back-forward-cache", AP.navigationId, AP.navigationInteractionId, AP.navigationURL, CR()), fP = UR(PP, AP, iA, JP.reportAllChanges), fP(!0)
                  })), RP && AA(["soft-navigation"], (RP => {
                    RP.forEach((RP => {
                      RP.navigationId && (AP = RA("TTFB", 0, "soft-navigation", RP.navigationId, RP.interactionId, RP.name, RP.startTime), AP.entries = [RP], fP = UR(PP, AP, iA, JP.reportAllChanges), fP(!0))
                    }))
                  }), JP)
                }
              }))
            }((JP => {
              PP((PP => {
                const JP = PP.entries[0];
                let RP = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: JP
                };
                if (PP.entries.length && JP instanceof PerformanceNavigationTiming) {
                  const AP = JP.activationStart || 0,
                    fP = Math.max((JP.workerStart || JP.fetchStart || 0) - AP, 0),
                    sP = Math.max(JP.domainLookupStart - AP, 0),
                    SP = Math.max(JP.connectStart - AP, 0),
                    GP = Math.max(JP.connectEnd - AP, 0);
                  RP = {
                    waitingDuration: fP,
                    cacheDuration: sP - fP,
                    dnsDuration: SP - sP,
                    connectionDuration: GP - SP,
                    requestDuration: PP.value - GP,
                    navigationEntry: JP
                  }
                }
                return Object.assign(PP, {
                  attribution: RP
                })
              })(JP))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((PP => {
            const {
              dnsDuration: JP,
              connectionDuration: RP,
              requestDuration: AP,
              waitingDuration: fP,
              cacheDuration: sP
            } = PP.attribution, SP = this.buildInitialValues(PP);
            this.addIfPresent(SP, "dns_duration", JP), this.addIfPresent(SP, "connection_duration", RP), this.addIfPresent(SP, "request_duration", AP), this.addIfPresent(SP, "waiting_duration", fP), this.addIfPresent(SP, "cache_duration", sP);
            const GP = this.buildInitialContext(PP);
            this.pushMeasurement(SP, GP)
          }), {
            reportAllChanges: null === (PP = this.webVitalConfig) || void 0 === PP ? void 0 : PP.reportAllChanges
          })
        }
        buildInitialValues(PP) {
          return {
            [PP.name.toLowerCase()]: PP.value,
            delta: PP.delta
          }
        }
        buildInitialContext(PP) {
          var JP;
          const RP = null !== (JP = PJ("com.grafana.faro.lastNavigationId", VP)) && void 0 !== JP ? JP : NR;
          return {
            id: PP.id,
            rating: PP.rating,
            navigation_type: PP.navigationType,
            navigation_entry_id: RP
          }
        }
        pushMeasurement(PP, JP) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: PP
          }, {
            context: JP
          })
        }
        addIfPresent(PP, JP, RP) {
          RP && (PP[JP] = RP)
        }
        addNumberIfDefined(PP, JP, RP) {
          void 0 !== RP && (PP[JP] = RP)
        }
      },
      XA = class extends JR {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = RR
        }
        initialize() {
          this.logDebug("Initializing"), new rA(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const oA = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function NA() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const JP of PP)
        if ("traceparent" === JP.name) {
          if (!oA.test(JP.description)) continue;
          const [, PP, RP] = JP.description.split("-");
          if (null != PP && null != RP) return {
            traceId: PP,
            spanId: RP
          };
          break
        }
    }

    function cA(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: RP,
        monoNow: AP
      } = JP;
      return Math.min(RP, RP - (AP - PP))
    }

    function FA(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [RP, AP] of Object.entries(JP)) {
        const JP = PP[RP];
        return null != JP && (mP(AP) ? AP.includes(JP) : JP === AP)
      }
      return !0
    }

    function kA(PP) {
      const {
        connectEnd: JP,
        connectStart: RP,
        decodedBodySize: AP,
        domainLookupEnd: fP,
        domainLookupStart: sP,
        duration: SP,
        encodedBodySize: GP,
        fetchStart: lP,
        initiatorType: wP,
        name: IP,
        nextHopProtocol: gP,
        redirectEnd: jP,
        redirectStart: vP,
        renderBlockingStatus: yP,
        requestStart: zP,
        responseEnd: pP,
        responseStart: xP,
        responseStatus: LP,
        secureConnectionStart: HP,
        transferSize: ZP,
        workerStart: nP
      } = PP;
      return {
        name: IP,
        httpHost: eA(IP),
        duration: dA(SP),
        tcpHandshakeTime: dA(JP - RP),
        dnsLookupTime: dA(fP - sP),
        tlsNegotiationTime: dA(JP - HP),
        responseStatus: dA(LP),
        redirectTime: dA(jP - vP),
        requestTime: dA(xP - zP),
        responseTime: dA(pP - xP),
        fetchTime: dA(pP - lP),
        serviceWorkerTime: dA(nP > 0 ? lP - nP : 0),
        decodedBodySize: dA(AP),
        encodedBodySize: dA(GP),
        cacheHitStatus: function() {
          let PP = "fullLoad";
          0 === ZP ? AP > 0 && (PP = "cache") : null != LP ? 304 === LP && (PP = "conditionalFetch") : GP > 0 && ZP < GP && (PP = "conditionalFetch");
          return PP
        }(),
        renderBlockingStatus: dA(yP),
        protocol: gP,
        initiatorType: wP,
        visibilityState: document.visibilityState,
        ttfb: dA(xP - zP),
        transferSize: dA(ZP)
      }
    }

    function qA(PP) {
      const {
        activationStart: JP,
        domComplete: RP,
        domContentLoadedEventEnd: AP,
        domContentLoadedEventStart: fP,
        domInteractive: sP,
        fetchStart: SP,
        loadEventEnd: GP,
        loadEventStart: lP,
        responseStart: wP,
        type: IP
      } = PP, gP = function() {
        var PP;
        return null != (null === (PP = performance.timing) || void 0 === PP ? void 0 : PP.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return IJ(IJ({}, kA(PP)), {}, {
        pageLoadTime: dA(RP - SP),
        documentParsingTime: dA(gP ? sP - gP : null),
        domProcessingTime: dA(RP - sP),
        domContentLoadHandlerTime: dA(AP - fP),
        onLoadTime: dA(GP - lP),
        ttfb: dA(Math.max(wP - (null !== JP && void 0 !== JP ? JP : 0), 0)),
        type: IP
      })
    }

    function eA(PP) {
      try {
        return new URL(PP).host || NR
      } catch (JP) {
        return NR
      }
    }

    function dA(PP) {
      return null == PP ? NR : "number" === typeof PP ? Math.round(PP > 0 ? PP : 0).toString() : PP.toString()
    }
    const KA = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function BA(PP, JP, RP, AP, fP, sP, SP) {
      try {
        var GP = PP[sP](SP),
          lP = GP.value
      } catch (PP) {
        return void RP(PP)
      }
      GP.done ? JP(lP) : Promise.resolve(lP).then(AP, fP)
    }

    function QA(PP) {
      return function() {
        var JP = this,
          RP = arguments;
        return new Promise((function(AP, fP) {
          var sP = PP.apply(JP, RP);

          function SP(PP) {
            BA(sP, AP, fP, SP, GP, "next", PP)
          }

          function GP(PP) {
            BA(sP, AP, fP, SP, GP, "throw", PP)
          }
          SP(void 0)
        }))
      }
    }
    const CA = new LR;
    var MA = class extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = RR
      }
      initialize() {
        var PP = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let JP = !1;
        const RP = () => {
          ! function(PP) {
            if ("complete" === document.readyState) PP();
            else {
              const JP = () => {
                "complete" === document.readyState && (PP(), document.removeEventListener("readystatechange", JP))
              };
              document.addEventListener("readystatechange", JP)
            }
          }(QA((function*() {
            if (JP) return;
            const RP = PP.api.pushEvent,
              {
                faroNavigationId: AP
              } = yield function(PP) {
                let JP;
                const RP = new Promise((PP => {
                  JP = PP
                }));
                return new PerformanceObserver((RP => {
                  var AP;
                  const [fP] = RP.getEntries();
                  if (null == fP || tP(fP.name)) return;
                  const sP = fP.toJSON();
                  let SP = NA(null === sP || void 0 === sP ? void 0 : sP.serverTiming);
                  const GP = null !== (AP = PJ("com.grafana.faro.lastNavigationId", VP)) && void 0 !== AP ? AP : NR,
                    lP = IJ(IJ({}, qA(sP)), {}, {
                      faroNavigationId: xJ(),
                      faroPreviousNavigationId: GP
                    });
                  JJ("com.grafana.faro.lastNavigationId", lP.faroNavigationId, VP), PP("faro.performance.navigation", lP, void 0, {
                    spanContext: SP,
                    timestampOverwriteMs: cA(sP.startTime)
                  }), JP(lP)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), RP
              }(RP);
            JP || null == AP || function(PP, JP, RP, AP) {
              const fP = AP.trackResources;
              new PerformanceObserver((AP => {
                const sP = AP.getEntries(),
                  SP = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const GP of sP) {
                  if (tP(GP.name)) continue;
                  null === RP || void 0 === RP || RP.notify({
                    type: "resource"
                  });
                  const AP = GP.toJSON();
                  let sP = NA(null === AP || void 0 === AP ? void 0 : AP.serverTiming);
                  (null == fP && FA(AP, KA) || fP) && JP("faro.performance.resource", IJ(IJ({}, kA(AP)), {}, {
                    faroNavigationId: PP,
                    faroResourceId: xJ()
                  }), void 0, {
                    spanContext: sP,
                    timestampOverwriteMs: cA(AP.startTime, SP)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(AP, RP, CA, PP.config)
          })))
        };
        this.cancelInitialization = () => {
          JP = !0, document.removeEventListener("prerenderingchange", RP)
        }, document.prerendering ? document.addEventListener("prerenderingchange", RP, {
          once: !0
        }) : RP()
      }
      destroy() {
        var PP;
        null === (PP = this.cancelInitialization) || void 0 === PP || PP.call(this), this.cancelInitialization = void 0
      }
    };
    const UA = "data-faro-user-action-name",
      tA = UA.replace(/-name$/, "-timeout"),
      bA = 1e3;

    function VA(PP) {
      return `data-${(PP.startsWith("data-")?PP.slice(5):PP).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function EA(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BJ;
      if (void 0 === PP) return JP;
      let AP = NaN;
      try {
        AP = "string" === typeof PP && "" === PP.trim() ? NaN : Number(PP)
      } catch (fP) {}
      return !Number.isFinite(AP) || AP <= 0 ? (RP(`initialActivityTimeout must be a finite number greater than zero; using ${JP} ms`), JP) : AP > 1e3 ? (RP(`initialActivityTimeout cannot exceed ${bA} ms; clamping to the maximum`), bA) : AP
    }

    function uA(PP, JP, RP) {
      return void 0 !== PP && window.clearTimeout(PP), window.setTimeout((() => {
        JP()
      }), RP)
    }

    function Pf(PP) {
      return PP.type === xR
    }
    let Jf, Rf;

    function Af() {
      return Jf || (Jf = new LR), Rf || (Rf = new MutationObserver(((PP, JP) => {
        Jf.notify({
          type: "dom-mutation"
        })
      })), Rf.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Jf
    }
    const ff = "fetch",
      sf = "xhr";
    let Sf, Gf, lf, wf, If = !1;

    function gf() {
      if (Sf) return Sf;

      function PP(PP) {
        Sf.notify({
          type: pR,
          request: PP
        })
      }

      function JP(PP) {
        Sf.notify({
          type: xR,
          request: PP
        })
      }
      return Sf = new LR, If || (! function(PP) {
        let {
          onRequestEnd: JP,
          onRequestStart: RP
        } = PP;
        lf || (lf = window.fetch);
        window.fetch = function() {
          var PP, AP;
          const fP = null !== (PP = bP(arguments[0])) && void 0 !== PP ? PP : "",
            sP = tP(fP),
            SP = (null !== (AP = arguments[1]) && void 0 !== AP ? AP : {}).method,
            GP = xJ();
          return sP || RP({
            url: fP,
            method: SP,
            requestId: GP,
            apiType: ff
          }), lf.apply(this, arguments).then((PP => (sP || JP({
            url: fP,
            method: SP,
            requestId: GP,
            apiType: ff
          }), PP))).catch((PP => {
            throw sP || JP({
              url: fP,
              method: SP,
              requestId: GP,
              apiType: ff
            }), PP
          }))
        }
      }({
        onRequestStart: PP,
        onRequestEnd: JP
      }), function(PP) {
        let {
          onRequestStart: JP,
          onRequestEnd: RP
        } = PP;
        Gf || (Gf = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const PP = arguments[1],
            AP = tP(PP),
            fP = arguments[0],
            sP = xJ();
          this.addEventListener("loadstart", (function() {
            AP || JP({
              url: PP,
              method: fP,
              requestId: sP,
              apiType: sf
            })
          })), this.addEventListener("load", (function() {
            AP || RP({
              url: PP,
              method: fP,
              requestId: sP,
              apiType: sf
            })
          })), this.addEventListener("error", (function() {
            AP || RP({
              url: PP,
              method: fP,
              requestId: sP,
              apiType: sf
            })
          })), this.addEventListener("abort", (function() {
            AP || RP({
              url: PP,
              method: fP,
              requestId: sP,
              apiType: sf
            })
          })), Gf.apply(this, arguments)
        }
      }({
        onRequestStart: PP,
        onRequestEnd: JP
      }), If = !0), Sf
    }
    let jf, vf = !1;
    let yf = function(PP) {
      return PP[PP.Started = 0] = "Started", PP[PP.Halted = 1] = "Halted", PP[PP.Cancelled = 2] = "Cancelled", PP[PP.Ended = 3] = "Ended", PP
    }({});
    var zf = class {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = PP, this.logDebug = JP, this.initialActivityTimeout = RP, this.http = gf(), this.dom = Af(), this.perf = (wf || (wf = new LR), vf || (jf = CA.subscribe((PP => {
          "resource" === PP.type && wf.notify({
            type: "resource-entry"
          })
        })), vf = !0), wf), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new LR).merge(this.http, this.dom, this.perf).takeWhile((() => [yf.Started, yf.Halted].includes(this.userAction.getState()))).filter((PP => !!(this.userAction.getState() !== yf.Halted || Pf(PP) && this.runningRequests.has(PP.request.requestId)))).subscribe((PP => {
          (function(PP) {
            return PP.type === pR
          })(PP) && this.runningRequests.set(PP.request.requestId, PP.request), Pf(PP) && this.runningRequests.delete(PP.request.requestId), Pf(PP) ? this.userAction.getState() === yf.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((PP => [yf.Ended, yf.Cancelled].includes(PP))).first().subscribe((() => this.cleanup())), this.startupTid = uA(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === yf.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === yf.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = uA(this.haltTid, (() => {
          this.userAction.getState() === yf.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var PP, JP;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (PP = this.allMonitorsSub) || void 0 === PP || PP.unsubscribe(), null === (JP = this.stateSub) || void 0 === JP || JP.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(PP) {
        void 0 !== PP && window.clearTimeout(PP)
      }
    };

    function pf(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BJ;
      var RP;
      const {
        api: AP,
        config: fP,
        internalLogger: sP
      } = PP, SP = EA(null === (RP = fP.userActionsInstrumentation) || void 0 === RP ? void 0 : RP.initialActivityTimeout, 100, JP);
      return {
        processUserEvent: function(PP) {
          var JP, RP;
          const sP = null !== (JP = null === (RP = fP.userActionsInstrumentation) || void 0 === RP ? void 0 : RP.dataAttributeName) && void 0 !== JP ? JP : UA,
            SP = PP.target;
          if (!(SP instanceof Element)) return;
          const GP = function(PP, JP) {
              let RP = PP;
              for (; RP;) {
                if (RP.hasAttribute(JP)) return RP;
                RP = RP.parentElement
              }
              return null
            }(SP, VA(sP)),
            lP = function(PP, JP) {
              if (!PP) return;
              const RP = function(PP) {
                  return VA(PP).slice(5).replace(/-(.)/g, ((PP, JP) => JP.toUpperCase()))
                }(JP),
                AP = PP.dataset;
              for (const fP in AP)
                if (fP === RP) return AP[fP]
            }(GP, sP);
          if (!GP || !lP) return;
          const wP = function(PP, JP) {
            const RP = PP.getAttribute(function(PP) {
              const JP = VA(PP);
              return JP.endsWith("-name") ? `${JP.slice(0,-5)}-timeout` : `${JP}-timeout`
            }(JP));
            return null === RP ? void 0 : Number(RP)
          }(GP, sP);
          AP.startUserAction(lP, {}, {
            triggerName: PP.type,
            initialActivityTimeout: wP
          })
        },
        processUserActionStarted: function(PP, RP) {
          const AP = PP,
            fP = EA(RP, SP, JP);
          new zf(AP, sP.debug, fP).attach()
        }
      }
    }
    const xf = "user_action_start",
      Lf = {
        Normal: "normal",
        Critical: "critical"
      };
    var Hf = class {
        constructor() {
          this.buffer = []
        }
        addItem(PP) {
          this.buffer.push(PP)
        }
        flushBuffer(PP) {
          if (WP(PP))
            for (const JP of this.buffer) PP(JP);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Zf = class extends LR {
        constructor(PP) {
          let {
            name: JP,
            parentId: RP,
            trigger: AP,
            transports: fP,
            attributes: sP,
            trackUserActionsExcludeItem: SP,
            importance: GP = Lf.Normal,
            pushEvent: lP
          } = PP;
          super(), this.name = JP, this.attributes = sP, this.id = xJ(), this.trigger = AP, this.parentId = null !== RP && void 0 !== RP ? RP : this.id, this.trackUserActionsExcludeItem = SP, this.importance = GP, this._pushEvent = lP, this._itemBuffer = new Hf, this._transports = fP, this._state = 0, this._start()
        }
        addItem(PP) {
          return 0 === this._state && (this._itemBuffer.addItem(PP), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = jJ(), this._startTimeMono = vJ())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((PP => {
            this._transports.execute(PP)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const PP = jJ(),
            JP = vJ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((PP => {
            if (function(PP, JP) {
                return (null === JP || void 0 === JP ? void 0 : JP(PP)) || "measurement" === PP.type && "web-vitals" === PP.payload.type
              }(PP, this.trackUserActionsExcludeItem)) return void this._transports.execute(PP);
            const JP = EJ(EJ({}, PP), {}, {
              payload: EJ(EJ({}, PP.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(JP)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", EJ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: PP.toString(),
            userActionDuration: JP.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, cJ(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: PP => (PP.action = {
              id: this.id,
              name: this.name
            }, PP)
          })
        }
        getState() {
          return this._state
        }
      };
    const nf = new LR;

    function Df(PP, JP) {
      return !!PP && (0 === (null === PP || void 0 === PP ? void 0 : PP.getState()) && (PP.addItem(JP), !0))
    }
    var Tf = class extends JR {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = RR
        }
        initialize() {
          const {
            processUserEvent: PP,
            processUserActionStarted: JP
          } = pf(zP, (PP => this.logWarn(PP)));
          this._processUserEvent = PP, this._processKeydown = JP => {
            [" ", "Enter"].includes(JP.key) && PP(JP)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = nf.subscribe((PP => {
            let {
              type: RP,
              userAction: AP,
              initialActivityTimeout: fP
            } = PP;
            "user_action_start" === RP && JP(AP, fP)
          }))
        }
        destroy() {
          var PP;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (PP = this._userActionSub) || void 0 === PP || PP.unsubscribe()
        }
      },
      hf = class extends JR {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = RR, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(PP) {
          const JP = {
            blockedURI: PP.blockedURI,
            columnNumber: PP.columnNumber,
            disposition: PP.disposition,
            documentURI: PP.documentURI,
            effectiveDirective: PP.effectiveDirective,
            lineNumber: PP.lineNumber,
            originalPolicy: PP.originalPolicy,
            referrer: PP.referrer,
            sample: PP.sample,
            sourceFile: PP.sourceFile,
            statusCode: PP.statusCode,
            violatedDirective: PP.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", cJ(JP))
        }
      };
    var af = class extends LR {
      constructor(PP, JP) {
        var RP, AP, fP, sP;
        super(), this._tracking = !1, this.eventsObservable = PP, this._options = {
          inactivityMs: null !== (RP = null === JP || void 0 === JP ? void 0 : JP.inactivityMs) && void 0 !== RP ? RP : 100,
          drainTimeoutMs: null !== (AP = null === JP || void 0 === JP ? void 0 : JP.drainTimeoutMs) && void 0 !== AP ? AP : 1e4,
          isOperationStart: null !== (fP = null === JP || void 0 === JP ? void 0 : JP.isOperationStart) && void 0 !== fP ? fP : () => {},
          isOperationEnd: null !== (sP = null === JP || void 0 === JP ? void 0 : JP.isOperationEnd) && void 0 !== sP ? sP : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((PP => {
          var JP;
          this._lastEventTime = vJ(), null === (JP = this._currentEvents) || void 0 === JP || JP.push(PP);
          const RP = this._options.isOperationStart(PP);
          var AP;
          RP && (null === (AP = this._activeOperations) || void 0 === AP || AP.set(RP, !0));
          const fP = this._options.isOperationEnd(PP);
          var sP;
          fP && (null === (sP = this._activeOperations) || void 0 === sP || sP.delete(fP));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = vJ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let PP;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), PP = this.hasActiveOperations() ? vJ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: PP
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Yf(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Yf(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(PP) {
        PP && clearTimeout(PP)
      }
    };

    function Yf(PP, JP, RP) {
      return PP && clearTimeout(PP), PP = setTimeout((() => {
        JP()
      }), RP)
    }
    let Wf;
    const mf = new Set,
      Of = new Map;
    let rf, Xf, of, Nf, Ff, kf, qf, ef, df = !1;
    var Kf = class extends JR {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = RR
      }
      initialize() {
        const PP = gf(),
          JP = Af(),
          RP = function() {
            function PP(PP, JP) {
              const RP = null !== JP && void 0 !== JP ? JP : location.href;
              RP !== Xf && (rf.notify({
                type: "url-change",
                from: Xf,
                to: RP,
                trigger: PP
              }), Xf = RP)
            }
            if (rf || (rf = new LR, Xf = location.href), !df)
              if ("navigation" in window && "NavigateEvent" in window) {
                qf = JP => {
                  try {
                    const RP = null === JP || void 0 === JP ? void 0 : JP.destination;
                    (null === RP || void 0 === RP ? void 0 : RP.sameDocument) && "string" === typeof RP.url && PP("navigate", RP.url)
                  } catch (RP) {}
                }, window.navigation.addEventListener("navigate", qf);
                const JP = window.NavigateEvent;
                JP && JP.prototype && "function" === typeof JP.prototype.intercept && (ef || (ef = JP.prototype.intercept), JP.prototype.intercept = function(JP) {
                  try {
                    const JP = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      RP = null === this || void 0 === this ? void 0 : this.destination;
                    JP && RP && !1 === RP.sameDocument && "string" === typeof RP.url && PP("navigate-intercept", RP.url)
                  } catch (RP) {}
                  return ef.call(this, JP)
                }), df = !0
              } else of || (of = window.history.pushState), window.history.pushState = function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                const fP = of.apply(window.history, RP);
                return PP("pushState"), fP
              }, Nf || (Nf = window.history.replaceState), window.history.replaceState = function() {
                for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
                const fP = Nf.apply(window.history, RP);
                return PP("replaceState"), fP
              }, Ff = () => PP("popstate"), kf = () => PP("hashchange"), window.addEventListener("popstate", Ff), window.addEventListener("hashchange", kf), df = !0;
            return rf
          }(),
          AP = (fP = ["pointerdown", "keydown"], Wf || (Wf = new LR), fP.forEach((PP => {
            if (!mf.has(PP)) {
              const JP = () => {
                Wf.notify({
                  type: "interaction",
                  name: PP
                })
              };
              window.addEventListener(PP, JP), mf.add(PP), Of.set(PP, JP)
            }
          })), Wf);
        var fP;
        const sP = new af((new LR).merge(PP, JP, RP), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: PP => function(PP) {
            return PP.type === pR
          }(PP) ? PP.request.requestId : void 0,
          isOperationEnd: PP => function(PP) {
            return PP.type === xR
          }(PP) ? PP.request.requestId : void 0
        });
        sP.filter((PP => "tracking-ended" === PP.message)).subscribe((PP => {
          var JP, RP;
          if ((null === (JP = PP.events) || void 0 === JP ? void 0 : JP.some((PP => "url-change" === PP.type))) && (null === (RP = PP.events) || void 0 === RP ? void 0 : RP.some((PP => "dom-mutation" === PP.type)))) {
            var AP;
            const JP = null === (AP = PP.events) || void 0 === AP ? void 0 : AP.find((PP => "url-change" === PP.type));
            zP.api.pushEvent("faro.navigation", {
              fromUrl: null === JP || void 0 === JP ? void 0 : JP.from,
              toUrl: null === JP || void 0 === JP ? void 0 : JP.to,
              sameDocument: String(!0),
              duration: PP.duration
            })
          }
        })), AP.subscribe((() => {
          sP.startTracking()
        }))
      }
    };

    function Bf() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JP = [new Tf, new oR, new XA, new AR, new cR, new Kf];
      return !1 !== PP.enablePerformanceInstrumentation && JP.unshift(new MA), !1 !== PP.enableContentSecurityPolicyInstrumentation && JP.push(new hf), !1 !== PP.captureConsole && JP.push(new rR), JP
    }
    var Qf = RP(8783);
    let Cf, Mf;

    function Uf() {
      const PP = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Cf === PP && Mf || (Mf = new Qf.UAParser(PP).getResult(), Cf = PP), Mf
    }
    const tf = () => {
        const {
          browser: PP,
          os: JP,
          ua: RP
        } = Uf(), {
          name: AP,
          version: fP
        } = PP, {
          name: sP,
          version: SP
        } = JP, GP = navigator.language, lP = RP.includes("Mobi"), wP = function() {
          if (!AP || !fP) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== AP && void 0 !== AP ? AP : NR,
            version: null !== fP && void 0 !== fP ? fP : NR,
            os: `${null!==sP&&void 0!==sP?sP:NR} ${null!==SP&&void 0!==SP?SP:NR}`,
            userAgent: null !== RP && void 0 !== RP ? RP : NR,
            language: null !== GP && void 0 !== GP ? GP : NR,
            mobile: lP,
            brands: null !== wP && void 0 !== wP ? wP : NR,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      bf = () => {
        const {
          name: PP,
          version: JP
        } = Uf().os;
        if (!PP && !JP) return {};
        const RP = {};
        return PP && (RP.name = PP), JP && (RP.version = JP), {
          os: RP
        }
      };

    function Vf(PP) {
      var JP, RP, AP;
      return {
        id: null !== (JP = null === (RP = zP.config) || void 0 === RP || null === (RP = RP.sessionTracking) || void 0 === RP || null === (AP = RP.generateSessionId) || void 0 === AP ? void 0 : AP.call(RP)) && void 0 !== JP ? JP : xJ(),
        attributes: PP
      }
    }
    const Ef = () => ({
      sdk: {
        name: "faro-web",
        version: RR
      }
    });
    var uf = class extends PR {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Ps = function(PP) {
      return PP.EXCEPTION = "exception", PP.LOG = "log", PP.MEASUREMENT = "measurement", PP.TRACE = "trace", PP.EVENT = "event", PP
    }({});
    const Rs = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function As(PP, JP) {
      var RP, AP;
      if (void 0 === JP) return PP;
      if (void 0 === PP) return {
        resourceSpans: JP
      };
      const fP = null === (RP = PP.resourceSpans) || void 0 === RP ? void 0 : RP[0];
      if (void 0 === fP) return PP;
      const sP = (null === fP || void 0 === fP ? void 0 : fP.scopeSpans) || [],
        SP = (null === JP || void 0 === JP || null === (AP = JP[0]) || void 0 === AP ? void 0 : AP.scopeSpans) || [];
      return EJ(EJ({}, PP), {}, {
        resourceSpans: [EJ(EJ({}, fP), {}, {
          scopeSpans: [...sP, ...SP]
        })]
      })
    }

    function fs(PP) {
      let JP = {
        meta: {}
      };
      return void 0 !== PP[0] && (JP.meta = PP[0].meta), PP.forEach((PP => {
        switch (PP.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const RP = Rs[PP.type],
              AP = JP[RP];
            JP = EJ(EJ({}, JP), {}, {
              [RP]: void 0 === AP ? [PP.payload] : [...AP, PP.payload]
            });
            break
          }
          case "trace":
            JP = EJ(EJ({}, JP), {}, {
              traces: As(JP.traces, PP.payload.resourceSpans)
            })
        }
      })), JP
    }
    var ss = class extends uf {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = PP, this.name = "@grafana/faro-web-sdk:transport-console", this.version = RR
      }
      send(PP) {
        var JP;
        return this.unpatchedConsole[null !== (JP = this.options.level) && void 0 !== JP ? JP : HR.DEBUG]("New event", fs([PP]))
      }
    };
    const Ss = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Gs = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      ls = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      ws = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Is = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      gs = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function vs(PP) {
      let {
        weekday: JP,
        day: RP,
        month: AP,
        year: fP,
        hour: sP,
        minute: SP,
        second: GP
      } = PP;
      if (fP < 1900 || RP < 1 || sP > 23 || SP > 59 || GP > 60) return;
      const lP = 60 === GP,
        wP = new Date(0);
      return wP.setUTCFullYear(fP, AP, RP), wP.setUTCHours(sP, SP, lP ? 59 : GP, 0), wP.getUTCDay() === JP && wP.getUTCDate() === RP && wP.getUTCMonth() === AP && wP.getUTCFullYear() === fP && wP.getUTCHours() === sP && wP.getUTCMinutes() === SP && wP.getUTCSeconds() === (lP ? 59 : GP) ? wP.getTime() + (lP ? 1e3 : 0) : void 0
    }
    var ys = class {
      constructor(PP) {
        this.options = PP, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var PP = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const JP = this.sequence++;
        let RP = !1;
        return {
          deliver: function() {
            var RP = QA((function*(RP) {
              const AP = PP.options.getNow();
              let fP, sP = 0;
              for (;;) {
                var SP, GP, lP;
                const wP = PP.options.retry.maxAttempts - sP,
                  IP = yield PP.runAttempt((() => RP(wP, PP.unloading)), sP > 0);
                if (sP += IP.attemptsMade, "success" === IP.kind) return {
                  kind: "success",
                  attempts: sP,
                  elapsedTimeMs: PP.options.getNow() - AP
                };
                if (fP = IP.failure, "terminal" === IP.kind || PP.unloading) return {
                  kind: "terminal",
                  attempts: sP,
                  elapsedTimeMs: PP.options.getNow() - AP,
                  failure: fP
                };
                if (sP >= PP.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: sP,
                  elapsedTimeMs: PP.options.getNow() - AP,
                  failure: fP,
                  reason: "retries-exhausted"
                };
                if (null != IP.retryAfterMs && IP.retryAfterMs > PP.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: sP,
                  elapsedTimeMs: PP.options.getNow() - AP,
                  failure: fP,
                  reason: "retry-after-too-long"
                };
                const gP = Math.min(null !== (SP = IP.retryAfterMs) && void 0 !== SP ? SP : PP.options.retry.initialBackoffMs * Math.pow(PP.options.retry.backoffMultiplier, sP - 1), PP.options.retry.maxBackoffMs);
                if (null === (GP = (lP = PP.options).onRetry) || void 0 === GP || GP.call(lP, gP, sP + 1), yield PP.waitForTurn(JP, gP)) {
                  const JP = PP.options.retry.maxAttempts - sP,
                    fP = yield PP.runAttempt((() => RP(JP, !0)));
                  return sP += fP.attemptsMade, {
                    kind: "success" === fP.kind ? "success" : "terminal",
                    attempts: sP,
                    elapsedTimeMs: PP.options.getNow() - AP,
                    failure: "success" === fP.kind ? void 0 : fP.failure
                  }
                }
              }
            }));
            return function(PP) {
              return RP.apply(this, arguments)
            }
          }(),
          release: () => {
            RP || (RP = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const PP = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const JP of PP) JP.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((RP, AP) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const JP = () => {
                this.inProgress--, this.runNextAttempt()
              };
              PP().then((PP => {
                JP(), RP(PP)
              }), (PP => {
                JP(), AP(PP)
              }))
            },
            isRedelivery: JP
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const PP = this.options.getNow(),
            JP = this.attemptQueue.findIndex((JP => {
              let {
                isRedelivery: RP
              } = JP;
              return this.unloading || !RP || PP >= this.nextSendAt
            }));
          if (JP < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - PP)));
          const [RP] = this.attemptQueue.splice(JP, 1);
          RP.isRedelivery && !this.unloading && (this.nextSendAt = PP + 1), RP.run()
        }
      }
      waitForTurn(PP, JP) {
        const RP = Math.min(JP * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((JP => {
          this.waiting.push({
            sequence: PP,
            readyAt: this.options.getNow() + RP,
            resolve: JP
          }), this.waiting.sort(((PP, JP) => PP.readyAt === JP.readyAt ? PP.sequence - JP.sequence : PP.readyAt - JP.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const PP = this.waiting[0],
          JP = PP.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const JP = this.waiting.indexOf(PP);
          JP >= 0 && this.waiting.splice(JP, 1), PP.resolve(!1), this.scheduleNext()
        }), Math.max(0, JP - this.options.getNow()))
      }
    };

    function zs(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if ({}.hasOwnProperty.call(PP, AP)) {
            if (JP.includes(AP)) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.includes(RP) || {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function ps(PP) {
      const {
        size: JP,
        concurrency: RP
      } = PP, AP = [];
      let fP = 0;
      const sP = () => {
        if (fP < RP && AP.length) {
          const {
            producer: PP,
            resolve: JP,
            reject: RP
          } = AP.shift();
          fP++, PP().then((PP => {
            fP--, sP(), JP(PP)
          }), (PP => {
            fP--, sP(), RP(PP)
          }))
        }
      };
      return {
        add: PP => {
          if (AP.length + fP >= JP) throw new Error("Task buffer full");
          return new Promise(((JP, RP) => {
            AP.push({
              producer: PP,
              resolve: JP,
              reject: RP
            }), sP()
          }))
        }
      }
    }
    const xs = ["headers"],
      Ls = ["keepalive", "signal"],
      Hs = new Set([408, 425, 429, 500, 502, 503, 504]),
      Zs = new Set([429, 503]);
    let ns = 0,
      Ds = 0;
    var Ts = class extends Error {};
    var hs = class extends uf {
      constructor(PP) {
        var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP;
        super(), this.options = PP, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = RR, this.pendingCustomSends = 0, this.getNow = null !== (JP = PP.getNow) && void 0 !== JP ? JP : Date.now, this.requestTimeoutMs = null !== (RP = PP.requestTimeoutMs) && void 0 !== RP ? RP : 1e4, this.compressionEnabled = null !== (AP = PP.requestCompression) && void 0 !== AP && AP && "undefined" !== typeof CompressionStream, PP.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new ys({
          bufferSize: null !== (fP = PP.bufferSize) && void 0 !== fP ? fP : 30,
          concurrency: null !== (sP = PP.concurrency) && void 0 !== sP ? sP : 5,
          retry: {
            maxAttempts: null !== (SP = null === (GP = PP.retry) || void 0 === GP ? void 0 : GP.maxAttempts) && void 0 !== SP ? SP : 3,
            initialBackoffMs: null !== (lP = null !== (wP = null === (IP = PP.retry) || void 0 === IP ? void 0 : IP.initialBackoffMs) && void 0 !== wP ? wP : PP.defaultRateLimitBackoffMs) && void 0 !== lP ? lP : 1e3,
            maxBackoffMs: null !== (gP = null === (jP = PP.retry) || void 0 === jP ? void 0 : jP.maxBackoffMs) && void 0 !== gP ? gP : 3e4,
            backoffMultiplier: null !== (vP = null === (yP = PP.retry) || void 0 === yP ? void 0 : yP.backoffMultiplier) && void 0 !== vP ? vP : 2
          },
          getNow: this.getNow,
          getRandom: null !== (zP = PP.getRandom) && void 0 !== zP ? zP : Math.random,
          onRetry: (PP, JP) => {
            this.logDebug(`Retrying failed request after ${PP}ms. Attempt ${JP}.`)
          }
        }), this.customPromiseBuffer = ps({
          size: null !== (pP = PP.bufferSize) && void 0 !== pP ? pP : 30,
          concurrency: null !== (xP = PP.concurrency) && void 0 !== xP ? xP : 5
        }), this.defaultPromiseBuffer = {
          add: PP => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(PP);
            const JP = this.deliveryQueue.reserve();
            if (!JP) throw new Error("Task buffer full");
            return this.runBufferedTask(JP, PP)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (PP => {
          PP.persisted && this.deliveryQueue.resume()
        })))
      }
      send(PP) {
        var JP = this;
        return QA((function*() {
          const RP = JP.promiseBuffer;
          if (RP !== JP.defaultPromiseBuffer || RP.add !== JP.defaultBufferAdd) {
            JP.pendingCustomSends++;
            try {
              yield RP.add((() => JP.deliver(PP)))
            } catch (AP) {
              JP.logError("Permanent delivery failure", {
                error: AP,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              JP.pendingCustomSends--
            }
          } else yield JP.deliver(PP)
        }))()
      }
      runBufferedTask(PP, JP) {
        return QA((function*() {
          let RP;
          try {
            return yield PP.deliver(QA((function*() {
              return RP = yield JP(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), RP
          } finally {
            PP.release()
          }
        }))()
      }
      deliver(PP) {
        var JP = this;
        return QA((function*() {
          const RP = JP.deliveryQueue.reserve();
          if (RP) try {
            const AP = yield JP.prepareRequest(PP), fP = yield RP.deliver(((PP, RP) => JP.performAttempt(AP, PP, RP)));
            "terminal" === fP.kind && JP.logError("retries-exhausted" === fP.reason ? "Delivery retries exhausted" : "Permanent delivery failure", IJ(IJ({}, fP.failure), {}, {
              reason: fP.reason,
              attempts: fP.attempts,
              elapsedTimeMs: fP.elapsedTimeMs
            }))
          } catch (AP) {
            JP.logError("Permanent delivery failure", {
              error: AP,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            RP.release()
          } else JP.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var PP;
        return [this.options.url].concat(null !== (PP = this.config.ignoreUrls) && void 0 !== PP ? PP : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(PP) {
        var JP = this;
        return QA((function*() {
          var RP, AP;
          const fP = fs(PP),
            sP = null === (RP = fP.meta.session) || void 0 === RP ? void 0 : RP.id,
            SP = JSON.stringify(fP),
            GP = null !== (AP = JP.options.requestOptions) && void 0 !== AP ? AP : {},
            {
              headers: lP = {}
            } = GP,
            wP = zs(GP, xs),
            {
              keepalive: IP,
              signal: gP
            } = wP,
            jP = zs(wP, Ls),
            vP = {};
          for (const [PP, JP] of Object.entries(lP)) vP[PP] = "function" === typeof JP ? yield JP(): JP;
          let yP = SP,
            zP = function(PP) {
              return "undefined" === typeof TextEncoder ? PP.length : (new TextEncoder).encode(PP).byteLength
            }(SP);
          const pP = {};
          return JP.compressionEnabled && (yP = yield JP.compress(SP), zP = yP.size, pP["Content-Encoding"] = "gzip"), {
            bodySize: zP,
            sessionId: sP,
            requestInit: IJ({
              method: "POST",
              headers: IJ(IJ(IJ(IJ(IJ({
                "Content-Type": "application/json"
              }, pP), vP), JP.options.apiKey ? {
                "x-api-key": JP.options.apiKey
              } : {}), sP ? {
                "x-faro-session-id": sP
              } : {}), {}, {
                "Idempotency-Key": xJ(20)
              }),
              body: yP
            }, jP)
          }
        }))()
      }
      performAttempt(PP, JP, RP) {
        var AP = this;
        return QA((function*() {
          var fP;
          const sP = null === (fP = AP.options.requestOptions) || void 0 === fP ? void 0 : fP.signal;
          if (null === sP || void 0 === sP ? void 0 : sP.aborted) return {
            kind: "terminal",
            failure: {
              error: sP.reason
            },
            attemptsMade: 0
          };
          let SP = 0;
          try {
            var GP;
            const fP = yield AP.fetchWithKeepaliveFallback(PP.requestInit, PP.bodySize, !!RP || (null === (GP = AP.options.requestOptions) || void 0 === GP ? void 0 : GP.keepalive), JP, (() => SP++));
            if (AP.handleResponse(fP, PP.sessionId), fP.status >= 200 && fP.status < 300) return {
              kind: "success",
              attemptsMade: SP
            };
            const sP = {
              status: fP.status
            };
            return !Hs.has(fP.status) || RP ? {
              kind: "terminal",
              failure: sP,
              attemptsMade: SP
            } : {
              kind: "retry",
              failure: sP,
              attemptsMade: SP,
              retryAfterMs: Zs.has(fP.status) ? AP.getRetryAfterDelayMs(fP) : void 0
            }
          } catch (lP) {
            const PP = {
              error: lP
            };
            return (null === sP || void 0 === sP ? void 0 : sP.aborted) || !AP.isFetchNetworkError(lP) || RP ? {
              kind: "terminal",
              failure: PP,
              attemptsMade: SP
            } : {
              kind: "retry",
              failure: PP,
              attemptsMade: SP
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(PP, JP, RP, AP, fP) {
        var sP = this;
        return QA((function*() {
          const SP = sP.getNow(),
            GP = sP.reserveKeepalive(JP, RP);
          try {
            return yield sP.fetchWithTimeout(IJ(IJ({}, PP), {}, {
              keepalive: GP.keepalive
            }), sP.requestTimeoutMs, fP)
          } catch (wP) {
            var lP;
            if (GP.keepalive && AP > 1 && sP.isFetchNetworkError(wP) && !(wP instanceof Ts) && !(null === (lP = sP.options.requestOptions) || void 0 === lP || null === (lP = lP.signal) || void 0 === lP ? void 0 : lP.aborted)) {
              sP.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const JP = sP.requestTimeoutMs - (sP.getNow() - SP);
              return sP.fetchWithTimeout(IJ(IJ({}, PP), {}, {
                keepalive: !1
              }), JP, fP)
            }
            throw wP
          } finally {
            GP.release()
          }
        }))()
      }
      fetchWithTimeout(PP, JP, RP) {
        var AP = this;
        return QA((function*() {
          var fP;
          const sP = null === (fP = AP.options.requestOptions) || void 0 === fP ? void 0 : fP.signal;
          if (AP.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return RP(), fetch(AP.options.url, IJ(IJ({}, PP), {}, {
            signal: sP
          }));
          if (JP <= 0) throw new Ts("Request timed out");
          const SP = new AbortController,
            GP = () => SP.abort(null === sP || void 0 === sP ? void 0 : sP.reason);
          null === sP || void 0 === sP || sP.addEventListener("abort", GP, {
            once: !0
          });
          let lP = !1;
          const wP = setTimeout((() => {
            lP = !0, SP.abort()
          }), JP);
          try {
            return RP(), yield fetch(AP.options.url, IJ(IJ({}, PP), {}, {
              signal: SP.signal
            }))
          } catch (IP) {
            if (lP && !(null === sP || void 0 === sP ? void 0 : sP.aborted)) throw new Ts("Request timed out");
            throw IP
          } finally {
            clearTimeout(wP), null === sP || void 0 === sP || sP.removeEventListener("abort", GP)
          }
        }))()
      }
      getRetryAfterDelayMs(PP) {
        const JP = PP.headers.get("Retry-After");
        if (!JP) return;
        if (/^\d+$/.test(JP)) {
          const PP = 1e3 * Number(JP);
          return Number.isFinite(PP) ? PP : Number.POSITIVE_INFINITY
        }
        const RP = this.getNow(),
          AP = function(PP, JP) {
            const RP = Ss.exec(PP);
            if (RP) {
              const [, PP, JP, AP, fP, sP, SP, GP] = RP;
              return vs({
                weekday: ws.indexOf(PP),
                day: Number(JP),
                month: gs.indexOf(AP),
                year: Number(fP),
                hour: Number(sP),
                minute: Number(SP),
                second: Number(GP)
              })
            }
            const AP = Gs.exec(PP);
            if (AP) {
              const [, PP, RP, SP, GP, lP, wP, IP] = AP, gP = new Date(JP);
              if (Number.isNaN(gP.getTime())) return;
              const jP = gP.getUTCFullYear();
              let vP = 100 * Math.floor(jP / 100) + Number(GP);
              vP < jP && (vP += 100);
              const yP = gs.indexOf(SP),
                zP = {
                  month: yP,
                  day: Number(RP),
                  hour: Number(lP),
                  minute: Number(wP),
                  second: Number(IP),
                  millisecond: 0
                },
                pP = {
                  month: gP.getUTCMonth(),
                  day: gP.getUTCDate(),
                  hour: gP.getUTCHours(),
                  minute: gP.getUTCMinutes(),
                  second: gP.getUTCSeconds(),
                  millisecond: gP.getUTCMilliseconds()
                };
              return (vP > jP + 50 || vP === jP + 50 && (sP = pP, ((fP = zP).month - sP.month || fP.day - sP.day || fP.hour - sP.hour || fP.minute - sP.minute || fP.second - sP.second || fP.millisecond - sP.millisecond) > 0)) && (vP -= 100), vs({
                weekday: Is.indexOf(PP),
                day: Number(RP),
                month: yP,
                year: vP,
                hour: Number(lP),
                minute: Number(wP),
                second: Number(IP)
              })
            }
            var fP, sP;
            const SP = ls.exec(PP);
            if (!SP) return;
            const [, GP, lP, wP, IP, gP, jP, vP, yP] = SP;
            return vs({
              weekday: ws.indexOf(GP),
              day: Number(null !== wP && void 0 !== wP ? wP : IP),
              month: gs.indexOf(lP),
              year: Number(yP),
              hour: Number(gP),
              minute: Number(jP),
              second: Number(vP)
            })
          }(JP, RP);
        return null == AP ? void 0 : Math.max(0, AP - RP)
      }
      reserveKeepalive(PP, JP) {
        if (!1 === JP || PP > 6e4 || ns + PP > 6e4 || Ds >= 9) return {
          keepalive: !1,
          release: BJ
        };
        ns += PP, Ds++;
        let RP = !1;
        return {
          keepalive: !0,
          release: () => {
            RP || (RP = !0, ns -= PP, Ds--)
          }
        }
      }
      handleResponse(PP, JP) {
        202 === PP.status && "invalid" === PP.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), JP), PP.text().catch(BJ)
      }
      isFetchNetworkError(PP) {
        return PP instanceof TypeError || PP instanceof Ts || PP instanceof DOMException && "AbortError" === PP.name
      }
      compress(PP) {
        return QA((function*() {
          const JP = [],
            RP = new ReadableStream({
              start(JP) {
                JP.enqueue((new TextEncoder).encode(PP)), JP.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: PP,
              value: AP
            } = yield RP.read();
            if (PP) return new Blob(JP);
            JP.push(AP)
          }
        }))()
      }
      extendFaroSession(PP, JP, RP) {
        var AP, fP;
        const sP = PP.sessionTracking;
        if (!(null === sP || void 0 === sP ? void 0 : sP.enabled)) return void JP("Session expired.");
        const {
          fetchUserSession: SP,
          storeUserSession: GP
        } = KJ(sP), lP = null === (AP = this.metas.value.session) || void 0 === AP ? void 0 : AP.id, wP = null === (fP = SP()) || void 0 === fP ? void 0 : fP.sessionId;
        RP && RP === lP && RP === wP ? (mJ({
          fetchUserSession: SP,
          storeUserSession: GP
        })({
          forceSessionExtend: !0
        }), JP("Session expired; created new session.")) : JP("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const as = () => {
      const PP = window.k6;
      return {
        k6: IJ({
          isK6Browser: !0
        }, (null === PP || void 0 === PP ? void 0 : PP.testRunId) && {
          testRunId: null === PP || void 0 === PP ? void 0 : PP.testRunId
        })
      }
    };
    let Ys, is;

    function Ws() {
      let {
        generatePageId: PP,
        initialPageMeta: JP
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const RP = location.href;
        return WP(PP) && Ys !== RP && (Ys = RP, is = PP(location)), {
          page: IJ(IJ({
            url: RP
          }, is ? {
            id: is
          } : {}), JP)
        }
      }
    }

    function ms() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uJ,
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const RP = CJ;
      return JP > 0 && (RP.error = JP >= 1 ? function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        PP.error(`${RP.prefix}\n`, ...AP)
      } : BJ, RP.warn = JP >= 2 ? function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        PP.warn(`${RP.prefix}\n`, ...AP)
      } : BJ, RP.info = JP >= 3 ? function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        PP.info(`${RP.prefix}\n`, ...AP)
      } : BJ, RP.debug = JP >= 4 ? function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        PP.debug(`${RP.prefix}\n`, ...AP)
      } : BJ), RP
    }
    const Os = "faro",
      rs = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Xs = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function os(PP) {
      var JP, RP, fP, sP, SP, GP;
      const lP = [],
        IP = ms(PP.unpatchedConsole, PP.internalLoggerLevel);
      PP.transports ? ((PP.url || PP.apiKey) && IP.error('if "transports" is defined, "url" and "apiKey" should not be defined'), lP.push(...PP.transports)) : PP.url ? lP.push(new hs({
        url: PP.url,
        apiKey: PP.apiKey,
        requestCompression: PP.requestCompression
      })) : IP.error('either "url" or "transports" must be defined');
      const {
        dedupe: gP = !0,
        eventDomain: jP = AP,
        globalObjectKey: vP = Os,
        instrumentations: yP = Bf(),
        internalLoggerLevel: zP = MJ,
        isolate: pP = !1,
        logArgsSerializer: xP = OR,
        metas: LP = cs(PP),
        paused: HP = !1,
        preventGlobalExposure: ZP = !1,
        unpatchedConsole: nP = uJ,
        url: DP,
        experimental: TP
      } = PP, hP = zs(PP, Xs), aP = null !== (JP = null === TP || void 0 === TP ? void 0 : TP.trackNavigation) && void 0 !== JP && JP, YP = {
        dataAttributeName: VA(null !== (RP = null === (fP = PP.userActionsInstrumentation) || void 0 === fP ? void 0 : fP.dataAttributeName) && void 0 !== RP ? RP : UA),
        excludeItem: null === (sP = PP.userActionsInstrumentation) || void 0 === sP ? void 0 : sP.excludeItem,
        initialActivityTimeout: EA(null === (SP = PP.userActionsInstrumentation) || void 0 === SP ? void 0 : SP.initialActivityTimeout, 100, (PP => IP.warn(PP)))
      };
      return IJ(IJ({}, hP), {}, {
        batching: IJ(IJ({}, rs), PP.batching),
        dedupe: gP,
        globalObjectKey: vP,
        instrumentations: Ns(yP, PP),
        internalLoggerLevel: zP,
        isolate: pP,
        logArgsSerializer: xP,
        metas: LP,
        parseStacktrace: zR,
        paused: HP,
        preventGlobalExposure: ZP,
        transports: lP,
        unpatchedConsole: nP,
        eventDomain: jP,
        ignoreUrls: [...null !== (GP = PP.ignoreUrls) && void 0 !== GP ? GP : [], ...DP ? [DP] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: IJ(IJ(IJ({}, wP), PP.sessionTracking), Fs({
          trackGeolocation: PP.trackGeolocation,
          sessionTracking: PP.sessionTracking
        })),
        userActionsInstrumentation: YP,
        experimental: {
          trackNavigation: aP
        }
      })
    }

    function Ns(PP, JP) {
      let {
        experimental: RP
      } = JP;
      var AP;
      const fP = null !== (AP = null === RP || void 0 === RP ? void 0 : RP.trackNavigation) && void 0 !== AP && AP;
      return PP.filter((PP => !("@grafana/faro-web-sdk:instrumentation-navigation" === PP.name && !fP)))
    }

    function cs(PP) {
      var JP, RP, AP;
      const {
        page: fP,
        generatePageId: sP
      } = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.pageTracking) && void 0 !== JP ? JP : {}, SP = [tf, bf, Ws({
        generatePageId: sP,
        initialPageMeta: fP
      }), ...null !== (RP = PP.metas) && void 0 !== RP ? RP : [], Ef];
      return iP(null === (AP = window) || void 0 === AP ? void 0 : AP.k6) ? [...SP, as] : SP
    }

    function Fs(PP) {
      let {
        trackGeolocation: JP,
        sessionTracking: RP
      } = PP;
      var AP;
      const fP = {};
      return aP(JP) && (fP.geoLocationTrackingEnabled = JP), MP(fP) ? {} : {
        session: IJ(IJ({}, null !== (AP = null === RP || void 0 === RP ? void 0 : RP.session) && void 0 !== AP ? AP : {}), {}, {
          overrides: fP
        })
      }
    }
    const ks = new WeakSet;

    function qs(PP) {
      return ks.add(PP), PP
    }

    function es(PP, JP) {
      if (PP.capture) return qs(PP.capture(JP));
      const RP = qs(PP.value);
      return null === JP || void 0 === JP || JP(), RP
    }

    function ds(PP) {
      const JP = `__faroBundleId_${PP}`,
        RP = null === IP || void 0 === IP ? void 0 : IP[JP];
      if ("string" === typeof RP && "" !== RP) return RP;
      const AP = "undefined" !== typeof window ? window[JP] : void 0;
      return "string" === typeof AP && "" !== AP ? AP : void 0
    }

    function Ks(PP) {
      var JP, RP;
      const AP = PP.config.app.name,
        fP = AP ? function(PP) {
          return null === IP || void 0 === IP ? void 0 : IP[`__faroGitHash_${PP}`]
        }(AP) : void 0,
        sP = {
          sdk: {
            version: RR,
            name: "faro"
          },
          app: EJ({
            bundleId: AP && ds(AP)
          }, void 0 !== fP ? {
            gitHash: fP
          } : {})
        },
        SP = null === (JP = PP.config.sessionTracking) || void 0 === JP ? void 0 : JP.session;
      SP && PP.api.setSession(SP), PP.config.app && (sP.app = EJ(EJ({}, PP.config.app), sP.app)), PP.config.user && (sP.user = PP.config.user), PP.config.view && (sP.view = PP.config.view), PP.metas.add(sP, ...null !== (RP = PP.config.metas) && void 0 !== RP ? RP : [])
    }
    var Bs = class {
      constructor(PP, JP) {
        var RP, AP;
        this.signalBuffer = [], this.itemLimit = null !== (RP = null === JP || void 0 === JP ? void 0 : JP.itemLimit) && void 0 !== RP ? RP : 50, this.sendTimeout = null !== (AP = null === JP || void 0 === JP ? void 0 : JP.sendTimeout) && void 0 !== AP ? AP : 250, this.paused = (null === JP || void 0 === JP ? void 0 : JP.paused) || !1, this.sendFn = PP, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(PP) {
        this.paused || (this.signalBuffer.push(PP), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(PP) {
        const JP = new Map;
        return PP.forEach((PP => {
          const RP = JSON.stringify(PP.meta);
          let AP = JP.get(RP);
          AP = void 0 === AP ? [PP] : [...AP, PP], JP.set(RP, AP)
        })), Array.from(JP.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const PP = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(PP).forEach(this.sendFn)
        } catch (JP) {
          throw this.signalBuffer = [...PP, ...this.signalBuffer], this.trimBufferToLimit(), JP
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Qs(PP, JP, RP, AP) {
      var fP;
      JP.debug("Initializing transports");
      const sP = [];
      let SP = [];
      const GP = PP => {
        let JP = PP;
        for (const AP of SP) {
          const PP = JP.map(AP).filter(Boolean);
          if (0 === PP.length) return [];
          JP = Cs(PP, RP)
        }
        return JP
      };
      let lP;
      (null === (fP = RP.batching) || void 0 === fP ? void 0 : fP.enabled) && (lP = new Bs((PP => {
        const RP = GP(PP);
        if (0 !== RP.length)
          for (const AP of sP) JP.debug(`Transporting item using ${AP.name}\n`, RP), AP.isBatched() && AP.send(RP)
      }), {
        sendTimeout: RP.batching.sendTimeout,
        itemLimit: RP.batching.itemLimit,
        paused: RP.paused
      }));
      return {
        add: function() {
          JP.debug("Adding transports");
          for (var fP = arguments.length, SP = new Array(fP), GP = 0; GP < fP; GP++) SP[GP] = arguments[GP];
          SP.forEach((fP => {
            JP.debug(`Adding "${fP.name}" transport`), sP.some((PP => PP === fP)) ? JP.warn(`Transport ${fP.name} is already added`) : (fP.unpatchedConsole = PP, fP.internalLogger = JP, fP.config = RP, fP.metas = AP, sP.push(fP))
          }))
        },
        addBeforeSendHooks: function() {
          JP.debug("Adding beforeSendHooks\n", SP);
          for (var PP = arguments.length, RP = new Array(PP), AP = 0; AP < PP; AP++) RP[AP] = arguments[AP];
          RP.forEach((PP => {
            PP && SP.push(PP)
          }))
        },
        getBeforeSendHooks: () => [...SP],
        execute: PP => {
          var fP;
          if (!RP.paused && eJ(AP).shouldCapture()) {
            if (gP = PP.meta, !ks.has(gP)) {
              var SP, wP, IP;
              const JP = null === (SP = AP.value.session) || void 0 === SP ? void 0 : SP.id,
                fP = es(AP);
              if (RP.paused) return;
              const sP = EJ({}, PP.meta);
              (null === (wP = sP.session) || void 0 === wP ? void 0 : wP.id) === JP && (null === (IP = fP.session) || void 0 === IP ? void 0 : IP.id) !== JP && (void 0 === fP.session ? delete sP.session : sP.session = fP.session), PP = EJ(EJ({}, PP), {}, {
                meta: qs(sP)
              })
            }
            var gP;
            (null === (fP = RP.batching) || void 0 === fP ? void 0 : fP.enabled) && (null === lP || void 0 === lP || lP.addItem(PP)), (PP => {
              var AP;
              if ((null === (AP = RP.batching) || void 0 === AP ? void 0 : AP.enabled) && sP.every((PP => PP.isBatched()))) return;
              const [fP] = GP([PP]);
              if (void 0 !== fP)
                for (const GP of sP) {
                  var SP;
                  JP.debug(`Transporting item using ${GP.name}\n`, fP), GP.isBatched() ? (null === (SP = RP.batching) || void 0 === SP ? void 0 : SP.enabled) || GP.send([fP]) : GP.send(fP)
                }
            })(PP)
          }
        },
        isPaused: () => RP.paused,
        pause: () => {
          JP.debug("Pausing transports"), null === lP || void 0 === lP || lP.pause(), RP.paused = !0
        },
        remove: function() {
          JP.debug("Removing transports");
          for (var PP = arguments.length, RP = new Array(PP), AP = 0; AP < PP; AP++) RP[AP] = arguments[AP];
          RP.forEach((PP => {
            JP.debug(`Removing "${PP.name}" transport`);
            const RP = sP.indexOf(PP); - 1 !== RP ? sP.splice(RP, 1) : JP.warn(`Transport "${PP.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var PP = arguments.length, RP = new Array(PP), AP = 0; AP < PP; AP++) RP[AP] = arguments[AP];
          JP.debug("Removing beforeSendHooks"), SP = SP.filter((PP => !RP.includes(PP)))
        },
        get transports() {
          return [...sP]
        },
        unpause: () => {
          JP.debug("Unpausing transports"), null === lP || void 0 === lP || lP.start(), RP.paused = !1
        }
      }
    }

    function Cs(PP, JP) {
      if (JP.preserveOriginalError)
        for (const RP of PP) "exception" === RP.type && delete RP.payload.originalError;
      return PP
    }
    let Ms = uJ;

    function Us(PP) {
      var JP;
      return Ms = null !== (JP = PP.unpatchedConsole) && void 0 !== JP ? JP : Ms, Ms
    }
    let ts, bs = CJ;

    function Vs(PP, JP) {
      return bs = ms(PP, JP.internalLoggerLevel), bs
    }

    function Es(PP) {
      let {
        internalLogger: JP,
        config: RP,
        metas: AP,
        transports: fP,
        tracesApi: sP,
        userActionsApi: SP
      } = PP;
      var GP;
      JP.debug("Initializing exceptions API");
      let lP = null;
      ts = null !== (GP = RP.parseStacktrace) && void 0 !== GP ? GP : ts;
      const wP = PP => {
          JP.debug("Changing stacktrace parser"), ts = null !== PP && void 0 !== PP ? PP : ts
        },
        {
          ignoreErrors: IP = [],
          preserveOriginalError: gP
        } = RP;
      return wP(RP.parseStacktrace), {
        changeStacktraceParser: wP,
        getStacktraceParser: () => ts,
        pushError: function(PP) {
          let {
            skipDedupe: GP,
            stackFrames: wP,
            type: jP,
            context: vP,
            spanContext: yP,
            timestampOverwriteMs: zP,
            originalError: pP,
            fingerprint: xP,
            fatal: LP
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(PP, JP) {
              const {
                message: RP,
                name: AP,
                stack: fP
              } = JP;
              return sP = PP, SP = RP + " " + AP + " " + fP, sP.some((PP => DP(PP) ? SP.includes(PP) : !!SP.match(PP)));
              var sP, SP
            }(IP, null !== pP && void 0 !== pP ? pP : PP)) try {
            var HP, ZP;
            if (!eJ(AP).shouldCapture()) return;
            const IP = cJ(EJ(EJ({}, function(PP) {
                let JP = PP.cause;
                FP(JP) ? JP = PP.cause.toString() : null !== JP && (iP(PP.cause) || mP(PP.cause)) ? JP = NJ(PP.cause) : null != JP && (JP = PP.cause.toString());
                return null == JP ? {} : {
                  cause: JP
                }
              }(null !== pP && void 0 !== pP ? pP : PP)), null !== vP && void 0 !== vP ? vP : {})),
              DP = EJ(EJ(EJ(EJ({
                type: jP || PP.name || "Error",
                value: PP.message,
                timestamp: zP ? zJ(zP) : yJ(),
                trace: yP ? {
                  trace_id: yP.traceId,
                  span_id: yP.spanId
                } : sP.getTraceContext()
              }, MP(IP) ? {} : {
                context: IP
              }), gP ? {
                originalError: pP
              } : {}), xP ? {
                fingerprint: xP
              } : {}), void 0 !== LP ? {
                fatal: LP
              } : {});
            wP = null !== (HP = wP) && void 0 !== HP ? HP : PP.stack ? null === ts || void 0 === ts ? void 0 : ts(PP).frames : void 0, (null === wP || void 0 === wP ? void 0 : wP.length) && (DP.stacktrace = {
              frames: wP
            });
            const TP = {
              type: DP.type,
              value: DP.value,
              stacktrace: DP.stacktrace,
              context: DP.context,
              fingerprint: DP.fingerprint,
              fatal: null !== (ZP = DP.fatal) && void 0 !== ZP && ZP
            };
            if (!GP && RP.dedupe && !nP(lP) && LJ(TP, lP)) return void JP.debug("Skipping error push because it is the same as the last one\n", DP);
            const hP = lP,
              aP = es(AP);
            if (lP !== hP && !GP && RP.dedupe && LJ(TP, lP)) return;
            lP = TP;
            const YP = {
              meta: aP,
              payload: DP,
              type: "exception"
            };
            JP.debug("Pushing exception\n", YP), Df(SP.getActiveUserAction(), YP) || fP.execute(YP)
          } catch (TP) {
            JP.error("Error pushing event", TP)
          }
        }
      }
    }

    function us(PP, JP, RP, AP, fP) {
      JP.debug("Initializing API");
      let sP = null;
      const SP = function(PP) {
          let {
            transports: JP,
            internalLogger: RP,
            config: AP,
            pushEvent: fP
          } = PP;
          var sP;
          const SP = null === (sP = AP.userActionsInstrumentation) || void 0 === sP ? void 0 : sP.excludeItem;
          let GP;
          const lP = () => GP;
          return {
            startUserAction: (PP, AP, sP) => {
              if (void 0 === lP()) {
                const RP = new Zf({
                  name: PP,
                  transports: JP,
                  attributes: AP,
                  trigger: (null === sP || void 0 === sP ? void 0 : sP.triggerName) || "faroApiCall",
                  importance: (null === sP || void 0 === sP ? void 0 : sP.importance) || Lf.Normal,
                  trackUserActionsExcludeItem: SP,
                  pushEvent: fP
                });
                return RP.filter((PP => [3, 2].includes(PP))).first().subscribe((() => {
                  GP = void 0
                })), nf.notify({
                  type: xf,
                  userAction: RP,
                  initialActivityTimeout: null === sP || void 0 === sP ? void 0 : sP.initialActivityTimeout
                }), GP = RP, GP
              }
              RP.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: lP
          }
        }({
          transports: fP,
          config: RP,
          internalLogger: JP,
          pushEvent: (PP, RP, AP, fP) => {
            sP ? sP(PP, RP, AP, fP) : JP.warn("pushEventImpl is not initialized. Event dropped:", {
              name: PP,
              attributes: RP,
              domain: AP,
              options: fP
            })
          }
        }),
        GP = function(PP, JP, RP, AP, fP) {
          let sP;
          return JP.debug("Initializing traces API"), {
            getOTEL: () => sP,
            getTraceContext: () => {
              const PP = null === sP || void 0 === sP ? void 0 : sP.trace.getSpanContext(sP.context.active());
              return PP ? {
                trace_id: PP.traceId,
                span_id: PP.spanId
              } : void 0
            },
            initOTEL: (PP, RP) => {
              JP.debug("Initializing OpenTelemetry"), sP = {
                trace: PP,
                context: RP
              }
            },
            isOTELInitialized: () => !!sP,
            pushTraces: PP => {
              try {
                if (!eJ(AP).shouldCapture()) return;
                const RP = {
                  type: "trace",
                  payload: PP,
                  meta: es(AP)
                };
                JP.debug("Pushing trace\n", RP), fP.execute(RP)
              } catch (RP) {
                JP.error("Error pushing trace\n", RP)
              }
            }
          }
        }(0, JP, 0, AP, fP),
        lP = {
          unpatchedConsole: PP,
          internalLogger: JP,
          userActionsApi: SP,
          config: RP,
          metas: AP,
          transports: fP,
          tracesApi: GP
        },
        wP = function(PP) {
          let {
            internalLogger: JP,
            config: RP,
            metas: AP,
            transports: fP,
            tracesApi: sP,
            userActionsApi: SP
          } = PP, GP = null;
          return {
            pushEvent: function(PP, lP, wP) {
              let {
                skipDedupe: IP,
                spanContext: gP,
                timestampOverwriteMs: jP,
                customPayloadTransformer: vP = PP => PP
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!eJ(AP).shouldCapture()) return;
                const yP = cJ(lP),
                  zP = vP({
                    name: PP,
                    domain: null !== wP && void 0 !== wP ? wP : RP.eventDomain,
                    attributes: MP(yP) ? void 0 : yP,
                    timestamp: jP ? zJ(jP) : yJ(),
                    trace: gP ? {
                      trace_id: gP.traceId,
                      span_id: gP.spanId
                    } : sP.getTraceContext()
                  }),
                  pP = {
                    name: zP.name,
                    attributes: zP.attributes,
                    domain: zP.domain
                  };
                if (!IP && RP.dedupe && !nP(GP) && LJ(pP, GP)) return void JP.debug("Skipping event push because it is the same as the last one\n", zP);
                const xP = GP,
                  LP = es(AP);
                if (GP !== xP && !IP && RP.dedupe && LJ(pP, GP)) return;
                GP = pP;
                const HP = {
                  meta: LP,
                  payload: zP,
                  type: "event"
                };
                JP.debug("Pushing event\n", HP), Df(SP.getActiveUserAction(), HP) || fP.execute(HP)
              } catch (yP) {
                JP.error("Error pushing event", yP)
              }
            }
          }
        }(lP);
      return sP = wP.pushEvent, EJ(EJ(EJ(EJ(EJ(EJ(EJ({}, GP), Es(lP)), function(PP) {
        let JP, RP, AP, fP, {
          internalLogger: sP,
          metas: SP
        } = PP;
        sP.debug("Initializing meta API");
        const GP = PP => {
            RP && SP.remove(RP), RP = {
              user: PP
            }, SP.add(RP)
          },
          lP = (PP, RP) => {
            var AP;
            const fP = null === RP || void 0 === RP ? void 0 : RP.overrides,
              sP = fP ? {
                overrides: EJ(EJ({}, null === JP || void 0 === JP || null === (AP = JP.session) || void 0 === AP ? void 0 : AP.overrides), fP)
              } : {};
            JP && SP.remove(JP), JP = {
              session: EJ(EJ({}, MP(PP) ? void 0 : PP), sP)
            }, SP.add(JP)
          },
          wP = (PP, JP) => {
            eJ(SP).notifySessionUpdate({
              type: "replace",
              session: PP,
              overrides: null === JP || void 0 === JP ? void 0 : JP.overrides
            }), lP(PP, JP)
          },
          IP = () => SP.value.session,
          gP = () => SP.value.page;
        return {
          setUser: GP,
          resetUser: GP,
          setSession: wP,
          resetSession: wP,
          getSession: IP,
          setView: (PP, JP) => {
            var RP;
            if ((null === JP || void 0 === JP ? void 0 : JP.overrides) && (eJ(SP).notifySessionUpdate({
                type: "overrides",
                overrides: JP.overrides
              }), lP(IP(), {
                overrides: JP.overrides
              })), (null === AP || void 0 === AP || null === (RP = AP.view) || void 0 === RP ? void 0 : RP.name) === (null === PP || void 0 === PP ? void 0 : PP.name)) return;
            const fP = AP;
            AP = {
              view: PP
            }, SP.add(AP), fP && SP.remove(fP)
          },
          getView: () => SP.value.view,
          setPage: PP => {
            var JP;
            const RP = DP(PP) ? EJ(EJ({}, null !== (JP = null === fP || void 0 === fP ? void 0 : fP.page) && void 0 !== JP ? JP : gP()), {}, {
              id: PP
            }) : PP;
            fP && SP.remove(fP), fP = {
              page: RP
            }, SP.add(fP)
          },
          getPage: gP
        }
      }(lP)), function(PP) {
        let {
          internalLogger: JP,
          config: RP,
          metas: AP,
          transports: fP,
          tracesApi: sP,
          userActionsApi: SP
        } = PP;
        var GP;
        JP.debug("Initializing logs API");
        let lP = null;
        const wP = null !== (GP = RP.logArgsSerializer) && void 0 !== GP ? GP : OR;
        return {
          pushLog: function(PP) {
            let {
              context: GP,
              level: IP,
              skipDedupe: gP,
              spanContext: jP,
              timestampOverwriteMs: vP
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!eJ(AP).shouldCapture()) return;
              const yP = cJ(GP),
                zP = {
                  message: wP(PP),
                  level: null !== IP && void 0 !== IP ? IP : "log",
                  context: MP(yP) ? void 0 : yP,
                  timestamp: vP ? zJ(vP) : yJ(),
                  trace: jP ? {
                    trace_id: jP.traceId,
                    span_id: jP.spanId
                  } : sP.getTraceContext()
                },
                pP = {
                  message: zP.message,
                  level: zP.level,
                  context: zP.context
                };
              if (!gP && RP.dedupe && !nP(lP) && LJ(pP, lP)) return void JP.debug("Skipping log push because it is the same as the last one\n", zP);
              const xP = lP,
                LP = es(AP);
              if (lP !== xP && !gP && RP.dedupe && LJ(pP, lP)) return;
              lP = pP;
              const HP = {
                type: "log",
                payload: zP,
                meta: LP
              };
              JP.debug("Pushing log\n", HP), Df(SP.getActiveUserAction(), HP) || fP.execute(HP)
            } catch (yP) {
              JP.error("Error pushing log\n", yP)
            }
          }
        }
      }(lP)), function(PP) {
        let {
          internalLogger: JP,
          config: RP,
          metas: AP,
          transports: fP,
          tracesApi: sP,
          userActionsApi: SP
        } = PP;
        JP.debug("Initializing measurements API");
        let GP = null;
        return {
          pushMeasurement: function(PP) {
            let {
              skipDedupe: lP,
              context: wP,
              spanContext: IP,
              timestampOverwriteMs: gP
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!eJ(AP).shouldCapture()) return;
              const jP = cJ(wP),
                vP = EJ(EJ({}, PP), {}, {
                  trace: IP ? {
                    trace_id: IP.traceId,
                    span_id: IP.spanId
                  } : sP.getTraceContext(),
                  timestamp: gP ? zJ(gP) : yJ(),
                  context: MP(jP) ? void 0 : jP
                }),
                yP = {
                  type: vP.type,
                  values: vP.values,
                  context: vP.context
                };
              if (!lP && RP.dedupe && !nP(GP) && LJ(yP, GP)) return void JP.debug("Skipping measurement push because it is the same as the last one\n", vP);
              const zP = GP,
                pP = es(AP);
              if (GP !== zP && !lP && RP.dedupe && LJ(yP, GP)) return;
              GP = yP;
              const xP = {
                type: "measurement",
                payload: vP,
                meta: pP
              };
              JP.debug("Pushing measurement\n", xP), Df(SP.getActiveUserAction(), xP) || fP.execute(xP)
            } catch (jP) {
              JP.error("Error pushing measurement\n", jP)
            }
          }
        }
      }(lP)), wP), SP)
    }

    function PS(PP) {
      const JP = Us(PP),
        RP = Vs(JP, PP);
      if (yP() && !PP.isolate) return void RP.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      RP.debug("Initializing");
      const AP = function(PP, JP) {
          let RP, AP = [],
            fP = [],
            sP = [],
            SP = 0,
            GP = 0;
          const lP = () => AP.reduce(((PP, JP) => Object.assign(PP, WP(JP) ? JP() : JP)), {}),
            wP = () => {
              if (fP.length) {
                const PP = lP();
                fP.forEach((JP => JP(PP)))
              }
            };
          return {
            add: function() {
              for (var PP = arguments.length, RP = new Array(PP), fP = 0; fP < PP; fP++) RP[fP] = arguments[fP];
              JP.debug("Adding metas\n", RP), AP.push(...RP), wP()
            },
            remove: function() {
              for (var PP = arguments.length, RP = new Array(PP), fP = 0; fP < PP; fP++) RP[fP] = arguments[fP];
              JP.debug("Removing metas\n", RP), AP = AP.filter((PP => !RP.includes(PP))), wP()
            },
            addListener: PP => {
              JP.debug("Adding metas listener\n", PP), fP.push(PP)
            },
            removeListener: PP => {
              JP.debug("Removing metas listener\n", PP), fP = fP.filter((JP => JP !== PP))
            },
            capture: PP => {
              var JP;
              const AP = void 0 !== RP,
                fP = null !== (JP = RP) && void 0 !== JP ? JP : sP;
              AP || (RP = fP, SP = 0, GP = fP.length);
              try {
                for (; SP < GP;) {
                  const PP = fP[SP++];
                  null === PP || void 0 === PP || PP()
                }
                const JP = qs(lP());
                return null === PP || void 0 === PP || PP(), JP
              } finally {
                AP || (RP = void 0)
              }
            },
            addCaptureListener: PP => {
              sP.push(PP)
            },
            removeCaptureListener: PP => {
              sP = sP.filter((JP => JP !== PP))
            },
            get value() {
              return lP()
            }
          }
        }(0, RP),
        fP = Qs(JP, RP, PP, AP),
        sP = us(JP, RP, PP, AP, fP),
        SP = function(PP, JP, RP, AP, fP, sP) {
          JP.debug("Initializing instrumentations");
          const SP = [];
          return {
            add: function() {
              JP.debug("Adding instrumentations");
              for (var GP = arguments.length, lP = new Array(GP), wP = 0; wP < GP; wP++) lP[wP] = arguments[wP];
              lP.forEach((GP => {
                JP.debug(`Adding "${GP.name}" instrumentation`), SP.some((PP => PP.name === GP.name)) ? JP.warn(`Instrumentation ${GP.name} is already added`) : (GP.unpatchedConsole = PP, GP.internalLogger = JP, GP.config = RP, GP.metas = AP, GP.transports = fP, GP.api = sP, SP.push(GP), GP.initialize())
              }))
            },
            get instrumentations() {
              return [...SP]
            },
            remove: function() {
              JP.debug("Removing instrumentations");
              for (var PP = arguments.length, RP = new Array(PP), AP = 0; AP < PP; AP++) RP[AP] = arguments[AP];
              RP.forEach((PP => {
                var RP, AP;
                JP.debug(`Removing "${PP.name}" instrumentation`);
                const fP = SP.reduce(((JP, RP, AP) => null === JP && RP.name === PP.name ? AP : null), null);
                null !== fP ? (null === (RP = (AP = SP[fP]).destroy) || void 0 === RP || RP.call(AP), SP.splice(fP, 1)) : JP.warn(`Instrumentation "${PP.name}" is not added`)
              }))
            }
          }
        }(JP, RP, PP, AP, fP, sP),
        GP = pP(JP, RP, PP, AP, fP, sP, SP);
      return Ks(GP),
        function(PP) {
          PP.transports.add(...PP.config.transports), PP.transports.addBeforeSendHooks(PP.config.beforeSend)
        }(GP),
        function(PP) {
          PP.instrumentations.add(...PP.config.instrumentations)
        }(GP), GP
    }

    function JS(PP) {
      const JP = os(PP);
      if (JP) return PS(JP)
    }
  },
  8783: function(PP, JP, RP) {
    var AP;
    ! function(fP, sP) {
      var SP = "function",
        GP = "undefined",
        lP = "object",
        wP = "string",
        IP = "major",
        gP = "model",
        jP = "name",
        vP = "type",
        yP = "vendor",
        zP = "version",
        pP = "architecture",
        xP = "console",
        LP = "mobile",
        HP = "tablet",
        ZP = "smarttv",
        nP = "wearable",
        DP = "embedded",
        TP = "Amazon",
        hP = "Apple",
        aP = "ASUS",
        YP = "BlackBerry",
        iP = "Browser",
        WP = "Chrome",
        mP = "Firefox",
        OP = "Google",
        rP = "Honor",
        XP = "Huawei",
        oP = "LG",
        NP = "Microsoft",
        cP = "Motorola",
        FP = "Nvidia",
        kP = "OnePlus",
        qP = "Opera",
        eP = "OPPO",
        dP = "Samsung",
        KP = "Sharp",
        BP = "Sony",
        QP = "Xiaomi",
        CP = "Zebra",
        MP = "Facebook",
        UP = "Chromium OS",
        tP = "Mac OS",
        bP = " Browser",
        VP = function(PP) {
          for (var JP = {}, RP = 0; RP < PP.length; RP++) JP[PP[RP].toUpperCase()] = PP[RP];
          return JP
        },
        EP = function(PP, JP) {
          return typeof PP === wP && -1 !== uP(JP).indexOf(uP(PP))
        },
        uP = function(PP) {
          return PP.toLowerCase()
        },
        PJ = function(PP, JP) {
          if (typeof PP === wP) return PP = PP.replace(/^\s\s*/, ""), typeof JP === GP ? PP : PP.substring(0, 500)
        },
        JJ = function(PP, JP) {
          for (var RP, AP, fP, GP, wP, IP, gP = 0; gP < JP.length && !wP;) {
            var jP = JP[gP],
              vP = JP[gP + 1];
            for (RP = AP = 0; RP < jP.length && !wP && jP[RP];)
              if (wP = jP[RP++].exec(PP))
                for (fP = 0; fP < vP.length; fP++) IP = wP[++AP], typeof(GP = vP[fP]) === lP && GP.length > 0 ? 2 === GP.length ? typeof GP[1] == SP ? this[GP[0]] = GP[1].call(this, IP) : this[GP[0]] = GP[1] : 3 === GP.length ? typeof GP[1] !== SP || GP[1].exec && GP[1].test ? this[GP[0]] = IP ? IP.replace(GP[1], GP[2]) : sP : this[GP[0]] = IP ? GP[1].call(this, IP, GP[2]) : sP : 4 === GP.length && (this[GP[0]] = IP ? GP[3].call(this, IP.replace(GP[1], GP[2])) : sP) : this[GP] = IP || sP;
            gP += 2
          }
        },
        RJ = function(PP, JP) {
          for (var RP in JP)
            if (typeof JP[RP] === lP && JP[RP].length > 0) {
              for (var AP = 0; AP < JP[RP].length; AP++)
                if (EP(JP[RP][AP], PP)) return "?" === RP ? sP : RP
            } else if (EP(JP[RP], PP)) return "?" === RP ? sP : RP;
          return JP.hasOwnProperty("*") ? JP["*"] : PP
        },
        AJ = {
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
        fJ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [zP, [jP, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [zP, [jP, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [jP, zP],
            [/opios[\/ ]+([\w\.]+)/i],
            [zP, [jP, qP + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [zP, [jP, qP + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [zP, [jP, qP]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [zP, [jP, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [zP, [jP, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [jP, zP],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [zP, [jP, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [zP, [jP, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [zP, [jP, "UC" + iP]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [zP, [jP, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [zP, [jP, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [zP, [jP, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [zP, [jP, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [zP, [jP, "Smart Lenovo " + iP]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [jP, /(.+)/, "$1 Secure " + iP], zP
            ],
            [/\bfocus\/([\w\.]+)/i],
            [zP, [jP, mP + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [zP, [jP, qP + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [zP, [jP, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [zP, [jP, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [zP, [jP, qP + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [zP, [jP, "MIUI" + bP]],
            [/fxios\/([\w\.-]+)/i],
            [zP, [jP, mP]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [zP, [jP, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [jP, /(.+)/, "$1Browser"], zP
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [jP, /(.+)/, "$1" + bP], zP
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [zP, [jP, dP + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [zP, [jP, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [jP, "Sogou Mobile"], zP
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [jP, zP],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [jP],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [zP, jP],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [jP, MP], zP
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [jP, zP],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [zP, [jP, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [zP, [jP, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [zP, [jP, WP + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [jP, WP + " WebView"], zP
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [zP, [jP, "Android " + iP]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [jP, zP],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [zP, [jP, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [zP, jP],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [jP, [zP, RJ, {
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
            [jP, zP],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [jP, "Netscape"], zP
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [jP, zP],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [zP, [jP, mP + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [jP, [zP, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [jP, [zP, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [pP, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [pP, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [pP, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [pP, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [pP, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [pP, /ower/, "", uP]
            ],
            [/ sun4\w[;\)]/i],
            [
              [pP, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [pP, uP]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [gP, [yP, dP],
              [vP, HP]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [gP, [yP, dP],
              [vP, LP]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [gP, [yP, hP],
              [vP, LP]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [gP, [yP, hP],
              [vP, HP]
            ],
            [/(macintosh);/i],
            [gP, [yP, hP]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [gP, [yP, KP],
              [vP, LP]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [gP, [yP, rP],
              [vP, HP]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [gP, [yP, rP],
              [vP, LP]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [gP, [yP, XP],
              [vP, HP]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [gP, [yP, XP],
              [vP, LP]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [gP, /_/g, " "],
              [yP, QP],
              [vP, HP]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [gP, /_/g, " "],
              [yP, QP],
              [vP, LP]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [gP, [yP, eP],
              [vP, LP]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [gP, [yP, RJ, {
                OnePlus: ["304", "403", "203"],
                "*": eP
              }],
              [vP, HP]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [gP, [yP, "Vivo"],
              [vP, LP]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [gP, [yP, "Realme"],
              [vP, LP]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [gP, [yP, cP],
              [vP, LP]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [gP, [yP, cP],
              [vP, HP]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [gP, [yP, oP],
              [vP, HP]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [gP, [yP, oP],
              [vP, LP]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [gP, [yP, "Lenovo"],
              [vP, HP]
            ],
            [/(nokia) (t[12][01])/i],
            [yP, gP, [vP, HP]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [gP, /_/g, " "],
              [vP, LP],
              [yP, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [gP, [yP, OP],
              [vP, HP]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [gP, [yP, OP],
              [vP, LP]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [gP, [yP, BP],
              [vP, LP]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [gP, "Xperia Tablet"],
              [yP, BP],
              [vP, HP]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [gP, [yP, kP],
              [vP, LP]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [gP, [yP, TP],
              [vP, HP]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [gP, /(.+)/g, "Fire Phone $1"],
              [yP, TP],
              [vP, LP]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [gP, yP, [vP, HP]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [gP, [yP, YP],
              [vP, LP]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [gP, [yP, aP],
              [vP, HP]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [gP, [yP, aP],
              [vP, LP]
            ],
            [/(nexus 9)/i],
            [gP, [yP, "HTC"],
              [vP, HP]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [yP, [gP, /_/g, " "],
              [vP, LP]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [gP, [yP, "TCL"],
              [vP, HP]
            ],
            [/(itel) ((\w+))/i],
            [
              [yP, uP], gP, [vP, RJ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [gP, [yP, "Acer"],
              [vP, HP]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [gP, [yP, "Meizu"],
              [vP, LP]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [gP, [yP, "Ulefone"],
              [vP, LP]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [gP, [yP, "Energizer"],
              [vP, LP]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [gP, [yP, "Cat"],
              [vP, LP]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [gP, [yP, "Smartfren"],
              [vP, LP]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [gP, [yP, "Nothing"],
              [vP, LP]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [gP, [yP, "Archos"],
              [vP, HP]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [gP, [yP, "Archos"],
              [vP, LP]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [yP, gP, [vP, HP]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [yP, gP, [vP, LP]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [yP, gP, [vP, HP]],
            [/(surface duo)/i],
            [gP, [yP, NP],
              [vP, HP]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [gP, [yP, "Fairphone"],
              [vP, LP]
            ],
            [/(u304aa)/i],
            [gP, [yP, "AT&T"],
              [vP, LP]
            ],
            [/\bsie-(\w*)/i],
            [gP, [yP, "Siemens"],
              [vP, LP]
            ],
            [/\b(rct\w+) b/i],
            [gP, [yP, "RCA"],
              [vP, HP]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [gP, [yP, "Dell"],
              [vP, HP]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [gP, [yP, "Verizon"],
              [vP, HP]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [gP, [yP, "Barnes & Noble"],
              [vP, HP]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [gP, [yP, "NuVision"],
              [vP, HP]
            ],
            [/\b(k88) b/i],
            [gP, [yP, "ZTE"],
              [vP, HP]
            ],
            [/\b(nx\d{3}j) b/i],
            [gP, [yP, "ZTE"],
              [vP, LP]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [gP, [yP, "Swiss"],
              [vP, LP]
            ],
            [/\b(zur\d{3}) b/i],
            [gP, [yP, "Swiss"],
              [vP, HP]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [gP, [yP, "Zeki"],
              [vP, HP]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [yP, "Dragon Touch"], gP, [vP, HP]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [gP, [yP, "Insignia"],
              [vP, HP]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [gP, [yP, "NextBook"],
              [vP, HP]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [yP, "Voice"], gP, [vP, LP]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [yP, "LvTel"], gP, [vP, LP]
            ],
            [/\b(ph-1) /i],
            [gP, [yP, "Essential"],
              [vP, LP]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [gP, [yP, "Envizen"],
              [vP, HP]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [gP, [yP, "MachSpeed"],
              [vP, HP]
            ],
            [/\btu_(1491) b/i],
            [gP, [yP, "Rotor"],
              [vP, HP]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [gP, [yP, FP],
              [vP, HP]
            ],
            [/(sprint) (\w+)/i],
            [yP, gP, [vP, LP]],
            [/(kin\.[onetw]{3})/i],
            [
              [gP, /\./g, " "],
              [yP, NP],
              [vP, LP]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [gP, [yP, CP],
              [vP, HP]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [gP, [yP, CP],
              [vP, LP]
            ],
            [/smart-tv.+(samsung)/i],
            [yP, [vP, ZP]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [gP, /^/, "SmartTV"],
              [yP, dP],
              [vP, ZP]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [yP, oP],
              [vP, ZP]
            ],
            [/(apple) ?tv/i],
            [yP, [gP, hP + " TV"],
              [vP, ZP]
            ],
            [/crkey/i],
            [
              [gP, WP + "cast"],
              [yP, OP],
              [vP, ZP]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [gP, [yP, TP],
              [vP, ZP]
            ],
            [/(shield \w+ tv)/i],
            [gP, [yP, FP],
              [vP, ZP]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [gP, [yP, KP],
              [vP, ZP]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [gP, [yP, BP],
              [vP, ZP]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [gP, [yP, QP],
              [vP, ZP]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [yP, gP, [vP, ZP]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [yP, PJ],
              [gP, PJ],
              [vP, ZP]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [gP, [vP, ZP]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [vP, ZP]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [yP, gP, [vP, xP]],
            [/droid.+; (shield)( bui|\))/i],
            [gP, [yP, FP],
              [vP, xP]
            ],
            [/(playstation \w+)/i],
            [gP, [yP, BP],
              [vP, xP]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [gP, [yP, NP],
              [vP, xP]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [gP, [yP, dP],
              [vP, nP]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [yP, gP, [vP, nP]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [gP, [yP, eP],
              [vP, nP]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [gP, [yP, hP],
              [vP, nP]
            ],
            [/(opwwe\d{3})/i],
            [gP, [yP, kP],
              [vP, nP]
            ],
            [/(moto 360)/i],
            [gP, [yP, cP],
              [vP, nP]
            ],
            [/(smartwatch 3)/i],
            [gP, [yP, BP],
              [vP, nP]
            ],
            [/(g watch r)/i],
            [gP, [yP, oP],
              [vP, nP]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [gP, [yP, CP],
              [vP, nP]
            ],
            [/droid.+; (glass) \d/i],
            [gP, [yP, OP],
              [vP, nP]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [yP, gP, [vP, nP]],
            [/; (quest( \d| pro)?)/i],
            [gP, [yP, MP],
              [vP, nP]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [yP, [vP, DP]],
            [/(aeobc)\b/i],
            [gP, [yP, TP],
              [vP, DP]
            ],
            [/(homepod).+mac os/i],
            [gP, [yP, hP],
              [vP, DP]
            ],
            [/windows iot/i],
            [
              [vP, DP]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [gP, [vP, LP]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [gP, [vP, HP]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [vP, HP]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [vP, LP]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [gP, [yP, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [zP, [jP, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [jP, zP],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [zP, [jP, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [jP, zP],
            [/ladybird\//i],
            [
              [jP, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [zP, jP]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [jP, zP],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [jP, [zP, RJ, AJ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [zP, RJ, AJ],
              [jP, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [zP, /_/g, "."],
              [jP, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [jP, tP],
              [zP, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [zP, jP],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [jP, /(.+)/, "$1 Touch"], zP
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [jP, zP],
            [/\(bb(10);/i],
            [zP, [jP, YP]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [zP, [jP, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [zP, [jP, mP + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [zP, [jP, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [zP, [jP, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [zP, [jP, WP + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [jP, UP], zP
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [jP, zP],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [jP, "Solaris"], zP
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [jP, zP]
          ]
        },
        sJ = function(PP, JP) {
          if (typeof PP === lP && (JP = PP, PP = sP), !(this instanceof sJ)) return new sJ(PP, JP).getResult();
          var RP = typeof fP !== GP && fP.navigator ? fP.navigator : sP,
            AP = PP || (RP && RP.userAgent ? RP.userAgent : ""),
            xP = RP && RP.userAgentData ? RP.userAgentData : sP,
            ZP = JP ? function(PP, JP) {
              var RP = {};
              for (var AP in PP) JP[AP] && JP[AP].length % 2 === 0 ? RP[AP] = JP[AP].concat(PP[AP]) : RP[AP] = PP[AP];
              return RP
            }(fJ, JP) : fJ,
            nP = RP && RP.userAgent == AP;
          return this.getBrowser = function() {
            var PP, JP = {};
            return JP[jP] = sP, JP[zP] = sP, JJ.call(JP, AP, ZP.browser), JP[IP] = typeof(PP = JP[zP]) === wP ? PP.replace(/[^\d\.]/g, "").split(".")[0] : sP, nP && RP && RP.brave && typeof RP.brave.isBrave == SP && (JP[jP] = "Brave"), JP
          }, this.getCPU = function() {
            var PP = {};
            return PP[pP] = sP, JJ.call(PP, AP, ZP.cpu), PP
          }, this.getDevice = function() {
            var PP = {};
            return PP[yP] = sP, PP[gP] = sP, PP[vP] = sP, JJ.call(PP, AP, ZP.device), nP && !PP[vP] && xP && xP.mobile && (PP[vP] = LP), nP && "Macintosh" == PP[gP] && RP && typeof RP.standalone !== GP && RP.maxTouchPoints && RP.maxTouchPoints > 2 && (PP[gP] = "iPad", PP[vP] = HP), PP
          }, this.Ky = function() {
            var PP = {};
            return PP[jP] = sP, PP[zP] = sP, JJ.call(PP, AP, ZP.engine), PP
          }, this.getOS = function() {
            var PP = {};
            return PP[jP] = sP, PP[zP] = sP, JJ.call(PP, AP, ZP.os), nP && !PP[jP] && xP && xP.platform && "Unknown" != xP.platform && (PP[jP] = xP.platform.replace(/chrome os/i, UP).replace(/macos/i, tP)), PP
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.Ky(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return AP
          }, this.setUA = function(PP) {
            return AP = typeof PP === wP && PP.length > 500 ? PJ(PP, 500) : PP, this
          }, this.setUA(AP), this
        };
      sJ.VERSION = "1.0.41", sJ.BROWSER = VP([jP, zP, IP]), sJ.CPU = VP([pP]), sJ.DEVICE = VP([gP, yP, vP, xP, LP, ZP, HP, nP, DP]), sJ.ENGINE = sJ.OS = VP([jP, zP]), typeof JP !== GP ? (PP.exports && (JP = PP.exports = sJ), JP.UAParser = sJ) : RP.amdO ? (AP = function() {
        return sJ
      }.call(JP, RP, JP, PP)) === sP || (PP.exports = AP) : typeof fP !== GP && (fP.UAParser = sJ);
      var SJ = typeof fP !== GP && (fP.jQuery || fP.Zepto);
      if (SJ && !SJ.ua) {
        var GJ = new sJ;
        SJ.ua = GJ.getResult(), SJ.ua.get = function() {
          return GJ.getUA()
        }, SJ.ua.set = function(PP) {
          GJ.setUA(PP);
          var JP = GJ.getResult();
          for (var RP in JP) SJ.ua[RP] = JP[RP]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);