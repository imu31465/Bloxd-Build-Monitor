export const id = 42;
export const ids = [42];
export const modules = {
  9591: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      BaseExtension: () => DF,
      BaseInstrumentation: () => JF,
      BaseTransport: () => DU,
      CSPInstrumentation: () => Zs,
      ConsoleInstrumentation: () => iF,
      ConsoleTransport: () => UU,
      EVENT_CLICK: () => LJ,
      EVENT_NAVIGATION: () => SJ,
      EVENT_ROUTE_CHANGE: () => CJ,
      EVENT_SESSION_EXTEND: () => IJ,
      EVENT_SESSION_RESUME: () => qJ,
      EVENT_SESSION_START: () => nJ,
      EVENT_VIEW_CHANGED: () => fJ,
      ErrorsInstrumentation: () => KF,
      FetchTransport: () => qU,
      InternalLoggerLevel: () => vJ,
      LogLevel: () => LF,
      MAX_SESSION_PERSISTENCE_TIME: () => uD,
      NavigationInstrumentation: () => gs,
      Observable: () => BF,
      PerformanceInstrumentation: () => Ok,
      PersistentSessionsManager: () => MJ,
      SESSION_EXPIRATION_TIME: () => UD,
      SESSION_INACTIVITY_TIME: () => xD,
      STORAGE_KEY: () => sD,
      SessionInstrumentation: () => kF,
      TransportItemType: () => JU,
      UserActionInstrumentation: () => Cs,
      UserActionState: () => Gs,
      VERSION: () => FF,
      ViewInstrumentation: () => YF,
      VolatileSessionsManager: () => NJ,
      WebVitalsInstrumentation: () => mk,
      allLogLevels: () => fF,
      browserMeta: () => Xs,
      buildStackFrame: () => sF,
      captureMetas: () => aU,
      createInternalLogger: () => VU,
      createPromiseBuffer: () => hU,
      createSession: () => Ws,
      deepEqual: () => BJ,
      defaultEventDomain: () => kD,
      defaultExceptionType: () => cF,
      defaultGlobalObjectKey: () => bU,
      defaultInternalLoggerLevel: () => lJ,
      defaultLogLevel: () => SF,
      faro: () => hD,
      genShortID: () => GJ,
      getCurrentTimestamp: () => yJ,
      getDataFromSafariExtensions: () => tF,
      getIgnoreUrls: () => OD,
      getInternalFaroFromGlobalObject: () => tD,
      getStackFramesFromError: () => yF,
      getTransportBody: () => sU,
      getUrlFromResource: () => XD,
      getWebInstrumentations: () => vs,
      globalObject: () => zD,
      initializeFaro: () => Dx,
      internalGlobalObjectKey: () => jD,
      isArray: () => bD,
      isBoolean: () => cD,
      isDomError: () => aD,
      isDomException: () => RD,
      isElement: () => oD,
      isElementDefined: () => HD,
      isEmpty: () => lD,
      isError: () => MD,
      isErrorDefined: () => YD,
      isErrorEvent: () => ND,
      isEvent: () => ED,
      isEventDefined: () => KD,
      isFunction: () => VD,
      isInstanceOf: () => LD,
      isInt: () => ID,
      isInternalFaroOnGlobalObject: () => yD,
      isMap: () => vD,
      isMapDefined: () => gD,
      isNull: () => fD,
      isNumber: () => qD,
      isObject: () => ZD,
      isPrimitive: () => mD,
      isRegExp: () => TD,
      isString: () => nD,
      isSymbol: () => CD,
      isSyntheticEvent: () => PD,
      isThenable: () => iD,
      isToString: () => BD,
      isTypeof: () => GD,
      isUndefined: () => SD,
      makeCoreConfig: () => mU,
      noop: () => gJ,
      osMeta: () => ws,
      parseStacktrace: () => hF,
      sdkMeta: () => As,
      setInternalFaroOnGlobalObject: () => eD,
      transportItemTypeToBodyKey: () => FU,
      unknownString: () => EF,
      userActionDataAttribute: () => Qk,
      userActionTimeoutDataAttribute: () => Xk
    });
    const kD = "browser",
      sD = "com.grafana.faro.session",
      UD = 144e5,
      xD = 9e5,
      dD = 1e3,
      uD = xD,
      pD = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: uD
      };
    const zD = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof FD.g ? FD.g : "undefined" !== typeof self ? self : void 0;
    const jD = "_faroInternal";

    function tD() {
      return zD[jD]
    }

    function eD(DD) {
      DD.config.isolate ? DD.internalLogger.debug("Skipping registering internal Faro instance on global object") : (DD.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(zD, jD, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: DD
      }))
    }

    function yD() {
      return jD in zD
    }
    let hD = {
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

    function rD(DD, JD, FD, kD, sD, UD, xD) {
      return JD.debug("Initializing Faro"), hD = {
          api: UD,
          config: FD,
          instrumentations: xD,
          internalLogger: JD,
          metas: kD,
          pause: sD.pause,
          transports: sD,
          unpatchedConsole: DD,
          unpause: sD.unpause
        }, eD(hD),
        function(DD) {
          if (DD.config.preventGlobalExposure) DD.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (DD.internalLogger.debug(`Registering public faro reference in the global scope using "${DD.config.globalObjectKey}" key`), DD.config.globalObjectKey in zD) return void DD.internalLogger.warn(`Skipping global registration due to key "${DD.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(zD, DD.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: DD
            })
          }
        }(hD), hD
    }

    function GD(DD, JD) {
      return typeof DD === JD
    }

    function BD(DD, JD) {
      return Object.prototype.toString.call(DD) === `[object ${JD}]`
    }

    function LD(DD, JD) {
      try {
        return DD instanceof JD
      } catch (FD) {
        return !1
      }
    }
    const SD = DD => GD(DD, "undefined"),
      fD = DD => GD(DD, "null"),
      nD = DD => GD(DD, "string"),
      qD = DD => GD(DD, "number") && !isNaN(DD) || GD(DD, "bigint"),
      ID = DD => qD(DD) && Number.isInteger(DD),
      cD = DD => GD(DD, "boolean"),
      CD = DD => GD(DD, "symbol"),
      ZD = DD => !fD(DD) && GD(DD, "object"),
      VD = DD => GD(DD, "function"),
      bD = DD => BD(DD, "Array"),
      TD = DD => BD(DD, "RegExp"),
      iD = DD => VD(null === DD || void 0 === DD ? void 0 : DD.then),
      mD = DD => !ZD(DD) && !VD(DD),
      KD = "undefined" !== typeof Event,
      ED = DD => KD && LD(DD, Event),
      YD = "undefined" !== typeof Error,
      MD = DD => YD && LD(DD, Error),
      ND = DD => BD(DD, "ErrorEvent"),
      aD = DD => BD(DD, "DOMError"),
      RD = DD => BD(DD, "DOMException"),
      HD = "undefined" !== typeof Element,
      oD = DD => HD && LD(DD, Element),
      gD = "undefined" !== typeof Map,
      vD = DD => gD && LD(DD, Map),
      PD = DD => ZD(DD) && "nativeEvent" in DD && "preventDefault" in DD && "stopPropagation" in DD;

    function lD(DD) {
      return null == DD || (bD(DD) || nD(DD) ? 0 === DD.length : !!ZD(DD) && 0 === Object.keys(DD).length)
    }

    function OD() {
      return hD.transports.transports.flatMap((DD => DD.getIgnoreUrls()))
    }

    function QD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return OD().some((JD => DD && null != DD.match(JD)))
    }

    function XD(DD) {
      return nD(DD) ? DD : DD instanceof URL ? DD.href : !lD(DD) && VD(null === DD || void 0 === DD ? void 0 : DD.toString) ? DD.toString() : void 0
    }
    const wD = "sessionStorage",
      WD = "localStorage";

    function AD(DD) {
      try {
        let JD;
        JD = window[DD];
        const FD = "__faro_storage_test__";
        return JD.setItem(FD, FD), JD.removeItem(FD), !0
      } catch (FD) {
        var JD;
        return null === (JD = hD.internalLogger) || void 0 === JD || JD.info(`Web storage of type ${DD} is not available. Reason: ${FD}`), !1
      }
    }

    function DJ(DD, JD) {
      return UJ(JD) ? window[JD].getItem(DD) : null
    }

    function JJ(DD, JD, FD) {
      if (UJ(FD)) try {
        window[FD].setItem(DD, JD)
      } catch (kD) {}
    }

    function FJ(DD, JD) {
      UJ(JD) && window[JD].removeItem(DD)
    }
    const kJ = AD(WD),
      sJ = AD(wD);

    function UJ(DD) {
      return DD === WD ? kJ : DD === wD && sJ
    }

    function xJ(DD) {
      return xJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, xJ(DD)
    }

    function dJ(DD) {
      var JD = function(DD, JD) {
        if ("object" != xJ(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != xJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == xJ(JD) ? JD : JD + ""
    }

    function uJ(DD, JD, FD) {
      return (JD = dJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function pJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function zJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? pJ(Object(FD), !0).forEach((function(JD) {
          uJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : pJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function jJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hD;
      var JD, FD, kD;
      const sD = DD.config.sessionTracking,
        UD = null !== (JD = null !== (FD = null === sD || void 0 === sD || null === (kD = sD.sampler) || void 0 === kD ? void 0 : kD.call(sD, {
          metas: DD.metas.value
        })) && void 0 !== FD ? FD : null === sD || void 0 === sD ? void 0 : sD.samplingRate) && void 0 !== JD ? JD : 1,
        xD = "number" === typeof UD ? function(DD) {
          return Math.min(1, Math.max(0, DD))
        }(UD) : 0;
      if (!(xD > 0)) return !1;
      if (1 === xD) return !0;
      try {
        const DD = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === DD || void 0 === DD ? void 0 : DD.getRandomValues)) {
          const JD = new Uint32Array(1);
          return DD.getRandomValues(JD), JD[0] / Math.pow(2, 32) < xD
        }
      } catch (dD) {}
      return Math.random() < xD
    }

    function tJ() {
      return Date.now()
    }

    function eJ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function yJ() {
      return (new Date).toISOString()
    }

    function hJ(DD) {
      return new Date(DD).toISOString()
    }
    const rJ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function GJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const JD = new Uint32Array(DD),
        FD = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === FD || void 0 === FD ? void 0 : FD.getRandomValues) FD.getRandomValues(JD);
      else
        for (let sD = 0; sD < DD; sD++) JD[sD] = Math.floor(4294967296 * Math.random());
      let kD = "";
      for (let sD = 0; sD < DD; sD++) kD += rJ[JD[sD] % 59];
      return kD
    }

    function BJ(DD, JD) {
      if (DD === JD) return !0;
      if (GD(DD, "number") && isNaN(DD)) return GD(JD, "number") && isNaN(JD);
      const FD = bD(DD),
        kD = bD(JD);
      if (FD !== kD) return !1;
      if (FD && kD) {
        const FD = DD.length;
        if (FD !== JD.length) return !1;
        for (let kD = FD; 0 !== kD--;)
          if (!BJ(DD[kD], JD[kD])) return !1;
        return !0
      }
      const sD = ZD(DD),
        UD = ZD(JD);
      if (sD !== UD) return !1;
      if (DD && JD && sD && UD) {
        const FD = Object.keys(DD),
          kD = Object.keys(JD);
        if (FD.length !== kD.length) return !1;
        for (let DD of FD)
          if (!kD.includes(DD)) return !1;
        for (let sD of FD)
          if (!BJ(DD[sD], JD[sD])) return !1;
        return !0
      }
      return !1
    }
    const LJ = "click",
      SJ = "navigation",
      fJ = "view_changed",
      nJ = "session_start",
      qJ = "session_resume",
      IJ = "session_extend",
      cJ = "service_name_override",
      CJ = "route_change";

    function ZJ() {
      let {
        sessionId: DD,
        started: JD,
        lastActivity: FD,
        isSampled: kD = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, sD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD;
      var UD;
      const xD = tJ(),
        dD = null === (UD = sD.config) || void 0 === UD || null === (UD = UD.sessionTracking) || void 0 === UD ? void 0 : UD.generateSessionId;
      return null == DD && (DD = "function" === typeof dD ? dD() : GJ()), {
        sessionId: DD,
        lastActivity: null !== FD && void 0 !== FD ? FD : xD,
        started: null !== JD && void 0 !== JD ? JD : xD,
        isSampled: kD
      }
    }

    function VJ(DD) {
      if (null == DD) return !1;
      const JD = tJ();
      return JD - DD.started < 144e5 && JD - DD.lastActivity < xD
    }

    function bJ(DD) {
      let {
        fetchUserSession: JD,
        storeUserSession: FD,
        adoptSession: kD,
        updateInterval: sD = 0
      } = DD, dD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD, uD = 0;
      return function() {
        let {
          forceSessionExtend: DD = !1,
          refreshActivity: pD = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var zD, jD;
        if (!JD || !FD) return;
        const tD = tJ();
        if (!DD && tD < uD && uD - tD <= sD) return;
        const eD = dD.config.sessionTracking,
          yD = null === eD || void 0 === eD ? void 0 : eD.persistent;
        if (yD && !kJ || !yD && !sJ) return;
        const hD = JD();
        if (uD = Math.min(tD + sD, (null !== (zD = null === hD || void 0 === hD ? void 0 : hD.started) && void 0 !== zD ? zD : tD) + UD, (null !== (jD = null === hD || void 0 === hD ? void 0 : hD.lastActivity) && void 0 !== jD ? jD : tD) + xD), !1 === DD && VJ(hD)) {
          var rD;
          pD && FD(zJ(zJ({}, hD), {}, {
            lastActivity: tD
          }));
          const DD = null === (rD = dD.metas.value.session) || void 0 === rD ? void 0 : rD.id;
          null != kD && null != hD.sessionMeta && hD.sessionId !== DD && kD(hD.sessionMeta)
        } else {
          var GD, BD, LD;
          let DD = iJ(ZJ({
            isSampled: jJ(dD)
          }, dD), hD, dD);
          uD = tD + sD, FD(DD), null === (GD = dD.api) || void 0 === GD || GD.setSession(DD.sessionMeta), null === eD || void 0 === eD || null === (BD = eD.onSessionChange) || void 0 === BD || BD.call(eD, null !== (LD = null === hD || void 0 === hD ? void 0 : hD.sessionMeta) && void 0 !== LD ? LD : null, DD.sessionMeta)
        }
      }
    }

    function TJ(DD) {
      let JD, {
          fetchUserSession: FD,
          storeUserSession: kD,
          updateInterval: sD = 0
        } = DD,
        UD = 0;
      return DD => {
        const xD = tJ();
        if (DD === JD && xD < UD && UD - xD <= sD) return;
        JD = DD, UD = xD + sD;
        const dD = FD();
        (null === dD || void 0 === dD ? void 0 : dD.sessionId) === DD && VJ(dD) && kD(zJ(zJ({}, dD), {}, {
          lastActivity: xD
        }))
      }
    }

    function iJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hD;
      var kD, sD, UD, xD, dD, uD;
      const pD = zJ(zJ({}, DD), {}, {
          sessionMeta: {
            id: DD.sessionId,
            attributes: KJ(zJ(zJ(zJ({}, null === (kD = FD.config.sessionTracking) || void 0 === kD || null === (kD = kD.session) || void 0 === kD ? void 0 : kD.attributes), null !== (sD = null === (UD = FD.metas.value.session) || void 0 === UD ? void 0 : UD.attributes) && void 0 !== sD ? sD : {}), {}, {
              isSampled: DD.isSampled.toString()
            }))
          }
        }),
        zD = null !== (xD = null === (dD = FD.metas.value.session) || void 0 === dD ? void 0 : dD.overrides) && void 0 !== xD ? xD : null === JD || void 0 === JD || null === (uD = JD.sessionMeta) || void 0 === uD ? void 0 : uD.overrides;
      lD(zD) || (pD.sessionMeta.overrides = zD);
      const jD = null === JD || void 0 === JD ? void 0 : JD.sessionId;
      return null != jD && (pD.sessionMeta.attributes.previousSession = jD), pD
    }

    function mJ(DD) {
      let {
        fetchUserSession: JD,
        storeUserSession: FD
      } = DD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD, sD = !1;
      return function(DD) {
        if (sD) return;
        const UD = DD.session,
          xD = JD();
        let dD = null === UD || void 0 === UD ? void 0 : UD.id;
        const uD = null === UD || void 0 === UD ? void 0 : UD.attributes,
          pD = null === UD || void 0 === UD ? void 0 : UD.overrides,
          zD = null === xD || void 0 === xD ? void 0 : xD.sessionMeta,
          jD = null === zD || void 0 === zD ? void 0 : zD.overrides,
          tD = !!pD && !BJ(pD, jD),
          eD = !!uD && !BJ(uD, null === zD || void 0 === zD ? void 0 : zD.attributes);
        if (UD && dD !== (null === xD || void 0 === xD ? void 0 : xD.sessionId) || eD || tD) {
          var yD, hD;
          const DD = null != xD && dD === xD.sessionId,
            JD = iJ(DD ? xD : ZJ({
              sessionId: dD,
              isSampled: jJ(kD)
            }, kD), xD, kD),
            UD = null === xD || void 0 === xD || null === (yD = xD.sessionMeta) || void 0 === yD || null === (yD = yD.attributes) || void 0 === yD ? void 0 : yD.previousSession;
          DD && null != UD && UD !== JD.sessionId && (JD.sessionMeta.attributes.previousSession = UD), (null === (hD = JD.sessionMeta.attributes) || void 0 === hD ? void 0 : hD.previousSession) === JD.sessionId && delete JD.sessionMeta.attributes.previousSession, FD(JD),
            function(DD, JD) {
              let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var sD, UD, xD;
              if (!JD) return;
              const dD = FD.serviceName,
                uD = null !== (sD = null !== (UD = kD.serviceName) && void 0 !== UD ? UD : null === (xD = DD.metas.value.app) || void 0 === xD ? void 0 : xD.name) && void 0 !== sD ? sD : "";
              dD && dD !== uD && DD.api.pushEvent(cJ, {
                serviceName: dD,
                previousServiceName: uD
              })
            }(kD, tD, pD, jD), sD = !0;
          try {
            kD.api.setSession(JD.sessionMeta)
          } finally {
            sD = !1
          }
        }
      }
    }

    function KJ(DD) {
      const JD = {};
      for (const FD of Object.keys(DD)) {
        const kD = DD[FD];
        void 0 !== kD && (JD[FD] = kD)
      }
      return JD
    }

    function EJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== DD && void 0 !== DD ? DD : {}, function() {
        const DD = new WeakSet;
        return function(JD, FD) {
          if (ZD(FD) && null !== FD) {
            if (DD.has(FD)) return null;
            DD.add(FD)
          }
          return FD
        }
      }())
    }

    function YJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JD = {};
      for (const [FD, kD] of Object.entries(DD)) JD[FD] = ZD(kD) && null !== kD ? EJ(kD) : String(kD);
      return JD
    }
    var MJ = class DD {
      constructor() {
        var JD = this;
        let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hD;
        this.context = FD, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = DD => {
          this.adopting = !0;
          try {
            var JD;
            null === (JD = this.context.api) || void 0 === JD || JD.setSession(DD)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: DD = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JD.updateUserSession({
            refreshActivity: DD
          })
        }, this.recordActivity = TJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: dD
        }), this.updateUserSession = bJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: dD
        }, FD), this.init()
      }
      static removeUserSession() {
        FJ(sD, DD.storageTypeLocal)
      }
      static storeUserSession(JD) {
        JJ(sD, EJ(JD), DD.storageTypeLocal)
      }
      static fetchUserSession() {
        const JD = DJ(sD, DD.storageTypeLocal);
        return JD ? JSON.parse(JD) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var DD;
            this.updateSession({
              refreshActivity: !1
            });
            const JD = null === (DD = this.context.api) || void 0 === DD || null === (DD = DD.getSession()) || void 0 === DD ? void 0 : DD.id;
            JD && this.recordActivity(JD)
          }
        })), this.context.metas.addListener(mJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession
        }, this.context))
      }
    };
    MJ.storageTypeLocal = WD;
    var NJ = class DD {
      constructor() {
        var JD = this;
        let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hD;
        this.context = FD, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: DD = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return JD.updateUserSession({
            refreshActivity: DD
          })
        }, this.recordActivity = TJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: dD
        }), this.updateUserSession = bJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession,
          updateInterval: dD
        }, FD), this.init()
      }
      static removeUserSession() {
        FJ(sD, DD.storageTypeSession)
      }
      static storeUserSession(JD) {
        JJ(sD, EJ(JD), DD.storageTypeSession)
      }
      static fetchUserSession() {
        const JD = DJ(sD, DD.storageTypeSession);
        return JD ? JSON.parse(JD) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var DD;
            this.updateSession({
              refreshActivity: !1
            });
            const JD = null === (DD = this.context.api) || void 0 === DD || null === (DD = DD.getSession()) || void 0 === DD ? void 0 : DD.id;
            JD && this.recordActivity(JD)
          }
        })), this.context.metas.addListener(mJ({
          fetchUserSession: DD.fetchUserSession,
          storeUserSession: DD.storeUserSession
        }, this.context))
      }
    };
    NJ.storageTypeSession = wD;
    const aJ = new WeakMap;

    function RJ(DD) {
      let JD = aJ.get(DD);
      if (!JD) {
        let FD = [],
          kD = [];
        JD = {
          addSessionUpdateListener: DD => {
            FD.push(DD)
          },
          removeSessionUpdateListener: DD => {
            FD = FD.filter((JD => JD !== DD))
          },
          notifySessionUpdate: DD => {
            FD.forEach((JD => JD(DD)))
          },
          shouldCapture: () => kD.every((DD => DD())),
          addCaptureFilter: DD => {
            kD.push(DD)
          },
          removeCaptureFilter: DD => {
            kD = kD.filter((JD => JD !== DD))
          }
        }, aJ.set(DD, JD)
      }
      return JD
    }
    var HJ = class {
      constructor(DD, JD, FD) {
        this.metas = DD, this.transports = JD, this.onActivate = FD, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = DD => {
          var JD, FD, kD;
          const sD = this.pending;
          var UD, xD;
          if ("overrides" === DD.type) return void(this.pending = {
            reset: null !== (UD = null === sD || void 0 === sD ? void 0 : sD.reset) && void 0 !== UD && UD,
            inheritOverrides: null === (xD = null === sD || void 0 === sD ? void 0 : sD.inheritOverrides) || void 0 === xD || xD,
            session: zJ(zJ({}, null === sD || void 0 === sD ? void 0 : sD.session), {}, {
              overrides: zJ(zJ({}, null === sD || void 0 === sD ? void 0 : sD.session.overrides), DD.overrides)
            })
          });
          const dD = DD.session,
            uD = lD(dD) || null != dD && "id" in dD && !dD.id,
            pD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.overrides) && void 0 !== JD ? JD : null === sD || void 0 === sD ? void 0 : sD.session.overrides;
          this.pending = {
            reset: uD || !(null === dD || void 0 === dD ? void 0 : dD.id) && null !== (FD = null === sD || void 0 === sD ? void 0 : sD.reset) && void 0 !== FD && FD,
            inheritOverrides: !(!DD.overrides && void 0 !== (null === dD || void 0 === dD ? void 0 : dD.overrides)) && (null === (kD = null === sD || void 0 === sD ? void 0 : sD.inheritOverrides) || void 0 === kD || kD),
            session: {
              id: null === dD || void 0 === dD ? void 0 : dD.id,
              attributes: (null === dD || void 0 === dD ? void 0 : dD.attributes) && zJ({}, dD.attributes),
              overrides: DD.overrides ? zJ(zJ({}, null === sD || void 0 === sD ? void 0 : sD.session.overrides), DD.overrides) : pD && zJ({}, pD)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var DD, JD;
        this.waiting = !0, RJ(this.metas).addSessionUpdateListener(this.recordUpdate), RJ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (DD = (JD = this.metas).addCaptureListener) || void 0 === DD || DD.call(JD, this.activate), this.activate()
      }
      destroy() {
        var DD, JD;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), RJ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (DD = (JD = this.metas).removeCaptureListener) || void 0 === DD || DD.call(JD, this.activate), RJ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function oJ(DD) {
      return (null === DD || void 0 === DD ? void 0 : DD.persistent) ? MJ : NJ
    }

    function gJ() {}
    let vJ = function(DD) {
      return DD[DD.OFF = 0] = "OFF", DD[DD.ERROR = 1] = "ERROR", DD[DD.WARN = 2] = "WARN", DD[DD.INFO = 3] = "INFO", DD[DD.VERBOSE = 4] = "VERBOSE", DD
    }({});
    const PJ = {
        debug: gJ,
        error: gJ,
        info: gJ,
        prefix: "Faro",
        warn: gJ
      },
      lJ = 1;

    function OJ(DD) {
      return OJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, OJ(DD)
    }

    function QJ(DD) {
      var JD = function(DD, JD) {
        if ("object" != OJ(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != OJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == OJ(JD) ? JD : JD + ""
    }

    function XJ(DD, JD, FD) {
      return (JD = QJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function wJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function WJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? wJ(Object(FD), !0).forEach((function(JD) {
          XJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : wJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }
    const AJ = WJ({}, console);
    var DF = class {
        constructor() {
          this.unpatchedConsole = AJ, this.internalLogger = PJ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.internalLogger.debug(`${this.name}\n`, ...JD)
        }
        logInfo() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.internalLogger.info(`${this.name}\n`, ...JD)
        }
        logWarn() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.internalLogger.warn(`${this.name}\n`, ...JD)
        }
        logError() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.internalLogger.error(`${this.name}\n`, ...JD)
        }
      },
      JF = class extends DF {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const FF = "2.12.1";
    var kF = class extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = FF, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(DD) {
        var JD;
        const FD = DD.session;
        if (FD && FD.id !== (null === (JD = this.notifiedSession) || void 0 === JD ? void 0 : JD.id)) {
          var kD;
          if (this.isAdoptingSession()) return void(this.notifiedSession = FD);
          if (this.notifiedSession && this.notifiedSession.id === (null === (kD = FD.attributes) || void 0 === kD ? void 0 : kD.previousSession)) return this.api.pushEvent(IJ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = FD);
          this.notifiedSession = FD, this.api.pushEvent(nJ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(DD, JD, FD) {
        const kD = null === FD || void 0 === FD ? void 0 : FD.session;
        let sD, UD, xD = DD.fetchUserSession();
        if (JD.persistent && JD.maxSessionPersistenceTime && xD) {
          const DD = tJ();
          xD.lastActivity < DD - JD.maxSessionPersistenceTime && (MJ.removeUserSession(), xD = null)
        }
        const dD = VJ(xD);
        if ((null === FD || void 0 === FD ? void 0 : FD.reset) || !dD || (null === kD || void 0 === kD ? void 0 : kD.id) && kD.id !== (null === xD || void 0 === xD ? void 0 : xD.sessionId)) {
          var uD, pD, zD, jD, tD, eD;
          UD = ZJ({
            sessionId: (null === FD || void 0 === FD ? void 0 : FD.reset) ? void 0 : null !== (uD = null === kD || void 0 === kD ? void 0 : kD.id) && void 0 !== uD ? uD : null === (pD = JD.session) || void 0 === pD ? void 0 : pD.id,
            isSampled: jJ(this)
          }, this);
          const DD = UD.sessionId,
            yD = FD && dD ? null === xD || void 0 === xD || null === (zD = xD.sessionMeta) || void 0 === zD ? void 0 : zD.overrides : void 0,
            hD = yD ? zJ(zJ({}, null === (jD = JD.session) || void 0 === jD ? void 0 : jD.overrides), yD) : null === (tD = JD.session) || void 0 === tD ? void 0 : tD.overrides;
          UD.sessionMeta = zJ({
            id: DD,
            attributes: zJ({
              isSampled: UD.isSampled.toString()
            }, null === (eD = JD.session) || void 0 === eD ? void 0 : eD.attributes)
          }, hD ? {
            overrides: hD
          } : {}), sD = nJ
        } else {
          var yD, hD;
          const DD = null === xD || void 0 === xD ? void 0 : xD.sessionId;
          UD = ZJ({
            sessionId: DD,
            isSampled: xD.isSampled || !1,
            started: null === xD || void 0 === xD ? void 0 : xD.started
          }, this);
          const FD = null === xD || void 0 === xD ? void 0 : xD.sessionMeta,
            kD = zJ(zJ({}, null === (yD = JD.session) || void 0 === yD ? void 0 : yD.overrides), null === FD || void 0 === FD ? void 0 : FD.overrides);
          UD.sessionMeta = zJ(zJ({}, JD.session), {}, {
            id: DD,
            attributes: zJ(zJ(zJ({}, null === (hD = JD.session) || void 0 === hD ? void 0 : hD.attributes), null === FD || void 0 === FD ? void 0 : FD.attributes), {}, {
              isSampled: UD.isSampled.toString()
            }),
            overrides: kD
          }), sD = qJ
        }
        var rD;
        if (kD && (UD.sessionMeta = zJ(zJ({}, UD.sessionMeta), {}, {
            attributes: zJ(zJ(zJ({}, null === (rD = UD.sessionMeta) || void 0 === rD ? void 0 : rD.attributes), kD.attributes), {}, {
              isSampled: UD.isSampled.toString()
            })
          }), kD.overrides)) {
          const DD = (null === FD || void 0 === FD ? void 0 : FD.inheritOverrides) ? zJ(zJ({}, UD.sessionMeta.overrides), kD.overrides) : kD.overrides;
          Object.keys(DD).length > 0 ? UD.sessionMeta.overrides = DD : delete UD.sessionMeta.overrides
        }
        return {
          initialSession: UD,
          lifecycleType: sD
        }
      }
      registerBeforeSendHook(DD) {
        var JD;
        this.beforeSendHook = JD => {
          var FD, kD;
          const sD = null === (FD = JD.meta.session) || void 0 === FD ? void 0 : FD.id;
          sD && !this.transports.isPaused() && DD(sD);
          const UD = null === (kD = JD.meta.session) || void 0 === kD ? void 0 : kD.attributes;
          if (UD && "true" === (null === UD || void 0 === UD ? void 0 : UD.isSampled)) {
            var xD;
            let DD = JSON.parse(JSON.stringify(JD));
            const FD = null === (xD = DD.meta.session) || void 0 === xD ? void 0 : xD.attributes;
            var dD;
            if (null === FD || void 0 === FD || delete FD.isSampled, 0 === Object.keys(null !== FD && void 0 !== FD ? FD : {}).length) null === (dD = DD.meta.session) || void 0 === dD || delete dD.attributes;
            return DD
          }
          return null
        }, null === (JD = this.transports) || void 0 === JD || JD.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var DD;
        this.logDebug("init session instrumentation");
        const JD = document.prerendering;
        var FD;
        if ((null === (DD = this.config.sessionTracking) || void 0 === DD ? void 0 : DD.enabled) && (JD || this.prerenderSession)) return null !== (FD = this.prerenderSession) && void 0 !== FD || (this.prerenderSession = new HJ(this.metas, this.transports, (DD => {
          this.prerenderSession = void 0, this.initializeSession(DD)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(DD) {
        const JD = this.config.sessionTracking;
        if (null === JD || void 0 === JD ? void 0 : JD.enabled) {
          var FD, kD;
          const sD = oJ(JD),
            UD = new sD(this);
          this.isAdoptingSession = UD.isAdopting, this.registerBeforeSendHook(UD.recordActivity);
          const {
            initialSession: xD,
            lifecycleType: dD
          } = this.createInitialSession(sD, JD, DD);
          sD.storeUserSession(xD);
          const uD = xD.sessionMeta;
          this.notifiedSession = uD, this.api.setSession(uD), this.captureListener = () => {
            this.transports.isPaused() || UD.updateSession({
              refreshActivity: !1
            })
          }, null === (FD = (kD = this.metas).addCaptureListener) || void 0 === FD || FD.call(kD, this.captureListener), dD === nJ && this.api.pushEvent(nJ, {}, void 0, {
            skipDedupe: !0
          }), dD === qJ && this.api.pushEvent(qJ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var DD, JD, FD;
        (null === (DD = this.prerenderSession) || void 0 === DD || DD.destroy(), this.captureListener) && (null === (JD = (FD = this.metas).removeCaptureListener) || void 0 === JD || JD.call(FD, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function sF(DD, JD, FD, kD) {
      const sD = {
        filename: DD || document.location.href,
        function: JD || "?"
      };
      return void 0 !== FD && (sD.lineno = FD), void 0 !== kD && (sD.colno = kD), sD
    }
    const UF = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      xF = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      dF = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      uF = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      pF = "safari-extension",
      zF = "safari-web-extension",
      jF = /Minified React error #\d+;/i;

    function tF(DD, JD) {
      const FD = null === DD || void 0 === DD ? void 0 : DD.includes(pF),
        kD = !FD && (null === DD || void 0 === DD ? void 0 : DD.includes("safari-web-extension"));
      return FD || kD ? [(null === DD || void 0 === DD ? void 0 : DD.includes("@")) ? DD.split("@")[0] : DD, FD ? `${pF}:${JD}` : `${zF}:${JD}`] : [DD, JD]
    }
    const eF = 1024;

    function yF(DD) {
      let JD = [];
      DD.stacktrace ? JD = DD.stacktrace.split("\n").filter(((DD, JD) => JD % 2 === 0)) : DD.stack && (JD = DD.stack.split("\n"));
      const FD = JD.reduce(((JD, FD, kD) => {
        if (FD.length > eF) return JD;
        let sD, UD, xD, dD, uD;
        if (sD = UF.exec(FD)) {
          if (UD = sD[1], xD = sD[2], dD = sD[3], uD = sD[4], null === xD || void 0 === xD ? void 0 : xD.startsWith("eval")) {
            const DD = xF.exec(xD);
            DD && (xD = DD[1], dD = DD[2], uD = DD[3])
          }
          xD = (null === xD || void 0 === xD ? void 0 : xD.startsWith("address at ")) ? xD.substring(11) : xD, [UD, xD] = tF(UD, xD)
        } else if (sD = dF.exec(FD)) {
          if (UD = sD[1], xD = sD[3], dD = sD[4], uD = sD[5], xD && xD.includes(" > eval")) {
            const DD = uF.exec(xD);
            DD && (UD = UD || "eval", xD = DD[1], dD = DD[2])
          } else 0 === kD && !uD && qD(DD.columnNumber) && (uD = String(DD.columnNumber + 1));
          [UD, xD] = tF(UD, xD)
        }
        return (xD || UD) && JD.push(sF(xD, UD, dD ? Number(dD) : void 0, uD ? Number(uD) : void 0)), JD
      }), []);
      return jF.test(DD.message) ? FD.slice(1) : FD
    }

    function hF(DD) {
      return {
        frames: yF(DD)
      }
    }
    const rF = "http-request-start",
      GF = "http-request-end";
    var BF = class DD {
      constructor() {
        this.subscribers = []
      }
      subscribe(DD) {
        return this.subscribers.push(DD), {
          unsubscribe: () => this.unsubscribe(DD)
        }
      }
      unsubscribe(DD) {
        this.subscribers = this.subscribers.filter((JD => JD !== DD))
      }
      notify(DD) {
        this.subscribers.forEach((JD => JD(DD)))
      }
      first() {
        const JD = new DD,
          FD = DD => {
            JD.notify(DD), kD.unsubscribe()
          },
          kD = this.subscribe(FD),
          sD = JD.unsubscribe.bind(JD);
        return this.withUnsubscribeOverride(JD, sD, FD)
      }
      takeWhile(JD) {
        const FD = new DD,
          kD = DD => {
            JD(DD) ? FD.notify(DD) : FD.unsubscribe(kD)
          };
        this.subscribe(kD);
        const sD = FD.unsubscribe.bind(FD);
        return this.withUnsubscribeOverride(FD, sD, kD)
      }
      filter(JD) {
        const FD = new DD,
          kD = DD => {
            JD(DD) && FD.notify(DD)
          };
        this.subscribe(kD);
        const sD = FD.unsubscribe.bind(FD);
        return this.withUnsubscribeOverride(FD, sD, kD)
      }
      merge() {
        const JD = new DD,
          FD = [];
        for (var kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
        sD.forEach((DD => {
          const kD = DD.subscribe((DD => {
            JD.notify(DD)
          }));
          FD.push(kD)
        }));
        const xD = JD.unsubscribeAll.bind(JD);
        return JD.unsubscribe = () => {
          FD.forEach((DD => DD.unsubscribe())), xD()
        }, JD
      }
      withUnsubscribeOverride(DD, JD, FD) {
        return DD.unsubscribe = DD => {
          JD(DD), this.unsubscribe(FD)
        }, DD
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let LF = function(DD) {
      return DD.TRACE = "trace", DD.DEBUG = "debug", DD.INFO = "info", DD.LOG = "log", DD.WARN = "warn", DD.ERROR = "error", DD
    }({});
    const SF = "log",
      fF = ["trace", "debug", "info", "log", "warn", "error"];
    let nF, qF = !1;
    const IF = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      cF = "Error",
      CF = DD => DD.map((DD => ZD(DD) ? EJ(DD) : String(DD))).join(" ");

    function ZF(DD) {
      let JD, FD, kD, sD, UD = [];
      if (ND(DD) && DD.error) JD = DD.error.message, FD = DD.error.name, UD = yF(DD.error);
      else if ((kD = aD(DD)) || RD(DD)) {
        const {
          name: sD,
          message: UD
        } = DD;
        FD = null !== sD && void 0 !== sD ? sD : kD ? "DOMError" : "DOMException", JD = UD ? `${FD}: ${UD}` : FD
      } else MD(DD) ? (FD = DD.name, JD = DD.message, UD = yF(DD)) : (ZD(DD) || (sD = ED(DD))) && (FD = sD ? DD.constructor.name : void 0, JD = `Non-Error exception captured with keys: ${Object.keys(DD)}`);
      return [JD, FD, UD]
    }

    function VF(DD) {
      const [JD, FD, kD, sD, UD] = DD;
      let xD, dD, uD = [];
      const pD = nD(JD),
        zD = sF(FD, "?", kD, sD);
      return UD || !pD ? ([xD, dD, uD] = ZF(null !== UD && void 0 !== UD ? UD : JD), 0 === uD.length && (uD = [zD])) : pD && ([xD, dD] = function(DD) {
        var JD, FD;
        const kD = DD.match(IF),
          sD = null !== (JD = null === kD || void 0 === kD ? void 0 : kD[1]) && void 0 !== JD ? JD : cF;
        return [null !== (FD = null === kD || void 0 === kD ? void 0 : kD[2]) && void 0 !== FD ? FD : DD, sD]
      }(JD), uD = [zD]), {
        value: xD,
        type: dD,
        stackFrames: uD
      }
    }

    function bF(DD, JD) {
      return MD(DD[0]) ? VF(DD) : {
        value: JD(DD)
      }
    }
    const TF = DD => DD.map((DD => {
      try {
        return String(DD)
      } catch (JD) {
        return ""
      }
    })).join(" ");
    var iF = class DD extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = FF, this.errorSerializer = TF
      }
      initialize() {
        var JD, FD;
        const kD = this.config.consoleInstrumentation,
          sD = (null === kD || void 0 === kD ? void 0 : kD.serializeErrors) || !!(null === kD || void 0 === kD ? void 0 : kD.errorSerializer);
        this.errorSerializer = sD ? null !== (JD = null === kD || void 0 === kD ? void 0 : kD.errorSerializer) && void 0 !== JD ? JD : CF : TF;
        const UD = null !== (FD = null === kD || void 0 === kD ? void 0 : kD.disabledLevels) && void 0 !== FD ? FD : DD.defaultDisabledLevels,
          xD = function(DD) {
            if (nF || (nF = new BF), !qF) {
              const JD = null !== DD && void 0 !== DD ? DD : AJ;
              fF.forEach((DD => {
                console[DD] = function() {
                  for (var FD, kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
                  nF.notify({
                    type: "console",
                    level: DD,
                    args: sD
                  }), null === (FD = JD[DD]) || void 0 === FD || FD.apply(console, sD)
                }
              })), qF = !0
            }
            return nF
          }(this.unpatchedConsole);
        this.subscription = xD.subscribe((JD => {
          let {
            level: FD,
            args: sD
          } = JD;
          if (!UD.includes(FD)) try {
            if (FD !== LF.ERROR || (null === kD || void 0 === kD ? void 0 : kD.consoleErrorAsLog))
              if (FD === LF.ERROR && (null === kD || void 0 === kD ? void 0 : kD.consoleErrorAsLog)) {
                const {
                  value: JD,
                  type: kD,
                  stackFrames: UD
                } = bF(sD, this.errorSerializer);
                this.api.pushLog(JD ? [DD.consoleErrorPrefix + JD] : sD, {
                  level: FD,
                  context: {
                    value: null !== JD && void 0 !== JD ? JD : "",
                    type: null !== kD && void 0 !== kD ? kD : "",
                    stackFrames: (null === UD || void 0 === UD ? void 0 : UD.length) ? CF(UD) : ""
                  }
                })
              } else this.api.pushLog(sD, {
                level: FD
              });
            else {
              const {
                value: JD,
                type: FD,
                stackFrames: kD
              } = bF(sD, this.errorSerializer);
              if (JD && !FD && !kD) return void this.api.pushError(new Error(DD.consoleErrorPrefix + JD));
              this.api.pushError(new Error(DD.consoleErrorPrefix + JD), {
                type: FD,
                stackFrames: kD
              })
            }
          } catch (xD) {
            this.logError(xD)
          }
        }))
      }
      destroy() {
        var DD;
        null === (DD = this.subscription) || void 0 === DD || DD.unsubscribe(), this.subscription = void 0
      }
    };
    iF.defaultDisabledLevels = [LF.DEBUG, LF.TRACE, LF.LOG], iF.consoleErrorPrefix = "console.error: ";
    const mF = [];
    var KF = class extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = FF
      }
      initialize() {
        this.logDebug("Initializing"),
          function(DD) {
            const JD = window.onerror;
            window.onerror = function() {
              for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
              try {
                const {
                  value: JD,
                  type: FD,
                  stackFrames: sD
                } = VF(kD), UD = kD[4];
                if (JD) {
                  const kD = {
                    type: FD,
                    stackFrames: sD
                  };
                  null != UD && (kD.originalError = UD), DD.pushError(new Error(JD), kD)
                }
              } finally {
                null === JD || void 0 === JD || JD.apply(window, kD)
              }
            }
          }(this.api),
          function(DD) {
            const JD = JD => {
              var FD;
              let kD, sD, UD = JD;
              if (UD.reason) UD = JD.reason;
              else if (null === (FD = JD.detail) || void 0 === FD ? void 0 : FD.reason) {
                var xD;
                UD = null === (xD = JD.detail) || void 0 === xD ? void 0 : xD.reason
              }
              let dD = [];
              mD(UD) ? (kD = `Non-Error promise rejection captured with value: ${String(UD)}`, sD = "UnhandledRejection") : [kD, sD, dD] = ZF(UD), kD && DD.pushError(new Error(kD), {
                type: sD,
                stackFrames: dD
              })
            };
            window.addEventListener("unhandledrejection", JD), mF.push(JD)
          }(this.api)
      }
    };
    const EF = "unknown";
    var YF = class extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = FF, this.waitingForActivation = !1, this.sendViewChangedEvent = DD => {
          var JD;
          if (this.waitingForActivation || document.prerendering) return;
          const FD = DD.view;
          if (FD && FD.name !== (null === (JD = this.notifiedView) || void 0 === JD ? void 0 : JD.name)) {
            var kD, sD, UD;
            const DD = null !== (kD = null === (sD = this.notifiedView) || void 0 === sD ? void 0 : sD.name) && void 0 !== kD ? kD : EF;
            this.notifiedView = FD, this.api.pushEvent(fJ, {
              fromView: DD,
              toView: null !== (UD = FD.name) && void 0 !== UD ? UD : EF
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
    class MF {
      t;
      o = 0;
      i = [];
      l(DD) {
        if (DD.hadRecentInput) return;
        const JD = this.i[0],
          FD = this.i.at(-1);
        this.o && JD && FD && DD.startTime - FD.startTime < 1e3 && DD.startTime - JD.startTime < 5e3 ? (this.o += DD.value, this.i.push(DD)) : (this.o = DD.value, this.i = [DD]), this.t?.(DD)
      }
    }
    const NF = () => {
        const DD = performance.getEntriesByType("navigation")[0];
        if (DD && DD.responseStart > 0 && DD.responseStart < performance.now()) return DD
      },
      aF = DD => {
        if ("loading" === document.readyState) return "loading";
        const JD = NF();
        if (JD) {
          if (DD < JD.domInteractive) return "loading";
          if (0 === JD.domContentLoadedEventStart || DD < JD.domContentLoadedEventStart) return "dom-interactive";
          if (0 === JD.domComplete || DD < JD.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      RF = DD => {
        const JD = DD.nodeName;
        return 1 === DD.nodeType ? JD.toLowerCase() : JD.toUpperCase().replace(/^#/, "")
      },
      HF = DD => {
        let JD = "";
        try {
          for (; 9 !== DD?.nodeType;) {
            const FD = DD,
              kD = FD.id ? "#" + FD.id : [RF(FD), ...Array.from(FD.classList ?? []).sort()].join(".");
            if (JD.length + kD.length > 99) return JD || kD;
            if (JD = JD ? kD + ">" + JD : kD, FD.id) break;
            DD = FD.parentNode
          }
        } catch {}
        return JD
      },
      oF = new WeakMap;

    function gF(DD, JD) {
      let FD = oF.get(JD);
      return FD || (FD = new WeakMap, oF.set(JD, FD)), FD.get(DD) || FD.set(DD, new JD), FD.get(DD)
    }
    let vF = -1;
    const PF = () => vF,
      lF = DD => {
        addEventListener("pageshow", (JD => {
          JD.persisted && (vF = JD.timeStamp, DD(JD))
        }), !0)
      },
      OF = (DD, JD, FD, kD) => {
        let sD, UD;
        return xD => {
          JD.value >= 0 && (xD || kD) && (UD = JD.value - (sD ?? 0), (UD || void 0 === sD) && (sD = JD.value, JD.delta = UD, JD.rating = ((DD, JD) => DD > JD[1] ? "poor" : DD > JD[0] ? "needs-improvement" : "good")(JD.value, FD), DD(JD)))
        }
      },
      QF = DD => {
        requestAnimationFrame((() => requestAnimationFrame((() => DD()))))
      },
      XF = () => NF()?.activationStart ?? 0;
    let wF = -1;
    const WF = new Set,
      AF = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Dk = DD => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === DD.type)
            for (const DD of WF) DD();
          isFinite(wF) || (wF = "visibilitychange" === DD.type ? DD.timeStamp : 0, removeEventListener("prerenderingchange", Dk, !0))
        }
      },
      Jk = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (wF = 1 / 0), wF < 0) {
          const DD = XF(),
            JD = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((JD => "hidden" === JD.name && JD.startTime >= DD))?.startTime;
          wF = JD ?? AF(), addEventListener("visibilitychange", Dk, !0), addEventListener("prerenderingchange", Dk, !0), lF((() => {
            setTimeout((() => {
              wF = AF()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return wF
          },
          onHidden(DD) {
            WF.add(DD)
          }
        }
      },
      Fk = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FD = arguments.length > 2 ? arguments[2] : void 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sD = arguments.length > 4 ? arguments[4] : void 0,
          UD = arguments.length > 5 ? arguments[5] : void 0,
          xD = arguments.length > 6 ? arguments[6] : void 0;
        const dD = NF(),
          uD = dD?.navigationId || 0;
        let pD = "navigate";
        return FD ? pD = FD : PF() >= 0 ? pD = "back-forward-cache" : dD && (document.prerendering || XF() > 0 ? pD = "prerender" : document.wasDiscarded ? pD = "restore" : dD.type && (pD = dD.type.replace(/_/g, "-"))), {
          name: DD,
          value: JD,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: pD,
          navigationId: kD || uD,
          navigationInteractionId: sD,
          navigationURL: UD || dD?.name,
          navigationStartTime: xD || 0
        }
      },
      kk = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const kD = DD.filter((DD => PerformanceObserver.supportedEntryTypes.includes(DD)));
          if (kD.length > 0) {
            const DD = new PerformanceObserver((DD => {
              queueMicrotask((() => {
                const FD = DD.getEntries();
                kD.length > 1 && FD.sort(((DD, JD) => DD.startTime + DD.duration - (JD.startTime + JD.duration))), JD(FD)
              }))
            }));
            for (const JD of kD) DD.observe({
              type: JD,
              buffered: !0,
              ...FD
            });
            return DD
          }
        } catch {}
      },
      sk = DD => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && DD && DD.reportSoftNavs,
      Uk = (DD, JD) => {
        if (DD.set(JD.navigationId, JD), DD.size > 2) {
          const JD = DD.keys().next().value;
          void 0 !== JD && DD.delete(JD)
        }
      },
      xk = DD => {
        let JD = !1;
        return () => {
          JD || (DD(), JD = !0)
        }
      };
    class dk {
      u
    }
    const uk = DD => {
        document.prerendering ? addEventListener("prerenderingchange", DD, !0) : DD()
      },
      pk = [1800, 3e3],
      zk = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = sk(JD);
        uk((() => {
          const kD = gF(JD, dk),
            sD = Jk();
          let UD, xD = Fk("FCP");
          const dD = kk(["paint"], (DD => {
            for (const JD of DD) "first-contentful-paint" === JD.name && (dD.disconnect(), JD.startTime < sD.firstHiddenTime && (xD.value = Math.max(JD.startTime - XF(), 0), xD.entries.push(JD), xD.navigationId = JD.navigationId || xD.navigationId, UD(!0)))
          }));
          dD && (UD = OF(DD, xD, pk, JD.reportAllChanges), lF((FD => {
            xD = Fk("FCP", -1, "back-forward-cache", xD.navigationId, xD.navigationInteractionId, xD.navigationURL, PF()), UD = OF(DD, xD, pk, JD.reportAllChanges), QF((() => {
              xD.value = performance.now() - FD.timeStamp, UD(!0)
            }))
          }))), FD && kk(["soft-navigation"], (FD => {
            FD.forEach((FD => {
              kD.u && FD.navigationId && Uk(kD.u, FD);
              const sD = Math.max((FD.presentationTime || FD.paintTime || 0) - FD.startTime, 0);
              xD = Fk("FCP", sD, "soft-navigation", FD.navigationId, FD.interactionId, FD.name, FD.startTime), UD = OF(DD, xD, pk, JD.reportAllChanges), UD(!0)
            }))
          }), JD)
        }))
      },
      jk = [.1, .25],
      tk = DD => DD.find((DD => 1 === DD.node?.nodeType)) || DD[0];
    let ek = 0,
      yk = 1 / 0,
      hk = 0;
    const rk = DD => {
      for (const JD of DD) JD.interactionId && (yk = Math.min(yk, JD.interactionId), hk = Math.max(hk, JD.interactionId), ek = hk ? (hk - yk) / 7 + 1 : 0)
    };
    let Gk;
    const Bk = () => Gk ? ek : performance.interactionCount ?? 0;
    class Lk {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Bk() - this.h
      }
      D() {
        this.h = Bk(), this.v.length = 0, this.p.clear()
      }
      S(DD) {
        const JD = this.T(),
          FD = Math.min(this.v.length - 1, Math.floor(JD / 50));
        return !JD || -1 !== FD || "soft-navigation" !== DD && "back-forward-cache" !== DD ? this.v[FD] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(DD) {
        if (this.m?.(DD), !DD.interactionId) return;
        const JD = this.v.at(-1);
        let FD = this.p.get(DD.interactionId);
        if (FD || this.v.length < 10 || DD.duration > JD.k) {
          if (FD ? DD.duration > FD.k ? (FD.entries = [DD], FD.k = DD.duration) : DD.duration === FD.k && DD.startTime === FD.entries[0].startTime && FD.entries.push(DD) : (FD = {
              id: DD.interactionId,
              entries: [DD],
              k: DD.duration
            }, this.p.set(FD.id, FD), this.v.push(FD)), this.v.sort(((DD, JD) => JD.k - DD.k)), this.v.length > 10) {
            const DD = this.v.splice(10);
            for (const JD of DD) this.p.delete(JD.id)
          }
          this.M?.(FD)
        }
      }
    }
    const Sk = DD => {
        const JD = "requestIdleCallback" in globalThis ? 1e3 : 0,
          FD = globalThis.requestIdleCallback || setTimeout,
          kD = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) DD();
        else {
          const sD = xk(DD);
          let UD = -1;
          const xD = () => {
            kD(UD), sD()
          };
          addEventListener("visibilitychange", xD, {
            once: !0,
            capture: !0
          }), UD = FD((() => {
            removeEventListener("visibilitychange", xD, {
              capture: !0
            }), sD()
          }), {
            timeout: JD
          })
        }
      },
      fk = [200, 500],
      nk = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FD = gF(JD = Object.assign({}, JD), Lk);
        let kD = [],
          sD = [],
          UD = 0;
        const xD = new WeakMap,
          dD = new WeakMap;
        let uD = !1;
        const pD = () => {
            uD || (uD = !0, Sk(zD))
          },
          zD = () => {
            const DD = new Set(FD.v.map((DD => xD.get(DD.entries[0])))),
              JD = sD.length - 10;
            sD = sD.filter(((FD, kD) => kD >= JD || DD.has(FD)));
            const dD = new Set;
            for (const FD of sD) {
              const DD = jD(FD.startTime, FD.processingEnd);
              for (const JD of DD) dD.add(JD)
            }
            const pD = kD.length - 10;
            kD = kD.filter(((DD, JD) => dD.has(DD) || JD >= pD && DD.startTime > UD)), uD = !1
          };
        FD.m = DD => {
          const FD = DD.startTime + DD.duration;
          let kD;
          UD = Math.max(UD, DD.processingEnd);
          for (let UD = sD.length - 1; UD >= 0; UD--) {
            const xD = sD[UD];
            if (Math.abs(FD - xD.renderTime) <= 8) {
              kD = xD, kD.startTime = Math.min(DD.startTime, kD.startTime), kD.processingStart = Math.min(DD.processingStart, kD.processingStart), kD.processingEnd = Math.max(DD.processingEnd, kD.processingEnd), JD.includeProcessedEventEntries && kD.entries.push(DD);
              break
            }
          }
          kD || (kD = {
            startTime: DD.startTime,
            processingStart: DD.processingStart,
            processingEnd: DD.processingEnd,
            renderTime: FD,
            entries: JD.includeProcessedEventEntries ? [DD] : []
          }, sD.push(kD)), DD.interactionId && xD.set(DD, kD), pD()
        }, FD.M = DD => {
          if (!dD.get(DD)) {
            const FD = DD.entries.find((DD => DD.target))?.target;
            if (FD) {
              const kD = JD.generateTarget?.(FD) ?? HF(FD);
              dD.set(DD, kD)
            } else {
              const JD = DD.entries.find((DD => DD.targetSelector))?.targetSelector;
              JD && dD.set(DD, JD)
            }
          }
        };
        const jD = (DD, JD) => {
          const FD = [];
          for (const sD of kD)
            if (!(sD.startTime + sD.duration < DD)) {
              if (sD.startTime > JD) break;
              FD.push(sD)
            } return FD
        };
        kk(["long-animation-frame"], (DD => {
            kD = kD.concat(DD), pD()
          }), JD),
          function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const FD = Jk();
            uk((() => {
              "interactionCount" in performance || Gk || (Gk = kk(["event"], rk, {
                durationThreshold: 0
              }));
              let kD, sD = Fk("INP");
              const UD = gF(JD, Lk),
                xD = (FD, xD, dD, uD, pD) => {
                  UD.D(), sD = Fk("INP", -1, FD, xD, dD, uD, pD), kD = OF(DD, sD, fk, JD.reportAllChanges)
                },
                dD = () => {
                  const DD = UD.S(sD.navigationType);
                  DD && DD.k !== sD.value && (sD.value = DD.k, sD.entries = DD.entries, kD())
                },
                uD = DD => {
                  dD(), kD(!0), xD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime)
                },
                pD = function(DD) {
                  let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Sk((() => {
                    for (const JD of DD) "soft-navigation" !== JD.entryType ? UD.l(JD) : uD(JD);
                    dD(), JD && kD(!0)
                  }))
                },
                zD = ["event", "first-input"];
              sk(JD) && zD.push("soft-navigation");
              const jD = kk(zD, pD, {
                ...JD,
                durationThreshold: JD.durationThreshold ?? 40
              });
              kD = OF(DD, sD, fk, JD.reportAllChanges), jD && (FD.onHidden((() => {
                pD(jD.takeRecords(), !0)
              })), lF((() => {
                xD("back-forward-cache", sD.navigationId, sD.navigationInteractionId, sD.navigationURL, PF())
              })))
            }))
          }((JD => {
            DD((DD => {
              if (0 === DD.entries.length) {
                const JD = DD.navigationStartTime || 0,
                  FD = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: DD.value,
                    loadState: aF(JD)
                  };
                return Object.assign(DD, {
                  attribution: FD
                })
              }
              const JD = DD.entries[0],
                kD = xD.get(JD),
                sD = Math.max(kD.processingStart, JD.startTime),
                UD = Math.max(JD.startTime + JD.duration, sD),
                uD = Math.min(kD.processingEnd, UD),
                pD = kD.entries.sort(((DD, JD) => DD.processingStart - JD.processingStart)),
                zD = jD(JD.startTime, uD),
                tD = FD.p.get(JD.interactionId),
                eD = {
                  interactionTarget: dD.get(tD),
                  interactionType: JD.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: JD.startTime,
                  nextPaintTime: UD,
                  processedEventEntries: pD,
                  longAnimationFrameEntries: zD,
                  inputDelay: sD - JD.startTime,
                  processingDuration: uD - sD,
                  presentationDelay: UD - uD,
                  loadState: aF(JD.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (DD => {
                const JD = DD.interactionTime,
                  FD = DD.nextPaintTime;
                if (!DD.longAnimationFrameEntries?.length || !JD || !FD) return;
                const kD = DD.inputDelay,
                  sD = DD.processingDuration;
                let UD, xD, dD = 0,
                  uD = 0,
                  pD = 0,
                  zD = 0;
                for (const eD of DD.longAnimationFrameEntries) {
                  uD = uD + eD.startTime + eD.duration - eD.styleAndLayoutStart;
                  for (const DD of eD.scripts) {
                    const FD = DD.startTime + DD.duration;
                    if (FD < JD) continue;
                    const pD = FD - Math.max(JD, DD.startTime),
                      jD = DD.duration ? pD / DD.duration * DD.forcedStyleAndLayoutDuration : 0;
                    dD += pD - jD, uD += jD, pD > zD && (xD = DD.startTime < JD + kD ? "input-delay" : DD.startTime >= JD + kD + sD ? "presentation-delay" : "processing-duration", UD = DD, zD = pD)
                  }
                }
                const jD = DD.longAnimationFrameEntries.at(-1),
                  tD = jD ? jD.startTime + jD.duration : 0;
                tD >= JD + kD + sD && (pD = FD - tD), UD && xD && (DD.longestScript = {
                  entry: UD,
                  subpart: xD,
                  intersectingDuration: zD
                }), DD.totalScriptDuration = dD, DD.totalStyleAndLayoutDuration = uD, DD.totalPaintDuration = pD, DD.totalUnattributedDuration = FD - JD - dD - uD - pD
              })(eD), Object.assign(DD, {
                attribution: eD
              })
            })(JD))
          }), JD)
      };
    class qk {
      m;
      u;
      l(DD) {
        this.m?.(DD)
      }
    }
    const Ik = [2500, 4e3];
    let ck = 50;
    const Ck = [];
    kk(["resource"], (DD => {
      for (const JD of DD) Ck.push(JD), Ck.length > ck && Ck.shift()
    }));
    const Zk = [800, 1800],
      Vk = DD => {
        document.prerendering ? uk((() => Vk(DD))) : "complete" !== document.readyState ? addEventListener("load", (() => Vk(DD)), !0) : setTimeout(DD)
      },
      bk = "load_state",
      Tk = "time_to_first_byte";
    var ik = class {
        constructor(DD, JD) {
          this.corePushMeasurement = DD, this.webVitalConfig = JD
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var DD;
          ! function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FD = gF(JD = Object.assign({}, JD), MF),
              kD = new WeakMap;
            FD.t = DD => {
                if (DD?.sources?.length) {
                  const FD = tk(DD.sources),
                    sD = FD?.node;
                  if (sD) {
                    const DD = JD.generateTarget?.(sD) ?? HF(sD);
                    kD.set(FD, DD)
                  }
                }
              },
              function(DD) {
                let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const FD = Jk();
                zk(xk((() => {
                  let kD, sD = Fk("CLS", 0);
                  const UD = gF(JD, MF),
                    xD = (FD, xD, dD, uD, pD) => {
                      sD = Fk("CLS", 0, FD, xD, dD, uD, pD), UD.o = 0, kD = OF(DD, sD, jk, JD.reportAllChanges)
                    },
                    dD = function() {
                      let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      UD.o > sD.value && (sD.value = UD.o, sD.entries = UD.i), kD(DD)
                    },
                    uD = DD => {
                      dD(!0), xD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime)
                    },
                    pD = DD => {
                      for (const JD of DD) "soft-navigation" !== JD.entryType ? UD.l(JD) : uD(JD);
                      dD()
                    },
                    zD = ["layout-shift"];
                  sk(JD) && zD.push("soft-navigation");
                  const jD = kk(zD, pD);
                  jD && (kD = OF(DD, sD, jk, JD.reportAllChanges), FD.onHidden((() => {
                    pD(jD.takeRecords()), kD(!0)
                  })), lF((() => {
                    xD("back-forward-cache", sD.navigationId, sD.navigationInteractionId, sD.navigationURL, PF()), QF(kD)
                  })), setTimeout(kD))
                })))
              }((JD => {
                DD((DD => {
                  let JD = {};
                  if (DD.entries.length) {
                    const FD = DD.entries.reduce(((DD, JD) => DD.value > JD.value ? DD : JD));
                    if (FD?.sources?.length) {
                      const DD = tk(FD.sources);
                      DD && (JD = {
                        largestShiftTarget: kD.get(DD),
                        largestShiftTime: FD.startTime,
                        largestShiftValue: FD.value,
                        largestShiftSource: DD,
                        largestShiftEntry: FD,
                        loadState: aF(FD.startTime)
                      })
                    }
                  }
                  return Object.assign(DD, {
                    attribution: JD
                  })
                })(JD))
              }), JD)
          }((DD => {
            const {
              loadState: JD,
              largestShiftValue: FD,
              largestShiftTime: kD,
              largestShiftTarget: sD
            } = DD.attribution, UD = this.buildInitialValues(DD);
            this.addIfPresent(UD, "largest_shift_value", FD), this.addIfPresent(UD, "largest_shift_time", kD);
            const xD = this.buildInitialContext(DD);
            this.addIfPresent(xD, bk, JD), this.addIfPresent(xD, "largest_shift_target", sD), this.pushMeasurement(UD, xD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureFCP() {
          var DD;
          ! function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const FD = gF(JD = Object.assign({}, JD), dk);
            sk(JD) && (FD.u = new Map), zk((JD => {
              DD((DD => {
                let JD = {
                  timeToFirstByte: 0,
                  firstByteToFCP: DD.value,
                  loadState: aF(PF())
                };
                if ("soft-navigation" !== DD.navigationType) {
                  if (DD.entries.length) {
                    const FD = NF(),
                      kD = DD.entries.at(-1);
                    if (FD) {
                      const sD = FD.responseStart,
                        UD = FD.activationStart || 0,
                        xD = Math.max(0, sD - UD);
                      JD = {
                        timeToFirstByte: xD,
                        firstByteToFCP: DD.value - xD,
                        loadState: aF(DD.entries[0].startTime),
                        navigationEntry: FD,
                        fcpEntry: kD
                      }
                    }
                  }
                } else {
                  const kD = FD.u?.get(DD.navigationId);
                  kD && (JD = {
                    timeToFirstByte: 0,
                    firstByteToFCP: DD.value,
                    loadState: "complete",
                    navigationEntry: kD
                  })
                }
                return Object.assign(DD, {
                  attribution: JD
                })
              })(JD))
            }), JD)
          }((DD => {
            const {
              firstByteToFCP: JD,
              timeToFirstByte: FD,
              loadState: kD
            } = DD.attribution, sD = this.buildInitialValues(DD);
            this.addIfPresent(sD, "first_byte_to_fcp", JD), this.addIfPresent(sD, Tk, FD);
            const UD = this.buildInitialContext(DD);
            this.addIfPresent(UD, bk, kD), this.pushMeasurement(sD, UD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureINP() {
          var DD;
          nk((DD => {
            var JD;
            const {
              interactionTime: FD,
              presentationDelay: kD,
              inputDelay: sD,
              processingDuration: UD,
              nextPaintTime: xD,
              loadState: dD,
              interactionTarget: uD,
              interactionType: pD,
              totalScriptDuration: zD,
              totalStyleAndLayoutDuration: jD,
              totalPaintDuration: tD,
              totalUnattributedDuration: eD,
              longestScript: yD
            } = DD.attribution, hD = this.buildInitialValues(DD);
            this.addIfPresent(hD, "interaction_time", FD), this.addIfPresent(hD, "presentation_delay", kD), this.addIfPresent(hD, "input_delay", sD), this.addIfPresent(hD, "processing_duration", UD), this.addIfPresent(hD, "next_paint_time", xD), this.addNumberIfDefined(hD, "total_script_duration", zD), this.addNumberIfDefined(hD, "total_style_and_layout_duration", jD), this.addNumberIfDefined(hD, "total_paint_duration", tD), this.addNumberIfDefined(hD, "total_unattributed_duration", eD), this.addNumberIfDefined(hD, "longest_script_intersecting_duration", null === yD || void 0 === yD ? void 0 : yD.intersectingDuration);
            const rD = this.buildInitialContext(DD);
            this.addIfPresent(rD, bk, dD), this.addIfPresent(rD, "interaction_target", uD), this.addIfPresent(rD, "interaction_type", pD), this.addIfPresent(rD, "longest_script_subpart", null === yD || void 0 === yD ? void 0 : yD.subpart), this.addIfPresent(rD, "longest_script_invoker_type", null === yD || void 0 === yD ? void 0 : yD.entry.invokerType), (null === (JD = this.webVitalConfig) || void 0 === JD ? void 0 : JD.trackAttributionSources) && (this.addIfPresent(rD, "longest_script_invoker", null === yD || void 0 === yD ? void 0 : yD.entry.invoker), this.addIfPresent(rD, "longest_script_source_url", null === yD || void 0 === yD ? void 0 : yD.entry.sourceURL), this.addIfPresent(rD, "longest_script_source_function_name", null === yD || void 0 === yD ? void 0 : yD.entry.sourceFunctionName), this.addIfPresent(rD, "longest_script_source_char_position", void 0 !== (null === yD || void 0 === yD ? void 0 : yD.entry.sourceCharPosition) ? String(yD.entry.sourceCharPosition) : void 0)), this.pushMeasurement(hD, rD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureLCP() {
          var DD;
          ! function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (JD = Object.assign({}, JD)).resourceBufferSize && (ck = JD.resourceBufferSize);
            const FD = gF(JD, qk),
              kD = new WeakMap;
            sk(JD) && (FD.u = new Map), FD.m = DD => {
                const FD = DD.element;
                if (FD) {
                  const sD = JD.generateTarget?.(FD) ?? HF(FD);
                  kD.set(DD, sD)
                } else DD.id && kD.set(DD, `#${DD.id}`)
              },
              function(DD) {
                let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  FD = !1;
                const kD = sk(JD);
                uk((() => {
                  let sD, UD = Jk(),
                    xD = Fk("LCP");
                  const dD = gF(JD, qk),
                    uD = (kD, dD, uD, pD, zD) => {
                      xD = Fk("LCP", -1, kD, dD, uD, pD, zD), sD = OF(DD, xD, Ik, JD.reportAllChanges), FD = !1, "soft-navigation" === kD && (UD = Jk(!0))
                    },
                    pD = DD => {
                      dD.u && DD.navigationId && Uk(dD.u, DD), FD || sD(!0), uD("soft-navigation", DD.navigationId, DD.interactionId, DD.name, DD.startTime);
                      const JD = DD.getLargestInteractionContentfulPaint?.();
                      JD && zD([JD])
                    },
                    zD = DD => {
                      JD.reportAllChanges || kD || (DD = DD.slice(-1));
                      for (const JD of DD) {
                        if (!JD) continue;
                        if ("soft-navigation" === JD.entryType) {
                          pD(JD);
                          continue
                        }
                        let DD = 0,
                          FD = [],
                          kD = JD.startTime;
                        if ("largest-contentful-paint" === JD.entryType) DD = Math.max(JD.startTime - XF(), 0), dD.l(JD), FD = [JD];
                        else if ("interaction-contentful-paint" === JD.entryType) {
                          const sD = JD;
                          if (!xD.navigationId) continue;
                          if ("interactionId" in sD && sD.interactionId != xD.navigationInteractionId) continue;
                          kD = sD.largestContentfulPaint?.renderTime || 0, DD = Math.max(kD - JD.startTime, 0), sD.largestContentfulPaint && (dD.l(sD.largestContentfulPaint), FD = [sD.largestContentfulPaint])
                        }
                        kD < UD.firstHiddenTime && (xD.value = DD, xD.entries = FD, sD())
                      }
                    },
                    jD = ["largest-contentful-paint"];
                  kD && jD.push("interaction-contentful-paint", "soft-navigation");
                  const tD = kk(jD, zD);
                  if (tD) {
                    sD = OF(DD, xD, Ik, JD.reportAllChanges);
                    const UD = ["keydown", "click", "visibilitychange"],
                      dD = DD => {
                        if (DD.isTrusted && !FD) {
                          const DD = xD.id;
                          Sk((() => {
                            if (!FD) {
                              if (!kD) {
                                tD.disconnect();
                                for (const DD of UD) removeEventListener(DD, dD, {
                                  capture: !0
                                })
                              }
                              DD === xD.id && (FD = !0, sD(!0))
                            }
                          }))
                        }
                      };
                    for (const DD of UD) addEventListener(DD, dD, {
                      capture: !0
                    });
                    lF((kD => {
                      uD("back-forward-cache", xD.navigationId, xD.navigationInteractionId, xD.navigationURL, PF()), sD = OF(DD, xD, Ik, JD.reportAllChanges), QF((() => {
                        xD.value = performance.now() - kD.timeStamp, FD = !0, sD(!0)
                      }))
                    }))
                  }
                }))
              }((JD => {
                DD((DD => {
                  let JD = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: DD.value
                  };
                  if (DD.entries.length) {
                    const sD = DD.entries.at(-1),
                      UD = DD => DD.name === sD.url && (DD.requestStart || DD.startTime) <= sD.startTime,
                      xD = sD.url && (Ck.findLast(UD) || performance.getEntriesByType("resource").findLast(UD));
                    let dD;
                    JD.target = kD.get(sD), JD.lcpEntry = sD, sD.url && (JD.url = sD.url), xD && (JD.lcpResourceEntry = xD);
                    let uD = 0,
                      pD = 0;
                    if ("soft-navigation" !== DD.navigationType ? (dD = NF(), uD = dD?.activationStart ?? 0, pD = dD?.responseStart ?? 0) : (uD = DD.navigationStartTime || 0, dD = FD.u?.get(DD.navigationId)), dD) {
                      const FD = Math.max(0, pD - uD),
                        kD = Math.max(FD, xD ? (xD.requestStart || xD.startTime) - uD : 0),
                        sD = Math.min(DD.value, Math.max(kD, xD ? xD.responseEnd - uD : 0));
                      JD = {
                        ...JD,
                        timeToFirstByte: FD,
                        resourceLoadDelay: kD - FD,
                        resourceLoadDuration: sD - kD,
                        elementRenderDelay: DD.value - sD,
                        navigationEntry: dD
                      }
                    }
                  }
                  return Object.assign(DD, {
                    attribution: JD
                  })
                })(JD))
              }), JD)
          }((DD => {
            var JD;
            const {
              elementRenderDelay: FD,
              resourceLoadDelay: kD,
              resourceLoadDuration: sD,
              timeToFirstByte: UD,
              target: xD,
              url: dD,
              lcpResourceEntry: uD
            } = DD.attribution, pD = this.buildInitialValues(DD);
            this.addIfPresent(pD, "element_render_delay", FD), this.addIfPresent(pD, "resource_load_delay", kD), this.addIfPresent(pD, "resource_load_duration", sD), this.addIfPresent(pD, Tk, UD);
            const zD = this.buildInitialContext(DD);
            this.addIfPresent(zD, "element", xD), (null === (JD = this.webVitalConfig) || void 0 === JD ? void 0 : JD.trackAttributionSources) && (this.addIfPresent(zD, "resource_url", dD), this.addIfPresent(zD, "resource_delivery_type", null === uD || void 0 === uD ? void 0 : uD.deliveryType), this.addIfPresent(zD, "resource_initiator_type", null === uD || void 0 === uD ? void 0 : uD.initiatorType)), this.pushMeasurement(pD, zD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        measureTTFB() {
          var DD;
          ! function(DD) {
            ! function(DD) {
              let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const FD = sk(JD);
              let kD = Fk("TTFB"),
                sD = OF(DD, kD, Zk, JD.reportAllChanges);
              Vk((() => {
                const UD = NF();
                if (UD) {
                  const xD = UD.responseStart;
                  kD.value = Math.max(xD - XF(), 0), kD.entries = [UD], sD(!0), lF((() => {
                    kD = Fk("TTFB", 0, "back-forward-cache", kD.navigationId, kD.navigationInteractionId, kD.navigationURL, PF()), sD = OF(DD, kD, Zk, JD.reportAllChanges), sD(!0)
                  })), FD && kk(["soft-navigation"], (FD => {
                    FD.forEach((FD => {
                      FD.navigationId && (kD = Fk("TTFB", 0, "soft-navigation", FD.navigationId, FD.interactionId, FD.name, FD.startTime), kD.entries = [FD], sD = OF(DD, kD, Zk, JD.reportAllChanges), sD(!0))
                    }))
                  }), JD)
                }
              }))
            }((JD => {
              DD((DD => {
                const JD = DD.entries[0];
                let FD = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: JD
                };
                if (DD.entries.length && JD instanceof PerformanceNavigationTiming) {
                  const kD = JD.activationStart || 0,
                    sD = Math.max((JD.workerStart || JD.fetchStart || 0) - kD, 0),
                    UD = Math.max(JD.domainLookupStart - kD, 0),
                    xD = Math.max(JD.connectStart - kD, 0),
                    dD = Math.max(JD.connectEnd - kD, 0);
                  FD = {
                    waitingDuration: sD,
                    cacheDuration: UD - sD,
                    dnsDuration: xD - UD,
                    connectionDuration: dD - xD,
                    requestDuration: DD.value - dD,
                    navigationEntry: JD
                  }
                }
                return Object.assign(DD, {
                  attribution: FD
                })
              })(JD))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((DD => {
            const {
              dnsDuration: JD,
              connectionDuration: FD,
              requestDuration: kD,
              waitingDuration: sD,
              cacheDuration: UD
            } = DD.attribution, xD = this.buildInitialValues(DD);
            this.addIfPresent(xD, "dns_duration", JD), this.addIfPresent(xD, "connection_duration", FD), this.addIfPresent(xD, "request_duration", kD), this.addIfPresent(xD, "waiting_duration", sD), this.addIfPresent(xD, "cache_duration", UD);
            const dD = this.buildInitialContext(DD);
            this.pushMeasurement(xD, dD)
          }), {
            reportAllChanges: null === (DD = this.webVitalConfig) || void 0 === DD ? void 0 : DD.reportAllChanges
          })
        }
        buildInitialValues(DD) {
          return {
            [DD.name.toLowerCase()]: DD.value,
            delta: DD.delta
          }
        }
        buildInitialContext(DD) {
          var JD;
          const FD = null !== (JD = DJ("com.grafana.faro.lastNavigationId", wD)) && void 0 !== JD ? JD : EF;
          return {
            id: DD.id,
            rating: DD.rating,
            navigation_type: DD.navigationType,
            navigation_entry_id: FD
          }
        }
        pushMeasurement(DD, JD) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: DD
          }, {
            context: JD
          })
        }
        addIfPresent(DD, JD, FD) {
          FD && (DD[JD] = FD)
        }
        addNumberIfDefined(DD, JD, FD) {
          void 0 !== FD && (DD[JD] = FD)
        }
      },
      mk = class extends JF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = FF
        }
        initialize() {
          this.logDebug("Initializing"), new ik(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Kk = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Ek() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const JD of DD)
        if ("traceparent" === JD.name) {
          if (!Kk.test(JD.description)) continue;
          const [, DD, FD] = JD.description.split("-");
          if (null != DD && null != FD) return {
            traceId: DD,
            spanId: FD
          };
          break
        }
    }

    function Yk(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: FD,
        monoNow: kD
      } = JD;
      return Math.min(FD, FD - (kD - DD))
    }

    function Mk(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [FD, kD] of Object.entries(JD)) {
        const JD = DD[FD];
        return null != JD && (bD(kD) ? kD.includes(JD) : JD === kD)
      }
      return !0
    }

    function Nk(DD) {
      const {
        connectEnd: JD,
        connectStart: FD,
        decodedBodySize: kD,
        domainLookupEnd: sD,
        domainLookupStart: UD,
        duration: xD,
        encodedBodySize: dD,
        fetchStart: uD,
        initiatorType: pD,
        name: zD,
        nextHopProtocol: jD,
        redirectEnd: tD,
        redirectStart: eD,
        renderBlockingStatus: yD,
        requestStart: hD,
        responseEnd: rD,
        responseStart: GD,
        responseStatus: BD,
        secureConnectionStart: LD,
        transferSize: SD,
        workerStart: fD
      } = DD;
      return {
        name: zD,
        httpHost: Rk(zD),
        duration: Hk(xD),
        tcpHandshakeTime: Hk(JD - FD),
        dnsLookupTime: Hk(sD - UD),
        tlsNegotiationTime: Hk(JD - LD),
        responseStatus: Hk(BD),
        redirectTime: Hk(tD - eD),
        requestTime: Hk(GD - hD),
        responseTime: Hk(rD - GD),
        fetchTime: Hk(rD - uD),
        serviceWorkerTime: Hk(fD > 0 ? uD - fD : 0),
        decodedBodySize: Hk(kD),
        encodedBodySize: Hk(dD),
        cacheHitStatus: function() {
          let DD = "fullLoad";
          0 === SD ? kD > 0 && (DD = "cache") : null != BD ? 304 === BD && (DD = "conditionalFetch") : dD > 0 && SD < dD && (DD = "conditionalFetch");
          return DD
        }(),
        renderBlockingStatus: Hk(yD),
        protocol: jD,
        initiatorType: pD,
        visibilityState: document.visibilityState,
        ttfb: Hk(GD - hD),
        transferSize: Hk(SD)
      }
    }

    function ak(DD) {
      const {
        activationStart: JD,
        domComplete: FD,
        domContentLoadedEventEnd: kD,
        domContentLoadedEventStart: sD,
        domInteractive: UD,
        fetchStart: xD,
        loadEventEnd: dD,
        loadEventStart: uD,
        responseStart: pD,
        type: zD
      } = DD, jD = function() {
        var DD;
        return null != (null === (DD = performance.timing) || void 0 === DD ? void 0 : DD.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return zJ(zJ({}, Nk(DD)), {}, {
        pageLoadTime: Hk(FD - xD),
        documentParsingTime: Hk(jD ? UD - jD : null),
        domProcessingTime: Hk(FD - UD),
        domContentLoadHandlerTime: Hk(kD - sD),
        onLoadTime: Hk(dD - uD),
        ttfb: Hk(Math.max(pD - (null !== JD && void 0 !== JD ? JD : 0), 0)),
        type: zD
      })
    }

    function Rk(DD) {
      try {
        return new URL(DD).host || EF
      } catch (JD) {
        return EF
      }
    }

    function Hk(DD) {
      return null == DD ? EF : "number" === typeof DD ? Math.round(DD > 0 ? DD : 0).toString() : DD.toString()
    }
    const gk = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function vk(DD, JD, FD, kD, sD, UD, xD) {
      try {
        var dD = DD[UD](xD),
          uD = dD.value
      } catch (DD) {
        return void FD(DD)
      }
      dD.done ? JD(uD) : Promise.resolve(uD).then(kD, sD)
    }

    function Pk(DD) {
      return function() {
        var JD = this,
          FD = arguments;
        return new Promise((function(kD, sD) {
          var UD = DD.apply(JD, FD);

          function xD(DD) {
            vk(UD, kD, sD, xD, dD, "next", DD)
          }

          function dD(DD) {
            vk(UD, kD, sD, xD, dD, "throw", DD)
          }
          xD(void 0)
        }))
      }
    }
    const lk = new BF;
    var Ok = class extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = FF
      }
      initialize() {
        var DD = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let JD = !1;
        const FD = () => {
          ! function(DD) {
            if ("complete" === document.readyState) DD();
            else {
              const JD = () => {
                "complete" === document.readyState && (DD(), document.removeEventListener("readystatechange", JD))
              };
              document.addEventListener("readystatechange", JD)
            }
          }(Pk((function*() {
            if (JD) return;
            const FD = DD.api.pushEvent,
              {
                faroNavigationId: kD
              } = yield function(DD) {
                let JD;
                const FD = new Promise((DD => {
                  JD = DD
                }));
                return new PerformanceObserver((FD => {
                  var kD;
                  const [sD] = FD.getEntries();
                  if (null == sD || QD(sD.name)) return;
                  const UD = sD.toJSON();
                  let xD = Ek(null === UD || void 0 === UD ? void 0 : UD.serverTiming);
                  const dD = null !== (kD = DJ("com.grafana.faro.lastNavigationId", wD)) && void 0 !== kD ? kD : EF,
                    uD = zJ(zJ({}, ak(UD)), {}, {
                      faroNavigationId: GJ(),
                      faroPreviousNavigationId: dD
                    });
                  JJ("com.grafana.faro.lastNavigationId", uD.faroNavigationId, wD), DD("faro.performance.navigation", uD, void 0, {
                    spanContext: xD,
                    timestampOverwriteMs: Yk(UD.startTime)
                  }), JD(uD)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), FD
              }(FD);
            JD || null == kD || function(DD, JD, FD, kD) {
              const sD = kD.trackResources;
              new PerformanceObserver((kD => {
                const UD = kD.getEntries(),
                  xD = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const dD of UD) {
                  if (QD(dD.name)) continue;
                  null === FD || void 0 === FD || FD.notify({
                    type: "resource"
                  });
                  const kD = dD.toJSON();
                  let UD = Ek(null === kD || void 0 === kD ? void 0 : kD.serverTiming);
                  (null == sD && Mk(kD, gk) || sD) && JD("faro.performance.resource", zJ(zJ({}, Nk(kD)), {}, {
                    faroNavigationId: DD,
                    faroResourceId: GJ()
                  }), void 0, {
                    spanContext: UD,
                    timestampOverwriteMs: Yk(kD.startTime, xD)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(kD, FD, lk, DD.config)
          })))
        };
        this.cancelInitialization = () => {
          JD = !0, document.removeEventListener("prerenderingchange", FD)
        }, document.prerendering ? document.addEventListener("prerenderingchange", FD, {
          once: !0
        }) : FD()
      }
      destroy() {
        var DD;
        null === (DD = this.cancelInitialization) || void 0 === DD || DD.call(this), this.cancelInitialization = void 0
      }
    };
    const Qk = "data-faro-user-action-name",
      Xk = Qk.replace(/-name$/, "-timeout"),
      wk = 1e3;

    function Wk(DD) {
      return `data-${(DD.startsWith("data-")?DD.slice(5):DD).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Ak(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gJ;
      if (void 0 === DD) return JD;
      let kD = NaN;
      try {
        kD = "string" === typeof DD && "" === DD.trim() ? NaN : Number(DD)
      } catch (sD) {}
      return !Number.isFinite(kD) || kD <= 0 ? (FD(`initialActivityTimeout must be a finite number greater than zero; using ${JD} ms`), JD) : kD > 1e3 ? (FD(`initialActivityTimeout cannot exceed ${wk} ms; clamping to the maximum`), wk) : kD
    }

    function Ds(DD, JD, FD) {
      return void 0 !== DD && window.clearTimeout(DD), window.setTimeout((() => {
        JD()
      }), FD)
    }

    function Fs(DD) {
      return DD.type === GF
    }
    let ks, ss;

    function Us() {
      return ks || (ks = new BF), ss || (ss = new MutationObserver(((DD, JD) => {
        ks.notify({
          type: "dom-mutation"
        })
      })), ss.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), ks
    }
    const xs = "fetch",
      ds = "xhr";
    let us, ps, zs, ts, es = !1;

    function ys() {
      if (us) return us;

      function DD(DD) {
        us.notify({
          type: rF,
          request: DD
        })
      }

      function JD(DD) {
        us.notify({
          type: GF,
          request: DD
        })
      }
      return us = new BF, es || (! function(DD) {
        let {
          onRequestEnd: JD,
          onRequestStart: FD
        } = DD;
        zs || (zs = window.fetch);
        window.fetch = function() {
          var DD, kD;
          const sD = null !== (DD = XD(arguments[0])) && void 0 !== DD ? DD : "",
            UD = QD(sD),
            xD = (null !== (kD = arguments[1]) && void 0 !== kD ? kD : {}).method,
            dD = GJ();
          return UD || FD({
            url: sD,
            method: xD,
            requestId: dD,
            apiType: xs
          }), zs.apply(this, arguments).then((DD => (UD || JD({
            url: sD,
            method: xD,
            requestId: dD,
            apiType: xs
          }), DD))).catch((DD => {
            throw UD || JD({
              url: sD,
              method: xD,
              requestId: dD,
              apiType: xs
            }), DD
          }))
        }
      }({
        onRequestStart: DD,
        onRequestEnd: JD
      }), function(DD) {
        let {
          onRequestStart: JD,
          onRequestEnd: FD
        } = DD;
        ps || (ps = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const DD = arguments[1],
            kD = QD(DD),
            sD = arguments[0],
            UD = GJ();
          this.addEventListener("loadstart", (function() {
            kD || JD({
              url: DD,
              method: sD,
              requestId: UD,
              apiType: ds
            })
          })), this.addEventListener("load", (function() {
            kD || FD({
              url: DD,
              method: sD,
              requestId: UD,
              apiType: ds
            })
          })), this.addEventListener("error", (function() {
            kD || FD({
              url: DD,
              method: sD,
              requestId: UD,
              apiType: ds
            })
          })), this.addEventListener("abort", (function() {
            kD || FD({
              url: DD,
              method: sD,
              requestId: UD,
              apiType: ds
            })
          })), ps.apply(this, arguments)
        }
      }({
        onRequestStart: DD,
        onRequestEnd: JD
      }), es = !0), us
    }
    let hs, rs = !1;
    let Gs = function(DD) {
      return DD[DD.Started = 0] = "Started", DD[DD.Halted = 1] = "Halted", DD[DD.Cancelled = 2] = "Cancelled", DD[DD.Ended = 3] = "Ended", DD
    }({});
    var Bs = class {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = DD, this.logDebug = JD, this.initialActivityTimeout = FD, this.http = ys(), this.dom = Us(), this.perf = (ts || (ts = new BF), rs || (hs = lk.subscribe((DD => {
          "resource" === DD.type && ts.notify({
            type: "resource-entry"
          })
        })), rs = !0), ts), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new BF).merge(this.http, this.dom, this.perf).takeWhile((() => [Gs.Started, Gs.Halted].includes(this.userAction.getState()))).filter((DD => !!(this.userAction.getState() !== Gs.Halted || Fs(DD) && this.runningRequests.has(DD.request.requestId)))).subscribe((DD => {
          (function(DD) {
            return DD.type === rF
          })(DD) && this.runningRequests.set(DD.request.requestId, DD.request), Fs(DD) && this.runningRequests.delete(DD.request.requestId), Fs(DD) ? this.userAction.getState() === Gs.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((DD => [Gs.Ended, Gs.Cancelled].includes(DD))).first().subscribe((() => this.cleanup())), this.startupTid = Ds(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Gs.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Gs.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ds(this.haltTid, (() => {
          this.userAction.getState() === Gs.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var DD, JD;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (DD = this.allMonitorsSub) || void 0 === DD || DD.unsubscribe(), null === (JD = this.stateSub) || void 0 === JD || JD.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(DD) {
        void 0 !== DD && window.clearTimeout(DD)
      }
    };

    function Ls(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gJ;
      var FD;
      const {
        api: kD,
        config: sD,
        internalLogger: UD
      } = DD, xD = Ak(null === (FD = sD.userActionsInstrumentation) || void 0 === FD ? void 0 : FD.initialActivityTimeout, 100, JD);
      return {
        processUserEvent: function(DD) {
          var JD, FD;
          const UD = null !== (JD = null === (FD = sD.userActionsInstrumentation) || void 0 === FD ? void 0 : FD.dataAttributeName) && void 0 !== JD ? JD : Qk,
            xD = DD.target;
          if (!(xD instanceof Element)) return;
          const dD = function(DD, JD) {
              let FD = DD;
              for (; FD;) {
                if (FD.hasAttribute(JD)) return FD;
                FD = FD.parentElement
              }
              return null
            }(xD, Wk(UD)),
            uD = function(DD, JD) {
              if (!DD) return;
              const FD = function(DD) {
                  return Wk(DD).slice(5).replace(/-(.)/g, ((DD, JD) => JD.toUpperCase()))
                }(JD),
                kD = DD.dataset;
              for (const sD in kD)
                if (sD === FD) return kD[sD]
            }(dD, UD);
          if (!dD || !uD) return;
          const pD = function(DD, JD) {
            const FD = DD.getAttribute(function(DD) {
              const JD = Wk(DD);
              return JD.endsWith("-name") ? `${JD.slice(0,-5)}-timeout` : `${JD}-timeout`
            }(JD));
            return null === FD ? void 0 : Number(FD)
          }(dD, UD);
          kD.startUserAction(uD, {}, {
            triggerName: DD.type,
            initialActivityTimeout: pD
          })
        },
        processUserActionStarted: function(DD, FD) {
          const kD = DD,
            sD = Ak(FD, xD, JD);
          new Bs(kD, UD.debug, sD).attach()
        }
      }
    }
    const Ss = "user_action_start",
      fs = {
        Normal: "normal",
        Critical: "critical"
      };
    var ns = class {
        constructor() {
          this.buffer = []
        }
        addItem(DD) {
          this.buffer.push(DD)
        }
        flushBuffer(DD) {
          if (VD(DD))
            for (const JD of this.buffer) DD(JD);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      qs = class extends BF {
        constructor(DD) {
          let {
            name: JD,
            parentId: FD,
            trigger: kD,
            transports: sD,
            attributes: UD,
            trackUserActionsExcludeItem: xD,
            importance: dD = fs.Normal,
            pushEvent: uD
          } = DD;
          super(), this.name = JD, this.attributes = UD, this.id = GJ(), this.trigger = kD, this.parentId = null !== FD && void 0 !== FD ? FD : this.id, this.trackUserActionsExcludeItem = xD, this.importance = dD, this._pushEvent = uD, this._itemBuffer = new ns, this._transports = sD, this._state = 0, this._start()
        }
        addItem(DD) {
          return 0 === this._state && (this._itemBuffer.addItem(DD), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = tJ(), this._startTimeMono = eJ())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((DD => {
            this._transports.execute(DD)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const DD = tJ(),
            JD = eJ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((DD => {
            if (function(DD, JD) {
                return (null === JD || void 0 === JD ? void 0 : JD(DD)) || "measurement" === DD.type && "web-vitals" === DD.payload.type
              }(DD, this.trackUserActionsExcludeItem)) return void this._transports.execute(DD);
            const JD = WJ(WJ({}, DD), {}, {
              payload: WJ(WJ({}, DD.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(JD)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", WJ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: DD.toString(),
            userActionDuration: JD.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, YJ(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: DD => (DD.action = {
              id: this.id,
              name: this.name
            }, DD)
          })
        }
        getState() {
          return this._state
        }
      };
    const Is = new BF;

    function cs(DD, JD) {
      return !!DD && (0 === (null === DD || void 0 === DD ? void 0 : DD.getState()) && (DD.addItem(JD), !0))
    }
    var Cs = class extends JF {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = FF
        }
        initialize() {
          const {
            processUserEvent: DD,
            processUserActionStarted: JD
          } = Ls(hD, (DD => this.logWarn(DD)));
          this._processUserEvent = DD, this._processKeydown = JD => {
            [" ", "Enter"].includes(JD.key) && DD(JD)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Is.subscribe((DD => {
            let {
              type: FD,
              userAction: kD,
              initialActivityTimeout: sD
            } = DD;
            "user_action_start" === FD && JD(kD, sD)
          }))
        }
        destroy() {
          var DD;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (DD = this._userActionSub) || void 0 === DD || DD.unsubscribe()
        }
      },
      Zs = class extends JF {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = FF, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(DD) {
          const JD = {
            blockedURI: DD.blockedURI,
            columnNumber: DD.columnNumber,
            disposition: DD.disposition,
            documentURI: DD.documentURI,
            effectiveDirective: DD.effectiveDirective,
            lineNumber: DD.lineNumber,
            originalPolicy: DD.originalPolicy,
            referrer: DD.referrer,
            sample: DD.sample,
            sourceFile: DD.sourceFile,
            statusCode: DD.statusCode,
            violatedDirective: DD.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", YJ(JD))
        }
      };
    var Vs = class extends BF {
      constructor(DD, JD) {
        var FD, kD, sD, UD;
        super(), this._tracking = !1, this.eventsObservable = DD, this._options = {
          inactivityMs: null !== (FD = null === JD || void 0 === JD ? void 0 : JD.inactivityMs) && void 0 !== FD ? FD : 100,
          drainTimeoutMs: null !== (kD = null === JD || void 0 === JD ? void 0 : JD.drainTimeoutMs) && void 0 !== kD ? kD : 1e4,
          isOperationStart: null !== (sD = null === JD || void 0 === JD ? void 0 : JD.isOperationStart) && void 0 !== sD ? sD : () => {},
          isOperationEnd: null !== (UD = null === JD || void 0 === JD ? void 0 : JD.isOperationEnd) && void 0 !== UD ? UD : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((DD => {
          var JD;
          this._lastEventTime = eJ(), null === (JD = this._currentEvents) || void 0 === JD || JD.push(DD);
          const FD = this._options.isOperationStart(DD);
          var kD;
          FD && (null === (kD = this._activeOperations) || void 0 === kD || kD.set(FD, !0));
          const sD = this._options.isOperationEnd(DD);
          var UD;
          sD && (null === (UD = this._activeOperations) || void 0 === UD || UD.delete(sD));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = eJ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let DD;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), DD = this.hasActiveOperations() ? eJ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: DD
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = bs(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = bs(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(DD) {
        DD && clearTimeout(DD)
      }
    };

    function bs(DD, JD, FD) {
      return DD && clearTimeout(DD), DD = setTimeout((() => {
        JD()
      }), FD)
    }
    let Ts;
    const is = new Set,
      ms = new Map;
    let Ks, Es, Ys, Ms, Ns, as, Rs, Hs, os = !1;
    var gs = class extends JF {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = FF
      }
      initialize() {
        const DD = ys(),
          JD = Us(),
          FD = function() {
            function DD(DD, JD) {
              const FD = null !== JD && void 0 !== JD ? JD : location.href;
              FD !== Es && (Ks.notify({
                type: "url-change",
                from: Es,
                to: FD,
                trigger: DD
              }), Es = FD)
            }
            if (Ks || (Ks = new BF, Es = location.href), !os)
              if ("navigation" in window && "NavigateEvent" in window) {
                Rs = JD => {
                  try {
                    const FD = null === JD || void 0 === JD ? void 0 : JD.destination;
                    (null === FD || void 0 === FD ? void 0 : FD.sameDocument) && "string" === typeof FD.url && DD("navigate", FD.url)
                  } catch (FD) {}
                }, window.navigation.addEventListener("navigate", Rs);
                const JD = window.NavigateEvent;
                JD && JD.prototype && "function" === typeof JD.prototype.intercept && (Hs || (Hs = JD.prototype.intercept), JD.prototype.intercept = function(JD) {
                  try {
                    const JD = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      FD = null === this || void 0 === this ? void 0 : this.destination;
                    JD && FD && !1 === FD.sameDocument && "string" === typeof FD.url && DD("navigate-intercept", FD.url)
                  } catch (FD) {}
                  return Hs.call(this, JD)
                }), os = !0
              } else Ys || (Ys = window.history.pushState), window.history.pushState = function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                const sD = Ys.apply(window.history, FD);
                return DD("pushState"), sD
              }, Ms || (Ms = window.history.replaceState), window.history.replaceState = function() {
                for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
                const sD = Ms.apply(window.history, FD);
                return DD("replaceState"), sD
              }, Ns = () => DD("popstate"), as = () => DD("hashchange"), window.addEventListener("popstate", Ns), window.addEventListener("hashchange", as), os = !0;
            return Ks
          }(),
          kD = (sD = ["pointerdown", "keydown"], Ts || (Ts = new BF), sD.forEach((DD => {
            if (!is.has(DD)) {
              const JD = () => {
                Ts.notify({
                  type: "interaction",
                  name: DD
                })
              };
              window.addEventListener(DD, JD), is.add(DD), ms.set(DD, JD)
            }
          })), Ts);
        var sD;
        const UD = new Vs((new BF).merge(DD, JD, FD), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: DD => function(DD) {
            return DD.type === rF
          }(DD) ? DD.request.requestId : void 0,
          isOperationEnd: DD => function(DD) {
            return DD.type === GF
          }(DD) ? DD.request.requestId : void 0
        });
        UD.filter((DD => "tracking-ended" === DD.message)).subscribe((DD => {
          var JD, FD;
          if ((null === (JD = DD.events) || void 0 === JD ? void 0 : JD.some((DD => "url-change" === DD.type))) && (null === (FD = DD.events) || void 0 === FD ? void 0 : FD.some((DD => "dom-mutation" === DD.type)))) {
            var kD;
            const JD = null === (kD = DD.events) || void 0 === kD ? void 0 : kD.find((DD => "url-change" === DD.type));
            hD.api.pushEvent("faro.navigation", {
              fromUrl: null === JD || void 0 === JD ? void 0 : JD.from,
              toUrl: null === JD || void 0 === JD ? void 0 : JD.to,
              sameDocument: String(!0),
              duration: DD.duration
            })
          }
        })), kD.subscribe((() => {
          UD.startTracking()
        }))
      }
    };

    function vs() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const JD = [new Cs, new KF, new mk, new kF, new YF, new gs];
      return !1 !== DD.enablePerformanceInstrumentation && JD.unshift(new Ok), !1 !== DD.enableContentSecurityPolicyInstrumentation && JD.push(new Zs), !1 !== DD.captureConsole && JD.push(new iF), JD
    }
    var Ps = FD(9595);
    let ls, Os;

    function Qs() {
      const DD = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ls === DD && Os || (Os = new Ps.UAParser(DD).getResult(), ls = DD), Os
    }
    const Xs = () => {
        const {
          browser: DD,
          os: JD,
          ua: FD
        } = Qs(), {
          name: kD,
          version: sD
        } = DD, {
          name: UD,
          version: xD
        } = JD, dD = navigator.language, uD = FD.includes("Mobi"), pD = function() {
          if (!kD || !sD) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== kD && void 0 !== kD ? kD : EF,
            version: null !== sD && void 0 !== sD ? sD : EF,
            os: `${null!==UD&&void 0!==UD?UD:EF} ${null!==xD&&void 0!==xD?xD:EF}`,
            userAgent: null !== FD && void 0 !== FD ? FD : EF,
            language: null !== dD && void 0 !== dD ? dD : EF,
            mobile: uD,
            brands: null !== pD && void 0 !== pD ? pD : EF,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ws = () => {
        const {
          name: DD,
          version: JD
        } = Qs().os;
        if (!DD && !JD) return {};
        const FD = {};
        return DD && (FD.name = DD), JD && (FD.version = JD), {
          os: FD
        }
      };

    function Ws(DD) {
      var JD, FD, kD;
      return {
        id: null !== (JD = null === (FD = hD.config) || void 0 === FD || null === (FD = FD.sessionTracking) || void 0 === FD || null === (kD = FD.generateSessionId) || void 0 === kD ? void 0 : kD.call(FD)) && void 0 !== JD ? JD : GJ(),
        attributes: DD
      }
    }
    const As = () => ({
      sdk: {
        name: "faro-web",
        version: FF
      }
    });
    var DU = class extends DF {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let JU = function(DD) {
      return DD.EXCEPTION = "exception", DD.LOG = "log", DD.MEASUREMENT = "measurement", DD.TRACE = "trace", DD.EVENT = "event", DD
    }({});
    const FU = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function kU(DD, JD) {
      var FD, kD;
      if (void 0 === JD) return DD;
      if (void 0 === DD) return {
        resourceSpans: JD
      };
      const sD = null === (FD = DD.resourceSpans) || void 0 === FD ? void 0 : FD[0];
      if (void 0 === sD) return DD;
      const UD = (null === sD || void 0 === sD ? void 0 : sD.scopeSpans) || [],
        xD = (null === JD || void 0 === JD || null === (kD = JD[0]) || void 0 === kD ? void 0 : kD.scopeSpans) || [];
      return WJ(WJ({}, DD), {}, {
        resourceSpans: [WJ(WJ({}, sD), {}, {
          scopeSpans: [...UD, ...xD]
        })]
      })
    }

    function sU(DD) {
      let JD = {
        meta: {}
      };
      return void 0 !== DD[0] && (JD.meta = DD[0].meta), DD.forEach((DD => {
        switch (DD.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const FD = FU[DD.type],
              kD = JD[FD];
            JD = WJ(WJ({}, JD), {}, {
              [FD]: void 0 === kD ? [DD.payload] : [...kD, DD.payload]
            });
            break
          }
          case "trace":
            JD = WJ(WJ({}, JD), {}, {
              traces: kU(JD.traces, DD.payload.resourceSpans)
            })
        }
      })), JD
    }
    var UU = class extends DU {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = DD, this.name = "@grafana/faro-web-sdk:transport-console", this.version = FF
      }
      send(DD) {
        var JD;
        return this.unpatchedConsole[null !== (JD = this.options.level) && void 0 !== JD ? JD : LF.DEBUG]("New event", sU([DD]))
      }
    };
    const xU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      dU = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      uU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      pU = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      zU = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      jU = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function tU(DD) {
      let {
        weekday: JD,
        day: FD,
        month: kD,
        year: sD,
        hour: UD,
        minute: xD,
        second: dD
      } = DD;
      if (sD < 1900 || FD < 1 || UD > 23 || xD > 59 || dD > 60) return;
      const uD = 60 === dD,
        pD = new Date(0);
      return pD.setUTCFullYear(sD, kD, FD), pD.setUTCHours(UD, xD, uD ? 59 : dD, 0), pD.getUTCDay() === JD && pD.getUTCDate() === FD && pD.getUTCMonth() === kD && pD.getUTCFullYear() === sD && pD.getUTCHours() === UD && pD.getUTCMinutes() === xD && pD.getUTCSeconds() === (uD ? 59 : dD) ? pD.getTime() + (uD ? 1e3 : 0) : void 0
    }
    var eU = class {
      constructor(DD) {
        this.options = DD, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var DD = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const JD = this.sequence++;
        let FD = !1;
        return {
          deliver: function() {
            var FD = Pk((function*(FD) {
              const kD = DD.options.getNow();
              let sD, UD = 0;
              for (;;) {
                var xD, dD, uD;
                const pD = DD.options.retry.maxAttempts - UD,
                  zD = yield DD.runAttempt((() => FD(pD, DD.unloading)), UD > 0);
                if (UD += zD.attemptsMade, "success" === zD.kind) return {
                  kind: "success",
                  attempts: UD,
                  elapsedTimeMs: DD.options.getNow() - kD
                };
                if (sD = zD.failure, "terminal" === zD.kind || DD.unloading) return {
                  kind: "terminal",
                  attempts: UD,
                  elapsedTimeMs: DD.options.getNow() - kD,
                  failure: sD
                };
                if (UD >= DD.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: UD,
                  elapsedTimeMs: DD.options.getNow() - kD,
                  failure: sD,
                  reason: "retries-exhausted"
                };
                if (null != zD.retryAfterMs && zD.retryAfterMs > DD.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: UD,
                  elapsedTimeMs: DD.options.getNow() - kD,
                  failure: sD,
                  reason: "retry-after-too-long"
                };
                const jD = Math.min(null !== (xD = zD.retryAfterMs) && void 0 !== xD ? xD : DD.options.retry.initialBackoffMs * Math.pow(DD.options.retry.backoffMultiplier, UD - 1), DD.options.retry.maxBackoffMs);
                if (null === (dD = (uD = DD.options).onRetry) || void 0 === dD || dD.call(uD, jD, UD + 1), yield DD.waitForTurn(JD, jD)) {
                  const JD = DD.options.retry.maxAttempts - UD,
                    sD = yield DD.runAttempt((() => FD(JD, !0)));
                  return UD += sD.attemptsMade, {
                    kind: "success" === sD.kind ? "success" : "terminal",
                    attempts: UD,
                    elapsedTimeMs: DD.options.getNow() - kD,
                    failure: "success" === sD.kind ? void 0 : sD.failure
                  }
                }
              }
            }));
            return function(DD) {
              return FD.apply(this, arguments)
            }
          }(),
          release: () => {
            FD || (FD = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const DD = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const JD of DD) JD.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((FD, kD) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const JD = () => {
                this.inProgress--, this.runNextAttempt()
              };
              DD().then((DD => {
                JD(), FD(DD)
              }), (DD => {
                JD(), kD(DD)
              }))
            },
            isRedelivery: JD
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const DD = this.options.getNow(),
            JD = this.attemptQueue.findIndex((JD => {
              let {
                isRedelivery: FD
              } = JD;
              return this.unloading || !FD || DD >= this.nextSendAt
            }));
          if (JD < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - DD)));
          const [FD] = this.attemptQueue.splice(JD, 1);
          FD.isRedelivery && !this.unloading && (this.nextSendAt = DD + 1), FD.run()
        }
      }
      waitForTurn(DD, JD) {
        const FD = Math.min(JD * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((JD => {
          this.waiting.push({
            sequence: DD,
            readyAt: this.options.getNow() + FD,
            resolve: JD
          }), this.waiting.sort(((DD, JD) => DD.readyAt === JD.readyAt ? DD.sequence - JD.sequence : DD.readyAt - JD.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const DD = this.waiting[0],
          JD = DD.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const JD = this.waiting.indexOf(DD);
          JD >= 0 && this.waiting.splice(JD, 1), DD.resolve(!1), this.scheduleNext()
        }), Math.max(0, JD - this.options.getNow()))
      }
    };

    function yU(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if ({}.hasOwnProperty.call(DD, kD)) {
            if (JD.includes(kD)) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.includes(FD) || {}.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function hU(DD) {
      const {
        size: JD,
        concurrency: FD
      } = DD, kD = [];
      let sD = 0;
      const UD = () => {
        if (sD < FD && kD.length) {
          const {
            producer: DD,
            resolve: JD,
            reject: FD
          } = kD.shift();
          sD++, DD().then((DD => {
            sD--, UD(), JD(DD)
          }), (DD => {
            sD--, UD(), FD(DD)
          }))
        }
      };
      return {
        add: DD => {
          if (kD.length + sD >= JD) throw new Error("Task buffer full");
          return new Promise(((JD, FD) => {
            kD.push({
              producer: DD,
              resolve: JD,
              reject: FD
            }), UD()
          }))
        }
      }
    }
    const rU = ["headers"],
      GU = ["keepalive", "signal"],
      BU = new Set([408, 425, 429, 500, 502, 503, 504]),
      LU = new Set([429, 503]);
    let SU = 0,
      fU = 0;
    var nU = class extends Error {};
    var qU = class extends DU {
      constructor(DD) {
        var JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD;
        super(), this.options = DD, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = FF, this.pendingCustomSends = 0, this.getNow = null !== (JD = DD.getNow) && void 0 !== JD ? JD : Date.now, this.requestTimeoutMs = null !== (FD = DD.requestTimeoutMs) && void 0 !== FD ? FD : 1e4, this.compressionEnabled = null !== (kD = DD.requestCompression) && void 0 !== kD && kD && "undefined" !== typeof CompressionStream, DD.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new eU({
          bufferSize: null !== (sD = DD.bufferSize) && void 0 !== sD ? sD : 30,
          concurrency: null !== (UD = DD.concurrency) && void 0 !== UD ? UD : 5,
          retry: {
            maxAttempts: null !== (xD = null === (dD = DD.retry) || void 0 === dD ? void 0 : dD.maxAttempts) && void 0 !== xD ? xD : 3,
            initialBackoffMs: null !== (uD = null !== (pD = null === (zD = DD.retry) || void 0 === zD ? void 0 : zD.initialBackoffMs) && void 0 !== pD ? pD : DD.defaultRateLimitBackoffMs) && void 0 !== uD ? uD : 1e3,
            maxBackoffMs: null !== (jD = null === (tD = DD.retry) || void 0 === tD ? void 0 : tD.maxBackoffMs) && void 0 !== jD ? jD : 3e4,
            backoffMultiplier: null !== (eD = null === (yD = DD.retry) || void 0 === yD ? void 0 : yD.backoffMultiplier) && void 0 !== eD ? eD : 2
          },
          getNow: this.getNow,
          getRandom: null !== (hD = DD.getRandom) && void 0 !== hD ? hD : Math.random,
          onRetry: (DD, JD) => {
            this.logDebug(`Retrying failed request after ${DD}ms. Attempt ${JD}.`)
          }
        }), this.customPromiseBuffer = hU({
          size: null !== (rD = DD.bufferSize) && void 0 !== rD ? rD : 30,
          concurrency: null !== (GD = DD.concurrency) && void 0 !== GD ? GD : 5
        }), this.defaultPromiseBuffer = {
          add: DD => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(DD);
            const JD = this.deliveryQueue.reserve();
            if (!JD) throw new Error("Task buffer full");
            return this.runBufferedTask(JD, DD)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (DD => {
          DD.persisted && this.deliveryQueue.resume()
        })))
      }
      send(DD) {
        var JD = this;
        return Pk((function*() {
          const FD = JD.promiseBuffer;
          if (FD !== JD.defaultPromiseBuffer || FD.add !== JD.defaultBufferAdd) {
            JD.pendingCustomSends++;
            try {
              yield FD.add((() => JD.deliver(DD)))
            } catch (kD) {
              JD.logError("Permanent delivery failure", {
                error: kD,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              JD.pendingCustomSends--
            }
          } else yield JD.deliver(DD)
        }))()
      }
      runBufferedTask(DD, JD) {
        return Pk((function*() {
          let FD;
          try {
            return yield DD.deliver(Pk((function*() {
              return FD = yield JD(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), FD
          } finally {
            DD.release()
          }
        }))()
      }
      deliver(DD) {
        var JD = this;
        return Pk((function*() {
          const FD = JD.deliveryQueue.reserve();
          if (FD) try {
            const kD = yield JD.prepareRequest(DD), sD = yield FD.deliver(((DD, FD) => JD.performAttempt(kD, DD, FD)));
            "terminal" === sD.kind && JD.logError("retries-exhausted" === sD.reason ? "Delivery retries exhausted" : "Permanent delivery failure", zJ(zJ({}, sD.failure), {}, {
              reason: sD.reason,
              attempts: sD.attempts,
              elapsedTimeMs: sD.elapsedTimeMs
            }))
          } catch (kD) {
            JD.logError("Permanent delivery failure", {
              error: kD,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            FD.release()
          } else JD.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var DD;
        return [this.options.url].concat(null !== (DD = this.config.ignoreUrls) && void 0 !== DD ? DD : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(DD) {
        var JD = this;
        return Pk((function*() {
          var FD, kD;
          const sD = sU(DD),
            UD = null === (FD = sD.meta.session) || void 0 === FD ? void 0 : FD.id,
            xD = JSON.stringify(sD),
            dD = null !== (kD = JD.options.requestOptions) && void 0 !== kD ? kD : {},
            {
              headers: uD = {}
            } = dD,
            pD = yU(dD, rU),
            {
              keepalive: zD,
              signal: jD
            } = pD,
            tD = yU(pD, GU),
            eD = {};
          for (const [DD, JD] of Object.entries(uD)) eD[DD] = "function" === typeof JD ? yield JD(): JD;
          let yD = xD,
            hD = function(DD) {
              return "undefined" === typeof TextEncoder ? DD.length : (new TextEncoder).encode(DD).byteLength
            }(xD);
          const rD = {};
          return JD.compressionEnabled && (yD = yield JD.compress(xD), hD = yD.size, rD["Content-Encoding"] = "gzip"), {
            bodySize: hD,
            sessionId: UD,
            requestInit: zJ({
              method: "POST",
              headers: zJ(zJ(zJ(zJ(zJ({
                "Content-Type": "application/json"
              }, rD), eD), JD.options.apiKey ? {
                "x-api-key": JD.options.apiKey
              } : {}), UD ? {
                "x-faro-session-id": UD
              } : {}), {}, {
                "Idempotency-Key": GJ(20)
              }),
              body: yD
            }, tD)
          }
        }))()
      }
      performAttempt(DD, JD, FD) {
        var kD = this;
        return Pk((function*() {
          var sD;
          const UD = null === (sD = kD.options.requestOptions) || void 0 === sD ? void 0 : sD.signal;
          if (null === UD || void 0 === UD ? void 0 : UD.aborted) return {
            kind: "terminal",
            failure: {
              error: UD.reason
            },
            attemptsMade: 0
          };
          let xD = 0;
          try {
            var dD;
            const sD = yield kD.fetchWithKeepaliveFallback(DD.requestInit, DD.bodySize, !!FD || (null === (dD = kD.options.requestOptions) || void 0 === dD ? void 0 : dD.keepalive), JD, (() => xD++));
            if (kD.handleResponse(sD, DD.sessionId), sD.status >= 200 && sD.status < 300) return {
              kind: "success",
              attemptsMade: xD
            };
            const UD = {
              status: sD.status
            };
            return !BU.has(sD.status) || FD ? {
              kind: "terminal",
              failure: UD,
              attemptsMade: xD
            } : {
              kind: "retry",
              failure: UD,
              attemptsMade: xD,
              retryAfterMs: LU.has(sD.status) ? kD.getRetryAfterDelayMs(sD) : void 0
            }
          } catch (uD) {
            const DD = {
              error: uD
            };
            return (null === UD || void 0 === UD ? void 0 : UD.aborted) || !kD.isFetchNetworkError(uD) || FD ? {
              kind: "terminal",
              failure: DD,
              attemptsMade: xD
            } : {
              kind: "retry",
              failure: DD,
              attemptsMade: xD
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(DD, JD, FD, kD, sD) {
        var UD = this;
        return Pk((function*() {
          const xD = UD.getNow(),
            dD = UD.reserveKeepalive(JD, FD);
          try {
            return yield UD.fetchWithTimeout(zJ(zJ({}, DD), {}, {
              keepalive: dD.keepalive
            }), UD.requestTimeoutMs, sD)
          } catch (pD) {
            var uD;
            if (dD.keepalive && kD > 1 && UD.isFetchNetworkError(pD) && !(pD instanceof nU) && !(null === (uD = UD.options.requestOptions) || void 0 === uD || null === (uD = uD.signal) || void 0 === uD ? void 0 : uD.aborted)) {
              UD.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const JD = UD.requestTimeoutMs - (UD.getNow() - xD);
              return UD.fetchWithTimeout(zJ(zJ({}, DD), {}, {
                keepalive: !1
              }), JD, sD)
            }
            throw pD
          } finally {
            dD.release()
          }
        }))()
      }
      fetchWithTimeout(DD, JD, FD) {
        var kD = this;
        return Pk((function*() {
          var sD;
          const UD = null === (sD = kD.options.requestOptions) || void 0 === sD ? void 0 : sD.signal;
          if (kD.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return FD(), fetch(kD.options.url, zJ(zJ({}, DD), {}, {
            signal: UD
          }));
          if (JD <= 0) throw new nU("Request timed out");
          const xD = new AbortController,
            dD = () => xD.abort(null === UD || void 0 === UD ? void 0 : UD.reason);
          null === UD || void 0 === UD || UD.addEventListener("abort", dD, {
            once: !0
          });
          let uD = !1;
          const pD = setTimeout((() => {
            uD = !0, xD.abort()
          }), JD);
          try {
            return FD(), yield fetch(kD.options.url, zJ(zJ({}, DD), {}, {
              signal: xD.signal
            }))
          } catch (zD) {
            if (uD && !(null === UD || void 0 === UD ? void 0 : UD.aborted)) throw new nU("Request timed out");
            throw zD
          } finally {
            clearTimeout(pD), null === UD || void 0 === UD || UD.removeEventListener("abort", dD)
          }
        }))()
      }
      getRetryAfterDelayMs(DD) {
        const JD = DD.headers.get("Retry-After");
        if (!JD) return;
        if (/^\d+$/.test(JD)) {
          const DD = 1e3 * Number(JD);
          return Number.isFinite(DD) ? DD : Number.POSITIVE_INFINITY
        }
        const FD = this.getNow(),
          kD = function(DD, JD) {
            const FD = xU.exec(DD);
            if (FD) {
              const [, DD, JD, kD, sD, UD, xD, dD] = FD;
              return tU({
                weekday: pU.indexOf(DD),
                day: Number(JD),
                month: jU.indexOf(kD),
                year: Number(sD),
                hour: Number(UD),
                minute: Number(xD),
                second: Number(dD)
              })
            }
            const kD = dU.exec(DD);
            if (kD) {
              const [, DD, FD, xD, dD, uD, pD, zD] = kD, jD = new Date(JD);
              if (Number.isNaN(jD.getTime())) return;
              const tD = jD.getUTCFullYear();
              let eD = 100 * Math.floor(tD / 100) + Number(dD);
              eD < tD && (eD += 100);
              const yD = jU.indexOf(xD),
                hD = {
                  month: yD,
                  day: Number(FD),
                  hour: Number(uD),
                  minute: Number(pD),
                  second: Number(zD),
                  millisecond: 0
                },
                rD = {
                  month: jD.getUTCMonth(),
                  day: jD.getUTCDate(),
                  hour: jD.getUTCHours(),
                  minute: jD.getUTCMinutes(),
                  second: jD.getUTCSeconds(),
                  millisecond: jD.getUTCMilliseconds()
                };
              return (eD > tD + 50 || eD === tD + 50 && (UD = rD, ((sD = hD).month - UD.month || sD.day - UD.day || sD.hour - UD.hour || sD.minute - UD.minute || sD.second - UD.second || sD.millisecond - UD.millisecond) > 0)) && (eD -= 100), tU({
                weekday: zU.indexOf(DD),
                day: Number(FD),
                month: yD,
                year: eD,
                hour: Number(uD),
                minute: Number(pD),
                second: Number(zD)
              })
            }
            var sD, UD;
            const xD = uU.exec(DD);
            if (!xD) return;
            const [, dD, uD, pD, zD, jD, tD, eD, yD] = xD;
            return tU({
              weekday: pU.indexOf(dD),
              day: Number(null !== pD && void 0 !== pD ? pD : zD),
              month: jU.indexOf(uD),
              year: Number(yD),
              hour: Number(jD),
              minute: Number(tD),
              second: Number(eD)
            })
          }(JD, FD);
        return null == kD ? void 0 : Math.max(0, kD - FD)
      }
      reserveKeepalive(DD, JD) {
        if (!1 === JD || DD > 6e4 || SU + DD > 6e4 || fU >= 9) return {
          keepalive: !1,
          release: gJ
        };
        SU += DD, fU++;
        let FD = !1;
        return {
          keepalive: !0,
          release: () => {
            FD || (FD = !0, SU -= DD, fU--)
          }
        }
      }
      handleResponse(DD, JD) {
        202 === DD.status && "invalid" === DD.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), JD), DD.text().catch(gJ)
      }
      isFetchNetworkError(DD) {
        return DD instanceof TypeError || DD instanceof nU || DD instanceof DOMException && "AbortError" === DD.name
      }
      compress(DD) {
        return Pk((function*() {
          const JD = [],
            FD = new ReadableStream({
              start(JD) {
                JD.enqueue((new TextEncoder).encode(DD)), JD.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: DD,
              value: kD
            } = yield FD.read();
            if (DD) return new Blob(JD);
            JD.push(kD)
          }
        }))()
      }
      extendFaroSession(DD, JD, FD) {
        var kD, sD;
        const UD = DD.sessionTracking;
        if (!(null === UD || void 0 === UD ? void 0 : UD.enabled)) return void JD("Session expired.");
        const {
          fetchUserSession: xD,
          storeUserSession: dD
        } = oJ(UD), uD = null === (kD = this.metas.value.session) || void 0 === kD ? void 0 : kD.id, pD = null === (sD = xD()) || void 0 === sD ? void 0 : sD.sessionId;
        FD && FD === uD && FD === pD ? (bJ({
          fetchUserSession: xD,
          storeUserSession: dD
        })({
          forceSessionExtend: !0
        }), JD("Session expired; created new session.")) : JD("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const IU = () => {
      const DD = window.k6;
      return {
        k6: zJ({
          isK6Browser: !0
        }, (null === DD || void 0 === DD ? void 0 : DD.testRunId) && {
          testRunId: null === DD || void 0 === DD ? void 0 : DD.testRunId
        })
      }
    };
    let cU, CU;

    function ZU() {
      let {
        generatePageId: DD,
        initialPageMeta: JD
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const FD = location.href;
        return VD(DD) && cU !== FD && (cU = FD, CU = DD(location)), {
          page: zJ(zJ({
            url: FD
          }, CU ? {
            id: CU
          } : {}), JD)
        }
      }
    }

    function VU() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AJ,
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FD = PJ;
      return JD > 0 && (FD.error = JD >= 1 ? function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        DD.error(`${FD.prefix}\n`, ...kD)
      } : gJ, FD.warn = JD >= 2 ? function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        DD.warn(`${FD.prefix}\n`, ...kD)
      } : gJ, FD.info = JD >= 3 ? function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        DD.info(`${FD.prefix}\n`, ...kD)
      } : gJ, FD.debug = JD >= 4 ? function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        DD.debug(`${FD.prefix}\n`, ...kD)
      } : gJ), FD
    }
    const bU = "faro",
      TU = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      iU = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function mU(DD) {
      var JD, FD, sD, UD, xD, dD;
      const uD = [],
        zD = VU(DD.unpatchedConsole, DD.internalLoggerLevel);
      DD.transports ? ((DD.url || DD.apiKey) && zD.error('if "transports" is defined, "url" and "apiKey" should not be defined'), uD.push(...DD.transports)) : DD.url ? uD.push(new qU({
        url: DD.url,
        apiKey: DD.apiKey,
        requestCompression: DD.requestCompression
      })) : zD.error('either "url" or "transports" must be defined');
      const {
        dedupe: jD = !0,
        eventDomain: tD = kD,
        globalObjectKey: eD = bU,
        instrumentations: yD = vs(),
        internalLoggerLevel: hD = lJ,
        isolate: rD = !1,
        logArgsSerializer: GD = TF,
        metas: BD = EU(DD),
        paused: LD = !1,
        preventGlobalExposure: SD = !1,
        unpatchedConsole: fD = AJ,
        url: nD,
        experimental: qD
      } = DD, ID = yU(DD, iU), cD = null !== (JD = null === qD || void 0 === qD ? void 0 : qD.trackNavigation) && void 0 !== JD && JD, CD = {
        dataAttributeName: Wk(null !== (FD = null === (sD = DD.userActionsInstrumentation) || void 0 === sD ? void 0 : sD.dataAttributeName) && void 0 !== FD ? FD : Qk),
        excludeItem: null === (UD = DD.userActionsInstrumentation) || void 0 === UD ? void 0 : UD.excludeItem,
        initialActivityTimeout: Ak(null === (xD = DD.userActionsInstrumentation) || void 0 === xD ? void 0 : xD.initialActivityTimeout, 100, (DD => zD.warn(DD)))
      };
      return zJ(zJ({}, ID), {}, {
        batching: zJ(zJ({}, TU), DD.batching),
        dedupe: jD,
        globalObjectKey: eD,
        instrumentations: KU(yD, DD),
        internalLoggerLevel: hD,
        isolate: rD,
        logArgsSerializer: GD,
        metas: BD,
        parseStacktrace: hF,
        paused: LD,
        preventGlobalExposure: SD,
        transports: uD,
        unpatchedConsole: fD,
        eventDomain: tD,
        ignoreUrls: [...null !== (dD = DD.ignoreUrls) && void 0 !== dD ? dD : [], ...nD ? [nD] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: zJ(zJ(zJ({}, pD), DD.sessionTracking), YU({
          trackGeolocation: DD.trackGeolocation,
          sessionTracking: DD.sessionTracking
        })),
        userActionsInstrumentation: CD,
        experimental: {
          trackNavigation: cD
        }
      })
    }

    function KU(DD, JD) {
      let {
        experimental: FD
      } = JD;
      var kD;
      const sD = null !== (kD = null === FD || void 0 === FD ? void 0 : FD.trackNavigation) && void 0 !== kD && kD;
      return DD.filter((DD => !("@grafana/faro-web-sdk:instrumentation-navigation" === DD.name && !sD)))
    }

    function EU(DD) {
      var JD, FD, kD;
      const {
        page: sD,
        generatePageId: UD
      } = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.pageTracking) && void 0 !== JD ? JD : {}, xD = [Xs, ws, ZU({
        generatePageId: UD,
        initialPageMeta: sD
      }), ...null !== (FD = DD.metas) && void 0 !== FD ? FD : [], As];
      return ZD(null === (kD = window) || void 0 === kD ? void 0 : kD.k6) ? [...xD, IU] : xD
    }

    function YU(DD) {
      let {
        trackGeolocation: JD,
        sessionTracking: FD
      } = DD;
      var kD;
      const sD = {};
      return cD(JD) && (sD.geoLocationTrackingEnabled = JD), lD(sD) ? {} : {
        session: zJ(zJ({}, null !== (kD = null === FD || void 0 === FD ? void 0 : FD.session) && void 0 !== kD ? kD : {}), {}, {
          overrides: sD
        })
      }
    }
    const MU = new WeakSet;

    function NU(DD) {
      return MU.add(DD), DD
    }

    function aU(DD, JD) {
      if (DD.capture) return NU(DD.capture(JD));
      const FD = NU(DD.value);
      return null === JD || void 0 === JD || JD(), FD
    }

    function RU(DD) {
      const JD = `__faroBundleId_${DD}`,
        FD = null === zD || void 0 === zD ? void 0 : zD[JD];
      if ("string" === typeof FD && "" !== FD) return FD;
      const kD = "undefined" !== typeof window ? window[JD] : void 0;
      return "string" === typeof kD && "" !== kD ? kD : void 0
    }

    function HU(DD) {
      var JD, FD;
      const kD = DD.config.app.name,
        sD = kD ? function(DD) {
          return null === zD || void 0 === zD ? void 0 : zD[`__faroGitHash_${DD}`]
        }(kD) : void 0,
        UD = {
          sdk: {
            version: FF,
            name: "faro"
          },
          app: WJ({
            bundleId: kD && RU(kD)
          }, void 0 !== sD ? {
            gitHash: sD
          } : {})
        },
        xD = null === (JD = DD.config.sessionTracking) || void 0 === JD ? void 0 : JD.session;
      xD && DD.api.setSession(xD), DD.config.app && (UD.app = WJ(WJ({}, DD.config.app), UD.app)), DD.config.user && (UD.user = DD.config.user), DD.config.view && (UD.view = DD.config.view), DD.metas.add(UD, ...null !== (FD = DD.config.metas) && void 0 !== FD ? FD : [])
    }
    var oU = class {
      constructor(DD, JD) {
        var FD, kD;
        this.signalBuffer = [], this.itemLimit = null !== (FD = null === JD || void 0 === JD ? void 0 : JD.itemLimit) && void 0 !== FD ? FD : 50, this.sendTimeout = null !== (kD = null === JD || void 0 === JD ? void 0 : JD.sendTimeout) && void 0 !== kD ? kD : 250, this.paused = (null === JD || void 0 === JD ? void 0 : JD.paused) || !1, this.sendFn = DD, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(DD) {
        this.paused || (this.signalBuffer.push(DD), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(DD) {
        const JD = new Map;
        return DD.forEach((DD => {
          const FD = JSON.stringify(DD.meta);
          let kD = JD.get(FD);
          kD = void 0 === kD ? [DD] : [...kD, DD], JD.set(FD, kD)
        })), Array.from(JD.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const DD = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(DD).forEach(this.sendFn)
        } catch (JD) {
          throw this.signalBuffer = [...DD, ...this.signalBuffer], this.trimBufferToLimit(), JD
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function gU(DD, JD, FD, kD) {
      var sD;
      JD.debug("Initializing transports");
      const UD = [];
      let xD = [];
      const dD = DD => {
        let JD = DD;
        for (const kD of xD) {
          const DD = JD.map(kD).filter(Boolean);
          if (0 === DD.length) return [];
          JD = vU(DD, FD)
        }
        return JD
      };
      let uD;
      (null === (sD = FD.batching) || void 0 === sD ? void 0 : sD.enabled) && (uD = new oU((DD => {
        const FD = dD(DD);
        if (0 !== FD.length)
          for (const kD of UD) JD.debug(`Transporting item using ${kD.name}\n`, FD), kD.isBatched() && kD.send(FD)
      }), {
        sendTimeout: FD.batching.sendTimeout,
        itemLimit: FD.batching.itemLimit,
        paused: FD.paused
      }));
      return {
        add: function() {
          JD.debug("Adding transports");
          for (var sD = arguments.length, xD = new Array(sD), dD = 0; dD < sD; dD++) xD[dD] = arguments[dD];
          xD.forEach((sD => {
            JD.debug(`Adding "${sD.name}" transport`), UD.some((DD => DD === sD)) ? JD.warn(`Transport ${sD.name} is already added`) : (sD.unpatchedConsole = DD, sD.internalLogger = JD, sD.config = FD, sD.metas = kD, UD.push(sD))
          }))
        },
        addBeforeSendHooks: function() {
          JD.debug("Adding beforeSendHooks\n", xD);
          for (var DD = arguments.length, FD = new Array(DD), kD = 0; kD < DD; kD++) FD[kD] = arguments[kD];
          FD.forEach((DD => {
            DD && xD.push(DD)
          }))
        },
        getBeforeSendHooks: () => [...xD],
        execute: DD => {
          var sD;
          if (!FD.paused && RJ(kD).shouldCapture()) {
            if (jD = DD.meta, !MU.has(jD)) {
              var xD, pD, zD;
              const JD = null === (xD = kD.value.session) || void 0 === xD ? void 0 : xD.id,
                sD = aU(kD);
              if (FD.paused) return;
              const UD = WJ({}, DD.meta);
              (null === (pD = UD.session) || void 0 === pD ? void 0 : pD.id) === JD && (null === (zD = sD.session) || void 0 === zD ? void 0 : zD.id) !== JD && (void 0 === sD.session ? delete UD.session : UD.session = sD.session), DD = WJ(WJ({}, DD), {}, {
                meta: NU(UD)
              })
            }
            var jD;
            (null === (sD = FD.batching) || void 0 === sD ? void 0 : sD.enabled) && (null === uD || void 0 === uD || uD.addItem(DD)), (DD => {
              var kD;
              if ((null === (kD = FD.batching) || void 0 === kD ? void 0 : kD.enabled) && UD.every((DD => DD.isBatched()))) return;
              const [sD] = dD([DD]);
              if (void 0 !== sD)
                for (const dD of UD) {
                  var xD;
                  JD.debug(`Transporting item using ${dD.name}\n`, sD), dD.isBatched() ? (null === (xD = FD.batching) || void 0 === xD ? void 0 : xD.enabled) || dD.send([sD]) : dD.send(sD)
                }
            })(DD)
          }
        },
        isPaused: () => FD.paused,
        pause: () => {
          JD.debug("Pausing transports"), null === uD || void 0 === uD || uD.pause(), FD.paused = !0
        },
        remove: function() {
          JD.debug("Removing transports");
          for (var DD = arguments.length, FD = new Array(DD), kD = 0; kD < DD; kD++) FD[kD] = arguments[kD];
          FD.forEach((DD => {
            JD.debug(`Removing "${DD.name}" transport`);
            const FD = UD.indexOf(DD); - 1 !== FD ? UD.splice(FD, 1) : JD.warn(`Transport "${DD.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var DD = arguments.length, FD = new Array(DD), kD = 0; kD < DD; kD++) FD[kD] = arguments[kD];
          JD.debug("Removing beforeSendHooks"), xD = xD.filter((DD => !FD.includes(DD)))
        },
        get transports() {
          return [...UD]
        },
        unpause: () => {
          JD.debug("Unpausing transports"), null === uD || void 0 === uD || uD.start(), FD.paused = !1
        }
      }
    }

    function vU(DD, JD) {
      if (JD.preserveOriginalError)
        for (const FD of DD) "exception" === FD.type && delete FD.payload.originalError;
      return DD
    }
    let PU = AJ;

    function lU(DD) {
      var JD;
      return PU = null !== (JD = DD.unpatchedConsole) && void 0 !== JD ? JD : PU, PU
    }
    let OU, QU = PJ;

    function XU(DD, JD) {
      return QU = VU(DD, JD.internalLoggerLevel), QU
    }

    function wU(DD) {
      let {
        internalLogger: JD,
        config: FD,
        metas: kD,
        transports: sD,
        tracesApi: UD,
        userActionsApi: xD
      } = DD;
      var dD;
      JD.debug("Initializing exceptions API");
      let uD = null;
      OU = null !== (dD = FD.parseStacktrace) && void 0 !== dD ? dD : OU;
      const pD = DD => {
          JD.debug("Changing stacktrace parser"), OU = null !== DD && void 0 !== DD ? DD : OU
        },
        {
          ignoreErrors: zD = [],
          preserveOriginalError: jD
        } = FD;
      return pD(FD.parseStacktrace), {
        changeStacktraceParser: pD,
        getStacktraceParser: () => OU,
        pushError: function(DD) {
          let {
            skipDedupe: dD,
            stackFrames: pD,
            type: tD,
            context: eD,
            spanContext: yD,
            timestampOverwriteMs: hD,
            originalError: rD,
            fingerprint: GD,
            fatal: BD
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(DD, JD) {
              const {
                message: FD,
                name: kD,
                stack: sD
              } = JD;
              return UD = DD, xD = FD + " " + kD + " " + sD, UD.some((DD => nD(DD) ? xD.includes(DD) : !!xD.match(DD)));
              var UD, xD
            }(zD, null !== rD && void 0 !== rD ? rD : DD)) try {
            var LD, SD;
            if (!RJ(kD).shouldCapture()) return;
            const zD = YJ(WJ(WJ({}, function(DD) {
                let JD = DD.cause;
                MD(JD) ? JD = DD.cause.toString() : null !== JD && (ZD(DD.cause) || bD(DD.cause)) ? JD = EJ(DD.cause) : null != JD && (JD = DD.cause.toString());
                return null == JD ? {} : {
                  cause: JD
                }
              }(null !== rD && void 0 !== rD ? rD : DD)), null !== eD && void 0 !== eD ? eD : {})),
              nD = WJ(WJ(WJ(WJ({
                type: tD || DD.name || "Error",
                value: DD.message,
                timestamp: hD ? hJ(hD) : yJ(),
                trace: yD ? {
                  trace_id: yD.traceId,
                  span_id: yD.spanId
                } : UD.getTraceContext()
              }, lD(zD) ? {} : {
                context: zD
              }), jD ? {
                originalError: rD
              } : {}), GD ? {
                fingerprint: GD
              } : {}), void 0 !== BD ? {
                fatal: BD
              } : {});
            pD = null !== (LD = pD) && void 0 !== LD ? LD : DD.stack ? null === OU || void 0 === OU ? void 0 : OU(DD).frames : void 0, (null === pD || void 0 === pD ? void 0 : pD.length) && (nD.stacktrace = {
              frames: pD
            });
            const qD = {
              type: nD.type,
              value: nD.value,
              stacktrace: nD.stacktrace,
              context: nD.context,
              fingerprint: nD.fingerprint,
              fatal: null !== (SD = nD.fatal) && void 0 !== SD && SD
            };
            if (!dD && FD.dedupe && !fD(uD) && BJ(qD, uD)) return void JD.debug("Skipping error push because it is the same as the last one\n", nD);
            const ID = uD,
              cD = aU(kD);
            if (uD !== ID && !dD && FD.dedupe && BJ(qD, uD)) return;
            uD = qD;
            const CD = {
              meta: cD,
              payload: nD,
              type: "exception"
            };
            JD.debug("Pushing exception\n", CD), cs(xD.getActiveUserAction(), CD) || sD.execute(CD)
          } catch (qD) {
            JD.error("Error pushing event", qD)
          }
        }
      }
    }

    function WU(DD, JD, FD, kD, sD) {
      JD.debug("Initializing API");
      let UD = null;
      const xD = function(DD) {
          let {
            transports: JD,
            internalLogger: FD,
            config: kD,
            pushEvent: sD
          } = DD;
          var UD;
          const xD = null === (UD = kD.userActionsInstrumentation) || void 0 === UD ? void 0 : UD.excludeItem;
          let dD;
          const uD = () => dD;
          return {
            startUserAction: (DD, kD, UD) => {
              if (void 0 === uD()) {
                const FD = new qs({
                  name: DD,
                  transports: JD,
                  attributes: kD,
                  trigger: (null === UD || void 0 === UD ? void 0 : UD.triggerName) || "faroApiCall",
                  importance: (null === UD || void 0 === UD ? void 0 : UD.importance) || fs.Normal,
                  trackUserActionsExcludeItem: xD,
                  pushEvent: sD
                });
                return FD.filter((DD => [3, 2].includes(DD))).first().subscribe((() => {
                  dD = void 0
                })), Is.notify({
                  type: Ss,
                  userAction: FD,
                  initialActivityTimeout: null === UD || void 0 === UD ? void 0 : UD.initialActivityTimeout
                }), dD = FD, dD
              }
              FD.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: uD
          }
        }({
          transports: sD,
          config: FD,
          internalLogger: JD,
          pushEvent: (DD, FD, kD, sD) => {
            UD ? UD(DD, FD, kD, sD) : JD.warn("pushEventImpl is not initialized. Event dropped:", {
              name: DD,
              attributes: FD,
              domain: kD,
              options: sD
            })
          }
        }),
        dD = function(DD, JD, FD, kD, sD) {
          let UD;
          return JD.debug("Initializing traces API"), {
            getOTEL: () => UD,
            getTraceContext: () => {
              const DD = null === UD || void 0 === UD ? void 0 : UD.trace.getSpanContext(UD.context.active());
              return DD ? {
                trace_id: DD.traceId,
                span_id: DD.spanId
              } : void 0
            },
            initOTEL: (DD, FD) => {
              JD.debug("Initializing OpenTelemetry"), UD = {
                trace: DD,
                context: FD
              }
            },
            isOTELInitialized: () => !!UD,
            pushTraces: DD => {
              try {
                if (!RJ(kD).shouldCapture()) return;
                const FD = {
                  type: "trace",
                  payload: DD,
                  meta: aU(kD)
                };
                JD.debug("Pushing trace\n", FD), sD.execute(FD)
              } catch (FD) {
                JD.error("Error pushing trace\n", FD)
              }
            }
          }
        }(0, JD, 0, kD, sD),
        uD = {
          unpatchedConsole: DD,
          internalLogger: JD,
          userActionsApi: xD,
          config: FD,
          metas: kD,
          transports: sD,
          tracesApi: dD
        },
        pD = function(DD) {
          let {
            internalLogger: JD,
            config: FD,
            metas: kD,
            transports: sD,
            tracesApi: UD,
            userActionsApi: xD
          } = DD, dD = null;
          return {
            pushEvent: function(DD, uD, pD) {
              let {
                skipDedupe: zD,
                spanContext: jD,
                timestampOverwriteMs: tD,
                customPayloadTransformer: eD = DD => DD
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!RJ(kD).shouldCapture()) return;
                const yD = YJ(uD),
                  hD = eD({
                    name: DD,
                    domain: null !== pD && void 0 !== pD ? pD : FD.eventDomain,
                    attributes: lD(yD) ? void 0 : yD,
                    timestamp: tD ? hJ(tD) : yJ(),
                    trace: jD ? {
                      trace_id: jD.traceId,
                      span_id: jD.spanId
                    } : UD.getTraceContext()
                  }),
                  rD = {
                    name: hD.name,
                    attributes: hD.attributes,
                    domain: hD.domain
                  };
                if (!zD && FD.dedupe && !fD(dD) && BJ(rD, dD)) return void JD.debug("Skipping event push because it is the same as the last one\n", hD);
                const GD = dD,
                  BD = aU(kD);
                if (dD !== GD && !zD && FD.dedupe && BJ(rD, dD)) return;
                dD = rD;
                const LD = {
                  meta: BD,
                  payload: hD,
                  type: "event"
                };
                JD.debug("Pushing event\n", LD), cs(xD.getActiveUserAction(), LD) || sD.execute(LD)
              } catch (yD) {
                JD.error("Error pushing event", yD)
              }
            }
          }
        }(uD);
      return UD = pD.pushEvent, WJ(WJ(WJ(WJ(WJ(WJ(WJ({}, dD), wU(uD)), function(DD) {
        let JD, FD, kD, sD, {
          internalLogger: UD,
          metas: xD
        } = DD;
        UD.debug("Initializing meta API");
        const dD = DD => {
            FD && xD.remove(FD), FD = {
              user: DD
            }, xD.add(FD)
          },
          uD = (DD, FD) => {
            var kD;
            const sD = null === FD || void 0 === FD ? void 0 : FD.overrides,
              UD = sD ? {
                overrides: WJ(WJ({}, null === JD || void 0 === JD || null === (kD = JD.session) || void 0 === kD ? void 0 : kD.overrides), sD)
              } : {};
            JD && xD.remove(JD), JD = {
              session: WJ(WJ({}, lD(DD) ? void 0 : DD), UD)
            }, xD.add(JD)
          },
          pD = (DD, JD) => {
            RJ(xD).notifySessionUpdate({
              type: "replace",
              session: DD,
              overrides: null === JD || void 0 === JD ? void 0 : JD.overrides
            }), uD(DD, JD)
          },
          zD = () => xD.value.session,
          jD = () => xD.value.page;
        return {
          setUser: dD,
          resetUser: dD,
          setSession: pD,
          resetSession: pD,
          getSession: zD,
          setView: (DD, JD) => {
            var FD;
            if ((null === JD || void 0 === JD ? void 0 : JD.overrides) && (RJ(xD).notifySessionUpdate({
                type: "overrides",
                overrides: JD.overrides
              }), uD(zD(), {
                overrides: JD.overrides
              })), (null === kD || void 0 === kD || null === (FD = kD.view) || void 0 === FD ? void 0 : FD.name) === (null === DD || void 0 === DD ? void 0 : DD.name)) return;
            const sD = kD;
            kD = {
              view: DD
            }, xD.add(kD), sD && xD.remove(sD)
          },
          getView: () => xD.value.view,
          setPage: DD => {
            var JD;
            const FD = nD(DD) ? WJ(WJ({}, null !== (JD = null === sD || void 0 === sD ? void 0 : sD.page) && void 0 !== JD ? JD : jD()), {}, {
              id: DD
            }) : DD;
            sD && xD.remove(sD), sD = {
              page: FD
            }, xD.add(sD)
          },
          getPage: jD
        }
      }(uD)), function(DD) {
        let {
          internalLogger: JD,
          config: FD,
          metas: kD,
          transports: sD,
          tracesApi: UD,
          userActionsApi: xD
        } = DD;
        var dD;
        JD.debug("Initializing logs API");
        let uD = null;
        const pD = null !== (dD = FD.logArgsSerializer) && void 0 !== dD ? dD : TF;
        return {
          pushLog: function(DD) {
            let {
              context: dD,
              level: zD,
              skipDedupe: jD,
              spanContext: tD,
              timestampOverwriteMs: eD
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!RJ(kD).shouldCapture()) return;
              const yD = YJ(dD),
                hD = {
                  message: pD(DD),
                  level: null !== zD && void 0 !== zD ? zD : "log",
                  context: lD(yD) ? void 0 : yD,
                  timestamp: eD ? hJ(eD) : yJ(),
                  trace: tD ? {
                    trace_id: tD.traceId,
                    span_id: tD.spanId
                  } : UD.getTraceContext()
                },
                rD = {
                  message: hD.message,
                  level: hD.level,
                  context: hD.context
                };
              if (!jD && FD.dedupe && !fD(uD) && BJ(rD, uD)) return void JD.debug("Skipping log push because it is the same as the last one\n", hD);
              const GD = uD,
                BD = aU(kD);
              if (uD !== GD && !jD && FD.dedupe && BJ(rD, uD)) return;
              uD = rD;
              const LD = {
                type: "log",
                payload: hD,
                meta: BD
              };
              JD.debug("Pushing log\n", LD), cs(xD.getActiveUserAction(), LD) || sD.execute(LD)
            } catch (yD) {
              JD.error("Error pushing log\n", yD)
            }
          }
        }
      }(uD)), function(DD) {
        let {
          internalLogger: JD,
          config: FD,
          metas: kD,
          transports: sD,
          tracesApi: UD,
          userActionsApi: xD
        } = DD;
        JD.debug("Initializing measurements API");
        let dD = null;
        return {
          pushMeasurement: function(DD) {
            let {
              skipDedupe: uD,
              context: pD,
              spanContext: zD,
              timestampOverwriteMs: jD
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!RJ(kD).shouldCapture()) return;
              const tD = YJ(pD),
                eD = WJ(WJ({}, DD), {}, {
                  trace: zD ? {
                    trace_id: zD.traceId,
                    span_id: zD.spanId
                  } : UD.getTraceContext(),
                  timestamp: jD ? hJ(jD) : yJ(),
                  context: lD(tD) ? void 0 : tD
                }),
                yD = {
                  type: eD.type,
                  values: eD.values,
                  context: eD.context
                };
              if (!uD && FD.dedupe && !fD(dD) && BJ(yD, dD)) return void JD.debug("Skipping measurement push because it is the same as the last one\n", eD);
              const hD = dD,
                rD = aU(kD);
              if (dD !== hD && !uD && FD.dedupe && BJ(yD, dD)) return;
              dD = yD;
              const GD = {
                type: "measurement",
                payload: eD,
                meta: rD
              };
              JD.debug("Pushing measurement\n", GD), cs(xD.getActiveUserAction(), GD) || sD.execute(GD)
            } catch (tD) {
              JD.error("Error pushing measurement\n", tD)
            }
          }
        }
      }(uD)), pD), xD)
    }

    function AU(DD) {
      const JD = lU(DD),
        FD = XU(JD, DD);
      if (yD() && !DD.isolate) return void FD.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      FD.debug("Initializing");
      const kD = function(DD, JD) {
          let FD, kD = [],
            sD = [],
            UD = [],
            xD = 0,
            dD = 0;
          const uD = () => kD.reduce(((DD, JD) => Object.assign(DD, VD(JD) ? JD() : JD)), {}),
            pD = () => {
              if (sD.length) {
                const DD = uD();
                sD.forEach((JD => JD(DD)))
              }
            };
          return {
            add: function() {
              for (var DD = arguments.length, FD = new Array(DD), sD = 0; sD < DD; sD++) FD[sD] = arguments[sD];
              JD.debug("Adding metas\n", FD), kD.push(...FD), pD()
            },
            remove: function() {
              for (var DD = arguments.length, FD = new Array(DD), sD = 0; sD < DD; sD++) FD[sD] = arguments[sD];
              JD.debug("Removing metas\n", FD), kD = kD.filter((DD => !FD.includes(DD))), pD()
            },
            addListener: DD => {
              JD.debug("Adding metas listener\n", DD), sD.push(DD)
            },
            removeListener: DD => {
              JD.debug("Removing metas listener\n", DD), sD = sD.filter((JD => JD !== DD))
            },
            capture: DD => {
              var JD;
              const kD = void 0 !== FD,
                sD = null !== (JD = FD) && void 0 !== JD ? JD : UD;
              kD || (FD = sD, xD = 0, dD = sD.length);
              try {
                for (; xD < dD;) {
                  const DD = sD[xD++];
                  null === DD || void 0 === DD || DD()
                }
                const JD = NU(uD());
                return null === DD || void 0 === DD || DD(), JD
              } finally {
                kD || (FD = void 0)
              }
            },
            addCaptureListener: DD => {
              UD.push(DD)
            },
            removeCaptureListener: DD => {
              UD = UD.filter((JD => JD !== DD))
            },
            get value() {
              return uD()
            }
          }
        }(0, FD),
        sD = gU(JD, FD, DD, kD),
        UD = WU(JD, FD, DD, kD, sD),
        xD = function(DD, JD, FD, kD, sD, UD) {
          JD.debug("Initializing instrumentations");
          const xD = [];
          return {
            add: function() {
              JD.debug("Adding instrumentations");
              for (var dD = arguments.length, uD = new Array(dD), pD = 0; pD < dD; pD++) uD[pD] = arguments[pD];
              uD.forEach((dD => {
                JD.debug(`Adding "${dD.name}" instrumentation`), xD.some((DD => DD.name === dD.name)) ? JD.warn(`Instrumentation ${dD.name} is already added`) : (dD.unpatchedConsole = DD, dD.internalLogger = JD, dD.config = FD, dD.metas = kD, dD.transports = sD, dD.api = UD, xD.push(dD), dD.initialize())
              }))
            },
            get instrumentations() {
              return [...xD]
            },
            remove: function() {
              JD.debug("Removing instrumentations");
              for (var DD = arguments.length, FD = new Array(DD), kD = 0; kD < DD; kD++) FD[kD] = arguments[kD];
              FD.forEach((DD => {
                var FD, kD;
                JD.debug(`Removing "${DD.name}" instrumentation`);
                const sD = xD.reduce(((JD, FD, kD) => null === JD && FD.name === DD.name ? kD : null), null);
                null !== sD ? (null === (FD = (kD = xD[sD]).destroy) || void 0 === FD || FD.call(kD), xD.splice(sD, 1)) : JD.warn(`Instrumentation "${DD.name}" is not added`)
              }))
            }
          }
        }(JD, FD, DD, kD, sD, UD),
        dD = rD(JD, FD, DD, kD, sD, UD, xD);
      return HU(dD),
        function(DD) {
          DD.transports.add(...DD.config.transports), DD.transports.addBeforeSendHooks(DD.config.beforeSend)
        }(dD),
        function(DD) {
          DD.instrumentations.add(...DD.config.instrumentations)
        }(dD), dD
    }

    function Dx(DD) {
      const JD = mU(DD);
      if (JD) return AU(JD)
    }
  },
  9595: function(DD, JD, FD) {
    var kD;
    ! function(sD, UD) {
      var xD = "function",
        dD = "undefined",
        uD = "object",
        pD = "string",
        zD = "major",
        jD = "model",
        tD = "name",
        eD = "type",
        yD = "vendor",
        hD = "version",
        rD = "architecture",
        GD = "console",
        BD = "mobile",
        LD = "tablet",
        SD = "smarttv",
        fD = "wearable",
        nD = "embedded",
        qD = "Amazon",
        ID = "Apple",
        cD = "ASUS",
        CD = "BlackBerry",
        ZD = "Browser",
        VD = "Chrome",
        bD = "Firefox",
        TD = "Google",
        iD = "Honor",
        mD = "Huawei",
        KD = "LG",
        ED = "Microsoft",
        YD = "Motorola",
        MD = "Nvidia",
        ND = "OnePlus",
        aD = "Opera",
        RD = "OPPO",
        HD = "Samsung",
        oD = "Sharp",
        gD = "Sony",
        vD = "Xiaomi",
        PD = "Zebra",
        lD = "Facebook",
        OD = "Chromium OS",
        QD = "Mac OS",
        XD = " Browser",
        wD = function(DD) {
          for (var JD = {}, FD = 0; FD < DD.length; FD++) JD[DD[FD].toUpperCase()] = DD[FD];
          return JD
        },
        WD = function(DD, JD) {
          return typeof DD === pD && -1 !== AD(JD).indexOf(AD(DD))
        },
        AD = function(DD) {
          return DD.toLowerCase()
        },
        DJ = function(DD, JD) {
          if (typeof DD === pD) return DD = DD.replace(/^\s\s*/, ""), typeof JD === dD ? DD : DD.substring(0, 500)
        },
        JJ = function(DD, JD) {
          for (var FD, kD, sD, dD, pD, zD, jD = 0; jD < JD.length && !pD;) {
            var tD = JD[jD],
              eD = JD[jD + 1];
            for (FD = kD = 0; FD < tD.length && !pD && tD[FD];)
              if (pD = tD[FD++].exec(DD))
                for (sD = 0; sD < eD.length; sD++) zD = pD[++kD], typeof(dD = eD[sD]) === uD && dD.length > 0 ? 2 === dD.length ? typeof dD[1] == xD ? this[dD[0]] = dD[1].call(this, zD) : this[dD[0]] = dD[1] : 3 === dD.length ? typeof dD[1] !== xD || dD[1].exec && dD[1].test ? this[dD[0]] = zD ? zD.replace(dD[1], dD[2]) : UD : this[dD[0]] = zD ? dD[1].call(this, zD, dD[2]) : UD : 4 === dD.length && (this[dD[0]] = zD ? dD[3].call(this, zD.replace(dD[1], dD[2])) : UD) : this[dD] = zD || UD;
            jD += 2
          }
        },
        FJ = function(DD, JD) {
          for (var FD in JD)
            if (typeof JD[FD] === uD && JD[FD].length > 0) {
              for (var kD = 0; kD < JD[FD].length; kD++)
                if (WD(JD[FD][kD], DD)) return "?" === FD ? UD : FD
            } else if (WD(JD[FD], DD)) return "?" === FD ? UD : FD;
          return JD.hasOwnProperty("*") ? JD["*"] : DD
        },
        kJ = {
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
        sJ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [hD, [tD, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [hD, [tD, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [tD, hD],
            [/opios[\/ ]+([\w\.]+)/i],
            [hD, [tD, aD + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [hD, [tD, aD + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [hD, [tD, aD]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [hD, [tD, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [hD, [tD, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [tD, hD],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [hD, [tD, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [hD, [tD, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [hD, [tD, "UC" + ZD]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [hD, [tD, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [hD, [tD, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [hD, [tD, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [hD, [tD, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [hD, [tD, "Smart Lenovo " + ZD]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [tD, /(.+)/, "$1 Secure " + ZD], hD
            ],
            [/\bfocus\/([\w\.]+)/i],
            [hD, [tD, bD + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [hD, [tD, aD + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [hD, [tD, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [hD, [tD, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [hD, [tD, aD + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [hD, [tD, "MIUI" + XD]],
            [/fxios\/([\w\.-]+)/i],
            [hD, [tD, bD]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [hD, [tD, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [tD, /(.+)/, "$1Browser"], hD
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [tD, /(.+)/, "$1" + XD], hD
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [hD, [tD, HD + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [hD, [tD, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [tD, "Sogou Mobile"], hD
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [tD, hD],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [tD],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [hD, tD],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [tD, lD], hD
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [tD, hD],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [hD, [tD, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [hD, [tD, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [hD, [tD, VD + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [tD, VD + " WebView"], hD
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [hD, [tD, "Android " + ZD]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [tD, hD],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [hD, [tD, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [hD, tD],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [tD, [hD, FJ, {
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
            [tD, hD],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [tD, "Netscape"], hD
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [tD, hD],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [hD, [tD, bD + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [tD, [hD, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [tD, [hD, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [rD, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [rD, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [rD, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [rD, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [rD, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [rD, /ower/, "", AD]
            ],
            [/ sun4\w[;\)]/i],
            [
              [rD, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [rD, AD]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [jD, [yD, HD],
              [eD, LD]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [jD, [yD, HD],
              [eD, BD]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [jD, [yD, ID],
              [eD, BD]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [jD, [yD, ID],
              [eD, LD]
            ],
            [/(macintosh);/i],
            [jD, [yD, ID]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [jD, [yD, oD],
              [eD, BD]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [jD, [yD, iD],
              [eD, LD]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [jD, [yD, iD],
              [eD, BD]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [jD, [yD, mD],
              [eD, LD]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [jD, [yD, mD],
              [eD, BD]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [jD, /_/g, " "],
              [yD, vD],
              [eD, LD]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [jD, /_/g, " "],
              [yD, vD],
              [eD, BD]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [jD, [yD, RD],
              [eD, BD]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [jD, [yD, FJ, {
                OnePlus: ["304", "403", "203"],
                "*": RD
              }],
              [eD, LD]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [jD, [yD, "Vivo"],
              [eD, BD]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [jD, [yD, "Realme"],
              [eD, BD]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [jD, [yD, YD],
              [eD, BD]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [jD, [yD, YD],
              [eD, LD]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [jD, [yD, KD],
              [eD, LD]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [jD, [yD, KD],
              [eD, BD]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [jD, [yD, "Lenovo"],
              [eD, LD]
            ],
            [/(nokia) (t[12][01])/i],
            [yD, jD, [eD, LD]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [jD, /_/g, " "],
              [eD, BD],
              [yD, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [jD, [yD, TD],
              [eD, LD]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [jD, [yD, TD],
              [eD, BD]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [jD, [yD, gD],
              [eD, BD]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [jD, "Xperia Tablet"],
              [yD, gD],
              [eD, LD]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [jD, [yD, ND],
              [eD, BD]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [jD, [yD, qD],
              [eD, LD]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [jD, /(.+)/g, "Fire Phone $1"],
              [yD, qD],
              [eD, BD]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [jD, yD, [eD, LD]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [jD, [yD, CD],
              [eD, BD]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [jD, [yD, cD],
              [eD, LD]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [jD, [yD, cD],
              [eD, BD]
            ],
            [/(nexus 9)/i],
            [jD, [yD, "HTC"],
              [eD, LD]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [yD, [jD, /_/g, " "],
              [eD, BD]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [jD, [yD, "TCL"],
              [eD, LD]
            ],
            [/(itel) ((\w+))/i],
            [
              [yD, AD], jD, [eD, FJ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [jD, [yD, "Acer"],
              [eD, LD]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [jD, [yD, "Meizu"],
              [eD, BD]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [jD, [yD, "Ulefone"],
              [eD, BD]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [jD, [yD, "Energizer"],
              [eD, BD]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [jD, [yD, "Cat"],
              [eD, BD]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [jD, [yD, "Smartfren"],
              [eD, BD]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [jD, [yD, "Nothing"],
              [eD, BD]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [jD, [yD, "Archos"],
              [eD, LD]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [jD, [yD, "Archos"],
              [eD, BD]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [yD, jD, [eD, LD]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [yD, jD, [eD, BD]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [yD, jD, [eD, LD]],
            [/(surface duo)/i],
            [jD, [yD, ED],
              [eD, LD]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [jD, [yD, "Fairphone"],
              [eD, BD]
            ],
            [/(u304aa)/i],
            [jD, [yD, "AT&T"],
              [eD, BD]
            ],
            [/\bsie-(\w*)/i],
            [jD, [yD, "Siemens"],
              [eD, BD]
            ],
            [/\b(rct\w+) b/i],
            [jD, [yD, "RCA"],
              [eD, LD]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [jD, [yD, "Dell"],
              [eD, LD]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [jD, [yD, "Verizon"],
              [eD, LD]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [jD, [yD, "Barnes & Noble"],
              [eD, LD]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [jD, [yD, "NuVision"],
              [eD, LD]
            ],
            [/\b(k88) b/i],
            [jD, [yD, "ZTE"],
              [eD, LD]
            ],
            [/\b(nx\d{3}j) b/i],
            [jD, [yD, "ZTE"],
              [eD, BD]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [jD, [yD, "Swiss"],
              [eD, BD]
            ],
            [/\b(zur\d{3}) b/i],
            [jD, [yD, "Swiss"],
              [eD, LD]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [jD, [yD, "Zeki"],
              [eD, LD]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [yD, "Dragon Touch"], jD, [eD, LD]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [jD, [yD, "Insignia"],
              [eD, LD]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [jD, [yD, "NextBook"],
              [eD, LD]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [yD, "Voice"], jD, [eD, BD]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [yD, "LvTel"], jD, [eD, BD]
            ],
            [/\b(ph-1) /i],
            [jD, [yD, "Essential"],
              [eD, BD]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [jD, [yD, "Envizen"],
              [eD, LD]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [jD, [yD, "MachSpeed"],
              [eD, LD]
            ],
            [/\btu_(1491) b/i],
            [jD, [yD, "Rotor"],
              [eD, LD]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [jD, [yD, MD],
              [eD, LD]
            ],
            [/(sprint) (\w+)/i],
            [yD, jD, [eD, BD]],
            [/(kin\.[onetw]{3})/i],
            [
              [jD, /\./g, " "],
              [yD, ED],
              [eD, BD]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [jD, [yD, PD],
              [eD, LD]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [jD, [yD, PD],
              [eD, BD]
            ],
            [/smart-tv.+(samsung)/i],
            [yD, [eD, SD]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [jD, /^/, "SmartTV"],
              [yD, HD],
              [eD, SD]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [yD, KD],
              [eD, SD]
            ],
            [/(apple) ?tv/i],
            [yD, [jD, ID + " TV"],
              [eD, SD]
            ],
            [/crkey/i],
            [
              [jD, VD + "cast"],
              [yD, TD],
              [eD, SD]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [jD, [yD, qD],
              [eD, SD]
            ],
            [/(shield \w+ tv)/i],
            [jD, [yD, MD],
              [eD, SD]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [jD, [yD, oD],
              [eD, SD]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [jD, [yD, gD],
              [eD, SD]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [jD, [yD, vD],
              [eD, SD]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [yD, jD, [eD, SD]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [yD, DJ],
              [jD, DJ],
              [eD, SD]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [jD, [eD, SD]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [eD, SD]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [yD, jD, [eD, GD]],
            [/droid.+; (shield)( bui|\))/i],
            [jD, [yD, MD],
              [eD, GD]
            ],
            [/(playstation \w+)/i],
            [jD, [yD, gD],
              [eD, GD]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [jD, [yD, ED],
              [eD, GD]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [jD, [yD, HD],
              [eD, fD]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [yD, jD, [eD, fD]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [jD, [yD, RD],
              [eD, fD]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [jD, [yD, ID],
              [eD, fD]
            ],
            [/(opwwe\d{3})/i],
            [jD, [yD, ND],
              [eD, fD]
            ],
            [/(moto 360)/i],
            [jD, [yD, YD],
              [eD, fD]
            ],
            [/(smartwatch 3)/i],
            [jD, [yD, gD],
              [eD, fD]
            ],
            [/(g watch r)/i],
            [jD, [yD, KD],
              [eD, fD]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [jD, [yD, PD],
              [eD, fD]
            ],
            [/droid.+; (glass) \d/i],
            [jD, [yD, TD],
              [eD, fD]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [yD, jD, [eD, fD]],
            [/; (quest( \d| pro)?)/i],
            [jD, [yD, lD],
              [eD, fD]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [yD, [eD, nD]],
            [/(aeobc)\b/i],
            [jD, [yD, qD],
              [eD, nD]
            ],
            [/(homepod).+mac os/i],
            [jD, [yD, ID],
              [eD, nD]
            ],
            [/windows iot/i],
            [
              [eD, nD]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [jD, [eD, BD]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [jD, [eD, LD]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [eD, LD]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [eD, BD]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [jD, [yD, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [hD, [tD, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [tD, hD],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [hD, [tD, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [tD, hD],
            [/ladybird\//i],
            [
              [tD, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [hD, tD]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [tD, hD],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [tD, [hD, FJ, kJ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [hD, FJ, kJ],
              [tD, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [hD, /_/g, "."],
              [tD, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [tD, QD],
              [hD, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [hD, tD],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [tD, /(.+)/, "$1 Touch"], hD
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [tD, hD],
            [/\(bb(10);/i],
            [hD, [tD, CD]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [hD, [tD, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [hD, [tD, bD + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [hD, [tD, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [hD, [tD, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [hD, [tD, VD + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [tD, OD], hD
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [tD, hD],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [tD, "Solaris"], hD
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [tD, hD]
          ]
        },
        UJ = function(DD, JD) {
          if (typeof DD === uD && (JD = DD, DD = UD), !(this instanceof UJ)) return new UJ(DD, JD).getResult();
          var FD = typeof sD !== dD && sD.navigator ? sD.navigator : UD,
            kD = DD || (FD && FD.userAgent ? FD.userAgent : ""),
            GD = FD && FD.userAgentData ? FD.userAgentData : UD,
            SD = JD ? function(DD, JD) {
              var FD = {};
              for (var kD in DD) JD[kD] && JD[kD].length % 2 === 0 ? FD[kD] = JD[kD].concat(DD[kD]) : FD[kD] = DD[kD];
              return FD
            }(sJ, JD) : sJ,
            fD = FD && FD.userAgent == kD;
          return this.getBrowser = function() {
            var DD, JD = {};
            return JD[tD] = UD, JD[hD] = UD, JJ.call(JD, kD, SD.browser), JD[zD] = typeof(DD = JD[hD]) === pD ? DD.replace(/[^\d\.]/g, "").split(".")[0] : UD, fD && FD && FD.brave && typeof FD.brave.isBrave == xD && (JD[tD] = "Brave"), JD
          }, this.getCPU = function() {
            var DD = {};
            return DD[rD] = UD, JJ.call(DD, kD, SD.cpu), DD
          }, this.getDevice = function() {
            var DD = {};
            return DD[yD] = UD, DD[jD] = UD, DD[eD] = UD, JJ.call(DD, kD, SD.device), fD && !DD[eD] && GD && GD.mobile && (DD[eD] = BD), fD && "Macintosh" == DD[jD] && FD && typeof FD.standalone !== dD && FD.maxTouchPoints && FD.maxTouchPoints > 2 && (DD[jD] = "iPad", DD[eD] = LD), DD
          }, this.vG = function() {
            var DD = {};
            return DD[tD] = UD, DD[hD] = UD, JJ.call(DD, kD, SD.engine), DD
          }, this.getOS = function() {
            var DD = {};
            return DD[tD] = UD, DD[hD] = UD, JJ.call(DD, kD, SD.os), fD && !DD[tD] && GD && GD.platform && "Unknown" != GD.platform && (DD[tD] = GD.platform.replace(/chrome os/i, OD).replace(/macos/i, QD)), DD
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.vG(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return kD
          }, this.setUA = function(DD) {
            return kD = typeof DD === pD && DD.length > 500 ? DJ(DD, 500) : DD, this
          }, this.setUA(kD), this
        };
      UJ.VERSION = "1.0.41", UJ.BROWSER = wD([tD, hD, zD]), UJ.CPU = wD([rD]), UJ.DEVICE = wD([jD, yD, eD, GD, BD, SD, LD, fD, nD]), UJ.ENGINE = UJ.OS = wD([tD, hD]), typeof JD !== dD ? (DD.exports && (JD = DD.exports = UJ), JD.UAParser = UJ) : FD.amdO ? (kD = function() {
        return UJ
      }.call(JD, FD, JD, DD)) === UD || (DD.exports = kD) : typeof sD !== dD && (sD.UAParser = UJ);
      var xJ = typeof sD !== dD && (sD.jQuery || sD.Zepto);
      if (xJ && !xJ.ua) {
        var dJ = new UJ;
        xJ.ua = dJ.getResult(), xJ.ua.get = function() {
          return dJ.getUA()
        }, xJ.ua.set = function(DD) {
          dJ.setUA(DD);
          var JD = dJ.getResult();
          for (var FD in JD) xJ.ua[FD] = JD[FD]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);