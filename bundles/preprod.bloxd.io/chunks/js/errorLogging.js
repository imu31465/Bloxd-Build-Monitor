export const id = 40;
export const ids = [40];
export const modules = {
  8159: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BaseExtension: () => VP,
      BaseInstrumentation: () => XP,
      BaseTransport: () => mp,
      CSPInstrumentation: () => Op,
      ConsoleInstrumentation: () => aP,
      ConsoleTransport: () => pf,
      EVENT_CLICK: () => sX,
      EVENT_NAVIGATION: () => YX,
      EVENT_ROUTE_CHANGE: () => FX,
      EVENT_SESSION_EXTEND: () => EX,
      EVENT_SESSION_RESUME: () => lX,
      EVENT_SESSION_START: () => CX,
      EVENT_VIEW_CHANGED: () => UX,
      ErrorsInstrumentation: () => zP,
      FetchTransport: () => lf,
      InternalLoggerLevel: () => JX,
      LogLevel: () => sP,
      MAX_SESSION_PERSISTENCE_TIME: () => gV,
      NavigationInstrumentation: () => qp,
      Observable: () => eP,
      PerformanceInstrumentation: () => Mt,
      PersistentSessionsManager: () => DX,
      SESSION_EXPIRATION_TIME: () => fV,
      SESSION_INACTIVITY_TIME: () => IV,
      STORAGE_KEY: () => pV,
      SessionInstrumentation: () => tP,
      TransportItemType: () => Vf,
      UserActionInstrumentation: () => Ep,
      UserActionState: () => Tp,
      VERSION: () => PP,
      ViewInstrumentation: () => vP,
      VolatileSessionsManager: () => BX,
      WebVitalsInstrumentation: () => zt,
      allLogLevels: () => UP,
      browserMeta: () => Ap,
      buildStackFrame: () => pP,
      captureMetas: () => of,
      createInternalLogger: () => rf,
      createPromiseBuffer: () => Tf,
      createSession: () => xp,
      deepEqual: () => eX,
      defaultEventDomain: () => tV,
      defaultExceptionType: () => OP,
      defaultGlobalObjectKey: () => Wf,
      defaultInternalLoggerLevel: () => RX,
      defaultLogLevel: () => YP,
      faro: () => TV,
      genShortID: () => nX,
      getCurrentTimestamp: () => LX,
      getDataFromSafariExtensions: () => bP,
      getIgnoreUrls: () => MV,
      getInternalFaroFromGlobalObject: () => bV,
      getStackFramesFromError: () => LP,
      getTransportBody: () => tf,
      getUrlFromResource: () => yV,
      getWebInstrumentations: () => Gp,
      globalObject: () => ZV,
      initializeFaro: () => XI,
      internalGlobalObjectKey: () => cV,
      isArray: () => WV,
      isBoolean: () => OV,
      isDomError: () => QV,
      isDomException: () => oV,
      isElement: () => qV,
      isElementDefined: () => hV,
      Yc: () => RV,
      isError: () => DV,
      isErrorDefined: () => vV,
      isErrorEvent: () => BV,
      isEvent: () => uV,
      isEventDefined: () => zV,
      isFunction: () => rV,
      isInstanceOf: () => sV,
      isInt: () => EV,
      isInternalFaroOnGlobalObject: () => LV,
      isMap: () => JV,
      isMapDefined: () => GV,
      isNull: () => UV,
      isNumber: () => lV,
      isObject: () => KV,
      isPrimitive: () => iV,
      isRegExp: () => dV,
      isString: () => CV,
      isSymbol: () => FV,
      isSyntheticEvent: () => NV,
      isThenable: () => aV,
      isToString: () => eV,
      isTypeof: () => nV,
      isUndefined: () => YV,
      makeCoreConfig: () => zf,
      noop: () => GX,
      osMeta: () => yp,
      parseStacktrace: () => TP,
      sdkMeta: () => Hp,
      setInternalFaroOnGlobalObject: () => kV,
      transportItemTypeToBodyKey: () => Xf,
      unknownString: () => uP,
      userActionDataAttribute: () => At,
      userActionTimeoutDataAttribute: () => yt
    });
    const tV = "browser",
      pV = "com.grafana.faro.session",
      fV = 144e5,
      IV = 9e5,
      SV = 1e3,
      gV = IV,
      jV = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: gV
      };
    const ZV = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof PV.g ? PV.g : "undefined" !== typeof self ? self : void 0;
    const cV = "_faroInternal";

    function bV() {
      return ZV[cV]
    }

    function kV(VV) {
      VV.config.isolate ? VV.internalLogger.debug("Skipping registering internal Faro instance on global object") : (VV.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(ZV, cV, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: VV
      }))
    }

    function LV() {
      return cV in ZV
    }
    let TV = {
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

    function wV(VV, XV, PV, tV, pV, fV, IV) {
      return XV.debug("Initializing Faro"), TV = {
          api: fV,
          config: PV,
          instrumentations: IV,
          internalLogger: XV,
          metas: tV,
          pause: pV.pause,
          transports: pV,
          unpatchedConsole: VV,
          unpause: pV.unpause
        }, kV(TV),
        function(VV) {
          if (VV.config.preventGlobalExposure) VV.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (VV.internalLogger.debug(`Registering public faro reference in the global scope using "${VV.config.globalObjectKey}" key`), VV.config.globalObjectKey in ZV) return void VV.internalLogger.warn(`Skipping global registration due to key "${VV.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(ZV, VV.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: VV
            })
          }
        }(TV), TV
    }

    function nV(VV, XV) {
      return typeof VV === XV
    }

    function eV(VV, XV) {
      return Object.prototype.toString.call(VV) === `[object ${XV}]`
    }

    function sV(VV, XV) {
      try {
        return VV instanceof XV
      } catch (PV) {
        return !1
      }
    }
    const YV = VV => nV(VV, "undefined"),
      UV = VV => nV(VV, "null"),
      CV = VV => nV(VV, "string"),
      lV = VV => nV(VV, "number") && !isNaN(VV) || nV(VV, "bigint"),
      EV = VV => lV(VV) && Number.isInteger(VV),
      OV = VV => nV(VV, "boolean"),
      FV = VV => nV(VV, "symbol"),
      KV = VV => !UV(VV) && nV(VV, "object"),
      rV = VV => nV(VV, "function"),
      WV = VV => eV(VV, "Array"),
      dV = VV => eV(VV, "RegExp"),
      aV = VV => rV(null === VV || void 0 === VV ? void 0 : VV.then),
      iV = VV => !KV(VV) && !rV(VV),
      zV = "undefined" !== typeof Event,
      uV = VV => zV && sV(VV, Event),
      vV = "undefined" !== typeof Error,
      DV = VV => vV && sV(VV, Error),
      BV = VV => eV(VV, "ErrorEvent"),
      QV = VV => eV(VV, "DOMError"),
      oV = VV => eV(VV, "DOMException"),
      hV = "undefined" !== typeof Element,
      qV = VV => hV && sV(VV, Element),
      GV = "undefined" !== typeof Map,
      JV = VV => GV && sV(VV, Map),
      NV = VV => KV(VV) && "nativeEvent" in VV && "preventDefault" in VV && "stopPropagation" in VV;

    function RV(VV) {
      return null == VV || (WV(VV) || CV(VV) ? 0 === VV.length : !!KV(VV) && 0 === Object.keys(VV).length)
    }

    function MV() {
      return TV.transports.transports.flatMap((VV => VV.getIgnoreUrls()))
    }

    function AV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return MV().some((XV => VV && null != VV.match(XV)))
    }

    function yV(VV) {
      return CV(VV) ? VV : VV instanceof URL ? VV.href : !RV(VV) && rV(null === VV || void 0 === VV ? void 0 : VV.toString) ? VV.toString() : void 0
    }
    const xV = "sessionStorage",
      HV = "localStorage";

    function mV(VV) {
      try {
        let XV;
        XV = window[VV];
        const PV = "__faro_storage_test__";
        return XV.setItem(PV, PV), XV.removeItem(PV), !0
      } catch (PV) {
        var XV;
        return null === (XV = TV.internalLogger) || void 0 === XV || XV.info(`Web storage of type ${VV} is not available. Reason: ${PV}`), !1
      }
    }

    function VX(VV, XV) {
      return fX(XV) ? window[XV].getItem(VV) : null
    }

    function XX(VV, XV, PV) {
      if (fX(PV)) try {
        window[PV].setItem(VV, XV)
      } catch (tV) {}
    }

    function PX(VV, XV) {
      fX(XV) && window[XV].removeItem(VV)
    }
    const tX = mV(HV),
      pX = mV(xV);

    function fX(VV) {
      return VV === HV ? tX : VV === xV && pX
    }

    function IX(VV) {
      return IX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, IX(VV)
    }

    function SX(VV) {
      var XV = function(VV, XV) {
        if ("object" != IX(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != IX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == IX(XV) ? XV : XV + ""
    }

    function gX(VV, XV, PV) {
      return (XV = SX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function jX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function ZX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? jX(Object(PV), !0).forEach((function(XV) {
          gX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : jX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function cX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TV;
      var XV, PV, tV;
      const pV = VV.config.sessionTracking,
        fV = null !== (XV = null !== (PV = null === pV || void 0 === pV || null === (tV = pV.sampler) || void 0 === tV ? void 0 : tV.call(pV, {
          metas: VV.metas.value
        })) && void 0 !== PV ? PV : null === pV || void 0 === pV ? void 0 : pV.samplingRate) && void 0 !== XV ? XV : 1,
        IV = "number" === typeof fV ? function(VV) {
          return Math.min(1, Math.max(0, VV))
        }(fV) : 0;
      if (!(IV > 0)) return !1;
      if (1 === IV) return !0;
      try {
        const VV = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === VV || void 0 === VV ? void 0 : VV.getRandomValues)) {
          const XV = new Uint32Array(1);
          return VV.getRandomValues(XV), XV[0] / Math.pow(2, 32) < IV
        }
      } catch (SV) {}
      return Math.random() < IV
    }

    function bX() {
      return Date.now()
    }

    function kX() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function LX() {
      return (new Date).toISOString()
    }

    function TX(VV) {
      return new Date(VV).toISOString()
    }
    const wX = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function nX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const XV = new Uint32Array(VV),
        PV = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === PV || void 0 === PV ? void 0 : PV.getRandomValues) PV.getRandomValues(XV);
      else
        for (let pV = 0; pV < VV; pV++) XV[pV] = Math.floor(4294967296 * Math.random());
      let tV = "";
      for (let pV = 0; pV < VV; pV++) tV += wX[XV[pV] % 59];
      return tV
    }

    function eX(VV, XV) {
      if (VV === XV) return !0;
      if (nV(VV, "number") && isNaN(VV)) return nV(XV, "number") && isNaN(XV);
      const PV = WV(VV),
        tV = WV(XV);
      if (PV !== tV) return !1;
      if (PV && tV) {
        const PV = VV.length;
        if (PV !== XV.length) return !1;
        for (let tV = PV; 0 !== tV--;)
          if (!eX(VV[tV], XV[tV])) return !1;
        return !0
      }
      const pV = KV(VV),
        fV = KV(XV);
      if (pV !== fV) return !1;
      if (VV && XV && pV && fV) {
        const PV = Object.keys(VV),
          tV = Object.keys(XV);
        if (PV.length !== tV.length) return !1;
        for (let VV of PV)
          if (!tV.includes(VV)) return !1;
        for (let pV of PV)
          if (!eX(VV[pV], XV[pV])) return !1;
        return !0
      }
      return !1
    }
    const sX = "click",
      YX = "navigation",
      UX = "view_changed",
      CX = "session_start",
      lX = "session_resume",
      EX = "session_extend",
      OX = "service_name_override",
      FX = "route_change";

    function KX() {
      let {
        sessionId: VV,
        started: XV,
        lastActivity: PV,
        isSampled: tV = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, pV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TV;
      var fV;
      const IV = bX(),
        SV = null === (fV = pV.config) || void 0 === fV || null === (fV = fV.sessionTracking) || void 0 === fV ? void 0 : fV.generateSessionId;
      return null == VV && (VV = "function" === typeof SV ? SV() : nX()), {
        sessionId: VV,
        lastActivity: null !== PV && void 0 !== PV ? PV : IV,
        started: null !== XV && void 0 !== XV ? XV : IV,
        isSampled: tV
      }
    }

    function rX(VV) {
      if (null == VV) return !1;
      const XV = bX();
      return XV - VV.started < 144e5 && XV - VV.lastActivity < IV
    }

    function WX(VV) {
      let {
        fetchUserSession: XV,
        storeUserSession: PV,
        adoptSession: tV,
        updateInterval: pV = 0
      } = VV, SV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TV, gV = 0;
      return function() {
        let {
          forceSessionExtend: VV = !1,
          refreshActivity: jV = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ZV, cV;
        if (!XV || !PV) return;
        const bV = bX();
        if (!VV && bV < gV && gV - bV <= pV) return;
        const kV = SV.config.sessionTracking,
          LV = null === kV || void 0 === kV ? void 0 : kV.persistent;
        if (LV && !tX || !LV && !pX) return;
        const TV = XV();
        if (gV = Math.min(bV + pV, (null !== (ZV = null === TV || void 0 === TV ? void 0 : TV.started) && void 0 !== ZV ? ZV : bV) + fV, (null !== (cV = null === TV || void 0 === TV ? void 0 : TV.lastActivity) && void 0 !== cV ? cV : bV) + IV), !1 === VV && rX(TV)) {
          var wV;
          jV && PV(ZX(ZX({}, TV), {}, {
            lastActivity: bV
          }));
          const VV = null === (wV = SV.metas.value.session) || void 0 === wV ? void 0 : wV.id;
          null != tV && null != TV.sessionMeta && TV.sessionId !== VV && tV(TV.sessionMeta)
        } else {
          var nV, eV, sV;
          let VV = aX(KX({
            isSampled: cX(SV)
          }, SV), TV, SV);
          gV = bV + pV, PV(VV), null === (nV = SV.api) || void 0 === nV || nV.setSession(VV.sessionMeta), null === kV || void 0 === kV || null === (eV = kV.onSessionChange) || void 0 === eV || eV.call(kV, null !== (sV = null === TV || void 0 === TV ? void 0 : TV.sessionMeta) && void 0 !== sV ? sV : null, VV.sessionMeta)
        }
      }
    }

    function dX(VV) {
      let XV, {
          fetchUserSession: PV,
          storeUserSession: tV,
          updateInterval: pV = 0
        } = VV,
        fV = 0;
      return VV => {
        const IV = bX();
        if (VV === XV && IV < fV && fV - IV <= pV) return;
        XV = VV, fV = IV + pV;
        const SV = PV();
        (null === SV || void 0 === SV ? void 0 : SV.sessionId) === VV && rX(SV) && tV(ZX(ZX({}, SV), {}, {
          lastActivity: IV
        }))
      }
    }

    function aX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TV;
      var tV, pV, fV, IV, SV, gV;
      const jV = ZX(ZX({}, VV), {}, {
          sessionMeta: {
            id: VV.sessionId,
            attributes: zX(ZX(ZX(ZX({}, null === (tV = PV.config.sessionTracking) || void 0 === tV || null === (tV = tV.session) || void 0 === tV ? void 0 : tV.attributes), null !== (pV = null === (fV = PV.metas.value.session) || void 0 === fV ? void 0 : fV.attributes) && void 0 !== pV ? pV : {}), {}, {
              isSampled: VV.isSampled.toString()
            }))
          }
        }),
        ZV = null !== (IV = null === (SV = PV.metas.value.session) || void 0 === SV ? void 0 : SV.overrides) && void 0 !== IV ? IV : null === XV || void 0 === XV || null === (gV = XV.sessionMeta) || void 0 === gV ? void 0 : gV.overrides;
      RV(ZV) || (jV.sessionMeta.overrides = ZV);
      const cV = null === XV || void 0 === XV ? void 0 : XV.sessionId;
      return null != cV && (jV.sessionMeta.attributes.previousSession = cV), jV
    }

    function iX(VV) {
      let {
        fetchUserSession: XV,
        storeUserSession: PV
      } = VV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TV, pV = !1;
      return function(VV) {
        if (pV) return;
        const fV = VV.session,
          IV = XV();
        let SV = null === fV || void 0 === fV ? void 0 : fV.id;
        const gV = null === fV || void 0 === fV ? void 0 : fV.attributes,
          jV = null === fV || void 0 === fV ? void 0 : fV.overrides,
          ZV = null === IV || void 0 === IV ? void 0 : IV.sessionMeta,
          cV = null === ZV || void 0 === ZV ? void 0 : ZV.overrides,
          bV = !!jV && !eX(jV, cV),
          kV = !!gV && !eX(gV, null === ZV || void 0 === ZV ? void 0 : ZV.attributes);
        if (fV && SV !== (null === IV || void 0 === IV ? void 0 : IV.sessionId) || kV || bV) {
          var LV, TV;
          const VV = null != IV && SV === IV.sessionId,
            XV = aX(VV ? IV : KX({
              sessionId: SV,
              isSampled: cX(tV)
            }, tV), IV, tV),
            fV = null === IV || void 0 === IV || null === (LV = IV.sessionMeta) || void 0 === LV || null === (LV = LV.attributes) || void 0 === LV ? void 0 : LV.previousSession;
          VV && null != fV && fV !== XV.sessionId && (XV.sessionMeta.attributes.previousSession = fV), (null === (TV = XV.sessionMeta.attributes) || void 0 === TV ? void 0 : TV.previousSession) === XV.sessionId && delete XV.sessionMeta.attributes.previousSession, PV(XV),
            function(VV, XV) {
              let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var pV, fV, IV;
              if (!XV) return;
              const SV = PV.serviceName,
                gV = null !== (pV = null !== (fV = tV.serviceName) && void 0 !== fV ? fV : null === (IV = VV.metas.value.app) || void 0 === IV ? void 0 : IV.name) && void 0 !== pV ? pV : "";
              SV && SV !== gV && VV.api.pushEvent(OX, {
                serviceName: SV,
                previousServiceName: gV
              })
            }(tV, bV, jV, cV), pV = !0;
          try {
            tV.api.setSession(XV.sessionMeta)
          } finally {
            pV = !1
          }
        }
      }
    }

    function zX(VV) {
      const XV = {};
      for (const PV of Object.keys(VV)) {
        const tV = VV[PV];
        void 0 !== tV && (XV[PV] = tV)
      }
      return XV
    }

    function uX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== VV && void 0 !== VV ? VV : {}, function() {
        const VV = new WeakSet;
        return function(XV, PV) {
          if (KV(PV) && null !== PV) {
            if (VV.has(PV)) return null;
            VV.add(PV)
          }
          return PV
        }
      }())
    }

    function vX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const XV = {};
      for (const [PV, tV] of Object.entries(VV)) XV[PV] = KV(tV) && null !== tV ? uX(tV) : String(tV);
      return XV
    }
    var DX = class VV {
      constructor() {
        var XV = this;
        let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TV;
        this.context = PV, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = VV => {
          this.adopting = !0;
          try {
            var XV;
            null === (XV = this.context.api) || void 0 === XV || XV.setSession(VV)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: VV = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return XV.updateUserSession({
            refreshActivity: VV
          })
        }, this.recordActivity = dX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: SV
        }), this.updateUserSession = WX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: SV
        }, PV), this.init()
      }
      static removeUserSession() {
        PX(pV, VV.storageTypeLocal)
      }
      static storeUserSession(XV) {
        XX(pV, uX(XV), VV.storageTypeLocal)
      }
      static fetchUserSession() {
        const XV = VX(pV, VV.storageTypeLocal);
        return XV ? JSON.parse(XV) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var VV;
            this.updateSession({
              refreshActivity: !1
            });
            const XV = null === (VV = this.context.api) || void 0 === VV || null === (VV = VV.getSession()) || void 0 === VV ? void 0 : VV.id;
            XV && this.recordActivity(XV)
          }
        })), this.context.metas.addListener(iX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession
        }, this.context))
      }
    };
    DX.storageTypeLocal = HV;
    var BX = class VV {
      constructor() {
        var XV = this;
        let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TV;
        this.context = PV, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: VV = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return XV.updateUserSession({
            refreshActivity: VV
          })
        }, this.recordActivity = dX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: SV
        }), this.updateUserSession = WX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession,
          updateInterval: SV
        }, PV), this.init()
      }
      static removeUserSession() {
        PX(pV, VV.storageTypeSession)
      }
      static storeUserSession(XV) {
        XX(pV, uX(XV), VV.storageTypeSession)
      }
      static fetchUserSession() {
        const XV = VX(pV, VV.storageTypeSession);
        return XV ? JSON.parse(XV) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var VV;
            this.updateSession({
              refreshActivity: !1
            });
            const XV = null === (VV = this.context.api) || void 0 === VV || null === (VV = VV.getSession()) || void 0 === VV ? void 0 : VV.id;
            XV && this.recordActivity(XV)
          }
        })), this.context.metas.addListener(iX({
          fetchUserSession: VV.fetchUserSession,
          storeUserSession: VV.storeUserSession
        }, this.context))
      }
    };
    BX.storageTypeSession = xV;
    const QX = new WeakMap;

    function oX(VV) {
      let XV = QX.get(VV);
      if (!XV) {
        let PV = [],
          tV = [];
        XV = {
          addSessionUpdateListener: VV => {
            PV.push(VV)
          },
          removeSessionUpdateListener: VV => {
            PV = PV.filter((XV => XV !== VV))
          },
          notifySessionUpdate: VV => {
            PV.forEach((XV => XV(VV)))
          },
          shouldCapture: () => tV.every((VV => VV())),
          addCaptureFilter: VV => {
            tV.push(VV)
          },
          removeCaptureFilter: VV => {
            tV = tV.filter((XV => XV !== VV))
          }
        }, QX.set(VV, XV)
      }
      return XV
    }
    var hX = class {
      constructor(VV, XV, PV) {
        this.metas = VV, this.transports = XV, this.onActivate = PV, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = VV => {
          var XV, PV, tV;
          const pV = this.pending;
          var fV, IV;
          if ("overrides" === VV.type) return void(this.pending = {
            reset: null !== (fV = null === pV || void 0 === pV ? void 0 : pV.reset) && void 0 !== fV && fV,
            inheritOverrides: null === (IV = null === pV || void 0 === pV ? void 0 : pV.inheritOverrides) || void 0 === IV || IV,
            session: ZX(ZX({}, null === pV || void 0 === pV ? void 0 : pV.session), {}, {
              overrides: ZX(ZX({}, null === pV || void 0 === pV ? void 0 : pV.session.overrides), VV.overrides)
            })
          });
          const SV = VV.session,
            gV = RV(SV) || null != SV && "id" in SV && !SV.id,
            jV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.overrides) && void 0 !== XV ? XV : null === pV || void 0 === pV ? void 0 : pV.session.overrides;
          this.pending = {
            reset: gV || !(null === SV || void 0 === SV ? void 0 : SV.id) && null !== (PV = null === pV || void 0 === pV ? void 0 : pV.reset) && void 0 !== PV && PV,
            inheritOverrides: !(!VV.overrides && void 0 !== (null === SV || void 0 === SV ? void 0 : SV.overrides)) && (null === (tV = null === pV || void 0 === pV ? void 0 : pV.inheritOverrides) || void 0 === tV || tV),
            session: {
              id: null === SV || void 0 === SV ? void 0 : SV.id,
              attributes: (null === SV || void 0 === SV ? void 0 : SV.attributes) && ZX({}, SV.attributes),
              overrides: VV.overrides ? ZX(ZX({}, null === pV || void 0 === pV ? void 0 : pV.session.overrides), VV.overrides) : jV && ZX({}, jV)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var VV, XV;
        this.waiting = !0, oX(this.metas).addSessionUpdateListener(this.recordUpdate), oX(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (VV = (XV = this.metas).addCaptureListener) || void 0 === VV || VV.call(XV, this.activate), this.activate()
      }
      destroy() {
        var VV, XV;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), oX(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (VV = (XV = this.metas).removeCaptureListener) || void 0 === VV || VV.call(XV, this.activate), oX(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function qX(VV) {
      return (null === VV || void 0 === VV ? void 0 : VV.persistent) ? DX : BX
    }

    function GX() {}
    let JX = function(VV) {
      return VV[VV.OFF = 0] = "OFF", VV[VV.ERROR = 1] = "ERROR", VV[VV.WARN = 2] = "WARN", VV[VV.INFO = 3] = "INFO", VV[VV.VERBOSE = 4] = "VERBOSE", VV
    }({});
    const NX = {
        debug: GX,
        error: GX,
        info: GX,
        prefix: "Faro",
        warn: GX
      },
      RX = 1;

    function MX(VV) {
      return MX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, MX(VV)
    }

    function AX(VV) {
      var XV = function(VV, XV) {
        if ("object" != MX(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != MX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == MX(XV) ? XV : XV + ""
    }

    function yX(VV, XV, PV) {
      return (XV = AX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function xX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function HX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? xX(Object(PV), !0).forEach((function(XV) {
          yX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : xX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }
    const mX = HX({}, console);
    var VP = class {
        constructor() {
          this.unpatchedConsole = mX, this.internalLogger = NX, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.internalLogger.debug(`${this.name}\n`, ...XV)
        }
        logInfo() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.internalLogger.info(`${this.name}\n`, ...XV)
        }
        logWarn() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.internalLogger.warn(`${this.name}\n`, ...XV)
        }
        logError() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.internalLogger.error(`${this.name}\n`, ...XV)
        }
      },
      XP = class extends VP {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const PP = "2.12.1";
    var tP = class extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = PP, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(VV) {
        var XV;
        const PV = VV.session;
        if (PV && PV.id !== (null === (XV = this.notifiedSession) || void 0 === XV ? void 0 : XV.id)) {
          var tV;
          if (this.isAdoptingSession()) return void(this.notifiedSession = PV);
          if (this.notifiedSession && this.notifiedSession.id === (null === (tV = PV.attributes) || void 0 === tV ? void 0 : tV.previousSession)) return this.api.pushEvent(EX, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = PV);
          this.notifiedSession = PV, this.api.pushEvent(CX, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(VV, XV, PV) {
        const tV = null === PV || void 0 === PV ? void 0 : PV.session;
        let pV, fV, IV = VV.fetchUserSession();
        if (XV.persistent && XV.maxSessionPersistenceTime && IV) {
          const VV = bX();
          IV.lastActivity < VV - XV.maxSessionPersistenceTime && (DX.removeUserSession(), IV = null)
        }
        const SV = rX(IV);
        if ((null === PV || void 0 === PV ? void 0 : PV.reset) || !SV || (null === tV || void 0 === tV ? void 0 : tV.id) && tV.id !== (null === IV || void 0 === IV ? void 0 : IV.sessionId)) {
          var gV, jV, ZV, cV, bV, kV;
          fV = KX({
            sessionId: (null === PV || void 0 === PV ? void 0 : PV.reset) ? void 0 : null !== (gV = null === tV || void 0 === tV ? void 0 : tV.id) && void 0 !== gV ? gV : null === (jV = XV.session) || void 0 === jV ? void 0 : jV.id,
            isSampled: cX(this)
          }, this);
          const VV = fV.sessionId,
            LV = PV && SV ? null === IV || void 0 === IV || null === (ZV = IV.sessionMeta) || void 0 === ZV ? void 0 : ZV.overrides : void 0,
            TV = LV ? ZX(ZX({}, null === (cV = XV.session) || void 0 === cV ? void 0 : cV.overrides), LV) : null === (bV = XV.session) || void 0 === bV ? void 0 : bV.overrides;
          fV.sessionMeta = ZX({
            id: VV,
            attributes: ZX({
              isSampled: fV.isSampled.toString()
            }, null === (kV = XV.session) || void 0 === kV ? void 0 : kV.attributes)
          }, TV ? {
            overrides: TV
          } : {}), pV = CX
        } else {
          var LV, TV;
          const VV = null === IV || void 0 === IV ? void 0 : IV.sessionId;
          fV = KX({
            sessionId: VV,
            isSampled: IV.isSampled || !1,
            started: null === IV || void 0 === IV ? void 0 : IV.started
          }, this);
          const PV = null === IV || void 0 === IV ? void 0 : IV.sessionMeta,
            tV = ZX(ZX({}, null === (LV = XV.session) || void 0 === LV ? void 0 : LV.overrides), null === PV || void 0 === PV ? void 0 : PV.overrides);
          fV.sessionMeta = ZX(ZX({}, XV.session), {}, {
            id: VV,
            attributes: ZX(ZX(ZX({}, null === (TV = XV.session) || void 0 === TV ? void 0 : TV.attributes), null === PV || void 0 === PV ? void 0 : PV.attributes), {}, {
              isSampled: fV.isSampled.toString()
            }),
            overrides: tV
          }), pV = lX
        }
        var wV;
        if (tV && (fV.sessionMeta = ZX(ZX({}, fV.sessionMeta), {}, {
            attributes: ZX(ZX(ZX({}, null === (wV = fV.sessionMeta) || void 0 === wV ? void 0 : wV.attributes), tV.attributes), {}, {
              isSampled: fV.isSampled.toString()
            })
          }), tV.overrides)) {
          const VV = (null === PV || void 0 === PV ? void 0 : PV.inheritOverrides) ? ZX(ZX({}, fV.sessionMeta.overrides), tV.overrides) : tV.overrides;
          Object.keys(VV).length > 0 ? fV.sessionMeta.overrides = VV : delete fV.sessionMeta.overrides
        }
        return {
          initialSession: fV,
          lifecycleType: pV
        }
      }
      registerBeforeSendHook(VV) {
        var XV;
        this.beforeSendHook = XV => {
          var PV, tV;
          const pV = null === (PV = XV.meta.session) || void 0 === PV ? void 0 : PV.id;
          pV && !this.transports.isPaused() && VV(pV);
          const fV = null === (tV = XV.meta.session) || void 0 === tV ? void 0 : tV.attributes;
          if (fV && "true" === (null === fV || void 0 === fV ? void 0 : fV.isSampled)) {
            var IV;
            let VV = JSON.parse(JSON.stringify(XV));
            const PV = null === (IV = VV.meta.session) || void 0 === IV ? void 0 : IV.attributes;
            var SV;
            if (null === PV || void 0 === PV || delete PV.isSampled, 0 === Object.keys(null !== PV && void 0 !== PV ? PV : {}).length) null === (SV = VV.meta.session) || void 0 === SV || delete SV.attributes;
            return VV
          }
          return null
        }, null === (XV = this.transports) || void 0 === XV || XV.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var VV;
        this.logDebug("init session instrumentation");
        const XV = document.prerendering;
        var PV;
        if ((null === (VV = this.config.sessionTracking) || void 0 === VV ? void 0 : VV.enabled) && (XV || this.prerenderSession)) return null !== (PV = this.prerenderSession) && void 0 !== PV || (this.prerenderSession = new hX(this.metas, this.transports, (VV => {
          this.prerenderSession = void 0, this.initializeSession(VV)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(VV) {
        const XV = this.config.sessionTracking;
        if (null === XV || void 0 === XV ? void 0 : XV.enabled) {
          var PV, tV;
          const pV = qX(XV),
            fV = new pV(this);
          this.isAdoptingSession = fV.isAdopting, this.registerBeforeSendHook(fV.recordActivity);
          const {
            initialSession: IV,
            lifecycleType: SV
          } = this.createInitialSession(pV, XV, VV);
          pV.storeUserSession(IV);
          const gV = IV.sessionMeta;
          this.notifiedSession = gV, this.api.setSession(gV), this.captureListener = () => {
            this.transports.isPaused() || fV.updateSession({
              refreshActivity: !1
            })
          }, null === (PV = (tV = this.metas).addCaptureListener) || void 0 === PV || PV.call(tV, this.captureListener), SV === CX && this.api.pushEvent(CX, {}, void 0, {
            skipDedupe: !0
          }), SV === lX && this.api.pushEvent(lX, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var VV, XV, PV;
        (null === (VV = this.prerenderSession) || void 0 === VV || VV.destroy(), this.captureListener) && (null === (XV = (PV = this.metas).removeCaptureListener) || void 0 === XV || XV.call(PV, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function pP(VV, XV, PV, tV) {
      const pV = {
        filename: VV || document.location.href,
        function: XV || "?"
      };
      return void 0 !== PV && (pV.lineno = PV), void 0 !== tV && (pV.colno = tV), pV
    }
    const fP = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      IP = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      SP = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      gP = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      jP = "safari-extension",
      ZP = "safari-web-extension",
      cP = /Minified React error #\d+;/i;

    function bP(VV, XV) {
      const PV = null === VV || void 0 === VV ? void 0 : VV.includes(jP),
        tV = !PV && (null === VV || void 0 === VV ? void 0 : VV.includes("safari-web-extension"));
      return PV || tV ? [(null === VV || void 0 === VV ? void 0 : VV.includes("@")) ? VV.split("@")[0] : VV, PV ? `${jP}:${XV}` : `${ZP}:${XV}`] : [VV, XV]
    }
    const kP = 1024;

    function LP(VV) {
      let XV = [];
      VV.stacktrace ? XV = VV.stacktrace.split("\n").filter(((VV, XV) => XV % 2 === 0)) : VV.stack && (XV = VV.stack.split("\n"));
      const PV = XV.reduce(((XV, PV, tV) => {
        if (PV.length > kP) return XV;
        let pV, fV, IV, SV, gV;
        if (pV = fP.exec(PV)) {
          if (fV = pV[1], IV = pV[2], SV = pV[3], gV = pV[4], null === IV || void 0 === IV ? void 0 : IV.startsWith("eval")) {
            const VV = IP.exec(IV);
            VV && (IV = VV[1], SV = VV[2], gV = VV[3])
          }
          IV = (null === IV || void 0 === IV ? void 0 : IV.startsWith("address at ")) ? IV.substring(11) : IV, [fV, IV] = bP(fV, IV)
        } else if (pV = SP.exec(PV)) {
          if (fV = pV[1], IV = pV[3], SV = pV[4], gV = pV[5], IV && IV.includes(" > eval")) {
            const VV = gP.exec(IV);
            VV && (fV = fV || "eval", IV = VV[1], SV = VV[2])
          } else 0 === tV && !gV && lV(VV.columnNumber) && (gV = String(VV.columnNumber + 1));
          [fV, IV] = bP(fV, IV)
        }
        return (IV || fV) && XV.push(pP(IV, fV, SV ? Number(SV) : void 0, gV ? Number(gV) : void 0)), XV
      }), []);
      return cP.test(VV.message) ? PV.slice(1) : PV
    }

    function TP(VV) {
      return {
        frames: LP(VV)
      }
    }
    const wP = "http-request-start",
      nP = "http-request-end";
    var eP = class VV {
      constructor() {
        this.subscribers = []
      }
      subscribe(VV) {
        return this.subscribers.push(VV), {
          unsubscribe: () => this.unsubscribe(VV)
        }
      }
      unsubscribe(VV) {
        this.subscribers = this.subscribers.filter((XV => XV !== VV))
      }
      notify(VV) {
        this.subscribers.forEach((XV => XV(VV)))
      }
      first() {
        const XV = new VV,
          PV = VV => {
            XV.notify(VV), tV.unsubscribe()
          },
          tV = this.subscribe(PV),
          pV = XV.unsubscribe.bind(XV);
        return this.withUnsubscribeOverride(XV, pV, PV)
      }
      takeWhile(XV) {
        const PV = new VV,
          tV = VV => {
            XV(VV) ? PV.notify(VV) : PV.unsubscribe(tV)
          };
        this.subscribe(tV);
        const pV = PV.unsubscribe.bind(PV);
        return this.withUnsubscribeOverride(PV, pV, tV)
      }
      filter(XV) {
        const PV = new VV,
          tV = VV => {
            XV(VV) && PV.notify(VV)
          };
        this.subscribe(tV);
        const pV = PV.unsubscribe.bind(PV);
        return this.withUnsubscribeOverride(PV, pV, tV)
      }
      merge() {
        const XV = new VV,
          PV = [];
        for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
        pV.forEach((VV => {
          const tV = VV.subscribe((VV => {
            XV.notify(VV)
          }));
          PV.push(tV)
        }));
        const IV = XV.unsubscribeAll.bind(XV);
        return XV.unsubscribe = () => {
          PV.forEach((VV => VV.unsubscribe())), IV()
        }, XV
      }
      withUnsubscribeOverride(VV, XV, PV) {
        return VV.unsubscribe = VV => {
          XV(VV), this.unsubscribe(PV)
        }, VV
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let sP = function(VV) {
      return VV.TRACE = "trace", VV.DEBUG = "debug", VV.INFO = "info", VV.LOG = "log", VV.WARN = "warn", VV.ERROR = "error", VV
    }({});
    const YP = "log",
      UP = ["trace", "debug", "info", "log", "warn", "error"];
    let CP, lP = !1;
    const EP = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      OP = "Error",
      FP = VV => VV.map((VV => KV(VV) ? uX(VV) : String(VV))).join(" ");

    function KP(VV) {
      let XV, PV, tV, pV, fV = [];
      if (BV(VV) && VV.error) XV = VV.error.message, PV = VV.error.name, fV = LP(VV.error);
      else if ((tV = QV(VV)) || oV(VV)) {
        const {
          name: pV,
          message: fV
        } = VV;
        PV = null !== pV && void 0 !== pV ? pV : tV ? "DOMError" : "DOMException", XV = fV ? `${PV}: ${fV}` : PV
      } else DV(VV) ? (PV = VV.name, XV = VV.message, fV = LP(VV)) : (KV(VV) || (pV = uV(VV))) && (PV = pV ? VV.constructor.name : void 0, XV = `Non-Error exception captured with keys: ${Object.keys(VV)}`);
      return [XV, PV, fV]
    }

    function rP(VV) {
      const [XV, PV, tV, pV, fV] = VV;
      let IV, SV, gV = [];
      const jV = CV(XV),
        ZV = pP(PV, "?", tV, pV);
      return fV || !jV ? ([IV, SV, gV] = KP(null !== fV && void 0 !== fV ? fV : XV), 0 === gV.length && (gV = [ZV])) : jV && ([IV, SV] = function(VV) {
        var XV, PV;
        const tV = VV.match(EP),
          pV = null !== (XV = null === tV || void 0 === tV ? void 0 : tV[1]) && void 0 !== XV ? XV : OP;
        return [null !== (PV = null === tV || void 0 === tV ? void 0 : tV[2]) && void 0 !== PV ? PV : VV, pV]
      }(XV), gV = [ZV]), {
        value: IV,
        type: SV,
        stackFrames: gV
      }
    }

    function WP(VV, XV) {
      return DV(VV[0]) ? rP(VV) : {
        value: XV(VV)
      }
    }
    const dP = VV => VV.map((VV => {
      try {
        return String(VV)
      } catch (XV) {
        return ""
      }
    })).join(" ");
    var aP = class VV extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = PP, this.errorSerializer = dP
      }
      initialize() {
        var XV, PV;
        const tV = this.config.consoleInstrumentation,
          pV = (null === tV || void 0 === tV ? void 0 : tV.serializeErrors) || !!(null === tV || void 0 === tV ? void 0 : tV.errorSerializer);
        this.errorSerializer = pV ? null !== (XV = null === tV || void 0 === tV ? void 0 : tV.errorSerializer) && void 0 !== XV ? XV : FP : dP;
        const fV = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.disabledLevels) && void 0 !== PV ? PV : VV.defaultDisabledLevels,
          IV = function(VV) {
            if (CP || (CP = new eP), !lP) {
              const XV = null !== VV && void 0 !== VV ? VV : mX;
              UP.forEach((VV => {
                console[VV] = function() {
                  for (var PV, tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
                  CP.notify({
                    type: "console",
                    level: VV,
                    args: pV
                  }), null === (PV = XV[VV]) || void 0 === PV || PV.apply(console, pV)
                }
              })), lP = !0
            }
            return CP
          }(this.unpatchedConsole);
        this.subscription = IV.subscribe((XV => {
          let {
            level: PV,
            args: pV
          } = XV;
          if (!fV.includes(PV)) try {
            if (PV !== sP.ERROR || (null === tV || void 0 === tV ? void 0 : tV.consoleErrorAsLog))
              if (PV === sP.ERROR && (null === tV || void 0 === tV ? void 0 : tV.consoleErrorAsLog)) {
                const {
                  value: XV,
                  type: tV,
                  stackFrames: fV
                } = WP(pV, this.errorSerializer);
                this.api.pushLog(XV ? [VV.consoleErrorPrefix + XV] : pV, {
                  level: PV,
                  context: {
                    value: null !== XV && void 0 !== XV ? XV : "",
                    type: null !== tV && void 0 !== tV ? tV : "",
                    stackFrames: (null === fV || void 0 === fV ? void 0 : fV.length) ? FP(fV) : ""
                  }
                })
              } else this.api.pushLog(pV, {
                level: PV
              });
            else {
              const {
                value: XV,
                type: PV,
                stackFrames: tV
              } = WP(pV, this.errorSerializer);
              if (XV && !PV && !tV) return void this.api.pushError(new Error(VV.consoleErrorPrefix + XV));
              this.api.pushError(new Error(VV.consoleErrorPrefix + XV), {
                type: PV,
                stackFrames: tV
              })
            }
          } catch (IV) {
            this.logError(IV)
          }
        }))
      }
      destroy() {
        var VV;
        null === (VV = this.subscription) || void 0 === VV || VV.unsubscribe(), this.subscription = void 0
      }
    };
    aP.defaultDisabledLevels = [sP.DEBUG, sP.TRACE, sP.LOG], aP.consoleErrorPrefix = "console.error: ";
    const iP = [];
    var zP = class extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = PP
      }
      initialize() {
        this.logDebug("Initializing"),
          function(VV) {
            const XV = window.onerror;
            window.onerror = function() {
              for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
              try {
                const {
                  value: XV,
                  type: PV,
                  stackFrames: pV
                } = rP(tV), fV = tV[4];
                if (XV) {
                  const tV = {
                    type: PV,
                    stackFrames: pV
                  };
                  null != fV && (tV.originalError = fV), VV.pushError(new Error(XV), tV)
                }
              } finally {
                null === XV || void 0 === XV || XV.apply(window, tV)
              }
            }
          }(this.api),
          function(VV) {
            const XV = XV => {
              var PV;
              let tV, pV, fV = XV;
              if (fV.reason) fV = XV.reason;
              else if (null === (PV = XV.detail) || void 0 === PV ? void 0 : PV.reason) {
                var IV;
                fV = null === (IV = XV.detail) || void 0 === IV ? void 0 : IV.reason
              }
              let SV = [];
              iV(fV) ? (tV = `Non-Error promise rejection captured with value: ${String(fV)}`, pV = "UnhandledRejection") : [tV, pV, SV] = KP(fV), tV && VV.pushError(new Error(tV), {
                type: pV,
                stackFrames: SV
              })
            };
            window.addEventListener("unhandledrejection", XV), iP.push(XV)
          }(this.api)
      }
    };
    const uP = "unknown";
    var vP = class extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = PP, this.waitingForActivation = !1, this.sendViewChangedEvent = VV => {
          var XV;
          if (this.waitingForActivation || document.prerendering) return;
          const PV = VV.view;
          if (PV && PV.name !== (null === (XV = this.notifiedView) || void 0 === XV ? void 0 : XV.name)) {
            var tV, pV, fV;
            const VV = null !== (tV = null === (pV = this.notifiedView) || void 0 === pV ? void 0 : pV.name) && void 0 !== tV ? tV : uP;
            this.notifiedView = PV, this.api.pushEvent(UX, {
              fromView: VV,
              toView: null !== (fV = PV.name) && void 0 !== fV ? fV : uP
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
    class DP {
      t;
      o = 0;
      i = [];
      l(VV) {
        if (VV.hadRecentInput) return;
        const XV = this.i[0],
          PV = this.i.at(-1);
        this.o && XV && PV && VV.startTime - PV.startTime < 1e3 && VV.startTime - XV.startTime < 5e3 ? (this.o += VV.value, this.i.push(VV)) : (this.o = VV.value, this.i = [VV]), this.t?.(VV)
      }
    }
    const BP = () => {
        const VV = performance.getEntriesByType("navigation")[0];
        if (VV && VV.responseStart > 0 && VV.responseStart < performance.now()) return VV
      },
      QP = VV => {
        if ("loading" === document.readyState) return "loading";
        const XV = BP();
        if (XV) {
          if (VV < XV.domInteractive) return "loading";
          if (0 === XV.domContentLoadedEventStart || VV < XV.domContentLoadedEventStart) return "dom-interactive";
          if (0 === XV.domComplete || VV < XV.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      oP = VV => {
        const XV = VV.nodeName;
        return 1 === VV.nodeType ? XV.toLowerCase() : XV.toUpperCase().replace(/^#/, "")
      },
      hP = VV => {
        let XV = "";
        try {
          for (; 9 !== VV?.nodeType;) {
            const PV = VV,
              tV = PV.id ? "#" + PV.id : [oP(PV), ...Array.from(PV.classList ?? []).sort()].join(".");
            if (XV.length + tV.length > 99) return XV || tV;
            if (XV = XV ? tV + ">" + XV : tV, PV.id) break;
            VV = PV.parentNode
          }
        } catch {}
        return XV
      },
      qP = new WeakMap;

    function GP(VV, XV) {
      let PV = qP.get(XV);
      return PV || (PV = new WeakMap, qP.set(XV, PV)), PV.get(VV) || PV.set(VV, new XV), PV.get(VV)
    }
    let JP = -1;
    const NP = () => JP,
      RP = VV => {
        addEventListener("pageshow", (XV => {
          XV.persisted && (JP = XV.timeStamp, VV(XV))
        }), !0)
      },
      MP = (VV, XV, PV, tV) => {
        let pV, fV;
        return IV => {
          XV.value >= 0 && (IV || tV) && (fV = XV.value - (pV ?? 0), (fV || void 0 === pV) && (pV = XV.value, XV.delta = fV, XV.rating = ((VV, XV) => VV > XV[1] ? "poor" : VV > XV[0] ? "needs-improvement" : "good")(XV.value, PV), VV(XV)))
        }
      },
      AP = VV => {
        requestAnimationFrame((() => requestAnimationFrame((() => VV()))))
      },
      yP = () => BP()?.activationStart ?? 0;
    let xP = -1;
    const HP = new Set,
      mP = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Vt = VV => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === VV.type)
            for (const VV of HP) VV();
          isFinite(xP) || (xP = "visibilitychange" === VV.type ? VV.timeStamp : 0, removeEventListener("prerenderingchange", Vt, !0))
        }
      },
      Xt = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (xP = 1 / 0), xP < 0) {
          const VV = yP(),
            XV = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((XV => "hidden" === XV.name && XV.startTime >= VV))?.startTime;
          xP = XV ?? mP(), addEventListener("visibilitychange", Vt, !0), addEventListener("prerenderingchange", Vt, !0), RP((() => {
            setTimeout((() => {
              xP = mP()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return xP
          },
          onHidden(VV) {
            HP.add(VV)
          }
        }
      },
      Pt = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = arguments.length > 4 ? arguments[4] : void 0,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          IV = arguments.length > 6 ? arguments[6] : void 0;
        const SV = BP(),
          gV = SV?.navigationId || 0;
        let jV = "navigate";
        return PV ? jV = PV : NP() >= 0 ? jV = "back-forward-cache" : SV && (document.prerendering || yP() > 0 ? jV = "prerender" : document.wasDiscarded ? jV = "restore" : SV.type && (jV = SV.type.replace(/_/g, "-"))), {
          name: VV,
          value: XV,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: jV,
          navigationId: tV || gV,
          navigationInteractionId: pV,
          navigationURL: fV || SV?.name,
          navigationStartTime: IV || 0
        }
      },
      tt = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const tV = VV.filter((VV => PerformanceObserver.supportedEntryTypes.includes(VV)));
          if (tV.length > 0) {
            const VV = new PerformanceObserver((VV => {
              queueMicrotask((() => {
                const PV = VV.getEntries();
                tV.length > 1 && PV.sort(((VV, XV) => VV.startTime + VV.duration - (XV.startTime + XV.duration))), XV(PV)
              }))
            }));
            for (const XV of tV) VV.observe({
              type: XV,
              buffered: !0,
              ...PV
            });
            return VV
          }
        } catch {}
      },
      pt = VV => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && VV && VV.reportSoftNavs,
      ft = (VV, XV) => {
        if (VV.set(XV.navigationId, XV), VV.size > 2) {
          const XV = VV.keys().next().value;
          void 0 !== XV && VV.delete(XV)
        }
      },
      It = VV => {
        let XV = !1;
        return () => {
          XV || (VV(), XV = !0)
        }
      };
    class St {
      u
    }
    const gt = VV => {
        document.prerendering ? addEventListener("prerenderingchange", VV, !0) : VV()
      },
      jt = [1800, 3e3],
      Zt = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = pt(XV);
        gt((() => {
          const tV = GP(XV, St),
            pV = Xt();
          let fV, IV = Pt("FCP");
          const SV = tt(["paint"], (VV => {
            for (const XV of VV) "first-contentful-paint" === XV.name && (SV.disconnect(), XV.startTime < pV.firstHiddenTime && (IV.value = Math.max(XV.startTime - yP(), 0), IV.entries.push(XV), IV.navigationId = XV.navigationId || IV.navigationId, fV(!0)))
          }));
          SV && (fV = MP(VV, IV, jt, XV.reportAllChanges), RP((PV => {
            IV = Pt("FCP", -1, "back-forward-cache", IV.navigationId, IV.navigationInteractionId, IV.navigationURL, NP()), fV = MP(VV, IV, jt, XV.reportAllChanges), AP((() => {
              IV.value = performance.now() - PV.timeStamp, fV(!0)
            }))
          }))), PV && tt(["soft-navigation"], (PV => {
            PV.forEach((PV => {
              tV.u && PV.navigationId && ft(tV.u, PV);
              const pV = Math.max((PV.presentationTime || PV.paintTime || 0) - PV.startTime, 0);
              IV = Pt("FCP", pV, "soft-navigation", PV.navigationId, PV.interactionId, PV.name, PV.startTime), fV = MP(VV, IV, jt, XV.reportAllChanges), fV(!0)
            }))
          }), XV)
        }))
      },
      ct = [.1, .25],
      bt = VV => VV.find((VV => 1 === VV.node?.nodeType)) || VV[0];
    let kt = 0,
      Lt = 1 / 0,
      Tt = 0;
    const wt = VV => {
      for (const XV of VV) XV.interactionId && (Lt = Math.min(Lt, XV.interactionId), Tt = Math.max(Tt, XV.interactionId), kt = Tt ? (Tt - Lt) / 7 + 1 : 0)
    };
    let nt;
    const et = () => nt ? kt : performance.interactionCount ?? 0;
    class st {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return et() - this.h
      }
      D() {
        this.h = et(), this.v.length = 0, this.p.clear()
      }
      S(VV) {
        const XV = this.T(),
          PV = Math.min(this.v.length - 1, Math.floor(XV / 50));
        return !XV || -1 !== PV || "soft-navigation" !== VV && "back-forward-cache" !== VV ? this.v[PV] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(VV) {
        if (this.m?.(VV), !VV.interactionId) return;
        const XV = this.v.at(-1);
        let PV = this.p.get(VV.interactionId);
        if (PV || this.v.length < 10 || VV.duration > XV.k) {
          if (PV ? VV.duration > PV.k ? (PV.entries = [VV], PV.k = VV.duration) : VV.duration === PV.k && VV.startTime === PV.entries[0].startTime && PV.entries.push(VV) : (PV = {
              id: VV.interactionId,
              entries: [VV],
              k: VV.duration
            }, this.p.set(PV.id, PV), this.v.push(PV)), this.v.sort(((VV, XV) => XV.k - VV.k)), this.v.length > 10) {
            const VV = this.v.splice(10);
            for (const XV of VV) this.p.delete(XV.id)
          }
          this.M?.(PV)
        }
      }
    }
    const Yt = VV => {
        const XV = "requestIdleCallback" in globalThis ? 1e3 : 0,
          PV = globalThis.requestIdleCallback || setTimeout,
          tV = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) VV();
        else {
          const pV = It(VV);
          let fV = -1;
          const IV = () => {
            tV(fV), pV()
          };
          addEventListener("visibilitychange", IV, {
            once: !0,
            capture: !0
          }), fV = PV((() => {
            removeEventListener("visibilitychange", IV, {
              capture: !0
            }), pV()
          }), {
            timeout: XV
          })
        }
      },
      Ut = [200, 500],
      Ct = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = GP(XV = Object.assign({}, XV), st);
        let tV = [],
          pV = [],
          fV = 0;
        const IV = new WeakMap,
          SV = new WeakMap;
        let gV = !1;
        const jV = () => {
            gV || (gV = !0, Yt(ZV))
          },
          ZV = () => {
            const VV = new Set(PV.v.map((VV => IV.get(VV.entries[0])))),
              XV = pV.length - 10;
            pV = pV.filter(((PV, tV) => tV >= XV || VV.has(PV)));
            const SV = new Set;
            for (const PV of pV) {
              const VV = cV(PV.startTime, PV.processingEnd);
              for (const XV of VV) SV.add(XV)
            }
            const jV = tV.length - 10;
            tV = tV.filter(((VV, XV) => SV.has(VV) || XV >= jV && VV.startTime > fV)), gV = !1
          };
        PV.m = VV => {
          const PV = VV.startTime + VV.duration;
          let tV;
          fV = Math.max(fV, VV.processingEnd);
          for (let fV = pV.length - 1; fV >= 0; fV--) {
            const IV = pV[fV];
            if (Math.abs(PV - IV.renderTime) <= 8) {
              tV = IV, tV.startTime = Math.min(VV.startTime, tV.startTime), tV.processingStart = Math.min(VV.processingStart, tV.processingStart), tV.processingEnd = Math.max(VV.processingEnd, tV.processingEnd), XV.includeProcessedEventEntries && tV.entries.push(VV);
              break
            }
          }
          tV || (tV = {
            startTime: VV.startTime,
            processingStart: VV.processingStart,
            processingEnd: VV.processingEnd,
            renderTime: PV,
            entries: XV.includeProcessedEventEntries ? [VV] : []
          }, pV.push(tV)), VV.interactionId && IV.set(VV, tV), jV()
        }, PV.M = VV => {
          if (!SV.get(VV)) {
            const PV = VV.entries.find((VV => VV.target))?.target;
            if (PV) {
              const tV = XV.generateTarget?.(PV) ?? hP(PV);
              SV.set(VV, tV)
            } else {
              const XV = VV.entries.find((VV => VV.targetSelector))?.targetSelector;
              XV && SV.set(VV, XV)
            }
          }
        };
        const cV = (VV, XV) => {
          const PV = [];
          for (const pV of tV)
            if (!(pV.startTime + pV.duration < VV)) {
              if (pV.startTime > XV) break;
              PV.push(pV)
            } return PV
        };
        tt(["long-animation-frame"], (VV => {
            tV = tV.concat(VV), jV()
          }), XV),
          function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const PV = Xt();
            gt((() => {
              "interactionCount" in performance || nt || (nt = tt(["event"], wt, {
                durationThreshold: 0
              }));
              let tV, pV = Pt("INP");
              const fV = GP(XV, st),
                IV = (PV, IV, SV, gV, jV) => {
                  fV.D(), pV = Pt("INP", -1, PV, IV, SV, gV, jV), tV = MP(VV, pV, Ut, XV.reportAllChanges)
                },
                SV = () => {
                  const VV = fV.S(pV.navigationType);
                  VV && VV.k !== pV.value && (pV.value = VV.k, pV.entries = VV.entries, tV())
                },
                gV = VV => {
                  SV(), tV(!0), IV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime)
                },
                jV = function(VV) {
                  let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Yt((() => {
                    for (const XV of VV) "soft-navigation" !== XV.entryType ? fV.l(XV) : gV(XV);
                    SV(), XV && tV(!0)
                  }))
                },
                ZV = ["event", "first-input"];
              pt(XV) && ZV.push("soft-navigation");
              const cV = tt(ZV, jV, {
                ...XV,
                durationThreshold: XV.durationThreshold ?? 40
              });
              tV = MP(VV, pV, Ut, XV.reportAllChanges), cV && (PV.onHidden((() => {
                jV(cV.takeRecords(), !0)
              })), RP((() => {
                IV("back-forward-cache", pV.navigationId, pV.navigationInteractionId, pV.navigationURL, NP())
              })))
            }))
          }((XV => {
            VV((VV => {
              if (0 === VV.entries.length) {
                const XV = VV.navigationStartTime || 0,
                  PV = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: VV.value,
                    loadState: QP(XV)
                  };
                return Object.assign(VV, {
                  attribution: PV
                })
              }
              const XV = VV.entries[0],
                tV = IV.get(XV),
                pV = Math.max(tV.processingStart, XV.startTime),
                fV = Math.max(XV.startTime + XV.duration, pV),
                gV = Math.min(tV.processingEnd, fV),
                jV = tV.entries.sort(((VV, XV) => VV.processingStart - XV.processingStart)),
                ZV = cV(XV.startTime, gV),
                bV = PV.p.get(XV.interactionId),
                kV = {
                  interactionTarget: SV.get(bV),
                  interactionType: XV.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: XV.startTime,
                  nextPaintTime: fV,
                  processedEventEntries: jV,
                  longAnimationFrameEntries: ZV,
                  inputDelay: pV - XV.startTime,
                  processingDuration: gV - pV,
                  presentationDelay: fV - gV,
                  loadState: QP(XV.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (VV => {
                const XV = VV.interactionTime,
                  PV = VV.nextPaintTime;
                if (!VV.longAnimationFrameEntries?.length || !XV || !PV) return;
                const tV = VV.inputDelay,
                  pV = VV.processingDuration;
                let fV, IV, SV = 0,
                  gV = 0,
                  jV = 0,
                  ZV = 0;
                for (const kV of VV.longAnimationFrameEntries) {
                  gV = gV + kV.startTime + kV.duration - kV.styleAndLayoutStart;
                  for (const VV of kV.scripts) {
                    const PV = VV.startTime + VV.duration;
                    if (PV < XV) continue;
                    const jV = PV - Math.max(XV, VV.startTime),
                      cV = VV.duration ? jV / VV.duration * VV.forcedStyleAndLayoutDuration : 0;
                    SV += jV - cV, gV += cV, jV > ZV && (IV = VV.startTime < XV + tV ? "input-delay" : VV.startTime >= XV + tV + pV ? "presentation-delay" : "processing-duration", fV = VV, ZV = jV)
                  }
                }
                const cV = VV.longAnimationFrameEntries.at(-1),
                  bV = cV ? cV.startTime + cV.duration : 0;
                bV >= XV + tV + pV && (jV = PV - bV), fV && IV && (VV.longestScript = {
                  entry: fV,
                  subpart: IV,
                  intersectingDuration: ZV
                }), VV.totalScriptDuration = SV, VV.totalStyleAndLayoutDuration = gV, VV.totalPaintDuration = jV, VV.totalUnattributedDuration = PV - XV - SV - gV - jV
              })(kV), Object.assign(VV, {
                attribution: kV
              })
            })(XV))
          }), XV)
      };
    class lt {
      m;
      u;
      l(VV) {
        this.m?.(VV)
      }
    }
    const Et = [2500, 4e3];
    let Ot = 50;
    const Ft = [];
    tt(["resource"], (VV => {
      for (const XV of VV) Ft.push(XV), Ft.length > Ot && Ft.shift()
    }));
    const Kt = [800, 1800],
      rt = VV => {
        document.prerendering ? gt((() => rt(VV))) : "complete" !== document.readyState ? addEventListener("load", (() => rt(VV)), !0) : setTimeout(VV)
      },
      Wt = "load_state",
      dt = "time_to_first_byte";
    var it = class {
        constructor(VV, XV) {
          this.corePushMeasurement = VV, this.webVitalConfig = XV
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var VV;
          ! function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const PV = GP(XV = Object.assign({}, XV), DP),
              tV = new WeakMap;
            PV.t = VV => {
                if (VV?.sources?.length) {
                  const PV = bt(VV.sources),
                    pV = PV?.node;
                  if (pV) {
                    const VV = XV.generateTarget?.(pV) ?? hP(pV);
                    tV.set(PV, VV)
                  }
                }
              },
              function(VV) {
                let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const PV = Xt();
                Zt(It((() => {
                  let tV, pV = Pt("CLS", 0);
                  const fV = GP(XV, DP),
                    IV = (PV, IV, SV, gV, jV) => {
                      pV = Pt("CLS", 0, PV, IV, SV, gV, jV), fV.o = 0, tV = MP(VV, pV, ct, XV.reportAllChanges)
                    },
                    SV = function() {
                      let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      fV.o > pV.value && (pV.value = fV.o, pV.entries = fV.i), tV(VV)
                    },
                    gV = VV => {
                      SV(!0), IV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime)
                    },
                    jV = VV => {
                      for (const XV of VV) "soft-navigation" !== XV.entryType ? fV.l(XV) : gV(XV);
                      SV()
                    },
                    ZV = ["layout-shift"];
                  pt(XV) && ZV.push("soft-navigation");
                  const cV = tt(ZV, jV);
                  cV && (tV = MP(VV, pV, ct, XV.reportAllChanges), PV.onHidden((() => {
                    jV(cV.takeRecords()), tV(!0)
                  })), RP((() => {
                    IV("back-forward-cache", pV.navigationId, pV.navigationInteractionId, pV.navigationURL, NP()), AP(tV)
                  })), setTimeout(tV))
                })))
              }((XV => {
                VV((VV => {
                  let XV = {};
                  if (VV.entries.length) {
                    const PV = VV.entries.reduce(((VV, XV) => VV.value > XV.value ? VV : XV));
                    if (PV?.sources?.length) {
                      const VV = bt(PV.sources);
                      VV && (XV = {
                        largestShiftTarget: tV.get(VV),
                        largestShiftTime: PV.startTime,
                        largestShiftValue: PV.value,
                        largestShiftSource: VV,
                        largestShiftEntry: PV,
                        loadState: QP(PV.startTime)
                      })
                    }
                  }
                  return Object.assign(VV, {
                    attribution: XV
                  })
                })(XV))
              }), XV)
          }((VV => {
            const {
              loadState: XV,
              largestShiftValue: PV,
              largestShiftTime: tV,
              largestShiftTarget: pV
            } = VV.attribution, fV = this.buildInitialValues(VV);
            this.addIfPresent(fV, "largest_shift_value", PV), this.addIfPresent(fV, "largest_shift_time", tV);
            const IV = this.buildInitialContext(VV);
            this.addIfPresent(IV, Wt, XV), this.addIfPresent(IV, "largest_shift_target", pV), this.pushMeasurement(fV, IV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureFCP() {
          var VV;
          ! function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const PV = GP(XV = Object.assign({}, XV), St);
            pt(XV) && (PV.u = new Map), Zt((XV => {
              VV((VV => {
                let XV = {
                  timeToFirstByte: 0,
                  firstByteToFCP: VV.value,
                  loadState: QP(NP())
                };
                if ("soft-navigation" !== VV.navigationType) {
                  if (VV.entries.length) {
                    const PV = BP(),
                      tV = VV.entries.at(-1);
                    if (PV) {
                      const pV = PV.responseStart,
                        fV = PV.activationStart || 0,
                        IV = Math.max(0, pV - fV);
                      XV = {
                        timeToFirstByte: IV,
                        firstByteToFCP: VV.value - IV,
                        loadState: QP(VV.entries[0].startTime),
                        navigationEntry: PV,
                        fcpEntry: tV
                      }
                    }
                  }
                } else {
                  const tV = PV.u?.get(VV.navigationId);
                  tV && (XV = {
                    timeToFirstByte: 0,
                    firstByteToFCP: VV.value,
                    loadState: "complete",
                    navigationEntry: tV
                  })
                }
                return Object.assign(VV, {
                  attribution: XV
                })
              })(XV))
            }), XV)
          }((VV => {
            const {
              firstByteToFCP: XV,
              timeToFirstByte: PV,
              loadState: tV
            } = VV.attribution, pV = this.buildInitialValues(VV);
            this.addIfPresent(pV, "first_byte_to_fcp", XV), this.addIfPresent(pV, dt, PV);
            const fV = this.buildInitialContext(VV);
            this.addIfPresent(fV, Wt, tV), this.pushMeasurement(pV, fV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureINP() {
          var VV;
          Ct((VV => {
            var XV;
            const {
              interactionTime: PV,
              presentationDelay: tV,
              inputDelay: pV,
              processingDuration: fV,
              nextPaintTime: IV,
              loadState: SV,
              interactionTarget: gV,
              interactionType: jV,
              totalScriptDuration: ZV,
              totalStyleAndLayoutDuration: cV,
              totalPaintDuration: bV,
              totalUnattributedDuration: kV,
              longestScript: LV
            } = VV.attribution, TV = this.buildInitialValues(VV);
            this.addIfPresent(TV, "interaction_time", PV), this.addIfPresent(TV, "presentation_delay", tV), this.addIfPresent(TV, "input_delay", pV), this.addIfPresent(TV, "processing_duration", fV), this.addIfPresent(TV, "next_paint_time", IV), this.addNumberIfDefined(TV, "total_script_duration", ZV), this.addNumberIfDefined(TV, "total_style_and_layout_duration", cV), this.addNumberIfDefined(TV, "total_paint_duration", bV), this.addNumberIfDefined(TV, "total_unattributed_duration", kV), this.addNumberIfDefined(TV, "longest_script_intersecting_duration", null === LV || void 0 === LV ? void 0 : LV.intersectingDuration);
            const wV = this.buildInitialContext(VV);
            this.addIfPresent(wV, Wt, SV), this.addIfPresent(wV, "interaction_target", gV), this.addIfPresent(wV, "interaction_type", jV), this.addIfPresent(wV, "longest_script_subpart", null === LV || void 0 === LV ? void 0 : LV.subpart), this.addIfPresent(wV, "longest_script_invoker_type", null === LV || void 0 === LV ? void 0 : LV.entry.invokerType), (null === (XV = this.webVitalConfig) || void 0 === XV ? void 0 : XV.trackAttributionSources) && (this.addIfPresent(wV, "longest_script_invoker", null === LV || void 0 === LV ? void 0 : LV.entry.invoker), this.addIfPresent(wV, "longest_script_source_url", null === LV || void 0 === LV ? void 0 : LV.entry.sourceURL), this.addIfPresent(wV, "longest_script_source_function_name", null === LV || void 0 === LV ? void 0 : LV.entry.sourceFunctionName), this.addIfPresent(wV, "longest_script_source_char_position", void 0 !== (null === LV || void 0 === LV ? void 0 : LV.entry.sourceCharPosition) ? String(LV.entry.sourceCharPosition) : void 0)), this.pushMeasurement(TV, wV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureLCP() {
          var VV;
          ! function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (XV = Object.assign({}, XV)).resourceBufferSize && (Ot = XV.resourceBufferSize);
            const PV = GP(XV, lt),
              tV = new WeakMap;
            pt(XV) && (PV.u = new Map), PV.m = VV => {
                const PV = VV.element;
                if (PV) {
                  const pV = XV.generateTarget?.(PV) ?? hP(PV);
                  tV.set(VV, pV)
                } else VV.id && tV.set(VV, `#${VV.id}`)
              },
              function(VV) {
                let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  PV = !1;
                const tV = pt(XV);
                gt((() => {
                  let pV, fV = Xt(),
                    IV = Pt("LCP");
                  const SV = GP(XV, lt),
                    gV = (tV, SV, gV, jV, ZV) => {
                      IV = Pt("LCP", -1, tV, SV, gV, jV, ZV), pV = MP(VV, IV, Et, XV.reportAllChanges), PV = !1, "soft-navigation" === tV && (fV = Xt(!0))
                    },
                    jV = VV => {
                      SV.u && VV.navigationId && ft(SV.u, VV), PV || pV(!0), gV("soft-navigation", VV.navigationId, VV.interactionId, VV.name, VV.startTime);
                      const XV = VV.getLargestInteractionContentfulPaint?.();
                      XV && ZV([XV])
                    },
                    ZV = VV => {
                      XV.reportAllChanges || tV || (VV = VV.slice(-1));
                      for (const XV of VV) {
                        if (!XV) continue;
                        if ("soft-navigation" === XV.entryType) {
                          jV(XV);
                          continue
                        }
                        let VV = 0,
                          PV = [],
                          tV = XV.startTime;
                        if ("largest-contentful-paint" === XV.entryType) VV = Math.max(XV.startTime - yP(), 0), SV.l(XV), PV = [XV];
                        else if ("interaction-contentful-paint" === XV.entryType) {
                          const pV = XV;
                          if (!IV.navigationId) continue;
                          if ("interactionId" in pV && pV.interactionId != IV.navigationInteractionId) continue;
                          tV = pV.largestContentfulPaint?.renderTime || 0, VV = Math.max(tV - XV.startTime, 0), pV.largestContentfulPaint && (SV.l(pV.largestContentfulPaint), PV = [pV.largestContentfulPaint])
                        }
                        tV < fV.firstHiddenTime && (IV.value = VV, IV.entries = PV, pV())
                      }
                    },
                    cV = ["largest-contentful-paint"];
                  tV && cV.push("interaction-contentful-paint", "soft-navigation");
                  const bV = tt(cV, ZV);
                  if (bV) {
                    pV = MP(VV, IV, Et, XV.reportAllChanges);
                    const fV = ["keydown", "click", "visibilitychange"],
                      SV = VV => {
                        if (VV.isTrusted && !PV) {
                          const VV = IV.id;
                          Yt((() => {
                            if (!PV) {
                              if (!tV) {
                                bV.disconnect();
                                for (const VV of fV) removeEventListener(VV, SV, {
                                  capture: !0
                                })
                              }
                              VV === IV.id && (PV = !0, pV(!0))
                            }
                          }))
                        }
                      };
                    for (const VV of fV) addEventListener(VV, SV, {
                      capture: !0
                    });
                    RP((tV => {
                      gV("back-forward-cache", IV.navigationId, IV.navigationInteractionId, IV.navigationURL, NP()), pV = MP(VV, IV, Et, XV.reportAllChanges), AP((() => {
                        IV.value = performance.now() - tV.timeStamp, PV = !0, pV(!0)
                      }))
                    }))
                  }
                }))
              }((XV => {
                VV((VV => {
                  let XV = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: VV.value
                  };
                  if (VV.entries.length) {
                    const pV = VV.entries.at(-1),
                      fV = VV => VV.name === pV.url && (VV.requestStart || VV.startTime) <= pV.startTime,
                      IV = pV.url && (Ft.findLast(fV) || performance.getEntriesByType("resource").findLast(fV));
                    let SV;
                    XV.target = tV.get(pV), XV.lcpEntry = pV, pV.url && (XV.url = pV.url), IV && (XV.lcpResourceEntry = IV);
                    let gV = 0,
                      jV = 0;
                    if ("soft-navigation" !== VV.navigationType ? (SV = BP(), gV = SV?.activationStart ?? 0, jV = SV?.responseStart ?? 0) : (gV = VV.navigationStartTime || 0, SV = PV.u?.get(VV.navigationId)), SV) {
                      const PV = Math.max(0, jV - gV),
                        tV = Math.max(PV, IV ? (IV.requestStart || IV.startTime) - gV : 0),
                        pV = Math.min(VV.value, Math.max(tV, IV ? IV.responseEnd - gV : 0));
                      XV = {
                        ...XV,
                        timeToFirstByte: PV,
                        resourceLoadDelay: tV - PV,
                        resourceLoadDuration: pV - tV,
                        elementRenderDelay: VV.value - pV,
                        navigationEntry: SV
                      }
                    }
                  }
                  return Object.assign(VV, {
                    attribution: XV
                  })
                })(XV))
              }), XV)
          }((VV => {
            var XV;
            const {
              elementRenderDelay: PV,
              resourceLoadDelay: tV,
              resourceLoadDuration: pV,
              timeToFirstByte: fV,
              target: IV,
              url: SV,
              lcpResourceEntry: gV
            } = VV.attribution, jV = this.buildInitialValues(VV);
            this.addIfPresent(jV, "element_render_delay", PV), this.addIfPresent(jV, "resource_load_delay", tV), this.addIfPresent(jV, "resource_load_duration", pV), this.addIfPresent(jV, dt, fV);
            const ZV = this.buildInitialContext(VV);
            this.addIfPresent(ZV, "element", IV), (null === (XV = this.webVitalConfig) || void 0 === XV ? void 0 : XV.trackAttributionSources) && (this.addIfPresent(ZV, "resource_url", SV), this.addIfPresent(ZV, "resource_delivery_type", null === gV || void 0 === gV ? void 0 : gV.deliveryType), this.addIfPresent(ZV, "resource_initiator_type", null === gV || void 0 === gV ? void 0 : gV.initiatorType)), this.pushMeasurement(jV, ZV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        measureTTFB() {
          var VV;
          ! function(VV) {
            ! function(VV) {
              let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const PV = pt(XV);
              let tV = Pt("TTFB"),
                pV = MP(VV, tV, Kt, XV.reportAllChanges);
              rt((() => {
                const fV = BP();
                if (fV) {
                  const IV = fV.responseStart;
                  tV.value = Math.max(IV - yP(), 0), tV.entries = [fV], pV(!0), RP((() => {
                    tV = Pt("TTFB", 0, "back-forward-cache", tV.navigationId, tV.navigationInteractionId, tV.navigationURL, NP()), pV = MP(VV, tV, Kt, XV.reportAllChanges), pV(!0)
                  })), PV && tt(["soft-navigation"], (PV => {
                    PV.forEach((PV => {
                      PV.navigationId && (tV = Pt("TTFB", 0, "soft-navigation", PV.navigationId, PV.interactionId, PV.name, PV.startTime), tV.entries = [PV], pV = MP(VV, tV, Kt, XV.reportAllChanges), pV(!0))
                    }))
                  }), XV)
                }
              }))
            }((XV => {
              VV((VV => {
                const XV = VV.entries[0];
                let PV = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: XV
                };
                if (VV.entries.length && XV instanceof PerformanceNavigationTiming) {
                  const tV = XV.activationStart || 0,
                    pV = Math.max((XV.workerStart || XV.fetchStart || 0) - tV, 0),
                    fV = Math.max(XV.domainLookupStart - tV, 0),
                    IV = Math.max(XV.connectStart - tV, 0),
                    SV = Math.max(XV.connectEnd - tV, 0);
                  PV = {
                    waitingDuration: pV,
                    cacheDuration: fV - pV,
                    dnsDuration: IV - fV,
                    connectionDuration: SV - IV,
                    requestDuration: VV.value - SV,
                    navigationEntry: XV
                  }
                }
                return Object.assign(VV, {
                  attribution: PV
                })
              })(XV))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((VV => {
            const {
              dnsDuration: XV,
              connectionDuration: PV,
              requestDuration: tV,
              waitingDuration: pV,
              cacheDuration: fV
            } = VV.attribution, IV = this.buildInitialValues(VV);
            this.addIfPresent(IV, "dns_duration", XV), this.addIfPresent(IV, "connection_duration", PV), this.addIfPresent(IV, "request_duration", tV), this.addIfPresent(IV, "waiting_duration", pV), this.addIfPresent(IV, "cache_duration", fV);
            const SV = this.buildInitialContext(VV);
            this.pushMeasurement(IV, SV)
          }), {
            reportAllChanges: null === (VV = this.webVitalConfig) || void 0 === VV ? void 0 : VV.reportAllChanges
          })
        }
        buildInitialValues(VV) {
          return {
            [VV.name.toLowerCase()]: VV.value,
            delta: VV.delta
          }
        }
        buildInitialContext(VV) {
          var XV;
          const PV = null !== (XV = VX("com.grafana.faro.lastNavigationId", xV)) && void 0 !== XV ? XV : uP;
          return {
            id: VV.id,
            rating: VV.rating,
            navigation_type: VV.navigationType,
            navigation_entry_id: PV
          }
        }
        pushMeasurement(VV, XV) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: VV
          }, {
            context: XV
          })
        }
        addIfPresent(VV, XV, PV) {
          PV && (VV[XV] = PV)
        }
        addNumberIfDefined(VV, XV, PV) {
          void 0 !== PV && (VV[XV] = PV)
        }
      },
      zt = class extends XP {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = PP
        }
        initialize() {
          this.logDebug("Initializing"), new it(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const ut = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function vt() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const XV of VV)
        if ("traceparent" === XV.name) {
          if (!ut.test(XV.description)) continue;
          const [, VV, PV] = XV.description.split("-");
          if (null != VV && null != PV) return {
            traceId: VV,
            spanId: PV
          };
          break
        }
    }

    function Dt(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: PV,
        monoNow: tV
      } = XV;
      return Math.min(PV, PV - (tV - VV))
    }

    function Bt(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [PV, tV] of Object.entries(XV)) {
        const XV = VV[PV];
        return null != XV && (WV(tV) ? tV.includes(XV) : XV === tV)
      }
      return !0
    }

    function Qt(VV) {
      const {
        connectEnd: XV,
        connectStart: PV,
        decodedBodySize: tV,
        domainLookupEnd: pV,
        domainLookupStart: fV,
        duration: IV,
        encodedBodySize: SV,
        fetchStart: gV,
        initiatorType: jV,
        name: ZV,
        nextHopProtocol: cV,
        redirectEnd: bV,
        redirectStart: kV,
        renderBlockingStatus: LV,
        requestStart: TV,
        responseEnd: wV,
        responseStart: nV,
        responseStatus: eV,
        secureConnectionStart: sV,
        transferSize: YV,
        workerStart: UV
      } = VV;
      return {
        name: ZV,
        httpHost: ht(ZV),
        duration: qt(IV),
        tcpHandshakeTime: qt(XV - PV),
        dnsLookupTime: qt(pV - fV),
        tlsNegotiationTime: qt(XV - sV),
        responseStatus: qt(eV),
        redirectTime: qt(bV - kV),
        requestTime: qt(nV - TV),
        responseTime: qt(wV - nV),
        fetchTime: qt(wV - gV),
        serviceWorkerTime: qt(UV > 0 ? gV - UV : 0),
        decodedBodySize: qt(tV),
        encodedBodySize: qt(SV),
        cacheHitStatus: function() {
          let VV = "fullLoad";
          0 === YV ? tV > 0 && (VV = "cache") : null != eV ? 304 === eV && (VV = "conditionalFetch") : SV > 0 && YV < SV && (VV = "conditionalFetch");
          return VV
        }(),
        renderBlockingStatus: qt(LV),
        protocol: cV,
        initiatorType: jV,
        visibilityState: document.visibilityState,
        ttfb: qt(nV - TV),
        transferSize: qt(YV)
      }
    }

    function ot(VV) {
      const {
        activationStart: XV,
        domComplete: PV,
        domContentLoadedEventEnd: tV,
        domContentLoadedEventStart: pV,
        domInteractive: fV,
        fetchStart: IV,
        loadEventEnd: SV,
        loadEventStart: gV,
        responseStart: jV,
        type: ZV
      } = VV, cV = function() {
        var VV;
        return null != (null === (VV = performance.timing) || void 0 === VV ? void 0 : VV.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return ZX(ZX({}, Qt(VV)), {}, {
        pageLoadTime: qt(PV - IV),
        documentParsingTime: qt(cV ? fV - cV : null),
        domProcessingTime: qt(PV - fV),
        domContentLoadHandlerTime: qt(tV - pV),
        onLoadTime: qt(SV - gV),
        ttfb: qt(Math.max(jV - (null !== XV && void 0 !== XV ? XV : 0), 0)),
        type: ZV
      })
    }

    function ht(VV) {
      try {
        return new URL(VV).host || uP
      } catch (XV) {
        return uP
      }
    }

    function qt(VV) {
      return null == VV ? uP : "number" === typeof VV ? Math.round(VV > 0 ? VV : 0).toString() : VV.toString()
    }
    const Gt = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Jt(VV, XV, PV, tV, pV, fV, IV) {
      try {
        var SV = VV[fV](IV),
          gV = SV.value
      } catch (VV) {
        return void PV(VV)
      }
      SV.done ? XV(gV) : Promise.resolve(gV).then(tV, pV)
    }

    function Nt(VV) {
      return function() {
        var XV = this,
          PV = arguments;
        return new Promise((function(tV, pV) {
          var fV = VV.apply(XV, PV);

          function IV(VV) {
            Jt(fV, tV, pV, IV, SV, "next", VV)
          }

          function SV(VV) {
            Jt(fV, tV, pV, IV, SV, "throw", VV)
          }
          IV(void 0)
        }))
      }
    }
    const Rt = new eP;
    var Mt = class extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = PP
      }
      initialize() {
        var VV = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let XV = !1;
        const PV = () => {
          ! function(VV) {
            if ("complete" === document.readyState) VV();
            else {
              const XV = () => {
                "complete" === document.readyState && (VV(), document.removeEventListener("readystatechange", XV))
              };
              document.addEventListener("readystatechange", XV)
            }
          }(Nt((function*() {
            if (XV) return;
            const PV = VV.api.pushEvent,
              {
                faroNavigationId: tV
              } = yield function(VV) {
                let XV;
                const PV = new Promise((VV => {
                  XV = VV
                }));
                return new PerformanceObserver((PV => {
                  var tV;
                  const [pV] = PV.getEntries();
                  if (null == pV || AV(pV.name)) return;
                  const fV = pV.toJSON();
                  let IV = vt(null === fV || void 0 === fV ? void 0 : fV.serverTiming);
                  const SV = null !== (tV = VX("com.grafana.faro.lastNavigationId", xV)) && void 0 !== tV ? tV : uP,
                    gV = ZX(ZX({}, ot(fV)), {}, {
                      faroNavigationId: nX(),
                      faroPreviousNavigationId: SV
                    });
                  XX("com.grafana.faro.lastNavigationId", gV.faroNavigationId, xV), VV("faro.performance.navigation", gV, void 0, {
                    spanContext: IV,
                    timestampOverwriteMs: Dt(fV.startTime)
                  }), XV(gV)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), PV
              }(PV);
            XV || null == tV || function(VV, XV, PV, tV) {
              const pV = tV.trackResources;
              new PerformanceObserver((tV => {
                const fV = tV.getEntries(),
                  IV = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const SV of fV) {
                  if (AV(SV.name)) continue;
                  null === PV || void 0 === PV || PV.notify({
                    type: "resource"
                  });
                  const tV = SV.toJSON();
                  let fV = vt(null === tV || void 0 === tV ? void 0 : tV.serverTiming);
                  (null == pV && Bt(tV, Gt) || pV) && XV("faro.performance.resource", ZX(ZX({}, Qt(tV)), {}, {
                    faroNavigationId: VV,
                    faroResourceId: nX()
                  }), void 0, {
                    spanContext: fV,
                    timestampOverwriteMs: Dt(tV.startTime, IV)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(tV, PV, Rt, VV.config)
          })))
        };
        this.cancelInitialization = () => {
          XV = !0, document.removeEventListener("prerenderingchange", PV)
        }, document.prerendering ? document.addEventListener("prerenderingchange", PV, {
          once: !0
        }) : PV()
      }
      destroy() {
        var VV;
        null === (VV = this.cancelInitialization) || void 0 === VV || VV.call(this), this.cancelInitialization = void 0
      }
    };
    const At = "data-faro-user-action-name",
      yt = At.replace(/-name$/, "-timeout"),
      xt = 1e3;

    function Ht(VV) {
      return `data-${(VV.startsWith("data-")?VV.slice(5):VV).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function mt(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GX;
      if (void 0 === VV) return XV;
      let tV = NaN;
      try {
        tV = "string" === typeof VV && "" === VV.trim() ? NaN : Number(VV)
      } catch (pV) {}
      return !Number.isFinite(tV) || tV <= 0 ? (PV(`initialActivityTimeout must be a finite number greater than zero; using ${XV} ms`), XV) : tV > 1e3 ? (PV(`initialActivityTimeout cannot exceed ${xt} ms; clamping to the maximum`), xt) : tV
    }

    function Vp(VV, XV, PV) {
      return void 0 !== VV && window.clearTimeout(VV), window.setTimeout((() => {
        XV()
      }), PV)
    }

    function Xp(VV) {
      return VV.type === nP
    }
    let Pp, tp;

    function pp() {
      return Pp || (Pp = new eP), tp || (tp = new MutationObserver(((VV, XV) => {
        Pp.notify({
          type: "dom-mutation"
        })
      })), tp.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Pp
    }
    const fp = "fetch",
      Ip = "xhr";
    let Sp, gp, jp, Zp, cp = !1;

    function bp() {
      if (Sp) return Sp;

      function VV(VV) {
        Sp.notify({
          type: wP,
          request: VV
        })
      }

      function XV(VV) {
        Sp.notify({
          type: nP,
          request: VV
        })
      }
      return Sp = new eP, cp || (! function(VV) {
        let {
          onRequestEnd: XV,
          onRequestStart: PV
        } = VV;
        jp || (jp = window.fetch);
        window.fetch = function() {
          var VV, tV;
          const pV = null !== (VV = yV(arguments[0])) && void 0 !== VV ? VV : "",
            fV = AV(pV),
            IV = (null !== (tV = arguments[1]) && void 0 !== tV ? tV : {}).method,
            SV = nX();
          return fV || PV({
            url: pV,
            method: IV,
            requestId: SV,
            apiType: fp
          }), jp.apply(this, arguments).then((VV => (fV || XV({
            url: pV,
            method: IV,
            requestId: SV,
            apiType: fp
          }), VV))).catch((VV => {
            throw fV || XV({
              url: pV,
              method: IV,
              requestId: SV,
              apiType: fp
            }), VV
          }))
        }
      }({
        onRequestStart: VV,
        onRequestEnd: XV
      }), function(VV) {
        let {
          onRequestStart: XV,
          onRequestEnd: PV
        } = VV;
        gp || (gp = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const VV = arguments[1],
            tV = AV(VV),
            pV = arguments[0],
            fV = nX();
          this.addEventListener("loadstart", (function() {
            tV || XV({
              url: VV,
              method: pV,
              requestId: fV,
              apiType: Ip
            })
          })), this.addEventListener("load", (function() {
            tV || PV({
              url: VV,
              method: pV,
              requestId: fV,
              apiType: Ip
            })
          })), this.addEventListener("error", (function() {
            tV || PV({
              url: VV,
              method: pV,
              requestId: fV,
              apiType: Ip
            })
          })), this.addEventListener("abort", (function() {
            tV || PV({
              url: VV,
              method: pV,
              requestId: fV,
              apiType: Ip
            })
          })), gp.apply(this, arguments)
        }
      }({
        onRequestStart: VV,
        onRequestEnd: XV
      }), cp = !0), Sp
    }
    let kp, Lp = !1;
    let Tp = function(VV) {
      return VV[VV.Started = 0] = "Started", VV[VV.Halted = 1] = "Halted", VV[VV.Cancelled = 2] = "Cancelled", VV[VV.Ended = 3] = "Ended", VV
    }({});
    var wp = class {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = VV, this.logDebug = XV, this.initialActivityTimeout = PV, this.http = bp(), this.dom = pp(), this.perf = (Zp || (Zp = new eP), Lp || (kp = Rt.subscribe((VV => {
          "resource" === VV.type && Zp.notify({
            type: "resource-entry"
          })
        })), Lp = !0), Zp), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new eP).merge(this.http, this.dom, this.perf).takeWhile((() => [Tp.Started, Tp.Halted].includes(this.userAction.getState()))).filter((VV => !!(this.userAction.getState() !== Tp.Halted || Xp(VV) && this.runningRequests.has(VV.request.requestId)))).subscribe((VV => {
          (function(VV) {
            return VV.type === wP
          })(VV) && this.runningRequests.set(VV.request.requestId, VV.request), Xp(VV) && this.runningRequests.delete(VV.request.requestId), Xp(VV) ? this.userAction.getState() === Tp.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((VV => [Tp.Ended, Tp.Cancelled].includes(VV))).first().subscribe((() => this.cleanup())), this.startupTid = Vp(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Tp.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Tp.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Vp(this.haltTid, (() => {
          this.userAction.getState() === Tp.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var VV, XV;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (VV = this.allMonitorsSub) || void 0 === VV || VV.unsubscribe(), null === (XV = this.stateSub) || void 0 === XV || XV.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(VV) {
        void 0 !== VV && window.clearTimeout(VV)
      }
    };

    function np(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GX;
      var PV;
      const {
        api: tV,
        config: pV,
        internalLogger: fV
      } = VV, IV = mt(null === (PV = pV.userActionsInstrumentation) || void 0 === PV ? void 0 : PV.initialActivityTimeout, 100, XV);
      return {
        processUserEvent: function(VV) {
          var XV, PV;
          const fV = null !== (XV = null === (PV = pV.userActionsInstrumentation) || void 0 === PV ? void 0 : PV.dataAttributeName) && void 0 !== XV ? XV : At,
            IV = VV.target;
          if (!(IV instanceof Element)) return;
          const SV = function(VV, XV) {
              let PV = VV;
              for (; PV;) {
                if (PV.hasAttribute(XV)) return PV;
                PV = PV.parentElement
              }
              return null
            }(IV, Ht(fV)),
            gV = function(VV, XV) {
              if (!VV) return;
              const PV = function(VV) {
                  return Ht(VV).slice(5).replace(/-(.)/g, ((VV, XV) => XV.toUpperCase()))
                }(XV),
                tV = VV.dataset;
              for (const pV in tV)
                if (pV === PV) return tV[pV]
            }(SV, fV);
          if (!SV || !gV) return;
          const jV = function(VV, XV) {
            const PV = VV.getAttribute(function(VV) {
              const XV = Ht(VV);
              return XV.endsWith("-name") ? `${XV.slice(0,-5)}-timeout` : `${XV}-timeout`
            }(XV));
            return null === PV ? void 0 : Number(PV)
          }(SV, fV);
          tV.startUserAction(gV, {}, {
            triggerName: VV.type,
            initialActivityTimeout: jV
          })
        },
        processUserActionStarted: function(VV, PV) {
          const tV = VV,
            pV = mt(PV, IV, XV);
          new wp(tV, fV.debug, pV).attach()
        }
      }
    }
    const ep = "user_action_start",
      sp = {
        Normal: "normal",
        Critical: "critical"
      };
    var Yp = class {
        constructor() {
          this.buffer = []
        }
        addItem(VV) {
          this.buffer.push(VV)
        }
        flushBuffer(VV) {
          if (rV(VV))
            for (const XV of this.buffer) VV(XV);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Up = class extends eP {
        constructor(VV) {
          let {
            name: XV,
            parentId: PV,
            trigger: tV,
            transports: pV,
            attributes: fV,
            trackUserActionsExcludeItem: IV,
            importance: SV = sp.Normal,
            pushEvent: gV
          } = VV;
          super(), this.name = XV, this.attributes = fV, this.id = nX(), this.trigger = tV, this.parentId = null !== PV && void 0 !== PV ? PV : this.id, this.trackUserActionsExcludeItem = IV, this.importance = SV, this._pushEvent = gV, this._itemBuffer = new Yp, this._transports = pV, this._state = 0, this._start()
        }
        addItem(VV) {
          return 0 === this._state && (this._itemBuffer.addItem(VV), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = bX(), this._startTimeMono = kX())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((VV => {
            this._transports.execute(VV)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const VV = bX(),
            XV = kX() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((VV => {
            if (function(VV, XV) {
                return (null === XV || void 0 === XV ? void 0 : XV(VV)) || "measurement" === VV.type && "web-vitals" === VV.payload.type
              }(VV, this.trackUserActionsExcludeItem)) return void this._transports.execute(VV);
            const XV = HX(HX({}, VV), {}, {
              payload: HX(HX({}, VV.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(XV)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", HX({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: VV.toString(),
            userActionDuration: XV.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, vX(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: VV => (VV.action = {
              id: this.id,
              name: this.name
            }, VV)
          })
        }
        getState() {
          return this._state
        }
      };
    const Cp = new eP;

    function lp(VV, XV) {
      return !!VV && (0 === (null === VV || void 0 === VV ? void 0 : VV.getState()) && (VV.addItem(XV), !0))
    }
    var Ep = class extends XP {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = PP
        }
        initialize() {
          const {
            processUserEvent: VV,
            processUserActionStarted: XV
          } = np(TV, (VV => this.logWarn(VV)));
          this._processUserEvent = VV, this._processKeydown = XV => {
            [" ", "Enter"].includes(XV.key) && VV(XV)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Cp.subscribe((VV => {
            let {
              type: PV,
              userAction: tV,
              initialActivityTimeout: pV
            } = VV;
            "user_action_start" === PV && XV(tV, pV)
          }))
        }
        destroy() {
          var VV;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (VV = this._userActionSub) || void 0 === VV || VV.unsubscribe()
        }
      },
      Op = class extends XP {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = PP, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(VV) {
          const XV = {
            blockedURI: VV.blockedURI,
            columnNumber: VV.columnNumber,
            disposition: VV.disposition,
            documentURI: VV.documentURI,
            effectiveDirective: VV.effectiveDirective,
            lineNumber: VV.lineNumber,
            originalPolicy: VV.originalPolicy,
            referrer: VV.referrer,
            sample: VV.sample,
            sourceFile: VV.sourceFile,
            statusCode: VV.statusCode,
            violatedDirective: VV.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", vX(XV))
        }
      };
    var Fp = class extends eP {
      constructor(VV, XV) {
        var PV, tV, pV, fV;
        super(), this._tracking = !1, this.eventsObservable = VV, this._options = {
          inactivityMs: null !== (PV = null === XV || void 0 === XV ? void 0 : XV.inactivityMs) && void 0 !== PV ? PV : 100,
          drainTimeoutMs: null !== (tV = null === XV || void 0 === XV ? void 0 : XV.drainTimeoutMs) && void 0 !== tV ? tV : 1e4,
          isOperationStart: null !== (pV = null === XV || void 0 === XV ? void 0 : XV.isOperationStart) && void 0 !== pV ? pV : () => {},
          isOperationEnd: null !== (fV = null === XV || void 0 === XV ? void 0 : XV.isOperationEnd) && void 0 !== fV ? fV : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((VV => {
          var XV;
          this._lastEventTime = kX(), null === (XV = this._currentEvents) || void 0 === XV || XV.push(VV);
          const PV = this._options.isOperationStart(VV);
          var tV;
          PV && (null === (tV = this._activeOperations) || void 0 === tV || tV.set(PV, !0));
          const pV = this._options.isOperationEnd(VV);
          var fV;
          pV && (null === (fV = this._activeOperations) || void 0 === fV || fV.delete(pV));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = kX(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let VV;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), VV = this.hasActiveOperations() ? kX() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: VV
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Kp(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Kp(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(VV) {
        VV && clearTimeout(VV)
      }
    };

    function Kp(VV, XV, PV) {
      return VV && clearTimeout(VV), VV = setTimeout((() => {
        XV()
      }), PV)
    }
    let rp;
    const Wp = new Set,
      dp = new Map;
    let ap, ip, zp, vp, Dp, Bp, Qp, op, hp = !1;
    var qp = class extends XP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = PP
      }
      initialize() {
        const VV = bp(),
          XV = pp(),
          PV = function() {
            function VV(VV, XV) {
              const PV = null !== XV && void 0 !== XV ? XV : location.href;
              PV !== ip && (ap.notify({
                type: "url-change",
                from: ip,
                to: PV,
                trigger: VV
              }), ip = PV)
            }
            if (ap || (ap = new eP, ip = location.href), !hp)
              if ("navigation" in window && "NavigateEvent" in window) {
                Qp = XV => {
                  try {
                    const PV = null === XV || void 0 === XV ? void 0 : XV.destination;
                    (null === PV || void 0 === PV ? void 0 : PV.sameDocument) && "string" === typeof PV.url && VV("navigate", PV.url)
                  } catch (PV) {}
                }, window.navigation.addEventListener("navigate", Qp);
                const XV = window.NavigateEvent;
                XV && XV.prototype && "function" === typeof XV.prototype.intercept && (op || (op = XV.prototype.intercept), XV.prototype.intercept = function(XV) {
                  try {
                    const XV = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      PV = null === this || void 0 === this ? void 0 : this.destination;
                    XV && PV && !1 === PV.sameDocument && "string" === typeof PV.url && VV("navigate-intercept", PV.url)
                  } catch (PV) {}
                  return op.call(this, XV)
                }), hp = !0
              } else zp || (zp = window.history.pushState), window.history.pushState = function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                const pV = zp.apply(window.history, PV);
                return VV("pushState"), pV
              }, vp || (vp = window.history.replaceState), window.history.replaceState = function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                const pV = vp.apply(window.history, PV);
                return VV("replaceState"), pV
              }, Dp = () => VV("popstate"), Bp = () => VV("hashchange"), window.addEventListener("popstate", Dp), window.addEventListener("hashchange", Bp), hp = !0;
            return ap
          }(),
          tV = (pV = ["pointerdown", "keydown"], rp || (rp = new eP), pV.forEach((VV => {
            if (!Wp.has(VV)) {
              const XV = () => {
                rp.notify({
                  type: "interaction",
                  name: VV
                })
              };
              window.addEventListener(VV, XV), Wp.add(VV), dp.set(VV, XV)
            }
          })), rp);
        var pV;
        const fV = new Fp((new eP).merge(VV, XV, PV), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: VV => function(VV) {
            return VV.type === wP
          }(VV) ? VV.request.requestId : void 0,
          isOperationEnd: VV => function(VV) {
            return VV.type === nP
          }(VV) ? VV.request.requestId : void 0
        });
        fV.filter((VV => "tracking-ended" === VV.message)).subscribe((VV => {
          var XV, PV;
          if ((null === (XV = VV.events) || void 0 === XV ? void 0 : XV.some((VV => "url-change" === VV.type))) && (null === (PV = VV.events) || void 0 === PV ? void 0 : PV.some((VV => "dom-mutation" === VV.type)))) {
            var tV;
            const XV = null === (tV = VV.events) || void 0 === tV ? void 0 : tV.find((VV => "url-change" === VV.type));
            TV.api.pushEvent("faro.navigation", {
              fromUrl: null === XV || void 0 === XV ? void 0 : XV.from,
              toUrl: null === XV || void 0 === XV ? void 0 : XV.to,
              sameDocument: String(!0),
              duration: VV.duration
            })
          }
        })), tV.subscribe((() => {
          fV.startTracking()
        }))
      }
    };

    function Gp() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const XV = [new Ep, new zP, new zt, new tP, new vP, new qp];
      return !1 !== VV.enablePerformanceInstrumentation && XV.unshift(new Mt), !1 !== VV.enableContentSecurityPolicyInstrumentation && XV.push(new Op), !1 !== VV.captureConsole && XV.push(new aP), XV
    }
    var Jp = PV(8161);
    let Np, Rp;

    function Mp() {
      const VV = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Np === VV && Rp || (Rp = new Jp.UAParser(VV).getResult(), Np = VV), Rp
    }
    const Ap = () => {
        const {
          browser: VV,
          os: XV,
          ua: PV
        } = Mp(), {
          name: tV,
          version: pV
        } = VV, {
          name: fV,
          version: IV
        } = XV, SV = navigator.language, gV = PV.includes("Mobi"), jV = function() {
          if (!tV || !pV) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== tV && void 0 !== tV ? tV : uP,
            version: null !== pV && void 0 !== pV ? pV : uP,
            os: `${null!==fV&&void 0!==fV?fV:uP} ${null!==IV&&void 0!==IV?IV:uP}`,
            userAgent: null !== PV && void 0 !== PV ? PV : uP,
            language: null !== SV && void 0 !== SV ? SV : uP,
            mobile: gV,
            brands: null !== jV && void 0 !== jV ? jV : uP,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      yp = () => {
        const {
          name: VV,
          version: XV
        } = Mp().os;
        if (!VV && !XV) return {};
        const PV = {};
        return VV && (PV.name = VV), XV && (PV.version = XV), {
          os: PV
        }
      };

    function xp(VV) {
      var XV, PV, tV;
      return {
        id: null !== (XV = null === (PV = TV.config) || void 0 === PV || null === (PV = PV.sessionTracking) || void 0 === PV || null === (tV = PV.generateSessionId) || void 0 === tV ? void 0 : tV.call(PV)) && void 0 !== XV ? XV : nX(),
        attributes: VV
      }
    }
    const Hp = () => ({
      sdk: {
        name: "faro-web",
        version: PP
      }
    });
    var mp = class extends VP {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Vf = function(VV) {
      return VV.EXCEPTION = "exception", VV.LOG = "log", VV.MEASUREMENT = "measurement", VV.TRACE = "trace", VV.EVENT = "event", VV
    }({});
    const Xf = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Pf(VV, XV) {
      var PV, tV;
      if (void 0 === XV) return VV;
      if (void 0 === VV) return {
        resourceSpans: XV
      };
      const pV = null === (PV = VV.resourceSpans) || void 0 === PV ? void 0 : PV[0];
      if (void 0 === pV) return VV;
      const fV = (null === pV || void 0 === pV ? void 0 : pV.scopeSpans) || [],
        IV = (null === XV || void 0 === XV || null === (tV = XV[0]) || void 0 === tV ? void 0 : tV.scopeSpans) || [];
      return HX(HX({}, VV), {}, {
        resourceSpans: [HX(HX({}, pV), {}, {
          scopeSpans: [...fV, ...IV]
        })]
      })
    }

    function tf(VV) {
      let XV = {
        meta: {}
      };
      return void 0 !== VV[0] && (XV.meta = VV[0].meta), VV.forEach((VV => {
        switch (VV.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const PV = Xf[VV.type],
              tV = XV[PV];
            XV = HX(HX({}, XV), {}, {
              [PV]: void 0 === tV ? [VV.payload] : [...tV, VV.payload]
            });
            break
          }
          case "trace":
            XV = HX(HX({}, XV), {}, {
              traces: Pf(XV.traces, VV.payload.resourceSpans)
            })
        }
      })), XV
    }
    var pf = class extends mp {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = VV, this.name = "@grafana/faro-web-sdk:transport-console", this.version = PP
      }
      send(VV) {
        var XV;
        return this.unpatchedConsole[null !== (XV = this.options.level) && void 0 !== XV ? XV : sP.DEBUG]("New event", tf([VV]))
      }
    };
    const ff = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      If = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Sf = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      gf = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      jf = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Zf = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function bf(VV) {
      let {
        weekday: XV,
        day: PV,
        month: tV,
        year: pV,
        hour: fV,
        minute: IV,
        second: SV
      } = VV;
      if (pV < 1900 || PV < 1 || fV > 23 || IV > 59 || SV > 60) return;
      const gV = 60 === SV,
        jV = new Date(0);
      return jV.setUTCFullYear(pV, tV, PV), jV.setUTCHours(fV, IV, gV ? 59 : SV, 0), jV.getUTCDay() === XV && jV.getUTCDate() === PV && jV.getUTCMonth() === tV && jV.getUTCFullYear() === pV && jV.getUTCHours() === fV && jV.getUTCMinutes() === IV && jV.getUTCSeconds() === (gV ? 59 : SV) ? jV.getTime() + (gV ? 1e3 : 0) : void 0
    }
    var kf = class {
      constructor(VV) {
        this.options = VV, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var VV = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const XV = this.sequence++;
        let PV = !1;
        return {
          deliver: function() {
            var PV = Nt((function*(PV) {
              const tV = VV.options.getNow();
              let pV, fV = 0;
              for (;;) {
                var IV, SV, gV;
                const jV = VV.options.retry.maxAttempts - fV,
                  ZV = yield VV.runAttempt((() => PV(jV, VV.unloading)), fV > 0);
                if (fV += ZV.attemptsMade, "success" === ZV.kind) return {
                  kind: "success",
                  attempts: fV,
                  elapsedTimeMs: VV.options.getNow() - tV
                };
                if (pV = ZV.failure, "terminal" === ZV.kind || VV.unloading) return {
                  kind: "terminal",
                  attempts: fV,
                  elapsedTimeMs: VV.options.getNow() - tV,
                  failure: pV
                };
                if (fV >= VV.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: fV,
                  elapsedTimeMs: VV.options.getNow() - tV,
                  failure: pV,
                  reason: "retries-exhausted"
                };
                if (null != ZV.retryAfterMs && ZV.retryAfterMs > VV.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: fV,
                  elapsedTimeMs: VV.options.getNow() - tV,
                  failure: pV,
                  reason: "retry-after-too-long"
                };
                const cV = Math.min(null !== (IV = ZV.retryAfterMs) && void 0 !== IV ? IV : VV.options.retry.initialBackoffMs * Math.pow(VV.options.retry.backoffMultiplier, fV - 1), VV.options.retry.maxBackoffMs);
                if (null === (SV = (gV = VV.options).onRetry) || void 0 === SV || SV.call(gV, cV, fV + 1), yield VV.waitForTurn(XV, cV)) {
                  const XV = VV.options.retry.maxAttempts - fV,
                    pV = yield VV.runAttempt((() => PV(XV, !0)));
                  return fV += pV.attemptsMade, {
                    kind: "success" === pV.kind ? "success" : "terminal",
                    attempts: fV,
                    elapsedTimeMs: VV.options.getNow() - tV,
                    failure: "success" === pV.kind ? void 0 : pV.failure
                  }
                }
              }
            }));
            return function(VV) {
              return PV.apply(this, arguments)
            }
          }(),
          release: () => {
            PV || (PV = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const VV = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const XV of VV) XV.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((PV, tV) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const XV = () => {
                this.inProgress--, this.runNextAttempt()
              };
              VV().then((VV => {
                XV(), PV(VV)
              }), (VV => {
                XV(), tV(VV)
              }))
            },
            isRedelivery: XV
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const VV = this.options.getNow(),
            XV = this.attemptQueue.findIndex((XV => {
              let {
                isRedelivery: PV
              } = XV;
              return this.unloading || !PV || VV >= this.nextSendAt
            }));
          if (XV < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - VV)));
          const [PV] = this.attemptQueue.splice(XV, 1);
          PV.isRedelivery && !this.unloading && (this.nextSendAt = VV + 1), PV.run()
        }
      }
      waitForTurn(VV, XV) {
        const PV = Math.min(XV * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((XV => {
          this.waiting.push({
            sequence: VV,
            readyAt: this.options.getNow() + PV,
            resolve: XV
          }), this.waiting.sort(((VV, XV) => VV.readyAt === XV.readyAt ? VV.sequence - XV.sequence : VV.readyAt - XV.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const VV = this.waiting[0],
          XV = VV.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const XV = this.waiting.indexOf(VV);
          XV >= 0 && this.waiting.splice(XV, 1), VV.resolve(!1), this.scheduleNext()
        }), Math.max(0, XV - this.options.getNow()))
      }
    };

    function Lf(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if ({}.hasOwnProperty.call(VV, tV)) {
            if (XV.includes(tV)) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.includes(PV) || {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function Tf(VV) {
      const {
        size: XV,
        concurrency: PV
      } = VV, tV = [];
      let pV = 0;
      const fV = () => {
        if (pV < PV && tV.length) {
          const {
            producer: VV,
            resolve: XV,
            reject: PV
          } = tV.shift();
          pV++, VV().then((VV => {
            pV--, fV(), XV(VV)
          }), (VV => {
            pV--, fV(), PV(VV)
          }))
        }
      };
      return {
        add: VV => {
          if (tV.length + pV >= XV) throw new Error("Task buffer full");
          return new Promise(((XV, PV) => {
            tV.push({
              producer: VV,
              resolve: XV,
              reject: PV
            }), fV()
          }))
        }
      }
    }
    const wf = ["headers"],
      nf = ["keepalive", "signal"],
      ef = new Set([408, 425, 429, 500, 502, 503, 504]),
      sf = new Set([429, 503]);
    let Yf = 0,
      Uf = 0;
    var Cf = class extends Error {};
    var lf = class extends mp {
      constructor(VV) {
        var XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV;
        super(), this.options = VV, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = PP, this.pendingCustomSends = 0, this.getNow = null !== (XV = VV.getNow) && void 0 !== XV ? XV : Date.now, this.requestTimeoutMs = null !== (PV = VV.requestTimeoutMs) && void 0 !== PV ? PV : 1e4, this.compressionEnabled = null !== (tV = VV.requestCompression) && void 0 !== tV && tV && "undefined" !== typeof CompressionStream, VV.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new kf({
          bufferSize: null !== (pV = VV.bufferSize) && void 0 !== pV ? pV : 30,
          concurrency: null !== (fV = VV.concurrency) && void 0 !== fV ? fV : 5,
          retry: {
            maxAttempts: null !== (IV = null === (SV = VV.retry) || void 0 === SV ? void 0 : SV.maxAttempts) && void 0 !== IV ? IV : 3,
            initialBackoffMs: null !== (gV = null !== (jV = null === (ZV = VV.retry) || void 0 === ZV ? void 0 : ZV.initialBackoffMs) && void 0 !== jV ? jV : VV.defaultRateLimitBackoffMs) && void 0 !== gV ? gV : 1e3,
            maxBackoffMs: null !== (cV = null === (bV = VV.retry) || void 0 === bV ? void 0 : bV.maxBackoffMs) && void 0 !== cV ? cV : 3e4,
            backoffMultiplier: null !== (kV = null === (LV = VV.retry) || void 0 === LV ? void 0 : LV.backoffMultiplier) && void 0 !== kV ? kV : 2
          },
          getNow: this.getNow,
          getRandom: null !== (TV = VV.getRandom) && void 0 !== TV ? TV : Math.random,
          onRetry: (VV, XV) => {
            this.logDebug(`Retrying failed request after ${VV}ms. Attempt ${XV}.`)
          }
        }), this.customPromiseBuffer = Tf({
          size: null !== (wV = VV.bufferSize) && void 0 !== wV ? wV : 30,
          concurrency: null !== (nV = VV.concurrency) && void 0 !== nV ? nV : 5
        }), this.defaultPromiseBuffer = {
          add: VV => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(VV);
            const XV = this.deliveryQueue.reserve();
            if (!XV) throw new Error("Task buffer full");
            return this.runBufferedTask(XV, VV)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (VV => {
          VV.persisted && this.deliveryQueue.resume()
        })))
      }
      send(VV) {
        var XV = this;
        return Nt((function*() {
          const PV = XV.promiseBuffer;
          if (PV !== XV.defaultPromiseBuffer || PV.add !== XV.defaultBufferAdd) {
            XV.pendingCustomSends++;
            try {
              yield PV.add((() => XV.deliver(VV)))
            } catch (tV) {
              XV.logError("Permanent delivery failure", {
                error: tV,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              XV.pendingCustomSends--
            }
          } else yield XV.deliver(VV)
        }))()
      }
      runBufferedTask(VV, XV) {
        return Nt((function*() {
          let PV;
          try {
            return yield VV.deliver(Nt((function*() {
              return PV = yield XV(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), PV
          } finally {
            VV.release()
          }
        }))()
      }
      deliver(VV) {
        var XV = this;
        return Nt((function*() {
          const PV = XV.deliveryQueue.reserve();
          if (PV) try {
            const tV = yield XV.prepareRequest(VV), pV = yield PV.deliver(((VV, PV) => XV.performAttempt(tV, VV, PV)));
            "terminal" === pV.kind && XV.logError("retries-exhausted" === pV.reason ? "Delivery retries exhausted" : "Permanent delivery failure", ZX(ZX({}, pV.failure), {}, {
              reason: pV.reason,
              attempts: pV.attempts,
              elapsedTimeMs: pV.elapsedTimeMs
            }))
          } catch (tV) {
            XV.logError("Permanent delivery failure", {
              error: tV,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            PV.release()
          } else XV.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var VV;
        return [this.options.url].concat(null !== (VV = this.config.ignoreUrls) && void 0 !== VV ? VV : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(VV) {
        var XV = this;
        return Nt((function*() {
          var PV, tV;
          const pV = tf(VV),
            fV = null === (PV = pV.meta.session) || void 0 === PV ? void 0 : PV.id,
            IV = JSON.stringify(pV),
            SV = null !== (tV = XV.options.requestOptions) && void 0 !== tV ? tV : {},
            {
              headers: gV = {}
            } = SV,
            jV = Lf(SV, wf),
            {
              keepalive: ZV,
              signal: cV
            } = jV,
            bV = Lf(jV, nf),
            kV = {};
          for (const [VV, XV] of Object.entries(gV)) kV[VV] = "function" === typeof XV ? yield XV(): XV;
          let LV = IV,
            TV = function(VV) {
              return "undefined" === typeof TextEncoder ? VV.length : (new TextEncoder).encode(VV).byteLength
            }(IV);
          const wV = {};
          return XV.compressionEnabled && (LV = yield XV.compress(IV), TV = LV.size, wV["Content-Encoding"] = "gzip"), {
            bodySize: TV,
            sessionId: fV,
            requestInit: ZX({
              method: "POST",
              headers: ZX(ZX(ZX(ZX(ZX({
                "Content-Type": "application/json"
              }, wV), kV), XV.options.apiKey ? {
                "x-api-key": XV.options.apiKey
              } : {}), fV ? {
                "x-faro-session-id": fV
              } : {}), {}, {
                "Idempotency-Key": nX(20)
              }),
              body: LV
            }, bV)
          }
        }))()
      }
      performAttempt(VV, XV, PV) {
        var tV = this;
        return Nt((function*() {
          var pV;
          const fV = null === (pV = tV.options.requestOptions) || void 0 === pV ? void 0 : pV.signal;
          if (null === fV || void 0 === fV ? void 0 : fV.aborted) return {
            kind: "terminal",
            failure: {
              error: fV.reason
            },
            attemptsMade: 0
          };
          let IV = 0;
          try {
            var SV;
            const pV = yield tV.fetchWithKeepaliveFallback(VV.requestInit, VV.bodySize, !!PV || (null === (SV = tV.options.requestOptions) || void 0 === SV ? void 0 : SV.keepalive), XV, (() => IV++));
            if (tV.handleResponse(pV, VV.sessionId), pV.status >= 200 && pV.status < 300) return {
              kind: "success",
              attemptsMade: IV
            };
            const fV = {
              status: pV.status
            };
            return !ef.has(pV.status) || PV ? {
              kind: "terminal",
              failure: fV,
              attemptsMade: IV
            } : {
              kind: "retry",
              failure: fV,
              attemptsMade: IV,
              retryAfterMs: sf.has(pV.status) ? tV.getRetryAfterDelayMs(pV) : void 0
            }
          } catch (gV) {
            const VV = {
              error: gV
            };
            return (null === fV || void 0 === fV ? void 0 : fV.aborted) || !tV.isFetchNetworkError(gV) || PV ? {
              kind: "terminal",
              failure: VV,
              attemptsMade: IV
            } : {
              kind: "retry",
              failure: VV,
              attemptsMade: IV
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(VV, XV, PV, tV, pV) {
        var fV = this;
        return Nt((function*() {
          const IV = fV.getNow(),
            SV = fV.reserveKeepalive(XV, PV);
          try {
            return yield fV.fetchWithTimeout(ZX(ZX({}, VV), {}, {
              keepalive: SV.keepalive
            }), fV.requestTimeoutMs, pV)
          } catch (jV) {
            var gV;
            if (SV.keepalive && tV > 1 && fV.isFetchNetworkError(jV) && !(jV instanceof Cf) && !(null === (gV = fV.options.requestOptions) || void 0 === gV || null === (gV = gV.signal) || void 0 === gV ? void 0 : gV.aborted)) {
              fV.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const XV = fV.requestTimeoutMs - (fV.getNow() - IV);
              return fV.fetchWithTimeout(ZX(ZX({}, VV), {}, {
                keepalive: !1
              }), XV, pV)
            }
            throw jV
          } finally {
            SV.release()
          }
        }))()
      }
      fetchWithTimeout(VV, XV, PV) {
        var tV = this;
        return Nt((function*() {
          var pV;
          const fV = null === (pV = tV.options.requestOptions) || void 0 === pV ? void 0 : pV.signal;
          if (tV.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return PV(), fetch(tV.options.url, ZX(ZX({}, VV), {}, {
            signal: fV
          }));
          if (XV <= 0) throw new Cf("Request timed out");
          const IV = new AbortController,
            SV = () => IV.abort(null === fV || void 0 === fV ? void 0 : fV.reason);
          null === fV || void 0 === fV || fV.addEventListener("abort", SV, {
            once: !0
          });
          let gV = !1;
          const jV = setTimeout((() => {
            gV = !0, IV.abort()
          }), XV);
          try {
            return PV(), yield fetch(tV.options.url, ZX(ZX({}, VV), {}, {
              signal: IV.signal
            }))
          } catch (ZV) {
            if (gV && !(null === fV || void 0 === fV ? void 0 : fV.aborted)) throw new Cf("Request timed out");
            throw ZV
          } finally {
            clearTimeout(jV), null === fV || void 0 === fV || fV.removeEventListener("abort", SV)
          }
        }))()
      }
      getRetryAfterDelayMs(VV) {
        const XV = VV.headers.get("Retry-After");
        if (!XV) return;
        if (/^\d+$/.test(XV)) {
          const VV = 1e3 * Number(XV);
          return Number.isFinite(VV) ? VV : Number.POSITIVE_INFINITY
        }
        const PV = this.getNow(),
          tV = function(VV, XV) {
            const PV = ff.exec(VV);
            if (PV) {
              const [, VV, XV, tV, pV, fV, IV, SV] = PV;
              return bf({
                weekday: gf.indexOf(VV),
                day: Number(XV),
                month: Zf.indexOf(tV),
                year: Number(pV),
                hour: Number(fV),
                minute: Number(IV),
                second: Number(SV)
              })
            }
            const tV = If.exec(VV);
            if (tV) {
              const [, VV, PV, IV, SV, gV, jV, ZV] = tV, cV = new Date(XV);
              if (Number.isNaN(cV.getTime())) return;
              const bV = cV.getUTCFullYear();
              let kV = 100 * Math.floor(bV / 100) + Number(SV);
              kV < bV && (kV += 100);
              const LV = Zf.indexOf(IV),
                TV = {
                  month: LV,
                  day: Number(PV),
                  hour: Number(gV),
                  minute: Number(jV),
                  second: Number(ZV),
                  millisecond: 0
                },
                wV = {
                  month: cV.getUTCMonth(),
                  day: cV.getUTCDate(),
                  hour: cV.getUTCHours(),
                  minute: cV.getUTCMinutes(),
                  second: cV.getUTCSeconds(),
                  millisecond: cV.getUTCMilliseconds()
                };
              return (kV > bV + 50 || kV === bV + 50 && (fV = wV, ((pV = TV).month - fV.month || pV.day - fV.day || pV.hour - fV.hour || pV.minute - fV.minute || pV.second - fV.second || pV.millisecond - fV.millisecond) > 0)) && (kV -= 100), bf({
                weekday: jf.indexOf(VV),
                day: Number(PV),
                month: LV,
                year: kV,
                hour: Number(gV),
                minute: Number(jV),
                second: Number(ZV)
              })
            }
            var pV, fV;
            const IV = Sf.exec(VV);
            if (!IV) return;
            const [, SV, gV, jV, ZV, cV, bV, kV, LV] = IV;
            return bf({
              weekday: gf.indexOf(SV),
              day: Number(null !== jV && void 0 !== jV ? jV : ZV),
              month: Zf.indexOf(gV),
              year: Number(LV),
              hour: Number(cV),
              minute: Number(bV),
              second: Number(kV)
            })
          }(XV, PV);
        return null == tV ? void 0 : Math.max(0, tV - PV)
      }
      reserveKeepalive(VV, XV) {
        if (!1 === XV || VV > 6e4 || Yf + VV > 6e4 || Uf >= 9) return {
          keepalive: !1,
          release: GX
        };
        Yf += VV, Uf++;
        let PV = !1;
        return {
          keepalive: !0,
          release: () => {
            PV || (PV = !0, Yf -= VV, Uf--)
          }
        }
      }
      handleResponse(VV, XV) {
        202 === VV.status && "invalid" === VV.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), XV), VV.text().catch(GX)
      }
      isFetchNetworkError(VV) {
        return VV instanceof TypeError || VV instanceof Cf || VV instanceof DOMException && "AbortError" === VV.name
      }
      compress(VV) {
        return Nt((function*() {
          const XV = [],
            PV = new ReadableStream({
              start(XV) {
                XV.enqueue((new TextEncoder).encode(VV)), XV.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: VV,
              value: tV
            } = yield PV.read();
            if (VV) return new Blob(XV);
            XV.push(tV)
          }
        }))()
      }
      extendFaroSession(VV, XV, PV) {
        var tV, pV;
        const fV = VV.sessionTracking;
        if (!(null === fV || void 0 === fV ? void 0 : fV.enabled)) return void XV("Session expired.");
        const {
          fetchUserSession: IV,
          storeUserSession: SV
        } = qX(fV), gV = null === (tV = this.metas.value.session) || void 0 === tV ? void 0 : tV.id, jV = null === (pV = IV()) || void 0 === pV ? void 0 : pV.sessionId;
        PV && PV === gV && PV === jV ? (WX({
          fetchUserSession: IV,
          storeUserSession: SV
        })({
          forceSessionExtend: !0
        }), XV("Session expired; created new session.")) : XV("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Ef = () => {
      const VV = window.k6;
      return {
        k6: ZX({
          isK6Browser: !0
        }, (null === VV || void 0 === VV ? void 0 : VV.testRunId) && {
          testRunId: null === VV || void 0 === VV ? void 0 : VV.testRunId
        })
      }
    };
    let Of, Ff;

    function Kf() {
      let {
        generatePageId: VV,
        initialPageMeta: XV
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const PV = location.href;
        return rV(VV) && Of !== PV && (Of = PV, Ff = VV(location)), {
          page: ZX(ZX({
            url: PV
          }, Ff ? {
            id: Ff
          } : {}), XV)
        }
      }
    }

    function rf() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mX,
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const PV = NX;
      return XV > 0 && (PV.error = XV >= 1 ? function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        VV.error(`${PV.prefix}\n`, ...tV)
      } : GX, PV.warn = XV >= 2 ? function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        VV.warn(`${PV.prefix}\n`, ...tV)
      } : GX, PV.info = XV >= 3 ? function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        VV.info(`${PV.prefix}\n`, ...tV)
      } : GX, PV.debug = XV >= 4 ? function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        VV.debug(`${PV.prefix}\n`, ...tV)
      } : GX), PV
    }
    const Wf = "faro",
      df = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      af = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function zf(VV) {
      var XV, PV, pV, fV, IV, SV;
      const gV = [],
        ZV = rf(VV.unpatchedConsole, VV.internalLoggerLevel);
      VV.transports ? ((VV.url || VV.apiKey) && ZV.error('if "transports" is defined, "url" and "apiKey" should not be defined'), gV.push(...VV.transports)) : VV.url ? gV.push(new lf({
        url: VV.url,
        apiKey: VV.apiKey,
        requestCompression: VV.requestCompression
      })) : ZV.error('either "url" or "transports" must be defined');
      const {
        dedupe: cV = !0,
        eventDomain: bV = tV,
        globalObjectKey: kV = Wf,
        instrumentations: LV = Gp(),
        internalLoggerLevel: TV = RX,
        isolate: wV = !1,
        logArgsSerializer: nV = dP,
        metas: eV = vf(VV),
        paused: sV = !1,
        preventGlobalExposure: YV = !1,
        unpatchedConsole: UV = mX,
        url: CV,
        experimental: lV
      } = VV, EV = Lf(VV, af), OV = null !== (XV = null === lV || void 0 === lV ? void 0 : lV.trackNavigation) && void 0 !== XV && XV, FV = {
        dataAttributeName: Ht(null !== (PV = null === (pV = VV.userActionsInstrumentation) || void 0 === pV ? void 0 : pV.dataAttributeName) && void 0 !== PV ? PV : At),
        excludeItem: null === (fV = VV.userActionsInstrumentation) || void 0 === fV ? void 0 : fV.excludeItem,
        initialActivityTimeout: mt(null === (IV = VV.userActionsInstrumentation) || void 0 === IV ? void 0 : IV.initialActivityTimeout, 100, (VV => ZV.warn(VV)))
      };
      return ZX(ZX({}, EV), {}, {
        batching: ZX(ZX({}, df), VV.batching),
        dedupe: cV,
        globalObjectKey: kV,
        instrumentations: uf(LV, VV),
        internalLoggerLevel: TV,
        isolate: wV,
        logArgsSerializer: nV,
        metas: eV,
        parseStacktrace: TP,
        paused: sV,
        preventGlobalExposure: YV,
        transports: gV,
        unpatchedConsole: UV,
        eventDomain: bV,
        ignoreUrls: [...null !== (SV = VV.ignoreUrls) && void 0 !== SV ? SV : [], ...CV ? [CV] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: ZX(ZX(ZX({}, jV), VV.sessionTracking), Df({
          trackGeolocation: VV.trackGeolocation,
          sessionTracking: VV.sessionTracking
        })),
        userActionsInstrumentation: FV,
        experimental: {
          trackNavigation: OV
        }
      })
    }

    function uf(VV, XV) {
      let {
        experimental: PV
      } = XV;
      var tV;
      const pV = null !== (tV = null === PV || void 0 === PV ? void 0 : PV.trackNavigation) && void 0 !== tV && tV;
      return VV.filter((VV => !("@grafana/faro-web-sdk:instrumentation-navigation" === VV.name && !pV)))
    }

    function vf(VV) {
      var XV, PV, tV;
      const {
        page: pV,
        generatePageId: fV
      } = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.pageTracking) && void 0 !== XV ? XV : {}, IV = [Ap, yp, Kf({
        generatePageId: fV,
        initialPageMeta: pV
      }), ...null !== (PV = VV.metas) && void 0 !== PV ? PV : [], Hp];
      return KV(null === (tV = window) || void 0 === tV ? void 0 : tV.k6) ? [...IV, Ef] : IV
    }

    function Df(VV) {
      let {
        trackGeolocation: XV,
        sessionTracking: PV
      } = VV;
      var tV;
      const pV = {};
      return OV(XV) && (pV.geoLocationTrackingEnabled = XV), RV(pV) ? {} : {
        session: ZX(ZX({}, null !== (tV = null === PV || void 0 === PV ? void 0 : PV.session) && void 0 !== tV ? tV : {}), {}, {
          overrides: pV
        })
      }
    }
    const Bf = new WeakSet;

    function Qf(VV) {
      return Bf.add(VV), VV
    }

    function of(VV, XV) {
      if (VV.capture) return Qf(VV.capture(XV));
      const PV = Qf(VV.value);
      return null === XV || void 0 === XV || XV(), PV
    }

    function hf(VV) {
      const XV = `__faroBundleId_${VV}`,
        PV = null === ZV || void 0 === ZV ? void 0 : ZV[XV];
      if ("string" === typeof PV && "" !== PV) return PV;
      const tV = "undefined" !== typeof window ? window[XV] : void 0;
      return "string" === typeof tV && "" !== tV ? tV : void 0
    }

    function qf(VV) {
      var XV, PV;
      const tV = VV.config.app.name,
        pV = tV ? function(VV) {
          return null === ZV || void 0 === ZV ? void 0 : ZV[`__faroGitHash_${VV}`]
        }(tV) : void 0,
        fV = {
          sdk: {
            version: PP,
            name: "faro"
          },
          app: HX({
            bundleId: tV && hf(tV)
          }, void 0 !== pV ? {
            gitHash: pV
          } : {})
        },
        IV = null === (XV = VV.config.sessionTracking) || void 0 === XV ? void 0 : XV.session;
      IV && VV.api.setSession(IV), VV.config.app && (fV.app = HX(HX({}, VV.config.app), fV.app)), VV.config.user && (fV.user = VV.config.user), VV.config.view && (fV.view = VV.config.view), VV.metas.add(fV, ...null !== (PV = VV.config.metas) && void 0 !== PV ? PV : [])
    }
    var Gf = class {
      constructor(VV, XV) {
        var PV, tV;
        this.signalBuffer = [], this.itemLimit = null !== (PV = null === XV || void 0 === XV ? void 0 : XV.itemLimit) && void 0 !== PV ? PV : 50, this.sendTimeout = null !== (tV = null === XV || void 0 === XV ? void 0 : XV.sendTimeout) && void 0 !== tV ? tV : 250, this.paused = (null === XV || void 0 === XV ? void 0 : XV.paused) || !1, this.sendFn = VV, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(VV) {
        this.paused || (this.signalBuffer.push(VV), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(VV) {
        const XV = new Map;
        return VV.forEach((VV => {
          const PV = JSON.stringify(VV.meta);
          let tV = XV.get(PV);
          tV = void 0 === tV ? [VV] : [...tV, VV], XV.set(PV, tV)
        })), Array.from(XV.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const VV = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(VV).forEach(this.sendFn)
        } catch (XV) {
          throw this.signalBuffer = [...VV, ...this.signalBuffer], this.trimBufferToLimit(), XV
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Jf(VV, XV, PV, tV) {
      var pV;
      XV.debug("Initializing transports");
      const fV = [];
      let IV = [];
      const SV = VV => {
        let XV = VV;
        for (const tV of IV) {
          const VV = XV.map(tV).filter(Boolean);
          if (0 === VV.length) return [];
          XV = Nf(VV, PV)
        }
        return XV
      };
      let gV;
      (null === (pV = PV.batching) || void 0 === pV ? void 0 : pV.enabled) && (gV = new Gf((VV => {
        const PV = SV(VV);
        if (0 !== PV.length)
          for (const tV of fV) XV.debug(`Transporting item using ${tV.name}\n`, PV), tV.isBatched() && tV.send(PV)
      }), {
        sendTimeout: PV.batching.sendTimeout,
        itemLimit: PV.batching.itemLimit,
        paused: PV.paused
      }));
      return {
        add: function() {
          XV.debug("Adding transports");
          for (var pV = arguments.length, IV = new Array(pV), SV = 0; SV < pV; SV++) IV[SV] = arguments[SV];
          IV.forEach((pV => {
            XV.debug(`Adding "${pV.name}" transport`), fV.some((VV => VV === pV)) ? XV.warn(`Transport ${pV.name} is already added`) : (pV.unpatchedConsole = VV, pV.internalLogger = XV, pV.config = PV, pV.metas = tV, fV.push(pV))
          }))
        },
        addBeforeSendHooks: function() {
          XV.debug("Adding beforeSendHooks\n", IV);
          for (var VV = arguments.length, PV = new Array(VV), tV = 0; tV < VV; tV++) PV[tV] = arguments[tV];
          PV.forEach((VV => {
            VV && IV.push(VV)
          }))
        },
        getBeforeSendHooks: () => [...IV],
        execute: VV => {
          var pV;
          if (!PV.paused && oX(tV).shouldCapture()) {
            if (cV = VV.meta, !Bf.has(cV)) {
              var IV, jV, ZV;
              const XV = null === (IV = tV.value.session) || void 0 === IV ? void 0 : IV.id,
                pV = of(tV);
              if (PV.paused) return;
              const fV = HX({}, VV.meta);
              (null === (jV = fV.session) || void 0 === jV ? void 0 : jV.id) === XV && (null === (ZV = pV.session) || void 0 === ZV ? void 0 : ZV.id) !== XV && (void 0 === pV.session ? delete fV.session : fV.session = pV.session), VV = HX(HX({}, VV), {}, {
                meta: Qf(fV)
              })
            }
            var cV;
            (null === (pV = PV.batching) || void 0 === pV ? void 0 : pV.enabled) && (null === gV || void 0 === gV || gV.addItem(VV)), (VV => {
              var tV;
              if ((null === (tV = PV.batching) || void 0 === tV ? void 0 : tV.enabled) && fV.every((VV => VV.isBatched()))) return;
              const [pV] = SV([VV]);
              if (void 0 !== pV)
                for (const SV of fV) {
                  var IV;
                  XV.debug(`Transporting item using ${SV.name}\n`, pV), SV.isBatched() ? (null === (IV = PV.batching) || void 0 === IV ? void 0 : IV.enabled) || SV.send([pV]) : SV.send(pV)
                }
            })(VV)
          }
        },
        isPaused: () => PV.paused,
        pause: () => {
          XV.debug("Pausing transports"), null === gV || void 0 === gV || gV.pause(), PV.paused = !0
        },
        remove: function() {
          XV.debug("Removing transports");
          for (var VV = arguments.length, PV = new Array(VV), tV = 0; tV < VV; tV++) PV[tV] = arguments[tV];
          PV.forEach((VV => {
            XV.debug(`Removing "${VV.name}" transport`);
            const PV = fV.indexOf(VV); - 1 !== PV ? fV.splice(PV, 1) : XV.warn(`Transport "${VV.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var VV = arguments.length, PV = new Array(VV), tV = 0; tV < VV; tV++) PV[tV] = arguments[tV];
          XV.debug("Removing beforeSendHooks"), IV = IV.filter((VV => !PV.includes(VV)))
        },
        get transports() {
          return [...fV]
        },
        unpause: () => {
          XV.debug("Unpausing transports"), null === gV || void 0 === gV || gV.start(), PV.paused = !1
        }
      }
    }

    function Nf(VV, XV) {
      if (XV.preserveOriginalError)
        for (const PV of VV) "exception" === PV.type && delete PV.payload.originalError;
      return VV
    }
    let Rf = mX;

    function Mf(VV) {
      var XV;
      return Rf = null !== (XV = VV.unpatchedConsole) && void 0 !== XV ? XV : Rf, Rf
    }
    let Af, yf = NX;

    function xf(VV, XV) {
      return yf = rf(VV, XV.internalLoggerLevel), yf
    }

    function Hf(VV) {
      let {
        internalLogger: XV,
        config: PV,
        metas: tV,
        transports: pV,
        tracesApi: fV,
        userActionsApi: IV
      } = VV;
      var SV;
      XV.debug("Initializing exceptions API");
      let gV = null;
      Af = null !== (SV = PV.parseStacktrace) && void 0 !== SV ? SV : Af;
      const jV = VV => {
          XV.debug("Changing stacktrace parser"), Af = null !== VV && void 0 !== VV ? VV : Af
        },
        {
          ignoreErrors: ZV = [],
          preserveOriginalError: cV
        } = PV;
      return jV(PV.parseStacktrace), {
        changeStacktraceParser: jV,
        getStacktraceParser: () => Af,
        pushError: function(VV) {
          let {
            skipDedupe: SV,
            stackFrames: jV,
            type: bV,
            context: kV,
            spanContext: LV,
            timestampOverwriteMs: TV,
            originalError: wV,
            fingerprint: nV,
            fatal: eV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(VV, XV) {
              const {
                message: PV,
                name: tV,
                stack: pV
              } = XV;
              return fV = VV, IV = PV + " " + tV + " " + pV, fV.some((VV => CV(VV) ? IV.includes(VV) : !!IV.match(VV)));
              var fV, IV
            }(ZV, null !== wV && void 0 !== wV ? wV : VV)) try {
            var sV, YV;
            if (!oX(tV).shouldCapture()) return;
            const ZV = vX(HX(HX({}, function(VV) {
                let XV = VV.cause;
                DV(XV) ? XV = VV.cause.toString() : null !== XV && (KV(VV.cause) || WV(VV.cause)) ? XV = uX(VV.cause) : null != XV && (XV = VV.cause.toString());
                return null == XV ? {} : {
                  cause: XV
                }
              }(null !== wV && void 0 !== wV ? wV : VV)), null !== kV && void 0 !== kV ? kV : {})),
              CV = HX(HX(HX(HX({
                type: bV || VV.name || "Error",
                value: VV.message,
                timestamp: TV ? TX(TV) : LX(),
                trace: LV ? {
                  trace_id: LV.traceId,
                  span_id: LV.spanId
                } : fV.getTraceContext()
              }, RV(ZV) ? {} : {
                context: ZV
              }), cV ? {
                originalError: wV
              } : {}), nV ? {
                fingerprint: nV
              } : {}), void 0 !== eV ? {
                fatal: eV
              } : {});
            jV = null !== (sV = jV) && void 0 !== sV ? sV : VV.stack ? null === Af || void 0 === Af ? void 0 : Af(VV).frames : void 0, (null === jV || void 0 === jV ? void 0 : jV.length) && (CV.stacktrace = {
              frames: jV
            });
            const lV = {
              type: CV.type,
              value: CV.value,
              stacktrace: CV.stacktrace,
              context: CV.context,
              fingerprint: CV.fingerprint,
              fatal: null !== (YV = CV.fatal) && void 0 !== YV && YV
            };
            if (!SV && PV.dedupe && !UV(gV) && eX(lV, gV)) return void XV.debug("Skipping error push because it is the same as the last one\n", CV);
            const EV = gV,
              OV = of(tV);
            if (gV !== EV && !SV && PV.dedupe && eX(lV, gV)) return;
            gV = lV;
            const FV = {
              meta: OV,
              payload: CV,
              type: "exception"
            };
            XV.debug("Pushing exception\n", FV), lp(IV.getActiveUserAction(), FV) || pV.execute(FV)
          } catch (lV) {
            XV.error("Error pushing event", lV)
          }
        }
      }
    }

    function mf(VV, XV, PV, tV, pV) {
      XV.debug("Initializing API");
      let fV = null;
      const IV = function(VV) {
          let {
            transports: XV,
            internalLogger: PV,
            config: tV,
            pushEvent: pV
          } = VV;
          var fV;
          const IV = null === (fV = tV.userActionsInstrumentation) || void 0 === fV ? void 0 : fV.excludeItem;
          let SV;
          const gV = () => SV;
          return {
            startUserAction: (VV, tV, fV) => {
              if (void 0 === gV()) {
                const PV = new Up({
                  name: VV,
                  transports: XV,
                  attributes: tV,
                  trigger: (null === fV || void 0 === fV ? void 0 : fV.triggerName) || "faroApiCall",
                  importance: (null === fV || void 0 === fV ? void 0 : fV.importance) || sp.Normal,
                  trackUserActionsExcludeItem: IV,
                  pushEvent: pV
                });
                return PV.filter((VV => [3, 2].includes(VV))).first().subscribe((() => {
                  SV = void 0
                })), Cp.notify({
                  type: ep,
                  userAction: PV,
                  initialActivityTimeout: null === fV || void 0 === fV ? void 0 : fV.initialActivityTimeout
                }), SV = PV, SV
              }
              PV.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: gV
          }
        }({
          transports: pV,
          config: PV,
          internalLogger: XV,
          pushEvent: (VV, PV, tV, pV) => {
            fV ? fV(VV, PV, tV, pV) : XV.warn("pushEventImpl is not initialized. Event dropped:", {
              name: VV,
              attributes: PV,
              domain: tV,
              options: pV
            })
          }
        }),
        SV = function(VV, XV, PV, tV, pV) {
          let fV;
          return XV.debug("Initializing traces API"), {
            getOTEL: () => fV,
            getTraceContext: () => {
              const VV = null === fV || void 0 === fV ? void 0 : fV.trace.getSpanContext(fV.context.active());
              return VV ? {
                trace_id: VV.traceId,
                span_id: VV.spanId
              } : void 0
            },
            initOTEL: (VV, PV) => {
              XV.debug("Initializing OpenTelemetry"), fV = {
                trace: VV,
                context: PV
              }
            },
            isOTELInitialized: () => !!fV,
            pushTraces: VV => {
              try {
                if (!oX(tV).shouldCapture()) return;
                const PV = {
                  type: "trace",
                  payload: VV,
                  meta: of(tV)
                };
                XV.debug("Pushing trace\n", PV), pV.execute(PV)
              } catch (PV) {
                XV.error("Error pushing trace\n", PV)
              }
            }
          }
        }(0, XV, 0, tV, pV),
        gV = {
          unpatchedConsole: VV,
          internalLogger: XV,
          userActionsApi: IV,
          config: PV,
          metas: tV,
          transports: pV,
          tracesApi: SV
        },
        jV = function(VV) {
          let {
            internalLogger: XV,
            config: PV,
            metas: tV,
            transports: pV,
            tracesApi: fV,
            userActionsApi: IV
          } = VV, SV = null;
          return {
            pushEvent: function(VV, gV, jV) {
              let {
                skipDedupe: ZV,
                spanContext: cV,
                timestampOverwriteMs: bV,
                customPayloadTransformer: kV = VV => VV
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!oX(tV).shouldCapture()) return;
                const LV = vX(gV),
                  TV = kV({
                    name: VV,
                    domain: null !== jV && void 0 !== jV ? jV : PV.eventDomain,
                    attributes: RV(LV) ? void 0 : LV,
                    timestamp: bV ? TX(bV) : LX(),
                    trace: cV ? {
                      trace_id: cV.traceId,
                      span_id: cV.spanId
                    } : fV.getTraceContext()
                  }),
                  wV = {
                    name: TV.name,
                    attributes: TV.attributes,
                    domain: TV.domain
                  };
                if (!ZV && PV.dedupe && !UV(SV) && eX(wV, SV)) return void XV.debug("Skipping event push because it is the same as the last one\n", TV);
                const nV = SV,
                  eV = of(tV);
                if (SV !== nV && !ZV && PV.dedupe && eX(wV, SV)) return;
                SV = wV;
                const sV = {
                  meta: eV,
                  payload: TV,
                  type: "event"
                };
                XV.debug("Pushing event\n", sV), lp(IV.getActiveUserAction(), sV) || pV.execute(sV)
              } catch (LV) {
                XV.error("Error pushing event", LV)
              }
            }
          }
        }(gV);
      return fV = jV.pushEvent, HX(HX(HX(HX(HX(HX(HX({}, SV), Hf(gV)), function(VV) {
        let XV, PV, tV, pV, {
          internalLogger: fV,
          metas: IV
        } = VV;
        fV.debug("Initializing meta API");
        const SV = VV => {
            PV && IV.remove(PV), PV = {
              user: VV
            }, IV.add(PV)
          },
          gV = (VV, PV) => {
            var tV;
            const pV = null === PV || void 0 === PV ? void 0 : PV.overrides,
              fV = pV ? {
                overrides: HX(HX({}, null === XV || void 0 === XV || null === (tV = XV.session) || void 0 === tV ? void 0 : tV.overrides), pV)
              } : {};
            XV && IV.remove(XV), XV = {
              session: HX(HX({}, RV(VV) ? void 0 : VV), fV)
            }, IV.add(XV)
          },
          jV = (VV, XV) => {
            oX(IV).notifySessionUpdate({
              type: "replace",
              session: VV,
              overrides: null === XV || void 0 === XV ? void 0 : XV.overrides
            }), gV(VV, XV)
          },
          ZV = () => IV.value.session,
          cV = () => IV.value.page;
        return {
          setUser: SV,
          resetUser: SV,
          setSession: jV,
          resetSession: jV,
          getSession: ZV,
          setView: (VV, XV) => {
            var PV;
            if ((null === XV || void 0 === XV ? void 0 : XV.overrides) && (oX(IV).notifySessionUpdate({
                type: "overrides",
                overrides: XV.overrides
              }), gV(ZV(), {
                overrides: XV.overrides
              })), (null === tV || void 0 === tV || null === (PV = tV.view) || void 0 === PV ? void 0 : PV.name) === (null === VV || void 0 === VV ? void 0 : VV.name)) return;
            const pV = tV;
            tV = {
              view: VV
            }, IV.add(tV), pV && IV.remove(pV)
          },
          getView: () => IV.value.view,
          setPage: VV => {
            var XV;
            const PV = CV(VV) ? HX(HX({}, null !== (XV = null === pV || void 0 === pV ? void 0 : pV.page) && void 0 !== XV ? XV : cV()), {}, {
              id: VV
            }) : VV;
            pV && IV.remove(pV), pV = {
              page: PV
            }, IV.add(pV)
          },
          getPage: cV
        }
      }(gV)), function(VV) {
        let {
          internalLogger: XV,
          config: PV,
          metas: tV,
          transports: pV,
          tracesApi: fV,
          userActionsApi: IV
        } = VV;
        var SV;
        XV.debug("Initializing logs API");
        let gV = null;
        const jV = null !== (SV = PV.logArgsSerializer) && void 0 !== SV ? SV : dP;
        return {
          pushLog: function(VV) {
            let {
              context: SV,
              level: ZV,
              skipDedupe: cV,
              spanContext: bV,
              timestampOverwriteMs: kV
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oX(tV).shouldCapture()) return;
              const LV = vX(SV),
                TV = {
                  message: jV(VV),
                  level: null !== ZV && void 0 !== ZV ? ZV : "log",
                  context: RV(LV) ? void 0 : LV,
                  timestamp: kV ? TX(kV) : LX(),
                  trace: bV ? {
                    trace_id: bV.traceId,
                    span_id: bV.spanId
                  } : fV.getTraceContext()
                },
                wV = {
                  message: TV.message,
                  level: TV.level,
                  context: TV.context
                };
              if (!cV && PV.dedupe && !UV(gV) && eX(wV, gV)) return void XV.debug("Skipping log push because it is the same as the last one\n", TV);
              const nV = gV,
                eV = of(tV);
              if (gV !== nV && !cV && PV.dedupe && eX(wV, gV)) return;
              gV = wV;
              const sV = {
                type: "log",
                payload: TV,
                meta: eV
              };
              XV.debug("Pushing log\n", sV), lp(IV.getActiveUserAction(), sV) || pV.execute(sV)
            } catch (LV) {
              XV.error("Error pushing log\n", LV)
            }
          }
        }
      }(gV)), function(VV) {
        let {
          internalLogger: XV,
          config: PV,
          metas: tV,
          transports: pV,
          tracesApi: fV,
          userActionsApi: IV
        } = VV;
        XV.debug("Initializing measurements API");
        let SV = null;
        return {
          pushMeasurement: function(VV) {
            let {
              skipDedupe: gV,
              context: jV,
              spanContext: ZV,
              timestampOverwriteMs: cV
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oX(tV).shouldCapture()) return;
              const bV = vX(jV),
                kV = HX(HX({}, VV), {}, {
                  trace: ZV ? {
                    trace_id: ZV.traceId,
                    span_id: ZV.spanId
                  } : fV.getTraceContext(),
                  timestamp: cV ? TX(cV) : LX(),
                  context: RV(bV) ? void 0 : bV
                }),
                LV = {
                  type: kV.type,
                  values: kV.values,
                  context: kV.context
                };
              if (!gV && PV.dedupe && !UV(SV) && eX(LV, SV)) return void XV.debug("Skipping measurement push because it is the same as the last one\n", kV);
              const TV = SV,
                wV = of(tV);
              if (SV !== TV && !gV && PV.dedupe && eX(LV, SV)) return;
              SV = LV;
              const nV = {
                type: "measurement",
                payload: kV,
                meta: wV
              };
              XV.debug("Pushing measurement\n", nV), lp(IV.getActiveUserAction(), nV) || pV.execute(nV)
            } catch (bV) {
              XV.error("Error pushing measurement\n", bV)
            }
          }
        }
      }(gV)), jV), IV)
    }

    function VI(VV) {
      const XV = Mf(VV),
        PV = xf(XV, VV);
      if (LV() && !VV.isolate) return void PV.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      PV.debug("Initializing");
      const tV = function(VV, XV) {
          let PV, tV = [],
            pV = [],
            fV = [],
            IV = 0,
            SV = 0;
          const gV = () => tV.reduce(((VV, XV) => Object.assign(VV, rV(XV) ? XV() : XV)), {}),
            jV = () => {
              if (pV.length) {
                const VV = gV();
                pV.forEach((XV => XV(VV)))
              }
            };
          return {
            add: function() {
              for (var VV = arguments.length, PV = new Array(VV), pV = 0; pV < VV; pV++) PV[pV] = arguments[pV];
              XV.debug("Adding metas\n", PV), tV.push(...PV), jV()
            },
            remove: function() {
              for (var VV = arguments.length, PV = new Array(VV), pV = 0; pV < VV; pV++) PV[pV] = arguments[pV];
              XV.debug("Removing metas\n", PV), tV = tV.filter((VV => !PV.includes(VV))), jV()
            },
            addListener: VV => {
              XV.debug("Adding metas listener\n", VV), pV.push(VV)
            },
            removeListener: VV => {
              XV.debug("Removing metas listener\n", VV), pV = pV.filter((XV => XV !== VV))
            },
            capture: VV => {
              var XV;
              const tV = void 0 !== PV,
                pV = null !== (XV = PV) && void 0 !== XV ? XV : fV;
              tV || (PV = pV, IV = 0, SV = pV.length);
              try {
                for (; IV < SV;) {
                  const VV = pV[IV++];
                  null === VV || void 0 === VV || VV()
                }
                const XV = Qf(gV());
                return null === VV || void 0 === VV || VV(), XV
              } finally {
                tV || (PV = void 0)
              }
            },
            addCaptureListener: VV => {
              fV.push(VV)
            },
            removeCaptureListener: VV => {
              fV = fV.filter((XV => XV !== VV))
            },
            get value() {
              return gV()
            }
          }
        }(0, PV),
        pV = Jf(XV, PV, VV, tV),
        fV = mf(XV, PV, VV, tV, pV),
        IV = function(VV, XV, PV, tV, pV, fV) {
          XV.debug("Initializing instrumentations");
          const IV = [];
          return {
            add: function() {
              XV.debug("Adding instrumentations");
              for (var SV = arguments.length, gV = new Array(SV), jV = 0; jV < SV; jV++) gV[jV] = arguments[jV];
              gV.forEach((SV => {
                XV.debug(`Adding "${SV.name}" instrumentation`), IV.some((VV => VV.name === SV.name)) ? XV.warn(`Instrumentation ${SV.name} is already added`) : (SV.unpatchedConsole = VV, SV.internalLogger = XV, SV.config = PV, SV.metas = tV, SV.transports = pV, SV.api = fV, IV.push(SV), SV.initialize())
              }))
            },
            get instrumentations() {
              return [...IV]
            },
            remove: function() {
              XV.debug("Removing instrumentations");
              for (var VV = arguments.length, PV = new Array(VV), tV = 0; tV < VV; tV++) PV[tV] = arguments[tV];
              PV.forEach((VV => {
                var PV, tV;
                XV.debug(`Removing "${VV.name}" instrumentation`);
                const pV = IV.reduce(((XV, PV, tV) => null === XV && PV.name === VV.name ? tV : null), null);
                null !== pV ? (null === (PV = (tV = IV[pV]).destroy) || void 0 === PV || PV.call(tV), IV.splice(pV, 1)) : XV.warn(`Instrumentation "${VV.name}" is not added`)
              }))
            }
          }
        }(XV, PV, VV, tV, pV, fV),
        SV = wV(XV, PV, VV, tV, pV, fV, IV);
      return qf(SV),
        function(VV) {
          VV.transports.add(...VV.config.transports), VV.transports.addBeforeSendHooks(VV.config.beforeSend)
        }(SV),
        function(VV) {
          VV.instrumentations.add(...VV.config.instrumentations)
        }(SV), SV
    }

    function XI(VV) {
      const XV = zf(VV);
      if (XV) return VI(XV)
    }
  },
  8161: function(VV, XV, PV) {
    var tV;
    ! function(pV, fV) {
      var IV = "function",
        SV = "undefined",
        gV = "object",
        jV = "string",
        ZV = "major",
        cV = "model",
        bV = "name",
        kV = "type",
        LV = "vendor",
        TV = "version",
        wV = "architecture",
        nV = "console",
        eV = "mobile",
        sV = "tablet",
        YV = "smarttv",
        UV = "wearable",
        CV = "embedded",
        lV = "Amazon",
        EV = "Apple",
        OV = "ASUS",
        FV = "BlackBerry",
        KV = "Browser",
        rV = "Chrome",
        WV = "Firefox",
        dV = "Google",
        aV = "Honor",
        iV = "Huawei",
        zV = "LG",
        uV = "Microsoft",
        vV = "Motorola",
        DV = "Nvidia",
        BV = "OnePlus",
        QV = "Opera",
        oV = "OPPO",
        hV = "Samsung",
        qV = "Sharp",
        GV = "Sony",
        JV = "Xiaomi",
        NV = "Zebra",
        RV = "Facebook",
        MV = "Chromium OS",
        AV = "Mac OS",
        yV = " Browser",
        xV = function(VV) {
          for (var XV = {}, PV = 0; PV < VV.length; PV++) XV[VV[PV].toUpperCase()] = VV[PV];
          return XV
        },
        HV = function(VV, XV) {
          return typeof VV === jV && -1 !== mV(XV).indexOf(mV(VV))
        },
        mV = function(VV) {
          return VV.toLowerCase()
        },
        VX = function(VV, XV) {
          if (typeof VV === jV) return VV = VV.replace(/^\s\s*/, ""), typeof XV === SV ? VV : VV.substring(0, 500)
        },
        XX = function(VV, XV) {
          for (var PV, tV, pV, SV, jV, ZV, cV = 0; cV < XV.length && !jV;) {
            var bV = XV[cV],
              kV = XV[cV + 1];
            for (PV = tV = 0; PV < bV.length && !jV && bV[PV];)
              if (jV = bV[PV++].exec(VV))
                for (pV = 0; pV < kV.length; pV++) ZV = jV[++tV], typeof(SV = kV[pV]) === gV && SV.length > 0 ? 2 === SV.length ? typeof SV[1] == IV ? this[SV[0]] = SV[1].call(this, ZV) : this[SV[0]] = SV[1] : 3 === SV.length ? typeof SV[1] !== IV || SV[1].exec && SV[1].test ? this[SV[0]] = ZV ? ZV.replace(SV[1], SV[2]) : fV : this[SV[0]] = ZV ? SV[1].call(this, ZV, SV[2]) : fV : 4 === SV.length && (this[SV[0]] = ZV ? SV[3].call(this, ZV.replace(SV[1], SV[2])) : fV) : this[SV] = ZV || fV;
            cV += 2
          }
        },
        PX = function(VV, XV) {
          for (var PV in XV)
            if (typeof XV[PV] === gV && XV[PV].length > 0) {
              for (var tV = 0; tV < XV[PV].length; tV++)
                if (HV(XV[PV][tV], VV)) return "?" === PV ? fV : PV
            } else if (HV(XV[PV], VV)) return "?" === PV ? fV : PV;
          return XV.hasOwnProperty("*") ? XV["*"] : VV
        },
        tX = {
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
        pX = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [TV, [bV, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [TV, [bV, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [bV, TV],
            [/opios[\/ ]+([\w\.]+)/i],
            [TV, [bV, QV + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [TV, [bV, QV + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [TV, [bV, QV]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [TV, [bV, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [TV, [bV, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [bV, TV],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [TV, [bV, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [TV, [bV, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [TV, [bV, "UC" + KV]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [TV, [bV, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [TV, [bV, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [TV, [bV, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [TV, [bV, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [TV, [bV, "Smart Lenovo " + KV]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [bV, /(.+)/, "$1 Secure " + KV], TV
            ],
            [/\bfocus\/([\w\.]+)/i],
            [TV, [bV, WV + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [TV, [bV, QV + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [TV, [bV, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [TV, [bV, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [TV, [bV, QV + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [TV, [bV, "MIUI" + yV]],
            [/fxios\/([\w\.-]+)/i],
            [TV, [bV, WV]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [TV, [bV, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [bV, /(.+)/, "$1Browser"], TV
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [bV, /(.+)/, "$1" + yV], TV
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [TV, [bV, hV + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [TV, [bV, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [bV, "Sogou Mobile"], TV
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [bV, TV],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [bV],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [TV, bV],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [bV, RV], TV
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [bV, TV],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [TV, [bV, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [TV, [bV, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [TV, [bV, rV + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [bV, rV + " WebView"], TV
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [TV, [bV, "Android " + KV]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [bV, TV],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [TV, [bV, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [TV, bV],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [bV, [TV, PX, {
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
            [bV, TV],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [bV, "Netscape"], TV
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [bV, TV],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [TV, [bV, WV + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [bV, [TV, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [bV, [TV, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [wV, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [wV, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [wV, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [wV, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [wV, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [wV, /ower/, "", mV]
            ],
            [/ sun4\w[;\)]/i],
            [
              [wV, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [wV, mV]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [cV, [LV, hV],
              [kV, sV]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [cV, [LV, hV],
              [kV, eV]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [cV, [LV, EV],
              [kV, eV]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [cV, [LV, EV],
              [kV, sV]
            ],
            [/(macintosh);/i],
            [cV, [LV, EV]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [cV, [LV, qV],
              [kV, eV]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [cV, [LV, aV],
              [kV, sV]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [cV, [LV, aV],
              [kV, eV]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [cV, [LV, iV],
              [kV, sV]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [cV, [LV, iV],
              [kV, eV]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [cV, /_/g, " "],
              [LV, JV],
              [kV, sV]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [cV, /_/g, " "],
              [LV, JV],
              [kV, eV]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [cV, [LV, oV],
              [kV, eV]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [cV, [LV, PX, {
                OnePlus: ["304", "403", "203"],
                "*": oV
              }],
              [kV, sV]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [cV, [LV, "Vivo"],
              [kV, eV]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [cV, [LV, "Realme"],
              [kV, eV]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [cV, [LV, vV],
              [kV, eV]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [cV, [LV, vV],
              [kV, sV]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [cV, [LV, zV],
              [kV, sV]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [cV, [LV, zV],
              [kV, eV]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [cV, [LV, "Lenovo"],
              [kV, sV]
            ],
            [/(nokia) (t[12][01])/i],
            [LV, cV, [kV, sV]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [cV, /_/g, " "],
              [kV, eV],
              [LV, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [cV, [LV, dV],
              [kV, sV]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [cV, [LV, dV],
              [kV, eV]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [cV, [LV, GV],
              [kV, eV]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [cV, "Xperia Tablet"],
              [LV, GV],
              [kV, sV]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [cV, [LV, BV],
              [kV, eV]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [cV, [LV, lV],
              [kV, sV]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [cV, /(.+)/g, "Fire Phone $1"],
              [LV, lV],
              [kV, eV]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [cV, LV, [kV, sV]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [cV, [LV, FV],
              [kV, eV]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [cV, [LV, OV],
              [kV, sV]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [cV, [LV, OV],
              [kV, eV]
            ],
            [/(nexus 9)/i],
            [cV, [LV, "HTC"],
              [kV, sV]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [LV, [cV, /_/g, " "],
              [kV, eV]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [cV, [LV, "TCL"],
              [kV, sV]
            ],
            [/(itel) ((\w+))/i],
            [
              [LV, mV], cV, [kV, PX, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [cV, [LV, "Acer"],
              [kV, sV]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [cV, [LV, "Meizu"],
              [kV, eV]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [cV, [LV, "Ulefone"],
              [kV, eV]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [cV, [LV, "Energizer"],
              [kV, eV]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [cV, [LV, "Cat"],
              [kV, eV]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [cV, [LV, "Smartfren"],
              [kV, eV]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [cV, [LV, "Nothing"],
              [kV, eV]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [cV, [LV, "Archos"],
              [kV, sV]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [cV, [LV, "Archos"],
              [kV, eV]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [LV, cV, [kV, sV]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [LV, cV, [kV, eV]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [LV, cV, [kV, sV]],
            [/(surface duo)/i],
            [cV, [LV, uV],
              [kV, sV]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [cV, [LV, "Fairphone"],
              [kV, eV]
            ],
            [/(u304aa)/i],
            [cV, [LV, "AT&T"],
              [kV, eV]
            ],
            [/\bsie-(\w*)/i],
            [cV, [LV, "Siemens"],
              [kV, eV]
            ],
            [/\b(rct\w+) b/i],
            [cV, [LV, "RCA"],
              [kV, sV]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [cV, [LV, "Dell"],
              [kV, sV]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [cV, [LV, "Verizon"],
              [kV, sV]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [cV, [LV, "Barnes & Noble"],
              [kV, sV]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [cV, [LV, "NuVision"],
              [kV, sV]
            ],
            [/\b(k88) b/i],
            [cV, [LV, "ZTE"],
              [kV, sV]
            ],
            [/\b(nx\d{3}j) b/i],
            [cV, [LV, "ZTE"],
              [kV, eV]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [cV, [LV, "Swiss"],
              [kV, eV]
            ],
            [/\b(zur\d{3}) b/i],
            [cV, [LV, "Swiss"],
              [kV, sV]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [cV, [LV, "Zeki"],
              [kV, sV]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [LV, "Dragon Touch"], cV, [kV, sV]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [cV, [LV, "Insignia"],
              [kV, sV]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [cV, [LV, "NextBook"],
              [kV, sV]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [LV, "Voice"], cV, [kV, eV]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [LV, "LvTel"], cV, [kV, eV]
            ],
            [/\b(ph-1) /i],
            [cV, [LV, "Essential"],
              [kV, eV]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [cV, [LV, "Envizen"],
              [kV, sV]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [cV, [LV, "MachSpeed"],
              [kV, sV]
            ],
            [/\btu_(1491) b/i],
            [cV, [LV, "Rotor"],
              [kV, sV]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [cV, [LV, DV],
              [kV, sV]
            ],
            [/(sprint) (\w+)/i],
            [LV, cV, [kV, eV]],
            [/(kin\.[onetw]{3})/i],
            [
              [cV, /\./g, " "],
              [LV, uV],
              [kV, eV]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [cV, [LV, NV],
              [kV, sV]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [cV, [LV, NV],
              [kV, eV]
            ],
            [/smart-tv.+(samsung)/i],
            [LV, [kV, YV]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [cV, /^/, "SmartTV"],
              [LV, hV],
              [kV, YV]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [LV, zV],
              [kV, YV]
            ],
            [/(apple) ?tv/i],
            [LV, [cV, EV + " TV"],
              [kV, YV]
            ],
            [/crkey/i],
            [
              [cV, rV + "cast"],
              [LV, dV],
              [kV, YV]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [cV, [LV, lV],
              [kV, YV]
            ],
            [/(shield \w+ tv)/i],
            [cV, [LV, DV],
              [kV, YV]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [cV, [LV, qV],
              [kV, YV]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [cV, [LV, GV],
              [kV, YV]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [cV, [LV, JV],
              [kV, YV]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [LV, cV, [kV, YV]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [LV, VX],
              [cV, VX],
              [kV, YV]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [cV, [kV, YV]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [kV, YV]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [LV, cV, [kV, nV]],
            [/droid.+; (shield)( bui|\))/i],
            [cV, [LV, DV],
              [kV, nV]
            ],
            [/(playstation \w+)/i],
            [cV, [LV, GV],
              [kV, nV]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [cV, [LV, uV],
              [kV, nV]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [cV, [LV, hV],
              [kV, UV]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [LV, cV, [kV, UV]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [cV, [LV, oV],
              [kV, UV]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [cV, [LV, EV],
              [kV, UV]
            ],
            [/(opwwe\d{3})/i],
            [cV, [LV, BV],
              [kV, UV]
            ],
            [/(moto 360)/i],
            [cV, [LV, vV],
              [kV, UV]
            ],
            [/(smartwatch 3)/i],
            [cV, [LV, GV],
              [kV, UV]
            ],
            [/(g watch r)/i],
            [cV, [LV, zV],
              [kV, UV]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [cV, [LV, NV],
              [kV, UV]
            ],
            [/droid.+; (glass) \d/i],
            [cV, [LV, dV],
              [kV, UV]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [LV, cV, [kV, UV]],
            [/; (quest( \d| pro)?)/i],
            [cV, [LV, RV],
              [kV, UV]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [LV, [kV, CV]],
            [/(aeobc)\b/i],
            [cV, [LV, lV],
              [kV, CV]
            ],
            [/(homepod).+mac os/i],
            [cV, [LV, EV],
              [kV, CV]
            ],
            [/windows iot/i],
            [
              [kV, CV]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [cV, [kV, eV]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [cV, [kV, sV]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [kV, sV]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [kV, eV]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [cV, [LV, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [TV, [bV, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [bV, TV],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [TV, [bV, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [bV, TV],
            [/ladybird\//i],
            [
              [bV, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [TV, bV]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [bV, TV],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [bV, [TV, PX, tX]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [TV, PX, tX],
              [bV, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [TV, /_/g, "."],
              [bV, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [bV, AV],
              [TV, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [TV, bV],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [bV, /(.+)/, "$1 Touch"], TV
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [bV, TV],
            [/\(bb(10);/i],
            [TV, [bV, FV]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [TV, [bV, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [TV, [bV, WV + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [TV, [bV, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [TV, [bV, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [TV, [bV, rV + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [bV, MV], TV
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [bV, TV],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [bV, "Solaris"], TV
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [bV, TV]
          ]
        },
        fX = function(VV, XV) {
          if (typeof VV === gV && (XV = VV, VV = fV), !(this instanceof fX)) return new fX(VV, XV).getResult();
          var PV = typeof pV !== SV && pV.navigator ? pV.navigator : fV,
            tV = VV || (PV && PV.userAgent ? PV.userAgent : ""),
            nV = PV && PV.userAgentData ? PV.userAgentData : fV,
            YV = XV ? function(VV, XV) {
              var PV = {};
              for (var tV in VV) XV[tV] && XV[tV].length % 2 === 0 ? PV[tV] = XV[tV].concat(VV[tV]) : PV[tV] = VV[tV];
              return PV
            }(pX, XV) : pX,
            UV = PV && PV.userAgent == tV;
          return this.getBrowser = function() {
            var VV, XV = {};
            return XV[bV] = fV, XV[TV] = fV, XX.call(XV, tV, YV.browser), XV[ZV] = typeof(VV = XV[TV]) === jV ? VV.replace(/[^\d\.]/g, "").split(".")[0] : fV, UV && PV && PV.brave && typeof PV.brave.isBrave == IV && (XV[bV] = "Brave"), XV
          }, this.getCPU = function() {
            var VV = {};
            return VV[wV] = fV, XX.call(VV, tV, YV.cpu), VV
          }, this.getDevice = function() {
            var VV = {};
            return VV[LV] = fV, VV[cV] = fV, VV[kV] = fV, XX.call(VV, tV, YV.device), UV && !VV[kV] && nV && nV.mobile && (VV[kV] = eV), UV && "Macintosh" == VV[cV] && PV && typeof PV.standalone !== SV && PV.maxTouchPoints && PV.maxTouchPoints > 2 && (VV[cV] = "iPad", VV[kV] = sV), VV
          }, this.QL = function() {
            var VV = {};
            return VV[bV] = fV, VV[TV] = fV, XX.call(VV, tV, YV.engine), VV
          }, this.getOS = function() {
            var VV = {};
            return VV[bV] = fV, VV[TV] = fV, XX.call(VV, tV, YV.os), UV && !VV[bV] && nV && nV.platform && "Unknown" != nV.platform && (VV[bV] = nV.platform.replace(/chrome os/i, MV).replace(/macos/i, AV)), VV
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.QL(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return tV
          }, this.setUA = function(VV) {
            return tV = typeof VV === jV && VV.length > 500 ? VX(VV, 500) : VV, this
          }, this.setUA(tV), this
        };
      fX.VERSION = "1.0.41", fX.BROWSER = xV([bV, TV, ZV]), fX.CPU = xV([wV]), fX.DEVICE = xV([cV, LV, kV, nV, eV, YV, sV, UV, CV]), fX.ENGINE = fX.OS = xV([bV, TV]), typeof XV !== SV ? (VV.exports && (XV = VV.exports = fX), XV.UAParser = fX) : PV.amdO ? (tV = function() {
        return fX
      }.call(XV, PV, XV, VV)) === fV || (VV.exports = tV) : typeof pV !== SV && (pV.UAParser = fX);
      var IX = typeof pV !== SV && (pV.jQuery || pV.Zepto);
      if (IX && !IX.ua) {
        var SX = new fX;
        IX.ua = SX.getResult(), IX.ua.get = function() {
          return SX.getUA()
        }, IX.ua.set = function(VV) {
          SX.setUA(VV);
          var XV = SX.getResult();
          for (var PV in XV) IX.ua[PV] = XV[PV]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);