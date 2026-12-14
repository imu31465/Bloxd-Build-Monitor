export const id = 42;
export const ids = [42];
export const modules = {
  9116: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BaseExtension: () => wN,
      BaseInstrumentation: () => NN,
      BaseTransport: () => Tr,
      CSPInstrumentation: () => by,
      ConsoleInstrumentation: () => iN,
      ConsoleTransport: () => rr,
      EVENT_CLICK: () => Dw,
      EVENT_NAVIGATION: () => Mw,
      EVENT_ROUTE_CHANGE: () => lw,
      EVENT_SESSION_EXTEND: () => Xw,
      EVENT_SESSION_RESUME: () => kw,
      EVENT_SESSION_START: () => fw,
      EVENT_VIEW_CHANGED: () => uw,
      ErrorsInstrumentation: () => KN,
      FetchTransport: () => kr,
      InternalLoggerLevel: () => Jw,
      LogLevel: () => MN,
      MAX_SESSION_PERSISTENCE_TIME: () => GT,
      NavigationInstrumentation: () => ny,
      Observable: () => DN,
      PerformanceInstrumentation: () => Id,
      PersistentSessionsManager: () => qw,
      SESSION_EXPIRATION_TIME: () => rT,
      SESSION_INACTIVITY_TIME: () => xT,
      STORAGE_KEY: () => yT,
      SessionInstrumentation: () => yN,
      TransportItemType: () => wr,
      UserActionInstrumentation: () => ly,
      UserActionState: () => Sy,
      VERSION: () => dN,
      ViewInstrumentation: () => PN,
      VolatileSessionsManager: () => zw,
      WebVitalsInstrumentation: () => Kd,
      allLogLevels: () => fN,
      browserMeta: () => Iy,
      buildStackFrame: () => rN,
      captureMetas: () => zr,
      createInternalLogger: () => gr,
      createPromiseBuffer: () => Fr,
      createSession: () => Qy,
      deepEqual: () => Aw,
      defaultEventDomain: () => dT,
      defaultExceptionType: () => lN,
      defaultGlobalObjectKey: () => er,
      defaultInternalLoggerLevel: () => Cw,
      defaultLogLevel: () => uN,
      faro: () => FT,
      genShortID: () => Sw,
      getCurrentTimestamp: () => Bw,
      getDataFromSafariExtensions: () => WN,
      getIgnoreUrls: () => CT,
      getInternalFaroFromGlobalObject: () => mT,
      getStackFramesFromError: () => FN,
      getTransportBody: () => yr,
      getUrlFromResource: () => IT,
      getWebInstrumentations: () => vy,
      globalObject: () => VT,
      initializeFaro: () => Tx,
      internalGlobalObjectKey: () => hT,
      isArray: () => eT,
      isBoolean: () => UT,
      isDomError: () => zT,
      isDomException: () => sT,
      isElement: () => pT,
      isElementDefined: () => aT,
      isEmpty: () => OT,
      isError: () => PT,
      isErrorDefined: () => jT,
      isErrorEvent: () => qT,
      isEvent: () => KT,
      isEventDefined: () => cT,
      isFunction: () => gT,
      isInstanceOf: () => DT,
      isInt: () => XT,
      isInternalFaroOnGlobalObject: () => BT,
      isMap: () => vT,
      isMapDefined: () => nT,
      isNull: () => uT,
      isNumber: () => kT,
      isObject: () => bT,
      isPrimitive: () => iT,
      isRegExp: () => LT,
      isString: () => fT,
      isSymbol: () => lT,
      isSyntheticEvent: () => JT,
      isThenable: () => ET,
      isToString: () => AT,
      isTypeof: () => ST,
      isUndefined: () => MT,
      makeCoreConfig: () => ir,
      noop: () => vw,
      osMeta: () => ty,
      parseStacktrace: () => RN,
      sdkMeta: () => Hy,
      setInternalFaroOnGlobalObject: () => WT,
      transportItemTypeToBodyKey: () => Nr,
      unknownString: () => jN,
      userActionDataAttribute: () => td,
      userActionTimeoutDataAttribute: () => Qd
    });
    const dT = "browser",
      yT = "com.grafana.faro.session",
      rT = 144e5,
      xT = 9e5,
      YT = 1e3,
      GT = xT,
      oT = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: GT
      };
    const VT = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof NT.g ? NT.g : "undefined" !== typeof self ? self : void 0;
    const hT = "_faroInternal";

    function mT() {
      return VT[hT]
    }

    function WT(TT) {
      TT.config.isolate ? TT.internalLogger.debug("Skipping registering internal Faro instance on global object") : (TT.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(VT, hT, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: TT
      }))
    }

    function BT() {
      return hT in VT
    }
    let FT = {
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

    function RT(TT, wT, NT, dT, yT, rT, xT) {
      return wT.debug("Initializing Faro"), FT = {
          api: rT,
          config: NT,
          instrumentations: xT,
          internalLogger: wT,
          metas: dT,
          pause: yT.pause,
          transports: yT,
          unpatchedConsole: TT,
          unpause: yT.unpause
        }, WT(FT),
        function(TT) {
          if (TT.config.preventGlobalExposure) TT.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (TT.internalLogger.debug(`Registering public faro reference in the global scope using "${TT.config.globalObjectKey}" key`), TT.config.globalObjectKey in VT) return void TT.internalLogger.warn(`Skipping global registration due to key "${TT.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(VT, TT.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: TT
            })
          }
        }(FT), FT
    }

    function ST(TT, wT) {
      return typeof TT === wT
    }

    function AT(TT, wT) {
      return Object.prototype.toString.call(TT) === `[object ${wT}]`
    }

    function DT(TT, wT) {
      try {
        return TT instanceof wT
      } catch (NT) {
        return !1
      }
    }
    const MT = TT => ST(TT, "undefined"),
      uT = TT => ST(TT, "null"),
      fT = TT => ST(TT, "string"),
      kT = TT => ST(TT, "number") && !isNaN(TT) || ST(TT, "bigint"),
      XT = TT => kT(TT) && Number.isInteger(TT),
      UT = TT => ST(TT, "boolean"),
      lT = TT => ST(TT, "symbol"),
      bT = TT => !uT(TT) && ST(TT, "object"),
      gT = TT => ST(TT, "function"),
      eT = TT => AT(TT, "Array"),
      LT = TT => AT(TT, "RegExp"),
      ET = TT => gT(null === TT || void 0 === TT ? void 0 : TT.then),
      iT = TT => !bT(TT) && !gT(TT),
      cT = "undefined" !== typeof Event,
      KT = TT => cT && DT(TT, Event),
      jT = "undefined" !== typeof Error,
      PT = TT => jT && DT(TT, Error),
      qT = TT => AT(TT, "ErrorEvent"),
      zT = TT => AT(TT, "DOMError"),
      sT = TT => AT(TT, "DOMException"),
      aT = "undefined" !== typeof Element,
      pT = TT => aT && DT(TT, Element),
      nT = "undefined" !== typeof Map,
      vT = TT => nT && DT(TT, Map),
      JT = TT => bT(TT) && "nativeEvent" in TT && "preventDefault" in TT && "stopPropagation" in TT;

    function OT(TT) {
      return null == TT || (eT(TT) || fT(TT) ? 0 === TT.length : !!bT(TT) && 0 === Object.keys(TT).length)
    }

    function CT() {
      return FT.transports.transports.flatMap((TT => TT.getIgnoreUrls()))
    }

    function ZT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return CT().some((wT => TT && null != TT.match(wT)))
    }

    function IT(TT) {
      return fT(TT) ? TT : TT instanceof URL ? TT.href : !OT(TT) && gT(null === TT || void 0 === TT ? void 0 : TT.toString) ? TT.toString() : void 0
    }
    const tT = "sessionStorage",
      QT = "localStorage";

    function HT(TT) {
      try {
        let wT;
        wT = window[TT];
        const NT = "__faro_storage_test__";
        return wT.setItem(NT, NT), wT.removeItem(NT), !0
      } catch (NT) {
        var wT;
        return null === (wT = FT.internalLogger) || void 0 === wT || wT.info(`Web storage of type ${TT} is not available. Reason: ${NT}`), !1
      }
    }

    function Tw(TT, wT) {
      return rw(wT) ? window[wT].getItem(TT) : null
    }

    function ww(TT, wT, NT) {
      if (rw(NT)) try {
        window[NT].setItem(TT, wT)
      } catch (dT) {}
    }

    function Nw(TT, wT) {
      rw(wT) && window[wT].removeItem(TT)
    }
    const dw = HT(QT),
      yw = HT(tT);

    function rw(TT) {
      return TT === QT ? dw : TT === tT && yw
    }

    function xw(TT) {
      return xw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, xw(TT)
    }

    function Yw(TT) {
      var wT = function(TT, wT) {
        if ("object" != xw(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != xw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == xw(wT) ? wT : wT + ""
    }

    function Gw(TT, wT, NT) {
      return (wT = Yw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function ow(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Vw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? ow(Object(NT), !0).forEach((function(wT) {
          Gw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : ow(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function hw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FT;
      var wT, NT, dT;
      const yT = TT.config.sessionTracking,
        rT = null !== (wT = null !== (NT = null === yT || void 0 === yT || null === (dT = yT.sampler) || void 0 === dT ? void 0 : dT.call(yT, {
          metas: TT.metas.value
        })) && void 0 !== NT ? NT : null === yT || void 0 === yT ? void 0 : yT.samplingRate) && void 0 !== wT ? wT : 1,
        xT = "number" === typeof rT ? function(TT) {
          return Math.min(1, Math.max(0, TT))
        }(rT) : 0;
      if (!(xT > 0)) return !1;
      if (1 === xT) return !0;
      try {
        const TT = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === TT || void 0 === TT ? void 0 : TT.getRandomValues)) {
          const wT = new Uint32Array(1);
          return TT.getRandomValues(wT), wT[0] / Math.pow(2, 32) < xT
        }
      } catch (YT) {}
      return Math.random() < xT
    }

    function mw() {
      return Date.now()
    }

    function Ww() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Bw() {
      return (new Date).toISOString()
    }

    function Fw(TT) {
      return new Date(TT).toISOString()
    }
    const Rw = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Sw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const wT = new Uint32Array(TT),
        NT = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === NT || void 0 === NT ? void 0 : NT.getRandomValues) NT.getRandomValues(wT);
      else
        for (let yT = 0; yT < TT; yT++) wT[yT] = Math.floor(4294967296 * Math.random());
      let dT = "";
      for (let yT = 0; yT < TT; yT++) dT += Rw[wT[yT] % 59];
      return dT
    }

    function Aw(TT, wT) {
      if (TT === wT) return !0;
      if (ST(TT, "number") && isNaN(TT)) return ST(wT, "number") && isNaN(wT);
      const NT = eT(TT),
        dT = eT(wT);
      if (NT !== dT) return !1;
      if (NT && dT) {
        const NT = TT.length;
        if (NT !== wT.length) return !1;
        for (let dT = NT; 0 !== dT--;)
          if (!Aw(TT[dT], wT[dT])) return !1;
        return !0
      }
      const yT = bT(TT),
        rT = bT(wT);
      if (yT !== rT) return !1;
      if (TT && wT && yT && rT) {
        const NT = Object.keys(TT),
          dT = Object.keys(wT);
        if (NT.length !== dT.length) return !1;
        for (let TT of NT)
          if (!dT.includes(TT)) return !1;
        for (let yT of NT)
          if (!Aw(TT[yT], wT[yT])) return !1;
        return !0
      }
      return !1
    }
    const Dw = "click",
      Mw = "navigation",
      uw = "view_changed",
      fw = "session_start",
      kw = "session_resume",
      Xw = "session_extend",
      Uw = "service_name_override",
      lw = "route_change";

    function bw() {
      let {
        sessionId: TT,
        started: wT,
        lastActivity: NT,
        isSampled: dT = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, yT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FT;
      var rT;
      const xT = mw(),
        YT = null === (rT = yT.config) || void 0 === rT || null === (rT = rT.sessionTracking) || void 0 === rT ? void 0 : rT.generateSessionId;
      return null == TT && (TT = "function" === typeof YT ? YT() : Sw()), {
        sessionId: TT,
        lastActivity: null !== NT && void 0 !== NT ? NT : xT,
        started: null !== wT && void 0 !== wT ? wT : xT,
        isSampled: dT
      }
    }

    function gw(TT) {
      if (null == TT) return !1;
      const wT = mw();
      return wT - TT.started < 144e5 && wT - TT.lastActivity < xT
    }

    function ew(TT) {
      let {
        fetchUserSession: wT,
        storeUserSession: NT,
        adoptSession: dT,
        updateInterval: yT = 0
      } = TT, YT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FT, GT = 0;
      return function() {
        let {
          forceSessionExtend: TT = !1,
          refreshActivity: oT = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var VT, hT;
        if (!wT || !NT) return;
        const mT = mw();
        if (!TT && mT < GT && GT - mT <= yT) return;
        const WT = YT.config.sessionTracking,
          BT = null === WT || void 0 === WT ? void 0 : WT.persistent;
        if (BT && !dw || !BT && !yw) return;
        const FT = wT();
        if (GT = Math.min(mT + yT, (null !== (VT = null === FT || void 0 === FT ? void 0 : FT.started) && void 0 !== VT ? VT : mT) + rT, (null !== (hT = null === FT || void 0 === FT ? void 0 : FT.lastActivity) && void 0 !== hT ? hT : mT) + xT), !1 === TT && gw(FT)) {
          var RT;
          oT && NT(Vw(Vw({}, FT), {}, {
            lastActivity: mT
          }));
          const TT = null === (RT = YT.metas.value.session) || void 0 === RT ? void 0 : RT.id;
          null != dT && null != FT.sessionMeta && FT.sessionId !== TT && dT(FT.sessionMeta)
        } else {
          var ST, AT, DT;
          let TT = Ew(bw({
            isSampled: hw(YT)
          }, YT), FT, YT);
          GT = mT + yT, NT(TT), null === (ST = YT.api) || void 0 === ST || ST.setSession(TT.sessionMeta), null === WT || void 0 === WT || null === (AT = WT.onSessionChange) || void 0 === AT || AT.call(WT, null !== (DT = null === FT || void 0 === FT ? void 0 : FT.sessionMeta) && void 0 !== DT ? DT : null, TT.sessionMeta)
        }
      }
    }

    function Lw(TT) {
      let wT, {
          fetchUserSession: NT,
          storeUserSession: dT,
          updateInterval: yT = 0
        } = TT,
        rT = 0;
      return TT => {
        const xT = mw();
        if (TT === wT && xT < rT && rT - xT <= yT) return;
        wT = TT, rT = xT + yT;
        const YT = NT();
        (null === YT || void 0 === YT ? void 0 : YT.sessionId) === TT && gw(YT) && dT(Vw(Vw({}, YT), {}, {
          lastActivity: xT
        }))
      }
    }

    function Ew(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FT;
      var dT, yT, rT, xT, YT, GT;
      const oT = Vw(Vw({}, TT), {}, {
          sessionMeta: {
            id: TT.sessionId,
            attributes: Kw(Vw(Vw(Vw({}, null === (dT = NT.config.sessionTracking) || void 0 === dT || null === (dT = dT.session) || void 0 === dT ? void 0 : dT.attributes), null !== (yT = null === (rT = NT.metas.value.session) || void 0 === rT ? void 0 : rT.attributes) && void 0 !== yT ? yT : {}), {}, {
              isSampled: TT.isSampled.toString()
            }))
          }
        }),
        VT = null !== (xT = null === (YT = NT.metas.value.session) || void 0 === YT ? void 0 : YT.overrides) && void 0 !== xT ? xT : null === wT || void 0 === wT || null === (GT = wT.sessionMeta) || void 0 === GT ? void 0 : GT.overrides;
      OT(VT) || (oT.sessionMeta.overrides = VT);
      const hT = null === wT || void 0 === wT ? void 0 : wT.sessionId;
      return null != hT && (oT.sessionMeta.attributes.previousSession = hT), oT
    }

    function iw(TT) {
      let {
        fetchUserSession: wT,
        storeUserSession: NT
      } = TT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FT, yT = !1;
      return function(TT) {
        if (yT) return;
        const rT = TT.session,
          xT = wT();
        let YT = null === rT || void 0 === rT ? void 0 : rT.id;
        const GT = null === rT || void 0 === rT ? void 0 : rT.attributes,
          oT = null === rT || void 0 === rT ? void 0 : rT.overrides,
          VT = null === xT || void 0 === xT ? void 0 : xT.sessionMeta,
          hT = null === VT || void 0 === VT ? void 0 : VT.overrides,
          mT = !!oT && !Aw(oT, hT),
          WT = !!GT && !Aw(GT, null === VT || void 0 === VT ? void 0 : VT.attributes);
        if (rT && YT !== (null === xT || void 0 === xT ? void 0 : xT.sessionId) || WT || mT) {
          var BT, FT;
          const TT = null != xT && YT === xT.sessionId,
            wT = Ew(TT ? xT : bw({
              sessionId: YT,
              isSampled: hw(dT)
            }, dT), xT, dT),
            rT = null === xT || void 0 === xT || null === (BT = xT.sessionMeta) || void 0 === BT || null === (BT = BT.attributes) || void 0 === BT ? void 0 : BT.previousSession;
          TT && null != rT && rT !== wT.sessionId && (wT.sessionMeta.attributes.previousSession = rT), (null === (FT = wT.sessionMeta.attributes) || void 0 === FT ? void 0 : FT.previousSession) === wT.sessionId && delete wT.sessionMeta.attributes.previousSession, NT(wT),
            function(TT, wT) {
              let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var yT, rT, xT;
              if (!wT) return;
              const YT = NT.serviceName,
                GT = null !== (yT = null !== (rT = dT.serviceName) && void 0 !== rT ? rT : null === (xT = TT.metas.value.app) || void 0 === xT ? void 0 : xT.name) && void 0 !== yT ? yT : "";
              YT && YT !== GT && TT.api.pushEvent(Uw, {
                serviceName: YT,
                previousServiceName: GT
              })
            }(dT, mT, oT, hT), yT = !0;
          try {
            dT.api.setSession(wT.sessionMeta)
          } finally {
            yT = !1
          }
        }
      }
    }

    function Kw(TT) {
      const wT = {};
      for (const NT of Object.keys(TT)) {
        const dT = TT[NT];
        void 0 !== dT && (wT[NT] = dT)
      }
      return wT
    }

    function jw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== TT && void 0 !== TT ? TT : {}, function() {
        const TT = new WeakSet;
        return function(wT, NT) {
          if (bT(NT) && null !== NT) {
            if (TT.has(NT)) return null;
            TT.add(NT)
          }
          return NT
        }
      }())
    }

    function Pw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wT = {};
      for (const [NT, dT] of Object.entries(TT)) wT[NT] = bT(dT) && null !== dT ? jw(dT) : String(dT);
      return wT
    }
    var qw = class TT {
      constructor() {
        var wT = this;
        let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FT;
        this.context = NT, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = TT => {
          this.adopting = !0;
          try {
            var wT;
            null === (wT = this.context.api) || void 0 === wT || wT.setSession(TT)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: TT = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return wT.updateUserSession({
            refreshActivity: TT
          })
        }, this.recordActivity = Lw({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession,
          updateInterval: YT
        }), this.updateUserSession = ew({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: YT
        }, NT), this.init()
      }
      static removeUserSession() {
        Nw(yT, TT.storageTypeLocal)
      }
      static storeUserSession(wT) {
        ww(yT, jw(wT), TT.storageTypeLocal)
      }
      static fetchUserSession() {
        const wT = Tw(yT, TT.storageTypeLocal);
        return wT ? JSON.parse(wT) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var TT;
            this.updateSession({
              refreshActivity: !1
            });
            const wT = null === (TT = this.context.api) || void 0 === TT || null === (TT = TT.getSession()) || void 0 === TT ? void 0 : TT.id;
            wT && this.recordActivity(wT)
          }
        })), this.context.metas.addListener(iw({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession
        }, this.context))
      }
    };
    qw.storageTypeLocal = QT;
    var zw = class TT {
      constructor() {
        var wT = this;
        let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FT;
        this.context = NT, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: TT = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return wT.updateUserSession({
            refreshActivity: TT
          })
        }, this.recordActivity = Lw({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession,
          updateInterval: YT
        }), this.updateUserSession = ew({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession,
          updateInterval: YT
        }, NT), this.init()
      }
      static removeUserSession() {
        Nw(yT, TT.storageTypeSession)
      }
      static storeUserSession(wT) {
        ww(yT, jw(wT), TT.storageTypeSession)
      }
      static fetchUserSession() {
        const wT = Tw(yT, TT.storageTypeSession);
        return wT ? JSON.parse(wT) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var TT;
            this.updateSession({
              refreshActivity: !1
            });
            const wT = null === (TT = this.context.api) || void 0 === TT || null === (TT = TT.getSession()) || void 0 === TT ? void 0 : TT.id;
            wT && this.recordActivity(wT)
          }
        })), this.context.metas.addListener(iw({
          fetchUserSession: TT.fetchUserSession,
          storeUserSession: TT.storeUserSession
        }, this.context))
      }
    };
    zw.storageTypeSession = tT;
    const sw = new WeakMap;

    function aw(TT) {
      let wT = sw.get(TT);
      if (!wT) {
        let NT = [],
          dT = [];
        wT = {
          addSessionUpdateListener: TT => {
            NT.push(TT)
          },
          removeSessionUpdateListener: TT => {
            NT = NT.filter((wT => wT !== TT))
          },
          notifySessionUpdate: TT => {
            NT.forEach((wT => wT(TT)))
          },
          shouldCapture: () => dT.every((TT => TT())),
          addCaptureFilter: TT => {
            dT.push(TT)
          },
          removeCaptureFilter: TT => {
            dT = dT.filter((wT => wT !== TT))
          }
        }, sw.set(TT, wT)
      }
      return wT
    }
    var pw = class {
      constructor(TT, wT, NT) {
        this.metas = TT, this.transports = wT, this.onActivate = NT, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = TT => {
          var wT, NT, dT;
          const yT = this.pending;
          var rT, xT;
          if ("overrides" === TT.type) return void(this.pending = {
            reset: null !== (rT = null === yT || void 0 === yT ? void 0 : yT.reset) && void 0 !== rT && rT,
            inheritOverrides: null === (xT = null === yT || void 0 === yT ? void 0 : yT.inheritOverrides) || void 0 === xT || xT,
            session: Vw(Vw({}, null === yT || void 0 === yT ? void 0 : yT.session), {}, {
              overrides: Vw(Vw({}, null === yT || void 0 === yT ? void 0 : yT.session.overrides), TT.overrides)
            })
          });
          const YT = TT.session,
            GT = OT(YT) || null != YT && "id" in YT && !YT.id,
            oT = null !== (wT = null === YT || void 0 === YT ? void 0 : YT.overrides) && void 0 !== wT ? wT : null === yT || void 0 === yT ? void 0 : yT.session.overrides;
          this.pending = {
            reset: GT || !(null === YT || void 0 === YT ? void 0 : YT.id) && null !== (NT = null === yT || void 0 === yT ? void 0 : yT.reset) && void 0 !== NT && NT,
            inheritOverrides: !(!TT.overrides && void 0 !== (null === YT || void 0 === YT ? void 0 : YT.overrides)) && (null === (dT = null === yT || void 0 === yT ? void 0 : yT.inheritOverrides) || void 0 === dT || dT),
            session: {
              id: null === YT || void 0 === YT ? void 0 : YT.id,
              attributes: (null === YT || void 0 === YT ? void 0 : YT.attributes) && Vw({}, YT.attributes),
              overrides: TT.overrides ? Vw(Vw({}, null === yT || void 0 === yT ? void 0 : yT.session.overrides), TT.overrides) : oT && Vw({}, oT)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var TT, wT;
        this.waiting = !0, aw(this.metas).addSessionUpdateListener(this.recordUpdate), aw(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (TT = (wT = this.metas).addCaptureListener) || void 0 === TT || TT.call(wT, this.activate), this.activate()
      }
      destroy() {
        var TT, wT;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), aw(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (TT = (wT = this.metas).removeCaptureListener) || void 0 === TT || TT.call(wT, this.activate), aw(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function nw(TT) {
      return (null === TT || void 0 === TT ? void 0 : TT.persistent) ? qw : zw
    }

    function vw() {}
    let Jw = function(TT) {
      return TT[TT.OFF = 0] = "OFF", TT[TT.ERROR = 1] = "ERROR", TT[TT.WARN = 2] = "WARN", TT[TT.INFO = 3] = "INFO", TT[TT.VERBOSE = 4] = "VERBOSE", TT
    }({});
    const Ow = {
        debug: vw,
        error: vw,
        info: vw,
        prefix: "Faro",
        warn: vw
      },
      Cw = 1;

    function Zw(TT) {
      return Zw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Zw(TT)
    }

    function Iw(TT) {
      var wT = function(TT, wT) {
        if ("object" != Zw(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != Zw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == Zw(wT) ? wT : wT + ""
    }

    function tw(TT, wT, NT) {
      return (wT = Iw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function Qw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Hw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? Qw(Object(NT), !0).forEach((function(wT) {
          tw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : Qw(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }
    const TN = Hw({}, console);
    var wN = class {
        constructor() {
          this.unpatchedConsole = TN, this.internalLogger = Ow, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.internalLogger.debug(`${this.name}\n`, ...wT)
        }
        logInfo() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.internalLogger.info(`${this.name}\n`, ...wT)
        }
        logWarn() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.internalLogger.warn(`${this.name}\n`, ...wT)
        }
        logError() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.internalLogger.error(`${this.name}\n`, ...wT)
        }
      },
      NN = class extends wN {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const dN = "2.12.1";
    var yN = class extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = dN, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(TT) {
        var wT;
        const NT = TT.session;
        if (NT && NT.id !== (null === (wT = this.notifiedSession) || void 0 === wT ? void 0 : wT.id)) {
          var dT;
          if (this.isAdoptingSession()) return void(this.notifiedSession = NT);
          if (this.notifiedSession && this.notifiedSession.id === (null === (dT = NT.attributes) || void 0 === dT ? void 0 : dT.previousSession)) return this.api.pushEvent(Xw, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = NT);
          this.notifiedSession = NT, this.api.pushEvent(fw, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(TT, wT, NT) {
        const dT = null === NT || void 0 === NT ? void 0 : NT.session;
        let yT, rT, xT = TT.fetchUserSession();
        if (wT.persistent && wT.maxSessionPersistenceTime && xT) {
          const TT = mw();
          xT.lastActivity < TT - wT.maxSessionPersistenceTime && (qw.removeUserSession(), xT = null)
        }
        const YT = gw(xT);
        if ((null === NT || void 0 === NT ? void 0 : NT.reset) || !YT || (null === dT || void 0 === dT ? void 0 : dT.id) && dT.id !== (null === xT || void 0 === xT ? void 0 : xT.sessionId)) {
          var GT, oT, VT, hT, mT, WT;
          rT = bw({
            sessionId: (null === NT || void 0 === NT ? void 0 : NT.reset) ? void 0 : null !== (GT = null === dT || void 0 === dT ? void 0 : dT.id) && void 0 !== GT ? GT : null === (oT = wT.session) || void 0 === oT ? void 0 : oT.id,
            isSampled: hw(this)
          }, this);
          const TT = rT.sessionId,
            BT = NT && YT ? null === xT || void 0 === xT || null === (VT = xT.sessionMeta) || void 0 === VT ? void 0 : VT.overrides : void 0,
            FT = BT ? Vw(Vw({}, null === (hT = wT.session) || void 0 === hT ? void 0 : hT.overrides), BT) : null === (mT = wT.session) || void 0 === mT ? void 0 : mT.overrides;
          rT.sessionMeta = Vw({
            id: TT,
            attributes: Vw({
              isSampled: rT.isSampled.toString()
            }, null === (WT = wT.session) || void 0 === WT ? void 0 : WT.attributes)
          }, FT ? {
            overrides: FT
          } : {}), yT = fw
        } else {
          var BT, FT;
          const TT = null === xT || void 0 === xT ? void 0 : xT.sessionId;
          rT = bw({
            sessionId: TT,
            isSampled: xT.isSampled || !1,
            started: null === xT || void 0 === xT ? void 0 : xT.started
          }, this);
          const NT = null === xT || void 0 === xT ? void 0 : xT.sessionMeta,
            dT = Vw(Vw({}, null === (BT = wT.session) || void 0 === BT ? void 0 : BT.overrides), null === NT || void 0 === NT ? void 0 : NT.overrides);
          rT.sessionMeta = Vw(Vw({}, wT.session), {}, {
            id: TT,
            attributes: Vw(Vw(Vw({}, null === (FT = wT.session) || void 0 === FT ? void 0 : FT.attributes), null === NT || void 0 === NT ? void 0 : NT.attributes), {}, {
              isSampled: rT.isSampled.toString()
            }),
            overrides: dT
          }), yT = kw
        }
        var RT;
        if (dT && (rT.sessionMeta = Vw(Vw({}, rT.sessionMeta), {}, {
            attributes: Vw(Vw(Vw({}, null === (RT = rT.sessionMeta) || void 0 === RT ? void 0 : RT.attributes), dT.attributes), {}, {
              isSampled: rT.isSampled.toString()
            })
          }), dT.overrides)) {
          const TT = (null === NT || void 0 === NT ? void 0 : NT.inheritOverrides) ? Vw(Vw({}, rT.sessionMeta.overrides), dT.overrides) : dT.overrides;
          Object.keys(TT).length > 0 ? rT.sessionMeta.overrides = TT : delete rT.sessionMeta.overrides
        }
        return {
          initialSession: rT,
          lifecycleType: yT
        }
      }
      registerBeforeSendHook(TT) {
        var wT;
        this.beforeSendHook = wT => {
          var NT, dT;
          const yT = null === (NT = wT.meta.session) || void 0 === NT ? void 0 : NT.id;
          yT && !this.transports.isPaused() && TT(yT);
          const rT = null === (dT = wT.meta.session) || void 0 === dT ? void 0 : dT.attributes;
          if (rT && "true" === (null === rT || void 0 === rT ? void 0 : rT.isSampled)) {
            var xT;
            let TT = JSON.parse(JSON.stringify(wT));
            const NT = null === (xT = TT.meta.session) || void 0 === xT ? void 0 : xT.attributes;
            var YT;
            if (null === NT || void 0 === NT || delete NT.isSampled, 0 === Object.keys(null !== NT && void 0 !== NT ? NT : {}).length) null === (YT = TT.meta.session) || void 0 === YT || delete YT.attributes;
            return TT
          }
          return null
        }, null === (wT = this.transports) || void 0 === wT || wT.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var TT;
        this.logDebug("init session instrumentation");
        const wT = document.prerendering;
        var NT;
        if ((null === (TT = this.config.sessionTracking) || void 0 === TT ? void 0 : TT.enabled) && (wT || this.prerenderSession)) return null !== (NT = this.prerenderSession) && void 0 !== NT || (this.prerenderSession = new pw(this.metas, this.transports, (TT => {
          this.prerenderSession = void 0, this.initializeSession(TT)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(TT) {
        const wT = this.config.sessionTracking;
        if (null === wT || void 0 === wT ? void 0 : wT.enabled) {
          var NT, dT;
          const yT = nw(wT),
            rT = new yT(this);
          this.isAdoptingSession = rT.isAdopting, this.registerBeforeSendHook(rT.recordActivity);
          const {
            initialSession: xT,
            lifecycleType: YT
          } = this.createInitialSession(yT, wT, TT);
          yT.storeUserSession(xT);
          const GT = xT.sessionMeta;
          this.notifiedSession = GT, this.api.setSession(GT), this.captureListener = () => {
            this.transports.isPaused() || rT.updateSession({
              refreshActivity: !1
            })
          }, null === (NT = (dT = this.metas).addCaptureListener) || void 0 === NT || NT.call(dT, this.captureListener), YT === fw && this.api.pushEvent(fw, {}, void 0, {
            skipDedupe: !0
          }), YT === kw && this.api.pushEvent(kw, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var TT, wT, NT;
        (null === (TT = this.prerenderSession) || void 0 === TT || TT.destroy(), this.captureListener) && (null === (wT = (NT = this.metas).removeCaptureListener) || void 0 === wT || wT.call(NT, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function rN(TT, wT, NT, dT) {
      const yT = {
        filename: TT || document.location.href,
        function: wT || "?"
      };
      return void 0 !== NT && (yT.lineno = NT), void 0 !== dT && (yT.colno = dT), yT
    }
    const xN = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      YN = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      GN = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      oN = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      VN = "safari-extension",
      hN = "safari-web-extension",
      mN = /Minified React error #\d+;/i;

    function WN(TT, wT) {
      const NT = null === TT || void 0 === TT ? void 0 : TT.includes(VN),
        dT = !NT && (null === TT || void 0 === TT ? void 0 : TT.includes("safari-web-extension"));
      return NT || dT ? [(null === TT || void 0 === TT ? void 0 : TT.includes("@")) ? TT.split("@")[0] : TT, NT ? `${VN}:${wT}` : `${hN}:${wT}`] : [TT, wT]
    }
    const BN = 1024;

    function FN(TT) {
      let wT = [];
      TT.stacktrace ? wT = TT.stacktrace.split("\n").filter(((TT, wT) => wT % 2 === 0)) : TT.stack && (wT = TT.stack.split("\n"));
      const NT = wT.reduce(((wT, NT, dT) => {
        if (NT.length > BN) return wT;
        let yT, rT, xT, YT, GT;
        if (yT = xN.exec(NT)) {
          if (rT = yT[1], xT = yT[2], YT = yT[3], GT = yT[4], null === xT || void 0 === xT ? void 0 : xT.startsWith("eval")) {
            const TT = YN.exec(xT);
            TT && (xT = TT[1], YT = TT[2], GT = TT[3])
          }
          xT = (null === xT || void 0 === xT ? void 0 : xT.startsWith("address at ")) ? xT.substring(11) : xT, [rT, xT] = WN(rT, xT)
        } else if (yT = GN.exec(NT)) {
          if (rT = yT[1], xT = yT[3], YT = yT[4], GT = yT[5], xT && xT.includes(" > eval")) {
            const TT = oN.exec(xT);
            TT && (rT = rT || "eval", xT = TT[1], YT = TT[2])
          } else 0 === dT && !GT && kT(TT.columnNumber) && (GT = String(TT.columnNumber + 1));
          [rT, xT] = WN(rT, xT)
        }
        return (xT || rT) && wT.push(rN(xT, rT, YT ? Number(YT) : void 0, GT ? Number(GT) : void 0)), wT
      }), []);
      return mN.test(TT.message) ? NT.slice(1) : NT
    }

    function RN(TT) {
      return {
        frames: FN(TT)
      }
    }
    const SN = "http-request-start",
      AN = "http-request-end";
    var DN = class TT {
      constructor() {
        this.subscribers = []
      }
      subscribe(TT) {
        return this.subscribers.push(TT), {
          unsubscribe: () => this.unsubscribe(TT)
        }
      }
      unsubscribe(TT) {
        this.subscribers = this.subscribers.filter((wT => wT !== TT))
      }
      notify(TT) {
        this.subscribers.forEach((wT => wT(TT)))
      }
      first() {
        const wT = new TT,
          NT = TT => {
            wT.notify(TT), dT.unsubscribe()
          },
          dT = this.subscribe(NT),
          yT = wT.unsubscribe.bind(wT);
        return this.withUnsubscribeOverride(wT, yT, NT)
      }
      takeWhile(wT) {
        const NT = new TT,
          dT = TT => {
            wT(TT) ? NT.notify(TT) : NT.unsubscribe(dT)
          };
        this.subscribe(dT);
        const yT = NT.unsubscribe.bind(NT);
        return this.withUnsubscribeOverride(NT, yT, dT)
      }
      filter(wT) {
        const NT = new TT,
          dT = TT => {
            wT(TT) && NT.notify(TT)
          };
        this.subscribe(dT);
        const yT = NT.unsubscribe.bind(NT);
        return this.withUnsubscribeOverride(NT, yT, dT)
      }
      merge() {
        const wT = new TT,
          NT = [];
        for (var dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
        yT.forEach((TT => {
          const dT = TT.subscribe((TT => {
            wT.notify(TT)
          }));
          NT.push(dT)
        }));
        const xT = wT.unsubscribeAll.bind(wT);
        return wT.unsubscribe = () => {
          NT.forEach((TT => TT.unsubscribe())), xT()
        }, wT
      }
      withUnsubscribeOverride(TT, wT, NT) {
        return TT.unsubscribe = TT => {
          wT(TT), this.unsubscribe(NT)
        }, TT
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let MN = function(TT) {
      return TT.TRACE = "trace", TT.DEBUG = "debug", TT.INFO = "info", TT.LOG = "log", TT.WARN = "warn", TT.ERROR = "error", TT
    }({});
    const uN = "log",
      fN = ["trace", "debug", "info", "log", "warn", "error"];
    let kN, XN = !1;
    const UN = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      lN = "Error",
      bN = TT => TT.map((TT => bT(TT) ? jw(TT) : String(TT))).join(" ");

    function gN(TT) {
      let wT, NT, dT, yT, rT = [];
      if (qT(TT) && TT.error) wT = TT.error.message, NT = TT.error.name, rT = FN(TT.error);
      else if ((dT = zT(TT)) || sT(TT)) {
        const {
          name: yT,
          message: rT
        } = TT;
        NT = null !== yT && void 0 !== yT ? yT : dT ? "DOMError" : "DOMException", wT = rT ? `${NT}: ${rT}` : NT
      } else PT(TT) ? (NT = TT.name, wT = TT.message, rT = FN(TT)) : (bT(TT) || (yT = KT(TT))) && (NT = yT ? TT.constructor.name : void 0, wT = `Non-Error exception captured with keys: ${Object.keys(TT)}`);
      return [wT, NT, rT]
    }

    function eN(TT) {
      const [wT, NT, dT, yT, rT] = TT;
      let xT, YT, GT = [];
      const oT = fT(wT),
        VT = rN(NT, "?", dT, yT);
      return rT || !oT ? ([xT, YT, GT] = gN(null !== rT && void 0 !== rT ? rT : wT), 0 === GT.length && (GT = [VT])) : oT && ([xT, YT] = function(TT) {
        var wT, NT;
        const dT = TT.match(UN),
          yT = null !== (wT = null === dT || void 0 === dT ? void 0 : dT[1]) && void 0 !== wT ? wT : lN;
        return [null !== (NT = null === dT || void 0 === dT ? void 0 : dT[2]) && void 0 !== NT ? NT : TT, yT]
      }(wT), GT = [VT]), {
        value: xT,
        type: YT,
        stackFrames: GT
      }
    }

    function LN(TT, wT) {
      return PT(TT[0]) ? eN(TT) : {
        value: wT(TT)
      }
    }
    const EN = TT => TT.map((TT => {
      try {
        return String(TT)
      } catch (wT) {
        return ""
      }
    })).join(" ");
    var iN = class TT extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = dN, this.errorSerializer = EN
      }
      initialize() {
        var wT, NT;
        const dT = this.config.consoleInstrumentation,
          yT = (null === dT || void 0 === dT ? void 0 : dT.serializeErrors) || !!(null === dT || void 0 === dT ? void 0 : dT.errorSerializer);
        this.errorSerializer = yT ? null !== (wT = null === dT || void 0 === dT ? void 0 : dT.errorSerializer) && void 0 !== wT ? wT : bN : EN;
        const rT = null !== (NT = null === dT || void 0 === dT ? void 0 : dT.disabledLevels) && void 0 !== NT ? NT : TT.defaultDisabledLevels,
          xT = function(TT) {
            if (kN || (kN = new DN), !XN) {
              const wT = null !== TT && void 0 !== TT ? TT : TN;
              fN.forEach((TT => {
                console[TT] = function() {
                  for (var NT, dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
                  kN.notify({
                    type: "console",
                    level: TT,
                    args: yT
                  }), null === (NT = wT[TT]) || void 0 === NT || NT.apply(console, yT)
                }
              })), XN = !0
            }
            return kN
          }(this.unpatchedConsole);
        this.subscription = xT.subscribe((wT => {
          let {
            level: NT,
            args: yT
          } = wT;
          if (!rT.includes(NT)) try {
            if (NT !== MN.ERROR || (null === dT || void 0 === dT ? void 0 : dT.consoleErrorAsLog))
              if (NT === MN.ERROR && (null === dT || void 0 === dT ? void 0 : dT.consoleErrorAsLog)) {
                const {
                  value: wT,
                  type: dT,
                  stackFrames: rT
                } = LN(yT, this.errorSerializer);
                this.api.pushLog(wT ? [TT.consoleErrorPrefix + wT] : yT, {
                  level: NT,
                  context: {
                    value: null !== wT && void 0 !== wT ? wT : "",
                    type: null !== dT && void 0 !== dT ? dT : "",
                    stackFrames: (null === rT || void 0 === rT ? void 0 : rT.length) ? bN(rT) : ""
                  }
                })
              } else this.api.pushLog(yT, {
                level: NT
              });
            else {
              const {
                value: wT,
                type: NT,
                stackFrames: dT
              } = LN(yT, this.errorSerializer);
              if (wT && !NT && !dT) return void this.api.pushError(new Error(TT.consoleErrorPrefix + wT));
              this.api.pushError(new Error(TT.consoleErrorPrefix + wT), {
                type: NT,
                stackFrames: dT
              })
            }
          } catch (xT) {
            this.logError(xT)
          }
        }))
      }
      destroy() {
        var TT;
        null === (TT = this.subscription) || void 0 === TT || TT.unsubscribe(), this.subscription = void 0
      }
    };
    iN.defaultDisabledLevels = [MN.DEBUG, MN.TRACE, MN.LOG], iN.consoleErrorPrefix = "console.error: ";
    const cN = [];
    var KN = class extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = dN
      }
      initialize() {
        this.logDebug("Initializing"),
          function(TT) {
            const wT = window.onerror;
            window.onerror = function() {
              for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
              try {
                const {
                  value: wT,
                  type: NT,
                  stackFrames: yT
                } = eN(dT), rT = dT[4];
                if (wT) {
                  const dT = {
                    type: NT,
                    stackFrames: yT
                  };
                  null != rT && (dT.originalError = rT), TT.pushError(new Error(wT), dT)
                }
              } finally {
                null === wT || void 0 === wT || wT.apply(window, dT)
              }
            }
          }(this.api),
          function(TT) {
            const wT = wT => {
              var NT;
              let dT, yT, rT = wT;
              if (rT.reason) rT = wT.reason;
              else if (null === (NT = wT.detail) || void 0 === NT ? void 0 : NT.reason) {
                var xT;
                rT = null === (xT = wT.detail) || void 0 === xT ? void 0 : xT.reason
              }
              let YT = [];
              iT(rT) ? (dT = `Non-Error promise rejection captured with value: ${String(rT)}`, yT = "UnhandledRejection") : [dT, yT, YT] = gN(rT), dT && TT.pushError(new Error(dT), {
                type: yT,
                stackFrames: YT
              })
            };
            window.addEventListener("unhandledrejection", wT), cN.push(wT)
          }(this.api)
      }
    };
    const jN = "unknown";
    var PN = class extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = dN, this.waitingForActivation = !1, this.sendViewChangedEvent = TT => {
          var wT;
          if (this.waitingForActivation || document.prerendering) return;
          const NT = TT.view;
          if (NT && NT.name !== (null === (wT = this.notifiedView) || void 0 === wT ? void 0 : wT.name)) {
            var dT, yT, rT;
            const TT = null !== (dT = null === (yT = this.notifiedView) || void 0 === yT ? void 0 : yT.name) && void 0 !== dT ? dT : jN;
            this.notifiedView = NT, this.api.pushEvent(uw, {
              fromView: TT,
              toView: null !== (rT = NT.name) && void 0 !== rT ? rT : jN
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
    class qN {
      t;
      o = 0;
      i = [];
      l(TT) {
        if (TT.hadRecentInput) return;
        const wT = this.i[0],
          NT = this.i.at(-1);
        this.o && wT && NT && TT.startTime - NT.startTime < 1e3 && TT.startTime - wT.startTime < 5e3 ? (this.o += TT.value, this.i.push(TT)) : (this.o = TT.value, this.i = [TT]), this.t?.(TT)
      }
    }
    const zN = () => {
        const TT = performance.getEntriesByType("navigation")[0];
        if (TT && TT.responseStart > 0 && TT.responseStart < performance.now()) return TT
      },
      sN = TT => {
        if ("loading" === document.readyState) return "loading";
        const wT = zN();
        if (wT) {
          if (TT < wT.domInteractive) return "loading";
          if (0 === wT.domContentLoadedEventStart || TT < wT.domContentLoadedEventStart) return "dom-interactive";
          if (0 === wT.domComplete || TT < wT.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      aN = TT => {
        const wT = TT.nodeName;
        return 1 === TT.nodeType ? wT.toLowerCase() : wT.toUpperCase().replace(/^#/, "")
      },
      pN = TT => {
        let wT = "";
        try {
          for (; 9 !== TT?.nodeType;) {
            const NT = TT,
              dT = NT.id ? "#" + NT.id : [aN(NT), ...Array.from(NT.classList ?? []).sort()].join(".");
            if (wT.length + dT.length > 99) return wT || dT;
            if (wT = wT ? dT + ">" + wT : dT, NT.id) break;
            TT = NT.parentNode
          }
        } catch {}
        return wT
      },
      nN = new WeakMap;

    function vN(TT, wT) {
      let NT = nN.get(wT);
      return NT || (NT = new WeakMap, nN.set(wT, NT)), NT.get(TT) || NT.set(TT, new wT), NT.get(TT)
    }
    let JN = -1;
    const ON = () => JN,
      CN = TT => {
        addEventListener("pageshow", (wT => {
          wT.persisted && (JN = wT.timeStamp, TT(wT))
        }), !0)
      },
      ZN = (TT, wT, NT, dT) => {
        let yT, rT;
        return xT => {
          wT.value >= 0 && (xT || dT) && (rT = wT.value - (yT ?? 0), (rT || void 0 === yT) && (yT = wT.value, wT.delta = rT, wT.rating = ((TT, wT) => TT > wT[1] ? "poor" : TT > wT[0] ? "needs-improvement" : "good")(wT.value, NT), TT(wT)))
        }
      },
      IN = TT => {
        requestAnimationFrame((() => requestAnimationFrame((() => TT()))))
      },
      tN = () => zN()?.activationStart ?? 0;
    let QN = -1;
    const HN = new Set,
      Td = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      wd = TT => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === TT.type)
            for (const TT of HN) TT();
          isFinite(QN) || (QN = "visibilitychange" === TT.type ? TT.timeStamp : 0, removeEventListener("prerenderingchange", wd, !0))
        }
      },
      Nd = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (QN = 1 / 0), QN < 0) {
          const TT = tN(),
            wT = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((wT => "hidden" === wT.name && wT.startTime >= TT))?.startTime;
          QN = wT ?? Td(), addEventListener("visibilitychange", wd, !0), addEventListener("prerenderingchange", wd, !0), CN((() => {
            setTimeout((() => {
              QN = Td()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return QN
          },
          onHidden(TT) {
            HN.add(TT)
          }
        }
      },
      dd = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          NT = arguments.length > 2 ? arguments[2] : void 0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          yT = arguments.length > 4 ? arguments[4] : void 0,
          rT = arguments.length > 5 ? arguments[5] : void 0,
          xT = arguments.length > 6 ? arguments[6] : void 0;
        const YT = zN(),
          GT = YT?.navigationId || 0;
        let oT = "navigate";
        return NT ? oT = NT : ON() >= 0 ? oT = "back-forward-cache" : YT && (document.prerendering || tN() > 0 ? oT = "prerender" : document.wasDiscarded ? oT = "restore" : YT.type && (oT = YT.type.replace(/_/g, "-"))), {
          name: TT,
          value: wT,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: oT,
          navigationId: dT || GT,
          navigationInteractionId: yT,
          navigationURL: rT || YT?.name,
          navigationStartTime: xT || 0
        }
      },
      yd = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const dT = TT.filter((TT => PerformanceObserver.supportedEntryTypes.includes(TT)));
          if (dT.length > 0) {
            const TT = new PerformanceObserver((TT => {
              queueMicrotask((() => {
                const NT = TT.getEntries();
                dT.length > 1 && NT.sort(((TT, wT) => TT.startTime + TT.duration - (wT.startTime + wT.duration))), wT(NT)
              }))
            }));
            for (const wT of dT) TT.observe({
              type: wT,
              buffered: !0,
              ...NT
            });
            return TT
          }
        } catch {}
      },
      rd = TT => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && TT && TT.reportSoftNavs,
      xd = (TT, wT) => {
        if (TT.set(wT.navigationId, wT), TT.size > 2) {
          const wT = TT.keys().next().value;
          void 0 !== wT && TT.delete(wT)
        }
      },
      Yd = TT => {
        let wT = !1;
        return () => {
          wT || (TT(), wT = !0)
        }
      };
    class Gd {
      u
    }
    const od = TT => {
        document.prerendering ? addEventListener("prerenderingchange", TT, !0) : TT()
      },
      Vd = [1800, 3e3],
      hd = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = rd(wT);
        od((() => {
          const dT = vN(wT, Gd),
            yT = Nd();
          let rT, xT = dd("FCP");
          const YT = yd(["paint"], (TT => {
            for (const wT of TT) "first-contentful-paint" === wT.name && (YT.disconnect(), wT.startTime < yT.firstHiddenTime && (xT.value = Math.max(wT.startTime - tN(), 0), xT.entries.push(wT), xT.navigationId = wT.navigationId || xT.navigationId, rT(!0)))
          }));
          YT && (rT = ZN(TT, xT, Vd, wT.reportAllChanges), CN((NT => {
            xT = dd("FCP", -1, "back-forward-cache", xT.navigationId, xT.navigationInteractionId, xT.navigationURL, ON()), rT = ZN(TT, xT, Vd, wT.reportAllChanges), IN((() => {
              xT.value = performance.now() - NT.timeStamp, rT(!0)
            }))
          }))), NT && yd(["soft-navigation"], (NT => {
            NT.forEach((NT => {
              dT.u && NT.navigationId && xd(dT.u, NT);
              const yT = Math.max((NT.presentationTime || NT.paintTime || 0) - NT.startTime, 0);
              xT = dd("FCP", yT, "soft-navigation", NT.navigationId, NT.interactionId, NT.name, NT.startTime), rT = ZN(TT, xT, Vd, wT.reportAllChanges), rT(!0)
            }))
          }), wT)
        }))
      },
      md = [.1, .25],
      Wd = TT => TT.find((TT => 1 === TT.node?.nodeType)) || TT[0];
    let Bd = 0,
      Fd = 1 / 0,
      Rd = 0;
    const Sd = TT => {
      for (const wT of TT) wT.interactionId && (Fd = Math.min(Fd, wT.interactionId), Rd = Math.max(Rd, wT.interactionId), Bd = Rd ? (Rd - Fd) / 7 + 1 : 0)
    };
    let Ad;
    const Dd = () => Ad ? Bd : performance.interactionCount ?? 0;
    class Md {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Dd() - this.h
      }
      D() {
        this.h = Dd(), this.v.length = 0, this.p.clear()
      }
      S(TT) {
        const wT = this.T(),
          NT = Math.min(this.v.length - 1, Math.floor(wT / 50));
        return !wT || -1 !== NT || "soft-navigation" !== TT && "back-forward-cache" !== TT ? this.v[NT] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(TT) {
        if (this.m?.(TT), !TT.interactionId) return;
        const wT = this.v.at(-1);
        let NT = this.p.get(TT.interactionId);
        if (NT || this.v.length < 10 || TT.duration > wT.k) {
          if (NT ? TT.duration > NT.k ? (NT.entries = [TT], NT.k = TT.duration) : TT.duration === NT.k && TT.startTime === NT.entries[0].startTime && NT.entries.push(TT) : (NT = {
              id: TT.interactionId,
              entries: [TT],
              k: TT.duration
            }, this.p.set(NT.id, NT), this.v.push(NT)), this.v.sort(((TT, wT) => wT.k - TT.k)), this.v.length > 10) {
            const TT = this.v.splice(10);
            for (const wT of TT) this.p.delete(wT.id)
          }
          this.M?.(NT)
        }
      }
    }
    const ud = TT => {
        const wT = "requestIdleCallback" in globalThis ? 1e3 : 0,
          NT = globalThis.requestIdleCallback || setTimeout,
          dT = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) TT();
        else {
          const yT = Yd(TT);
          let rT = -1;
          const xT = () => {
            dT(rT), yT()
          };
          addEventListener("visibilitychange", xT, {
            once: !0,
            capture: !0
          }), rT = NT((() => {
            removeEventListener("visibilitychange", xT, {
              capture: !0
            }), yT()
          }), {
            timeout: wT
          })
        }
      },
      fd = [200, 500],
      kd = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = vN(wT = Object.assign({}, wT), Md);
        let dT = [],
          yT = [],
          rT = 0;
        const xT = new WeakMap,
          YT = new WeakMap;
        let GT = !1;
        const oT = () => {
            GT || (GT = !0, ud(VT))
          },
          VT = () => {
            const TT = new Set(NT.v.map((TT => xT.get(TT.entries[0])))),
              wT = yT.length - 10;
            yT = yT.filter(((NT, dT) => dT >= wT || TT.has(NT)));
            const YT = new Set;
            for (const NT of yT) {
              const TT = hT(NT.startTime, NT.processingEnd);
              for (const wT of TT) YT.add(wT)
            }
            const oT = dT.length - 10;
            dT = dT.filter(((TT, wT) => YT.has(TT) || wT >= oT && TT.startTime > rT)), GT = !1
          };
        NT.m = TT => {
          const NT = TT.startTime + TT.duration;
          let dT;
          rT = Math.max(rT, TT.processingEnd);
          for (let rT = yT.length - 1; rT >= 0; rT--) {
            const xT = yT[rT];
            if (Math.abs(NT - xT.renderTime) <= 8) {
              dT = xT, dT.startTime = Math.min(TT.startTime, dT.startTime), dT.processingStart = Math.min(TT.processingStart, dT.processingStart), dT.processingEnd = Math.max(TT.processingEnd, dT.processingEnd), wT.includeProcessedEventEntries && dT.entries.push(TT);
              break
            }
          }
          dT || (dT = {
            startTime: TT.startTime,
            processingStart: TT.processingStart,
            processingEnd: TT.processingEnd,
            renderTime: NT,
            entries: wT.includeProcessedEventEntries ? [TT] : []
          }, yT.push(dT)), TT.interactionId && xT.set(TT, dT), oT()
        }, NT.M = TT => {
          if (!YT.get(TT)) {
            const NT = TT.entries.find((TT => TT.target))?.target;
            if (NT) {
              const dT = wT.generateTarget?.(NT) ?? pN(NT);
              YT.set(TT, dT)
            } else {
              const wT = TT.entries.find((TT => TT.targetSelector))?.targetSelector;
              wT && YT.set(TT, wT)
            }
          }
        };
        const hT = (TT, wT) => {
          const NT = [];
          for (const yT of dT)
            if (!(yT.startTime + yT.duration < TT)) {
              if (yT.startTime > wT) break;
              NT.push(yT)
            } return NT
        };
        yd(["long-animation-frame"], (TT => {
            dT = dT.concat(TT), oT()
          }), wT),
          function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const NT = Nd();
            od((() => {
              "interactionCount" in performance || Ad || (Ad = yd(["event"], Sd, {
                durationThreshold: 0
              }));
              let dT, yT = dd("INP");
              const rT = vN(wT, Md),
                xT = (NT, xT, YT, GT, oT) => {
                  rT.D(), yT = dd("INP", -1, NT, xT, YT, GT, oT), dT = ZN(TT, yT, fd, wT.reportAllChanges)
                },
                YT = () => {
                  const TT = rT.S(yT.navigationType);
                  TT && TT.k !== yT.value && (yT.value = TT.k, yT.entries = TT.entries, dT())
                },
                GT = TT => {
                  YT(), dT(!0), xT("soft-navigation", TT.navigationId, TT.interactionId, TT.name, TT.startTime)
                },
                oT = function(TT) {
                  let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ud((() => {
                    for (const wT of TT) "soft-navigation" !== wT.entryType ? rT.l(wT) : GT(wT);
                    YT(), wT && dT(!0)
                  }))
                },
                VT = ["event", "first-input"];
              rd(wT) && VT.push("soft-navigation");
              const hT = yd(VT, oT, {
                ...wT,
                durationThreshold: wT.durationThreshold ?? 40
              });
              dT = ZN(TT, yT, fd, wT.reportAllChanges), hT && (NT.onHidden((() => {
                oT(hT.takeRecords(), !0)
              })), CN((() => {
                xT("back-forward-cache", yT.navigationId, yT.navigationInteractionId, yT.navigationURL, ON())
              })))
            }))
          }((wT => {
            TT((TT => {
              if (0 === TT.entries.length) {
                const wT = TT.navigationStartTime || 0,
                  NT = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: TT.value,
                    loadState: sN(wT)
                  };
                return Object.assign(TT, {
                  attribution: NT
                })
              }
              const wT = TT.entries[0],
                dT = xT.get(wT),
                yT = Math.max(dT.processingStart, wT.startTime),
                rT = Math.max(wT.startTime + wT.duration, yT),
                GT = Math.min(dT.processingEnd, rT),
                oT = dT.entries.sort(((TT, wT) => TT.processingStart - wT.processingStart)),
                VT = hT(wT.startTime, GT),
                mT = NT.p.get(wT.interactionId),
                WT = {
                  interactionTarget: YT.get(mT),
                  interactionType: wT.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: wT.startTime,
                  nextPaintTime: rT,
                  processedEventEntries: oT,
                  longAnimationFrameEntries: VT,
                  inputDelay: yT - wT.startTime,
                  processingDuration: GT - yT,
                  presentationDelay: rT - GT,
                  loadState: sN(wT.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (TT => {
                const wT = TT.interactionTime,
                  NT = TT.nextPaintTime;
                if (!TT.longAnimationFrameEntries?.length || !wT || !NT) return;
                const dT = TT.inputDelay,
                  yT = TT.processingDuration;
                let rT, xT, YT = 0,
                  GT = 0,
                  oT = 0,
                  VT = 0;
                for (const WT of TT.longAnimationFrameEntries) {
                  GT = GT + WT.startTime + WT.duration - WT.styleAndLayoutStart;
                  for (const TT of WT.scripts) {
                    const NT = TT.startTime + TT.duration;
                    if (NT < wT) continue;
                    const oT = NT - Math.max(wT, TT.startTime),
                      hT = TT.duration ? oT / TT.duration * TT.forcedStyleAndLayoutDuration : 0;
                    YT += oT - hT, GT += hT, oT > VT && (xT = TT.startTime < wT + dT ? "input-delay" : TT.startTime >= wT + dT + yT ? "presentation-delay" : "processing-duration", rT = TT, VT = oT)
                  }
                }
                const hT = TT.longAnimationFrameEntries.at(-1),
                  mT = hT ? hT.startTime + hT.duration : 0;
                mT >= wT + dT + yT && (oT = NT - mT), rT && xT && (TT.longestScript = {
                  entry: rT,
                  subpart: xT,
                  intersectingDuration: VT
                }), TT.totalScriptDuration = YT, TT.totalStyleAndLayoutDuration = GT, TT.totalPaintDuration = oT, TT.totalUnattributedDuration = NT - wT - YT - GT - oT
              })(WT), Object.assign(TT, {
                attribution: WT
              })
            })(wT))
          }), wT)
      };
    class Xd {
      m;
      u;
      l(TT) {
        this.m?.(TT)
      }
    }
    const Ud = [2500, 4e3];
    let ld = 50;
    const bd = [];
    yd(["resource"], (TT => {
      for (const wT of TT) bd.push(wT), bd.length > ld && bd.shift()
    }));
    const gd = [800, 1800],
      ed = TT => {
        document.prerendering ? od((() => ed(TT))) : "complete" !== document.readyState ? addEventListener("load", (() => ed(TT)), !0) : setTimeout(TT)
      },
      Ld = "load_state",
      Ed = "time_to_first_byte";
    var cd = class {
        constructor(TT, wT) {
          this.corePushMeasurement = TT, this.webVitalConfig = wT
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var TT;
          ! function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const NT = vN(wT = Object.assign({}, wT), qN),
              dT = new WeakMap;
            NT.t = TT => {
                if (TT?.sources?.length) {
                  const NT = Wd(TT.sources),
                    yT = NT?.node;
                  if (yT) {
                    const TT = wT.generateTarget?.(yT) ?? pN(yT);
                    dT.set(NT, TT)
                  }
                }
              },
              function(TT) {
                let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const NT = Nd();
                hd(Yd((() => {
                  let dT, yT = dd("CLS", 0);
                  const rT = vN(wT, qN),
                    xT = (NT, xT, YT, GT, oT) => {
                      yT = dd("CLS", 0, NT, xT, YT, GT, oT), rT.o = 0, dT = ZN(TT, yT, md, wT.reportAllChanges)
                    },
                    YT = function() {
                      let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      rT.o > yT.value && (yT.value = rT.o, yT.entries = rT.i), dT(TT)
                    },
                    GT = TT => {
                      YT(!0), xT("soft-navigation", TT.navigationId, TT.interactionId, TT.name, TT.startTime)
                    },
                    oT = TT => {
                      for (const wT of TT) "soft-navigation" !== wT.entryType ? rT.l(wT) : GT(wT);
                      YT()
                    },
                    VT = ["layout-shift"];
                  rd(wT) && VT.push("soft-navigation");
                  const hT = yd(VT, oT);
                  hT && (dT = ZN(TT, yT, md, wT.reportAllChanges), NT.onHidden((() => {
                    oT(hT.takeRecords()), dT(!0)
                  })), CN((() => {
                    xT("back-forward-cache", yT.navigationId, yT.navigationInteractionId, yT.navigationURL, ON()), IN(dT)
                  })), setTimeout(dT))
                })))
              }((wT => {
                TT((TT => {
                  let wT = {};
                  if (TT.entries.length) {
                    const NT = TT.entries.reduce(((TT, wT) => TT.value > wT.value ? TT : wT));
                    if (NT?.sources?.length) {
                      const TT = Wd(NT.sources);
                      TT && (wT = {
                        largestShiftTarget: dT.get(TT),
                        largestShiftTime: NT.startTime,
                        largestShiftValue: NT.value,
                        largestShiftSource: TT,
                        largestShiftEntry: NT,
                        loadState: sN(NT.startTime)
                      })
                    }
                  }
                  return Object.assign(TT, {
                    attribution: wT
                  })
                })(wT))
              }), wT)
          }((TT => {
            const {
              loadState: wT,
              largestShiftValue: NT,
              largestShiftTime: dT,
              largestShiftTarget: yT
            } = TT.attribution, rT = this.buildInitialValues(TT);
            this.addIfPresent(rT, "largest_shift_value", NT), this.addIfPresent(rT, "largest_shift_time", dT);
            const xT = this.buildInitialContext(TT);
            this.addIfPresent(xT, Ld, wT), this.addIfPresent(xT, "largest_shift_target", yT), this.pushMeasurement(rT, xT)
          }), {
            reportAllChanges: null === (TT = this.webVitalConfig) || void 0 === TT ? void 0 : TT.reportAllChanges
          })
        }
        measureFCP() {
          var TT;
          ! function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const NT = vN(wT = Object.assign({}, wT), Gd);
            rd(wT) && (NT.u = new Map), hd((wT => {
              TT((TT => {
                let wT = {
                  timeToFirstByte: 0,
                  firstByteToFCP: TT.value,
                  loadState: sN(ON())
                };
                if ("soft-navigation" !== TT.navigationType) {
                  if (TT.entries.length) {
                    const NT = zN(),
                      dT = TT.entries.at(-1);
                    if (NT) {
                      const yT = NT.responseStart,
                        rT = NT.activationStart || 0,
                        xT = Math.max(0, yT - rT);
                      wT = {
                        timeToFirstByte: xT,
                        firstByteToFCP: TT.value - xT,
                        loadState: sN(TT.entries[0].startTime),
                        navigationEntry: NT,
                        fcpEntry: dT
                      }
                    }
                  }
                } else {
                  const dT = NT.u?.get(TT.navigationId);
                  dT && (wT = {
                    timeToFirstByte: 0,
                    firstByteToFCP: TT.value,
                    loadState: "complete",
                    navigationEntry: dT
                  })
                }
                return Object.assign(TT, {
                  attribution: wT
                })
              })(wT))
            }), wT)
          }((TT => {
            const {
              firstByteToFCP: wT,
              timeToFirstByte: NT,
              loadState: dT
            } = TT.attribution, yT = this.buildInitialValues(TT);
            this.addIfPresent(yT, "first_byte_to_fcp", wT), this.addIfPresent(yT, Ed, NT);
            const rT = this.buildInitialContext(TT);
            this.addIfPresent(rT, Ld, dT), this.pushMeasurement(yT, rT)
          }), {
            reportAllChanges: null === (TT = this.webVitalConfig) || void 0 === TT ? void 0 : TT.reportAllChanges
          })
        }
        measureINP() {
          var TT;
          kd((TT => {
            var wT;
            const {
              interactionTime: NT,
              presentationDelay: dT,
              inputDelay: yT,
              processingDuration: rT,
              nextPaintTime: xT,
              loadState: YT,
              interactionTarget: GT,
              interactionType: oT,
              totalScriptDuration: VT,
              totalStyleAndLayoutDuration: hT,
              totalPaintDuration: mT,
              totalUnattributedDuration: WT,
              longestScript: BT
            } = TT.attribution, FT = this.buildInitialValues(TT);
            this.addIfPresent(FT, "interaction_time", NT), this.addIfPresent(FT, "presentation_delay", dT), this.addIfPresent(FT, "input_delay", yT), this.addIfPresent(FT, "processing_duration", rT), this.addIfPresent(FT, "next_paint_time", xT), this.addNumberIfDefined(FT, "total_script_duration", VT), this.addNumberIfDefined(FT, "total_style_and_layout_duration", hT), this.addNumberIfDefined(FT, "total_paint_duration", mT), this.addNumberIfDefined(FT, "total_unattributed_duration", WT), this.addNumberIfDefined(FT, "longest_script_intersecting_duration", null === BT || void 0 === BT ? void 0 : BT.intersectingDuration);
            const RT = this.buildInitialContext(TT);
            this.addIfPresent(RT, Ld, YT), this.addIfPresent(RT, "interaction_target", GT), this.addIfPresent(RT, "interaction_type", oT), this.addIfPresent(RT, "longest_script_subpart", null === BT || void 0 === BT ? void 0 : BT.subpart), this.addIfPresent(RT, "longest_script_invoker_type", null === BT || void 0 === BT ? void 0 : BT.entry.invokerType), (null === (wT = this.webVitalConfig) || void 0 === wT ? void 0 : wT.trackAttributionSources) && (this.addIfPresent(RT, "longest_script_invoker", null === BT || void 0 === BT ? void 0 : BT.entry.invoker), this.addIfPresent(RT, "longest_script_source_url", null === BT || void 0 === BT ? void 0 : BT.entry.sourceURL), this.addIfPresent(RT, "longest_script_source_function_name", null === BT || void 0 === BT ? void 0 : BT.entry.sourceFunctionName), this.addIfPresent(RT, "longest_script_source_char_position", void 0 !== (null === BT || void 0 === BT ? void 0 : BT.entry.sourceCharPosition) ? String(BT.entry.sourceCharPosition) : void 0)), this.pushMeasurement(FT, RT)
          }), {
            reportAllChanges: null === (TT = this.webVitalConfig) || void 0 === TT ? void 0 : TT.reportAllChanges
          })
        }
        measureLCP() {
          var TT;
          ! function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (wT = Object.assign({}, wT)).resourceBufferSize && (ld = wT.resourceBufferSize);
            const NT = vN(wT, Xd),
              dT = new WeakMap;
            rd(wT) && (NT.u = new Map), NT.m = TT => {
                const NT = TT.element;
                if (NT) {
                  const yT = wT.generateTarget?.(NT) ?? pN(NT);
                  dT.set(TT, yT)
                } else TT.id && dT.set(TT, `#${TT.id}`)
              },
              function(TT) {
                let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  NT = !1;
                const dT = rd(wT);
                od((() => {
                  let yT, rT = Nd(),
                    xT = dd("LCP");
                  const YT = vN(wT, Xd),
                    GT = (dT, YT, GT, oT, VT) => {
                      xT = dd("LCP", -1, dT, YT, GT, oT, VT), yT = ZN(TT, xT, Ud, wT.reportAllChanges), NT = !1, "soft-navigation" === dT && (rT = Nd(!0))
                    },
                    oT = TT => {
                      YT.u && TT.navigationId && xd(YT.u, TT), NT || yT(!0), GT("soft-navigation", TT.navigationId, TT.interactionId, TT.name, TT.startTime);
                      const wT = TT.getLargestInteractionContentfulPaint?.();
                      wT && VT([wT])
                    },
                    VT = TT => {
                      wT.reportAllChanges || dT || (TT = TT.slice(-1));
                      for (const wT of TT) {
                        if (!wT) continue;
                        if ("soft-navigation" === wT.entryType) {
                          oT(wT);
                          continue
                        }
                        let TT = 0,
                          NT = [],
                          dT = wT.startTime;
                        if ("largest-contentful-paint" === wT.entryType) TT = Math.max(wT.startTime - tN(), 0), YT.l(wT), NT = [wT];
                        else if ("interaction-contentful-paint" === wT.entryType) {
                          const yT = wT;
                          if (!xT.navigationId) continue;
                          if ("interactionId" in yT && yT.interactionId != xT.navigationInteractionId) continue;
                          dT = yT.largestContentfulPaint?.renderTime || 0, TT = Math.max(dT - wT.startTime, 0), yT.largestContentfulPaint && (YT.l(yT.largestContentfulPaint), NT = [yT.largestContentfulPaint])
                        }
                        dT < rT.firstHiddenTime && (xT.value = TT, xT.entries = NT, yT())
                      }
                    },
                    hT = ["largest-contentful-paint"];
                  dT && hT.push("interaction-contentful-paint", "soft-navigation");
                  const mT = yd(hT, VT);
                  if (mT) {
                    yT = ZN(TT, xT, Ud, wT.reportAllChanges);
                    const rT = ["keydown", "click", "visibilitychange"],
                      YT = TT => {
                        if (TT.isTrusted && !NT) {
                          const TT = xT.id;
                          ud((() => {
                            if (!NT) {
                              if (!dT) {
                                mT.disconnect();
                                for (const TT of rT) removeEventListener(TT, YT, {
                                  capture: !0
                                })
                              }
                              TT === xT.id && (NT = !0, yT(!0))
                            }
                          }))
                        }
                      };
                    for (const TT of rT) addEventListener(TT, YT, {
                      capture: !0
                    });
                    CN((dT => {
                      GT("back-forward-cache", xT.navigationId, xT.navigationInteractionId, xT.navigationURL, ON()), yT = ZN(TT, xT, Ud, wT.reportAllChanges), IN((() => {
                        xT.value = performance.now() - dT.timeStamp, NT = !0, yT(!0)
                      }))
                    }))
                  }
                }))
              }((wT => {
                TT((TT => {
                  let wT = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: TT.value
                  };
                  if (TT.entries.length) {
                    const yT = TT.entries.at(-1),
                      rT = TT => TT.name === yT.url && (TT.requestStart || TT.startTime) <= yT.startTime,
                      xT = yT.url && (bd.findLast(rT) || performance.getEntriesByType("resource").findLast(rT));
                    let YT;
                    wT.target = dT.get(yT), wT.lcpEntry = yT, yT.url && (wT.url = yT.url), xT && (wT.lcpResourceEntry = xT);
                    let GT = 0,
                      oT = 0;
                    if ("soft-navigation" !== TT.navigationType ? (YT = zN(), GT = YT?.activationStart ?? 0, oT = YT?.responseStart ?? 0) : (GT = TT.navigationStartTime || 0, YT = NT.u?.get(TT.navigationId)), YT) {
                      const NT = Math.max(0, oT - GT),
                        dT = Math.max(NT, xT ? (xT.requestStart || xT.startTime) - GT : 0),
                        yT = Math.min(TT.value, Math.max(dT, xT ? xT.responseEnd - GT : 0));
                      wT = {
                        ...wT,
                        timeToFirstByte: NT,
                        resourceLoadDelay: dT - NT,
                        resourceLoadDuration: yT - dT,
                        elementRenderDelay: TT.value - yT,
                        navigationEntry: YT
                      }
                    }
                  }
                  return Object.assign(TT, {
                    attribution: wT
                  })
                })(wT))
              }), wT)
          }((TT => {
            var wT;
            const {
              elementRenderDelay: NT,
              resourceLoadDelay: dT,
              resourceLoadDuration: yT,
              timeToFirstByte: rT,
              target: xT,
              url: YT,
              lcpResourceEntry: GT
            } = TT.attribution, oT = this.buildInitialValues(TT);
            this.addIfPresent(oT, "element_render_delay", NT), this.addIfPresent(oT, "resource_load_delay", dT), this.addIfPresent(oT, "resource_load_duration", yT), this.addIfPresent(oT, Ed, rT);
            const VT = this.buildInitialContext(TT);
            this.addIfPresent(VT, "element", xT), (null === (wT = this.webVitalConfig) || void 0 === wT ? void 0 : wT.trackAttributionSources) && (this.addIfPresent(VT, "resource_url", YT), this.addIfPresent(VT, "resource_delivery_type", null === GT || void 0 === GT ? void 0 : GT.deliveryType), this.addIfPresent(VT, "resource_initiator_type", null === GT || void 0 === GT ? void 0 : GT.initiatorType)), this.pushMeasurement(oT, VT)
          }), {
            reportAllChanges: null === (TT = this.webVitalConfig) || void 0 === TT ? void 0 : TT.reportAllChanges
          })
        }
        measureTTFB() {
          var TT;
          ! function(TT) {
            ! function(TT) {
              let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const NT = rd(wT);
              let dT = dd("TTFB"),
                yT = ZN(TT, dT, gd, wT.reportAllChanges);
              ed((() => {
                const rT = zN();
                if (rT) {
                  const xT = rT.responseStart;
                  dT.value = Math.max(xT - tN(), 0), dT.entries = [rT], yT(!0), CN((() => {
                    dT = dd("TTFB", 0, "back-forward-cache", dT.navigationId, dT.navigationInteractionId, dT.navigationURL, ON()), yT = ZN(TT, dT, gd, wT.reportAllChanges), yT(!0)
                  })), NT && yd(["soft-navigation"], (NT => {
                    NT.forEach((NT => {
                      NT.navigationId && (dT = dd("TTFB", 0, "soft-navigation", NT.navigationId, NT.interactionId, NT.name, NT.startTime), dT.entries = [NT], yT = ZN(TT, dT, gd, wT.reportAllChanges), yT(!0))
                    }))
                  }), wT)
                }
              }))
            }((wT => {
              TT((TT => {
                const wT = TT.entries[0];
                let NT = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: wT
                };
                if (TT.entries.length && wT instanceof PerformanceNavigationTiming) {
                  const dT = wT.activationStart || 0,
                    yT = Math.max((wT.workerStart || wT.fetchStart || 0) - dT, 0),
                    rT = Math.max(wT.domainLookupStart - dT, 0),
                    xT = Math.max(wT.connectStart - dT, 0),
                    YT = Math.max(wT.connectEnd - dT, 0);
                  NT = {
                    waitingDuration: yT,
                    cacheDuration: rT - yT,
                    dnsDuration: xT - rT,
                    connectionDuration: YT - xT,
                    requestDuration: TT.value - YT,
                    navigationEntry: wT
                  }
                }
                return Object.assign(TT, {
                  attribution: NT
                })
              })(wT))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((TT => {
            const {
              dnsDuration: wT,
              connectionDuration: NT,
              requestDuration: dT,
              waitingDuration: yT,
              cacheDuration: rT
            } = TT.attribution, xT = this.buildInitialValues(TT);
            this.addIfPresent(xT, "dns_duration", wT), this.addIfPresent(xT, "connection_duration", NT), this.addIfPresent(xT, "request_duration", dT), this.addIfPresent(xT, "waiting_duration", yT), this.addIfPresent(xT, "cache_duration", rT);
            const YT = this.buildInitialContext(TT);
            this.pushMeasurement(xT, YT)
          }), {
            reportAllChanges: null === (TT = this.webVitalConfig) || void 0 === TT ? void 0 : TT.reportAllChanges
          })
        }
        buildInitialValues(TT) {
          return {
            [TT.name.toLowerCase()]: TT.value,
            delta: TT.delta
          }
        }
        buildInitialContext(TT) {
          var wT;
          const NT = null !== (wT = Tw("com.grafana.faro.lastNavigationId", tT)) && void 0 !== wT ? wT : jN;
          return {
            id: TT.id,
            rating: TT.rating,
            navigation_type: TT.navigationType,
            navigation_entry_id: NT
          }
        }
        pushMeasurement(TT, wT) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: TT
          }, {
            context: wT
          })
        }
        addIfPresent(TT, wT, NT) {
          NT && (TT[wT] = NT)
        }
        addNumberIfDefined(TT, wT, NT) {
          void 0 !== NT && (TT[wT] = NT)
        }
      },
      Kd = class extends NN {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = dN
        }
        initialize() {
          this.logDebug("Initializing"), new cd(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const jd = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Pd() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const wT of TT)
        if ("traceparent" === wT.name) {
          if (!jd.test(wT.description)) continue;
          const [, TT, NT] = wT.description.split("-");
          if (null != TT && null != NT) return {
            traceId: TT,
            spanId: NT
          };
          break
        }
    }

    function qd(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: NT,
        monoNow: dT
      } = wT;
      return Math.min(NT, NT - (dT - TT))
    }

    function zd(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [NT, dT] of Object.entries(wT)) {
        const wT = TT[NT];
        return null != wT && (eT(dT) ? dT.includes(wT) : wT === dT)
      }
      return !0
    }

    function sd(TT) {
      const {
        connectEnd: wT,
        connectStart: NT,
        decodedBodySize: dT,
        domainLookupEnd: yT,
        domainLookupStart: rT,
        duration: xT,
        encodedBodySize: YT,
        fetchStart: GT,
        initiatorType: oT,
        name: VT,
        nextHopProtocol: hT,
        redirectEnd: mT,
        redirectStart: WT,
        renderBlockingStatus: BT,
        requestStart: FT,
        responseEnd: RT,
        responseStart: ST,
        responseStatus: AT,
        secureConnectionStart: DT,
        transferSize: MT,
        workerStart: uT
      } = TT;
      return {
        name: VT,
        httpHost: nd(VT),
        duration: vd(xT),
        tcpHandshakeTime: vd(wT - NT),
        dnsLookupTime: vd(yT - rT),
        tlsNegotiationTime: vd(wT - DT),
        responseStatus: vd(AT),
        redirectTime: vd(mT - WT),
        requestTime: vd(ST - FT),
        responseTime: vd(RT - ST),
        fetchTime: vd(RT - GT),
        serviceWorkerTime: vd(uT > 0 ? GT - uT : 0),
        decodedBodySize: vd(dT),
        encodedBodySize: vd(YT),
        cacheHitStatus: function() {
          let TT = "fullLoad";
          0 === MT ? dT > 0 && (TT = "cache") : null != AT ? 304 === AT && (TT = "conditionalFetch") : YT > 0 && MT < YT && (TT = "conditionalFetch");
          return TT
        }(),
        renderBlockingStatus: vd(BT),
        protocol: hT,
        initiatorType: oT,
        visibilityState: document.visibilityState,
        ttfb: vd(ST - FT),
        transferSize: vd(MT)
      }
    }

    function pd(TT) {
      const {
        activationStart: wT,
        domComplete: NT,
        domContentLoadedEventEnd: dT,
        domContentLoadedEventStart: yT,
        domInteractive: rT,
        fetchStart: xT,
        loadEventEnd: YT,
        loadEventStart: GT,
        responseStart: oT,
        type: VT
      } = TT, hT = function() {
        var TT;
        return null != (null === (TT = performance.timing) || void 0 === TT ? void 0 : TT.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Vw(Vw({}, sd(TT)), {}, {
        pageLoadTime: vd(NT - xT),
        documentParsingTime: vd(hT ? rT - hT : null),
        domProcessingTime: vd(NT - rT),
        domContentLoadHandlerTime: vd(dT - yT),
        onLoadTime: vd(YT - GT),
        ttfb: vd(Math.max(oT - (null !== wT && void 0 !== wT ? wT : 0), 0)),
        type: VT
      })
    }

    function nd(TT) {
      try {
        return new URL(TT).host || jN
      } catch (wT) {
        return jN
      }
    }

    function vd(TT) {
      return null == TT ? jN : "number" === typeof TT ? Math.round(TT > 0 ? TT : 0).toString() : TT.toString()
    }
    const Jd = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Od(TT, wT, NT, dT, yT, rT, xT) {
      try {
        var YT = TT[rT](xT),
          GT = YT.value
      } catch (TT) {
        return void NT(TT)
      }
      YT.done ? wT(GT) : Promise.resolve(GT).then(dT, yT)
    }

    function Cd(TT) {
      return function() {
        var wT = this,
          NT = arguments;
        return new Promise((function(dT, yT) {
          var rT = TT.apply(wT, NT);

          function xT(TT) {
            Od(rT, dT, yT, xT, YT, "next", TT)
          }

          function YT(TT) {
            Od(rT, dT, yT, xT, YT, "throw", TT)
          }
          xT(void 0)
        }))
      }
    }
    const Zd = new DN;
    var Id = class extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = dN
      }
      initialize() {
        var TT = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let wT = !1;
        const NT = () => {
          ! function(TT) {
            if ("complete" === document.readyState) TT();
            else {
              const wT = () => {
                "complete" === document.readyState && (TT(), document.removeEventListener("readystatechange", wT))
              };
              document.addEventListener("readystatechange", wT)
            }
          }(Cd((function*() {
            if (wT) return;
            const NT = TT.api.pushEvent,
              {
                faroNavigationId: dT
              } = yield function(TT) {
                let wT;
                const NT = new Promise((TT => {
                  wT = TT
                }));
                return new PerformanceObserver((NT => {
                  var dT;
                  const [yT] = NT.getEntries();
                  if (null == yT || ZT(yT.name)) return;
                  const rT = yT.toJSON();
                  let xT = Pd(null === rT || void 0 === rT ? void 0 : rT.serverTiming);
                  const YT = null !== (dT = Tw("com.grafana.faro.lastNavigationId", tT)) && void 0 !== dT ? dT : jN,
                    GT = Vw(Vw({}, pd(rT)), {}, {
                      faroNavigationId: Sw(),
                      faroPreviousNavigationId: YT
                    });
                  ww("com.grafana.faro.lastNavigationId", GT.faroNavigationId, tT), TT("faro.performance.navigation", GT, void 0, {
                    spanContext: xT,
                    timestampOverwriteMs: qd(rT.startTime)
                  }), wT(GT)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), NT
              }(NT);
            wT || null == dT || function(TT, wT, NT, dT) {
              const yT = dT.trackResources;
              new PerformanceObserver((dT => {
                const rT = dT.getEntries(),
                  xT = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const YT of rT) {
                  if (ZT(YT.name)) continue;
                  null === NT || void 0 === NT || NT.notify({
                    type: "resource"
                  });
                  const dT = YT.toJSON();
                  let rT = Pd(null === dT || void 0 === dT ? void 0 : dT.serverTiming);
                  (null == yT && zd(dT, Jd) || yT) && wT("faro.performance.resource", Vw(Vw({}, sd(dT)), {}, {
                    faroNavigationId: TT,
                    faroResourceId: Sw()
                  }), void 0, {
                    spanContext: rT,
                    timestampOverwriteMs: qd(dT.startTime, xT)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(dT, NT, Zd, TT.config)
          })))
        };
        this.cancelInitialization = () => {
          wT = !0, document.removeEventListener("prerenderingchange", NT)
        }, document.prerendering ? document.addEventListener("prerenderingchange", NT, {
          once: !0
        }) : NT()
      }
      destroy() {
        var TT;
        null === (TT = this.cancelInitialization) || void 0 === TT || TT.call(this), this.cancelInitialization = void 0
      }
    };
    const td = "data-faro-user-action-name",
      Qd = td.replace(/-name$/, "-timeout"),
      Hd = 1e3;

    function Ty(TT) {
      return `data-${(TT.startsWith("data-")?TT.slice(5):TT).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function wy(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw;
      if (void 0 === TT) return wT;
      let dT = NaN;
      try {
        dT = "string" === typeof TT && "" === TT.trim() ? NaN : Number(TT)
      } catch (yT) {}
      return !Number.isFinite(dT) || dT <= 0 ? (NT(`initialActivityTimeout must be a finite number greater than zero; using ${wT} ms`), wT) : dT > 1e3 ? (NT(`initialActivityTimeout cannot exceed ${Hd} ms; clamping to the maximum`), Hd) : dT
    }

    function Ny(TT, wT, NT) {
      return void 0 !== TT && window.clearTimeout(TT), window.setTimeout((() => {
        wT()
      }), NT)
    }

    function dy(TT) {
      return TT.type === AN
    }
    let yy, ry;

    function xy() {
      return yy || (yy = new DN), ry || (ry = new MutationObserver(((TT, wT) => {
        yy.notify({
          type: "dom-mutation"
        })
      })), ry.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), yy
    }
    const Yy = "fetch",
      Gy = "xhr";
    let oy, Vy, hy, my, Wy = !1;

    function By() {
      if (oy) return oy;

      function TT(TT) {
        oy.notify({
          type: SN,
          request: TT
        })
      }

      function wT(TT) {
        oy.notify({
          type: AN,
          request: TT
        })
      }
      return oy = new DN, Wy || (! function(TT) {
        let {
          onRequestEnd: wT,
          onRequestStart: NT
        } = TT;
        hy || (hy = window.fetch);
        window.fetch = function() {
          var TT, dT;
          const yT = null !== (TT = IT(arguments[0])) && void 0 !== TT ? TT : "",
            rT = ZT(yT),
            xT = (null !== (dT = arguments[1]) && void 0 !== dT ? dT : {}).method,
            YT = Sw();
          return rT || NT({
            url: yT,
            method: xT,
            requestId: YT,
            apiType: Yy
          }), hy.apply(this, arguments).then((TT => (rT || wT({
            url: yT,
            method: xT,
            requestId: YT,
            apiType: Yy
          }), TT))).catch((TT => {
            throw rT || wT({
              url: yT,
              method: xT,
              requestId: YT,
              apiType: Yy
            }), TT
          }))
        }
      }({
        onRequestStart: TT,
        onRequestEnd: wT
      }), function(TT) {
        let {
          onRequestStart: wT,
          onRequestEnd: NT
        } = TT;
        Vy || (Vy = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const TT = arguments[1],
            dT = ZT(TT),
            yT = arguments[0],
            rT = Sw();
          this.addEventListener("loadstart", (function() {
            dT || wT({
              url: TT,
              method: yT,
              requestId: rT,
              apiType: Gy
            })
          })), this.addEventListener("load", (function() {
            dT || NT({
              url: TT,
              method: yT,
              requestId: rT,
              apiType: Gy
            })
          })), this.addEventListener("error", (function() {
            dT || NT({
              url: TT,
              method: yT,
              requestId: rT,
              apiType: Gy
            })
          })), this.addEventListener("abort", (function() {
            dT || NT({
              url: TT,
              method: yT,
              requestId: rT,
              apiType: Gy
            })
          })), Vy.apply(this, arguments)
        }
      }({
        onRequestStart: TT,
        onRequestEnd: wT
      }), Wy = !0), oy
    }
    let Fy, Ry = !1;
    let Sy = function(TT) {
      return TT[TT.Started = 0] = "Started", TT[TT.Halted = 1] = "Halted", TT[TT.Cancelled = 2] = "Cancelled", TT[TT.Ended = 3] = "Ended", TT
    }({});
    var Ay = class {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = TT, this.logDebug = wT, this.initialActivityTimeout = NT, this.http = By(), this.dom = xy(), this.perf = (my || (my = new DN), Ry || (Fy = Zd.subscribe((TT => {
          "resource" === TT.type && my.notify({
            type: "resource-entry"
          })
        })), Ry = !0), my), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new DN).merge(this.http, this.dom, this.perf).takeWhile((() => [Sy.Started, Sy.Halted].includes(this.userAction.getState()))).filter((TT => !!(this.userAction.getState() !== Sy.Halted || dy(TT) && this.runningRequests.has(TT.request.requestId)))).subscribe((TT => {
          (function(TT) {
            return TT.type === SN
          })(TT) && this.runningRequests.set(TT.request.requestId, TT.request), dy(TT) && this.runningRequests.delete(TT.request.requestId), dy(TT) ? this.userAction.getState() === Sy.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((TT => [Sy.Ended, Sy.Cancelled].includes(TT))).first().subscribe((() => this.cleanup())), this.startupTid = Ny(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Sy.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Sy.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ny(this.haltTid, (() => {
          this.userAction.getState() === Sy.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var TT, wT;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (TT = this.allMonitorsSub) || void 0 === TT || TT.unsubscribe(), null === (wT = this.stateSub) || void 0 === wT || wT.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(TT) {
        void 0 !== TT && window.clearTimeout(TT)
      }
    };

    function Dy(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw;
      var NT;
      const {
        api: dT,
        config: yT,
        internalLogger: rT
      } = TT, xT = wy(null === (NT = yT.userActionsInstrumentation) || void 0 === NT ? void 0 : NT.initialActivityTimeout, 100, wT);
      return {
        processUserEvent: function(TT) {
          var wT, NT;
          const rT = null !== (wT = null === (NT = yT.userActionsInstrumentation) || void 0 === NT ? void 0 : NT.dataAttributeName) && void 0 !== wT ? wT : td,
            xT = TT.target;
          if (!(xT instanceof Element)) return;
          const YT = function(TT, wT) {
              let NT = TT;
              for (; NT;) {
                if (NT.hasAttribute(wT)) return NT;
                NT = NT.parentElement
              }
              return null
            }(xT, Ty(rT)),
            GT = function(TT, wT) {
              if (!TT) return;
              const NT = function(TT) {
                  return Ty(TT).slice(5).replace(/-(.)/g, ((TT, wT) => wT.toUpperCase()))
                }(wT),
                dT = TT.dataset;
              for (const yT in dT)
                if (yT === NT) return dT[yT]
            }(YT, rT);
          if (!YT || !GT) return;
          const oT = function(TT, wT) {
            const NT = TT.getAttribute(function(TT) {
              const wT = Ty(TT);
              return wT.endsWith("-name") ? `${wT.slice(0,-5)}-timeout` : `${wT}-timeout`
            }(wT));
            return null === NT ? void 0 : Number(NT)
          }(YT, rT);
          dT.startUserAction(GT, {}, {
            triggerName: TT.type,
            initialActivityTimeout: oT
          })
        },
        processUserActionStarted: function(TT, NT) {
          const dT = TT,
            yT = wy(NT, xT, wT);
          new Ay(dT, rT.debug, yT).attach()
        }
      }
    }
    const My = "user_action_start",
      uy = {
        Normal: "normal",
        Critical: "critical"
      };
    var fy = class {
        constructor() {
          this.buffer = []
        }
        addItem(TT) {
          this.buffer.push(TT)
        }
        flushBuffer(TT) {
          if (gT(TT))
            for (const wT of this.buffer) TT(wT);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      ky = class extends DN {
        constructor(TT) {
          let {
            name: wT,
            parentId: NT,
            trigger: dT,
            transports: yT,
            attributes: rT,
            trackUserActionsExcludeItem: xT,
            importance: YT = uy.Normal,
            pushEvent: GT
          } = TT;
          super(), this.name = wT, this.attributes = rT, this.id = Sw(), this.trigger = dT, this.parentId = null !== NT && void 0 !== NT ? NT : this.id, this.trackUserActionsExcludeItem = xT, this.importance = YT, this._pushEvent = GT, this._itemBuffer = new fy, this._transports = yT, this._state = 0, this._start()
        }
        addItem(TT) {
          return 0 === this._state && (this._itemBuffer.addItem(TT), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = mw(), this._startTimeMono = Ww())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((TT => {
            this._transports.execute(TT)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const TT = mw(),
            wT = Ww() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((TT => {
            if (function(TT, wT) {
                return (null === wT || void 0 === wT ? void 0 : wT(TT)) || "measurement" === TT.type && "web-vitals" === TT.payload.type
              }(TT, this.trackUserActionsExcludeItem)) return void this._transports.execute(TT);
            const wT = Hw(Hw({}, TT), {}, {
              payload: Hw(Hw({}, TT.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(wT)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Hw({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: TT.toString(),
            userActionDuration: wT.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Pw(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: TT => (TT.action = {
              id: this.id,
              name: this.name
            }, TT)
          })
        }
        getState() {
          return this._state
        }
      };
    const Xy = new DN;

    function Uy(TT, wT) {
      return !!TT && (0 === (null === TT || void 0 === TT ? void 0 : TT.getState()) && (TT.addItem(wT), !0))
    }
    var ly = class extends NN {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = dN
        }
        initialize() {
          const {
            processUserEvent: TT,
            processUserActionStarted: wT
          } = Dy(FT, (TT => this.logWarn(TT)));
          this._processUserEvent = TT, this._processKeydown = wT => {
            [" ", "Enter"].includes(wT.key) && TT(wT)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Xy.subscribe((TT => {
            let {
              type: NT,
              userAction: dT,
              initialActivityTimeout: yT
            } = TT;
            "user_action_start" === NT && wT(dT, yT)
          }))
        }
        destroy() {
          var TT;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (TT = this._userActionSub) || void 0 === TT || TT.unsubscribe()
        }
      },
      by = class extends NN {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = dN, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(TT) {
          const wT = {
            blockedURI: TT.blockedURI,
            columnNumber: TT.columnNumber,
            disposition: TT.disposition,
            documentURI: TT.documentURI,
            effectiveDirective: TT.effectiveDirective,
            lineNumber: TT.lineNumber,
            originalPolicy: TT.originalPolicy,
            referrer: TT.referrer,
            sample: TT.sample,
            sourceFile: TT.sourceFile,
            statusCode: TT.statusCode,
            violatedDirective: TT.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Pw(wT))
        }
      };
    var gy = class extends DN {
      constructor(TT, wT) {
        var NT, dT, yT, rT;
        super(), this._tracking = !1, this.eventsObservable = TT, this._options = {
          inactivityMs: null !== (NT = null === wT || void 0 === wT ? void 0 : wT.inactivityMs) && void 0 !== NT ? NT : 100,
          drainTimeoutMs: null !== (dT = null === wT || void 0 === wT ? void 0 : wT.drainTimeoutMs) && void 0 !== dT ? dT : 1e4,
          isOperationStart: null !== (yT = null === wT || void 0 === wT ? void 0 : wT.isOperationStart) && void 0 !== yT ? yT : () => {},
          isOperationEnd: null !== (rT = null === wT || void 0 === wT ? void 0 : wT.isOperationEnd) && void 0 !== rT ? rT : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((TT => {
          var wT;
          this._lastEventTime = Ww(), null === (wT = this._currentEvents) || void 0 === wT || wT.push(TT);
          const NT = this._options.isOperationStart(TT);
          var dT;
          NT && (null === (dT = this._activeOperations) || void 0 === dT || dT.set(NT, !0));
          const yT = this._options.isOperationEnd(TT);
          var rT;
          yT && (null === (rT = this._activeOperations) || void 0 === rT || rT.delete(yT));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Ww(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let TT;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), TT = this.hasActiveOperations() ? Ww() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: TT
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = ey(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = ey(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(TT) {
        TT && clearTimeout(TT)
      }
    };

    function ey(TT, wT, NT) {
      return TT && clearTimeout(TT), TT = setTimeout((() => {
        wT()
      }), NT)
    }
    let Ly;
    const Ey = new Set,
      iy = new Map;
    let cy, Ky, jy, Py, qy, zy, sy, ay, py = !1;
    var ny = class extends NN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = dN
      }
      initialize() {
        const TT = By(),
          wT = xy(),
          NT = function() {
            function TT(TT, wT) {
              const NT = null !== wT && void 0 !== wT ? wT : location.href;
              NT !== Ky && (cy.notify({
                type: "url-change",
                from: Ky,
                to: NT,
                trigger: TT
              }), Ky = NT)
            }
            if (cy || (cy = new DN, Ky = location.href), !py)
              if ("navigation" in window && "NavigateEvent" in window) {
                sy = wT => {
                  try {
                    const NT = null === wT || void 0 === wT ? void 0 : wT.destination;
                    (null === NT || void 0 === NT ? void 0 : NT.sameDocument) && "string" === typeof NT.url && TT("navigate", NT.url)
                  } catch (NT) {}
                }, window.navigation.addEventListener("navigate", sy);
                const wT = window.NavigateEvent;
                wT && wT.prototype && "function" === typeof wT.prototype.intercept && (ay || (ay = wT.prototype.intercept), wT.prototype.intercept = function(wT) {
                  try {
                    const wT = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      NT = null === this || void 0 === this ? void 0 : this.destination;
                    wT && NT && !1 === NT.sameDocument && "string" === typeof NT.url && TT("navigate-intercept", NT.url)
                  } catch (NT) {}
                  return ay.call(this, wT)
                }), py = !0
              } else jy || (jy = window.history.pushState), window.history.pushState = function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                const yT = jy.apply(window.history, NT);
                return TT("pushState"), yT
              }, Py || (Py = window.history.replaceState), window.history.replaceState = function() {
                for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
                const yT = Py.apply(window.history, NT);
                return TT("replaceState"), yT
              }, qy = () => TT("popstate"), zy = () => TT("hashchange"), window.addEventListener("popstate", qy), window.addEventListener("hashchange", zy), py = !0;
            return cy
          }(),
          dT = (yT = ["pointerdown", "keydown"], Ly || (Ly = new DN), yT.forEach((TT => {
            if (!Ey.has(TT)) {
              const wT = () => {
                Ly.notify({
                  type: "interaction",
                  name: TT
                })
              };
              window.addEventListener(TT, wT), Ey.add(TT), iy.set(TT, wT)
            }
          })), Ly);
        var yT;
        const rT = new gy((new DN).merge(TT, wT, NT), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: TT => function(TT) {
            return TT.type === SN
          }(TT) ? TT.request.requestId : void 0,
          isOperationEnd: TT => function(TT) {
            return TT.type === AN
          }(TT) ? TT.request.requestId : void 0
        });
        rT.filter((TT => "tracking-ended" === TT.message)).subscribe((TT => {
          var wT, NT;
          if ((null === (wT = TT.events) || void 0 === wT ? void 0 : wT.some((TT => "url-change" === TT.type))) && (null === (NT = TT.events) || void 0 === NT ? void 0 : NT.some((TT => "dom-mutation" === TT.type)))) {
            var dT;
            const wT = null === (dT = TT.events) || void 0 === dT ? void 0 : dT.find((TT => "url-change" === TT.type));
            FT.api.pushEvent("faro.navigation", {
              fromUrl: null === wT || void 0 === wT ? void 0 : wT.from,
              toUrl: null === wT || void 0 === wT ? void 0 : wT.to,
              sameDocument: String(!0),
              duration: TT.duration
            })
          }
        })), dT.subscribe((() => {
          rT.startTracking()
        }))
      }
    };

    function vy() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const wT = [new ly, new KN, new Kd, new yN, new PN, new ny];
      return !1 !== TT.enablePerformanceInstrumentation && wT.unshift(new Id), !1 !== TT.enableContentSecurityPolicyInstrumentation && wT.push(new by), !1 !== TT.captureConsole && wT.push(new iN), wT
    }
    var Jy = NT(9122);
    let Oy, Cy;

    function Zy() {
      const TT = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Oy === TT && Cy || (Cy = new Jy.UAParser(TT).getResult(), Oy = TT), Cy
    }
    const Iy = () => {
        const {
          browser: TT,
          os: wT,
          ua: NT
        } = Zy(), {
          name: dT,
          version: yT
        } = TT, {
          name: rT,
          version: xT
        } = wT, YT = navigator.language, GT = NT.includes("Mobi"), oT = function() {
          if (!dT || !yT) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== dT && void 0 !== dT ? dT : jN,
            version: null !== yT && void 0 !== yT ? yT : jN,
            os: `${null!==rT&&void 0!==rT?rT:jN} ${null!==xT&&void 0!==xT?xT:jN}`,
            userAgent: null !== NT && void 0 !== NT ? NT : jN,
            language: null !== YT && void 0 !== YT ? YT : jN,
            mobile: GT,
            brands: null !== oT && void 0 !== oT ? oT : jN,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ty = () => {
        const {
          name: TT,
          version: wT
        } = Zy().os;
        if (!TT && !wT) return {};
        const NT = {};
        return TT && (NT.name = TT), wT && (NT.version = wT), {
          os: NT
        }
      };

    function Qy(TT) {
      var wT, NT, dT;
      return {
        id: null !== (wT = null === (NT = FT.config) || void 0 === NT || null === (NT = NT.sessionTracking) || void 0 === NT || null === (dT = NT.generateSessionId) || void 0 === dT ? void 0 : dT.call(NT)) && void 0 !== wT ? wT : Sw(),
        attributes: TT
      }
    }
    const Hy = () => ({
      sdk: {
        name: "faro-web",
        version: dN
      }
    });
    var Tr = class extends wN {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let wr = function(TT) {
      return TT.EXCEPTION = "exception", TT.LOG = "log", TT.MEASUREMENT = "measurement", TT.TRACE = "trace", TT.EVENT = "event", TT
    }({});
    const Nr = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function dr(TT, wT) {
      var NT, dT;
      if (void 0 === wT) return TT;
      if (void 0 === TT) return {
        resourceSpans: wT
      };
      const yT = null === (NT = TT.resourceSpans) || void 0 === NT ? void 0 : NT[0];
      if (void 0 === yT) return TT;
      const rT = (null === yT || void 0 === yT ? void 0 : yT.scopeSpans) || [],
        xT = (null === wT || void 0 === wT || null === (dT = wT[0]) || void 0 === dT ? void 0 : dT.scopeSpans) || [];
      return Hw(Hw({}, TT), {}, {
        resourceSpans: [Hw(Hw({}, yT), {}, {
          scopeSpans: [...rT, ...xT]
        })]
      })
    }

    function yr(TT) {
      let wT = {
        meta: {}
      };
      return void 0 !== TT[0] && (wT.meta = TT[0].meta), TT.forEach((TT => {
        switch (TT.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const NT = Nr[TT.type],
              dT = wT[NT];
            wT = Hw(Hw({}, wT), {}, {
              [NT]: void 0 === dT ? [TT.payload] : [...dT, TT.payload]
            });
            break
          }
          case "trace":
            wT = Hw(Hw({}, wT), {}, {
              traces: dr(wT.traces, TT.payload.resourceSpans)
            })
        }
      })), wT
    }
    var rr = class extends Tr {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = TT, this.name = "@grafana/faro-web-sdk:transport-console", this.version = dN
      }
      send(TT) {
        var wT;
        return this.unpatchedConsole[null !== (wT = this.options.level) && void 0 !== wT ? wT : MN.DEBUG]("New event", yr([TT]))
      }
    };
    const xr = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Yr = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Gr = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      or = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Vr = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      hr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function mr(TT) {
      let {
        weekday: wT,
        day: NT,
        month: dT,
        year: yT,
        hour: rT,
        minute: xT,
        second: YT
      } = TT;
      if (yT < 1900 || NT < 1 || rT > 23 || xT > 59 || YT > 60) return;
      const GT = 60 === YT,
        oT = new Date(0);
      return oT.setUTCFullYear(yT, dT, NT), oT.setUTCHours(rT, xT, GT ? 59 : YT, 0), oT.getUTCDay() === wT && oT.getUTCDate() === NT && oT.getUTCMonth() === dT && oT.getUTCFullYear() === yT && oT.getUTCHours() === rT && oT.getUTCMinutes() === xT && oT.getUTCSeconds() === (GT ? 59 : YT) ? oT.getTime() + (GT ? 1e3 : 0) : void 0
    }
    var Wr = class {
      constructor(TT) {
        this.options = TT, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var TT = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const wT = this.sequence++;
        let NT = !1;
        return {
          deliver: function() {
            var NT = Cd((function*(NT) {
              const dT = TT.options.getNow();
              let yT, rT = 0;
              for (;;) {
                var xT, YT, GT;
                const oT = TT.options.retry.maxAttempts - rT,
                  VT = yield TT.runAttempt((() => NT(oT, TT.unloading)), rT > 0);
                if (rT += VT.attemptsMade, "success" === VT.kind) return {
                  kind: "success",
                  attempts: rT,
                  elapsedTimeMs: TT.options.getNow() - dT
                };
                if (yT = VT.failure, "terminal" === VT.kind || TT.unloading) return {
                  kind: "terminal",
                  attempts: rT,
                  elapsedTimeMs: TT.options.getNow() - dT,
                  failure: yT
                };
                if (rT >= TT.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: rT,
                  elapsedTimeMs: TT.options.getNow() - dT,
                  failure: yT,
                  reason: "retries-exhausted"
                };
                if (null != VT.retryAfterMs && VT.retryAfterMs > TT.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: rT,
                  elapsedTimeMs: TT.options.getNow() - dT,
                  failure: yT,
                  reason: "retry-after-too-long"
                };
                const hT = Math.min(null !== (xT = VT.retryAfterMs) && void 0 !== xT ? xT : TT.options.retry.initialBackoffMs * Math.pow(TT.options.retry.backoffMultiplier, rT - 1), TT.options.retry.maxBackoffMs);
                if (null === (YT = (GT = TT.options).onRetry) || void 0 === YT || YT.call(GT, hT, rT + 1), yield TT.waitForTurn(wT, hT)) {
                  const wT = TT.options.retry.maxAttempts - rT,
                    yT = yield TT.runAttempt((() => NT(wT, !0)));
                  return rT += yT.attemptsMade, {
                    kind: "success" === yT.kind ? "success" : "terminal",
                    attempts: rT,
                    elapsedTimeMs: TT.options.getNow() - dT,
                    failure: "success" === yT.kind ? void 0 : yT.failure
                  }
                }
              }
            }));
            return function(TT) {
              return NT.apply(this, arguments)
            }
          }(),
          release: () => {
            NT || (NT = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const TT = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const wT of TT) wT.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((NT, dT) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const wT = () => {
                this.inProgress--, this.runNextAttempt()
              };
              TT().then((TT => {
                wT(), NT(TT)
              }), (TT => {
                wT(), dT(TT)
              }))
            },
            isRedelivery: wT
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const TT = this.options.getNow(),
            wT = this.attemptQueue.findIndex((wT => {
              let {
                isRedelivery: NT
              } = wT;
              return this.unloading || !NT || TT >= this.nextSendAt
            }));
          if (wT < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - TT)));
          const [NT] = this.attemptQueue.splice(wT, 1);
          NT.isRedelivery && !this.unloading && (this.nextSendAt = TT + 1), NT.run()
        }
      }
      waitForTurn(TT, wT) {
        const NT = Math.min(wT * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((wT => {
          this.waiting.push({
            sequence: TT,
            readyAt: this.options.getNow() + NT,
            resolve: wT
          }), this.waiting.sort(((TT, wT) => TT.readyAt === wT.readyAt ? TT.sequence - wT.sequence : TT.readyAt - wT.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const TT = this.waiting[0],
          wT = TT.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const wT = this.waiting.indexOf(TT);
          wT >= 0 && this.waiting.splice(wT, 1), TT.resolve(!1), this.scheduleNext()
        }), Math.max(0, wT - this.options.getNow()))
      }
    };

    function Br(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if ({}.hasOwnProperty.call(TT, dT)) {
            if (wT.includes(dT)) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.includes(NT) || {}.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function Fr(TT) {
      const {
        size: wT,
        concurrency: NT
      } = TT, dT = [];
      let yT = 0;
      const rT = () => {
        if (yT < NT && dT.length) {
          const {
            producer: TT,
            resolve: wT,
            reject: NT
          } = dT.shift();
          yT++, TT().then((TT => {
            yT--, rT(), wT(TT)
          }), (TT => {
            yT--, rT(), NT(TT)
          }))
        }
      };
      return {
        add: TT => {
          if (dT.length + yT >= wT) throw new Error("Task buffer full");
          return new Promise(((wT, NT) => {
            dT.push({
              producer: TT,
              resolve: wT,
              reject: NT
            }), rT()
          }))
        }
      }
    }
    const Rr = ["headers"],
      Sr = ["keepalive", "signal"],
      Ar = new Set([408, 425, 429, 500, 502, 503, 504]),
      Dr = new Set([429, 503]);
    let Mr = 0,
      ur = 0;
    var fr = class extends Error {};
    var kr = class extends Tr {
      constructor(TT) {
        var wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST;
        super(), this.options = TT, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = dN, this.pendingCustomSends = 0, this.getNow = null !== (wT = TT.getNow) && void 0 !== wT ? wT : Date.now, this.requestTimeoutMs = null !== (NT = TT.requestTimeoutMs) && void 0 !== NT ? NT : 1e4, this.compressionEnabled = null !== (dT = TT.requestCompression) && void 0 !== dT && dT && "undefined" !== typeof CompressionStream, TT.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Wr({
          bufferSize: null !== (yT = TT.bufferSize) && void 0 !== yT ? yT : 30,
          concurrency: null !== (rT = TT.concurrency) && void 0 !== rT ? rT : 5,
          retry: {
            maxAttempts: null !== (xT = null === (YT = TT.retry) || void 0 === YT ? void 0 : YT.maxAttempts) && void 0 !== xT ? xT : 3,
            initialBackoffMs: null !== (GT = null !== (oT = null === (VT = TT.retry) || void 0 === VT ? void 0 : VT.initialBackoffMs) && void 0 !== oT ? oT : TT.defaultRateLimitBackoffMs) && void 0 !== GT ? GT : 1e3,
            maxBackoffMs: null !== (hT = null === (mT = TT.retry) || void 0 === mT ? void 0 : mT.maxBackoffMs) && void 0 !== hT ? hT : 3e4,
            backoffMultiplier: null !== (WT = null === (BT = TT.retry) || void 0 === BT ? void 0 : BT.backoffMultiplier) && void 0 !== WT ? WT : 2
          },
          getNow: this.getNow,
          getRandom: null !== (FT = TT.getRandom) && void 0 !== FT ? FT : Math.random,
          onRetry: (TT, wT) => {
            this.logDebug(`Retrying failed request after ${TT}ms. Attempt ${wT}.`)
          }
        }), this.customPromiseBuffer = Fr({
          size: null !== (RT = TT.bufferSize) && void 0 !== RT ? RT : 30,
          concurrency: null !== (ST = TT.concurrency) && void 0 !== ST ? ST : 5
        }), this.defaultPromiseBuffer = {
          add: TT => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(TT);
            const wT = this.deliveryQueue.reserve();
            if (!wT) throw new Error("Task buffer full");
            return this.runBufferedTask(wT, TT)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (TT => {
          TT.persisted && this.deliveryQueue.resume()
        })))
      }
      send(TT) {
        var wT = this;
        return Cd((function*() {
          const NT = wT.promiseBuffer;
          if (NT !== wT.defaultPromiseBuffer || NT.add !== wT.defaultBufferAdd) {
            wT.pendingCustomSends++;
            try {
              yield NT.add((() => wT.deliver(TT)))
            } catch (dT) {
              wT.logError("Permanent delivery failure", {
                error: dT,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              wT.pendingCustomSends--
            }
          } else yield wT.deliver(TT)
        }))()
      }
      runBufferedTask(TT, wT) {
        return Cd((function*() {
          let NT;
          try {
            return yield TT.deliver(Cd((function*() {
              return NT = yield wT(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), NT
          } finally {
            TT.release()
          }
        }))()
      }
      deliver(TT) {
        var wT = this;
        return Cd((function*() {
          const NT = wT.deliveryQueue.reserve();
          if (NT) try {
            const dT = yield wT.prepareRequest(TT), yT = yield NT.deliver(((TT, NT) => wT.performAttempt(dT, TT, NT)));
            "terminal" === yT.kind && wT.logError("retries-exhausted" === yT.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Vw(Vw({}, yT.failure), {}, {
              reason: yT.reason,
              attempts: yT.attempts,
              elapsedTimeMs: yT.elapsedTimeMs
            }))
          } catch (dT) {
            wT.logError("Permanent delivery failure", {
              error: dT,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            NT.release()
          } else wT.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var TT;
        return [this.options.url].concat(null !== (TT = this.config.ignoreUrls) && void 0 !== TT ? TT : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(TT) {
        var wT = this;
        return Cd((function*() {
          var NT, dT;
          const yT = yr(TT),
            rT = null === (NT = yT.meta.session) || void 0 === NT ? void 0 : NT.id,
            xT = JSON.stringify(yT),
            YT = null !== (dT = wT.options.requestOptions) && void 0 !== dT ? dT : {},
            {
              headers: GT = {}
            } = YT,
            oT = Br(YT, Rr),
            {
              keepalive: VT,
              signal: hT
            } = oT,
            mT = Br(oT, Sr),
            WT = {};
          for (const [TT, wT] of Object.entries(GT)) WT[TT] = "function" === typeof wT ? yield wT(): wT;
          let BT = xT,
            FT = function(TT) {
              return "undefined" === typeof TextEncoder ? TT.length : (new TextEncoder).encode(TT).byteLength
            }(xT);
          const RT = {};
          return wT.compressionEnabled && (BT = yield wT.compress(xT), FT = BT.size, RT["Content-Encoding"] = "gzip"), {
            bodySize: FT,
            sessionId: rT,
            requestInit: Vw({
              method: "POST",
              headers: Vw(Vw(Vw(Vw(Vw({
                "Content-Type": "application/json"
              }, RT), WT), wT.options.apiKey ? {
                "x-api-key": wT.options.apiKey
              } : {}), rT ? {
                "x-faro-session-id": rT
              } : {}), {}, {
                "Idempotency-Key": Sw(20)
              }),
              body: BT
            }, mT)
          }
        }))()
      }
      performAttempt(TT, wT, NT) {
        var dT = this;
        return Cd((function*() {
          var yT;
          const rT = null === (yT = dT.options.requestOptions) || void 0 === yT ? void 0 : yT.signal;
          if (null === rT || void 0 === rT ? void 0 : rT.aborted) return {
            kind: "terminal",
            failure: {
              error: rT.reason
            },
            attemptsMade: 0
          };
          let xT = 0;
          try {
            var YT;
            const yT = yield dT.fetchWithKeepaliveFallback(TT.requestInit, TT.bodySize, !!NT || (null === (YT = dT.options.requestOptions) || void 0 === YT ? void 0 : YT.keepalive), wT, (() => xT++));
            if (dT.handleResponse(yT, TT.sessionId), yT.status >= 200 && yT.status < 300) return {
              kind: "success",
              attemptsMade: xT
            };
            const rT = {
              status: yT.status
            };
            return !Ar.has(yT.status) || NT ? {
              kind: "terminal",
              failure: rT,
              attemptsMade: xT
            } : {
              kind: "retry",
              failure: rT,
              attemptsMade: xT,
              retryAfterMs: Dr.has(yT.status) ? dT.getRetryAfterDelayMs(yT) : void 0
            }
          } catch (GT) {
            const TT = {
              error: GT
            };
            return (null === rT || void 0 === rT ? void 0 : rT.aborted) || !dT.isFetchNetworkError(GT) || NT ? {
              kind: "terminal",
              failure: TT,
              attemptsMade: xT
            } : {
              kind: "retry",
              failure: TT,
              attemptsMade: xT
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(TT, wT, NT, dT, yT) {
        var rT = this;
        return Cd((function*() {
          const xT = rT.getNow(),
            YT = rT.reserveKeepalive(wT, NT);
          try {
            return yield rT.fetchWithTimeout(Vw(Vw({}, TT), {}, {
              keepalive: YT.keepalive
            }), rT.requestTimeoutMs, yT)
          } catch (oT) {
            var GT;
            if (YT.keepalive && dT > 1 && rT.isFetchNetworkError(oT) && !(oT instanceof fr) && !(null === (GT = rT.options.requestOptions) || void 0 === GT || null === (GT = GT.signal) || void 0 === GT ? void 0 : GT.aborted)) {
              rT.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const wT = rT.requestTimeoutMs - (rT.getNow() - xT);
              return rT.fetchWithTimeout(Vw(Vw({}, TT), {}, {
                keepalive: !1
              }), wT, yT)
            }
            throw oT
          } finally {
            YT.release()
          }
        }))()
      }
      fetchWithTimeout(TT, wT, NT) {
        var dT = this;
        return Cd((function*() {
          var yT;
          const rT = null === (yT = dT.options.requestOptions) || void 0 === yT ? void 0 : yT.signal;
          if (dT.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return NT(), fetch(dT.options.url, Vw(Vw({}, TT), {}, {
            signal: rT
          }));
          if (wT <= 0) throw new fr("Request timed out");
          const xT = new AbortController,
            YT = () => xT.abort(null === rT || void 0 === rT ? void 0 : rT.reason);
          null === rT || void 0 === rT || rT.addEventListener("abort", YT, {
            once: !0
          });
          let GT = !1;
          const oT = setTimeout((() => {
            GT = !0, xT.abort()
          }), wT);
          try {
            return NT(), yield fetch(dT.options.url, Vw(Vw({}, TT), {}, {
              signal: xT.signal
            }))
          } catch (VT) {
            if (GT && !(null === rT || void 0 === rT ? void 0 : rT.aborted)) throw new fr("Request timed out");
            throw VT
          } finally {
            clearTimeout(oT), null === rT || void 0 === rT || rT.removeEventListener("abort", YT)
          }
        }))()
      }
      getRetryAfterDelayMs(TT) {
        const wT = TT.headers.get("Retry-After");
        if (!wT) return;
        if (/^\d+$/.test(wT)) {
          const TT = 1e3 * Number(wT);
          return Number.isFinite(TT) ? TT : Number.POSITIVE_INFINITY
        }
        const NT = this.getNow(),
          dT = function(TT, wT) {
            const NT = xr.exec(TT);
            if (NT) {
              const [, TT, wT, dT, yT, rT, xT, YT] = NT;
              return mr({
                weekday: or.indexOf(TT),
                day: Number(wT),
                month: hr.indexOf(dT),
                year: Number(yT),
                hour: Number(rT),
                minute: Number(xT),
                second: Number(YT)
              })
            }
            const dT = Yr.exec(TT);
            if (dT) {
              const [, TT, NT, xT, YT, GT, oT, VT] = dT, hT = new Date(wT);
              if (Number.isNaN(hT.getTime())) return;
              const mT = hT.getUTCFullYear();
              let WT = 100 * Math.floor(mT / 100) + Number(YT);
              WT < mT && (WT += 100);
              const BT = hr.indexOf(xT),
                FT = {
                  month: BT,
                  day: Number(NT),
                  hour: Number(GT),
                  minute: Number(oT),
                  second: Number(VT),
                  millisecond: 0
                },
                RT = {
                  month: hT.getUTCMonth(),
                  day: hT.getUTCDate(),
                  hour: hT.getUTCHours(),
                  minute: hT.getUTCMinutes(),
                  second: hT.getUTCSeconds(),
                  millisecond: hT.getUTCMilliseconds()
                };
              return (WT > mT + 50 || WT === mT + 50 && (rT = RT, ((yT = FT).month - rT.month || yT.day - rT.day || yT.hour - rT.hour || yT.minute - rT.minute || yT.second - rT.second || yT.millisecond - rT.millisecond) > 0)) && (WT -= 100), mr({
                weekday: Vr.indexOf(TT),
                day: Number(NT),
                month: BT,
                year: WT,
                hour: Number(GT),
                minute: Number(oT),
                second: Number(VT)
              })
            }
            var yT, rT;
            const xT = Gr.exec(TT);
            if (!xT) return;
            const [, YT, GT, oT, VT, hT, mT, WT, BT] = xT;
            return mr({
              weekday: or.indexOf(YT),
              day: Number(null !== oT && void 0 !== oT ? oT : VT),
              month: hr.indexOf(GT),
              year: Number(BT),
              hour: Number(hT),
              minute: Number(mT),
              second: Number(WT)
            })
          }(wT, NT);
        return null == dT ? void 0 : Math.max(0, dT - NT)
      }
      reserveKeepalive(TT, wT) {
        if (!1 === wT || TT > 6e4 || Mr + TT > 6e4 || ur >= 9) return {
          keepalive: !1,
          release: vw
        };
        Mr += TT, ur++;
        let NT = !1;
        return {
          keepalive: !0,
          release: () => {
            NT || (NT = !0, Mr -= TT, ur--)
          }
        }
      }
      handleResponse(TT, wT) {
        202 === TT.status && "invalid" === TT.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), wT), TT.text().catch(vw)
      }
      isFetchNetworkError(TT) {
        return TT instanceof TypeError || TT instanceof fr || TT instanceof DOMException && "AbortError" === TT.name
      }
      compress(TT) {
        return Cd((function*() {
          const wT = [],
            NT = new ReadableStream({
              start(wT) {
                wT.enqueue((new TextEncoder).encode(TT)), wT.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: TT,
              value: dT
            } = yield NT.read();
            if (TT) return new Blob(wT);
            wT.push(dT)
          }
        }))()
      }
      extendFaroSession(TT, wT, NT) {
        var dT, yT;
        const rT = TT.sessionTracking;
        if (!(null === rT || void 0 === rT ? void 0 : rT.enabled)) return void wT("Session expired.");
        const {
          fetchUserSession: xT,
          storeUserSession: YT
        } = nw(rT), GT = null === (dT = this.metas.value.session) || void 0 === dT ? void 0 : dT.id, oT = null === (yT = xT()) || void 0 === yT ? void 0 : yT.sessionId;
        NT && NT === GT && NT === oT ? (ew({
          fetchUserSession: xT,
          storeUserSession: YT
        })({
          forceSessionExtend: !0
        }), wT("Session expired; created new session.")) : wT("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Xr = () => {
      const TT = window.k6;
      return {
        k6: Vw({
          isK6Browser: !0
        }, (null === TT || void 0 === TT ? void 0 : TT.testRunId) && {
          testRunId: null === TT || void 0 === TT ? void 0 : TT.testRunId
        })
      }
    };
    let Ur, lr;

    function br() {
      let {
        generatePageId: TT,
        initialPageMeta: wT
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const NT = location.href;
        return gT(TT) && Ur !== NT && (Ur = NT, lr = TT(location)), {
          page: Vw(Vw({
            url: NT
          }, lr ? {
            id: lr
          } : {}), wT)
        }
      }
    }

    function gr() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TN,
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const NT = Ow;
      return wT > 0 && (NT.error = wT >= 1 ? function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        TT.error(`${NT.prefix}\n`, ...dT)
      } : vw, NT.warn = wT >= 2 ? function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        TT.warn(`${NT.prefix}\n`, ...dT)
      } : vw, NT.info = wT >= 3 ? function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        TT.info(`${NT.prefix}\n`, ...dT)
      } : vw, NT.debug = wT >= 4 ? function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        TT.debug(`${NT.prefix}\n`, ...dT)
      } : vw), NT
    }
    const er = "faro",
      Lr = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Er = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function ir(TT) {
      var wT, NT, yT, rT, xT, YT;
      const GT = [],
        VT = gr(TT.unpatchedConsole, TT.internalLoggerLevel);
      TT.transports ? ((TT.url || TT.apiKey) && VT.error('if "transports" is defined, "url" and "apiKey" should not be defined'), GT.push(...TT.transports)) : TT.url ? GT.push(new kr({
        url: TT.url,
        apiKey: TT.apiKey,
        requestCompression: TT.requestCompression
      })) : VT.error('either "url" or "transports" must be defined');
      const {
        dedupe: hT = !0,
        eventDomain: mT = dT,
        globalObjectKey: WT = er,
        instrumentations: BT = vy(),
        internalLoggerLevel: FT = Cw,
        isolate: RT = !1,
        logArgsSerializer: ST = EN,
        metas: AT = Kr(TT),
        paused: DT = !1,
        preventGlobalExposure: MT = !1,
        unpatchedConsole: uT = TN,
        url: fT,
        experimental: kT
      } = TT, XT = Br(TT, Er), UT = null !== (wT = null === kT || void 0 === kT ? void 0 : kT.trackNavigation) && void 0 !== wT && wT, lT = {
        dataAttributeName: Ty(null !== (NT = null === (yT = TT.userActionsInstrumentation) || void 0 === yT ? void 0 : yT.dataAttributeName) && void 0 !== NT ? NT : td),
        excludeItem: null === (rT = TT.userActionsInstrumentation) || void 0 === rT ? void 0 : rT.excludeItem,
        initialActivityTimeout: wy(null === (xT = TT.userActionsInstrumentation) || void 0 === xT ? void 0 : xT.initialActivityTimeout, 100, (TT => VT.warn(TT)))
      };
      return Vw(Vw({}, XT), {}, {
        batching: Vw(Vw({}, Lr), TT.batching),
        dedupe: hT,
        globalObjectKey: WT,
        instrumentations: cr(BT, TT),
        internalLoggerLevel: FT,
        isolate: RT,
        logArgsSerializer: ST,
        metas: AT,
        parseStacktrace: RN,
        paused: DT,
        preventGlobalExposure: MT,
        transports: GT,
        unpatchedConsole: uT,
        eventDomain: mT,
        ignoreUrls: [...null !== (YT = TT.ignoreUrls) && void 0 !== YT ? YT : [], ...fT ? [fT] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Vw(Vw(Vw({}, oT), TT.sessionTracking), jr({
          trackGeolocation: TT.trackGeolocation,
          sessionTracking: TT.sessionTracking
        })),
        userActionsInstrumentation: lT,
        experimental: {
          trackNavigation: UT
        }
      })
    }

    function cr(TT, wT) {
      let {
        experimental: NT
      } = wT;
      var dT;
      const yT = null !== (dT = null === NT || void 0 === NT ? void 0 : NT.trackNavigation) && void 0 !== dT && dT;
      return TT.filter((TT => !("@grafana/faro-web-sdk:instrumentation-navigation" === TT.name && !yT)))
    }

    function Kr(TT) {
      var wT, NT, dT;
      const {
        page: yT,
        generatePageId: rT
      } = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.pageTracking) && void 0 !== wT ? wT : {}, xT = [Iy, ty, br({
        generatePageId: rT,
        initialPageMeta: yT
      }), ...null !== (NT = TT.metas) && void 0 !== NT ? NT : [], Hy];
      return bT(null === (dT = window) || void 0 === dT ? void 0 : dT.k6) ? [...xT, Xr] : xT
    }

    function jr(TT) {
      let {
        trackGeolocation: wT,
        sessionTracking: NT
      } = TT;
      var dT;
      const yT = {};
      return UT(wT) && (yT.geoLocationTrackingEnabled = wT), OT(yT) ? {} : {
        session: Vw(Vw({}, null !== (dT = null === NT || void 0 === NT ? void 0 : NT.session) && void 0 !== dT ? dT : {}), {}, {
          overrides: yT
        })
      }
    }
    const Pr = new WeakSet;

    function qr(TT) {
      return Pr.add(TT), TT
    }

    function zr(TT, wT) {
      if (TT.capture) return qr(TT.capture(wT));
      const NT = qr(TT.value);
      return null === wT || void 0 === wT || wT(), NT
    }

    function sr(TT) {
      const wT = `__faroBundleId_${TT}`,
        NT = null === VT || void 0 === VT ? void 0 : VT[wT];
      if ("string" === typeof NT && "" !== NT) return NT;
      const dT = "undefined" !== typeof window ? window[wT] : void 0;
      return "string" === typeof dT && "" !== dT ? dT : void 0
    }

    function ar(TT) {
      var wT, NT;
      const dT = TT.config.app.name,
        yT = dT ? function(TT) {
          return null === VT || void 0 === VT ? void 0 : VT[`__faroGitHash_${TT}`]
        }(dT) : void 0,
        rT = {
          sdk: {
            version: dN,
            name: "faro"
          },
          app: Hw({
            bundleId: dT && sr(dT)
          }, void 0 !== yT ? {
            gitHash: yT
          } : {})
        },
        xT = null === (wT = TT.config.sessionTracking) || void 0 === wT ? void 0 : wT.session;
      xT && TT.api.setSession(xT), TT.config.app && (rT.app = Hw(Hw({}, TT.config.app), rT.app)), TT.config.user && (rT.user = TT.config.user), TT.config.view && (rT.view = TT.config.view), TT.metas.add(rT, ...null !== (NT = TT.config.metas) && void 0 !== NT ? NT : [])
    }
    var pr = class {
      constructor(TT, wT) {
        var NT, dT;
        this.signalBuffer = [], this.itemLimit = null !== (NT = null === wT || void 0 === wT ? void 0 : wT.itemLimit) && void 0 !== NT ? NT : 50, this.sendTimeout = null !== (dT = null === wT || void 0 === wT ? void 0 : wT.sendTimeout) && void 0 !== dT ? dT : 250, this.paused = (null === wT || void 0 === wT ? void 0 : wT.paused) || !1, this.sendFn = TT, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(TT) {
        this.paused || (this.signalBuffer.push(TT), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(TT) {
        const wT = new Map;
        return TT.forEach((TT => {
          const NT = JSON.stringify(TT.meta);
          let dT = wT.get(NT);
          dT = void 0 === dT ? [TT] : [...dT, TT], wT.set(NT, dT)
        })), Array.from(wT.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const TT = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(TT).forEach(this.sendFn)
        } catch (wT) {
          throw this.signalBuffer = [...TT, ...this.signalBuffer], this.trimBufferToLimit(), wT
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function nr(TT, wT, NT, dT) {
      var yT;
      wT.debug("Initializing transports");
      const rT = [];
      let xT = [];
      const YT = TT => {
        let wT = TT;
        for (const dT of xT) {
          const TT = wT.map(dT).filter(Boolean);
          if (0 === TT.length) return [];
          wT = vr(TT, NT)
        }
        return wT
      };
      let GT;
      (null === (yT = NT.batching) || void 0 === yT ? void 0 : yT.enabled) && (GT = new pr((TT => {
        const NT = YT(TT);
        if (0 !== NT.length)
          for (const dT of rT) wT.debug(`Transporting item using ${dT.name}\n`, NT), dT.isBatched() && dT.send(NT)
      }), {
        sendTimeout: NT.batching.sendTimeout,
        itemLimit: NT.batching.itemLimit,
        paused: NT.paused
      }));
      return {
        add: function() {
          wT.debug("Adding transports");
          for (var yT = arguments.length, xT = new Array(yT), YT = 0; YT < yT; YT++) xT[YT] = arguments[YT];
          xT.forEach((yT => {
            wT.debug(`Adding "${yT.name}" transport`), rT.some((TT => TT === yT)) ? wT.warn(`Transport ${yT.name} is already added`) : (yT.unpatchedConsole = TT, yT.internalLogger = wT, yT.config = NT, yT.metas = dT, rT.push(yT))
          }))
        },
        addBeforeSendHooks: function() {
          wT.debug("Adding beforeSendHooks\n", xT);
          for (var TT = arguments.length, NT = new Array(TT), dT = 0; dT < TT; dT++) NT[dT] = arguments[dT];
          NT.forEach((TT => {
            TT && xT.push(TT)
          }))
        },
        getBeforeSendHooks: () => [...xT],
        execute: TT => {
          var yT;
          if (!NT.paused && aw(dT).shouldCapture()) {
            if (hT = TT.meta, !Pr.has(hT)) {
              var xT, oT, VT;
              const wT = null === (xT = dT.value.session) || void 0 === xT ? void 0 : xT.id,
                yT = zr(dT);
              if (NT.paused) return;
              const rT = Hw({}, TT.meta);
              (null === (oT = rT.session) || void 0 === oT ? void 0 : oT.id) === wT && (null === (VT = yT.session) || void 0 === VT ? void 0 : VT.id) !== wT && (void 0 === yT.session ? delete rT.session : rT.session = yT.session), TT = Hw(Hw({}, TT), {}, {
                meta: qr(rT)
              })
            }
            var hT;
            (null === (yT = NT.batching) || void 0 === yT ? void 0 : yT.enabled) && (null === GT || void 0 === GT || GT.addItem(TT)), (TT => {
              var dT;
              if ((null === (dT = NT.batching) || void 0 === dT ? void 0 : dT.enabled) && rT.every((TT => TT.isBatched()))) return;
              const [yT] = YT([TT]);
              if (void 0 !== yT)
                for (const YT of rT) {
                  var xT;
                  wT.debug(`Transporting item using ${YT.name}\n`, yT), YT.isBatched() ? (null === (xT = NT.batching) || void 0 === xT ? void 0 : xT.enabled) || YT.send([yT]) : YT.send(yT)
                }
            })(TT)
          }
        },
        isPaused: () => NT.paused,
        pause: () => {
          wT.debug("Pausing transports"), null === GT || void 0 === GT || GT.pause(), NT.paused = !0
        },
        remove: function() {
          wT.debug("Removing transports");
          for (var TT = arguments.length, NT = new Array(TT), dT = 0; dT < TT; dT++) NT[dT] = arguments[dT];
          NT.forEach((TT => {
            wT.debug(`Removing "${TT.name}" transport`);
            const NT = rT.indexOf(TT); - 1 !== NT ? rT.splice(NT, 1) : wT.warn(`Transport "${TT.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var TT = arguments.length, NT = new Array(TT), dT = 0; dT < TT; dT++) NT[dT] = arguments[dT];
          wT.debug("Removing beforeSendHooks"), xT = xT.filter((TT => !NT.includes(TT)))
        },
        get transports() {
          return [...rT]
        },
        unpause: () => {
          wT.debug("Unpausing transports"), null === GT || void 0 === GT || GT.start(), NT.paused = !1
        }
      }
    }

    function vr(TT, wT) {
      if (wT.preserveOriginalError)
        for (const NT of TT) "exception" === NT.type && delete NT.payload.originalError;
      return TT
    }
    let Jr = TN;

    function Or(TT) {
      var wT;
      return Jr = null !== (wT = TT.unpatchedConsole) && void 0 !== wT ? wT : Jr, Jr
    }
    let Cr, Zr = Ow;

    function Ir(TT, wT) {
      return Zr = gr(TT, wT.internalLoggerLevel), Zr
    }

    function tr(TT) {
      let {
        internalLogger: wT,
        config: NT,
        metas: dT,
        transports: yT,
        tracesApi: rT,
        userActionsApi: xT
      } = TT;
      var YT;
      wT.debug("Initializing exceptions API");
      let GT = null;
      Cr = null !== (YT = NT.parseStacktrace) && void 0 !== YT ? YT : Cr;
      const oT = TT => {
          wT.debug("Changing stacktrace parser"), Cr = null !== TT && void 0 !== TT ? TT : Cr
        },
        {
          ignoreErrors: VT = [],
          preserveOriginalError: hT
        } = NT;
      return oT(NT.parseStacktrace), {
        changeStacktraceParser: oT,
        getStacktraceParser: () => Cr,
        pushError: function(TT) {
          let {
            skipDedupe: YT,
            stackFrames: oT,
            type: mT,
            context: WT,
            spanContext: BT,
            timestampOverwriteMs: FT,
            originalError: RT,
            fingerprint: ST,
            fatal: AT
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(TT, wT) {
              const {
                message: NT,
                name: dT,
                stack: yT
              } = wT;
              return rT = TT, xT = NT + " " + dT + " " + yT, rT.some((TT => fT(TT) ? xT.includes(TT) : !!xT.match(TT)));
              var rT, xT
            }(VT, null !== RT && void 0 !== RT ? RT : TT)) try {
            var DT, MT;
            if (!aw(dT).shouldCapture()) return;
            const VT = Pw(Hw(Hw({}, function(TT) {
                let wT = TT.cause;
                PT(wT) ? wT = TT.cause.toString() : null !== wT && (bT(TT.cause) || eT(TT.cause)) ? wT = jw(TT.cause) : null != wT && (wT = TT.cause.toString());
                return null == wT ? {} : {
                  cause: wT
                }
              }(null !== RT && void 0 !== RT ? RT : TT)), null !== WT && void 0 !== WT ? WT : {})),
              fT = Hw(Hw(Hw(Hw({
                type: mT || TT.name || "Error",
                value: TT.message,
                timestamp: FT ? Fw(FT) : Bw(),
                trace: BT ? {
                  trace_id: BT.traceId,
                  span_id: BT.spanId
                } : rT.getTraceContext()
              }, OT(VT) ? {} : {
                context: VT
              }), hT ? {
                originalError: RT
              } : {}), ST ? {
                fingerprint: ST
              } : {}), void 0 !== AT ? {
                fatal: AT
              } : {});
            oT = null !== (DT = oT) && void 0 !== DT ? DT : TT.stack ? null === Cr || void 0 === Cr ? void 0 : Cr(TT).frames : void 0, (null === oT || void 0 === oT ? void 0 : oT.length) && (fT.stacktrace = {
              frames: oT
            });
            const kT = {
              type: fT.type,
              value: fT.value,
              stacktrace: fT.stacktrace,
              context: fT.context,
              fingerprint: fT.fingerprint,
              fatal: null !== (MT = fT.fatal) && void 0 !== MT && MT
            };
            if (!YT && NT.dedupe && !uT(GT) && Aw(kT, GT)) return void wT.debug("Skipping error push because it is the same as the last one\n", fT);
            const XT = GT,
              UT = zr(dT);
            if (GT !== XT && !YT && NT.dedupe && Aw(kT, GT)) return;
            GT = kT;
            const lT = {
              meta: UT,
              payload: fT,
              type: "exception"
            };
            wT.debug("Pushing exception\n", lT), Uy(xT.getActiveUserAction(), lT) || yT.execute(lT)
          } catch (kT) {
            wT.error("Error pushing event", kT)
          }
        }
      }
    }

    function Qr(TT, wT, NT, dT, yT) {
      wT.debug("Initializing API");
      let rT = null;
      const xT = function(TT) {
          let {
            transports: wT,
            internalLogger: NT,
            config: dT,
            pushEvent: yT
          } = TT;
          var rT;
          const xT = null === (rT = dT.userActionsInstrumentation) || void 0 === rT ? void 0 : rT.excludeItem;
          let YT;
          const GT = () => YT;
          return {
            startUserAction: (TT, dT, rT) => {
              if (void 0 === GT()) {
                const NT = new ky({
                  name: TT,
                  transports: wT,
                  attributes: dT,
                  trigger: (null === rT || void 0 === rT ? void 0 : rT.triggerName) || "faroApiCall",
                  importance: (null === rT || void 0 === rT ? void 0 : rT.importance) || uy.Normal,
                  trackUserActionsExcludeItem: xT,
                  pushEvent: yT
                });
                return NT.filter((TT => [3, 2].includes(TT))).first().subscribe((() => {
                  YT = void 0
                })), Xy.notify({
                  type: My,
                  userAction: NT,
                  initialActivityTimeout: null === rT || void 0 === rT ? void 0 : rT.initialActivityTimeout
                }), YT = NT, YT
              }
              NT.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: GT
          }
        }({
          transports: yT,
          config: NT,
          internalLogger: wT,
          pushEvent: (TT, NT, dT, yT) => {
            rT ? rT(TT, NT, dT, yT) : wT.warn("pushEventImpl is not initialized. Event dropped:", {
              name: TT,
              attributes: NT,
              domain: dT,
              options: yT
            })
          }
        }),
        YT = function(TT, wT, NT, dT, yT) {
          let rT;
          return wT.debug("Initializing traces API"), {
            getOTEL: () => rT,
            getTraceContext: () => {
              const TT = null === rT || void 0 === rT ? void 0 : rT.trace.getSpanContext(rT.context.active());
              return TT ? {
                trace_id: TT.traceId,
                span_id: TT.spanId
              } : void 0
            },
            initOTEL: (TT, NT) => {
              wT.debug("Initializing OpenTelemetry"), rT = {
                trace: TT,
                context: NT
              }
            },
            isOTELInitialized: () => !!rT,
            pushTraces: TT => {
              try {
                if (!aw(dT).shouldCapture()) return;
                const NT = {
                  type: "trace",
                  payload: TT,
                  meta: zr(dT)
                };
                wT.debug("Pushing trace\n", NT), yT.execute(NT)
              } catch (NT) {
                wT.error("Error pushing trace\n", NT)
              }
            }
          }
        }(0, wT, 0, dT, yT),
        GT = {
          unpatchedConsole: TT,
          internalLogger: wT,
          userActionsApi: xT,
          config: NT,
          metas: dT,
          transports: yT,
          tracesApi: YT
        },
        oT = function(TT) {
          let {
            internalLogger: wT,
            config: NT,
            metas: dT,
            transports: yT,
            tracesApi: rT,
            userActionsApi: xT
          } = TT, YT = null;
          return {
            pushEvent: function(TT, GT, oT) {
              let {
                skipDedupe: VT,
                spanContext: hT,
                timestampOverwriteMs: mT,
                customPayloadTransformer: WT = TT => TT
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!aw(dT).shouldCapture()) return;
                const BT = Pw(GT),
                  FT = WT({
                    name: TT,
                    domain: null !== oT && void 0 !== oT ? oT : NT.eventDomain,
                    attributes: OT(BT) ? void 0 : BT,
                    timestamp: mT ? Fw(mT) : Bw(),
                    trace: hT ? {
                      trace_id: hT.traceId,
                      span_id: hT.spanId
                    } : rT.getTraceContext()
                  }),
                  RT = {
                    name: FT.name,
                    attributes: FT.attributes,
                    domain: FT.domain
                  };
                if (!VT && NT.dedupe && !uT(YT) && Aw(RT, YT)) return void wT.debug("Skipping event push because it is the same as the last one\n", FT);
                const ST = YT,
                  AT = zr(dT);
                if (YT !== ST && !VT && NT.dedupe && Aw(RT, YT)) return;
                YT = RT;
                const DT = {
                  meta: AT,
                  payload: FT,
                  type: "event"
                };
                wT.debug("Pushing event\n", DT), Uy(xT.getActiveUserAction(), DT) || yT.execute(DT)
              } catch (BT) {
                wT.error("Error pushing event", BT)
              }
            }
          }
        }(GT);
      return rT = oT.pushEvent, Hw(Hw(Hw(Hw(Hw(Hw(Hw({}, YT), tr(GT)), function(TT) {
        let wT, NT, dT, yT, {
          internalLogger: rT,
          metas: xT
        } = TT;
        rT.debug("Initializing meta API");
        const YT = TT => {
            NT && xT.remove(NT), NT = {
              user: TT
            }, xT.add(NT)
          },
          GT = (TT, NT) => {
            var dT;
            const yT = null === NT || void 0 === NT ? void 0 : NT.overrides,
              rT = yT ? {
                overrides: Hw(Hw({}, null === wT || void 0 === wT || null === (dT = wT.session) || void 0 === dT ? void 0 : dT.overrides), yT)
              } : {};
            wT && xT.remove(wT), wT = {
              session: Hw(Hw({}, OT(TT) ? void 0 : TT), rT)
            }, xT.add(wT)
          },
          oT = (TT, wT) => {
            aw(xT).notifySessionUpdate({
              type: "replace",
              session: TT,
              overrides: null === wT || void 0 === wT ? void 0 : wT.overrides
            }), GT(TT, wT)
          },
          VT = () => xT.value.session,
          hT = () => xT.value.page;
        return {
          setUser: YT,
          resetUser: YT,
          setSession: oT,
          resetSession: oT,
          getSession: VT,
          setView: (TT, wT) => {
            var NT;
            if ((null === wT || void 0 === wT ? void 0 : wT.overrides) && (aw(xT).notifySessionUpdate({
                type: "overrides",
                overrides: wT.overrides
              }), GT(VT(), {
                overrides: wT.overrides
              })), (null === dT || void 0 === dT || null === (NT = dT.view) || void 0 === NT ? void 0 : NT.name) === (null === TT || void 0 === TT ? void 0 : TT.name)) return;
            const yT = dT;
            dT = {
              view: TT
            }, xT.add(dT), yT && xT.remove(yT)
          },
          getView: () => xT.value.view,
          setPage: TT => {
            var wT;
            const NT = fT(TT) ? Hw(Hw({}, null !== (wT = null === yT || void 0 === yT ? void 0 : yT.page) && void 0 !== wT ? wT : hT()), {}, {
              id: TT
            }) : TT;
            yT && xT.remove(yT), yT = {
              page: NT
            }, xT.add(yT)
          },
          getPage: hT
        }
      }(GT)), function(TT) {
        let {
          internalLogger: wT,
          config: NT,
          metas: dT,
          transports: yT,
          tracesApi: rT,
          userActionsApi: xT
        } = TT;
        var YT;
        wT.debug("Initializing logs API");
        let GT = null;
        const oT = null !== (YT = NT.logArgsSerializer) && void 0 !== YT ? YT : EN;
        return {
          pushLog: function(TT) {
            let {
              context: YT,
              level: VT,
              skipDedupe: hT,
              spanContext: mT,
              timestampOverwriteMs: WT
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!aw(dT).shouldCapture()) return;
              const BT = Pw(YT),
                FT = {
                  message: oT(TT),
                  level: null !== VT && void 0 !== VT ? VT : "log",
                  context: OT(BT) ? void 0 : BT,
                  timestamp: WT ? Fw(WT) : Bw(),
                  trace: mT ? {
                    trace_id: mT.traceId,
                    span_id: mT.spanId
                  } : rT.getTraceContext()
                },
                RT = {
                  message: FT.message,
                  level: FT.level,
                  context: FT.context
                };
              if (!hT && NT.dedupe && !uT(GT) && Aw(RT, GT)) return void wT.debug("Skipping log push because it is the same as the last one\n", FT);
              const ST = GT,
                AT = zr(dT);
              if (GT !== ST && !hT && NT.dedupe && Aw(RT, GT)) return;
              GT = RT;
              const DT = {
                type: "log",
                payload: FT,
                meta: AT
              };
              wT.debug("Pushing log\n", DT), Uy(xT.getActiveUserAction(), DT) || yT.execute(DT)
            } catch (BT) {
              wT.error("Error pushing log\n", BT)
            }
          }
        }
      }(GT)), function(TT) {
        let {
          internalLogger: wT,
          config: NT,
          metas: dT,
          transports: yT,
          tracesApi: rT,
          userActionsApi: xT
        } = TT;
        wT.debug("Initializing measurements API");
        let YT = null;
        return {
          pushMeasurement: function(TT) {
            let {
              skipDedupe: GT,
              context: oT,
              spanContext: VT,
              timestampOverwriteMs: hT
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!aw(dT).shouldCapture()) return;
              const mT = Pw(oT),
                WT = Hw(Hw({}, TT), {}, {
                  trace: VT ? {
                    trace_id: VT.traceId,
                    span_id: VT.spanId
                  } : rT.getTraceContext(),
                  timestamp: hT ? Fw(hT) : Bw(),
                  context: OT(mT) ? void 0 : mT
                }),
                BT = {
                  type: WT.type,
                  values: WT.values,
                  context: WT.context
                };
              if (!GT && NT.dedupe && !uT(YT) && Aw(BT, YT)) return void wT.debug("Skipping measurement push because it is the same as the last one\n", WT);
              const FT = YT,
                RT = zr(dT);
              if (YT !== FT && !GT && NT.dedupe && Aw(BT, YT)) return;
              YT = BT;
              const ST = {
                type: "measurement",
                payload: WT,
                meta: RT
              };
              wT.debug("Pushing measurement\n", ST), Uy(xT.getActiveUserAction(), ST) || yT.execute(ST)
            } catch (mT) {
              wT.error("Error pushing measurement\n", mT)
            }
          }
        }
      }(GT)), oT), xT)
    }

    function Hr(TT) {
      const wT = Or(TT),
        NT = Ir(wT, TT);
      if (BT() && !TT.isolate) return void NT.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      NT.debug("Initializing");
      const dT = function(TT, wT) {
          let NT, dT = [],
            yT = [],
            rT = [],
            xT = 0,
            YT = 0;
          const GT = () => dT.reduce(((TT, wT) => Object.assign(TT, gT(wT) ? wT() : wT)), {}),
            oT = () => {
              if (yT.length) {
                const TT = GT();
                yT.forEach((wT => wT(TT)))
              }
            };
          return {
            add: function() {
              for (var TT = arguments.length, NT = new Array(TT), yT = 0; yT < TT; yT++) NT[yT] = arguments[yT];
              wT.debug("Adding metas\n", NT), dT.push(...NT), oT()
            },
            remove: function() {
              for (var TT = arguments.length, NT = new Array(TT), yT = 0; yT < TT; yT++) NT[yT] = arguments[yT];
              wT.debug("Removing metas\n", NT), dT = dT.filter((TT => !NT.includes(TT))), oT()
            },
            addListener: TT => {
              wT.debug("Adding metas listener\n", TT), yT.push(TT)
            },
            removeListener: TT => {
              wT.debug("Removing metas listener\n", TT), yT = yT.filter((wT => wT !== TT))
            },
            capture: TT => {
              var wT;
              const dT = void 0 !== NT,
                yT = null !== (wT = NT) && void 0 !== wT ? wT : rT;
              dT || (NT = yT, xT = 0, YT = yT.length);
              try {
                for (; xT < YT;) {
                  const TT = yT[xT++];
                  null === TT || void 0 === TT || TT()
                }
                const wT = qr(GT());
                return null === TT || void 0 === TT || TT(), wT
              } finally {
                dT || (NT = void 0)
              }
            },
            addCaptureListener: TT => {
              rT.push(TT)
            },
            removeCaptureListener: TT => {
              rT = rT.filter((wT => wT !== TT))
            },
            get value() {
              return GT()
            }
          }
        }(0, NT),
        yT = nr(wT, NT, TT, dT),
        rT = Qr(wT, NT, TT, dT, yT),
        xT = function(TT, wT, NT, dT, yT, rT) {
          wT.debug("Initializing instrumentations");
          const xT = [];
          return {
            add: function() {
              wT.debug("Adding instrumentations");
              for (var YT = arguments.length, GT = new Array(YT), oT = 0; oT < YT; oT++) GT[oT] = arguments[oT];
              GT.forEach((YT => {
                wT.debug(`Adding "${YT.name}" instrumentation`), xT.some((TT => TT.name === YT.name)) ? wT.warn(`Instrumentation ${YT.name} is already added`) : (YT.unpatchedConsole = TT, YT.internalLogger = wT, YT.config = NT, YT.metas = dT, YT.transports = yT, YT.api = rT, xT.push(YT), YT.initialize())
              }))
            },
            get instrumentations() {
              return [...xT]
            },
            remove: function() {
              wT.debug("Removing instrumentations");
              for (var TT = arguments.length, NT = new Array(TT), dT = 0; dT < TT; dT++) NT[dT] = arguments[dT];
              NT.forEach((TT => {
                var NT, dT;
                wT.debug(`Removing "${TT.name}" instrumentation`);
                const yT = xT.reduce(((wT, NT, dT) => null === wT && NT.name === TT.name ? dT : null), null);
                null !== yT ? (null === (NT = (dT = xT[yT]).destroy) || void 0 === NT || NT.call(dT), xT.splice(yT, 1)) : wT.warn(`Instrumentation "${TT.name}" is not added`)
              }))
            }
          }
        }(wT, NT, TT, dT, yT, rT),
        YT = RT(wT, NT, TT, dT, yT, rT, xT);
      return ar(YT),
        function(TT) {
          TT.transports.add(...TT.config.transports), TT.transports.addBeforeSendHooks(TT.config.beforeSend)
        }(YT),
        function(TT) {
          TT.instrumentations.add(...TT.config.instrumentations)
        }(YT), YT
    }

    function Tx(TT) {
      const wT = ir(TT);
      if (wT) return Hr(wT)
    }
  },
  9122: function(TT, wT, NT) {
    var dT;
    ! function(yT, rT) {
      var xT = "function",
        YT = "undefined",
        GT = "object",
        oT = "string",
        VT = "major",
        hT = "model",
        mT = "name",
        WT = "type",
        BT = "vendor",
        FT = "version",
        RT = "architecture",
        ST = "console",
        AT = "mobile",
        DT = "tablet",
        MT = "smarttv",
        uT = "wearable",
        fT = "embedded",
        kT = "Amazon",
        XT = "Apple",
        UT = "ASUS",
        lT = "BlackBerry",
        bT = "Browser",
        gT = "Chrome",
        eT = "Firefox",
        LT = "Google",
        ET = "Honor",
        iT = "Huawei",
        cT = "LG",
        KT = "Microsoft",
        jT = "Motorola",
        PT = "Nvidia",
        qT = "OnePlus",
        zT = "Opera",
        sT = "OPPO",
        aT = "Samsung",
        pT = "Sharp",
        nT = "Sony",
        vT = "Xiaomi",
        JT = "Zebra",
        OT = "Facebook",
        CT = "Chromium OS",
        ZT = "Mac OS",
        IT = " Browser",
        tT = function(TT) {
          for (var wT = {}, NT = 0; NT < TT.length; NT++) wT[TT[NT].toUpperCase()] = TT[NT];
          return wT
        },
        QT = function(TT, wT) {
          return typeof TT === oT && -1 !== HT(wT).indexOf(HT(TT))
        },
        HT = function(TT) {
          return TT.toLowerCase()
        },
        Tw = function(TT, wT) {
          if (typeof TT === oT) return TT = TT.replace(/^\s\s*/, ""), typeof wT === YT ? TT : TT.substring(0, 500)
        },
        ww = function(TT, wT) {
          for (var NT, dT, yT, YT, oT, VT, hT = 0; hT < wT.length && !oT;) {
            var mT = wT[hT],
              WT = wT[hT + 1];
            for (NT = dT = 0; NT < mT.length && !oT && mT[NT];)
              if (oT = mT[NT++].exec(TT))
                for (yT = 0; yT < WT.length; yT++) VT = oT[++dT], typeof(YT = WT[yT]) === GT && YT.length > 0 ? 2 === YT.length ? typeof YT[1] == xT ? this[YT[0]] = YT[1].call(this, VT) : this[YT[0]] = YT[1] : 3 === YT.length ? typeof YT[1] !== xT || YT[1].exec && YT[1].test ? this[YT[0]] = VT ? VT.replace(YT[1], YT[2]) : rT : this[YT[0]] = VT ? YT[1].call(this, VT, YT[2]) : rT : 4 === YT.length && (this[YT[0]] = VT ? YT[3].call(this, VT.replace(YT[1], YT[2])) : rT) : this[YT] = VT || rT;
            hT += 2
          }
        },
        Nw = function(TT, wT) {
          for (var NT in wT)
            if (typeof wT[NT] === GT && wT[NT].length > 0) {
              for (var dT = 0; dT < wT[NT].length; dT++)
                if (QT(wT[NT][dT], TT)) return "?" === NT ? rT : NT
            } else if (QT(wT[NT], TT)) return "?" === NT ? rT : NT;
          return wT.hasOwnProperty("*") ? wT["*"] : TT
        },
        dw = {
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
        yw = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [FT, [mT, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [FT, [mT, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [mT, FT],
            [/opios[\/ ]+([\w\.]+)/i],
            [FT, [mT, zT + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [FT, [mT, zT + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [FT, [mT, zT]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [FT, [mT, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [FT, [mT, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [mT, FT],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [FT, [mT, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [FT, [mT, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [FT, [mT, "UC" + bT]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [FT, [mT, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [FT, [mT, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [FT, [mT, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [FT, [mT, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [FT, [mT, "Smart Lenovo " + bT]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [mT, /(.+)/, "$1 Secure " + bT], FT
            ],
            [/\bfocus\/([\w\.]+)/i],
            [FT, [mT, eT + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [FT, [mT, zT + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [FT, [mT, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [FT, [mT, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [FT, [mT, zT + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [FT, [mT, "MIUI" + IT]],
            [/fxios\/([\w\.-]+)/i],
            [FT, [mT, eT]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [FT, [mT, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [mT, /(.+)/, "$1Browser"], FT
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [mT, /(.+)/, "$1" + IT], FT
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [FT, [mT, aT + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [FT, [mT, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [mT, "Sogou Mobile"], FT
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [mT, FT],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [mT],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [FT, mT],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [mT, OT], FT
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [mT, FT],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [FT, [mT, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [FT, [mT, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [FT, [mT, gT + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [mT, gT + " WebView"], FT
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [FT, [mT, "Android " + bT]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [mT, FT],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [FT, [mT, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [FT, mT],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [mT, [FT, Nw, {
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
            [mT, FT],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [mT, "Netscape"], FT
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [mT, FT],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [FT, [mT, eT + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [mT, [FT, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [mT, [FT, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [RT, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [RT, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [RT, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [RT, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [RT, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [RT, /ower/, "", HT]
            ],
            [/ sun4\w[;\)]/i],
            [
              [RT, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [RT, HT]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [hT, [BT, aT],
              [WT, DT]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [hT, [BT, aT],
              [WT, AT]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [hT, [BT, XT],
              [WT, AT]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [hT, [BT, XT],
              [WT, DT]
            ],
            [/(macintosh);/i],
            [hT, [BT, XT]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [hT, [BT, pT],
              [WT, AT]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [hT, [BT, ET],
              [WT, DT]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [hT, [BT, ET],
              [WT, AT]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [hT, [BT, iT],
              [WT, DT]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [hT, [BT, iT],
              [WT, AT]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [hT, /_/g, " "],
              [BT, vT],
              [WT, DT]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [hT, /_/g, " "],
              [BT, vT],
              [WT, AT]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [hT, [BT, sT],
              [WT, AT]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [hT, [BT, Nw, {
                OnePlus: ["304", "403", "203"],
                "*": sT
              }],
              [WT, DT]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [hT, [BT, "Vivo"],
              [WT, AT]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [hT, [BT, "Realme"],
              [WT, AT]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [hT, [BT, jT],
              [WT, AT]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [hT, [BT, jT],
              [WT, DT]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [hT, [BT, cT],
              [WT, DT]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [hT, [BT, cT],
              [WT, AT]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [hT, [BT, "Lenovo"],
              [WT, DT]
            ],
            [/(nokia) (t[12][01])/i],
            [BT, hT, [WT, DT]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [hT, /_/g, " "],
              [WT, AT],
              [BT, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [hT, [BT, LT],
              [WT, DT]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [hT, [BT, LT],
              [WT, AT]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [hT, [BT, nT],
              [WT, AT]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [hT, "Xperia Tablet"],
              [BT, nT],
              [WT, DT]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [hT, [BT, qT],
              [WT, AT]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [hT, [BT, kT],
              [WT, DT]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [hT, /(.+)/g, "Fire Phone $1"],
              [BT, kT],
              [WT, AT]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [hT, BT, [WT, DT]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [hT, [BT, lT],
              [WT, AT]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [hT, [BT, UT],
              [WT, DT]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [hT, [BT, UT],
              [WT, AT]
            ],
            [/(nexus 9)/i],
            [hT, [BT, "HTC"],
              [WT, DT]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [BT, [hT, /_/g, " "],
              [WT, AT]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [hT, [BT, "TCL"],
              [WT, DT]
            ],
            [/(itel) ((\w+))/i],
            [
              [BT, HT], hT, [WT, Nw, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [hT, [BT, "Acer"],
              [WT, DT]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [hT, [BT, "Meizu"],
              [WT, AT]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [hT, [BT, "Ulefone"],
              [WT, AT]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [hT, [BT, "Energizer"],
              [WT, AT]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [hT, [BT, "Cat"],
              [WT, AT]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [hT, [BT, "Smartfren"],
              [WT, AT]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [hT, [BT, "Nothing"],
              [WT, AT]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [hT, [BT, "Archos"],
              [WT, DT]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [hT, [BT, "Archos"],
              [WT, AT]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [BT, hT, [WT, DT]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [BT, hT, [WT, AT]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [BT, hT, [WT, DT]],
            [/(surface duo)/i],
            [hT, [BT, KT],
              [WT, DT]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [hT, [BT, "Fairphone"],
              [WT, AT]
            ],
            [/(u304aa)/i],
            [hT, [BT, "AT&T"],
              [WT, AT]
            ],
            [/\bsie-(\w*)/i],
            [hT, [BT, "Siemens"],
              [WT, AT]
            ],
            [/\b(rct\w+) b/i],
            [hT, [BT, "RCA"],
              [WT, DT]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [hT, [BT, "Dell"],
              [WT, DT]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [hT, [BT, "Verizon"],
              [WT, DT]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [hT, [BT, "Barnes & Noble"],
              [WT, DT]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [hT, [BT, "NuVision"],
              [WT, DT]
            ],
            [/\b(k88) b/i],
            [hT, [BT, "ZTE"],
              [WT, DT]
            ],
            [/\b(nx\d{3}j) b/i],
            [hT, [BT, "ZTE"],
              [WT, AT]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [hT, [BT, "Swiss"],
              [WT, AT]
            ],
            [/\b(zur\d{3}) b/i],
            [hT, [BT, "Swiss"],
              [WT, DT]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [hT, [BT, "Zeki"],
              [WT, DT]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [BT, "Dragon Touch"], hT, [WT, DT]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [hT, [BT, "Insignia"],
              [WT, DT]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [hT, [BT, "NextBook"],
              [WT, DT]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [BT, "Voice"], hT, [WT, AT]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [BT, "LvTel"], hT, [WT, AT]
            ],
            [/\b(ph-1) /i],
            [hT, [BT, "Essential"],
              [WT, AT]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [hT, [BT, "Envizen"],
              [WT, DT]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [hT, [BT, "MachSpeed"],
              [WT, DT]
            ],
            [/\btu_(1491) b/i],
            [hT, [BT, "Rotor"],
              [WT, DT]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [hT, [BT, PT],
              [WT, DT]
            ],
            [/(sprint) (\w+)/i],
            [BT, hT, [WT, AT]],
            [/(kin\.[onetw]{3})/i],
            [
              [hT, /\./g, " "],
              [BT, KT],
              [WT, AT]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [hT, [BT, JT],
              [WT, DT]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [hT, [BT, JT],
              [WT, AT]
            ],
            [/smart-tv.+(samsung)/i],
            [BT, [WT, MT]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [hT, /^/, "SmartTV"],
              [BT, aT],
              [WT, MT]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [BT, cT],
              [WT, MT]
            ],
            [/(apple) ?tv/i],
            [BT, [hT, XT + " TV"],
              [WT, MT]
            ],
            [/crkey/i],
            [
              [hT, gT + "cast"],
              [BT, LT],
              [WT, MT]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [hT, [BT, kT],
              [WT, MT]
            ],
            [/(shield \w+ tv)/i],
            [hT, [BT, PT],
              [WT, MT]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [hT, [BT, pT],
              [WT, MT]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [hT, [BT, nT],
              [WT, MT]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [hT, [BT, vT],
              [WT, MT]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [BT, hT, [WT, MT]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [BT, Tw],
              [hT, Tw],
              [WT, MT]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [hT, [WT, MT]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [WT, MT]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [BT, hT, [WT, ST]],
            [/droid.+; (shield)( bui|\))/i],
            [hT, [BT, PT],
              [WT, ST]
            ],
            [/(playstation \w+)/i],
            [hT, [BT, nT],
              [WT, ST]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [hT, [BT, KT],
              [WT, ST]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [hT, [BT, aT],
              [WT, uT]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [BT, hT, [WT, uT]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [hT, [BT, sT],
              [WT, uT]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [hT, [BT, XT],
              [WT, uT]
            ],
            [/(opwwe\d{3})/i],
            [hT, [BT, qT],
              [WT, uT]
            ],
            [/(moto 360)/i],
            [hT, [BT, jT],
              [WT, uT]
            ],
            [/(smartwatch 3)/i],
            [hT, [BT, nT],
              [WT, uT]
            ],
            [/(g watch r)/i],
            [hT, [BT, cT],
              [WT, uT]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [hT, [BT, JT],
              [WT, uT]
            ],
            [/droid.+; (glass) \d/i],
            [hT, [BT, LT],
              [WT, uT]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [BT, hT, [WT, uT]],
            [/; (quest( \d| pro)?)/i],
            [hT, [BT, OT],
              [WT, uT]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [BT, [WT, fT]],
            [/(aeobc)\b/i],
            [hT, [BT, kT],
              [WT, fT]
            ],
            [/(homepod).+mac os/i],
            [hT, [BT, XT],
              [WT, fT]
            ],
            [/windows iot/i],
            [
              [WT, fT]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [hT, [WT, AT]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [hT, [WT, DT]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [WT, DT]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [WT, AT]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [hT, [BT, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [FT, [mT, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [mT, FT],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [FT, [mT, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [mT, FT],
            [/ladybird\//i],
            [
              [mT, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [FT, mT]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [mT, FT],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [mT, [FT, Nw, dw]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [FT, Nw, dw],
              [mT, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [FT, /_/g, "."],
              [mT, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [mT, ZT],
              [FT, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [FT, mT],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [mT, /(.+)/, "$1 Touch"], FT
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [mT, FT],
            [/\(bb(10);/i],
            [FT, [mT, lT]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [FT, [mT, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [FT, [mT, eT + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [FT, [mT, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [FT, [mT, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [FT, [mT, gT + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [mT, CT], FT
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [mT, FT],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [mT, "Solaris"], FT
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [mT, FT]
          ]
        },
        rw = function(TT, wT) {
          if (typeof TT === GT && (wT = TT, TT = rT), !(this instanceof rw)) return new rw(TT, wT).getResult();
          var NT = typeof yT !== YT && yT.navigator ? yT.navigator : rT,
            dT = TT || (NT && NT.userAgent ? NT.userAgent : ""),
            ST = NT && NT.userAgentData ? NT.userAgentData : rT,
            MT = wT ? function(TT, wT) {
              var NT = {};
              for (var dT in TT) wT[dT] && wT[dT].length % 2 === 0 ? NT[dT] = wT[dT].concat(TT[dT]) : NT[dT] = TT[dT];
              return NT
            }(yw, wT) : yw,
            uT = NT && NT.userAgent == dT;
          return this.getBrowser = function() {
            var TT, wT = {};
            return wT[mT] = rT, wT[FT] = rT, ww.call(wT, dT, MT.browser), wT[VT] = typeof(TT = wT[FT]) === oT ? TT.replace(/[^\d\.]/g, "").split(".")[0] : rT, uT && NT && NT.brave && typeof NT.brave.isBrave == xT && (wT[mT] = "Brave"), wT
          }, this.getCPU = function() {
            var TT = {};
            return TT[RT] = rT, ww.call(TT, dT, MT.cpu), TT
          }, this.getDevice = function() {
            var TT = {};
            return TT[BT] = rT, TT[hT] = rT, TT[WT] = rT, ww.call(TT, dT, MT.device), uT && !TT[WT] && ST && ST.mobile && (TT[WT] = AT), uT && "Macintosh" == TT[hT] && NT && typeof NT.standalone !== YT && NT.maxTouchPoints && NT.maxTouchPoints > 2 && (TT[hT] = "iPad", TT[WT] = DT), TT
          }, this.bS = function() {
            var TT = {};
            return TT[mT] = rT, TT[FT] = rT, ww.call(TT, dT, MT.engine), TT
          }, this.getOS = function() {
            var TT = {};
            return TT[mT] = rT, TT[FT] = rT, ww.call(TT, dT, MT.os), uT && !TT[mT] && ST && ST.platform && "Unknown" != ST.platform && (TT[mT] = ST.platform.replace(/chrome os/i, CT).replace(/macos/i, ZT)), TT
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.bS(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return dT
          }, this.setUA = function(TT) {
            return dT = typeof TT === oT && TT.length > 500 ? Tw(TT, 500) : TT, this
          }, this.setUA(dT), this
        };
      rw.VERSION = "1.0.41", rw.BROWSER = tT([mT, FT, VT]), rw.CPU = tT([RT]), rw.DEVICE = tT([hT, BT, WT, ST, AT, MT, DT, uT, fT]), rw.ENGINE = rw.OS = tT([mT, FT]), typeof wT !== YT ? (TT.exports && (wT = TT.exports = rw), wT.UAParser = rw) : NT.amdO ? (dT = function() {
        return rw
      }.call(wT, NT, wT, TT)) === rT || (TT.exports = dT) : typeof yT !== YT && (yT.UAParser = rw);
      var xw = typeof yT !== YT && (yT.jQuery || yT.Zepto);
      if (xw && !xw.ua) {
        var Yw = new rw;
        xw.ua = Yw.getResult(), xw.ua.get = function() {
          return Yw.getUA()
        }, xw.ua.set = function(TT) {
          Yw.setUA(TT);
          var wT = Yw.getResult();
          for (var NT in wT) xw.ua[NT] = wT[NT]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);