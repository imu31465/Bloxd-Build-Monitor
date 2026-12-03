export const id = 41;
export const ids = [41];
export const modules = {
  8447: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BaseExtension: () => Is,
      BaseInstrumentation: () => Rs,
      BaseTransport: () => hQ,
      CSPInstrumentation: () => KQ,
      ConsoleInstrumentation: () => Cs,
      ConsoleTransport: () => QT,
      EVENT_CLICK: () => kR,
      EVENT_NAVIGATION: () => bR,
      EVENT_ROUTE_CHANGE: () => KR,
      EVENT_SESSION_EXTEND: () => pR,
      EVENT_SESSION_RESUME: () => HR,
      EVENT_SESSION_START: () => SR,
      EVENT_VIEW_CHANGED: () => xR,
      ErrorsInstrumentation: () => is,
      FetchTransport: () => ST,
      InternalLoggerLevel: () => UR,
      LogLevel: () => bs,
      MAX_SESSION_PERSISTENCE_TIME: () => MI,
      NavigationInstrumentation: () => fQ,
      Observable: () => ks,
      PerformanceInstrumentation: () => aW,
      PersistentSessionsManager: () => mR,
      SESSION_EXPIRATION_TIME: () => TI,
      SESSION_INACTIVITY_TIME: () => eI,
      STORAGE_KEY: () => QI,
      SessionInstrumentation: () => Ws,
      TransportItemType: () => IT,
      UserActionInstrumentation: () => vQ,
      UserActionState: () => XQ,
      VERSION: () => ss,
      ViewInstrumentation: () => Vs,
      VolatileSessionsManager: () => VR,
      WebVitalsInstrumentation: () => FW,
      allLogLevels: () => Ss,
      browserMeta: () => aQ,
      buildStackFrame: () => Qs,
      captureMetas: () => VT,
      createInternalLogger: () => rT,
      createPromiseBuffer: () => JT,
      createSession: () => PQ,
      deepEqual: () => ER,
      defaultEventDomain: () => WI,
      defaultExceptionType: () => Ks,
      defaultGlobalObjectKey: () => dT,
      defaultInternalLoggerLevel: () => uR,
      defaultLogLevel: () => xs,
      faro: () => qI,
      genShortID: () => wR,
      getCurrentTimestamp: () => JR,
      getDataFromSafariExtensions: () => cs,
      getIgnoreUrls: () => NI,
      getInternalFaroFromGlobalObject: () => cI,
      getStackFramesFromError: () => qs,
      getTransportBody: () => WT,
      getUrlFromResource: () => oI,
      getWebInstrumentations: () => YQ,
      globalObject: () => lI,
      initializeFaro: () => hT,
      internalGlobalObjectKey: () => AI,
      isArray: () => jI,
      isBoolean: () => vI,
      isDomError: () => DI,
      isDomException: () => BI,
      isElement: () => fI,
      isElementDefined: () => tI,
      SA: () => uI,
      isError: () => mI,
      isErrorDefined: () => iI,
      isErrorEvent: () => VI,
      isEvent: () => FI,
      isEventDefined: () => CI,
      isFunction: () => dI,
      isInstanceOf: () => kI,
      isInt: () => pI,
      isInternalFaroOnGlobalObject: () => JI,
      isMap: () => UI,
      isMapDefined: () => YI,
      isNull: () => xI,
      isNumber: () => HI,
      isObject: () => rI,
      isPrimitive: () => LI,
      isRegExp: () => nI,
      isString: () => SI,
      isSymbol: () => KI,
      isSyntheticEvent: () => GI,
      isThenable: () => ZI,
      isToString: () => EI,
      isTypeof: () => wI,
      isUndefined: () => bI,
      makeCoreConfig: () => ZT,
      noop: () => YR,
      osMeta: () => oQ,
      parseStacktrace: () => Xs,
      sdkMeta: () => yQ,
      setInternalFaroOnGlobalObject: () => zI,
      transportItemTypeToBodyKey: () => RT,
      unknownString: () => ms,
      userActionDataAttribute: () => oW,
      userActionTimeoutDataAttribute: () => PW
    });
    const WI = "browser",
      QI = "com.grafana.faro.session",
      TI = 144e5,
      eI = 9e5,
      gI = 1e3,
      MI = eI,
      OI = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: MI
      };
    const lI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof sI.g ? sI.g : "undefined" !== typeof self ? self : void 0;
    const AI = "_faroInternal";

    function cI() {
      return lI[AI]
    }

    function zI(II) {
      II.config.isolate ? II.internalLogger.debug("Skipping registering internal Faro instance on global object") : (II.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(lI, AI, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: II
      }))
    }

    function JI() {
      return AI in lI
    }
    let qI = {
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

    function XI(II, RI, sI, WI, QI, TI, eI) {
      return RI.debug("Initializing Faro"), qI = {
          api: TI,
          config: sI,
          instrumentations: eI,
          internalLogger: RI,
          metas: WI,
          pause: QI.pause,
          transports: QI,
          unpatchedConsole: II,
          unpause: QI.unpause
        }, zI(qI),
        function(II) {
          if (II.config.preventGlobalExposure) II.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (II.internalLogger.debug(`Registering public faro reference in the global scope using "${II.config.globalObjectKey}" key`), II.config.globalObjectKey in lI) return void II.internalLogger.warn(`Skipping global registration due to key "${II.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(lI, II.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: II
            })
          }
        }(qI), qI
    }

    function wI(II, RI) {
      return typeof II === RI
    }

    function EI(II, RI) {
      return Object.prototype.toString.call(II) === `[object ${RI}]`
    }

    function kI(II, RI) {
      try {
        return II instanceof RI
      } catch (sI) {
        return !1
      }
    }
    const bI = II => wI(II, "undefined"),
      xI = II => wI(II, "null"),
      SI = II => wI(II, "string"),
      HI = II => wI(II, "number") && !isNaN(II) || wI(II, "bigint"),
      pI = II => HI(II) && Number.isInteger(II),
      vI = II => wI(II, "boolean"),
      KI = II => wI(II, "symbol"),
      rI = II => !xI(II) && wI(II, "object"),
      dI = II => wI(II, "function"),
      jI = II => EI(II, "Array"),
      nI = II => EI(II, "RegExp"),
      ZI = II => dI(null === II || void 0 === II ? void 0 : II.then),
      LI = II => !rI(II) && !dI(II),
      CI = "undefined" !== typeof Event,
      FI = II => CI && kI(II, Event),
      iI = "undefined" !== typeof Error,
      mI = II => iI && kI(II, Error),
      VI = II => EI(II, "ErrorEvent"),
      DI = II => EI(II, "DOMError"),
      BI = II => EI(II, "DOMException"),
      tI = "undefined" !== typeof Element,
      fI = II => tI && kI(II, Element),
      YI = "undefined" !== typeof Map,
      UI = II => YI && kI(II, Map),
      GI = II => rI(II) && "nativeEvent" in II && "preventDefault" in II && "stopPropagation" in II;

    function uI(II) {
      return null == II || (jI(II) || SI(II) ? 0 === II.length : !!rI(II) && 0 === Object.keys(II).length)
    }

    function NI() {
      return qI.transports.transports.flatMap((II => II.getIgnoreUrls()))
    }

    function aI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return NI().some((RI => II && null != II.match(RI)))
    }

    function oI(II) {
      return SI(II) ? II : II instanceof URL ? II.href : !uI(II) && dI(null === II || void 0 === II ? void 0 : II.toString) ? II.toString() : void 0
    }
    const PI = "sessionStorage",
      yI = "localStorage";

    function hI(II) {
      try {
        let RI;
        RI = window[II];
        const sI = "__faro_storage_test__";
        return RI.setItem(sI, sI), RI.removeItem(sI), !0
      } catch (sI) {
        var RI;
        return null === (RI = qI.internalLogger) || void 0 === RI || RI.info(`Web storage of type ${II} is not available. Reason: ${sI}`), !1
      }
    }

    function IR(II, RI) {
      return TR(RI) ? window[RI].getItem(II) : null
    }

    function RR(II, RI, sI) {
      if (TR(sI)) try {
        window[sI].setItem(II, RI)
      } catch (WI) {}
    }

    function sR(II, RI) {
      TR(RI) && window[RI].removeItem(II)
    }
    const WR = hI(yI),
      QR = hI(PI);

    function TR(II) {
      return II === yI ? WR : II === PI && QR
    }

    function eR(II) {
      return eR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, eR(II)
    }

    function gR(II) {
      var RI = function(II, RI) {
        if ("object" != eR(II) || !II) return II;
        var sI = II[Symbol.toPrimitive];
        if (void 0 !== sI) {
          var WI = sI.call(II, RI || "default");
          if ("object" != eR(WI)) return WI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RI ? String : Number)(II)
      }(II, "string");
      return "symbol" == eR(RI) ? RI : RI + ""
    }

    function MR(II, RI, sI) {
      return (RI = gR(RI)) in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function OR(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function lR(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? OR(Object(sI), !0).forEach((function(RI) {
          MR(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : OR(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }

    function AR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qI;
      var RI, sI, WI;
      const QI = II.config.sessionTracking,
        TI = null !== (RI = null !== (sI = null === QI || void 0 === QI || null === (WI = QI.sampler) || void 0 === WI ? void 0 : WI.call(QI, {
          metas: II.metas.value
        })) && void 0 !== sI ? sI : null === QI || void 0 === QI ? void 0 : QI.samplingRate) && void 0 !== RI ? RI : 1,
        eI = "number" === typeof TI ? function(II) {
          return Math.min(1, Math.max(0, II))
        }(TI) : 0;
      if (!(eI > 0)) return !1;
      if (1 === eI) return !0;
      try {
        const II = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === II || void 0 === II ? void 0 : II.getRandomValues)) {
          const RI = new Uint32Array(1);
          return II.getRandomValues(RI), RI[0] / Math.pow(2, 32) < eI
        }
      } catch (gI) {}
      return Math.random() < eI
    }

    function cR() {
      return Date.now()
    }

    function zR() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function JR() {
      return (new Date).toISOString()
    }

    function qR(II) {
      return new Date(II).toISOString()
    }
    const XR = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function wR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const RI = new Uint32Array(II),
        sI = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === sI || void 0 === sI ? void 0 : sI.getRandomValues) sI.getRandomValues(RI);
      else
        for (let QI = 0; QI < II; QI++) RI[QI] = Math.floor(4294967296 * Math.random());
      let WI = "";
      for (let QI = 0; QI < II; QI++) WI += XR[RI[QI] % 59];
      return WI
    }

    function ER(II, RI) {
      if (II === RI) return !0;
      if (wI(II, "number") && isNaN(II)) return wI(RI, "number") && isNaN(RI);
      const sI = jI(II),
        WI = jI(RI);
      if (sI !== WI) return !1;
      if (sI && WI) {
        const sI = II.length;
        if (sI !== RI.length) return !1;
        for (let WI = sI; 0 !== WI--;)
          if (!ER(II[WI], RI[WI])) return !1;
        return !0
      }
      const QI = rI(II),
        TI = rI(RI);
      if (QI !== TI) return !1;
      if (II && RI && QI && TI) {
        const sI = Object.keys(II),
          WI = Object.keys(RI);
        if (sI.length !== WI.length) return !1;
        for (let II of sI)
          if (!WI.includes(II)) return !1;
        for (let QI of sI)
          if (!ER(II[QI], RI[QI])) return !1;
        return !0
      }
      return !1
    }
    const kR = "click",
      bR = "navigation",
      xR = "view_changed",
      SR = "session_start",
      HR = "session_resume",
      pR = "session_extend",
      vR = "service_name_override",
      KR = "route_change";

    function rR() {
      let {
        sessionId: II,
        started: RI,
        lastActivity: sI,
        isSampled: WI = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, QI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI;
      var TI;
      const eI = cR(),
        gI = null === (TI = QI.config) || void 0 === TI || null === (TI = TI.sessionTracking) || void 0 === TI ? void 0 : TI.generateSessionId;
      return null == II && (II = "function" === typeof gI ? gI() : wR()), {
        sessionId: II,
        lastActivity: null !== sI && void 0 !== sI ? sI : eI,
        started: null !== RI && void 0 !== RI ? RI : eI,
        isSampled: WI
      }
    }

    function dR(II) {
      if (null == II) return !1;
      const RI = cR();
      return RI - II.started < 144e5 && RI - II.lastActivity < eI
    }

    function jR(II) {
      let {
        fetchUserSession: RI,
        storeUserSession: sI,
        adoptSession: WI,
        updateInterval: QI = 0
      } = II, gI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI, MI = 0;
      return function() {
        let {
          forceSessionExtend: II = !1,
          refreshActivity: OI = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var lI, AI;
        if (!RI || !sI) return;
        const cI = cR();
        if (!II && cI < MI && MI - cI <= QI) return;
        const zI = gI.config.sessionTracking,
          JI = null === zI || void 0 === zI ? void 0 : zI.persistent;
        if (JI && !WR || !JI && !QR) return;
        const qI = RI();
        if (MI = Math.min(cI + QI, (null !== (lI = null === qI || void 0 === qI ? void 0 : qI.started) && void 0 !== lI ? lI : cI) + TI, (null !== (AI = null === qI || void 0 === qI ? void 0 : qI.lastActivity) && void 0 !== AI ? AI : cI) + eI), !1 === II && dR(qI)) {
          var XI;
          OI && sI(lR(lR({}, qI), {}, {
            lastActivity: cI
          }));
          const II = null === (XI = gI.metas.value.session) || void 0 === XI ? void 0 : XI.id;
          null != WI && null != qI.sessionMeta && qI.sessionId !== II && WI(qI.sessionMeta)
        } else {
          var wI, EI, kI;
          let II = ZR(rR({
            isSampled: AR(gI)
          }, gI), qI, gI);
          MI = cI + QI, sI(II), null === (wI = gI.api) || void 0 === wI || wI.setSession(II.sessionMeta), null === zI || void 0 === zI || null === (EI = zI.onSessionChange) || void 0 === EI || EI.call(zI, null !== (kI = null === qI || void 0 === qI ? void 0 : qI.sessionMeta) && void 0 !== kI ? kI : null, II.sessionMeta)
        }
      }
    }

    function nR(II) {
      let RI, {
          fetchUserSession: sI,
          storeUserSession: WI,
          updateInterval: QI = 0
        } = II,
        TI = 0;
      return II => {
        const eI = cR();
        if (II === RI && eI < TI && TI - eI <= QI) return;
        RI = II, TI = eI + QI;
        const gI = sI();
        (null === gI || void 0 === gI ? void 0 : gI.sessionId) === II && dR(gI) && WI(lR(lR({}, gI), {}, {
          lastActivity: eI
        }))
      }
    }

    function ZR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qI;
      var WI, QI, TI, eI, gI, MI;
      const OI = lR(lR({}, II), {}, {
          sessionMeta: {
            id: II.sessionId,
            attributes: CR(lR(lR(lR({}, null === (WI = sI.config.sessionTracking) || void 0 === WI || null === (WI = WI.session) || void 0 === WI ? void 0 : WI.attributes), null !== (QI = null === (TI = sI.metas.value.session) || void 0 === TI ? void 0 : TI.attributes) && void 0 !== QI ? QI : {}), {}, {
              isSampled: II.isSampled.toString()
            }))
          }
        }),
        lI = null !== (eI = null === (gI = sI.metas.value.session) || void 0 === gI ? void 0 : gI.overrides) && void 0 !== eI ? eI : null === RI || void 0 === RI || null === (MI = RI.sessionMeta) || void 0 === MI ? void 0 : MI.overrides;
      uI(lI) || (OI.sessionMeta.overrides = lI);
      const AI = null === RI || void 0 === RI ? void 0 : RI.sessionId;
      return null != AI && (OI.sessionMeta.attributes.previousSession = AI), OI
    }

    function LR(II) {
      let {
        fetchUserSession: RI,
        storeUserSession: sI
      } = II, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI, QI = !1;
      return function(II) {
        if (QI) return;
        const TI = II.session,
          eI = RI();
        let gI = null === TI || void 0 === TI ? void 0 : TI.id;
        const MI = null === TI || void 0 === TI ? void 0 : TI.attributes,
          OI = null === TI || void 0 === TI ? void 0 : TI.overrides,
          lI = null === eI || void 0 === eI ? void 0 : eI.sessionMeta,
          AI = null === lI || void 0 === lI ? void 0 : lI.overrides,
          cI = !!OI && !ER(OI, AI),
          zI = !!MI && !ER(MI, null === lI || void 0 === lI ? void 0 : lI.attributes);
        if (TI && gI !== (null === eI || void 0 === eI ? void 0 : eI.sessionId) || zI || cI) {
          var JI, qI;
          const II = null != eI && gI === eI.sessionId,
            RI = ZR(II ? eI : rR({
              sessionId: gI,
              isSampled: AR(WI)
            }, WI), eI, WI),
            TI = null === eI || void 0 === eI || null === (JI = eI.sessionMeta) || void 0 === JI || null === (JI = JI.attributes) || void 0 === JI ? void 0 : JI.previousSession;
          II && null != TI && TI !== RI.sessionId && (RI.sessionMeta.attributes.previousSession = TI), (null === (qI = RI.sessionMeta.attributes) || void 0 === qI ? void 0 : qI.previousSession) === RI.sessionId && delete RI.sessionMeta.attributes.previousSession, sI(RI),
            function(II, RI) {
              let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var QI, TI, eI;
              if (!RI) return;
              const gI = sI.serviceName,
                MI = null !== (QI = null !== (TI = WI.serviceName) && void 0 !== TI ? TI : null === (eI = II.metas.value.app) || void 0 === eI ? void 0 : eI.name) && void 0 !== QI ? QI : "";
              gI && gI !== MI && II.api.pushEvent(vR, {
                serviceName: gI,
                previousServiceName: MI
              })
            }(WI, cI, OI, AI), QI = !0;
          try {
            WI.api.setSession(RI.sessionMeta)
          } finally {
            QI = !1
          }
        }
      }
    }

    function CR(II) {
      const RI = {};
      for (const sI of Object.keys(II)) {
        const WI = II[sI];
        void 0 !== WI && (RI[sI] = WI)
      }
      return RI
    }

    function FR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== II && void 0 !== II ? II : {}, function() {
        const II = new WeakSet;
        return function(RI, sI) {
          if (rI(sI) && null !== sI) {
            if (II.has(sI)) return null;
            II.add(sI)
          }
          return sI
        }
      }())
    }

    function iR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RI = {};
      for (const [sI, WI] of Object.entries(II)) RI[sI] = rI(WI) && null !== WI ? FR(WI) : String(WI);
      return RI
    }
    var mR = class II {
      constructor() {
        var RI = this;
        let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qI;
        this.context = sI, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = II => {
          this.adopting = !0;
          try {
            var RI;
            null === (RI = this.context.api) || void 0 === RI || RI.setSession(II)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return RI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = nR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }), this.updateUserSession = jR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: gI
        }, sI), this.init()
      }
      static removeUserSession() {
        sR(QI, II.storageTypeLocal)
      }
      static storeUserSession(RI) {
        RR(QI, FR(RI), II.storageTypeLocal)
      }
      static fetchUserSession() {
        const RI = IR(QI, II.storageTypeLocal);
        return RI ? JSON.parse(RI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const RI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            RI && this.recordActivity(RI)
          }
        })), this.context.metas.addListener(LR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    mR.storageTypeLocal = yI;
    var VR = class II {
      constructor() {
        var RI = this;
        let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qI;
        this.context = sI, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return RI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = nR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }), this.updateUserSession = jR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }, sI), this.init()
      }
      static removeUserSession() {
        sR(QI, II.storageTypeSession)
      }
      static storeUserSession(RI) {
        RR(QI, FR(RI), II.storageTypeSession)
      }
      static fetchUserSession() {
        const RI = IR(QI, II.storageTypeSession);
        return RI ? JSON.parse(RI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const RI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            RI && this.recordActivity(RI)
          }
        })), this.context.metas.addListener(LR({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    VR.storageTypeSession = PI;
    const DR = new WeakMap;

    function BR(II) {
      let RI = DR.get(II);
      if (!RI) {
        let sI = [],
          WI = [];
        RI = {
          addSessionUpdateListener: II => {
            sI.push(II)
          },
          removeSessionUpdateListener: II => {
            sI = sI.filter((RI => RI !== II))
          },
          notifySessionUpdate: II => {
            sI.forEach((RI => RI(II)))
          },
          shouldCapture: () => WI.every((II => II())),
          addCaptureFilter: II => {
            WI.push(II)
          },
          removeCaptureFilter: II => {
            WI = WI.filter((RI => RI !== II))
          }
        }, DR.set(II, RI)
      }
      return RI
    }
    var tR = class {
      constructor(II, RI, sI) {
        this.metas = II, this.transports = RI, this.onActivate = sI, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = II => {
          var RI, sI, WI;
          const QI = this.pending;
          var TI, eI;
          if ("overrides" === II.type) return void(this.pending = {
            reset: null !== (TI = null === QI || void 0 === QI ? void 0 : QI.reset) && void 0 !== TI && TI,
            inheritOverrides: null === (eI = null === QI || void 0 === QI ? void 0 : QI.inheritOverrides) || void 0 === eI || eI,
            session: lR(lR({}, null === QI || void 0 === QI ? void 0 : QI.session), {}, {
              overrides: lR(lR({}, null === QI || void 0 === QI ? void 0 : QI.session.overrides), II.overrides)
            })
          });
          const gI = II.session,
            MI = uI(gI) || null != gI && "id" in gI && !gI.id,
            OI = null !== (RI = null === gI || void 0 === gI ? void 0 : gI.overrides) && void 0 !== RI ? RI : null === QI || void 0 === QI ? void 0 : QI.session.overrides;
          this.pending = {
            reset: MI || !(null === gI || void 0 === gI ? void 0 : gI.id) && null !== (sI = null === QI || void 0 === QI ? void 0 : QI.reset) && void 0 !== sI && sI,
            inheritOverrides: !(!II.overrides && void 0 !== (null === gI || void 0 === gI ? void 0 : gI.overrides)) && (null === (WI = null === QI || void 0 === QI ? void 0 : QI.inheritOverrides) || void 0 === WI || WI),
            session: {
              id: null === gI || void 0 === gI ? void 0 : gI.id,
              attributes: (null === gI || void 0 === gI ? void 0 : gI.attributes) && lR({}, gI.attributes),
              overrides: II.overrides ? lR(lR({}, null === QI || void 0 === QI ? void 0 : QI.session.overrides), II.overrides) : OI && lR({}, OI)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var II, RI;
        this.waiting = !0, BR(this.metas).addSessionUpdateListener(this.recordUpdate), BR(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (II = (RI = this.metas).addCaptureListener) || void 0 === II || II.call(RI, this.activate), this.activate()
      }
      destroy() {
        var II, RI;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), BR(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (II = (RI = this.metas).removeCaptureListener) || void 0 === II || II.call(RI, this.activate), BR(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function fR(II) {
      return (null === II || void 0 === II ? void 0 : II.persistent) ? mR : VR
    }

    function YR() {}
    let UR = function(II) {
      return II[II.OFF = 0] = "OFF", II[II.ERROR = 1] = "ERROR", II[II.WARN = 2] = "WARN", II[II.INFO = 3] = "INFO", II[II.VERBOSE = 4] = "VERBOSE", II
    }({});
    const GR = {
        debug: YR,
        error: YR,
        info: YR,
        prefix: "Faro",
        warn: YR
      },
      uR = 1;

    function NR(II) {
      return NR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, NR(II)
    }

    function aR(II) {
      var RI = function(II, RI) {
        if ("object" != NR(II) || !II) return II;
        var sI = II[Symbol.toPrimitive];
        if (void 0 !== sI) {
          var WI = sI.call(II, RI || "default");
          if ("object" != NR(WI)) return WI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RI ? String : Number)(II)
      }(II, "string");
      return "symbol" == NR(RI) ? RI : RI + ""
    }

    function oR(II, RI, sI) {
      return (RI = aR(RI)) in II ? Object.defineProperty(II, RI, {
        value: sI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[RI] = sI, II
    }

    function PR(II, RI) {
      var sI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var WI = Object.getOwnPropertySymbols(II);
        RI && (WI = WI.filter((function(RI) {
          return Object.getOwnPropertyDescriptor(II, RI).enumerable
        }))), sI.push.apply(sI, WI)
      }
      return sI
    }

    function yR(II) {
      for (var RI = 1; RI < arguments.length; RI++) {
        var sI = null != arguments[RI] ? arguments[RI] : {};
        RI % 2 ? PR(Object(sI), !0).forEach((function(RI) {
          oR(II, RI, sI[RI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(sI)) : PR(Object(sI)).forEach((function(RI) {
          Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(sI, RI))
        }))
      }
      return II
    }
    const hR = yR({}, console);
    var Is = class {
        constructor() {
          this.unpatchedConsole = hR, this.internalLogger = GR, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.internalLogger.debug(`${this.name}\n`, ...RI)
        }
        logInfo() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.internalLogger.info(`${this.name}\n`, ...RI)
        }
        logWarn() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.internalLogger.warn(`${this.name}\n`, ...RI)
        }
        logError() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.internalLogger.error(`${this.name}\n`, ...RI)
        }
      },
      Rs = class extends Is {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ss = "2.12.1";
    var Ws = class extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ss, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(II) {
        var RI;
        const sI = II.session;
        if (sI && sI.id !== (null === (RI = this.notifiedSession) || void 0 === RI ? void 0 : RI.id)) {
          var WI;
          if (this.isAdoptingSession()) return void(this.notifiedSession = sI);
          if (this.notifiedSession && this.notifiedSession.id === (null === (WI = sI.attributes) || void 0 === WI ? void 0 : WI.previousSession)) return this.api.pushEvent(pR, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = sI);
          this.notifiedSession = sI, this.api.pushEvent(SR, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(II, RI, sI) {
        const WI = null === sI || void 0 === sI ? void 0 : sI.session;
        let QI, TI, eI = II.fetchUserSession();
        if (RI.persistent && RI.maxSessionPersistenceTime && eI) {
          const II = cR();
          eI.lastActivity < II - RI.maxSessionPersistenceTime && (mR.removeUserSession(), eI = null)
        }
        const gI = dR(eI);
        if ((null === sI || void 0 === sI ? void 0 : sI.reset) || !gI || (null === WI || void 0 === WI ? void 0 : WI.id) && WI.id !== (null === eI || void 0 === eI ? void 0 : eI.sessionId)) {
          var MI, OI, lI, AI, cI, zI;
          TI = rR({
            sessionId: (null === sI || void 0 === sI ? void 0 : sI.reset) ? void 0 : null !== (MI = null === WI || void 0 === WI ? void 0 : WI.id) && void 0 !== MI ? MI : null === (OI = RI.session) || void 0 === OI ? void 0 : OI.id,
            isSampled: AR(this)
          }, this);
          const II = TI.sessionId,
            JI = sI && gI ? null === eI || void 0 === eI || null === (lI = eI.sessionMeta) || void 0 === lI ? void 0 : lI.overrides : void 0,
            qI = JI ? lR(lR({}, null === (AI = RI.session) || void 0 === AI ? void 0 : AI.overrides), JI) : null === (cI = RI.session) || void 0 === cI ? void 0 : cI.overrides;
          TI.sessionMeta = lR({
            id: II,
            attributes: lR({
              isSampled: TI.isSampled.toString()
            }, null === (zI = RI.session) || void 0 === zI ? void 0 : zI.attributes)
          }, qI ? {
            overrides: qI
          } : {}), QI = SR
        } else {
          var JI, qI;
          const II = null === eI || void 0 === eI ? void 0 : eI.sessionId;
          TI = rR({
            sessionId: II,
            isSampled: eI.isSampled || !1,
            started: null === eI || void 0 === eI ? void 0 : eI.started
          }, this);
          const sI = null === eI || void 0 === eI ? void 0 : eI.sessionMeta,
            WI = lR(lR({}, null === (JI = RI.session) || void 0 === JI ? void 0 : JI.overrides), null === sI || void 0 === sI ? void 0 : sI.overrides);
          TI.sessionMeta = lR(lR({}, RI.session), {}, {
            id: II,
            attributes: lR(lR(lR({}, null === (qI = RI.session) || void 0 === qI ? void 0 : qI.attributes), null === sI || void 0 === sI ? void 0 : sI.attributes), {}, {
              isSampled: TI.isSampled.toString()
            }),
            overrides: WI
          }), QI = HR
        }
        var XI;
        if (WI && (TI.sessionMeta = lR(lR({}, TI.sessionMeta), {}, {
            attributes: lR(lR(lR({}, null === (XI = TI.sessionMeta) || void 0 === XI ? void 0 : XI.attributes), WI.attributes), {}, {
              isSampled: TI.isSampled.toString()
            })
          }), WI.overrides)) {
          const II = (null === sI || void 0 === sI ? void 0 : sI.inheritOverrides) ? lR(lR({}, TI.sessionMeta.overrides), WI.overrides) : WI.overrides;
          Object.keys(II).length > 0 ? TI.sessionMeta.overrides = II : delete TI.sessionMeta.overrides
        }
        return {
          initialSession: TI,
          lifecycleType: QI
        }
      }
      registerBeforeSendHook(II) {
        var RI;
        this.beforeSendHook = RI => {
          var sI, WI;
          const QI = null === (sI = RI.meta.session) || void 0 === sI ? void 0 : sI.id;
          QI && !this.transports.isPaused() && II(QI);
          const TI = null === (WI = RI.meta.session) || void 0 === WI ? void 0 : WI.attributes;
          if (TI && "true" === (null === TI || void 0 === TI ? void 0 : TI.isSampled)) {
            var eI;
            let II = JSON.parse(JSON.stringify(RI));
            const sI = null === (eI = II.meta.session) || void 0 === eI ? void 0 : eI.attributes;
            var gI;
            if (null === sI || void 0 === sI || delete sI.isSampled, 0 === Object.keys(null !== sI && void 0 !== sI ? sI : {}).length) null === (gI = II.meta.session) || void 0 === gI || delete gI.attributes;
            return II
          }
          return null
        }, null === (RI = this.transports) || void 0 === RI || RI.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var II;
        this.logDebug("init session instrumentation");
        const RI = document.prerendering;
        var sI;
        if ((null === (II = this.config.sessionTracking) || void 0 === II ? void 0 : II.enabled) && (RI || this.prerenderSession)) return null !== (sI = this.prerenderSession) && void 0 !== sI || (this.prerenderSession = new tR(this.metas, this.transports, (II => {
          this.prerenderSession = void 0, this.initializeSession(II)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(II) {
        const RI = this.config.sessionTracking;
        if (null === RI || void 0 === RI ? void 0 : RI.enabled) {
          var sI, WI;
          const QI = fR(RI),
            TI = new QI(this);
          this.isAdoptingSession = TI.isAdopting, this.registerBeforeSendHook(TI.recordActivity);
          const {
            initialSession: eI,
            lifecycleType: gI
          } = this.createInitialSession(QI, RI, II);
          QI.storeUserSession(eI);
          const MI = eI.sessionMeta;
          this.notifiedSession = MI, this.api.setSession(MI), this.captureListener = () => {
            this.transports.isPaused() || TI.updateSession({
              refreshActivity: !1
            })
          }, null === (sI = (WI = this.metas).addCaptureListener) || void 0 === sI || sI.call(WI, this.captureListener), gI === SR && this.api.pushEvent(SR, {}, void 0, {
            skipDedupe: !0
          }), gI === HR && this.api.pushEvent(HR, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var II, RI, sI;
        (null === (II = this.prerenderSession) || void 0 === II || II.destroy(), this.captureListener) && (null === (RI = (sI = this.metas).removeCaptureListener) || void 0 === RI || RI.call(sI, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Qs(II, RI, sI, WI) {
      const QI = {
        filename: II || document.location.href,
        function: RI || "?"
      };
      return void 0 !== sI && (QI.lineno = sI), void 0 !== WI && (QI.colno = WI), QI
    }
    const Ts = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      es = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      gs = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ms = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Os = "safari-extension",
      ls = "safari-web-extension",
      As = /Minified React error #\d+;/i;

    function cs(II, RI) {
      const sI = null === II || void 0 === II ? void 0 : II.includes(Os),
        WI = !sI && (null === II || void 0 === II ? void 0 : II.includes("safari-web-extension"));
      return sI || WI ? [(null === II || void 0 === II ? void 0 : II.includes("@")) ? II.split("@")[0] : II, sI ? `${Os}:${RI}` : `${ls}:${RI}`] : [II, RI]
    }
    const zs = 1024;

    function qs(II) {
      let RI = [];
      II.stacktrace ? RI = II.stacktrace.split("\n").filter(((II, RI) => RI % 2 === 0)) : II.stack && (RI = II.stack.split("\n"));
      const sI = RI.reduce(((RI, sI, WI) => {
        if (sI.length > zs) return RI;
        let QI, TI, eI, gI, MI;
        if (QI = Ts.exec(sI)) {
          if (TI = QI[1], eI = QI[2], gI = QI[3], MI = QI[4], null === eI || void 0 === eI ? void 0 : eI.startsWith("eval")) {
            const II = es.exec(eI);
            II && (eI = II[1], gI = II[2], MI = II[3])
          }
          eI = (null === eI || void 0 === eI ? void 0 : eI.startsWith("address at ")) ? eI.substring(11) : eI, [TI, eI] = cs(TI, eI)
        } else if (QI = gs.exec(sI)) {
          if (TI = QI[1], eI = QI[3], gI = QI[4], MI = QI[5], eI && eI.includes(" > eval")) {
            const II = Ms.exec(eI);
            II && (TI = TI || "eval", eI = II[1], gI = II[2])
          } else 0 === WI && !MI && HI(II.columnNumber) && (MI = String(II.columnNumber + 1));
          [TI, eI] = cs(TI, eI)
        }
        return (eI || TI) && RI.push(Qs(eI, TI, gI ? Number(gI) : void 0, MI ? Number(MI) : void 0)), RI
      }), []);
      return As.test(II.message) ? sI.slice(1) : sI
    }

    function Xs(II) {
      return {
        frames: qs(II)
      }
    }
    const ws = "http-request-start",
      Es = "http-request-end";
    var ks = class II {
      constructor() {
        this.subscribers = []
      }
      subscribe(II) {
        return this.subscribers.push(II), {
          unsubscribe: () => this.unsubscribe(II)
        }
      }
      unsubscribe(II) {
        this.subscribers = this.subscribers.filter((RI => RI !== II))
      }
      notify(II) {
        this.subscribers.forEach((RI => RI(II)))
      }
      first() {
        const RI = new II,
          sI = II => {
            RI.notify(II), WI.unsubscribe()
          },
          WI = this.subscribe(sI),
          QI = RI.unsubscribe.bind(RI);
        return this.withUnsubscribeOverride(RI, QI, sI)
      }
      takeWhile(RI) {
        const sI = new II,
          WI = II => {
            RI(II) ? sI.notify(II) : sI.unsubscribe(WI)
          };
        this.subscribe(WI);
        const QI = sI.unsubscribe.bind(sI);
        return this.withUnsubscribeOverride(sI, QI, WI)
      }
      filter(RI) {
        const sI = new II,
          WI = II => {
            RI(II) && sI.notify(II)
          };
        this.subscribe(WI);
        const QI = sI.unsubscribe.bind(sI);
        return this.withUnsubscribeOverride(sI, QI, WI)
      }
      merge() {
        const RI = new II,
          sI = [];
        for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
        QI.forEach((II => {
          const WI = II.subscribe((II => {
            RI.notify(II)
          }));
          sI.push(WI)
        }));
        const eI = RI.unsubscribeAll.bind(RI);
        return RI.unsubscribe = () => {
          sI.forEach((II => II.unsubscribe())), eI()
        }, RI
      }
      withUnsubscribeOverride(II, RI, sI) {
        return II.unsubscribe = II => {
          RI(II), this.unsubscribe(sI)
        }, II
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let bs = function(II) {
      return II.TRACE = "trace", II.DEBUG = "debug", II.INFO = "info", II.LOG = "log", II.WARN = "warn", II.ERROR = "error", II
    }({});
    const xs = "log",
      Ss = ["trace", "debug", "info", "log", "warn", "error"];
    let Hs, ps = !1;
    const vs = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ks = "Error",
      rs = II => II.map((II => rI(II) ? FR(II) : String(II))).join(" ");

    function ds(II) {
      let RI, sI, WI, QI, TI = [];
      if (VI(II) && II.error) RI = II.error.message, sI = II.error.name, TI = qs(II.error);
      else if ((WI = DI(II)) || BI(II)) {
        const {
          name: QI,
          message: TI
        } = II;
        sI = null !== QI && void 0 !== QI ? QI : WI ? "DOMError" : "DOMException", RI = TI ? `${sI}: ${TI}` : sI
      } else mI(II) ? (sI = II.name, RI = II.message, TI = qs(II)) : (rI(II) || (QI = FI(II))) && (sI = QI ? II.constructor.name : void 0, RI = `Non-Error exception captured with keys: ${Object.keys(II)}`);
      return [RI, sI, TI]
    }

    function ns(II) {
      const [RI, sI, WI, QI, TI] = II;
      let eI, gI, MI = [];
      const OI = SI(RI),
        lI = Qs(sI, "?", WI, QI);
      return TI || !OI ? ([eI, gI, MI] = ds(null !== TI && void 0 !== TI ? TI : RI), 0 === MI.length && (MI = [lI])) : OI && ([eI, gI] = function(II) {
        var RI, sI;
        const WI = II.match(vs),
          QI = null !== (RI = null === WI || void 0 === WI ? void 0 : WI[1]) && void 0 !== RI ? RI : Ks;
        return [null !== (sI = null === WI || void 0 === WI ? void 0 : WI[2]) && void 0 !== sI ? sI : II, QI]
      }(RI), MI = [lI]), {
        value: eI,
        type: gI,
        stackFrames: MI
      }
    }

    function Zs(II, RI) {
      return mI(II[0]) ? ns(II) : {
        value: RI(II)
      }
    }
    const Ls = II => II.map((II => {
      try {
        return String(II)
      } catch (RI) {
        return ""
      }
    })).join(" ");
    var Cs = class II extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ss, this.errorSerializer = Ls
      }
      initialize() {
        var RI, sI;
        const WI = this.config.consoleInstrumentation,
          QI = (null === WI || void 0 === WI ? void 0 : WI.serializeErrors) || !!(null === WI || void 0 === WI ? void 0 : WI.errorSerializer);
        this.errorSerializer = QI ? null !== (RI = null === WI || void 0 === WI ? void 0 : WI.errorSerializer) && void 0 !== RI ? RI : rs : Ls;
        const TI = null !== (sI = null === WI || void 0 === WI ? void 0 : WI.disabledLevels) && void 0 !== sI ? sI : II.defaultDisabledLevels,
          eI = function(II) {
            if (Hs || (Hs = new ks), !ps) {
              const RI = null !== II && void 0 !== II ? II : hR;
              Ss.forEach((II => {
                console[II] = function() {
                  for (var sI, WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
                  Hs.notify({
                    type: "console",
                    level: II,
                    args: QI
                  }), null === (sI = RI[II]) || void 0 === sI || sI.apply(console, QI)
                }
              })), ps = !0
            }
            return Hs
          }(this.unpatchedConsole);
        this.subscription = eI.subscribe((RI => {
          let {
            level: sI,
            args: QI
          } = RI;
          if (!TI.includes(sI)) try {
            if (sI !== bs.ERROR || (null === WI || void 0 === WI ? void 0 : WI.consoleErrorAsLog))
              if (sI === bs.ERROR && (null === WI || void 0 === WI ? void 0 : WI.consoleErrorAsLog)) {
                const {
                  value: RI,
                  type: WI,
                  stackFrames: TI
                } = Zs(QI, this.errorSerializer);
                this.api.pushLog(RI ? [II.consoleErrorPrefix + RI] : QI, {
                  level: sI,
                  context: {
                    value: null !== RI && void 0 !== RI ? RI : "",
                    type: null !== WI && void 0 !== WI ? WI : "",
                    stackFrames: (null === TI || void 0 === TI ? void 0 : TI.length) ? rs(TI) : ""
                  }
                })
              } else this.api.pushLog(QI, {
                level: sI
              });
            else {
              const {
                value: RI,
                type: sI,
                stackFrames: WI
              } = Zs(QI, this.errorSerializer);
              if (RI && !sI && !WI) return void this.api.pushError(new Error(II.consoleErrorPrefix + RI));
              this.api.pushError(new Error(II.consoleErrorPrefix + RI), {
                type: sI,
                stackFrames: WI
              })
            }
          } catch (eI) {
            this.logError(eI)
          }
        }))
      }
      destroy() {
        var II;
        null === (II = this.subscription) || void 0 === II || II.unsubscribe(), this.subscription = void 0
      }
    };
    Cs.defaultDisabledLevels = [bs.DEBUG, bs.TRACE, bs.LOG], Cs.consoleErrorPrefix = "console.error: ";
    const Fs = [];
    var is = class extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ss
      }
      initialize() {
        this.logDebug("Initializing"),
          function(II) {
            const RI = window.onerror;
            window.onerror = function() {
              for (var sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
              try {
                const {
                  value: RI,
                  type: sI,
                  stackFrames: QI
                } = ns(WI), TI = WI[4];
                if (RI) {
                  const WI = {
                    type: sI,
                    stackFrames: QI
                  };
                  null != TI && (WI.originalError = TI), II.pushError(new Error(RI), WI)
                }
              } finally {
                null === RI || void 0 === RI || RI.apply(window, WI)
              }
            }
          }(this.api),
          function(II) {
            const RI = RI => {
              var sI;
              let WI, QI, TI = RI;
              if (TI.reason) TI = RI.reason;
              else if (null === (sI = RI.detail) || void 0 === sI ? void 0 : sI.reason) {
                var eI;
                TI = null === (eI = RI.detail) || void 0 === eI ? void 0 : eI.reason
              }
              let gI = [];
              LI(TI) ? (WI = `Non-Error promise rejection captured with value: ${String(TI)}`, QI = "UnhandledRejection") : [WI, QI, gI] = ds(TI), WI && II.pushError(new Error(WI), {
                type: QI,
                stackFrames: gI
              })
            };
            window.addEventListener("unhandledrejection", RI), Fs.push(RI)
          }(this.api)
      }
    };
    const ms = "unknown";
    var Vs = class extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ss, this.waitingForActivation = !1, this.sendViewChangedEvent = II => {
          var RI;
          if (this.waitingForActivation || document.prerendering) return;
          const sI = II.view;
          if (sI && sI.name !== (null === (RI = this.notifiedView) || void 0 === RI ? void 0 : RI.name)) {
            var WI, QI, TI;
            const II = null !== (WI = null === (QI = this.notifiedView) || void 0 === QI ? void 0 : QI.name) && void 0 !== WI ? WI : ms;
            this.notifiedView = sI, this.api.pushEvent(xR, {
              fromView: II,
              toView: null !== (TI = sI.name) && void 0 !== TI ? TI : ms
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
    class Ds {
      t;
      o = 0;
      i = [];
      l(II) {
        if (II.hadRecentInput) return;
        const RI = this.i[0],
          sI = this.i.at(-1);
        this.o && RI && sI && II.startTime - sI.startTime < 1e3 && II.startTime - RI.startTime < 5e3 ? (this.o += II.value, this.i.push(II)) : (this.o = II.value, this.i = [II]), this.t?.(II)
      }
    }
    const Bs = () => {
        const II = performance.getEntriesByType("navigation")[0];
        if (II && II.responseStart > 0 && II.responseStart < performance.now()) return II
      },
      ts = II => {
        if ("loading" === document.readyState) return "loading";
        const RI = Bs();
        if (RI) {
          if (II < RI.domInteractive) return "loading";
          if (0 === RI.domContentLoadedEventStart || II < RI.domContentLoadedEventStart) return "dom-interactive";
          if (0 === RI.domComplete || II < RI.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      fs = II => {
        const RI = II.nodeName;
        return 1 === II.nodeType ? RI.toLowerCase() : RI.toUpperCase().replace(/^#/, "")
      },
      Ys = II => {
        let RI = "";
        try {
          for (; 9 !== II?.nodeType;) {
            const sI = II,
              WI = sI.id ? "#" + sI.id : [fs(sI), ...Array.from(sI.classList ?? []).sort()].join(".");
            if (RI.length + WI.length > 99) return RI || WI;
            if (RI = RI ? WI + ">" + RI : WI, sI.id) break;
            II = sI.parentNode
          }
        } catch {}
        return RI
      },
      Us = new WeakMap;

    function Gs(II, RI) {
      let sI = Us.get(RI);
      return sI || (sI = new WeakMap, Us.set(RI, sI)), sI.get(II) || sI.set(II, new RI), sI.get(II)
    }
    let us = -1;
    const Ns = () => us,
      as = II => {
        addEventListener("pageshow", (RI => {
          RI.persisted && (us = RI.timeStamp, II(RI))
        }), !0)
      },
      os = (II, RI, sI, WI) => {
        let QI, TI;
        return eI => {
          RI.value >= 0 && (eI || WI) && (TI = RI.value - (QI ?? 0), (TI || void 0 === QI) && (QI = RI.value, RI.delta = TI, RI.rating = ((II, RI) => II > RI[1] ? "poor" : II > RI[0] ? "needs-improvement" : "good")(RI.value, sI), II(RI)))
        }
      },
      Ps = II => {
        requestAnimationFrame((() => requestAnimationFrame((() => II()))))
      },
      ys = () => Bs()?.activationStart ?? 0;
    let hs = -1;
    const IW = new Set,
      RW = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      sW = II => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === II.type)
            for (const II of IW) II();
          isFinite(hs) || (hs = "visibilitychange" === II.type ? II.timeStamp : 0, removeEventListener("prerenderingchange", sW, !0))
        }
      },
      WW = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (hs = 1 / 0), hs < 0) {
          const II = ys(),
            RI = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((RI => "hidden" === RI.name && RI.startTime >= II))?.startTime;
          hs = RI ?? RW(), addEventListener("visibilitychange", sW, !0), addEventListener("prerenderingchange", sW, !0), as((() => {
            setTimeout((() => {
              hs = RW()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return hs
          },
          onHidden(II) {
            IW.add(II)
          }
        }
      },
      QW = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = arguments.length > 4 ? arguments[4] : void 0,
          TI = arguments.length > 5 ? arguments[5] : void 0,
          eI = arguments.length > 6 ? arguments[6] : void 0;
        const gI = Bs(),
          MI = gI?.navigationId || 0;
        let OI = "navigate";
        return sI ? OI = sI : Ns() >= 0 ? OI = "back-forward-cache" : gI && (document.prerendering || ys() > 0 ? OI = "prerender" : document.wasDiscarded ? OI = "restore" : gI.type && (OI = gI.type.replace(/_/g, "-"))), {
          name: II,
          value: RI,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: OI,
          navigationId: WI || MI,
          navigationInteractionId: QI,
          navigationURL: TI || gI?.name,
          navigationStartTime: eI || 0
        }
      },
      TW = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const WI = II.filter((II => PerformanceObserver.supportedEntryTypes.includes(II)));
          if (WI.length > 0) {
            const II = new PerformanceObserver((II => {
              queueMicrotask((() => {
                const sI = II.getEntries();
                WI.length > 1 && sI.sort(((II, RI) => II.startTime + II.duration - (RI.startTime + RI.duration))), RI(sI)
              }))
            }));
            for (const RI of WI) II.observe({
              type: RI,
              buffered: !0,
              ...sI
            });
            return II
          }
        } catch {}
      },
      eW = II => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && II && II.reportSoftNavs,
      gW = (II, RI) => {
        if (II.set(RI.navigationId, RI), II.size > 2) {
          const RI = II.keys().next().value;
          void 0 !== RI && II.delete(RI)
        }
      },
      MW = II => {
        let RI = !1;
        return () => {
          RI || (II(), RI = !0)
        }
      };
    class OW {
      u
    }
    const lW = II => {
        document.prerendering ? addEventListener("prerenderingchange", II, !0) : II()
      },
      AW = [1800, 3e3],
      cW = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = eW(RI);
        lW((() => {
          const WI = Gs(RI, OW),
            QI = WW();
          let TI, eI = QW("FCP");
          const gI = TW(["paint"], (II => {
            for (const RI of II) "first-contentful-paint" === RI.name && (gI.disconnect(), RI.startTime < QI.firstHiddenTime && (eI.value = Math.max(RI.startTime - ys(), 0), eI.entries.push(RI), eI.navigationId = RI.navigationId || eI.navigationId, TI(!0)))
          }));
          gI && (TI = os(II, eI, AW, RI.reportAllChanges), as((sI => {
            eI = QW("FCP", -1, "back-forward-cache", eI.navigationId, eI.navigationInteractionId, eI.navigationURL, Ns()), TI = os(II, eI, AW, RI.reportAllChanges), Ps((() => {
              eI.value = performance.now() - sI.timeStamp, TI(!0)
            }))
          }))), sI && TW(["soft-navigation"], (sI => {
            sI.forEach((sI => {
              WI.u && sI.navigationId && gW(WI.u, sI);
              const QI = Math.max((sI.presentationTime || sI.paintTime || 0) - sI.startTime, 0);
              eI = QW("FCP", QI, "soft-navigation", sI.navigationId, sI.interactionId, sI.name, sI.startTime), TI = os(II, eI, AW, RI.reportAllChanges), TI(!0)
            }))
          }), RI)
        }))
      },
      zW = [.1, .25],
      JW = II => II.find((II => 1 === II.node?.nodeType)) || II[0];
    let qW = 0,
      XW = 1 / 0,
      wW = 0;
    const EW = II => {
      for (const RI of II) RI.interactionId && (XW = Math.min(XW, RI.interactionId), wW = Math.max(wW, RI.interactionId), qW = wW ? (wW - XW) / 7 + 1 : 0)
    };
    let kW;
    const bW = () => kW ? qW : performance.interactionCount ?? 0;
    class xW {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return bW() - this.h
      }
      D() {
        this.h = bW(), this.v.length = 0, this.p.clear()
      }
      S(II) {
        const RI = this.T(),
          sI = Math.min(this.v.length - 1, Math.floor(RI / 50));
        return !RI || -1 !== sI || "soft-navigation" !== II && "back-forward-cache" !== II ? this.v[sI] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(II) {
        if (this.m?.(II), !II.interactionId) return;
        const RI = this.v.at(-1);
        let sI = this.p.get(II.interactionId);
        if (sI || this.v.length < 10 || II.duration > RI.k) {
          if (sI ? II.duration > sI.k ? (sI.entries = [II], sI.k = II.duration) : II.duration === sI.k && II.startTime === sI.entries[0].startTime && sI.entries.push(II) : (sI = {
              id: II.interactionId,
              entries: [II],
              k: II.duration
            }, this.p.set(sI.id, sI), this.v.push(sI)), this.v.sort(((II, RI) => RI.k - II.k)), this.v.length > 10) {
            const II = this.v.splice(10);
            for (const RI of II) this.p.delete(RI.id)
          }
          this.M?.(sI)
        }
      }
    }
    const SW = II => {
        const RI = "requestIdleCallback" in globalThis ? 1e3 : 0,
          sI = globalThis.requestIdleCallback || setTimeout,
          WI = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) II();
        else {
          const QI = MW(II);
          let TI = -1;
          const eI = () => {
            WI(TI), QI()
          };
          addEventListener("visibilitychange", eI, {
            once: !0,
            capture: !0
          }), TI = sI((() => {
            removeEventListener("visibilitychange", eI, {
              capture: !0
            }), QI()
          }), {
            timeout: RI
          })
        }
      },
      HW = [200, 500],
      pW = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = Gs(RI = Object.assign({}, RI), xW);
        let WI = [],
          QI = [],
          TI = 0;
        const eI = new WeakMap,
          gI = new WeakMap;
        let MI = !1;
        const OI = () => {
            MI || (MI = !0, SW(lI))
          },
          lI = () => {
            const II = new Set(sI.v.map((II => eI.get(II.entries[0])))),
              RI = QI.length - 10;
            QI = QI.filter(((sI, WI) => WI >= RI || II.has(sI)));
            const gI = new Set;
            for (const sI of QI) {
              const II = AI(sI.startTime, sI.processingEnd);
              for (const RI of II) gI.add(RI)
            }
            const OI = WI.length - 10;
            WI = WI.filter(((II, RI) => gI.has(II) || RI >= OI && II.startTime > TI)), MI = !1
          };
        sI.m = II => {
          const sI = II.startTime + II.duration;
          let WI;
          TI = Math.max(TI, II.processingEnd);
          for (let TI = QI.length - 1; TI >= 0; TI--) {
            const eI = QI[TI];
            if (Math.abs(sI - eI.renderTime) <= 8) {
              WI = eI, WI.startTime = Math.min(II.startTime, WI.startTime), WI.processingStart = Math.min(II.processingStart, WI.processingStart), WI.processingEnd = Math.max(II.processingEnd, WI.processingEnd), RI.includeProcessedEventEntries && WI.entries.push(II);
              break
            }
          }
          WI || (WI = {
            startTime: II.startTime,
            processingStart: II.processingStart,
            processingEnd: II.processingEnd,
            renderTime: sI,
            entries: RI.includeProcessedEventEntries ? [II] : []
          }, QI.push(WI)), II.interactionId && eI.set(II, WI), OI()
        }, sI.M = II => {
          if (!gI.get(II)) {
            const sI = II.entries.find((II => II.target))?.target;
            if (sI) {
              const WI = RI.generateTarget?.(sI) ?? Ys(sI);
              gI.set(II, WI)
            } else {
              const RI = II.entries.find((II => II.targetSelector))?.targetSelector;
              RI && gI.set(II, RI)
            }
          }
        };
        const AI = (II, RI) => {
          const sI = [];
          for (const QI of WI)
            if (!(QI.startTime + QI.duration < II)) {
              if (QI.startTime > RI) break;
              sI.push(QI)
            } return sI
        };
        TW(["long-animation-frame"], (II => {
            WI = WI.concat(II), OI()
          }), RI),
          function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const sI = WW();
            lW((() => {
              "interactionCount" in performance || kW || (kW = TW(["event"], EW, {
                durationThreshold: 0
              }));
              let WI, QI = QW("INP");
              const TI = Gs(RI, xW),
                eI = (sI, eI, gI, MI, OI) => {
                  TI.D(), QI = QW("INP", -1, sI, eI, gI, MI, OI), WI = os(II, QI, HW, RI.reportAllChanges)
                },
                gI = () => {
                  const II = TI.S(QI.navigationType);
                  II && II.k !== QI.value && (QI.value = II.k, QI.entries = II.entries, WI())
                },
                MI = II => {
                  gI(), WI(!0), eI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                },
                OI = function(II) {
                  let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  SW((() => {
                    for (const RI of II) "soft-navigation" !== RI.entryType ? TI.l(RI) : MI(RI);
                    gI(), RI && WI(!0)
                  }))
                },
                lI = ["event", "first-input"];
              eW(RI) && lI.push("soft-navigation");
              const AI = TW(lI, OI, {
                ...RI,
                durationThreshold: RI.durationThreshold ?? 40
              });
              WI = os(II, QI, HW, RI.reportAllChanges), AI && (sI.onHidden((() => {
                OI(AI.takeRecords(), !0)
              })), as((() => {
                eI("back-forward-cache", QI.navigationId, QI.navigationInteractionId, QI.navigationURL, Ns())
              })))
            }))
          }((RI => {
            II((II => {
              if (0 === II.entries.length) {
                const RI = II.navigationStartTime || 0,
                  sI = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: II.value,
                    loadState: ts(RI)
                  };
                return Object.assign(II, {
                  attribution: sI
                })
              }
              const RI = II.entries[0],
                WI = eI.get(RI),
                QI = Math.max(WI.processingStart, RI.startTime),
                TI = Math.max(RI.startTime + RI.duration, QI),
                MI = Math.min(WI.processingEnd, TI),
                OI = WI.entries.sort(((II, RI) => II.processingStart - RI.processingStart)),
                lI = AI(RI.startTime, MI),
                cI = sI.p.get(RI.interactionId),
                zI = {
                  interactionTarget: gI.get(cI),
                  interactionType: RI.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: RI.startTime,
                  nextPaintTime: TI,
                  processedEventEntries: OI,
                  longAnimationFrameEntries: lI,
                  inputDelay: QI - RI.startTime,
                  processingDuration: MI - QI,
                  presentationDelay: TI - MI,
                  loadState: ts(RI.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (II => {
                const RI = II.interactionTime,
                  sI = II.nextPaintTime;
                if (!II.longAnimationFrameEntries?.length || !RI || !sI) return;
                const WI = II.inputDelay,
                  QI = II.processingDuration;
                let TI, eI, gI = 0,
                  MI = 0,
                  OI = 0,
                  lI = 0;
                for (const zI of II.longAnimationFrameEntries) {
                  MI = MI + zI.startTime + zI.duration - zI.styleAndLayoutStart;
                  for (const II of zI.scripts) {
                    const sI = II.startTime + II.duration;
                    if (sI < RI) continue;
                    const OI = sI - Math.max(RI, II.startTime),
                      AI = II.duration ? OI / II.duration * II.forcedStyleAndLayoutDuration : 0;
                    gI += OI - AI, MI += AI, OI > lI && (eI = II.startTime < RI + WI ? "input-delay" : II.startTime >= RI + WI + QI ? "presentation-delay" : "processing-duration", TI = II, lI = OI)
                  }
                }
                const AI = II.longAnimationFrameEntries.at(-1),
                  cI = AI ? AI.startTime + AI.duration : 0;
                cI >= RI + WI + QI && (OI = sI - cI), TI && eI && (II.longestScript = {
                  entry: TI,
                  subpart: eI,
                  intersectingDuration: lI
                }), II.totalScriptDuration = gI, II.totalStyleAndLayoutDuration = MI, II.totalPaintDuration = OI, II.totalUnattributedDuration = sI - RI - gI - MI - OI
              })(zI), Object.assign(II, {
                attribution: zI
              })
            })(RI))
          }), RI)
      };
    class vW {
      m;
      u;
      l(II) {
        this.m?.(II)
      }
    }
    const KW = [2500, 4e3];
    let rW = 50;
    const dW = [];
    TW(["resource"], (II => {
      for (const RI of II) dW.push(RI), dW.length > rW && dW.shift()
    }));
    const jW = [800, 1800],
      nW = II => {
        document.prerendering ? lW((() => nW(II))) : "complete" !== document.readyState ? addEventListener("load", (() => nW(II)), !0) : setTimeout(II)
      },
      ZW = "load_state",
      LW = "time_to_first_byte";
    var CW = class {
        constructor(II, RI) {
          this.corePushMeasurement = II, this.webVitalConfig = RI
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var II;
          ! function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const sI = Gs(RI = Object.assign({}, RI), Ds),
              WI = new WeakMap;
            sI.t = II => {
                if (II?.sources?.length) {
                  const sI = JW(II.sources),
                    QI = sI?.node;
                  if (QI) {
                    const II = RI.generateTarget?.(QI) ?? Ys(QI);
                    WI.set(sI, II)
                  }
                }
              },
              function(II) {
                let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const sI = WW();
                cW(MW((() => {
                  let WI, QI = QW("CLS", 0);
                  const TI = Gs(RI, Ds),
                    eI = (sI, eI, gI, MI, OI) => {
                      QI = QW("CLS", 0, sI, eI, gI, MI, OI), TI.o = 0, WI = os(II, QI, zW, RI.reportAllChanges)
                    },
                    gI = function() {
                      let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      TI.o > QI.value && (QI.value = TI.o, QI.entries = TI.i), WI(II)
                    },
                    MI = II => {
                      gI(!0), eI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                    },
                    OI = II => {
                      for (const RI of II) "soft-navigation" !== RI.entryType ? TI.l(RI) : MI(RI);
                      gI()
                    },
                    lI = ["layout-shift"];
                  eW(RI) && lI.push("soft-navigation");
                  const AI = TW(lI, OI);
                  AI && (WI = os(II, QI, zW, RI.reportAllChanges), sI.onHidden((() => {
                    OI(AI.takeRecords()), WI(!0)
                  })), as((() => {
                    eI("back-forward-cache", QI.navigationId, QI.navigationInteractionId, QI.navigationURL, Ns()), Ps(WI)
                  })), setTimeout(WI))
                })))
              }((RI => {
                II((II => {
                  let RI = {};
                  if (II.entries.length) {
                    const sI = II.entries.reduce(((II, RI) => II.value > RI.value ? II : RI));
                    if (sI?.sources?.length) {
                      const II = JW(sI.sources);
                      II && (RI = {
                        largestShiftTarget: WI.get(II),
                        largestShiftTime: sI.startTime,
                        largestShiftValue: sI.value,
                        largestShiftSource: II,
                        largestShiftEntry: sI,
                        loadState: ts(sI.startTime)
                      })
                    }
                  }
                  return Object.assign(II, {
                    attribution: RI
                  })
                })(RI))
              }), RI)
          }((II => {
            const {
              loadState: RI,
              largestShiftValue: sI,
              largestShiftTime: WI,
              largestShiftTarget: QI
            } = II.attribution, TI = this.buildInitialValues(II);
            this.addIfPresent(TI, "largest_shift_value", sI), this.addIfPresent(TI, "largest_shift_time", WI);
            const eI = this.buildInitialContext(II);
            this.addIfPresent(eI, ZW, RI), this.addIfPresent(eI, "largest_shift_target", QI), this.pushMeasurement(TI, eI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureFCP() {
          var II;
          ! function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const sI = Gs(RI = Object.assign({}, RI), OW);
            eW(RI) && (sI.u = new Map), cW((RI => {
              II((II => {
                let RI = {
                  timeToFirstByte: 0,
                  firstByteToFCP: II.value,
                  loadState: ts(Ns())
                };
                if ("soft-navigation" !== II.navigationType) {
                  if (II.entries.length) {
                    const sI = Bs(),
                      WI = II.entries.at(-1);
                    if (sI) {
                      const QI = sI.responseStart,
                        TI = sI.activationStart || 0,
                        eI = Math.max(0, QI - TI);
                      RI = {
                        timeToFirstByte: eI,
                        firstByteToFCP: II.value - eI,
                        loadState: ts(II.entries[0].startTime),
                        navigationEntry: sI,
                        fcpEntry: WI
                      }
                    }
                  }
                } else {
                  const WI = sI.u?.get(II.navigationId);
                  WI && (RI = {
                    timeToFirstByte: 0,
                    firstByteToFCP: II.value,
                    loadState: "complete",
                    navigationEntry: WI
                  })
                }
                return Object.assign(II, {
                  attribution: RI
                })
              })(RI))
            }), RI)
          }((II => {
            const {
              firstByteToFCP: RI,
              timeToFirstByte: sI,
              loadState: WI
            } = II.attribution, QI = this.buildInitialValues(II);
            this.addIfPresent(QI, "first_byte_to_fcp", RI), this.addIfPresent(QI, LW, sI);
            const TI = this.buildInitialContext(II);
            this.addIfPresent(TI, ZW, WI), this.pushMeasurement(QI, TI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureINP() {
          var II;
          pW((II => {
            var RI;
            const {
              interactionTime: sI,
              presentationDelay: WI,
              inputDelay: QI,
              processingDuration: TI,
              nextPaintTime: eI,
              loadState: gI,
              interactionTarget: MI,
              interactionType: OI,
              totalScriptDuration: lI,
              totalStyleAndLayoutDuration: AI,
              totalPaintDuration: cI,
              totalUnattributedDuration: zI,
              longestScript: JI
            } = II.attribution, qI = this.buildInitialValues(II);
            this.addIfPresent(qI, "interaction_time", sI), this.addIfPresent(qI, "presentation_delay", WI), this.addIfPresent(qI, "input_delay", QI), this.addIfPresent(qI, "processing_duration", TI), this.addIfPresent(qI, "next_paint_time", eI), this.addNumberIfDefined(qI, "total_script_duration", lI), this.addNumberIfDefined(qI, "total_style_and_layout_duration", AI), this.addNumberIfDefined(qI, "total_paint_duration", cI), this.addNumberIfDefined(qI, "total_unattributed_duration", zI), this.addNumberIfDefined(qI, "longest_script_intersecting_duration", null === JI || void 0 === JI ? void 0 : JI.intersectingDuration);
            const XI = this.buildInitialContext(II);
            this.addIfPresent(XI, ZW, gI), this.addIfPresent(XI, "interaction_target", MI), this.addIfPresent(XI, "interaction_type", OI), this.addIfPresent(XI, "longest_script_subpart", null === JI || void 0 === JI ? void 0 : JI.subpart), this.addIfPresent(XI, "longest_script_invoker_type", null === JI || void 0 === JI ? void 0 : JI.entry.invokerType), (null === (RI = this.webVitalConfig) || void 0 === RI ? void 0 : RI.trackAttributionSources) && (this.addIfPresent(XI, "longest_script_invoker", null === JI || void 0 === JI ? void 0 : JI.entry.invoker), this.addIfPresent(XI, "longest_script_source_url", null === JI || void 0 === JI ? void 0 : JI.entry.sourceURL), this.addIfPresent(XI, "longest_script_source_function_name", null === JI || void 0 === JI ? void 0 : JI.entry.sourceFunctionName), this.addIfPresent(XI, "longest_script_source_char_position", void 0 !== (null === JI || void 0 === JI ? void 0 : JI.entry.sourceCharPosition) ? String(JI.entry.sourceCharPosition) : void 0)), this.pushMeasurement(qI, XI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureLCP() {
          var II;
          ! function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (RI = Object.assign({}, RI)).resourceBufferSize && (rW = RI.resourceBufferSize);
            const sI = Gs(RI, vW),
              WI = new WeakMap;
            eW(RI) && (sI.u = new Map), sI.m = II => {
                const sI = II.element;
                if (sI) {
                  const QI = RI.generateTarget?.(sI) ?? Ys(sI);
                  WI.set(II, QI)
                } else II.id && WI.set(II, `#${II.id}`)
              },
              function(II) {
                let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  sI = !1;
                const WI = eW(RI);
                lW((() => {
                  let QI, TI = WW(),
                    eI = QW("LCP");
                  const gI = Gs(RI, vW),
                    MI = (WI, gI, MI, OI, lI) => {
                      eI = QW("LCP", -1, WI, gI, MI, OI, lI), QI = os(II, eI, KW, RI.reportAllChanges), sI = !1, "soft-navigation" === WI && (TI = WW(!0))
                    },
                    OI = II => {
                      gI.u && II.navigationId && gW(gI.u, II), sI || QI(!0), MI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime);
                      const RI = II.getLargestInteractionContentfulPaint?.();
                      RI && lI([RI])
                    },
                    lI = II => {
                      RI.reportAllChanges || WI || (II = II.slice(-1));
                      for (const RI of II) {
                        if (!RI) continue;
                        if ("soft-navigation" === RI.entryType) {
                          OI(RI);
                          continue
                        }
                        let II = 0,
                          sI = [],
                          WI = RI.startTime;
                        if ("largest-contentful-paint" === RI.entryType) II = Math.max(RI.startTime - ys(), 0), gI.l(RI), sI = [RI];
                        else if ("interaction-contentful-paint" === RI.entryType) {
                          const QI = RI;
                          if (!eI.navigationId) continue;
                          if ("interactionId" in QI && QI.interactionId != eI.navigationInteractionId) continue;
                          WI = QI.largestContentfulPaint?.renderTime || 0, II = Math.max(WI - RI.startTime, 0), QI.largestContentfulPaint && (gI.l(QI.largestContentfulPaint), sI = [QI.largestContentfulPaint])
                        }
                        WI < TI.firstHiddenTime && (eI.value = II, eI.entries = sI, QI())
                      }
                    },
                    AI = ["largest-contentful-paint"];
                  WI && AI.push("interaction-contentful-paint", "soft-navigation");
                  const cI = TW(AI, lI);
                  if (cI) {
                    QI = os(II, eI, KW, RI.reportAllChanges);
                    const TI = ["keydown", "click", "visibilitychange"],
                      gI = II => {
                        if (II.isTrusted && !sI) {
                          const II = eI.id;
                          SW((() => {
                            if (!sI) {
                              if (!WI) {
                                cI.disconnect();
                                for (const II of TI) removeEventListener(II, gI, {
                                  capture: !0
                                })
                              }
                              II === eI.id && (sI = !0, QI(!0))
                            }
                          }))
                        }
                      };
                    for (const II of TI) addEventListener(II, gI, {
                      capture: !0
                    });
                    as((WI => {
                      MI("back-forward-cache", eI.navigationId, eI.navigationInteractionId, eI.navigationURL, Ns()), QI = os(II, eI, KW, RI.reportAllChanges), Ps((() => {
                        eI.value = performance.now() - WI.timeStamp, sI = !0, QI(!0)
                      }))
                    }))
                  }
                }))
              }((RI => {
                II((II => {
                  let RI = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: II.value
                  };
                  if (II.entries.length) {
                    const QI = II.entries.at(-1),
                      TI = II => II.name === QI.url && (II.requestStart || II.startTime) <= QI.startTime,
                      eI = QI.url && (dW.findLast(TI) || performance.getEntriesByType("resource").findLast(TI));
                    let gI;
                    RI.target = WI.get(QI), RI.lcpEntry = QI, QI.url && (RI.url = QI.url), eI && (RI.lcpResourceEntry = eI);
                    let MI = 0,
                      OI = 0;
                    if ("soft-navigation" !== II.navigationType ? (gI = Bs(), MI = gI?.activationStart ?? 0, OI = gI?.responseStart ?? 0) : (MI = II.navigationStartTime || 0, gI = sI.u?.get(II.navigationId)), gI) {
                      const sI = Math.max(0, OI - MI),
                        WI = Math.max(sI, eI ? (eI.requestStart || eI.startTime) - MI : 0),
                        QI = Math.min(II.value, Math.max(WI, eI ? eI.responseEnd - MI : 0));
                      RI = {
                        ...RI,
                        timeToFirstByte: sI,
                        resourceLoadDelay: WI - sI,
                        resourceLoadDuration: QI - WI,
                        elementRenderDelay: II.value - QI,
                        navigationEntry: gI
                      }
                    }
                  }
                  return Object.assign(II, {
                    attribution: RI
                  })
                })(RI))
              }), RI)
          }((II => {
            var RI;
            const {
              elementRenderDelay: sI,
              resourceLoadDelay: WI,
              resourceLoadDuration: QI,
              timeToFirstByte: TI,
              target: eI,
              url: gI,
              lcpResourceEntry: MI
            } = II.attribution, OI = this.buildInitialValues(II);
            this.addIfPresent(OI, "element_render_delay", sI), this.addIfPresent(OI, "resource_load_delay", WI), this.addIfPresent(OI, "resource_load_duration", QI), this.addIfPresent(OI, LW, TI);
            const lI = this.buildInitialContext(II);
            this.addIfPresent(lI, "element", eI), (null === (RI = this.webVitalConfig) || void 0 === RI ? void 0 : RI.trackAttributionSources) && (this.addIfPresent(lI, "resource_url", gI), this.addIfPresent(lI, "resource_delivery_type", null === MI || void 0 === MI ? void 0 : MI.deliveryType), this.addIfPresent(lI, "resource_initiator_type", null === MI || void 0 === MI ? void 0 : MI.initiatorType)), this.pushMeasurement(OI, lI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureTTFB() {
          var II;
          ! function(II) {
            ! function(II) {
              let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const sI = eW(RI);
              let WI = QW("TTFB"),
                QI = os(II, WI, jW, RI.reportAllChanges);
              nW((() => {
                const TI = Bs();
                if (TI) {
                  const eI = TI.responseStart;
                  WI.value = Math.max(eI - ys(), 0), WI.entries = [TI], QI(!0), as((() => {
                    WI = QW("TTFB", 0, "back-forward-cache", WI.navigationId, WI.navigationInteractionId, WI.navigationURL, Ns()), QI = os(II, WI, jW, RI.reportAllChanges), QI(!0)
                  })), sI && TW(["soft-navigation"], (sI => {
                    sI.forEach((sI => {
                      sI.navigationId && (WI = QW("TTFB", 0, "soft-navigation", sI.navigationId, sI.interactionId, sI.name, sI.startTime), WI.entries = [sI], QI = os(II, WI, jW, RI.reportAllChanges), QI(!0))
                    }))
                  }), RI)
                }
              }))
            }((RI => {
              II((II => {
                const RI = II.entries[0];
                let sI = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: RI
                };
                if (II.entries.length && RI instanceof PerformanceNavigationTiming) {
                  const WI = RI.activationStart || 0,
                    QI = Math.max((RI.workerStart || RI.fetchStart || 0) - WI, 0),
                    TI = Math.max(RI.domainLookupStart - WI, 0),
                    eI = Math.max(RI.connectStart - WI, 0),
                    gI = Math.max(RI.connectEnd - WI, 0);
                  sI = {
                    waitingDuration: QI,
                    cacheDuration: TI - QI,
                    dnsDuration: eI - TI,
                    connectionDuration: gI - eI,
                    requestDuration: II.value - gI,
                    navigationEntry: RI
                  }
                }
                return Object.assign(II, {
                  attribution: sI
                })
              })(RI))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((II => {
            const {
              dnsDuration: RI,
              connectionDuration: sI,
              requestDuration: WI,
              waitingDuration: QI,
              cacheDuration: TI
            } = II.attribution, eI = this.buildInitialValues(II);
            this.addIfPresent(eI, "dns_duration", RI), this.addIfPresent(eI, "connection_duration", sI), this.addIfPresent(eI, "request_duration", WI), this.addIfPresent(eI, "waiting_duration", QI), this.addIfPresent(eI, "cache_duration", TI);
            const gI = this.buildInitialContext(II);
            this.pushMeasurement(eI, gI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        buildInitialValues(II) {
          return {
            [II.name.toLowerCase()]: II.value,
            delta: II.delta
          }
        }
        buildInitialContext(II) {
          var RI;
          const sI = null !== (RI = IR("com.grafana.faro.lastNavigationId", PI)) && void 0 !== RI ? RI : ms;
          return {
            id: II.id,
            rating: II.rating,
            navigation_type: II.navigationType,
            navigation_entry_id: sI
          }
        }
        pushMeasurement(II, RI) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: II
          }, {
            context: RI
          })
        }
        addIfPresent(II, RI, sI) {
          sI && (II[RI] = sI)
        }
        addNumberIfDefined(II, RI, sI) {
          void 0 !== sI && (II[RI] = sI)
        }
      },
      FW = class extends Rs {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ss
        }
        initialize() {
          this.logDebug("Initializing"), new CW(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const iW = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function mW() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const RI of II)
        if ("traceparent" === RI.name) {
          if (!iW.test(RI.description)) continue;
          const [, II, sI] = RI.description.split("-");
          if (null != II && null != sI) return {
            traceId: II,
            spanId: sI
          };
          break
        }
    }

    function VW(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: sI,
        monoNow: WI
      } = RI;
      return Math.min(sI, sI - (WI - II))
    }

    function DW(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [sI, WI] of Object.entries(RI)) {
        const RI = II[sI];
        return null != RI && (jI(WI) ? WI.includes(RI) : RI === WI)
      }
      return !0
    }

    function BW(II) {
      const {
        connectEnd: RI,
        connectStart: sI,
        decodedBodySize: WI,
        domainLookupEnd: QI,
        domainLookupStart: TI,
        duration: eI,
        encodedBodySize: gI,
        fetchStart: MI,
        initiatorType: OI,
        name: lI,
        nextHopProtocol: AI,
        redirectEnd: cI,
        redirectStart: zI,
        renderBlockingStatus: JI,
        requestStart: qI,
        responseEnd: XI,
        responseStart: wI,
        responseStatus: EI,
        secureConnectionStart: kI,
        transferSize: bI,
        workerStart: xI
      } = II;
      return {
        name: lI,
        httpHost: fW(lI),
        duration: YW(eI),
        tcpHandshakeTime: YW(RI - sI),
        dnsLookupTime: YW(QI - TI),
        tlsNegotiationTime: YW(RI - kI),
        responseStatus: YW(EI),
        redirectTime: YW(cI - zI),
        requestTime: YW(wI - qI),
        responseTime: YW(XI - wI),
        fetchTime: YW(XI - MI),
        serviceWorkerTime: YW(xI > 0 ? MI - xI : 0),
        decodedBodySize: YW(WI),
        encodedBodySize: YW(gI),
        cacheHitStatus: function() {
          let II = "fullLoad";
          0 === bI ? WI > 0 && (II = "cache") : null != EI ? 304 === EI && (II = "conditionalFetch") : gI > 0 && bI < gI && (II = "conditionalFetch");
          return II
        }(),
        renderBlockingStatus: YW(JI),
        protocol: AI,
        initiatorType: OI,
        visibilityState: document.visibilityState,
        ttfb: YW(wI - qI),
        transferSize: YW(bI)
      }
    }

    function tW(II) {
      const {
        activationStart: RI,
        domComplete: sI,
        domContentLoadedEventEnd: WI,
        domContentLoadedEventStart: QI,
        domInteractive: TI,
        fetchStart: eI,
        loadEventEnd: gI,
        loadEventStart: MI,
        responseStart: OI,
        type: lI
      } = II, AI = function() {
        var II;
        return null != (null === (II = performance.timing) || void 0 === II ? void 0 : II.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return lR(lR({}, BW(II)), {}, {
        pageLoadTime: YW(sI - eI),
        documentParsingTime: YW(AI ? TI - AI : null),
        domProcessingTime: YW(sI - TI),
        domContentLoadHandlerTime: YW(WI - QI),
        onLoadTime: YW(gI - MI),
        ttfb: YW(Math.max(OI - (null !== RI && void 0 !== RI ? RI : 0), 0)),
        type: lI
      })
    }

    function fW(II) {
      try {
        return new URL(II).host || ms
      } catch (RI) {
        return ms
      }
    }

    function YW(II) {
      return null == II ? ms : "number" === typeof II ? Math.round(II > 0 ? II : 0).toString() : II.toString()
    }
    const UW = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function GW(II, RI, sI, WI, QI, TI, eI) {
      try {
        var gI = II[TI](eI),
          MI = gI.value
      } catch (II) {
        return void sI(II)
      }
      gI.done ? RI(MI) : Promise.resolve(MI).then(WI, QI)
    }

    function uW(II) {
      return function() {
        var RI = this,
          sI = arguments;
        return new Promise((function(WI, QI) {
          var TI = II.apply(RI, sI);

          function eI(II) {
            GW(TI, WI, QI, eI, gI, "next", II)
          }

          function gI(II) {
            GW(TI, WI, QI, eI, gI, "throw", II)
          }
          eI(void 0)
        }))
      }
    }
    const NW = new ks;
    var aW = class extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ss
      }
      initialize() {
        var II = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let RI = !1;
        const sI = () => {
          ! function(II) {
            if ("complete" === document.readyState) II();
            else {
              const RI = () => {
                "complete" === document.readyState && (II(), document.removeEventListener("readystatechange", RI))
              };
              document.addEventListener("readystatechange", RI)
            }
          }(uW((function*() {
            if (RI) return;
            const sI = II.api.pushEvent,
              {
                faroNavigationId: WI
              } = yield function(II) {
                let RI;
                const sI = new Promise((II => {
                  RI = II
                }));
                return new PerformanceObserver((sI => {
                  var WI;
                  const [QI] = sI.getEntries();
                  if (null == QI || aI(QI.name)) return;
                  const TI = QI.toJSON();
                  let eI = mW(null === TI || void 0 === TI ? void 0 : TI.serverTiming);
                  const gI = null !== (WI = IR("com.grafana.faro.lastNavigationId", PI)) && void 0 !== WI ? WI : ms,
                    MI = lR(lR({}, tW(TI)), {}, {
                      faroNavigationId: wR(),
                      faroPreviousNavigationId: gI
                    });
                  RR("com.grafana.faro.lastNavigationId", MI.faroNavigationId, PI), II("faro.performance.navigation", MI, void 0, {
                    spanContext: eI,
                    timestampOverwriteMs: VW(TI.startTime)
                  }), RI(MI)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), sI
              }(sI);
            RI || null == WI || function(II, RI, sI, WI) {
              const QI = WI.trackResources;
              new PerformanceObserver((WI => {
                const TI = WI.getEntries(),
                  eI = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const gI of TI) {
                  if (aI(gI.name)) continue;
                  null === sI || void 0 === sI || sI.notify({
                    type: "resource"
                  });
                  const WI = gI.toJSON();
                  let TI = mW(null === WI || void 0 === WI ? void 0 : WI.serverTiming);
                  (null == QI && DW(WI, UW) || QI) && RI("faro.performance.resource", lR(lR({}, BW(WI)), {}, {
                    faroNavigationId: II,
                    faroResourceId: wR()
                  }), void 0, {
                    spanContext: TI,
                    timestampOverwriteMs: VW(WI.startTime, eI)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(WI, sI, NW, II.config)
          })))
        };
        this.cancelInitialization = () => {
          RI = !0, document.removeEventListener("prerenderingchange", sI)
        }, document.prerendering ? document.addEventListener("prerenderingchange", sI, {
          once: !0
        }) : sI()
      }
      destroy() {
        var II;
        null === (II = this.cancelInitialization) || void 0 === II || II.call(this), this.cancelInitialization = void 0
      }
    };
    const oW = "data-faro-user-action-name",
      PW = oW.replace(/-name$/, "-timeout"),
      yW = 1e3;

    function hW(II) {
      return `data-${(II.startsWith("data-")?II.slice(5):II).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function IQ(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YR;
      if (void 0 === II) return RI;
      let WI = NaN;
      try {
        WI = "string" === typeof II && "" === II.trim() ? NaN : Number(II)
      } catch (QI) {}
      return !Number.isFinite(WI) || WI <= 0 ? (sI(`initialActivityTimeout must be a finite number greater than zero; using ${RI} ms`), RI) : WI > 1e3 ? (sI(`initialActivityTimeout cannot exceed ${yW} ms; clamping to the maximum`), yW) : WI
    }

    function RQ(II, RI, sI) {
      return void 0 !== II && window.clearTimeout(II), window.setTimeout((() => {
        RI()
      }), sI)
    }

    function sQ(II) {
      return II.type === Es
    }
    let WQ, QQ;

    function TQ() {
      return WQ || (WQ = new ks), QQ || (QQ = new MutationObserver(((II, RI) => {
        WQ.notify({
          type: "dom-mutation"
        })
      })), QQ.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), WQ
    }
    const eQ = "fetch",
      gQ = "xhr";
    let MQ, OQ, lQ, AQ, cQ = !1;

    function zQ() {
      if (MQ) return MQ;

      function II(II) {
        MQ.notify({
          type: ws,
          request: II
        })
      }

      function RI(II) {
        MQ.notify({
          type: Es,
          request: II
        })
      }
      return MQ = new ks, cQ || (! function(II) {
        let {
          onRequestEnd: RI,
          onRequestStart: sI
        } = II;
        lQ || (lQ = window.fetch);
        window.fetch = function() {
          var II, WI;
          const QI = null !== (II = oI(arguments[0])) && void 0 !== II ? II : "",
            TI = aI(QI),
            eI = (null !== (WI = arguments[1]) && void 0 !== WI ? WI : {}).method,
            gI = wR();
          return TI || sI({
            url: QI,
            method: eI,
            requestId: gI,
            apiType: eQ
          }), lQ.apply(this, arguments).then((II => (TI || RI({
            url: QI,
            method: eI,
            requestId: gI,
            apiType: eQ
          }), II))).catch((II => {
            throw TI || RI({
              url: QI,
              method: eI,
              requestId: gI,
              apiType: eQ
            }), II
          }))
        }
      }({
        onRequestStart: II,
        onRequestEnd: RI
      }), function(II) {
        let {
          onRequestStart: RI,
          onRequestEnd: sI
        } = II;
        OQ || (OQ = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const II = arguments[1],
            WI = aI(II),
            QI = arguments[0],
            TI = wR();
          this.addEventListener("loadstart", (function() {
            WI || RI({
              url: II,
              method: QI,
              requestId: TI,
              apiType: gQ
            })
          })), this.addEventListener("load", (function() {
            WI || sI({
              url: II,
              method: QI,
              requestId: TI,
              apiType: gQ
            })
          })), this.addEventListener("error", (function() {
            WI || sI({
              url: II,
              method: QI,
              requestId: TI,
              apiType: gQ
            })
          })), this.addEventListener("abort", (function() {
            WI || sI({
              url: II,
              method: QI,
              requestId: TI,
              apiType: gQ
            })
          })), OQ.apply(this, arguments)
        }
      }({
        onRequestStart: II,
        onRequestEnd: RI
      }), cQ = !0), MQ
    }
    let JQ, qQ = !1;
    let XQ = function(II) {
      return II[II.Started = 0] = "Started", II[II.Halted = 1] = "Halted", II[II.Cancelled = 2] = "Cancelled", II[II.Ended = 3] = "Ended", II
    }({});
    var wQ = class {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = II, this.logDebug = RI, this.initialActivityTimeout = sI, this.http = zQ(), this.dom = TQ(), this.perf = (AQ || (AQ = new ks), qQ || (JQ = NW.subscribe((II => {
          "resource" === II.type && AQ.notify({
            type: "resource-entry"
          })
        })), qQ = !0), AQ), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new ks).merge(this.http, this.dom, this.perf).takeWhile((() => [XQ.Started, XQ.Halted].includes(this.userAction.getState()))).filter((II => !!(this.userAction.getState() !== XQ.Halted || sQ(II) && this.runningRequests.has(II.request.requestId)))).subscribe((II => {
          (function(II) {
            return II.type === ws
          })(II) && this.runningRequests.set(II.request.requestId, II.request), sQ(II) && this.runningRequests.delete(II.request.requestId), sQ(II) ? this.userAction.getState() === XQ.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((II => [XQ.Ended, XQ.Cancelled].includes(II))).first().subscribe((() => this.cleanup())), this.startupTid = RQ(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === XQ.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === XQ.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = RQ(this.haltTid, (() => {
          this.userAction.getState() === XQ.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var II, RI;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (II = this.allMonitorsSub) || void 0 === II || II.unsubscribe(), null === (RI = this.stateSub) || void 0 === RI || RI.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(II) {
        void 0 !== II && window.clearTimeout(II)
      }
    };

    function EQ(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YR;
      var sI;
      const {
        api: WI,
        config: QI,
        internalLogger: TI
      } = II, eI = IQ(null === (sI = QI.userActionsInstrumentation) || void 0 === sI ? void 0 : sI.initialActivityTimeout, 100, RI);
      return {
        processUserEvent: function(II) {
          var RI, sI;
          const TI = null !== (RI = null === (sI = QI.userActionsInstrumentation) || void 0 === sI ? void 0 : sI.dataAttributeName) && void 0 !== RI ? RI : oW,
            eI = II.target;
          if (!(eI instanceof Element)) return;
          const gI = function(II, RI) {
              let sI = II;
              for (; sI;) {
                if (sI.hasAttribute(RI)) return sI;
                sI = sI.parentElement
              }
              return null
            }(eI, hW(TI)),
            MI = function(II, RI) {
              if (!II) return;
              const sI = function(II) {
                  return hW(II).slice(5).replace(/-(.)/g, ((II, RI) => RI.toUpperCase()))
                }(RI),
                WI = II.dataset;
              for (const QI in WI)
                if (QI === sI) return WI[QI]
            }(gI, TI);
          if (!gI || !MI) return;
          const OI = function(II, RI) {
            const sI = II.getAttribute(function(II) {
              const RI = hW(II);
              return RI.endsWith("-name") ? `${RI.slice(0,-5)}-timeout` : `${RI}-timeout`
            }(RI));
            return null === sI ? void 0 : Number(sI)
          }(gI, TI);
          WI.startUserAction(MI, {}, {
            triggerName: II.type,
            initialActivityTimeout: OI
          })
        },
        processUserActionStarted: function(II, sI) {
          const WI = II,
            QI = IQ(sI, eI, RI);
          new wQ(WI, TI.debug, QI).attach()
        }
      }
    }
    const kQ = "user_action_start",
      bQ = {
        Normal: "normal",
        Critical: "critical"
      };
    var xQ = class {
        constructor() {
          this.buffer = []
        }
        addItem(II) {
          this.buffer.push(II)
        }
        flushBuffer(II) {
          if (dI(II))
            for (const RI of this.buffer) II(RI);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      SQ = class extends ks {
        constructor(II) {
          let {
            name: RI,
            parentId: sI,
            trigger: WI,
            transports: QI,
            attributes: TI,
            trackUserActionsExcludeItem: eI,
            importance: gI = bQ.Normal,
            pushEvent: MI
          } = II;
          super(), this.name = RI, this.attributes = TI, this.id = wR(), this.trigger = WI, this.parentId = null !== sI && void 0 !== sI ? sI : this.id, this.trackUserActionsExcludeItem = eI, this.importance = gI, this._pushEvent = MI, this._itemBuffer = new xQ, this._transports = QI, this._state = 0, this._start()
        }
        addItem(II) {
          return 0 === this._state && (this._itemBuffer.addItem(II), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = cR(), this._startTimeMono = zR())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((II => {
            this._transports.execute(II)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const II = cR(),
            RI = zR() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((II => {
            if (function(II, RI) {
                return (null === RI || void 0 === RI ? void 0 : RI(II)) || "measurement" === II.type && "web-vitals" === II.payload.type
              }(II, this.trackUserActionsExcludeItem)) return void this._transports.execute(II);
            const RI = yR(yR({}, II), {}, {
              payload: yR(yR({}, II.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(RI)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", yR({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: II.toString(),
            userActionDuration: RI.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, iR(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: II => (II.action = {
              id: this.id,
              name: this.name
            }, II)
          })
        }
        getState() {
          return this._state
        }
      };
    const HQ = new ks;

    function pQ(II, RI) {
      return !!II && (0 === (null === II || void 0 === II ? void 0 : II.getState()) && (II.addItem(RI), !0))
    }
    var vQ = class extends Rs {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ss
        }
        initialize() {
          const {
            processUserEvent: II,
            processUserActionStarted: RI
          } = EQ(qI, (II => this.logWarn(II)));
          this._processUserEvent = II, this._processKeydown = RI => {
            [" ", "Enter"].includes(RI.key) && II(RI)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = HQ.subscribe((II => {
            let {
              type: sI,
              userAction: WI,
              initialActivityTimeout: QI
            } = II;
            "user_action_start" === sI && RI(WI, QI)
          }))
        }
        destroy() {
          var II;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (II = this._userActionSub) || void 0 === II || II.unsubscribe()
        }
      },
      KQ = class extends Rs {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ss, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(II) {
          const RI = {
            blockedURI: II.blockedURI,
            columnNumber: II.columnNumber,
            disposition: II.disposition,
            documentURI: II.documentURI,
            effectiveDirective: II.effectiveDirective,
            lineNumber: II.lineNumber,
            originalPolicy: II.originalPolicy,
            referrer: II.referrer,
            sample: II.sample,
            sourceFile: II.sourceFile,
            statusCode: II.statusCode,
            violatedDirective: II.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", iR(RI))
        }
      };
    var rQ = class extends ks {
      constructor(II, RI) {
        var sI, WI, QI, TI;
        super(), this._tracking = !1, this.eventsObservable = II, this._options = {
          inactivityMs: null !== (sI = null === RI || void 0 === RI ? void 0 : RI.inactivityMs) && void 0 !== sI ? sI : 100,
          drainTimeoutMs: null !== (WI = null === RI || void 0 === RI ? void 0 : RI.drainTimeoutMs) && void 0 !== WI ? WI : 1e4,
          isOperationStart: null !== (QI = null === RI || void 0 === RI ? void 0 : RI.isOperationStart) && void 0 !== QI ? QI : () => {},
          isOperationEnd: null !== (TI = null === RI || void 0 === RI ? void 0 : RI.isOperationEnd) && void 0 !== TI ? TI : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((II => {
          var RI;
          this._lastEventTime = zR(), null === (RI = this._currentEvents) || void 0 === RI || RI.push(II);
          const sI = this._options.isOperationStart(II);
          var WI;
          sI && (null === (WI = this._activeOperations) || void 0 === WI || WI.set(sI, !0));
          const QI = this._options.isOperationEnd(II);
          var TI;
          QI && (null === (TI = this._activeOperations) || void 0 === TI || TI.delete(QI));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = zR(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let II;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), II = this.hasActiveOperations() ? zR() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: II
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = dQ(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = dQ(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(II) {
        II && clearTimeout(II)
      }
    };

    function dQ(II, RI, sI) {
      return II && clearTimeout(II), II = setTimeout((() => {
        RI()
      }), sI)
    }
    let jQ;
    const nQ = new Set,
      ZQ = new Map;
    let LQ, CQ, FQ, iQ, mQ, VQ, DQ, BQ, tQ = !1;
    var fQ = class extends Rs {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ss
      }
      initialize() {
        const II = zQ(),
          RI = TQ(),
          sI = function() {
            function II(II, RI) {
              const sI = null !== RI && void 0 !== RI ? RI : location.href;
              sI !== CQ && (LQ.notify({
                type: "url-change",
                from: CQ,
                to: sI,
                trigger: II
              }), CQ = sI)
            }
            if (LQ || (LQ = new ks, CQ = location.href), !tQ)
              if ("navigation" in window && "NavigateEvent" in window) {
                DQ = RI => {
                  try {
                    const sI = null === RI || void 0 === RI ? void 0 : RI.destination;
                    (null === sI || void 0 === sI ? void 0 : sI.sameDocument) && "string" === typeof sI.url && II("navigate", sI.url)
                  } catch (sI) {}
                }, window.navigation.addEventListener("navigate", DQ);
                const RI = window.NavigateEvent;
                RI && RI.prototype && "function" === typeof RI.prototype.intercept && (BQ || (BQ = RI.prototype.intercept), RI.prototype.intercept = function(RI) {
                  try {
                    const RI = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      sI = null === this || void 0 === this ? void 0 : this.destination;
                    RI && sI && !1 === sI.sameDocument && "string" === typeof sI.url && II("navigate-intercept", sI.url)
                  } catch (sI) {}
                  return BQ.call(this, RI)
                }), tQ = !0
              } else FQ || (FQ = window.history.pushState), window.history.pushState = function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                const QI = FQ.apply(window.history, sI);
                return II("pushState"), QI
              }, iQ || (iQ = window.history.replaceState), window.history.replaceState = function() {
                for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
                const QI = iQ.apply(window.history, sI);
                return II("replaceState"), QI
              }, mQ = () => II("popstate"), VQ = () => II("hashchange"), window.addEventListener("popstate", mQ), window.addEventListener("hashchange", VQ), tQ = !0;
            return LQ
          }(),
          WI = (QI = ["pointerdown", "keydown"], jQ || (jQ = new ks), QI.forEach((II => {
            if (!nQ.has(II)) {
              const RI = () => {
                jQ.notify({
                  type: "interaction",
                  name: II
                })
              };
              window.addEventListener(II, RI), nQ.add(II), ZQ.set(II, RI)
            }
          })), jQ);
        var QI;
        const TI = new rQ((new ks).merge(II, RI, sI), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: II => function(II) {
            return II.type === ws
          }(II) ? II.request.requestId : void 0,
          isOperationEnd: II => function(II) {
            return II.type === Es
          }(II) ? II.request.requestId : void 0
        });
        TI.filter((II => "tracking-ended" === II.message)).subscribe((II => {
          var RI, sI;
          if ((null === (RI = II.events) || void 0 === RI ? void 0 : RI.some((II => "url-change" === II.type))) && (null === (sI = II.events) || void 0 === sI ? void 0 : sI.some((II => "dom-mutation" === II.type)))) {
            var WI;
            const RI = null === (WI = II.events) || void 0 === WI ? void 0 : WI.find((II => "url-change" === II.type));
            qI.api.pushEvent("faro.navigation", {
              fromUrl: null === RI || void 0 === RI ? void 0 : RI.from,
              toUrl: null === RI || void 0 === RI ? void 0 : RI.to,
              sameDocument: String(!0),
              duration: II.duration
            })
          }
        })), WI.subscribe((() => {
          TI.startTracking()
        }))
      }
    };

    function YQ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RI = [new vQ, new is, new FW, new Ws, new Vs, new fQ];
      return !1 !== II.enablePerformanceInstrumentation && RI.unshift(new aW), !1 !== II.enableContentSecurityPolicyInstrumentation && RI.push(new KQ), !1 !== II.captureConsole && RI.push(new Cs), RI
    }
    var UQ = sI(8455);
    let GQ, uQ;

    function NQ() {
      const II = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return GQ === II && uQ || (uQ = new UQ.UAParser(II).getResult(), GQ = II), uQ
    }
    const aQ = () => {
        const {
          browser: II,
          os: RI,
          ua: sI
        } = NQ(), {
          name: WI,
          version: QI
        } = II, {
          name: TI,
          version: eI
        } = RI, gI = navigator.language, MI = sI.includes("Mobi"), OI = function() {
          if (!WI || !QI) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== WI && void 0 !== WI ? WI : ms,
            version: null !== QI && void 0 !== QI ? QI : ms,
            os: `${null!==TI&&void 0!==TI?TI:ms} ${null!==eI&&void 0!==eI?eI:ms}`,
            userAgent: null !== sI && void 0 !== sI ? sI : ms,
            language: null !== gI && void 0 !== gI ? gI : ms,
            mobile: MI,
            brands: null !== OI && void 0 !== OI ? OI : ms,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      oQ = () => {
        const {
          name: II,
          version: RI
        } = NQ().os;
        if (!II && !RI) return {};
        const sI = {};
        return II && (sI.name = II), RI && (sI.version = RI), {
          os: sI
        }
      };

    function PQ(II) {
      var RI, sI, WI;
      return {
        id: null !== (RI = null === (sI = qI.config) || void 0 === sI || null === (sI = sI.sessionTracking) || void 0 === sI || null === (WI = sI.generateSessionId) || void 0 === WI ? void 0 : WI.call(sI)) && void 0 !== RI ? RI : wR(),
        attributes: II
      }
    }
    const yQ = () => ({
      sdk: {
        name: "faro-web",
        version: ss
      }
    });
    var hQ = class extends Is {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let IT = function(II) {
      return II.EXCEPTION = "exception", II.LOG = "log", II.MEASUREMENT = "measurement", II.TRACE = "trace", II.EVENT = "event", II
    }({});
    const RT = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function sT(II, RI) {
      var sI, WI;
      if (void 0 === RI) return II;
      if (void 0 === II) return {
        resourceSpans: RI
      };
      const QI = null === (sI = II.resourceSpans) || void 0 === sI ? void 0 : sI[0];
      if (void 0 === QI) return II;
      const TI = (null === QI || void 0 === QI ? void 0 : QI.scopeSpans) || [],
        eI = (null === RI || void 0 === RI || null === (WI = RI[0]) || void 0 === WI ? void 0 : WI.scopeSpans) || [];
      return yR(yR({}, II), {}, {
        resourceSpans: [yR(yR({}, QI), {}, {
          scopeSpans: [...TI, ...eI]
        })]
      })
    }

    function WT(II) {
      let RI = {
        meta: {}
      };
      return void 0 !== II[0] && (RI.meta = II[0].meta), II.forEach((II => {
        switch (II.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const sI = RT[II.type],
              WI = RI[sI];
            RI = yR(yR({}, RI), {}, {
              [sI]: void 0 === WI ? [II.payload] : [...WI, II.payload]
            });
            break
          }
          case "trace":
            RI = yR(yR({}, RI), {}, {
              traces: sT(RI.traces, II.payload.resourceSpans)
            })
        }
      })), RI
    }
    var QT = class extends hQ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ss
      }
      send(II) {
        var RI;
        return this.unpatchedConsole[null !== (RI = this.options.level) && void 0 !== RI ? RI : bs.DEBUG]("New event", WT([II]))
      }
    };
    const TT = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      eT = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gT = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      MT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      OT = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      lT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function AT(II) {
      let {
        weekday: RI,
        day: sI,
        month: WI,
        year: QI,
        hour: TI,
        minute: eI,
        second: gI
      } = II;
      if (QI < 1900 || sI < 1 || TI > 23 || eI > 59 || gI > 60) return;
      const MI = 60 === gI,
        OI = new Date(0);
      return OI.setUTCFullYear(QI, WI, sI), OI.setUTCHours(TI, eI, MI ? 59 : gI, 0), OI.getUTCDay() === RI && OI.getUTCDate() === sI && OI.getUTCMonth() === WI && OI.getUTCFullYear() === QI && OI.getUTCHours() === TI && OI.getUTCMinutes() === eI && OI.getUTCSeconds() === (MI ? 59 : gI) ? OI.getTime() + (MI ? 1e3 : 0) : void 0
    }
    var cT = class {
      constructor(II) {
        this.options = II, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var II = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const RI = this.sequence++;
        let sI = !1;
        return {
          deliver: function() {
            var sI = uW((function*(sI) {
              const WI = II.options.getNow();
              let QI, TI = 0;
              for (;;) {
                var eI, gI, MI;
                const OI = II.options.retry.maxAttempts - TI,
                  lI = yield II.runAttempt((() => sI(OI, II.unloading)), TI > 0);
                if (TI += lI.attemptsMade, "success" === lI.kind) return {
                  kind: "success",
                  attempts: TI,
                  elapsedTimeMs: II.options.getNow() - WI
                };
                if (QI = lI.failure, "terminal" === lI.kind || II.unloading) return {
                  kind: "terminal",
                  attempts: TI,
                  elapsedTimeMs: II.options.getNow() - WI,
                  failure: QI
                };
                if (TI >= II.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: TI,
                  elapsedTimeMs: II.options.getNow() - WI,
                  failure: QI,
                  reason: "retries-exhausted"
                };
                if (null != lI.retryAfterMs && lI.retryAfterMs > II.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: TI,
                  elapsedTimeMs: II.options.getNow() - WI,
                  failure: QI,
                  reason: "retry-after-too-long"
                };
                const AI = Math.min(null !== (eI = lI.retryAfterMs) && void 0 !== eI ? eI : II.options.retry.initialBackoffMs * Math.pow(II.options.retry.backoffMultiplier, TI - 1), II.options.retry.maxBackoffMs);
                if (null === (gI = (MI = II.options).onRetry) || void 0 === gI || gI.call(MI, AI, TI + 1), yield II.waitForTurn(RI, AI)) {
                  const RI = II.options.retry.maxAttempts - TI,
                    QI = yield II.runAttempt((() => sI(RI, !0)));
                  return TI += QI.attemptsMade, {
                    kind: "success" === QI.kind ? "success" : "terminal",
                    attempts: TI,
                    elapsedTimeMs: II.options.getNow() - WI,
                    failure: "success" === QI.kind ? void 0 : QI.failure
                  }
                }
              }
            }));
            return function(II) {
              return sI.apply(this, arguments)
            }
          }(),
          release: () => {
            sI || (sI = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const II = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const RI of II) RI.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((sI, WI) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const RI = () => {
                this.inProgress--, this.runNextAttempt()
              };
              II().then((II => {
                RI(), sI(II)
              }), (II => {
                RI(), WI(II)
              }))
            },
            isRedelivery: RI
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const II = this.options.getNow(),
            RI = this.attemptQueue.findIndex((RI => {
              let {
                isRedelivery: sI
              } = RI;
              return this.unloading || !sI || II >= this.nextSendAt
            }));
          if (RI < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - II)));
          const [sI] = this.attemptQueue.splice(RI, 1);
          sI.isRedelivery && !this.unloading && (this.nextSendAt = II + 1), sI.run()
        }
      }
      waitForTurn(II, RI) {
        const sI = Math.min(RI * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((RI => {
          this.waiting.push({
            sequence: II,
            readyAt: this.options.getNow() + sI,
            resolve: RI
          }), this.waiting.sort(((II, RI) => II.readyAt === RI.readyAt ? II.sequence - RI.sequence : II.readyAt - RI.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const II = this.waiting[0],
          RI = II.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const RI = this.waiting.indexOf(II);
          RI >= 0 && this.waiting.splice(RI, 1), II.resolve(!1), this.scheduleNext()
        }), Math.max(0, RI - this.options.getNow()))
      }
    };

    function zT(II, RI) {
      if (null == II) return {};
      var sI, WI, QI = function(II, RI) {
        if (null == II) return {};
        var sI = {};
        for (var WI in II)
          if ({}.hasOwnProperty.call(II, WI)) {
            if (RI.includes(WI)) continue;
            sI[WI] = II[WI]
          } return sI
      }(II, RI);
      if (Object.getOwnPropertySymbols) {
        var TI = Object.getOwnPropertySymbols(II);
        for (WI = 0; WI < TI.length; WI++) sI = TI[WI], RI.includes(sI) || {}.propertyIsEnumerable.call(II, sI) && (QI[sI] = II[sI])
      }
      return QI
    }

    function JT(II) {
      const {
        size: RI,
        concurrency: sI
      } = II, WI = [];
      let QI = 0;
      const TI = () => {
        if (QI < sI && WI.length) {
          const {
            producer: II,
            resolve: RI,
            reject: sI
          } = WI.shift();
          QI++, II().then((II => {
            QI--, TI(), RI(II)
          }), (II => {
            QI--, TI(), sI(II)
          }))
        }
      };
      return {
        add: II => {
          if (WI.length + QI >= RI) throw new Error("Task buffer full");
          return new Promise(((RI, sI) => {
            WI.push({
              producer: II,
              resolve: RI,
              reject: sI
            }), TI()
          }))
        }
      }
    }
    const qT = ["headers"],
      XT = ["keepalive", "signal"],
      wT = new Set([408, 425, 429, 500, 502, 503, 504]),
      ET = new Set([429, 503]);
    let kT = 0,
      bT = 0;
    var xT = class extends Error {};
    var ST = class extends hQ {
      constructor(II) {
        var RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI;
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ss, this.pendingCustomSends = 0, this.getNow = null !== (RI = II.getNow) && void 0 !== RI ? RI : Date.now, this.requestTimeoutMs = null !== (sI = II.requestTimeoutMs) && void 0 !== sI ? sI : 1e4, this.compressionEnabled = null !== (WI = II.requestCompression) && void 0 !== WI && WI && "undefined" !== typeof CompressionStream, II.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new cT({
          bufferSize: null !== (QI = II.bufferSize) && void 0 !== QI ? QI : 30,
          concurrency: null !== (TI = II.concurrency) && void 0 !== TI ? TI : 5,
          retry: {
            maxAttempts: null !== (eI = null === (gI = II.retry) || void 0 === gI ? void 0 : gI.maxAttempts) && void 0 !== eI ? eI : 3,
            initialBackoffMs: null !== (MI = null !== (OI = null === (lI = II.retry) || void 0 === lI ? void 0 : lI.initialBackoffMs) && void 0 !== OI ? OI : II.defaultRateLimitBackoffMs) && void 0 !== MI ? MI : 1e3,
            maxBackoffMs: null !== (AI = null === (cI = II.retry) || void 0 === cI ? void 0 : cI.maxBackoffMs) && void 0 !== AI ? AI : 3e4,
            backoffMultiplier: null !== (zI = null === (JI = II.retry) || void 0 === JI ? void 0 : JI.backoffMultiplier) && void 0 !== zI ? zI : 2
          },
          getNow: this.getNow,
          getRandom: null !== (qI = II.getRandom) && void 0 !== qI ? qI : Math.random,
          onRetry: (II, RI) => {
            this.logDebug(`Retrying failed request after ${II}ms. Attempt ${RI}.`)
          }
        }), this.customPromiseBuffer = JT({
          size: null !== (XI = II.bufferSize) && void 0 !== XI ? XI : 30,
          concurrency: null !== (wI = II.concurrency) && void 0 !== wI ? wI : 5
        }), this.defaultPromiseBuffer = {
          add: II => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(II);
            const RI = this.deliveryQueue.reserve();
            if (!RI) throw new Error("Task buffer full");
            return this.runBufferedTask(RI, II)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (II => {
          II.persisted && this.deliveryQueue.resume()
        })))
      }
      send(II) {
        var RI = this;
        return uW((function*() {
          const sI = RI.promiseBuffer;
          if (sI !== RI.defaultPromiseBuffer || sI.add !== RI.defaultBufferAdd) {
            RI.pendingCustomSends++;
            try {
              yield sI.add((() => RI.deliver(II)))
            } catch (WI) {
              RI.logError("Permanent delivery failure", {
                error: WI,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              RI.pendingCustomSends--
            }
          } else yield RI.deliver(II)
        }))()
      }
      runBufferedTask(II, RI) {
        return uW((function*() {
          let sI;
          try {
            return yield II.deliver(uW((function*() {
              return sI = yield RI(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), sI
          } finally {
            II.release()
          }
        }))()
      }
      deliver(II) {
        var RI = this;
        return uW((function*() {
          const sI = RI.deliveryQueue.reserve();
          if (sI) try {
            const WI = yield RI.prepareRequest(II), QI = yield sI.deliver(((II, sI) => RI.performAttempt(WI, II, sI)));
            "terminal" === QI.kind && RI.logError("retries-exhausted" === QI.reason ? "Delivery retries exhausted" : "Permanent delivery failure", lR(lR({}, QI.failure), {}, {
              reason: QI.reason,
              attempts: QI.attempts,
              elapsedTimeMs: QI.elapsedTimeMs
            }))
          } catch (WI) {
            RI.logError("Permanent delivery failure", {
              error: WI,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            sI.release()
          } else RI.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var II;
        return [this.options.url].concat(null !== (II = this.config.ignoreUrls) && void 0 !== II ? II : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(II) {
        var RI = this;
        return uW((function*() {
          var sI, WI;
          const QI = WT(II),
            TI = null === (sI = QI.meta.session) || void 0 === sI ? void 0 : sI.id,
            eI = JSON.stringify(QI),
            gI = null !== (WI = RI.options.requestOptions) && void 0 !== WI ? WI : {},
            {
              headers: MI = {}
            } = gI,
            OI = zT(gI, qT),
            {
              keepalive: lI,
              signal: AI
            } = OI,
            cI = zT(OI, XT),
            zI = {};
          for (const [II, RI] of Object.entries(MI)) zI[II] = "function" === typeof RI ? yield RI(): RI;
          let JI = eI,
            qI = function(II) {
              return "undefined" === typeof TextEncoder ? II.length : (new TextEncoder).encode(II).byteLength
            }(eI);
          const XI = {};
          return RI.compressionEnabled && (JI = yield RI.compress(eI), qI = JI.size, XI["Content-Encoding"] = "gzip"), {
            bodySize: qI,
            sessionId: TI,
            requestInit: lR({
              method: "POST",
              headers: lR(lR(lR(lR(lR({
                "Content-Type": "application/json"
              }, XI), zI), RI.options.apiKey ? {
                "x-api-key": RI.options.apiKey
              } : {}), TI ? {
                "x-faro-session-id": TI
              } : {}), {}, {
                "Idempotency-Key": wR(20)
              }),
              body: JI
            }, cI)
          }
        }))()
      }
      performAttempt(II, RI, sI) {
        var WI = this;
        return uW((function*() {
          var QI;
          const TI = null === (QI = WI.options.requestOptions) || void 0 === QI ? void 0 : QI.signal;
          if (null === TI || void 0 === TI ? void 0 : TI.aborted) return {
            kind: "terminal",
            failure: {
              error: TI.reason
            },
            attemptsMade: 0
          };
          let eI = 0;
          try {
            var gI;
            const QI = yield WI.fetchWithKeepaliveFallback(II.requestInit, II.bodySize, !!sI || (null === (gI = WI.options.requestOptions) || void 0 === gI ? void 0 : gI.keepalive), RI, (() => eI++));
            if (WI.handleResponse(QI, II.sessionId), QI.status >= 200 && QI.status < 300) return {
              kind: "success",
              attemptsMade: eI
            };
            const TI = {
              status: QI.status
            };
            return !wT.has(QI.status) || sI ? {
              kind: "terminal",
              failure: TI,
              attemptsMade: eI
            } : {
              kind: "retry",
              failure: TI,
              attemptsMade: eI,
              retryAfterMs: ET.has(QI.status) ? WI.getRetryAfterDelayMs(QI) : void 0
            }
          } catch (MI) {
            const II = {
              error: MI
            };
            return (null === TI || void 0 === TI ? void 0 : TI.aborted) || !WI.isFetchNetworkError(MI) || sI ? {
              kind: "terminal",
              failure: II,
              attemptsMade: eI
            } : {
              kind: "retry",
              failure: II,
              attemptsMade: eI
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(II, RI, sI, WI, QI) {
        var TI = this;
        return uW((function*() {
          const eI = TI.getNow(),
            gI = TI.reserveKeepalive(RI, sI);
          try {
            return yield TI.fetchWithTimeout(lR(lR({}, II), {}, {
              keepalive: gI.keepalive
            }), TI.requestTimeoutMs, QI)
          } catch (OI) {
            var MI;
            if (gI.keepalive && WI > 1 && TI.isFetchNetworkError(OI) && !(OI instanceof xT) && !(null === (MI = TI.options.requestOptions) || void 0 === MI || null === (MI = MI.signal) || void 0 === MI ? void 0 : MI.aborted)) {
              TI.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const RI = TI.requestTimeoutMs - (TI.getNow() - eI);
              return TI.fetchWithTimeout(lR(lR({}, II), {}, {
                keepalive: !1
              }), RI, QI)
            }
            throw OI
          } finally {
            gI.release()
          }
        }))()
      }
      fetchWithTimeout(II, RI, sI) {
        var WI = this;
        return uW((function*() {
          var QI;
          const TI = null === (QI = WI.options.requestOptions) || void 0 === QI ? void 0 : QI.signal;
          if (WI.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return sI(), fetch(WI.options.url, lR(lR({}, II), {}, {
            signal: TI
          }));
          if (RI <= 0) throw new xT("Request timed out");
          const eI = new AbortController,
            gI = () => eI.abort(null === TI || void 0 === TI ? void 0 : TI.reason);
          null === TI || void 0 === TI || TI.addEventListener("abort", gI, {
            once: !0
          });
          let MI = !1;
          const OI = setTimeout((() => {
            MI = !0, eI.abort()
          }), RI);
          try {
            return sI(), yield fetch(WI.options.url, lR(lR({}, II), {}, {
              signal: eI.signal
            }))
          } catch (lI) {
            if (MI && !(null === TI || void 0 === TI ? void 0 : TI.aborted)) throw new xT("Request timed out");
            throw lI
          } finally {
            clearTimeout(OI), null === TI || void 0 === TI || TI.removeEventListener("abort", gI)
          }
        }))()
      }
      getRetryAfterDelayMs(II) {
        const RI = II.headers.get("Retry-After");
        if (!RI) return;
        if (/^\d+$/.test(RI)) {
          const II = 1e3 * Number(RI);
          return Number.isFinite(II) ? II : Number.POSITIVE_INFINITY
        }
        const sI = this.getNow(),
          WI = function(II, RI) {
            const sI = TT.exec(II);
            if (sI) {
              const [, II, RI, WI, QI, TI, eI, gI] = sI;
              return AT({
                weekday: MT.indexOf(II),
                day: Number(RI),
                month: lT.indexOf(WI),
                year: Number(QI),
                hour: Number(TI),
                minute: Number(eI),
                second: Number(gI)
              })
            }
            const WI = eT.exec(II);
            if (WI) {
              const [, II, sI, eI, gI, MI, OI, lI] = WI, AI = new Date(RI);
              if (Number.isNaN(AI.getTime())) return;
              const cI = AI.getUTCFullYear();
              let zI = 100 * Math.floor(cI / 100) + Number(gI);
              zI < cI && (zI += 100);
              const JI = lT.indexOf(eI),
                qI = {
                  month: JI,
                  day: Number(sI),
                  hour: Number(MI),
                  minute: Number(OI),
                  second: Number(lI),
                  millisecond: 0
                },
                XI = {
                  month: AI.getUTCMonth(),
                  day: AI.getUTCDate(),
                  hour: AI.getUTCHours(),
                  minute: AI.getUTCMinutes(),
                  second: AI.getUTCSeconds(),
                  millisecond: AI.getUTCMilliseconds()
                };
              return (zI > cI + 50 || zI === cI + 50 && (TI = XI, ((QI = qI).month - TI.month || QI.day - TI.day || QI.hour - TI.hour || QI.minute - TI.minute || QI.second - TI.second || QI.millisecond - TI.millisecond) > 0)) && (zI -= 100), AT({
                weekday: OT.indexOf(II),
                day: Number(sI),
                month: JI,
                year: zI,
                hour: Number(MI),
                minute: Number(OI),
                second: Number(lI)
              })
            }
            var QI, TI;
            const eI = gT.exec(II);
            if (!eI) return;
            const [, gI, MI, OI, lI, AI, cI, zI, JI] = eI;
            return AT({
              weekday: MT.indexOf(gI),
              day: Number(null !== OI && void 0 !== OI ? OI : lI),
              month: lT.indexOf(MI),
              year: Number(JI),
              hour: Number(AI),
              minute: Number(cI),
              second: Number(zI)
            })
          }(RI, sI);
        return null == WI ? void 0 : Math.max(0, WI - sI)
      }
      reserveKeepalive(II, RI) {
        if (!1 === RI || II > 6e4 || kT + II > 6e4 || bT >= 9) return {
          keepalive: !1,
          release: YR
        };
        kT += II, bT++;
        let sI = !1;
        return {
          keepalive: !0,
          release: () => {
            sI || (sI = !0, kT -= II, bT--)
          }
        }
      }
      handleResponse(II, RI) {
        202 === II.status && "invalid" === II.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), RI), II.text().catch(YR)
      }
      isFetchNetworkError(II) {
        return II instanceof TypeError || II instanceof xT || II instanceof DOMException && "AbortError" === II.name
      }
      compress(II) {
        return uW((function*() {
          const RI = [],
            sI = new ReadableStream({
              start(RI) {
                RI.enqueue((new TextEncoder).encode(II)), RI.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: II,
              value: WI
            } = yield sI.read();
            if (II) return new Blob(RI);
            RI.push(WI)
          }
        }))()
      }
      extendFaroSession(II, RI, sI) {
        var WI, QI;
        const TI = II.sessionTracking;
        if (!(null === TI || void 0 === TI ? void 0 : TI.enabled)) return void RI("Session expired.");
        const {
          fetchUserSession: eI,
          storeUserSession: gI
        } = fR(TI), MI = null === (WI = this.metas.value.session) || void 0 === WI ? void 0 : WI.id, OI = null === (QI = eI()) || void 0 === QI ? void 0 : QI.sessionId;
        sI && sI === MI && sI === OI ? (jR({
          fetchUserSession: eI,
          storeUserSession: gI
        })({
          forceSessionExtend: !0
        }), RI("Session expired; created new session.")) : RI("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const HT = () => {
      const II = window.k6;
      return {
        k6: lR({
          isK6Browser: !0
        }, (null === II || void 0 === II ? void 0 : II.testRunId) && {
          testRunId: null === II || void 0 === II ? void 0 : II.testRunId
        })
      }
    };
    let pT, vT;

    function KT() {
      let {
        generatePageId: II,
        initialPageMeta: RI
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const sI = location.href;
        return dI(II) && pT !== sI && (pT = sI, vT = II(location)), {
          page: lR(lR({
            url: sI
          }, vT ? {
            id: vT
          } : {}), RI)
        }
      }
    }

    function rT() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hR,
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const sI = GR;
      return RI > 0 && (sI.error = RI >= 1 ? function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        II.error(`${sI.prefix}\n`, ...WI)
      } : YR, sI.warn = RI >= 2 ? function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        II.warn(`${sI.prefix}\n`, ...WI)
      } : YR, sI.info = RI >= 3 ? function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        II.info(`${sI.prefix}\n`, ...WI)
      } : YR, sI.debug = RI >= 4 ? function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        II.debug(`${sI.prefix}\n`, ...WI)
      } : YR), sI
    }
    const dT = "faro",
      jT = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      nT = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function ZT(II) {
      var RI, sI, QI, TI, eI, gI;
      const MI = [],
        lI = rT(II.unpatchedConsole, II.internalLoggerLevel);
      II.transports ? ((II.url || II.apiKey) && lI.error('if "transports" is defined, "url" and "apiKey" should not be defined'), MI.push(...II.transports)) : II.url ? MI.push(new ST({
        url: II.url,
        apiKey: II.apiKey,
        requestCompression: II.requestCompression
      })) : lI.error('either "url" or "transports" must be defined');
      const {
        dedupe: AI = !0,
        eventDomain: cI = WI,
        globalObjectKey: zI = dT,
        instrumentations: JI = YQ(),
        internalLoggerLevel: qI = uR,
        isolate: XI = !1,
        logArgsSerializer: wI = Ls,
        metas: EI = CT(II),
        paused: kI = !1,
        preventGlobalExposure: bI = !1,
        unpatchedConsole: xI = hR,
        url: SI,
        experimental: HI
      } = II, pI = zT(II, nT), vI = null !== (RI = null === HI || void 0 === HI ? void 0 : HI.trackNavigation) && void 0 !== RI && RI, KI = {
        dataAttributeName: hW(null !== (sI = null === (QI = II.userActionsInstrumentation) || void 0 === QI ? void 0 : QI.dataAttributeName) && void 0 !== sI ? sI : oW),
        excludeItem: null === (TI = II.userActionsInstrumentation) || void 0 === TI ? void 0 : TI.excludeItem,
        initialActivityTimeout: IQ(null === (eI = II.userActionsInstrumentation) || void 0 === eI ? void 0 : eI.initialActivityTimeout, 100, (II => lI.warn(II)))
      };
      return lR(lR({}, pI), {}, {
        batching: lR(lR({}, jT), II.batching),
        dedupe: AI,
        globalObjectKey: zI,
        instrumentations: LT(JI, II),
        internalLoggerLevel: qI,
        isolate: XI,
        logArgsSerializer: wI,
        metas: EI,
        parseStacktrace: Xs,
        paused: kI,
        preventGlobalExposure: bI,
        transports: MI,
        unpatchedConsole: xI,
        eventDomain: cI,
        ignoreUrls: [...null !== (gI = II.ignoreUrls) && void 0 !== gI ? gI : [], ...SI ? [SI] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: lR(lR(lR({}, OI), II.sessionTracking), FT({
          trackGeolocation: II.trackGeolocation,
          sessionTracking: II.sessionTracking
        })),
        userActionsInstrumentation: KI,
        experimental: {
          trackNavigation: vI
        }
      })
    }

    function LT(II, RI) {
      let {
        experimental: sI
      } = RI;
      var WI;
      const QI = null !== (WI = null === sI || void 0 === sI ? void 0 : sI.trackNavigation) && void 0 !== WI && WI;
      return II.filter((II => !("@grafana/faro-web-sdk:instrumentation-navigation" === II.name && !QI)))
    }

    function CT(II) {
      var RI, sI, WI;
      const {
        page: QI,
        generatePageId: TI
      } = null !== (RI = null === II || void 0 === II ? void 0 : II.pageTracking) && void 0 !== RI ? RI : {}, eI = [aQ, oQ, KT({
        generatePageId: TI,
        initialPageMeta: QI
      }), ...null !== (sI = II.metas) && void 0 !== sI ? sI : [], yQ];
      return rI(null === (WI = window) || void 0 === WI ? void 0 : WI.k6) ? [...eI, HT] : eI
    }

    function FT(II) {
      let {
        trackGeolocation: RI,
        sessionTracking: sI
      } = II;
      var WI;
      const QI = {};
      return vI(RI) && (QI.geoLocationTrackingEnabled = RI), uI(QI) ? {} : {
        session: lR(lR({}, null !== (WI = null === sI || void 0 === sI ? void 0 : sI.session) && void 0 !== WI ? WI : {}), {}, {
          overrides: QI
        })
      }
    }
    const iT = new WeakSet;

    function mT(II) {
      return iT.add(II), II
    }

    function VT(II, RI) {
      if (II.capture) return mT(II.capture(RI));
      const sI = mT(II.value);
      return null === RI || void 0 === RI || RI(), sI
    }

    function DT(II) {
      const RI = `__faroBundleId_${II}`,
        sI = null === lI || void 0 === lI ? void 0 : lI[RI];
      if ("string" === typeof sI && "" !== sI) return sI;
      const WI = "undefined" !== typeof window ? window[RI] : void 0;
      return "string" === typeof WI && "" !== WI ? WI : void 0
    }

    function BT(II) {
      var RI, sI;
      const WI = II.config.app.name,
        QI = WI ? function(II) {
          return null === lI || void 0 === lI ? void 0 : lI[`__faroGitHash_${II}`]
        }(WI) : void 0,
        TI = {
          sdk: {
            version: ss,
            name: "faro"
          },
          app: yR({
            bundleId: WI && DT(WI)
          }, void 0 !== QI ? {
            gitHash: QI
          } : {})
        },
        eI = null === (RI = II.config.sessionTracking) || void 0 === RI ? void 0 : RI.session;
      eI && II.api.setSession(eI), II.config.app && (TI.app = yR(yR({}, II.config.app), TI.app)), II.config.user && (TI.user = II.config.user), II.config.view && (TI.view = II.config.view), II.metas.add(TI, ...null !== (sI = II.config.metas) && void 0 !== sI ? sI : [])
    }
    var tT = class {
      constructor(II, RI) {
        var sI, WI;
        this.signalBuffer = [], this.itemLimit = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.itemLimit) && void 0 !== sI ? sI : 50, this.sendTimeout = null !== (WI = null === RI || void 0 === RI ? void 0 : RI.sendTimeout) && void 0 !== WI ? WI : 250, this.paused = (null === RI || void 0 === RI ? void 0 : RI.paused) || !1, this.sendFn = II, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(II) {
        this.paused || (this.signalBuffer.push(II), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(II) {
        const RI = new Map;
        return II.forEach((II => {
          const sI = JSON.stringify(II.meta);
          let WI = RI.get(sI);
          WI = void 0 === WI ? [II] : [...WI, II], RI.set(sI, WI)
        })), Array.from(RI.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const II = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(II).forEach(this.sendFn)
        } catch (RI) {
          throw this.signalBuffer = [...II, ...this.signalBuffer], this.trimBufferToLimit(), RI
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function fT(II, RI, sI, WI) {
      var QI;
      RI.debug("Initializing transports");
      const TI = [];
      let eI = [];
      const gI = II => {
        let RI = II;
        for (const WI of eI) {
          const II = RI.map(WI).filter(Boolean);
          if (0 === II.length) return [];
          RI = YT(II, sI)
        }
        return RI
      };
      let MI;
      (null === (QI = sI.batching) || void 0 === QI ? void 0 : QI.enabled) && (MI = new tT((II => {
        const sI = gI(II);
        if (0 !== sI.length)
          for (const WI of TI) RI.debug(`Transporting item using ${WI.name}\n`, sI), WI.isBatched() && WI.send(sI)
      }), {
        sendTimeout: sI.batching.sendTimeout,
        itemLimit: sI.batching.itemLimit,
        paused: sI.paused
      }));
      return {
        add: function() {
          RI.debug("Adding transports");
          for (var QI = arguments.length, eI = new Array(QI), gI = 0; gI < QI; gI++) eI[gI] = arguments[gI];
          eI.forEach((QI => {
            RI.debug(`Adding "${QI.name}" transport`), TI.some((II => II === QI)) ? RI.warn(`Transport ${QI.name} is already added`) : (QI.unpatchedConsole = II, QI.internalLogger = RI, QI.config = sI, QI.metas = WI, TI.push(QI))
          }))
        },
        addBeforeSendHooks: function() {
          RI.debug("Adding beforeSendHooks\n", eI);
          for (var II = arguments.length, sI = new Array(II), WI = 0; WI < II; WI++) sI[WI] = arguments[WI];
          sI.forEach((II => {
            II && eI.push(II)
          }))
        },
        getBeforeSendHooks: () => [...eI],
        execute: II => {
          var QI;
          if (!sI.paused && BR(WI).shouldCapture()) {
            if (AI = II.meta, !iT.has(AI)) {
              var eI, OI, lI;
              const RI = null === (eI = WI.value.session) || void 0 === eI ? void 0 : eI.id,
                QI = VT(WI);
              if (sI.paused) return;
              const TI = yR({}, II.meta);
              (null === (OI = TI.session) || void 0 === OI ? void 0 : OI.id) === RI && (null === (lI = QI.session) || void 0 === lI ? void 0 : lI.id) !== RI && (void 0 === QI.session ? delete TI.session : TI.session = QI.session), II = yR(yR({}, II), {}, {
                meta: mT(TI)
              })
            }
            var AI;
            (null === (QI = sI.batching) || void 0 === QI ? void 0 : QI.enabled) && (null === MI || void 0 === MI || MI.addItem(II)), (II => {
              var WI;
              if ((null === (WI = sI.batching) || void 0 === WI ? void 0 : WI.enabled) && TI.every((II => II.isBatched()))) return;
              const [QI] = gI([II]);
              if (void 0 !== QI)
                for (const gI of TI) {
                  var eI;
                  RI.debug(`Transporting item using ${gI.name}\n`, QI), gI.isBatched() ? (null === (eI = sI.batching) || void 0 === eI ? void 0 : eI.enabled) || gI.send([QI]) : gI.send(QI)
                }
            })(II)
          }
        },
        isPaused: () => sI.paused,
        pause: () => {
          RI.debug("Pausing transports"), null === MI || void 0 === MI || MI.pause(), sI.paused = !0
        },
        remove: function() {
          RI.debug("Removing transports");
          for (var II = arguments.length, sI = new Array(II), WI = 0; WI < II; WI++) sI[WI] = arguments[WI];
          sI.forEach((II => {
            RI.debug(`Removing "${II.name}" transport`);
            const sI = TI.indexOf(II); - 1 !== sI ? TI.splice(sI, 1) : RI.warn(`Transport "${II.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var II = arguments.length, sI = new Array(II), WI = 0; WI < II; WI++) sI[WI] = arguments[WI];
          RI.debug("Removing beforeSendHooks"), eI = eI.filter((II => !sI.includes(II)))
        },
        get transports() {
          return [...TI]
        },
        unpause: () => {
          RI.debug("Unpausing transports"), null === MI || void 0 === MI || MI.start(), sI.paused = !1
        }
      }
    }

    function YT(II, RI) {
      if (RI.preserveOriginalError)
        for (const sI of II) "exception" === sI.type && delete sI.payload.originalError;
      return II
    }
    let UT = hR;

    function GT(II) {
      var RI;
      return UT = null !== (RI = II.unpatchedConsole) && void 0 !== RI ? RI : UT, UT
    }
    let uT, NT = GR;

    function aT(II, RI) {
      return NT = rT(II, RI.internalLoggerLevel), NT
    }

    function oT(II) {
      let {
        internalLogger: RI,
        config: sI,
        metas: WI,
        transports: QI,
        tracesApi: TI,
        userActionsApi: eI
      } = II;
      var gI;
      RI.debug("Initializing exceptions API");
      let MI = null;
      uT = null !== (gI = sI.parseStacktrace) && void 0 !== gI ? gI : uT;
      const OI = II => {
          RI.debug("Changing stacktrace parser"), uT = null !== II && void 0 !== II ? II : uT
        },
        {
          ignoreErrors: lI = [],
          preserveOriginalError: AI
        } = sI;
      return OI(sI.parseStacktrace), {
        changeStacktraceParser: OI,
        getStacktraceParser: () => uT,
        pushError: function(II) {
          let {
            skipDedupe: gI,
            stackFrames: OI,
            type: cI,
            context: zI,
            spanContext: JI,
            timestampOverwriteMs: qI,
            originalError: XI,
            fingerprint: wI,
            fatal: EI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(II, RI) {
              const {
                message: sI,
                name: WI,
                stack: QI
              } = RI;
              return TI = II, eI = sI + " " + WI + " " + QI, TI.some((II => SI(II) ? eI.includes(II) : !!eI.match(II)));
              var TI, eI
            }(lI, null !== XI && void 0 !== XI ? XI : II)) try {
            var kI, bI;
            if (!BR(WI).shouldCapture()) return;
            const lI = iR(yR(yR({}, function(II) {
                let RI = II.cause;
                mI(RI) ? RI = II.cause.toString() : null !== RI && (rI(II.cause) || jI(II.cause)) ? RI = FR(II.cause) : null != RI && (RI = II.cause.toString());
                return null == RI ? {} : {
                  cause: RI
                }
              }(null !== XI && void 0 !== XI ? XI : II)), null !== zI && void 0 !== zI ? zI : {})),
              SI = yR(yR(yR(yR({
                type: cI || II.name || "Error",
                value: II.message,
                timestamp: qI ? qR(qI) : JR(),
                trace: JI ? {
                  trace_id: JI.traceId,
                  span_id: JI.spanId
                } : TI.getTraceContext()
              }, uI(lI) ? {} : {
                context: lI
              }), AI ? {
                originalError: XI
              } : {}), wI ? {
                fingerprint: wI
              } : {}), void 0 !== EI ? {
                fatal: EI
              } : {});
            OI = null !== (kI = OI) && void 0 !== kI ? kI : II.stack ? null === uT || void 0 === uT ? void 0 : uT(II).frames : void 0, (null === OI || void 0 === OI ? void 0 : OI.length) && (SI.stacktrace = {
              frames: OI
            });
            const HI = {
              type: SI.type,
              value: SI.value,
              stacktrace: SI.stacktrace,
              context: SI.context,
              fingerprint: SI.fingerprint,
              fatal: null !== (bI = SI.fatal) && void 0 !== bI && bI
            };
            if (!gI && sI.dedupe && !xI(MI) && ER(HI, MI)) return void RI.debug("Skipping error push because it is the same as the last one\n", SI);
            const pI = MI,
              vI = VT(WI);
            if (MI !== pI && !gI && sI.dedupe && ER(HI, MI)) return;
            MI = HI;
            const KI = {
              meta: vI,
              payload: SI,
              type: "exception"
            };
            RI.debug("Pushing exception\n", KI), pQ(eI.getActiveUserAction(), KI) || QI.execute(KI)
          } catch (HI) {
            RI.error("Error pushing event", HI)
          }
        }
      }
    }

    function PT(II, RI, sI, WI, QI) {
      RI.debug("Initializing API");
      let TI = null;
      const eI = function(II) {
          let {
            transports: RI,
            internalLogger: sI,
            config: WI,
            pushEvent: QI
          } = II;
          var TI;
          const eI = null === (TI = WI.userActionsInstrumentation) || void 0 === TI ? void 0 : TI.excludeItem;
          let gI;
          const MI = () => gI;
          return {
            startUserAction: (II, WI, TI) => {
              if (void 0 === MI()) {
                const sI = new SQ({
                  name: II,
                  transports: RI,
                  attributes: WI,
                  trigger: (null === TI || void 0 === TI ? void 0 : TI.triggerName) || "faroApiCall",
                  importance: (null === TI || void 0 === TI ? void 0 : TI.importance) || bQ.Normal,
                  trackUserActionsExcludeItem: eI,
                  pushEvent: QI
                });
                return sI.filter((II => [3, 2].includes(II))).first().subscribe((() => {
                  gI = void 0
                })), HQ.notify({
                  type: kQ,
                  userAction: sI,
                  initialActivityTimeout: null === TI || void 0 === TI ? void 0 : TI.initialActivityTimeout
                }), gI = sI, gI
              }
              sI.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: MI
          }
        }({
          transports: QI,
          config: sI,
          internalLogger: RI,
          pushEvent: (II, sI, WI, QI) => {
            TI ? TI(II, sI, WI, QI) : RI.warn("pushEventImpl is not initialized. Event dropped:", {
              name: II,
              attributes: sI,
              domain: WI,
              options: QI
            })
          }
        }),
        gI = function(II, RI, sI, WI, QI) {
          let TI;
          return RI.debug("Initializing traces API"), {
            getOTEL: () => TI,
            getTraceContext: () => {
              const II = null === TI || void 0 === TI ? void 0 : TI.trace.getSpanContext(TI.context.active());
              return II ? {
                trace_id: II.traceId,
                span_id: II.spanId
              } : void 0
            },
            initOTEL: (II, sI) => {
              RI.debug("Initializing OpenTelemetry"), TI = {
                trace: II,
                context: sI
              }
            },
            isOTELInitialized: () => !!TI,
            pushTraces: II => {
              try {
                if (!BR(WI).shouldCapture()) return;
                const sI = {
                  type: "trace",
                  payload: II,
                  meta: VT(WI)
                };
                RI.debug("Pushing trace\n", sI), QI.execute(sI)
              } catch (sI) {
                RI.error("Error pushing trace\n", sI)
              }
            }
          }
        }(0, RI, 0, WI, QI),
        MI = {
          unpatchedConsole: II,
          internalLogger: RI,
          userActionsApi: eI,
          config: sI,
          metas: WI,
          transports: QI,
          tracesApi: gI
        },
        OI = function(II) {
          let {
            internalLogger: RI,
            config: sI,
            metas: WI,
            transports: QI,
            tracesApi: TI,
            userActionsApi: eI
          } = II, gI = null;
          return {
            pushEvent: function(II, MI, OI) {
              let {
                skipDedupe: lI,
                spanContext: AI,
                timestampOverwriteMs: cI,
                customPayloadTransformer: zI = II => II
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!BR(WI).shouldCapture()) return;
                const JI = iR(MI),
                  qI = zI({
                    name: II,
                    domain: null !== OI && void 0 !== OI ? OI : sI.eventDomain,
                    attributes: uI(JI) ? void 0 : JI,
                    timestamp: cI ? qR(cI) : JR(),
                    trace: AI ? {
                      trace_id: AI.traceId,
                      span_id: AI.spanId
                    } : TI.getTraceContext()
                  }),
                  XI = {
                    name: qI.name,
                    attributes: qI.attributes,
                    domain: qI.domain
                  };
                if (!lI && sI.dedupe && !xI(gI) && ER(XI, gI)) return void RI.debug("Skipping event push because it is the same as the last one\n", qI);
                const wI = gI,
                  EI = VT(WI);
                if (gI !== wI && !lI && sI.dedupe && ER(XI, gI)) return;
                gI = XI;
                const kI = {
                  meta: EI,
                  payload: qI,
                  type: "event"
                };
                RI.debug("Pushing event\n", kI), pQ(eI.getActiveUserAction(), kI) || QI.execute(kI)
              } catch (JI) {
                RI.error("Error pushing event", JI)
              }
            }
          }
        }(MI);
      return TI = OI.pushEvent, yR(yR(yR(yR(yR(yR(yR({}, gI), oT(MI)), function(II) {
        let RI, sI, WI, QI, {
          internalLogger: TI,
          metas: eI
        } = II;
        TI.debug("Initializing meta API");
        const gI = II => {
            sI && eI.remove(sI), sI = {
              user: II
            }, eI.add(sI)
          },
          MI = (II, sI) => {
            var WI;
            const QI = null === sI || void 0 === sI ? void 0 : sI.overrides,
              TI = QI ? {
                overrides: yR(yR({}, null === RI || void 0 === RI || null === (WI = RI.session) || void 0 === WI ? void 0 : WI.overrides), QI)
              } : {};
            RI && eI.remove(RI), RI = {
              session: yR(yR({}, uI(II) ? void 0 : II), TI)
            }, eI.add(RI)
          },
          OI = (II, RI) => {
            BR(eI).notifySessionUpdate({
              type: "replace",
              session: II,
              overrides: null === RI || void 0 === RI ? void 0 : RI.overrides
            }), MI(II, RI)
          },
          lI = () => eI.value.session,
          AI = () => eI.value.page;
        return {
          setUser: gI,
          resetUser: gI,
          setSession: OI,
          resetSession: OI,
          getSession: lI,
          setView: (II, RI) => {
            var sI;
            if ((null === RI || void 0 === RI ? void 0 : RI.overrides) && (BR(eI).notifySessionUpdate({
                type: "overrides",
                overrides: RI.overrides
              }), MI(lI(), {
                overrides: RI.overrides
              })), (null === WI || void 0 === WI || null === (sI = WI.view) || void 0 === sI ? void 0 : sI.name) === (null === II || void 0 === II ? void 0 : II.name)) return;
            const QI = WI;
            WI = {
              view: II
            }, eI.add(WI), QI && eI.remove(QI)
          },
          getView: () => eI.value.view,
          setPage: II => {
            var RI;
            const sI = SI(II) ? yR(yR({}, null !== (RI = null === QI || void 0 === QI ? void 0 : QI.page) && void 0 !== RI ? RI : AI()), {}, {
              id: II
            }) : II;
            QI && eI.remove(QI), QI = {
              page: sI
            }, eI.add(QI)
          },
          getPage: AI
        }
      }(MI)), function(II) {
        let {
          internalLogger: RI,
          config: sI,
          metas: WI,
          transports: QI,
          tracesApi: TI,
          userActionsApi: eI
        } = II;
        var gI;
        RI.debug("Initializing logs API");
        let MI = null;
        const OI = null !== (gI = sI.logArgsSerializer) && void 0 !== gI ? gI : Ls;
        return {
          pushLog: function(II) {
            let {
              context: gI,
              level: lI,
              skipDedupe: AI,
              spanContext: cI,
              timestampOverwriteMs: zI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!BR(WI).shouldCapture()) return;
              const JI = iR(gI),
                qI = {
                  message: OI(II),
                  level: null !== lI && void 0 !== lI ? lI : "log",
                  context: uI(JI) ? void 0 : JI,
                  timestamp: zI ? qR(zI) : JR(),
                  trace: cI ? {
                    trace_id: cI.traceId,
                    span_id: cI.spanId
                  } : TI.getTraceContext()
                },
                XI = {
                  message: qI.message,
                  level: qI.level,
                  context: qI.context
                };
              if (!AI && sI.dedupe && !xI(MI) && ER(XI, MI)) return void RI.debug("Skipping log push because it is the same as the last one\n", qI);
              const wI = MI,
                EI = VT(WI);
              if (MI !== wI && !AI && sI.dedupe && ER(XI, MI)) return;
              MI = XI;
              const kI = {
                type: "log",
                payload: qI,
                meta: EI
              };
              RI.debug("Pushing log\n", kI), pQ(eI.getActiveUserAction(), kI) || QI.execute(kI)
            } catch (JI) {
              RI.error("Error pushing log\n", JI)
            }
          }
        }
      }(MI)), function(II) {
        let {
          internalLogger: RI,
          config: sI,
          metas: WI,
          transports: QI,
          tracesApi: TI,
          userActionsApi: eI
        } = II;
        RI.debug("Initializing measurements API");
        let gI = null;
        return {
          pushMeasurement: function(II) {
            let {
              skipDedupe: MI,
              context: OI,
              spanContext: lI,
              timestampOverwriteMs: AI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!BR(WI).shouldCapture()) return;
              const cI = iR(OI),
                zI = yR(yR({}, II), {}, {
                  trace: lI ? {
                    trace_id: lI.traceId,
                    span_id: lI.spanId
                  } : TI.getTraceContext(),
                  timestamp: AI ? qR(AI) : JR(),
                  context: uI(cI) ? void 0 : cI
                }),
                JI = {
                  type: zI.type,
                  values: zI.values,
                  context: zI.context
                };
              if (!MI && sI.dedupe && !xI(gI) && ER(JI, gI)) return void RI.debug("Skipping measurement push because it is the same as the last one\n", zI);
              const qI = gI,
                XI = VT(WI);
              if (gI !== qI && !MI && sI.dedupe && ER(JI, gI)) return;
              gI = JI;
              const wI = {
                type: "measurement",
                payload: zI,
                meta: XI
              };
              RI.debug("Pushing measurement\n", wI), pQ(eI.getActiveUserAction(), wI) || QI.execute(wI)
            } catch (cI) {
              RI.error("Error pushing measurement\n", cI)
            }
          }
        }
      }(MI)), OI), eI)
    }

    function yT(II) {
      const RI = GT(II),
        sI = aT(RI, II);
      if (JI() && !II.isolate) return void sI.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      sI.debug("Initializing");
      const WI = function(II, RI) {
          let sI, WI = [],
            QI = [],
            TI = [],
            eI = 0,
            gI = 0;
          const MI = () => WI.reduce(((II, RI) => Object.assign(II, dI(RI) ? RI() : RI)), {}),
            OI = () => {
              if (QI.length) {
                const II = MI();
                QI.forEach((RI => RI(II)))
              }
            };
          return {
            add: function() {
              for (var II = arguments.length, sI = new Array(II), QI = 0; QI < II; QI++) sI[QI] = arguments[QI];
              RI.debug("Adding metas\n", sI), WI.push(...sI), OI()
            },
            remove: function() {
              for (var II = arguments.length, sI = new Array(II), QI = 0; QI < II; QI++) sI[QI] = arguments[QI];
              RI.debug("Removing metas\n", sI), WI = WI.filter((II => !sI.includes(II))), OI()
            },
            addListener: II => {
              RI.debug("Adding metas listener\n", II), QI.push(II)
            },
            removeListener: II => {
              RI.debug("Removing metas listener\n", II), QI = QI.filter((RI => RI !== II))
            },
            capture: II => {
              var RI;
              const WI = void 0 !== sI,
                QI = null !== (RI = sI) && void 0 !== RI ? RI : TI;
              WI || (sI = QI, eI = 0, gI = QI.length);
              try {
                for (; eI < gI;) {
                  const II = QI[eI++];
                  null === II || void 0 === II || II()
                }
                const RI = mT(MI());
                return null === II || void 0 === II || II(), RI
              } finally {
                WI || (sI = void 0)
              }
            },
            addCaptureListener: II => {
              TI.push(II)
            },
            removeCaptureListener: II => {
              TI = TI.filter((RI => RI !== II))
            },
            get value() {
              return MI()
            }
          }
        }(0, sI),
        QI = fT(RI, sI, II, WI),
        TI = PT(RI, sI, II, WI, QI),
        eI = function(II, RI, sI, WI, QI, TI) {
          RI.debug("Initializing instrumentations");
          const eI = [];
          return {
            add: function() {
              RI.debug("Adding instrumentations");
              for (var gI = arguments.length, MI = new Array(gI), OI = 0; OI < gI; OI++) MI[OI] = arguments[OI];
              MI.forEach((gI => {
                RI.debug(`Adding "${gI.name}" instrumentation`), eI.some((II => II.name === gI.name)) ? RI.warn(`Instrumentation ${gI.name} is already added`) : (gI.unpatchedConsole = II, gI.internalLogger = RI, gI.config = sI, gI.metas = WI, gI.transports = QI, gI.api = TI, eI.push(gI), gI.initialize())
              }))
            },
            get instrumentations() {
              return [...eI]
            },
            remove: function() {
              RI.debug("Removing instrumentations");
              for (var II = arguments.length, sI = new Array(II), WI = 0; WI < II; WI++) sI[WI] = arguments[WI];
              sI.forEach((II => {
                var sI, WI;
                RI.debug(`Removing "${II.name}" instrumentation`);
                const QI = eI.reduce(((RI, sI, WI) => null === RI && sI.name === II.name ? WI : null), null);
                null !== QI ? (null === (sI = (WI = eI[QI]).destroy) || void 0 === sI || sI.call(WI), eI.splice(QI, 1)) : RI.warn(`Instrumentation "${II.name}" is not added`)
              }))
            }
          }
        }(RI, sI, II, WI, QI, TI),
        gI = XI(RI, sI, II, WI, QI, TI, eI);
      return BT(gI),
        function(II) {
          II.transports.add(...II.config.transports), II.transports.addBeforeSendHooks(II.config.beforeSend)
        }(gI),
        function(II) {
          II.instrumentations.add(...II.config.instrumentations)
        }(gI), gI
    }

    function hT(II) {
      const RI = ZT(II);
      if (RI) return yT(RI)
    }
  },
  8455: function(II, RI, sI) {
    var WI;
    ! function(QI, TI) {
      var eI = "function",
        gI = "undefined",
        MI = "object",
        OI = "string",
        lI = "major",
        AI = "model",
        cI = "name",
        zI = "type",
        JI = "vendor",
        qI = "version",
        XI = "architecture",
        wI = "console",
        EI = "mobile",
        kI = "tablet",
        bI = "smarttv",
        xI = "wearable",
        SI = "embedded",
        HI = "Amazon",
        pI = "Apple",
        vI = "ASUS",
        KI = "BlackBerry",
        rI = "Browser",
        dI = "Chrome",
        jI = "Firefox",
        nI = "Google",
        ZI = "Honor",
        LI = "Huawei",
        CI = "LG",
        FI = "Microsoft",
        iI = "Motorola",
        mI = "Nvidia",
        VI = "OnePlus",
        DI = "Opera",
        BI = "OPPO",
        tI = "Samsung",
        fI = "Sharp",
        YI = "Sony",
        UI = "Xiaomi",
        GI = "Zebra",
        uI = "Facebook",
        NI = "Chromium OS",
        aI = "Mac OS",
        oI = " Browser",
        PI = function(II) {
          for (var RI = {}, sI = 0; sI < II.length; sI++) RI[II[sI].toUpperCase()] = II[sI];
          return RI
        },
        yI = function(II, RI) {
          return typeof II === OI && -1 !== hI(RI).indexOf(hI(II))
        },
        hI = function(II) {
          return II.toLowerCase()
        },
        IR = function(II, RI) {
          if (typeof II === OI) return II = II.replace(/^\s\s*/, ""), typeof RI === gI ? II : II.substring(0, 500)
        },
        RR = function(II, RI) {
          for (var sI, WI, QI, gI, OI, lI, AI = 0; AI < RI.length && !OI;) {
            var cI = RI[AI],
              zI = RI[AI + 1];
            for (sI = WI = 0; sI < cI.length && !OI && cI[sI];)
              if (OI = cI[sI++].exec(II))
                for (QI = 0; QI < zI.length; QI++) lI = OI[++WI], typeof(gI = zI[QI]) === MI && gI.length > 0 ? 2 === gI.length ? typeof gI[1] == eI ? this[gI[0]] = gI[1].call(this, lI) : this[gI[0]] = gI[1] : 3 === gI.length ? typeof gI[1] !== eI || gI[1].exec && gI[1].test ? this[gI[0]] = lI ? lI.replace(gI[1], gI[2]) : TI : this[gI[0]] = lI ? gI[1].call(this, lI, gI[2]) : TI : 4 === gI.length && (this[gI[0]] = lI ? gI[3].call(this, lI.replace(gI[1], gI[2])) : TI) : this[gI] = lI || TI;
            AI += 2
          }
        },
        sR = function(II, RI) {
          for (var sI in RI)
            if (typeof RI[sI] === MI && RI[sI].length > 0) {
              for (var WI = 0; WI < RI[sI].length; WI++)
                if (yI(RI[sI][WI], II)) return "?" === sI ? TI : sI
            } else if (yI(RI[sI], II)) return "?" === sI ? TI : sI;
          return RI.hasOwnProperty("*") ? RI["*"] : II
        },
        WR = {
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
        QR = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [qI, [cI, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [qI, [cI, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [cI, qI],
            [/opios[\/ ]+([\w\.]+)/i],
            [qI, [cI, DI + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [qI, [cI, DI + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [qI, [cI, DI]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [qI, [cI, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [qI, [cI, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [cI, qI],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [qI, [cI, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [qI, [cI, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [qI, [cI, "UC" + rI]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [qI, [cI, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [qI, [cI, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [qI, [cI, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [qI, [cI, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [qI, [cI, "Smart Lenovo " + rI]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [cI, /(.+)/, "$1 Secure " + rI], qI
            ],
            [/\bfocus\/([\w\.]+)/i],
            [qI, [cI, jI + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [qI, [cI, DI + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [qI, [cI, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [qI, [cI, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [qI, [cI, DI + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [qI, [cI, "MIUI" + oI]],
            [/fxios\/([\w\.-]+)/i],
            [qI, [cI, jI]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [qI, [cI, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [cI, /(.+)/, "$1Browser"], qI
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [cI, /(.+)/, "$1" + oI], qI
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [qI, [cI, tI + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [qI, [cI, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [cI, "Sogou Mobile"], qI
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [cI, qI],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [cI],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [qI, cI],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [cI, uI], qI
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [cI, qI],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [qI, [cI, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [qI, [cI, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [qI, [cI, dI + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [cI, dI + " WebView"], qI
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [qI, [cI, "Android " + rI]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [cI, qI],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [qI, [cI, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [qI, cI],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [cI, [qI, sR, {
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
            [cI, qI],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [cI, "Netscape"], qI
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [cI, qI],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [qI, [cI, jI + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [cI, [qI, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [cI, [qI, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [XI, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [XI, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [XI, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [XI, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [XI, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [XI, /ower/, "", hI]
            ],
            [/ sun4\w[;\)]/i],
            [
              [XI, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [XI, hI]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [AI, [JI, tI],
              [zI, kI]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [AI, [JI, tI],
              [zI, EI]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [AI, [JI, pI],
              [zI, EI]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [AI, [JI, pI],
              [zI, kI]
            ],
            [/(macintosh);/i],
            [AI, [JI, pI]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [AI, [JI, fI],
              [zI, EI]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [AI, [JI, ZI],
              [zI, kI]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [AI, [JI, ZI],
              [zI, EI]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [AI, [JI, LI],
              [zI, kI]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [AI, [JI, LI],
              [zI, EI]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [AI, /_/g, " "],
              [JI, UI],
              [zI, kI]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [AI, /_/g, " "],
              [JI, UI],
              [zI, EI]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [AI, [JI, BI],
              [zI, EI]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [AI, [JI, sR, {
                OnePlus: ["304", "403", "203"],
                "*": BI
              }],
              [zI, kI]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [AI, [JI, "Vivo"],
              [zI, EI]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [AI, [JI, "Realme"],
              [zI, EI]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [AI, [JI, iI],
              [zI, EI]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [AI, [JI, iI],
              [zI, kI]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [AI, [JI, CI],
              [zI, kI]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [AI, [JI, CI],
              [zI, EI]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [AI, [JI, "Lenovo"],
              [zI, kI]
            ],
            [/(nokia) (t[12][01])/i],
            [JI, AI, [zI, kI]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [AI, /_/g, " "],
              [zI, EI],
              [JI, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [AI, [JI, nI],
              [zI, kI]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [AI, [JI, nI],
              [zI, EI]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [AI, [JI, YI],
              [zI, EI]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [AI, "Xperia Tablet"],
              [JI, YI],
              [zI, kI]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [AI, [JI, VI],
              [zI, EI]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [AI, [JI, HI],
              [zI, kI]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [AI, /(.+)/g, "Fire Phone $1"],
              [JI, HI],
              [zI, EI]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [AI, JI, [zI, kI]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [AI, [JI, KI],
              [zI, EI]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [AI, [JI, vI],
              [zI, kI]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [AI, [JI, vI],
              [zI, EI]
            ],
            [/(nexus 9)/i],
            [AI, [JI, "HTC"],
              [zI, kI]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [JI, [AI, /_/g, " "],
              [zI, EI]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [AI, [JI, "TCL"],
              [zI, kI]
            ],
            [/(itel) ((\w+))/i],
            [
              [JI, hI], AI, [zI, sR, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [AI, [JI, "Acer"],
              [zI, kI]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [AI, [JI, "Meizu"],
              [zI, EI]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [AI, [JI, "Ulefone"],
              [zI, EI]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [AI, [JI, "Energizer"],
              [zI, EI]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [AI, [JI, "Cat"],
              [zI, EI]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [AI, [JI, "Smartfren"],
              [zI, EI]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [AI, [JI, "Nothing"],
              [zI, EI]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [AI, [JI, "Archos"],
              [zI, kI]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [AI, [JI, "Archos"],
              [zI, EI]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [JI, AI, [zI, kI]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [JI, AI, [zI, EI]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [JI, AI, [zI, kI]],
            [/(surface duo)/i],
            [AI, [JI, FI],
              [zI, kI]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [AI, [JI, "Fairphone"],
              [zI, EI]
            ],
            [/(u304aa)/i],
            [AI, [JI, "AT&T"],
              [zI, EI]
            ],
            [/\bsie-(\w*)/i],
            [AI, [JI, "Siemens"],
              [zI, EI]
            ],
            [/\b(rct\w+) b/i],
            [AI, [JI, "RCA"],
              [zI, kI]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [AI, [JI, "Dell"],
              [zI, kI]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [AI, [JI, "Verizon"],
              [zI, kI]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [AI, [JI, "Barnes & Noble"],
              [zI, kI]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [AI, [JI, "NuVision"],
              [zI, kI]
            ],
            [/\b(k88) b/i],
            [AI, [JI, "ZTE"],
              [zI, kI]
            ],
            [/\b(nx\d{3}j) b/i],
            [AI, [JI, "ZTE"],
              [zI, EI]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [AI, [JI, "Swiss"],
              [zI, EI]
            ],
            [/\b(zur\d{3}) b/i],
            [AI, [JI, "Swiss"],
              [zI, kI]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [AI, [JI, "Zeki"],
              [zI, kI]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [JI, "Dragon Touch"], AI, [zI, kI]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [AI, [JI, "Insignia"],
              [zI, kI]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [AI, [JI, "NextBook"],
              [zI, kI]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [JI, "Voice"], AI, [zI, EI]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [JI, "LvTel"], AI, [zI, EI]
            ],
            [/\b(ph-1) /i],
            [AI, [JI, "Essential"],
              [zI, EI]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [AI, [JI, "Envizen"],
              [zI, kI]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [AI, [JI, "MachSpeed"],
              [zI, kI]
            ],
            [/\btu_(1491) b/i],
            [AI, [JI, "Rotor"],
              [zI, kI]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [AI, [JI, mI],
              [zI, kI]
            ],
            [/(sprint) (\w+)/i],
            [JI, AI, [zI, EI]],
            [/(kin\.[onetw]{3})/i],
            [
              [AI, /\./g, " "],
              [JI, FI],
              [zI, EI]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [AI, [JI, GI],
              [zI, kI]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [AI, [JI, GI],
              [zI, EI]
            ],
            [/smart-tv.+(samsung)/i],
            [JI, [zI, bI]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [AI, /^/, "SmartTV"],
              [JI, tI],
              [zI, bI]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [JI, CI],
              [zI, bI]
            ],
            [/(apple) ?tv/i],
            [JI, [AI, pI + " TV"],
              [zI, bI]
            ],
            [/crkey/i],
            [
              [AI, dI + "cast"],
              [JI, nI],
              [zI, bI]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [AI, [JI, HI],
              [zI, bI]
            ],
            [/(shield \w+ tv)/i],
            [AI, [JI, mI],
              [zI, bI]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [AI, [JI, fI],
              [zI, bI]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [AI, [JI, YI],
              [zI, bI]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [AI, [JI, UI],
              [zI, bI]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [JI, AI, [zI, bI]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [JI, IR],
              [AI, IR],
              [zI, bI]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [AI, [zI, bI]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [zI, bI]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [JI, AI, [zI, wI]],
            [/droid.+; (shield)( bui|\))/i],
            [AI, [JI, mI],
              [zI, wI]
            ],
            [/(playstation \w+)/i],
            [AI, [JI, YI],
              [zI, wI]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [AI, [JI, FI],
              [zI, wI]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [AI, [JI, tI],
              [zI, xI]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [JI, AI, [zI, xI]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [AI, [JI, BI],
              [zI, xI]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [AI, [JI, pI],
              [zI, xI]
            ],
            [/(opwwe\d{3})/i],
            [AI, [JI, VI],
              [zI, xI]
            ],
            [/(moto 360)/i],
            [AI, [JI, iI],
              [zI, xI]
            ],
            [/(smartwatch 3)/i],
            [AI, [JI, YI],
              [zI, xI]
            ],
            [/(g watch r)/i],
            [AI, [JI, CI],
              [zI, xI]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [AI, [JI, GI],
              [zI, xI]
            ],
            [/droid.+; (glass) \d/i],
            [AI, [JI, nI],
              [zI, xI]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [JI, AI, [zI, xI]],
            [/; (quest( \d| pro)?)/i],
            [AI, [JI, uI],
              [zI, xI]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [JI, [zI, SI]],
            [/(aeobc)\b/i],
            [AI, [JI, HI],
              [zI, SI]
            ],
            [/(homepod).+mac os/i],
            [AI, [JI, pI],
              [zI, SI]
            ],
            [/windows iot/i],
            [
              [zI, SI]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [AI, [zI, EI]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [AI, [zI, kI]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [zI, kI]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [zI, EI]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [AI, [JI, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [qI, [cI, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [cI, qI],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [qI, [cI, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [cI, qI],
            [/ladybird\//i],
            [
              [cI, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [qI, cI]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [cI, qI],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [cI, [qI, sR, WR]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [qI, sR, WR],
              [cI, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [qI, /_/g, "."],
              [cI, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [cI, aI],
              [qI, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [qI, cI],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [cI, /(.+)/, "$1 Touch"], qI
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [cI, qI],
            [/\(bb(10);/i],
            [qI, [cI, KI]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [qI, [cI, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [qI, [cI, jI + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [qI, [cI, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [qI, [cI, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [qI, [cI, dI + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [cI, NI], qI
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [cI, qI],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [cI, "Solaris"], qI
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [cI, qI]
          ]
        },
        TR = function(II, RI) {
          if (typeof II === MI && (RI = II, II = TI), !(this instanceof TR)) return new TR(II, RI).getResult();
          var sI = typeof QI !== gI && QI.navigator ? QI.navigator : TI,
            WI = II || (sI && sI.userAgent ? sI.userAgent : ""),
            wI = sI && sI.userAgentData ? sI.userAgentData : TI,
            bI = RI ? function(II, RI) {
              var sI = {};
              for (var WI in II) RI[WI] && RI[WI].length % 2 === 0 ? sI[WI] = RI[WI].concat(II[WI]) : sI[WI] = II[WI];
              return sI
            }(QR, RI) : QR,
            xI = sI && sI.userAgent == WI;
          return this.getBrowser = function() {
            var II, RI = {};
            return RI[cI] = TI, RI[qI] = TI, RR.call(RI, WI, bI.browser), RI[lI] = typeof(II = RI[qI]) === OI ? II.replace(/[^\d\.]/g, "").split(".")[0] : TI, xI && sI && sI.brave && typeof sI.brave.isBrave == eI && (RI[cI] = "Brave"), RI
          }, this.getCPU = function() {
            var II = {};
            return II[XI] = TI, RR.call(II, WI, bI.cpu), II
          }, this.getDevice = function() {
            var II = {};
            return II[JI] = TI, II[AI] = TI, II[zI] = TI, RR.call(II, WI, bI.device), xI && !II[zI] && wI && wI.mobile && (II[zI] = EI), xI && "Macintosh" == II[AI] && sI && typeof sI.standalone !== gI && sI.maxTouchPoints && sI.maxTouchPoints > 2 && (II[AI] = "iPad", II[zI] = kI), II
          }, this.iJ = function() {
            var II = {};
            return II[cI] = TI, II[qI] = TI, RR.call(II, WI, bI.engine), II
          }, this.getOS = function() {
            var II = {};
            return II[cI] = TI, II[qI] = TI, RR.call(II, WI, bI.os), xI && !II[cI] && wI && wI.platform && "Unknown" != wI.platform && (II[cI] = wI.platform.replace(/chrome os/i, NI).replace(/macos/i, aI)), II
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.iJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return WI
          }, this.setUA = function(II) {
            return WI = typeof II === OI && II.length > 500 ? IR(II, 500) : II, this
          }, this.setUA(WI), this
        };
      TR.VERSION = "1.0.41", TR.BROWSER = PI([cI, qI, lI]), TR.CPU = PI([XI]), TR.DEVICE = PI([AI, JI, zI, wI, EI, bI, kI, xI, SI]), TR.ENGINE = TR.OS = PI([cI, qI]), typeof RI !== gI ? (II.exports && (RI = II.exports = TR), RI.UAParser = TR) : sI.amdO ? (WI = function() {
        return TR
      }.call(RI, sI, RI, II)) === TI || (II.exports = WI) : typeof QI !== gI && (QI.UAParser = TR);
      var eR = typeof QI !== gI && (QI.jQuery || QI.Zepto);
      if (eR && !eR.ua) {
        var gR = new TR;
        eR.ua = gR.getResult(), eR.ua.get = function() {
          return gR.getUA()
        }, eR.ua.set = function(II) {
          gR.setUA(II);
          var RI = gR.getResult();
          for (var sI in RI) eR.ua[sI] = RI[sI]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);