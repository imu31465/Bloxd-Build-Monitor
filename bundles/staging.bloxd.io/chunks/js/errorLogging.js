export const id = 38;
export const ids = [38];
export const modules = {
  7660: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BaseExtension: () => XC,
      BaseInstrumentation: () => RC,
      BaseTransport: () => ra,
      CSPInstrumentation: () => Ja,
      ConsoleInstrumentation: () => UC,
      ConsoleTransport: () => an,
      EVENT_CLICK: () => TR,
      EVENT_NAVIGATION: () => uR,
      EVENT_ROUTE_CHANGE: () => JR,
      EVENT_SESSION_EXTEND: () => WR,
      EVENT_SESSION_RESUME: () => zR,
      EVENT_SESSION_START: () => SR,
      EVENT_VIEW_CHANGED: () => jR,
      ErrorsInstrumentation: () => xC,
      FetchTransport: () => Wn,
      InternalLoggerLevel: () => IR,
      LogLevel: () => TC,
      MAX_SESSION_PERSISTENCE_TIME: () => iX,
      NavigationInstrumentation: () => Ya,
      Observable: () => QC,
      PerformanceInstrumentation: () => Of,
      PersistentSessionsManager: () => mR,
      SESSION_EXPIRATION_TIME: () => nX,
      SESSION_INACTIVITY_TIME: () => AX,
      STORAGE_KEY: () => aX,
      SessionInstrumentation: () => fC,
      TransportItemType: () => Xn,
      UserActionInstrumentation: () => Za,
      UserActionState: () => ea,
      VERSION: () => CC,
      ViewInstrumentation: () => kC,
      VolatileSessionsManager: () => vR,
      WebVitalsInstrumentation: () => yf,
      allLogLevels: () => jC,
      browserMeta: () => Oa,
      buildStackFrame: () => aC,
      captureMetas: () => qn,
      createInternalLogger: () => Vn,
      createPromiseBuffer: () => en,
      createSession: () => Ea,
      deepEqual: () => QR,
      defaultEventDomain: () => fX,
      defaultExceptionType: () => ZC,
      defaultGlobalObjectKey: () => Mn,
      defaultInternalLoggerLevel: () => HR,
      defaultLogLevel: () => uC,
      faro: () => NX,
      genShortID: () => bR,
      getCurrentTimestamp: () => GR,
      getDataFromSafariExtensions: () => hC,
      getIgnoreUrls: () => sX,
      getInternalFaroFromGlobalObject: () => hX,
      getStackFramesFromError: () => GC,
      getTransportBody: () => fn,
      getUrlFromResource: () => gX,
      getWebInstrumentations: () => Da,
      globalObject: () => cX,
      initializeFaro: () => CA,
      internalGlobalObjectKey: () => dX,
      isArray: () => VX,
      isBoolean: () => ZX,
      isDomError: () => KX,
      isDomException: () => qX,
      isElement: () => YX,
      isElementDefined: () => lX,
      yd: () => HX,
      isError: () => mX,
      isErrorDefined: () => kX,
      isErrorEvent: () => vX,
      isEvent: () => yX,
      isEventDefined: () => xX,
      isFunction: () => BX,
      isInstanceOf: () => TX,
      isInt: () => WX,
      isInternalFaroOnGlobalObject: () => GX,
      isMap: () => IX,
      isMapDefined: () => DX,
      isNull: () => jX,
      isNumber: () => zX,
      isObject: () => pX,
      isPrimitive: () => FX,
      isRegExp: () => MX,
      isString: () => SX,
      isSymbol: () => JX,
      isSyntheticEvent: () => wX,
      isThenable: () => UX,
      isToString: () => QX,
      isTypeof: () => bX,
      isUndefined: () => uX,
      makeCoreConfig: () => xn,
      noop: () => DR,
      osMeta: () => ga,
      parseStacktrace: () => NC,
      sdkMeta: () => ta,
      setInternalFaroOnGlobalObject: () => PX,
      transportItemTypeToBodyKey: () => Rn,
      unknownString: () => yC,
      userActionDataAttribute: () => gf,
      userActionTimeoutDataAttribute: () => Ef
    });
    const fX = "browser",
      aX = "com.grafana.faro.session",
      nX = 144e5,
      AX = 9e5,
      oX = 1e3,
      iX = AX,
      LX = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: iX
      };
    const cX = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof CX.g ? CX.g : "undefined" !== typeof self ? self : void 0;
    const dX = "_faroInternal";

    function hX() {
      return cX[dX]
    }

    function PX(XX) {
      XX.config.isolate ? XX.internalLogger.debug("Skipping registering internal Faro instance on global object") : (XX.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(cX, dX, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: XX
      }))
    }

    function GX() {
      return dX in cX
    }
    let NX = {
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

    function eX(XX, RX, CX, fX, aX, nX, AX) {
      return RX.debug("Initializing Faro"), NX = {
          api: nX,
          config: CX,
          instrumentations: AX,
          internalLogger: RX,
          metas: fX,
          pause: aX.pause,
          transports: aX,
          unpatchedConsole: XX,
          unpause: aX.unpause
        }, PX(NX),
        function(XX) {
          if (XX.config.preventGlobalExposure) XX.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (XX.internalLogger.debug(`Registering public faro reference in the global scope using "${XX.config.globalObjectKey}" key`), XX.config.globalObjectKey in cX) return void XX.internalLogger.warn(`Skipping global registration due to key "${XX.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(cX, XX.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: XX
            })
          }
        }(NX), NX
    }

    function bX(XX, RX) {
      return typeof XX === RX
    }

    function QX(XX, RX) {
      return Object.prototype.toString.call(XX) === `[object ${RX}]`
    }

    function TX(XX, RX) {
      try {
        return XX instanceof RX
      } catch (CX) {
        return !1
      }
    }
    const uX = XX => bX(XX, "undefined"),
      jX = XX => bX(XX, "null"),
      SX = XX => bX(XX, "string"),
      zX = XX => bX(XX, "number") && !isNaN(XX) || bX(XX, "bigint"),
      WX = XX => zX(XX) && Number.isInteger(XX),
      ZX = XX => bX(XX, "boolean"),
      JX = XX => bX(XX, "symbol"),
      pX = XX => !jX(XX) && bX(XX, "object"),
      BX = XX => bX(XX, "function"),
      VX = XX => QX(XX, "Array"),
      MX = XX => QX(XX, "RegExp"),
      UX = XX => BX(null === XX || void 0 === XX ? void 0 : XX.then),
      FX = XX => !pX(XX) && !BX(XX),
      xX = "undefined" !== typeof Event,
      yX = XX => xX && TX(XX, Event),
      kX = "undefined" !== typeof Error,
      mX = XX => kX && TX(XX, Error),
      vX = XX => QX(XX, "ErrorEvent"),
      KX = XX => QX(XX, "DOMError"),
      qX = XX => QX(XX, "DOMException"),
      lX = "undefined" !== typeof Element,
      YX = XX => lX && TX(XX, Element),
      DX = "undefined" !== typeof Map,
      IX = XX => DX && TX(XX, Map),
      wX = XX => pX(XX) && "nativeEvent" in XX && "preventDefault" in XX && "stopPropagation" in XX;

    function HX(XX) {
      return null == XX || (VX(XX) || SX(XX) ? 0 === XX.length : !!pX(XX) && 0 === Object.keys(XX).length)
    }

    function sX() {
      return NX.transports.transports.flatMap((XX => XX.getIgnoreUrls()))
    }

    function OX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return sX().some((RX => XX && null != XX.match(RX)))
    }

    function gX(XX) {
      return SX(XX) ? XX : XX instanceof URL ? XX.href : !HX(XX) && BX(null === XX || void 0 === XX ? void 0 : XX.toString) ? XX.toString() : void 0
    }
    const EX = "sessionStorage",
      tX = "localStorage";

    function rX(XX) {
      try {
        let RX;
        RX = window[XX];
        const CX = "__faro_storage_test__";
        return RX.setItem(CX, CX), RX.removeItem(CX), !0
      } catch (CX) {
        var RX;
        return null === (RX = NX.internalLogger) || void 0 === RX || RX.info(`Web storage of type ${XX} is not available. Reason: ${CX}`), !1
      }
    }

    function XR(XX, RX) {
      return nR(RX) ? window[RX].getItem(XX) : null
    }

    function RR(XX, RX, CX) {
      if (nR(CX)) try {
        window[CX].setItem(XX, RX)
      } catch (fX) {}
    }

    function CR(XX, RX) {
      nR(RX) && window[RX].removeItem(XX)
    }
    const fR = rX(tX),
      aR = rX(EX);

    function nR(XX) {
      return XX === tX ? fR : XX === EX && aR
    }

    function AR(XX) {
      return AR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, AR(XX)
    }

    function oR(XX) {
      var RX = function(XX, RX) {
        if ("object" != AR(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != AR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == AR(RX) ? RX : RX + ""
    }

    function iR(XX, RX, CX) {
      return (RX = oR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function LR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function cR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? LR(Object(CX), !0).forEach((function(RX) {
          iR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : LR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function dR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NX;
      var RX, CX, fX;
      const aX = XX.config.sessionTracking,
        nX = null !== (RX = null !== (CX = null === aX || void 0 === aX || null === (fX = aX.sampler) || void 0 === fX ? void 0 : fX.call(aX, {
          metas: XX.metas.value
        })) && void 0 !== CX ? CX : null === aX || void 0 === aX ? void 0 : aX.samplingRate) && void 0 !== RX ? RX : 1,
        AX = "number" === typeof nX ? function(XX) {
          return Math.min(1, Math.max(0, XX))
        }(nX) : 0;
      if (!(AX > 0)) return !1;
      if (1 === AX) return !0;
      try {
        const XX = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === XX || void 0 === XX ? void 0 : XX.getRandomValues)) {
          const RX = new Uint32Array(1);
          return XX.getRandomValues(RX), RX[0] / Math.pow(2, 32) < AX
        }
      } catch (oX) {}
      return Math.random() < AX
    }

    function hR() {
      return Date.now()
    }

    function PR() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function GR() {
      return (new Date).toISOString()
    }

    function NR(XX) {
      return new Date(XX).toISOString()
    }
    const eR = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function bR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const RX = new Uint32Array(XX),
        CX = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === CX || void 0 === CX ? void 0 : CX.getRandomValues) CX.getRandomValues(RX);
      else
        for (let aX = 0; aX < XX; aX++) RX[aX] = Math.floor(4294967296 * Math.random());
      let fX = "";
      for (let aX = 0; aX < XX; aX++) fX += eR[RX[aX] % 59];
      return fX
    }

    function QR(XX, RX) {
      if (XX === RX) return !0;
      if (bX(XX, "number") && isNaN(XX)) return bX(RX, "number") && isNaN(RX);
      const CX = VX(XX),
        fX = VX(RX);
      if (CX !== fX) return !1;
      if (CX && fX) {
        const CX = XX.length;
        if (CX !== RX.length) return !1;
        for (let fX = CX; 0 !== fX--;)
          if (!QR(XX[fX], RX[fX])) return !1;
        return !0
      }
      const aX = pX(XX),
        nX = pX(RX);
      if (aX !== nX) return !1;
      if (XX && RX && aX && nX) {
        const CX = Object.keys(XX),
          fX = Object.keys(RX);
        if (CX.length !== fX.length) return !1;
        for (let XX of CX)
          if (!fX.includes(XX)) return !1;
        for (let aX of CX)
          if (!QR(XX[aX], RX[aX])) return !1;
        return !0
      }
      return !1
    }
    const TR = "click",
      uR = "navigation",
      jR = "view_changed",
      SR = "session_start",
      zR = "session_resume",
      WR = "session_extend",
      ZR = "service_name_override",
      JR = "route_change";

    function pR() {
      let {
        sessionId: XX,
        started: RX,
        lastActivity: CX,
        isSampled: fX = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, aX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NX;
      var nX;
      const AX = hR(),
        oX = null === (nX = aX.config) || void 0 === nX || null === (nX = nX.sessionTracking) || void 0 === nX ? void 0 : nX.generateSessionId;
      return null == XX && (XX = "function" === typeof oX ? oX() : bR()), {
        sessionId: XX,
        lastActivity: null !== CX && void 0 !== CX ? CX : AX,
        started: null !== RX && void 0 !== RX ? RX : AX,
        isSampled: fX
      }
    }

    function BR(XX) {
      if (null == XX) return !1;
      const RX = hR();
      return RX - XX.started < 144e5 && RX - XX.lastActivity < AX
    }

    function VR(XX) {
      let {
        fetchUserSession: RX,
        storeUserSession: CX,
        adoptSession: fX,
        updateInterval: aX = 0
      } = XX, oX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NX, iX = 0;
      return function() {
        let {
          forceSessionExtend: XX = !1,
          refreshActivity: LX = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var cX, dX;
        if (!RX || !CX) return;
        const hX = hR();
        if (!XX && hX < iX && iX - hX <= aX) return;
        const PX = oX.config.sessionTracking,
          GX = null === PX || void 0 === PX ? void 0 : PX.persistent;
        if (GX && !fR || !GX && !aR) return;
        const NX = RX();
        if (iX = Math.min(hX + aX, (null !== (cX = null === NX || void 0 === NX ? void 0 : NX.started) && void 0 !== cX ? cX : hX) + nX, (null !== (dX = null === NX || void 0 === NX ? void 0 : NX.lastActivity) && void 0 !== dX ? dX : hX) + AX), !1 === XX && BR(NX)) {
          var eX;
          LX && CX(cR(cR({}, NX), {}, {
            lastActivity: hX
          }));
          const XX = null === (eX = oX.metas.value.session) || void 0 === eX ? void 0 : eX.id;
          null != fX && null != NX.sessionMeta && NX.sessionId !== XX && fX(NX.sessionMeta)
        } else {
          var bX, QX, TX;
          let XX = UR(pR({
            isSampled: dR(oX)
          }, oX), NX, oX);
          iX = hX + aX, CX(XX), null === (bX = oX.api) || void 0 === bX || bX.setSession(XX.sessionMeta), null === PX || void 0 === PX || null === (QX = PX.onSessionChange) || void 0 === QX || QX.call(PX, null !== (TX = null === NX || void 0 === NX ? void 0 : NX.sessionMeta) && void 0 !== TX ? TX : null, XX.sessionMeta)
        }
      }
    }

    function MR(XX) {
      let RX, {
          fetchUserSession: CX,
          storeUserSession: fX,
          updateInterval: aX = 0
        } = XX,
        nX = 0;
      return XX => {
        const AX = hR();
        if (XX === RX && AX < nX && nX - AX <= aX) return;
        RX = XX, nX = AX + aX;
        const oX = CX();
        (null === oX || void 0 === oX ? void 0 : oX.sessionId) === XX && BR(oX) && fX(cR(cR({}, oX), {}, {
          lastActivity: AX
        }))
      }
    }

    function UR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NX;
      var fX, aX, nX, AX, oX, iX;
      const LX = cR(cR({}, XX), {}, {
          sessionMeta: {
            id: XX.sessionId,
            attributes: xR(cR(cR(cR({}, null === (fX = CX.config.sessionTracking) || void 0 === fX || null === (fX = fX.session) || void 0 === fX ? void 0 : fX.attributes), null !== (aX = null === (nX = CX.metas.value.session) || void 0 === nX ? void 0 : nX.attributes) && void 0 !== aX ? aX : {}), {}, {
              isSampled: XX.isSampled.toString()
            }))
          }
        }),
        cX = null !== (AX = null === (oX = CX.metas.value.session) || void 0 === oX ? void 0 : oX.overrides) && void 0 !== AX ? AX : null === RX || void 0 === RX || null === (iX = RX.sessionMeta) || void 0 === iX ? void 0 : iX.overrides;
      HX(cX) || (LX.sessionMeta.overrides = cX);
      const dX = null === RX || void 0 === RX ? void 0 : RX.sessionId;
      return null != dX && (LX.sessionMeta.attributes.previousSession = dX), LX
    }

    function FR(XX) {
      let {
        fetchUserSession: RX,
        storeUserSession: CX
      } = XX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NX, aX = !1;
      return function(XX) {
        if (aX) return;
        const nX = XX.session,
          AX = RX();
        let oX = null === nX || void 0 === nX ? void 0 : nX.id;
        const iX = null === nX || void 0 === nX ? void 0 : nX.attributes,
          LX = null === nX || void 0 === nX ? void 0 : nX.overrides,
          cX = null === AX || void 0 === AX ? void 0 : AX.sessionMeta,
          dX = null === cX || void 0 === cX ? void 0 : cX.overrides,
          hX = !!LX && !QR(LX, dX),
          PX = !!iX && !QR(iX, null === cX || void 0 === cX ? void 0 : cX.attributes);
        if (nX && oX !== (null === AX || void 0 === AX ? void 0 : AX.sessionId) || PX || hX) {
          var GX, NX;
          const XX = null != AX && oX === AX.sessionId,
            RX = UR(XX ? AX : pR({
              sessionId: oX,
              isSampled: dR(fX)
            }, fX), AX, fX),
            nX = null === AX || void 0 === AX || null === (GX = AX.sessionMeta) || void 0 === GX || null === (GX = GX.attributes) || void 0 === GX ? void 0 : GX.previousSession;
          XX && null != nX && nX !== RX.sessionId && (RX.sessionMeta.attributes.previousSession = nX), (null === (NX = RX.sessionMeta.attributes) || void 0 === NX ? void 0 : NX.previousSession) === RX.sessionId && delete RX.sessionMeta.attributes.previousSession, CX(RX),
            function(XX, RX) {
              let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var aX, nX, AX;
              if (!RX) return;
              const oX = CX.serviceName,
                iX = null !== (aX = null !== (nX = fX.serviceName) && void 0 !== nX ? nX : null === (AX = XX.metas.value.app) || void 0 === AX ? void 0 : AX.name) && void 0 !== aX ? aX : "";
              oX && oX !== iX && XX.api.pushEvent(ZR, {
                serviceName: oX,
                previousServiceName: iX
              })
            }(fX, hX, LX, dX), aX = !0;
          try {
            fX.api.setSession(RX.sessionMeta)
          } finally {
            aX = !1
          }
        }
      }
    }

    function xR(XX) {
      const RX = {};
      for (const CX of Object.keys(XX)) {
        const fX = XX[CX];
        void 0 !== fX && (RX[CX] = fX)
      }
      return RX
    }

    function yR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== XX && void 0 !== XX ? XX : {}, function() {
        const XX = new WeakSet;
        return function(RX, CX) {
          if (pX(CX) && null !== CX) {
            if (XX.has(CX)) return null;
            XX.add(CX)
          }
          return CX
        }
      }())
    }

    function kR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RX = {};
      for (const [CX, fX] of Object.entries(XX)) RX[CX] = pX(fX) && null !== fX ? yR(fX) : String(fX);
      return RX
    }
    var mR = class XX {
      constructor() {
        var RX = this;
        let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NX;
        this.context = CX, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = XX => {
          this.adopting = !0;
          try {
            var RX;
            null === (RX = this.context.api) || void 0 === RX || RX.setSession(XX)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: XX = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return RX.updateUserSession({
            refreshActivity: XX
          })
        }, this.recordActivity = MR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession,
          updateInterval: oX
        }), this.updateUserSession = VR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: oX
        }, CX), this.init()
      }
      static removeUserSession() {
        CR(aX, XX.storageTypeLocal)
      }
      static storeUserSession(RX) {
        RR(aX, yR(RX), XX.storageTypeLocal)
      }
      static fetchUserSession() {
        const RX = XR(aX, XX.storageTypeLocal);
        return RX ? JSON.parse(RX) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var XX;
            this.updateSession({
              refreshActivity: !1
            });
            const RX = null === (XX = this.context.api) || void 0 === XX || null === (XX = XX.getSession()) || void 0 === XX ? void 0 : XX.id;
            RX && this.recordActivity(RX)
          }
        })), this.context.metas.addListener(FR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession
        }, this.context))
      }
    };
    mR.storageTypeLocal = tX;
    var vR = class XX {
      constructor() {
        var RX = this;
        let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NX;
        this.context = CX, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: XX = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return RX.updateUserSession({
            refreshActivity: XX
          })
        }, this.recordActivity = MR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession,
          updateInterval: oX
        }), this.updateUserSession = VR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession,
          updateInterval: oX
        }, CX), this.init()
      }
      static removeUserSession() {
        CR(aX, XX.storageTypeSession)
      }
      static storeUserSession(RX) {
        RR(aX, yR(RX), XX.storageTypeSession)
      }
      static fetchUserSession() {
        const RX = XR(aX, XX.storageTypeSession);
        return RX ? JSON.parse(RX) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var XX;
            this.updateSession({
              refreshActivity: !1
            });
            const RX = null === (XX = this.context.api) || void 0 === XX || null === (XX = XX.getSession()) || void 0 === XX ? void 0 : XX.id;
            RX && this.recordActivity(RX)
          }
        })), this.context.metas.addListener(FR({
          fetchUserSession: XX.fetchUserSession,
          storeUserSession: XX.storeUserSession
        }, this.context))
      }
    };
    vR.storageTypeSession = EX;
    const KR = new WeakMap;

    function qR(XX) {
      let RX = KR.get(XX);
      if (!RX) {
        let CX = [],
          fX = [];
        RX = {
          addSessionUpdateListener: XX => {
            CX.push(XX)
          },
          removeSessionUpdateListener: XX => {
            CX = CX.filter((RX => RX !== XX))
          },
          notifySessionUpdate: XX => {
            CX.forEach((RX => RX(XX)))
          },
          shouldCapture: () => fX.every((XX => XX())),
          addCaptureFilter: XX => {
            fX.push(XX)
          },
          removeCaptureFilter: XX => {
            fX = fX.filter((RX => RX !== XX))
          }
        }, KR.set(XX, RX)
      }
      return RX
    }
    var lR = class {
      constructor(XX, RX, CX) {
        this.metas = XX, this.transports = RX, this.onActivate = CX, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = XX => {
          var RX, CX, fX;
          const aX = this.pending;
          var nX, AX;
          if ("overrides" === XX.type) return void(this.pending = {
            reset: null !== (nX = null === aX || void 0 === aX ? void 0 : aX.reset) && void 0 !== nX && nX,
            inheritOverrides: null === (AX = null === aX || void 0 === aX ? void 0 : aX.inheritOverrides) || void 0 === AX || AX,
            session: cR(cR({}, null === aX || void 0 === aX ? void 0 : aX.session), {}, {
              overrides: cR(cR({}, null === aX || void 0 === aX ? void 0 : aX.session.overrides), XX.overrides)
            })
          });
          const oX = XX.session,
            iX = HX(oX) || null != oX && "id" in oX && !oX.id,
            LX = null !== (RX = null === oX || void 0 === oX ? void 0 : oX.overrides) && void 0 !== RX ? RX : null === aX || void 0 === aX ? void 0 : aX.session.overrides;
          this.pending = {
            reset: iX || !(null === oX || void 0 === oX ? void 0 : oX.id) && null !== (CX = null === aX || void 0 === aX ? void 0 : aX.reset) && void 0 !== CX && CX,
            inheritOverrides: !(!XX.overrides && void 0 !== (null === oX || void 0 === oX ? void 0 : oX.overrides)) && (null === (fX = null === aX || void 0 === aX ? void 0 : aX.inheritOverrides) || void 0 === fX || fX),
            session: {
              id: null === oX || void 0 === oX ? void 0 : oX.id,
              attributes: (null === oX || void 0 === oX ? void 0 : oX.attributes) && cR({}, oX.attributes),
              overrides: XX.overrides ? cR(cR({}, null === aX || void 0 === aX ? void 0 : aX.session.overrides), XX.overrides) : LX && cR({}, LX)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var XX, RX;
        this.waiting = !0, qR(this.metas).addSessionUpdateListener(this.recordUpdate), qR(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (XX = (RX = this.metas).addCaptureListener) || void 0 === XX || XX.call(RX, this.activate), this.activate()
      }
      destroy() {
        var XX, RX;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), qR(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (XX = (RX = this.metas).removeCaptureListener) || void 0 === XX || XX.call(RX, this.activate), qR(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function YR(XX) {
      return (null === XX || void 0 === XX ? void 0 : XX.persistent) ? mR : vR
    }

    function DR() {}
    let IR = function(XX) {
      return XX[XX.OFF = 0] = "OFF", XX[XX.ERROR = 1] = "ERROR", XX[XX.WARN = 2] = "WARN", XX[XX.INFO = 3] = "INFO", XX[XX.VERBOSE = 4] = "VERBOSE", XX
    }({});
    const wR = {
        debug: DR,
        error: DR,
        info: DR,
        prefix: "Faro",
        warn: DR
      },
      HR = 1;

    function sR(XX) {
      return sR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, sR(XX)
    }

    function OR(XX) {
      var RX = function(XX, RX) {
        if ("object" != sR(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != sR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == sR(RX) ? RX : RX + ""
    }

    function gR(XX, RX, CX) {
      return (RX = OR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function ER(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function tR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? ER(Object(CX), !0).forEach((function(RX) {
          gR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : ER(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }
    const rR = tR({}, console);
    var XC = class {
        constructor() {
          this.unpatchedConsole = rR, this.internalLogger = wR, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.internalLogger.debug(`${this.name}\n`, ...RX)
        }
        logInfo() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.internalLogger.info(`${this.name}\n`, ...RX)
        }
        logWarn() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.internalLogger.warn(`${this.name}\n`, ...RX)
        }
        logError() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.internalLogger.error(`${this.name}\n`, ...RX)
        }
      },
      RC = class extends XC {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const CC = "2.12.1";
    var fC = class extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = CC, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(XX) {
        var RX;
        const CX = XX.session;
        if (CX && CX.id !== (null === (RX = this.notifiedSession) || void 0 === RX ? void 0 : RX.id)) {
          var fX;
          if (this.isAdoptingSession()) return void(this.notifiedSession = CX);
          if (this.notifiedSession && this.notifiedSession.id === (null === (fX = CX.attributes) || void 0 === fX ? void 0 : fX.previousSession)) return this.api.pushEvent(WR, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = CX);
          this.notifiedSession = CX, this.api.pushEvent(SR, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(XX, RX, CX) {
        const fX = null === CX || void 0 === CX ? void 0 : CX.session;
        let aX, nX, AX = XX.fetchUserSession();
        if (RX.persistent && RX.maxSessionPersistenceTime && AX) {
          const XX = hR();
          AX.lastActivity < XX - RX.maxSessionPersistenceTime && (mR.removeUserSession(), AX = null)
        }
        const oX = BR(AX);
        if ((null === CX || void 0 === CX ? void 0 : CX.reset) || !oX || (null === fX || void 0 === fX ? void 0 : fX.id) && fX.id !== (null === AX || void 0 === AX ? void 0 : AX.sessionId)) {
          var iX, LX, cX, dX, hX, PX;
          nX = pR({
            sessionId: (null === CX || void 0 === CX ? void 0 : CX.reset) ? void 0 : null !== (iX = null === fX || void 0 === fX ? void 0 : fX.id) && void 0 !== iX ? iX : null === (LX = RX.session) || void 0 === LX ? void 0 : LX.id,
            isSampled: dR(this)
          }, this);
          const XX = nX.sessionId,
            GX = CX && oX ? null === AX || void 0 === AX || null === (cX = AX.sessionMeta) || void 0 === cX ? void 0 : cX.overrides : void 0,
            NX = GX ? cR(cR({}, null === (dX = RX.session) || void 0 === dX ? void 0 : dX.overrides), GX) : null === (hX = RX.session) || void 0 === hX ? void 0 : hX.overrides;
          nX.sessionMeta = cR({
            id: XX,
            attributes: cR({
              isSampled: nX.isSampled.toString()
            }, null === (PX = RX.session) || void 0 === PX ? void 0 : PX.attributes)
          }, NX ? {
            overrides: NX
          } : {}), aX = SR
        } else {
          var GX, NX;
          const XX = null === AX || void 0 === AX ? void 0 : AX.sessionId;
          nX = pR({
            sessionId: XX,
            isSampled: AX.isSampled || !1,
            started: null === AX || void 0 === AX ? void 0 : AX.started
          }, this);
          const CX = null === AX || void 0 === AX ? void 0 : AX.sessionMeta,
            fX = cR(cR({}, null === (GX = RX.session) || void 0 === GX ? void 0 : GX.overrides), null === CX || void 0 === CX ? void 0 : CX.overrides);
          nX.sessionMeta = cR(cR({}, RX.session), {}, {
            id: XX,
            attributes: cR(cR(cR({}, null === (NX = RX.session) || void 0 === NX ? void 0 : NX.attributes), null === CX || void 0 === CX ? void 0 : CX.attributes), {}, {
              isSampled: nX.isSampled.toString()
            }),
            overrides: fX
          }), aX = zR
        }
        var eX;
        if (fX && (nX.sessionMeta = cR(cR({}, nX.sessionMeta), {}, {
            attributes: cR(cR(cR({}, null === (eX = nX.sessionMeta) || void 0 === eX ? void 0 : eX.attributes), fX.attributes), {}, {
              isSampled: nX.isSampled.toString()
            })
          }), fX.overrides)) {
          const XX = (null === CX || void 0 === CX ? void 0 : CX.inheritOverrides) ? cR(cR({}, nX.sessionMeta.overrides), fX.overrides) : fX.overrides;
          Object.keys(XX).length > 0 ? nX.sessionMeta.overrides = XX : delete nX.sessionMeta.overrides
        }
        return {
          initialSession: nX,
          lifecycleType: aX
        }
      }
      registerBeforeSendHook(XX) {
        var RX;
        this.beforeSendHook = RX => {
          var CX, fX;
          const aX = null === (CX = RX.meta.session) || void 0 === CX ? void 0 : CX.id;
          aX && !this.transports.isPaused() && XX(aX);
          const nX = null === (fX = RX.meta.session) || void 0 === fX ? void 0 : fX.attributes;
          if (nX && "true" === (null === nX || void 0 === nX ? void 0 : nX.isSampled)) {
            var AX;
            let XX = JSON.parse(JSON.stringify(RX));
            const CX = null === (AX = XX.meta.session) || void 0 === AX ? void 0 : AX.attributes;
            var oX;
            if (null === CX || void 0 === CX || delete CX.isSampled, 0 === Object.keys(null !== CX && void 0 !== CX ? CX : {}).length) null === (oX = XX.meta.session) || void 0 === oX || delete oX.attributes;
            return XX
          }
          return null
        }, null === (RX = this.transports) || void 0 === RX || RX.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var XX;
        this.logDebug("init session instrumentation");
        const RX = document.prerendering;
        var CX;
        if ((null === (XX = this.config.sessionTracking) || void 0 === XX ? void 0 : XX.enabled) && (RX || this.prerenderSession)) return null !== (CX = this.prerenderSession) && void 0 !== CX || (this.prerenderSession = new lR(this.metas, this.transports, (XX => {
          this.prerenderSession = void 0, this.initializeSession(XX)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(XX) {
        const RX = this.config.sessionTracking;
        if (null === RX || void 0 === RX ? void 0 : RX.enabled) {
          var CX, fX;
          const aX = YR(RX),
            nX = new aX(this);
          this.isAdoptingSession = nX.isAdopting, this.registerBeforeSendHook(nX.recordActivity);
          const {
            initialSession: AX,
            lifecycleType: oX
          } = this.createInitialSession(aX, RX, XX);
          aX.storeUserSession(AX);
          const iX = AX.sessionMeta;
          this.notifiedSession = iX, this.api.setSession(iX), this.captureListener = () => {
            this.transports.isPaused() || nX.updateSession({
              refreshActivity: !1
            })
          }, null === (CX = (fX = this.metas).addCaptureListener) || void 0 === CX || CX.call(fX, this.captureListener), oX === SR && this.api.pushEvent(SR, {}, void 0, {
            skipDedupe: !0
          }), oX === zR && this.api.pushEvent(zR, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var XX, RX, CX;
        (null === (XX = this.prerenderSession) || void 0 === XX || XX.destroy(), this.captureListener) && (null === (RX = (CX = this.metas).removeCaptureListener) || void 0 === RX || RX.call(CX, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function aC(XX, RX, CX, fX) {
      const aX = {
        filename: XX || document.location.href,
        function: RX || "?"
      };
      return void 0 !== CX && (aX.lineno = CX), void 0 !== fX && (aX.colno = fX), aX
    }
    const nC = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      AC = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      oC = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      iC = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      LC = "safari-extension",
      cC = "safari-web-extension",
      dC = /Minified React error #\d+;/i;

    function hC(XX, RX) {
      const CX = null === XX || void 0 === XX ? void 0 : XX.includes(LC),
        fX = !CX && (null === XX || void 0 === XX ? void 0 : XX.includes("safari-web-extension"));
      return CX || fX ? [(null === XX || void 0 === XX ? void 0 : XX.includes("@")) ? XX.split("@")[0] : XX, CX ? `${LC}:${RX}` : `${cC}:${RX}`] : [XX, RX]
    }
    const PC = 1024;

    function GC(XX) {
      let RX = [];
      XX.stacktrace ? RX = XX.stacktrace.split("\n").filter(((XX, RX) => RX % 2 === 0)) : XX.stack && (RX = XX.stack.split("\n"));
      const CX = RX.reduce(((RX, CX, fX) => {
        if (CX.length > PC) return RX;
        let aX, nX, AX, oX, iX;
        if (aX = nC.exec(CX)) {
          if (nX = aX[1], AX = aX[2], oX = aX[3], iX = aX[4], null === AX || void 0 === AX ? void 0 : AX.startsWith("eval")) {
            const XX = AC.exec(AX);
            XX && (AX = XX[1], oX = XX[2], iX = XX[3])
          }
          AX = (null === AX || void 0 === AX ? void 0 : AX.startsWith("address at ")) ? AX.substring(11) : AX, [nX, AX] = hC(nX, AX)
        } else if (aX = oC.exec(CX)) {
          if (nX = aX[1], AX = aX[3], oX = aX[4], iX = aX[5], AX && AX.includes(" > eval")) {
            const XX = iC.exec(AX);
            XX && (nX = nX || "eval", AX = XX[1], oX = XX[2])
          } else 0 === fX && !iX && zX(XX.columnNumber) && (iX = String(XX.columnNumber + 1));
          [nX, AX] = hC(nX, AX)
        }
        return (AX || nX) && RX.push(aC(AX, nX, oX ? Number(oX) : void 0, iX ? Number(iX) : void 0)), RX
      }), []);
      return dC.test(XX.message) ? CX.slice(1) : CX
    }

    function NC(XX) {
      return {
        frames: GC(XX)
      }
    }
    const eC = "http-request-start",
      bC = "http-request-end";
    var QC = class XX {
      constructor() {
        this.subscribers = []
      }
      subscribe(XX) {
        return this.subscribers.push(XX), {
          unsubscribe: () => this.unsubscribe(XX)
        }
      }
      unsubscribe(XX) {
        this.subscribers = this.subscribers.filter((RX => RX !== XX))
      }
      notify(XX) {
        this.subscribers.forEach((RX => RX(XX)))
      }
      first() {
        const RX = new XX,
          CX = XX => {
            RX.notify(XX), fX.unsubscribe()
          },
          fX = this.subscribe(CX),
          aX = RX.unsubscribe.bind(RX);
        return this.withUnsubscribeOverride(RX, aX, CX)
      }
      takeWhile(RX) {
        const CX = new XX,
          fX = XX => {
            RX(XX) ? CX.notify(XX) : CX.unsubscribe(fX)
          };
        this.subscribe(fX);
        const aX = CX.unsubscribe.bind(CX);
        return this.withUnsubscribeOverride(CX, aX, fX)
      }
      filter(RX) {
        const CX = new XX,
          fX = XX => {
            RX(XX) && CX.notify(XX)
          };
        this.subscribe(fX);
        const aX = CX.unsubscribe.bind(CX);
        return this.withUnsubscribeOverride(CX, aX, fX)
      }
      merge() {
        const RX = new XX,
          CX = [];
        for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
        aX.forEach((XX => {
          const fX = XX.subscribe((XX => {
            RX.notify(XX)
          }));
          CX.push(fX)
        }));
        const AX = RX.unsubscribeAll.bind(RX);
        return RX.unsubscribe = () => {
          CX.forEach((XX => XX.unsubscribe())), AX()
        }, RX
      }
      withUnsubscribeOverride(XX, RX, CX) {
        return XX.unsubscribe = XX => {
          RX(XX), this.unsubscribe(CX)
        }, XX
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let TC = function(XX) {
      return XX.TRACE = "trace", XX.DEBUG = "debug", XX.INFO = "info", XX.LOG = "log", XX.WARN = "warn", XX.ERROR = "error", XX
    }({});
    const uC = "log",
      jC = ["trace", "debug", "info", "log", "warn", "error"];
    let SC, zC = !1;
    const WC = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      ZC = "Error",
      JC = XX => XX.map((XX => pX(XX) ? yR(XX) : String(XX))).join(" ");

    function pC(XX) {
      let RX, CX, fX, aX, nX = [];
      if (vX(XX) && XX.error) RX = XX.error.message, CX = XX.error.name, nX = GC(XX.error);
      else if ((fX = KX(XX)) || qX(XX)) {
        const {
          name: aX,
          message: nX
        } = XX;
        CX = null !== aX && void 0 !== aX ? aX : fX ? "DOMError" : "DOMException", RX = nX ? `${CX}: ${nX}` : CX
      } else mX(XX) ? (CX = XX.name, RX = XX.message, nX = GC(XX)) : (pX(XX) || (aX = yX(XX))) && (CX = aX ? XX.constructor.name : void 0, RX = `Non-Error exception captured with keys: ${Object.keys(XX)}`);
      return [RX, CX, nX]
    }

    function BC(XX) {
      const [RX, CX, fX, aX, nX] = XX;
      let AX, oX, iX = [];
      const LX = SX(RX),
        cX = aC(CX, "?", fX, aX);
      return nX || !LX ? ([AX, oX, iX] = pC(null !== nX && void 0 !== nX ? nX : RX), 0 === iX.length && (iX = [cX])) : LX && ([AX, oX] = function(XX) {
        var RX, CX;
        const fX = XX.match(WC),
          aX = null !== (RX = null === fX || void 0 === fX ? void 0 : fX[1]) && void 0 !== RX ? RX : ZC;
        return [null !== (CX = null === fX || void 0 === fX ? void 0 : fX[2]) && void 0 !== CX ? CX : XX, aX]
      }(RX), iX = [cX]), {
        value: AX,
        type: oX,
        stackFrames: iX
      }
    }

    function VC(XX, RX) {
      return mX(XX[0]) ? BC(XX) : {
        value: RX(XX)
      }
    }
    const MC = XX => XX.map((XX => {
      try {
        return String(XX)
      } catch (RX) {
        return ""
      }
    })).join(" ");
    var UC = class XX extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = CC, this.errorSerializer = MC
      }
      initialize() {
        var RX, CX;
        const fX = this.config.consoleInstrumentation,
          aX = (null === fX || void 0 === fX ? void 0 : fX.serializeErrors) || !!(null === fX || void 0 === fX ? void 0 : fX.errorSerializer);
        this.errorSerializer = aX ? null !== (RX = null === fX || void 0 === fX ? void 0 : fX.errorSerializer) && void 0 !== RX ? RX : JC : MC;
        const nX = null !== (CX = null === fX || void 0 === fX ? void 0 : fX.disabledLevels) && void 0 !== CX ? CX : XX.defaultDisabledLevels,
          AX = function(XX) {
            if (SC || (SC = new QC), !zC) {
              const RX = null !== XX && void 0 !== XX ? XX : rR;
              jC.forEach((XX => {
                console[XX] = function() {
                  for (var CX, fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
                  SC.notify({
                    type: "console",
                    level: XX,
                    args: aX
                  }), null === (CX = RX[XX]) || void 0 === CX || CX.apply(console, aX)
                }
              })), zC = !0
            }
            return SC
          }(this.unpatchedConsole);
        this.subscription = AX.subscribe((RX => {
          let {
            level: CX,
            args: aX
          } = RX;
          if (!nX.includes(CX)) try {
            if (CX !== TC.ERROR || (null === fX || void 0 === fX ? void 0 : fX.consoleErrorAsLog))
              if (CX === TC.ERROR && (null === fX || void 0 === fX ? void 0 : fX.consoleErrorAsLog)) {
                const {
                  value: RX,
                  type: fX,
                  stackFrames: nX
                } = VC(aX, this.errorSerializer);
                this.api.pushLog(RX ? [XX.consoleErrorPrefix + RX] : aX, {
                  level: CX,
                  context: {
                    value: null !== RX && void 0 !== RX ? RX : "",
                    type: null !== fX && void 0 !== fX ? fX : "",
                    stackFrames: (null === nX || void 0 === nX ? void 0 : nX.length) ? JC(nX) : ""
                  }
                })
              } else this.api.pushLog(aX, {
                level: CX
              });
            else {
              const {
                value: RX,
                type: CX,
                stackFrames: fX
              } = VC(aX, this.errorSerializer);
              if (RX && !CX && !fX) return void this.api.pushError(new Error(XX.consoleErrorPrefix + RX));
              this.api.pushError(new Error(XX.consoleErrorPrefix + RX), {
                type: CX,
                stackFrames: fX
              })
            }
          } catch (AX) {
            this.logError(AX)
          }
        }))
      }
      destroy() {
        var XX;
        null === (XX = this.subscription) || void 0 === XX || XX.unsubscribe(), this.subscription = void 0
      }
    };
    UC.defaultDisabledLevels = [TC.DEBUG, TC.TRACE, TC.LOG], UC.consoleErrorPrefix = "console.error: ";
    const FC = [];
    var xC = class extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = CC
      }
      initialize() {
        this.logDebug("Initializing"),
          function(XX) {
            const RX = window.onerror;
            window.onerror = function() {
              for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
              try {
                const {
                  value: RX,
                  type: CX,
                  stackFrames: aX
                } = BC(fX), nX = fX[4];
                if (RX) {
                  const fX = {
                    type: CX,
                    stackFrames: aX
                  };
                  null != nX && (fX.originalError = nX), XX.pushError(new Error(RX), fX)
                }
              } finally {
                null === RX || void 0 === RX || RX.apply(window, fX)
              }
            }
          }(this.api),
          function(XX) {
            const RX = RX => {
              var CX;
              let fX, aX, nX = RX;
              if (nX.reason) nX = RX.reason;
              else if (null === (CX = RX.detail) || void 0 === CX ? void 0 : CX.reason) {
                var AX;
                nX = null === (AX = RX.detail) || void 0 === AX ? void 0 : AX.reason
              }
              let oX = [];
              FX(nX) ? (fX = `Non-Error promise rejection captured with value: ${String(nX)}`, aX = "UnhandledRejection") : [fX, aX, oX] = pC(nX), fX && XX.pushError(new Error(fX), {
                type: aX,
                stackFrames: oX
              })
            };
            window.addEventListener("unhandledrejection", RX), FC.push(RX)
          }(this.api)
      }
    };
    const yC = "unknown";
    var kC = class extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = CC, this.waitingForActivation = !1, this.sendViewChangedEvent = XX => {
          var RX;
          if (this.waitingForActivation || document.prerendering) return;
          const CX = XX.view;
          if (CX && CX.name !== (null === (RX = this.notifiedView) || void 0 === RX ? void 0 : RX.name)) {
            var fX, aX, nX;
            const XX = null !== (fX = null === (aX = this.notifiedView) || void 0 === aX ? void 0 : aX.name) && void 0 !== fX ? fX : yC;
            this.notifiedView = CX, this.api.pushEvent(jR, {
              fromView: XX,
              toView: null !== (nX = CX.name) && void 0 !== nX ? nX : yC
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
    class mC {
      t;
      o = 0;
      i = [];
      l(XX) {
        if (XX.hadRecentInput) return;
        const RX = this.i[0],
          CX = this.i.at(-1);
        this.o && RX && CX && XX.startTime - CX.startTime < 1e3 && XX.startTime - RX.startTime < 5e3 ? (this.o += XX.value, this.i.push(XX)) : (this.o = XX.value, this.i = [XX]), this.t?.(XX)
      }
    }
    const vC = () => {
        const XX = performance.getEntriesByType("navigation")[0];
        if (XX && XX.responseStart > 0 && XX.responseStart < performance.now()) return XX
      },
      KC = XX => {
        if ("loading" === document.readyState) return "loading";
        const RX = vC();
        if (RX) {
          if (XX < RX.domInteractive) return "loading";
          if (0 === RX.domContentLoadedEventStart || XX < RX.domContentLoadedEventStart) return "dom-interactive";
          if (0 === RX.domComplete || XX < RX.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      qC = XX => {
        const RX = XX.nodeName;
        return 1 === XX.nodeType ? RX.toLowerCase() : RX.toUpperCase().replace(/^#/, "")
      },
      lC = XX => {
        let RX = "";
        try {
          for (; 9 !== XX?.nodeType;) {
            const CX = XX,
              fX = CX.id ? "#" + CX.id : [qC(CX), ...Array.from(CX.classList ?? []).sort()].join(".");
            if (RX.length + fX.length > 99) return RX || fX;
            if (RX = RX ? fX + ">" + RX : fX, CX.id) break;
            XX = CX.parentNode
          }
        } catch {}
        return RX
      },
      YC = new WeakMap;

    function DC(XX, RX) {
      let CX = YC.get(RX);
      return CX || (CX = new WeakMap, YC.set(RX, CX)), CX.get(XX) || CX.set(XX, new RX), CX.get(XX)
    }
    let IC = -1;
    const wC = () => IC,
      HC = XX => {
        addEventListener("pageshow", (RX => {
          RX.persisted && (IC = RX.timeStamp, XX(RX))
        }), !0)
      },
      sC = (XX, RX, CX, fX) => {
        let aX, nX;
        return AX => {
          RX.value >= 0 && (AX || fX) && (nX = RX.value - (aX ?? 0), (nX || void 0 === aX) && (aX = RX.value, RX.delta = nX, RX.rating = ((XX, RX) => XX > RX[1] ? "poor" : XX > RX[0] ? "needs-improvement" : "good")(RX.value, CX), XX(RX)))
        }
      },
      OC = XX => {
        requestAnimationFrame((() => requestAnimationFrame((() => XX()))))
      },
      gC = () => vC()?.activationStart ?? 0;
    let EC = -1;
    const tC = new Set,
      rC = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Xf = XX => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === XX.type)
            for (const XX of tC) XX();
          isFinite(EC) || (EC = "visibilitychange" === XX.type ? XX.timeStamp : 0, removeEventListener("prerenderingchange", Xf, !0))
        }
      },
      Rf = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (EC = 1 / 0), EC < 0) {
          const XX = gC(),
            RX = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((RX => "hidden" === RX.name && RX.startTime >= XX))?.startTime;
          EC = RX ?? rC(), addEventListener("visibilitychange", Xf, !0), addEventListener("prerenderingchange", Xf, !0), HC((() => {
            setTimeout((() => {
              EC = rC()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return EC
          },
          onHidden(XX) {
            tC.add(XX)
          }
        }
      },
      Cf = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 ? arguments[4] : void 0,
          nX = arguments.length > 5 ? arguments[5] : void 0,
          AX = arguments.length > 6 ? arguments[6] : void 0;
        const oX = vC(),
          iX = oX?.navigationId || 0;
        let LX = "navigate";
        return CX ? LX = CX : wC() >= 0 ? LX = "back-forward-cache" : oX && (document.prerendering || gC() > 0 ? LX = "prerender" : document.wasDiscarded ? LX = "restore" : oX.type && (LX = oX.type.replace(/_/g, "-"))), {
          name: XX,
          value: RX,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: LX,
          navigationId: fX || iX,
          navigationInteractionId: aX,
          navigationURL: nX || oX?.name,
          navigationStartTime: AX || 0
        }
      },
      ff = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const fX = XX.filter((XX => PerformanceObserver.supportedEntryTypes.includes(XX)));
          if (fX.length > 0) {
            const XX = new PerformanceObserver((XX => {
              queueMicrotask((() => {
                const CX = XX.getEntries();
                fX.length > 1 && CX.sort(((XX, RX) => XX.startTime + XX.duration - (RX.startTime + RX.duration))), RX(CX)
              }))
            }));
            for (const RX of fX) XX.observe({
              type: RX,
              buffered: !0,
              ...CX
            });
            return XX
          }
        } catch {}
      },
      af = XX => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && XX && XX.reportSoftNavs,
      nf = (XX, RX) => {
        if (XX.set(RX.navigationId, RX), XX.size > 2) {
          const RX = XX.keys().next().value;
          void 0 !== RX && XX.delete(RX)
        }
      },
      Af = XX => {
        let RX = !1;
        return () => {
          RX || (XX(), RX = !0)
        }
      };
    class of {
      u
    }
    const Lf = XX => {
        document.prerendering ? addEventListener("prerenderingchange", XX, !0) : XX()
      },
      df = [1800, 3e3],
      hf = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = af(RX);
        Lf((() => {
          const fX = DC(RX, of),
            aX = Rf();
          let nX, AX = Cf("FCP");
          const oX = ff(["paint"], (XX => {
            for (const RX of XX) "first-contentful-paint" === RX.name && (oX.disconnect(), RX.startTime < aX.firstHiddenTime && (AX.value = Math.max(RX.startTime - gC(), 0), AX.entries.push(RX), AX.navigationId = RX.navigationId || AX.navigationId, nX(!0)))
          }));
          oX && (nX = sC(XX, AX, df, RX.reportAllChanges), HC((CX => {
            AX = Cf("FCP", -1, "back-forward-cache", AX.navigationId, AX.navigationInteractionId, AX.navigationURL, wC()), nX = sC(XX, AX, df, RX.reportAllChanges), OC((() => {
              AX.value = performance.now() - CX.timeStamp, nX(!0)
            }))
          }))), CX && ff(["soft-navigation"], (CX => {
            CX.forEach((CX => {
              fX.u && CX.navigationId && nf(fX.u, CX);
              const aX = Math.max((CX.presentationTime || CX.paintTime || 0) - CX.startTime, 0);
              AX = Cf("FCP", aX, "soft-navigation", CX.navigationId, CX.interactionId, CX.name, CX.startTime), nX = sC(XX, AX, df, RX.reportAllChanges), nX(!0)
            }))
          }), RX)
        }))
      },
      Pf = [.1, .25],
      Gf = XX => XX.find((XX => 1 === XX.node?.nodeType)) || XX[0];
    let Nf = 0,
      ef = 1 / 0,
      bf = 0;
    const Qf = XX => {
      for (const RX of XX) RX.interactionId && (ef = Math.min(ef, RX.interactionId), bf = Math.max(bf, RX.interactionId), Nf = bf ? (bf - ef) / 7 + 1 : 0)
    };
    let Tf;
    const uf = () => Tf ? Nf : performance.interactionCount ?? 0;
    class jf {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return uf() - this.h
      }
      D() {
        this.h = uf(), this.v.length = 0, this.p.clear()
      }
      S(XX) {
        const RX = this.T(),
          CX = Math.min(this.v.length - 1, Math.floor(RX / 50));
        return !RX || -1 !== CX || "soft-navigation" !== XX && "back-forward-cache" !== XX ? this.v[CX] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(XX) {
        if (this.m?.(XX), !XX.interactionId) return;
        const RX = this.v.at(-1);
        let CX = this.p.get(XX.interactionId);
        if (CX || this.v.length < 10 || XX.duration > RX.k) {
          if (CX ? XX.duration > CX.k ? (CX.entries = [XX], CX.k = XX.duration) : XX.duration === CX.k && XX.startTime === CX.entries[0].startTime && CX.entries.push(XX) : (CX = {
              id: XX.interactionId,
              entries: [XX],
              k: XX.duration
            }, this.p.set(CX.id, CX), this.v.push(CX)), this.v.sort(((XX, RX) => RX.k - XX.k)), this.v.length > 10) {
            const XX = this.v.splice(10);
            for (const RX of XX) this.p.delete(RX.id)
          }
          this.M?.(CX)
        }
      }
    }
    const Sf = XX => {
        const RX = "requestIdleCallback" in globalThis ? 1e3 : 0,
          CX = globalThis.requestIdleCallback || setTimeout,
          fX = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) XX();
        else {
          const aX = Af(XX);
          let nX = -1;
          const AX = () => {
            fX(nX), aX()
          };
          addEventListener("visibilitychange", AX, {
            once: !0,
            capture: !0
          }), nX = CX((() => {
            removeEventListener("visibilitychange", AX, {
              capture: !0
            }), aX()
          }), {
            timeout: RX
          })
        }
      },
      zf = [200, 500],
      Wf = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = DC(RX = Object.assign({}, RX), jf);
        let fX = [],
          aX = [],
          nX = 0;
        const AX = new WeakMap,
          oX = new WeakMap;
        let iX = !1;
        const LX = () => {
            iX || (iX = !0, Sf(cX))
          },
          cX = () => {
            const XX = new Set(CX.v.map((XX => AX.get(XX.entries[0])))),
              RX = aX.length - 10;
            aX = aX.filter(((CX, fX) => fX >= RX || XX.has(CX)));
            const oX = new Set;
            for (const CX of aX) {
              const XX = dX(CX.startTime, CX.processingEnd);
              for (const RX of XX) oX.add(RX)
            }
            const LX = fX.length - 10;
            fX = fX.filter(((XX, RX) => oX.has(XX) || RX >= LX && XX.startTime > nX)), iX = !1
          };
        CX.m = XX => {
          const CX = XX.startTime + XX.duration;
          let fX;
          nX = Math.max(nX, XX.processingEnd);
          for (let nX = aX.length - 1; nX >= 0; nX--) {
            const AX = aX[nX];
            if (Math.abs(CX - AX.renderTime) <= 8) {
              fX = AX, fX.startTime = Math.min(XX.startTime, fX.startTime), fX.processingStart = Math.min(XX.processingStart, fX.processingStart), fX.processingEnd = Math.max(XX.processingEnd, fX.processingEnd), RX.includeProcessedEventEntries && fX.entries.push(XX);
              break
            }
          }
          fX || (fX = {
            startTime: XX.startTime,
            processingStart: XX.processingStart,
            processingEnd: XX.processingEnd,
            renderTime: CX,
            entries: RX.includeProcessedEventEntries ? [XX] : []
          }, aX.push(fX)), XX.interactionId && AX.set(XX, fX), LX()
        }, CX.M = XX => {
          if (!oX.get(XX)) {
            const CX = XX.entries.find((XX => XX.target))?.target;
            if (CX) {
              const fX = RX.generateTarget?.(CX) ?? lC(CX);
              oX.set(XX, fX)
            } else {
              const RX = XX.entries.find((XX => XX.targetSelector))?.targetSelector;
              RX && oX.set(XX, RX)
            }
          }
        };
        const dX = (XX, RX) => {
          const CX = [];
          for (const aX of fX)
            if (!(aX.startTime + aX.duration < XX)) {
              if (aX.startTime > RX) break;
              CX.push(aX)
            } return CX
        };
        ff(["long-animation-frame"], (XX => {
            fX = fX.concat(XX), LX()
          }), RX),
          function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const CX = Rf();
            Lf((() => {
              "interactionCount" in performance || Tf || (Tf = ff(["event"], Qf, {
                durationThreshold: 0
              }));
              let fX, aX = Cf("INP");
              const nX = DC(RX, jf),
                AX = (CX, AX, oX, iX, LX) => {
                  nX.D(), aX = Cf("INP", -1, CX, AX, oX, iX, LX), fX = sC(XX, aX, zf, RX.reportAllChanges)
                },
                oX = () => {
                  const XX = nX.S(aX.navigationType);
                  XX && XX.k !== aX.value && (aX.value = XX.k, aX.entries = XX.entries, fX())
                },
                iX = XX => {
                  oX(), fX(!0), AX("soft-navigation", XX.navigationId, XX.interactionId, XX.name, XX.startTime)
                },
                LX = function(XX) {
                  let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Sf((() => {
                    for (const RX of XX) "soft-navigation" !== RX.entryType ? nX.l(RX) : iX(RX);
                    oX(), RX && fX(!0)
                  }))
                },
                cX = ["event", "first-input"];
              af(RX) && cX.push("soft-navigation");
              const dX = ff(cX, LX, {
                ...RX,
                durationThreshold: RX.durationThreshold ?? 40
              });
              fX = sC(XX, aX, zf, RX.reportAllChanges), dX && (CX.onHidden((() => {
                LX(dX.takeRecords(), !0)
              })), HC((() => {
                AX("back-forward-cache", aX.navigationId, aX.navigationInteractionId, aX.navigationURL, wC())
              })))
            }))
          }((RX => {
            XX((XX => {
              if (0 === XX.entries.length) {
                const RX = XX.navigationStartTime || 0,
                  CX = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: XX.value,
                    loadState: KC(RX)
                  };
                return Object.assign(XX, {
                  attribution: CX
                })
              }
              const RX = XX.entries[0],
                fX = AX.get(RX),
                aX = Math.max(fX.processingStart, RX.startTime),
                nX = Math.max(RX.startTime + RX.duration, aX),
                iX = Math.min(fX.processingEnd, nX),
                LX = fX.entries.sort(((XX, RX) => XX.processingStart - RX.processingStart)),
                cX = dX(RX.startTime, iX),
                hX = CX.p.get(RX.interactionId),
                PX = {
                  interactionTarget: oX.get(hX),
                  interactionType: RX.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: RX.startTime,
                  nextPaintTime: nX,
                  processedEventEntries: LX,
                  longAnimationFrameEntries: cX,
                  inputDelay: aX - RX.startTime,
                  processingDuration: iX - aX,
                  presentationDelay: nX - iX,
                  loadState: KC(RX.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (XX => {
                const RX = XX.interactionTime,
                  CX = XX.nextPaintTime;
                if (!XX.longAnimationFrameEntries?.length || !RX || !CX) return;
                const fX = XX.inputDelay,
                  aX = XX.processingDuration;
                let nX, AX, oX = 0,
                  iX = 0,
                  LX = 0,
                  cX = 0;
                for (const PX of XX.longAnimationFrameEntries) {
                  iX = iX + PX.startTime + PX.duration - PX.styleAndLayoutStart;
                  for (const XX of PX.scripts) {
                    const CX = XX.startTime + XX.duration;
                    if (CX < RX) continue;
                    const LX = CX - Math.max(RX, XX.startTime),
                      dX = XX.duration ? LX / XX.duration * XX.forcedStyleAndLayoutDuration : 0;
                    oX += LX - dX, iX += dX, LX > cX && (AX = XX.startTime < RX + fX ? "input-delay" : XX.startTime >= RX + fX + aX ? "presentation-delay" : "processing-duration", nX = XX, cX = LX)
                  }
                }
                const dX = XX.longAnimationFrameEntries.at(-1),
                  hX = dX ? dX.startTime + dX.duration : 0;
                hX >= RX + fX + aX && (LX = CX - hX), nX && AX && (XX.longestScript = {
                  entry: nX,
                  subpart: AX,
                  intersectingDuration: cX
                }), XX.totalScriptDuration = oX, XX.totalStyleAndLayoutDuration = iX, XX.totalPaintDuration = LX, XX.totalUnattributedDuration = CX - RX - oX - iX - LX
              })(PX), Object.assign(XX, {
                attribution: PX
              })
            })(RX))
          }), RX)
      };
    class Zf {
      m;
      u;
      l(XX) {
        this.m?.(XX)
      }
    }
    const Jf = [2500, 4e3];
    let pf = 50;
    const Bf = [];
    ff(["resource"], (XX => {
      for (const RX of XX) Bf.push(RX), Bf.length > pf && Bf.shift()
    }));
    const Vf = [800, 1800],
      Mf = XX => {
        document.prerendering ? Lf((() => Mf(XX))) : "complete" !== document.readyState ? addEventListener("load", (() => Mf(XX)), !0) : setTimeout(XX)
      },
      Uf = "load_state",
      Ff = "time_to_first_byte";
    var xf = class {
        constructor(XX, RX) {
          this.corePushMeasurement = XX, this.webVitalConfig = RX
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var XX;
          ! function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const CX = DC(RX = Object.assign({}, RX), mC),
              fX = new WeakMap;
            CX.t = XX => {
                if (XX?.sources?.length) {
                  const CX = Gf(XX.sources),
                    aX = CX?.node;
                  if (aX) {
                    const XX = RX.generateTarget?.(aX) ?? lC(aX);
                    fX.set(CX, XX)
                  }
                }
              },
              function(XX) {
                let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const CX = Rf();
                hf(Af((() => {
                  let fX, aX = Cf("CLS", 0);
                  const nX = DC(RX, mC),
                    AX = (CX, AX, oX, iX, LX) => {
                      aX = Cf("CLS", 0, CX, AX, oX, iX, LX), nX.o = 0, fX = sC(XX, aX, Pf, RX.reportAllChanges)
                    },
                    oX = function() {
                      let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      nX.o > aX.value && (aX.value = nX.o, aX.entries = nX.i), fX(XX)
                    },
                    iX = XX => {
                      oX(!0), AX("soft-navigation", XX.navigationId, XX.interactionId, XX.name, XX.startTime)
                    },
                    LX = XX => {
                      for (const RX of XX) "soft-navigation" !== RX.entryType ? nX.l(RX) : iX(RX);
                      oX()
                    },
                    cX = ["layout-shift"];
                  af(RX) && cX.push("soft-navigation");
                  const dX = ff(cX, LX);
                  dX && (fX = sC(XX, aX, Pf, RX.reportAllChanges), CX.onHidden((() => {
                    LX(dX.takeRecords()), fX(!0)
                  })), HC((() => {
                    AX("back-forward-cache", aX.navigationId, aX.navigationInteractionId, aX.navigationURL, wC()), OC(fX)
                  })), setTimeout(fX))
                })))
              }((RX => {
                XX((XX => {
                  let RX = {};
                  if (XX.entries.length) {
                    const CX = XX.entries.reduce(((XX, RX) => XX.value > RX.value ? XX : RX));
                    if (CX?.sources?.length) {
                      const XX = Gf(CX.sources);
                      XX && (RX = {
                        largestShiftTarget: fX.get(XX),
                        largestShiftTime: CX.startTime,
                        largestShiftValue: CX.value,
                        largestShiftSource: XX,
                        largestShiftEntry: CX,
                        loadState: KC(CX.startTime)
                      })
                    }
                  }
                  return Object.assign(XX, {
                    attribution: RX
                  })
                })(RX))
              }), RX)
          }((XX => {
            const {
              loadState: RX,
              largestShiftValue: CX,
              largestShiftTime: fX,
              largestShiftTarget: aX
            } = XX.attribution, nX = this.buildInitialValues(XX);
            this.addIfPresent(nX, "largest_shift_value", CX), this.addIfPresent(nX, "largest_shift_time", fX);
            const AX = this.buildInitialContext(XX);
            this.addIfPresent(AX, Uf, RX), this.addIfPresent(AX, "largest_shift_target", aX), this.pushMeasurement(nX, AX)
          }), {
            reportAllChanges: null === (XX = this.webVitalConfig) || void 0 === XX ? void 0 : XX.reportAllChanges
          })
        }
        measureFCP() {
          var XX;
          ! function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const CX = DC(RX = Object.assign({}, RX), of);
            af(RX) && (CX.u = new Map), hf((RX => {
              XX((XX => {
                let RX = {
                  timeToFirstByte: 0,
                  firstByteToFCP: XX.value,
                  loadState: KC(wC())
                };
                if ("soft-navigation" !== XX.navigationType) {
                  if (XX.entries.length) {
                    const CX = vC(),
                      fX = XX.entries.at(-1);
                    if (CX) {
                      const aX = CX.responseStart,
                        nX = CX.activationStart || 0,
                        AX = Math.max(0, aX - nX);
                      RX = {
                        timeToFirstByte: AX,
                        firstByteToFCP: XX.value - AX,
                        loadState: KC(XX.entries[0].startTime),
                        navigationEntry: CX,
                        fcpEntry: fX
                      }
                    }
                  }
                } else {
                  const fX = CX.u?.get(XX.navigationId);
                  fX && (RX = {
                    timeToFirstByte: 0,
                    firstByteToFCP: XX.value,
                    loadState: "complete",
                    navigationEntry: fX
                  })
                }
                return Object.assign(XX, {
                  attribution: RX
                })
              })(RX))
            }), RX)
          }((XX => {
            const {
              firstByteToFCP: RX,
              timeToFirstByte: CX,
              loadState: fX
            } = XX.attribution, aX = this.buildInitialValues(XX);
            this.addIfPresent(aX, "first_byte_to_fcp", RX), this.addIfPresent(aX, Ff, CX);
            const nX = this.buildInitialContext(XX);
            this.addIfPresent(nX, Uf, fX), this.pushMeasurement(aX, nX)
          }), {
            reportAllChanges: null === (XX = this.webVitalConfig) || void 0 === XX ? void 0 : XX.reportAllChanges
          })
        }
        measureINP() {
          var XX;
          Wf((XX => {
            var RX;
            const {
              interactionTime: CX,
              presentationDelay: fX,
              inputDelay: aX,
              processingDuration: nX,
              nextPaintTime: AX,
              loadState: oX,
              interactionTarget: iX,
              interactionType: LX,
              totalScriptDuration: cX,
              totalStyleAndLayoutDuration: dX,
              totalPaintDuration: hX,
              totalUnattributedDuration: PX,
              longestScript: GX
            } = XX.attribution, NX = this.buildInitialValues(XX);
            this.addIfPresent(NX, "interaction_time", CX), this.addIfPresent(NX, "presentation_delay", fX), this.addIfPresent(NX, "input_delay", aX), this.addIfPresent(NX, "processing_duration", nX), this.addIfPresent(NX, "next_paint_time", AX), this.addNumberIfDefined(NX, "total_script_duration", cX), this.addNumberIfDefined(NX, "total_style_and_layout_duration", dX), this.addNumberIfDefined(NX, "total_paint_duration", hX), this.addNumberIfDefined(NX, "total_unattributed_duration", PX), this.addNumberIfDefined(NX, "longest_script_intersecting_duration", null === GX || void 0 === GX ? void 0 : GX.intersectingDuration);
            const eX = this.buildInitialContext(XX);
            this.addIfPresent(eX, Uf, oX), this.addIfPresent(eX, "interaction_target", iX), this.addIfPresent(eX, "interaction_type", LX), this.addIfPresent(eX, "longest_script_subpart", null === GX || void 0 === GX ? void 0 : GX.subpart), this.addIfPresent(eX, "longest_script_invoker_type", null === GX || void 0 === GX ? void 0 : GX.entry.invokerType), (null === (RX = this.webVitalConfig) || void 0 === RX ? void 0 : RX.trackAttributionSources) && (this.addIfPresent(eX, "longest_script_invoker", null === GX || void 0 === GX ? void 0 : GX.entry.invoker), this.addIfPresent(eX, "longest_script_source_url", null === GX || void 0 === GX ? void 0 : GX.entry.sourceURL), this.addIfPresent(eX, "longest_script_source_function_name", null === GX || void 0 === GX ? void 0 : GX.entry.sourceFunctionName), this.addIfPresent(eX, "longest_script_source_char_position", void 0 !== (null === GX || void 0 === GX ? void 0 : GX.entry.sourceCharPosition) ? String(GX.entry.sourceCharPosition) : void 0)), this.pushMeasurement(NX, eX)
          }), {
            reportAllChanges: null === (XX = this.webVitalConfig) || void 0 === XX ? void 0 : XX.reportAllChanges
          })
        }
        measureLCP() {
          var XX;
          ! function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (RX = Object.assign({}, RX)).resourceBufferSize && (pf = RX.resourceBufferSize);
            const CX = DC(RX, Zf),
              fX = new WeakMap;
            af(RX) && (CX.u = new Map), CX.m = XX => {
                const CX = XX.element;
                if (CX) {
                  const aX = RX.generateTarget?.(CX) ?? lC(CX);
                  fX.set(XX, aX)
                } else XX.id && fX.set(XX, `#${XX.id}`)
              },
              function(XX) {
                let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  CX = !1;
                const fX = af(RX);
                Lf((() => {
                  let aX, nX = Rf(),
                    AX = Cf("LCP");
                  const oX = DC(RX, Zf),
                    iX = (fX, oX, iX, LX, cX) => {
                      AX = Cf("LCP", -1, fX, oX, iX, LX, cX), aX = sC(XX, AX, Jf, RX.reportAllChanges), CX = !1, "soft-navigation" === fX && (nX = Rf(!0))
                    },
                    LX = XX => {
                      oX.u && XX.navigationId && nf(oX.u, XX), CX || aX(!0), iX("soft-navigation", XX.navigationId, XX.interactionId, XX.name, XX.startTime);
                      const RX = XX.getLargestInteractionContentfulPaint?.();
                      RX && cX([RX])
                    },
                    cX = XX => {
                      RX.reportAllChanges || fX || (XX = XX.slice(-1));
                      for (const RX of XX) {
                        if (!RX) continue;
                        if ("soft-navigation" === RX.entryType) {
                          LX(RX);
                          continue
                        }
                        let XX = 0,
                          CX = [],
                          fX = RX.startTime;
                        if ("largest-contentful-paint" === RX.entryType) XX = Math.max(RX.startTime - gC(), 0), oX.l(RX), CX = [RX];
                        else if ("interaction-contentful-paint" === RX.entryType) {
                          const aX = RX;
                          if (!AX.navigationId) continue;
                          if ("interactionId" in aX && aX.interactionId != AX.navigationInteractionId) continue;
                          fX = aX.largestContentfulPaint?.renderTime || 0, XX = Math.max(fX - RX.startTime, 0), aX.largestContentfulPaint && (oX.l(aX.largestContentfulPaint), CX = [aX.largestContentfulPaint])
                        }
                        fX < nX.firstHiddenTime && (AX.value = XX, AX.entries = CX, aX())
                      }
                    },
                    dX = ["largest-contentful-paint"];
                  fX && dX.push("interaction-contentful-paint", "soft-navigation");
                  const hX = ff(dX, cX);
                  if (hX) {
                    aX = sC(XX, AX, Jf, RX.reportAllChanges);
                    const nX = ["keydown", "click", "visibilitychange"],
                      oX = XX => {
                        if (XX.isTrusted && !CX) {
                          const XX = AX.id;
                          Sf((() => {
                            if (!CX) {
                              if (!fX) {
                                hX.disconnect();
                                for (const XX of nX) removeEventListener(XX, oX, {
                                  capture: !0
                                })
                              }
                              XX === AX.id && (CX = !0, aX(!0))
                            }
                          }))
                        }
                      };
                    for (const XX of nX) addEventListener(XX, oX, {
                      capture: !0
                    });
                    HC((fX => {
                      iX("back-forward-cache", AX.navigationId, AX.navigationInteractionId, AX.navigationURL, wC()), aX = sC(XX, AX, Jf, RX.reportAllChanges), OC((() => {
                        AX.value = performance.now() - fX.timeStamp, CX = !0, aX(!0)
                      }))
                    }))
                  }
                }))
              }((RX => {
                XX((XX => {
                  let RX = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: XX.value
                  };
                  if (XX.entries.length) {
                    const aX = XX.entries.at(-1),
                      nX = XX => XX.name === aX.url && (XX.requestStart || XX.startTime) <= aX.startTime,
                      AX = aX.url && (Bf.findLast(nX) || performance.getEntriesByType("resource").findLast(nX));
                    let oX;
                    RX.target = fX.get(aX), RX.lcpEntry = aX, aX.url && (RX.url = aX.url), AX && (RX.lcpResourceEntry = AX);
                    let iX = 0,
                      LX = 0;
                    if ("soft-navigation" !== XX.navigationType ? (oX = vC(), iX = oX?.activationStart ?? 0, LX = oX?.responseStart ?? 0) : (iX = XX.navigationStartTime || 0, oX = CX.u?.get(XX.navigationId)), oX) {
                      const CX = Math.max(0, LX - iX),
                        fX = Math.max(CX, AX ? (AX.requestStart || AX.startTime) - iX : 0),
                        aX = Math.min(XX.value, Math.max(fX, AX ? AX.responseEnd - iX : 0));
                      RX = {
                        ...RX,
                        timeToFirstByte: CX,
                        resourceLoadDelay: fX - CX,
                        resourceLoadDuration: aX - fX,
                        elementRenderDelay: XX.value - aX,
                        navigationEntry: oX
                      }
                    }
                  }
                  return Object.assign(XX, {
                    attribution: RX
                  })
                })(RX))
              }), RX)
          }((XX => {
            var RX;
            const {
              elementRenderDelay: CX,
              resourceLoadDelay: fX,
              resourceLoadDuration: aX,
              timeToFirstByte: nX,
              target: AX,
              url: oX,
              lcpResourceEntry: iX
            } = XX.attribution, LX = this.buildInitialValues(XX);
            this.addIfPresent(LX, "element_render_delay", CX), this.addIfPresent(LX, "resource_load_delay", fX), this.addIfPresent(LX, "resource_load_duration", aX), this.addIfPresent(LX, Ff, nX);
            const cX = this.buildInitialContext(XX);
            this.addIfPresent(cX, "element", AX), (null === (RX = this.webVitalConfig) || void 0 === RX ? void 0 : RX.trackAttributionSources) && (this.addIfPresent(cX, "resource_url", oX), this.addIfPresent(cX, "resource_delivery_type", null === iX || void 0 === iX ? void 0 : iX.deliveryType), this.addIfPresent(cX, "resource_initiator_type", null === iX || void 0 === iX ? void 0 : iX.initiatorType)), this.pushMeasurement(LX, cX)
          }), {
            reportAllChanges: null === (XX = this.webVitalConfig) || void 0 === XX ? void 0 : XX.reportAllChanges
          })
        }
        measureTTFB() {
          var XX;
          ! function(XX) {
            ! function(XX) {
              let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const CX = af(RX);
              let fX = Cf("TTFB"),
                aX = sC(XX, fX, Vf, RX.reportAllChanges);
              Mf((() => {
                const nX = vC();
                if (nX) {
                  const AX = nX.responseStart;
                  fX.value = Math.max(AX - gC(), 0), fX.entries = [nX], aX(!0), HC((() => {
                    fX = Cf("TTFB", 0, "back-forward-cache", fX.navigationId, fX.navigationInteractionId, fX.navigationURL, wC()), aX = sC(XX, fX, Vf, RX.reportAllChanges), aX(!0)
                  })), CX && ff(["soft-navigation"], (CX => {
                    CX.forEach((CX => {
                      CX.navigationId && (fX = Cf("TTFB", 0, "soft-navigation", CX.navigationId, CX.interactionId, CX.name, CX.startTime), fX.entries = [CX], aX = sC(XX, fX, Vf, RX.reportAllChanges), aX(!0))
                    }))
                  }), RX)
                }
              }))
            }((RX => {
              XX((XX => {
                const RX = XX.entries[0];
                let CX = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: RX
                };
                if (XX.entries.length && RX instanceof PerformanceNavigationTiming) {
                  const fX = RX.activationStart || 0,
                    aX = Math.max((RX.workerStart || RX.fetchStart || 0) - fX, 0),
                    nX = Math.max(RX.domainLookupStart - fX, 0),
                    AX = Math.max(RX.connectStart - fX, 0),
                    oX = Math.max(RX.connectEnd - fX, 0);
                  CX = {
                    waitingDuration: aX,
                    cacheDuration: nX - aX,
                    dnsDuration: AX - nX,
                    connectionDuration: oX - AX,
                    requestDuration: XX.value - oX,
                    navigationEntry: RX
                  }
                }
                return Object.assign(XX, {
                  attribution: CX
                })
              })(RX))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((XX => {
            const {
              dnsDuration: RX,
              connectionDuration: CX,
              requestDuration: fX,
              waitingDuration: aX,
              cacheDuration: nX
            } = XX.attribution, AX = this.buildInitialValues(XX);
            this.addIfPresent(AX, "dns_duration", RX), this.addIfPresent(AX, "connection_duration", CX), this.addIfPresent(AX, "request_duration", fX), this.addIfPresent(AX, "waiting_duration", aX), this.addIfPresent(AX, "cache_duration", nX);
            const oX = this.buildInitialContext(XX);
            this.pushMeasurement(AX, oX)
          }), {
            reportAllChanges: null === (XX = this.webVitalConfig) || void 0 === XX ? void 0 : XX.reportAllChanges
          })
        }
        buildInitialValues(XX) {
          return {
            [XX.name.toLowerCase()]: XX.value,
            delta: XX.delta
          }
        }
        buildInitialContext(XX) {
          var RX;
          const CX = null !== (RX = XR("com.grafana.faro.lastNavigationId", EX)) && void 0 !== RX ? RX : yC;
          return {
            id: XX.id,
            rating: XX.rating,
            navigation_type: XX.navigationType,
            navigation_entry_id: CX
          }
        }
        pushMeasurement(XX, RX) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: XX
          }, {
            context: RX
          })
        }
        addIfPresent(XX, RX, CX) {
          CX && (XX[RX] = CX)
        }
        addNumberIfDefined(XX, RX, CX) {
          void 0 !== CX && (XX[RX] = CX)
        }
      },
      yf = class extends RC {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = CC
        }
        initialize() {
          this.logDebug("Initializing"), new xf(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const kf = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function mf() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const RX of XX)
        if ("traceparent" === RX.name) {
          if (!kf.test(RX.description)) continue;
          const [, XX, CX] = RX.description.split("-");
          if (null != XX && null != CX) return {
            traceId: XX,
            spanId: CX
          };
          break
        }
    }

    function vf(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: CX,
        monoNow: fX
      } = RX;
      return Math.min(CX, CX - (fX - XX))
    }

    function Kf(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [CX, fX] of Object.entries(RX)) {
        const RX = XX[CX];
        return null != RX && (VX(fX) ? fX.includes(RX) : RX === fX)
      }
      return !0
    }

    function qf(XX) {
      const {
        connectEnd: RX,
        connectStart: CX,
        decodedBodySize: fX,
        domainLookupEnd: aX,
        domainLookupStart: nX,
        duration: AX,
        encodedBodySize: oX,
        fetchStart: iX,
        initiatorType: LX,
        name: cX,
        nextHopProtocol: dX,
        redirectEnd: hX,
        redirectStart: PX,
        renderBlockingStatus: GX,
        requestStart: NX,
        responseEnd: eX,
        responseStart: bX,
        responseStatus: QX,
        secureConnectionStart: TX,
        transferSize: uX,
        workerStart: jX
      } = XX;
      return {
        name: cX,
        httpHost: Yf(cX),
        duration: Df(AX),
        tcpHandshakeTime: Df(RX - CX),
        dnsLookupTime: Df(aX - nX),
        tlsNegotiationTime: Df(RX - TX),
        responseStatus: Df(QX),
        redirectTime: Df(hX - PX),
        requestTime: Df(bX - NX),
        responseTime: Df(eX - bX),
        fetchTime: Df(eX - iX),
        serviceWorkerTime: Df(jX > 0 ? iX - jX : 0),
        decodedBodySize: Df(fX),
        encodedBodySize: Df(oX),
        cacheHitStatus: function() {
          let XX = "fullLoad";
          0 === uX ? fX > 0 && (XX = "cache") : null != QX ? 304 === QX && (XX = "conditionalFetch") : oX > 0 && uX < oX && (XX = "conditionalFetch");
          return XX
        }(),
        renderBlockingStatus: Df(GX),
        protocol: dX,
        initiatorType: LX,
        visibilityState: document.visibilityState,
        ttfb: Df(bX - NX),
        transferSize: Df(uX)
      }
    }

    function lf(XX) {
      const {
        activationStart: RX,
        domComplete: CX,
        domContentLoadedEventEnd: fX,
        domContentLoadedEventStart: aX,
        domInteractive: nX,
        fetchStart: AX,
        loadEventEnd: oX,
        loadEventStart: iX,
        responseStart: LX,
        type: cX
      } = XX, dX = function() {
        var XX;
        return null != (null === (XX = performance.timing) || void 0 === XX ? void 0 : XX.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return cR(cR({}, qf(XX)), {}, {
        pageLoadTime: Df(CX - AX),
        documentParsingTime: Df(dX ? nX - dX : null),
        domProcessingTime: Df(CX - nX),
        domContentLoadHandlerTime: Df(fX - aX),
        onLoadTime: Df(oX - iX),
        ttfb: Df(Math.max(LX - (null !== RX && void 0 !== RX ? RX : 0), 0)),
        type: cX
      })
    }

    function Yf(XX) {
      try {
        return new URL(XX).host || yC
      } catch (RX) {
        return yC
      }
    }

    function Df(XX) {
      return null == XX ? yC : "number" === typeof XX ? Math.round(XX > 0 ? XX : 0).toString() : XX.toString()
    }
    const If = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function wf(XX, RX, CX, fX, aX, nX, AX) {
      try {
        var oX = XX[nX](AX),
          iX = oX.value
      } catch (XX) {
        return void CX(XX)
      }
      oX.done ? RX(iX) : Promise.resolve(iX).then(fX, aX)
    }

    function Hf(XX) {
      return function() {
        var RX = this,
          CX = arguments;
        return new Promise((function(fX, aX) {
          var nX = XX.apply(RX, CX);

          function AX(XX) {
            wf(nX, fX, aX, AX, oX, "next", XX)
          }

          function oX(XX) {
            wf(nX, fX, aX, AX, oX, "throw", XX)
          }
          AX(void 0)
        }))
      }
    }
    const sf = new QC;
    var Of = class extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = CC
      }
      initialize() {
        var XX = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let RX = !1;
        const CX = () => {
          ! function(XX) {
            if ("complete" === document.readyState) XX();
            else {
              const RX = () => {
                "complete" === document.readyState && (XX(), document.removeEventListener("readystatechange", RX))
              };
              document.addEventListener("readystatechange", RX)
            }
          }(Hf((function*() {
            if (RX) return;
            const CX = XX.api.pushEvent,
              {
                faroNavigationId: fX
              } = yield function(XX) {
                let RX;
                const CX = new Promise((XX => {
                  RX = XX
                }));
                return new PerformanceObserver((CX => {
                  var fX;
                  const [aX] = CX.getEntries();
                  if (null == aX || OX(aX.name)) return;
                  const nX = aX.toJSON();
                  let AX = mf(null === nX || void 0 === nX ? void 0 : nX.serverTiming);
                  const oX = null !== (fX = XR("com.grafana.faro.lastNavigationId", EX)) && void 0 !== fX ? fX : yC,
                    iX = cR(cR({}, lf(nX)), {}, {
                      faroNavigationId: bR(),
                      faroPreviousNavigationId: oX
                    });
                  RR("com.grafana.faro.lastNavigationId", iX.faroNavigationId, EX), XX("faro.performance.navigation", iX, void 0, {
                    spanContext: AX,
                    timestampOverwriteMs: vf(nX.startTime)
                  }), RX(iX)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), CX
              }(CX);
            RX || null == fX || function(XX, RX, CX, fX) {
              const aX = fX.trackResources;
              new PerformanceObserver((fX => {
                const nX = fX.getEntries(),
                  AX = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const oX of nX) {
                  if (OX(oX.name)) continue;
                  null === CX || void 0 === CX || CX.notify({
                    type: "resource"
                  });
                  const fX = oX.toJSON();
                  let nX = mf(null === fX || void 0 === fX ? void 0 : fX.serverTiming);
                  (null == aX && Kf(fX, If) || aX) && RX("faro.performance.resource", cR(cR({}, qf(fX)), {}, {
                    faroNavigationId: XX,
                    faroResourceId: bR()
                  }), void 0, {
                    spanContext: nX,
                    timestampOverwriteMs: vf(fX.startTime, AX)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(fX, CX, sf, XX.config)
          })))
        };
        this.cancelInitialization = () => {
          RX = !0, document.removeEventListener("prerenderingchange", CX)
        }, document.prerendering ? document.addEventListener("prerenderingchange", CX, {
          once: !0
        }) : CX()
      }
      destroy() {
        var XX;
        null === (XX = this.cancelInitialization) || void 0 === XX || XX.call(this), this.cancelInitialization = void 0
      }
    };
    const gf = "data-faro-user-action-name",
      Ef = gf.replace(/-name$/, "-timeout"),
      tf = 1e3;

    function rf(XX) {
      return `data-${(XX.startsWith("data-")?XX.slice(5):XX).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Xa(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DR;
      if (void 0 === XX) return RX;
      let fX = NaN;
      try {
        fX = "string" === typeof XX && "" === XX.trim() ? NaN : Number(XX)
      } catch (aX) {}
      return !Number.isFinite(fX) || fX <= 0 ? (CX(`initialActivityTimeout must be a finite number greater than zero; using ${RX} ms`), RX) : fX > 1e3 ? (CX(`initialActivityTimeout cannot exceed ${tf} ms; clamping to the maximum`), tf) : fX
    }

    function Ra(XX, RX, CX) {
      return void 0 !== XX && window.clearTimeout(XX), window.setTimeout((() => {
        RX()
      }), CX)
    }

    function Ca(XX) {
      return XX.type === bC
    }
    let fa, aa;

    function na() {
      return fa || (fa = new QC), aa || (aa = new MutationObserver(((XX, RX) => {
        fa.notify({
          type: "dom-mutation"
        })
      })), aa.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), fa
    }
    const Aa = "fetch",
      oa = "xhr";
    let ia, La, ca, da, ha = !1;

    function Pa() {
      if (ia) return ia;

      function XX(XX) {
        ia.notify({
          type: eC,
          request: XX
        })
      }

      function RX(XX) {
        ia.notify({
          type: bC,
          request: XX
        })
      }
      return ia = new QC, ha || (! function(XX) {
        let {
          onRequestEnd: RX,
          onRequestStart: CX
        } = XX;
        ca || (ca = window.fetch);
        window.fetch = function() {
          var XX, fX;
          const aX = null !== (XX = gX(arguments[0])) && void 0 !== XX ? XX : "",
            nX = OX(aX),
            AX = (null !== (fX = arguments[1]) && void 0 !== fX ? fX : {}).method,
            oX = bR();
          return nX || CX({
            url: aX,
            method: AX,
            requestId: oX,
            apiType: Aa
          }), ca.apply(this, arguments).then((XX => (nX || RX({
            url: aX,
            method: AX,
            requestId: oX,
            apiType: Aa
          }), XX))).catch((XX => {
            throw nX || RX({
              url: aX,
              method: AX,
              requestId: oX,
              apiType: Aa
            }), XX
          }))
        }
      }({
        onRequestStart: XX,
        onRequestEnd: RX
      }), function(XX) {
        let {
          onRequestStart: RX,
          onRequestEnd: CX
        } = XX;
        La || (La = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const XX = arguments[1],
            fX = OX(XX),
            aX = arguments[0],
            nX = bR();
          this.addEventListener("loadstart", (function() {
            fX || RX({
              url: XX,
              method: aX,
              requestId: nX,
              apiType: oa
            })
          })), this.addEventListener("load", (function() {
            fX || CX({
              url: XX,
              method: aX,
              requestId: nX,
              apiType: oa
            })
          })), this.addEventListener("error", (function() {
            fX || CX({
              url: XX,
              method: aX,
              requestId: nX,
              apiType: oa
            })
          })), this.addEventListener("abort", (function() {
            fX || CX({
              url: XX,
              method: aX,
              requestId: nX,
              apiType: oa
            })
          })), La.apply(this, arguments)
        }
      }({
        onRequestStart: XX,
        onRequestEnd: RX
      }), ha = !0), ia
    }
    let Ga, Na = !1;
    let ea = function(XX) {
      return XX[XX.Started = 0] = "Started", XX[XX.Halted = 1] = "Halted", XX[XX.Cancelled = 2] = "Cancelled", XX[XX.Ended = 3] = "Ended", XX
    }({});
    var ba = class {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = XX, this.logDebug = RX, this.initialActivityTimeout = CX, this.http = Pa(), this.dom = na(), this.perf = (da || (da = new QC), Na || (Ga = sf.subscribe((XX => {
          "resource" === XX.type && da.notify({
            type: "resource-entry"
          })
        })), Na = !0), da), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new QC).merge(this.http, this.dom, this.perf).takeWhile((() => [ea.Started, ea.Halted].includes(this.userAction.getState()))).filter((XX => !!(this.userAction.getState() !== ea.Halted || Ca(XX) && this.runningRequests.has(XX.request.requestId)))).subscribe((XX => {
          (function(XX) {
            return XX.type === eC
          })(XX) && this.runningRequests.set(XX.request.requestId, XX.request), Ca(XX) && this.runningRequests.delete(XX.request.requestId), Ca(XX) ? this.userAction.getState() === ea.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((XX => [ea.Ended, ea.Cancelled].includes(XX))).first().subscribe((() => this.cleanup())), this.startupTid = Ra(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ea.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ea.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ra(this.haltTid, (() => {
          this.userAction.getState() === ea.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var XX, RX;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (XX = this.allMonitorsSub) || void 0 === XX || XX.unsubscribe(), null === (RX = this.stateSub) || void 0 === RX || RX.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(XX) {
        void 0 !== XX && window.clearTimeout(XX)
      }
    };

    function Qa(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DR;
      var CX;
      const {
        api: fX,
        config: aX,
        internalLogger: nX
      } = XX, AX = Xa(null === (CX = aX.userActionsInstrumentation) || void 0 === CX ? void 0 : CX.initialActivityTimeout, 100, RX);
      return {
        processUserEvent: function(XX) {
          var RX, CX;
          const nX = null !== (RX = null === (CX = aX.userActionsInstrumentation) || void 0 === CX ? void 0 : CX.dataAttributeName) && void 0 !== RX ? RX : gf,
            AX = XX.target;
          if (!(AX instanceof Element)) return;
          const oX = function(XX, RX) {
              let CX = XX;
              for (; CX;) {
                if (CX.hasAttribute(RX)) return CX;
                CX = CX.parentElement
              }
              return null
            }(AX, rf(nX)),
            iX = function(XX, RX) {
              if (!XX) return;
              const CX = function(XX) {
                  return rf(XX).slice(5).replace(/-(.)/g, ((XX, RX) => RX.toUpperCase()))
                }(RX),
                fX = XX.dataset;
              for (const aX in fX)
                if (aX === CX) return fX[aX]
            }(oX, nX);
          if (!oX || !iX) return;
          const LX = function(XX, RX) {
            const CX = XX.getAttribute(function(XX) {
              const RX = rf(XX);
              return RX.endsWith("-name") ? `${RX.slice(0,-5)}-timeout` : `${RX}-timeout`
            }(RX));
            return null === CX ? void 0 : Number(CX)
          }(oX, nX);
          fX.startUserAction(iX, {}, {
            triggerName: XX.type,
            initialActivityTimeout: LX
          })
        },
        processUserActionStarted: function(XX, CX) {
          const fX = XX,
            aX = Xa(CX, AX, RX);
          new ba(fX, nX.debug, aX).attach()
        }
      }
    }
    const Ta = "user_action_start",
      ua = {
        Normal: "normal",
        Critical: "critical"
      };
    var ja = class {
        constructor() {
          this.buffer = []
        }
        addItem(XX) {
          this.buffer.push(XX)
        }
        flushBuffer(XX) {
          if (BX(XX))
            for (const RX of this.buffer) XX(RX);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Sa = class extends QC {
        constructor(XX) {
          let {
            name: RX,
            parentId: CX,
            trigger: fX,
            transports: aX,
            attributes: nX,
            trackUserActionsExcludeItem: AX,
            importance: oX = ua.Normal,
            pushEvent: iX
          } = XX;
          super(), this.name = RX, this.attributes = nX, this.id = bR(), this.trigger = fX, this.parentId = null !== CX && void 0 !== CX ? CX : this.id, this.trackUserActionsExcludeItem = AX, this.importance = oX, this._pushEvent = iX, this._itemBuffer = new ja, this._transports = aX, this._state = 0, this._start()
        }
        addItem(XX) {
          return 0 === this._state && (this._itemBuffer.addItem(XX), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = hR(), this._startTimeMono = PR())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((XX => {
            this._transports.execute(XX)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const XX = hR(),
            RX = PR() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((XX => {
            if (function(XX, RX) {
                return (null === RX || void 0 === RX ? void 0 : RX(XX)) || "measurement" === XX.type && "web-vitals" === XX.payload.type
              }(XX, this.trackUserActionsExcludeItem)) return void this._transports.execute(XX);
            const RX = tR(tR({}, XX), {}, {
              payload: tR(tR({}, XX.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(RX)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", tR({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: XX.toString(),
            userActionDuration: RX.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, kR(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: XX => (XX.action = {
              id: this.id,
              name: this.name
            }, XX)
          })
        }
        getState() {
          return this._state
        }
      };
    const za = new QC;

    function Wa(XX, RX) {
      return !!XX && (0 === (null === XX || void 0 === XX ? void 0 : XX.getState()) && (XX.addItem(RX), !0))
    }
    var Za = class extends RC {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = CC
        }
        initialize() {
          const {
            processUserEvent: XX,
            processUserActionStarted: RX
          } = Qa(NX, (XX => this.logWarn(XX)));
          this._processUserEvent = XX, this._processKeydown = RX => {
            [" ", "Enter"].includes(RX.key) && XX(RX)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = za.subscribe((XX => {
            let {
              type: CX,
              userAction: fX,
              initialActivityTimeout: aX
            } = XX;
            "user_action_start" === CX && RX(fX, aX)
          }))
        }
        destroy() {
          var XX;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (XX = this._userActionSub) || void 0 === XX || XX.unsubscribe()
        }
      },
      Ja = class extends RC {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = CC, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(XX) {
          const RX = {
            blockedURI: XX.blockedURI,
            columnNumber: XX.columnNumber,
            disposition: XX.disposition,
            documentURI: XX.documentURI,
            effectiveDirective: XX.effectiveDirective,
            lineNumber: XX.lineNumber,
            originalPolicy: XX.originalPolicy,
            referrer: XX.referrer,
            sample: XX.sample,
            sourceFile: XX.sourceFile,
            statusCode: XX.statusCode,
            violatedDirective: XX.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", kR(RX))
        }
      };
    var pa = class extends QC {
      constructor(XX, RX) {
        var CX, fX, aX, nX;
        super(), this._tracking = !1, this.eventsObservable = XX, this._options = {
          inactivityMs: null !== (CX = null === RX || void 0 === RX ? void 0 : RX.inactivityMs) && void 0 !== CX ? CX : 100,
          drainTimeoutMs: null !== (fX = null === RX || void 0 === RX ? void 0 : RX.drainTimeoutMs) && void 0 !== fX ? fX : 1e4,
          isOperationStart: null !== (aX = null === RX || void 0 === RX ? void 0 : RX.isOperationStart) && void 0 !== aX ? aX : () => {},
          isOperationEnd: null !== (nX = null === RX || void 0 === RX ? void 0 : RX.isOperationEnd) && void 0 !== nX ? nX : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((XX => {
          var RX;
          this._lastEventTime = PR(), null === (RX = this._currentEvents) || void 0 === RX || RX.push(XX);
          const CX = this._options.isOperationStart(XX);
          var fX;
          CX && (null === (fX = this._activeOperations) || void 0 === fX || fX.set(CX, !0));
          const aX = this._options.isOperationEnd(XX);
          var nX;
          aX && (null === (nX = this._activeOperations) || void 0 === nX || nX.delete(aX));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = PR(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let XX;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), XX = this.hasActiveOperations() ? PR() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: XX
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ba(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ba(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(XX) {
        XX && clearTimeout(XX)
      }
    };

    function Ba(XX, RX, CX) {
      return XX && clearTimeout(XX), XX = setTimeout((() => {
        RX()
      }), CX)
    }
    let Va;
    const Ma = new Set,
      Ua = new Map;
    let Fa, xa, ya, ka, ma, va, Ka, qa, la = !1;
    var Ya = class extends RC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = CC
      }
      initialize() {
        const XX = Pa(),
          RX = na(),
          CX = function() {
            function XX(XX, RX) {
              const CX = null !== RX && void 0 !== RX ? RX : location.href;
              CX !== xa && (Fa.notify({
                type: "url-change",
                from: xa,
                to: CX,
                trigger: XX
              }), xa = CX)
            }
            if (Fa || (Fa = new QC, xa = location.href), !la)
              if ("navigation" in window && "NavigateEvent" in window) {
                Ka = RX => {
                  try {
                    const CX = null === RX || void 0 === RX ? void 0 : RX.destination;
                    (null === CX || void 0 === CX ? void 0 : CX.sameDocument) && "string" === typeof CX.url && XX("navigate", CX.url)
                  } catch (CX) {}
                }, window.navigation.addEventListener("navigate", Ka);
                const RX = window.NavigateEvent;
                RX && RX.prototype && "function" === typeof RX.prototype.intercept && (qa || (qa = RX.prototype.intercept), RX.prototype.intercept = function(RX) {
                  try {
                    const RX = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      CX = null === this || void 0 === this ? void 0 : this.destination;
                    RX && CX && !1 === CX.sameDocument && "string" === typeof CX.url && XX("navigate-intercept", CX.url)
                  } catch (CX) {}
                  return qa.call(this, RX)
                }), la = !0
              } else ya || (ya = window.history.pushState), window.history.pushState = function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                const aX = ya.apply(window.history, CX);
                return XX("pushState"), aX
              }, ka || (ka = window.history.replaceState), window.history.replaceState = function() {
                for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
                const aX = ka.apply(window.history, CX);
                return XX("replaceState"), aX
              }, ma = () => XX("popstate"), va = () => XX("hashchange"), window.addEventListener("popstate", ma), window.addEventListener("hashchange", va), la = !0;
            return Fa
          }(),
          fX = (aX = ["pointerdown", "keydown"], Va || (Va = new QC), aX.forEach((XX => {
            if (!Ma.has(XX)) {
              const RX = () => {
                Va.notify({
                  type: "interaction",
                  name: XX
                })
              };
              window.addEventListener(XX, RX), Ma.add(XX), Ua.set(XX, RX)
            }
          })), Va);
        var aX;
        const nX = new pa((new QC).merge(XX, RX, CX), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: XX => function(XX) {
            return XX.type === eC
          }(XX) ? XX.request.requestId : void 0,
          isOperationEnd: XX => function(XX) {
            return XX.type === bC
          }(XX) ? XX.request.requestId : void 0
        });
        nX.filter((XX => "tracking-ended" === XX.message)).subscribe((XX => {
          var RX, CX;
          if ((null === (RX = XX.events) || void 0 === RX ? void 0 : RX.some((XX => "url-change" === XX.type))) && (null === (CX = XX.events) || void 0 === CX ? void 0 : CX.some((XX => "dom-mutation" === XX.type)))) {
            var fX;
            const RX = null === (fX = XX.events) || void 0 === fX ? void 0 : fX.find((XX => "url-change" === XX.type));
            NX.api.pushEvent("faro.navigation", {
              fromUrl: null === RX || void 0 === RX ? void 0 : RX.from,
              toUrl: null === RX || void 0 === RX ? void 0 : RX.to,
              sameDocument: String(!0),
              duration: XX.duration
            })
          }
        })), fX.subscribe((() => {
          nX.startTracking()
        }))
      }
    };

    function Da() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const RX = [new Za, new xC, new yf, new fC, new kC, new Ya];
      return !1 !== XX.enablePerformanceInstrumentation && RX.unshift(new Of), !1 !== XX.enableContentSecurityPolicyInstrumentation && RX.push(new Ja), !1 !== XX.captureConsole && RX.push(new UC), RX
    }
    var Ia = CX(7666);
    let wa, Ha;

    function sa() {
      const XX = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return wa === XX && Ha || (Ha = new Ia.UAParser(XX).getResult(), wa = XX), Ha
    }
    const Oa = () => {
        const {
          browser: XX,
          os: RX,
          ua: CX
        } = sa(), {
          name: fX,
          version: aX
        } = XX, {
          name: nX,
          version: AX
        } = RX, oX = navigator.language, iX = CX.includes("Mobi"), LX = function() {
          if (!fX || !aX) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== fX && void 0 !== fX ? fX : yC,
            version: null !== aX && void 0 !== aX ? aX : yC,
            os: `${null!==nX&&void 0!==nX?nX:yC} ${null!==AX&&void 0!==AX?AX:yC}`,
            userAgent: null !== CX && void 0 !== CX ? CX : yC,
            language: null !== oX && void 0 !== oX ? oX : yC,
            mobile: iX,
            brands: null !== LX && void 0 !== LX ? LX : yC,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ga = () => {
        const {
          name: XX,
          version: RX
        } = sa().os;
        if (!XX && !RX) return {};
        const CX = {};
        return XX && (CX.name = XX), RX && (CX.version = RX), {
          os: CX
        }
      };

    function Ea(XX) {
      var RX, CX, fX;
      return {
        id: null !== (RX = null === (CX = NX.config) || void 0 === CX || null === (CX = CX.sessionTracking) || void 0 === CX || null === (fX = CX.generateSessionId) || void 0 === fX ? void 0 : fX.call(CX)) && void 0 !== RX ? RX : bR(),
        attributes: XX
      }
    }
    const ta = () => ({
      sdk: {
        name: "faro-web",
        version: CC
      }
    });
    var ra = class extends XC {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Xn = function(XX) {
      return XX.EXCEPTION = "exception", XX.LOG = "log", XX.MEASUREMENT = "measurement", XX.TRACE = "trace", XX.EVENT = "event", XX
    }({});
    const Rn = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Cn(XX, RX) {
      var CX, fX;
      if (void 0 === RX) return XX;
      if (void 0 === XX) return {
        resourceSpans: RX
      };
      const aX = null === (CX = XX.resourceSpans) || void 0 === CX ? void 0 : CX[0];
      if (void 0 === aX) return XX;
      const nX = (null === aX || void 0 === aX ? void 0 : aX.scopeSpans) || [],
        AX = (null === RX || void 0 === RX || null === (fX = RX[0]) || void 0 === fX ? void 0 : fX.scopeSpans) || [];
      return tR(tR({}, XX), {}, {
        resourceSpans: [tR(tR({}, aX), {}, {
          scopeSpans: [...nX, ...AX]
        })]
      })
    }

    function fn(XX) {
      let RX = {
        meta: {}
      };
      return void 0 !== XX[0] && (RX.meta = XX[0].meta), XX.forEach((XX => {
        switch (XX.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const CX = Rn[XX.type],
              fX = RX[CX];
            RX = tR(tR({}, RX), {}, {
              [CX]: void 0 === fX ? [XX.payload] : [...fX, XX.payload]
            });
            break
          }
          case "trace":
            RX = tR(tR({}, RX), {}, {
              traces: Cn(RX.traces, XX.payload.resourceSpans)
            })
        }
      })), RX
    }
    var an = class extends ra {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = XX, this.name = "@grafana/faro-web-sdk:transport-console", this.version = CC
      }
      send(XX) {
        var RX;
        return this.unpatchedConsole[null !== (RX = this.options.level) && void 0 !== RX ? RX : TC.DEBUG]("New event", fn([XX]))
      }
    };
    const nn = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      An = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Ln = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      cn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      dn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      hn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Pn(XX) {
      let {
        weekday: RX,
        day: CX,
        month: fX,
        year: aX,
        hour: nX,
        minute: AX,
        second: oX
      } = XX;
      if (aX < 1900 || CX < 1 || nX > 23 || AX > 59 || oX > 60) return;
      const iX = 60 === oX,
        LX = new Date(0);
      return LX.setUTCFullYear(aX, fX, CX), LX.setUTCHours(nX, AX, iX ? 59 : oX, 0), LX.getUTCDay() === RX && LX.getUTCDate() === CX && LX.getUTCMonth() === fX && LX.getUTCFullYear() === aX && LX.getUTCHours() === nX && LX.getUTCMinutes() === AX && LX.getUTCSeconds() === (iX ? 59 : oX) ? LX.getTime() + (iX ? 1e3 : 0) : void 0
    }
    var Gn = class {
      constructor(XX) {
        this.options = XX, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var XX = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const RX = this.sequence++;
        let CX = !1;
        return {
          deliver: function() {
            var CX = Hf((function*(CX) {
              const fX = XX.options.getNow();
              let aX, nX = 0;
              for (;;) {
                var AX, oX, iX;
                const LX = XX.options.retry.maxAttempts - nX,
                  cX = yield XX.runAttempt((() => CX(LX, XX.unloading)), nX > 0);
                if (nX += cX.attemptsMade, "success" === cX.kind) return {
                  kind: "success",
                  attempts: nX,
                  elapsedTimeMs: XX.options.getNow() - fX
                };
                if (aX = cX.failure, "terminal" === cX.kind || XX.unloading) return {
                  kind: "terminal",
                  attempts: nX,
                  elapsedTimeMs: XX.options.getNow() - fX,
                  failure: aX
                };
                if (nX >= XX.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: nX,
                  elapsedTimeMs: XX.options.getNow() - fX,
                  failure: aX,
                  reason: "retries-exhausted"
                };
                if (null != cX.retryAfterMs && cX.retryAfterMs > XX.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: nX,
                  elapsedTimeMs: XX.options.getNow() - fX,
                  failure: aX,
                  reason: "retry-after-too-long"
                };
                const dX = Math.min(null !== (AX = cX.retryAfterMs) && void 0 !== AX ? AX : XX.options.retry.initialBackoffMs * Math.pow(XX.options.retry.backoffMultiplier, nX - 1), XX.options.retry.maxBackoffMs);
                if (null === (oX = (iX = XX.options).onRetry) || void 0 === oX || oX.call(iX, dX, nX + 1), yield XX.waitForTurn(RX, dX)) {
                  const RX = XX.options.retry.maxAttempts - nX,
                    aX = yield XX.runAttempt((() => CX(RX, !0)));
                  return nX += aX.attemptsMade, {
                    kind: "success" === aX.kind ? "success" : "terminal",
                    attempts: nX,
                    elapsedTimeMs: XX.options.getNow() - fX,
                    failure: "success" === aX.kind ? void 0 : aX.failure
                  }
                }
              }
            }));
            return function(XX) {
              return CX.apply(this, arguments)
            }
          }(),
          release: () => {
            CX || (CX = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const XX = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const RX of XX) RX.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((CX, fX) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const RX = () => {
                this.inProgress--, this.runNextAttempt()
              };
              XX().then((XX => {
                RX(), CX(XX)
              }), (XX => {
                RX(), fX(XX)
              }))
            },
            isRedelivery: RX
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const XX = this.options.getNow(),
            RX = this.attemptQueue.findIndex((RX => {
              let {
                isRedelivery: CX
              } = RX;
              return this.unloading || !CX || XX >= this.nextSendAt
            }));
          if (RX < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - XX)));
          const [CX] = this.attemptQueue.splice(RX, 1);
          CX.isRedelivery && !this.unloading && (this.nextSendAt = XX + 1), CX.run()
        }
      }
      waitForTurn(XX, RX) {
        const CX = Math.min(RX * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((RX => {
          this.waiting.push({
            sequence: XX,
            readyAt: this.options.getNow() + CX,
            resolve: RX
          }), this.waiting.sort(((XX, RX) => XX.readyAt === RX.readyAt ? XX.sequence - RX.sequence : XX.readyAt - RX.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const XX = this.waiting[0],
          RX = XX.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const RX = this.waiting.indexOf(XX);
          RX >= 0 && this.waiting.splice(RX, 1), XX.resolve(!1), this.scheduleNext()
        }), Math.max(0, RX - this.options.getNow()))
      }
    };

    function Nn(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if ({}.hasOwnProperty.call(XX, fX)) {
            if (RX.includes(fX)) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.includes(CX) || {}.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function en(XX) {
      const {
        size: RX,
        concurrency: CX
      } = XX, fX = [];
      let aX = 0;
      const nX = () => {
        if (aX < CX && fX.length) {
          const {
            producer: XX,
            resolve: RX,
            reject: CX
          } = fX.shift();
          aX++, XX().then((XX => {
            aX--, nX(), RX(XX)
          }), (XX => {
            aX--, nX(), CX(XX)
          }))
        }
      };
      return {
        add: XX => {
          if (fX.length + aX >= RX) throw new Error("Task buffer full");
          return new Promise(((RX, CX) => {
            fX.push({
              producer: XX,
              resolve: RX,
              reject: CX
            }), nX()
          }))
        }
      }
    }
    const bn = ["headers"],
      Qn = ["keepalive", "signal"],
      Tn = new Set([408, 425, 429, 500, 502, 503, 504]),
      un = new Set([429, 503]);
    let jn = 0,
      Sn = 0;
    var zn = class extends Error {};
    var Wn = class extends ra {
      constructor(XX) {
        var RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX;
        super(), this.options = XX, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = CC, this.pendingCustomSends = 0, this.getNow = null !== (RX = XX.getNow) && void 0 !== RX ? RX : Date.now, this.requestTimeoutMs = null !== (CX = XX.requestTimeoutMs) && void 0 !== CX ? CX : 1e4, this.compressionEnabled = null !== (fX = XX.requestCompression) && void 0 !== fX && fX && "undefined" !== typeof CompressionStream, XX.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Gn({
          bufferSize: null !== (aX = XX.bufferSize) && void 0 !== aX ? aX : 30,
          concurrency: null !== (nX = XX.concurrency) && void 0 !== nX ? nX : 5,
          retry: {
            maxAttempts: null !== (AX = null === (oX = XX.retry) || void 0 === oX ? void 0 : oX.maxAttempts) && void 0 !== AX ? AX : 3,
            initialBackoffMs: null !== (iX = null !== (LX = null === (cX = XX.retry) || void 0 === cX ? void 0 : cX.initialBackoffMs) && void 0 !== LX ? LX : XX.defaultRateLimitBackoffMs) && void 0 !== iX ? iX : 1e3,
            maxBackoffMs: null !== (dX = null === (hX = XX.retry) || void 0 === hX ? void 0 : hX.maxBackoffMs) && void 0 !== dX ? dX : 3e4,
            backoffMultiplier: null !== (PX = null === (GX = XX.retry) || void 0 === GX ? void 0 : GX.backoffMultiplier) && void 0 !== PX ? PX : 2
          },
          getNow: this.getNow,
          getRandom: null !== (NX = XX.getRandom) && void 0 !== NX ? NX : Math.random,
          onRetry: (XX, RX) => {
            this.logDebug(`Retrying failed request after ${XX}ms. Attempt ${RX}.`)
          }
        }), this.customPromiseBuffer = en({
          size: null !== (eX = XX.bufferSize) && void 0 !== eX ? eX : 30,
          concurrency: null !== (bX = XX.concurrency) && void 0 !== bX ? bX : 5
        }), this.defaultPromiseBuffer = {
          add: XX => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(XX);
            const RX = this.deliveryQueue.reserve();
            if (!RX) throw new Error("Task buffer full");
            return this.runBufferedTask(RX, XX)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (XX => {
          XX.persisted && this.deliveryQueue.resume()
        })))
      }
      send(XX) {
        var RX = this;
        return Hf((function*() {
          const CX = RX.promiseBuffer;
          if (CX !== RX.defaultPromiseBuffer || CX.add !== RX.defaultBufferAdd) {
            RX.pendingCustomSends++;
            try {
              yield CX.add((() => RX.deliver(XX)))
            } catch (fX) {
              RX.logError("Permanent delivery failure", {
                error: fX,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              RX.pendingCustomSends--
            }
          } else yield RX.deliver(XX)
        }))()
      }
      runBufferedTask(XX, RX) {
        return Hf((function*() {
          let CX;
          try {
            return yield XX.deliver(Hf((function*() {
              return CX = yield RX(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), CX
          } finally {
            XX.release()
          }
        }))()
      }
      deliver(XX) {
        var RX = this;
        return Hf((function*() {
          const CX = RX.deliveryQueue.reserve();
          if (CX) try {
            const fX = yield RX.prepareRequest(XX), aX = yield CX.deliver(((XX, CX) => RX.performAttempt(fX, XX, CX)));
            "terminal" === aX.kind && RX.logError("retries-exhausted" === aX.reason ? "Delivery retries exhausted" : "Permanent delivery failure", cR(cR({}, aX.failure), {}, {
              reason: aX.reason,
              attempts: aX.attempts,
              elapsedTimeMs: aX.elapsedTimeMs
            }))
          } catch (fX) {
            RX.logError("Permanent delivery failure", {
              error: fX,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            CX.release()
          } else RX.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var XX;
        return [this.options.url].concat(null !== (XX = this.config.ignoreUrls) && void 0 !== XX ? XX : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(XX) {
        var RX = this;
        return Hf((function*() {
          var CX, fX;
          const aX = fn(XX),
            nX = null === (CX = aX.meta.session) || void 0 === CX ? void 0 : CX.id,
            AX = JSON.stringify(aX),
            oX = null !== (fX = RX.options.requestOptions) && void 0 !== fX ? fX : {},
            {
              headers: iX = {}
            } = oX,
            LX = Nn(oX, bn),
            {
              keepalive: cX,
              signal: dX
            } = LX,
            hX = Nn(LX, Qn),
            PX = {};
          for (const [XX, RX] of Object.entries(iX)) PX[XX] = "function" === typeof RX ? yield RX(): RX;
          let GX = AX,
            NX = function(XX) {
              return "undefined" === typeof TextEncoder ? XX.length : (new TextEncoder).encode(XX).byteLength
            }(AX);
          const eX = {};
          return RX.compressionEnabled && (GX = yield RX.compress(AX), NX = GX.size, eX["Content-Encoding"] = "gzip"), {
            bodySize: NX,
            sessionId: nX,
            requestInit: cR({
              method: "POST",
              headers: cR(cR(cR(cR(cR({
                "Content-Type": "application/json"
              }, eX), PX), RX.options.apiKey ? {
                "x-api-key": RX.options.apiKey
              } : {}), nX ? {
                "x-faro-session-id": nX
              } : {}), {}, {
                "Idempotency-Key": bR(20)
              }),
              body: GX
            }, hX)
          }
        }))()
      }
      performAttempt(XX, RX, CX) {
        var fX = this;
        return Hf((function*() {
          var aX;
          const nX = null === (aX = fX.options.requestOptions) || void 0 === aX ? void 0 : aX.signal;
          if (null === nX || void 0 === nX ? void 0 : nX.aborted) return {
            kind: "terminal",
            failure: {
              error: nX.reason
            },
            attemptsMade: 0
          };
          let AX = 0;
          try {
            var oX;
            const aX = yield fX.fetchWithKeepaliveFallback(XX.requestInit, XX.bodySize, !!CX || (null === (oX = fX.options.requestOptions) || void 0 === oX ? void 0 : oX.keepalive), RX, (() => AX++));
            if (fX.handleResponse(aX, XX.sessionId), aX.status >= 200 && aX.status < 300) return {
              kind: "success",
              attemptsMade: AX
            };
            const nX = {
              status: aX.status
            };
            return !Tn.has(aX.status) || CX ? {
              kind: "terminal",
              failure: nX,
              attemptsMade: AX
            } : {
              kind: "retry",
              failure: nX,
              attemptsMade: AX,
              retryAfterMs: un.has(aX.status) ? fX.getRetryAfterDelayMs(aX) : void 0
            }
          } catch (iX) {
            const XX = {
              error: iX
            };
            return (null === nX || void 0 === nX ? void 0 : nX.aborted) || !fX.isFetchNetworkError(iX) || CX ? {
              kind: "terminal",
              failure: XX,
              attemptsMade: AX
            } : {
              kind: "retry",
              failure: XX,
              attemptsMade: AX
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(XX, RX, CX, fX, aX) {
        var nX = this;
        return Hf((function*() {
          const AX = nX.getNow(),
            oX = nX.reserveKeepalive(RX, CX);
          try {
            return yield nX.fetchWithTimeout(cR(cR({}, XX), {}, {
              keepalive: oX.keepalive
            }), nX.requestTimeoutMs, aX)
          } catch (LX) {
            var iX;
            if (oX.keepalive && fX > 1 && nX.isFetchNetworkError(LX) && !(LX instanceof zn) && !(null === (iX = nX.options.requestOptions) || void 0 === iX || null === (iX = iX.signal) || void 0 === iX ? void 0 : iX.aborted)) {
              nX.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const RX = nX.requestTimeoutMs - (nX.getNow() - AX);
              return nX.fetchWithTimeout(cR(cR({}, XX), {}, {
                keepalive: !1
              }), RX, aX)
            }
            throw LX
          } finally {
            oX.release()
          }
        }))()
      }
      fetchWithTimeout(XX, RX, CX) {
        var fX = this;
        return Hf((function*() {
          var aX;
          const nX = null === (aX = fX.options.requestOptions) || void 0 === aX ? void 0 : aX.signal;
          if (fX.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return CX(), fetch(fX.options.url, cR(cR({}, XX), {}, {
            signal: nX
          }));
          if (RX <= 0) throw new zn("Request timed out");
          const AX = new AbortController,
            oX = () => AX.abort(null === nX || void 0 === nX ? void 0 : nX.reason);
          null === nX || void 0 === nX || nX.addEventListener("abort", oX, {
            once: !0
          });
          let iX = !1;
          const LX = setTimeout((() => {
            iX = !0, AX.abort()
          }), RX);
          try {
            return CX(), yield fetch(fX.options.url, cR(cR({}, XX), {}, {
              signal: AX.signal
            }))
          } catch (cX) {
            if (iX && !(null === nX || void 0 === nX ? void 0 : nX.aborted)) throw new zn("Request timed out");
            throw cX
          } finally {
            clearTimeout(LX), null === nX || void 0 === nX || nX.removeEventListener("abort", oX)
          }
        }))()
      }
      getRetryAfterDelayMs(XX) {
        const RX = XX.headers.get("Retry-After");
        if (!RX) return;
        if (/^\d+$/.test(RX)) {
          const XX = 1e3 * Number(RX);
          return Number.isFinite(XX) ? XX : Number.POSITIVE_INFINITY
        }
        const CX = this.getNow(),
          fX = function(XX, RX) {
            const CX = nn.exec(XX);
            if (CX) {
              const [, XX, RX, fX, aX, nX, AX, oX] = CX;
              return Pn({
                weekday: cn.indexOf(XX),
                day: Number(RX),
                month: hn.indexOf(fX),
                year: Number(aX),
                hour: Number(nX),
                minute: Number(AX),
                second: Number(oX)
              })
            }
            const fX = An.exec(XX);
            if (fX) {
              const [, XX, CX, AX, oX, iX, LX, cX] = fX, dX = new Date(RX);
              if (Number.isNaN(dX.getTime())) return;
              const hX = dX.getUTCFullYear();
              let PX = 100 * Math.floor(hX / 100) + Number(oX);
              PX < hX && (PX += 100);
              const GX = hn.indexOf(AX),
                NX = {
                  month: GX,
                  day: Number(CX),
                  hour: Number(iX),
                  minute: Number(LX),
                  second: Number(cX),
                  millisecond: 0
                },
                eX = {
                  month: dX.getUTCMonth(),
                  day: dX.getUTCDate(),
                  hour: dX.getUTCHours(),
                  minute: dX.getUTCMinutes(),
                  second: dX.getUTCSeconds(),
                  millisecond: dX.getUTCMilliseconds()
                };
              return (PX > hX + 50 || PX === hX + 50 && (nX = eX, ((aX = NX).month - nX.month || aX.day - nX.day || aX.hour - nX.hour || aX.minute - nX.minute || aX.second - nX.second || aX.millisecond - nX.millisecond) > 0)) && (PX -= 100), Pn({
                weekday: dn.indexOf(XX),
                day: Number(CX),
                month: GX,
                year: PX,
                hour: Number(iX),
                minute: Number(LX),
                second: Number(cX)
              })
            }
            var aX, nX;
            const AX = Ln.exec(XX);
            if (!AX) return;
            const [, oX, iX, LX, cX, dX, hX, PX, GX] = AX;
            return Pn({
              weekday: cn.indexOf(oX),
              day: Number(null !== LX && void 0 !== LX ? LX : cX),
              month: hn.indexOf(iX),
              year: Number(GX),
              hour: Number(dX),
              minute: Number(hX),
              second: Number(PX)
            })
          }(RX, CX);
        return null == fX ? void 0 : Math.max(0, fX - CX)
      }
      reserveKeepalive(XX, RX) {
        if (!1 === RX || XX > 6e4 || jn + XX > 6e4 || Sn >= 9) return {
          keepalive: !1,
          release: DR
        };
        jn += XX, Sn++;
        let CX = !1;
        return {
          keepalive: !0,
          release: () => {
            CX || (CX = !0, jn -= XX, Sn--)
          }
        }
      }
      handleResponse(XX, RX) {
        202 === XX.status && "invalid" === XX.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), RX), XX.text().catch(DR)
      }
      isFetchNetworkError(XX) {
        return XX instanceof TypeError || XX instanceof zn || XX instanceof DOMException && "AbortError" === XX.name
      }
      compress(XX) {
        return Hf((function*() {
          const RX = [],
            CX = new ReadableStream({
              start(RX) {
                RX.enqueue((new TextEncoder).encode(XX)), RX.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: XX,
              value: fX
            } = yield CX.read();
            if (XX) return new Blob(RX);
            RX.push(fX)
          }
        }))()
      }
      extendFaroSession(XX, RX, CX) {
        var fX, aX;
        const nX = XX.sessionTracking;
        if (!(null === nX || void 0 === nX ? void 0 : nX.enabled)) return void RX("Session expired.");
        const {
          fetchUserSession: AX,
          storeUserSession: oX
        } = YR(nX), iX = null === (fX = this.metas.value.session) || void 0 === fX ? void 0 : fX.id, LX = null === (aX = AX()) || void 0 === aX ? void 0 : aX.sessionId;
        CX && CX === iX && CX === LX ? (VR({
          fetchUserSession: AX,
          storeUserSession: oX
        })({
          forceSessionExtend: !0
        }), RX("Session expired; created new session.")) : RX("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Zn = () => {
      const XX = window.k6;
      return {
        k6: cR({
          isK6Browser: !0
        }, (null === XX || void 0 === XX ? void 0 : XX.testRunId) && {
          testRunId: null === XX || void 0 === XX ? void 0 : XX.testRunId
        })
      }
    };
    let Jn, pn;

    function Bn() {
      let {
        generatePageId: XX,
        initialPageMeta: RX
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const CX = location.href;
        return BX(XX) && Jn !== CX && (Jn = CX, pn = XX(location)), {
          page: cR(cR({
            url: CX
          }, pn ? {
            id: pn
          } : {}), RX)
        }
      }
    }

    function Vn() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rR,
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const CX = wR;
      return RX > 0 && (CX.error = RX >= 1 ? function() {
        for (var RX = arguments.length, fX = new Array(RX), aX = 0; aX < RX; aX++) fX[aX] = arguments[aX];
        XX.error(`${CX.prefix}\n`, ...fX)
      } : DR, CX.warn = RX >= 2 ? function() {
        for (var RX = arguments.length, fX = new Array(RX), aX = 0; aX < RX; aX++) fX[aX] = arguments[aX];
        XX.warn(`${CX.prefix}\n`, ...fX)
      } : DR, CX.info = RX >= 3 ? function() {
        for (var RX = arguments.length, fX = new Array(RX), aX = 0; aX < RX; aX++) fX[aX] = arguments[aX];
        XX.info(`${CX.prefix}\n`, ...fX)
      } : DR, CX.debug = RX >= 4 ? function() {
        for (var RX = arguments.length, fX = new Array(RX), aX = 0; aX < RX; aX++) fX[aX] = arguments[aX];
        XX.debug(`${CX.prefix}\n`, ...fX)
      } : DR), CX
    }
    const Mn = "faro",
      Un = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Fn = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function xn(XX) {
      var RX, CX, aX, nX, AX, oX;
      const iX = [],
        cX = Vn(XX.unpatchedConsole, XX.internalLoggerLevel);
      XX.transports ? ((XX.url || XX.apiKey) && cX.error('if "transports" is defined, "url" and "apiKey" should not be defined'), iX.push(...XX.transports)) : XX.url ? iX.push(new Wn({
        url: XX.url,
        apiKey: XX.apiKey,
        requestCompression: XX.requestCompression
      })) : cX.error('either "url" or "transports" must be defined');
      const {
        dedupe: dX = !0,
        eventDomain: hX = fX,
        globalObjectKey: PX = Mn,
        instrumentations: GX = Da(),
        internalLoggerLevel: NX = HR,
        isolate: eX = !1,
        logArgsSerializer: bX = MC,
        metas: QX = kn(XX),
        paused: TX = !1,
        preventGlobalExposure: uX = !1,
        unpatchedConsole: jX = rR,
        url: SX,
        experimental: zX
      } = XX, WX = Nn(XX, Fn), ZX = null !== (RX = null === zX || void 0 === zX ? void 0 : zX.trackNavigation) && void 0 !== RX && RX, JX = {
        dataAttributeName: rf(null !== (CX = null === (aX = XX.userActionsInstrumentation) || void 0 === aX ? void 0 : aX.dataAttributeName) && void 0 !== CX ? CX : gf),
        excludeItem: null === (nX = XX.userActionsInstrumentation) || void 0 === nX ? void 0 : nX.excludeItem,
        initialActivityTimeout: Xa(null === (AX = XX.userActionsInstrumentation) || void 0 === AX ? void 0 : AX.initialActivityTimeout, 100, (XX => cX.warn(XX)))
      };
      return cR(cR({}, WX), {}, {
        batching: cR(cR({}, Un), XX.batching),
        dedupe: dX,
        globalObjectKey: PX,
        instrumentations: yn(GX, XX),
        internalLoggerLevel: NX,
        isolate: eX,
        logArgsSerializer: bX,
        metas: QX,
        parseStacktrace: NC,
        paused: TX,
        preventGlobalExposure: uX,
        transports: iX,
        unpatchedConsole: jX,
        eventDomain: hX,
        ignoreUrls: [...null !== (oX = XX.ignoreUrls) && void 0 !== oX ? oX : [], ...SX ? [SX] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: cR(cR(cR({}, LX), XX.sessionTracking), mn({
          trackGeolocation: XX.trackGeolocation,
          sessionTracking: XX.sessionTracking
        })),
        userActionsInstrumentation: JX,
        experimental: {
          trackNavigation: ZX
        }
      })
    }

    function yn(XX, RX) {
      let {
        experimental: CX
      } = RX;
      var fX;
      const aX = null !== (fX = null === CX || void 0 === CX ? void 0 : CX.trackNavigation) && void 0 !== fX && fX;
      return XX.filter((XX => !("@grafana/faro-web-sdk:instrumentation-navigation" === XX.name && !aX)))
    }

    function kn(XX) {
      var RX, CX, fX;
      const {
        page: aX,
        generatePageId: nX
      } = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.pageTracking) && void 0 !== RX ? RX : {}, AX = [Oa, ga, Bn({
        generatePageId: nX,
        initialPageMeta: aX
      }), ...null !== (CX = XX.metas) && void 0 !== CX ? CX : [], ta];
      return pX(null === (fX = window) || void 0 === fX ? void 0 : fX.k6) ? [...AX, Zn] : AX
    }

    function mn(XX) {
      let {
        trackGeolocation: RX,
        sessionTracking: CX
      } = XX;
      var fX;
      const aX = {};
      return ZX(RX) && (aX.geoLocationTrackingEnabled = RX), HX(aX) ? {} : {
        session: cR(cR({}, null !== (fX = null === CX || void 0 === CX ? void 0 : CX.session) && void 0 !== fX ? fX : {}), {}, {
          overrides: aX
        })
      }
    }
    const vn = new WeakSet;

    function Kn(XX) {
      return vn.add(XX), XX
    }

    function qn(XX, RX) {
      if (XX.capture) return Kn(XX.capture(RX));
      const CX = Kn(XX.value);
      return null === RX || void 0 === RX || RX(), CX
    }

    function Yn(XX) {
      const RX = `__faroBundleId_${XX}`,
        CX = null === cX || void 0 === cX ? void 0 : cX[RX];
      if ("string" === typeof CX && "" !== CX) return CX;
      const fX = "undefined" !== typeof window ? window[RX] : void 0;
      return "string" === typeof fX && "" !== fX ? fX : void 0
    }

    function Dn(XX) {
      var RX, CX;
      const fX = XX.config.app.name,
        aX = fX ? function(XX) {
          return null === cX || void 0 === cX ? void 0 : cX[`__faroGitHash_${XX}`]
        }(fX) : void 0,
        nX = {
          sdk: {
            version: CC,
            name: "faro"
          },
          app: tR({
            bundleId: fX && Yn(fX)
          }, void 0 !== aX ? {
            gitHash: aX
          } : {})
        },
        AX = null === (RX = XX.config.sessionTracking) || void 0 === RX ? void 0 : RX.session;
      AX && XX.api.setSession(AX), XX.config.app && (nX.app = tR(tR({}, XX.config.app), nX.app)), XX.config.user && (nX.user = XX.config.user), XX.config.view && (nX.view = XX.config.view), XX.metas.add(nX, ...null !== (CX = XX.config.metas) && void 0 !== CX ? CX : [])
    }
    var In = class {
      constructor(XX, RX) {
        var CX, fX;
        this.signalBuffer = [], this.itemLimit = null !== (CX = null === RX || void 0 === RX ? void 0 : RX.itemLimit) && void 0 !== CX ? CX : 50, this.sendTimeout = null !== (fX = null === RX || void 0 === RX ? void 0 : RX.sendTimeout) && void 0 !== fX ? fX : 250, this.paused = (null === RX || void 0 === RX ? void 0 : RX.paused) || !1, this.sendFn = XX, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(XX) {
        this.paused || (this.signalBuffer.push(XX), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(XX) {
        const RX = new Map;
        return XX.forEach((XX => {
          const CX = JSON.stringify(XX.meta);
          let fX = RX.get(CX);
          fX = void 0 === fX ? [XX] : [...fX, XX], RX.set(CX, fX)
        })), Array.from(RX.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const XX = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(XX).forEach(this.sendFn)
        } catch (RX) {
          throw this.signalBuffer = [...XX, ...this.signalBuffer], this.trimBufferToLimit(), RX
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function wn(XX, RX, CX, fX) {
      var aX;
      RX.debug("Initializing transports");
      const nX = [];
      let AX = [];
      const oX = XX => {
        let RX = XX;
        for (const fX of AX) {
          const XX = RX.map(fX).filter(Boolean);
          if (0 === XX.length) return [];
          RX = Hn(XX, CX)
        }
        return RX
      };
      let iX;
      (null === (aX = CX.batching) || void 0 === aX ? void 0 : aX.enabled) && (iX = new In((XX => {
        const CX = oX(XX);
        if (0 !== CX.length)
          for (const fX of nX) RX.debug(`Transporting item using ${fX.name}\n`, CX), fX.isBatched() && fX.send(CX)
      }), {
        sendTimeout: CX.batching.sendTimeout,
        itemLimit: CX.batching.itemLimit,
        paused: CX.paused
      }));
      return {
        add: function() {
          RX.debug("Adding transports");
          for (var aX = arguments.length, AX = new Array(aX), oX = 0; oX < aX; oX++) AX[oX] = arguments[oX];
          AX.forEach((aX => {
            RX.debug(`Adding "${aX.name}" transport`), nX.some((XX => XX === aX)) ? RX.warn(`Transport ${aX.name} is already added`) : (aX.unpatchedConsole = XX, aX.internalLogger = RX, aX.config = CX, aX.metas = fX, nX.push(aX))
          }))
        },
        addBeforeSendHooks: function() {
          RX.debug("Adding beforeSendHooks\n", AX);
          for (var XX = arguments.length, CX = new Array(XX), fX = 0; fX < XX; fX++) CX[fX] = arguments[fX];
          CX.forEach((XX => {
            XX && AX.push(XX)
          }))
        },
        getBeforeSendHooks: () => [...AX],
        execute: XX => {
          var aX;
          if (!CX.paused && qR(fX).shouldCapture()) {
            if (dX = XX.meta, !vn.has(dX)) {
              var AX, LX, cX;
              const RX = null === (AX = fX.value.session) || void 0 === AX ? void 0 : AX.id,
                aX = qn(fX);
              if (CX.paused) return;
              const nX = tR({}, XX.meta);
              (null === (LX = nX.session) || void 0 === LX ? void 0 : LX.id) === RX && (null === (cX = aX.session) || void 0 === cX ? void 0 : cX.id) !== RX && (void 0 === aX.session ? delete nX.session : nX.session = aX.session), XX = tR(tR({}, XX), {}, {
                meta: Kn(nX)
              })
            }
            var dX;
            (null === (aX = CX.batching) || void 0 === aX ? void 0 : aX.enabled) && (null === iX || void 0 === iX || iX.addItem(XX)), (XX => {
              var fX;
              if ((null === (fX = CX.batching) || void 0 === fX ? void 0 : fX.enabled) && nX.every((XX => XX.isBatched()))) return;
              const [aX] = oX([XX]);
              if (void 0 !== aX)
                for (const oX of nX) {
                  var AX;
                  RX.debug(`Transporting item using ${oX.name}\n`, aX), oX.isBatched() ? (null === (AX = CX.batching) || void 0 === AX ? void 0 : AX.enabled) || oX.send([aX]) : oX.send(aX)
                }
            })(XX)
          }
        },
        isPaused: () => CX.paused,
        pause: () => {
          RX.debug("Pausing transports"), null === iX || void 0 === iX || iX.pause(), CX.paused = !0
        },
        remove: function() {
          RX.debug("Removing transports");
          for (var XX = arguments.length, CX = new Array(XX), fX = 0; fX < XX; fX++) CX[fX] = arguments[fX];
          CX.forEach((XX => {
            RX.debug(`Removing "${XX.name}" transport`);
            const CX = nX.indexOf(XX); - 1 !== CX ? nX.splice(CX, 1) : RX.warn(`Transport "${XX.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var XX = arguments.length, CX = new Array(XX), fX = 0; fX < XX; fX++) CX[fX] = arguments[fX];
          RX.debug("Removing beforeSendHooks"), AX = AX.filter((XX => !CX.includes(XX)))
        },
        get transports() {
          return [...nX]
        },
        unpause: () => {
          RX.debug("Unpausing transports"), null === iX || void 0 === iX || iX.start(), CX.paused = !1
        }
      }
    }

    function Hn(XX, RX) {
      if (RX.preserveOriginalError)
        for (const CX of XX) "exception" === CX.type && delete CX.payload.originalError;
      return XX
    }
    let sn = rR;

    function On(XX) {
      var RX;
      return sn = null !== (RX = XX.unpatchedConsole) && void 0 !== RX ? RX : sn, sn
    }
    let gn, En = wR;

    function tn(XX, RX) {
      return En = Vn(XX, RX.internalLoggerLevel), En
    }

    function rn(XX) {
      let {
        internalLogger: RX,
        config: CX,
        metas: fX,
        transports: aX,
        tracesApi: nX,
        userActionsApi: AX
      } = XX;
      var oX;
      RX.debug("Initializing exceptions API");
      let iX = null;
      gn = null !== (oX = CX.parseStacktrace) && void 0 !== oX ? oX : gn;
      const LX = XX => {
          RX.debug("Changing stacktrace parser"), gn = null !== XX && void 0 !== XX ? XX : gn
        },
        {
          ignoreErrors: cX = [],
          preserveOriginalError: dX
        } = CX;
      return LX(CX.parseStacktrace), {
        changeStacktraceParser: LX,
        getStacktraceParser: () => gn,
        pushError: function(XX) {
          let {
            skipDedupe: oX,
            stackFrames: LX,
            type: hX,
            context: PX,
            spanContext: GX,
            timestampOverwriteMs: NX,
            originalError: eX,
            fingerprint: bX,
            fatal: QX
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(XX, RX) {
              const {
                message: CX,
                name: fX,
                stack: aX
              } = RX;
              return nX = XX, AX = CX + " " + fX + " " + aX, nX.some((XX => SX(XX) ? AX.includes(XX) : !!AX.match(XX)));
              var nX, AX
            }(cX, null !== eX && void 0 !== eX ? eX : XX)) try {
            var TX, uX;
            if (!qR(fX).shouldCapture()) return;
            const cX = kR(tR(tR({}, function(XX) {
                let RX = XX.cause;
                mX(RX) ? RX = XX.cause.toString() : null !== RX && (pX(XX.cause) || VX(XX.cause)) ? RX = yR(XX.cause) : null != RX && (RX = XX.cause.toString());
                return null == RX ? {} : {
                  cause: RX
                }
              }(null !== eX && void 0 !== eX ? eX : XX)), null !== PX && void 0 !== PX ? PX : {})),
              SX = tR(tR(tR(tR({
                type: hX || XX.name || "Error",
                value: XX.message,
                timestamp: NX ? NR(NX) : GR(),
                trace: GX ? {
                  trace_id: GX.traceId,
                  span_id: GX.spanId
                } : nX.getTraceContext()
              }, HX(cX) ? {} : {
                context: cX
              }), dX ? {
                originalError: eX
              } : {}), bX ? {
                fingerprint: bX
              } : {}), void 0 !== QX ? {
                fatal: QX
              } : {});
            LX = null !== (TX = LX) && void 0 !== TX ? TX : XX.stack ? null === gn || void 0 === gn ? void 0 : gn(XX).frames : void 0, (null === LX || void 0 === LX ? void 0 : LX.length) && (SX.stacktrace = {
              frames: LX
            });
            const zX = {
              type: SX.type,
              value: SX.value,
              stacktrace: SX.stacktrace,
              context: SX.context,
              fingerprint: SX.fingerprint,
              fatal: null !== (uX = SX.fatal) && void 0 !== uX && uX
            };
            if (!oX && CX.dedupe && !jX(iX) && QR(zX, iX)) return void RX.debug("Skipping error push because it is the same as the last one\n", SX);
            const WX = iX,
              ZX = qn(fX);
            if (iX !== WX && !oX && CX.dedupe && QR(zX, iX)) return;
            iX = zX;
            const JX = {
              meta: ZX,
              payload: SX,
              type: "exception"
            };
            RX.debug("Pushing exception\n", JX), Wa(AX.getActiveUserAction(), JX) || aX.execute(JX)
          } catch (zX) {
            RX.error("Error pushing event", zX)
          }
        }
      }
    }

    function XA(XX, RX, CX, fX, aX) {
      RX.debug("Initializing API");
      let nX = null;
      const AX = function(XX) {
          let {
            transports: RX,
            internalLogger: CX,
            config: fX,
            pushEvent: aX
          } = XX;
          var nX;
          const AX = null === (nX = fX.userActionsInstrumentation) || void 0 === nX ? void 0 : nX.excludeItem;
          let oX;
          const iX = () => oX;
          return {
            startUserAction: (XX, fX, nX) => {
              if (void 0 === iX()) {
                const CX = new Sa({
                  name: XX,
                  transports: RX,
                  attributes: fX,
                  trigger: (null === nX || void 0 === nX ? void 0 : nX.triggerName) || "faroApiCall",
                  importance: (null === nX || void 0 === nX ? void 0 : nX.importance) || ua.Normal,
                  trackUserActionsExcludeItem: AX,
                  pushEvent: aX
                });
                return CX.filter((XX => [3, 2].includes(XX))).first().subscribe((() => {
                  oX = void 0
                })), za.notify({
                  type: Ta,
                  userAction: CX,
                  initialActivityTimeout: null === nX || void 0 === nX ? void 0 : nX.initialActivityTimeout
                }), oX = CX, oX
              }
              CX.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: iX
          }
        }({
          transports: aX,
          config: CX,
          internalLogger: RX,
          pushEvent: (XX, CX, fX, aX) => {
            nX ? nX(XX, CX, fX, aX) : RX.warn("pushEventImpl is not initialized. Event dropped:", {
              name: XX,
              attributes: CX,
              domain: fX,
              options: aX
            })
          }
        }),
        oX = function(XX, RX, CX, fX, aX) {
          let nX;
          return RX.debug("Initializing traces API"), {
            getOTEL: () => nX,
            getTraceContext: () => {
              const XX = null === nX || void 0 === nX ? void 0 : nX.trace.getSpanContext(nX.context.active());
              return XX ? {
                trace_id: XX.traceId,
                span_id: XX.spanId
              } : void 0
            },
            initOTEL: (XX, CX) => {
              RX.debug("Initializing OpenTelemetry"), nX = {
                trace: XX,
                context: CX
              }
            },
            isOTELInitialized: () => !!nX,
            pushTraces: XX => {
              try {
                if (!qR(fX).shouldCapture()) return;
                const CX = {
                  type: "trace",
                  payload: XX,
                  meta: qn(fX)
                };
                RX.debug("Pushing trace\n", CX), aX.execute(CX)
              } catch (CX) {
                RX.error("Error pushing trace\n", CX)
              }
            }
          }
        }(0, RX, 0, fX, aX),
        iX = {
          unpatchedConsole: XX,
          internalLogger: RX,
          userActionsApi: AX,
          config: CX,
          metas: fX,
          transports: aX,
          tracesApi: oX
        },
        LX = function(XX) {
          let {
            internalLogger: RX,
            config: CX,
            metas: fX,
            transports: aX,
            tracesApi: nX,
            userActionsApi: AX
          } = XX, oX = null;
          return {
            pushEvent: function(XX, iX, LX) {
              let {
                skipDedupe: cX,
                spanContext: dX,
                timestampOverwriteMs: hX,
                customPayloadTransformer: PX = XX => XX
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!qR(fX).shouldCapture()) return;
                const GX = kR(iX),
                  NX = PX({
                    name: XX,
                    domain: null !== LX && void 0 !== LX ? LX : CX.eventDomain,
                    attributes: HX(GX) ? void 0 : GX,
                    timestamp: hX ? NR(hX) : GR(),
                    trace: dX ? {
                      trace_id: dX.traceId,
                      span_id: dX.spanId
                    } : nX.getTraceContext()
                  }),
                  eX = {
                    name: NX.name,
                    attributes: NX.attributes,
                    domain: NX.domain
                  };
                if (!cX && CX.dedupe && !jX(oX) && QR(eX, oX)) return void RX.debug("Skipping event push because it is the same as the last one\n", NX);
                const bX = oX,
                  QX = qn(fX);
                if (oX !== bX && !cX && CX.dedupe && QR(eX, oX)) return;
                oX = eX;
                const TX = {
                  meta: QX,
                  payload: NX,
                  type: "event"
                };
                RX.debug("Pushing event\n", TX), Wa(AX.getActiveUserAction(), TX) || aX.execute(TX)
              } catch (GX) {
                RX.error("Error pushing event", GX)
              }
            }
          }
        }(iX);
      return nX = LX.pushEvent, tR(tR(tR(tR(tR(tR(tR({}, oX), rn(iX)), function(XX) {
        let RX, CX, fX, aX, {
          internalLogger: nX,
          metas: AX
        } = XX;
        nX.debug("Initializing meta API");
        const oX = XX => {
            CX && AX.remove(CX), CX = {
              user: XX
            }, AX.add(CX)
          },
          iX = (XX, CX) => {
            var fX;
            const aX = null === CX || void 0 === CX ? void 0 : CX.overrides,
              nX = aX ? {
                overrides: tR(tR({}, null === RX || void 0 === RX || null === (fX = RX.session) || void 0 === fX ? void 0 : fX.overrides), aX)
              } : {};
            RX && AX.remove(RX), RX = {
              session: tR(tR({}, HX(XX) ? void 0 : XX), nX)
            }, AX.add(RX)
          },
          LX = (XX, RX) => {
            qR(AX).notifySessionUpdate({
              type: "replace",
              session: XX,
              overrides: null === RX || void 0 === RX ? void 0 : RX.overrides
            }), iX(XX, RX)
          },
          cX = () => AX.value.session,
          dX = () => AX.value.page;
        return {
          setUser: oX,
          resetUser: oX,
          setSession: LX,
          resetSession: LX,
          getSession: cX,
          setView: (XX, RX) => {
            var CX;
            if ((null === RX || void 0 === RX ? void 0 : RX.overrides) && (qR(AX).notifySessionUpdate({
                type: "overrides",
                overrides: RX.overrides
              }), iX(cX(), {
                overrides: RX.overrides
              })), (null === fX || void 0 === fX || null === (CX = fX.view) || void 0 === CX ? void 0 : CX.name) === (null === XX || void 0 === XX ? void 0 : XX.name)) return;
            const aX = fX;
            fX = {
              view: XX
            }, AX.add(fX), aX && AX.remove(aX)
          },
          getView: () => AX.value.view,
          setPage: XX => {
            var RX;
            const CX = SX(XX) ? tR(tR({}, null !== (RX = null === aX || void 0 === aX ? void 0 : aX.page) && void 0 !== RX ? RX : dX()), {}, {
              id: XX
            }) : XX;
            aX && AX.remove(aX), aX = {
              page: CX
            }, AX.add(aX)
          },
          getPage: dX
        }
      }(iX)), function(XX) {
        let {
          internalLogger: RX,
          config: CX,
          metas: fX,
          transports: aX,
          tracesApi: nX,
          userActionsApi: AX
        } = XX;
        var oX;
        RX.debug("Initializing logs API");
        let iX = null;
        const LX = null !== (oX = CX.logArgsSerializer) && void 0 !== oX ? oX : MC;
        return {
          pushLog: function(XX) {
            let {
              context: oX,
              level: cX,
              skipDedupe: dX,
              spanContext: hX,
              timestampOverwriteMs: PX
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!qR(fX).shouldCapture()) return;
              const GX = kR(oX),
                NX = {
                  message: LX(XX),
                  level: null !== cX && void 0 !== cX ? cX : "log",
                  context: HX(GX) ? void 0 : GX,
                  timestamp: PX ? NR(PX) : GR(),
                  trace: hX ? {
                    trace_id: hX.traceId,
                    span_id: hX.spanId
                  } : nX.getTraceContext()
                },
                eX = {
                  message: NX.message,
                  level: NX.level,
                  context: NX.context
                };
              if (!dX && CX.dedupe && !jX(iX) && QR(eX, iX)) return void RX.debug("Skipping log push because it is the same as the last one\n", NX);
              const bX = iX,
                QX = qn(fX);
              if (iX !== bX && !dX && CX.dedupe && QR(eX, iX)) return;
              iX = eX;
              const TX = {
                type: "log",
                payload: NX,
                meta: QX
              };
              RX.debug("Pushing log\n", TX), Wa(AX.getActiveUserAction(), TX) || aX.execute(TX)
            } catch (GX) {
              RX.error("Error pushing log\n", GX)
            }
          }
        }
      }(iX)), function(XX) {
        let {
          internalLogger: RX,
          config: CX,
          metas: fX,
          transports: aX,
          tracesApi: nX,
          userActionsApi: AX
        } = XX;
        RX.debug("Initializing measurements API");
        let oX = null;
        return {
          pushMeasurement: function(XX) {
            let {
              skipDedupe: iX,
              context: LX,
              spanContext: cX,
              timestampOverwriteMs: dX
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!qR(fX).shouldCapture()) return;
              const hX = kR(LX),
                PX = tR(tR({}, XX), {}, {
                  trace: cX ? {
                    trace_id: cX.traceId,
                    span_id: cX.spanId
                  } : nX.getTraceContext(),
                  timestamp: dX ? NR(dX) : GR(),
                  context: HX(hX) ? void 0 : hX
                }),
                GX = {
                  type: PX.type,
                  values: PX.values,
                  context: PX.context
                };
              if (!iX && CX.dedupe && !jX(oX) && QR(GX, oX)) return void RX.debug("Skipping measurement push because it is the same as the last one\n", PX);
              const NX = oX,
                eX = qn(fX);
              if (oX !== NX && !iX && CX.dedupe && QR(GX, oX)) return;
              oX = GX;
              const bX = {
                type: "measurement",
                payload: PX,
                meta: eX
              };
              RX.debug("Pushing measurement\n", bX), Wa(AX.getActiveUserAction(), bX) || aX.execute(bX)
            } catch (hX) {
              RX.error("Error pushing measurement\n", hX)
            }
          }
        }
      }(iX)), LX), AX)
    }

    function RA(XX) {
      const RX = On(XX),
        CX = tn(RX, XX);
      if (GX() && !XX.isolate) return void CX.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      CX.debug("Initializing");
      const fX = function(XX, RX) {
          let CX, fX = [],
            aX = [],
            nX = [],
            AX = 0,
            oX = 0;
          const iX = () => fX.reduce(((XX, RX) => Object.assign(XX, BX(RX) ? RX() : RX)), {}),
            LX = () => {
              if (aX.length) {
                const XX = iX();
                aX.forEach((RX => RX(XX)))
              }
            };
          return {
            add: function() {
              for (var XX = arguments.length, CX = new Array(XX), aX = 0; aX < XX; aX++) CX[aX] = arguments[aX];
              RX.debug("Adding metas\n", CX), fX.push(...CX), LX()
            },
            remove: function() {
              for (var XX = arguments.length, CX = new Array(XX), aX = 0; aX < XX; aX++) CX[aX] = arguments[aX];
              RX.debug("Removing metas\n", CX), fX = fX.filter((XX => !CX.includes(XX))), LX()
            },
            addListener: XX => {
              RX.debug("Adding metas listener\n", XX), aX.push(XX)
            },
            removeListener: XX => {
              RX.debug("Removing metas listener\n", XX), aX = aX.filter((RX => RX !== XX))
            },
            capture: XX => {
              var RX;
              const fX = void 0 !== CX,
                aX = null !== (RX = CX) && void 0 !== RX ? RX : nX;
              fX || (CX = aX, AX = 0, oX = aX.length);
              try {
                for (; AX < oX;) {
                  const XX = aX[AX++];
                  null === XX || void 0 === XX || XX()
                }
                const RX = Kn(iX());
                return null === XX || void 0 === XX || XX(), RX
              } finally {
                fX || (CX = void 0)
              }
            },
            addCaptureListener: XX => {
              nX.push(XX)
            },
            removeCaptureListener: XX => {
              nX = nX.filter((RX => RX !== XX))
            },
            get value() {
              return iX()
            }
          }
        }(0, CX),
        aX = wn(RX, CX, XX, fX),
        nX = XA(RX, CX, XX, fX, aX),
        AX = function(XX, RX, CX, fX, aX, nX) {
          RX.debug("Initializing instrumentations");
          const AX = [];
          return {
            add: function() {
              RX.debug("Adding instrumentations");
              for (var oX = arguments.length, iX = new Array(oX), LX = 0; LX < oX; LX++) iX[LX] = arguments[LX];
              iX.forEach((oX => {
                RX.debug(`Adding "${oX.name}" instrumentation`), AX.some((XX => XX.name === oX.name)) ? RX.warn(`Instrumentation ${oX.name} is already added`) : (oX.unpatchedConsole = XX, oX.internalLogger = RX, oX.config = CX, oX.metas = fX, oX.transports = aX, oX.api = nX, AX.push(oX), oX.initialize())
              }))
            },
            get instrumentations() {
              return [...AX]
            },
            remove: function() {
              RX.debug("Removing instrumentations");
              for (var XX = arguments.length, CX = new Array(XX), fX = 0; fX < XX; fX++) CX[fX] = arguments[fX];
              CX.forEach((XX => {
                var CX, fX;
                RX.debug(`Removing "${XX.name}" instrumentation`);
                const aX = AX.reduce(((RX, CX, fX) => null === RX && CX.name === XX.name ? fX : null), null);
                null !== aX ? (null === (CX = (fX = AX[aX]).destroy) || void 0 === CX || CX.call(fX), AX.splice(aX, 1)) : RX.warn(`Instrumentation "${XX.name}" is not added`)
              }))
            }
          }
        }(RX, CX, XX, fX, aX, nX),
        oX = eX(RX, CX, XX, fX, aX, nX, AX);
      return Dn(oX),
        function(XX) {
          XX.transports.add(...XX.config.transports), XX.transports.addBeforeSendHooks(XX.config.beforeSend)
        }(oX),
        function(XX) {
          XX.instrumentations.add(...XX.config.instrumentations)
        }(oX), oX
    }

    function CA(XX) {
      const RX = xn(XX);
      if (RX) return RA(RX)
    }
  },
  7666: function(XX, RX, CX) {
    var fX;
    ! function(aX, nX) {
      var AX = "function",
        oX = "undefined",
        iX = "object",
        LX = "string",
        cX = "major",
        dX = "model",
        hX = "name",
        PX = "type",
        GX = "vendor",
        NX = "version",
        eX = "architecture",
        bX = "console",
        QX = "mobile",
        TX = "tablet",
        uX = "smarttv",
        jX = "wearable",
        SX = "embedded",
        zX = "Amazon",
        WX = "Apple",
        ZX = "ASUS",
        JX = "BlackBerry",
        pX = "Browser",
        BX = "Chrome",
        VX = "Firefox",
        MX = "Google",
        UX = "Honor",
        FX = "Huawei",
        xX = "LG",
        yX = "Microsoft",
        kX = "Motorola",
        mX = "Nvidia",
        vX = "OnePlus",
        KX = "Opera",
        qX = "OPPO",
        lX = "Samsung",
        YX = "Sharp",
        DX = "Sony",
        IX = "Xiaomi",
        wX = "Zebra",
        HX = "Facebook",
        sX = "Chromium OS",
        OX = "Mac OS",
        gX = " Browser",
        EX = function(XX) {
          for (var RX = {}, CX = 0; CX < XX.length; CX++) RX[XX[CX].toUpperCase()] = XX[CX];
          return RX
        },
        tX = function(XX, RX) {
          return typeof XX === LX && -1 !== rX(RX).indexOf(rX(XX))
        },
        rX = function(XX) {
          return XX.toLowerCase()
        },
        XR = function(XX, RX) {
          if (typeof XX === LX) return XX = XX.replace(/^\s\s*/, ""), typeof RX === oX ? XX : XX.substring(0, 500)
        },
        RR = function(XX, RX) {
          for (var CX, fX, aX, oX, LX, cX, dX = 0; dX < RX.length && !LX;) {
            var hX = RX[dX],
              PX = RX[dX + 1];
            for (CX = fX = 0; CX < hX.length && !LX && hX[CX];)
              if (LX = hX[CX++].exec(XX))
                for (aX = 0; aX < PX.length; aX++) cX = LX[++fX], typeof(oX = PX[aX]) === iX && oX.length > 0 ? 2 === oX.length ? typeof oX[1] == AX ? this[oX[0]] = oX[1].call(this, cX) : this[oX[0]] = oX[1] : 3 === oX.length ? typeof oX[1] !== AX || oX[1].exec && oX[1].test ? this[oX[0]] = cX ? cX.replace(oX[1], oX[2]) : nX : this[oX[0]] = cX ? oX[1].call(this, cX, oX[2]) : nX : 4 === oX.length && (this[oX[0]] = cX ? oX[3].call(this, cX.replace(oX[1], oX[2])) : nX) : this[oX] = cX || nX;
            dX += 2
          }
        },
        CR = function(XX, RX) {
          for (var CX in RX)
            if (typeof RX[CX] === iX && RX[CX].length > 0) {
              for (var fX = 0; fX < RX[CX].length; fX++)
                if (tX(RX[CX][fX], XX)) return "?" === CX ? nX : CX
            } else if (tX(RX[CX], XX)) return "?" === CX ? nX : CX;
          return RX.hasOwnProperty("*") ? RX["*"] : XX
        },
        fR = {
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
        aR = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [NX, [hX, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [NX, [hX, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [hX, NX],
            [/opios[\/ ]+([\w\.]+)/i],
            [NX, [hX, KX + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [NX, [hX, KX + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [NX, [hX, KX]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [NX, [hX, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [NX, [hX, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [hX, NX],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [NX, [hX, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [NX, [hX, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [NX, [hX, "UC" + pX]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [NX, [hX, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [NX, [hX, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [NX, [hX, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [NX, [hX, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [NX, [hX, "Smart Lenovo " + pX]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [hX, /(.+)/, "$1 Secure " + pX], NX
            ],
            [/\bfocus\/([\w\.]+)/i],
            [NX, [hX, VX + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [NX, [hX, KX + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [NX, [hX, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [NX, [hX, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [NX, [hX, KX + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [NX, [hX, "MIUI" + gX]],
            [/fxios\/([\w\.-]+)/i],
            [NX, [hX, VX]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [NX, [hX, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [hX, /(.+)/, "$1Browser"], NX
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [hX, /(.+)/, "$1" + gX], NX
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [NX, [hX, lX + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [NX, [hX, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [hX, "Sogou Mobile"], NX
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [hX, NX],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [hX],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [NX, hX],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [hX, HX], NX
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [hX, NX],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [NX, [hX, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [NX, [hX, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [NX, [hX, BX + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [hX, BX + " WebView"], NX
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [NX, [hX, "Android " + pX]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [hX, NX],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [NX, [hX, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [NX, hX],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [hX, [NX, CR, {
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
            [hX, NX],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [hX, "Netscape"], NX
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [hX, NX],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [NX, [hX, VX + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [hX, [NX, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [hX, [NX, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [eX, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [eX, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [eX, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [eX, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [eX, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [eX, /ower/, "", rX]
            ],
            [/ sun4\w[;\)]/i],
            [
              [eX, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [eX, rX]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [dX, [GX, lX],
              [PX, TX]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [dX, [GX, lX],
              [PX, QX]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [dX, [GX, WX],
              [PX, QX]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [dX, [GX, WX],
              [PX, TX]
            ],
            [/(macintosh);/i],
            [dX, [GX, WX]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [dX, [GX, YX],
              [PX, QX]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [dX, [GX, UX],
              [PX, TX]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [dX, [GX, UX],
              [PX, QX]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [dX, [GX, FX],
              [PX, TX]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [dX, [GX, FX],
              [PX, QX]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [dX, /_/g, " "],
              [GX, IX],
              [PX, TX]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [dX, /_/g, " "],
              [GX, IX],
              [PX, QX]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [dX, [GX, qX],
              [PX, QX]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [dX, [GX, CR, {
                OnePlus: ["304", "403", "203"],
                "*": qX
              }],
              [PX, TX]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [dX, [GX, "Vivo"],
              [PX, QX]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [dX, [GX, "Realme"],
              [PX, QX]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [dX, [GX, kX],
              [PX, QX]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [dX, [GX, kX],
              [PX, TX]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [dX, [GX, xX],
              [PX, TX]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [dX, [GX, xX],
              [PX, QX]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [dX, [GX, "Lenovo"],
              [PX, TX]
            ],
            [/(nokia) (t[12][01])/i],
            [GX, dX, [PX, TX]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [dX, /_/g, " "],
              [PX, QX],
              [GX, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [dX, [GX, MX],
              [PX, TX]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [dX, [GX, MX],
              [PX, QX]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [dX, [GX, DX],
              [PX, QX]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [dX, "Xperia Tablet"],
              [GX, DX],
              [PX, TX]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [dX, [GX, vX],
              [PX, QX]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [dX, [GX, zX],
              [PX, TX]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [dX, /(.+)/g, "Fire Phone $1"],
              [GX, zX],
              [PX, QX]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [dX, GX, [PX, TX]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [dX, [GX, JX],
              [PX, QX]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [dX, [GX, ZX],
              [PX, TX]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [dX, [GX, ZX],
              [PX, QX]
            ],
            [/(nexus 9)/i],
            [dX, [GX, "HTC"],
              [PX, TX]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [GX, [dX, /_/g, " "],
              [PX, QX]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [dX, [GX, "TCL"],
              [PX, TX]
            ],
            [/(itel) ((\w+))/i],
            [
              [GX, rX], dX, [PX, CR, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [dX, [GX, "Acer"],
              [PX, TX]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [dX, [GX, "Meizu"],
              [PX, QX]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [dX, [GX, "Ulefone"],
              [PX, QX]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [dX, [GX, "Energizer"],
              [PX, QX]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [dX, [GX, "Cat"],
              [PX, QX]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [dX, [GX, "Smartfren"],
              [PX, QX]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [dX, [GX, "Nothing"],
              [PX, QX]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [dX, [GX, "Archos"],
              [PX, TX]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [dX, [GX, "Archos"],
              [PX, QX]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [GX, dX, [PX, TX]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [GX, dX, [PX, QX]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [GX, dX, [PX, TX]],
            [/(surface duo)/i],
            [dX, [GX, yX],
              [PX, TX]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [dX, [GX, "Fairphone"],
              [PX, QX]
            ],
            [/(u304aa)/i],
            [dX, [GX, "AT&T"],
              [PX, QX]
            ],
            [/\bsie-(\w*)/i],
            [dX, [GX, "Siemens"],
              [PX, QX]
            ],
            [/\b(rct\w+) b/i],
            [dX, [GX, "RCA"],
              [PX, TX]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [dX, [GX, "Dell"],
              [PX, TX]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [dX, [GX, "Verizon"],
              [PX, TX]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [dX, [GX, "Barnes & Noble"],
              [PX, TX]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [dX, [GX, "NuVision"],
              [PX, TX]
            ],
            [/\b(k88) b/i],
            [dX, [GX, "ZTE"],
              [PX, TX]
            ],
            [/\b(nx\d{3}j) b/i],
            [dX, [GX, "ZTE"],
              [PX, QX]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [dX, [GX, "Swiss"],
              [PX, QX]
            ],
            [/\b(zur\d{3}) b/i],
            [dX, [GX, "Swiss"],
              [PX, TX]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [dX, [GX, "Zeki"],
              [PX, TX]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [GX, "Dragon Touch"], dX, [PX, TX]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [dX, [GX, "Insignia"],
              [PX, TX]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [dX, [GX, "NextBook"],
              [PX, TX]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [GX, "Voice"], dX, [PX, QX]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [GX, "LvTel"], dX, [PX, QX]
            ],
            [/\b(ph-1) /i],
            [dX, [GX, "Essential"],
              [PX, QX]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [dX, [GX, "Envizen"],
              [PX, TX]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [dX, [GX, "MachSpeed"],
              [PX, TX]
            ],
            [/\btu_(1491) b/i],
            [dX, [GX, "Rotor"],
              [PX, TX]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [dX, [GX, mX],
              [PX, TX]
            ],
            [/(sprint) (\w+)/i],
            [GX, dX, [PX, QX]],
            [/(kin\.[onetw]{3})/i],
            [
              [dX, /\./g, " "],
              [GX, yX],
              [PX, QX]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [dX, [GX, wX],
              [PX, TX]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [dX, [GX, wX],
              [PX, QX]
            ],
            [/smart-tv.+(samsung)/i],
            [GX, [PX, uX]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [dX, /^/, "SmartTV"],
              [GX, lX],
              [PX, uX]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [GX, xX],
              [PX, uX]
            ],
            [/(apple) ?tv/i],
            [GX, [dX, WX + " TV"],
              [PX, uX]
            ],
            [/crkey/i],
            [
              [dX, BX + "cast"],
              [GX, MX],
              [PX, uX]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [dX, [GX, zX],
              [PX, uX]
            ],
            [/(shield \w+ tv)/i],
            [dX, [GX, mX],
              [PX, uX]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [dX, [GX, YX],
              [PX, uX]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [dX, [GX, DX],
              [PX, uX]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [dX, [GX, IX],
              [PX, uX]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [GX, dX, [PX, uX]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [GX, XR],
              [dX, XR],
              [PX, uX]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [dX, [PX, uX]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [PX, uX]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [GX, dX, [PX, bX]],
            [/droid.+; (shield)( bui|\))/i],
            [dX, [GX, mX],
              [PX, bX]
            ],
            [/(playstation \w+)/i],
            [dX, [GX, DX],
              [PX, bX]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [dX, [GX, yX],
              [PX, bX]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [dX, [GX, lX],
              [PX, jX]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [GX, dX, [PX, jX]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [dX, [GX, qX],
              [PX, jX]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [dX, [GX, WX],
              [PX, jX]
            ],
            [/(opwwe\d{3})/i],
            [dX, [GX, vX],
              [PX, jX]
            ],
            [/(moto 360)/i],
            [dX, [GX, kX],
              [PX, jX]
            ],
            [/(smartwatch 3)/i],
            [dX, [GX, DX],
              [PX, jX]
            ],
            [/(g watch r)/i],
            [dX, [GX, xX],
              [PX, jX]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [dX, [GX, wX],
              [PX, jX]
            ],
            [/droid.+; (glass) \d/i],
            [dX, [GX, MX],
              [PX, jX]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [GX, dX, [PX, jX]],
            [/; (quest( \d| pro)?)/i],
            [dX, [GX, HX],
              [PX, jX]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [GX, [PX, SX]],
            [/(aeobc)\b/i],
            [dX, [GX, zX],
              [PX, SX]
            ],
            [/(homepod).+mac os/i],
            [dX, [GX, WX],
              [PX, SX]
            ],
            [/windows iot/i],
            [
              [PX, SX]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [dX, [PX, QX]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [dX, [PX, TX]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [PX, TX]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [PX, QX]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [dX, [GX, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [NX, [hX, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [hX, NX],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [NX, [hX, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [hX, NX],
            [/ladybird\//i],
            [
              [hX, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [NX, hX]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [hX, NX],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [hX, [NX, CR, fR]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [NX, CR, fR],
              [hX, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [NX, /_/g, "."],
              [hX, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [hX, OX],
              [NX, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [NX, hX],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [hX, /(.+)/, "$1 Touch"], NX
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [hX, NX],
            [/\(bb(10);/i],
            [NX, [hX, JX]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [NX, [hX, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [NX, [hX, VX + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [NX, [hX, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [NX, [hX, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [NX, [hX, BX + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [hX, sX], NX
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [hX, NX],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [hX, "Solaris"], NX
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [hX, NX]
          ]
        },
        nR = function(XX, RX) {
          if (typeof XX === iX && (RX = XX, XX = nX), !(this instanceof nR)) return new nR(XX, RX).getResult();
          var CX = typeof aX !== oX && aX.navigator ? aX.navigator : nX,
            fX = XX || (CX && CX.userAgent ? CX.userAgent : ""),
            bX = CX && CX.userAgentData ? CX.userAgentData : nX,
            uX = RX ? function(XX, RX) {
              var CX = {};
              for (var fX in XX) RX[fX] && RX[fX].length % 2 === 0 ? CX[fX] = RX[fX].concat(XX[fX]) : CX[fX] = XX[fX];
              return CX
            }(aR, RX) : aR,
            jX = CX && CX.userAgent == fX;
          return this.getBrowser = function() {
            var XX, RX = {};
            return RX[hX] = nX, RX[NX] = nX, RR.call(RX, fX, uX.browser), RX[cX] = typeof(XX = RX[NX]) === LX ? XX.replace(/[^\d\.]/g, "").split(".")[0] : nX, jX && CX && CX.brave && typeof CX.brave.isBrave == AX && (RX[hX] = "Brave"), RX
          }, this.getCPU = function() {
            var XX = {};
            return XX[eX] = nX, RR.call(XX, fX, uX.cpu), XX
          }, this.getDevice = function() {
            var XX = {};
            return XX[GX] = nX, XX[dX] = nX, XX[PX] = nX, RR.call(XX, fX, uX.device), jX && !XX[PX] && bX && bX.mobile && (XX[PX] = QX), jX && "Macintosh" == XX[dX] && CX && typeof CX.standalone !== oX && CX.maxTouchPoints && CX.maxTouchPoints > 2 && (XX[dX] = "iPad", XX[PX] = TX), XX
          }, this.gG = function() {
            var XX = {};
            return XX[hX] = nX, XX[NX] = nX, RR.call(XX, fX, uX.engine), XX
          }, this.getOS = function() {
            var XX = {};
            return XX[hX] = nX, XX[NX] = nX, RR.call(XX, fX, uX.os), jX && !XX[hX] && bX && bX.platform && "Unknown" != bX.platform && (XX[hX] = bX.platform.replace(/chrome os/i, sX).replace(/macos/i, OX)), XX
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.gG(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return fX
          }, this.setUA = function(XX) {
            return fX = typeof XX === LX && XX.length > 500 ? XR(XX, 500) : XX, this
          }, this.setUA(fX), this
        };
      nR.VERSION = "1.0.41", nR.BROWSER = EX([hX, NX, cX]), nR.CPU = EX([eX]), nR.DEVICE = EX([dX, GX, PX, bX, QX, uX, TX, jX, SX]), nR.ENGINE = nR.OS = EX([hX, NX]), typeof RX !== oX ? (XX.exports && (RX = XX.exports = nR), RX.UAParser = nR) : CX.amdO ? (fX = function() {
        return nR
      }.call(RX, CX, RX, XX)) === nX || (XX.exports = fX) : typeof aX !== oX && (aX.UAParser = nR);
      var AR = typeof aX !== oX && (aX.jQuery || aX.Zepto);
      if (AR && !AR.ua) {
        var oR = new nR;
        AR.ua = oR.getResult(), AR.ua.get = function() {
          return oR.getUA()
        }, AR.ua.set = function(XX) {
          oR.setUA(XX);
          var RX = oR.getResult();
          for (var CX in RX) AR.ua[CX] = RX[CX]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);