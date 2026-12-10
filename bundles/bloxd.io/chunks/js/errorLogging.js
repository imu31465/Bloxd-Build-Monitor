export const id = 41;
export const ids = [41];
export const modules = {
  9159: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BaseExtension: () => te,
      BaseInstrumentation: () => Oe,
      BaseTransport: () => nV,
      CSPInstrumentation: () => sO,
      ConsoleInstrumentation: () => De,
      ConsoleTransport: () => uV,
      EVENT_CLICK: () => Xn,
      EVENT_NAVIGATION: () => Yn,
      EVENT_ROUTE_CHANGE: () => Gn,
      EVENT_SESSION_EXTEND: () => Zn,
      EVENT_SESSION_RESUME: () => wn,
      EVENT_SESSION_START: () => Jn,
      EVENT_VIEW_CHANGED: () => gn,
      ErrorsInstrumentation: () => ve,
      FetchTransport: () => wV,
      InternalLoggerLevel: () => En,
      LogLevel: () => Je,
      MAX_SESSION_PERSISTENCE_TIME: () => HN,
      NavigationInstrumentation: () => xO,
      Observable: () => ge,
      PerformanceInstrumentation: () => zt,
      PersistentSessionsManager: () => Sn,
      SESSION_EXPIRATION_TIME: () => VN,
      SESSION_INACTIVITY_TIME: () => uN,
      STORAGE_KEY: () => ON,
      SessionInstrumentation: () => ue,
      TransportItemType: () => eV,
      UserActionInstrumentation: () => GO,
      UserActionState: () => RO,
      VERSION: () => Ve,
      ViewInstrumentation: () => Se,
      VolatileSessionsManager: () => kn,
      WebVitalsInstrumentation: () => pt,
      allLogLevels: () => we,
      browserMeta: () => zO,
      buildStackFrame: () => Ke,
      captureMetas: () => kV,
      createInternalLogger: () => cV,
      createPromiseBuffer: () => TV,
      createSession: () => AO,
      deepEqual: () => Rn,
      defaultEventDomain: () => tN,
      defaultExceptionType: () => se,
      defaultGlobalObjectKey: () => oV,
      defaultInternalLoggerLevel: () => Wn,
      defaultLogLevel: () => ie,
      faro: () => jN,
      genShortID: () => hn,
      getCurrentTimestamp: () => Bn,
      getDataFromSafariExtensions: () => je,
      getIgnoreUrls: () => EN,
      getInternalFaroFromGlobalObject: () => dN,
      getStackFramesFromError: () => he,
      getTransportBody: () => VV,
      getUrlFromResource: () => WN,
      getWebInstrumentations: () => aO,
      globalObject: () => fN,
      initializeFaro: () => nu,
      internalGlobalObjectKey: () => rN,
      isArray: () => cN,
      isBoolean: () => ZN,
      isDomError: () => SN,
      isDomException: () => kN,
      isElement: () => QN,
      isElementDefined: () => UN,
      yr: () => PN,
      isError: () => vN,
      isErrorDefined: () => pN,
      isErrorEvent: () => IN,
      isEvent: () => DN,
      isEventDefined: () => MN,
      isFunction: () => sN,
      isInstanceOf: () => XN,
      isInt: () => wN,
      isInternalFaroOnGlobalObject: () => BN,
      isMap: () => xN,
      isMapDefined: () => lN,
      isNull: () => gN,
      isNumber: () => iN,
      isObject: () => GN,
      isPrimitive: () => CN,
      isRegExp: () => oN,
      isString: () => JN,
      isSymbol: () => bN,
      isSyntheticEvent: () => aN,
      isThenable: () => yN,
      isToString: () => RN,
      isTypeof: () => hN,
      isUndefined: () => YN,
      makeCoreConfig: () => MV,
      noop: () => Pn,
      osMeta: () => qO,
      parseStacktrace: () => Re,
      sdkMeta: () => NV,
      setInternalFaroOnGlobalObject: () => LN,
      transportItemTypeToBodyKey: () => tV,
      unknownString: () => Ie,
      userActionDataAttribute: () => qt,
      userActionTimeoutDataAttribute: () => At
    });
    const tN = "browser",
      ON = "com.grafana.faro.session",
      VN = 144e5,
      uN = 9e5,
      KN = 1e3,
      HN = uN,
      FN = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: HN
      };
    const fN = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof eN.g ? eN.g : "undefined" !== typeof self ? self : void 0;
    const rN = "_faroInternal";

    function dN() {
      return fN[rN]
    }

    function LN(NN) {
      NN.config.isolate ? NN.internalLogger.debug("Skipping registering internal Faro instance on global object") : (NN.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(fN, rN, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: NN
      }))
    }

    function BN() {
      return rN in fN
    }
    let jN = {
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

    function TN(NN, nN, eN, tN, ON, VN, uN) {
      return nN.debug("Initializing Faro"), jN = {
          api: VN,
          config: eN,
          instrumentations: uN,
          internalLogger: nN,
          metas: tN,
          pause: ON.pause,
          transports: ON,
          unpatchedConsole: NN,
          unpause: ON.unpause
        }, LN(jN),
        function(NN) {
          if (NN.config.preventGlobalExposure) NN.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (NN.internalLogger.debug(`Registering public faro reference in the global scope using "${NN.config.globalObjectKey}" key`), NN.config.globalObjectKey in fN) return void NN.internalLogger.warn(`Skipping global registration due to key "${NN.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(fN, NN.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: NN
            })
          }
        }(jN), jN
    }

    function hN(NN, nN) {
      return typeof NN === nN
    }

    function RN(NN, nN) {
      return Object.prototype.toString.call(NN) === `[object ${nN}]`
    }

    function XN(NN, nN) {
      try {
        return NN instanceof nN
      } catch (eN) {
        return !1
      }
    }
    const YN = NN => hN(NN, "undefined"),
      gN = NN => hN(NN, "null"),
      JN = NN => hN(NN, "string"),
      iN = NN => hN(NN, "number") && !isNaN(NN) || hN(NN, "bigint"),
      wN = NN => iN(NN) && Number.isInteger(NN),
      ZN = NN => hN(NN, "boolean"),
      bN = NN => hN(NN, "symbol"),
      GN = NN => !gN(NN) && hN(NN, "object"),
      sN = NN => hN(NN, "function"),
      cN = NN => RN(NN, "Array"),
      oN = NN => RN(NN, "RegExp"),
      yN = NN => sN(null === NN || void 0 === NN ? void 0 : NN.then),
      CN = NN => !GN(NN) && !sN(NN),
      MN = "undefined" !== typeof Event,
      DN = NN => MN && XN(NN, Event),
      pN = "undefined" !== typeof Error,
      vN = NN => pN && XN(NN, Error),
      IN = NN => RN(NN, "ErrorEvent"),
      SN = NN => RN(NN, "DOMError"),
      kN = NN => RN(NN, "DOMException"),
      UN = "undefined" !== typeof Element,
      QN = NN => UN && XN(NN, Element),
      lN = "undefined" !== typeof Map,
      xN = NN => lN && XN(NN, Map),
      aN = NN => GN(NN) && "nativeEvent" in NN && "preventDefault" in NN && "stopPropagation" in NN;

    function PN(NN) {
      return null == NN || (cN(NN) || JN(NN) ? 0 === NN.length : !!GN(NN) && 0 === Object.keys(NN).length)
    }

    function EN() {
      return jN.transports.transports.flatMap((NN => NN.getIgnoreUrls()))
    }

    function mN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return EN().some((nN => NN && null != NN.match(nN)))
    }

    function WN(NN) {
      return JN(NN) ? NN : NN instanceof URL ? NN.href : !PN(NN) && sN(null === NN || void 0 === NN ? void 0 : NN.toString) ? NN.toString() : void 0
    }
    const zN = "sessionStorage",
      qN = "localStorage";

    function AN(NN) {
      try {
        let nN;
        nN = window[NN];
        const eN = "__faro_storage_test__";
        return nN.setItem(eN, eN), nN.removeItem(eN), !0
      } catch (eN) {
        var nN;
        return null === (nN = jN.internalLogger) || void 0 === nN || nN.info(`Web storage of type ${NN} is not available. Reason: ${eN}`), !1
      }
    }

    function Nn(NN, nN) {
      return Vn(nN) ? window[nN].getItem(NN) : null
    }

    function nn(NN, nN, eN) {
      if (Vn(eN)) try {
        window[eN].setItem(NN, nN)
      } catch (tN) {}
    }

    function en(NN, nN) {
      Vn(nN) && window[nN].removeItem(NN)
    }
    const tn = AN(qN),
      On = AN(zN);

    function Vn(NN) {
      return NN === qN ? tn : NN === zN && On
    }

    function un(NN) {
      return un = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, un(NN)
    }

    function Kn(NN) {
      var nN = function(NN, nN) {
        if ("object" != un(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != un(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == un(nN) ? nN : nN + ""
    }

    function Hn(NN, nN, eN) {
      return (nN = Kn(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Fn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function fn(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Fn(Object(eN), !0).forEach((function(nN) {
          Hn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Fn(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function rn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jN;
      var nN, eN, tN;
      const ON = NN.config.sessionTracking,
        VN = null !== (nN = null !== (eN = null === ON || void 0 === ON || null === (tN = ON.sampler) || void 0 === tN ? void 0 : tN.call(ON, {
          metas: NN.metas.value
        })) && void 0 !== eN ? eN : null === ON || void 0 === ON ? void 0 : ON.samplingRate) && void 0 !== nN ? nN : 1,
        uN = "number" === typeof VN ? function(NN) {
          return Math.min(1, Math.max(0, NN))
        }(VN) : 0;
      if (!(uN > 0)) return !1;
      if (1 === uN) return !0;
      try {
        const NN = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === NN || void 0 === NN ? void 0 : NN.getRandomValues)) {
          const nN = new Uint32Array(1);
          return NN.getRandomValues(nN), nN[0] / Math.pow(2, 32) < uN
        }
      } catch (KN) {}
      return Math.random() < uN
    }

    function dn() {
      return Date.now()
    }

    function Ln() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Bn() {
      return (new Date).toISOString()
    }

    function jn(NN) {
      return new Date(NN).toISOString()
    }
    const Tn = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function hn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const nN = new Uint32Array(NN),
        eN = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === eN || void 0 === eN ? void 0 : eN.getRandomValues) eN.getRandomValues(nN);
      else
        for (let ON = 0; ON < NN; ON++) nN[ON] = Math.floor(4294967296 * Math.random());
      let tN = "";
      for (let ON = 0; ON < NN; ON++) tN += Tn[nN[ON] % 59];
      return tN
    }

    function Rn(NN, nN) {
      if (NN === nN) return !0;
      if (hN(NN, "number") && isNaN(NN)) return hN(nN, "number") && isNaN(nN);
      const eN = cN(NN),
        tN = cN(nN);
      if (eN !== tN) return !1;
      if (eN && tN) {
        const eN = NN.length;
        if (eN !== nN.length) return !1;
        for (let tN = eN; 0 !== tN--;)
          if (!Rn(NN[tN], nN[tN])) return !1;
        return !0
      }
      const ON = GN(NN),
        VN = GN(nN);
      if (ON !== VN) return !1;
      if (NN && nN && ON && VN) {
        const eN = Object.keys(NN),
          tN = Object.keys(nN);
        if (eN.length !== tN.length) return !1;
        for (let NN of eN)
          if (!tN.includes(NN)) return !1;
        for (let ON of eN)
          if (!Rn(NN[ON], nN[ON])) return !1;
        return !0
      }
      return !1
    }
    const Xn = "click",
      Yn = "navigation",
      gn = "view_changed",
      Jn = "session_start",
      wn = "session_resume",
      Zn = "session_extend",
      bn = "service_name_override",
      Gn = "route_change";

    function sn() {
      let {
        sessionId: NN,
        started: nN,
        lastActivity: eN,
        isSampled: tN = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, ON = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jN;
      var VN;
      const uN = dn(),
        KN = null === (VN = ON.config) || void 0 === VN || null === (VN = VN.sessionTracking) || void 0 === VN ? void 0 : VN.generateSessionId;
      return null == NN && (NN = "function" === typeof KN ? KN() : hn()), {
        sessionId: NN,
        lastActivity: null !== eN && void 0 !== eN ? eN : uN,
        started: null !== nN && void 0 !== nN ? nN : uN,
        isSampled: tN
      }
    }

    function cn(NN) {
      if (null == NN) return !1;
      const nN = dn();
      return nN - NN.started < 144e5 && nN - NN.lastActivity < uN
    }

    function yn(NN) {
      let {
        fetchUserSession: nN,
        storeUserSession: eN,
        adoptSession: tN,
        updateInterval: ON = 0
      } = NN, KN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jN, HN = 0;
      return function() {
        let {
          forceSessionExtend: NN = !1,
          refreshActivity: FN = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var fN, rN;
        if (!nN || !eN) return;
        const dN = dn();
        if (!NN && dN < HN && HN - dN <= ON) return;
        const LN = KN.config.sessionTracking,
          BN = null === LN || void 0 === LN ? void 0 : LN.persistent;
        if (BN && !tn || !BN && !On) return;
        const jN = nN();
        if (HN = Math.min(dN + ON, (null !== (fN = null === jN || void 0 === jN ? void 0 : jN.started) && void 0 !== fN ? fN : dN) + VN, (null !== (rN = null === jN || void 0 === jN ? void 0 : jN.lastActivity) && void 0 !== rN ? rN : dN) + uN), !1 === NN && cn(jN)) {
          var TN;
          FN && eN(fn(fn({}, jN), {}, {
            lastActivity: dN
          }));
          const NN = null === (TN = KN.metas.value.session) || void 0 === TN ? void 0 : TN.id;
          null != tN && null != jN.sessionMeta && jN.sessionId !== NN && tN(jN.sessionMeta)
        } else {
          var hN, RN, XN;
          let NN = Mn(sn({
            isSampled: rn(KN)
          }, KN), jN, KN);
          HN = dN + ON, eN(NN), null === (hN = KN.api) || void 0 === hN || hN.setSession(NN.sessionMeta), null === LN || void 0 === LN || null === (RN = LN.onSessionChange) || void 0 === RN || RN.call(LN, null !== (XN = null === jN || void 0 === jN ? void 0 : jN.sessionMeta) && void 0 !== XN ? XN : null, NN.sessionMeta)
        }
      }
    }

    function Cn(NN) {
      let nN, {
          fetchUserSession: eN,
          storeUserSession: tN,
          updateInterval: ON = 0
        } = NN,
        VN = 0;
      return NN => {
        const uN = dn();
        if (NN === nN && uN < VN && VN - uN <= ON) return;
        nN = NN, VN = uN + ON;
        const KN = eN();
        (null === KN || void 0 === KN ? void 0 : KN.sessionId) === NN && cn(KN) && tN(fn(fn({}, KN), {}, {
          lastActivity: uN
        }))
      }
    }

    function Mn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jN;
      var tN, ON, VN, uN, KN, HN;
      const FN = fn(fn({}, NN), {}, {
          sessionMeta: {
            id: NN.sessionId,
            attributes: pn(fn(fn(fn({}, null === (tN = eN.config.sessionTracking) || void 0 === tN || null === (tN = tN.session) || void 0 === tN ? void 0 : tN.attributes), null !== (ON = null === (VN = eN.metas.value.session) || void 0 === VN ? void 0 : VN.attributes) && void 0 !== ON ? ON : {}), {}, {
              isSampled: NN.isSampled.toString()
            }))
          }
        }),
        fN = null !== (uN = null === (KN = eN.metas.value.session) || void 0 === KN ? void 0 : KN.overrides) && void 0 !== uN ? uN : null === nN || void 0 === nN || null === (HN = nN.sessionMeta) || void 0 === HN ? void 0 : HN.overrides;
      PN(fN) || (FN.sessionMeta.overrides = fN);
      const rN = null === nN || void 0 === nN ? void 0 : nN.sessionId;
      return null != rN && (FN.sessionMeta.attributes.previousSession = rN), FN
    }

    function Dn(NN) {
      let {
        fetchUserSession: nN,
        storeUserSession: eN
      } = NN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jN, ON = !1;
      return function(NN) {
        if (ON) return;
        const VN = NN.session,
          uN = nN();
        let KN = null === VN || void 0 === VN ? void 0 : VN.id;
        const HN = null === VN || void 0 === VN ? void 0 : VN.attributes,
          FN = null === VN || void 0 === VN ? void 0 : VN.overrides,
          fN = null === uN || void 0 === uN ? void 0 : uN.sessionMeta,
          rN = null === fN || void 0 === fN ? void 0 : fN.overrides,
          dN = !!FN && !Rn(FN, rN),
          LN = !!HN && !Rn(HN, null === fN || void 0 === fN ? void 0 : fN.attributes);
        if (VN && KN !== (null === uN || void 0 === uN ? void 0 : uN.sessionId) || LN || dN) {
          var BN, jN;
          const NN = null != uN && KN === uN.sessionId,
            nN = Mn(NN ? uN : sn({
              sessionId: KN,
              isSampled: rn(tN)
            }, tN), uN, tN),
            VN = null === uN || void 0 === uN || null === (BN = uN.sessionMeta) || void 0 === BN || null === (BN = BN.attributes) || void 0 === BN ? void 0 : BN.previousSession;
          NN && null != VN && VN !== nN.sessionId && (nN.sessionMeta.attributes.previousSession = VN), (null === (jN = nN.sessionMeta.attributes) || void 0 === jN ? void 0 : jN.previousSession) === nN.sessionId && delete nN.sessionMeta.attributes.previousSession, eN(nN),
            function(NN, nN) {
              let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var ON, VN, uN;
              if (!nN) return;
              const KN = eN.serviceName,
                HN = null !== (ON = null !== (VN = tN.serviceName) && void 0 !== VN ? VN : null === (uN = NN.metas.value.app) || void 0 === uN ? void 0 : uN.name) && void 0 !== ON ? ON : "";
              KN && KN !== HN && NN.api.pushEvent(bn, {
                serviceName: KN,
                previousServiceName: HN
              })
            }(tN, dN, FN, rN), ON = !0;
          try {
            tN.api.setSession(nN.sessionMeta)
          } finally {
            ON = !1
          }
        }
      }
    }

    function pn(NN) {
      const nN = {};
      for (const eN of Object.keys(NN)) {
        const tN = NN[eN];
        void 0 !== tN && (nN[eN] = tN)
      }
      return nN
    }

    function vn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== NN && void 0 !== NN ? NN : {}, function() {
        const NN = new WeakSet;
        return function(nN, eN) {
          if (GN(eN) && null !== eN) {
            if (NN.has(eN)) return null;
            NN.add(eN)
          }
          return eN
        }
      }())
    }

    function In() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const nN = {};
      for (const [eN, tN] of Object.entries(NN)) nN[eN] = GN(tN) && null !== tN ? vn(tN) : String(tN);
      return nN
    }
    var Sn = class NN {
      constructor() {
        var nN = this;
        let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jN;
        this.context = eN, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = NN => {
          this.adopting = !0;
          try {
            var nN;
            null === (nN = this.context.api) || void 0 === nN || nN.setSession(NN)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: NN = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return nN.updateUserSession({
            refreshActivity: NN
          })
        }, this.recordActivity = Cn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession,
          updateInterval: KN
        }), this.updateUserSession = yn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: KN
        }, eN), this.init()
      }
      static removeUserSession() {
        en(ON, NN.storageTypeLocal)
      }
      static storeUserSession(nN) {
        nn(ON, vn(nN), NN.storageTypeLocal)
      }
      static fetchUserSession() {
        const nN = Nn(ON, NN.storageTypeLocal);
        return nN ? JSON.parse(nN) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var NN;
            this.updateSession({
              refreshActivity: !1
            });
            const nN = null === (NN = this.context.api) || void 0 === NN || null === (NN = NN.getSession()) || void 0 === NN ? void 0 : NN.id;
            nN && this.recordActivity(nN)
          }
        })), this.context.metas.addListener(Dn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession
        }, this.context))
      }
    };
    Sn.storageTypeLocal = qN;
    var kn = class NN {
      constructor() {
        var nN = this;
        let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jN;
        this.context = eN, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: NN = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return nN.updateUserSession({
            refreshActivity: NN
          })
        }, this.recordActivity = Cn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession,
          updateInterval: KN
        }), this.updateUserSession = yn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession,
          updateInterval: KN
        }, eN), this.init()
      }
      static removeUserSession() {
        en(ON, NN.storageTypeSession)
      }
      static storeUserSession(nN) {
        nn(ON, vn(nN), NN.storageTypeSession)
      }
      static fetchUserSession() {
        const nN = Nn(ON, NN.storageTypeSession);
        return nN ? JSON.parse(nN) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var NN;
            this.updateSession({
              refreshActivity: !1
            });
            const nN = null === (NN = this.context.api) || void 0 === NN || null === (NN = NN.getSession()) || void 0 === NN ? void 0 : NN.id;
            nN && this.recordActivity(nN)
          }
        })), this.context.metas.addListener(Dn({
          fetchUserSession: NN.fetchUserSession,
          storeUserSession: NN.storeUserSession
        }, this.context))
      }
    };
    kn.storageTypeSession = zN;
    const Un = new WeakMap;

    function Qn(NN) {
      let nN = Un.get(NN);
      if (!nN) {
        let eN = [],
          tN = [];
        nN = {
          addSessionUpdateListener: NN => {
            eN.push(NN)
          },
          removeSessionUpdateListener: NN => {
            eN = eN.filter((nN => nN !== NN))
          },
          notifySessionUpdate: NN => {
            eN.forEach((nN => nN(NN)))
          },
          shouldCapture: () => tN.every((NN => NN())),
          addCaptureFilter: NN => {
            tN.push(NN)
          },
          removeCaptureFilter: NN => {
            tN = tN.filter((nN => nN !== NN))
          }
        }, Un.set(NN, nN)
      }
      return nN
    }
    var xn = class {
      constructor(NN, nN, eN) {
        this.metas = NN, this.transports = nN, this.onActivate = eN, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = NN => {
          var nN, eN, tN;
          const ON = this.pending;
          var VN, uN;
          if ("overrides" === NN.type) return void(this.pending = {
            reset: null !== (VN = null === ON || void 0 === ON ? void 0 : ON.reset) && void 0 !== VN && VN,
            inheritOverrides: null === (uN = null === ON || void 0 === ON ? void 0 : ON.inheritOverrides) || void 0 === uN || uN,
            session: fn(fn({}, null === ON || void 0 === ON ? void 0 : ON.session), {}, {
              overrides: fn(fn({}, null === ON || void 0 === ON ? void 0 : ON.session.overrides), NN.overrides)
            })
          });
          const KN = NN.session,
            HN = PN(KN) || null != KN && "id" in KN && !KN.id,
            FN = null !== (nN = null === KN || void 0 === KN ? void 0 : KN.overrides) && void 0 !== nN ? nN : null === ON || void 0 === ON ? void 0 : ON.session.overrides;
          this.pending = {
            reset: HN || !(null === KN || void 0 === KN ? void 0 : KN.id) && null !== (eN = null === ON || void 0 === ON ? void 0 : ON.reset) && void 0 !== eN && eN,
            inheritOverrides: !(!NN.overrides && void 0 !== (null === KN || void 0 === KN ? void 0 : KN.overrides)) && (null === (tN = null === ON || void 0 === ON ? void 0 : ON.inheritOverrides) || void 0 === tN || tN),
            session: {
              id: null === KN || void 0 === KN ? void 0 : KN.id,
              attributes: (null === KN || void 0 === KN ? void 0 : KN.attributes) && fn({}, KN.attributes),
              overrides: NN.overrides ? fn(fn({}, null === ON || void 0 === ON ? void 0 : ON.session.overrides), NN.overrides) : FN && fn({}, FN)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var NN, nN;
        this.waiting = !0, Qn(this.metas).addSessionUpdateListener(this.recordUpdate), Qn(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (NN = (nN = this.metas).addCaptureListener) || void 0 === NN || NN.call(nN, this.activate), this.activate()
      }
      destroy() {
        var NN, nN;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Qn(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (NN = (nN = this.metas).removeCaptureListener) || void 0 === NN || NN.call(nN, this.activate), Qn(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function an(NN) {
      return (null === NN || void 0 === NN ? void 0 : NN.persistent) ? Sn : kn
    }

    function Pn() {}
    let En = function(NN) {
      return NN[NN.OFF = 0] = "OFF", NN[NN.ERROR = 1] = "ERROR", NN[NN.WARN = 2] = "WARN", NN[NN.INFO = 3] = "INFO", NN[NN.VERBOSE = 4] = "VERBOSE", NN
    }({});
    const mn = {
        debug: Pn,
        error: Pn,
        info: Pn,
        prefix: "Faro",
        warn: Pn
      },
      Wn = 1;

    function zn(NN) {
      return zn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, zn(NN)
    }

    function qn(NN) {
      var nN = function(NN, nN) {
        if ("object" != zn(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != zn(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == zn(nN) ? nN : nN + ""
    }

    function An(NN, nN, eN) {
      return (nN = qn(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Ne(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function ne(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Ne(Object(eN), !0).forEach((function(nN) {
          An(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Ne(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }
    const ee = ne({}, console);
    var te = class {
        constructor() {
          this.unpatchedConsole = ee, this.internalLogger = mn, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.internalLogger.debug(`${this.name}\n`, ...nN)
        }
        logInfo() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.internalLogger.info(`${this.name}\n`, ...nN)
        }
        logWarn() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.internalLogger.warn(`${this.name}\n`, ...nN)
        }
        logError() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.internalLogger.error(`${this.name}\n`, ...nN)
        }
      },
      Oe = class extends te {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const Ve = "2.12.1";
    var ue = class extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = Ve, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(NN) {
        var nN;
        const eN = NN.session;
        if (eN && eN.id !== (null === (nN = this.notifiedSession) || void 0 === nN ? void 0 : nN.id)) {
          var tN;
          if (this.isAdoptingSession()) return void(this.notifiedSession = eN);
          if (this.notifiedSession && this.notifiedSession.id === (null === (tN = eN.attributes) || void 0 === tN ? void 0 : tN.previousSession)) return this.api.pushEvent(Zn, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = eN);
          this.notifiedSession = eN, this.api.pushEvent(Jn, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(NN, nN, eN) {
        const tN = null === eN || void 0 === eN ? void 0 : eN.session;
        let ON, VN, uN = NN.fetchUserSession();
        if (nN.persistent && nN.maxSessionPersistenceTime && uN) {
          const NN = dn();
          uN.lastActivity < NN - nN.maxSessionPersistenceTime && (Sn.removeUserSession(), uN = null)
        }
        const KN = cn(uN);
        if ((null === eN || void 0 === eN ? void 0 : eN.reset) || !KN || (null === tN || void 0 === tN ? void 0 : tN.id) && tN.id !== (null === uN || void 0 === uN ? void 0 : uN.sessionId)) {
          var HN, FN, fN, rN, dN, LN;
          VN = sn({
            sessionId: (null === eN || void 0 === eN ? void 0 : eN.reset) ? void 0 : null !== (HN = null === tN || void 0 === tN ? void 0 : tN.id) && void 0 !== HN ? HN : null === (FN = nN.session) || void 0 === FN ? void 0 : FN.id,
            isSampled: rn(this)
          }, this);
          const NN = VN.sessionId,
            BN = eN && KN ? null === uN || void 0 === uN || null === (fN = uN.sessionMeta) || void 0 === fN ? void 0 : fN.overrides : void 0,
            jN = BN ? fn(fn({}, null === (rN = nN.session) || void 0 === rN ? void 0 : rN.overrides), BN) : null === (dN = nN.session) || void 0 === dN ? void 0 : dN.overrides;
          VN.sessionMeta = fn({
            id: NN,
            attributes: fn({
              isSampled: VN.isSampled.toString()
            }, null === (LN = nN.session) || void 0 === LN ? void 0 : LN.attributes)
          }, jN ? {
            overrides: jN
          } : {}), ON = Jn
        } else {
          var BN, jN;
          const NN = null === uN || void 0 === uN ? void 0 : uN.sessionId;
          VN = sn({
            sessionId: NN,
            isSampled: uN.isSampled || !1,
            started: null === uN || void 0 === uN ? void 0 : uN.started
          }, this);
          const eN = null === uN || void 0 === uN ? void 0 : uN.sessionMeta,
            tN = fn(fn({}, null === (BN = nN.session) || void 0 === BN ? void 0 : BN.overrides), null === eN || void 0 === eN ? void 0 : eN.overrides);
          VN.sessionMeta = fn(fn({}, nN.session), {}, {
            id: NN,
            attributes: fn(fn(fn({}, null === (jN = nN.session) || void 0 === jN ? void 0 : jN.attributes), null === eN || void 0 === eN ? void 0 : eN.attributes), {}, {
              isSampled: VN.isSampled.toString()
            }),
            overrides: tN
          }), ON = wn
        }
        var TN;
        if (tN && (VN.sessionMeta = fn(fn({}, VN.sessionMeta), {}, {
            attributes: fn(fn(fn({}, null === (TN = VN.sessionMeta) || void 0 === TN ? void 0 : TN.attributes), tN.attributes), {}, {
              isSampled: VN.isSampled.toString()
            })
          }), tN.overrides)) {
          const NN = (null === eN || void 0 === eN ? void 0 : eN.inheritOverrides) ? fn(fn({}, VN.sessionMeta.overrides), tN.overrides) : tN.overrides;
          Object.keys(NN).length > 0 ? VN.sessionMeta.overrides = NN : delete VN.sessionMeta.overrides
        }
        return {
          initialSession: VN,
          lifecycleType: ON
        }
      }
      registerBeforeSendHook(NN) {
        var nN;
        this.beforeSendHook = nN => {
          var eN, tN;
          const ON = null === (eN = nN.meta.session) || void 0 === eN ? void 0 : eN.id;
          ON && !this.transports.isPaused() && NN(ON);
          const VN = null === (tN = nN.meta.session) || void 0 === tN ? void 0 : tN.attributes;
          if (VN && "true" === (null === VN || void 0 === VN ? void 0 : VN.isSampled)) {
            var uN;
            let NN = JSON.parse(JSON.stringify(nN));
            const eN = null === (uN = NN.meta.session) || void 0 === uN ? void 0 : uN.attributes;
            var KN;
            if (null === eN || void 0 === eN || delete eN.isSampled, 0 === Object.keys(null !== eN && void 0 !== eN ? eN : {}).length) null === (KN = NN.meta.session) || void 0 === KN || delete KN.attributes;
            return NN
          }
          return null
        }, null === (nN = this.transports) || void 0 === nN || nN.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var NN;
        this.logDebug("init session instrumentation");
        const nN = document.prerendering;
        var eN;
        if ((null === (NN = this.config.sessionTracking) || void 0 === NN ? void 0 : NN.enabled) && (nN || this.prerenderSession)) return null !== (eN = this.prerenderSession) && void 0 !== eN || (this.prerenderSession = new xn(this.metas, this.transports, (NN => {
          this.prerenderSession = void 0, this.initializeSession(NN)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(NN) {
        const nN = this.config.sessionTracking;
        if (null === nN || void 0 === nN ? void 0 : nN.enabled) {
          var eN, tN;
          const ON = an(nN),
            VN = new ON(this);
          this.isAdoptingSession = VN.isAdopting, this.registerBeforeSendHook(VN.recordActivity);
          const {
            initialSession: uN,
            lifecycleType: KN
          } = this.createInitialSession(ON, nN, NN);
          ON.storeUserSession(uN);
          const HN = uN.sessionMeta;
          this.notifiedSession = HN, this.api.setSession(HN), this.captureListener = () => {
            this.transports.isPaused() || VN.updateSession({
              refreshActivity: !1
            })
          }, null === (eN = (tN = this.metas).addCaptureListener) || void 0 === eN || eN.call(tN, this.captureListener), KN === Jn && this.api.pushEvent(Jn, {}, void 0, {
            skipDedupe: !0
          }), KN === wn && this.api.pushEvent(wn, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var NN, nN, eN;
        (null === (NN = this.prerenderSession) || void 0 === NN || NN.destroy(), this.captureListener) && (null === (nN = (eN = this.metas).removeCaptureListener) || void 0 === nN || nN.call(eN, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Ke(NN, nN, eN, tN) {
      const ON = {
        filename: NN || document.location.href,
        function: nN || "?"
      };
      return void 0 !== eN && (ON.lineno = eN), void 0 !== tN && (ON.colno = tN), ON
    }
    const He = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Fe = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      fe = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      re = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      de = "safari-extension",
      Le = "safari-web-extension",
      Be = /Minified React error #\d+;/i;

    function je(NN, nN) {
      const eN = null === NN || void 0 === NN ? void 0 : NN.includes(de),
        tN = !eN && (null === NN || void 0 === NN ? void 0 : NN.includes("safari-web-extension"));
      return eN || tN ? [(null === NN || void 0 === NN ? void 0 : NN.includes("@")) ? NN.split("@")[0] : NN, eN ? `${de}:${nN}` : `${Le}:${nN}`] : [NN, nN]
    }
    const Te = 1024;

    function he(NN) {
      let nN = [];
      NN.stacktrace ? nN = NN.stacktrace.split("\n").filter(((NN, nN) => nN % 2 === 0)) : NN.stack && (nN = NN.stack.split("\n"));
      const eN = nN.reduce(((nN, eN, tN) => {
        if (eN.length > Te) return nN;
        let ON, VN, uN, KN, HN;
        if (ON = He.exec(eN)) {
          if (VN = ON[1], uN = ON[2], KN = ON[3], HN = ON[4], null === uN || void 0 === uN ? void 0 : uN.startsWith("eval")) {
            const NN = Fe.exec(uN);
            NN && (uN = NN[1], KN = NN[2], HN = NN[3])
          }
          uN = (null === uN || void 0 === uN ? void 0 : uN.startsWith("address at ")) ? uN.substring(11) : uN, [VN, uN] = je(VN, uN)
        } else if (ON = fe.exec(eN)) {
          if (VN = ON[1], uN = ON[3], KN = ON[4], HN = ON[5], uN && uN.includes(" > eval")) {
            const NN = re.exec(uN);
            NN && (VN = VN || "eval", uN = NN[1], KN = NN[2])
          } else 0 === tN && !HN && iN(NN.columnNumber) && (HN = String(NN.columnNumber + 1));
          [VN, uN] = je(VN, uN)
        }
        return (uN || VN) && nN.push(Ke(uN, VN, KN ? Number(KN) : void 0, HN ? Number(HN) : void 0)), nN
      }), []);
      return Be.test(NN.message) ? eN.slice(1) : eN
    }

    function Re(NN) {
      return {
        frames: he(NN)
      }
    }
    const Xe = "http-request-start",
      Ye = "http-request-end";
    var ge = class NN {
      constructor() {
        this.subscribers = []
      }
      subscribe(NN) {
        return this.subscribers.push(NN), {
          unsubscribe: () => this.unsubscribe(NN)
        }
      }
      unsubscribe(NN) {
        this.subscribers = this.subscribers.filter((nN => nN !== NN))
      }
      notify(NN) {
        this.subscribers.forEach((nN => nN(NN)))
      }
      first() {
        const nN = new NN,
          eN = NN => {
            nN.notify(NN), tN.unsubscribe()
          },
          tN = this.subscribe(eN),
          ON = nN.unsubscribe.bind(nN);
        return this.withUnsubscribeOverride(nN, ON, eN)
      }
      takeWhile(nN) {
        const eN = new NN,
          tN = NN => {
            nN(NN) ? eN.notify(NN) : eN.unsubscribe(tN)
          };
        this.subscribe(tN);
        const ON = eN.unsubscribe.bind(eN);
        return this.withUnsubscribeOverride(eN, ON, tN)
      }
      filter(nN) {
        const eN = new NN,
          tN = NN => {
            nN(NN) && eN.notify(NN)
          };
        this.subscribe(tN);
        const ON = eN.unsubscribe.bind(eN);
        return this.withUnsubscribeOverride(eN, ON, tN)
      }
      merge() {
        const nN = new NN,
          eN = [];
        for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
        ON.forEach((NN => {
          const tN = NN.subscribe((NN => {
            nN.notify(NN)
          }));
          eN.push(tN)
        }));
        const uN = nN.unsubscribeAll.bind(nN);
        return nN.unsubscribe = () => {
          eN.forEach((NN => NN.unsubscribe())), uN()
        }, nN
      }
      withUnsubscribeOverride(NN, nN, eN) {
        return NN.unsubscribe = NN => {
          nN(NN), this.unsubscribe(eN)
        }, NN
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Je = function(NN) {
      return NN.TRACE = "trace", NN.DEBUG = "debug", NN.INFO = "info", NN.LOG = "log", NN.WARN = "warn", NN.ERROR = "error", NN
    }({});
    const ie = "log",
      we = ["trace", "debug", "info", "log", "warn", "error"];
    let Ze, be = !1;
    const Ge = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      se = "Error",
      ce = NN => NN.map((NN => GN(NN) ? vn(NN) : String(NN))).join(" ");

    function oe(NN) {
      let nN, eN, tN, ON, VN = [];
      if (IN(NN) && NN.error) nN = NN.error.message, eN = NN.error.name, VN = he(NN.error);
      else if ((tN = SN(NN)) || kN(NN)) {
        const {
          name: ON,
          message: VN
        } = NN;
        eN = null !== ON && void 0 !== ON ? ON : tN ? "DOMError" : "DOMException", nN = VN ? `${eN}: ${VN}` : eN
      } else vN(NN) ? (eN = NN.name, nN = NN.message, VN = he(NN)) : (GN(NN) || (ON = DN(NN))) && (eN = ON ? NN.constructor.name : void 0, nN = `Non-Error exception captured with keys: ${Object.keys(NN)}`);
      return [nN, eN, VN]
    }

    function ye(NN) {
      const [nN, eN, tN, ON, VN] = NN;
      let uN, KN, HN = [];
      const FN = JN(nN),
        fN = Ke(eN, "?", tN, ON);
      return VN || !FN ? ([uN, KN, HN] = oe(null !== VN && void 0 !== VN ? VN : nN), 0 === HN.length && (HN = [fN])) : FN && ([uN, KN] = function(NN) {
        var nN, eN;
        const tN = NN.match(Ge),
          ON = null !== (nN = null === tN || void 0 === tN ? void 0 : tN[1]) && void 0 !== nN ? nN : se;
        return [null !== (eN = null === tN || void 0 === tN ? void 0 : tN[2]) && void 0 !== eN ? eN : NN, ON]
      }(nN), HN = [fN]), {
        value: uN,
        type: KN,
        stackFrames: HN
      }
    }

    function Ce(NN, nN) {
      return vN(NN[0]) ? ye(NN) : {
        value: nN(NN)
      }
    }
    const Me = NN => NN.map((NN => {
      try {
        return String(NN)
      } catch (nN) {
        return ""
      }
    })).join(" ");
    var De = class NN extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = Ve, this.errorSerializer = Me
      }
      initialize() {
        var nN, eN;
        const tN = this.config.consoleInstrumentation,
          ON = (null === tN || void 0 === tN ? void 0 : tN.serializeErrors) || !!(null === tN || void 0 === tN ? void 0 : tN.errorSerializer);
        this.errorSerializer = ON ? null !== (nN = null === tN || void 0 === tN ? void 0 : tN.errorSerializer) && void 0 !== nN ? nN : ce : Me;
        const VN = null !== (eN = null === tN || void 0 === tN ? void 0 : tN.disabledLevels) && void 0 !== eN ? eN : NN.defaultDisabledLevels,
          uN = function(NN) {
            if (Ze || (Ze = new ge), !be) {
              const nN = null !== NN && void 0 !== NN ? NN : ee;
              we.forEach((NN => {
                console[NN] = function() {
                  for (var eN, tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
                  Ze.notify({
                    type: "console",
                    level: NN,
                    args: ON
                  }), null === (eN = nN[NN]) || void 0 === eN || eN.apply(console, ON)
                }
              })), be = !0
            }
            return Ze
          }(this.unpatchedConsole);
        this.subscription = uN.subscribe((nN => {
          let {
            level: eN,
            args: ON
          } = nN;
          if (!VN.includes(eN)) try {
            if (eN !== Je.ERROR || (null === tN || void 0 === tN ? void 0 : tN.consoleErrorAsLog))
              if (eN === Je.ERROR && (null === tN || void 0 === tN ? void 0 : tN.consoleErrorAsLog)) {
                const {
                  value: nN,
                  type: tN,
                  stackFrames: VN
                } = Ce(ON, this.errorSerializer);
                this.api.pushLog(nN ? [NN.consoleErrorPrefix + nN] : ON, {
                  level: eN,
                  context: {
                    value: null !== nN && void 0 !== nN ? nN : "",
                    type: null !== tN && void 0 !== tN ? tN : "",
                    stackFrames: (null === VN || void 0 === VN ? void 0 : VN.length) ? ce(VN) : ""
                  }
                })
              } else this.api.pushLog(ON, {
                level: eN
              });
            else {
              const {
                value: nN,
                type: eN,
                stackFrames: tN
              } = Ce(ON, this.errorSerializer);
              if (nN && !eN && !tN) return void this.api.pushError(new Error(NN.consoleErrorPrefix + nN));
              this.api.pushError(new Error(NN.consoleErrorPrefix + nN), {
                type: eN,
                stackFrames: tN
              })
            }
          } catch (uN) {
            this.logError(uN)
          }
        }))
      }
      destroy() {
        var NN;
        null === (NN = this.subscription) || void 0 === NN || NN.unsubscribe(), this.subscription = void 0
      }
    };
    De.defaultDisabledLevels = [Je.DEBUG, Je.TRACE, Je.LOG], De.consoleErrorPrefix = "console.error: ";
    const pe = [];
    var ve = class extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = Ve
      }
      initialize() {
        this.logDebug("Initializing"),
          function(NN) {
            const nN = window.onerror;
            window.onerror = function() {
              for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
              try {
                const {
                  value: nN,
                  type: eN,
                  stackFrames: ON
                } = ye(tN), VN = tN[4];
                if (nN) {
                  const tN = {
                    type: eN,
                    stackFrames: ON
                  };
                  null != VN && (tN.originalError = VN), NN.pushError(new Error(nN), tN)
                }
              } finally {
                null === nN || void 0 === nN || nN.apply(window, tN)
              }
            }
          }(this.api),
          function(NN) {
            const nN = nN => {
              var eN;
              let tN, ON, VN = nN;
              if (VN.reason) VN = nN.reason;
              else if (null === (eN = nN.detail) || void 0 === eN ? void 0 : eN.reason) {
                var uN;
                VN = null === (uN = nN.detail) || void 0 === uN ? void 0 : uN.reason
              }
              let KN = [];
              CN(VN) ? (tN = `Non-Error promise rejection captured with value: ${String(VN)}`, ON = "UnhandledRejection") : [tN, ON, KN] = oe(VN), tN && NN.pushError(new Error(tN), {
                type: ON,
                stackFrames: KN
              })
            };
            window.addEventListener("unhandledrejection", nN), pe.push(nN)
          }(this.api)
      }
    };
    const Ie = "unknown";
    var Se = class extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = Ve, this.waitingForActivation = !1, this.sendViewChangedEvent = NN => {
          var nN;
          if (this.waitingForActivation || document.prerendering) return;
          const eN = NN.view;
          if (eN && eN.name !== (null === (nN = this.notifiedView) || void 0 === nN ? void 0 : nN.name)) {
            var tN, ON, VN;
            const NN = null !== (tN = null === (ON = this.notifiedView) || void 0 === ON ? void 0 : ON.name) && void 0 !== tN ? tN : Ie;
            this.notifiedView = eN, this.api.pushEvent(gn, {
              fromView: NN,
              toView: null !== (VN = eN.name) && void 0 !== VN ? VN : Ie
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
    class ke {
      t;
      o = 0;
      i = [];
      l(NN) {
        if (NN.hadRecentInput) return;
        const nN = this.i[0],
          eN = this.i.at(-1);
        this.o && nN && eN && NN.startTime - eN.startTime < 1e3 && NN.startTime - nN.startTime < 5e3 ? (this.o += NN.value, this.i.push(NN)) : (this.o = NN.value, this.i = [NN]), this.t?.(NN)
      }
    }
    const Ue = () => {
        const NN = performance.getEntriesByType("navigation")[0];
        if (NN && NN.responseStart > 0 && NN.responseStart < performance.now()) return NN
      },
      Qe = NN => {
        if ("loading" === document.readyState) return "loading";
        const nN = Ue();
        if (nN) {
          if (NN < nN.domInteractive) return "loading";
          if (0 === nN.domContentLoadedEventStart || NN < nN.domContentLoadedEventStart) return "dom-interactive";
          if (0 === nN.domComplete || NN < nN.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      le = NN => {
        const nN = NN.nodeName;
        return 1 === NN.nodeType ? nN.toLowerCase() : nN.toUpperCase().replace(/^#/, "")
      },
      xe = NN => {
        let nN = "";
        try {
          for (; 9 !== NN?.nodeType;) {
            const eN = NN,
              tN = eN.id ? "#" + eN.id : [le(eN), ...Array.from(eN.classList ?? []).sort()].join(".");
            if (nN.length + tN.length > 99) return nN || tN;
            if (nN = nN ? tN + ">" + nN : tN, eN.id) break;
            NN = eN.parentNode
          }
        } catch {}
        return nN
      },
      ae = new WeakMap;

    function Pe(NN, nN) {
      let eN = ae.get(nN);
      return eN || (eN = new WeakMap, ae.set(nN, eN)), eN.get(NN) || eN.set(NN, new nN), eN.get(NN)
    }
    let Ee = -1;
    const me = () => Ee,
      We = NN => {
        addEventListener("pageshow", (nN => {
          nN.persisted && (Ee = nN.timeStamp, NN(nN))
        }), !0)
      },
      ze = (NN, nN, eN, tN) => {
        let ON, VN;
        return uN => {
          nN.value >= 0 && (uN || tN) && (VN = nN.value - (ON ?? 0), (VN || void 0 === ON) && (ON = nN.value, nN.delta = VN, nN.rating = ((NN, nN) => NN > nN[1] ? "poor" : NN > nN[0] ? "needs-improvement" : "good")(nN.value, eN), NN(nN)))
        }
      },
      qe = NN => {
        requestAnimationFrame((() => requestAnimationFrame((() => NN()))))
      },
      Ae = () => Ue()?.activationStart ?? 0;
    let Nt = -1;
    const nt = new Set,
      et = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      tt = NN => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === NN.type)
            for (const NN of nt) NN();
          isFinite(Nt) || (Nt = "visibilitychange" === NN.type ? NN.timeStamp : 0, removeEventListener("prerenderingchange", tt, !0))
        }
      },
      Ot = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Nt = 1 / 0), Nt < 0) {
          const NN = Ae(),
            nN = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((nN => "hidden" === nN.name && nN.startTime >= NN))?.startTime;
          Nt = nN ?? et(), addEventListener("visibilitychange", tt, !0), addEventListener("prerenderingchange", tt, !0), We((() => {
            setTimeout((() => {
              Nt = et()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Nt
          },
          onHidden(NN) {
            nt.add(NN)
          }
        }
      },
      Vt = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = arguments.length > 4 ? arguments[4] : void 0,
          VN = arguments.length > 5 ? arguments[5] : void 0,
          uN = arguments.length > 6 ? arguments[6] : void 0;
        const KN = Ue(),
          HN = KN?.navigationId || 0;
        let FN = "navigate";
        return eN ? FN = eN : me() >= 0 ? FN = "back-forward-cache" : KN && (document.prerendering || Ae() > 0 ? FN = "prerender" : document.wasDiscarded ? FN = "restore" : KN.type && (FN = KN.type.replace(/_/g, "-"))), {
          name: NN,
          value: nN,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: FN,
          navigationId: tN || HN,
          navigationInteractionId: ON,
          navigationURL: VN || KN?.name,
          navigationStartTime: uN || 0
        }
      },
      ut = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const tN = NN.filter((NN => PerformanceObserver.supportedEntryTypes.includes(NN)));
          if (tN.length > 0) {
            const NN = new PerformanceObserver((NN => {
              queueMicrotask((() => {
                const eN = NN.getEntries();
                tN.length > 1 && eN.sort(((NN, nN) => NN.startTime + NN.duration - (nN.startTime + nN.duration))), nN(eN)
              }))
            }));
            for (const nN of tN) NN.observe({
              type: nN,
              buffered: !0,
              ...eN
            });
            return NN
          }
        } catch {}
      },
      Kt = NN => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && NN && NN.reportSoftNavs,
      Ht = (NN, nN) => {
        if (NN.set(nN.navigationId, nN), NN.size > 2) {
          const nN = NN.keys().next().value;
          void 0 !== nN && NN.delete(nN)
        }
      },
      Ft = NN => {
        let nN = !1;
        return () => {
          nN || (NN(), nN = !0)
        }
      };
    class ft {
      u
    }
    const rt = NN => {
        document.prerendering ? addEventListener("prerenderingchange", NN, !0) : NN()
      },
      dt = [1800, 3e3],
      Lt = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = Kt(nN);
        rt((() => {
          const tN = Pe(nN, ft),
            ON = Ot();
          let VN, uN = Vt("FCP");
          const KN = ut(["paint"], (NN => {
            for (const nN of NN) "first-contentful-paint" === nN.name && (KN.disconnect(), nN.startTime < ON.firstHiddenTime && (uN.value = Math.max(nN.startTime - Ae(), 0), uN.entries.push(nN), uN.navigationId = nN.navigationId || uN.navigationId, VN(!0)))
          }));
          KN && (VN = ze(NN, uN, dt, nN.reportAllChanges), We((eN => {
            uN = Vt("FCP", -1, "back-forward-cache", uN.navigationId, uN.navigationInteractionId, uN.navigationURL, me()), VN = ze(NN, uN, dt, nN.reportAllChanges), qe((() => {
              uN.value = performance.now() - eN.timeStamp, VN(!0)
            }))
          }))), eN && ut(["soft-navigation"], (eN => {
            eN.forEach((eN => {
              tN.u && eN.navigationId && Ht(tN.u, eN);
              const ON = Math.max((eN.presentationTime || eN.paintTime || 0) - eN.startTime, 0);
              uN = Vt("FCP", ON, "soft-navigation", eN.navigationId, eN.interactionId, eN.name, eN.startTime), VN = ze(NN, uN, dt, nN.reportAllChanges), VN(!0)
            }))
          }), nN)
        }))
      },
      Bt = [.1, .25],
      jt = NN => NN.find((NN => 1 === NN.node?.nodeType)) || NN[0];
    let Tt = 0,
      ht = 1 / 0,
      Rt = 0;
    const Xt = NN => {
      for (const nN of NN) nN.interactionId && (ht = Math.min(ht, nN.interactionId), Rt = Math.max(Rt, nN.interactionId), Tt = Rt ? (Rt - ht) / 7 + 1 : 0)
    };
    let Yt;
    const gt = () => Yt ? Tt : performance.interactionCount ?? 0;
    class Jt {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return gt() - this.h
      }
      D() {
        this.h = gt(), this.v.length = 0, this.p.clear()
      }
      S(NN) {
        const nN = this.T(),
          eN = Math.min(this.v.length - 1, Math.floor(nN / 50));
        return !nN || -1 !== eN || "soft-navigation" !== NN && "back-forward-cache" !== NN ? this.v[eN] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(NN) {
        if (this.m?.(NN), !NN.interactionId) return;
        const nN = this.v.at(-1);
        let eN = this.p.get(NN.interactionId);
        if (eN || this.v.length < 10 || NN.duration > nN.k) {
          if (eN ? NN.duration > eN.k ? (eN.entries = [NN], eN.k = NN.duration) : NN.duration === eN.k && NN.startTime === eN.entries[0].startTime && eN.entries.push(NN) : (eN = {
              id: NN.interactionId,
              entries: [NN],
              k: NN.duration
            }, this.p.set(eN.id, eN), this.v.push(eN)), this.v.sort(((NN, nN) => nN.k - NN.k)), this.v.length > 10) {
            const NN = this.v.splice(10);
            for (const nN of NN) this.p.delete(nN.id)
          }
          this.M?.(eN)
        }
      }
    }
    const it = NN => {
        const nN = "requestIdleCallback" in globalThis ? 1e3 : 0,
          eN = globalThis.requestIdleCallback || setTimeout,
          tN = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) NN();
        else {
          const ON = Ft(NN);
          let VN = -1;
          const uN = () => {
            tN(VN), ON()
          };
          addEventListener("visibilitychange", uN, {
            once: !0,
            capture: !0
          }), VN = eN((() => {
            removeEventListener("visibilitychange", uN, {
              capture: !0
            }), ON()
          }), {
            timeout: nN
          })
        }
      },
      wt = [200, 500],
      Zt = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = Pe(nN = Object.assign({}, nN), Jt);
        let tN = [],
          ON = [],
          VN = 0;
        const uN = new WeakMap,
          KN = new WeakMap;
        let HN = !1;
        const FN = () => {
            HN || (HN = !0, it(fN))
          },
          fN = () => {
            const NN = new Set(eN.v.map((NN => uN.get(NN.entries[0])))),
              nN = ON.length - 10;
            ON = ON.filter(((eN, tN) => tN >= nN || NN.has(eN)));
            const KN = new Set;
            for (const eN of ON) {
              const NN = rN(eN.startTime, eN.processingEnd);
              for (const nN of NN) KN.add(nN)
            }
            const FN = tN.length - 10;
            tN = tN.filter(((NN, nN) => KN.has(NN) || nN >= FN && NN.startTime > VN)), HN = !1
          };
        eN.m = NN => {
          const eN = NN.startTime + NN.duration;
          let tN;
          VN = Math.max(VN, NN.processingEnd);
          for (let VN = ON.length - 1; VN >= 0; VN--) {
            const uN = ON[VN];
            if (Math.abs(eN - uN.renderTime) <= 8) {
              tN = uN, tN.startTime = Math.min(NN.startTime, tN.startTime), tN.processingStart = Math.min(NN.processingStart, tN.processingStart), tN.processingEnd = Math.max(NN.processingEnd, tN.processingEnd), nN.includeProcessedEventEntries && tN.entries.push(NN);
              break
            }
          }
          tN || (tN = {
            startTime: NN.startTime,
            processingStart: NN.processingStart,
            processingEnd: NN.processingEnd,
            renderTime: eN,
            entries: nN.includeProcessedEventEntries ? [NN] : []
          }, ON.push(tN)), NN.interactionId && uN.set(NN, tN), FN()
        }, eN.M = NN => {
          if (!KN.get(NN)) {
            const eN = NN.entries.find((NN => NN.target))?.target;
            if (eN) {
              const tN = nN.generateTarget?.(eN) ?? xe(eN);
              KN.set(NN, tN)
            } else {
              const nN = NN.entries.find((NN => NN.targetSelector))?.targetSelector;
              nN && KN.set(NN, nN)
            }
          }
        };
        const rN = (NN, nN) => {
          const eN = [];
          for (const ON of tN)
            if (!(ON.startTime + ON.duration < NN)) {
              if (ON.startTime > nN) break;
              eN.push(ON)
            } return eN
        };
        ut(["long-animation-frame"], (NN => {
            tN = tN.concat(NN), FN()
          }), nN),
          function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const eN = Ot();
            rt((() => {
              "interactionCount" in performance || Yt || (Yt = ut(["event"], Xt, {
                durationThreshold: 0
              }));
              let tN, ON = Vt("INP");
              const VN = Pe(nN, Jt),
                uN = (eN, uN, KN, HN, FN) => {
                  VN.D(), ON = Vt("INP", -1, eN, uN, KN, HN, FN), tN = ze(NN, ON, wt, nN.reportAllChanges)
                },
                KN = () => {
                  const NN = VN.S(ON.navigationType);
                  NN && NN.k !== ON.value && (ON.value = NN.k, ON.entries = NN.entries, tN())
                },
                HN = NN => {
                  KN(), tN(!0), uN("soft-navigation", NN.navigationId, NN.interactionId, NN.name, NN.startTime)
                },
                FN = function(NN) {
                  let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  it((() => {
                    for (const nN of NN) "soft-navigation" !== nN.entryType ? VN.l(nN) : HN(nN);
                    KN(), nN && tN(!0)
                  }))
                },
                fN = ["event", "first-input"];
              Kt(nN) && fN.push("soft-navigation");
              const rN = ut(fN, FN, {
                ...nN,
                durationThreshold: nN.durationThreshold ?? 40
              });
              tN = ze(NN, ON, wt, nN.reportAllChanges), rN && (eN.onHidden((() => {
                FN(rN.takeRecords(), !0)
              })), We((() => {
                uN("back-forward-cache", ON.navigationId, ON.navigationInteractionId, ON.navigationURL, me())
              })))
            }))
          }((nN => {
            NN((NN => {
              if (0 === NN.entries.length) {
                const nN = NN.navigationStartTime || 0,
                  eN = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: NN.value,
                    loadState: Qe(nN)
                  };
                return Object.assign(NN, {
                  attribution: eN
                })
              }
              const nN = NN.entries[0],
                tN = uN.get(nN),
                ON = Math.max(tN.processingStart, nN.startTime),
                VN = Math.max(nN.startTime + nN.duration, ON),
                HN = Math.min(tN.processingEnd, VN),
                FN = tN.entries.sort(((NN, nN) => NN.processingStart - nN.processingStart)),
                fN = rN(nN.startTime, HN),
                dN = eN.p.get(nN.interactionId),
                LN = {
                  interactionTarget: KN.get(dN),
                  interactionType: nN.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: nN.startTime,
                  nextPaintTime: VN,
                  processedEventEntries: FN,
                  longAnimationFrameEntries: fN,
                  inputDelay: ON - nN.startTime,
                  processingDuration: HN - ON,
                  presentationDelay: VN - HN,
                  loadState: Qe(nN.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (NN => {
                const nN = NN.interactionTime,
                  eN = NN.nextPaintTime;
                if (!NN.longAnimationFrameEntries?.length || !nN || !eN) return;
                const tN = NN.inputDelay,
                  ON = NN.processingDuration;
                let VN, uN, KN = 0,
                  HN = 0,
                  FN = 0,
                  fN = 0;
                for (const LN of NN.longAnimationFrameEntries) {
                  HN = HN + LN.startTime + LN.duration - LN.styleAndLayoutStart;
                  for (const NN of LN.scripts) {
                    const eN = NN.startTime + NN.duration;
                    if (eN < nN) continue;
                    const FN = eN - Math.max(nN, NN.startTime),
                      rN = NN.duration ? FN / NN.duration * NN.forcedStyleAndLayoutDuration : 0;
                    KN += FN - rN, HN += rN, FN > fN && (uN = NN.startTime < nN + tN ? "input-delay" : NN.startTime >= nN + tN + ON ? "presentation-delay" : "processing-duration", VN = NN, fN = FN)
                  }
                }
                const rN = NN.longAnimationFrameEntries.at(-1),
                  dN = rN ? rN.startTime + rN.duration : 0;
                dN >= nN + tN + ON && (FN = eN - dN), VN && uN && (NN.longestScript = {
                  entry: VN,
                  subpart: uN,
                  intersectingDuration: fN
                }), NN.totalScriptDuration = KN, NN.totalStyleAndLayoutDuration = HN, NN.totalPaintDuration = FN, NN.totalUnattributedDuration = eN - nN - KN - HN - FN
              })(LN), Object.assign(NN, {
                attribution: LN
              })
            })(nN))
          }), nN)
      };
    class bt {
      m;
      u;
      l(NN) {
        this.m?.(NN)
      }
    }
    const Gt = [2500, 4e3];
    let st = 50;
    const ct = [];
    ut(["resource"], (NN => {
      for (const nN of NN) ct.push(nN), ct.length > st && ct.shift()
    }));
    const ot = [800, 1800],
      yt = NN => {
        document.prerendering ? rt((() => yt(NN))) : "complete" !== document.readyState ? addEventListener("load", (() => yt(NN)), !0) : setTimeout(NN)
      },
      Ct = "load_state",
      Mt = "time_to_first_byte";
    var Dt = class {
        constructor(NN, nN) {
          this.corePushMeasurement = NN, this.webVitalConfig = nN
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var NN;
          ! function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eN = Pe(nN = Object.assign({}, nN), ke),
              tN = new WeakMap;
            eN.t = NN => {
                if (NN?.sources?.length) {
                  const eN = jt(NN.sources),
                    ON = eN?.node;
                  if (ON) {
                    const NN = nN.generateTarget?.(ON) ?? xe(ON);
                    tN.set(eN, NN)
                  }
                }
              },
              function(NN) {
                let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const eN = Ot();
                Lt(Ft((() => {
                  let tN, ON = Vt("CLS", 0);
                  const VN = Pe(nN, ke),
                    uN = (eN, uN, KN, HN, FN) => {
                      ON = Vt("CLS", 0, eN, uN, KN, HN, FN), VN.o = 0, tN = ze(NN, ON, Bt, nN.reportAllChanges)
                    },
                    KN = function() {
                      let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      VN.o > ON.value && (ON.value = VN.o, ON.entries = VN.i), tN(NN)
                    },
                    HN = NN => {
                      KN(!0), uN("soft-navigation", NN.navigationId, NN.interactionId, NN.name, NN.startTime)
                    },
                    FN = NN => {
                      for (const nN of NN) "soft-navigation" !== nN.entryType ? VN.l(nN) : HN(nN);
                      KN()
                    },
                    fN = ["layout-shift"];
                  Kt(nN) && fN.push("soft-navigation");
                  const rN = ut(fN, FN);
                  rN && (tN = ze(NN, ON, Bt, nN.reportAllChanges), eN.onHidden((() => {
                    FN(rN.takeRecords()), tN(!0)
                  })), We((() => {
                    uN("back-forward-cache", ON.navigationId, ON.navigationInteractionId, ON.navigationURL, me()), qe(tN)
                  })), setTimeout(tN))
                })))
              }((nN => {
                NN((NN => {
                  let nN = {};
                  if (NN.entries.length) {
                    const eN = NN.entries.reduce(((NN, nN) => NN.value > nN.value ? NN : nN));
                    if (eN?.sources?.length) {
                      const NN = jt(eN.sources);
                      NN && (nN = {
                        largestShiftTarget: tN.get(NN),
                        largestShiftTime: eN.startTime,
                        largestShiftValue: eN.value,
                        largestShiftSource: NN,
                        largestShiftEntry: eN,
                        loadState: Qe(eN.startTime)
                      })
                    }
                  }
                  return Object.assign(NN, {
                    attribution: nN
                  })
                })(nN))
              }), nN)
          }((NN => {
            const {
              loadState: nN,
              largestShiftValue: eN,
              largestShiftTime: tN,
              largestShiftTarget: ON
            } = NN.attribution, VN = this.buildInitialValues(NN);
            this.addIfPresent(VN, "largest_shift_value", eN), this.addIfPresent(VN, "largest_shift_time", tN);
            const uN = this.buildInitialContext(NN);
            this.addIfPresent(uN, Ct, nN), this.addIfPresent(uN, "largest_shift_target", ON), this.pushMeasurement(VN, uN)
          }), {
            reportAllChanges: null === (NN = this.webVitalConfig) || void 0 === NN ? void 0 : NN.reportAllChanges
          })
        }
        measureFCP() {
          var NN;
          ! function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const eN = Pe(nN = Object.assign({}, nN), ft);
            Kt(nN) && (eN.u = new Map), Lt((nN => {
              NN((NN => {
                let nN = {
                  timeToFirstByte: 0,
                  firstByteToFCP: NN.value,
                  loadState: Qe(me())
                };
                if ("soft-navigation" !== NN.navigationType) {
                  if (NN.entries.length) {
                    const eN = Ue(),
                      tN = NN.entries.at(-1);
                    if (eN) {
                      const ON = eN.responseStart,
                        VN = eN.activationStart || 0,
                        uN = Math.max(0, ON - VN);
                      nN = {
                        timeToFirstByte: uN,
                        firstByteToFCP: NN.value - uN,
                        loadState: Qe(NN.entries[0].startTime),
                        navigationEntry: eN,
                        fcpEntry: tN
                      }
                    }
                  }
                } else {
                  const tN = eN.u?.get(NN.navigationId);
                  tN && (nN = {
                    timeToFirstByte: 0,
                    firstByteToFCP: NN.value,
                    loadState: "complete",
                    navigationEntry: tN
                  })
                }
                return Object.assign(NN, {
                  attribution: nN
                })
              })(nN))
            }), nN)
          }((NN => {
            const {
              firstByteToFCP: nN,
              timeToFirstByte: eN,
              loadState: tN
            } = NN.attribution, ON = this.buildInitialValues(NN);
            this.addIfPresent(ON, "first_byte_to_fcp", nN), this.addIfPresent(ON, Mt, eN);
            const VN = this.buildInitialContext(NN);
            this.addIfPresent(VN, Ct, tN), this.pushMeasurement(ON, VN)
          }), {
            reportAllChanges: null === (NN = this.webVitalConfig) || void 0 === NN ? void 0 : NN.reportAllChanges
          })
        }
        measureINP() {
          var NN;
          Zt((NN => {
            var nN;
            const {
              interactionTime: eN,
              presentationDelay: tN,
              inputDelay: ON,
              processingDuration: VN,
              nextPaintTime: uN,
              loadState: KN,
              interactionTarget: HN,
              interactionType: FN,
              totalScriptDuration: fN,
              totalStyleAndLayoutDuration: rN,
              totalPaintDuration: dN,
              totalUnattributedDuration: LN,
              longestScript: BN
            } = NN.attribution, jN = this.buildInitialValues(NN);
            this.addIfPresent(jN, "interaction_time", eN), this.addIfPresent(jN, "presentation_delay", tN), this.addIfPresent(jN, "input_delay", ON), this.addIfPresent(jN, "processing_duration", VN), this.addIfPresent(jN, "next_paint_time", uN), this.addNumberIfDefined(jN, "total_script_duration", fN), this.addNumberIfDefined(jN, "total_style_and_layout_duration", rN), this.addNumberIfDefined(jN, "total_paint_duration", dN), this.addNumberIfDefined(jN, "total_unattributed_duration", LN), this.addNumberIfDefined(jN, "longest_script_intersecting_duration", null === BN || void 0 === BN ? void 0 : BN.intersectingDuration);
            const TN = this.buildInitialContext(NN);
            this.addIfPresent(TN, Ct, KN), this.addIfPresent(TN, "interaction_target", HN), this.addIfPresent(TN, "interaction_type", FN), this.addIfPresent(TN, "longest_script_subpart", null === BN || void 0 === BN ? void 0 : BN.subpart), this.addIfPresent(TN, "longest_script_invoker_type", null === BN || void 0 === BN ? void 0 : BN.entry.invokerType), (null === (nN = this.webVitalConfig) || void 0 === nN ? void 0 : nN.trackAttributionSources) && (this.addIfPresent(TN, "longest_script_invoker", null === BN || void 0 === BN ? void 0 : BN.entry.invoker), this.addIfPresent(TN, "longest_script_source_url", null === BN || void 0 === BN ? void 0 : BN.entry.sourceURL), this.addIfPresent(TN, "longest_script_source_function_name", null === BN || void 0 === BN ? void 0 : BN.entry.sourceFunctionName), this.addIfPresent(TN, "longest_script_source_char_position", void 0 !== (null === BN || void 0 === BN ? void 0 : BN.entry.sourceCharPosition) ? String(BN.entry.sourceCharPosition) : void 0)), this.pushMeasurement(jN, TN)
          }), {
            reportAllChanges: null === (NN = this.webVitalConfig) || void 0 === NN ? void 0 : NN.reportAllChanges
          })
        }
        measureLCP() {
          var NN;
          ! function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (nN = Object.assign({}, nN)).resourceBufferSize && (st = nN.resourceBufferSize);
            const eN = Pe(nN, bt),
              tN = new WeakMap;
            Kt(nN) && (eN.u = new Map), eN.m = NN => {
                const eN = NN.element;
                if (eN) {
                  const ON = nN.generateTarget?.(eN) ?? xe(eN);
                  tN.set(NN, ON)
                } else NN.id && tN.set(NN, `#${NN.id}`)
              },
              function(NN) {
                let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  eN = !1;
                const tN = Kt(nN);
                rt((() => {
                  let ON, VN = Ot(),
                    uN = Vt("LCP");
                  const KN = Pe(nN, bt),
                    HN = (tN, KN, HN, FN, fN) => {
                      uN = Vt("LCP", -1, tN, KN, HN, FN, fN), ON = ze(NN, uN, Gt, nN.reportAllChanges), eN = !1, "soft-navigation" === tN && (VN = Ot(!0))
                    },
                    FN = NN => {
                      KN.u && NN.navigationId && Ht(KN.u, NN), eN || ON(!0), HN("soft-navigation", NN.navigationId, NN.interactionId, NN.name, NN.startTime);
                      const nN = NN.getLargestInteractionContentfulPaint?.();
                      nN && fN([nN])
                    },
                    fN = NN => {
                      nN.reportAllChanges || tN || (NN = NN.slice(-1));
                      for (const nN of NN) {
                        if (!nN) continue;
                        if ("soft-navigation" === nN.entryType) {
                          FN(nN);
                          continue
                        }
                        let NN = 0,
                          eN = [],
                          tN = nN.startTime;
                        if ("largest-contentful-paint" === nN.entryType) NN = Math.max(nN.startTime - Ae(), 0), KN.l(nN), eN = [nN];
                        else if ("interaction-contentful-paint" === nN.entryType) {
                          const ON = nN;
                          if (!uN.navigationId) continue;
                          if ("interactionId" in ON && ON.interactionId != uN.navigationInteractionId) continue;
                          tN = ON.largestContentfulPaint?.renderTime || 0, NN = Math.max(tN - nN.startTime, 0), ON.largestContentfulPaint && (KN.l(ON.largestContentfulPaint), eN = [ON.largestContentfulPaint])
                        }
                        tN < VN.firstHiddenTime && (uN.value = NN, uN.entries = eN, ON())
                      }
                    },
                    rN = ["largest-contentful-paint"];
                  tN && rN.push("interaction-contentful-paint", "soft-navigation");
                  const dN = ut(rN, fN);
                  if (dN) {
                    ON = ze(NN, uN, Gt, nN.reportAllChanges);
                    const VN = ["keydown", "click", "visibilitychange"],
                      KN = NN => {
                        if (NN.isTrusted && !eN) {
                          const NN = uN.id;
                          it((() => {
                            if (!eN) {
                              if (!tN) {
                                dN.disconnect();
                                for (const NN of VN) removeEventListener(NN, KN, {
                                  capture: !0
                                })
                              }
                              NN === uN.id && (eN = !0, ON(!0))
                            }
                          }))
                        }
                      };
                    for (const NN of VN) addEventListener(NN, KN, {
                      capture: !0
                    });
                    We((tN => {
                      HN("back-forward-cache", uN.navigationId, uN.navigationInteractionId, uN.navigationURL, me()), ON = ze(NN, uN, Gt, nN.reportAllChanges), qe((() => {
                        uN.value = performance.now() - tN.timeStamp, eN = !0, ON(!0)
                      }))
                    }))
                  }
                }))
              }((nN => {
                NN((NN => {
                  let nN = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: NN.value
                  };
                  if (NN.entries.length) {
                    const ON = NN.entries.at(-1),
                      VN = NN => NN.name === ON.url && (NN.requestStart || NN.startTime) <= ON.startTime,
                      uN = ON.url && (ct.findLast(VN) || performance.getEntriesByType("resource").findLast(VN));
                    let KN;
                    nN.target = tN.get(ON), nN.lcpEntry = ON, ON.url && (nN.url = ON.url), uN && (nN.lcpResourceEntry = uN);
                    let HN = 0,
                      FN = 0;
                    if ("soft-navigation" !== NN.navigationType ? (KN = Ue(), HN = KN?.activationStart ?? 0, FN = KN?.responseStart ?? 0) : (HN = NN.navigationStartTime || 0, KN = eN.u?.get(NN.navigationId)), KN) {
                      const eN = Math.max(0, FN - HN),
                        tN = Math.max(eN, uN ? (uN.requestStart || uN.startTime) - HN : 0),
                        ON = Math.min(NN.value, Math.max(tN, uN ? uN.responseEnd - HN : 0));
                      nN = {
                        ...nN,
                        timeToFirstByte: eN,
                        resourceLoadDelay: tN - eN,
                        resourceLoadDuration: ON - tN,
                        elementRenderDelay: NN.value - ON,
                        navigationEntry: KN
                      }
                    }
                  }
                  return Object.assign(NN, {
                    attribution: nN
                  })
                })(nN))
              }), nN)
          }((NN => {
            var nN;
            const {
              elementRenderDelay: eN,
              resourceLoadDelay: tN,
              resourceLoadDuration: ON,
              timeToFirstByte: VN,
              target: uN,
              url: KN,
              lcpResourceEntry: HN
            } = NN.attribution, FN = this.buildInitialValues(NN);
            this.addIfPresent(FN, "element_render_delay", eN), this.addIfPresent(FN, "resource_load_delay", tN), this.addIfPresent(FN, "resource_load_duration", ON), this.addIfPresent(FN, Mt, VN);
            const fN = this.buildInitialContext(NN);
            this.addIfPresent(fN, "element", uN), (null === (nN = this.webVitalConfig) || void 0 === nN ? void 0 : nN.trackAttributionSources) && (this.addIfPresent(fN, "resource_url", KN), this.addIfPresent(fN, "resource_delivery_type", null === HN || void 0 === HN ? void 0 : HN.deliveryType), this.addIfPresent(fN, "resource_initiator_type", null === HN || void 0 === HN ? void 0 : HN.initiatorType)), this.pushMeasurement(FN, fN)
          }), {
            reportAllChanges: null === (NN = this.webVitalConfig) || void 0 === NN ? void 0 : NN.reportAllChanges
          })
        }
        measureTTFB() {
          var NN;
          ! function(NN) {
            ! function(NN) {
              let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const eN = Kt(nN);
              let tN = Vt("TTFB"),
                ON = ze(NN, tN, ot, nN.reportAllChanges);
              yt((() => {
                const VN = Ue();
                if (VN) {
                  const uN = VN.responseStart;
                  tN.value = Math.max(uN - Ae(), 0), tN.entries = [VN], ON(!0), We((() => {
                    tN = Vt("TTFB", 0, "back-forward-cache", tN.navigationId, tN.navigationInteractionId, tN.navigationURL, me()), ON = ze(NN, tN, ot, nN.reportAllChanges), ON(!0)
                  })), eN && ut(["soft-navigation"], (eN => {
                    eN.forEach((eN => {
                      eN.navigationId && (tN = Vt("TTFB", 0, "soft-navigation", eN.navigationId, eN.interactionId, eN.name, eN.startTime), tN.entries = [eN], ON = ze(NN, tN, ot, nN.reportAllChanges), ON(!0))
                    }))
                  }), nN)
                }
              }))
            }((nN => {
              NN((NN => {
                const nN = NN.entries[0];
                let eN = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: nN
                };
                if (NN.entries.length && nN instanceof PerformanceNavigationTiming) {
                  const tN = nN.activationStart || 0,
                    ON = Math.max((nN.workerStart || nN.fetchStart || 0) - tN, 0),
                    VN = Math.max(nN.domainLookupStart - tN, 0),
                    uN = Math.max(nN.connectStart - tN, 0),
                    KN = Math.max(nN.connectEnd - tN, 0);
                  eN = {
                    waitingDuration: ON,
                    cacheDuration: VN - ON,
                    dnsDuration: uN - VN,
                    connectionDuration: KN - uN,
                    requestDuration: NN.value - KN,
                    navigationEntry: nN
                  }
                }
                return Object.assign(NN, {
                  attribution: eN
                })
              })(nN))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((NN => {
            const {
              dnsDuration: nN,
              connectionDuration: eN,
              requestDuration: tN,
              waitingDuration: ON,
              cacheDuration: VN
            } = NN.attribution, uN = this.buildInitialValues(NN);
            this.addIfPresent(uN, "dns_duration", nN), this.addIfPresent(uN, "connection_duration", eN), this.addIfPresent(uN, "request_duration", tN), this.addIfPresent(uN, "waiting_duration", ON), this.addIfPresent(uN, "cache_duration", VN);
            const KN = this.buildInitialContext(NN);
            this.pushMeasurement(uN, KN)
          }), {
            reportAllChanges: null === (NN = this.webVitalConfig) || void 0 === NN ? void 0 : NN.reportAllChanges
          })
        }
        buildInitialValues(NN) {
          return {
            [NN.name.toLowerCase()]: NN.value,
            delta: NN.delta
          }
        }
        buildInitialContext(NN) {
          var nN;
          const eN = null !== (nN = Nn("com.grafana.faro.lastNavigationId", zN)) && void 0 !== nN ? nN : Ie;
          return {
            id: NN.id,
            rating: NN.rating,
            navigation_type: NN.navigationType,
            navigation_entry_id: eN
          }
        }
        pushMeasurement(NN, nN) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: NN
          }, {
            context: nN
          })
        }
        addIfPresent(NN, nN, eN) {
          eN && (NN[nN] = eN)
        }
        addNumberIfDefined(NN, nN, eN) {
          void 0 !== eN && (NN[nN] = eN)
        }
      },
      pt = class extends Oe {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = Ve
        }
        initialize() {
          this.logDebug("Initializing"), new Dt(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const vt = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function It() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const nN of NN)
        if ("traceparent" === nN.name) {
          if (!vt.test(nN.description)) continue;
          const [, NN, eN] = nN.description.split("-");
          if (null != NN && null != eN) return {
            traceId: NN,
            spanId: eN
          };
          break
        }
    }

    function St(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: eN,
        monoNow: tN
      } = nN;
      return Math.min(eN, eN - (tN - NN))
    }

    function kt(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [eN, tN] of Object.entries(nN)) {
        const nN = NN[eN];
        return null != nN && (cN(tN) ? tN.includes(nN) : nN === tN)
      }
      return !0
    }

    function Ut(NN) {
      const {
        connectEnd: nN,
        connectStart: eN,
        decodedBodySize: tN,
        domainLookupEnd: ON,
        domainLookupStart: VN,
        duration: uN,
        encodedBodySize: KN,
        fetchStart: HN,
        initiatorType: FN,
        name: fN,
        nextHopProtocol: rN,
        redirectEnd: dN,
        redirectStart: LN,
        renderBlockingStatus: BN,
        requestStart: jN,
        responseEnd: TN,
        responseStart: hN,
        responseStatus: RN,
        secureConnectionStart: XN,
        transferSize: YN,
        workerStart: gN
      } = NN;
      return {
        name: fN,
        httpHost: lt(fN),
        duration: xt(uN),
        tcpHandshakeTime: xt(nN - eN),
        dnsLookupTime: xt(ON - VN),
        tlsNegotiationTime: xt(nN - XN),
        responseStatus: xt(RN),
        redirectTime: xt(dN - LN),
        requestTime: xt(hN - jN),
        responseTime: xt(TN - hN),
        fetchTime: xt(TN - HN),
        serviceWorkerTime: xt(gN > 0 ? HN - gN : 0),
        decodedBodySize: xt(tN),
        encodedBodySize: xt(KN),
        cacheHitStatus: function() {
          let NN = "fullLoad";
          0 === YN ? tN > 0 && (NN = "cache") : null != RN ? 304 === RN && (NN = "conditionalFetch") : KN > 0 && YN < KN && (NN = "conditionalFetch");
          return NN
        }(),
        renderBlockingStatus: xt(BN),
        protocol: rN,
        initiatorType: FN,
        visibilityState: document.visibilityState,
        ttfb: xt(hN - jN),
        transferSize: xt(YN)
      }
    }

    function Qt(NN) {
      const {
        activationStart: nN,
        domComplete: eN,
        domContentLoadedEventEnd: tN,
        domContentLoadedEventStart: ON,
        domInteractive: VN,
        fetchStart: uN,
        loadEventEnd: KN,
        loadEventStart: HN,
        responseStart: FN,
        type: fN
      } = NN, rN = function() {
        var NN;
        return null != (null === (NN = performance.timing) || void 0 === NN ? void 0 : NN.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return fn(fn({}, Ut(NN)), {}, {
        pageLoadTime: xt(eN - uN),
        documentParsingTime: xt(rN ? VN - rN : null),
        domProcessingTime: xt(eN - VN),
        domContentLoadHandlerTime: xt(tN - ON),
        onLoadTime: xt(KN - HN),
        ttfb: xt(Math.max(FN - (null !== nN && void 0 !== nN ? nN : 0), 0)),
        type: fN
      })
    }

    function lt(NN) {
      try {
        return new URL(NN).host || Ie
      } catch (nN) {
        return Ie
      }
    }

    function xt(NN) {
      return null == NN ? Ie : "number" === typeof NN ? Math.round(NN > 0 ? NN : 0).toString() : NN.toString()
    }
    const Pt = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Et(NN, nN, eN, tN, ON, VN, uN) {
      try {
        var KN = NN[VN](uN),
          HN = KN.value
      } catch (NN) {
        return void eN(NN)
      }
      KN.done ? nN(HN) : Promise.resolve(HN).then(tN, ON)
    }

    function mt(NN) {
      return function() {
        var nN = this,
          eN = arguments;
        return new Promise((function(tN, ON) {
          var VN = NN.apply(nN, eN);

          function uN(NN) {
            Et(VN, tN, ON, uN, KN, "next", NN)
          }

          function KN(NN) {
            Et(VN, tN, ON, uN, KN, "throw", NN)
          }
          uN(void 0)
        }))
      }
    }
    const Wt = new ge;
    var zt = class extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = Ve
      }
      initialize() {
        var NN = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let nN = !1;
        const eN = () => {
          ! function(NN) {
            if ("complete" === document.readyState) NN();
            else {
              const nN = () => {
                "complete" === document.readyState && (NN(), document.removeEventListener("readystatechange", nN))
              };
              document.addEventListener("readystatechange", nN)
            }
          }(mt((function*() {
            if (nN) return;
            const eN = NN.api.pushEvent,
              {
                faroNavigationId: tN
              } = yield function(NN) {
                let nN;
                const eN = new Promise((NN => {
                  nN = NN
                }));
                return new PerformanceObserver((eN => {
                  var tN;
                  const [ON] = eN.getEntries();
                  if (null == ON || mN(ON.name)) return;
                  const VN = ON.toJSON();
                  let uN = It(null === VN || void 0 === VN ? void 0 : VN.serverTiming);
                  const KN = null !== (tN = Nn("com.grafana.faro.lastNavigationId", zN)) && void 0 !== tN ? tN : Ie,
                    HN = fn(fn({}, Qt(VN)), {}, {
                      faroNavigationId: hn(),
                      faroPreviousNavigationId: KN
                    });
                  nn("com.grafana.faro.lastNavigationId", HN.faroNavigationId, zN), NN("faro.performance.navigation", HN, void 0, {
                    spanContext: uN,
                    timestampOverwriteMs: St(VN.startTime)
                  }), nN(HN)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), eN
              }(eN);
            nN || null == tN || function(NN, nN, eN, tN) {
              const ON = tN.trackResources;
              new PerformanceObserver((tN => {
                const VN = tN.getEntries(),
                  uN = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const KN of VN) {
                  if (mN(KN.name)) continue;
                  null === eN || void 0 === eN || eN.notify({
                    type: "resource"
                  });
                  const tN = KN.toJSON();
                  let VN = It(null === tN || void 0 === tN ? void 0 : tN.serverTiming);
                  (null == ON && kt(tN, Pt) || ON) && nN("faro.performance.resource", fn(fn({}, Ut(tN)), {}, {
                    faroNavigationId: NN,
                    faroResourceId: hn()
                  }), void 0, {
                    spanContext: VN,
                    timestampOverwriteMs: St(tN.startTime, uN)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(tN, eN, Wt, NN.config)
          })))
        };
        this.cancelInitialization = () => {
          nN = !0, document.removeEventListener("prerenderingchange", eN)
        }, document.prerendering ? document.addEventListener("prerenderingchange", eN, {
          once: !0
        }) : eN()
      }
      destroy() {
        var NN;
        null === (NN = this.cancelInitialization) || void 0 === NN || NN.call(this), this.cancelInitialization = void 0
      }
    };
    const qt = "data-faro-user-action-name",
      At = qt.replace(/-name$/, "-timeout"),
      NO = 1e3;

    function nO(NN) {
      return `data-${(NN.startsWith("data-")?NN.slice(5):NN).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function eO(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pn;
      if (void 0 === NN) return nN;
      let tN = NaN;
      try {
        tN = "string" === typeof NN && "" === NN.trim() ? NaN : Number(NN)
      } catch (ON) {}
      return !Number.isFinite(tN) || tN <= 0 ? (eN(`initialActivityTimeout must be a finite number greater than zero; using ${nN} ms`), nN) : tN > 1e3 ? (eN(`initialActivityTimeout cannot exceed ${NO} ms; clamping to the maximum`), NO) : tN
    }

    function tO(NN, nN, eN) {
      return void 0 !== NN && window.clearTimeout(NN), window.setTimeout((() => {
        nN()
      }), eN)
    }

    function OO(NN) {
      return NN.type === Ye
    }
    let VO, uO;

    function KO() {
      return VO || (VO = new ge), uO || (uO = new MutationObserver(((NN, nN) => {
        VO.notify({
          type: "dom-mutation"
        })
      })), uO.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), VO
    }
    const HO = "fetch",
      FO = "xhr";
    let fO, rO, dO, LO, BO = !1;

    function jO() {
      if (fO) return fO;

      function NN(NN) {
        fO.notify({
          type: Xe,
          request: NN
        })
      }

      function nN(NN) {
        fO.notify({
          type: Ye,
          request: NN
        })
      }
      return fO = new ge, BO || (! function(NN) {
        let {
          onRequestEnd: nN,
          onRequestStart: eN
        } = NN;
        dO || (dO = window.fetch);
        window.fetch = function() {
          var NN, tN;
          const ON = null !== (NN = WN(arguments[0])) && void 0 !== NN ? NN : "",
            VN = mN(ON),
            uN = (null !== (tN = arguments[1]) && void 0 !== tN ? tN : {}).method,
            KN = hn();
          return VN || eN({
            url: ON,
            method: uN,
            requestId: KN,
            apiType: HO
          }), dO.apply(this, arguments).then((NN => (VN || nN({
            url: ON,
            method: uN,
            requestId: KN,
            apiType: HO
          }), NN))).catch((NN => {
            throw VN || nN({
              url: ON,
              method: uN,
              requestId: KN,
              apiType: HO
            }), NN
          }))
        }
      }({
        onRequestStart: NN,
        onRequestEnd: nN
      }), function(NN) {
        let {
          onRequestStart: nN,
          onRequestEnd: eN
        } = NN;
        rO || (rO = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const NN = arguments[1],
            tN = mN(NN),
            ON = arguments[0],
            VN = hn();
          this.addEventListener("loadstart", (function() {
            tN || nN({
              url: NN,
              method: ON,
              requestId: VN,
              apiType: FO
            })
          })), this.addEventListener("load", (function() {
            tN || eN({
              url: NN,
              method: ON,
              requestId: VN,
              apiType: FO
            })
          })), this.addEventListener("error", (function() {
            tN || eN({
              url: NN,
              method: ON,
              requestId: VN,
              apiType: FO
            })
          })), this.addEventListener("abort", (function() {
            tN || eN({
              url: NN,
              method: ON,
              requestId: VN,
              apiType: FO
            })
          })), rO.apply(this, arguments)
        }
      }({
        onRequestStart: NN,
        onRequestEnd: nN
      }), BO = !0), fO
    }
    let TO, hO = !1;
    let RO = function(NN) {
      return NN[NN.Started = 0] = "Started", NN[NN.Halted = 1] = "Halted", NN[NN.Cancelled = 2] = "Cancelled", NN[NN.Ended = 3] = "Ended", NN
    }({});
    var XO = class {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = NN, this.logDebug = nN, this.initialActivityTimeout = eN, this.http = jO(), this.dom = KO(), this.perf = (LO || (LO = new ge), hO || (TO = Wt.subscribe((NN => {
          "resource" === NN.type && LO.notify({
            type: "resource-entry"
          })
        })), hO = !0), LO), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new ge).merge(this.http, this.dom, this.perf).takeWhile((() => [RO.Started, RO.Halted].includes(this.userAction.getState()))).filter((NN => !!(this.userAction.getState() !== RO.Halted || OO(NN) && this.runningRequests.has(NN.request.requestId)))).subscribe((NN => {
          (function(NN) {
            return NN.type === Xe
          })(NN) && this.runningRequests.set(NN.request.requestId, NN.request), OO(NN) && this.runningRequests.delete(NN.request.requestId), OO(NN) ? this.userAction.getState() === RO.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((NN => [RO.Ended, RO.Cancelled].includes(NN))).first().subscribe((() => this.cleanup())), this.startupTid = tO(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === RO.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === RO.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = tO(this.haltTid, (() => {
          this.userAction.getState() === RO.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var NN, nN;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (NN = this.allMonitorsSub) || void 0 === NN || NN.unsubscribe(), null === (nN = this.stateSub) || void 0 === nN || nN.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(NN) {
        void 0 !== NN && window.clearTimeout(NN)
      }
    };

    function YO(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pn;
      var eN;
      const {
        api: tN,
        config: ON,
        internalLogger: VN
      } = NN, uN = eO(null === (eN = ON.userActionsInstrumentation) || void 0 === eN ? void 0 : eN.initialActivityTimeout, 100, nN);
      return {
        processUserEvent: function(NN) {
          var nN, eN;
          const VN = null !== (nN = null === (eN = ON.userActionsInstrumentation) || void 0 === eN ? void 0 : eN.dataAttributeName) && void 0 !== nN ? nN : qt,
            uN = NN.target;
          if (!(uN instanceof Element)) return;
          const KN = function(NN, nN) {
              let eN = NN;
              for (; eN;) {
                if (eN.hasAttribute(nN)) return eN;
                eN = eN.parentElement
              }
              return null
            }(uN, nO(VN)),
            HN = function(NN, nN) {
              if (!NN) return;
              const eN = function(NN) {
                  return nO(NN).slice(5).replace(/-(.)/g, ((NN, nN) => nN.toUpperCase()))
                }(nN),
                tN = NN.dataset;
              for (const ON in tN)
                if (ON === eN) return tN[ON]
            }(KN, VN);
          if (!KN || !HN) return;
          const FN = function(NN, nN) {
            const eN = NN.getAttribute(function(NN) {
              const nN = nO(NN);
              return nN.endsWith("-name") ? `${nN.slice(0,-5)}-timeout` : `${nN}-timeout`
            }(nN));
            return null === eN ? void 0 : Number(eN)
          }(KN, VN);
          tN.startUserAction(HN, {}, {
            triggerName: NN.type,
            initialActivityTimeout: FN
          })
        },
        processUserActionStarted: function(NN, eN) {
          const tN = NN,
            ON = eO(eN, uN, nN);
          new XO(tN, VN.debug, ON).attach()
        }
      }
    }
    const gO = "user_action_start",
      JO = {
        Normal: "normal",
        Critical: "critical"
      };
    var iO = class {
        constructor() {
          this.buffer = []
        }
        addItem(NN) {
          this.buffer.push(NN)
        }
        flushBuffer(NN) {
          if (sN(NN))
            for (const nN of this.buffer) NN(nN);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      wO = class extends ge {
        constructor(NN) {
          let {
            name: nN,
            parentId: eN,
            trigger: tN,
            transports: ON,
            attributes: VN,
            trackUserActionsExcludeItem: uN,
            importance: KN = JO.Normal,
            pushEvent: HN
          } = NN;
          super(), this.name = nN, this.attributes = VN, this.id = hn(), this.trigger = tN, this.parentId = null !== eN && void 0 !== eN ? eN : this.id, this.trackUserActionsExcludeItem = uN, this.importance = KN, this._pushEvent = HN, this._itemBuffer = new iO, this._transports = ON, this._state = 0, this._start()
        }
        addItem(NN) {
          return 0 === this._state && (this._itemBuffer.addItem(NN), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = dn(), this._startTimeMono = Ln())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((NN => {
            this._transports.execute(NN)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const NN = dn(),
            nN = Ln() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((NN => {
            if (function(NN, nN) {
                return (null === nN || void 0 === nN ? void 0 : nN(NN)) || "measurement" === NN.type && "web-vitals" === NN.payload.type
              }(NN, this.trackUserActionsExcludeItem)) return void this._transports.execute(NN);
            const nN = ne(ne({}, NN), {}, {
              payload: ne(ne({}, NN.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(nN)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", ne({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: NN.toString(),
            userActionDuration: nN.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, In(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: NN => (NN.action = {
              id: this.id,
              name: this.name
            }, NN)
          })
        }
        getState() {
          return this._state
        }
      };
    const ZO = new ge;

    function bO(NN, nN) {
      return !!NN && (0 === (null === NN || void 0 === NN ? void 0 : NN.getState()) && (NN.addItem(nN), !0))
    }
    var GO = class extends Oe {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = Ve
        }
        initialize() {
          const {
            processUserEvent: NN,
            processUserActionStarted: nN
          } = YO(jN, (NN => this.logWarn(NN)));
          this._processUserEvent = NN, this._processKeydown = nN => {
            [" ", "Enter"].includes(nN.key) && NN(nN)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ZO.subscribe((NN => {
            let {
              type: eN,
              userAction: tN,
              initialActivityTimeout: ON
            } = NN;
            "user_action_start" === eN && nN(tN, ON)
          }))
        }
        destroy() {
          var NN;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (NN = this._userActionSub) || void 0 === NN || NN.unsubscribe()
        }
      },
      sO = class extends Oe {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = Ve, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(NN) {
          const nN = {
            blockedURI: NN.blockedURI,
            columnNumber: NN.columnNumber,
            disposition: NN.disposition,
            documentURI: NN.documentURI,
            effectiveDirective: NN.effectiveDirective,
            lineNumber: NN.lineNumber,
            originalPolicy: NN.originalPolicy,
            referrer: NN.referrer,
            sample: NN.sample,
            sourceFile: NN.sourceFile,
            statusCode: NN.statusCode,
            violatedDirective: NN.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", In(nN))
        }
      };
    var cO = class extends ge {
      constructor(NN, nN) {
        var eN, tN, ON, VN;
        super(), this._tracking = !1, this.eventsObservable = NN, this._options = {
          inactivityMs: null !== (eN = null === nN || void 0 === nN ? void 0 : nN.inactivityMs) && void 0 !== eN ? eN : 100,
          drainTimeoutMs: null !== (tN = null === nN || void 0 === nN ? void 0 : nN.drainTimeoutMs) && void 0 !== tN ? tN : 1e4,
          isOperationStart: null !== (ON = null === nN || void 0 === nN ? void 0 : nN.isOperationStart) && void 0 !== ON ? ON : () => {},
          isOperationEnd: null !== (VN = null === nN || void 0 === nN ? void 0 : nN.isOperationEnd) && void 0 !== VN ? VN : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((NN => {
          var nN;
          this._lastEventTime = Ln(), null === (nN = this._currentEvents) || void 0 === nN || nN.push(NN);
          const eN = this._options.isOperationStart(NN);
          var tN;
          eN && (null === (tN = this._activeOperations) || void 0 === tN || tN.set(eN, !0));
          const ON = this._options.isOperationEnd(NN);
          var VN;
          ON && (null === (VN = this._activeOperations) || void 0 === VN || VN.delete(ON));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Ln(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let NN;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), NN = this.hasActiveOperations() ? Ln() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: NN
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = oO(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = oO(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(NN) {
        NN && clearTimeout(NN)
      }
    };

    function oO(NN, nN, eN) {
      return NN && clearTimeout(NN), NN = setTimeout((() => {
        nN()
      }), eN)
    }
    let yO;
    const CO = new Set,
      MO = new Map;
    let DO, pO, vO, IO, SO, kO, UO, QO, lO = !1;
    var xO = class extends Oe {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = Ve
      }
      initialize() {
        const NN = jO(),
          nN = KO(),
          eN = function() {
            function NN(NN, nN) {
              const eN = null !== nN && void 0 !== nN ? nN : location.href;
              eN !== pO && (DO.notify({
                type: "url-change",
                from: pO,
                to: eN,
                trigger: NN
              }), pO = eN)
            }
            if (DO || (DO = new ge, pO = location.href), !lO)
              if ("navigation" in window && "NavigateEvent" in window) {
                UO = nN => {
                  try {
                    const eN = null === nN || void 0 === nN ? void 0 : nN.destination;
                    (null === eN || void 0 === eN ? void 0 : eN.sameDocument) && "string" === typeof eN.url && NN("navigate", eN.url)
                  } catch (eN) {}
                }, window.navigation.addEventListener("navigate", UO);
                const nN = window.NavigateEvent;
                nN && nN.prototype && "function" === typeof nN.prototype.intercept && (QO || (QO = nN.prototype.intercept), nN.prototype.intercept = function(nN) {
                  try {
                    const nN = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      eN = null === this || void 0 === this ? void 0 : this.destination;
                    nN && eN && !1 === eN.sameDocument && "string" === typeof eN.url && NN("navigate-intercept", eN.url)
                  } catch (eN) {}
                  return QO.call(this, nN)
                }), lO = !0
              } else vO || (vO = window.history.pushState), window.history.pushState = function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                const ON = vO.apply(window.history, eN);
                return NN("pushState"), ON
              }, IO || (IO = window.history.replaceState), window.history.replaceState = function() {
                for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
                const ON = IO.apply(window.history, eN);
                return NN("replaceState"), ON
              }, SO = () => NN("popstate"), kO = () => NN("hashchange"), window.addEventListener("popstate", SO), window.addEventListener("hashchange", kO), lO = !0;
            return DO
          }(),
          tN = (ON = ["pointerdown", "keydown"], yO || (yO = new ge), ON.forEach((NN => {
            if (!CO.has(NN)) {
              const nN = () => {
                yO.notify({
                  type: "interaction",
                  name: NN
                })
              };
              window.addEventListener(NN, nN), CO.add(NN), MO.set(NN, nN)
            }
          })), yO);
        var ON;
        const VN = new cO((new ge).merge(NN, nN, eN), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: NN => function(NN) {
            return NN.type === Xe
          }(NN) ? NN.request.requestId : void 0,
          isOperationEnd: NN => function(NN) {
            return NN.type === Ye
          }(NN) ? NN.request.requestId : void 0
        });
        VN.filter((NN => "tracking-ended" === NN.message)).subscribe((NN => {
          var nN, eN;
          if ((null === (nN = NN.events) || void 0 === nN ? void 0 : nN.some((NN => "url-change" === NN.type))) && (null === (eN = NN.events) || void 0 === eN ? void 0 : eN.some((NN => "dom-mutation" === NN.type)))) {
            var tN;
            const nN = null === (tN = NN.events) || void 0 === tN ? void 0 : tN.find((NN => "url-change" === NN.type));
            jN.api.pushEvent("faro.navigation", {
              fromUrl: null === nN || void 0 === nN ? void 0 : nN.from,
              toUrl: null === nN || void 0 === nN ? void 0 : nN.to,
              sameDocument: String(!0),
              duration: NN.duration
            })
          }
        })), tN.subscribe((() => {
          VN.startTracking()
        }))
      }
    };

    function aO() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const nN = [new GO, new ve, new pt, new ue, new Se, new xO];
      return !1 !== NN.enablePerformanceInstrumentation && nN.unshift(new zt), !1 !== NN.enableContentSecurityPolicyInstrumentation && nN.push(new sO), !1 !== NN.captureConsole && nN.push(new De), nN
    }
    var PO = eN(9163);
    let EO, mO;

    function WO() {
      const NN = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return EO === NN && mO || (mO = new PO.UAParser(NN).getResult(), EO = NN), mO
    }
    const zO = () => {
        const {
          browser: NN,
          os: nN,
          ua: eN
        } = WO(), {
          name: tN,
          version: ON
        } = NN, {
          name: VN,
          version: uN
        } = nN, KN = navigator.language, HN = eN.includes("Mobi"), FN = function() {
          if (!tN || !ON) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== tN && void 0 !== tN ? tN : Ie,
            version: null !== ON && void 0 !== ON ? ON : Ie,
            os: `${null!==VN&&void 0!==VN?VN:Ie} ${null!==uN&&void 0!==uN?uN:Ie}`,
            userAgent: null !== eN && void 0 !== eN ? eN : Ie,
            language: null !== KN && void 0 !== KN ? KN : Ie,
            mobile: HN,
            brands: null !== FN && void 0 !== FN ? FN : Ie,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      qO = () => {
        const {
          name: NN,
          version: nN
        } = WO().os;
        if (!NN && !nN) return {};
        const eN = {};
        return NN && (eN.name = NN), nN && (eN.version = nN), {
          os: eN
        }
      };

    function AO(NN) {
      var nN, eN, tN;
      return {
        id: null !== (nN = null === (eN = jN.config) || void 0 === eN || null === (eN = eN.sessionTracking) || void 0 === eN || null === (tN = eN.generateSessionId) || void 0 === tN ? void 0 : tN.call(eN)) && void 0 !== nN ? nN : hn(),
        attributes: NN
      }
    }
    const NV = () => ({
      sdk: {
        name: "faro-web",
        version: Ve
      }
    });
    var nV = class extends te {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let eV = function(NN) {
      return NN.EXCEPTION = "exception", NN.LOG = "log", NN.MEASUREMENT = "measurement", NN.TRACE = "trace", NN.EVENT = "event", NN
    }({});
    const tV = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function OV(NN, nN) {
      var eN, tN;
      if (void 0 === nN) return NN;
      if (void 0 === NN) return {
        resourceSpans: nN
      };
      const ON = null === (eN = NN.resourceSpans) || void 0 === eN ? void 0 : eN[0];
      if (void 0 === ON) return NN;
      const VN = (null === ON || void 0 === ON ? void 0 : ON.scopeSpans) || [],
        uN = (null === nN || void 0 === nN || null === (tN = nN[0]) || void 0 === tN ? void 0 : tN.scopeSpans) || [];
      return ne(ne({}, NN), {}, {
        resourceSpans: [ne(ne({}, ON), {}, {
          scopeSpans: [...VN, ...uN]
        })]
      })
    }

    function VV(NN) {
      let nN = {
        meta: {}
      };
      return void 0 !== NN[0] && (nN.meta = NN[0].meta), NN.forEach((NN => {
        switch (NN.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const eN = tV[NN.type],
              tN = nN[eN];
            nN = ne(ne({}, nN), {}, {
              [eN]: void 0 === tN ? [NN.payload] : [...tN, NN.payload]
            });
            break
          }
          case "trace":
            nN = ne(ne({}, nN), {}, {
              traces: OV(nN.traces, NN.payload.resourceSpans)
            })
        }
      })), nN
    }
    var uV = class extends nV {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = NN, this.name = "@grafana/faro-web-sdk:transport-console", this.version = Ve
      }
      send(NN) {
        var nN;
        return this.unpatchedConsole[null !== (nN = this.options.level) && void 0 !== nN ? nN : Je.DEBUG]("New event", VV([NN]))
      }
    };
    const KV = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      HV = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      FV = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      fV = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      rV = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      dV = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function LV(NN) {
      let {
        weekday: nN,
        day: eN,
        month: tN,
        year: ON,
        hour: VN,
        minute: uN,
        second: KN
      } = NN;
      if (ON < 1900 || eN < 1 || VN > 23 || uN > 59 || KN > 60) return;
      const HN = 60 === KN,
        FN = new Date(0);
      return FN.setUTCFullYear(ON, tN, eN), FN.setUTCHours(VN, uN, HN ? 59 : KN, 0), FN.getUTCDay() === nN && FN.getUTCDate() === eN && FN.getUTCMonth() === tN && FN.getUTCFullYear() === ON && FN.getUTCHours() === VN && FN.getUTCMinutes() === uN && FN.getUTCSeconds() === (HN ? 59 : KN) ? FN.getTime() + (HN ? 1e3 : 0) : void 0
    }
    var BV = class {
      constructor(NN) {
        this.options = NN, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var NN = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const nN = this.sequence++;
        let eN = !1;
        return {
          deliver: function() {
            var eN = mt((function*(eN) {
              const tN = NN.options.getNow();
              let ON, VN = 0;
              for (;;) {
                var uN, KN, HN;
                const FN = NN.options.retry.maxAttempts - VN,
                  fN = yield NN.runAttempt((() => eN(FN, NN.unloading)), VN > 0);
                if (VN += fN.attemptsMade, "success" === fN.kind) return {
                  kind: "success",
                  attempts: VN,
                  elapsedTimeMs: NN.options.getNow() - tN
                };
                if (ON = fN.failure, "terminal" === fN.kind || NN.unloading) return {
                  kind: "terminal",
                  attempts: VN,
                  elapsedTimeMs: NN.options.getNow() - tN,
                  failure: ON
                };
                if (VN >= NN.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: VN,
                  elapsedTimeMs: NN.options.getNow() - tN,
                  failure: ON,
                  reason: "retries-exhausted"
                };
                if (null != fN.retryAfterMs && fN.retryAfterMs > NN.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: VN,
                  elapsedTimeMs: NN.options.getNow() - tN,
                  failure: ON,
                  reason: "retry-after-too-long"
                };
                const rN = Math.min(null !== (uN = fN.retryAfterMs) && void 0 !== uN ? uN : NN.options.retry.initialBackoffMs * Math.pow(NN.options.retry.backoffMultiplier, VN - 1), NN.options.retry.maxBackoffMs);
                if (null === (KN = (HN = NN.options).onRetry) || void 0 === KN || KN.call(HN, rN, VN + 1), yield NN.waitForTurn(nN, rN)) {
                  const nN = NN.options.retry.maxAttempts - VN,
                    ON = yield NN.runAttempt((() => eN(nN, !0)));
                  return VN += ON.attemptsMade, {
                    kind: "success" === ON.kind ? "success" : "terminal",
                    attempts: VN,
                    elapsedTimeMs: NN.options.getNow() - tN,
                    failure: "success" === ON.kind ? void 0 : ON.failure
                  }
                }
              }
            }));
            return function(NN) {
              return eN.apply(this, arguments)
            }
          }(),
          release: () => {
            eN || (eN = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const NN = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const nN of NN) nN.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((eN, tN) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const nN = () => {
                this.inProgress--, this.runNextAttempt()
              };
              NN().then((NN => {
                nN(), eN(NN)
              }), (NN => {
                nN(), tN(NN)
              }))
            },
            isRedelivery: nN
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const NN = this.options.getNow(),
            nN = this.attemptQueue.findIndex((nN => {
              let {
                isRedelivery: eN
              } = nN;
              return this.unloading || !eN || NN >= this.nextSendAt
            }));
          if (nN < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - NN)));
          const [eN] = this.attemptQueue.splice(nN, 1);
          eN.isRedelivery && !this.unloading && (this.nextSendAt = NN + 1), eN.run()
        }
      }
      waitForTurn(NN, nN) {
        const eN = Math.min(nN * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((nN => {
          this.waiting.push({
            sequence: NN,
            readyAt: this.options.getNow() + eN,
            resolve: nN
          }), this.waiting.sort(((NN, nN) => NN.readyAt === nN.readyAt ? NN.sequence - nN.sequence : NN.readyAt - nN.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const NN = this.waiting[0],
          nN = NN.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const nN = this.waiting.indexOf(NN);
          nN >= 0 && this.waiting.splice(nN, 1), NN.resolve(!1), this.scheduleNext()
        }), Math.max(0, nN - this.options.getNow()))
      }
    };

    function jV(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if ({}.hasOwnProperty.call(NN, tN)) {
            if (nN.includes(tN)) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.includes(eN) || {}.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function TV(NN) {
      const {
        size: nN,
        concurrency: eN
      } = NN, tN = [];
      let ON = 0;
      const VN = () => {
        if (ON < eN && tN.length) {
          const {
            producer: NN,
            resolve: nN,
            reject: eN
          } = tN.shift();
          ON++, NN().then((NN => {
            ON--, VN(), nN(NN)
          }), (NN => {
            ON--, VN(), eN(NN)
          }))
        }
      };
      return {
        add: NN => {
          if (tN.length + ON >= nN) throw new Error("Task buffer full");
          return new Promise(((nN, eN) => {
            tN.push({
              producer: NN,
              resolve: nN,
              reject: eN
            }), VN()
          }))
        }
      }
    }
    const hV = ["headers"],
      RV = ["keepalive", "signal"],
      XV = new Set([408, 425, 429, 500, 502, 503, 504]),
      YV = new Set([429, 503]);
    let gV = 0,
      JV = 0;
    var iV = class extends Error {};
    var wV = class extends nV {
      constructor(NN) {
        var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN;
        super(), this.options = NN, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = Ve, this.pendingCustomSends = 0, this.getNow = null !== (nN = NN.getNow) && void 0 !== nN ? nN : Date.now, this.requestTimeoutMs = null !== (eN = NN.requestTimeoutMs) && void 0 !== eN ? eN : 1e4, this.compressionEnabled = null !== (tN = NN.requestCompression) && void 0 !== tN && tN && "undefined" !== typeof CompressionStream, NN.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new BV({
          bufferSize: null !== (ON = NN.bufferSize) && void 0 !== ON ? ON : 30,
          concurrency: null !== (VN = NN.concurrency) && void 0 !== VN ? VN : 5,
          retry: {
            maxAttempts: null !== (uN = null === (KN = NN.retry) || void 0 === KN ? void 0 : KN.maxAttempts) && void 0 !== uN ? uN : 3,
            initialBackoffMs: null !== (HN = null !== (FN = null === (fN = NN.retry) || void 0 === fN ? void 0 : fN.initialBackoffMs) && void 0 !== FN ? FN : NN.defaultRateLimitBackoffMs) && void 0 !== HN ? HN : 1e3,
            maxBackoffMs: null !== (rN = null === (dN = NN.retry) || void 0 === dN ? void 0 : dN.maxBackoffMs) && void 0 !== rN ? rN : 3e4,
            backoffMultiplier: null !== (LN = null === (BN = NN.retry) || void 0 === BN ? void 0 : BN.backoffMultiplier) && void 0 !== LN ? LN : 2
          },
          getNow: this.getNow,
          getRandom: null !== (jN = NN.getRandom) && void 0 !== jN ? jN : Math.random,
          onRetry: (NN, nN) => {
            this.logDebug(`Retrying failed request after ${NN}ms. Attempt ${nN}.`)
          }
        }), this.customPromiseBuffer = TV({
          size: null !== (TN = NN.bufferSize) && void 0 !== TN ? TN : 30,
          concurrency: null !== (hN = NN.concurrency) && void 0 !== hN ? hN : 5
        }), this.defaultPromiseBuffer = {
          add: NN => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(NN);
            const nN = this.deliveryQueue.reserve();
            if (!nN) throw new Error("Task buffer full");
            return this.runBufferedTask(nN, NN)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (NN => {
          NN.persisted && this.deliveryQueue.resume()
        })))
      }
      send(NN) {
        var nN = this;
        return mt((function*() {
          const eN = nN.promiseBuffer;
          if (eN !== nN.defaultPromiseBuffer || eN.add !== nN.defaultBufferAdd) {
            nN.pendingCustomSends++;
            try {
              yield eN.add((() => nN.deliver(NN)))
            } catch (tN) {
              nN.logError("Permanent delivery failure", {
                error: tN,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              nN.pendingCustomSends--
            }
          } else yield nN.deliver(NN)
        }))()
      }
      runBufferedTask(NN, nN) {
        return mt((function*() {
          let eN;
          try {
            return yield NN.deliver(mt((function*() {
              return eN = yield nN(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), eN
          } finally {
            NN.release()
          }
        }))()
      }
      deliver(NN) {
        var nN = this;
        return mt((function*() {
          const eN = nN.deliveryQueue.reserve();
          if (eN) try {
            const tN = yield nN.prepareRequest(NN), ON = yield eN.deliver(((NN, eN) => nN.performAttempt(tN, NN, eN)));
            "terminal" === ON.kind && nN.logError("retries-exhausted" === ON.reason ? "Delivery retries exhausted" : "Permanent delivery failure", fn(fn({}, ON.failure), {}, {
              reason: ON.reason,
              attempts: ON.attempts,
              elapsedTimeMs: ON.elapsedTimeMs
            }))
          } catch (tN) {
            nN.logError("Permanent delivery failure", {
              error: tN,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            eN.release()
          } else nN.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var NN;
        return [this.options.url].concat(null !== (NN = this.config.ignoreUrls) && void 0 !== NN ? NN : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(NN) {
        var nN = this;
        return mt((function*() {
          var eN, tN;
          const ON = VV(NN),
            VN = null === (eN = ON.meta.session) || void 0 === eN ? void 0 : eN.id,
            uN = JSON.stringify(ON),
            KN = null !== (tN = nN.options.requestOptions) && void 0 !== tN ? tN : {},
            {
              headers: HN = {}
            } = KN,
            FN = jV(KN, hV),
            {
              keepalive: fN,
              signal: rN
            } = FN,
            dN = jV(FN, RV),
            LN = {};
          for (const [NN, nN] of Object.entries(HN)) LN[NN] = "function" === typeof nN ? yield nN(): nN;
          let BN = uN,
            jN = function(NN) {
              return "undefined" === typeof TextEncoder ? NN.length : (new TextEncoder).encode(NN).byteLength
            }(uN);
          const TN = {};
          return nN.compressionEnabled && (BN = yield nN.compress(uN), jN = BN.size, TN["Content-Encoding"] = "gzip"), {
            bodySize: jN,
            sessionId: VN,
            requestInit: fn({
              method: "POST",
              headers: fn(fn(fn(fn(fn({
                "Content-Type": "application/json"
              }, TN), LN), nN.options.apiKey ? {
                "x-api-key": nN.options.apiKey
              } : {}), VN ? {
                "x-faro-session-id": VN
              } : {}), {}, {
                "Idempotency-Key": hn(20)
              }),
              body: BN
            }, dN)
          }
        }))()
      }
      performAttempt(NN, nN, eN) {
        var tN = this;
        return mt((function*() {
          var ON;
          const VN = null === (ON = tN.options.requestOptions) || void 0 === ON ? void 0 : ON.signal;
          if (null === VN || void 0 === VN ? void 0 : VN.aborted) return {
            kind: "terminal",
            failure: {
              error: VN.reason
            },
            attemptsMade: 0
          };
          let uN = 0;
          try {
            var KN;
            const ON = yield tN.fetchWithKeepaliveFallback(NN.requestInit, NN.bodySize, !!eN || (null === (KN = tN.options.requestOptions) || void 0 === KN ? void 0 : KN.keepalive), nN, (() => uN++));
            if (tN.handleResponse(ON, NN.sessionId), ON.status >= 200 && ON.status < 300) return {
              kind: "success",
              attemptsMade: uN
            };
            const VN = {
              status: ON.status
            };
            return !XV.has(ON.status) || eN ? {
              kind: "terminal",
              failure: VN,
              attemptsMade: uN
            } : {
              kind: "retry",
              failure: VN,
              attemptsMade: uN,
              retryAfterMs: YV.has(ON.status) ? tN.getRetryAfterDelayMs(ON) : void 0
            }
          } catch (HN) {
            const NN = {
              error: HN
            };
            return (null === VN || void 0 === VN ? void 0 : VN.aborted) || !tN.isFetchNetworkError(HN) || eN ? {
              kind: "terminal",
              failure: NN,
              attemptsMade: uN
            } : {
              kind: "retry",
              failure: NN,
              attemptsMade: uN
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(NN, nN, eN, tN, ON) {
        var VN = this;
        return mt((function*() {
          const uN = VN.getNow(),
            KN = VN.reserveKeepalive(nN, eN);
          try {
            return yield VN.fetchWithTimeout(fn(fn({}, NN), {}, {
              keepalive: KN.keepalive
            }), VN.requestTimeoutMs, ON)
          } catch (FN) {
            var HN;
            if (KN.keepalive && tN > 1 && VN.isFetchNetworkError(FN) && !(FN instanceof iV) && !(null === (HN = VN.options.requestOptions) || void 0 === HN || null === (HN = HN.signal) || void 0 === HN ? void 0 : HN.aborted)) {
              VN.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const nN = VN.requestTimeoutMs - (VN.getNow() - uN);
              return VN.fetchWithTimeout(fn(fn({}, NN), {}, {
                keepalive: !1
              }), nN, ON)
            }
            throw FN
          } finally {
            KN.release()
          }
        }))()
      }
      fetchWithTimeout(NN, nN, eN) {
        var tN = this;
        return mt((function*() {
          var ON;
          const VN = null === (ON = tN.options.requestOptions) || void 0 === ON ? void 0 : ON.signal;
          if (tN.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return eN(), fetch(tN.options.url, fn(fn({}, NN), {}, {
            signal: VN
          }));
          if (nN <= 0) throw new iV("Request timed out");
          const uN = new AbortController,
            KN = () => uN.abort(null === VN || void 0 === VN ? void 0 : VN.reason);
          null === VN || void 0 === VN || VN.addEventListener("abort", KN, {
            once: !0
          });
          let HN = !1;
          const FN = setTimeout((() => {
            HN = !0, uN.abort()
          }), nN);
          try {
            return eN(), yield fetch(tN.options.url, fn(fn({}, NN), {}, {
              signal: uN.signal
            }))
          } catch (fN) {
            if (HN && !(null === VN || void 0 === VN ? void 0 : VN.aborted)) throw new iV("Request timed out");
            throw fN
          } finally {
            clearTimeout(FN), null === VN || void 0 === VN || VN.removeEventListener("abort", KN)
          }
        }))()
      }
      getRetryAfterDelayMs(NN) {
        const nN = NN.headers.get("Retry-After");
        if (!nN) return;
        if (/^\d+$/.test(nN)) {
          const NN = 1e3 * Number(nN);
          return Number.isFinite(NN) ? NN : Number.POSITIVE_INFINITY
        }
        const eN = this.getNow(),
          tN = function(NN, nN) {
            const eN = KV.exec(NN);
            if (eN) {
              const [, NN, nN, tN, ON, VN, uN, KN] = eN;
              return LV({
                weekday: fV.indexOf(NN),
                day: Number(nN),
                month: dV.indexOf(tN),
                year: Number(ON),
                hour: Number(VN),
                minute: Number(uN),
                second: Number(KN)
              })
            }
            const tN = HV.exec(NN);
            if (tN) {
              const [, NN, eN, uN, KN, HN, FN, fN] = tN, rN = new Date(nN);
              if (Number.isNaN(rN.getTime())) return;
              const dN = rN.getUTCFullYear();
              let LN = 100 * Math.floor(dN / 100) + Number(KN);
              LN < dN && (LN += 100);
              const BN = dV.indexOf(uN),
                jN = {
                  month: BN,
                  day: Number(eN),
                  hour: Number(HN),
                  minute: Number(FN),
                  second: Number(fN),
                  millisecond: 0
                },
                TN = {
                  month: rN.getUTCMonth(),
                  day: rN.getUTCDate(),
                  hour: rN.getUTCHours(),
                  minute: rN.getUTCMinutes(),
                  second: rN.getUTCSeconds(),
                  millisecond: rN.getUTCMilliseconds()
                };
              return (LN > dN + 50 || LN === dN + 50 && (VN = TN, ((ON = jN).month - VN.month || ON.day - VN.day || ON.hour - VN.hour || ON.minute - VN.minute || ON.second - VN.second || ON.millisecond - VN.millisecond) > 0)) && (LN -= 100), LV({
                weekday: rV.indexOf(NN),
                day: Number(eN),
                month: BN,
                year: LN,
                hour: Number(HN),
                minute: Number(FN),
                second: Number(fN)
              })
            }
            var ON, VN;
            const uN = FV.exec(NN);
            if (!uN) return;
            const [, KN, HN, FN, fN, rN, dN, LN, BN] = uN;
            return LV({
              weekday: fV.indexOf(KN),
              day: Number(null !== FN && void 0 !== FN ? FN : fN),
              month: dV.indexOf(HN),
              year: Number(BN),
              hour: Number(rN),
              minute: Number(dN),
              second: Number(LN)
            })
          }(nN, eN);
        return null == tN ? void 0 : Math.max(0, tN - eN)
      }
      reserveKeepalive(NN, nN) {
        if (!1 === nN || NN > 6e4 || gV + NN > 6e4 || JV >= 9) return {
          keepalive: !1,
          release: Pn
        };
        gV += NN, JV++;
        let eN = !1;
        return {
          keepalive: !0,
          release: () => {
            eN || (eN = !0, gV -= NN, JV--)
          }
        }
      }
      handleResponse(NN, nN) {
        202 === NN.status && "invalid" === NN.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), nN), NN.text().catch(Pn)
      }
      isFetchNetworkError(NN) {
        return NN instanceof TypeError || NN instanceof iV || NN instanceof DOMException && "AbortError" === NN.name
      }
      compress(NN) {
        return mt((function*() {
          const nN = [],
            eN = new ReadableStream({
              start(nN) {
                nN.enqueue((new TextEncoder).encode(NN)), nN.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: NN,
              value: tN
            } = yield eN.read();
            if (NN) return new Blob(nN);
            nN.push(tN)
          }
        }))()
      }
      extendFaroSession(NN, nN, eN) {
        var tN, ON;
        const VN = NN.sessionTracking;
        if (!(null === VN || void 0 === VN ? void 0 : VN.enabled)) return void nN("Session expired.");
        const {
          fetchUserSession: uN,
          storeUserSession: KN
        } = an(VN), HN = null === (tN = this.metas.value.session) || void 0 === tN ? void 0 : tN.id, FN = null === (ON = uN()) || void 0 === ON ? void 0 : ON.sessionId;
        eN && eN === HN && eN === FN ? (yn({
          fetchUserSession: uN,
          storeUserSession: KN
        })({
          forceSessionExtend: !0
        }), nN("Session expired; created new session.")) : nN("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const ZV = () => {
      const NN = window.k6;
      return {
        k6: fn({
          isK6Browser: !0
        }, (null === NN || void 0 === NN ? void 0 : NN.testRunId) && {
          testRunId: null === NN || void 0 === NN ? void 0 : NN.testRunId
        })
      }
    };
    let bV, GV;

    function sV() {
      let {
        generatePageId: NN,
        initialPageMeta: nN
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const eN = location.href;
        return sN(NN) && bV !== eN && (bV = eN, GV = NN(location)), {
          page: fn(fn({
            url: eN
          }, GV ? {
            id: GV
          } : {}), nN)
        }
      }
    }

    function cV() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ee,
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eN = mn;
      return nN > 0 && (eN.error = nN >= 1 ? function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        NN.error(`${eN.prefix}\n`, ...tN)
      } : Pn, eN.warn = nN >= 2 ? function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        NN.warn(`${eN.prefix}\n`, ...tN)
      } : Pn, eN.info = nN >= 3 ? function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        NN.info(`${eN.prefix}\n`, ...tN)
      } : Pn, eN.debug = nN >= 4 ? function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        NN.debug(`${eN.prefix}\n`, ...tN)
      } : Pn), eN
    }
    const oV = "faro",
      yV = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      CV = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function MV(NN) {
      var nN, eN, ON, VN, uN, KN;
      const HN = [],
        fN = cV(NN.unpatchedConsole, NN.internalLoggerLevel);
      NN.transports ? ((NN.url || NN.apiKey) && fN.error('if "transports" is defined, "url" and "apiKey" should not be defined'), HN.push(...NN.transports)) : NN.url ? HN.push(new wV({
        url: NN.url,
        apiKey: NN.apiKey,
        requestCompression: NN.requestCompression
      })) : fN.error('either "url" or "transports" must be defined');
      const {
        dedupe: rN = !0,
        eventDomain: dN = tN,
        globalObjectKey: LN = oV,
        instrumentations: BN = aO(),
        internalLoggerLevel: jN = Wn,
        isolate: TN = !1,
        logArgsSerializer: hN = Me,
        metas: RN = pV(NN),
        paused: XN = !1,
        preventGlobalExposure: YN = !1,
        unpatchedConsole: gN = ee,
        url: JN,
        experimental: iN
      } = NN, wN = jV(NN, CV), ZN = null !== (nN = null === iN || void 0 === iN ? void 0 : iN.trackNavigation) && void 0 !== nN && nN, bN = {
        dataAttributeName: nO(null !== (eN = null === (ON = NN.userActionsInstrumentation) || void 0 === ON ? void 0 : ON.dataAttributeName) && void 0 !== eN ? eN : qt),
        excludeItem: null === (VN = NN.userActionsInstrumentation) || void 0 === VN ? void 0 : VN.excludeItem,
        initialActivityTimeout: eO(null === (uN = NN.userActionsInstrumentation) || void 0 === uN ? void 0 : uN.initialActivityTimeout, 100, (NN => fN.warn(NN)))
      };
      return fn(fn({}, wN), {}, {
        batching: fn(fn({}, yV), NN.batching),
        dedupe: rN,
        globalObjectKey: LN,
        instrumentations: DV(BN, NN),
        internalLoggerLevel: jN,
        isolate: TN,
        logArgsSerializer: hN,
        metas: RN,
        parseStacktrace: Re,
        paused: XN,
        preventGlobalExposure: YN,
        transports: HN,
        unpatchedConsole: gN,
        eventDomain: dN,
        ignoreUrls: [...null !== (KN = NN.ignoreUrls) && void 0 !== KN ? KN : [], ...JN ? [JN] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: fn(fn(fn({}, FN), NN.sessionTracking), vV({
          trackGeolocation: NN.trackGeolocation,
          sessionTracking: NN.sessionTracking
        })),
        userActionsInstrumentation: bN,
        experimental: {
          trackNavigation: ZN
        }
      })
    }

    function DV(NN, nN) {
      let {
        experimental: eN
      } = nN;
      var tN;
      const ON = null !== (tN = null === eN || void 0 === eN ? void 0 : eN.trackNavigation) && void 0 !== tN && tN;
      return NN.filter((NN => !("@grafana/faro-web-sdk:instrumentation-navigation" === NN.name && !ON)))
    }

    function pV(NN) {
      var nN, eN, tN;
      const {
        page: ON,
        generatePageId: VN
      } = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.pageTracking) && void 0 !== nN ? nN : {}, uN = [zO, qO, sV({
        generatePageId: VN,
        initialPageMeta: ON
      }), ...null !== (eN = NN.metas) && void 0 !== eN ? eN : [], NV];
      return GN(null === (tN = window) || void 0 === tN ? void 0 : tN.k6) ? [...uN, ZV] : uN
    }

    function vV(NN) {
      let {
        trackGeolocation: nN,
        sessionTracking: eN
      } = NN;
      var tN;
      const ON = {};
      return ZN(nN) && (ON.geoLocationTrackingEnabled = nN), PN(ON) ? {} : {
        session: fn(fn({}, null !== (tN = null === eN || void 0 === eN ? void 0 : eN.session) && void 0 !== tN ? tN : {}), {}, {
          overrides: ON
        })
      }
    }
    const IV = new WeakSet;

    function SV(NN) {
      return IV.add(NN), NN
    }

    function kV(NN, nN) {
      if (NN.capture) return SV(NN.capture(nN));
      const eN = SV(NN.value);
      return null === nN || void 0 === nN || nN(), eN
    }

    function UV(NN) {
      const nN = `__faroBundleId_${NN}`,
        eN = null === fN || void 0 === fN ? void 0 : fN[nN];
      if ("string" === typeof eN && "" !== eN) return eN;
      const tN = "undefined" !== typeof window ? window[nN] : void 0;
      return "string" === typeof tN && "" !== tN ? tN : void 0
    }

    function QV(NN) {
      var nN, eN;
      const tN = NN.config.app.name,
        ON = tN ? function(NN) {
          return null === fN || void 0 === fN ? void 0 : fN[`__faroGitHash_${NN}`]
        }(tN) : void 0,
        VN = {
          sdk: {
            version: Ve,
            name: "faro"
          },
          app: ne({
            bundleId: tN && UV(tN)
          }, void 0 !== ON ? {
            gitHash: ON
          } : {})
        },
        uN = null === (nN = NN.config.sessionTracking) || void 0 === nN ? void 0 : nN.session;
      uN && NN.api.setSession(uN), NN.config.app && (VN.app = ne(ne({}, NN.config.app), VN.app)), NN.config.user && (VN.user = NN.config.user), NN.config.view && (VN.view = NN.config.view), NN.metas.add(VN, ...null !== (eN = NN.config.metas) && void 0 !== eN ? eN : [])
    }
    var lV = class {
      constructor(NN, nN) {
        var eN, tN;
        this.signalBuffer = [], this.itemLimit = null !== (eN = null === nN || void 0 === nN ? void 0 : nN.itemLimit) && void 0 !== eN ? eN : 50, this.sendTimeout = null !== (tN = null === nN || void 0 === nN ? void 0 : nN.sendTimeout) && void 0 !== tN ? tN : 250, this.paused = (null === nN || void 0 === nN ? void 0 : nN.paused) || !1, this.sendFn = NN, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(NN) {
        this.paused || (this.signalBuffer.push(NN), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(NN) {
        const nN = new Map;
        return NN.forEach((NN => {
          const eN = JSON.stringify(NN.meta);
          let tN = nN.get(eN);
          tN = void 0 === tN ? [NN] : [...tN, NN], nN.set(eN, tN)
        })), Array.from(nN.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const NN = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(NN).forEach(this.sendFn)
        } catch (nN) {
          throw this.signalBuffer = [...NN, ...this.signalBuffer], this.trimBufferToLimit(), nN
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function xV(NN, nN, eN, tN) {
      var ON;
      nN.debug("Initializing transports");
      const VN = [];
      let uN = [];
      const KN = NN => {
        let nN = NN;
        for (const tN of uN) {
          const NN = nN.map(tN).filter(Boolean);
          if (0 === NN.length) return [];
          nN = aV(NN, eN)
        }
        return nN
      };
      let HN;
      (null === (ON = eN.batching) || void 0 === ON ? void 0 : ON.enabled) && (HN = new lV((NN => {
        const eN = KN(NN);
        if (0 !== eN.length)
          for (const tN of VN) nN.debug(`Transporting item using ${tN.name}\n`, eN), tN.isBatched() && tN.send(eN)
      }), {
        sendTimeout: eN.batching.sendTimeout,
        itemLimit: eN.batching.itemLimit,
        paused: eN.paused
      }));
      return {
        add: function() {
          nN.debug("Adding transports");
          for (var ON = arguments.length, uN = new Array(ON), KN = 0; KN < ON; KN++) uN[KN] = arguments[KN];
          uN.forEach((ON => {
            nN.debug(`Adding "${ON.name}" transport`), VN.some((NN => NN === ON)) ? nN.warn(`Transport ${ON.name} is already added`) : (ON.unpatchedConsole = NN, ON.internalLogger = nN, ON.config = eN, ON.metas = tN, VN.push(ON))
          }))
        },
        addBeforeSendHooks: function() {
          nN.debug("Adding beforeSendHooks\n", uN);
          for (var NN = arguments.length, eN = new Array(NN), tN = 0; tN < NN; tN++) eN[tN] = arguments[tN];
          eN.forEach((NN => {
            NN && uN.push(NN)
          }))
        },
        getBeforeSendHooks: () => [...uN],
        execute: NN => {
          var ON;
          if (!eN.paused && Qn(tN).shouldCapture()) {
            if (rN = NN.meta, !IV.has(rN)) {
              var uN, FN, fN;
              const nN = null === (uN = tN.value.session) || void 0 === uN ? void 0 : uN.id,
                ON = kV(tN);
              if (eN.paused) return;
              const VN = ne({}, NN.meta);
              (null === (FN = VN.session) || void 0 === FN ? void 0 : FN.id) === nN && (null === (fN = ON.session) || void 0 === fN ? void 0 : fN.id) !== nN && (void 0 === ON.session ? delete VN.session : VN.session = ON.session), NN = ne(ne({}, NN), {}, {
                meta: SV(VN)
              })
            }
            var rN;
            (null === (ON = eN.batching) || void 0 === ON ? void 0 : ON.enabled) && (null === HN || void 0 === HN || HN.addItem(NN)), (NN => {
              var tN;
              if ((null === (tN = eN.batching) || void 0 === tN ? void 0 : tN.enabled) && VN.every((NN => NN.isBatched()))) return;
              const [ON] = KN([NN]);
              if (void 0 !== ON)
                for (const KN of VN) {
                  var uN;
                  nN.debug(`Transporting item using ${KN.name}\n`, ON), KN.isBatched() ? (null === (uN = eN.batching) || void 0 === uN ? void 0 : uN.enabled) || KN.send([ON]) : KN.send(ON)
                }
            })(NN)
          }
        },
        isPaused: () => eN.paused,
        pause: () => {
          nN.debug("Pausing transports"), null === HN || void 0 === HN || HN.pause(), eN.paused = !0
        },
        remove: function() {
          nN.debug("Removing transports");
          for (var NN = arguments.length, eN = new Array(NN), tN = 0; tN < NN; tN++) eN[tN] = arguments[tN];
          eN.forEach((NN => {
            nN.debug(`Removing "${NN.name}" transport`);
            const eN = VN.indexOf(NN); - 1 !== eN ? VN.splice(eN, 1) : nN.warn(`Transport "${NN.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var NN = arguments.length, eN = new Array(NN), tN = 0; tN < NN; tN++) eN[tN] = arguments[tN];
          nN.debug("Removing beforeSendHooks"), uN = uN.filter((NN => !eN.includes(NN)))
        },
        get transports() {
          return [...VN]
        },
        unpause: () => {
          nN.debug("Unpausing transports"), null === HN || void 0 === HN || HN.start(), eN.paused = !1
        }
      }
    }

    function aV(NN, nN) {
      if (nN.preserveOriginalError)
        for (const eN of NN) "exception" === eN.type && delete eN.payload.originalError;
      return NN
    }
    let PV = ee;

    function EV(NN) {
      var nN;
      return PV = null !== (nN = NN.unpatchedConsole) && void 0 !== nN ? nN : PV, PV
    }
    let mV, WV = mn;

    function zV(NN, nN) {
      return WV = cV(NN, nN.internalLoggerLevel), WV
    }

    function qV(NN) {
      let {
        internalLogger: nN,
        config: eN,
        metas: tN,
        transports: ON,
        tracesApi: VN,
        userActionsApi: uN
      } = NN;
      var KN;
      nN.debug("Initializing exceptions API");
      let HN = null;
      mV = null !== (KN = eN.parseStacktrace) && void 0 !== KN ? KN : mV;
      const FN = NN => {
          nN.debug("Changing stacktrace parser"), mV = null !== NN && void 0 !== NN ? NN : mV
        },
        {
          ignoreErrors: fN = [],
          preserveOriginalError: rN
        } = eN;
      return FN(eN.parseStacktrace), {
        changeStacktraceParser: FN,
        getStacktraceParser: () => mV,
        pushError: function(NN) {
          let {
            skipDedupe: KN,
            stackFrames: FN,
            type: dN,
            context: LN,
            spanContext: BN,
            timestampOverwriteMs: jN,
            originalError: TN,
            fingerprint: hN,
            fatal: RN
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(NN, nN) {
              const {
                message: eN,
                name: tN,
                stack: ON
              } = nN;
              return VN = NN, uN = eN + " " + tN + " " + ON, VN.some((NN => JN(NN) ? uN.includes(NN) : !!uN.match(NN)));
              var VN, uN
            }(fN, null !== TN && void 0 !== TN ? TN : NN)) try {
            var XN, YN;
            if (!Qn(tN).shouldCapture()) return;
            const fN = In(ne(ne({}, function(NN) {
                let nN = NN.cause;
                vN(nN) ? nN = NN.cause.toString() : null !== nN && (GN(NN.cause) || cN(NN.cause)) ? nN = vn(NN.cause) : null != nN && (nN = NN.cause.toString());
                return null == nN ? {} : {
                  cause: nN
                }
              }(null !== TN && void 0 !== TN ? TN : NN)), null !== LN && void 0 !== LN ? LN : {})),
              JN = ne(ne(ne(ne({
                type: dN || NN.name || "Error",
                value: NN.message,
                timestamp: jN ? jn(jN) : Bn(),
                trace: BN ? {
                  trace_id: BN.traceId,
                  span_id: BN.spanId
                } : VN.getTraceContext()
              }, PN(fN) ? {} : {
                context: fN
              }), rN ? {
                originalError: TN
              } : {}), hN ? {
                fingerprint: hN
              } : {}), void 0 !== RN ? {
                fatal: RN
              } : {});
            FN = null !== (XN = FN) && void 0 !== XN ? XN : NN.stack ? null === mV || void 0 === mV ? void 0 : mV(NN).frames : void 0, (null === FN || void 0 === FN ? void 0 : FN.length) && (JN.stacktrace = {
              frames: FN
            });
            const iN = {
              type: JN.type,
              value: JN.value,
              stacktrace: JN.stacktrace,
              context: JN.context,
              fingerprint: JN.fingerprint,
              fatal: null !== (YN = JN.fatal) && void 0 !== YN && YN
            };
            if (!KN && eN.dedupe && !gN(HN) && Rn(iN, HN)) return void nN.debug("Skipping error push because it is the same as the last one\n", JN);
            const wN = HN,
              ZN = kV(tN);
            if (HN !== wN && !KN && eN.dedupe && Rn(iN, HN)) return;
            HN = iN;
            const bN = {
              meta: ZN,
              payload: JN,
              type: "exception"
            };
            nN.debug("Pushing exception\n", bN), bO(uN.getActiveUserAction(), bN) || ON.execute(bN)
          } catch (iN) {
            nN.error("Error pushing event", iN)
          }
        }
      }
    }

    function AV(NN, nN, eN, tN, ON) {
      nN.debug("Initializing API");
      let VN = null;
      const uN = function(NN) {
          let {
            transports: nN,
            internalLogger: eN,
            config: tN,
            pushEvent: ON
          } = NN;
          var VN;
          const uN = null === (VN = tN.userActionsInstrumentation) || void 0 === VN ? void 0 : VN.excludeItem;
          let KN;
          const HN = () => KN;
          return {
            startUserAction: (NN, tN, VN) => {
              if (void 0 === HN()) {
                const eN = new wO({
                  name: NN,
                  transports: nN,
                  attributes: tN,
                  trigger: (null === VN || void 0 === VN ? void 0 : VN.triggerName) || "faroApiCall",
                  importance: (null === VN || void 0 === VN ? void 0 : VN.importance) || JO.Normal,
                  trackUserActionsExcludeItem: uN,
                  pushEvent: ON
                });
                return eN.filter((NN => [3, 2].includes(NN))).first().subscribe((() => {
                  KN = void 0
                })), ZO.notify({
                  type: gO,
                  userAction: eN,
                  initialActivityTimeout: null === VN || void 0 === VN ? void 0 : VN.initialActivityTimeout
                }), KN = eN, KN
              }
              eN.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: HN
          }
        }({
          transports: ON,
          config: eN,
          internalLogger: nN,
          pushEvent: (NN, eN, tN, ON) => {
            VN ? VN(NN, eN, tN, ON) : nN.warn("pushEventImpl is not initialized. Event dropped:", {
              name: NN,
              attributes: eN,
              domain: tN,
              options: ON
            })
          }
        }),
        KN = function(NN, nN, eN, tN, ON) {
          let VN;
          return nN.debug("Initializing traces API"), {
            getOTEL: () => VN,
            getTraceContext: () => {
              const NN = null === VN || void 0 === VN ? void 0 : VN.trace.getSpanContext(VN.context.active());
              return NN ? {
                trace_id: NN.traceId,
                span_id: NN.spanId
              } : void 0
            },
            initOTEL: (NN, eN) => {
              nN.debug("Initializing OpenTelemetry"), VN = {
                trace: NN,
                context: eN
              }
            },
            isOTELInitialized: () => !!VN,
            pushTraces: NN => {
              try {
                if (!Qn(tN).shouldCapture()) return;
                const eN = {
                  type: "trace",
                  payload: NN,
                  meta: kV(tN)
                };
                nN.debug("Pushing trace\n", eN), ON.execute(eN)
              } catch (eN) {
                nN.error("Error pushing trace\n", eN)
              }
            }
          }
        }(0, nN, 0, tN, ON),
        HN = {
          unpatchedConsole: NN,
          internalLogger: nN,
          userActionsApi: uN,
          config: eN,
          metas: tN,
          transports: ON,
          tracesApi: KN
        },
        FN = function(NN) {
          let {
            internalLogger: nN,
            config: eN,
            metas: tN,
            transports: ON,
            tracesApi: VN,
            userActionsApi: uN
          } = NN, KN = null;
          return {
            pushEvent: function(NN, HN, FN) {
              let {
                skipDedupe: fN,
                spanContext: rN,
                timestampOverwriteMs: dN,
                customPayloadTransformer: LN = NN => NN
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Qn(tN).shouldCapture()) return;
                const BN = In(HN),
                  jN = LN({
                    name: NN,
                    domain: null !== FN && void 0 !== FN ? FN : eN.eventDomain,
                    attributes: PN(BN) ? void 0 : BN,
                    timestamp: dN ? jn(dN) : Bn(),
                    trace: rN ? {
                      trace_id: rN.traceId,
                      span_id: rN.spanId
                    } : VN.getTraceContext()
                  }),
                  TN = {
                    name: jN.name,
                    attributes: jN.attributes,
                    domain: jN.domain
                  };
                if (!fN && eN.dedupe && !gN(KN) && Rn(TN, KN)) return void nN.debug("Skipping event push because it is the same as the last one\n", jN);
                const hN = KN,
                  RN = kV(tN);
                if (KN !== hN && !fN && eN.dedupe && Rn(TN, KN)) return;
                KN = TN;
                const XN = {
                  meta: RN,
                  payload: jN,
                  type: "event"
                };
                nN.debug("Pushing event\n", XN), bO(uN.getActiveUserAction(), XN) || ON.execute(XN)
              } catch (BN) {
                nN.error("Error pushing event", BN)
              }
            }
          }
        }(HN);
      return VN = FN.pushEvent, ne(ne(ne(ne(ne(ne(ne({}, KN), qV(HN)), function(NN) {
        let nN, eN, tN, ON, {
          internalLogger: VN,
          metas: uN
        } = NN;
        VN.debug("Initializing meta API");
        const KN = NN => {
            eN && uN.remove(eN), eN = {
              user: NN
            }, uN.add(eN)
          },
          HN = (NN, eN) => {
            var tN;
            const ON = null === eN || void 0 === eN ? void 0 : eN.overrides,
              VN = ON ? {
                overrides: ne(ne({}, null === nN || void 0 === nN || null === (tN = nN.session) || void 0 === tN ? void 0 : tN.overrides), ON)
              } : {};
            nN && uN.remove(nN), nN = {
              session: ne(ne({}, PN(NN) ? void 0 : NN), VN)
            }, uN.add(nN)
          },
          FN = (NN, nN) => {
            Qn(uN).notifySessionUpdate({
              type: "replace",
              session: NN,
              overrides: null === nN || void 0 === nN ? void 0 : nN.overrides
            }), HN(NN, nN)
          },
          fN = () => uN.value.session,
          rN = () => uN.value.page;
        return {
          setUser: KN,
          resetUser: KN,
          setSession: FN,
          resetSession: FN,
          getSession: fN,
          setView: (NN, nN) => {
            var eN;
            if ((null === nN || void 0 === nN ? void 0 : nN.overrides) && (Qn(uN).notifySessionUpdate({
                type: "overrides",
                overrides: nN.overrides
              }), HN(fN(), {
                overrides: nN.overrides
              })), (null === tN || void 0 === tN || null === (eN = tN.view) || void 0 === eN ? void 0 : eN.name) === (null === NN || void 0 === NN ? void 0 : NN.name)) return;
            const ON = tN;
            tN = {
              view: NN
            }, uN.add(tN), ON && uN.remove(ON)
          },
          getView: () => uN.value.view,
          setPage: NN => {
            var nN;
            const eN = JN(NN) ? ne(ne({}, null !== (nN = null === ON || void 0 === ON ? void 0 : ON.page) && void 0 !== nN ? nN : rN()), {}, {
              id: NN
            }) : NN;
            ON && uN.remove(ON), ON = {
              page: eN
            }, uN.add(ON)
          },
          getPage: rN
        }
      }(HN)), function(NN) {
        let {
          internalLogger: nN,
          config: eN,
          metas: tN,
          transports: ON,
          tracesApi: VN,
          userActionsApi: uN
        } = NN;
        var KN;
        nN.debug("Initializing logs API");
        let HN = null;
        const FN = null !== (KN = eN.logArgsSerializer) && void 0 !== KN ? KN : Me;
        return {
          pushLog: function(NN) {
            let {
              context: KN,
              level: fN,
              skipDedupe: rN,
              spanContext: dN,
              timestampOverwriteMs: LN
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Qn(tN).shouldCapture()) return;
              const BN = In(KN),
                jN = {
                  message: FN(NN),
                  level: null !== fN && void 0 !== fN ? fN : "log",
                  context: PN(BN) ? void 0 : BN,
                  timestamp: LN ? jn(LN) : Bn(),
                  trace: dN ? {
                    trace_id: dN.traceId,
                    span_id: dN.spanId
                  } : VN.getTraceContext()
                },
                TN = {
                  message: jN.message,
                  level: jN.level,
                  context: jN.context
                };
              if (!rN && eN.dedupe && !gN(HN) && Rn(TN, HN)) return void nN.debug("Skipping log push because it is the same as the last one\n", jN);
              const hN = HN,
                RN = kV(tN);
              if (HN !== hN && !rN && eN.dedupe && Rn(TN, HN)) return;
              HN = TN;
              const XN = {
                type: "log",
                payload: jN,
                meta: RN
              };
              nN.debug("Pushing log\n", XN), bO(uN.getActiveUserAction(), XN) || ON.execute(XN)
            } catch (BN) {
              nN.error("Error pushing log\n", BN)
            }
          }
        }
      }(HN)), function(NN) {
        let {
          internalLogger: nN,
          config: eN,
          metas: tN,
          transports: ON,
          tracesApi: VN,
          userActionsApi: uN
        } = NN;
        nN.debug("Initializing measurements API");
        let KN = null;
        return {
          pushMeasurement: function(NN) {
            let {
              skipDedupe: HN,
              context: FN,
              spanContext: fN,
              timestampOverwriteMs: rN
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Qn(tN).shouldCapture()) return;
              const dN = In(FN),
                LN = ne(ne({}, NN), {}, {
                  trace: fN ? {
                    trace_id: fN.traceId,
                    span_id: fN.spanId
                  } : VN.getTraceContext(),
                  timestamp: rN ? jn(rN) : Bn(),
                  context: PN(dN) ? void 0 : dN
                }),
                BN = {
                  type: LN.type,
                  values: LN.values,
                  context: LN.context
                };
              if (!HN && eN.dedupe && !gN(KN) && Rn(BN, KN)) return void nN.debug("Skipping measurement push because it is the same as the last one\n", LN);
              const jN = KN,
                TN = kV(tN);
              if (KN !== jN && !HN && eN.dedupe && Rn(BN, KN)) return;
              KN = BN;
              const hN = {
                type: "measurement",
                payload: LN,
                meta: TN
              };
              nN.debug("Pushing measurement\n", hN), bO(uN.getActiveUserAction(), hN) || ON.execute(hN)
            } catch (dN) {
              nN.error("Error pushing measurement\n", dN)
            }
          }
        }
      }(HN)), FN), uN)
    }

    function Nu(NN) {
      const nN = EV(NN),
        eN = zV(nN, NN);
      if (BN() && !NN.isolate) return void eN.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      eN.debug("Initializing");
      const tN = function(NN, nN) {
          let eN, tN = [],
            ON = [],
            VN = [],
            uN = 0,
            KN = 0;
          const HN = () => tN.reduce(((NN, nN) => Object.assign(NN, sN(nN) ? nN() : nN)), {}),
            FN = () => {
              if (ON.length) {
                const NN = HN();
                ON.forEach((nN => nN(NN)))
              }
            };
          return {
            add: function() {
              for (var NN = arguments.length, eN = new Array(NN), ON = 0; ON < NN; ON++) eN[ON] = arguments[ON];
              nN.debug("Adding metas\n", eN), tN.push(...eN), FN()
            },
            remove: function() {
              for (var NN = arguments.length, eN = new Array(NN), ON = 0; ON < NN; ON++) eN[ON] = arguments[ON];
              nN.debug("Removing metas\n", eN), tN = tN.filter((NN => !eN.includes(NN))), FN()
            },
            addListener: NN => {
              nN.debug("Adding metas listener\n", NN), ON.push(NN)
            },
            removeListener: NN => {
              nN.debug("Removing metas listener\n", NN), ON = ON.filter((nN => nN !== NN))
            },
            capture: NN => {
              var nN;
              const tN = void 0 !== eN,
                ON = null !== (nN = eN) && void 0 !== nN ? nN : VN;
              tN || (eN = ON, uN = 0, KN = ON.length);
              try {
                for (; uN < KN;) {
                  const NN = ON[uN++];
                  null === NN || void 0 === NN || NN()
                }
                const nN = SV(HN());
                return null === NN || void 0 === NN || NN(), nN
              } finally {
                tN || (eN = void 0)
              }
            },
            addCaptureListener: NN => {
              VN.push(NN)
            },
            removeCaptureListener: NN => {
              VN = VN.filter((nN => nN !== NN))
            },
            get value() {
              return HN()
            }
          }
        }(0, eN),
        ON = xV(nN, eN, NN, tN),
        VN = AV(nN, eN, NN, tN, ON),
        uN = function(NN, nN, eN, tN, ON, VN) {
          nN.debug("Initializing instrumentations");
          const uN = [];
          return {
            add: function() {
              nN.debug("Adding instrumentations");
              for (var KN = arguments.length, HN = new Array(KN), FN = 0; FN < KN; FN++) HN[FN] = arguments[FN];
              HN.forEach((KN => {
                nN.debug(`Adding "${KN.name}" instrumentation`), uN.some((NN => NN.name === KN.name)) ? nN.warn(`Instrumentation ${KN.name} is already added`) : (KN.unpatchedConsole = NN, KN.internalLogger = nN, KN.config = eN, KN.metas = tN, KN.transports = ON, KN.api = VN, uN.push(KN), KN.initialize())
              }))
            },
            get instrumentations() {
              return [...uN]
            },
            remove: function() {
              nN.debug("Removing instrumentations");
              for (var NN = arguments.length, eN = new Array(NN), tN = 0; tN < NN; tN++) eN[tN] = arguments[tN];
              eN.forEach((NN => {
                var eN, tN;
                nN.debug(`Removing "${NN.name}" instrumentation`);
                const ON = uN.reduce(((nN, eN, tN) => null === nN && eN.name === NN.name ? tN : null), null);
                null !== ON ? (null === (eN = (tN = uN[ON]).destroy) || void 0 === eN || eN.call(tN), uN.splice(ON, 1)) : nN.warn(`Instrumentation "${NN.name}" is not added`)
              }))
            }
          }
        }(nN, eN, NN, tN, ON, VN),
        KN = TN(nN, eN, NN, tN, ON, VN, uN);
      return QV(KN),
        function(NN) {
          NN.transports.add(...NN.config.transports), NN.transports.addBeforeSendHooks(NN.config.beforeSend)
        }(KN),
        function(NN) {
          NN.instrumentations.add(...NN.config.instrumentations)
        }(KN), KN
    }

    function nu(NN) {
      const nN = MV(NN);
      if (nN) return Nu(nN)
    }
  },
  9163: function(NN, nN, eN) {
    var tN;
    ! function(ON, VN) {
      var uN = "function",
        KN = "undefined",
        HN = "object",
        FN = "string",
        fN = "major",
        rN = "model",
        dN = "name",
        LN = "type",
        BN = "vendor",
        jN = "version",
        TN = "architecture",
        hN = "console",
        RN = "mobile",
        XN = "tablet",
        YN = "smarttv",
        gN = "wearable",
        JN = "embedded",
        iN = "Amazon",
        wN = "Apple",
        ZN = "ASUS",
        bN = "BlackBerry",
        GN = "Browser",
        sN = "Chrome",
        cN = "Firefox",
        oN = "Google",
        yN = "Honor",
        CN = "Huawei",
        MN = "LG",
        DN = "Microsoft",
        pN = "Motorola",
        vN = "Nvidia",
        IN = "OnePlus",
        SN = "Opera",
        kN = "OPPO",
        UN = "Samsung",
        QN = "Sharp",
        lN = "Sony",
        xN = "Xiaomi",
        aN = "Zebra",
        PN = "Facebook",
        EN = "Chromium OS",
        mN = "Mac OS",
        WN = " Browser",
        zN = function(NN) {
          for (var nN = {}, eN = 0; eN < NN.length; eN++) nN[NN[eN].toUpperCase()] = NN[eN];
          return nN
        },
        qN = function(NN, nN) {
          return typeof NN === FN && -1 !== AN(nN).indexOf(AN(NN))
        },
        AN = function(NN) {
          return NN.toLowerCase()
        },
        Nn = function(NN, nN) {
          if (typeof NN === FN) return NN = NN.replace(/^\s\s*/, ""), typeof nN === KN ? NN : NN.substring(0, 500)
        },
        nn = function(NN, nN) {
          for (var eN, tN, ON, KN, FN, fN, rN = 0; rN < nN.length && !FN;) {
            var dN = nN[rN],
              LN = nN[rN + 1];
            for (eN = tN = 0; eN < dN.length && !FN && dN[eN];)
              if (FN = dN[eN++].exec(NN))
                for (ON = 0; ON < LN.length; ON++) fN = FN[++tN], typeof(KN = LN[ON]) === HN && KN.length > 0 ? 2 === KN.length ? typeof KN[1] == uN ? this[KN[0]] = KN[1].call(this, fN) : this[KN[0]] = KN[1] : 3 === KN.length ? typeof KN[1] !== uN || KN[1].exec && KN[1].test ? this[KN[0]] = fN ? fN.replace(KN[1], KN[2]) : VN : this[KN[0]] = fN ? KN[1].call(this, fN, KN[2]) : VN : 4 === KN.length && (this[KN[0]] = fN ? KN[3].call(this, fN.replace(KN[1], KN[2])) : VN) : this[KN] = fN || VN;
            rN += 2
          }
        },
        en = function(NN, nN) {
          for (var eN in nN)
            if (typeof nN[eN] === HN && nN[eN].length > 0) {
              for (var tN = 0; tN < nN[eN].length; tN++)
                if (qN(nN[eN][tN], NN)) return "?" === eN ? VN : eN
            } else if (qN(nN[eN], NN)) return "?" === eN ? VN : eN;
          return nN.hasOwnProperty("*") ? nN["*"] : NN
        },
        tn = {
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
        On = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [jN, [dN, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [jN, [dN, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [dN, jN],
            [/opios[\/ ]+([\w\.]+)/i],
            [jN, [dN, SN + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [jN, [dN, SN + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [jN, [dN, SN]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [jN, [dN, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [jN, [dN, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [dN, jN],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [jN, [dN, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [jN, [dN, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [jN, [dN, "UC" + GN]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [jN, [dN, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [jN, [dN, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [jN, [dN, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [jN, [dN, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [jN, [dN, "Smart Lenovo " + GN]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [dN, /(.+)/, "$1 Secure " + GN], jN
            ],
            [/\bfocus\/([\w\.]+)/i],
            [jN, [dN, cN + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [jN, [dN, SN + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [jN, [dN, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [jN, [dN, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [jN, [dN, SN + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [jN, [dN, "MIUI" + WN]],
            [/fxios\/([\w\.-]+)/i],
            [jN, [dN, cN]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [jN, [dN, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [dN, /(.+)/, "$1Browser"], jN
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [dN, /(.+)/, "$1" + WN], jN
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [jN, [dN, UN + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [jN, [dN, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [dN, "Sogou Mobile"], jN
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [dN, jN],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [dN],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [jN, dN],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [dN, PN], jN
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [dN, jN],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [jN, [dN, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [jN, [dN, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [jN, [dN, sN + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [dN, sN + " WebView"], jN
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [jN, [dN, "Android " + GN]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [dN, jN],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [jN, [dN, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [jN, dN],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [dN, [jN, en, {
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
            [dN, jN],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [dN, "Netscape"], jN
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [dN, jN],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [jN, [dN, cN + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [dN, [jN, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [dN, [jN, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [TN, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [TN, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [TN, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [TN, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [TN, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [TN, /ower/, "", AN]
            ],
            [/ sun4\w[;\)]/i],
            [
              [TN, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [TN, AN]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [rN, [BN, UN],
              [LN, XN]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [rN, [BN, UN],
              [LN, RN]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [rN, [BN, wN],
              [LN, RN]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [rN, [BN, wN],
              [LN, XN]
            ],
            [/(macintosh);/i],
            [rN, [BN, wN]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [rN, [BN, QN],
              [LN, RN]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [rN, [BN, yN],
              [LN, XN]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [rN, [BN, yN],
              [LN, RN]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [rN, [BN, CN],
              [LN, XN]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [rN, [BN, CN],
              [LN, RN]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [rN, /_/g, " "],
              [BN, xN],
              [LN, XN]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [rN, /_/g, " "],
              [BN, xN],
              [LN, RN]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [rN, [BN, kN],
              [LN, RN]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [rN, [BN, en, {
                OnePlus: ["304", "403", "203"],
                "*": kN
              }],
              [LN, XN]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [rN, [BN, "Vivo"],
              [LN, RN]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [rN, [BN, "Realme"],
              [LN, RN]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [rN, [BN, pN],
              [LN, RN]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [rN, [BN, pN],
              [LN, XN]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [rN, [BN, MN],
              [LN, XN]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [rN, [BN, MN],
              [LN, RN]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [rN, [BN, "Lenovo"],
              [LN, XN]
            ],
            [/(nokia) (t[12][01])/i],
            [BN, rN, [LN, XN]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [rN, /_/g, " "],
              [LN, RN],
              [BN, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [rN, [BN, oN],
              [LN, XN]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [rN, [BN, oN],
              [LN, RN]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [rN, [BN, lN],
              [LN, RN]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [rN, "Xperia Tablet"],
              [BN, lN],
              [LN, XN]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [rN, [BN, IN],
              [LN, RN]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [rN, [BN, iN],
              [LN, XN]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [rN, /(.+)/g, "Fire Phone $1"],
              [BN, iN],
              [LN, RN]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [rN, BN, [LN, XN]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [rN, [BN, bN],
              [LN, RN]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [rN, [BN, ZN],
              [LN, XN]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [rN, [BN, ZN],
              [LN, RN]
            ],
            [/(nexus 9)/i],
            [rN, [BN, "HTC"],
              [LN, XN]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [BN, [rN, /_/g, " "],
              [LN, RN]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [rN, [BN, "TCL"],
              [LN, XN]
            ],
            [/(itel) ((\w+))/i],
            [
              [BN, AN], rN, [LN, en, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [rN, [BN, "Acer"],
              [LN, XN]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [rN, [BN, "Meizu"],
              [LN, RN]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [rN, [BN, "Ulefone"],
              [LN, RN]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [rN, [BN, "Energizer"],
              [LN, RN]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [rN, [BN, "Cat"],
              [LN, RN]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [rN, [BN, "Smartfren"],
              [LN, RN]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [rN, [BN, "Nothing"],
              [LN, RN]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [rN, [BN, "Archos"],
              [LN, XN]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [rN, [BN, "Archos"],
              [LN, RN]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [BN, rN, [LN, XN]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [BN, rN, [LN, RN]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [BN, rN, [LN, XN]],
            [/(surface duo)/i],
            [rN, [BN, DN],
              [LN, XN]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [rN, [BN, "Fairphone"],
              [LN, RN]
            ],
            [/(u304aa)/i],
            [rN, [BN, "AT&T"],
              [LN, RN]
            ],
            [/\bsie-(\w*)/i],
            [rN, [BN, "Siemens"],
              [LN, RN]
            ],
            [/\b(rct\w+) b/i],
            [rN, [BN, "RCA"],
              [LN, XN]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [rN, [BN, "Dell"],
              [LN, XN]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [rN, [BN, "Verizon"],
              [LN, XN]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [rN, [BN, "Barnes & Noble"],
              [LN, XN]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [rN, [BN, "NuVision"],
              [LN, XN]
            ],
            [/\b(k88) b/i],
            [rN, [BN, "ZTE"],
              [LN, XN]
            ],
            [/\b(nx\d{3}j) b/i],
            [rN, [BN, "ZTE"],
              [LN, RN]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [rN, [BN, "Swiss"],
              [LN, RN]
            ],
            [/\b(zur\d{3}) b/i],
            [rN, [BN, "Swiss"],
              [LN, XN]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [rN, [BN, "Zeki"],
              [LN, XN]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [BN, "Dragon Touch"], rN, [LN, XN]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [rN, [BN, "Insignia"],
              [LN, XN]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [rN, [BN, "NextBook"],
              [LN, XN]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [BN, "Voice"], rN, [LN, RN]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [BN, "LvTel"], rN, [LN, RN]
            ],
            [/\b(ph-1) /i],
            [rN, [BN, "Essential"],
              [LN, RN]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [rN, [BN, "Envizen"],
              [LN, XN]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [rN, [BN, "MachSpeed"],
              [LN, XN]
            ],
            [/\btu_(1491) b/i],
            [rN, [BN, "Rotor"],
              [LN, XN]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [rN, [BN, vN],
              [LN, XN]
            ],
            [/(sprint) (\w+)/i],
            [BN, rN, [LN, RN]],
            [/(kin\.[onetw]{3})/i],
            [
              [rN, /\./g, " "],
              [BN, DN],
              [LN, RN]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [rN, [BN, aN],
              [LN, XN]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [rN, [BN, aN],
              [LN, RN]
            ],
            [/smart-tv.+(samsung)/i],
            [BN, [LN, YN]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [rN, /^/, "SmartTV"],
              [BN, UN],
              [LN, YN]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [BN, MN],
              [LN, YN]
            ],
            [/(apple) ?tv/i],
            [BN, [rN, wN + " TV"],
              [LN, YN]
            ],
            [/crkey/i],
            [
              [rN, sN + "cast"],
              [BN, oN],
              [LN, YN]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [rN, [BN, iN],
              [LN, YN]
            ],
            [/(shield \w+ tv)/i],
            [rN, [BN, vN],
              [LN, YN]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [rN, [BN, QN],
              [LN, YN]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [rN, [BN, lN],
              [LN, YN]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [rN, [BN, xN],
              [LN, YN]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [BN, rN, [LN, YN]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [BN, Nn],
              [rN, Nn],
              [LN, YN]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [rN, [LN, YN]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [LN, YN]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [BN, rN, [LN, hN]],
            [/droid.+; (shield)( bui|\))/i],
            [rN, [BN, vN],
              [LN, hN]
            ],
            [/(playstation \w+)/i],
            [rN, [BN, lN],
              [LN, hN]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [rN, [BN, DN],
              [LN, hN]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [rN, [BN, UN],
              [LN, gN]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [BN, rN, [LN, gN]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [rN, [BN, kN],
              [LN, gN]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [rN, [BN, wN],
              [LN, gN]
            ],
            [/(opwwe\d{3})/i],
            [rN, [BN, IN],
              [LN, gN]
            ],
            [/(moto 360)/i],
            [rN, [BN, pN],
              [LN, gN]
            ],
            [/(smartwatch 3)/i],
            [rN, [BN, lN],
              [LN, gN]
            ],
            [/(g watch r)/i],
            [rN, [BN, MN],
              [LN, gN]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [rN, [BN, aN],
              [LN, gN]
            ],
            [/droid.+; (glass) \d/i],
            [rN, [BN, oN],
              [LN, gN]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [BN, rN, [LN, gN]],
            [/; (quest( \d| pro)?)/i],
            [rN, [BN, PN],
              [LN, gN]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [BN, [LN, JN]],
            [/(aeobc)\b/i],
            [rN, [BN, iN],
              [LN, JN]
            ],
            [/(homepod).+mac os/i],
            [rN, [BN, wN],
              [LN, JN]
            ],
            [/windows iot/i],
            [
              [LN, JN]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [rN, [LN, RN]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [rN, [LN, XN]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [LN, XN]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [LN, RN]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [rN, [BN, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [jN, [dN, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [dN, jN],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [jN, [dN, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [dN, jN],
            [/ladybird\//i],
            [
              [dN, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [jN, dN]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [dN, jN],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [dN, [jN, en, tn]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [jN, en, tn],
              [dN, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [jN, /_/g, "."],
              [dN, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [dN, mN],
              [jN, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [jN, dN],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [dN, /(.+)/, "$1 Touch"], jN
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [dN, jN],
            [/\(bb(10);/i],
            [jN, [dN, bN]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [jN, [dN, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [jN, [dN, cN + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [jN, [dN, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [jN, [dN, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [jN, [dN, sN + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [dN, EN], jN
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [dN, jN],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [dN, "Solaris"], jN
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [dN, jN]
          ]
        },
        Vn = function(NN, nN) {
          if (typeof NN === HN && (nN = NN, NN = VN), !(this instanceof Vn)) return new Vn(NN, nN).getResult();
          var eN = typeof ON !== KN && ON.navigator ? ON.navigator : VN,
            tN = NN || (eN && eN.userAgent ? eN.userAgent : ""),
            hN = eN && eN.userAgentData ? eN.userAgentData : VN,
            YN = nN ? function(NN, nN) {
              var eN = {};
              for (var tN in NN) nN[tN] && nN[tN].length % 2 === 0 ? eN[tN] = nN[tN].concat(NN[tN]) : eN[tN] = NN[tN];
              return eN
            }(On, nN) : On,
            gN = eN && eN.userAgent == tN;
          return this.getBrowser = function() {
            var NN, nN = {};
            return nN[dN] = VN, nN[jN] = VN, nn.call(nN, tN, YN.browser), nN[fN] = typeof(NN = nN[jN]) === FN ? NN.replace(/[^\d\.]/g, "").split(".")[0] : VN, gN && eN && eN.brave && typeof eN.brave.isBrave == uN && (nN[dN] = "Brave"), nN
          }, this.getCPU = function() {
            var NN = {};
            return NN[TN] = VN, nn.call(NN, tN, YN.cpu), NN
          }, this.getDevice = function() {
            var NN = {};
            return NN[BN] = VN, NN[rN] = VN, NN[LN] = VN, nn.call(NN, tN, YN.device), gN && !NN[LN] && hN && hN.mobile && (NN[LN] = RN), gN && "Macintosh" == NN[rN] && eN && typeof eN.standalone !== KN && eN.maxTouchPoints && eN.maxTouchPoints > 2 && (NN[rN] = "iPad", NN[LN] = XN), NN
          }, this.zB = function() {
            var NN = {};
            return NN[dN] = VN, NN[jN] = VN, nn.call(NN, tN, YN.engine), NN
          }, this.getOS = function() {
            var NN = {};
            return NN[dN] = VN, NN[jN] = VN, nn.call(NN, tN, YN.os), gN && !NN[dN] && hN && hN.platform && "Unknown" != hN.platform && (NN[dN] = hN.platform.replace(/chrome os/i, EN).replace(/macos/i, mN)), NN
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.zB(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return tN
          }, this.setUA = function(NN) {
            return tN = typeof NN === FN && NN.length > 500 ? Nn(NN, 500) : NN, this
          }, this.setUA(tN), this
        };
      Vn.VERSION = "1.0.41", Vn.BROWSER = zN([dN, jN, fN]), Vn.CPU = zN([TN]), Vn.DEVICE = zN([rN, BN, LN, hN, RN, YN, XN, gN, JN]), Vn.ENGINE = Vn.OS = zN([dN, jN]), typeof nN !== KN ? (NN.exports && (nN = NN.exports = Vn), nN.UAParser = Vn) : eN.amdO ? (tN = function() {
        return Vn
      }.call(nN, eN, nN, NN)) === VN || (NN.exports = tN) : typeof ON !== KN && (ON.UAParser = Vn);
      var un = typeof ON !== KN && (ON.jQuery || ON.Zepto);
      if (un && !un.ua) {
        var Kn = new Vn;
        un.ua = Kn.getResult(), un.ua.get = function() {
          return Kn.getUA()
        }, un.ua.set = function(NN) {
          Kn.setUA(NN);
          var nN = Kn.getResult();
          for (var eN in nN) un.ua[eN] = nN[eN]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);