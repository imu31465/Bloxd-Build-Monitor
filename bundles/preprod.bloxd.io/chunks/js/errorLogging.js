export const id = 42;
export const ids = [42];
export const modules = {
  9965: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BaseExtension: () => Ii,
      BaseInstrumentation: () => Ji,
      BaseTransport: () => Im,
      CSPInstrumentation: () => Fr,
      ConsoleInstrumentation: () => Gi,
      ConsoleTransport: () => mm,
      EVENT_CLICK: () => qJ,
      EVENT_NAVIGATION: () => hJ,
      EVENT_ROUTE_CHANGE: () => CJ,
      EVENT_SESSION_EXTEND: () => cJ,
      EVENT_SESSION_RESUME: () => yJ,
      EVENT_SESSION_START: () => KJ,
      EVENT_VIEW_CHANGED: () => ZJ,
      ErrorsInstrumentation: () => oi,
      FetchTransport: () => ym,
      InternalLoggerLevel: () => OJ,
      LogLevel: () => Zi,
      MAX_SESSION_PERSISTENCE_TIME: () => wI,
      NavigationInstrumentation: () => ar,
      Observable: () => qi,
      PerformanceInstrumentation: () => lp,
      PersistentSessionsManager: () => fJ,
      SESSION_EXPIRATION_TIME: () => mI,
      SESSION_INACTIVITY_TIME: () => EI,
      STORAGE_KEY: () => rI,
      SessionInstrumentation: () => ri,
      TransportItemType: () => Jm,
      UserActionInstrumentation: () => Cr,
      UserActionState: () => Xr,
      VERSION: () => ii,
      ViewInstrumentation: () => si,
      VolatileSessionsManager: () => sJ,
      WebVitalsInstrumentation: () => op,
      allLogLevels: () => yi,
      browserMeta: () => lr,
      buildStackFrame: () => mi,
      captureMetas: () => tm,
      createInternalLogger: () => Nm,
      createPromiseBuffer: () => Dm,
      createSession: () => zr,
      deepEqual: () => HJ,
      defaultEventDomain: () => pI,
      defaultExceptionType: () => Fi,
      defaultGlobalObjectKey: () => Am,
      defaultInternalLoggerLevel: () => RJ,
      defaultLogLevel: () => Ki,
      faro: () => DI,
      genShortID: () => XJ,
      getCurrentTimestamp: () => PJ,
      getDataFromSafariExtensions: () => ei,
      getIgnoreUrls: () => QI,
      getInternalFaroFromGlobalObject: () => kI,
      getStackFramesFromError: () => Di,
      getTransportBody: () => rm,
      getUrlFromResource: () => lI,
      getWebInstrumentations: () => Or,
      globalObject: () => uI,
      initializeFaro: () => JE,
      internalGlobalObjectKey: () => xI,
      isArray: () => AI,
      isBoolean: () => nI,
      isDomError: () => tI,
      isDomException: () => SI,
      isElement: () => dI,
      isElementDefined: () => TI,
      isEmpty: () => RI,
      isError: () => fI,
      isErrorDefined: () => oI,
      isErrorEvent: () => sI,
      isEvent: () => jI,
      isEventDefined: () => GI,
      isFunction: () => NI,
      isInstanceOf: () => qI,
      isInt: () => cI,
      isInternalFaroOnGlobalObject: () => PI,
      isMap: () => OI,
      isMapDefined: () => aI,
      isNull: () => ZI,
      isNumber: () => yI,
      isObject: () => FI,
      isPrimitive: () => WI,
      isRegExp: () => VI,
      isString: () => KI,
      isSymbol: () => CI,
      isSyntheticEvent: () => YI,
      isThenable: () => bI,
      isToString: () => HI,
      isTypeof: () => XI,
      isUndefined: () => hI,
      makeCoreConfig: () => Wm,
      noop: () => aJ,
      osMeta: () => vr,
      parseStacktrace: () => Li,
      sdkMeta: () => Br,
      setInternalFaroOnGlobalObject: () => eI,
      transportItemTypeToBodyKey: () => im,
      unknownString: () => fi,
      userActionDataAttribute: () => vp,
      userActionTimeoutDataAttribute: () => zp
    });
    const pI = "browser",
      rI = "com.grafana.faro.session",
      mI = 144e5,
      EI = 9e5,
      gI = 1e3,
      wI = EI,
      MI = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: wI
      };
    const uI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof iI.g ? iI.g : "undefined" !== typeof self ? self : void 0;
    const xI = "_faroInternal";

    function kI() {
      return uI[xI]
    }

    function eI(II) {
      II.config.isolate ? II.internalLogger.debug("Skipping registering internal Faro instance on global object") : (II.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(uI, xI, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: II
      }))
    }

    function PI() {
      return xI in uI
    }
    let DI = {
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

    function LI(II, JI, iI, pI, rI, mI, EI) {
      return JI.debug("Initializing Faro"), DI = {
          api: mI,
          config: iI,
          instrumentations: EI,
          internalLogger: JI,
          metas: pI,
          pause: rI.pause,
          transports: rI,
          unpatchedConsole: II,
          unpause: rI.unpause
        }, eI(DI),
        function(II) {
          if (II.config.preventGlobalExposure) II.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (II.internalLogger.debug(`Registering public faro reference in the global scope using "${II.config.globalObjectKey}" key`), II.config.globalObjectKey in uI) return void II.internalLogger.warn(`Skipping global registration due to key "${II.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(uI, II.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: II
            })
          }
        }(DI), DI
    }

    function XI(II, JI) {
      return typeof II === JI
    }

    function HI(II, JI) {
      return Object.prototype.toString.call(II) === `[object ${JI}]`
    }

    function qI(II, JI) {
      try {
        return II instanceof JI
      } catch (iI) {
        return !1
      }
    }
    const hI = II => XI(II, "undefined"),
      ZI = II => XI(II, "null"),
      KI = II => XI(II, "string"),
      yI = II => XI(II, "number") && !isNaN(II) || XI(II, "bigint"),
      cI = II => yI(II) && Number.isInteger(II),
      nI = II => XI(II, "boolean"),
      CI = II => XI(II, "symbol"),
      FI = II => !ZI(II) && XI(II, "object"),
      NI = II => XI(II, "function"),
      AI = II => HI(II, "Array"),
      VI = II => HI(II, "RegExp"),
      bI = II => NI(null === II || void 0 === II ? void 0 : II.then),
      WI = II => !FI(II) && !NI(II),
      GI = "undefined" !== typeof Event,
      jI = II => GI && qI(II, Event),
      oI = "undefined" !== typeof Error,
      fI = II => oI && qI(II, Error),
      sI = II => HI(II, "ErrorEvent"),
      tI = II => HI(II, "DOMError"),
      SI = II => HI(II, "DOMException"),
      TI = "undefined" !== typeof Element,
      dI = II => TI && qI(II, Element),
      aI = "undefined" !== typeof Map,
      OI = II => aI && qI(II, Map),
      YI = II => FI(II) && "nativeEvent" in II && "preventDefault" in II && "stopPropagation" in II;

    function RI(II) {
      return null == II || (AI(II) || KI(II) ? 0 === II.length : !!FI(II) && 0 === Object.keys(II).length)
    }

    function QI() {
      return DI.transports.transports.flatMap((II => II.getIgnoreUrls()))
    }

    function UI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return QI().some((JI => II && null != II.match(JI)))
    }

    function lI(II) {
      return KI(II) ? II : II instanceof URL ? II.href : !RI(II) && NI(null === II || void 0 === II ? void 0 : II.toString) ? II.toString() : void 0
    }
    const vI = "sessionStorage",
      zI = "localStorage";

    function BI(II) {
      try {
        let JI;
        JI = window[II];
        const iI = "__faro_storage_test__";
        return JI.setItem(iI, iI), JI.removeItem(iI), !0
      } catch (iI) {
        var JI;
        return null === (JI = DI.internalLogger) || void 0 === JI || JI.info(`Web storage of type ${II} is not available. Reason: ${iI}`), !1
      }
    }

    function IJ(II, JI) {
      return mJ(JI) ? window[JI].getItem(II) : null
    }

    function JJ(II, JI, iI) {
      if (mJ(iI)) try {
        window[iI].setItem(II, JI)
      } catch (pI) {}
    }

    function iJ(II, JI) {
      mJ(JI) && window[JI].removeItem(II)
    }
    const pJ = BI(zI),
      rJ = BI(vI);

    function mJ(II) {
      return II === zI ? pJ : II === vI && rJ
    }

    function EJ(II) {
      return EJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, EJ(II)
    }

    function gJ(II) {
      var JI = function(II, JI) {
        if ("object" != EJ(II) || !II) return II;
        var iI = II[Symbol.toPrimitive];
        if (void 0 !== iI) {
          var pI = iI.call(II, JI || "default");
          if ("object" != EJ(pI)) return pI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JI ? String : Number)(II)
      }(II, "string");
      return "symbol" == EJ(JI) ? JI : JI + ""
    }

    function wJ(II, JI, iI) {
      return (JI = gJ(JI)) in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function MJ(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function uJ(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? MJ(Object(iI), !0).forEach((function(JI) {
          wJ(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : MJ(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }

    function xJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DI;
      var JI, iI, pI;
      const rI = II.config.sessionTracking,
        mI = null !== (JI = null !== (iI = null === rI || void 0 === rI || null === (pI = rI.sampler) || void 0 === pI ? void 0 : pI.call(rI, {
          metas: II.metas.value
        })) && void 0 !== iI ? iI : null === rI || void 0 === rI ? void 0 : rI.samplingRate) && void 0 !== JI ? JI : 1,
        EI = "number" === typeof mI ? function(II) {
          return Math.min(1, Math.max(0, II))
        }(mI) : 0;
      if (!(EI > 0)) return !1;
      if (1 === EI) return !0;
      try {
        const II = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === II || void 0 === II ? void 0 : II.getRandomValues)) {
          const JI = new Uint32Array(1);
          return II.getRandomValues(JI), JI[0] / Math.pow(2, 32) < EI
        }
      } catch (gI) {}
      return Math.random() < EI
    }

    function kJ() {
      return Date.now()
    }

    function eJ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function PJ() {
      return (new Date).toISOString()
    }

    function DJ(II) {
      return new Date(II).toISOString()
    }
    const LJ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function XJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const JI = new Uint32Array(II),
        iI = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === iI || void 0 === iI ? void 0 : iI.getRandomValues) iI.getRandomValues(JI);
      else
        for (let rI = 0; rI < II; rI++) JI[rI] = Math.floor(4294967296 * Math.random());
      let pI = "";
      for (let rI = 0; rI < II; rI++) pI += LJ[JI[rI] % 59];
      return pI
    }

    function HJ(II, JI) {
      if (II === JI) return !0;
      if (XI(II, "number") && isNaN(II)) return XI(JI, "number") && isNaN(JI);
      const iI = AI(II),
        pI = AI(JI);
      if (iI !== pI) return !1;
      if (iI && pI) {
        const iI = II.length;
        if (iI !== JI.length) return !1;
        for (let pI = iI; 0 !== pI--;)
          if (!HJ(II[pI], JI[pI])) return !1;
        return !0
      }
      const rI = FI(II),
        mI = FI(JI);
      if (rI !== mI) return !1;
      if (II && JI && rI && mI) {
        const iI = Object.keys(II),
          pI = Object.keys(JI);
        if (iI.length !== pI.length) return !1;
        for (let II of iI)
          if (!pI.includes(II)) return !1;
        for (let rI of iI)
          if (!HJ(II[rI], JI[rI])) return !1;
        return !0
      }
      return !1
    }
    const qJ = "click",
      hJ = "navigation",
      ZJ = "view_changed",
      KJ = "session_start",
      yJ = "session_resume",
      cJ = "session_extend",
      nJ = "service_name_override",
      CJ = "route_change";

    function FJ() {
      let {
        sessionId: II,
        started: JI,
        lastActivity: iI,
        isSampled: pI = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, rI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI;
      var mI;
      const EI = kJ(),
        gI = null === (mI = rI.config) || void 0 === mI || null === (mI = mI.sessionTracking) || void 0 === mI ? void 0 : mI.generateSessionId;
      return null == II && (II = "function" === typeof gI ? gI() : XJ()), {
        sessionId: II,
        lastActivity: null !== iI && void 0 !== iI ? iI : EI,
        started: null !== JI && void 0 !== JI ? JI : EI,
        isSampled: pI
      }
    }

    function NJ(II) {
      if (null == II) return !1;
      const JI = kJ();
      return JI - II.started < 144e5 && JI - II.lastActivity < EI
    }

    function AJ(II) {
      let {
        fetchUserSession: JI,
        storeUserSession: iI,
        adoptSession: pI,
        updateInterval: rI = 0
      } = II, gI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI, wI = 0;
      return function() {
        let {
          forceSessionExtend: II = !1,
          refreshActivity: MI = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var uI, xI;
        if (!JI || !iI) return;
        const kI = kJ();
        if (!II && kI < wI && wI - kI <= rI) return;
        const eI = gI.config.sessionTracking,
          PI = null === eI || void 0 === eI ? void 0 : eI.persistent;
        if (PI && !pJ || !PI && !rJ) return;
        const DI = JI();
        if (wI = Math.min(kI + rI, (null !== (uI = null === DI || void 0 === DI ? void 0 : DI.started) && void 0 !== uI ? uI : kI) + mI, (null !== (xI = null === DI || void 0 === DI ? void 0 : DI.lastActivity) && void 0 !== xI ? xI : kI) + EI), !1 === II && NJ(DI)) {
          var LI;
          MI && iI(uJ(uJ({}, DI), {}, {
            lastActivity: kI
          }));
          const II = null === (LI = gI.metas.value.session) || void 0 === LI ? void 0 : LI.id;
          null != pI && null != DI.sessionMeta && DI.sessionId !== II && pI(DI.sessionMeta)
        } else {
          var XI, HI, qI;
          let II = bJ(FJ({
            isSampled: xJ(gI)
          }, gI), DI, gI);
          wI = kI + rI, iI(II), null === (XI = gI.api) || void 0 === XI || XI.setSession(II.sessionMeta), null === eI || void 0 === eI || null === (HI = eI.onSessionChange) || void 0 === HI || HI.call(eI, null !== (qI = null === DI || void 0 === DI ? void 0 : DI.sessionMeta) && void 0 !== qI ? qI : null, II.sessionMeta)
        }
      }
    }

    function VJ(II) {
      let JI, {
          fetchUserSession: iI,
          storeUserSession: pI,
          updateInterval: rI = 0
        } = II,
        mI = 0;
      return II => {
        const EI = kJ();
        if (II === JI && EI < mI && mI - EI <= rI) return;
        JI = II, mI = EI + rI;
        const gI = iI();
        (null === gI || void 0 === gI ? void 0 : gI.sessionId) === II && NJ(gI) && pI(uJ(uJ({}, gI), {}, {
          lastActivity: EI
        }))
      }
    }

    function bJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DI;
      var pI, rI, mI, EI, gI, wI;
      const MI = uJ(uJ({}, II), {}, {
          sessionMeta: {
            id: II.sessionId,
            attributes: GJ(uJ(uJ(uJ({}, null === (pI = iI.config.sessionTracking) || void 0 === pI || null === (pI = pI.session) || void 0 === pI ? void 0 : pI.attributes), null !== (rI = null === (mI = iI.metas.value.session) || void 0 === mI ? void 0 : mI.attributes) && void 0 !== rI ? rI : {}), {}, {
              isSampled: II.isSampled.toString()
            }))
          }
        }),
        uI = null !== (EI = null === (gI = iI.metas.value.session) || void 0 === gI ? void 0 : gI.overrides) && void 0 !== EI ? EI : null === JI || void 0 === JI || null === (wI = JI.sessionMeta) || void 0 === wI ? void 0 : wI.overrides;
      RI(uI) || (MI.sessionMeta.overrides = uI);
      const xI = null === JI || void 0 === JI ? void 0 : JI.sessionId;
      return null != xI && (MI.sessionMeta.attributes.previousSession = xI), MI
    }

    function WJ(II) {
      let {
        fetchUserSession: JI,
        storeUserSession: iI
      } = II, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI, rI = !1;
      return function(II) {
        if (rI) return;
        const mI = II.session,
          EI = JI();
        let gI = null === mI || void 0 === mI ? void 0 : mI.id;
        const wI = null === mI || void 0 === mI ? void 0 : mI.attributes,
          MI = null === mI || void 0 === mI ? void 0 : mI.overrides,
          uI = null === EI || void 0 === EI ? void 0 : EI.sessionMeta,
          xI = null === uI || void 0 === uI ? void 0 : uI.overrides,
          kI = !!MI && !HJ(MI, xI),
          eI = !!wI && !HJ(wI, null === uI || void 0 === uI ? void 0 : uI.attributes);
        if (mI && gI !== (null === EI || void 0 === EI ? void 0 : EI.sessionId) || eI || kI) {
          var PI, DI;
          const II = null != EI && gI === EI.sessionId,
            JI = bJ(II ? EI : FJ({
              sessionId: gI,
              isSampled: xJ(pI)
            }, pI), EI, pI),
            mI = null === EI || void 0 === EI || null === (PI = EI.sessionMeta) || void 0 === PI || null === (PI = PI.attributes) || void 0 === PI ? void 0 : PI.previousSession;
          II && null != mI && mI !== JI.sessionId && (JI.sessionMeta.attributes.previousSession = mI), (null === (DI = JI.sessionMeta.attributes) || void 0 === DI ? void 0 : DI.previousSession) === JI.sessionId && delete JI.sessionMeta.attributes.previousSession, iI(JI),
            function(II, JI) {
              let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var rI, mI, EI;
              if (!JI) return;
              const gI = iI.serviceName,
                wI = null !== (rI = null !== (mI = pI.serviceName) && void 0 !== mI ? mI : null === (EI = II.metas.value.app) || void 0 === EI ? void 0 : EI.name) && void 0 !== rI ? rI : "";
              gI && gI !== wI && II.api.pushEvent(nJ, {
                serviceName: gI,
                previousServiceName: wI
              })
            }(pI, kI, MI, xI), rI = !0;
          try {
            pI.api.setSession(JI.sessionMeta)
          } finally {
            rI = !1
          }
        }
      }
    }

    function GJ(II) {
      const JI = {};
      for (const iI of Object.keys(II)) {
        const pI = II[iI];
        void 0 !== pI && (JI[iI] = pI)
      }
      return JI
    }

    function jJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== II && void 0 !== II ? II : {}, function() {
        const II = new WeakSet;
        return function(JI, iI) {
          if (FI(iI) && null !== iI) {
            if (II.has(iI)) return null;
            II.add(iI)
          }
          return iI
        }
      }())
    }

    function oJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JI = {};
      for (const [iI, pI] of Object.entries(II)) JI[iI] = FI(pI) && null !== pI ? jJ(pI) : String(pI);
      return JI
    }
    var fJ = class II {
      constructor() {
        var JI = this;
        let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DI;
        this.context = iI, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = II => {
          this.adopting = !0;
          try {
            var JI;
            null === (JI = this.context.api) || void 0 === JI || JI.setSession(II)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = VJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }), this.updateUserSession = AJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: gI
        }, iI), this.init()
      }
      static removeUserSession() {
        iJ(rI, II.storageTypeLocal)
      }
      static storeUserSession(JI) {
        JJ(rI, jJ(JI), II.storageTypeLocal)
      }
      static fetchUserSession() {
        const JI = IJ(rI, II.storageTypeLocal);
        return JI ? JSON.parse(JI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const JI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            JI && this.recordActivity(JI)
          }
        })), this.context.metas.addListener(WJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    fJ.storageTypeLocal = zI;
    var sJ = class II {
      constructor() {
        var JI = this;
        let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DI;
        this.context = iI, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: II = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JI.updateUserSession({
            refreshActivity: II
          })
        }, this.recordActivity = VJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }), this.updateUserSession = AJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession,
          updateInterval: gI
        }, iI), this.init()
      }
      static removeUserSession() {
        iJ(rI, II.storageTypeSession)
      }
      static storeUserSession(JI) {
        JJ(rI, jJ(JI), II.storageTypeSession)
      }
      static fetchUserSession() {
        const JI = IJ(rI, II.storageTypeSession);
        return JI ? JSON.parse(JI) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var II;
            this.updateSession({
              refreshActivity: !1
            });
            const JI = null === (II = this.context.api) || void 0 === II || null === (II = II.getSession()) || void 0 === II ? void 0 : II.id;
            JI && this.recordActivity(JI)
          }
        })), this.context.metas.addListener(WJ({
          fetchUserSession: II.fetchUserSession,
          storeUserSession: II.storeUserSession
        }, this.context))
      }
    };
    sJ.storageTypeSession = vI;
    const tJ = new WeakMap;

    function SJ(II) {
      let JI = tJ.get(II);
      if (!JI) {
        let iI = [],
          pI = [];
        JI = {
          addSessionUpdateListener: II => {
            iI.push(II)
          },
          removeSessionUpdateListener: II => {
            iI = iI.filter((JI => JI !== II))
          },
          notifySessionUpdate: II => {
            iI.forEach((JI => JI(II)))
          },
          shouldCapture: () => pI.every((II => II())),
          addCaptureFilter: II => {
            pI.push(II)
          },
          removeCaptureFilter: II => {
            pI = pI.filter((JI => JI !== II))
          }
        }, tJ.set(II, JI)
      }
      return JI
    }
    var TJ = class {
      constructor(II, JI, iI) {
        this.metas = II, this.transports = JI, this.onActivate = iI, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = II => {
          var JI, iI, pI;
          const rI = this.pending;
          var mI, EI;
          if ("overrides" === II.type) return void(this.pending = {
            reset: null !== (mI = null === rI || void 0 === rI ? void 0 : rI.reset) && void 0 !== mI && mI,
            inheritOverrides: null === (EI = null === rI || void 0 === rI ? void 0 : rI.inheritOverrides) || void 0 === EI || EI,
            session: uJ(uJ({}, null === rI || void 0 === rI ? void 0 : rI.session), {}, {
              overrides: uJ(uJ({}, null === rI || void 0 === rI ? void 0 : rI.session.overrides), II.overrides)
            })
          });
          const gI = II.session,
            wI = RI(gI) || null != gI && "id" in gI && !gI.id,
            MI = null !== (JI = null === gI || void 0 === gI ? void 0 : gI.overrides) && void 0 !== JI ? JI : null === rI || void 0 === rI ? void 0 : rI.session.overrides;
          this.pending = {
            reset: wI || !(null === gI || void 0 === gI ? void 0 : gI.id) && null !== (iI = null === rI || void 0 === rI ? void 0 : rI.reset) && void 0 !== iI && iI,
            inheritOverrides: !(!II.overrides && void 0 !== (null === gI || void 0 === gI ? void 0 : gI.overrides)) && (null === (pI = null === rI || void 0 === rI ? void 0 : rI.inheritOverrides) || void 0 === pI || pI),
            session: {
              id: null === gI || void 0 === gI ? void 0 : gI.id,
              attributes: (null === gI || void 0 === gI ? void 0 : gI.attributes) && uJ({}, gI.attributes),
              overrides: II.overrides ? uJ(uJ({}, null === rI || void 0 === rI ? void 0 : rI.session.overrides), II.overrides) : MI && uJ({}, MI)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var II, JI;
        this.waiting = !0, SJ(this.metas).addSessionUpdateListener(this.recordUpdate), SJ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (II = (JI = this.metas).addCaptureListener) || void 0 === II || II.call(JI, this.activate), this.activate()
      }
      destroy() {
        var II, JI;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), SJ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (II = (JI = this.metas).removeCaptureListener) || void 0 === II || II.call(JI, this.activate), SJ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function dJ(II) {
      return (null === II || void 0 === II ? void 0 : II.persistent) ? fJ : sJ
    }

    function aJ() {}
    let OJ = function(II) {
      return II[II.OFF = 0] = "OFF", II[II.ERROR = 1] = "ERROR", II[II.WARN = 2] = "WARN", II[II.INFO = 3] = "INFO", II[II.VERBOSE = 4] = "VERBOSE", II
    }({});
    const YJ = {
        debug: aJ,
        error: aJ,
        info: aJ,
        prefix: "Faro",
        warn: aJ
      },
      RJ = 1;

    function QJ(II) {
      return QJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
        return typeof II
      } : function(II) {
        return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
      }, QJ(II)
    }

    function UJ(II) {
      var JI = function(II, JI) {
        if ("object" != QJ(II) || !II) return II;
        var iI = II[Symbol.toPrimitive];
        if (void 0 !== iI) {
          var pI = iI.call(II, JI || "default");
          if ("object" != QJ(pI)) return pI;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JI ? String : Number)(II)
      }(II, "string");
      return "symbol" == QJ(JI) ? JI : JI + ""
    }

    function lJ(II, JI, iI) {
      return (JI = UJ(JI)) in II ? Object.defineProperty(II, JI, {
        value: iI,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : II[JI] = iI, II
    }

    function vJ(II, JI) {
      var iI = Object.keys(II);
      if (Object.getOwnPropertySymbols) {
        var pI = Object.getOwnPropertySymbols(II);
        JI && (pI = pI.filter((function(JI) {
          return Object.getOwnPropertyDescriptor(II, JI).enumerable
        }))), iI.push.apply(iI, pI)
      }
      return iI
    }

    function zJ(II) {
      for (var JI = 1; JI < arguments.length; JI++) {
        var iI = null != arguments[JI] ? arguments[JI] : {};
        JI % 2 ? vJ(Object(iI), !0).forEach((function(JI) {
          lJ(II, JI, iI[JI])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(iI)) : vJ(Object(iI)).forEach((function(JI) {
          Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(iI, JI))
        }))
      }
      return II
    }
    const BJ = zJ({}, console);
    var Ii = class {
        constructor() {
          this.unpatchedConsole = BJ, this.internalLogger = YJ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.internalLogger.debug(`${this.name}\n`, ...JI)
        }
        logInfo() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.internalLogger.info(`${this.name}\n`, ...JI)
        }
        logWarn() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.internalLogger.warn(`${this.name}\n`, ...JI)
        }
        logError() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.internalLogger.error(`${this.name}\n`, ...JI)
        }
      },
      Ji = class extends Ii {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ii = "2.12.1";
    var ri = class extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ii, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(II) {
        var JI;
        const iI = II.session;
        if (iI && iI.id !== (null === (JI = this.notifiedSession) || void 0 === JI ? void 0 : JI.id)) {
          var pI;
          if (this.isAdoptingSession()) return void(this.notifiedSession = iI);
          if (this.notifiedSession && this.notifiedSession.id === (null === (pI = iI.attributes) || void 0 === pI ? void 0 : pI.previousSession)) return this.api.pushEvent(cJ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = iI);
          this.notifiedSession = iI, this.api.pushEvent(KJ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(II, JI, iI) {
        const pI = null === iI || void 0 === iI ? void 0 : iI.session;
        let rI, mI, EI = II.fetchUserSession();
        if (JI.persistent && JI.maxSessionPersistenceTime && EI) {
          const II = kJ();
          EI.lastActivity < II - JI.maxSessionPersistenceTime && (fJ.removeUserSession(), EI = null)
        }
        const gI = NJ(EI);
        if ((null === iI || void 0 === iI ? void 0 : iI.reset) || !gI || (null === pI || void 0 === pI ? void 0 : pI.id) && pI.id !== (null === EI || void 0 === EI ? void 0 : EI.sessionId)) {
          var wI, MI, uI, xI, kI, eI;
          mI = FJ({
            sessionId: (null === iI || void 0 === iI ? void 0 : iI.reset) ? void 0 : null !== (wI = null === pI || void 0 === pI ? void 0 : pI.id) && void 0 !== wI ? wI : null === (MI = JI.session) || void 0 === MI ? void 0 : MI.id,
            isSampled: xJ(this)
          }, this);
          const II = mI.sessionId,
            PI = iI && gI ? null === EI || void 0 === EI || null === (uI = EI.sessionMeta) || void 0 === uI ? void 0 : uI.overrides : void 0,
            DI = PI ? uJ(uJ({}, null === (xI = JI.session) || void 0 === xI ? void 0 : xI.overrides), PI) : null === (kI = JI.session) || void 0 === kI ? void 0 : kI.overrides;
          mI.sessionMeta = uJ({
            id: II,
            attributes: uJ({
              isSampled: mI.isSampled.toString()
            }, null === (eI = JI.session) || void 0 === eI ? void 0 : eI.attributes)
          }, DI ? {
            overrides: DI
          } : {}), rI = KJ
        } else {
          var PI, DI;
          const II = null === EI || void 0 === EI ? void 0 : EI.sessionId;
          mI = FJ({
            sessionId: II,
            isSampled: EI.isSampled || !1,
            started: null === EI || void 0 === EI ? void 0 : EI.started
          }, this);
          const iI = null === EI || void 0 === EI ? void 0 : EI.sessionMeta,
            pI = uJ(uJ({}, null === (PI = JI.session) || void 0 === PI ? void 0 : PI.overrides), null === iI || void 0 === iI ? void 0 : iI.overrides);
          mI.sessionMeta = uJ(uJ({}, JI.session), {}, {
            id: II,
            attributes: uJ(uJ(uJ({}, null === (DI = JI.session) || void 0 === DI ? void 0 : DI.attributes), null === iI || void 0 === iI ? void 0 : iI.attributes), {}, {
              isSampled: mI.isSampled.toString()
            }),
            overrides: pI
          }), rI = yJ
        }
        var LI;
        if (pI && (mI.sessionMeta = uJ(uJ({}, mI.sessionMeta), {}, {
            attributes: uJ(uJ(uJ({}, null === (LI = mI.sessionMeta) || void 0 === LI ? void 0 : LI.attributes), pI.attributes), {}, {
              isSampled: mI.isSampled.toString()
            })
          }), pI.overrides)) {
          const II = (null === iI || void 0 === iI ? void 0 : iI.inheritOverrides) ? uJ(uJ({}, mI.sessionMeta.overrides), pI.overrides) : pI.overrides;
          Object.keys(II).length > 0 ? mI.sessionMeta.overrides = II : delete mI.sessionMeta.overrides
        }
        return {
          initialSession: mI,
          lifecycleType: rI
        }
      }
      registerBeforeSendHook(II) {
        var JI;
        this.beforeSendHook = JI => {
          var iI, pI;
          const rI = null === (iI = JI.meta.session) || void 0 === iI ? void 0 : iI.id;
          rI && !this.transports.isPaused() && II(rI);
          const mI = null === (pI = JI.meta.session) || void 0 === pI ? void 0 : pI.attributes;
          if (mI && "true" === (null === mI || void 0 === mI ? void 0 : mI.isSampled)) {
            var EI;
            let II = JSON.parse(JSON.stringify(JI));
            const iI = null === (EI = II.meta.session) || void 0 === EI ? void 0 : EI.attributes;
            var gI;
            if (null === iI || void 0 === iI || delete iI.isSampled, 0 === Object.keys(null !== iI && void 0 !== iI ? iI : {}).length) null === (gI = II.meta.session) || void 0 === gI || delete gI.attributes;
            return II
          }
          return null
        }, null === (JI = this.transports) || void 0 === JI || JI.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var II;
        this.logDebug("init session instrumentation");
        const JI = document.prerendering;
        var iI;
        if ((null === (II = this.config.sessionTracking) || void 0 === II ? void 0 : II.enabled) && (JI || this.prerenderSession)) return null !== (iI = this.prerenderSession) && void 0 !== iI || (this.prerenderSession = new TJ(this.metas, this.transports, (II => {
          this.prerenderSession = void 0, this.initializeSession(II)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(II) {
        const JI = this.config.sessionTracking;
        if (null === JI || void 0 === JI ? void 0 : JI.enabled) {
          var iI, pI;
          const rI = dJ(JI),
            mI = new rI(this);
          this.isAdoptingSession = mI.isAdopting, this.registerBeforeSendHook(mI.recordActivity);
          const {
            initialSession: EI,
            lifecycleType: gI
          } = this.createInitialSession(rI, JI, II);
          rI.storeUserSession(EI);
          const wI = EI.sessionMeta;
          this.notifiedSession = wI, this.api.setSession(wI), this.captureListener = () => {
            this.transports.isPaused() || mI.updateSession({
              refreshActivity: !1
            })
          }, null === (iI = (pI = this.metas).addCaptureListener) || void 0 === iI || iI.call(pI, this.captureListener), gI === KJ && this.api.pushEvent(KJ, {}, void 0, {
            skipDedupe: !0
          }), gI === yJ && this.api.pushEvent(yJ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var II, JI, iI;
        (null === (II = this.prerenderSession) || void 0 === II || II.destroy(), this.captureListener) && (null === (JI = (iI = this.metas).removeCaptureListener) || void 0 === JI || JI.call(iI, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function mi(II, JI, iI, pI) {
      const rI = {
        filename: II || document.location.href,
        function: JI || "?"
      };
      return void 0 !== iI && (rI.lineno = iI), void 0 !== pI && (rI.colno = pI), rI
    }
    const Ei = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      gi = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      wi = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Mi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ui = "safari-extension",
      xi = "safari-web-extension",
      ki = /Minified React error #\d+;/i;

    function ei(II, JI) {
      const iI = null === II || void 0 === II ? void 0 : II.includes(ui),
        pI = !iI && (null === II || void 0 === II ? void 0 : II.includes("safari-web-extension"));
      return iI || pI ? [(null === II || void 0 === II ? void 0 : II.includes("@")) ? II.split("@")[0] : II, iI ? `${ui}:${JI}` : `${xi}:${JI}`] : [II, JI]
    }
    const Pi = 1024;

    function Di(II) {
      let JI = [];
      II.stacktrace ? JI = II.stacktrace.split("\n").filter(((II, JI) => JI % 2 === 0)) : II.stack && (JI = II.stack.split("\n"));
      const iI = JI.reduce(((JI, iI, pI) => {
        if (iI.length > Pi) return JI;
        let rI, mI, EI, gI, wI;
        if (rI = Ei.exec(iI)) {
          if (mI = rI[1], EI = rI[2], gI = rI[3], wI = rI[4], null === EI || void 0 === EI ? void 0 : EI.startsWith("eval")) {
            const II = gi.exec(EI);
            II && (EI = II[1], gI = II[2], wI = II[3])
          }
          EI = (null === EI || void 0 === EI ? void 0 : EI.startsWith("address at ")) ? EI.substring(11) : EI, [mI, EI] = ei(mI, EI)
        } else if (rI = wi.exec(iI)) {
          if (mI = rI[1], EI = rI[3], gI = rI[4], wI = rI[5], EI && EI.includes(" > eval")) {
            const II = Mi.exec(EI);
            II && (mI = mI || "eval", EI = II[1], gI = II[2])
          } else 0 === pI && !wI && yI(II.columnNumber) && (wI = String(II.columnNumber + 1));
          [mI, EI] = ei(mI, EI)
        }
        return (EI || mI) && JI.push(mi(EI, mI, gI ? Number(gI) : void 0, wI ? Number(wI) : void 0)), JI
      }), []);
      return ki.test(II.message) ? iI.slice(1) : iI
    }

    function Li(II) {
      return {
        frames: Di(II)
      }
    }
    const Xi = "http-request-start",
      Hi = "http-request-end";
    var qi = class II {
      constructor() {
        this.subscribers = []
      }
      subscribe(II) {
        return this.subscribers.push(II), {
          unsubscribe: () => this.unsubscribe(II)
        }
      }
      unsubscribe(II) {
        this.subscribers = this.subscribers.filter((JI => JI !== II))
      }
      notify(II) {
        this.subscribers.forEach((JI => JI(II)))
      }
      first() {
        const JI = new II,
          iI = II => {
            JI.notify(II), pI.unsubscribe()
          },
          pI = this.subscribe(iI),
          rI = JI.unsubscribe.bind(JI);
        return this.withUnsubscribeOverride(JI, rI, iI)
      }
      takeWhile(JI) {
        const iI = new II,
          pI = II => {
            JI(II) ? iI.notify(II) : iI.unsubscribe(pI)
          };
        this.subscribe(pI);
        const rI = iI.unsubscribe.bind(iI);
        return this.withUnsubscribeOverride(iI, rI, pI)
      }
      filter(JI) {
        const iI = new II,
          pI = II => {
            JI(II) && iI.notify(II)
          };
        this.subscribe(pI);
        const rI = iI.unsubscribe.bind(iI);
        return this.withUnsubscribeOverride(iI, rI, pI)
      }
      merge() {
        const JI = new II,
          iI = [];
        for (var pI = arguments.length, rI = new Array(pI), mI = 0; mI < pI; mI++) rI[mI] = arguments[mI];
        rI.forEach((II => {
          const pI = II.subscribe((II => {
            JI.notify(II)
          }));
          iI.push(pI)
        }));
        const EI = JI.unsubscribeAll.bind(JI);
        return JI.unsubscribe = () => {
          iI.forEach((II => II.unsubscribe())), EI()
        }, JI
      }
      withUnsubscribeOverride(II, JI, iI) {
        return II.unsubscribe = II => {
          JI(II), this.unsubscribe(iI)
        }, II
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Zi = function(II) {
      return II.TRACE = "trace", II.DEBUG = "debug", II.INFO = "info", II.LOG = "log", II.WARN = "warn", II.ERROR = "error", II
    }({});
    const Ki = "log",
      yi = ["trace", "debug", "info", "log", "warn", "error"];
    let ci, ni = !1;
    const Ci = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Fi = "Error",
      Ni = II => II.map((II => FI(II) ? jJ(II) : String(II))).join(" ");

    function Ai(II) {
      let JI, iI, pI, rI, mI = [];
      if (sI(II) && II.error) JI = II.error.message, iI = II.error.name, mI = Di(II.error);
      else if ((pI = tI(II)) || SI(II)) {
        const {
          name: rI,
          message: mI
        } = II;
        iI = null !== rI && void 0 !== rI ? rI : pI ? "DOMError" : "DOMException", JI = mI ? `${iI}: ${mI}` : iI
      } else fI(II) ? (iI = II.name, JI = II.message, mI = Di(II)) : (FI(II) || (rI = jI(II))) && (iI = rI ? II.constructor.name : void 0, JI = `Non-Error exception captured with keys: ${Object.keys(II)}`);
      return [JI, iI, mI]
    }

    function Vi(II) {
      const [JI, iI, pI, rI, mI] = II;
      let EI, gI, wI = [];
      const MI = KI(JI),
        uI = mi(iI, "?", pI, rI);
      return mI || !MI ? ([EI, gI, wI] = Ai(null !== mI && void 0 !== mI ? mI : JI), 0 === wI.length && (wI = [uI])) : MI && ([EI, gI] = function(II) {
        var JI, iI;
        const pI = II.match(Ci),
          rI = null !== (JI = null === pI || void 0 === pI ? void 0 : pI[1]) && void 0 !== JI ? JI : Fi;
        return [null !== (iI = null === pI || void 0 === pI ? void 0 : pI[2]) && void 0 !== iI ? iI : II, rI]
      }(JI), wI = [uI]), {
        value: EI,
        type: gI,
        stackFrames: wI
      }
    }

    function bi(II, JI) {
      return fI(II[0]) ? Vi(II) : {
        value: JI(II)
      }
    }
    const Wi = II => II.map((II => {
      try {
        return String(II)
      } catch (JI) {
        return ""
      }
    })).join(" ");
    var Gi = class II extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ii, this.errorSerializer = Wi
      }
      initialize() {
        var JI, iI;
        const pI = this.config.consoleInstrumentation,
          rI = (null === pI || void 0 === pI ? void 0 : pI.serializeErrors) || !!(null === pI || void 0 === pI ? void 0 : pI.errorSerializer);
        this.errorSerializer = rI ? null !== (JI = null === pI || void 0 === pI ? void 0 : pI.errorSerializer) && void 0 !== JI ? JI : Ni : Wi;
        const mI = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.disabledLevels) && void 0 !== iI ? iI : II.defaultDisabledLevels,
          EI = function(II) {
            if (ci || (ci = new qi), !ni) {
              const JI = null !== II && void 0 !== II ? II : BJ;
              yi.forEach((II => {
                console[II] = function() {
                  for (var iI, pI = arguments.length, rI = new Array(pI), mI = 0; mI < pI; mI++) rI[mI] = arguments[mI];
                  ci.notify({
                    type: "console",
                    level: II,
                    args: rI
                  }), null === (iI = JI[II]) || void 0 === iI || iI.apply(console, rI)
                }
              })), ni = !0
            }
            return ci
          }(this.unpatchedConsole);
        this.subscription = EI.subscribe((JI => {
          let {
            level: iI,
            args: rI
          } = JI;
          if (!mI.includes(iI)) try {
            if (iI !== Zi.ERROR || (null === pI || void 0 === pI ? void 0 : pI.consoleErrorAsLog))
              if (iI === Zi.ERROR && (null === pI || void 0 === pI ? void 0 : pI.consoleErrorAsLog)) {
                const {
                  value: JI,
                  type: pI,
                  stackFrames: mI
                } = bi(rI, this.errorSerializer);
                this.api.pushLog(JI ? [II.consoleErrorPrefix + JI] : rI, {
                  level: iI,
                  context: {
                    value: null !== JI && void 0 !== JI ? JI : "",
                    type: null !== pI && void 0 !== pI ? pI : "",
                    stackFrames: (null === mI || void 0 === mI ? void 0 : mI.length) ? Ni(mI) : ""
                  }
                })
              } else this.api.pushLog(rI, {
                level: iI
              });
            else {
              const {
                value: JI,
                type: iI,
                stackFrames: pI
              } = bi(rI, this.errorSerializer);
              if (JI && !iI && !pI) return void this.api.pushError(new Error(II.consoleErrorPrefix + JI));
              this.api.pushError(new Error(II.consoleErrorPrefix + JI), {
                type: iI,
                stackFrames: pI
              })
            }
          } catch (EI) {
            this.logError(EI)
          }
        }))
      }
      destroy() {
        var II;
        null === (II = this.subscription) || void 0 === II || II.unsubscribe(), this.subscription = void 0
      }
    };
    Gi.defaultDisabledLevels = [Zi.DEBUG, Zi.TRACE, Zi.LOG], Gi.consoleErrorPrefix = "console.error: ";
    const ji = [];
    var oi = class extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ii
      }
      initialize() {
        this.logDebug("Initializing"),
          function(II) {
            const JI = window.onerror;
            window.onerror = function() {
              for (var iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
              try {
                const {
                  value: JI,
                  type: iI,
                  stackFrames: rI
                } = Vi(pI), mI = pI[4];
                if (JI) {
                  const pI = {
                    type: iI,
                    stackFrames: rI
                  };
                  null != mI && (pI.originalError = mI), II.pushError(new Error(JI), pI)
                }
              } finally {
                null === JI || void 0 === JI || JI.apply(window, pI)
              }
            }
          }(this.api),
          function(II) {
            const JI = JI => {
              var iI;
              let pI, rI, mI = JI;
              if (mI.reason) mI = JI.reason;
              else if (null === (iI = JI.detail) || void 0 === iI ? void 0 : iI.reason) {
                var EI;
                mI = null === (EI = JI.detail) || void 0 === EI ? void 0 : EI.reason
              }
              let gI = [];
              WI(mI) ? (pI = `Non-Error promise rejection captured with value: ${String(mI)}`, rI = "UnhandledRejection") : [pI, rI, gI] = Ai(mI), pI && II.pushError(new Error(pI), {
                type: rI,
                stackFrames: gI
              })
            };
            window.addEventListener("unhandledrejection", JI), ji.push(JI)
          }(this.api)
      }
    };
    const fi = "unknown";
    var si = class extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ii, this.waitingForActivation = !1, this.sendViewChangedEvent = II => {
          var JI;
          if (this.waitingForActivation || document.prerendering) return;
          const iI = II.view;
          if (iI && iI.name !== (null === (JI = this.notifiedView) || void 0 === JI ? void 0 : JI.name)) {
            var pI, rI, mI;
            const II = null !== (pI = null === (rI = this.notifiedView) || void 0 === rI ? void 0 : rI.name) && void 0 !== pI ? pI : fi;
            this.notifiedView = iI, this.api.pushEvent(ZJ, {
              fromView: II,
              toView: null !== (mI = iI.name) && void 0 !== mI ? mI : fi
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
    class ti {
      t;
      o = 0;
      i = [];
      l(II) {
        if (II.hadRecentInput) return;
        const JI = this.i[0],
          iI = this.i.at(-1);
        this.o && JI && iI && II.startTime - iI.startTime < 1e3 && II.startTime - JI.startTime < 5e3 ? (this.o += II.value, this.i.push(II)) : (this.o = II.value, this.i = [II]), this.t?.(II)
      }
    }
    const Si = () => {
        const II = performance.getEntriesByType("navigation")[0];
        if (II && II.responseStart > 0 && II.responseStart < performance.now()) return II
      },
      Ti = II => {
        if ("loading" === document.readyState) return "loading";
        const JI = Si();
        if (JI) {
          if (II < JI.domInteractive) return "loading";
          if (0 === JI.domContentLoadedEventStart || II < JI.domContentLoadedEventStart) return "dom-interactive";
          if (0 === JI.domComplete || II < JI.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      di = II => {
        const JI = II.nodeName;
        return 1 === II.nodeType ? JI.toLowerCase() : JI.toUpperCase().replace(/^#/, "")
      },
      ai = II => {
        let JI = "";
        try {
          for (; 9 !== II?.nodeType;) {
            const iI = II,
              pI = iI.id ? "#" + iI.id : [di(iI), ...Array.from(iI.classList ?? []).sort()].join(".");
            if (JI.length + pI.length > 99) return JI || pI;
            if (JI = JI ? pI + ">" + JI : pI, iI.id) break;
            II = iI.parentNode
          }
        } catch {}
        return JI
      },
      Oi = new WeakMap;

    function Yi(II, JI) {
      let iI = Oi.get(JI);
      return iI || (iI = new WeakMap, Oi.set(JI, iI)), iI.get(II) || iI.set(II, new JI), iI.get(II)
    }
    let Ri = -1;
    const Qi = () => Ri,
      Ui = II => {
        addEventListener("pageshow", (JI => {
          JI.persisted && (Ri = JI.timeStamp, II(JI))
        }), !0)
      },
      li = (II, JI, iI, pI) => {
        let rI, mI;
        return EI => {
          JI.value >= 0 && (EI || pI) && (mI = JI.value - (rI ?? 0), (mI || void 0 === rI) && (rI = JI.value, JI.delta = mI, JI.rating = ((II, JI) => II > JI[1] ? "poor" : II > JI[0] ? "needs-improvement" : "good")(JI.value, iI), II(JI)))
        }
      },
      vi = II => {
        requestAnimationFrame((() => requestAnimationFrame((() => II()))))
      },
      zi = () => Si()?.activationStart ?? 0;
    let Bi = -1;
    const Ip = new Set,
      Jp = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      ip = II => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === II.type)
            for (const II of Ip) II();
          isFinite(Bi) || (Bi = "visibilitychange" === II.type ? II.timeStamp : 0, removeEventListener("prerenderingchange", ip, !0))
        }
      },
      pp = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Bi = 1 / 0), Bi < 0) {
          const II = zi(),
            JI = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((JI => "hidden" === JI.name && JI.startTime >= II))?.startTime;
          Bi = JI ?? Jp(), addEventListener("visibilitychange", ip, !0), addEventListener("prerenderingchange", ip, !0), Ui((() => {
            setTimeout((() => {
              Bi = Jp()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Bi
          },
          onHidden(II) {
            Ip.add(II)
          }
        }
      },
      rp = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          iI = arguments.length > 2 ? arguments[2] : void 0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rI = arguments.length > 4 ? arguments[4] : void 0,
          mI = arguments.length > 5 ? arguments[5] : void 0,
          EI = arguments.length > 6 ? arguments[6] : void 0;
        const gI = Si(),
          wI = gI?.navigationId || 0;
        let MI = "navigate";
        return iI ? MI = iI : Qi() >= 0 ? MI = "back-forward-cache" : gI && (document.prerendering || zi() > 0 ? MI = "prerender" : document.wasDiscarded ? MI = "restore" : gI.type && (MI = gI.type.replace(/_/g, "-"))), {
          name: II,
          value: JI,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: MI,
          navigationId: pI || wI,
          navigationInteractionId: rI,
          navigationURL: mI || gI?.name,
          navigationStartTime: EI || 0
        }
      },
      mp = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const pI = II.filter((II => PerformanceObserver.supportedEntryTypes.includes(II)));
          if (pI.length > 0) {
            const II = new PerformanceObserver((II => {
              queueMicrotask((() => {
                const iI = II.getEntries();
                pI.length > 1 && iI.sort(((II, JI) => II.startTime + II.duration - (JI.startTime + JI.duration))), JI(iI)
              }))
            }));
            for (const JI of pI) II.observe({
              type: JI,
              buffered: !0,
              ...iI
            });
            return II
          }
        } catch {}
      },
      Ep = II => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && II && II.reportSoftNavs,
      gp = (II, JI) => {
        if (II.set(JI.navigationId, JI), II.size > 2) {
          const JI = II.keys().next().value;
          void 0 !== JI && II.delete(JI)
        }
      },
      wp = II => {
        let JI = !1;
        return () => {
          JI || (II(), JI = !0)
        }
      };
    class Mp {
      u
    }
    const xp = II => {
        document.prerendering ? addEventListener("prerenderingchange", II, !0) : II()
      },
      kp = [1800, 3e3],
      ep = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = Ep(JI);
        xp((() => {
          const pI = Yi(JI, Mp),
            rI = pp();
          let mI, EI = rp("FCP");
          const gI = mp(["paint"], (II => {
            for (const JI of II) "first-contentful-paint" === JI.name && (gI.disconnect(), JI.startTime < rI.firstHiddenTime && (EI.value = Math.max(JI.startTime - zi(), 0), EI.entries.push(JI), EI.navigationId = JI.navigationId || EI.navigationId, mI(!0)))
          }));
          gI && (mI = li(II, EI, kp, JI.reportAllChanges), Ui((iI => {
            EI = rp("FCP", -1, "back-forward-cache", EI.navigationId, EI.navigationInteractionId, EI.navigationURL, Qi()), mI = li(II, EI, kp, JI.reportAllChanges), vi((() => {
              EI.value = performance.now() - iI.timeStamp, mI(!0)
            }))
          }))), iI && mp(["soft-navigation"], (iI => {
            iI.forEach((iI => {
              pI.u && iI.navigationId && gp(pI.u, iI);
              const rI = Math.max((iI.presentationTime || iI.paintTime || 0) - iI.startTime, 0);
              EI = rp("FCP", rI, "soft-navigation", iI.navigationId, iI.interactionId, iI.name, iI.startTime), mI = li(II, EI, kp, JI.reportAllChanges), mI(!0)
            }))
          }), JI)
        }))
      },
      Pp = [.1, .25],
      Dp = II => II.find((II => 1 === II.node?.nodeType)) || II[0];
    let Lp = 0,
      Xp = 1 / 0,
      Hp = 0;
    const qp = II => {
      for (const JI of II) JI.interactionId && (Xp = Math.min(Xp, JI.interactionId), Hp = Math.max(Hp, JI.interactionId), Lp = Hp ? (Hp - Xp) / 7 + 1 : 0)
    };
    let hp;
    const Zp = () => hp ? Lp : performance.interactionCount ?? 0;
    class Kp {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Zp() - this.h
      }
      D() {
        this.h = Zp(), this.v.length = 0, this.p.clear()
      }
      S(II) {
        const JI = this.T(),
          iI = Math.min(this.v.length - 1, Math.floor(JI / 50));
        return !JI || -1 !== iI || "soft-navigation" !== II && "back-forward-cache" !== II ? this.v[iI] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(II) {
        if (this.m?.(II), !II.interactionId) return;
        const JI = this.v.at(-1);
        let iI = this.p.get(II.interactionId);
        if (iI || this.v.length < 10 || II.duration > JI.k) {
          if (iI ? II.duration > iI.k ? (iI.entries = [II], iI.k = II.duration) : II.duration === iI.k && II.startTime === iI.entries[0].startTime && iI.entries.push(II) : (iI = {
              id: II.interactionId,
              entries: [II],
              k: II.duration
            }, this.p.set(iI.id, iI), this.v.push(iI)), this.v.sort(((II, JI) => JI.k - II.k)), this.v.length > 10) {
            const II = this.v.splice(10);
            for (const JI of II) this.p.delete(JI.id)
          }
          this.M?.(iI)
        }
      }
    }
    const yp = II => {
        const JI = "requestIdleCallback" in globalThis ? 1e3 : 0,
          iI = globalThis.requestIdleCallback || setTimeout,
          pI = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) II();
        else {
          const rI = wp(II);
          let mI = -1;
          const EI = () => {
            pI(mI), rI()
          };
          addEventListener("visibilitychange", EI, {
            once: !0,
            capture: !0
          }), mI = iI((() => {
            removeEventListener("visibilitychange", EI, {
              capture: !0
            }), rI()
          }), {
            timeout: JI
          })
        }
      },
      cp = [200, 500],
      np = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = Yi(JI = Object.assign({}, JI), Kp);
        let pI = [],
          rI = [],
          mI = 0;
        const EI = new WeakMap,
          gI = new WeakMap;
        let wI = !1;
        const MI = () => {
            wI || (wI = !0, yp(uI))
          },
          uI = () => {
            const II = new Set(iI.v.map((II => EI.get(II.entries[0])))),
              JI = rI.length - 10;
            rI = rI.filter(((iI, pI) => pI >= JI || II.has(iI)));
            const gI = new Set;
            for (const iI of rI) {
              const II = xI(iI.startTime, iI.processingEnd);
              for (const JI of II) gI.add(JI)
            }
            const MI = pI.length - 10;
            pI = pI.filter(((II, JI) => gI.has(II) || JI >= MI && II.startTime > mI)), wI = !1
          };
        iI.m = II => {
          const iI = II.startTime + II.duration;
          let pI;
          mI = Math.max(mI, II.processingEnd);
          for (let mI = rI.length - 1; mI >= 0; mI--) {
            const EI = rI[mI];
            if (Math.abs(iI - EI.renderTime) <= 8) {
              pI = EI, pI.startTime = Math.min(II.startTime, pI.startTime), pI.processingStart = Math.min(II.processingStart, pI.processingStart), pI.processingEnd = Math.max(II.processingEnd, pI.processingEnd), JI.includeProcessedEventEntries && pI.entries.push(II);
              break
            }
          }
          pI || (pI = {
            startTime: II.startTime,
            processingStart: II.processingStart,
            processingEnd: II.processingEnd,
            renderTime: iI,
            entries: JI.includeProcessedEventEntries ? [II] : []
          }, rI.push(pI)), II.interactionId && EI.set(II, pI), MI()
        }, iI.M = II => {
          if (!gI.get(II)) {
            const iI = II.entries.find((II => II.target))?.target;
            if (iI) {
              const pI = JI.generateTarget?.(iI) ?? ai(iI);
              gI.set(II, pI)
            } else {
              const JI = II.entries.find((II => II.targetSelector))?.targetSelector;
              JI && gI.set(II, JI)
            }
          }
        };
        const xI = (II, JI) => {
          const iI = [];
          for (const rI of pI)
            if (!(rI.startTime + rI.duration < II)) {
              if (rI.startTime > JI) break;
              iI.push(rI)
            } return iI
        };
        mp(["long-animation-frame"], (II => {
            pI = pI.concat(II), MI()
          }), JI),
          function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const iI = pp();
            xp((() => {
              "interactionCount" in performance || hp || (hp = mp(["event"], qp, {
                durationThreshold: 0
              }));
              let pI, rI = rp("INP");
              const mI = Yi(JI, Kp),
                EI = (iI, EI, gI, wI, MI) => {
                  mI.D(), rI = rp("INP", -1, iI, EI, gI, wI, MI), pI = li(II, rI, cp, JI.reportAllChanges)
                },
                gI = () => {
                  const II = mI.S(rI.navigationType);
                  II && II.k !== rI.value && (rI.value = II.k, rI.entries = II.entries, pI())
                },
                wI = II => {
                  gI(), pI(!0), EI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                },
                MI = function(II) {
                  let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  yp((() => {
                    for (const JI of II) "soft-navigation" !== JI.entryType ? mI.l(JI) : wI(JI);
                    gI(), JI && pI(!0)
                  }))
                },
                uI = ["event", "first-input"];
              Ep(JI) && uI.push("soft-navigation");
              const xI = mp(uI, MI, {
                ...JI,
                durationThreshold: JI.durationThreshold ?? 40
              });
              pI = li(II, rI, cp, JI.reportAllChanges), xI && (iI.onHidden((() => {
                MI(xI.takeRecords(), !0)
              })), Ui((() => {
                EI("back-forward-cache", rI.navigationId, rI.navigationInteractionId, rI.navigationURL, Qi())
              })))
            }))
          }((JI => {
            II((II => {
              if (0 === II.entries.length) {
                const JI = II.navigationStartTime || 0,
                  iI = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: II.value,
                    loadState: Ti(JI)
                  };
                return Object.assign(II, {
                  attribution: iI
                })
              }
              const JI = II.entries[0],
                pI = EI.get(JI),
                rI = Math.max(pI.processingStart, JI.startTime),
                mI = Math.max(JI.startTime + JI.duration, rI),
                wI = Math.min(pI.processingEnd, mI),
                MI = pI.entries.sort(((II, JI) => II.processingStart - JI.processingStart)),
                uI = xI(JI.startTime, wI),
                kI = iI.p.get(JI.interactionId),
                eI = {
                  interactionTarget: gI.get(kI),
                  interactionType: JI.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: JI.startTime,
                  nextPaintTime: mI,
                  processedEventEntries: MI,
                  longAnimationFrameEntries: uI,
                  inputDelay: rI - JI.startTime,
                  processingDuration: wI - rI,
                  presentationDelay: mI - wI,
                  loadState: Ti(JI.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (II => {
                const JI = II.interactionTime,
                  iI = II.nextPaintTime;
                if (!II.longAnimationFrameEntries?.length || !JI || !iI) return;
                const pI = II.inputDelay,
                  rI = II.processingDuration;
                let mI, EI, gI = 0,
                  wI = 0,
                  MI = 0,
                  uI = 0;
                for (const eI of II.longAnimationFrameEntries) {
                  wI = wI + eI.startTime + eI.duration - eI.styleAndLayoutStart;
                  for (const II of eI.scripts) {
                    const iI = II.startTime + II.duration;
                    if (iI < JI) continue;
                    const MI = iI - Math.max(JI, II.startTime),
                      xI = II.duration ? MI / II.duration * II.forcedStyleAndLayoutDuration : 0;
                    gI += MI - xI, wI += xI, MI > uI && (EI = II.startTime < JI + pI ? "input-delay" : II.startTime >= JI + pI + rI ? "presentation-delay" : "processing-duration", mI = II, uI = MI)
                  }
                }
                const xI = II.longAnimationFrameEntries.at(-1),
                  kI = xI ? xI.startTime + xI.duration : 0;
                kI >= JI + pI + rI && (MI = iI - kI), mI && EI && (II.longestScript = {
                  entry: mI,
                  subpart: EI,
                  intersectingDuration: uI
                }), II.totalScriptDuration = gI, II.totalStyleAndLayoutDuration = wI, II.totalPaintDuration = MI, II.totalUnattributedDuration = iI - JI - gI - wI - MI
              })(eI), Object.assign(II, {
                attribution: eI
              })
            })(JI))
          }), JI)
      };
    class Cp {
      m;
      u;
      l(II) {
        this.m?.(II)
      }
    }
    const Fp = [2500, 4e3];
    let Np = 50;
    const Ap = [];
    mp(["resource"], (II => {
      for (const JI of II) Ap.push(JI), Ap.length > Np && Ap.shift()
    }));
    const Vp = [800, 1800],
      bp = II => {
        document.prerendering ? xp((() => bp(II))) : "complete" !== document.readyState ? addEventListener("load", (() => bp(II)), !0) : setTimeout(II)
      },
      Wp = "load_state",
      Gp = "time_to_first_byte";
    var jp = class {
        constructor(II, JI) {
          this.corePushMeasurement = II, this.webVitalConfig = JI
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var II;
          ! function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const iI = Yi(JI = Object.assign({}, JI), ti),
              pI = new WeakMap;
            iI.t = II => {
                if (II?.sources?.length) {
                  const iI = Dp(II.sources),
                    rI = iI?.node;
                  if (rI) {
                    const II = JI.generateTarget?.(rI) ?? ai(rI);
                    pI.set(iI, II)
                  }
                }
              },
              function(II) {
                let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const iI = pp();
                ep(wp((() => {
                  let pI, rI = rp("CLS", 0);
                  const mI = Yi(JI, ti),
                    EI = (iI, EI, gI, wI, MI) => {
                      rI = rp("CLS", 0, iI, EI, gI, wI, MI), mI.o = 0, pI = li(II, rI, Pp, JI.reportAllChanges)
                    },
                    gI = function() {
                      let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      mI.o > rI.value && (rI.value = mI.o, rI.entries = mI.i), pI(II)
                    },
                    wI = II => {
                      gI(!0), EI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime)
                    },
                    MI = II => {
                      for (const JI of II) "soft-navigation" !== JI.entryType ? mI.l(JI) : wI(JI);
                      gI()
                    },
                    uI = ["layout-shift"];
                  Ep(JI) && uI.push("soft-navigation");
                  const xI = mp(uI, MI);
                  xI && (pI = li(II, rI, Pp, JI.reportAllChanges), iI.onHidden((() => {
                    MI(xI.takeRecords()), pI(!0)
                  })), Ui((() => {
                    EI("back-forward-cache", rI.navigationId, rI.navigationInteractionId, rI.navigationURL, Qi()), vi(pI)
                  })), setTimeout(pI))
                })))
              }((JI => {
                II((II => {
                  let JI = {};
                  if (II.entries.length) {
                    const iI = II.entries.reduce(((II, JI) => II.value > JI.value ? II : JI));
                    if (iI?.sources?.length) {
                      const II = Dp(iI.sources);
                      II && (JI = {
                        largestShiftTarget: pI.get(II),
                        largestShiftTime: iI.startTime,
                        largestShiftValue: iI.value,
                        largestShiftSource: II,
                        largestShiftEntry: iI,
                        loadState: Ti(iI.startTime)
                      })
                    }
                  }
                  return Object.assign(II, {
                    attribution: JI
                  })
                })(JI))
              }), JI)
          }((II => {
            const {
              loadState: JI,
              largestShiftValue: iI,
              largestShiftTime: pI,
              largestShiftTarget: rI
            } = II.attribution, mI = this.buildInitialValues(II);
            this.addIfPresent(mI, "largest_shift_value", iI), this.addIfPresent(mI, "largest_shift_time", pI);
            const EI = this.buildInitialContext(II);
            this.addIfPresent(EI, Wp, JI), this.addIfPresent(EI, "largest_shift_target", rI), this.pushMeasurement(mI, EI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureFCP() {
          var II;
          ! function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const iI = Yi(JI = Object.assign({}, JI), Mp);
            Ep(JI) && (iI.u = new Map), ep((JI => {
              II((II => {
                let JI = {
                  timeToFirstByte: 0,
                  firstByteToFCP: II.value,
                  loadState: Ti(Qi())
                };
                if ("soft-navigation" !== II.navigationType) {
                  if (II.entries.length) {
                    const iI = Si(),
                      pI = II.entries.at(-1);
                    if (iI) {
                      const rI = iI.responseStart,
                        mI = iI.activationStart || 0,
                        EI = Math.max(0, rI - mI);
                      JI = {
                        timeToFirstByte: EI,
                        firstByteToFCP: II.value - EI,
                        loadState: Ti(II.entries[0].startTime),
                        navigationEntry: iI,
                        fcpEntry: pI
                      }
                    }
                  }
                } else {
                  const pI = iI.u?.get(II.navigationId);
                  pI && (JI = {
                    timeToFirstByte: 0,
                    firstByteToFCP: II.value,
                    loadState: "complete",
                    navigationEntry: pI
                  })
                }
                return Object.assign(II, {
                  attribution: JI
                })
              })(JI))
            }), JI)
          }((II => {
            const {
              firstByteToFCP: JI,
              timeToFirstByte: iI,
              loadState: pI
            } = II.attribution, rI = this.buildInitialValues(II);
            this.addIfPresent(rI, "first_byte_to_fcp", JI), this.addIfPresent(rI, Gp, iI);
            const mI = this.buildInitialContext(II);
            this.addIfPresent(mI, Wp, pI), this.pushMeasurement(rI, mI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureINP() {
          var II;
          np((II => {
            var JI;
            const {
              interactionTime: iI,
              presentationDelay: pI,
              inputDelay: rI,
              processingDuration: mI,
              nextPaintTime: EI,
              loadState: gI,
              interactionTarget: wI,
              interactionType: MI,
              totalScriptDuration: uI,
              totalStyleAndLayoutDuration: xI,
              totalPaintDuration: kI,
              totalUnattributedDuration: eI,
              longestScript: PI
            } = II.attribution, DI = this.buildInitialValues(II);
            this.addIfPresent(DI, "interaction_time", iI), this.addIfPresent(DI, "presentation_delay", pI), this.addIfPresent(DI, "input_delay", rI), this.addIfPresent(DI, "processing_duration", mI), this.addIfPresent(DI, "next_paint_time", EI), this.addNumberIfDefined(DI, "total_script_duration", uI), this.addNumberIfDefined(DI, "total_style_and_layout_duration", xI), this.addNumberIfDefined(DI, "total_paint_duration", kI), this.addNumberIfDefined(DI, "total_unattributed_duration", eI), this.addNumberIfDefined(DI, "longest_script_intersecting_duration", null === PI || void 0 === PI ? void 0 : PI.intersectingDuration);
            const LI = this.buildInitialContext(II);
            this.addIfPresent(LI, Wp, gI), this.addIfPresent(LI, "interaction_target", wI), this.addIfPresent(LI, "interaction_type", MI), this.addIfPresent(LI, "longest_script_subpart", null === PI || void 0 === PI ? void 0 : PI.subpart), this.addIfPresent(LI, "longest_script_invoker_type", null === PI || void 0 === PI ? void 0 : PI.entry.invokerType), (null === (JI = this.webVitalConfig) || void 0 === JI ? void 0 : JI.trackAttributionSources) && (this.addIfPresent(LI, "longest_script_invoker", null === PI || void 0 === PI ? void 0 : PI.entry.invoker), this.addIfPresent(LI, "longest_script_source_url", null === PI || void 0 === PI ? void 0 : PI.entry.sourceURL), this.addIfPresent(LI, "longest_script_source_function_name", null === PI || void 0 === PI ? void 0 : PI.entry.sourceFunctionName), this.addIfPresent(LI, "longest_script_source_char_position", void 0 !== (null === PI || void 0 === PI ? void 0 : PI.entry.sourceCharPosition) ? String(PI.entry.sourceCharPosition) : void 0)), this.pushMeasurement(DI, LI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureLCP() {
          var II;
          ! function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (JI = Object.assign({}, JI)).resourceBufferSize && (Np = JI.resourceBufferSize);
            const iI = Yi(JI, Cp),
              pI = new WeakMap;
            Ep(JI) && (iI.u = new Map), iI.m = II => {
                const iI = II.element;
                if (iI) {
                  const rI = JI.generateTarget?.(iI) ?? ai(iI);
                  pI.set(II, rI)
                } else II.id && pI.set(II, `#${II.id}`)
              },
              function(II) {
                let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  iI = !1;
                const pI = Ep(JI);
                xp((() => {
                  let rI, mI = pp(),
                    EI = rp("LCP");
                  const gI = Yi(JI, Cp),
                    wI = (pI, gI, wI, MI, uI) => {
                      EI = rp("LCP", -1, pI, gI, wI, MI, uI), rI = li(II, EI, Fp, JI.reportAllChanges), iI = !1, "soft-navigation" === pI && (mI = pp(!0))
                    },
                    MI = II => {
                      gI.u && II.navigationId && gp(gI.u, II), iI || rI(!0), wI("soft-navigation", II.navigationId, II.interactionId, II.name, II.startTime);
                      const JI = II.getLargestInteractionContentfulPaint?.();
                      JI && uI([JI])
                    },
                    uI = II => {
                      JI.reportAllChanges || pI || (II = II.slice(-1));
                      for (const JI of II) {
                        if (!JI) continue;
                        if ("soft-navigation" === JI.entryType) {
                          MI(JI);
                          continue
                        }
                        let II = 0,
                          iI = [],
                          pI = JI.startTime;
                        if ("largest-contentful-paint" === JI.entryType) II = Math.max(JI.startTime - zi(), 0), gI.l(JI), iI = [JI];
                        else if ("interaction-contentful-paint" === JI.entryType) {
                          const rI = JI;
                          if (!EI.navigationId) continue;
                          if ("interactionId" in rI && rI.interactionId != EI.navigationInteractionId) continue;
                          pI = rI.largestContentfulPaint?.renderTime || 0, II = Math.max(pI - JI.startTime, 0), rI.largestContentfulPaint && (gI.l(rI.largestContentfulPaint), iI = [rI.largestContentfulPaint])
                        }
                        pI < mI.firstHiddenTime && (EI.value = II, EI.entries = iI, rI())
                      }
                    },
                    xI = ["largest-contentful-paint"];
                  pI && xI.push("interaction-contentful-paint", "soft-navigation");
                  const kI = mp(xI, uI);
                  if (kI) {
                    rI = li(II, EI, Fp, JI.reportAllChanges);
                    const mI = ["keydown", "click", "visibilitychange"],
                      gI = II => {
                        if (II.isTrusted && !iI) {
                          const II = EI.id;
                          yp((() => {
                            if (!iI) {
                              if (!pI) {
                                kI.disconnect();
                                for (const II of mI) removeEventListener(II, gI, {
                                  capture: !0
                                })
                              }
                              II === EI.id && (iI = !0, rI(!0))
                            }
                          }))
                        }
                      };
                    for (const II of mI) addEventListener(II, gI, {
                      capture: !0
                    });
                    Ui((pI => {
                      wI("back-forward-cache", EI.navigationId, EI.navigationInteractionId, EI.navigationURL, Qi()), rI = li(II, EI, Fp, JI.reportAllChanges), vi((() => {
                        EI.value = performance.now() - pI.timeStamp, iI = !0, rI(!0)
                      }))
                    }))
                  }
                }))
              }((JI => {
                II((II => {
                  let JI = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: II.value
                  };
                  if (II.entries.length) {
                    const rI = II.entries.at(-1),
                      mI = II => II.name === rI.url && (II.requestStart || II.startTime) <= rI.startTime,
                      EI = rI.url && (Ap.findLast(mI) || performance.getEntriesByType("resource").findLast(mI));
                    let gI;
                    JI.target = pI.get(rI), JI.lcpEntry = rI, rI.url && (JI.url = rI.url), EI && (JI.lcpResourceEntry = EI);
                    let wI = 0,
                      MI = 0;
                    if ("soft-navigation" !== II.navigationType ? (gI = Si(), wI = gI?.activationStart ?? 0, MI = gI?.responseStart ?? 0) : (wI = II.navigationStartTime || 0, gI = iI.u?.get(II.navigationId)), gI) {
                      const iI = Math.max(0, MI - wI),
                        pI = Math.max(iI, EI ? (EI.requestStart || EI.startTime) - wI : 0),
                        rI = Math.min(II.value, Math.max(pI, EI ? EI.responseEnd - wI : 0));
                      JI = {
                        ...JI,
                        timeToFirstByte: iI,
                        resourceLoadDelay: pI - iI,
                        resourceLoadDuration: rI - pI,
                        elementRenderDelay: II.value - rI,
                        navigationEntry: gI
                      }
                    }
                  }
                  return Object.assign(II, {
                    attribution: JI
                  })
                })(JI))
              }), JI)
          }((II => {
            var JI;
            const {
              elementRenderDelay: iI,
              resourceLoadDelay: pI,
              resourceLoadDuration: rI,
              timeToFirstByte: mI,
              target: EI,
              url: gI,
              lcpResourceEntry: wI
            } = II.attribution, MI = this.buildInitialValues(II);
            this.addIfPresent(MI, "element_render_delay", iI), this.addIfPresent(MI, "resource_load_delay", pI), this.addIfPresent(MI, "resource_load_duration", rI), this.addIfPresent(MI, Gp, mI);
            const uI = this.buildInitialContext(II);
            this.addIfPresent(uI, "element", EI), (null === (JI = this.webVitalConfig) || void 0 === JI ? void 0 : JI.trackAttributionSources) && (this.addIfPresent(uI, "resource_url", gI), this.addIfPresent(uI, "resource_delivery_type", null === wI || void 0 === wI ? void 0 : wI.deliveryType), this.addIfPresent(uI, "resource_initiator_type", null === wI || void 0 === wI ? void 0 : wI.initiatorType)), this.pushMeasurement(MI, uI)
          }), {
            reportAllChanges: null === (II = this.webVitalConfig) || void 0 === II ? void 0 : II.reportAllChanges
          })
        }
        measureTTFB() {
          var II;
          ! function(II) {
            ! function(II) {
              let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const iI = Ep(JI);
              let pI = rp("TTFB"),
                rI = li(II, pI, Vp, JI.reportAllChanges);
              bp((() => {
                const mI = Si();
                if (mI) {
                  const EI = mI.responseStart;
                  pI.value = Math.max(EI - zi(), 0), pI.entries = [mI], rI(!0), Ui((() => {
                    pI = rp("TTFB", 0, "back-forward-cache", pI.navigationId, pI.navigationInteractionId, pI.navigationURL, Qi()), rI = li(II, pI, Vp, JI.reportAllChanges), rI(!0)
                  })), iI && mp(["soft-navigation"], (iI => {
                    iI.forEach((iI => {
                      iI.navigationId && (pI = rp("TTFB", 0, "soft-navigation", iI.navigationId, iI.interactionId, iI.name, iI.startTime), pI.entries = [iI], rI = li(II, pI, Vp, JI.reportAllChanges), rI(!0))
                    }))
                  }), JI)
                }
              }))
            }((JI => {
              II((II => {
                const JI = II.entries[0];
                let iI = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: JI
                };
                if (II.entries.length && JI instanceof PerformanceNavigationTiming) {
                  const pI = JI.activationStart || 0,
                    rI = Math.max((JI.workerStart || JI.fetchStart || 0) - pI, 0),
                    mI = Math.max(JI.domainLookupStart - pI, 0),
                    EI = Math.max(JI.connectStart - pI, 0),
                    gI = Math.max(JI.connectEnd - pI, 0);
                  iI = {
                    waitingDuration: rI,
                    cacheDuration: mI - rI,
                    dnsDuration: EI - mI,
                    connectionDuration: gI - EI,
                    requestDuration: II.value - gI,
                    navigationEntry: JI
                  }
                }
                return Object.assign(II, {
                  attribution: iI
                })
              })(JI))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((II => {
            const {
              dnsDuration: JI,
              connectionDuration: iI,
              requestDuration: pI,
              waitingDuration: rI,
              cacheDuration: mI
            } = II.attribution, EI = this.buildInitialValues(II);
            this.addIfPresent(EI, "dns_duration", JI), this.addIfPresent(EI, "connection_duration", iI), this.addIfPresent(EI, "request_duration", pI), this.addIfPresent(EI, "waiting_duration", rI), this.addIfPresent(EI, "cache_duration", mI);
            const gI = this.buildInitialContext(II);
            this.pushMeasurement(EI, gI)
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
          var JI;
          const iI = null !== (JI = IJ("com.grafana.faro.lastNavigationId", vI)) && void 0 !== JI ? JI : fi;
          return {
            id: II.id,
            rating: II.rating,
            navigation_type: II.navigationType,
            navigation_entry_id: iI
          }
        }
        pushMeasurement(II, JI) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: II
          }, {
            context: JI
          })
        }
        addIfPresent(II, JI, iI) {
          iI && (II[JI] = iI)
        }
        addNumberIfDefined(II, JI, iI) {
          void 0 !== iI && (II[JI] = iI)
        }
      },
      op = class extends Ji {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ii
        }
        initialize() {
          this.logDebug("Initializing"), new jp(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const fp = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function sp() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const JI of II)
        if ("traceparent" === JI.name) {
          if (!fp.test(JI.description)) continue;
          const [, II, iI] = JI.description.split("-");
          if (null != II && null != iI) return {
            traceId: II,
            spanId: iI
          };
          break
        }
    }

    function tp(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: iI,
        monoNow: pI
      } = JI;
      return Math.min(iI, iI - (pI - II))
    }

    function Sp(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [iI, pI] of Object.entries(JI)) {
        const JI = II[iI];
        return null != JI && (AI(pI) ? pI.includes(JI) : JI === pI)
      }
      return !0
    }

    function Tp(II) {
      const {
        connectEnd: JI,
        connectStart: iI,
        decodedBodySize: pI,
        domainLookupEnd: rI,
        domainLookupStart: mI,
        duration: EI,
        encodedBodySize: gI,
        fetchStart: wI,
        initiatorType: MI,
        name: uI,
        nextHopProtocol: xI,
        redirectEnd: kI,
        redirectStart: eI,
        renderBlockingStatus: PI,
        requestStart: DI,
        responseEnd: LI,
        responseStart: XI,
        responseStatus: HI,
        secureConnectionStart: qI,
        transferSize: hI,
        workerStart: ZI
      } = II;
      return {
        name: uI,
        httpHost: ap(uI),
        duration: Op(EI),
        tcpHandshakeTime: Op(JI - iI),
        dnsLookupTime: Op(rI - mI),
        tlsNegotiationTime: Op(JI - qI),
        responseStatus: Op(HI),
        redirectTime: Op(kI - eI),
        requestTime: Op(XI - DI),
        responseTime: Op(LI - XI),
        fetchTime: Op(LI - wI),
        serviceWorkerTime: Op(ZI > 0 ? wI - ZI : 0),
        decodedBodySize: Op(pI),
        encodedBodySize: Op(gI),
        cacheHitStatus: function() {
          let II = "fullLoad";
          0 === hI ? pI > 0 && (II = "cache") : null != HI ? 304 === HI && (II = "conditionalFetch") : gI > 0 && hI < gI && (II = "conditionalFetch");
          return II
        }(),
        renderBlockingStatus: Op(PI),
        protocol: xI,
        initiatorType: MI,
        visibilityState: document.visibilityState,
        ttfb: Op(XI - DI),
        transferSize: Op(hI)
      }
    }

    function dp(II) {
      const {
        activationStart: JI,
        domComplete: iI,
        domContentLoadedEventEnd: pI,
        domContentLoadedEventStart: rI,
        domInteractive: mI,
        fetchStart: EI,
        loadEventEnd: gI,
        loadEventStart: wI,
        responseStart: MI,
        type: uI
      } = II, xI = function() {
        var II;
        return null != (null === (II = performance.timing) || void 0 === II ? void 0 : II.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return uJ(uJ({}, Tp(II)), {}, {
        pageLoadTime: Op(iI - EI),
        documentParsingTime: Op(xI ? mI - xI : null),
        domProcessingTime: Op(iI - mI),
        domContentLoadHandlerTime: Op(pI - rI),
        onLoadTime: Op(gI - wI),
        ttfb: Op(Math.max(MI - (null !== JI && void 0 !== JI ? JI : 0), 0)),
        type: uI
      })
    }

    function ap(II) {
      try {
        return new URL(II).host || fi
      } catch (JI) {
        return fi
      }
    }

    function Op(II) {
      return null == II ? fi : "number" === typeof II ? Math.round(II > 0 ? II : 0).toString() : II.toString()
    }
    const Yp = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Rp(II, JI, iI, pI, rI, mI, EI) {
      try {
        var gI = II[mI](EI),
          wI = gI.value
      } catch (II) {
        return void iI(II)
      }
      gI.done ? JI(wI) : Promise.resolve(wI).then(pI, rI)
    }

    function Qp(II) {
      return function() {
        var JI = this,
          iI = arguments;
        return new Promise((function(pI, rI) {
          var mI = II.apply(JI, iI);

          function EI(II) {
            Rp(mI, pI, rI, EI, gI, "next", II)
          }

          function gI(II) {
            Rp(mI, pI, rI, EI, gI, "throw", II)
          }
          EI(void 0)
        }))
      }
    }
    const Up = new qi;
    var lp = class extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ii
      }
      initialize() {
        var II = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let JI = !1;
        const iI = () => {
          ! function(II) {
            if ("complete" === document.readyState) II();
            else {
              const JI = () => {
                "complete" === document.readyState && (II(), document.removeEventListener("readystatechange", JI))
              };
              document.addEventListener("readystatechange", JI)
            }
          }(Qp((function*() {
            if (JI) return;
            const iI = II.api.pushEvent,
              {
                faroNavigationId: pI
              } = yield function(II) {
                let JI;
                const iI = new Promise((II => {
                  JI = II
                }));
                return new PerformanceObserver((iI => {
                  var pI;
                  const [rI] = iI.getEntries();
                  if (null == rI || UI(rI.name)) return;
                  const mI = rI.toJSON();
                  let EI = sp(null === mI || void 0 === mI ? void 0 : mI.serverTiming);
                  const gI = null !== (pI = IJ("com.grafana.faro.lastNavigationId", vI)) && void 0 !== pI ? pI : fi,
                    wI = uJ(uJ({}, dp(mI)), {}, {
                      faroNavigationId: XJ(),
                      faroPreviousNavigationId: gI
                    });
                  JJ("com.grafana.faro.lastNavigationId", wI.faroNavigationId, vI), II("faro.performance.navigation", wI, void 0, {
                    spanContext: EI,
                    timestampOverwriteMs: tp(mI.startTime)
                  }), JI(wI)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), iI
              }(iI);
            JI || null == pI || function(II, JI, iI, pI) {
              const rI = pI.trackResources;
              new PerformanceObserver((pI => {
                const mI = pI.getEntries(),
                  EI = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const gI of mI) {
                  if (UI(gI.name)) continue;
                  null === iI || void 0 === iI || iI.notify({
                    type: "resource"
                  });
                  const pI = gI.toJSON();
                  let mI = sp(null === pI || void 0 === pI ? void 0 : pI.serverTiming);
                  (null == rI && Sp(pI, Yp) || rI) && JI("faro.performance.resource", uJ(uJ({}, Tp(pI)), {}, {
                    faroNavigationId: II,
                    faroResourceId: XJ()
                  }), void 0, {
                    spanContext: mI,
                    timestampOverwriteMs: tp(pI.startTime, EI)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(pI, iI, Up, II.config)
          })))
        };
        this.cancelInitialization = () => {
          JI = !0, document.removeEventListener("prerenderingchange", iI)
        }, document.prerendering ? document.addEventListener("prerenderingchange", iI, {
          once: !0
        }) : iI()
      }
      destroy() {
        var II;
        null === (II = this.cancelInitialization) || void 0 === II || II.call(this), this.cancelInitialization = void 0
      }
    };
    const vp = "data-faro-user-action-name",
      zp = vp.replace(/-name$/, "-timeout"),
      Bp = 1e3;

    function Ir(II) {
      return `data-${(II.startsWith("data-")?II.slice(5):II).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Jr(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aJ;
      if (void 0 === II) return JI;
      let pI = NaN;
      try {
        pI = "string" === typeof II && "" === II.trim() ? NaN : Number(II)
      } catch (rI) {}
      return !Number.isFinite(pI) || pI <= 0 ? (iI(`initialActivityTimeout must be a finite number greater than zero; using ${JI} ms`), JI) : pI > 1e3 ? (iI(`initialActivityTimeout cannot exceed ${Bp} ms; clamping to the maximum`), Bp) : pI
    }

    function ir(II, JI, iI) {
      return void 0 !== II && window.clearTimeout(II), window.setTimeout((() => {
        JI()
      }), iI)
    }

    function pr(II) {
      return II.type === Hi
    }
    let rr, mr;

    function Er() {
      return rr || (rr = new qi), mr || (mr = new MutationObserver(((II, JI) => {
        rr.notify({
          type: "dom-mutation"
        })
      })), mr.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), rr
    }
    const gr = "fetch",
      wr = "xhr";
    let Mr, ur, xr, kr, er = !1;

    function Pr() {
      if (Mr) return Mr;

      function II(II) {
        Mr.notify({
          type: Xi,
          request: II
        })
      }

      function JI(II) {
        Mr.notify({
          type: Hi,
          request: II
        })
      }
      return Mr = new qi, er || (! function(II) {
        let {
          onRequestEnd: JI,
          onRequestStart: iI
        } = II;
        xr || (xr = window.fetch);
        window.fetch = function() {
          var II, pI;
          const rI = null !== (II = lI(arguments[0])) && void 0 !== II ? II : "",
            mI = UI(rI),
            EI = (null !== (pI = arguments[1]) && void 0 !== pI ? pI : {}).method,
            gI = XJ();
          return mI || iI({
            url: rI,
            method: EI,
            requestId: gI,
            apiType: gr
          }), xr.apply(this, arguments).then((II => (mI || JI({
            url: rI,
            method: EI,
            requestId: gI,
            apiType: gr
          }), II))).catch((II => {
            throw mI || JI({
              url: rI,
              method: EI,
              requestId: gI,
              apiType: gr
            }), II
          }))
        }
      }({
        onRequestStart: II,
        onRequestEnd: JI
      }), function(II) {
        let {
          onRequestStart: JI,
          onRequestEnd: iI
        } = II;
        ur || (ur = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const II = arguments[1],
            pI = UI(II),
            rI = arguments[0],
            mI = XJ();
          this.addEventListener("loadstart", (function() {
            pI || JI({
              url: II,
              method: rI,
              requestId: mI,
              apiType: wr
            })
          })), this.addEventListener("load", (function() {
            pI || iI({
              url: II,
              method: rI,
              requestId: mI,
              apiType: wr
            })
          })), this.addEventListener("error", (function() {
            pI || iI({
              url: II,
              method: rI,
              requestId: mI,
              apiType: wr
            })
          })), this.addEventListener("abort", (function() {
            pI || iI({
              url: II,
              method: rI,
              requestId: mI,
              apiType: wr
            })
          })), ur.apply(this, arguments)
        }
      }({
        onRequestStart: II,
        onRequestEnd: JI
      }), er = !0), Mr
    }
    let Dr, Lr = !1;
    let Xr = function(II) {
      return II[II.Started = 0] = "Started", II[II.Halted = 1] = "Halted", II[II.Cancelled = 2] = "Cancelled", II[II.Ended = 3] = "Ended", II
    }({});
    var Hr = class {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = II, this.logDebug = JI, this.initialActivityTimeout = iI, this.http = Pr(), this.dom = Er(), this.perf = (kr || (kr = new qi), Lr || (Dr = Up.subscribe((II => {
          "resource" === II.type && kr.notify({
            type: "resource-entry"
          })
        })), Lr = !0), kr), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new qi).merge(this.http, this.dom, this.perf).takeWhile((() => [Xr.Started, Xr.Halted].includes(this.userAction.getState()))).filter((II => !!(this.userAction.getState() !== Xr.Halted || pr(II) && this.runningRequests.has(II.request.requestId)))).subscribe((II => {
          (function(II) {
            return II.type === Xi
          })(II) && this.runningRequests.set(II.request.requestId, II.request), pr(II) && this.runningRequests.delete(II.request.requestId), pr(II) ? this.userAction.getState() === Xr.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((II => [Xr.Ended, Xr.Cancelled].includes(II))).first().subscribe((() => this.cleanup())), this.startupTid = ir(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Xr.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Xr.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = ir(this.haltTid, (() => {
          this.userAction.getState() === Xr.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var II, JI;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (II = this.allMonitorsSub) || void 0 === II || II.unsubscribe(), null === (JI = this.stateSub) || void 0 === JI || JI.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(II) {
        void 0 !== II && window.clearTimeout(II)
      }
    };

    function qr(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aJ;
      var iI;
      const {
        api: pI,
        config: rI,
        internalLogger: mI
      } = II, EI = Jr(null === (iI = rI.userActionsInstrumentation) || void 0 === iI ? void 0 : iI.initialActivityTimeout, 100, JI);
      return {
        processUserEvent: function(II) {
          var JI, iI;
          const mI = null !== (JI = null === (iI = rI.userActionsInstrumentation) || void 0 === iI ? void 0 : iI.dataAttributeName) && void 0 !== JI ? JI : vp,
            EI = II.target;
          if (!(EI instanceof Element)) return;
          const gI = function(II, JI) {
              let iI = II;
              for (; iI;) {
                if (iI.hasAttribute(JI)) return iI;
                iI = iI.parentElement
              }
              return null
            }(EI, Ir(mI)),
            wI = function(II, JI) {
              if (!II) return;
              const iI = function(II) {
                  return Ir(II).slice(5).replace(/-(.)/g, ((II, JI) => JI.toUpperCase()))
                }(JI),
                pI = II.dataset;
              for (const rI in pI)
                if (rI === iI) return pI[rI]
            }(gI, mI);
          if (!gI || !wI) return;
          const MI = function(II, JI) {
            const iI = II.getAttribute(function(II) {
              const JI = Ir(II);
              return JI.endsWith("-name") ? `${JI.slice(0,-5)}-timeout` : `${JI}-timeout`
            }(JI));
            return null === iI ? void 0 : Number(iI)
          }(gI, mI);
          pI.startUserAction(wI, {}, {
            triggerName: II.type,
            initialActivityTimeout: MI
          })
        },
        processUserActionStarted: function(II, iI) {
          const pI = II,
            rI = Jr(iI, EI, JI);
          new Hr(pI, mI.debug, rI).attach()
        }
      }
    }
    const hr = "user_action_start",
      Zr = {
        Normal: "normal",
        Critical: "critical"
      };
    var Kr = class {
        constructor() {
          this.buffer = []
        }
        addItem(II) {
          this.buffer.push(II)
        }
        flushBuffer(II) {
          if (NI(II))
            for (const JI of this.buffer) II(JI);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      yr = class extends qi {
        constructor(II) {
          let {
            name: JI,
            parentId: iI,
            trigger: pI,
            transports: rI,
            attributes: mI,
            trackUserActionsExcludeItem: EI,
            importance: gI = Zr.Normal,
            pushEvent: wI
          } = II;
          super(), this.name = JI, this.attributes = mI, this.id = XJ(), this.trigger = pI, this.parentId = null !== iI && void 0 !== iI ? iI : this.id, this.trackUserActionsExcludeItem = EI, this.importance = gI, this._pushEvent = wI, this._itemBuffer = new Kr, this._transports = rI, this._state = 0, this._start()
        }
        addItem(II) {
          return 0 === this._state && (this._itemBuffer.addItem(II), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = kJ(), this._startTimeMono = eJ())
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
          const II = kJ(),
            JI = eJ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((II => {
            if (function(II, JI) {
                return (null === JI || void 0 === JI ? void 0 : JI(II)) || "measurement" === II.type && "web-vitals" === II.payload.type
              }(II, this.trackUserActionsExcludeItem)) return void this._transports.execute(II);
            const JI = zJ(zJ({}, II), {}, {
              payload: zJ(zJ({}, II.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(JI)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", zJ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: II.toString(),
            userActionDuration: JI.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, oJ(this.attributes)), void 0, {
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
    const cr = new qi;

    function nr(II, JI) {
      return !!II && (0 === (null === II || void 0 === II ? void 0 : II.getState()) && (II.addItem(JI), !0))
    }
    var Cr = class extends Ji {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ii
        }
        initialize() {
          const {
            processUserEvent: II,
            processUserActionStarted: JI
          } = qr(DI, (II => this.logWarn(II)));
          this._processUserEvent = II, this._processKeydown = JI => {
            [" ", "Enter"].includes(JI.key) && II(JI)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = cr.subscribe((II => {
            let {
              type: iI,
              userAction: pI,
              initialActivityTimeout: rI
            } = II;
            "user_action_start" === iI && JI(pI, rI)
          }))
        }
        destroy() {
          var II;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (II = this._userActionSub) || void 0 === II || II.unsubscribe()
        }
      },
      Fr = class extends Ji {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ii, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(II) {
          const JI = {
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
          this.api.pushEvent("securitypolicyviolation", oJ(JI))
        }
      };
    var Nr = class extends qi {
      constructor(II, JI) {
        var iI, pI, rI, mI;
        super(), this._tracking = !1, this.eventsObservable = II, this._options = {
          inactivityMs: null !== (iI = null === JI || void 0 === JI ? void 0 : JI.inactivityMs) && void 0 !== iI ? iI : 100,
          drainTimeoutMs: null !== (pI = null === JI || void 0 === JI ? void 0 : JI.drainTimeoutMs) && void 0 !== pI ? pI : 1e4,
          isOperationStart: null !== (rI = null === JI || void 0 === JI ? void 0 : JI.isOperationStart) && void 0 !== rI ? rI : () => {},
          isOperationEnd: null !== (mI = null === JI || void 0 === JI ? void 0 : JI.isOperationEnd) && void 0 !== mI ? mI : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((II => {
          var JI;
          this._lastEventTime = eJ(), null === (JI = this._currentEvents) || void 0 === JI || JI.push(II);
          const iI = this._options.isOperationStart(II);
          var pI;
          iI && (null === (pI = this._activeOperations) || void 0 === pI || pI.set(iI, !0));
          const rI = this._options.isOperationEnd(II);
          var mI;
          rI && (null === (mI = this._activeOperations) || void 0 === mI || mI.delete(rI));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = eJ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let II;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), II = this.hasActiveOperations() ? eJ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: II
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ar(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ar(this._drainTid, (() => {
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

    function Ar(II, JI, iI) {
      return II && clearTimeout(II), II = setTimeout((() => {
        JI()
      }), iI)
    }
    let Vr;
    const br = new Set,
      Wr = new Map;
    let Gr, jr, or, fr, sr, tr, Sr, Tr, dr = !1;
    var ar = class extends Ji {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ii
      }
      initialize() {
        const II = Pr(),
          JI = Er(),
          iI = function() {
            function II(II, JI) {
              const iI = null !== JI && void 0 !== JI ? JI : location.href;
              iI !== jr && (Gr.notify({
                type: "url-change",
                from: jr,
                to: iI,
                trigger: II
              }), jr = iI)
            }
            if (Gr || (Gr = new qi, jr = location.href), !dr)
              if ("navigation" in window && "NavigateEvent" in window) {
                Sr = JI => {
                  try {
                    const iI = null === JI || void 0 === JI ? void 0 : JI.destination;
                    (null === iI || void 0 === iI ? void 0 : iI.sameDocument) && "string" === typeof iI.url && II("navigate", iI.url)
                  } catch (iI) {}
                }, window.navigation.addEventListener("navigate", Sr);
                const JI = window.NavigateEvent;
                JI && JI.prototype && "function" === typeof JI.prototype.intercept && (Tr || (Tr = JI.prototype.intercept), JI.prototype.intercept = function(JI) {
                  try {
                    const JI = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      iI = null === this || void 0 === this ? void 0 : this.destination;
                    JI && iI && !1 === iI.sameDocument && "string" === typeof iI.url && II("navigate-intercept", iI.url)
                  } catch (iI) {}
                  return Tr.call(this, JI)
                }), dr = !0
              } else or || (or = window.history.pushState), window.history.pushState = function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                const rI = or.apply(window.history, iI);
                return II("pushState"), rI
              }, fr || (fr = window.history.replaceState), window.history.replaceState = function() {
                for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
                const rI = fr.apply(window.history, iI);
                return II("replaceState"), rI
              }, sr = () => II("popstate"), tr = () => II("hashchange"), window.addEventListener("popstate", sr), window.addEventListener("hashchange", tr), dr = !0;
            return Gr
          }(),
          pI = (rI = ["pointerdown", "keydown"], Vr || (Vr = new qi), rI.forEach((II => {
            if (!br.has(II)) {
              const JI = () => {
                Vr.notify({
                  type: "interaction",
                  name: II
                })
              };
              window.addEventListener(II, JI), br.add(II), Wr.set(II, JI)
            }
          })), Vr);
        var rI;
        const mI = new Nr((new qi).merge(II, JI, iI), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: II => function(II) {
            return II.type === Xi
          }(II) ? II.request.requestId : void 0,
          isOperationEnd: II => function(II) {
            return II.type === Hi
          }(II) ? II.request.requestId : void 0
        });
        mI.filter((II => "tracking-ended" === II.message)).subscribe((II => {
          var JI, iI;
          if ((null === (JI = II.events) || void 0 === JI ? void 0 : JI.some((II => "url-change" === II.type))) && (null === (iI = II.events) || void 0 === iI ? void 0 : iI.some((II => "dom-mutation" === II.type)))) {
            var pI;
            const JI = null === (pI = II.events) || void 0 === pI ? void 0 : pI.find((II => "url-change" === II.type));
            DI.api.pushEvent("faro.navigation", {
              fromUrl: null === JI || void 0 === JI ? void 0 : JI.from,
              toUrl: null === JI || void 0 === JI ? void 0 : JI.to,
              sameDocument: String(!0),
              duration: II.duration
            })
          }
        })), pI.subscribe((() => {
          mI.startTracking()
        }))
      }
    };

    function Or() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JI = [new Cr, new oi, new op, new ri, new si, new ar];
      return !1 !== II.enablePerformanceInstrumentation && JI.unshift(new lp), !1 !== II.enableContentSecurityPolicyInstrumentation && JI.push(new Fr), !1 !== II.captureConsole && JI.push(new Gi), JI
    }
    var Yr = iI(9972);
    let Rr, Qr;

    function Ur() {
      const II = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Rr === II && Qr || (Qr = new Yr.UAParser(II).getResult(), Rr = II), Qr
    }
    const lr = () => {
        const {
          browser: II,
          os: JI,
          ua: iI
        } = Ur(), {
          name: pI,
          version: rI
        } = II, {
          name: mI,
          version: EI
        } = JI, gI = navigator.language, wI = iI.includes("Mobi"), MI = function() {
          if (!pI || !rI) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== pI && void 0 !== pI ? pI : fi,
            version: null !== rI && void 0 !== rI ? rI : fi,
            os: `${null!==mI&&void 0!==mI?mI:fi} ${null!==EI&&void 0!==EI?EI:fi}`,
            userAgent: null !== iI && void 0 !== iI ? iI : fi,
            language: null !== gI && void 0 !== gI ? gI : fi,
            mobile: wI,
            brands: null !== MI && void 0 !== MI ? MI : fi,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      vr = () => {
        const {
          name: II,
          version: JI
        } = Ur().os;
        if (!II && !JI) return {};
        const iI = {};
        return II && (iI.name = II), JI && (iI.version = JI), {
          os: iI
        }
      };

    function zr(II) {
      var JI, iI, pI;
      return {
        id: null !== (JI = null === (iI = DI.config) || void 0 === iI || null === (iI = iI.sessionTracking) || void 0 === iI || null === (pI = iI.generateSessionId) || void 0 === pI ? void 0 : pI.call(iI)) && void 0 !== JI ? JI : XJ(),
        attributes: II
      }
    }
    const Br = () => ({
      sdk: {
        name: "faro-web",
        version: ii
      }
    });
    var Im = class extends Ii {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Jm = function(II) {
      return II.EXCEPTION = "exception", II.LOG = "log", II.MEASUREMENT = "measurement", II.TRACE = "trace", II.EVENT = "event", II
    }({});
    const im = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function pm(II, JI) {
      var iI, pI;
      if (void 0 === JI) return II;
      if (void 0 === II) return {
        resourceSpans: JI
      };
      const rI = null === (iI = II.resourceSpans) || void 0 === iI ? void 0 : iI[0];
      if (void 0 === rI) return II;
      const mI = (null === rI || void 0 === rI ? void 0 : rI.scopeSpans) || [],
        EI = (null === JI || void 0 === JI || null === (pI = JI[0]) || void 0 === pI ? void 0 : pI.scopeSpans) || [];
      return zJ(zJ({}, II), {}, {
        resourceSpans: [zJ(zJ({}, rI), {}, {
          scopeSpans: [...mI, ...EI]
        })]
      })
    }

    function rm(II) {
      let JI = {
        meta: {}
      };
      return void 0 !== II[0] && (JI.meta = II[0].meta), II.forEach((II => {
        switch (II.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const iI = im[II.type],
              pI = JI[iI];
            JI = zJ(zJ({}, JI), {}, {
              [iI]: void 0 === pI ? [II.payload] : [...pI, II.payload]
            });
            break
          }
          case "trace":
            JI = zJ(zJ({}, JI), {}, {
              traces: pm(JI.traces, II.payload.resourceSpans)
            })
        }
      })), JI
    }
    var mm = class extends Im {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ii
      }
      send(II) {
        var JI;
        return this.unpatchedConsole[null !== (JI = this.options.level) && void 0 !== JI ? JI : Zi.DEBUG]("New event", rm([II]))
      }
    };
    const Em = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      gm = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      wm = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Mm = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      um = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      xm = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function km(II) {
      let {
        weekday: JI,
        day: iI,
        month: pI,
        year: rI,
        hour: mI,
        minute: EI,
        second: gI
      } = II;
      if (rI < 1900 || iI < 1 || mI > 23 || EI > 59 || gI > 60) return;
      const wI = 60 === gI,
        MI = new Date(0);
      return MI.setUTCFullYear(rI, pI, iI), MI.setUTCHours(mI, EI, wI ? 59 : gI, 0), MI.getUTCDay() === JI && MI.getUTCDate() === iI && MI.getUTCMonth() === pI && MI.getUTCFullYear() === rI && MI.getUTCHours() === mI && MI.getUTCMinutes() === EI && MI.getUTCSeconds() === (wI ? 59 : gI) ? MI.getTime() + (wI ? 1e3 : 0) : void 0
    }
    var em = class {
      constructor(II) {
        this.options = II, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var II = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const JI = this.sequence++;
        let iI = !1;
        return {
          deliver: function() {
            var iI = Qp((function*(iI) {
              const pI = II.options.getNow();
              let rI, mI = 0;
              for (;;) {
                var EI, gI, wI;
                const MI = II.options.retry.maxAttempts - mI,
                  uI = yield II.runAttempt((() => iI(MI, II.unloading)), mI > 0);
                if (mI += uI.attemptsMade, "success" === uI.kind) return {
                  kind: "success",
                  attempts: mI,
                  elapsedTimeMs: II.options.getNow() - pI
                };
                if (rI = uI.failure, "terminal" === uI.kind || II.unloading) return {
                  kind: "terminal",
                  attempts: mI,
                  elapsedTimeMs: II.options.getNow() - pI,
                  failure: rI
                };
                if (mI >= II.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: mI,
                  elapsedTimeMs: II.options.getNow() - pI,
                  failure: rI,
                  reason: "retries-exhausted"
                };
                if (null != uI.retryAfterMs && uI.retryAfterMs > II.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: mI,
                  elapsedTimeMs: II.options.getNow() - pI,
                  failure: rI,
                  reason: "retry-after-too-long"
                };
                const xI = Math.min(null !== (EI = uI.retryAfterMs) && void 0 !== EI ? EI : II.options.retry.initialBackoffMs * Math.pow(II.options.retry.backoffMultiplier, mI - 1), II.options.retry.maxBackoffMs);
                if (null === (gI = (wI = II.options).onRetry) || void 0 === gI || gI.call(wI, xI, mI + 1), yield II.waitForTurn(JI, xI)) {
                  const JI = II.options.retry.maxAttempts - mI,
                    rI = yield II.runAttempt((() => iI(JI, !0)));
                  return mI += rI.attemptsMade, {
                    kind: "success" === rI.kind ? "success" : "terminal",
                    attempts: mI,
                    elapsedTimeMs: II.options.getNow() - pI,
                    failure: "success" === rI.kind ? void 0 : rI.failure
                  }
                }
              }
            }));
            return function(II) {
              return iI.apply(this, arguments)
            }
          }(),
          release: () => {
            iI || (iI = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const II = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const JI of II) JI.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((iI, pI) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const JI = () => {
                this.inProgress--, this.runNextAttempt()
              };
              II().then((II => {
                JI(), iI(II)
              }), (II => {
                JI(), pI(II)
              }))
            },
            isRedelivery: JI
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const II = this.options.getNow(),
            JI = this.attemptQueue.findIndex((JI => {
              let {
                isRedelivery: iI
              } = JI;
              return this.unloading || !iI || II >= this.nextSendAt
            }));
          if (JI < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - II)));
          const [iI] = this.attemptQueue.splice(JI, 1);
          iI.isRedelivery && !this.unloading && (this.nextSendAt = II + 1), iI.run()
        }
      }
      waitForTurn(II, JI) {
        const iI = Math.min(JI * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((JI => {
          this.waiting.push({
            sequence: II,
            readyAt: this.options.getNow() + iI,
            resolve: JI
          }), this.waiting.sort(((II, JI) => II.readyAt === JI.readyAt ? II.sequence - JI.sequence : II.readyAt - JI.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const II = this.waiting[0],
          JI = II.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const JI = this.waiting.indexOf(II);
          JI >= 0 && this.waiting.splice(JI, 1), II.resolve(!1), this.scheduleNext()
        }), Math.max(0, JI - this.options.getNow()))
      }
    };

    function Pm(II, JI) {
      if (null == II) return {};
      var iI, pI, rI = function(II, JI) {
        if (null == II) return {};
        var iI = {};
        for (var pI in II)
          if ({}.hasOwnProperty.call(II, pI)) {
            if (JI.includes(pI)) continue;
            iI[pI] = II[pI]
          } return iI
      }(II, JI);
      if (Object.getOwnPropertySymbols) {
        var mI = Object.getOwnPropertySymbols(II);
        for (pI = 0; pI < mI.length; pI++) iI = mI[pI], JI.includes(iI) || {}.propertyIsEnumerable.call(II, iI) && (rI[iI] = II[iI])
      }
      return rI
    }

    function Dm(II) {
      const {
        size: JI,
        concurrency: iI
      } = II, pI = [];
      let rI = 0;
      const mI = () => {
        if (rI < iI && pI.length) {
          const {
            producer: II,
            resolve: JI,
            reject: iI
          } = pI.shift();
          rI++, II().then((II => {
            rI--, mI(), JI(II)
          }), (II => {
            rI--, mI(), iI(II)
          }))
        }
      };
      return {
        add: II => {
          if (pI.length + rI >= JI) throw new Error("Task buffer full");
          return new Promise(((JI, iI) => {
            pI.push({
              producer: II,
              resolve: JI,
              reject: iI
            }), mI()
          }))
        }
      }
    }
    const Lm = ["headers"],
      Xm = ["keepalive", "signal"],
      Hm = new Set([408, 425, 429, 500, 502, 503, 504]),
      qm = new Set([429, 503]);
    let hm = 0,
      Zm = 0;
    var Km = class extends Error {};
    var ym = class extends Im {
      constructor(II) {
        var JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI;
        super(), this.options = II, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ii, this.pendingCustomSends = 0, this.getNow = null !== (JI = II.getNow) && void 0 !== JI ? JI : Date.now, this.requestTimeoutMs = null !== (iI = II.requestTimeoutMs) && void 0 !== iI ? iI : 1e4, this.compressionEnabled = null !== (pI = II.requestCompression) && void 0 !== pI && pI && "undefined" !== typeof CompressionStream, II.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new em({
          bufferSize: null !== (rI = II.bufferSize) && void 0 !== rI ? rI : 30,
          concurrency: null !== (mI = II.concurrency) && void 0 !== mI ? mI : 5,
          retry: {
            maxAttempts: null !== (EI = null === (gI = II.retry) || void 0 === gI ? void 0 : gI.maxAttempts) && void 0 !== EI ? EI : 3,
            initialBackoffMs: null !== (wI = null !== (MI = null === (uI = II.retry) || void 0 === uI ? void 0 : uI.initialBackoffMs) && void 0 !== MI ? MI : II.defaultRateLimitBackoffMs) && void 0 !== wI ? wI : 1e3,
            maxBackoffMs: null !== (xI = null === (kI = II.retry) || void 0 === kI ? void 0 : kI.maxBackoffMs) && void 0 !== xI ? xI : 3e4,
            backoffMultiplier: null !== (eI = null === (PI = II.retry) || void 0 === PI ? void 0 : PI.backoffMultiplier) && void 0 !== eI ? eI : 2
          },
          getNow: this.getNow,
          getRandom: null !== (DI = II.getRandom) && void 0 !== DI ? DI : Math.random,
          onRetry: (II, JI) => {
            this.logDebug(`Retrying failed request after ${II}ms. Attempt ${JI}.`)
          }
        }), this.customPromiseBuffer = Dm({
          size: null !== (LI = II.bufferSize) && void 0 !== LI ? LI : 30,
          concurrency: null !== (XI = II.concurrency) && void 0 !== XI ? XI : 5
        }), this.defaultPromiseBuffer = {
          add: II => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(II);
            const JI = this.deliveryQueue.reserve();
            if (!JI) throw new Error("Task buffer full");
            return this.runBufferedTask(JI, II)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (II => {
          II.persisted && this.deliveryQueue.resume()
        })))
      }
      send(II) {
        var JI = this;
        return Qp((function*() {
          const iI = JI.promiseBuffer;
          if (iI !== JI.defaultPromiseBuffer || iI.add !== JI.defaultBufferAdd) {
            JI.pendingCustomSends++;
            try {
              yield iI.add((() => JI.deliver(II)))
            } catch (pI) {
              JI.logError("Permanent delivery failure", {
                error: pI,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              JI.pendingCustomSends--
            }
          } else yield JI.deliver(II)
        }))()
      }
      runBufferedTask(II, JI) {
        return Qp((function*() {
          let iI;
          try {
            return yield II.deliver(Qp((function*() {
              return iI = yield JI(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), iI
          } finally {
            II.release()
          }
        }))()
      }
      deliver(II) {
        var JI = this;
        return Qp((function*() {
          const iI = JI.deliveryQueue.reserve();
          if (iI) try {
            const pI = yield JI.prepareRequest(II), rI = yield iI.deliver(((II, iI) => JI.performAttempt(pI, II, iI)));
            "terminal" === rI.kind && JI.logError("retries-exhausted" === rI.reason ? "Delivery retries exhausted" : "Permanent delivery failure", uJ(uJ({}, rI.failure), {}, {
              reason: rI.reason,
              attempts: rI.attempts,
              elapsedTimeMs: rI.elapsedTimeMs
            }))
          } catch (pI) {
            JI.logError("Permanent delivery failure", {
              error: pI,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            iI.release()
          } else JI.logError("Permanent delivery failure", {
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
        var JI = this;
        return Qp((function*() {
          var iI, pI;
          const rI = rm(II),
            mI = null === (iI = rI.meta.session) || void 0 === iI ? void 0 : iI.id,
            EI = JSON.stringify(rI),
            gI = null !== (pI = JI.options.requestOptions) && void 0 !== pI ? pI : {},
            {
              headers: wI = {}
            } = gI,
            MI = Pm(gI, Lm),
            {
              keepalive: uI,
              signal: xI
            } = MI,
            kI = Pm(MI, Xm),
            eI = {};
          for (const [II, JI] of Object.entries(wI)) eI[II] = "function" === typeof JI ? yield JI(): JI;
          let PI = EI,
            DI = function(II) {
              return "undefined" === typeof TextEncoder ? II.length : (new TextEncoder).encode(II).byteLength
            }(EI);
          const LI = {};
          return JI.compressionEnabled && (PI = yield JI.compress(EI), DI = PI.size, LI["Content-Encoding"] = "gzip"), {
            bodySize: DI,
            sessionId: mI,
            requestInit: uJ({
              method: "POST",
              headers: uJ(uJ(uJ(uJ(uJ({
                "Content-Type": "application/json"
              }, LI), eI), JI.options.apiKey ? {
                "x-api-key": JI.options.apiKey
              } : {}), mI ? {
                "x-faro-session-id": mI
              } : {}), {}, {
                "Idempotency-Key": XJ(20)
              }),
              body: PI
            }, kI)
          }
        }))()
      }
      performAttempt(II, JI, iI) {
        var pI = this;
        return Qp((function*() {
          var rI;
          const mI = null === (rI = pI.options.requestOptions) || void 0 === rI ? void 0 : rI.signal;
          if (null === mI || void 0 === mI ? void 0 : mI.aborted) return {
            kind: "terminal",
            failure: {
              error: mI.reason
            },
            attemptsMade: 0
          };
          let EI = 0;
          try {
            var gI;
            const rI = yield pI.fetchWithKeepaliveFallback(II.requestInit, II.bodySize, !!iI || (null === (gI = pI.options.requestOptions) || void 0 === gI ? void 0 : gI.keepalive), JI, (() => EI++));
            if (pI.handleResponse(rI, II.sessionId), rI.status >= 200 && rI.status < 300) return {
              kind: "success",
              attemptsMade: EI
            };
            const mI = {
              status: rI.status
            };
            return !Hm.has(rI.status) || iI ? {
              kind: "terminal",
              failure: mI,
              attemptsMade: EI
            } : {
              kind: "retry",
              failure: mI,
              attemptsMade: EI,
              retryAfterMs: qm.has(rI.status) ? pI.getRetryAfterDelayMs(rI) : void 0
            }
          } catch (wI) {
            const II = {
              error: wI
            };
            return (null === mI || void 0 === mI ? void 0 : mI.aborted) || !pI.isFetchNetworkError(wI) || iI ? {
              kind: "terminal",
              failure: II,
              attemptsMade: EI
            } : {
              kind: "retry",
              failure: II,
              attemptsMade: EI
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(II, JI, iI, pI, rI) {
        var mI = this;
        return Qp((function*() {
          const EI = mI.getNow(),
            gI = mI.reserveKeepalive(JI, iI);
          try {
            return yield mI.fetchWithTimeout(uJ(uJ({}, II), {}, {
              keepalive: gI.keepalive
            }), mI.requestTimeoutMs, rI)
          } catch (MI) {
            var wI;
            if (gI.keepalive && pI > 1 && mI.isFetchNetworkError(MI) && !(MI instanceof Km) && !(null === (wI = mI.options.requestOptions) || void 0 === wI || null === (wI = wI.signal) || void 0 === wI ? void 0 : wI.aborted)) {
              mI.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const JI = mI.requestTimeoutMs - (mI.getNow() - EI);
              return mI.fetchWithTimeout(uJ(uJ({}, II), {}, {
                keepalive: !1
              }), JI, rI)
            }
            throw MI
          } finally {
            gI.release()
          }
        }))()
      }
      fetchWithTimeout(II, JI, iI) {
        var pI = this;
        return Qp((function*() {
          var rI;
          const mI = null === (rI = pI.options.requestOptions) || void 0 === rI ? void 0 : rI.signal;
          if (pI.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return iI(), fetch(pI.options.url, uJ(uJ({}, II), {}, {
            signal: mI
          }));
          if (JI <= 0) throw new Km("Request timed out");
          const EI = new AbortController,
            gI = () => EI.abort(null === mI || void 0 === mI ? void 0 : mI.reason);
          null === mI || void 0 === mI || mI.addEventListener("abort", gI, {
            once: !0
          });
          let wI = !1;
          const MI = setTimeout((() => {
            wI = !0, EI.abort()
          }), JI);
          try {
            return iI(), yield fetch(pI.options.url, uJ(uJ({}, II), {}, {
              signal: EI.signal
            }))
          } catch (uI) {
            if (wI && !(null === mI || void 0 === mI ? void 0 : mI.aborted)) throw new Km("Request timed out");
            throw uI
          } finally {
            clearTimeout(MI), null === mI || void 0 === mI || mI.removeEventListener("abort", gI)
          }
        }))()
      }
      getRetryAfterDelayMs(II) {
        const JI = II.headers.get("Retry-After");
        if (!JI) return;
        if (/^\d+$/.test(JI)) {
          const II = 1e3 * Number(JI);
          return Number.isFinite(II) ? II : Number.POSITIVE_INFINITY
        }
        const iI = this.getNow(),
          pI = function(II, JI) {
            const iI = Em.exec(II);
            if (iI) {
              const [, II, JI, pI, rI, mI, EI, gI] = iI;
              return km({
                weekday: Mm.indexOf(II),
                day: Number(JI),
                month: xm.indexOf(pI),
                year: Number(rI),
                hour: Number(mI),
                minute: Number(EI),
                second: Number(gI)
              })
            }
            const pI = gm.exec(II);
            if (pI) {
              const [, II, iI, EI, gI, wI, MI, uI] = pI, xI = new Date(JI);
              if (Number.isNaN(xI.getTime())) return;
              const kI = xI.getUTCFullYear();
              let eI = 100 * Math.floor(kI / 100) + Number(gI);
              eI < kI && (eI += 100);
              const PI = xm.indexOf(EI),
                DI = {
                  month: PI,
                  day: Number(iI),
                  hour: Number(wI),
                  minute: Number(MI),
                  second: Number(uI),
                  millisecond: 0
                },
                LI = {
                  month: xI.getUTCMonth(),
                  day: xI.getUTCDate(),
                  hour: xI.getUTCHours(),
                  minute: xI.getUTCMinutes(),
                  second: xI.getUTCSeconds(),
                  millisecond: xI.getUTCMilliseconds()
                };
              return (eI > kI + 50 || eI === kI + 50 && (mI = LI, ((rI = DI).month - mI.month || rI.day - mI.day || rI.hour - mI.hour || rI.minute - mI.minute || rI.second - mI.second || rI.millisecond - mI.millisecond) > 0)) && (eI -= 100), km({
                weekday: um.indexOf(II),
                day: Number(iI),
                month: PI,
                year: eI,
                hour: Number(wI),
                minute: Number(MI),
                second: Number(uI)
              })
            }
            var rI, mI;
            const EI = wm.exec(II);
            if (!EI) return;
            const [, gI, wI, MI, uI, xI, kI, eI, PI] = EI;
            return km({
              weekday: Mm.indexOf(gI),
              day: Number(null !== MI && void 0 !== MI ? MI : uI),
              month: xm.indexOf(wI),
              year: Number(PI),
              hour: Number(xI),
              minute: Number(kI),
              second: Number(eI)
            })
          }(JI, iI);
        return null == pI ? void 0 : Math.max(0, pI - iI)
      }
      reserveKeepalive(II, JI) {
        if (!1 === JI || II > 6e4 || hm + II > 6e4 || Zm >= 9) return {
          keepalive: !1,
          release: aJ
        };
        hm += II, Zm++;
        let iI = !1;
        return {
          keepalive: !0,
          release: () => {
            iI || (iI = !0, hm -= II, Zm--)
          }
        }
      }
      handleResponse(II, JI) {
        202 === II.status && "invalid" === II.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), JI), II.text().catch(aJ)
      }
      isFetchNetworkError(II) {
        return II instanceof TypeError || II instanceof Km || II instanceof DOMException && "AbortError" === II.name
      }
      compress(II) {
        return Qp((function*() {
          const JI = [],
            iI = new ReadableStream({
              start(JI) {
                JI.enqueue((new TextEncoder).encode(II)), JI.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: II,
              value: pI
            } = yield iI.read();
            if (II) return new Blob(JI);
            JI.push(pI)
          }
        }))()
      }
      extendFaroSession(II, JI, iI) {
        var pI, rI;
        const mI = II.sessionTracking;
        if (!(null === mI || void 0 === mI ? void 0 : mI.enabled)) return void JI("Session expired.");
        const {
          fetchUserSession: EI,
          storeUserSession: gI
        } = dJ(mI), wI = null === (pI = this.metas.value.session) || void 0 === pI ? void 0 : pI.id, MI = null === (rI = EI()) || void 0 === rI ? void 0 : rI.sessionId;
        iI && iI === wI && iI === MI ? (AJ({
          fetchUserSession: EI,
          storeUserSession: gI
        })({
          forceSessionExtend: !0
        }), JI("Session expired; created new session.")) : JI("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const cm = () => {
      const II = window.k6;
      return {
        k6: uJ({
          isK6Browser: !0
        }, (null === II || void 0 === II ? void 0 : II.testRunId) && {
          testRunId: null === II || void 0 === II ? void 0 : II.testRunId
        })
      }
    };
    let nm, Cm;

    function Fm() {
      let {
        generatePageId: II,
        initialPageMeta: JI
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const iI = location.href;
        return NI(II) && nm !== iI && (nm = iI, Cm = II(location)), {
          page: uJ(uJ({
            url: iI
          }, Cm ? {
            id: Cm
          } : {}), JI)
        }
      }
    }

    function Nm() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BJ,
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iI = YJ;
      return JI > 0 && (iI.error = JI >= 1 ? function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        II.error(`${iI.prefix}\n`, ...pI)
      } : aJ, iI.warn = JI >= 2 ? function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        II.warn(`${iI.prefix}\n`, ...pI)
      } : aJ, iI.info = JI >= 3 ? function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        II.info(`${iI.prefix}\n`, ...pI)
      } : aJ, iI.debug = JI >= 4 ? function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        II.debug(`${iI.prefix}\n`, ...pI)
      } : aJ), iI
    }
    const Am = "faro",
      Vm = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      bm = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Wm(II) {
      var JI, iI, rI, mI, EI, gI;
      const wI = [],
        uI = Nm(II.unpatchedConsole, II.internalLoggerLevel);
      II.transports ? ((II.url || II.apiKey) && uI.error('if "transports" is defined, "url" and "apiKey" should not be defined'), wI.push(...II.transports)) : II.url ? wI.push(new ym({
        url: II.url,
        apiKey: II.apiKey,
        requestCompression: II.requestCompression
      })) : uI.error('either "url" or "transports" must be defined');
      const {
        dedupe: xI = !0,
        eventDomain: kI = pI,
        globalObjectKey: eI = Am,
        instrumentations: PI = Or(),
        internalLoggerLevel: DI = RJ,
        isolate: LI = !1,
        logArgsSerializer: XI = Wi,
        metas: HI = jm(II),
        paused: qI = !1,
        preventGlobalExposure: hI = !1,
        unpatchedConsole: ZI = BJ,
        url: KI,
        experimental: yI
      } = II, cI = Pm(II, bm), nI = null !== (JI = null === yI || void 0 === yI ? void 0 : yI.trackNavigation) && void 0 !== JI && JI, CI = {
        dataAttributeName: Ir(null !== (iI = null === (rI = II.userActionsInstrumentation) || void 0 === rI ? void 0 : rI.dataAttributeName) && void 0 !== iI ? iI : vp),
        excludeItem: null === (mI = II.userActionsInstrumentation) || void 0 === mI ? void 0 : mI.excludeItem,
        initialActivityTimeout: Jr(null === (EI = II.userActionsInstrumentation) || void 0 === EI ? void 0 : EI.initialActivityTimeout, 100, (II => uI.warn(II)))
      };
      return uJ(uJ({}, cI), {}, {
        batching: uJ(uJ({}, Vm), II.batching),
        dedupe: xI,
        globalObjectKey: eI,
        instrumentations: Gm(PI, II),
        internalLoggerLevel: DI,
        isolate: LI,
        logArgsSerializer: XI,
        metas: HI,
        parseStacktrace: Li,
        paused: qI,
        preventGlobalExposure: hI,
        transports: wI,
        unpatchedConsole: ZI,
        eventDomain: kI,
        ignoreUrls: [...null !== (gI = II.ignoreUrls) && void 0 !== gI ? gI : [], ...KI ? [KI] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: uJ(uJ(uJ({}, MI), II.sessionTracking), om({
          trackGeolocation: II.trackGeolocation,
          sessionTracking: II.sessionTracking
        })),
        userActionsInstrumentation: CI,
        experimental: {
          trackNavigation: nI
        }
      })
    }

    function Gm(II, JI) {
      let {
        experimental: iI
      } = JI;
      var pI;
      const rI = null !== (pI = null === iI || void 0 === iI ? void 0 : iI.trackNavigation) && void 0 !== pI && pI;
      return II.filter((II => !("@grafana/faro-web-sdk:instrumentation-navigation" === II.name && !rI)))
    }

    function jm(II) {
      var JI, iI, pI;
      const {
        page: rI,
        generatePageId: mI
      } = null !== (JI = null === II || void 0 === II ? void 0 : II.pageTracking) && void 0 !== JI ? JI : {}, EI = [lr, vr, Fm({
        generatePageId: mI,
        initialPageMeta: rI
      }), ...null !== (iI = II.metas) && void 0 !== iI ? iI : [], Br];
      return FI(null === (pI = window) || void 0 === pI ? void 0 : pI.k6) ? [...EI, cm] : EI
    }

    function om(II) {
      let {
        trackGeolocation: JI,
        sessionTracking: iI
      } = II;
      var pI;
      const rI = {};
      return nI(JI) && (rI.geoLocationTrackingEnabled = JI), RI(rI) ? {} : {
        session: uJ(uJ({}, null !== (pI = null === iI || void 0 === iI ? void 0 : iI.session) && void 0 !== pI ? pI : {}), {}, {
          overrides: rI
        })
      }
    }
    const fm = new WeakSet;

    function sm(II) {
      return fm.add(II), II
    }

    function tm(II, JI) {
      if (II.capture) return sm(II.capture(JI));
      const iI = sm(II.value);
      return null === JI || void 0 === JI || JI(), iI
    }

    function Sm(II) {
      const JI = `__faroBundleId_${II}`,
        iI = null === uI || void 0 === uI ? void 0 : uI[JI];
      if ("string" === typeof iI && "" !== iI) return iI;
      const pI = "undefined" !== typeof window ? window[JI] : void 0;
      return "string" === typeof pI && "" !== pI ? pI : void 0
    }

    function Tm(II) {
      var JI, iI;
      const pI = II.config.app.name,
        rI = pI ? function(II) {
          return null === uI || void 0 === uI ? void 0 : uI[`__faroGitHash_${II}`]
        }(pI) : void 0,
        mI = {
          sdk: {
            version: ii,
            name: "faro"
          },
          app: zJ({
            bundleId: pI && Sm(pI)
          }, void 0 !== rI ? {
            gitHash: rI
          } : {})
        },
        EI = null === (JI = II.config.sessionTracking) || void 0 === JI ? void 0 : JI.session;
      EI && II.api.setSession(EI), II.config.app && (mI.app = zJ(zJ({}, II.config.app), mI.app)), II.config.user && (mI.user = II.config.user), II.config.view && (mI.view = II.config.view), II.metas.add(mI, ...null !== (iI = II.config.metas) && void 0 !== iI ? iI : [])
    }
    var dm = class {
      constructor(II, JI) {
        var iI, pI;
        this.signalBuffer = [], this.itemLimit = null !== (iI = null === JI || void 0 === JI ? void 0 : JI.itemLimit) && void 0 !== iI ? iI : 50, this.sendTimeout = null !== (pI = null === JI || void 0 === JI ? void 0 : JI.sendTimeout) && void 0 !== pI ? pI : 250, this.paused = (null === JI || void 0 === JI ? void 0 : JI.paused) || !1, this.sendFn = II, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const JI = new Map;
        return II.forEach((II => {
          const iI = JSON.stringify(II.meta);
          let pI = JI.get(iI);
          pI = void 0 === pI ? [II] : [...pI, II], JI.set(iI, pI)
        })), Array.from(JI.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const II = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(II).forEach(this.sendFn)
        } catch (JI) {
          throw this.signalBuffer = [...II, ...this.signalBuffer], this.trimBufferToLimit(), JI
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function am(II, JI, iI, pI) {
      var rI;
      JI.debug("Initializing transports");
      const mI = [];
      let EI = [];
      const gI = II => {
        let JI = II;
        for (const pI of EI) {
          const II = JI.map(pI).filter(Boolean);
          if (0 === II.length) return [];
          JI = Om(II, iI)
        }
        return JI
      };
      let wI;
      (null === (rI = iI.batching) || void 0 === rI ? void 0 : rI.enabled) && (wI = new dm((II => {
        const iI = gI(II);
        if (0 !== iI.length)
          for (const pI of mI) JI.debug(`Transporting item using ${pI.name}\n`, iI), pI.isBatched() && pI.send(iI)
      }), {
        sendTimeout: iI.batching.sendTimeout,
        itemLimit: iI.batching.itemLimit,
        paused: iI.paused
      }));
      return {
        add: function() {
          JI.debug("Adding transports");
          for (var rI = arguments.length, EI = new Array(rI), gI = 0; gI < rI; gI++) EI[gI] = arguments[gI];
          EI.forEach((rI => {
            JI.debug(`Adding "${rI.name}" transport`), mI.some((II => II === rI)) ? JI.warn(`Transport ${rI.name} is already added`) : (rI.unpatchedConsole = II, rI.internalLogger = JI, rI.config = iI, rI.metas = pI, mI.push(rI))
          }))
        },
        addBeforeSendHooks: function() {
          JI.debug("Adding beforeSendHooks\n", EI);
          for (var II = arguments.length, iI = new Array(II), pI = 0; pI < II; pI++) iI[pI] = arguments[pI];
          iI.forEach((II => {
            II && EI.push(II)
          }))
        },
        getBeforeSendHooks: () => [...EI],
        execute: II => {
          var rI;
          if (!iI.paused && SJ(pI).shouldCapture()) {
            if (xI = II.meta, !fm.has(xI)) {
              var EI, MI, uI;
              const JI = null === (EI = pI.value.session) || void 0 === EI ? void 0 : EI.id,
                rI = tm(pI);
              if (iI.paused) return;
              const mI = zJ({}, II.meta);
              (null === (MI = mI.session) || void 0 === MI ? void 0 : MI.id) === JI && (null === (uI = rI.session) || void 0 === uI ? void 0 : uI.id) !== JI && (void 0 === rI.session ? delete mI.session : mI.session = rI.session), II = zJ(zJ({}, II), {}, {
                meta: sm(mI)
              })
            }
            var xI;
            (null === (rI = iI.batching) || void 0 === rI ? void 0 : rI.enabled) && (null === wI || void 0 === wI || wI.addItem(II)), (II => {
              var pI;
              if ((null === (pI = iI.batching) || void 0 === pI ? void 0 : pI.enabled) && mI.every((II => II.isBatched()))) return;
              const [rI] = gI([II]);
              if (void 0 !== rI)
                for (const gI of mI) {
                  var EI;
                  JI.debug(`Transporting item using ${gI.name}\n`, rI), gI.isBatched() ? (null === (EI = iI.batching) || void 0 === EI ? void 0 : EI.enabled) || gI.send([rI]) : gI.send(rI)
                }
            })(II)
          }
        },
        isPaused: () => iI.paused,
        pause: () => {
          JI.debug("Pausing transports"), null === wI || void 0 === wI || wI.pause(), iI.paused = !0
        },
        remove: function() {
          JI.debug("Removing transports");
          for (var II = arguments.length, iI = new Array(II), pI = 0; pI < II; pI++) iI[pI] = arguments[pI];
          iI.forEach((II => {
            JI.debug(`Removing "${II.name}" transport`);
            const iI = mI.indexOf(II); - 1 !== iI ? mI.splice(iI, 1) : JI.warn(`Transport "${II.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var II = arguments.length, iI = new Array(II), pI = 0; pI < II; pI++) iI[pI] = arguments[pI];
          JI.debug("Removing beforeSendHooks"), EI = EI.filter((II => !iI.includes(II)))
        },
        get transports() {
          return [...mI]
        },
        unpause: () => {
          JI.debug("Unpausing transports"), null === wI || void 0 === wI || wI.start(), iI.paused = !1
        }
      }
    }

    function Om(II, JI) {
      if (JI.preserveOriginalError)
        for (const iI of II) "exception" === iI.type && delete iI.payload.originalError;
      return II
    }
    let Ym = BJ;

    function Rm(II) {
      var JI;
      return Ym = null !== (JI = II.unpatchedConsole) && void 0 !== JI ? JI : Ym, Ym
    }
    let Qm, Um = YJ;

    function lm(II, JI) {
      return Um = Nm(II, JI.internalLoggerLevel), Um
    }

    function zm(II) {
      let {
        internalLogger: JI,
        config: iI,
        metas: pI,
        transports: rI,
        tracesApi: mI,
        userActionsApi: EI
      } = II;
      var gI;
      JI.debug("Initializing exceptions API");
      let wI = null;
      Qm = null !== (gI = iI.parseStacktrace) && void 0 !== gI ? gI : Qm;
      const MI = II => {
          JI.debug("Changing stacktrace parser"), Qm = null !== II && void 0 !== II ? II : Qm
        },
        {
          ignoreErrors: uI = [],
          preserveOriginalError: xI
        } = iI;
      return MI(iI.parseStacktrace), {
        changeStacktraceParser: MI,
        getStacktraceParser: () => Qm,
        pushError: function(II) {
          let {
            skipDedupe: gI,
            stackFrames: MI,
            type: kI,
            context: eI,
            spanContext: PI,
            timestampOverwriteMs: DI,
            originalError: LI,
            fingerprint: XI,
            fatal: HI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(II, JI) {
              const {
                message: iI,
                name: pI,
                stack: rI
              } = JI;
              return mI = II, EI = iI + " " + pI + " " + rI, mI.some((II => KI(II) ? EI.includes(II) : !!EI.match(II)));
              var mI, EI
            }(uI, null !== LI && void 0 !== LI ? LI : II)) try {
            var qI, hI;
            if (!SJ(pI).shouldCapture()) return;
            const uI = oJ(zJ(zJ({}, function(II) {
                let JI = II.cause;
                fI(JI) ? JI = II.cause.toString() : null !== JI && (FI(II.cause) || AI(II.cause)) ? JI = jJ(II.cause) : null != JI && (JI = II.cause.toString());
                return null == JI ? {} : {
                  cause: JI
                }
              }(null !== LI && void 0 !== LI ? LI : II)), null !== eI && void 0 !== eI ? eI : {})),
              KI = zJ(zJ(zJ(zJ({
                type: kI || II.name || "Error",
                value: II.message,
                timestamp: DI ? DJ(DI) : PJ(),
                trace: PI ? {
                  trace_id: PI.traceId,
                  span_id: PI.spanId
                } : mI.getTraceContext()
              }, RI(uI) ? {} : {
                context: uI
              }), xI ? {
                originalError: LI
              } : {}), XI ? {
                fingerprint: XI
              } : {}), void 0 !== HI ? {
                fatal: HI
              } : {});
            MI = null !== (qI = MI) && void 0 !== qI ? qI : II.stack ? null === Qm || void 0 === Qm ? void 0 : Qm(II).frames : void 0, (null === MI || void 0 === MI ? void 0 : MI.length) && (KI.stacktrace = {
              frames: MI
            });
            const yI = {
              type: KI.type,
              value: KI.value,
              stacktrace: KI.stacktrace,
              context: KI.context,
              fingerprint: KI.fingerprint,
              fatal: null !== (hI = KI.fatal) && void 0 !== hI && hI
            };
            if (!gI && iI.dedupe && !ZI(wI) && HJ(yI, wI)) return void JI.debug("Skipping error push because it is the same as the last one\n", KI);
            const cI = wI,
              nI = tm(pI);
            if (wI !== cI && !gI && iI.dedupe && HJ(yI, wI)) return;
            wI = yI;
            const CI = {
              meta: nI,
              payload: KI,
              type: "exception"
            };
            JI.debug("Pushing exception\n", CI), nr(EI.getActiveUserAction(), CI) || rI.execute(CI)
          } catch (yI) {
            JI.error("Error pushing event", yI)
          }
        }
      }
    }

    function Bm(II, JI, iI, pI, rI) {
      JI.debug("Initializing API");
      let mI = null;
      const EI = function(II) {
          let {
            transports: JI,
            internalLogger: iI,
            config: pI,
            pushEvent: rI
          } = II;
          var mI;
          const EI = null === (mI = pI.userActionsInstrumentation) || void 0 === mI ? void 0 : mI.excludeItem;
          let gI;
          const wI = () => gI;
          return {
            startUserAction: (II, pI, mI) => {
              if (void 0 === wI()) {
                const iI = new yr({
                  name: II,
                  transports: JI,
                  attributes: pI,
                  trigger: (null === mI || void 0 === mI ? void 0 : mI.triggerName) || "faroApiCall",
                  importance: (null === mI || void 0 === mI ? void 0 : mI.importance) || Zr.Normal,
                  trackUserActionsExcludeItem: EI,
                  pushEvent: rI
                });
                return iI.filter((II => [3, 2].includes(II))).first().subscribe((() => {
                  gI = void 0
                })), cr.notify({
                  type: hr,
                  userAction: iI,
                  initialActivityTimeout: null === mI || void 0 === mI ? void 0 : mI.initialActivityTimeout
                }), gI = iI, gI
              }
              iI.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: wI
          }
        }({
          transports: rI,
          config: iI,
          internalLogger: JI,
          pushEvent: (II, iI, pI, rI) => {
            mI ? mI(II, iI, pI, rI) : JI.warn("pushEventImpl is not initialized. Event dropped:", {
              name: II,
              attributes: iI,
              domain: pI,
              options: rI
            })
          }
        }),
        gI = function(II, JI, iI, pI, rI) {
          let mI;
          return JI.debug("Initializing traces API"), {
            getOTEL: () => mI,
            getTraceContext: () => {
              const II = null === mI || void 0 === mI ? void 0 : mI.trace.getSpanContext(mI.context.active());
              return II ? {
                trace_id: II.traceId,
                span_id: II.spanId
              } : void 0
            },
            initOTEL: (II, iI) => {
              JI.debug("Initializing OpenTelemetry"), mI = {
                trace: II,
                context: iI
              }
            },
            isOTELInitialized: () => !!mI,
            pushTraces: II => {
              try {
                if (!SJ(pI).shouldCapture()) return;
                const iI = {
                  type: "trace",
                  payload: II,
                  meta: tm(pI)
                };
                JI.debug("Pushing trace\n", iI), rI.execute(iI)
              } catch (iI) {
                JI.error("Error pushing trace\n", iI)
              }
            }
          }
        }(0, JI, 0, pI, rI),
        wI = {
          unpatchedConsole: II,
          internalLogger: JI,
          userActionsApi: EI,
          config: iI,
          metas: pI,
          transports: rI,
          tracesApi: gI
        },
        MI = function(II) {
          let {
            internalLogger: JI,
            config: iI,
            metas: pI,
            transports: rI,
            tracesApi: mI,
            userActionsApi: EI
          } = II, gI = null;
          return {
            pushEvent: function(II, wI, MI) {
              let {
                skipDedupe: uI,
                spanContext: xI,
                timestampOverwriteMs: kI,
                customPayloadTransformer: eI = II => II
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!SJ(pI).shouldCapture()) return;
                const PI = oJ(wI),
                  DI = eI({
                    name: II,
                    domain: null !== MI && void 0 !== MI ? MI : iI.eventDomain,
                    attributes: RI(PI) ? void 0 : PI,
                    timestamp: kI ? DJ(kI) : PJ(),
                    trace: xI ? {
                      trace_id: xI.traceId,
                      span_id: xI.spanId
                    } : mI.getTraceContext()
                  }),
                  LI = {
                    name: DI.name,
                    attributes: DI.attributes,
                    domain: DI.domain
                  };
                if (!uI && iI.dedupe && !ZI(gI) && HJ(LI, gI)) return void JI.debug("Skipping event push because it is the same as the last one\n", DI);
                const XI = gI,
                  HI = tm(pI);
                if (gI !== XI && !uI && iI.dedupe && HJ(LI, gI)) return;
                gI = LI;
                const qI = {
                  meta: HI,
                  payload: DI,
                  type: "event"
                };
                JI.debug("Pushing event\n", qI), nr(EI.getActiveUserAction(), qI) || rI.execute(qI)
              } catch (PI) {
                JI.error("Error pushing event", PI)
              }
            }
          }
        }(wI);
      return mI = MI.pushEvent, zJ(zJ(zJ(zJ(zJ(zJ(zJ({}, gI), zm(wI)), function(II) {
        let JI, iI, pI, rI, {
          internalLogger: mI,
          metas: EI
        } = II;
        mI.debug("Initializing meta API");
        const gI = II => {
            iI && EI.remove(iI), iI = {
              user: II
            }, EI.add(iI)
          },
          wI = (II, iI) => {
            var pI;
            const rI = null === iI || void 0 === iI ? void 0 : iI.overrides,
              mI = rI ? {
                overrides: zJ(zJ({}, null === JI || void 0 === JI || null === (pI = JI.session) || void 0 === pI ? void 0 : pI.overrides), rI)
              } : {};
            JI && EI.remove(JI), JI = {
              session: zJ(zJ({}, RI(II) ? void 0 : II), mI)
            }, EI.add(JI)
          },
          MI = (II, JI) => {
            SJ(EI).notifySessionUpdate({
              type: "replace",
              session: II,
              overrides: null === JI || void 0 === JI ? void 0 : JI.overrides
            }), wI(II, JI)
          },
          uI = () => EI.value.session,
          xI = () => EI.value.page;
        return {
          setUser: gI,
          resetUser: gI,
          setSession: MI,
          resetSession: MI,
          getSession: uI,
          setView: (II, JI) => {
            var iI;
            if ((null === JI || void 0 === JI ? void 0 : JI.overrides) && (SJ(EI).notifySessionUpdate({
                type: "overrides",
                overrides: JI.overrides
              }), wI(uI(), {
                overrides: JI.overrides
              })), (null === pI || void 0 === pI || null === (iI = pI.view) || void 0 === iI ? void 0 : iI.name) === (null === II || void 0 === II ? void 0 : II.name)) return;
            const rI = pI;
            pI = {
              view: II
            }, EI.add(pI), rI && EI.remove(rI)
          },
          getView: () => EI.value.view,
          setPage: II => {
            var JI;
            const iI = KI(II) ? zJ(zJ({}, null !== (JI = null === rI || void 0 === rI ? void 0 : rI.page) && void 0 !== JI ? JI : xI()), {}, {
              id: II
            }) : II;
            rI && EI.remove(rI), rI = {
              page: iI
            }, EI.add(rI)
          },
          getPage: xI
        }
      }(wI)), function(II) {
        let {
          internalLogger: JI,
          config: iI,
          metas: pI,
          transports: rI,
          tracesApi: mI,
          userActionsApi: EI
        } = II;
        var gI;
        JI.debug("Initializing logs API");
        let wI = null;
        const MI = null !== (gI = iI.logArgsSerializer) && void 0 !== gI ? gI : Wi;
        return {
          pushLog: function(II) {
            let {
              context: gI,
              level: uI,
              skipDedupe: xI,
              spanContext: kI,
              timestampOverwriteMs: eI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!SJ(pI).shouldCapture()) return;
              const PI = oJ(gI),
                DI = {
                  message: MI(II),
                  level: null !== uI && void 0 !== uI ? uI : "log",
                  context: RI(PI) ? void 0 : PI,
                  timestamp: eI ? DJ(eI) : PJ(),
                  trace: kI ? {
                    trace_id: kI.traceId,
                    span_id: kI.spanId
                  } : mI.getTraceContext()
                },
                LI = {
                  message: DI.message,
                  level: DI.level,
                  context: DI.context
                };
              if (!xI && iI.dedupe && !ZI(wI) && HJ(LI, wI)) return void JI.debug("Skipping log push because it is the same as the last one\n", DI);
              const XI = wI,
                HI = tm(pI);
              if (wI !== XI && !xI && iI.dedupe && HJ(LI, wI)) return;
              wI = LI;
              const qI = {
                type: "log",
                payload: DI,
                meta: HI
              };
              JI.debug("Pushing log\n", qI), nr(EI.getActiveUserAction(), qI) || rI.execute(qI)
            } catch (PI) {
              JI.error("Error pushing log\n", PI)
            }
          }
        }
      }(wI)), function(II) {
        let {
          internalLogger: JI,
          config: iI,
          metas: pI,
          transports: rI,
          tracesApi: mI,
          userActionsApi: EI
        } = II;
        JI.debug("Initializing measurements API");
        let gI = null;
        return {
          pushMeasurement: function(II) {
            let {
              skipDedupe: wI,
              context: MI,
              spanContext: uI,
              timestampOverwriteMs: xI
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!SJ(pI).shouldCapture()) return;
              const kI = oJ(MI),
                eI = zJ(zJ({}, II), {}, {
                  trace: uI ? {
                    trace_id: uI.traceId,
                    span_id: uI.spanId
                  } : mI.getTraceContext(),
                  timestamp: xI ? DJ(xI) : PJ(),
                  context: RI(kI) ? void 0 : kI
                }),
                PI = {
                  type: eI.type,
                  values: eI.values,
                  context: eI.context
                };
              if (!wI && iI.dedupe && !ZI(gI) && HJ(PI, gI)) return void JI.debug("Skipping measurement push because it is the same as the last one\n", eI);
              const DI = gI,
                LI = tm(pI);
              if (gI !== DI && !wI && iI.dedupe && HJ(PI, gI)) return;
              gI = PI;
              const XI = {
                type: "measurement",
                payload: eI,
                meta: LI
              };
              JI.debug("Pushing measurement\n", XI), nr(EI.getActiveUserAction(), XI) || rI.execute(XI)
            } catch (kI) {
              JI.error("Error pushing measurement\n", kI)
            }
          }
        }
      }(wI)), MI), EI)
    }

    function IE(II) {
      const JI = Rm(II),
        iI = lm(JI, II);
      if (PI() && !II.isolate) return void iI.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      iI.debug("Initializing");
      const pI = function(II, JI) {
          let iI, pI = [],
            rI = [],
            mI = [],
            EI = 0,
            gI = 0;
          const wI = () => pI.reduce(((II, JI) => Object.assign(II, NI(JI) ? JI() : JI)), {}),
            MI = () => {
              if (rI.length) {
                const II = wI();
                rI.forEach((JI => JI(II)))
              }
            };
          return {
            add: function() {
              for (var II = arguments.length, iI = new Array(II), rI = 0; rI < II; rI++) iI[rI] = arguments[rI];
              JI.debug("Adding metas\n", iI), pI.push(...iI), MI()
            },
            remove: function() {
              for (var II = arguments.length, iI = new Array(II), rI = 0; rI < II; rI++) iI[rI] = arguments[rI];
              JI.debug("Removing metas\n", iI), pI = pI.filter((II => !iI.includes(II))), MI()
            },
            addListener: II => {
              JI.debug("Adding metas listener\n", II), rI.push(II)
            },
            removeListener: II => {
              JI.debug("Removing metas listener\n", II), rI = rI.filter((JI => JI !== II))
            },
            capture: II => {
              var JI;
              const pI = void 0 !== iI,
                rI = null !== (JI = iI) && void 0 !== JI ? JI : mI;
              pI || (iI = rI, EI = 0, gI = rI.length);
              try {
                for (; EI < gI;) {
                  const II = rI[EI++];
                  null === II || void 0 === II || II()
                }
                const JI = sm(wI());
                return null === II || void 0 === II || II(), JI
              } finally {
                pI || (iI = void 0)
              }
            },
            addCaptureListener: II => {
              mI.push(II)
            },
            removeCaptureListener: II => {
              mI = mI.filter((JI => JI !== II))
            },
            get value() {
              return wI()
            }
          }
        }(0, iI),
        rI = am(JI, iI, II, pI),
        mI = Bm(JI, iI, II, pI, rI),
        EI = function(II, JI, iI, pI, rI, mI) {
          JI.debug("Initializing instrumentations");
          const EI = [];
          return {
            add: function() {
              JI.debug("Adding instrumentations");
              for (var gI = arguments.length, wI = new Array(gI), MI = 0; MI < gI; MI++) wI[MI] = arguments[MI];
              wI.forEach((gI => {
                JI.debug(`Adding "${gI.name}" instrumentation`), EI.some((II => II.name === gI.name)) ? JI.warn(`Instrumentation ${gI.name} is already added`) : (gI.unpatchedConsole = II, gI.internalLogger = JI, gI.config = iI, gI.metas = pI, gI.transports = rI, gI.api = mI, EI.push(gI), gI.initialize())
              }))
            },
            get instrumentations() {
              return [...EI]
            },
            remove: function() {
              JI.debug("Removing instrumentations");
              for (var II = arguments.length, iI = new Array(II), pI = 0; pI < II; pI++) iI[pI] = arguments[pI];
              iI.forEach((II => {
                var iI, pI;
                JI.debug(`Removing "${II.name}" instrumentation`);
                const rI = EI.reduce(((JI, iI, pI) => null === JI && iI.name === II.name ? pI : null), null);
                null !== rI ? (null === (iI = (pI = EI[rI]).destroy) || void 0 === iI || iI.call(pI), EI.splice(rI, 1)) : JI.warn(`Instrumentation "${II.name}" is not added`)
              }))
            }
          }
        }(JI, iI, II, pI, rI, mI),
        gI = LI(JI, iI, II, pI, rI, mI, EI);
      return Tm(gI),
        function(II) {
          II.transports.add(...II.config.transports), II.transports.addBeforeSendHooks(II.config.beforeSend)
        }(gI),
        function(II) {
          II.instrumentations.add(...II.config.instrumentations)
        }(gI), gI
    }

    function JE(II) {
      const JI = Wm(II);
      if (JI) return IE(JI)
    }
  },
  9972: function(II, JI, iI) {
    var pI;
    ! function(rI, mI) {
      var EI = "function",
        gI = "undefined",
        wI = "object",
        MI = "string",
        uI = "major",
        xI = "model",
        kI = "name",
        eI = "type",
        PI = "vendor",
        DI = "version",
        LI = "architecture",
        XI = "console",
        HI = "mobile",
        qI = "tablet",
        hI = "smarttv",
        ZI = "wearable",
        KI = "embedded",
        yI = "Amazon",
        cI = "Apple",
        nI = "ASUS",
        CI = "BlackBerry",
        FI = "Browser",
        NI = "Chrome",
        AI = "Firefox",
        VI = "Google",
        bI = "Honor",
        WI = "Huawei",
        GI = "LG",
        jI = "Microsoft",
        oI = "Motorola",
        fI = "Nvidia",
        sI = "OnePlus",
        tI = "Opera",
        SI = "OPPO",
        TI = "Samsung",
        dI = "Sharp",
        aI = "Sony",
        OI = "Xiaomi",
        YI = "Zebra",
        RI = "Facebook",
        QI = "Chromium OS",
        UI = "Mac OS",
        lI = " Browser",
        vI = function(II) {
          for (var JI = {}, iI = 0; iI < II.length; iI++) JI[II[iI].toUpperCase()] = II[iI];
          return JI
        },
        zI = function(II, JI) {
          return typeof II === MI && -1 !== BI(JI).indexOf(BI(II))
        },
        BI = function(II) {
          return II.toLowerCase()
        },
        IJ = function(II, JI) {
          if (typeof II === MI) return II = II.replace(/^\s\s*/, ""), typeof JI === gI ? II : II.substring(0, 500)
        },
        JJ = function(II, JI) {
          for (var iI, pI, rI, gI, MI, uI, xI = 0; xI < JI.length && !MI;) {
            var kI = JI[xI],
              eI = JI[xI + 1];
            for (iI = pI = 0; iI < kI.length && !MI && kI[iI];)
              if (MI = kI[iI++].exec(II))
                for (rI = 0; rI < eI.length; rI++) uI = MI[++pI], typeof(gI = eI[rI]) === wI && gI.length > 0 ? 2 === gI.length ? typeof gI[1] == EI ? this[gI[0]] = gI[1].call(this, uI) : this[gI[0]] = gI[1] : 3 === gI.length ? typeof gI[1] !== EI || gI[1].exec && gI[1].test ? this[gI[0]] = uI ? uI.replace(gI[1], gI[2]) : mI : this[gI[0]] = uI ? gI[1].call(this, uI, gI[2]) : mI : 4 === gI.length && (this[gI[0]] = uI ? gI[3].call(this, uI.replace(gI[1], gI[2])) : mI) : this[gI] = uI || mI;
            xI += 2
          }
        },
        iJ = function(II, JI) {
          for (var iI in JI)
            if (typeof JI[iI] === wI && JI[iI].length > 0) {
              for (var pI = 0; pI < JI[iI].length; pI++)
                if (zI(JI[iI][pI], II)) return "?" === iI ? mI : iI
            } else if (zI(JI[iI], II)) return "?" === iI ? mI : iI;
          return JI.hasOwnProperty("*") ? JI["*"] : II
        },
        pJ = {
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
        rJ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [DI, [kI, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [DI, [kI, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [kI, DI],
            [/opios[\/ ]+([\w\.]+)/i],
            [DI, [kI, tI + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [DI, [kI, tI + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [DI, [kI, tI]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [DI, [kI, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [DI, [kI, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [kI, DI],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [DI, [kI, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [DI, [kI, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [DI, [kI, "UC" + FI]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [DI, [kI, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [DI, [kI, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [DI, [kI, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [DI, [kI, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [DI, [kI, "Smart Lenovo " + FI]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [kI, /(.+)/, "$1 Secure " + FI], DI
            ],
            [/\bfocus\/([\w\.]+)/i],
            [DI, [kI, AI + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [DI, [kI, tI + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [DI, [kI, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [DI, [kI, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [DI, [kI, tI + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [DI, [kI, "MIUI" + lI]],
            [/fxios\/([\w\.-]+)/i],
            [DI, [kI, AI]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [DI, [kI, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [kI, /(.+)/, "$1Browser"], DI
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [kI, /(.+)/, "$1" + lI], DI
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [DI, [kI, TI + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [DI, [kI, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [kI, "Sogou Mobile"], DI
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [kI, DI],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [kI],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [DI, kI],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [kI, RI], DI
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [kI, DI],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [DI, [kI, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [DI, [kI, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [DI, [kI, NI + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [kI, NI + " WebView"], DI
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [DI, [kI, "Android " + FI]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [kI, DI],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [DI, [kI, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [DI, kI],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [kI, [DI, iJ, {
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
            [kI, DI],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [kI, "Netscape"], DI
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [kI, DI],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [DI, [kI, AI + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [kI, [DI, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [kI, [DI, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [LI, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [LI, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [LI, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [LI, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [LI, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [LI, /ower/, "", BI]
            ],
            [/ sun4\w[;\)]/i],
            [
              [LI, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [LI, BI]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [xI, [PI, TI],
              [eI, qI]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [xI, [PI, TI],
              [eI, HI]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [xI, [PI, cI],
              [eI, HI]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [xI, [PI, cI],
              [eI, qI]
            ],
            [/(macintosh);/i],
            [xI, [PI, cI]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [xI, [PI, dI],
              [eI, HI]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [xI, [PI, bI],
              [eI, qI]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [xI, [PI, bI],
              [eI, HI]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [xI, [PI, WI],
              [eI, qI]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [xI, [PI, WI],
              [eI, HI]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [xI, /_/g, " "],
              [PI, OI],
              [eI, qI]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [xI, /_/g, " "],
              [PI, OI],
              [eI, HI]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [xI, [PI, SI],
              [eI, HI]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [xI, [PI, iJ, {
                OnePlus: ["304", "403", "203"],
                "*": SI
              }],
              [eI, qI]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [xI, [PI, "Vivo"],
              [eI, HI]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [xI, [PI, "Realme"],
              [eI, HI]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [xI, [PI, oI],
              [eI, HI]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [xI, [PI, oI],
              [eI, qI]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [xI, [PI, GI],
              [eI, qI]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [xI, [PI, GI],
              [eI, HI]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [xI, [PI, "Lenovo"],
              [eI, qI]
            ],
            [/(nokia) (t[12][01])/i],
            [PI, xI, [eI, qI]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [xI, /_/g, " "],
              [eI, HI],
              [PI, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [xI, [PI, VI],
              [eI, qI]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [xI, [PI, VI],
              [eI, HI]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [xI, [PI, aI],
              [eI, HI]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [xI, "Xperia Tablet"],
              [PI, aI],
              [eI, qI]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [xI, [PI, sI],
              [eI, HI]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [xI, [PI, yI],
              [eI, qI]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [xI, /(.+)/g, "Fire Phone $1"],
              [PI, yI],
              [eI, HI]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [xI, PI, [eI, qI]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [xI, [PI, CI],
              [eI, HI]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [xI, [PI, nI],
              [eI, qI]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [xI, [PI, nI],
              [eI, HI]
            ],
            [/(nexus 9)/i],
            [xI, [PI, "HTC"],
              [eI, qI]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [PI, [xI, /_/g, " "],
              [eI, HI]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [xI, [PI, "TCL"],
              [eI, qI]
            ],
            [/(itel) ((\w+))/i],
            [
              [PI, BI], xI, [eI, iJ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [xI, [PI, "Acer"],
              [eI, qI]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [xI, [PI, "Meizu"],
              [eI, HI]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [xI, [PI, "Ulefone"],
              [eI, HI]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [xI, [PI, "Energizer"],
              [eI, HI]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [xI, [PI, "Cat"],
              [eI, HI]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [xI, [PI, "Smartfren"],
              [eI, HI]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [xI, [PI, "Nothing"],
              [eI, HI]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [xI, [PI, "Archos"],
              [eI, qI]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [xI, [PI, "Archos"],
              [eI, HI]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [PI, xI, [eI, qI]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [PI, xI, [eI, HI]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [PI, xI, [eI, qI]],
            [/(surface duo)/i],
            [xI, [PI, jI],
              [eI, qI]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [xI, [PI, "Fairphone"],
              [eI, HI]
            ],
            [/(u304aa)/i],
            [xI, [PI, "AT&T"],
              [eI, HI]
            ],
            [/\bsie-(\w*)/i],
            [xI, [PI, "Siemens"],
              [eI, HI]
            ],
            [/\b(rct\w+) b/i],
            [xI, [PI, "RCA"],
              [eI, qI]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [xI, [PI, "Dell"],
              [eI, qI]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [xI, [PI, "Verizon"],
              [eI, qI]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [xI, [PI, "Barnes & Noble"],
              [eI, qI]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [xI, [PI, "NuVision"],
              [eI, qI]
            ],
            [/\b(k88) b/i],
            [xI, [PI, "ZTE"],
              [eI, qI]
            ],
            [/\b(nx\d{3}j) b/i],
            [xI, [PI, "ZTE"],
              [eI, HI]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [xI, [PI, "Swiss"],
              [eI, HI]
            ],
            [/\b(zur\d{3}) b/i],
            [xI, [PI, "Swiss"],
              [eI, qI]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [xI, [PI, "Zeki"],
              [eI, qI]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [PI, "Dragon Touch"], xI, [eI, qI]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [xI, [PI, "Insignia"],
              [eI, qI]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [xI, [PI, "NextBook"],
              [eI, qI]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [PI, "Voice"], xI, [eI, HI]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [PI, "LvTel"], xI, [eI, HI]
            ],
            [/\b(ph-1) /i],
            [xI, [PI, "Essential"],
              [eI, HI]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [xI, [PI, "Envizen"],
              [eI, qI]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [xI, [PI, "MachSpeed"],
              [eI, qI]
            ],
            [/\btu_(1491) b/i],
            [xI, [PI, "Rotor"],
              [eI, qI]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [xI, [PI, fI],
              [eI, qI]
            ],
            [/(sprint) (\w+)/i],
            [PI, xI, [eI, HI]],
            [/(kin\.[onetw]{3})/i],
            [
              [xI, /\./g, " "],
              [PI, jI],
              [eI, HI]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [xI, [PI, YI],
              [eI, qI]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [xI, [PI, YI],
              [eI, HI]
            ],
            [/smart-tv.+(samsung)/i],
            [PI, [eI, hI]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [xI, /^/, "SmartTV"],
              [PI, TI],
              [eI, hI]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [PI, GI],
              [eI, hI]
            ],
            [/(apple) ?tv/i],
            [PI, [xI, cI + " TV"],
              [eI, hI]
            ],
            [/crkey/i],
            [
              [xI, NI + "cast"],
              [PI, VI],
              [eI, hI]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [xI, [PI, yI],
              [eI, hI]
            ],
            [/(shield \w+ tv)/i],
            [xI, [PI, fI],
              [eI, hI]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [xI, [PI, dI],
              [eI, hI]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [xI, [PI, aI],
              [eI, hI]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [xI, [PI, OI],
              [eI, hI]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [PI, xI, [eI, hI]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [PI, IJ],
              [xI, IJ],
              [eI, hI]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [xI, [eI, hI]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [eI, hI]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [PI, xI, [eI, XI]],
            [/droid.+; (shield)( bui|\))/i],
            [xI, [PI, fI],
              [eI, XI]
            ],
            [/(playstation \w+)/i],
            [xI, [PI, aI],
              [eI, XI]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [xI, [PI, jI],
              [eI, XI]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [xI, [PI, TI],
              [eI, ZI]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [PI, xI, [eI, ZI]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [xI, [PI, SI],
              [eI, ZI]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [xI, [PI, cI],
              [eI, ZI]
            ],
            [/(opwwe\d{3})/i],
            [xI, [PI, sI],
              [eI, ZI]
            ],
            [/(moto 360)/i],
            [xI, [PI, oI],
              [eI, ZI]
            ],
            [/(smartwatch 3)/i],
            [xI, [PI, aI],
              [eI, ZI]
            ],
            [/(g watch r)/i],
            [xI, [PI, GI],
              [eI, ZI]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [xI, [PI, YI],
              [eI, ZI]
            ],
            [/droid.+; (glass) \d/i],
            [xI, [PI, VI],
              [eI, ZI]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [PI, xI, [eI, ZI]],
            [/; (quest( \d| pro)?)/i],
            [xI, [PI, RI],
              [eI, ZI]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [PI, [eI, KI]],
            [/(aeobc)\b/i],
            [xI, [PI, yI],
              [eI, KI]
            ],
            [/(homepod).+mac os/i],
            [xI, [PI, cI],
              [eI, KI]
            ],
            [/windows iot/i],
            [
              [eI, KI]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [xI, [eI, HI]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [xI, [eI, qI]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [eI, qI]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [eI, HI]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [xI, [PI, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [DI, [kI, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [kI, DI],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [DI, [kI, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [kI, DI],
            [/ladybird\//i],
            [
              [kI, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [DI, kI]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [kI, DI],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [kI, [DI, iJ, pJ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [DI, iJ, pJ],
              [kI, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [DI, /_/g, "."],
              [kI, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [kI, UI],
              [DI, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [DI, kI],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [kI, /(.+)/, "$1 Touch"], DI
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [kI, DI],
            [/\(bb(10);/i],
            [DI, [kI, CI]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [DI, [kI, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [DI, [kI, AI + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [DI, [kI, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [DI, [kI, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [DI, [kI, NI + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [kI, QI], DI
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [kI, DI],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [kI, "Solaris"], DI
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [kI, DI]
          ]
        },
        mJ = function(II, JI) {
          if (typeof II === wI && (JI = II, II = mI), !(this instanceof mJ)) return new mJ(II, JI).getResult();
          var iI = typeof rI !== gI && rI.navigator ? rI.navigator : mI,
            pI = II || (iI && iI.userAgent ? iI.userAgent : ""),
            XI = iI && iI.userAgentData ? iI.userAgentData : mI,
            hI = JI ? function(II, JI) {
              var iI = {};
              for (var pI in II) JI[pI] && JI[pI].length % 2 === 0 ? iI[pI] = JI[pI].concat(II[pI]) : iI[pI] = II[pI];
              return iI
            }(rJ, JI) : rJ,
            ZI = iI && iI.userAgent == pI;
          return this.getBrowser = function() {
            var II, JI = {};
            return JI[kI] = mI, JI[DI] = mI, JJ.call(JI, pI, hI.browser), JI[uI] = typeof(II = JI[DI]) === MI ? II.replace(/[^\d\.]/g, "").split(".")[0] : mI, ZI && iI && iI.brave && typeof iI.brave.isBrave == EI && (JI[kI] = "Brave"), JI
          }, this.getCPU = function() {
            var II = {};
            return II[LI] = mI, JJ.call(II, pI, hI.cpu), II
          }, this.getDevice = function() {
            var II = {};
            return II[PI] = mI, II[xI] = mI, II[eI] = mI, JJ.call(II, pI, hI.device), ZI && !II[eI] && XI && XI.mobile && (II[eI] = HI), ZI && "Macintosh" == II[xI] && iI && typeof iI.standalone !== gI && iI.maxTouchPoints && iI.maxTouchPoints > 2 && (II[xI] = "iPad", II[eI] = qI), II
          }, this.DH = function() {
            var II = {};
            return II[kI] = mI, II[DI] = mI, JJ.call(II, pI, hI.engine), II
          }, this.getOS = function() {
            var II = {};
            return II[kI] = mI, II[DI] = mI, JJ.call(II, pI, hI.os), ZI && !II[kI] && XI && XI.platform && "Unknown" != XI.platform && (II[kI] = XI.platform.replace(/chrome os/i, QI).replace(/macos/i, UI)), II
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.DH(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return pI
          }, this.setUA = function(II) {
            return pI = typeof II === MI && II.length > 500 ? IJ(II, 500) : II, this
          }, this.setUA(pI), this
        };
      mJ.VERSION = "1.0.41", mJ.BROWSER = vI([kI, DI, uI]), mJ.CPU = vI([LI]), mJ.DEVICE = vI([xI, PI, eI, XI, HI, hI, qI, ZI, KI]), mJ.ENGINE = mJ.OS = vI([kI, DI]), typeof JI !== gI ? (II.exports && (JI = II.exports = mJ), JI.UAParser = mJ) : iI.amdO ? (pI = function() {
        return mJ
      }.call(JI, iI, JI, II)) === mI || (II.exports = pI) : typeof rI !== gI && (rI.UAParser = mJ);
      var EJ = typeof rI !== gI && (rI.jQuery || rI.Zepto);
      if (EJ && !EJ.ua) {
        var gJ = new mJ;
        EJ.ua = gJ.getResult(), EJ.ua.get = function() {
          return gJ.getUA()
        }, EJ.ua.set = function(II) {
          gJ.setUA(II);
          var JI = gJ.getResult();
          for (var iI in JI) EJ.ua[iI] = JI[iI]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);