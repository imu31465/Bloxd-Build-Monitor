export const id = 38;
export const ids = [38];
export const modules = {
  7756: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BaseExtension: () => Jc,
      BaseInstrumentation: () => Zc,
      BaseTransport: () => os,
      CSPInstrumentation: () => Hs,
      ConsoleInstrumentation: () => Vc,
      ConsoleTransport: () => sn,
      EVENT_CLICK: () => jZ,
      EVENT_NAVIGATION: () => IZ,
      EVENT_ROUTE_CHANGE: () => HZ,
      EVENT_SESSION_EXTEND: () => bZ,
      EVENT_SESSION_RESUME: () => AZ,
      EVENT_SESSION_START: () => LZ,
      EVENT_VIEW_CHANGED: () => wZ,
      ErrorsInstrumentation: () => kc,
      FetchTransport: () => An,
      InternalLoggerLevel: () => DZ,
      LogLevel: () => jc,
      MAX_SESSION_PERSISTENCE_TIME: () => xJ,
      NavigationInstrumentation: () => Ns,
      Observable: () => qc,
      PerformanceInstrumentation: () => re,
      PersistentSessionsManager: () => YZ,
      SESSION_EXPIRATION_TIME: () => nJ,
      SESSION_INACTIVITY_TIME: () => WJ,
      STORAGE_KEY: () => sJ,
      SessionInstrumentation: () => ec,
      TransportItemType: () => Jn,
      UserActionInstrumentation: () => Es,
      UserActionState: () => ts,
      VERSION: () => cc,
      ViewInstrumentation: () => Mc,
      VolatileSessionsManager: () => uZ,
      WebVitalsInstrumentation: () => Ge,
      allLogLevels: () => wc,
      browserMeta: () => fs,
      buildStackFrame: () => sc,
      captureMetas: () => On,
      createInternalLogger: () => vn,
      createPromiseBuffer: () => tn,
      createSession: () => Us,
      deepEqual: () => qZ,
      defaultEventDomain: () => eJ,
      defaultExceptionType: () => Ec,
      defaultGlobalObjectKey: () => zn,
      defaultInternalLoggerLevel: () => rZ,
      defaultLogLevel: () => Ic,
      faro: () => tJ,
      genShortID: () => pZ,
      getCurrentTimestamp: () => CZ,
      getDataFromSafariExtensions: () => Sc,
      getIgnoreUrls: () => mJ,
      getInternalFaroFromGlobalObject: () => SJ,
      getStackFramesFromError: () => Cc,
      getTransportBody: () => en,
      getUrlFromResource: () => XJ,
      getWebInstrumentations: () => ys,
      globalObject: () => iJ,
      initializeFaro: () => cW,
      internalGlobalObjectKey: () => hJ,
      isArray: () => zJ,
      isBoolean: () => EJ,
      isDomError: () => OJ,
      isDomException: () => KJ,
      isElement: () => NJ,
      isElementDefined: () => lJ,
      Yh: () => rJ,
      isError: () => YJ,
      isErrorDefined: () => MJ,
      isErrorEvent: () => uJ,
      isEvent: () => dJ,
      isEventDefined: () => kJ,
      isFunction: () => vJ,
      isInstanceOf: () => jJ,
      isInt: () => bJ,
      isInternalFaroOnGlobalObject: () => CJ,
      isMap: () => DJ,
      isMapDefined: () => yJ,
      isNull: () => wJ,
      isNumber: () => AJ,
      isObject: () => aJ,
      isPrimitive: () => GJ,
      isRegExp: () => QJ,
      isString: () => LJ,
      isSymbol: () => HJ,
      isSyntheticEvent: () => BJ,
      isThenable: () => VJ,
      isToString: () => qJ,
      isTypeof: () => pJ,
      isUndefined: () => IJ,
      makeCoreConfig: () => Gn,
      noop: () => yZ,
      osMeta: () => Xs,
      parseStacktrace: () => tc,
      sdkMeta: () => Ts,
      setInternalFaroOnGlobalObject: () => RJ,
      transportItemTypeToBodyKey: () => Zn,
      unknownString: () => dc,
      userActionDataAttribute: () => me,
      userActionTimeoutDataAttribute: () => fe
    });
    const eJ = "browser",
      sJ = "com.grafana.faro.session",
      nJ = 144e5,
      WJ = 9e5,
      PJ = 1e3,
      xJ = WJ,
      FJ = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: xJ
      };
    const iJ = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof cJ.g ? cJ.g : "undefined" !== typeof self ? self : void 0;
    const hJ = "_faroInternal";

    function SJ() {
      return iJ[hJ]
    }

    function RJ(JJ) {
      JJ.config.isolate ? JJ.internalLogger.debug("Skipping registering internal Faro instance on global object") : (JJ.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(iJ, hJ, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: JJ
      }))
    }

    function CJ() {
      return hJ in iJ
    }
    let tJ = {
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

    function gJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      return ZJ.debug("Initializing Faro"), tJ = {
          api: nJ,
          config: cJ,
          instrumentations: WJ,
          internalLogger: ZJ,
          metas: eJ,
          pause: sJ.pause,
          transports: sJ,
          unpatchedConsole: JJ,
          unpause: sJ.unpause
        }, RJ(tJ),
        function(JJ) {
          if (JJ.config.preventGlobalExposure) JJ.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (JJ.internalLogger.debug(`Registering public faro reference in the global scope using "${JJ.config.globalObjectKey}" key`), JJ.config.globalObjectKey in iJ) return void JJ.internalLogger.warn(`Skipping global registration due to key "${JJ.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(iJ, JJ.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: JJ
            })
          }
        }(tJ), tJ
    }

    function pJ(JJ, ZJ) {
      return typeof JJ === ZJ
    }

    function qJ(JJ, ZJ) {
      return Object.prototype.toString.call(JJ) === `[object ${ZJ}]`
    }

    function jJ(JJ, ZJ) {
      try {
        return JJ instanceof ZJ
      } catch (cJ) {
        return !1
      }
    }
    const IJ = JJ => pJ(JJ, "undefined"),
      wJ = JJ => pJ(JJ, "null"),
      LJ = JJ => pJ(JJ, "string"),
      AJ = JJ => pJ(JJ, "number") && !isNaN(JJ) || pJ(JJ, "bigint"),
      bJ = JJ => AJ(JJ) && Number.isInteger(JJ),
      EJ = JJ => pJ(JJ, "boolean"),
      HJ = JJ => pJ(JJ, "symbol"),
      aJ = JJ => !wJ(JJ) && pJ(JJ, "object"),
      vJ = JJ => pJ(JJ, "function"),
      zJ = JJ => qJ(JJ, "Array"),
      QJ = JJ => qJ(JJ, "RegExp"),
      VJ = JJ => vJ(null === JJ || void 0 === JJ ? void 0 : JJ.then),
      GJ = JJ => !aJ(JJ) && !vJ(JJ),
      kJ = "undefined" !== typeof Event,
      dJ = JJ => kJ && jJ(JJ, Event),
      MJ = "undefined" !== typeof Error,
      YJ = JJ => MJ && jJ(JJ, Error),
      uJ = JJ => qJ(JJ, "ErrorEvent"),
      OJ = JJ => qJ(JJ, "DOMError"),
      KJ = JJ => qJ(JJ, "DOMException"),
      lJ = "undefined" !== typeof Element,
      NJ = JJ => lJ && jJ(JJ, Element),
      yJ = "undefined" !== typeof Map,
      DJ = JJ => yJ && jJ(JJ, Map),
      BJ = JJ => aJ(JJ) && "nativeEvent" in JJ && "preventDefault" in JJ && "stopPropagation" in JJ;

    function rJ(JJ) {
      return null == JJ || (zJ(JJ) || LJ(JJ) ? 0 === JJ.length : !!aJ(JJ) && 0 === Object.keys(JJ).length)
    }

    function mJ() {
      return tJ.transports.transports.flatMap((JJ => JJ.getIgnoreUrls()))
    }

    function fJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return mJ().some((ZJ => JJ && null != JJ.match(ZJ)))
    }

    function XJ(JJ) {
      return LJ(JJ) ? JJ : JJ instanceof URL ? JJ.href : !rJ(JJ) && vJ(null === JJ || void 0 === JJ ? void 0 : JJ.toString) ? JJ.toString() : void 0
    }
    const UJ = "sessionStorage",
      TJ = "localStorage";

    function oJ(JJ) {
      try {
        let ZJ;
        ZJ = window[JJ];
        const cJ = "__faro_storage_test__";
        return ZJ.setItem(cJ, cJ), ZJ.removeItem(cJ), !0
      } catch (cJ) {
        var ZJ;
        return null === (ZJ = tJ.internalLogger) || void 0 === ZJ || ZJ.info(`Web storage of type ${JJ} is not available. Reason: ${cJ}`), !1
      }
    }

    function JZ(JJ, ZJ) {
      return nZ(ZJ) ? window[ZJ].getItem(JJ) : null
    }

    function ZZ(JJ, ZJ, cJ) {
      if (nZ(cJ)) try {
        window[cJ].setItem(JJ, ZJ)
      } catch (eJ) {}
    }

    function cZ(JJ, ZJ) {
      nZ(ZJ) && window[ZJ].removeItem(JJ)
    }
    const eZ = oJ(TJ),
      sZ = oJ(UJ);

    function nZ(JJ) {
      return JJ === TJ ? eZ : JJ === UJ && sZ
    }

    function WZ(JJ) {
      return WZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, WZ(JJ)
    }

    function PZ(JJ) {
      var ZJ = function(JJ, ZJ) {
        if ("object" != WZ(JJ) || !JJ) return JJ;
        var cJ = JJ[Symbol.toPrimitive];
        if (void 0 !== cJ) {
          var eJ = cJ.call(JJ, ZJ || "default");
          if ("object" != WZ(eJ)) return eJ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ZJ ? String : Number)(JJ)
      }(JJ, "string");
      return "symbol" == WZ(ZJ) ? ZJ : ZJ + ""
    }

    function xZ(JJ, ZJ, cJ) {
      return (ZJ = PZ(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function FZ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function iZ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? FZ(Object(cJ), !0).forEach((function(ZJ) {
          xZ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : FZ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }

    function hZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tJ;
      var ZJ, cJ, eJ;
      const sJ = JJ.config.sessionTracking,
        nJ = null !== (ZJ = null !== (cJ = null === sJ || void 0 === sJ || null === (eJ = sJ.sampler) || void 0 === eJ ? void 0 : eJ.call(sJ, {
          metas: JJ.metas.value
        })) && void 0 !== cJ ? cJ : null === sJ || void 0 === sJ ? void 0 : sJ.samplingRate) && void 0 !== ZJ ? ZJ : 1,
        WJ = "number" === typeof nJ ? function(JJ) {
          return Math.min(1, Math.max(0, JJ))
        }(nJ) : 0;
      if (!(WJ > 0)) return !1;
      if (1 === WJ) return !0;
      try {
        const JJ = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === JJ || void 0 === JJ ? void 0 : JJ.getRandomValues)) {
          const ZJ = new Uint32Array(1);
          return JJ.getRandomValues(ZJ), ZJ[0] / Math.pow(2, 32) < WJ
        }
      } catch (PJ) {}
      return Math.random() < WJ
    }

    function SZ() {
      return Date.now()
    }

    function RZ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function CZ() {
      return (new Date).toISOString()
    }

    function tZ(JJ) {
      return new Date(JJ).toISOString()
    }
    const gZ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function pZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ZJ = new Uint32Array(JJ),
        cJ = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === cJ || void 0 === cJ ? void 0 : cJ.getRandomValues) cJ.getRandomValues(ZJ);
      else
        for (let sJ = 0; sJ < JJ; sJ++) ZJ[sJ] = Math.floor(4294967296 * Math.random());
      let eJ = "";
      for (let sJ = 0; sJ < JJ; sJ++) eJ += gZ[ZJ[sJ] % 59];
      return eJ
    }

    function qZ(JJ, ZJ) {
      if (JJ === ZJ) return !0;
      if (pJ(JJ, "number") && isNaN(JJ)) return pJ(ZJ, "number") && isNaN(ZJ);
      const cJ = zJ(JJ),
        eJ = zJ(ZJ);
      if (cJ !== eJ) return !1;
      if (cJ && eJ) {
        const cJ = JJ.length;
        if (cJ !== ZJ.length) return !1;
        for (let eJ = cJ; 0 !== eJ--;)
          if (!qZ(JJ[eJ], ZJ[eJ])) return !1;
        return !0
      }
      const sJ = aJ(JJ),
        nJ = aJ(ZJ);
      if (sJ !== nJ) return !1;
      if (JJ && ZJ && sJ && nJ) {
        const cJ = Object.keys(JJ),
          eJ = Object.keys(ZJ);
        if (cJ.length !== eJ.length) return !1;
        for (let JJ of cJ)
          if (!eJ.includes(JJ)) return !1;
        for (let sJ of cJ)
          if (!qZ(JJ[sJ], ZJ[sJ])) return !1;
        return !0
      }
      return !1
    }
    const jZ = "click",
      IZ = "navigation",
      wZ = "view_changed",
      LZ = "session_start",
      AZ = "session_resume",
      bZ = "session_extend",
      EZ = "service_name_override",
      HZ = "route_change";

    function aZ() {
      let {
        sessionId: JJ,
        started: ZJ,
        lastActivity: cJ,
        isSampled: eJ = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, sJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tJ;
      var nJ;
      const WJ = SZ(),
        PJ = null === (nJ = sJ.config) || void 0 === nJ || null === (nJ = nJ.sessionTracking) || void 0 === nJ ? void 0 : nJ.generateSessionId;
      return null == JJ && (JJ = "function" === typeof PJ ? PJ() : pZ()), {
        sessionId: JJ,
        lastActivity: null !== cJ && void 0 !== cJ ? cJ : WJ,
        started: null !== ZJ && void 0 !== ZJ ? ZJ : WJ,
        isSampled: eJ
      }
    }

    function vZ(JJ) {
      if (null == JJ) return !1;
      const ZJ = SZ();
      return ZJ - JJ.started < 144e5 && ZJ - JJ.lastActivity < WJ
    }

    function zZ(JJ) {
      let {
        fetchUserSession: ZJ,
        storeUserSession: cJ,
        adoptSession: eJ,
        updateInterval: sJ = 0
      } = JJ, PJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tJ, xJ = 0;
      return function() {
        let {
          forceSessionExtend: JJ = !1,
          refreshActivity: FJ = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var iJ, hJ;
        if (!ZJ || !cJ) return;
        const SJ = SZ();
        if (!JJ && SJ < xJ && xJ - SJ <= sJ) return;
        const RJ = PJ.config.sessionTracking,
          CJ = null === RJ || void 0 === RJ ? void 0 : RJ.persistent;
        if (CJ && !eZ || !CJ && !sZ) return;
        const tJ = ZJ();
        if (xJ = Math.min(SJ + sJ, (null !== (iJ = null === tJ || void 0 === tJ ? void 0 : tJ.started) && void 0 !== iJ ? iJ : SJ) + nJ, (null !== (hJ = null === tJ || void 0 === tJ ? void 0 : tJ.lastActivity) && void 0 !== hJ ? hJ : SJ) + WJ), !1 === JJ && vZ(tJ)) {
          var gJ;
          FJ && cJ(iZ(iZ({}, tJ), {}, {
            lastActivity: SJ
          }));
          const JJ = null === (gJ = PJ.metas.value.session) || void 0 === gJ ? void 0 : gJ.id;
          null != eJ && null != tJ.sessionMeta && tJ.sessionId !== JJ && eJ(tJ.sessionMeta)
        } else {
          var pJ, qJ, jJ;
          let JJ = VZ(aZ({
            isSampled: hZ(PJ)
          }, PJ), tJ, PJ);
          xJ = SJ + sJ, cJ(JJ), null === (pJ = PJ.api) || void 0 === pJ || pJ.setSession(JJ.sessionMeta), null === RJ || void 0 === RJ || null === (qJ = RJ.onSessionChange) || void 0 === qJ || qJ.call(RJ, null !== (jJ = null === tJ || void 0 === tJ ? void 0 : tJ.sessionMeta) && void 0 !== jJ ? jJ : null, JJ.sessionMeta)
        }
      }
    }

    function QZ(JJ) {
      let ZJ, {
          fetchUserSession: cJ,
          storeUserSession: eJ,
          updateInterval: sJ = 0
        } = JJ,
        nJ = 0;
      return JJ => {
        const WJ = SZ();
        if (JJ === ZJ && WJ < nJ && nJ - WJ <= sJ) return;
        ZJ = JJ, nJ = WJ + sJ;
        const PJ = cJ();
        (null === PJ || void 0 === PJ ? void 0 : PJ.sessionId) === JJ && vZ(PJ) && eJ(iZ(iZ({}, PJ), {}, {
          lastActivity: WJ
        }))
      }
    }

    function VZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tJ;
      var eJ, sJ, nJ, WJ, PJ, xJ;
      const FJ = iZ(iZ({}, JJ), {}, {
          sessionMeta: {
            id: JJ.sessionId,
            attributes: kZ(iZ(iZ(iZ({}, null === (eJ = cJ.config.sessionTracking) || void 0 === eJ || null === (eJ = eJ.session) || void 0 === eJ ? void 0 : eJ.attributes), null !== (sJ = null === (nJ = cJ.metas.value.session) || void 0 === nJ ? void 0 : nJ.attributes) && void 0 !== sJ ? sJ : {}), {}, {
              isSampled: JJ.isSampled.toString()
            }))
          }
        }),
        iJ = null !== (WJ = null === (PJ = cJ.metas.value.session) || void 0 === PJ ? void 0 : PJ.overrides) && void 0 !== WJ ? WJ : null === ZJ || void 0 === ZJ || null === (xJ = ZJ.sessionMeta) || void 0 === xJ ? void 0 : xJ.overrides;
      rJ(iJ) || (FJ.sessionMeta.overrides = iJ);
      const hJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.sessionId;
      return null != hJ && (FJ.sessionMeta.attributes.previousSession = hJ), FJ
    }

    function GZ(JJ) {
      let {
        fetchUserSession: ZJ,
        storeUserSession: cJ
      } = JJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tJ, sJ = !1;
      return function(JJ) {
        if (sJ) return;
        const nJ = JJ.session,
          WJ = ZJ();
        let PJ = null === nJ || void 0 === nJ ? void 0 : nJ.id;
        const xJ = null === nJ || void 0 === nJ ? void 0 : nJ.attributes,
          FJ = null === nJ || void 0 === nJ ? void 0 : nJ.overrides,
          iJ = null === WJ || void 0 === WJ ? void 0 : WJ.sessionMeta,
          hJ = null === iJ || void 0 === iJ ? void 0 : iJ.overrides,
          SJ = !!FJ && !qZ(FJ, hJ),
          RJ = !!xJ && !qZ(xJ, null === iJ || void 0 === iJ ? void 0 : iJ.attributes);
        if (nJ && PJ !== (null === WJ || void 0 === WJ ? void 0 : WJ.sessionId) || RJ || SJ) {
          var CJ, tJ;
          const JJ = null != WJ && PJ === WJ.sessionId,
            ZJ = VZ(JJ ? WJ : aZ({
              sessionId: PJ,
              isSampled: hZ(eJ)
            }, eJ), WJ, eJ),
            nJ = null === WJ || void 0 === WJ || null === (CJ = WJ.sessionMeta) || void 0 === CJ || null === (CJ = CJ.attributes) || void 0 === CJ ? void 0 : CJ.previousSession;
          JJ && null != nJ && nJ !== ZJ.sessionId && (ZJ.sessionMeta.attributes.previousSession = nJ), (null === (tJ = ZJ.sessionMeta.attributes) || void 0 === tJ ? void 0 : tJ.previousSession) === ZJ.sessionId && delete ZJ.sessionMeta.attributes.previousSession, cJ(ZJ),
            function(JJ, ZJ) {
              let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var sJ, nJ, WJ;
              if (!ZJ) return;
              const PJ = cJ.serviceName,
                xJ = null !== (sJ = null !== (nJ = eJ.serviceName) && void 0 !== nJ ? nJ : null === (WJ = JJ.metas.value.app) || void 0 === WJ ? void 0 : WJ.name) && void 0 !== sJ ? sJ : "";
              PJ && PJ !== xJ && JJ.api.pushEvent(EZ, {
                serviceName: PJ,
                previousServiceName: xJ
              })
            }(eJ, SJ, FJ, hJ), sJ = !0;
          try {
            eJ.api.setSession(ZJ.sessionMeta)
          } finally {
            sJ = !1
          }
        }
      }
    }

    function kZ(JJ) {
      const ZJ = {};
      for (const cJ of Object.keys(JJ)) {
        const eJ = JJ[cJ];
        void 0 !== eJ && (ZJ[cJ] = eJ)
      }
      return ZJ
    }

    function dZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== JJ && void 0 !== JJ ? JJ : {}, function() {
        const JJ = new WeakSet;
        return function(ZJ, cJ) {
          if (aJ(cJ) && null !== cJ) {
            if (JJ.has(cJ)) return null;
            JJ.add(cJ)
          }
          return cJ
        }
      }())
    }

    function MZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ZJ = {};
      for (const [cJ, eJ] of Object.entries(JJ)) ZJ[cJ] = aJ(eJ) && null !== eJ ? dZ(eJ) : String(eJ);
      return ZJ
    }
    var YZ = class JJ {
      constructor() {
        var ZJ = this;
        let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tJ;
        this.context = cJ, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = JJ => {
          this.adopting = !0;
          try {
            var ZJ;
            null === (ZJ = this.context.api) || void 0 === ZJ || ZJ.setSession(JJ)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: JJ = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ZJ.updateUserSession({
            refreshActivity: JJ
          })
        }, this.recordActivity = QZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession,
          updateInterval: PJ
        }), this.updateUserSession = zZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: PJ
        }, cJ), this.init()
      }
      static removeUserSession() {
        cZ(sJ, JJ.storageTypeLocal)
      }
      static storeUserSession(ZJ) {
        ZZ(sJ, dZ(ZJ), JJ.storageTypeLocal)
      }
      static fetchUserSession() {
        const ZJ = JZ(sJ, JJ.storageTypeLocal);
        return ZJ ? JSON.parse(ZJ) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var JJ;
            this.updateSession({
              refreshActivity: !1
            });
            const ZJ = null === (JJ = this.context.api) || void 0 === JJ || null === (JJ = JJ.getSession()) || void 0 === JJ ? void 0 : JJ.id;
            ZJ && this.recordActivity(ZJ)
          }
        })), this.context.metas.addListener(GZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession
        }, this.context))
      }
    };
    YZ.storageTypeLocal = TJ;
    var uZ = class JJ {
      constructor() {
        var ZJ = this;
        let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tJ;
        this.context = cJ, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: JJ = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ZJ.updateUserSession({
            refreshActivity: JJ
          })
        }, this.recordActivity = QZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession,
          updateInterval: PJ
        }), this.updateUserSession = zZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession,
          updateInterval: PJ
        }, cJ), this.init()
      }
      static removeUserSession() {
        cZ(sJ, JJ.storageTypeSession)
      }
      static storeUserSession(ZJ) {
        ZZ(sJ, dZ(ZJ), JJ.storageTypeSession)
      }
      static fetchUserSession() {
        const ZJ = JZ(sJ, JJ.storageTypeSession);
        return ZJ ? JSON.parse(ZJ) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var JJ;
            this.updateSession({
              refreshActivity: !1
            });
            const ZJ = null === (JJ = this.context.api) || void 0 === JJ || null === (JJ = JJ.getSession()) || void 0 === JJ ? void 0 : JJ.id;
            ZJ && this.recordActivity(ZJ)
          }
        })), this.context.metas.addListener(GZ({
          fetchUserSession: JJ.fetchUserSession,
          storeUserSession: JJ.storeUserSession
        }, this.context))
      }
    };
    uZ.storageTypeSession = UJ;
    const OZ = new WeakMap;

    function KZ(JJ) {
      let ZJ = OZ.get(JJ);
      if (!ZJ) {
        let cJ = [],
          eJ = [];
        ZJ = {
          addSessionUpdateListener: JJ => {
            cJ.push(JJ)
          },
          removeSessionUpdateListener: JJ => {
            cJ = cJ.filter((ZJ => ZJ !== JJ))
          },
          notifySessionUpdate: JJ => {
            cJ.forEach((ZJ => ZJ(JJ)))
          },
          shouldCapture: () => eJ.every((JJ => JJ())),
          addCaptureFilter: JJ => {
            eJ.push(JJ)
          },
          removeCaptureFilter: JJ => {
            eJ = eJ.filter((ZJ => ZJ !== JJ))
          }
        }, OZ.set(JJ, ZJ)
      }
      return ZJ
    }
    var lZ = class {
      constructor(JJ, ZJ, cJ) {
        this.metas = JJ, this.transports = ZJ, this.onActivate = cJ, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = JJ => {
          var ZJ, cJ, eJ;
          const sJ = this.pending;
          var nJ, WJ;
          if ("overrides" === JJ.type) return void(this.pending = {
            reset: null !== (nJ = null === sJ || void 0 === sJ ? void 0 : sJ.reset) && void 0 !== nJ && nJ,
            inheritOverrides: null === (WJ = null === sJ || void 0 === sJ ? void 0 : sJ.inheritOverrides) || void 0 === WJ || WJ,
            session: iZ(iZ({}, null === sJ || void 0 === sJ ? void 0 : sJ.session), {}, {
              overrides: iZ(iZ({}, null === sJ || void 0 === sJ ? void 0 : sJ.session.overrides), JJ.overrides)
            })
          });
          const PJ = JJ.session,
            xJ = rJ(PJ) || null != PJ && "id" in PJ && !PJ.id,
            FJ = null !== (ZJ = null === PJ || void 0 === PJ ? void 0 : PJ.overrides) && void 0 !== ZJ ? ZJ : null === sJ || void 0 === sJ ? void 0 : sJ.session.overrides;
          this.pending = {
            reset: xJ || !(null === PJ || void 0 === PJ ? void 0 : PJ.id) && null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.reset) && void 0 !== cJ && cJ,
            inheritOverrides: !(!JJ.overrides && void 0 !== (null === PJ || void 0 === PJ ? void 0 : PJ.overrides)) && (null === (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.inheritOverrides) || void 0 === eJ || eJ),
            session: {
              id: null === PJ || void 0 === PJ ? void 0 : PJ.id,
              attributes: (null === PJ || void 0 === PJ ? void 0 : PJ.attributes) && iZ({}, PJ.attributes),
              overrides: JJ.overrides ? iZ(iZ({}, null === sJ || void 0 === sJ ? void 0 : sJ.session.overrides), JJ.overrides) : FJ && iZ({}, FJ)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var JJ, ZJ;
        this.waiting = !0, KZ(this.metas).addSessionUpdateListener(this.recordUpdate), KZ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (JJ = (ZJ = this.metas).addCaptureListener) || void 0 === JJ || JJ.call(ZJ, this.activate), this.activate()
      }
      destroy() {
        var JJ, ZJ;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), KZ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (JJ = (ZJ = this.metas).removeCaptureListener) || void 0 === JJ || JJ.call(ZJ, this.activate), KZ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function NZ(JJ) {
      return (null === JJ || void 0 === JJ ? void 0 : JJ.persistent) ? YZ : uZ
    }

    function yZ() {}
    let DZ = function(JJ) {
      return JJ[JJ.OFF = 0] = "OFF", JJ[JJ.ERROR = 1] = "ERROR", JJ[JJ.WARN = 2] = "WARN", JJ[JJ.INFO = 3] = "INFO", JJ[JJ.VERBOSE = 4] = "VERBOSE", JJ
    }({});
    const BZ = {
        debug: yZ,
        error: yZ,
        info: yZ,
        prefix: "Faro",
        warn: yZ
      },
      rZ = 1;

    function mZ(JJ) {
      return mZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
        return typeof JJ
      } : function(JJ) {
        return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
      }, mZ(JJ)
    }

    function fZ(JJ) {
      var ZJ = function(JJ, ZJ) {
        if ("object" != mZ(JJ) || !JJ) return JJ;
        var cJ = JJ[Symbol.toPrimitive];
        if (void 0 !== cJ) {
          var eJ = cJ.call(JJ, ZJ || "default");
          if ("object" != mZ(eJ)) return eJ;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ZJ ? String : Number)(JJ)
      }(JJ, "string");
      return "symbol" == mZ(ZJ) ? ZJ : ZJ + ""
    }

    function XZ(JJ, ZJ, cJ) {
      return (ZJ = fZ(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
        value: cJ,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : JJ[ZJ] = cJ, JJ
    }

    function UZ(JJ, ZJ) {
      var cJ = Object.keys(JJ);
      if (Object.getOwnPropertySymbols) {
        var eJ = Object.getOwnPropertySymbols(JJ);
        ZJ && (eJ = eJ.filter((function(ZJ) {
          return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
        }))), cJ.push.apply(cJ, eJ)
      }
      return cJ
    }

    function TZ(JJ) {
      for (var ZJ = 1; ZJ < arguments.length; ZJ++) {
        var cJ = null != arguments[ZJ] ? arguments[ZJ] : {};
        ZJ % 2 ? UZ(Object(cJ), !0).forEach((function(ZJ) {
          XZ(JJ, ZJ, cJ[ZJ])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(cJ)) : UZ(Object(cJ)).forEach((function(ZJ) {
          Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(cJ, ZJ))
        }))
      }
      return JJ
    }
    const oZ = TZ({}, console);
    var Jc = class {
        constructor() {
          this.unpatchedConsole = oZ, this.internalLogger = BZ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.internalLogger.debug(`${this.name}\n`, ...ZJ)
        }
        logInfo() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.internalLogger.info(`${this.name}\n`, ...ZJ)
        }
        logWarn() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.internalLogger.warn(`${this.name}\n`, ...ZJ)
        }
        logError() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.internalLogger.error(`${this.name}\n`, ...ZJ)
        }
      },
      Zc = class extends Jc {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const cc = "2.12.1";
    var ec = class extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = cc, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(JJ) {
        var ZJ;
        const cJ = JJ.session;
        if (cJ && cJ.id !== (null === (ZJ = this.notifiedSession) || void 0 === ZJ ? void 0 : ZJ.id)) {
          var eJ;
          if (this.isAdoptingSession()) return void(this.notifiedSession = cJ);
          if (this.notifiedSession && this.notifiedSession.id === (null === (eJ = cJ.attributes) || void 0 === eJ ? void 0 : eJ.previousSession)) return this.api.pushEvent(bZ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = cJ);
          this.notifiedSession = cJ, this.api.pushEvent(LZ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(JJ, ZJ, cJ) {
        const eJ = null === cJ || void 0 === cJ ? void 0 : cJ.session;
        let sJ, nJ, WJ = JJ.fetchUserSession();
        if (ZJ.persistent && ZJ.maxSessionPersistenceTime && WJ) {
          const JJ = SZ();
          WJ.lastActivity < JJ - ZJ.maxSessionPersistenceTime && (YZ.removeUserSession(), WJ = null)
        }
        const PJ = vZ(WJ);
        if ((null === cJ || void 0 === cJ ? void 0 : cJ.reset) || !PJ || (null === eJ || void 0 === eJ ? void 0 : eJ.id) && eJ.id !== (null === WJ || void 0 === WJ ? void 0 : WJ.sessionId)) {
          var xJ, FJ, iJ, hJ, SJ, RJ;
          nJ = aZ({
            sessionId: (null === cJ || void 0 === cJ ? void 0 : cJ.reset) ? void 0 : null !== (xJ = null === eJ || void 0 === eJ ? void 0 : eJ.id) && void 0 !== xJ ? xJ : null === (FJ = ZJ.session) || void 0 === FJ ? void 0 : FJ.id,
            isSampled: hZ(this)
          }, this);
          const JJ = nJ.sessionId,
            CJ = cJ && PJ ? null === WJ || void 0 === WJ || null === (iJ = WJ.sessionMeta) || void 0 === iJ ? void 0 : iJ.overrides : void 0,
            tJ = CJ ? iZ(iZ({}, null === (hJ = ZJ.session) || void 0 === hJ ? void 0 : hJ.overrides), CJ) : null === (SJ = ZJ.session) || void 0 === SJ ? void 0 : SJ.overrides;
          nJ.sessionMeta = iZ({
            id: JJ,
            attributes: iZ({
              isSampled: nJ.isSampled.toString()
            }, null === (RJ = ZJ.session) || void 0 === RJ ? void 0 : RJ.attributes)
          }, tJ ? {
            overrides: tJ
          } : {}), sJ = LZ
        } else {
          var CJ, tJ;
          const JJ = null === WJ || void 0 === WJ ? void 0 : WJ.sessionId;
          nJ = aZ({
            sessionId: JJ,
            isSampled: WJ.isSampled || !1,
            started: null === WJ || void 0 === WJ ? void 0 : WJ.started
          }, this);
          const cJ = null === WJ || void 0 === WJ ? void 0 : WJ.sessionMeta,
            eJ = iZ(iZ({}, null === (CJ = ZJ.session) || void 0 === CJ ? void 0 : CJ.overrides), null === cJ || void 0 === cJ ? void 0 : cJ.overrides);
          nJ.sessionMeta = iZ(iZ({}, ZJ.session), {}, {
            id: JJ,
            attributes: iZ(iZ(iZ({}, null === (tJ = ZJ.session) || void 0 === tJ ? void 0 : tJ.attributes), null === cJ || void 0 === cJ ? void 0 : cJ.attributes), {}, {
              isSampled: nJ.isSampled.toString()
            }),
            overrides: eJ
          }), sJ = AZ
        }
        var gJ;
        if (eJ && (nJ.sessionMeta = iZ(iZ({}, nJ.sessionMeta), {}, {
            attributes: iZ(iZ(iZ({}, null === (gJ = nJ.sessionMeta) || void 0 === gJ ? void 0 : gJ.attributes), eJ.attributes), {}, {
              isSampled: nJ.isSampled.toString()
            })
          }), eJ.overrides)) {
          const JJ = (null === cJ || void 0 === cJ ? void 0 : cJ.inheritOverrides) ? iZ(iZ({}, nJ.sessionMeta.overrides), eJ.overrides) : eJ.overrides;
          Object.keys(JJ).length > 0 ? nJ.sessionMeta.overrides = JJ : delete nJ.sessionMeta.overrides
        }
        return {
          initialSession: nJ,
          lifecycleType: sJ
        }
      }
      registerBeforeSendHook(JJ) {
        var ZJ;
        this.beforeSendHook = ZJ => {
          var cJ, eJ;
          const sJ = null === (cJ = ZJ.meta.session) || void 0 === cJ ? void 0 : cJ.id;
          sJ && !this.transports.isPaused() && JJ(sJ);
          const nJ = null === (eJ = ZJ.meta.session) || void 0 === eJ ? void 0 : eJ.attributes;
          if (nJ && "true" === (null === nJ || void 0 === nJ ? void 0 : nJ.isSampled)) {
            var WJ;
            let JJ = JSON.parse(JSON.stringify(ZJ));
            const cJ = null === (WJ = JJ.meta.session) || void 0 === WJ ? void 0 : WJ.attributes;
            var PJ;
            if (null === cJ || void 0 === cJ || delete cJ.isSampled, 0 === Object.keys(null !== cJ && void 0 !== cJ ? cJ : {}).length) null === (PJ = JJ.meta.session) || void 0 === PJ || delete PJ.attributes;
            return JJ
          }
          return null
        }, null === (ZJ = this.transports) || void 0 === ZJ || ZJ.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var JJ;
        this.logDebug("init session instrumentation");
        const ZJ = document.prerendering;
        var cJ;
        if ((null === (JJ = this.config.sessionTracking) || void 0 === JJ ? void 0 : JJ.enabled) && (ZJ || this.prerenderSession)) return null !== (cJ = this.prerenderSession) && void 0 !== cJ || (this.prerenderSession = new lZ(this.metas, this.transports, (JJ => {
          this.prerenderSession = void 0, this.initializeSession(JJ)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(JJ) {
        const ZJ = this.config.sessionTracking;
        if (null === ZJ || void 0 === ZJ ? void 0 : ZJ.enabled) {
          var cJ, eJ;
          const sJ = NZ(ZJ),
            nJ = new sJ(this);
          this.isAdoptingSession = nJ.isAdopting, this.registerBeforeSendHook(nJ.recordActivity);
          const {
            initialSession: WJ,
            lifecycleType: PJ
          } = this.createInitialSession(sJ, ZJ, JJ);
          sJ.storeUserSession(WJ);
          const xJ = WJ.sessionMeta;
          this.notifiedSession = xJ, this.api.setSession(xJ), this.captureListener = () => {
            this.transports.isPaused() || nJ.updateSession({
              refreshActivity: !1
            })
          }, null === (cJ = (eJ = this.metas).addCaptureListener) || void 0 === cJ || cJ.call(eJ, this.captureListener), PJ === LZ && this.api.pushEvent(LZ, {}, void 0, {
            skipDedupe: !0
          }), PJ === AZ && this.api.pushEvent(AZ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var JJ, ZJ, cJ;
        (null === (JJ = this.prerenderSession) || void 0 === JJ || JJ.destroy(), this.captureListener) && (null === (ZJ = (cJ = this.metas).removeCaptureListener) || void 0 === ZJ || ZJ.call(cJ, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function sc(JJ, ZJ, cJ, eJ) {
      const sJ = {
        filename: JJ || document.location.href,
        function: ZJ || "?"
      };
      return void 0 !== cJ && (sJ.lineno = cJ), void 0 !== eJ && (sJ.colno = eJ), sJ
    }
    const nc = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Wc = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Pc = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      xc = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Fc = "safari-extension",
      ic = "safari-web-extension",
      hc = /Minified React error #\d+;/i;

    function Sc(JJ, ZJ) {
      const cJ = null === JJ || void 0 === JJ ? void 0 : JJ.includes(Fc),
        eJ = !cJ && (null === JJ || void 0 === JJ ? void 0 : JJ.includes("safari-web-extension"));
      return cJ || eJ ? [(null === JJ || void 0 === JJ ? void 0 : JJ.includes("@")) ? JJ.split("@")[0] : JJ, cJ ? `${Fc}:${ZJ}` : `${ic}:${ZJ}`] : [JJ, ZJ]
    }
    const Rc = 1024;

    function Cc(JJ) {
      let ZJ = [];
      JJ.stacktrace ? ZJ = JJ.stacktrace.split("\n").filter(((JJ, ZJ) => ZJ % 2 === 0)) : JJ.stack && (ZJ = JJ.stack.split("\n"));
      const cJ = ZJ.reduce(((ZJ, cJ, eJ) => {
        if (cJ.length > Rc) return ZJ;
        let sJ, nJ, WJ, PJ, xJ;
        if (sJ = nc.exec(cJ)) {
          if (nJ = sJ[1], WJ = sJ[2], PJ = sJ[3], xJ = sJ[4], null === WJ || void 0 === WJ ? void 0 : WJ.startsWith("eval")) {
            const JJ = Wc.exec(WJ);
            JJ && (WJ = JJ[1], PJ = JJ[2], xJ = JJ[3])
          }
          WJ = (null === WJ || void 0 === WJ ? void 0 : WJ.startsWith("address at ")) ? WJ.substring(11) : WJ, [nJ, WJ] = Sc(nJ, WJ)
        } else if (sJ = Pc.exec(cJ)) {
          if (nJ = sJ[1], WJ = sJ[3], PJ = sJ[4], xJ = sJ[5], WJ && WJ.includes(" > eval")) {
            const JJ = xc.exec(WJ);
            JJ && (nJ = nJ || "eval", WJ = JJ[1], PJ = JJ[2])
          } else 0 === eJ && !xJ && AJ(JJ.columnNumber) && (xJ = String(JJ.columnNumber + 1));
          [nJ, WJ] = Sc(nJ, WJ)
        }
        return (WJ || nJ) && ZJ.push(sc(WJ, nJ, PJ ? Number(PJ) : void 0, xJ ? Number(xJ) : void 0)), ZJ
      }), []);
      return hc.test(JJ.message) ? cJ.slice(1) : cJ
    }

    function tc(JJ) {
      return {
        frames: Cc(JJ)
      }
    }
    const gc = "http-request-start",
      pc = "http-request-end";
    var qc = class JJ {
      constructor() {
        this.subscribers = []
      }
      subscribe(JJ) {
        return this.subscribers.push(JJ), {
          unsubscribe: () => this.unsubscribe(JJ)
        }
      }
      unsubscribe(JJ) {
        this.subscribers = this.subscribers.filter((ZJ => ZJ !== JJ))
      }
      notify(JJ) {
        this.subscribers.forEach((ZJ => ZJ(JJ)))
      }
      first() {
        const ZJ = new JJ,
          cJ = JJ => {
            ZJ.notify(JJ), eJ.unsubscribe()
          },
          eJ = this.subscribe(cJ),
          sJ = ZJ.unsubscribe.bind(ZJ);
        return this.withUnsubscribeOverride(ZJ, sJ, cJ)
      }
      takeWhile(ZJ) {
        const cJ = new JJ,
          eJ = JJ => {
            ZJ(JJ) ? cJ.notify(JJ) : cJ.unsubscribe(eJ)
          };
        this.subscribe(eJ);
        const sJ = cJ.unsubscribe.bind(cJ);
        return this.withUnsubscribeOverride(cJ, sJ, eJ)
      }
      filter(ZJ) {
        const cJ = new JJ,
          eJ = JJ => {
            ZJ(JJ) && cJ.notify(JJ)
          };
        this.subscribe(eJ);
        const sJ = cJ.unsubscribe.bind(cJ);
        return this.withUnsubscribeOverride(cJ, sJ, eJ)
      }
      merge() {
        const ZJ = new JJ,
          cJ = [];
        for (var eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
        sJ.forEach((JJ => {
          const eJ = JJ.subscribe((JJ => {
            ZJ.notify(JJ)
          }));
          cJ.push(eJ)
        }));
        const WJ = ZJ.unsubscribeAll.bind(ZJ);
        return ZJ.unsubscribe = () => {
          cJ.forEach((JJ => JJ.unsubscribe())), WJ()
        }, ZJ
      }
      withUnsubscribeOverride(JJ, ZJ, cJ) {
        return JJ.unsubscribe = JJ => {
          ZJ(JJ), this.unsubscribe(cJ)
        }, JJ
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let jc = function(JJ) {
      return JJ.TRACE = "trace", JJ.DEBUG = "debug", JJ.INFO = "info", JJ.LOG = "log", JJ.WARN = "warn", JJ.ERROR = "error", JJ
    }({});
    const Ic = "log",
      wc = ["trace", "debug", "info", "log", "warn", "error"];
    let Lc, Ac = !1;
    const bc = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ec = "Error",
      Hc = JJ => JJ.map((JJ => aJ(JJ) ? dZ(JJ) : String(JJ))).join(" ");

    function ac(JJ) {
      let ZJ, cJ, eJ, sJ, nJ = [];
      if (uJ(JJ) && JJ.error) ZJ = JJ.error.message, cJ = JJ.error.name, nJ = Cc(JJ.error);
      else if ((eJ = OJ(JJ)) || KJ(JJ)) {
        const {
          name: sJ,
          message: nJ
        } = JJ;
        cJ = null !== sJ && void 0 !== sJ ? sJ : eJ ? "DOMError" : "DOMException", ZJ = nJ ? `${cJ}: ${nJ}` : cJ
      } else YJ(JJ) ? (cJ = JJ.name, ZJ = JJ.message, nJ = Cc(JJ)) : (aJ(JJ) || (sJ = dJ(JJ))) && (cJ = sJ ? JJ.constructor.name : void 0, ZJ = `Non-Error exception captured with keys: ${Object.keys(JJ)}`);
      return [ZJ, cJ, nJ]
    }

    function vc(JJ) {
      const [ZJ, cJ, eJ, sJ, nJ] = JJ;
      let WJ, PJ, xJ = [];
      const FJ = LJ(ZJ),
        iJ = sc(cJ, "?", eJ, sJ);
      return nJ || !FJ ? ([WJ, PJ, xJ] = ac(null !== nJ && void 0 !== nJ ? nJ : ZJ), 0 === xJ.length && (xJ = [iJ])) : FJ && ([WJ, PJ] = function(JJ) {
        var ZJ, cJ;
        const eJ = JJ.match(bc),
          sJ = null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ[1]) && void 0 !== ZJ ? ZJ : Ec;
        return [null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ[2]) && void 0 !== cJ ? cJ : JJ, sJ]
      }(ZJ), xJ = [iJ]), {
        value: WJ,
        type: PJ,
        stackFrames: xJ
      }
    }

    function zc(JJ, ZJ) {
      return YJ(JJ[0]) ? vc(JJ) : {
        value: ZJ(JJ)
      }
    }
    const Qc = JJ => JJ.map((JJ => {
      try {
        return String(JJ)
      } catch (ZJ) {
        return ""
      }
    })).join(" ");
    var Vc = class JJ extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = cc, this.errorSerializer = Qc
      }
      initialize() {
        var ZJ, cJ;
        const eJ = this.config.consoleInstrumentation,
          sJ = (null === eJ || void 0 === eJ ? void 0 : eJ.serializeErrors) || !!(null === eJ || void 0 === eJ ? void 0 : eJ.errorSerializer);
        this.errorSerializer = sJ ? null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.errorSerializer) && void 0 !== ZJ ? ZJ : Hc : Qc;
        const nJ = null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.disabledLevels) && void 0 !== cJ ? cJ : JJ.defaultDisabledLevels,
          WJ = function(JJ) {
            if (Lc || (Lc = new qc), !Ac) {
              const ZJ = null !== JJ && void 0 !== JJ ? JJ : oZ;
              wc.forEach((JJ => {
                console[JJ] = function() {
                  for (var cJ, eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
                  Lc.notify({
                    type: "console",
                    level: JJ,
                    args: sJ
                  }), null === (cJ = ZJ[JJ]) || void 0 === cJ || cJ.apply(console, sJ)
                }
              })), Ac = !0
            }
            return Lc
          }(this.unpatchedConsole);
        this.subscription = WJ.subscribe((ZJ => {
          let {
            level: cJ,
            args: sJ
          } = ZJ;
          if (!nJ.includes(cJ)) try {
            if (cJ !== jc.ERROR || (null === eJ || void 0 === eJ ? void 0 : eJ.consoleErrorAsLog))
              if (cJ === jc.ERROR && (null === eJ || void 0 === eJ ? void 0 : eJ.consoleErrorAsLog)) {
                const {
                  value: ZJ,
                  type: eJ,
                  stackFrames: nJ
                } = zc(sJ, this.errorSerializer);
                this.api.pushLog(ZJ ? [JJ.consoleErrorPrefix + ZJ] : sJ, {
                  level: cJ,
                  context: {
                    value: null !== ZJ && void 0 !== ZJ ? ZJ : "",
                    type: null !== eJ && void 0 !== eJ ? eJ : "",
                    stackFrames: (null === nJ || void 0 === nJ ? void 0 : nJ.length) ? Hc(nJ) : ""
                  }
                })
              } else this.api.pushLog(sJ, {
                level: cJ
              });
            else {
              const {
                value: ZJ,
                type: cJ,
                stackFrames: eJ
              } = zc(sJ, this.errorSerializer);
              if (ZJ && !cJ && !eJ) return void this.api.pushError(new Error(JJ.consoleErrorPrefix + ZJ));
              this.api.pushError(new Error(JJ.consoleErrorPrefix + ZJ), {
                type: cJ,
                stackFrames: eJ
              })
            }
          } catch (WJ) {
            this.logError(WJ)
          }
        }))
      }
      destroy() {
        var JJ;
        null === (JJ = this.subscription) || void 0 === JJ || JJ.unsubscribe(), this.subscription = void 0
      }
    };
    Vc.defaultDisabledLevels = [jc.DEBUG, jc.TRACE, jc.LOG], Vc.consoleErrorPrefix = "console.error: ";
    const Gc = [];
    var kc = class extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = cc
      }
      initialize() {
        this.logDebug("Initializing"),
          function(JJ) {
            const ZJ = window.onerror;
            window.onerror = function() {
              for (var cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
              try {
                const {
                  value: ZJ,
                  type: cJ,
                  stackFrames: sJ
                } = vc(eJ), nJ = eJ[4];
                if (ZJ) {
                  const eJ = {
                    type: cJ,
                    stackFrames: sJ
                  };
                  null != nJ && (eJ.originalError = nJ), JJ.pushError(new Error(ZJ), eJ)
                }
              } finally {
                null === ZJ || void 0 === ZJ || ZJ.apply(window, eJ)
              }
            }
          }(this.api),
          function(JJ) {
            const ZJ = ZJ => {
              var cJ;
              let eJ, sJ, nJ = ZJ;
              if (nJ.reason) nJ = ZJ.reason;
              else if (null === (cJ = ZJ.detail) || void 0 === cJ ? void 0 : cJ.reason) {
                var WJ;
                nJ = null === (WJ = ZJ.detail) || void 0 === WJ ? void 0 : WJ.reason
              }
              let PJ = [];
              GJ(nJ) ? (eJ = `Non-Error promise rejection captured with value: ${String(nJ)}`, sJ = "UnhandledRejection") : [eJ, sJ, PJ] = ac(nJ), eJ && JJ.pushError(new Error(eJ), {
                type: sJ,
                stackFrames: PJ
              })
            };
            window.addEventListener("unhandledrejection", ZJ), Gc.push(ZJ)
          }(this.api)
      }
    };
    const dc = "unknown";
    var Mc = class extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = cc, this.waitingForActivation = !1, this.sendViewChangedEvent = JJ => {
          var ZJ;
          if (this.waitingForActivation || document.prerendering) return;
          const cJ = JJ.view;
          if (cJ && cJ.name !== (null === (ZJ = this.notifiedView) || void 0 === ZJ ? void 0 : ZJ.name)) {
            var eJ, sJ, nJ;
            const JJ = null !== (eJ = null === (sJ = this.notifiedView) || void 0 === sJ ? void 0 : sJ.name) && void 0 !== eJ ? eJ : dc;
            this.notifiedView = cJ, this.api.pushEvent(wZ, {
              fromView: JJ,
              toView: null !== (nJ = cJ.name) && void 0 !== nJ ? nJ : dc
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
    class Yc {
      t;
      o = 0;
      i = [];
      l(JJ) {
        if (JJ.hadRecentInput) return;
        const ZJ = this.i[0],
          cJ = this.i.at(-1);
        this.o && ZJ && cJ && JJ.startTime - cJ.startTime < 1e3 && JJ.startTime - ZJ.startTime < 5e3 ? (this.o += JJ.value, this.i.push(JJ)) : (this.o = JJ.value, this.i = [JJ]), this.t?.(JJ)
      }
    }
    const uc = () => {
        const JJ = performance.getEntriesByType("navigation")[0];
        if (JJ && JJ.responseStart > 0 && JJ.responseStart < performance.now()) return JJ
      },
      Oc = JJ => {
        if ("loading" === document.readyState) return "loading";
        const ZJ = uc();
        if (ZJ) {
          if (JJ < ZJ.domInteractive) return "loading";
          if (0 === ZJ.domContentLoadedEventStart || JJ < ZJ.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ZJ.domComplete || JJ < ZJ.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Kc = JJ => {
        const ZJ = JJ.nodeName;
        return 1 === JJ.nodeType ? ZJ.toLowerCase() : ZJ.toUpperCase().replace(/^#/, "")
      },
      lc = JJ => {
        let ZJ = "";
        try {
          for (; 9 !== JJ?.nodeType;) {
            const cJ = JJ,
              eJ = cJ.id ? "#" + cJ.id : [Kc(cJ), ...Array.from(cJ.classList ?? []).sort()].join(".");
            if (ZJ.length + eJ.length > 99) return ZJ || eJ;
            if (ZJ = ZJ ? eJ + ">" + ZJ : eJ, cJ.id) break;
            JJ = cJ.parentNode
          }
        } catch {}
        return ZJ
      },
      Nc = new WeakMap;

    function yc(JJ, ZJ) {
      let cJ = Nc.get(ZJ);
      return cJ || (cJ = new WeakMap, Nc.set(ZJ, cJ)), cJ.get(JJ) || cJ.set(JJ, new ZJ), cJ.get(JJ)
    }
    let Dc = -1;
    const Bc = () => Dc,
      rc = JJ => {
        addEventListener("pageshow", (ZJ => {
          ZJ.persisted && (Dc = ZJ.timeStamp, JJ(ZJ))
        }), !0)
      },
      mc = (JJ, ZJ, cJ, eJ) => {
        let sJ, nJ;
        return WJ => {
          ZJ.value >= 0 && (WJ || eJ) && (nJ = ZJ.value - (sJ ?? 0), (nJ || void 0 === sJ) && (sJ = ZJ.value, ZJ.delta = nJ, ZJ.rating = ((JJ, ZJ) => JJ > ZJ[1] ? "poor" : JJ > ZJ[0] ? "needs-improvement" : "good")(ZJ.value, cJ), JJ(ZJ)))
        }
      },
      fc = JJ => {
        requestAnimationFrame((() => requestAnimationFrame((() => JJ()))))
      },
      Xc = () => uc()?.activationStart ?? 0;
    let Uc = -1;
    const Tc = new Set,
      oc = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Je = JJ => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === JJ.type)
            for (const JJ of Tc) JJ();
          isFinite(Uc) || (Uc = "visibilitychange" === JJ.type ? JJ.timeStamp : 0, removeEventListener("prerenderingchange", Je, !0))
        }
      },
      Ze = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Uc = 1 / 0), Uc < 0) {
          const JJ = Xc(),
            ZJ = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ZJ => "hidden" === ZJ.name && ZJ.startTime >= JJ))?.startTime;
          Uc = ZJ ?? oc(), addEventListener("visibilitychange", Je, !0), addEventListener("prerenderingchange", Je, !0), rc((() => {
            setTimeout((() => {
              Uc = oc()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Uc
          },
          onHidden(JJ) {
            Tc.add(JJ)
          }
        }
      },
      ce = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0,
          nJ = arguments.length > 5 ? arguments[5] : void 0,
          WJ = arguments.length > 6 ? arguments[6] : void 0;
        const PJ = uc(),
          xJ = PJ?.navigationId || 0;
        let FJ = "navigate";
        return cJ ? FJ = cJ : Bc() >= 0 ? FJ = "back-forward-cache" : PJ && (document.prerendering || Xc() > 0 ? FJ = "prerender" : document.wasDiscarded ? FJ = "restore" : PJ.type && (FJ = PJ.type.replace(/_/g, "-"))), {
          name: JJ,
          value: ZJ,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: FJ,
          navigationId: eJ || xJ,
          navigationInteractionId: sJ,
          navigationURL: nJ || PJ?.name,
          navigationStartTime: WJ || 0
        }
      },
      ee = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const eJ = JJ.filter((JJ => PerformanceObserver.supportedEntryTypes.includes(JJ)));
          if (eJ.length > 0) {
            const JJ = new PerformanceObserver((JJ => {
              queueMicrotask((() => {
                const cJ = JJ.getEntries();
                eJ.length > 1 && cJ.sort(((JJ, ZJ) => JJ.startTime + JJ.duration - (ZJ.startTime + ZJ.duration))), ZJ(cJ)
              }))
            }));
            for (const ZJ of eJ) JJ.observe({
              type: ZJ,
              buffered: !0,
              ...cJ
            });
            return JJ
          }
        } catch {}
      },
      se = JJ => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && JJ && JJ.reportSoftNavs,
      ne = (JJ, ZJ) => {
        if (JJ.set(ZJ.navigationId, ZJ), JJ.size > 2) {
          const ZJ = JJ.keys().next().value;
          void 0 !== ZJ && JJ.delete(ZJ)
        }
      },
      We = JJ => {
        let ZJ = !1;
        return () => {
          ZJ || (JJ(), ZJ = !0)
        }
      };
    class Pe {
      u
    }
    const xe = JJ => {
        document.prerendering ? addEventListener("prerenderingchange", JJ, !0) : JJ()
      },
      Fe = [1800, 3e3],
      ie = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = se(ZJ);
        xe((() => {
          const eJ = yc(ZJ, Pe),
            sJ = Ze();
          let nJ, WJ = ce("FCP");
          const PJ = ee(["paint"], (JJ => {
            for (const ZJ of JJ) "first-contentful-paint" === ZJ.name && (PJ.disconnect(), ZJ.startTime < sJ.firstHiddenTime && (WJ.value = Math.max(ZJ.startTime - Xc(), 0), WJ.entries.push(ZJ), WJ.navigationId = ZJ.navigationId || WJ.navigationId, nJ(!0)))
          }));
          PJ && (nJ = mc(JJ, WJ, Fe, ZJ.reportAllChanges), rc((cJ => {
            WJ = ce("FCP", -1, "back-forward-cache", WJ.navigationId, WJ.navigationInteractionId, WJ.navigationURL, Bc()), nJ = mc(JJ, WJ, Fe, ZJ.reportAllChanges), fc((() => {
              WJ.value = performance.now() - cJ.timeStamp, nJ(!0)
            }))
          }))), cJ && ee(["soft-navigation"], (cJ => {
            cJ.forEach((cJ => {
              eJ.u && cJ.navigationId && ne(eJ.u, cJ);
              const sJ = Math.max((cJ.presentationTime || cJ.paintTime || 0) - cJ.startTime, 0);
              WJ = ce("FCP", sJ, "soft-navigation", cJ.navigationId, cJ.interactionId, cJ.name, cJ.startTime), nJ = mc(JJ, WJ, Fe, ZJ.reportAllChanges), nJ(!0)
            }))
          }), ZJ)
        }))
      },
      he = [.1, .25],
      Se = JJ => JJ.find((JJ => 1 === JJ.node?.nodeType)) || JJ[0];
    let Re = 0,
      Ce = 1 / 0,
      te = 0;
    const ge = JJ => {
      for (const ZJ of JJ) ZJ.interactionId && (Ce = Math.min(Ce, ZJ.interactionId), te = Math.max(te, ZJ.interactionId), Re = te ? (te - Ce) / 7 + 1 : 0)
    };
    let pe;
    const qe = () => pe ? Re : performance.interactionCount ?? 0;
    class je {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return qe() - this.h
      }
      D() {
        this.h = qe(), this.v.length = 0, this.p.clear()
      }
      S(JJ) {
        const ZJ = this.T(),
          cJ = Math.min(this.v.length - 1, Math.floor(ZJ / 50));
        return !ZJ || -1 !== cJ || "soft-navigation" !== JJ && "back-forward-cache" !== JJ ? this.v[cJ] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(JJ) {
        if (this.m?.(JJ), !JJ.interactionId) return;
        const ZJ = this.v.at(-1);
        let cJ = this.p.get(JJ.interactionId);
        if (cJ || this.v.length < 10 || JJ.duration > ZJ.k) {
          if (cJ ? JJ.duration > cJ.k ? (cJ.entries = [JJ], cJ.k = JJ.duration) : JJ.duration === cJ.k && JJ.startTime === cJ.entries[0].startTime && cJ.entries.push(JJ) : (cJ = {
              id: JJ.interactionId,
              entries: [JJ],
              k: JJ.duration
            }, this.p.set(cJ.id, cJ), this.v.push(cJ)), this.v.sort(((JJ, ZJ) => ZJ.k - JJ.k)), this.v.length > 10) {
            const JJ = this.v.splice(10);
            for (const ZJ of JJ) this.p.delete(ZJ.id)
          }
          this.M?.(cJ)
        }
      }
    }
    const Ie = JJ => {
        const ZJ = "requestIdleCallback" in globalThis ? 1e3 : 0,
          cJ = globalThis.requestIdleCallback || setTimeout,
          eJ = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) JJ();
        else {
          const sJ = We(JJ);
          let nJ = -1;
          const WJ = () => {
            eJ(nJ), sJ()
          };
          addEventListener("visibilitychange", WJ, {
            once: !0,
            capture: !0
          }), nJ = cJ((() => {
            removeEventListener("visibilitychange", WJ, {
              capture: !0
            }), sJ()
          }), {
            timeout: ZJ
          })
        }
      },
      we = [200, 500],
      Le = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = yc(ZJ = Object.assign({}, ZJ), je);
        let eJ = [],
          sJ = [],
          nJ = 0;
        const WJ = new WeakMap,
          PJ = new WeakMap;
        let xJ = !1;
        const FJ = () => {
            xJ || (xJ = !0, Ie(iJ))
          },
          iJ = () => {
            const JJ = new Set(cJ.v.map((JJ => WJ.get(JJ.entries[0])))),
              ZJ = sJ.length - 10;
            sJ = sJ.filter(((cJ, eJ) => eJ >= ZJ || JJ.has(cJ)));
            const PJ = new Set;
            for (const cJ of sJ) {
              const JJ = hJ(cJ.startTime, cJ.processingEnd);
              for (const ZJ of JJ) PJ.add(ZJ)
            }
            const FJ = eJ.length - 10;
            eJ = eJ.filter(((JJ, ZJ) => PJ.has(JJ) || ZJ >= FJ && JJ.startTime > nJ)), xJ = !1
          };
        cJ.m = JJ => {
          const cJ = JJ.startTime + JJ.duration;
          let eJ;
          nJ = Math.max(nJ, JJ.processingEnd);
          for (let nJ = sJ.length - 1; nJ >= 0; nJ--) {
            const WJ = sJ[nJ];
            if (Math.abs(cJ - WJ.renderTime) <= 8) {
              eJ = WJ, eJ.startTime = Math.min(JJ.startTime, eJ.startTime), eJ.processingStart = Math.min(JJ.processingStart, eJ.processingStart), eJ.processingEnd = Math.max(JJ.processingEnd, eJ.processingEnd), ZJ.includeProcessedEventEntries && eJ.entries.push(JJ);
              break
            }
          }
          eJ || (eJ = {
            startTime: JJ.startTime,
            processingStart: JJ.processingStart,
            processingEnd: JJ.processingEnd,
            renderTime: cJ,
            entries: ZJ.includeProcessedEventEntries ? [JJ] : []
          }, sJ.push(eJ)), JJ.interactionId && WJ.set(JJ, eJ), FJ()
        }, cJ.M = JJ => {
          if (!PJ.get(JJ)) {
            const cJ = JJ.entries.find((JJ => JJ.target))?.target;
            if (cJ) {
              const eJ = ZJ.generateTarget?.(cJ) ?? lc(cJ);
              PJ.set(JJ, eJ)
            } else {
              const ZJ = JJ.entries.find((JJ => JJ.targetSelector))?.targetSelector;
              ZJ && PJ.set(JJ, ZJ)
            }
          }
        };
        const hJ = (JJ, ZJ) => {
          const cJ = [];
          for (const sJ of eJ)
            if (!(sJ.startTime + sJ.duration < JJ)) {
              if (sJ.startTime > ZJ) break;
              cJ.push(sJ)
            } return cJ
        };
        ee(["long-animation-frame"], (JJ => {
            eJ = eJ.concat(JJ), FJ()
          }), ZJ),
          function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const cJ = Ze();
            xe((() => {
              "interactionCount" in performance || pe || (pe = ee(["event"], ge, {
                durationThreshold: 0
              }));
              let eJ, sJ = ce("INP");
              const nJ = yc(ZJ, je),
                WJ = (cJ, WJ, PJ, xJ, FJ) => {
                  nJ.D(), sJ = ce("INP", -1, cJ, WJ, PJ, xJ, FJ), eJ = mc(JJ, sJ, we, ZJ.reportAllChanges)
                },
                PJ = () => {
                  const JJ = nJ.S(sJ.navigationType);
                  JJ && JJ.k !== sJ.value && (sJ.value = JJ.k, sJ.entries = JJ.entries, eJ())
                },
                xJ = JJ => {
                  PJ(), eJ(!0), WJ("soft-navigation", JJ.navigationId, JJ.interactionId, JJ.name, JJ.startTime)
                },
                FJ = function(JJ) {
                  let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Ie((() => {
                    for (const ZJ of JJ) "soft-navigation" !== ZJ.entryType ? nJ.l(ZJ) : xJ(ZJ);
                    PJ(), ZJ && eJ(!0)
                  }))
                },
                iJ = ["event", "first-input"];
              se(ZJ) && iJ.push("soft-navigation");
              const hJ = ee(iJ, FJ, {
                ...ZJ,
                durationThreshold: ZJ.durationThreshold ?? 40
              });
              eJ = mc(JJ, sJ, we, ZJ.reportAllChanges), hJ && (cJ.onHidden((() => {
                FJ(hJ.takeRecords(), !0)
              })), rc((() => {
                WJ("back-forward-cache", sJ.navigationId, sJ.navigationInteractionId, sJ.navigationURL, Bc())
              })))
            }))
          }((ZJ => {
            JJ((JJ => {
              if (0 === JJ.entries.length) {
                const ZJ = JJ.navigationStartTime || 0,
                  cJ = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: JJ.value,
                    loadState: Oc(ZJ)
                  };
                return Object.assign(JJ, {
                  attribution: cJ
                })
              }
              const ZJ = JJ.entries[0],
                eJ = WJ.get(ZJ),
                sJ = Math.max(eJ.processingStart, ZJ.startTime),
                nJ = Math.max(ZJ.startTime + ZJ.duration, sJ),
                xJ = Math.min(eJ.processingEnd, nJ),
                FJ = eJ.entries.sort(((JJ, ZJ) => JJ.processingStart - ZJ.processingStart)),
                iJ = hJ(ZJ.startTime, xJ),
                SJ = cJ.p.get(ZJ.interactionId),
                RJ = {
                  interactionTarget: PJ.get(SJ),
                  interactionType: ZJ.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ZJ.startTime,
                  nextPaintTime: nJ,
                  processedEventEntries: FJ,
                  longAnimationFrameEntries: iJ,
                  inputDelay: sJ - ZJ.startTime,
                  processingDuration: xJ - sJ,
                  presentationDelay: nJ - xJ,
                  loadState: Oc(ZJ.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (JJ => {
                const ZJ = JJ.interactionTime,
                  cJ = JJ.nextPaintTime;
                if (!JJ.longAnimationFrameEntries?.length || !ZJ || !cJ) return;
                const eJ = JJ.inputDelay,
                  sJ = JJ.processingDuration;
                let nJ, WJ, PJ = 0,
                  xJ = 0,
                  FJ = 0,
                  iJ = 0;
                for (const RJ of JJ.longAnimationFrameEntries) {
                  xJ = xJ + RJ.startTime + RJ.duration - RJ.styleAndLayoutStart;
                  for (const JJ of RJ.scripts) {
                    const cJ = JJ.startTime + JJ.duration;
                    if (cJ < ZJ) continue;
                    const FJ = cJ - Math.max(ZJ, JJ.startTime),
                      hJ = JJ.duration ? FJ / JJ.duration * JJ.forcedStyleAndLayoutDuration : 0;
                    PJ += FJ - hJ, xJ += hJ, FJ > iJ && (WJ = JJ.startTime < ZJ + eJ ? "input-delay" : JJ.startTime >= ZJ + eJ + sJ ? "presentation-delay" : "processing-duration", nJ = JJ, iJ = FJ)
                  }
                }
                const hJ = JJ.longAnimationFrameEntries.at(-1),
                  SJ = hJ ? hJ.startTime + hJ.duration : 0;
                SJ >= ZJ + eJ + sJ && (FJ = cJ - SJ), nJ && WJ && (JJ.longestScript = {
                  entry: nJ,
                  subpart: WJ,
                  intersectingDuration: iJ
                }), JJ.totalScriptDuration = PJ, JJ.totalStyleAndLayoutDuration = xJ, JJ.totalPaintDuration = FJ, JJ.totalUnattributedDuration = cJ - ZJ - PJ - xJ - FJ
              })(RJ), Object.assign(JJ, {
                attribution: RJ
              })
            })(ZJ))
          }), ZJ)
      };
    class Ae {
      m;
      u;
      l(JJ) {
        this.m?.(JJ)
      }
    }
    const be = [2500, 4e3];
    let Ee = 50;
    const He = [];
    ee(["resource"], (JJ => {
      for (const ZJ of JJ) He.push(ZJ), He.length > Ee && He.shift()
    }));
    const ae = [800, 1800],
      ve = JJ => {
        document.prerendering ? xe((() => ve(JJ))) : "complete" !== document.readyState ? addEventListener("load", (() => ve(JJ)), !0) : setTimeout(JJ)
      },
      ze = "load_state",
      Qe = "time_to_first_byte";
    var Ve = class {
        constructor(JJ, ZJ) {
          this.corePushMeasurement = JJ, this.webVitalConfig = ZJ
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var JJ;
          ! function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const cJ = yc(ZJ = Object.assign({}, ZJ), Yc),
              eJ = new WeakMap;
            cJ.t = JJ => {
                if (JJ?.sources?.length) {
                  const cJ = Se(JJ.sources),
                    sJ = cJ?.node;
                  if (sJ) {
                    const JJ = ZJ.generateTarget?.(sJ) ?? lc(sJ);
                    eJ.set(cJ, JJ)
                  }
                }
              },
              function(JJ) {
                let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const cJ = Ze();
                ie(We((() => {
                  let eJ, sJ = ce("CLS", 0);
                  const nJ = yc(ZJ, Yc),
                    WJ = (cJ, WJ, PJ, xJ, FJ) => {
                      sJ = ce("CLS", 0, cJ, WJ, PJ, xJ, FJ), nJ.o = 0, eJ = mc(JJ, sJ, he, ZJ.reportAllChanges)
                    },
                    PJ = function() {
                      let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      nJ.o > sJ.value && (sJ.value = nJ.o, sJ.entries = nJ.i), eJ(JJ)
                    },
                    xJ = JJ => {
                      PJ(!0), WJ("soft-navigation", JJ.navigationId, JJ.interactionId, JJ.name, JJ.startTime)
                    },
                    FJ = JJ => {
                      for (const ZJ of JJ) "soft-navigation" !== ZJ.entryType ? nJ.l(ZJ) : xJ(ZJ);
                      PJ()
                    },
                    iJ = ["layout-shift"];
                  se(ZJ) && iJ.push("soft-navigation");
                  const hJ = ee(iJ, FJ);
                  hJ && (eJ = mc(JJ, sJ, he, ZJ.reportAllChanges), cJ.onHidden((() => {
                    FJ(hJ.takeRecords()), eJ(!0)
                  })), rc((() => {
                    WJ("back-forward-cache", sJ.navigationId, sJ.navigationInteractionId, sJ.navigationURL, Bc()), fc(eJ)
                  })), setTimeout(eJ))
                })))
              }((ZJ => {
                JJ((JJ => {
                  let ZJ = {};
                  if (JJ.entries.length) {
                    const cJ = JJ.entries.reduce(((JJ, ZJ) => JJ.value > ZJ.value ? JJ : ZJ));
                    if (cJ?.sources?.length) {
                      const JJ = Se(cJ.sources);
                      JJ && (ZJ = {
                        largestShiftTarget: eJ.get(JJ),
                        largestShiftTime: cJ.startTime,
                        largestShiftValue: cJ.value,
                        largestShiftSource: JJ,
                        largestShiftEntry: cJ,
                        loadState: Oc(cJ.startTime)
                      })
                    }
                  }
                  return Object.assign(JJ, {
                    attribution: ZJ
                  })
                })(ZJ))
              }), ZJ)
          }((JJ => {
            const {
              loadState: ZJ,
              largestShiftValue: cJ,
              largestShiftTime: eJ,
              largestShiftTarget: sJ
            } = JJ.attribution, nJ = this.buildInitialValues(JJ);
            this.addIfPresent(nJ, "largest_shift_value", cJ), this.addIfPresent(nJ, "largest_shift_time", eJ);
            const WJ = this.buildInitialContext(JJ);
            this.addIfPresent(WJ, ze, ZJ), this.addIfPresent(WJ, "largest_shift_target", sJ), this.pushMeasurement(nJ, WJ)
          }), {
            reportAllChanges: null === (JJ = this.webVitalConfig) || void 0 === JJ ? void 0 : JJ.reportAllChanges
          })
        }
        measureFCP() {
          var JJ;
          ! function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const cJ = yc(ZJ = Object.assign({}, ZJ), Pe);
            se(ZJ) && (cJ.u = new Map), ie((ZJ => {
              JJ((JJ => {
                let ZJ = {
                  timeToFirstByte: 0,
                  firstByteToFCP: JJ.value,
                  loadState: Oc(Bc())
                };
                if ("soft-navigation" !== JJ.navigationType) {
                  if (JJ.entries.length) {
                    const cJ = uc(),
                      eJ = JJ.entries.at(-1);
                    if (cJ) {
                      const sJ = cJ.responseStart,
                        nJ = cJ.activationStart || 0,
                        WJ = Math.max(0, sJ - nJ);
                      ZJ = {
                        timeToFirstByte: WJ,
                        firstByteToFCP: JJ.value - WJ,
                        loadState: Oc(JJ.entries[0].startTime),
                        navigationEntry: cJ,
                        fcpEntry: eJ
                      }
                    }
                  }
                } else {
                  const eJ = cJ.u?.get(JJ.navigationId);
                  eJ && (ZJ = {
                    timeToFirstByte: 0,
                    firstByteToFCP: JJ.value,
                    loadState: "complete",
                    navigationEntry: eJ
                  })
                }
                return Object.assign(JJ, {
                  attribution: ZJ
                })
              })(ZJ))
            }), ZJ)
          }((JJ => {
            const {
              firstByteToFCP: ZJ,
              timeToFirstByte: cJ,
              loadState: eJ
            } = JJ.attribution, sJ = this.buildInitialValues(JJ);
            this.addIfPresent(sJ, "first_byte_to_fcp", ZJ), this.addIfPresent(sJ, Qe, cJ);
            const nJ = this.buildInitialContext(JJ);
            this.addIfPresent(nJ, ze, eJ), this.pushMeasurement(sJ, nJ)
          }), {
            reportAllChanges: null === (JJ = this.webVitalConfig) || void 0 === JJ ? void 0 : JJ.reportAllChanges
          })
        }
        measureINP() {
          var JJ;
          Le((JJ => {
            var ZJ;
            const {
              interactionTime: cJ,
              presentationDelay: eJ,
              inputDelay: sJ,
              processingDuration: nJ,
              nextPaintTime: WJ,
              loadState: PJ,
              interactionTarget: xJ,
              interactionType: FJ,
              totalScriptDuration: iJ,
              totalStyleAndLayoutDuration: hJ,
              totalPaintDuration: SJ,
              totalUnattributedDuration: RJ,
              longestScript: CJ
            } = JJ.attribution, tJ = this.buildInitialValues(JJ);
            this.addIfPresent(tJ, "interaction_time", cJ), this.addIfPresent(tJ, "presentation_delay", eJ), this.addIfPresent(tJ, "input_delay", sJ), this.addIfPresent(tJ, "processing_duration", nJ), this.addIfPresent(tJ, "next_paint_time", WJ), this.addNumberIfDefined(tJ, "total_script_duration", iJ), this.addNumberIfDefined(tJ, "total_style_and_layout_duration", hJ), this.addNumberIfDefined(tJ, "total_paint_duration", SJ), this.addNumberIfDefined(tJ, "total_unattributed_duration", RJ), this.addNumberIfDefined(tJ, "longest_script_intersecting_duration", null === CJ || void 0 === CJ ? void 0 : CJ.intersectingDuration);
            const gJ = this.buildInitialContext(JJ);
            this.addIfPresent(gJ, ze, PJ), this.addIfPresent(gJ, "interaction_target", xJ), this.addIfPresent(gJ, "interaction_type", FJ), this.addIfPresent(gJ, "longest_script_subpart", null === CJ || void 0 === CJ ? void 0 : CJ.subpart), this.addIfPresent(gJ, "longest_script_invoker_type", null === CJ || void 0 === CJ ? void 0 : CJ.entry.invokerType), (null === (ZJ = this.webVitalConfig) || void 0 === ZJ ? void 0 : ZJ.trackAttributionSources) && (this.addIfPresent(gJ, "longest_script_invoker", null === CJ || void 0 === CJ ? void 0 : CJ.entry.invoker), this.addIfPresent(gJ, "longest_script_source_url", null === CJ || void 0 === CJ ? void 0 : CJ.entry.sourceURL), this.addIfPresent(gJ, "longest_script_source_function_name", null === CJ || void 0 === CJ ? void 0 : CJ.entry.sourceFunctionName), this.addIfPresent(gJ, "longest_script_source_char_position", void 0 !== (null === CJ || void 0 === CJ ? void 0 : CJ.entry.sourceCharPosition) ? String(CJ.entry.sourceCharPosition) : void 0)), this.pushMeasurement(tJ, gJ)
          }), {
            reportAllChanges: null === (JJ = this.webVitalConfig) || void 0 === JJ ? void 0 : JJ.reportAllChanges
          })
        }
        measureLCP() {
          var JJ;
          ! function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ZJ = Object.assign({}, ZJ)).resourceBufferSize && (Ee = ZJ.resourceBufferSize);
            const cJ = yc(ZJ, Ae),
              eJ = new WeakMap;
            se(ZJ) && (cJ.u = new Map), cJ.m = JJ => {
                const cJ = JJ.element;
                if (cJ) {
                  const sJ = ZJ.generateTarget?.(cJ) ?? lc(cJ);
                  eJ.set(JJ, sJ)
                } else JJ.id && eJ.set(JJ, `#${JJ.id}`)
              },
              function(JJ) {
                let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  cJ = !1;
                const eJ = se(ZJ);
                xe((() => {
                  let sJ, nJ = Ze(),
                    WJ = ce("LCP");
                  const PJ = yc(ZJ, Ae),
                    xJ = (eJ, PJ, xJ, FJ, iJ) => {
                      WJ = ce("LCP", -1, eJ, PJ, xJ, FJ, iJ), sJ = mc(JJ, WJ, be, ZJ.reportAllChanges), cJ = !1, "soft-navigation" === eJ && (nJ = Ze(!0))
                    },
                    FJ = JJ => {
                      PJ.u && JJ.navigationId && ne(PJ.u, JJ), cJ || sJ(!0), xJ("soft-navigation", JJ.navigationId, JJ.interactionId, JJ.name, JJ.startTime);
                      const ZJ = JJ.getLargestInteractionContentfulPaint?.();
                      ZJ && iJ([ZJ])
                    },
                    iJ = JJ => {
                      ZJ.reportAllChanges || eJ || (JJ = JJ.slice(-1));
                      for (const ZJ of JJ) {
                        if (!ZJ) continue;
                        if ("soft-navigation" === ZJ.entryType) {
                          FJ(ZJ);
                          continue
                        }
                        let JJ = 0,
                          cJ = [],
                          eJ = ZJ.startTime;
                        if ("largest-contentful-paint" === ZJ.entryType) JJ = Math.max(ZJ.startTime - Xc(), 0), PJ.l(ZJ), cJ = [ZJ];
                        else if ("interaction-contentful-paint" === ZJ.entryType) {
                          const sJ = ZJ;
                          if (!WJ.navigationId) continue;
                          if ("interactionId" in sJ && sJ.interactionId != WJ.navigationInteractionId) continue;
                          eJ = sJ.largestContentfulPaint?.renderTime || 0, JJ = Math.max(eJ - ZJ.startTime, 0), sJ.largestContentfulPaint && (PJ.l(sJ.largestContentfulPaint), cJ = [sJ.largestContentfulPaint])
                        }
                        eJ < nJ.firstHiddenTime && (WJ.value = JJ, WJ.entries = cJ, sJ())
                      }
                    },
                    hJ = ["largest-contentful-paint"];
                  eJ && hJ.push("interaction-contentful-paint", "soft-navigation");
                  const SJ = ee(hJ, iJ);
                  if (SJ) {
                    sJ = mc(JJ, WJ, be, ZJ.reportAllChanges);
                    const nJ = ["keydown", "click", "visibilitychange"],
                      PJ = JJ => {
                        if (JJ.isTrusted && !cJ) {
                          const JJ = WJ.id;
                          Ie((() => {
                            if (!cJ) {
                              if (!eJ) {
                                SJ.disconnect();
                                for (const JJ of nJ) removeEventListener(JJ, PJ, {
                                  capture: !0
                                })
                              }
                              JJ === WJ.id && (cJ = !0, sJ(!0))
                            }
                          }))
                        }
                      };
                    for (const JJ of nJ) addEventListener(JJ, PJ, {
                      capture: !0
                    });
                    rc((eJ => {
                      xJ("back-forward-cache", WJ.navigationId, WJ.navigationInteractionId, WJ.navigationURL, Bc()), sJ = mc(JJ, WJ, be, ZJ.reportAllChanges), fc((() => {
                        WJ.value = performance.now() - eJ.timeStamp, cJ = !0, sJ(!0)
                      }))
                    }))
                  }
                }))
              }((ZJ => {
                JJ((JJ => {
                  let ZJ = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: JJ.value
                  };
                  if (JJ.entries.length) {
                    const sJ = JJ.entries.at(-1),
                      nJ = JJ => JJ.name === sJ.url && (JJ.requestStart || JJ.startTime) <= sJ.startTime,
                      WJ = sJ.url && (He.findLast(nJ) || performance.getEntriesByType("resource").findLast(nJ));
                    let PJ;
                    ZJ.target = eJ.get(sJ), ZJ.lcpEntry = sJ, sJ.url && (ZJ.url = sJ.url), WJ && (ZJ.lcpResourceEntry = WJ);
                    let xJ = 0,
                      FJ = 0;
                    if ("soft-navigation" !== JJ.navigationType ? (PJ = uc(), xJ = PJ?.activationStart ?? 0, FJ = PJ?.responseStart ?? 0) : (xJ = JJ.navigationStartTime || 0, PJ = cJ.u?.get(JJ.navigationId)), PJ) {
                      const cJ = Math.max(0, FJ - xJ),
                        eJ = Math.max(cJ, WJ ? (WJ.requestStart || WJ.startTime) - xJ : 0),
                        sJ = Math.min(JJ.value, Math.max(eJ, WJ ? WJ.responseEnd - xJ : 0));
                      ZJ = {
                        ...ZJ,
                        timeToFirstByte: cJ,
                        resourceLoadDelay: eJ - cJ,
                        resourceLoadDuration: sJ - eJ,
                        elementRenderDelay: JJ.value - sJ,
                        navigationEntry: PJ
                      }
                    }
                  }
                  return Object.assign(JJ, {
                    attribution: ZJ
                  })
                })(ZJ))
              }), ZJ)
          }((JJ => {
            var ZJ;
            const {
              elementRenderDelay: cJ,
              resourceLoadDelay: eJ,
              resourceLoadDuration: sJ,
              timeToFirstByte: nJ,
              target: WJ,
              url: PJ,
              lcpResourceEntry: xJ
            } = JJ.attribution, FJ = this.buildInitialValues(JJ);
            this.addIfPresent(FJ, "element_render_delay", cJ), this.addIfPresent(FJ, "resource_load_delay", eJ), this.addIfPresent(FJ, "resource_load_duration", sJ), this.addIfPresent(FJ, Qe, nJ);
            const iJ = this.buildInitialContext(JJ);
            this.addIfPresent(iJ, "element", WJ), (null === (ZJ = this.webVitalConfig) || void 0 === ZJ ? void 0 : ZJ.trackAttributionSources) && (this.addIfPresent(iJ, "resource_url", PJ), this.addIfPresent(iJ, "resource_delivery_type", null === xJ || void 0 === xJ ? void 0 : xJ.deliveryType), this.addIfPresent(iJ, "resource_initiator_type", null === xJ || void 0 === xJ ? void 0 : xJ.initiatorType)), this.pushMeasurement(FJ, iJ)
          }), {
            reportAllChanges: null === (JJ = this.webVitalConfig) || void 0 === JJ ? void 0 : JJ.reportAllChanges
          })
        }
        measureTTFB() {
          var JJ;
          ! function(JJ) {
            ! function(JJ) {
              let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const cJ = se(ZJ);
              let eJ = ce("TTFB"),
                sJ = mc(JJ, eJ, ae, ZJ.reportAllChanges);
              ve((() => {
                const nJ = uc();
                if (nJ) {
                  const WJ = nJ.responseStart;
                  eJ.value = Math.max(WJ - Xc(), 0), eJ.entries = [nJ], sJ(!0), rc((() => {
                    eJ = ce("TTFB", 0, "back-forward-cache", eJ.navigationId, eJ.navigationInteractionId, eJ.navigationURL, Bc()), sJ = mc(JJ, eJ, ae, ZJ.reportAllChanges), sJ(!0)
                  })), cJ && ee(["soft-navigation"], (cJ => {
                    cJ.forEach((cJ => {
                      cJ.navigationId && (eJ = ce("TTFB", 0, "soft-navigation", cJ.navigationId, cJ.interactionId, cJ.name, cJ.startTime), eJ.entries = [cJ], sJ = mc(JJ, eJ, ae, ZJ.reportAllChanges), sJ(!0))
                    }))
                  }), ZJ)
                }
              }))
            }((ZJ => {
              JJ((JJ => {
                const ZJ = JJ.entries[0];
                let cJ = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ZJ
                };
                if (JJ.entries.length && ZJ instanceof PerformanceNavigationTiming) {
                  const eJ = ZJ.activationStart || 0,
                    sJ = Math.max((ZJ.workerStart || ZJ.fetchStart || 0) - eJ, 0),
                    nJ = Math.max(ZJ.domainLookupStart - eJ, 0),
                    WJ = Math.max(ZJ.connectStart - eJ, 0),
                    PJ = Math.max(ZJ.connectEnd - eJ, 0);
                  cJ = {
                    waitingDuration: sJ,
                    cacheDuration: nJ - sJ,
                    dnsDuration: WJ - nJ,
                    connectionDuration: PJ - WJ,
                    requestDuration: JJ.value - PJ,
                    navigationEntry: ZJ
                  }
                }
                return Object.assign(JJ, {
                  attribution: cJ
                })
              })(ZJ))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((JJ => {
            const {
              dnsDuration: ZJ,
              connectionDuration: cJ,
              requestDuration: eJ,
              waitingDuration: sJ,
              cacheDuration: nJ
            } = JJ.attribution, WJ = this.buildInitialValues(JJ);
            this.addIfPresent(WJ, "dns_duration", ZJ), this.addIfPresent(WJ, "connection_duration", cJ), this.addIfPresent(WJ, "request_duration", eJ), this.addIfPresent(WJ, "waiting_duration", sJ), this.addIfPresent(WJ, "cache_duration", nJ);
            const PJ = this.buildInitialContext(JJ);
            this.pushMeasurement(WJ, PJ)
          }), {
            reportAllChanges: null === (JJ = this.webVitalConfig) || void 0 === JJ ? void 0 : JJ.reportAllChanges
          })
        }
        buildInitialValues(JJ) {
          return {
            [JJ.name.toLowerCase()]: JJ.value,
            delta: JJ.delta
          }
        }
        buildInitialContext(JJ) {
          var ZJ;
          const cJ = null !== (ZJ = JZ("com.grafana.faro.lastNavigationId", UJ)) && void 0 !== ZJ ? ZJ : dc;
          return {
            id: JJ.id,
            rating: JJ.rating,
            navigation_type: JJ.navigationType,
            navigation_entry_id: cJ
          }
        }
        pushMeasurement(JJ, ZJ) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: JJ
          }, {
            context: ZJ
          })
        }
        addIfPresent(JJ, ZJ, cJ) {
          cJ && (JJ[ZJ] = cJ)
        }
        addNumberIfDefined(JJ, ZJ, cJ) {
          void 0 !== cJ && (JJ[ZJ] = cJ)
        }
      },
      Ge = class extends Zc {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = cc
        }
        initialize() {
          this.logDebug("Initializing"), new Ve(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const ke = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function de() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ZJ of JJ)
        if ("traceparent" === ZJ.name) {
          if (!ke.test(ZJ.description)) continue;
          const [, JJ, cJ] = ZJ.description.split("-");
          if (null != JJ && null != cJ) return {
            traceId: JJ,
            spanId: cJ
          };
          break
        }
    }

    function Me(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: cJ,
        monoNow: eJ
      } = ZJ;
      return Math.min(cJ, cJ - (eJ - JJ))
    }

    function Ye(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [cJ, eJ] of Object.entries(ZJ)) {
        const ZJ = JJ[cJ];
        return null != ZJ && (zJ(eJ) ? eJ.includes(ZJ) : ZJ === eJ)
      }
      return !0
    }

    function ue(JJ) {
      const {
        connectEnd: ZJ,
        connectStart: cJ,
        decodedBodySize: eJ,
        domainLookupEnd: sJ,
        domainLookupStart: nJ,
        duration: WJ,
        encodedBodySize: PJ,
        fetchStart: xJ,
        initiatorType: FJ,
        name: iJ,
        nextHopProtocol: hJ,
        redirectEnd: SJ,
        redirectStart: RJ,
        renderBlockingStatus: CJ,
        requestStart: tJ,
        responseEnd: gJ,
        responseStart: pJ,
        responseStatus: qJ,
        secureConnectionStart: jJ,
        transferSize: IJ,
        workerStart: wJ
      } = JJ;
      return {
        name: iJ,
        httpHost: Ke(iJ),
        duration: le(WJ),
        tcpHandshakeTime: le(ZJ - cJ),
        dnsLookupTime: le(sJ - nJ),
        tlsNegotiationTime: le(ZJ - jJ),
        responseStatus: le(qJ),
        redirectTime: le(SJ - RJ),
        requestTime: le(pJ - tJ),
        responseTime: le(gJ - pJ),
        fetchTime: le(gJ - xJ),
        serviceWorkerTime: le(wJ > 0 ? xJ - wJ : 0),
        decodedBodySize: le(eJ),
        encodedBodySize: le(PJ),
        cacheHitStatus: function() {
          let JJ = "fullLoad";
          0 === IJ ? eJ > 0 && (JJ = "cache") : null != qJ ? 304 === qJ && (JJ = "conditionalFetch") : PJ > 0 && IJ < PJ && (JJ = "conditionalFetch");
          return JJ
        }(),
        renderBlockingStatus: le(CJ),
        protocol: hJ,
        initiatorType: FJ,
        visibilityState: document.visibilityState,
        ttfb: le(pJ - tJ),
        transferSize: le(IJ)
      }
    }

    function Oe(JJ) {
      const {
        activationStart: ZJ,
        domComplete: cJ,
        domContentLoadedEventEnd: eJ,
        domContentLoadedEventStart: sJ,
        domInteractive: nJ,
        fetchStart: WJ,
        loadEventEnd: PJ,
        loadEventStart: xJ,
        responseStart: FJ,
        type: iJ
      } = JJ, hJ = function() {
        var JJ;
        return null != (null === (JJ = performance.timing) || void 0 === JJ ? void 0 : JJ.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return iZ(iZ({}, ue(JJ)), {}, {
        pageLoadTime: le(cJ - WJ),
        documentParsingTime: le(hJ ? nJ - hJ : null),
        domProcessingTime: le(cJ - nJ),
        domContentLoadHandlerTime: le(eJ - sJ),
        onLoadTime: le(PJ - xJ),
        ttfb: le(Math.max(FJ - (null !== ZJ && void 0 !== ZJ ? ZJ : 0), 0)),
        type: iJ
      })
    }

    function Ke(JJ) {
      try {
        return new URL(JJ).host || dc
      } catch (ZJ) {
        return dc
      }
    }

    function le(JJ) {
      return null == JJ ? dc : "number" === typeof JJ ? Math.round(JJ > 0 ? JJ : 0).toString() : JJ.toString()
    }
    const Ne = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function ye(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      try {
        var PJ = JJ[nJ](WJ),
          xJ = PJ.value
      } catch (JJ) {
        return void cJ(JJ)
      }
      PJ.done ? ZJ(xJ) : Promise.resolve(xJ).then(eJ, sJ)
    }

    function De(JJ) {
      return function() {
        var ZJ = this,
          cJ = arguments;
        return new Promise((function(eJ, sJ) {
          var nJ = JJ.apply(ZJ, cJ);

          function WJ(JJ) {
            ye(nJ, eJ, sJ, WJ, PJ, "next", JJ)
          }

          function PJ(JJ) {
            ye(nJ, eJ, sJ, WJ, PJ, "throw", JJ)
          }
          WJ(void 0)
        }))
      }
    }
    const Be = new qc;
    var re = class extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = cc
      }
      initialize() {
        var JJ = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ZJ = !1;
        const cJ = () => {
          ! function(JJ) {
            if ("complete" === document.readyState) JJ();
            else {
              const ZJ = () => {
                "complete" === document.readyState && (JJ(), document.removeEventListener("readystatechange", ZJ))
              };
              document.addEventListener("readystatechange", ZJ)
            }
          }(De((function*() {
            if (ZJ) return;
            const cJ = JJ.api.pushEvent,
              {
                faroNavigationId: eJ
              } = yield function(JJ) {
                let ZJ;
                const cJ = new Promise((JJ => {
                  ZJ = JJ
                }));
                return new PerformanceObserver((cJ => {
                  var eJ;
                  const [sJ] = cJ.getEntries();
                  if (null == sJ || fJ(sJ.name)) return;
                  const nJ = sJ.toJSON();
                  let WJ = de(null === nJ || void 0 === nJ ? void 0 : nJ.serverTiming);
                  const PJ = null !== (eJ = JZ("com.grafana.faro.lastNavigationId", UJ)) && void 0 !== eJ ? eJ : dc,
                    xJ = iZ(iZ({}, Oe(nJ)), {}, {
                      faroNavigationId: pZ(),
                      faroPreviousNavigationId: PJ
                    });
                  ZZ("com.grafana.faro.lastNavigationId", xJ.faroNavigationId, UJ), JJ("faro.performance.navigation", xJ, void 0, {
                    spanContext: WJ,
                    timestampOverwriteMs: Me(nJ.startTime)
                  }), ZJ(xJ)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), cJ
              }(cJ);
            ZJ || null == eJ || function(JJ, ZJ, cJ, eJ) {
              const sJ = eJ.trackResources;
              new PerformanceObserver((eJ => {
                const nJ = eJ.getEntries(),
                  WJ = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const PJ of nJ) {
                  if (fJ(PJ.name)) continue;
                  null === cJ || void 0 === cJ || cJ.notify({
                    type: "resource"
                  });
                  const eJ = PJ.toJSON();
                  let nJ = de(null === eJ || void 0 === eJ ? void 0 : eJ.serverTiming);
                  (null == sJ && Ye(eJ, Ne) || sJ) && ZJ("faro.performance.resource", iZ(iZ({}, ue(eJ)), {}, {
                    faroNavigationId: JJ,
                    faroResourceId: pZ()
                  }), void 0, {
                    spanContext: nJ,
                    timestampOverwriteMs: Me(eJ.startTime, WJ)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(eJ, cJ, Be, JJ.config)
          })))
        };
        this.cancelInitialization = () => {
          ZJ = !0, document.removeEventListener("prerenderingchange", cJ)
        }, document.prerendering ? document.addEventListener("prerenderingchange", cJ, {
          once: !0
        }) : cJ()
      }
      destroy() {
        var JJ;
        null === (JJ = this.cancelInitialization) || void 0 === JJ || JJ.call(this), this.cancelInitialization = void 0
      }
    };
    const me = "data-faro-user-action-name",
      fe = me.replace(/-name$/, "-timeout"),
      Xe = 1e3;

    function Ue(JJ) {
      return `data-${(JJ.startsWith("data-")?JJ.slice(5):JJ).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Te(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yZ;
      if (void 0 === JJ) return ZJ;
      let eJ = NaN;
      try {
        eJ = "string" === typeof JJ && "" === JJ.trim() ? NaN : Number(JJ)
      } catch (sJ) {}
      return !Number.isFinite(eJ) || eJ <= 0 ? (cJ(`initialActivityTimeout must be a finite number greater than zero; using ${ZJ} ms`), ZJ) : eJ > 1e3 ? (cJ(`initialActivityTimeout cannot exceed ${Xe} ms; clamping to the maximum`), Xe) : eJ
    }

    function oe(JJ, ZJ, cJ) {
      return void 0 !== JJ && window.clearTimeout(JJ), window.setTimeout((() => {
        ZJ()
      }), cJ)
    }

    function Zs(JJ) {
      return JJ.type === pc
    }
    let cs, es;

    function ss() {
      return cs || (cs = new qc), es || (es = new MutationObserver(((JJ, ZJ) => {
        cs.notify({
          type: "dom-mutation"
        })
      })), es.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), cs
    }
    const ns = "fetch",
      Ws = "xhr";
    let Ps, xs, Fs, is, hs = !1;

    function Ss() {
      if (Ps) return Ps;

      function JJ(JJ) {
        Ps.notify({
          type: gc,
          request: JJ
        })
      }

      function ZJ(JJ) {
        Ps.notify({
          type: pc,
          request: JJ
        })
      }
      return Ps = new qc, hs || (! function(JJ) {
        let {
          onRequestEnd: ZJ,
          onRequestStart: cJ
        } = JJ;
        Fs || (Fs = window.fetch);
        window.fetch = function() {
          var JJ, eJ;
          const sJ = null !== (JJ = XJ(arguments[0])) && void 0 !== JJ ? JJ : "",
            nJ = fJ(sJ),
            WJ = (null !== (eJ = arguments[1]) && void 0 !== eJ ? eJ : {}).method,
            PJ = pZ();
          return nJ || cJ({
            url: sJ,
            method: WJ,
            requestId: PJ,
            apiType: ns
          }), Fs.apply(this, arguments).then((JJ => (nJ || ZJ({
            url: sJ,
            method: WJ,
            requestId: PJ,
            apiType: ns
          }), JJ))).catch((JJ => {
            throw nJ || ZJ({
              url: sJ,
              method: WJ,
              requestId: PJ,
              apiType: ns
            }), JJ
          }))
        }
      }({
        onRequestStart: JJ,
        onRequestEnd: ZJ
      }), function(JJ) {
        let {
          onRequestStart: ZJ,
          onRequestEnd: cJ
        } = JJ;
        xs || (xs = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const JJ = arguments[1],
            eJ = fJ(JJ),
            sJ = arguments[0],
            nJ = pZ();
          this.addEventListener("loadstart", (function() {
            eJ || ZJ({
              url: JJ,
              method: sJ,
              requestId: nJ,
              apiType: Ws
            })
          })), this.addEventListener("load", (function() {
            eJ || cJ({
              url: JJ,
              method: sJ,
              requestId: nJ,
              apiType: Ws
            })
          })), this.addEventListener("error", (function() {
            eJ || cJ({
              url: JJ,
              method: sJ,
              requestId: nJ,
              apiType: Ws
            })
          })), this.addEventListener("abort", (function() {
            eJ || cJ({
              url: JJ,
              method: sJ,
              requestId: nJ,
              apiType: Ws
            })
          })), xs.apply(this, arguments)
        }
      }({
        onRequestStart: JJ,
        onRequestEnd: ZJ
      }), hs = !0), Ps
    }
    let Rs, Cs = !1;
    let ts = function(JJ) {
      return JJ[JJ.Started = 0] = "Started", JJ[JJ.Halted = 1] = "Halted", JJ[JJ.Cancelled = 2] = "Cancelled", JJ[JJ.Ended = 3] = "Ended", JJ
    }({});
    var gs = class {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = JJ, this.logDebug = ZJ, this.initialActivityTimeout = cJ, this.http = Ss(), this.dom = ss(), this.perf = (is || (is = new qc), Cs || (Rs = Be.subscribe((JJ => {
          "resource" === JJ.type && is.notify({
            type: "resource-entry"
          })
        })), Cs = !0), is), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new qc).merge(this.http, this.dom, this.perf).takeWhile((() => [ts.Started, ts.Halted].includes(this.userAction.getState()))).filter((JJ => !!(this.userAction.getState() !== ts.Halted || Zs(JJ) && this.runningRequests.has(JJ.request.requestId)))).subscribe((JJ => {
          (function(JJ) {
            return JJ.type === gc
          })(JJ) && this.runningRequests.set(JJ.request.requestId, JJ.request), Zs(JJ) && this.runningRequests.delete(JJ.request.requestId), Zs(JJ) ? this.userAction.getState() === ts.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((JJ => [ts.Ended, ts.Cancelled].includes(JJ))).first().subscribe((() => this.cleanup())), this.startupTid = oe(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ts.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ts.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = oe(this.haltTid, (() => {
          this.userAction.getState() === ts.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var JJ, ZJ;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (JJ = this.allMonitorsSub) || void 0 === JJ || JJ.unsubscribe(), null === (ZJ = this.stateSub) || void 0 === ZJ || ZJ.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(JJ) {
        void 0 !== JJ && window.clearTimeout(JJ)
      }
    };

    function ps(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yZ;
      var cJ;
      const {
        api: eJ,
        config: sJ,
        internalLogger: nJ
      } = JJ, WJ = Te(null === (cJ = sJ.userActionsInstrumentation) || void 0 === cJ ? void 0 : cJ.initialActivityTimeout, 100, ZJ);
      return {
        processUserEvent: function(JJ) {
          var ZJ, cJ;
          const nJ = null !== (ZJ = null === (cJ = sJ.userActionsInstrumentation) || void 0 === cJ ? void 0 : cJ.dataAttributeName) && void 0 !== ZJ ? ZJ : me,
            WJ = JJ.target;
          if (!(WJ instanceof Element)) return;
          const PJ = function(JJ, ZJ) {
              let cJ = JJ;
              for (; cJ;) {
                if (cJ.hasAttribute(ZJ)) return cJ;
                cJ = cJ.parentElement
              }
              return null
            }(WJ, Ue(nJ)),
            xJ = function(JJ, ZJ) {
              if (!JJ) return;
              const cJ = function(JJ) {
                  return Ue(JJ).slice(5).replace(/-(.)/g, ((JJ, ZJ) => ZJ.toUpperCase()))
                }(ZJ),
                eJ = JJ.dataset;
              for (const sJ in eJ)
                if (sJ === cJ) return eJ[sJ]
            }(PJ, nJ);
          if (!PJ || !xJ) return;
          const FJ = function(JJ, ZJ) {
            const cJ = JJ.getAttribute(function(JJ) {
              const ZJ = Ue(JJ);
              return ZJ.endsWith("-name") ? `${ZJ.slice(0,-5)}-timeout` : `${ZJ}-timeout`
            }(ZJ));
            return null === cJ ? void 0 : Number(cJ)
          }(PJ, nJ);
          eJ.startUserAction(xJ, {}, {
            triggerName: JJ.type,
            initialActivityTimeout: FJ
          })
        },
        processUserActionStarted: function(JJ, cJ) {
          const eJ = JJ,
            sJ = Te(cJ, WJ, ZJ);
          new gs(eJ, nJ.debug, sJ).attach()
        }
      }
    }
    const qs = "user_action_start",
      Is = {
        Normal: "normal",
        Critical: "critical"
      };
    var ws = class {
        constructor() {
          this.buffer = []
        }
        addItem(JJ) {
          this.buffer.push(JJ)
        }
        flushBuffer(JJ) {
          if (vJ(JJ))
            for (const ZJ of this.buffer) JJ(ZJ);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Ls = class extends qc {
        constructor(JJ) {
          let {
            name: ZJ,
            parentId: cJ,
            trigger: eJ,
            transports: sJ,
            attributes: nJ,
            trackUserActionsExcludeItem: WJ,
            importance: PJ = Is.Normal,
            pushEvent: xJ
          } = JJ;
          super(), this.name = ZJ, this.attributes = nJ, this.id = pZ(), this.trigger = eJ, this.parentId = null !== cJ && void 0 !== cJ ? cJ : this.id, this.trackUserActionsExcludeItem = WJ, this.importance = PJ, this._pushEvent = xJ, this._itemBuffer = new ws, this._transports = sJ, this._state = 0, this._start()
        }
        addItem(JJ) {
          return 0 === this._state && (this._itemBuffer.addItem(JJ), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = SZ(), this._startTimeMono = RZ())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((JJ => {
            this._transports.execute(JJ)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const JJ = SZ(),
            ZJ = RZ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((JJ => {
            if (function(JJ, ZJ) {
                return (null === ZJ || void 0 === ZJ ? void 0 : ZJ(JJ)) || "measurement" === JJ.type && "web-vitals" === JJ.payload.type
              }(JJ, this.trackUserActionsExcludeItem)) return void this._transports.execute(JJ);
            const ZJ = TZ(TZ({}, JJ), {}, {
              payload: TZ(TZ({}, JJ.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ZJ)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", TZ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: JJ.toString(),
            userActionDuration: ZJ.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, MZ(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: JJ => (JJ.action = {
              id: this.id,
              name: this.name
            }, JJ)
          })
        }
        getState() {
          return this._state
        }
      };
    const As = new qc;

    function bs(JJ, ZJ) {
      return !!JJ && (0 === (null === JJ || void 0 === JJ ? void 0 : JJ.getState()) && (JJ.addItem(ZJ), !0))
    }
    var Es = class extends Zc {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = cc
        }
        initialize() {
          const {
            processUserEvent: JJ,
            processUserActionStarted: ZJ
          } = ps(tJ, (JJ => this.logWarn(JJ)));
          this._processUserEvent = JJ, this._processKeydown = ZJ => {
            [" ", "Enter"].includes(ZJ.key) && JJ(ZJ)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = As.subscribe((JJ => {
            let {
              type: cJ,
              userAction: eJ,
              initialActivityTimeout: sJ
            } = JJ;
            "user_action_start" === cJ && ZJ(eJ, sJ)
          }))
        }
        destroy() {
          var JJ;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (JJ = this._userActionSub) || void 0 === JJ || JJ.unsubscribe()
        }
      },
      Hs = class extends Zc {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = cc, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(JJ) {
          const ZJ = {
            blockedURI: JJ.blockedURI,
            columnNumber: JJ.columnNumber,
            disposition: JJ.disposition,
            documentURI: JJ.documentURI,
            effectiveDirective: JJ.effectiveDirective,
            lineNumber: JJ.lineNumber,
            originalPolicy: JJ.originalPolicy,
            referrer: JJ.referrer,
            sample: JJ.sample,
            sourceFile: JJ.sourceFile,
            statusCode: JJ.statusCode,
            violatedDirective: JJ.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", MZ(ZJ))
        }
      };
    var as = class extends qc {
      constructor(JJ, ZJ) {
        var cJ, eJ, sJ, nJ;
        super(), this._tracking = !1, this.eventsObservable = JJ, this._options = {
          inactivityMs: null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.inactivityMs) && void 0 !== cJ ? cJ : 100,
          drainTimeoutMs: null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.drainTimeoutMs) && void 0 !== eJ ? eJ : 1e4,
          isOperationStart: null !== (sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.isOperationStart) && void 0 !== sJ ? sJ : () => {},
          isOperationEnd: null !== (nJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.isOperationEnd) && void 0 !== nJ ? nJ : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((JJ => {
          var ZJ;
          this._lastEventTime = RZ(), null === (ZJ = this._currentEvents) || void 0 === ZJ || ZJ.push(JJ);
          const cJ = this._options.isOperationStart(JJ);
          var eJ;
          cJ && (null === (eJ = this._activeOperations) || void 0 === eJ || eJ.set(cJ, !0));
          const sJ = this._options.isOperationEnd(JJ);
          var nJ;
          sJ && (null === (nJ = this._activeOperations) || void 0 === nJ || nJ.delete(sJ));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = RZ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let JJ;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), JJ = this.hasActiveOperations() ? RZ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: JJ
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = vs(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = vs(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(JJ) {
        JJ && clearTimeout(JJ)
      }
    };

    function vs(JJ, ZJ, cJ) {
      return JJ && clearTimeout(JJ), JJ = setTimeout((() => {
        ZJ()
      }), cJ)
    }
    let zs;
    const Qs = new Set,
      Vs = new Map;
    let Gs, ks, ds, Ms, Ys, us, Os, Ks, ls = !1;
    var Ns = class extends Zc {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = cc
      }
      initialize() {
        const JJ = Ss(),
          ZJ = ss(),
          cJ = function() {
            function JJ(JJ, ZJ) {
              const cJ = null !== ZJ && void 0 !== ZJ ? ZJ : location.href;
              cJ !== ks && (Gs.notify({
                type: "url-change",
                from: ks,
                to: cJ,
                trigger: JJ
              }), ks = cJ)
            }
            if (Gs || (Gs = new qc, ks = location.href), !ls)
              if ("navigation" in window && "NavigateEvent" in window) {
                Os = ZJ => {
                  try {
                    const cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.destination;
                    (null === cJ || void 0 === cJ ? void 0 : cJ.sameDocument) && "string" === typeof cJ.url && JJ("navigate", cJ.url)
                  } catch (cJ) {}
                }, window.navigation.addEventListener("navigate", Os);
                const ZJ = window.NavigateEvent;
                ZJ && ZJ.prototype && "function" === typeof ZJ.prototype.intercept && (Ks || (Ks = ZJ.prototype.intercept), ZJ.prototype.intercept = function(ZJ) {
                  try {
                    const ZJ = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      cJ = null === this || void 0 === this ? void 0 : this.destination;
                    ZJ && cJ && !1 === cJ.sameDocument && "string" === typeof cJ.url && JJ("navigate-intercept", cJ.url)
                  } catch (cJ) {}
                  return Ks.call(this, ZJ)
                }), ls = !0
              } else ds || (ds = window.history.pushState), window.history.pushState = function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                const sJ = ds.apply(window.history, cJ);
                return JJ("pushState"), sJ
              }, Ms || (Ms = window.history.replaceState), window.history.replaceState = function() {
                for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
                const sJ = Ms.apply(window.history, cJ);
                return JJ("replaceState"), sJ
              }, Ys = () => JJ("popstate"), us = () => JJ("hashchange"), window.addEventListener("popstate", Ys), window.addEventListener("hashchange", us), ls = !0;
            return Gs
          }(),
          eJ = (sJ = ["pointerdown", "keydown"], zs || (zs = new qc), sJ.forEach((JJ => {
            if (!Qs.has(JJ)) {
              const ZJ = () => {
                zs.notify({
                  type: "interaction",
                  name: JJ
                })
              };
              window.addEventListener(JJ, ZJ), Qs.add(JJ), Vs.set(JJ, ZJ)
            }
          })), zs);
        var sJ;
        const nJ = new as((new qc).merge(JJ, ZJ, cJ), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: JJ => function(JJ) {
            return JJ.type === gc
          }(JJ) ? JJ.request.requestId : void 0,
          isOperationEnd: JJ => function(JJ) {
            return JJ.type === pc
          }(JJ) ? JJ.request.requestId : void 0
        });
        nJ.filter((JJ => "tracking-ended" === JJ.message)).subscribe((JJ => {
          var ZJ, cJ;
          if ((null === (ZJ = JJ.events) || void 0 === ZJ ? void 0 : ZJ.some((JJ => "url-change" === JJ.type))) && (null === (cJ = JJ.events) || void 0 === cJ ? void 0 : cJ.some((JJ => "dom-mutation" === JJ.type)))) {
            var eJ;
            const ZJ = null === (eJ = JJ.events) || void 0 === eJ ? void 0 : eJ.find((JJ => "url-change" === JJ.type));
            tJ.api.pushEvent("faro.navigation", {
              fromUrl: null === ZJ || void 0 === ZJ ? void 0 : ZJ.from,
              toUrl: null === ZJ || void 0 === ZJ ? void 0 : ZJ.to,
              sameDocument: String(!0),
              duration: JJ.duration
            })
          }
        })), eJ.subscribe((() => {
          nJ.startTracking()
        }))
      }
    };

    function ys() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ZJ = [new Es, new kc, new Ge, new ec, new Mc, new Ns];
      return !1 !== JJ.enablePerformanceInstrumentation && ZJ.unshift(new re), !1 !== JJ.enableContentSecurityPolicyInstrumentation && ZJ.push(new Hs), !1 !== JJ.captureConsole && ZJ.push(new Vc), ZJ
    }
    var Ds = cJ(7764);
    let Bs, rs;

    function ms() {
      const JJ = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Bs === JJ && rs || (rs = new Ds.UAParser(JJ).getResult(), Bs = JJ), rs
    }
    const fs = () => {
        const {
          browser: JJ,
          os: ZJ,
          ua: cJ
        } = ms(), {
          name: eJ,
          version: sJ
        } = JJ, {
          name: nJ,
          version: WJ
        } = ZJ, PJ = navigator.language, xJ = cJ.includes("Mobi"), FJ = function() {
          if (!eJ || !sJ) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== eJ && void 0 !== eJ ? eJ : dc,
            version: null !== sJ && void 0 !== sJ ? sJ : dc,
            os: `${null!==nJ&&void 0!==nJ?nJ:dc} ${null!==WJ&&void 0!==WJ?WJ:dc}`,
            userAgent: null !== cJ && void 0 !== cJ ? cJ : dc,
            language: null !== PJ && void 0 !== PJ ? PJ : dc,
            mobile: xJ,
            brands: null !== FJ && void 0 !== FJ ? FJ : dc,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Xs = () => {
        const {
          name: JJ,
          version: ZJ
        } = ms().os;
        if (!JJ && !ZJ) return {};
        const cJ = {};
        return JJ && (cJ.name = JJ), ZJ && (cJ.version = ZJ), {
          os: cJ
        }
      };

    function Us(JJ) {
      var ZJ, cJ, eJ;
      return {
        id: null !== (ZJ = null === (cJ = tJ.config) || void 0 === cJ || null === (cJ = cJ.sessionTracking) || void 0 === cJ || null === (eJ = cJ.generateSessionId) || void 0 === eJ ? void 0 : eJ.call(cJ)) && void 0 !== ZJ ? ZJ : pZ(),
        attributes: JJ
      }
    }
    const Ts = () => ({
      sdk: {
        name: "faro-web",
        version: cc
      }
    });
    var os = class extends Jc {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Jn = function(JJ) {
      return JJ.EXCEPTION = "exception", JJ.LOG = "log", JJ.MEASUREMENT = "measurement", JJ.TRACE = "trace", JJ.EVENT = "event", JJ
    }({});
    const Zn = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function cn(JJ, ZJ) {
      var cJ, eJ;
      if (void 0 === ZJ) return JJ;
      if (void 0 === JJ) return {
        resourceSpans: ZJ
      };
      const sJ = null === (cJ = JJ.resourceSpans) || void 0 === cJ ? void 0 : cJ[0];
      if (void 0 === sJ) return JJ;
      const nJ = (null === sJ || void 0 === sJ ? void 0 : sJ.scopeSpans) || [],
        WJ = (null === ZJ || void 0 === ZJ || null === (eJ = ZJ[0]) || void 0 === eJ ? void 0 : eJ.scopeSpans) || [];
      return TZ(TZ({}, JJ), {}, {
        resourceSpans: [TZ(TZ({}, sJ), {}, {
          scopeSpans: [...nJ, ...WJ]
        })]
      })
    }

    function en(JJ) {
      let ZJ = {
        meta: {}
      };
      return void 0 !== JJ[0] && (ZJ.meta = JJ[0].meta), JJ.forEach((JJ => {
        switch (JJ.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const cJ = Zn[JJ.type],
              eJ = ZJ[cJ];
            ZJ = TZ(TZ({}, ZJ), {}, {
              [cJ]: void 0 === eJ ? [JJ.payload] : [...eJ, JJ.payload]
            });
            break
          }
          case "trace":
            ZJ = TZ(TZ({}, ZJ), {}, {
              traces: cn(ZJ.traces, JJ.payload.resourceSpans)
            })
        }
      })), ZJ
    }
    var sn = class extends os {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = JJ, this.name = "@grafana/faro-web-sdk:transport-console", this.version = cc
      }
      send(JJ) {
        var ZJ;
        return this.unpatchedConsole[null !== (ZJ = this.options.level) && void 0 !== ZJ ? ZJ : jc.DEBUG]("New event", en([JJ]))
      }
    };
    const nn = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Wn = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Pn = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      xn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Fn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      hn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Sn(JJ) {
      let {
        weekday: ZJ,
        day: cJ,
        month: eJ,
        year: sJ,
        hour: nJ,
        minute: WJ,
        second: PJ
      } = JJ;
      if (sJ < 1900 || cJ < 1 || nJ > 23 || WJ > 59 || PJ > 60) return;
      const xJ = 60 === PJ,
        FJ = new Date(0);
      return FJ.setUTCFullYear(sJ, eJ, cJ), FJ.setUTCHours(nJ, WJ, xJ ? 59 : PJ, 0), FJ.getUTCDay() === ZJ && FJ.getUTCDate() === cJ && FJ.getUTCMonth() === eJ && FJ.getUTCFullYear() === sJ && FJ.getUTCHours() === nJ && FJ.getUTCMinutes() === WJ && FJ.getUTCSeconds() === (xJ ? 59 : PJ) ? FJ.getTime() + (xJ ? 1e3 : 0) : void 0
    }
    var Rn = class {
      constructor(JJ) {
        this.options = JJ, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var JJ = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ZJ = this.sequence++;
        let cJ = !1;
        return {
          deliver: function() {
            var cJ = De((function*(cJ) {
              const eJ = JJ.options.getNow();
              let sJ, nJ = 0;
              for (;;) {
                var WJ, PJ, xJ;
                const FJ = JJ.options.retry.maxAttempts - nJ,
                  iJ = yield JJ.runAttempt((() => cJ(FJ, JJ.unloading)), nJ > 0);
                if (nJ += iJ.attemptsMade, "success" === iJ.kind) return {
                  kind: "success",
                  attempts: nJ,
                  elapsedTimeMs: JJ.options.getNow() - eJ
                };
                if (sJ = iJ.failure, "terminal" === iJ.kind || JJ.unloading) return {
                  kind: "terminal",
                  attempts: nJ,
                  elapsedTimeMs: JJ.options.getNow() - eJ,
                  failure: sJ
                };
                if (nJ >= JJ.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: nJ,
                  elapsedTimeMs: JJ.options.getNow() - eJ,
                  failure: sJ,
                  reason: "retries-exhausted"
                };
                if (null != iJ.retryAfterMs && iJ.retryAfterMs > JJ.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: nJ,
                  elapsedTimeMs: JJ.options.getNow() - eJ,
                  failure: sJ,
                  reason: "retry-after-too-long"
                };
                const hJ = Math.min(null !== (WJ = iJ.retryAfterMs) && void 0 !== WJ ? WJ : JJ.options.retry.initialBackoffMs * Math.pow(JJ.options.retry.backoffMultiplier, nJ - 1), JJ.options.retry.maxBackoffMs);
                if (null === (PJ = (xJ = JJ.options).onRetry) || void 0 === PJ || PJ.call(xJ, hJ, nJ + 1), yield JJ.waitForTurn(ZJ, hJ)) {
                  const ZJ = JJ.options.retry.maxAttempts - nJ,
                    sJ = yield JJ.runAttempt((() => cJ(ZJ, !0)));
                  return nJ += sJ.attemptsMade, {
                    kind: "success" === sJ.kind ? "success" : "terminal",
                    attempts: nJ,
                    elapsedTimeMs: JJ.options.getNow() - eJ,
                    failure: "success" === sJ.kind ? void 0 : sJ.failure
                  }
                }
              }
            }));
            return function(JJ) {
              return cJ.apply(this, arguments)
            }
          }(),
          release: () => {
            cJ || (cJ = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const JJ = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ZJ of JJ) ZJ.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((cJ, eJ) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ZJ = () => {
                this.inProgress--, this.runNextAttempt()
              };
              JJ().then((JJ => {
                ZJ(), cJ(JJ)
              }), (JJ => {
                ZJ(), eJ(JJ)
              }))
            },
            isRedelivery: ZJ
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const JJ = this.options.getNow(),
            ZJ = this.attemptQueue.findIndex((ZJ => {
              let {
                isRedelivery: cJ
              } = ZJ;
              return this.unloading || !cJ || JJ >= this.nextSendAt
            }));
          if (ZJ < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - JJ)));
          const [cJ] = this.attemptQueue.splice(ZJ, 1);
          cJ.isRedelivery && !this.unloading && (this.nextSendAt = JJ + 1), cJ.run()
        }
      }
      waitForTurn(JJ, ZJ) {
        const cJ = Math.min(ZJ * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ZJ => {
          this.waiting.push({
            sequence: JJ,
            readyAt: this.options.getNow() + cJ,
            resolve: ZJ
          }), this.waiting.sort(((JJ, ZJ) => JJ.readyAt === ZJ.readyAt ? JJ.sequence - ZJ.sequence : JJ.readyAt - ZJ.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const JJ = this.waiting[0],
          ZJ = JJ.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ZJ = this.waiting.indexOf(JJ);
          ZJ >= 0 && this.waiting.splice(ZJ, 1), JJ.resolve(!1), this.scheduleNext()
        }), Math.max(0, ZJ - this.options.getNow()))
      }
    };

    function Cn(JJ, ZJ) {
      if (null == JJ) return {};
      var cJ, eJ, sJ = function(JJ, ZJ) {
        if (null == JJ) return {};
        var cJ = {};
        for (var eJ in JJ)
          if ({}.hasOwnProperty.call(JJ, eJ)) {
            if (ZJ.includes(eJ)) continue;
            cJ[eJ] = JJ[eJ]
          } return cJ
      }(JJ, ZJ);
      if (Object.getOwnPropertySymbols) {
        var nJ = Object.getOwnPropertySymbols(JJ);
        for (eJ = 0; eJ < nJ.length; eJ++) cJ = nJ[eJ], ZJ.includes(cJ) || {}.propertyIsEnumerable.call(JJ, cJ) && (sJ[cJ] = JJ[cJ])
      }
      return sJ
    }

    function tn(JJ) {
      const {
        size: ZJ,
        concurrency: cJ
      } = JJ, eJ = [];
      let sJ = 0;
      const nJ = () => {
        if (sJ < cJ && eJ.length) {
          const {
            producer: JJ,
            resolve: ZJ,
            reject: cJ
          } = eJ.shift();
          sJ++, JJ().then((JJ => {
            sJ--, nJ(), ZJ(JJ)
          }), (JJ => {
            sJ--, nJ(), cJ(JJ)
          }))
        }
      };
      return {
        add: JJ => {
          if (eJ.length + sJ >= ZJ) throw new Error("Task buffer full");
          return new Promise(((ZJ, cJ) => {
            eJ.push({
              producer: JJ,
              resolve: ZJ,
              reject: cJ
            }), nJ()
          }))
        }
      }
    }
    const gn = ["headers"],
      pn = ["keepalive", "signal"],
      qn = new Set([408, 425, 429, 500, 502, 503, 504]),
      jn = new Set([429, 503]);
    let In = 0,
      wn = 0;
    var Ln = class extends Error {};
    var An = class extends os {
      constructor(JJ) {
        var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ;
        super(), this.options = JJ, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = cc, this.pendingCustomSends = 0, this.getNow = null !== (ZJ = JJ.getNow) && void 0 !== ZJ ? ZJ : Date.now, this.requestTimeoutMs = null !== (cJ = JJ.requestTimeoutMs) && void 0 !== cJ ? cJ : 1e4, this.compressionEnabled = null !== (eJ = JJ.requestCompression) && void 0 !== eJ && eJ && "undefined" !== typeof CompressionStream, JJ.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Rn({
          bufferSize: null !== (sJ = JJ.bufferSize) && void 0 !== sJ ? sJ : 30,
          concurrency: null !== (nJ = JJ.concurrency) && void 0 !== nJ ? nJ : 5,
          retry: {
            maxAttempts: null !== (WJ = null === (PJ = JJ.retry) || void 0 === PJ ? void 0 : PJ.maxAttempts) && void 0 !== WJ ? WJ : 3,
            initialBackoffMs: null !== (xJ = null !== (FJ = null === (iJ = JJ.retry) || void 0 === iJ ? void 0 : iJ.initialBackoffMs) && void 0 !== FJ ? FJ : JJ.defaultRateLimitBackoffMs) && void 0 !== xJ ? xJ : 1e3,
            maxBackoffMs: null !== (hJ = null === (SJ = JJ.retry) || void 0 === SJ ? void 0 : SJ.maxBackoffMs) && void 0 !== hJ ? hJ : 3e4,
            backoffMultiplier: null !== (RJ = null === (CJ = JJ.retry) || void 0 === CJ ? void 0 : CJ.backoffMultiplier) && void 0 !== RJ ? RJ : 2
          },
          getNow: this.getNow,
          getRandom: null !== (tJ = JJ.getRandom) && void 0 !== tJ ? tJ : Math.random,
          onRetry: (JJ, ZJ) => {
            this.logDebug(`Retrying failed request after ${JJ}ms. Attempt ${ZJ}.`)
          }
        }), this.customPromiseBuffer = tn({
          size: null !== (gJ = JJ.bufferSize) && void 0 !== gJ ? gJ : 30,
          concurrency: null !== (pJ = JJ.concurrency) && void 0 !== pJ ? pJ : 5
        }), this.defaultPromiseBuffer = {
          add: JJ => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(JJ);
            const ZJ = this.deliveryQueue.reserve();
            if (!ZJ) throw new Error("Task buffer full");
            return this.runBufferedTask(ZJ, JJ)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (JJ => {
          JJ.persisted && this.deliveryQueue.resume()
        })))
      }
      send(JJ) {
        var ZJ = this;
        return De((function*() {
          const cJ = ZJ.promiseBuffer;
          if (cJ !== ZJ.defaultPromiseBuffer || cJ.add !== ZJ.defaultBufferAdd) {
            ZJ.pendingCustomSends++;
            try {
              yield cJ.add((() => ZJ.deliver(JJ)))
            } catch (eJ) {
              ZJ.logError("Permanent delivery failure", {
                error: eJ,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ZJ.pendingCustomSends--
            }
          } else yield ZJ.deliver(JJ)
        }))()
      }
      runBufferedTask(JJ, ZJ) {
        return De((function*() {
          let cJ;
          try {
            return yield JJ.deliver(De((function*() {
              return cJ = yield ZJ(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), cJ
          } finally {
            JJ.release()
          }
        }))()
      }
      deliver(JJ) {
        var ZJ = this;
        return De((function*() {
          const cJ = ZJ.deliveryQueue.reserve();
          if (cJ) try {
            const eJ = yield ZJ.prepareRequest(JJ), sJ = yield cJ.deliver(((JJ, cJ) => ZJ.performAttempt(eJ, JJ, cJ)));
            "terminal" === sJ.kind && ZJ.logError("retries-exhausted" === sJ.reason ? "Delivery retries exhausted" : "Permanent delivery failure", iZ(iZ({}, sJ.failure), {}, {
              reason: sJ.reason,
              attempts: sJ.attempts,
              elapsedTimeMs: sJ.elapsedTimeMs
            }))
          } catch (eJ) {
            ZJ.logError("Permanent delivery failure", {
              error: eJ,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            cJ.release()
          } else ZJ.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var JJ;
        return [this.options.url].concat(null !== (JJ = this.config.ignoreUrls) && void 0 !== JJ ? JJ : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(JJ) {
        var ZJ = this;
        return De((function*() {
          var cJ, eJ;
          const sJ = en(JJ),
            nJ = null === (cJ = sJ.meta.session) || void 0 === cJ ? void 0 : cJ.id,
            WJ = JSON.stringify(sJ),
            PJ = null !== (eJ = ZJ.options.requestOptions) && void 0 !== eJ ? eJ : {},
            {
              headers: xJ = {}
            } = PJ,
            FJ = Cn(PJ, gn),
            {
              keepalive: iJ,
              signal: hJ
            } = FJ,
            SJ = Cn(FJ, pn),
            RJ = {};
          for (const [JJ, ZJ] of Object.entries(xJ)) RJ[JJ] = "function" === typeof ZJ ? yield ZJ(): ZJ;
          let CJ = WJ,
            tJ = function(JJ) {
              return "undefined" === typeof TextEncoder ? JJ.length : (new TextEncoder).encode(JJ).byteLength
            }(WJ);
          const gJ = {};
          return ZJ.compressionEnabled && (CJ = yield ZJ.compress(WJ), tJ = CJ.size, gJ["Content-Encoding"] = "gzip"), {
            bodySize: tJ,
            sessionId: nJ,
            requestInit: iZ({
              method: "POST",
              headers: iZ(iZ(iZ(iZ(iZ({
                "Content-Type": "application/json"
              }, gJ), RJ), ZJ.options.apiKey ? {
                "x-api-key": ZJ.options.apiKey
              } : {}), nJ ? {
                "x-faro-session-id": nJ
              } : {}), {}, {
                "Idempotency-Key": pZ(20)
              }),
              body: CJ
            }, SJ)
          }
        }))()
      }
      performAttempt(JJ, ZJ, cJ) {
        var eJ = this;
        return De((function*() {
          var sJ;
          const nJ = null === (sJ = eJ.options.requestOptions) || void 0 === sJ ? void 0 : sJ.signal;
          if (null === nJ || void 0 === nJ ? void 0 : nJ.aborted) return {
            kind: "terminal",
            failure: {
              error: nJ.reason
            },
            attemptsMade: 0
          };
          let WJ = 0;
          try {
            var PJ;
            const sJ = yield eJ.fetchWithKeepaliveFallback(JJ.requestInit, JJ.bodySize, !!cJ || (null === (PJ = eJ.options.requestOptions) || void 0 === PJ ? void 0 : PJ.keepalive), ZJ, (() => WJ++));
            if (eJ.handleResponse(sJ, JJ.sessionId), sJ.status >= 200 && sJ.status < 300) return {
              kind: "success",
              attemptsMade: WJ
            };
            const nJ = {
              status: sJ.status
            };
            return !qn.has(sJ.status) || cJ ? {
              kind: "terminal",
              failure: nJ,
              attemptsMade: WJ
            } : {
              kind: "retry",
              failure: nJ,
              attemptsMade: WJ,
              retryAfterMs: jn.has(sJ.status) ? eJ.getRetryAfterDelayMs(sJ) : void 0
            }
          } catch (xJ) {
            const JJ = {
              error: xJ
            };
            return (null === nJ || void 0 === nJ ? void 0 : nJ.aborted) || !eJ.isFetchNetworkError(xJ) || cJ ? {
              kind: "terminal",
              failure: JJ,
              attemptsMade: WJ
            } : {
              kind: "retry",
              failure: JJ,
              attemptsMade: WJ
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(JJ, ZJ, cJ, eJ, sJ) {
        var nJ = this;
        return De((function*() {
          const WJ = nJ.getNow(),
            PJ = nJ.reserveKeepalive(ZJ, cJ);
          try {
            return yield nJ.fetchWithTimeout(iZ(iZ({}, JJ), {}, {
              keepalive: PJ.keepalive
            }), nJ.requestTimeoutMs, sJ)
          } catch (FJ) {
            var xJ;
            if (PJ.keepalive && eJ > 1 && nJ.isFetchNetworkError(FJ) && !(FJ instanceof Ln) && !(null === (xJ = nJ.options.requestOptions) || void 0 === xJ || null === (xJ = xJ.signal) || void 0 === xJ ? void 0 : xJ.aborted)) {
              nJ.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ZJ = nJ.requestTimeoutMs - (nJ.getNow() - WJ);
              return nJ.fetchWithTimeout(iZ(iZ({}, JJ), {}, {
                keepalive: !1
              }), ZJ, sJ)
            }
            throw FJ
          } finally {
            PJ.release()
          }
        }))()
      }
      fetchWithTimeout(JJ, ZJ, cJ) {
        var eJ = this;
        return De((function*() {
          var sJ;
          const nJ = null === (sJ = eJ.options.requestOptions) || void 0 === sJ ? void 0 : sJ.signal;
          if (eJ.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return cJ(), fetch(eJ.options.url, iZ(iZ({}, JJ), {}, {
            signal: nJ
          }));
          if (ZJ <= 0) throw new Ln("Request timed out");
          const WJ = new AbortController,
            PJ = () => WJ.abort(null === nJ || void 0 === nJ ? void 0 : nJ.reason);
          null === nJ || void 0 === nJ || nJ.addEventListener("abort", PJ, {
            once: !0
          });
          let xJ = !1;
          const FJ = setTimeout((() => {
            xJ = !0, WJ.abort()
          }), ZJ);
          try {
            return cJ(), yield fetch(eJ.options.url, iZ(iZ({}, JJ), {}, {
              signal: WJ.signal
            }))
          } catch (iJ) {
            if (xJ && !(null === nJ || void 0 === nJ ? void 0 : nJ.aborted)) throw new Ln("Request timed out");
            throw iJ
          } finally {
            clearTimeout(FJ), null === nJ || void 0 === nJ || nJ.removeEventListener("abort", PJ)
          }
        }))()
      }
      getRetryAfterDelayMs(JJ) {
        const ZJ = JJ.headers.get("Retry-After");
        if (!ZJ) return;
        if (/^\d+$/.test(ZJ)) {
          const JJ = 1e3 * Number(ZJ);
          return Number.isFinite(JJ) ? JJ : Number.POSITIVE_INFINITY
        }
        const cJ = this.getNow(),
          eJ = function(JJ, ZJ) {
            const cJ = nn.exec(JJ);
            if (cJ) {
              const [, JJ, ZJ, eJ, sJ, nJ, WJ, PJ] = cJ;
              return Sn({
                weekday: xn.indexOf(JJ),
                day: Number(ZJ),
                month: hn.indexOf(eJ),
                year: Number(sJ),
                hour: Number(nJ),
                minute: Number(WJ),
                second: Number(PJ)
              })
            }
            const eJ = Wn.exec(JJ);
            if (eJ) {
              const [, JJ, cJ, WJ, PJ, xJ, FJ, iJ] = eJ, hJ = new Date(ZJ);
              if (Number.isNaN(hJ.getTime())) return;
              const SJ = hJ.getUTCFullYear();
              let RJ = 100 * Math.floor(SJ / 100) + Number(PJ);
              RJ < SJ && (RJ += 100);
              const CJ = hn.indexOf(WJ),
                tJ = {
                  month: CJ,
                  day: Number(cJ),
                  hour: Number(xJ),
                  minute: Number(FJ),
                  second: Number(iJ),
                  millisecond: 0
                },
                gJ = {
                  month: hJ.getUTCMonth(),
                  day: hJ.getUTCDate(),
                  hour: hJ.getUTCHours(),
                  minute: hJ.getUTCMinutes(),
                  second: hJ.getUTCSeconds(),
                  millisecond: hJ.getUTCMilliseconds()
                };
              return (RJ > SJ + 50 || RJ === SJ + 50 && (nJ = gJ, ((sJ = tJ).month - nJ.month || sJ.day - nJ.day || sJ.hour - nJ.hour || sJ.minute - nJ.minute || sJ.second - nJ.second || sJ.millisecond - nJ.millisecond) > 0)) && (RJ -= 100), Sn({
                weekday: Fn.indexOf(JJ),
                day: Number(cJ),
                month: CJ,
                year: RJ,
                hour: Number(xJ),
                minute: Number(FJ),
                second: Number(iJ)
              })
            }
            var sJ, nJ;
            const WJ = Pn.exec(JJ);
            if (!WJ) return;
            const [, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ] = WJ;
            return Sn({
              weekday: xn.indexOf(PJ),
              day: Number(null !== FJ && void 0 !== FJ ? FJ : iJ),
              month: hn.indexOf(xJ),
              year: Number(CJ),
              hour: Number(hJ),
              minute: Number(SJ),
              second: Number(RJ)
            })
          }(ZJ, cJ);
        return null == eJ ? void 0 : Math.max(0, eJ - cJ)
      }
      reserveKeepalive(JJ, ZJ) {
        if (!1 === ZJ || JJ > 6e4 || In + JJ > 6e4 || wn >= 9) return {
          keepalive: !1,
          release: yZ
        };
        In += JJ, wn++;
        let cJ = !1;
        return {
          keepalive: !0,
          release: () => {
            cJ || (cJ = !0, In -= JJ, wn--)
          }
        }
      }
      handleResponse(JJ, ZJ) {
        202 === JJ.status && "invalid" === JJ.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ZJ), JJ.text().catch(yZ)
      }
      isFetchNetworkError(JJ) {
        return JJ instanceof TypeError || JJ instanceof Ln || JJ instanceof DOMException && "AbortError" === JJ.name
      }
      compress(JJ) {
        return De((function*() {
          const ZJ = [],
            cJ = new ReadableStream({
              start(ZJ) {
                ZJ.enqueue((new TextEncoder).encode(JJ)), ZJ.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: JJ,
              value: eJ
            } = yield cJ.read();
            if (JJ) return new Blob(ZJ);
            ZJ.push(eJ)
          }
        }))()
      }
      extendFaroSession(JJ, ZJ, cJ) {
        var eJ, sJ;
        const nJ = JJ.sessionTracking;
        if (!(null === nJ || void 0 === nJ ? void 0 : nJ.enabled)) return void ZJ("Session expired.");
        const {
          fetchUserSession: WJ,
          storeUserSession: PJ
        } = NZ(nJ), xJ = null === (eJ = this.metas.value.session) || void 0 === eJ ? void 0 : eJ.id, FJ = null === (sJ = WJ()) || void 0 === sJ ? void 0 : sJ.sessionId;
        cJ && cJ === xJ && cJ === FJ ? (zZ({
          fetchUserSession: WJ,
          storeUserSession: PJ
        })({
          forceSessionExtend: !0
        }), ZJ("Session expired; created new session.")) : ZJ("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const bn = () => {
      const JJ = window.k6;
      return {
        k6: iZ({
          isK6Browser: !0
        }, (null === JJ || void 0 === JJ ? void 0 : JJ.testRunId) && {
          testRunId: null === JJ || void 0 === JJ ? void 0 : JJ.testRunId
        })
      }
    };
    let En, Hn;

    function an() {
      let {
        generatePageId: JJ,
        initialPageMeta: ZJ
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const cJ = location.href;
        return vJ(JJ) && En !== cJ && (En = cJ, Hn = JJ(location)), {
          page: iZ(iZ({
            url: cJ
          }, Hn ? {
            id: Hn
          } : {}), ZJ)
        }
      }
    }

    function vn() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oZ,
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const cJ = BZ;
      return ZJ > 0 && (cJ.error = ZJ >= 1 ? function() {
        for (var ZJ = arguments.length, eJ = new Array(ZJ), sJ = 0; sJ < ZJ; sJ++) eJ[sJ] = arguments[sJ];
        JJ.error(`${cJ.prefix}\n`, ...eJ)
      } : yZ, cJ.warn = ZJ >= 2 ? function() {
        for (var ZJ = arguments.length, eJ = new Array(ZJ), sJ = 0; sJ < ZJ; sJ++) eJ[sJ] = arguments[sJ];
        JJ.warn(`${cJ.prefix}\n`, ...eJ)
      } : yZ, cJ.info = ZJ >= 3 ? function() {
        for (var ZJ = arguments.length, eJ = new Array(ZJ), sJ = 0; sJ < ZJ; sJ++) eJ[sJ] = arguments[sJ];
        JJ.info(`${cJ.prefix}\n`, ...eJ)
      } : yZ, cJ.debug = ZJ >= 4 ? function() {
        for (var ZJ = arguments.length, eJ = new Array(ZJ), sJ = 0; sJ < ZJ; sJ++) eJ[sJ] = arguments[sJ];
        JJ.debug(`${cJ.prefix}\n`, ...eJ)
      } : yZ), cJ
    }
    const zn = "faro",
      Qn = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Vn = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Gn(JJ) {
      var ZJ, cJ, sJ, nJ, WJ, PJ;
      const xJ = [],
        iJ = vn(JJ.unpatchedConsole, JJ.internalLoggerLevel);
      JJ.transports ? ((JJ.url || JJ.apiKey) && iJ.error('if "transports" is defined, "url" and "apiKey" should not be defined'), xJ.push(...JJ.transports)) : JJ.url ? xJ.push(new An({
        url: JJ.url,
        apiKey: JJ.apiKey,
        requestCompression: JJ.requestCompression
      })) : iJ.error('either "url" or "transports" must be defined');
      const {
        dedupe: hJ = !0,
        eventDomain: SJ = eJ,
        globalObjectKey: RJ = zn,
        instrumentations: CJ = ys(),
        internalLoggerLevel: tJ = rZ,
        isolate: gJ = !1,
        logArgsSerializer: pJ = Qc,
        metas: qJ = dn(JJ),
        paused: jJ = !1,
        preventGlobalExposure: IJ = !1,
        unpatchedConsole: wJ = oZ,
        url: LJ,
        experimental: AJ
      } = JJ, bJ = Cn(JJ, Vn), EJ = null !== (ZJ = null === AJ || void 0 === AJ ? void 0 : AJ.trackNavigation) && void 0 !== ZJ && ZJ, HJ = {
        dataAttributeName: Ue(null !== (cJ = null === (sJ = JJ.userActionsInstrumentation) || void 0 === sJ ? void 0 : sJ.dataAttributeName) && void 0 !== cJ ? cJ : me),
        excludeItem: null === (nJ = JJ.userActionsInstrumentation) || void 0 === nJ ? void 0 : nJ.excludeItem,
        initialActivityTimeout: Te(null === (WJ = JJ.userActionsInstrumentation) || void 0 === WJ ? void 0 : WJ.initialActivityTimeout, 100, (JJ => iJ.warn(JJ)))
      };
      return iZ(iZ({}, bJ), {}, {
        batching: iZ(iZ({}, Qn), JJ.batching),
        dedupe: hJ,
        globalObjectKey: RJ,
        instrumentations: kn(CJ, JJ),
        internalLoggerLevel: tJ,
        isolate: gJ,
        logArgsSerializer: pJ,
        metas: qJ,
        parseStacktrace: tc,
        paused: jJ,
        preventGlobalExposure: IJ,
        transports: xJ,
        unpatchedConsole: wJ,
        eventDomain: SJ,
        ignoreUrls: [...null !== (PJ = JJ.ignoreUrls) && void 0 !== PJ ? PJ : [], ...LJ ? [LJ] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: iZ(iZ(iZ({}, FJ), JJ.sessionTracking), Mn({
          trackGeolocation: JJ.trackGeolocation,
          sessionTracking: JJ.sessionTracking
        })),
        userActionsInstrumentation: HJ,
        experimental: {
          trackNavigation: EJ
        }
      })
    }

    function kn(JJ, ZJ) {
      let {
        experimental: cJ
      } = ZJ;
      var eJ;
      const sJ = null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.trackNavigation) && void 0 !== eJ && eJ;
      return JJ.filter((JJ => !("@grafana/faro-web-sdk:instrumentation-navigation" === JJ.name && !sJ)))
    }

    function dn(JJ) {
      var ZJ, cJ, eJ;
      const {
        page: sJ,
        generatePageId: nJ
      } = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.pageTracking) && void 0 !== ZJ ? ZJ : {}, WJ = [fs, Xs, an({
        generatePageId: nJ,
        initialPageMeta: sJ
      }), ...null !== (cJ = JJ.metas) && void 0 !== cJ ? cJ : [], Ts];
      return aJ(null === (eJ = window) || void 0 === eJ ? void 0 : eJ.k6) ? [...WJ, bn] : WJ
    }

    function Mn(JJ) {
      let {
        trackGeolocation: ZJ,
        sessionTracking: cJ
      } = JJ;
      var eJ;
      const sJ = {};
      return EJ(ZJ) && (sJ.geoLocationTrackingEnabled = ZJ), rJ(sJ) ? {} : {
        session: iZ(iZ({}, null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.session) && void 0 !== eJ ? eJ : {}), {}, {
          overrides: sJ
        })
      }
    }
    const Yn = new WeakSet;

    function un(JJ) {
      return Yn.add(JJ), JJ
    }

    function On(JJ, ZJ) {
      if (JJ.capture) return un(JJ.capture(ZJ));
      const cJ = un(JJ.value);
      return null === ZJ || void 0 === ZJ || ZJ(), cJ
    }

    function Kn(JJ) {
      const ZJ = `__faroBundleId_${JJ}`,
        cJ = null === iJ || void 0 === iJ ? void 0 : iJ[ZJ];
      if ("string" === typeof cJ && "" !== cJ) return cJ;
      const eJ = "undefined" !== typeof window ? window[ZJ] : void 0;
      return "string" === typeof eJ && "" !== eJ ? eJ : void 0
    }

    function Nn(JJ) {
      var ZJ, cJ;
      const eJ = JJ.config.app.name,
        sJ = eJ ? function(JJ) {
          return null === iJ || void 0 === iJ ? void 0 : iJ[`__faroGitHash_${JJ}`]
        }(eJ) : void 0,
        nJ = {
          sdk: {
            version: cc,
            name: "faro"
          },
          app: TZ({
            bundleId: eJ && Kn(eJ)
          }, void 0 !== sJ ? {
            gitHash: sJ
          } : {})
        },
        WJ = null === (ZJ = JJ.config.sessionTracking) || void 0 === ZJ ? void 0 : ZJ.session;
      WJ && JJ.api.setSession(WJ), JJ.config.app && (nJ.app = TZ(TZ({}, JJ.config.app), nJ.app)), JJ.config.user && (nJ.user = JJ.config.user), JJ.config.view && (nJ.view = JJ.config.view), JJ.metas.add(nJ, ...null !== (cJ = JJ.config.metas) && void 0 !== cJ ? cJ : [])
    }
    var yn = class {
      constructor(JJ, ZJ) {
        var cJ, eJ;
        this.signalBuffer = [], this.itemLimit = null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.itemLimit) && void 0 !== cJ ? cJ : 50, this.sendTimeout = null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.sendTimeout) && void 0 !== eJ ? eJ : 250, this.paused = (null === ZJ || void 0 === ZJ ? void 0 : ZJ.paused) || !1, this.sendFn = JJ, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(JJ) {
        this.paused || (this.signalBuffer.push(JJ), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(JJ) {
        const ZJ = new Map;
        return JJ.forEach((JJ => {
          const cJ = JSON.stringify(JJ.meta);
          let eJ = ZJ.get(cJ);
          eJ = void 0 === eJ ? [JJ] : [...eJ, JJ], ZJ.set(cJ, eJ)
        })), Array.from(ZJ.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const JJ = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(JJ).forEach(this.sendFn)
        } catch (ZJ) {
          throw this.signalBuffer = [...JJ, ...this.signalBuffer], this.trimBufferToLimit(), ZJ
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Dn(JJ, ZJ, cJ, eJ) {
      var sJ;
      ZJ.debug("Initializing transports");
      const nJ = [];
      let WJ = [];
      const PJ = JJ => {
        let ZJ = JJ;
        for (const eJ of WJ) {
          const JJ = ZJ.map(eJ).filter(Boolean);
          if (0 === JJ.length) return [];
          ZJ = Bn(JJ, cJ)
        }
        return ZJ
      };
      let xJ;
      (null === (sJ = cJ.batching) || void 0 === sJ ? void 0 : sJ.enabled) && (xJ = new yn((JJ => {
        const cJ = PJ(JJ);
        if (0 !== cJ.length)
          for (const eJ of nJ) ZJ.debug(`Transporting item using ${eJ.name}\n`, cJ), eJ.isBatched() && eJ.send(cJ)
      }), {
        sendTimeout: cJ.batching.sendTimeout,
        itemLimit: cJ.batching.itemLimit,
        paused: cJ.paused
      }));
      return {
        add: function() {
          ZJ.debug("Adding transports");
          for (var sJ = arguments.length, WJ = new Array(sJ), PJ = 0; PJ < sJ; PJ++) WJ[PJ] = arguments[PJ];
          WJ.forEach((sJ => {
            ZJ.debug(`Adding "${sJ.name}" transport`), nJ.some((JJ => JJ === sJ)) ? ZJ.warn(`Transport ${sJ.name} is already added`) : (sJ.unpatchedConsole = JJ, sJ.internalLogger = ZJ, sJ.config = cJ, sJ.metas = eJ, nJ.push(sJ))
          }))
        },
        addBeforeSendHooks: function() {
          ZJ.debug("Adding beforeSendHooks\n", WJ);
          for (var JJ = arguments.length, cJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) cJ[eJ] = arguments[eJ];
          cJ.forEach((JJ => {
            JJ && WJ.push(JJ)
          }))
        },
        getBeforeSendHooks: () => [...WJ],
        execute: JJ => {
          var sJ;
          if (!cJ.paused && KZ(eJ).shouldCapture()) {
            if (hJ = JJ.meta, !Yn.has(hJ)) {
              var WJ, FJ, iJ;
              const ZJ = null === (WJ = eJ.value.session) || void 0 === WJ ? void 0 : WJ.id,
                sJ = On(eJ);
              if (cJ.paused) return;
              const nJ = TZ({}, JJ.meta);
              (null === (FJ = nJ.session) || void 0 === FJ ? void 0 : FJ.id) === ZJ && (null === (iJ = sJ.session) || void 0 === iJ ? void 0 : iJ.id) !== ZJ && (void 0 === sJ.session ? delete nJ.session : nJ.session = sJ.session), JJ = TZ(TZ({}, JJ), {}, {
                meta: un(nJ)
              })
            }
            var hJ;
            (null === (sJ = cJ.batching) || void 0 === sJ ? void 0 : sJ.enabled) && (null === xJ || void 0 === xJ || xJ.addItem(JJ)), (JJ => {
              var eJ;
              if ((null === (eJ = cJ.batching) || void 0 === eJ ? void 0 : eJ.enabled) && nJ.every((JJ => JJ.isBatched()))) return;
              const [sJ] = PJ([JJ]);
              if (void 0 !== sJ)
                for (const PJ of nJ) {
                  var WJ;
                  ZJ.debug(`Transporting item using ${PJ.name}\n`, sJ), PJ.isBatched() ? (null === (WJ = cJ.batching) || void 0 === WJ ? void 0 : WJ.enabled) || PJ.send([sJ]) : PJ.send(sJ)
                }
            })(JJ)
          }
        },
        isPaused: () => cJ.paused,
        pause: () => {
          ZJ.debug("Pausing transports"), null === xJ || void 0 === xJ || xJ.pause(), cJ.paused = !0
        },
        remove: function() {
          ZJ.debug("Removing transports");
          for (var JJ = arguments.length, cJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) cJ[eJ] = arguments[eJ];
          cJ.forEach((JJ => {
            ZJ.debug(`Removing "${JJ.name}" transport`);
            const cJ = nJ.indexOf(JJ); - 1 !== cJ ? nJ.splice(cJ, 1) : ZJ.warn(`Transport "${JJ.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var JJ = arguments.length, cJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) cJ[eJ] = arguments[eJ];
          ZJ.debug("Removing beforeSendHooks"), WJ = WJ.filter((JJ => !cJ.includes(JJ)))
        },
        get transports() {
          return [...nJ]
        },
        unpause: () => {
          ZJ.debug("Unpausing transports"), null === xJ || void 0 === xJ || xJ.start(), cJ.paused = !1
        }
      }
    }

    function Bn(JJ, ZJ) {
      if (ZJ.preserveOriginalError)
        for (const cJ of JJ) "exception" === cJ.type && delete cJ.payload.originalError;
      return JJ
    }
    let rn = oZ;

    function mn(JJ) {
      var ZJ;
      return rn = null !== (ZJ = JJ.unpatchedConsole) && void 0 !== ZJ ? ZJ : rn, rn
    }
    let fn, Xn = BZ;

    function Un(JJ, ZJ) {
      return Xn = vn(JJ, ZJ.internalLoggerLevel), Xn
    }

    function Tn(JJ) {
      let {
        internalLogger: ZJ,
        config: cJ,
        metas: eJ,
        transports: sJ,
        tracesApi: nJ,
        userActionsApi: WJ
      } = JJ;
      var PJ;
      ZJ.debug("Initializing exceptions API");
      let xJ = null;
      fn = null !== (PJ = cJ.parseStacktrace) && void 0 !== PJ ? PJ : fn;
      const FJ = JJ => {
          ZJ.debug("Changing stacktrace parser"), fn = null !== JJ && void 0 !== JJ ? JJ : fn
        },
        {
          ignoreErrors: iJ = [],
          preserveOriginalError: hJ
        } = cJ;
      return FJ(cJ.parseStacktrace), {
        changeStacktraceParser: FJ,
        getStacktraceParser: () => fn,
        pushError: function(JJ) {
          let {
            skipDedupe: PJ,
            stackFrames: FJ,
            type: SJ,
            context: RJ,
            spanContext: CJ,
            timestampOverwriteMs: tJ,
            originalError: gJ,
            fingerprint: pJ,
            fatal: qJ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(JJ, ZJ) {
              const {
                message: cJ,
                name: eJ,
                stack: sJ
              } = ZJ;
              return nJ = JJ, WJ = cJ + " " + eJ + " " + sJ, nJ.some((JJ => LJ(JJ) ? WJ.includes(JJ) : !!WJ.match(JJ)));
              var nJ, WJ
            }(iJ, null !== gJ && void 0 !== gJ ? gJ : JJ)) try {
            var jJ, IJ;
            if (!KZ(eJ).shouldCapture()) return;
            const iJ = MZ(TZ(TZ({}, function(JJ) {
                let ZJ = JJ.cause;
                YJ(ZJ) ? ZJ = JJ.cause.toString() : null !== ZJ && (aJ(JJ.cause) || zJ(JJ.cause)) ? ZJ = dZ(JJ.cause) : null != ZJ && (ZJ = JJ.cause.toString());
                return null == ZJ ? {} : {
                  cause: ZJ
                }
              }(null !== gJ && void 0 !== gJ ? gJ : JJ)), null !== RJ && void 0 !== RJ ? RJ : {})),
              LJ = TZ(TZ(TZ(TZ({
                type: SJ || JJ.name || "Error",
                value: JJ.message,
                timestamp: tJ ? tZ(tJ) : CZ(),
                trace: CJ ? {
                  trace_id: CJ.traceId,
                  span_id: CJ.spanId
                } : nJ.getTraceContext()
              }, rJ(iJ) ? {} : {
                context: iJ
              }), hJ ? {
                originalError: gJ
              } : {}), pJ ? {
                fingerprint: pJ
              } : {}), void 0 !== qJ ? {
                fatal: qJ
              } : {});
            FJ = null !== (jJ = FJ) && void 0 !== jJ ? jJ : JJ.stack ? null === fn || void 0 === fn ? void 0 : fn(JJ).frames : void 0, (null === FJ || void 0 === FJ ? void 0 : FJ.length) && (LJ.stacktrace = {
              frames: FJ
            });
            const AJ = {
              type: LJ.type,
              value: LJ.value,
              stacktrace: LJ.stacktrace,
              context: LJ.context,
              fingerprint: LJ.fingerprint,
              fatal: null !== (IJ = LJ.fatal) && void 0 !== IJ && IJ
            };
            if (!PJ && cJ.dedupe && !wJ(xJ) && qZ(AJ, xJ)) return void ZJ.debug("Skipping error push because it is the same as the last one\n", LJ);
            const bJ = xJ,
              EJ = On(eJ);
            if (xJ !== bJ && !PJ && cJ.dedupe && qZ(AJ, xJ)) return;
            xJ = AJ;
            const HJ = {
              meta: EJ,
              payload: LJ,
              type: "exception"
            };
            ZJ.debug("Pushing exception\n", HJ), bs(WJ.getActiveUserAction(), HJ) || sJ.execute(HJ)
          } catch (AJ) {
            ZJ.error("Error pushing event", AJ)
          }
        }
      }
    }

    function JW(JJ, ZJ, cJ, eJ, sJ) {
      ZJ.debug("Initializing API");
      let nJ = null;
      const WJ = function(JJ) {
          let {
            transports: ZJ,
            internalLogger: cJ,
            config: eJ,
            pushEvent: sJ
          } = JJ;
          var nJ;
          const WJ = null === (nJ = eJ.userActionsInstrumentation) || void 0 === nJ ? void 0 : nJ.excludeItem;
          let PJ;
          const xJ = () => PJ;
          return {
            startUserAction: (JJ, eJ, nJ) => {
              if (void 0 === xJ()) {
                const cJ = new Ls({
                  name: JJ,
                  transports: ZJ,
                  attributes: eJ,
                  trigger: (null === nJ || void 0 === nJ ? void 0 : nJ.triggerName) || "faroApiCall",
                  importance: (null === nJ || void 0 === nJ ? void 0 : nJ.importance) || Is.Normal,
                  trackUserActionsExcludeItem: WJ,
                  pushEvent: sJ
                });
                return cJ.filter((JJ => [3, 2].includes(JJ))).first().subscribe((() => {
                  PJ = void 0
                })), As.notify({
                  type: qs,
                  userAction: cJ,
                  initialActivityTimeout: null === nJ || void 0 === nJ ? void 0 : nJ.initialActivityTimeout
                }), PJ = cJ, PJ
              }
              cJ.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: xJ
          }
        }({
          transports: sJ,
          config: cJ,
          internalLogger: ZJ,
          pushEvent: (JJ, cJ, eJ, sJ) => {
            nJ ? nJ(JJ, cJ, eJ, sJ) : ZJ.warn("pushEventImpl is not initialized. Event dropped:", {
              name: JJ,
              attributes: cJ,
              domain: eJ,
              options: sJ
            })
          }
        }),
        PJ = function(JJ, ZJ, cJ, eJ, sJ) {
          let nJ;
          return ZJ.debug("Initializing traces API"), {
            getOTEL: () => nJ,
            getTraceContext: () => {
              const JJ = null === nJ || void 0 === nJ ? void 0 : nJ.trace.getSpanContext(nJ.context.active());
              return JJ ? {
                trace_id: JJ.traceId,
                span_id: JJ.spanId
              } : void 0
            },
            initOTEL: (JJ, cJ) => {
              ZJ.debug("Initializing OpenTelemetry"), nJ = {
                trace: JJ,
                context: cJ
              }
            },
            isOTELInitialized: () => !!nJ,
            pushTraces: JJ => {
              try {
                if (!KZ(eJ).shouldCapture()) return;
                const cJ = {
                  type: "trace",
                  payload: JJ,
                  meta: On(eJ)
                };
                ZJ.debug("Pushing trace\n", cJ), sJ.execute(cJ)
              } catch (cJ) {
                ZJ.error("Error pushing trace\n", cJ)
              }
            }
          }
        }(0, ZJ, 0, eJ, sJ),
        xJ = {
          unpatchedConsole: JJ,
          internalLogger: ZJ,
          userActionsApi: WJ,
          config: cJ,
          metas: eJ,
          transports: sJ,
          tracesApi: PJ
        },
        FJ = function(JJ) {
          let {
            internalLogger: ZJ,
            config: cJ,
            metas: eJ,
            transports: sJ,
            tracesApi: nJ,
            userActionsApi: WJ
          } = JJ, PJ = null;
          return {
            pushEvent: function(JJ, xJ, FJ) {
              let {
                skipDedupe: iJ,
                spanContext: hJ,
                timestampOverwriteMs: SJ,
                customPayloadTransformer: RJ = JJ => JJ
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!KZ(eJ).shouldCapture()) return;
                const CJ = MZ(xJ),
                  tJ = RJ({
                    name: JJ,
                    domain: null !== FJ && void 0 !== FJ ? FJ : cJ.eventDomain,
                    attributes: rJ(CJ) ? void 0 : CJ,
                    timestamp: SJ ? tZ(SJ) : CZ(),
                    trace: hJ ? {
                      trace_id: hJ.traceId,
                      span_id: hJ.spanId
                    } : nJ.getTraceContext()
                  }),
                  gJ = {
                    name: tJ.name,
                    attributes: tJ.attributes,
                    domain: tJ.domain
                  };
                if (!iJ && cJ.dedupe && !wJ(PJ) && qZ(gJ, PJ)) return void ZJ.debug("Skipping event push because it is the same as the last one\n", tJ);
                const pJ = PJ,
                  qJ = On(eJ);
                if (PJ !== pJ && !iJ && cJ.dedupe && qZ(gJ, PJ)) return;
                PJ = gJ;
                const jJ = {
                  meta: qJ,
                  payload: tJ,
                  type: "event"
                };
                ZJ.debug("Pushing event\n", jJ), bs(WJ.getActiveUserAction(), jJ) || sJ.execute(jJ)
              } catch (CJ) {
                ZJ.error("Error pushing event", CJ)
              }
            }
          }
        }(xJ);
      return nJ = FJ.pushEvent, TZ(TZ(TZ(TZ(TZ(TZ(TZ({}, PJ), Tn(xJ)), function(JJ) {
        let ZJ, cJ, eJ, sJ, {
          internalLogger: nJ,
          metas: WJ
        } = JJ;
        nJ.debug("Initializing meta API");
        const PJ = JJ => {
            cJ && WJ.remove(cJ), cJ = {
              user: JJ
            }, WJ.add(cJ)
          },
          xJ = (JJ, cJ) => {
            var eJ;
            const sJ = null === cJ || void 0 === cJ ? void 0 : cJ.overrides,
              nJ = sJ ? {
                overrides: TZ(TZ({}, null === ZJ || void 0 === ZJ || null === (eJ = ZJ.session) || void 0 === eJ ? void 0 : eJ.overrides), sJ)
              } : {};
            ZJ && WJ.remove(ZJ), ZJ = {
              session: TZ(TZ({}, rJ(JJ) ? void 0 : JJ), nJ)
            }, WJ.add(ZJ)
          },
          FJ = (JJ, ZJ) => {
            KZ(WJ).notifySessionUpdate({
              type: "replace",
              session: JJ,
              overrides: null === ZJ || void 0 === ZJ ? void 0 : ZJ.overrides
            }), xJ(JJ, ZJ)
          },
          iJ = () => WJ.value.session,
          hJ = () => WJ.value.page;
        return {
          setUser: PJ,
          resetUser: PJ,
          setSession: FJ,
          resetSession: FJ,
          getSession: iJ,
          setView: (JJ, ZJ) => {
            var cJ;
            if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.overrides) && (KZ(WJ).notifySessionUpdate({
                type: "overrides",
                overrides: ZJ.overrides
              }), xJ(iJ(), {
                overrides: ZJ.overrides
              })), (null === eJ || void 0 === eJ || null === (cJ = eJ.view) || void 0 === cJ ? void 0 : cJ.name) === (null === JJ || void 0 === JJ ? void 0 : JJ.name)) return;
            const sJ = eJ;
            eJ = {
              view: JJ
            }, WJ.add(eJ), sJ && WJ.remove(sJ)
          },
          getView: () => WJ.value.view,
          setPage: JJ => {
            var ZJ;
            const cJ = LJ(JJ) ? TZ(TZ({}, null !== (ZJ = null === sJ || void 0 === sJ ? void 0 : sJ.page) && void 0 !== ZJ ? ZJ : hJ()), {}, {
              id: JJ
            }) : JJ;
            sJ && WJ.remove(sJ), sJ = {
              page: cJ
            }, WJ.add(sJ)
          },
          getPage: hJ
        }
      }(xJ)), function(JJ) {
        let {
          internalLogger: ZJ,
          config: cJ,
          metas: eJ,
          transports: sJ,
          tracesApi: nJ,
          userActionsApi: WJ
        } = JJ;
        var PJ;
        ZJ.debug("Initializing logs API");
        let xJ = null;
        const FJ = null !== (PJ = cJ.logArgsSerializer) && void 0 !== PJ ? PJ : Qc;
        return {
          pushLog: function(JJ) {
            let {
              context: PJ,
              level: iJ,
              skipDedupe: hJ,
              spanContext: SJ,
              timestampOverwriteMs: RJ
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!KZ(eJ).shouldCapture()) return;
              const CJ = MZ(PJ),
                tJ = {
                  message: FJ(JJ),
                  level: null !== iJ && void 0 !== iJ ? iJ : "log",
                  context: rJ(CJ) ? void 0 : CJ,
                  timestamp: RJ ? tZ(RJ) : CZ(),
                  trace: SJ ? {
                    trace_id: SJ.traceId,
                    span_id: SJ.spanId
                  } : nJ.getTraceContext()
                },
                gJ = {
                  message: tJ.message,
                  level: tJ.level,
                  context: tJ.context
                };
              if (!hJ && cJ.dedupe && !wJ(xJ) && qZ(gJ, xJ)) return void ZJ.debug("Skipping log push because it is the same as the last one\n", tJ);
              const pJ = xJ,
                qJ = On(eJ);
              if (xJ !== pJ && !hJ && cJ.dedupe && qZ(gJ, xJ)) return;
              xJ = gJ;
              const jJ = {
                type: "log",
                payload: tJ,
                meta: qJ
              };
              ZJ.debug("Pushing log\n", jJ), bs(WJ.getActiveUserAction(), jJ) || sJ.execute(jJ)
            } catch (CJ) {
              ZJ.error("Error pushing log\n", CJ)
            }
          }
        }
      }(xJ)), function(JJ) {
        let {
          internalLogger: ZJ,
          config: cJ,
          metas: eJ,
          transports: sJ,
          tracesApi: nJ,
          userActionsApi: WJ
        } = JJ;
        ZJ.debug("Initializing measurements API");
        let PJ = null;
        return {
          pushMeasurement: function(JJ) {
            let {
              skipDedupe: xJ,
              context: FJ,
              spanContext: iJ,
              timestampOverwriteMs: hJ
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!KZ(eJ).shouldCapture()) return;
              const SJ = MZ(FJ),
                RJ = TZ(TZ({}, JJ), {}, {
                  trace: iJ ? {
                    trace_id: iJ.traceId,
                    span_id: iJ.spanId
                  } : nJ.getTraceContext(),
                  timestamp: hJ ? tZ(hJ) : CZ(),
                  context: rJ(SJ) ? void 0 : SJ
                }),
                CJ = {
                  type: RJ.type,
                  values: RJ.values,
                  context: RJ.context
                };
              if (!xJ && cJ.dedupe && !wJ(PJ) && qZ(CJ, PJ)) return void ZJ.debug("Skipping measurement push because it is the same as the last one\n", RJ);
              const tJ = PJ,
                gJ = On(eJ);
              if (PJ !== tJ && !xJ && cJ.dedupe && qZ(CJ, PJ)) return;
              PJ = CJ;
              const pJ = {
                type: "measurement",
                payload: RJ,
                meta: gJ
              };
              ZJ.debug("Pushing measurement\n", pJ), bs(WJ.getActiveUserAction(), pJ) || sJ.execute(pJ)
            } catch (SJ) {
              ZJ.error("Error pushing measurement\n", SJ)
            }
          }
        }
      }(xJ)), FJ), WJ)
    }

    function ZW(JJ) {
      const ZJ = mn(JJ),
        cJ = Un(ZJ, JJ);
      if (CJ() && !JJ.isolate) return void cJ.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      cJ.debug("Initializing");
      const eJ = function(JJ, ZJ) {
          let cJ, eJ = [],
            sJ = [],
            nJ = [],
            WJ = 0,
            PJ = 0;
          const xJ = () => eJ.reduce(((JJ, ZJ) => Object.assign(JJ, vJ(ZJ) ? ZJ() : ZJ)), {}),
            FJ = () => {
              if (sJ.length) {
                const JJ = xJ();
                sJ.forEach((ZJ => ZJ(JJ)))
              }
            };
          return {
            add: function() {
              for (var JJ = arguments.length, cJ = new Array(JJ), sJ = 0; sJ < JJ; sJ++) cJ[sJ] = arguments[sJ];
              ZJ.debug("Adding metas\n", cJ), eJ.push(...cJ), FJ()
            },
            remove: function() {
              for (var JJ = arguments.length, cJ = new Array(JJ), sJ = 0; sJ < JJ; sJ++) cJ[sJ] = arguments[sJ];
              ZJ.debug("Removing metas\n", cJ), eJ = eJ.filter((JJ => !cJ.includes(JJ))), FJ()
            },
            addListener: JJ => {
              ZJ.debug("Adding metas listener\n", JJ), sJ.push(JJ)
            },
            removeListener: JJ => {
              ZJ.debug("Removing metas listener\n", JJ), sJ = sJ.filter((ZJ => ZJ !== JJ))
            },
            capture: JJ => {
              var ZJ;
              const eJ = void 0 !== cJ,
                sJ = null !== (ZJ = cJ) && void 0 !== ZJ ? ZJ : nJ;
              eJ || (cJ = sJ, WJ = 0, PJ = sJ.length);
              try {
                for (; WJ < PJ;) {
                  const JJ = sJ[WJ++];
                  null === JJ || void 0 === JJ || JJ()
                }
                const ZJ = un(xJ());
                return null === JJ || void 0 === JJ || JJ(), ZJ
              } finally {
                eJ || (cJ = void 0)
              }
            },
            addCaptureListener: JJ => {
              nJ.push(JJ)
            },
            removeCaptureListener: JJ => {
              nJ = nJ.filter((ZJ => ZJ !== JJ))
            },
            get value() {
              return xJ()
            }
          }
        }(0, cJ),
        sJ = Dn(ZJ, cJ, JJ, eJ),
        nJ = JW(ZJ, cJ, JJ, eJ, sJ),
        WJ = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
          ZJ.debug("Initializing instrumentations");
          const WJ = [];
          return {
            add: function() {
              ZJ.debug("Adding instrumentations");
              for (var PJ = arguments.length, xJ = new Array(PJ), FJ = 0; FJ < PJ; FJ++) xJ[FJ] = arguments[FJ];
              xJ.forEach((PJ => {
                ZJ.debug(`Adding "${PJ.name}" instrumentation`), WJ.some((JJ => JJ.name === PJ.name)) ? ZJ.warn(`Instrumentation ${PJ.name} is already added`) : (PJ.unpatchedConsole = JJ, PJ.internalLogger = ZJ, PJ.config = cJ, PJ.metas = eJ, PJ.transports = sJ, PJ.api = nJ, WJ.push(PJ), PJ.initialize())
              }))
            },
            get instrumentations() {
              return [...WJ]
            },
            remove: function() {
              ZJ.debug("Removing instrumentations");
              for (var JJ = arguments.length, cJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) cJ[eJ] = arguments[eJ];
              cJ.forEach((JJ => {
                var cJ, eJ;
                ZJ.debug(`Removing "${JJ.name}" instrumentation`);
                const sJ = WJ.reduce(((ZJ, cJ, eJ) => null === ZJ && cJ.name === JJ.name ? eJ : null), null);
                null !== sJ ? (null === (cJ = (eJ = WJ[sJ]).destroy) || void 0 === cJ || cJ.call(eJ), WJ.splice(sJ, 1)) : ZJ.warn(`Instrumentation "${JJ.name}" is not added`)
              }))
            }
          }
        }(ZJ, cJ, JJ, eJ, sJ, nJ),
        PJ = gJ(ZJ, cJ, JJ, eJ, sJ, nJ, WJ);
      return Nn(PJ),
        function(JJ) {
          JJ.transports.add(...JJ.config.transports), JJ.transports.addBeforeSendHooks(JJ.config.beforeSend)
        }(PJ),
        function(JJ) {
          JJ.instrumentations.add(...JJ.config.instrumentations)
        }(PJ), PJ
    }

    function cW(JJ) {
      const ZJ = Gn(JJ);
      if (ZJ) return ZW(ZJ)
    }
  },
  7764: function(JJ, ZJ, cJ) {
    var eJ;
    ! function(sJ, nJ) {
      var WJ = "function",
        PJ = "undefined",
        xJ = "object",
        FJ = "string",
        iJ = "major",
        hJ = "model",
        SJ = "name",
        RJ = "type",
        CJ = "vendor",
        tJ = "version",
        gJ = "architecture",
        pJ = "console",
        qJ = "mobile",
        jJ = "tablet",
        IJ = "smarttv",
        wJ = "wearable",
        LJ = "embedded",
        AJ = "Amazon",
        bJ = "Apple",
        EJ = "ASUS",
        HJ = "BlackBerry",
        aJ = "Browser",
        vJ = "Chrome",
        zJ = "Firefox",
        QJ = "Google",
        VJ = "Honor",
        GJ = "Huawei",
        kJ = "LG",
        dJ = "Microsoft",
        MJ = "Motorola",
        YJ = "Nvidia",
        uJ = "OnePlus",
        OJ = "Opera",
        KJ = "OPPO",
        lJ = "Samsung",
        NJ = "Sharp",
        yJ = "Sony",
        DJ = "Xiaomi",
        BJ = "Zebra",
        rJ = "Facebook",
        mJ = "Chromium OS",
        fJ = "Mac OS",
        XJ = " Browser",
        UJ = function(JJ) {
          for (var ZJ = {}, cJ = 0; cJ < JJ.length; cJ++) ZJ[JJ[cJ].toUpperCase()] = JJ[cJ];
          return ZJ
        },
        TJ = function(JJ, ZJ) {
          return typeof JJ === FJ && -1 !== oJ(ZJ).indexOf(oJ(JJ))
        },
        oJ = function(JJ) {
          return JJ.toLowerCase()
        },
        JZ = function(JJ, ZJ) {
          if (typeof JJ === FJ) return JJ = JJ.replace(/^\s\s*/, ""), typeof ZJ === PJ ? JJ : JJ.substring(0, 500)
        },
        ZZ = function(JJ, ZJ) {
          for (var cJ, eJ, sJ, PJ, FJ, iJ, hJ = 0; hJ < ZJ.length && !FJ;) {
            var SJ = ZJ[hJ],
              RJ = ZJ[hJ + 1];
            for (cJ = eJ = 0; cJ < SJ.length && !FJ && SJ[cJ];)
              if (FJ = SJ[cJ++].exec(JJ))
                for (sJ = 0; sJ < RJ.length; sJ++) iJ = FJ[++eJ], typeof(PJ = RJ[sJ]) === xJ && PJ.length > 0 ? 2 === PJ.length ? typeof PJ[1] == WJ ? this[PJ[0]] = PJ[1].call(this, iJ) : this[PJ[0]] = PJ[1] : 3 === PJ.length ? typeof PJ[1] !== WJ || PJ[1].exec && PJ[1].test ? this[PJ[0]] = iJ ? iJ.replace(PJ[1], PJ[2]) : nJ : this[PJ[0]] = iJ ? PJ[1].call(this, iJ, PJ[2]) : nJ : 4 === PJ.length && (this[PJ[0]] = iJ ? PJ[3].call(this, iJ.replace(PJ[1], PJ[2])) : nJ) : this[PJ] = iJ || nJ;
            hJ += 2
          }
        },
        cZ = function(JJ, ZJ) {
          for (var cJ in ZJ)
            if (typeof ZJ[cJ] === xJ && ZJ[cJ].length > 0) {
              for (var eJ = 0; eJ < ZJ[cJ].length; eJ++)
                if (TJ(ZJ[cJ][eJ], JJ)) return "?" === cJ ? nJ : cJ
            } else if (TJ(ZJ[cJ], JJ)) return "?" === cJ ? nJ : cJ;
          return ZJ.hasOwnProperty("*") ? ZJ["*"] : JJ
        },
        eZ = {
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
        sZ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [tJ, [SJ, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [tJ, [SJ, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [SJ, tJ],
            [/opios[\/ ]+([\w\.]+)/i],
            [tJ, [SJ, OJ + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [tJ, [SJ, OJ + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [tJ, [SJ, OJ]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [tJ, [SJ, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [tJ, [SJ, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [SJ, tJ],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [tJ, [SJ, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [tJ, [SJ, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [tJ, [SJ, "UC" + aJ]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [tJ, [SJ, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [tJ, [SJ, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [tJ, [SJ, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [tJ, [SJ, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [tJ, [SJ, "Smart Lenovo " + aJ]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [SJ, /(.+)/, "$1 Secure " + aJ], tJ
            ],
            [/\bfocus\/([\w\.]+)/i],
            [tJ, [SJ, zJ + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [tJ, [SJ, OJ + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [tJ, [SJ, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [tJ, [SJ, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [tJ, [SJ, OJ + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [tJ, [SJ, "MIUI" + XJ]],
            [/fxios\/([\w\.-]+)/i],
            [tJ, [SJ, zJ]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [tJ, [SJ, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [SJ, /(.+)/, "$1Browser"], tJ
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [SJ, /(.+)/, "$1" + XJ], tJ
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [tJ, [SJ, lJ + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [tJ, [SJ, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [SJ, "Sogou Mobile"], tJ
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [SJ, tJ],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [SJ],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [tJ, SJ],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [SJ, rJ], tJ
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [SJ, tJ],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [tJ, [SJ, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [tJ, [SJ, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [tJ, [SJ, vJ + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [SJ, vJ + " WebView"], tJ
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [tJ, [SJ, "Android " + aJ]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [SJ, tJ],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [tJ, [SJ, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [tJ, SJ],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [SJ, [tJ, cZ, {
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
            [SJ, tJ],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [SJ, "Netscape"], tJ
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [SJ, tJ],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [tJ, [SJ, zJ + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [SJ, [tJ, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [SJ, [tJ, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [gJ, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [gJ, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [gJ, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [gJ, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [gJ, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [gJ, /ower/, "", oJ]
            ],
            [/ sun4\w[;\)]/i],
            [
              [gJ, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [gJ, oJ]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [hJ, [CJ, lJ],
              [RJ, jJ]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [hJ, [CJ, lJ],
              [RJ, qJ]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [hJ, [CJ, bJ],
              [RJ, qJ]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [hJ, [CJ, bJ],
              [RJ, jJ]
            ],
            [/(macintosh);/i],
            [hJ, [CJ, bJ]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [hJ, [CJ, NJ],
              [RJ, qJ]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [hJ, [CJ, VJ],
              [RJ, jJ]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [hJ, [CJ, VJ],
              [RJ, qJ]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [hJ, [CJ, GJ],
              [RJ, jJ]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [hJ, [CJ, GJ],
              [RJ, qJ]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [hJ, /_/g, " "],
              [CJ, DJ],
              [RJ, jJ]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [hJ, /_/g, " "],
              [CJ, DJ],
              [RJ, qJ]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [hJ, [CJ, KJ],
              [RJ, qJ]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [hJ, [CJ, cZ, {
                OnePlus: ["304", "403", "203"],
                "*": KJ
              }],
              [RJ, jJ]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [hJ, [CJ, "Vivo"],
              [RJ, qJ]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [hJ, [CJ, "Realme"],
              [RJ, qJ]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [hJ, [CJ, MJ],
              [RJ, qJ]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [hJ, [CJ, MJ],
              [RJ, jJ]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [hJ, [CJ, kJ],
              [RJ, jJ]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [hJ, [CJ, kJ],
              [RJ, qJ]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [hJ, [CJ, "Lenovo"],
              [RJ, jJ]
            ],
            [/(nokia) (t[12][01])/i],
            [CJ, hJ, [RJ, jJ]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [hJ, /_/g, " "],
              [RJ, qJ],
              [CJ, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [hJ, [CJ, QJ],
              [RJ, jJ]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [hJ, [CJ, QJ],
              [RJ, qJ]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [hJ, [CJ, yJ],
              [RJ, qJ]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [hJ, "Xperia Tablet"],
              [CJ, yJ],
              [RJ, jJ]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [hJ, [CJ, uJ],
              [RJ, qJ]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [hJ, [CJ, AJ],
              [RJ, jJ]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [hJ, /(.+)/g, "Fire Phone $1"],
              [CJ, AJ],
              [RJ, qJ]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [hJ, CJ, [RJ, jJ]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [hJ, [CJ, HJ],
              [RJ, qJ]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [hJ, [CJ, EJ],
              [RJ, jJ]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [hJ, [CJ, EJ],
              [RJ, qJ]
            ],
            [/(nexus 9)/i],
            [hJ, [CJ, "HTC"],
              [RJ, jJ]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [CJ, [hJ, /_/g, " "],
              [RJ, qJ]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [hJ, [CJ, "TCL"],
              [RJ, jJ]
            ],
            [/(itel) ((\w+))/i],
            [
              [CJ, oJ], hJ, [RJ, cZ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [hJ, [CJ, "Acer"],
              [RJ, jJ]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [hJ, [CJ, "Meizu"],
              [RJ, qJ]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [hJ, [CJ, "Ulefone"],
              [RJ, qJ]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [hJ, [CJ, "Energizer"],
              [RJ, qJ]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [hJ, [CJ, "Cat"],
              [RJ, qJ]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [hJ, [CJ, "Smartfren"],
              [RJ, qJ]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [hJ, [CJ, "Nothing"],
              [RJ, qJ]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [hJ, [CJ, "Archos"],
              [RJ, jJ]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [hJ, [CJ, "Archos"],
              [RJ, qJ]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [CJ, hJ, [RJ, jJ]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [CJ, hJ, [RJ, qJ]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [CJ, hJ, [RJ, jJ]],
            [/(surface duo)/i],
            [hJ, [CJ, dJ],
              [RJ, jJ]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [hJ, [CJ, "Fairphone"],
              [RJ, qJ]
            ],
            [/(u304aa)/i],
            [hJ, [CJ, "AT&T"],
              [RJ, qJ]
            ],
            [/\bsie-(\w*)/i],
            [hJ, [CJ, "Siemens"],
              [RJ, qJ]
            ],
            [/\b(rct\w+) b/i],
            [hJ, [CJ, "RCA"],
              [RJ, jJ]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [hJ, [CJ, "Dell"],
              [RJ, jJ]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [hJ, [CJ, "Verizon"],
              [RJ, jJ]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [hJ, [CJ, "Barnes & Noble"],
              [RJ, jJ]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [hJ, [CJ, "NuVision"],
              [RJ, jJ]
            ],
            [/\b(k88) b/i],
            [hJ, [CJ, "ZTE"],
              [RJ, jJ]
            ],
            [/\b(nx\d{3}j) b/i],
            [hJ, [CJ, "ZTE"],
              [RJ, qJ]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [hJ, [CJ, "Swiss"],
              [RJ, qJ]
            ],
            [/\b(zur\d{3}) b/i],
            [hJ, [CJ, "Swiss"],
              [RJ, jJ]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [hJ, [CJ, "Zeki"],
              [RJ, jJ]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [CJ, "Dragon Touch"], hJ, [RJ, jJ]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [hJ, [CJ, "Insignia"],
              [RJ, jJ]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [hJ, [CJ, "NextBook"],
              [RJ, jJ]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [CJ, "Voice"], hJ, [RJ, qJ]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [CJ, "LvTel"], hJ, [RJ, qJ]
            ],
            [/\b(ph-1) /i],
            [hJ, [CJ, "Essential"],
              [RJ, qJ]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [hJ, [CJ, "Envizen"],
              [RJ, jJ]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [hJ, [CJ, "MachSpeed"],
              [RJ, jJ]
            ],
            [/\btu_(1491) b/i],
            [hJ, [CJ, "Rotor"],
              [RJ, jJ]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [hJ, [CJ, YJ],
              [RJ, jJ]
            ],
            [/(sprint) (\w+)/i],
            [CJ, hJ, [RJ, qJ]],
            [/(kin\.[onetw]{3})/i],
            [
              [hJ, /\./g, " "],
              [CJ, dJ],
              [RJ, qJ]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [hJ, [CJ, BJ],
              [RJ, jJ]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [hJ, [CJ, BJ],
              [RJ, qJ]
            ],
            [/smart-tv.+(samsung)/i],
            [CJ, [RJ, IJ]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [hJ, /^/, "SmartTV"],
              [CJ, lJ],
              [RJ, IJ]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [CJ, kJ],
              [RJ, IJ]
            ],
            [/(apple) ?tv/i],
            [CJ, [hJ, bJ + " TV"],
              [RJ, IJ]
            ],
            [/crkey/i],
            [
              [hJ, vJ + "cast"],
              [CJ, QJ],
              [RJ, IJ]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [hJ, [CJ, AJ],
              [RJ, IJ]
            ],
            [/(shield \w+ tv)/i],
            [hJ, [CJ, YJ],
              [RJ, IJ]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [hJ, [CJ, NJ],
              [RJ, IJ]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [hJ, [CJ, yJ],
              [RJ, IJ]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [hJ, [CJ, DJ],
              [RJ, IJ]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [CJ, hJ, [RJ, IJ]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [CJ, JZ],
              [hJ, JZ],
              [RJ, IJ]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [hJ, [RJ, IJ]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [RJ, IJ]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [CJ, hJ, [RJ, pJ]],
            [/droid.+; (shield)( bui|\))/i],
            [hJ, [CJ, YJ],
              [RJ, pJ]
            ],
            [/(playstation \w+)/i],
            [hJ, [CJ, yJ],
              [RJ, pJ]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [hJ, [CJ, dJ],
              [RJ, pJ]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [hJ, [CJ, lJ],
              [RJ, wJ]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [CJ, hJ, [RJ, wJ]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [hJ, [CJ, KJ],
              [RJ, wJ]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [hJ, [CJ, bJ],
              [RJ, wJ]
            ],
            [/(opwwe\d{3})/i],
            [hJ, [CJ, uJ],
              [RJ, wJ]
            ],
            [/(moto 360)/i],
            [hJ, [CJ, MJ],
              [RJ, wJ]
            ],
            [/(smartwatch 3)/i],
            [hJ, [CJ, yJ],
              [RJ, wJ]
            ],
            [/(g watch r)/i],
            [hJ, [CJ, kJ],
              [RJ, wJ]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [hJ, [CJ, BJ],
              [RJ, wJ]
            ],
            [/droid.+; (glass) \d/i],
            [hJ, [CJ, QJ],
              [RJ, wJ]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [CJ, hJ, [RJ, wJ]],
            [/; (quest( \d| pro)?)/i],
            [hJ, [CJ, rJ],
              [RJ, wJ]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [CJ, [RJ, LJ]],
            [/(aeobc)\b/i],
            [hJ, [CJ, AJ],
              [RJ, LJ]
            ],
            [/(homepod).+mac os/i],
            [hJ, [CJ, bJ],
              [RJ, LJ]
            ],
            [/windows iot/i],
            [
              [RJ, LJ]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [hJ, [RJ, qJ]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [hJ, [RJ, jJ]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [RJ, jJ]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [RJ, qJ]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [hJ, [CJ, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [tJ, [SJ, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [SJ, tJ],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [tJ, [SJ, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [SJ, tJ],
            [/ladybird\//i],
            [
              [SJ, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [tJ, SJ]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [SJ, tJ],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [SJ, [tJ, cZ, eZ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [tJ, cZ, eZ],
              [SJ, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [tJ, /_/g, "."],
              [SJ, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [SJ, fJ],
              [tJ, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [tJ, SJ],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [SJ, /(.+)/, "$1 Touch"], tJ
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [SJ, tJ],
            [/\(bb(10);/i],
            [tJ, [SJ, HJ]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [tJ, [SJ, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [tJ, [SJ, zJ + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [tJ, [SJ, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [tJ, [SJ, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [tJ, [SJ, vJ + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [SJ, mJ], tJ
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [SJ, tJ],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [SJ, "Solaris"], tJ
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [SJ, tJ]
          ]
        },
        nZ = function(JJ, ZJ) {
          if (typeof JJ === xJ && (ZJ = JJ, JJ = nJ), !(this instanceof nZ)) return new nZ(JJ, ZJ).getResult();
          var cJ = typeof sJ !== PJ && sJ.navigator ? sJ.navigator : nJ,
            eJ = JJ || (cJ && cJ.userAgent ? cJ.userAgent : ""),
            pJ = cJ && cJ.userAgentData ? cJ.userAgentData : nJ,
            IJ = ZJ ? function(JJ, ZJ) {
              var cJ = {};
              for (var eJ in JJ) ZJ[eJ] && ZJ[eJ].length % 2 === 0 ? cJ[eJ] = ZJ[eJ].concat(JJ[eJ]) : cJ[eJ] = JJ[eJ];
              return cJ
            }(sZ, ZJ) : sZ,
            wJ = cJ && cJ.userAgent == eJ;
          return this.getBrowser = function() {
            var JJ, ZJ = {};
            return ZJ[SJ] = nJ, ZJ[tJ] = nJ, ZZ.call(ZJ, eJ, IJ.browser), ZJ[iJ] = typeof(JJ = ZJ[tJ]) === FJ ? JJ.replace(/[^\d\.]/g, "").split(".")[0] : nJ, wJ && cJ && cJ.brave && typeof cJ.brave.isBrave == WJ && (ZJ[SJ] = "Brave"), ZJ
          }, this.getCPU = function() {
            var JJ = {};
            return JJ[gJ] = nJ, ZZ.call(JJ, eJ, IJ.cpu), JJ
          }, this.getDevice = function() {
            var JJ = {};
            return JJ[CJ] = nJ, JJ[hJ] = nJ, JJ[RJ] = nJ, ZZ.call(JJ, eJ, IJ.device), wJ && !JJ[RJ] && pJ && pJ.mobile && (JJ[RJ] = qJ), wJ && "Macintosh" == JJ[hJ] && cJ && typeof cJ.standalone !== PJ && cJ.maxTouchPoints && cJ.maxTouchPoints > 2 && (JJ[hJ] = "iPad", JJ[RJ] = jJ), JJ
          }, this.TC = function() {
            var JJ = {};
            return JJ[SJ] = nJ, JJ[tJ] = nJ, ZZ.call(JJ, eJ, IJ.engine), JJ
          }, this.getOS = function() {
            var JJ = {};
            return JJ[SJ] = nJ, JJ[tJ] = nJ, ZZ.call(JJ, eJ, IJ.os), wJ && !JJ[SJ] && pJ && pJ.platform && "Unknown" != pJ.platform && (JJ[SJ] = pJ.platform.replace(/chrome os/i, mJ).replace(/macos/i, fJ)), JJ
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.TC(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return eJ
          }, this.setUA = function(JJ) {
            return eJ = typeof JJ === FJ && JJ.length > 500 ? JZ(JJ, 500) : JJ, this
          }, this.setUA(eJ), this
        };
      nZ.VERSION = "1.0.41", nZ.BROWSER = UJ([SJ, tJ, iJ]), nZ.CPU = UJ([gJ]), nZ.DEVICE = UJ([hJ, CJ, RJ, pJ, qJ, IJ, jJ, wJ, LJ]), nZ.ENGINE = nZ.OS = UJ([SJ, tJ]), typeof ZJ !== PJ ? (JJ.exports && (ZJ = JJ.exports = nZ), ZJ.UAParser = nZ) : cJ.amdO ? (eJ = function() {
        return nZ
      }.call(ZJ, cJ, ZJ, JJ)) === nJ || (JJ.exports = eJ) : typeof sJ !== PJ && (sJ.UAParser = nZ);
      var WZ = typeof sJ !== PJ && (sJ.jQuery || sJ.Zepto);
      if (WZ && !WZ.ua) {
        var PZ = new nZ;
        WZ.ua = PZ.getResult(), WZ.ua.get = function() {
          return PZ.getUA()
        }, WZ.ua.set = function(JJ) {
          PZ.setUA(JJ);
          var ZJ = PZ.getResult();
          for (var cJ in ZJ) WZ.ua[cJ] = ZJ[cJ]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);