export const id = 42;
export const ids = [42];
export const modules = {
  9728: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BaseExtension: () => PU,
      BaseInstrumentation: () => UU,
      BaseTransport: () => ND,
      CSPInstrumentation: () => HD,
      ConsoleInstrumentation: () => YU,
      ConsoleTransport: () => Fu,
      EVENT_CLICK: () => sP,
      EVENT_NAVIGATION: () => aP,
      EVENT_ROUTE_CHANGE: () => MP,
      EVENT_SESSION_EXTEND: () => HP,
      EVENT_SESSION_RESUME: () => dP,
      EVENT_SESSION_START: () => lP,
      EVENT_VIEW_CHANGED: () => AP,
      ErrorsInstrumentation: () => iU,
      FetchTransport: () => au,
      InternalLoggerLevel: () => TP,
      LogLevel: () => sU,
      MAX_SESSION_PERSISTENCE_TIME: () => ow,
      NavigationInstrumentation: () => yD,
      Observable: () => nU,
      PerformanceInstrumentation: () => VF,
      PersistentSessionsManager: () => GP,
      SESSION_EXPIRATION_TIME: () => uw,
      SESSION_INACTIVITY_TIME: () => jw,
      STORAGE_KEY: () => Dw,
      SessionInstrumentation: () => DU,
      TransportItemType: () => bD,
      UserActionInstrumentation: () => dD,
      UserActionState: () => ED,
      VERSION: () => FU,
      ViewInstrumentation: () => xU,
      VolatileSessionsManager: () => vP,
      WebVitalsInstrumentation: () => SF,
      allLogLevels: () => AU,
      browserMeta: () => VD,
      buildStackFrame: () => uU,
      captureMetas: () => xu,
      createInternalLogger: () => qu,
      createPromiseBuffer: () => Qu,
      createSession: () => ID,
      deepEqual: () => nP,
      defaultEventDomain: () => Fw,
      defaultExceptionType: () => qU,
      defaultGlobalObjectKey: () => Mu,
      defaultInternalLoggerLevel: () => VP,
      defaultLogLevel: () => aU,
      faro: () => Ew,
      genShortID: () => WP,
      getCurrentTimestamp: () => EP,
      getDataFromSafariExtensions: () => QU,
      getIgnoreUrls: () => rw,
      getInternalFaroFromGlobalObject: () => ew,
      getStackFramesFromError: () => EU,
      getTransportBody: () => Uu,
      getUrlFromResource: () => Xw,
      getWebInstrumentations: () => RD,
      globalObject: () => Kw,
      initializeFaro: () => Nu,
      internalGlobalObjectKey: () => tw,
      isArray: () => fw,
      isBoolean: () => Hw,
      isDomError: () => vw,
      isDomException: () => Cw,
      isElement: () => Rw,
      isElementDefined: () => yw,
      isEmpty: () => Vw,
      isError: () => xw,
      isErrorDefined: () => kw,
      isErrorEvent: () => Gw,
      isEvent: () => iw,
      isEventDefined: () => Sw,
      isFunction: () => mw,
      isInstanceOf: () => nw,
      isInt: () => dw,
      isInternalFaroOnGlobalObject: () => hw,
      isMap: () => Tw,
      isMapDefined: () => Ow,
      isNull: () => aw,
      isNumber: () => lw,
      isObject: () => Mw,
      isPrimitive: () => Yw,
      isRegExp: () => Bw,
      isString: () => Aw,
      isSymbol: () => qw,
      isSyntheticEvent: () => Jw,
      isThenable: () => zw,
      isToString: () => Ww,
      isTypeof: () => gw,
      isUndefined: () => sw,
      makeCoreConfig: () => Bu,
      noop: () => cP,
      osMeta: () => rD,
      parseStacktrace: () => ZU,
      sdkMeta: () => XD,
      setInternalFaroOnGlobalObject: () => Qw,
      transportItemTypeToBodyKey: () => wu,
      unknownString: () => kU,
      userActionDataAttribute: () => rF,
      userActionTimeoutDataAttribute: () => IF
    });
    const Fw = "browser",
      Dw = "com.grafana.faro.session",
      uw = 144e5,
      jw = 9e5,
      pw = 1e3,
      ow = jw,
      Lw = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: ow
      };
    const Kw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Uw.g ? Uw.g : "undefined" !== typeof self ? self : void 0;
    const tw = "_faroInternal";

    function ew() {
      return Kw[tw]
    }

    function Qw(ww) {
      ww.config.isolate ? ww.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ww.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Kw, tw, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ww
      }))
    }

    function hw() {
      return tw in Kw
    }
    let Ew = {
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

    function Zw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      return Pw.debug("Initializing Faro"), Ew = {
          api: uw,
          config: Uw,
          instrumentations: jw,
          internalLogger: Pw,
          metas: Fw,
          pause: Dw.pause,
          transports: Dw,
          unpatchedConsole: ww,
          unpause: Dw.unpause
        }, Qw(Ew),
        function(ww) {
          if (ww.config.preventGlobalExposure) ww.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ww.internalLogger.debug(`Registering public faro reference in the global scope using "${ww.config.globalObjectKey}" key`), ww.config.globalObjectKey in Kw) return void ww.internalLogger.warn(`Skipping global registration due to key "${ww.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Kw, ww.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ww
            })
          }
        }(Ew), Ew
    }

    function gw(ww, Pw) {
      return typeof ww === Pw
    }

    function Ww(ww, Pw) {
      return Object.prototype.toString.call(ww) === `[object ${Pw}]`
    }

    function nw(ww, Pw) {
      try {
        return ww instanceof Pw
      } catch (Uw) {
        return !1
      }
    }
    const sw = ww => gw(ww, "undefined"),
      aw = ww => gw(ww, "null"),
      Aw = ww => gw(ww, "string"),
      lw = ww => gw(ww, "number") && !isNaN(ww) || gw(ww, "bigint"),
      dw = ww => lw(ww) && Number.isInteger(ww),
      Hw = ww => gw(ww, "boolean"),
      qw = ww => gw(ww, "symbol"),
      Mw = ww => !aw(ww) && gw(ww, "object"),
      mw = ww => gw(ww, "function"),
      fw = ww => Ww(ww, "Array"),
      Bw = ww => Ww(ww, "RegExp"),
      zw = ww => mw(null === ww || void 0 === ww ? void 0 : ww.then),
      Yw = ww => !Mw(ww) && !mw(ww),
      Sw = "undefined" !== typeof Event,
      iw = ww => Sw && nw(ww, Event),
      kw = "undefined" !== typeof Error,
      xw = ww => kw && nw(ww, Error),
      Gw = ww => Ww(ww, "ErrorEvent"),
      vw = ww => Ww(ww, "DOMError"),
      Cw = ww => Ww(ww, "DOMException"),
      yw = "undefined" !== typeof Element,
      Rw = ww => yw && nw(ww, Element),
      Ow = "undefined" !== typeof Map,
      Tw = ww => Ow && nw(ww, Map),
      Jw = ww => Mw(ww) && "nativeEvent" in ww && "preventDefault" in ww && "stopPropagation" in ww;

    function Vw(ww) {
      return null == ww || (fw(ww) || Aw(ww) ? 0 === ww.length : !!Mw(ww) && 0 === Object.keys(ww).length)
    }

    function rw() {
      return Ew.transports.transports.flatMap((ww => ww.getIgnoreUrls()))
    }

    function Iw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return rw().some((Pw => ww && null != ww.match(Pw)))
    }

    function Xw(ww) {
      return Aw(ww) ? ww : ww instanceof URL ? ww.href : !Vw(ww) && mw(null === ww || void 0 === ww ? void 0 : ww.toString) ? ww.toString() : void 0
    }
    const Nw = "sessionStorage",
      bw = "localStorage";

    function wP(ww) {
      try {
        let Pw;
        Pw = window[ww];
        const Uw = "__faro_storage_test__";
        return Pw.setItem(Uw, Uw), Pw.removeItem(Uw), !0
      } catch (Uw) {
        var Pw;
        return null === (Pw = Ew.internalLogger) || void 0 === Pw || Pw.info(`Web storage of type ${ww} is not available. Reason: ${Uw}`), !1
      }
    }

    function PP(ww, Pw) {
      return jP(Pw) ? window[Pw].getItem(ww) : null
    }

    function UP(ww, Pw, Uw) {
      if (jP(Uw)) try {
        window[Uw].setItem(ww, Pw)
      } catch (Fw) {}
    }

    function FP(ww, Pw) {
      jP(Pw) && window[Pw].removeItem(ww)
    }
    const DP = wP(bw),
      uP = wP(Nw);

    function jP(ww) {
      return ww === bw ? DP : ww === Nw && uP
    }

    function pP(ww) {
      return pP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, pP(ww)
    }

    function oP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != pP(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != pP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == pP(Pw) ? Pw : Pw + ""
    }

    function LP(ww, Pw, Uw) {
      return (Pw = oP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function KP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function tP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? KP(Object(Uw), !0).forEach((function(Pw) {
          LP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : KP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }

    function eP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ew;
      var Pw, Uw, Fw;
      const Dw = ww.config.sessionTracking,
        uw = null !== (Pw = null !== (Uw = null === Dw || void 0 === Dw || null === (Fw = Dw.sampler) || void 0 === Fw ? void 0 : Fw.call(Dw, {
          metas: ww.metas.value
        })) && void 0 !== Uw ? Uw : null === Dw || void 0 === Dw ? void 0 : Dw.samplingRate) && void 0 !== Pw ? Pw : 1,
        jw = "number" === typeof uw ? function(ww) {
          return Math.min(1, Math.max(0, ww))
        }(uw) : 0;
      if (!(jw > 0)) return !1;
      if (1 === jw) return !0;
      try {
        const ww = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ww || void 0 === ww ? void 0 : ww.getRandomValues)) {
          const Pw = new Uint32Array(1);
          return ww.getRandomValues(Pw), Pw[0] / Math.pow(2, 32) < jw
        }
      } catch (pw) {}
      return Math.random() < jw
    }

    function QP() {
      return Date.now()
    }

    function hP() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function EP() {
      return (new Date).toISOString()
    }

    function ZP(ww) {
      return new Date(ww).toISOString()
    }
    const gP = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function WP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Pw = new Uint32Array(ww),
        Uw = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Uw || void 0 === Uw ? void 0 : Uw.getRandomValues) Uw.getRandomValues(Pw);
      else
        for (let Dw = 0; Dw < ww; Dw++) Pw[Dw] = Math.floor(4294967296 * Math.random());
      let Fw = "";
      for (let Dw = 0; Dw < ww; Dw++) Fw += gP[Pw[Dw] % 59];
      return Fw
    }

    function nP(ww, Pw) {
      if (ww === Pw) return !0;
      if (gw(ww, "number") && isNaN(ww)) return gw(Pw, "number") && isNaN(Pw);
      const Uw = fw(ww),
        Fw = fw(Pw);
      if (Uw !== Fw) return !1;
      if (Uw && Fw) {
        const Uw = ww.length;
        if (Uw !== Pw.length) return !1;
        for (let Fw = Uw; 0 !== Fw--;)
          if (!nP(ww[Fw], Pw[Fw])) return !1;
        return !0
      }
      const Dw = Mw(ww),
        uw = Mw(Pw);
      if (Dw !== uw) return !1;
      if (ww && Pw && Dw && uw) {
        const Uw = Object.keys(ww),
          Fw = Object.keys(Pw);
        if (Uw.length !== Fw.length) return !1;
        for (let ww of Uw)
          if (!Fw.includes(ww)) return !1;
        for (let Dw of Uw)
          if (!nP(ww[Dw], Pw[Dw])) return !1;
        return !0
      }
      return !1
    }
    const sP = "click",
      aP = "navigation",
      AP = "view_changed",
      lP = "session_start",
      dP = "session_resume",
      HP = "session_extend",
      qP = "service_name_override",
      MP = "route_change";

    function mP() {
      let {
        sessionId: ww,
        started: Pw,
        lastActivity: Uw,
        isSampled: Fw = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ew;
      var uw;
      const jw = QP(),
        pw = null === (uw = Dw.config) || void 0 === uw || null === (uw = uw.sessionTracking) || void 0 === uw ? void 0 : uw.generateSessionId;
      return null == ww && (ww = "function" === typeof pw ? pw() : WP()), {
        sessionId: ww,
        lastActivity: null !== Uw && void 0 !== Uw ? Uw : jw,
        started: null !== Pw && void 0 !== Pw ? Pw : jw,
        isSampled: Fw
      }
    }

    function fP(ww) {
      if (null == ww) return !1;
      const Pw = QP();
      return Pw - ww.started < 144e5 && Pw - ww.lastActivity < jw
    }

    function BP(ww) {
      let {
        fetchUserSession: Pw,
        storeUserSession: Uw,
        adoptSession: Fw,
        updateInterval: Dw = 0
      } = ww, pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ew, ow = 0;
      return function() {
        let {
          forceSessionExtend: ww = !1,
          refreshActivity: Lw = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Kw, tw;
        if (!Pw || !Uw) return;
        const ew = QP();
        if (!ww && ew < ow && ow - ew <= Dw) return;
        const Qw = pw.config.sessionTracking,
          hw = null === Qw || void 0 === Qw ? void 0 : Qw.persistent;
        if (hw && !DP || !hw && !uP) return;
        const Ew = Pw();
        if (ow = Math.min(ew + Dw, (null !== (Kw = null === Ew || void 0 === Ew ? void 0 : Ew.started) && void 0 !== Kw ? Kw : ew) + uw, (null !== (tw = null === Ew || void 0 === Ew ? void 0 : Ew.lastActivity) && void 0 !== tw ? tw : ew) + jw), !1 === ww && fP(Ew)) {
          var Zw;
          Lw && Uw(tP(tP({}, Ew), {}, {
            lastActivity: ew
          }));
          const ww = null === (Zw = pw.metas.value.session) || void 0 === Zw ? void 0 : Zw.id;
          null != Fw && null != Ew.sessionMeta && Ew.sessionId !== ww && Fw(Ew.sessionMeta)
        } else {
          var gw, Ww, nw;
          let ww = YP(mP({
            isSampled: eP(pw)
          }, pw), Ew, pw);
          ow = ew + Dw, Uw(ww), null === (gw = pw.api) || void 0 === gw || gw.setSession(ww.sessionMeta), null === Qw || void 0 === Qw || null === (Ww = Qw.onSessionChange) || void 0 === Ww || Ww.call(Qw, null !== (nw = null === Ew || void 0 === Ew ? void 0 : Ew.sessionMeta) && void 0 !== nw ? nw : null, ww.sessionMeta)
        }
      }
    }

    function zP(ww) {
      let Pw, {
          fetchUserSession: Uw,
          storeUserSession: Fw,
          updateInterval: Dw = 0
        } = ww,
        uw = 0;
      return ww => {
        const jw = QP();
        if (ww === Pw && jw < uw && uw - jw <= Dw) return;
        Pw = ww, uw = jw + Dw;
        const pw = Uw();
        (null === pw || void 0 === pw ? void 0 : pw.sessionId) === ww && fP(pw) && Fw(tP(tP({}, pw), {}, {
          lastActivity: jw
        }))
      }
    }

    function YP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ew;
      var Fw, Dw, uw, jw, pw, ow;
      const Lw = tP(tP({}, ww), {}, {
          sessionMeta: {
            id: ww.sessionId,
            attributes: iP(tP(tP(tP({}, null === (Fw = Uw.config.sessionTracking) || void 0 === Fw || null === (Fw = Fw.session) || void 0 === Fw ? void 0 : Fw.attributes), null !== (Dw = null === (uw = Uw.metas.value.session) || void 0 === uw ? void 0 : uw.attributes) && void 0 !== Dw ? Dw : {}), {}, {
              isSampled: ww.isSampled.toString()
            }))
          }
        }),
        Kw = null !== (jw = null === (pw = Uw.metas.value.session) || void 0 === pw ? void 0 : pw.overrides) && void 0 !== jw ? jw : null === Pw || void 0 === Pw || null === (ow = Pw.sessionMeta) || void 0 === ow ? void 0 : ow.overrides;
      Vw(Kw) || (Lw.sessionMeta.overrides = Kw);
      const tw = null === Pw || void 0 === Pw ? void 0 : Pw.sessionId;
      return null != tw && (Lw.sessionMeta.attributes.previousSession = tw), Lw
    }

    function SP(ww) {
      let {
        fetchUserSession: Pw,
        storeUserSession: Uw
      } = ww, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ew, Dw = !1;
      return function(ww) {
        if (Dw) return;
        const uw = ww.session,
          jw = Pw();
        let pw = null === uw || void 0 === uw ? void 0 : uw.id;
        const ow = null === uw || void 0 === uw ? void 0 : uw.attributes,
          Lw = null === uw || void 0 === uw ? void 0 : uw.overrides,
          Kw = null === jw || void 0 === jw ? void 0 : jw.sessionMeta,
          tw = null === Kw || void 0 === Kw ? void 0 : Kw.overrides,
          ew = !!Lw && !nP(Lw, tw),
          Qw = !!ow && !nP(ow, null === Kw || void 0 === Kw ? void 0 : Kw.attributes);
        if (uw && pw !== (null === jw || void 0 === jw ? void 0 : jw.sessionId) || Qw || ew) {
          var hw, Ew;
          const ww = null != jw && pw === jw.sessionId,
            Pw = YP(ww ? jw : mP({
              sessionId: pw,
              isSampled: eP(Fw)
            }, Fw), jw, Fw),
            uw = null === jw || void 0 === jw || null === (hw = jw.sessionMeta) || void 0 === hw || null === (hw = hw.attributes) || void 0 === hw ? void 0 : hw.previousSession;
          ww && null != uw && uw !== Pw.sessionId && (Pw.sessionMeta.attributes.previousSession = uw), (null === (Ew = Pw.sessionMeta.attributes) || void 0 === Ew ? void 0 : Ew.previousSession) === Pw.sessionId && delete Pw.sessionMeta.attributes.previousSession, Uw(Pw),
            function(ww, Pw) {
              let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Dw, uw, jw;
              if (!Pw) return;
              const pw = Uw.serviceName,
                ow = null !== (Dw = null !== (uw = Fw.serviceName) && void 0 !== uw ? uw : null === (jw = ww.metas.value.app) || void 0 === jw ? void 0 : jw.name) && void 0 !== Dw ? Dw : "";
              pw && pw !== ow && ww.api.pushEvent(qP, {
                serviceName: pw,
                previousServiceName: ow
              })
            }(Fw, ew, Lw, tw), Dw = !0;
          try {
            Fw.api.setSession(Pw.sessionMeta)
          } finally {
            Dw = !1
          }
        }
      }
    }

    function iP(ww) {
      const Pw = {};
      for (const Uw of Object.keys(ww)) {
        const Fw = ww[Uw];
        void 0 !== Fw && (Pw[Uw] = Fw)
      }
      return Pw
    }

    function kP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ww && void 0 !== ww ? ww : {}, function() {
        const ww = new WeakSet;
        return function(Pw, Uw) {
          if (Mw(Uw) && null !== Uw) {
            if (ww.has(Uw)) return null;
            ww.add(Uw)
          }
          return Uw
        }
      }())
    }

    function xP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pw = {};
      for (const [Uw, Fw] of Object.entries(ww)) Pw[Uw] = Mw(Fw) && null !== Fw ? kP(Fw) : String(Fw);
      return Pw
    }
    var GP = class ww {
      constructor() {
        var Pw = this;
        let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ew;
        this.context = Uw, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ww => {
          this.adopting = !0;
          try {
            var Pw;
            null === (Pw = this.context.api) || void 0 === Pw || Pw.setSession(ww)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ww = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Pw.updateUserSession({
            refreshActivity: ww
          })
        }, this.recordActivity = zP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: pw
        }), this.updateUserSession = BP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: pw
        }, Uw), this.init()
      }
      static removeUserSession() {
        FP(Dw, ww.storageTypeLocal)
      }
      static storeUserSession(Pw) {
        UP(Dw, kP(Pw), ww.storageTypeLocal)
      }
      static fetchUserSession() {
        const Pw = PP(Dw, ww.storageTypeLocal);
        return Pw ? JSON.parse(Pw) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ww;
            this.updateSession({
              refreshActivity: !1
            });
            const Pw = null === (ww = this.context.api) || void 0 === ww || null === (ww = ww.getSession()) || void 0 === ww ? void 0 : ww.id;
            Pw && this.recordActivity(Pw)
          }
        })), this.context.metas.addListener(SP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession
        }, this.context))
      }
    };
    GP.storageTypeLocal = bw;
    var vP = class ww {
      constructor() {
        var Pw = this;
        let Uw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ew;
        this.context = Uw, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ww = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Pw.updateUserSession({
            refreshActivity: ww
          })
        }, this.recordActivity = zP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: pw
        }), this.updateUserSession = BP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession,
          updateInterval: pw
        }, Uw), this.init()
      }
      static removeUserSession() {
        FP(Dw, ww.storageTypeSession)
      }
      static storeUserSession(Pw) {
        UP(Dw, kP(Pw), ww.storageTypeSession)
      }
      static fetchUserSession() {
        const Pw = PP(Dw, ww.storageTypeSession);
        return Pw ? JSON.parse(Pw) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ww;
            this.updateSession({
              refreshActivity: !1
            });
            const Pw = null === (ww = this.context.api) || void 0 === ww || null === (ww = ww.getSession()) || void 0 === ww ? void 0 : ww.id;
            Pw && this.recordActivity(Pw)
          }
        })), this.context.metas.addListener(SP({
          fetchUserSession: ww.fetchUserSession,
          storeUserSession: ww.storeUserSession
        }, this.context))
      }
    };
    vP.storageTypeSession = Nw;
    const CP = new WeakMap;

    function yP(ww) {
      let Pw = CP.get(ww);
      if (!Pw) {
        let Uw = [],
          Fw = [];
        Pw = {
          addSessionUpdateListener: ww => {
            Uw.push(ww)
          },
          removeSessionUpdateListener: ww => {
            Uw = Uw.filter((Pw => Pw !== ww))
          },
          notifySessionUpdate: ww => {
            Uw.forEach((Pw => Pw(ww)))
          },
          shouldCapture: () => Fw.every((ww => ww())),
          addCaptureFilter: ww => {
            Fw.push(ww)
          },
          removeCaptureFilter: ww => {
            Fw = Fw.filter((Pw => Pw !== ww))
          }
        }, CP.set(ww, Pw)
      }
      return Pw
    }
    var RP = class {
      constructor(ww, Pw, Uw) {
        this.metas = ww, this.transports = Pw, this.onActivate = Uw, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ww => {
          var Pw, Uw, Fw;
          const Dw = this.pending;
          var uw, jw;
          if ("overrides" === ww.type) return void(this.pending = {
            reset: null !== (uw = null === Dw || void 0 === Dw ? void 0 : Dw.reset) && void 0 !== uw && uw,
            inheritOverrides: null === (jw = null === Dw || void 0 === Dw ? void 0 : Dw.inheritOverrides) || void 0 === jw || jw,
            session: tP(tP({}, null === Dw || void 0 === Dw ? void 0 : Dw.session), {}, {
              overrides: tP(tP({}, null === Dw || void 0 === Dw ? void 0 : Dw.session.overrides), ww.overrides)
            })
          });
          const pw = ww.session,
            ow = Vw(pw) || null != pw && "id" in pw && !pw.id,
            Lw = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.overrides) && void 0 !== Pw ? Pw : null === Dw || void 0 === Dw ? void 0 : Dw.session.overrides;
          this.pending = {
            reset: ow || !(null === pw || void 0 === pw ? void 0 : pw.id) && null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.reset) && void 0 !== Uw && Uw,
            inheritOverrides: !(!ww.overrides && void 0 !== (null === pw || void 0 === pw ? void 0 : pw.overrides)) && (null === (Fw = null === Dw || void 0 === Dw ? void 0 : Dw.inheritOverrides) || void 0 === Fw || Fw),
            session: {
              id: null === pw || void 0 === pw ? void 0 : pw.id,
              attributes: (null === pw || void 0 === pw ? void 0 : pw.attributes) && tP({}, pw.attributes),
              overrides: ww.overrides ? tP(tP({}, null === Dw || void 0 === Dw ? void 0 : Dw.session.overrides), ww.overrides) : Lw && tP({}, Lw)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ww, Pw;
        this.waiting = !0, yP(this.metas).addSessionUpdateListener(this.recordUpdate), yP(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ww = (Pw = this.metas).addCaptureListener) || void 0 === ww || ww.call(Pw, this.activate), this.activate()
      }
      destroy() {
        var ww, Pw;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), yP(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ww = (Pw = this.metas).removeCaptureListener) || void 0 === ww || ww.call(Pw, this.activate), yP(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function OP(ww) {
      return (null === ww || void 0 === ww ? void 0 : ww.persistent) ? GP : vP
    }

    function cP() {}
    let TP = function(ww) {
      return ww[ww.OFF = 0] = "OFF", ww[ww.ERROR = 1] = "ERROR", ww[ww.WARN = 2] = "WARN", ww[ww.INFO = 3] = "INFO", ww[ww.VERBOSE = 4] = "VERBOSE", ww
    }({});
    const JP = {
        debug: cP,
        error: cP,
        info: cP,
        prefix: "Faro",
        warn: cP
      },
      VP = 1;

    function rP(ww) {
      return rP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
        return typeof ww
      } : function(ww) {
        return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
      }, rP(ww)
    }

    function IP(ww) {
      var Pw = function(ww, Pw) {
        if ("object" != rP(ww) || !ww) return ww;
        var Uw = ww[Symbol.toPrimitive];
        if (void 0 !== Uw) {
          var Fw = Uw.call(ww, Pw || "default");
          if ("object" != rP(Fw)) return Fw;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pw ? String : Number)(ww)
      }(ww, "string");
      return "symbol" == rP(Pw) ? Pw : Pw + ""
    }

    function XP(ww, Pw, Uw) {
      return (Pw = IP(Pw)) in ww ? Object.defineProperty(ww, Pw, {
        value: Uw,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ww[Pw] = Uw, ww
    }

    function NP(ww, Pw) {
      var Uw = Object.keys(ww);
      if (Object.getOwnPropertySymbols) {
        var Fw = Object.getOwnPropertySymbols(ww);
        Pw && (Fw = Fw.filter((function(Pw) {
          return Object.getOwnPropertyDescriptor(ww, Pw).enumerable
        }))), Uw.push.apply(Uw, Fw)
      }
      return Uw
    }

    function bP(ww) {
      for (var Pw = 1; Pw < arguments.length; Pw++) {
        var Uw = null != arguments[Pw] ? arguments[Pw] : {};
        Pw % 2 ? NP(Object(Uw), !0).forEach((function(Pw) {
          XP(ww, Pw, Uw[Pw])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : NP(Object(Uw)).forEach((function(Pw) {
          Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
        }))
      }
      return ww
    }
    const wU = bP({}, console);
    var PU = class {
        constructor() {
          this.unpatchedConsole = wU, this.internalLogger = JP, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.internalLogger.debug(`${this.name}\n`, ...Pw)
        }
        logInfo() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.internalLogger.info(`${this.name}\n`, ...Pw)
        }
        logWarn() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.internalLogger.warn(`${this.name}\n`, ...Pw)
        }
        logError() {
          for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
          this.internalLogger.error(`${this.name}\n`, ...Pw)
        }
      },
      UU = class extends PU {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const FU = "2.12.1";
    var DU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = FU, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ww) {
        var Pw;
        const Uw = ww.session;
        if (Uw && Uw.id !== (null === (Pw = this.notifiedSession) || void 0 === Pw ? void 0 : Pw.id)) {
          var Fw;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Uw);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Fw = Uw.attributes) || void 0 === Fw ? void 0 : Fw.previousSession)) return this.api.pushEvent(HP, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Uw);
          this.notifiedSession = Uw, this.api.pushEvent(lP, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ww, Pw, Uw) {
        const Fw = null === Uw || void 0 === Uw ? void 0 : Uw.session;
        let Dw, uw, jw = ww.fetchUserSession();
        if (Pw.persistent && Pw.maxSessionPersistenceTime && jw) {
          const ww = QP();
          jw.lastActivity < ww - Pw.maxSessionPersistenceTime && (GP.removeUserSession(), jw = null)
        }
        const pw = fP(jw);
        if ((null === Uw || void 0 === Uw ? void 0 : Uw.reset) || !pw || (null === Fw || void 0 === Fw ? void 0 : Fw.id) && Fw.id !== (null === jw || void 0 === jw ? void 0 : jw.sessionId)) {
          var ow, Lw, Kw, tw, ew, Qw;
          uw = mP({
            sessionId: (null === Uw || void 0 === Uw ? void 0 : Uw.reset) ? void 0 : null !== (ow = null === Fw || void 0 === Fw ? void 0 : Fw.id) && void 0 !== ow ? ow : null === (Lw = Pw.session) || void 0 === Lw ? void 0 : Lw.id,
            isSampled: eP(this)
          }, this);
          const ww = uw.sessionId,
            hw = Uw && pw ? null === jw || void 0 === jw || null === (Kw = jw.sessionMeta) || void 0 === Kw ? void 0 : Kw.overrides : void 0,
            Ew = hw ? tP(tP({}, null === (tw = Pw.session) || void 0 === tw ? void 0 : tw.overrides), hw) : null === (ew = Pw.session) || void 0 === ew ? void 0 : ew.overrides;
          uw.sessionMeta = tP({
            id: ww,
            attributes: tP({
              isSampled: uw.isSampled.toString()
            }, null === (Qw = Pw.session) || void 0 === Qw ? void 0 : Qw.attributes)
          }, Ew ? {
            overrides: Ew
          } : {}), Dw = lP
        } else {
          var hw, Ew;
          const ww = null === jw || void 0 === jw ? void 0 : jw.sessionId;
          uw = mP({
            sessionId: ww,
            isSampled: jw.isSampled || !1,
            started: null === jw || void 0 === jw ? void 0 : jw.started
          }, this);
          const Uw = null === jw || void 0 === jw ? void 0 : jw.sessionMeta,
            Fw = tP(tP({}, null === (hw = Pw.session) || void 0 === hw ? void 0 : hw.overrides), null === Uw || void 0 === Uw ? void 0 : Uw.overrides);
          uw.sessionMeta = tP(tP({}, Pw.session), {}, {
            id: ww,
            attributes: tP(tP(tP({}, null === (Ew = Pw.session) || void 0 === Ew ? void 0 : Ew.attributes), null === Uw || void 0 === Uw ? void 0 : Uw.attributes), {}, {
              isSampled: uw.isSampled.toString()
            }),
            overrides: Fw
          }), Dw = dP
        }
        var Zw;
        if (Fw && (uw.sessionMeta = tP(tP({}, uw.sessionMeta), {}, {
            attributes: tP(tP(tP({}, null === (Zw = uw.sessionMeta) || void 0 === Zw ? void 0 : Zw.attributes), Fw.attributes), {}, {
              isSampled: uw.isSampled.toString()
            })
          }), Fw.overrides)) {
          const ww = (null === Uw || void 0 === Uw ? void 0 : Uw.inheritOverrides) ? tP(tP({}, uw.sessionMeta.overrides), Fw.overrides) : Fw.overrides;
          Object.keys(ww).length > 0 ? uw.sessionMeta.overrides = ww : delete uw.sessionMeta.overrides
        }
        return {
          initialSession: uw,
          lifecycleType: Dw
        }
      }
      registerBeforeSendHook(ww) {
        var Pw;
        this.beforeSendHook = Pw => {
          var Uw, Fw;
          const Dw = null === (Uw = Pw.meta.session) || void 0 === Uw ? void 0 : Uw.id;
          Dw && !this.transports.isPaused() && ww(Dw);
          const uw = null === (Fw = Pw.meta.session) || void 0 === Fw ? void 0 : Fw.attributes;
          if (uw && "true" === (null === uw || void 0 === uw ? void 0 : uw.isSampled)) {
            var jw;
            let ww = JSON.parse(JSON.stringify(Pw));
            const Uw = null === (jw = ww.meta.session) || void 0 === jw ? void 0 : jw.attributes;
            var pw;
            if (null === Uw || void 0 === Uw || delete Uw.isSampled, 0 === Object.keys(null !== Uw && void 0 !== Uw ? Uw : {}).length) null === (pw = ww.meta.session) || void 0 === pw || delete pw.attributes;
            return ww
          }
          return null
        }, null === (Pw = this.transports) || void 0 === Pw || Pw.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ww;
        this.logDebug("init session instrumentation");
        const Pw = document.prerendering;
        var Uw;
        if ((null === (ww = this.config.sessionTracking) || void 0 === ww ? void 0 : ww.enabled) && (Pw || this.prerenderSession)) return null !== (Uw = this.prerenderSession) && void 0 !== Uw || (this.prerenderSession = new RP(this.metas, this.transports, (ww => {
          this.prerenderSession = void 0, this.initializeSession(ww)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ww) {
        const Pw = this.config.sessionTracking;
        if (null === Pw || void 0 === Pw ? void 0 : Pw.enabled) {
          var Uw, Fw;
          const Dw = OP(Pw),
            uw = new Dw(this);
          this.isAdoptingSession = uw.isAdopting, this.registerBeforeSendHook(uw.recordActivity);
          const {
            initialSession: jw,
            lifecycleType: pw
          } = this.createInitialSession(Dw, Pw, ww);
          Dw.storeUserSession(jw);
          const ow = jw.sessionMeta;
          this.notifiedSession = ow, this.api.setSession(ow), this.captureListener = () => {
            this.transports.isPaused() || uw.updateSession({
              refreshActivity: !1
            })
          }, null === (Uw = (Fw = this.metas).addCaptureListener) || void 0 === Uw || Uw.call(Fw, this.captureListener), pw === lP && this.api.pushEvent(lP, {}, void 0, {
            skipDedupe: !0
          }), pw === dP && this.api.pushEvent(dP, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ww, Pw, Uw;
        (null === (ww = this.prerenderSession) || void 0 === ww || ww.destroy(), this.captureListener) && (null === (Pw = (Uw = this.metas).removeCaptureListener) || void 0 === Pw || Pw.call(Uw, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function uU(ww, Pw, Uw, Fw) {
      const Dw = {
        filename: ww || document.location.href,
        function: Pw || "?"
      };
      return void 0 !== Uw && (Dw.lineno = Uw), void 0 !== Fw && (Dw.colno = Fw), Dw
    }
    const jU = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      pU = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      oU = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      LU = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      KU = "safari-extension",
      tU = "safari-web-extension",
      eU = /Minified React error #\d+;/i;

    function QU(ww, Pw) {
      const Uw = null === ww || void 0 === ww ? void 0 : ww.includes(KU),
        Fw = !Uw && (null === ww || void 0 === ww ? void 0 : ww.includes("safari-web-extension"));
      return Uw || Fw ? [(null === ww || void 0 === ww ? void 0 : ww.includes("@")) ? ww.split("@")[0] : ww, Uw ? `${KU}:${Pw}` : `${tU}:${Pw}`] : [ww, Pw]
    }
    const hU = 1024;

    function EU(ww) {
      let Pw = [];
      ww.stacktrace ? Pw = ww.stacktrace.split("\n").filter(((ww, Pw) => Pw % 2 === 0)) : ww.stack && (Pw = ww.stack.split("\n"));
      const Uw = Pw.reduce(((Pw, Uw, Fw) => {
        if (Uw.length > hU) return Pw;
        let Dw, uw, jw, pw, ow;
        if (Dw = jU.exec(Uw)) {
          if (uw = Dw[1], jw = Dw[2], pw = Dw[3], ow = Dw[4], null === jw || void 0 === jw ? void 0 : jw.startsWith("eval")) {
            const ww = pU.exec(jw);
            ww && (jw = ww[1], pw = ww[2], ow = ww[3])
          }
          jw = (null === jw || void 0 === jw ? void 0 : jw.startsWith("address at ")) ? jw.substring(11) : jw, [uw, jw] = QU(uw, jw)
        } else if (Dw = oU.exec(Uw)) {
          if (uw = Dw[1], jw = Dw[3], pw = Dw[4], ow = Dw[5], jw && jw.includes(" > eval")) {
            const ww = LU.exec(jw);
            ww && (uw = uw || "eval", jw = ww[1], pw = ww[2])
          } else 0 === Fw && !ow && lw(ww.columnNumber) && (ow = String(ww.columnNumber + 1));
          [uw, jw] = QU(uw, jw)
        }
        return (jw || uw) && Pw.push(uU(jw, uw, pw ? Number(pw) : void 0, ow ? Number(ow) : void 0)), Pw
      }), []);
      return eU.test(ww.message) ? Uw.slice(1) : Uw
    }

    function ZU(ww) {
      return {
        frames: EU(ww)
      }
    }
    const gU = "http-request-start",
      WU = "http-request-end";
    var nU = class ww {
      constructor() {
        this.subscribers = []
      }
      subscribe(ww) {
        return this.subscribers.push(ww), {
          unsubscribe: () => this.unsubscribe(ww)
        }
      }
      unsubscribe(ww) {
        this.subscribers = this.subscribers.filter((Pw => Pw !== ww))
      }
      notify(ww) {
        this.subscribers.forEach((Pw => Pw(ww)))
      }
      first() {
        const Pw = new ww,
          Uw = ww => {
            Pw.notify(ww), Fw.unsubscribe()
          },
          Fw = this.subscribe(Uw),
          Dw = Pw.unsubscribe.bind(Pw);
        return this.withUnsubscribeOverride(Pw, Dw, Uw)
      }
      takeWhile(Pw) {
        const Uw = new ww,
          Fw = ww => {
            Pw(ww) ? Uw.notify(ww) : Uw.unsubscribe(Fw)
          };
        this.subscribe(Fw);
        const Dw = Uw.unsubscribe.bind(Uw);
        return this.withUnsubscribeOverride(Uw, Dw, Fw)
      }
      filter(Pw) {
        const Uw = new ww,
          Fw = ww => {
            Pw(ww) && Uw.notify(ww)
          };
        this.subscribe(Fw);
        const Dw = Uw.unsubscribe.bind(Uw);
        return this.withUnsubscribeOverride(Uw, Dw, Fw)
      }
      merge() {
        const Pw = new ww,
          Uw = [];
        for (var Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
        Dw.forEach((ww => {
          const Fw = ww.subscribe((ww => {
            Pw.notify(ww)
          }));
          Uw.push(Fw)
        }));
        const jw = Pw.unsubscribeAll.bind(Pw);
        return Pw.unsubscribe = () => {
          Uw.forEach((ww => ww.unsubscribe())), jw()
        }, Pw
      }
      withUnsubscribeOverride(ww, Pw, Uw) {
        return ww.unsubscribe = ww => {
          Pw(ww), this.unsubscribe(Uw)
        }, ww
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let sU = function(ww) {
      return ww.TRACE = "trace", ww.DEBUG = "debug", ww.INFO = "info", ww.LOG = "log", ww.WARN = "warn", ww.ERROR = "error", ww
    }({});
    const aU = "log",
      AU = ["trace", "debug", "info", "log", "warn", "error"];
    let lU, dU = !1;
    const HU = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      qU = "Error",
      MU = ww => ww.map((ww => Mw(ww) ? kP(ww) : String(ww))).join(" ");

    function mU(ww) {
      let Pw, Uw, Fw, Dw, uw = [];
      if (Gw(ww) && ww.error) Pw = ww.error.message, Uw = ww.error.name, uw = EU(ww.error);
      else if ((Fw = vw(ww)) || Cw(ww)) {
        const {
          name: Dw,
          message: uw
        } = ww;
        Uw = null !== Dw && void 0 !== Dw ? Dw : Fw ? "DOMError" : "DOMException", Pw = uw ? `${Uw}: ${uw}` : Uw
      } else xw(ww) ? (Uw = ww.name, Pw = ww.message, uw = EU(ww)) : (Mw(ww) || (Dw = iw(ww))) && (Uw = Dw ? ww.constructor.name : void 0, Pw = `Non-Error exception captured with keys: ${Object.keys(ww)}`);
      return [Pw, Uw, uw]
    }

    function fU(ww) {
      const [Pw, Uw, Fw, Dw, uw] = ww;
      let jw, pw, ow = [];
      const Lw = Aw(Pw),
        Kw = uU(Uw, "?", Fw, Dw);
      return uw || !Lw ? ([jw, pw, ow] = mU(null !== uw && void 0 !== uw ? uw : Pw), 0 === ow.length && (ow = [Kw])) : Lw && ([jw, pw] = function(ww) {
        var Pw, Uw;
        const Fw = ww.match(HU),
          Dw = null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw[1]) && void 0 !== Pw ? Pw : qU;
        return [null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw[2]) && void 0 !== Uw ? Uw : ww, Dw]
      }(Pw), ow = [Kw]), {
        value: jw,
        type: pw,
        stackFrames: ow
      }
    }

    function BU(ww, Pw) {
      return xw(ww[0]) ? fU(ww) : {
        value: Pw(ww)
      }
    }
    const zU = ww => ww.map((ww => {
      try {
        return String(ww)
      } catch (Pw) {
        return ""
      }
    })).join(" ");
    var YU = class ww extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = FU, this.errorSerializer = zU
      }
      initialize() {
        var Pw, Uw;
        const Fw = this.config.consoleInstrumentation,
          Dw = (null === Fw || void 0 === Fw ? void 0 : Fw.serializeErrors) || !!(null === Fw || void 0 === Fw ? void 0 : Fw.errorSerializer);
        this.errorSerializer = Dw ? null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.errorSerializer) && void 0 !== Pw ? Pw : MU : zU;
        const uw = null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.disabledLevels) && void 0 !== Uw ? Uw : ww.defaultDisabledLevels,
          jw = function(ww) {
            if (lU || (lU = new nU), !dU) {
              const Pw = null !== ww && void 0 !== ww ? ww : wU;
              AU.forEach((ww => {
                console[ww] = function() {
                  for (var Uw, Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
                  lU.notify({
                    type: "console",
                    level: ww,
                    args: Dw
                  }), null === (Uw = Pw[ww]) || void 0 === Uw || Uw.apply(console, Dw)
                }
              })), dU = !0
            }
            return lU
          }(this.unpatchedConsole);
        this.subscription = jw.subscribe((Pw => {
          let {
            level: Uw,
            args: Dw
          } = Pw;
          if (!uw.includes(Uw)) try {
            if (Uw !== sU.ERROR || (null === Fw || void 0 === Fw ? void 0 : Fw.consoleErrorAsLog))
              if (Uw === sU.ERROR && (null === Fw || void 0 === Fw ? void 0 : Fw.consoleErrorAsLog)) {
                const {
                  value: Pw,
                  type: Fw,
                  stackFrames: uw
                } = BU(Dw, this.errorSerializer);
                this.api.pushLog(Pw ? [ww.consoleErrorPrefix + Pw] : Dw, {
                  level: Uw,
                  context: {
                    value: null !== Pw && void 0 !== Pw ? Pw : "",
                    type: null !== Fw && void 0 !== Fw ? Fw : "",
                    stackFrames: (null === uw || void 0 === uw ? void 0 : uw.length) ? MU(uw) : ""
                  }
                })
              } else this.api.pushLog(Dw, {
                level: Uw
              });
            else {
              const {
                value: Pw,
                type: Uw,
                stackFrames: Fw
              } = BU(Dw, this.errorSerializer);
              if (Pw && !Uw && !Fw) return void this.api.pushError(new Error(ww.consoleErrorPrefix + Pw));
              this.api.pushError(new Error(ww.consoleErrorPrefix + Pw), {
                type: Uw,
                stackFrames: Fw
              })
            }
          } catch (jw) {
            this.logError(jw)
          }
        }))
      }
      destroy() {
        var ww;
        null === (ww = this.subscription) || void 0 === ww || ww.unsubscribe(), this.subscription = void 0
      }
    };
    YU.defaultDisabledLevels = [sU.DEBUG, sU.TRACE, sU.LOG], YU.consoleErrorPrefix = "console.error: ";
    const SU = [];
    var iU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = FU
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ww) {
            const Pw = window.onerror;
            window.onerror = function() {
              for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
              try {
                const {
                  value: Pw,
                  type: Uw,
                  stackFrames: Dw
                } = fU(Fw), uw = Fw[4];
                if (Pw) {
                  const Fw = {
                    type: Uw,
                    stackFrames: Dw
                  };
                  null != uw && (Fw.originalError = uw), ww.pushError(new Error(Pw), Fw)
                }
              } finally {
                null === Pw || void 0 === Pw || Pw.apply(window, Fw)
              }
            }
          }(this.api),
          function(ww) {
            const Pw = Pw => {
              var Uw;
              let Fw, Dw, uw = Pw;
              if (uw.reason) uw = Pw.reason;
              else if (null === (Uw = Pw.detail) || void 0 === Uw ? void 0 : Uw.reason) {
                var jw;
                uw = null === (jw = Pw.detail) || void 0 === jw ? void 0 : jw.reason
              }
              let pw = [];
              Yw(uw) ? (Fw = `Non-Error promise rejection captured with value: ${String(uw)}`, Dw = "UnhandledRejection") : [Fw, Dw, pw] = mU(uw), Fw && ww.pushError(new Error(Fw), {
                type: Dw,
                stackFrames: pw
              })
            };
            window.addEventListener("unhandledrejection", Pw), SU.push(Pw)
          }(this.api)
      }
    };
    const kU = "unknown";
    var xU = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = FU, this.waitingForActivation = !1, this.sendViewChangedEvent = ww => {
          var Pw;
          if (this.waitingForActivation || document.prerendering) return;
          const Uw = ww.view;
          if (Uw && Uw.name !== (null === (Pw = this.notifiedView) || void 0 === Pw ? void 0 : Pw.name)) {
            var Fw, Dw, uw;
            const ww = null !== (Fw = null === (Dw = this.notifiedView) || void 0 === Dw ? void 0 : Dw.name) && void 0 !== Fw ? Fw : kU;
            this.notifiedView = Uw, this.api.pushEvent(AP, {
              fromView: ww,
              toView: null !== (uw = Uw.name) && void 0 !== uw ? uw : kU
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
    class GU {
      t;
      o = 0;
      i = [];
      l(ww) {
        if (ww.hadRecentInput) return;
        const Pw = this.i[0],
          Uw = this.i.at(-1);
        this.o && Pw && Uw && ww.startTime - Uw.startTime < 1e3 && ww.startTime - Pw.startTime < 5e3 ? (this.o += ww.value, this.i.push(ww)) : (this.o = ww.value, this.i = [ww]), this.t?.(ww)
      }
    }
    const vU = () => {
        const ww = performance.getEntriesByType("navigation")[0];
        if (ww && ww.responseStart > 0 && ww.responseStart < performance.now()) return ww
      },
      CU = ww => {
        if ("loading" === document.readyState) return "loading";
        const Pw = vU();
        if (Pw) {
          if (ww < Pw.domInteractive) return "loading";
          if (0 === Pw.domContentLoadedEventStart || ww < Pw.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Pw.domComplete || ww < Pw.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      yU = ww => {
        const Pw = ww.nodeName;
        return 1 === ww.nodeType ? Pw.toLowerCase() : Pw.toUpperCase().replace(/^#/, "")
      },
      RU = ww => {
        let Pw = "";
        try {
          for (; 9 !== ww?.nodeType;) {
            const Uw = ww,
              Fw = Uw.id ? "#" + Uw.id : [yU(Uw), ...Array.from(Uw.classList ?? []).sort()].join(".");
            if (Pw.length + Fw.length > 99) return Pw || Fw;
            if (Pw = Pw ? Fw + ">" + Pw : Fw, Uw.id) break;
            ww = Uw.parentNode
          }
        } catch {}
        return Pw
      },
      OU = new WeakMap;

    function cU(ww, Pw) {
      let Uw = OU.get(Pw);
      return Uw || (Uw = new WeakMap, OU.set(Pw, Uw)), Uw.get(ww) || Uw.set(ww, new Pw), Uw.get(ww)
    }
    let TU = -1;
    const JU = () => TU,
      VU = ww => {
        addEventListener("pageshow", (Pw => {
          Pw.persisted && (TU = Pw.timeStamp, ww(Pw))
        }), !0)
      },
      rU = (ww, Pw, Uw, Fw) => {
        let Dw, uw;
        return jw => {
          Pw.value >= 0 && (jw || Fw) && (uw = Pw.value - (Dw ?? 0), (uw || void 0 === Dw) && (Dw = Pw.value, Pw.delta = uw, Pw.rating = ((ww, Pw) => ww > Pw[1] ? "poor" : ww > Pw[0] ? "needs-improvement" : "good")(Pw.value, Uw), ww(Pw)))
        }
      },
      IU = ww => {
        requestAnimationFrame((() => requestAnimationFrame((() => ww()))))
      },
      XU = () => vU()?.activationStart ?? 0;
    let NU = -1;
    const bU = new Set,
      wF = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      PF = ww => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ww.type)
            for (const ww of bU) ww();
          isFinite(NU) || (NU = "visibilitychange" === ww.type ? ww.timeStamp : 0, removeEventListener("prerenderingchange", PF, !0))
        }
      },
      UF = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (NU = 1 / 0), NU < 0) {
          const ww = XU(),
            Pw = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Pw => "hidden" === Pw.name && Pw.startTime >= ww))?.startTime;
          NU = Pw ?? wF(), addEventListener("visibilitychange", PF, !0), addEventListener("prerenderingchange", PF, !0), VU((() => {
            setTimeout((() => {
              NU = wF()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return NU
          },
          onHidden(ww) {
            bU.add(ww)
          }
        }
      },
      FF = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Uw = arguments.length > 2 ? arguments[2] : void 0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Dw = arguments.length > 4 ? arguments[4] : void 0,
          uw = arguments.length > 5 ? arguments[5] : void 0,
          jw = arguments.length > 6 ? arguments[6] : void 0;
        const pw = vU(),
          ow = pw?.navigationId || 0;
        let Lw = "navigate";
        return Uw ? Lw = Uw : JU() >= 0 ? Lw = "back-forward-cache" : pw && (document.prerendering || XU() > 0 ? Lw = "prerender" : document.wasDiscarded ? Lw = "restore" : pw.type && (Lw = pw.type.replace(/_/g, "-"))), {
          name: ww,
          value: Pw,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Lw,
          navigationId: Fw || ow,
          navigationInteractionId: Dw,
          navigationURL: uw || pw?.name,
          navigationStartTime: jw || 0
        }
      },
      DF = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Fw = ww.filter((ww => PerformanceObserver.supportedEntryTypes.includes(ww)));
          if (Fw.length > 0) {
            const ww = new PerformanceObserver((ww => {
              queueMicrotask((() => {
                const Uw = ww.getEntries();
                Fw.length > 1 && Uw.sort(((ww, Pw) => ww.startTime + ww.duration - (Pw.startTime + Pw.duration))), Pw(Uw)
              }))
            }));
            for (const Pw of Fw) ww.observe({
              type: Pw,
              buffered: !0,
              ...Uw
            });
            return ww
          }
        } catch {}
      },
      uF = ww => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ww && ww.reportSoftNavs,
      jF = (ww, Pw) => {
        if (ww.set(Pw.navigationId, Pw), ww.size > 2) {
          const Pw = ww.keys().next().value;
          void 0 !== Pw && ww.delete(Pw)
        }
      },
      pF = ww => {
        let Pw = !1;
        return () => {
          Pw || (ww(), Pw = !0)
        }
      };
    class oF {
      u
    }
    const LF = ww => {
        document.prerendering ? addEventListener("prerenderingchange", ww, !0) : ww()
      },
      KF = [1800, 3e3],
      tF = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = uF(Pw);
        LF((() => {
          const Fw = cU(Pw, oF),
            Dw = UF();
          let uw, jw = FF("FCP");
          const pw = DF(["paint"], (ww => {
            for (const Pw of ww) "first-contentful-paint" === Pw.name && (pw.disconnect(), Pw.startTime < Dw.firstHiddenTime && (jw.value = Math.max(Pw.startTime - XU(), 0), jw.entries.push(Pw), jw.navigationId = Pw.navigationId || jw.navigationId, uw(!0)))
          }));
          pw && (uw = rU(ww, jw, KF, Pw.reportAllChanges), VU((Uw => {
            jw = FF("FCP", -1, "back-forward-cache", jw.navigationId, jw.navigationInteractionId, jw.navigationURL, JU()), uw = rU(ww, jw, KF, Pw.reportAllChanges), IU((() => {
              jw.value = performance.now() - Uw.timeStamp, uw(!0)
            }))
          }))), Uw && DF(["soft-navigation"], (Uw => {
            Uw.forEach((Uw => {
              Fw.u && Uw.navigationId && jF(Fw.u, Uw);
              const Dw = Math.max((Uw.presentationTime || Uw.paintTime || 0) - Uw.startTime, 0);
              jw = FF("FCP", Dw, "soft-navigation", Uw.navigationId, Uw.interactionId, Uw.name, Uw.startTime), uw = rU(ww, jw, KF, Pw.reportAllChanges), uw(!0)
            }))
          }), Pw)
        }))
      },
      eF = [.1, .25],
      QF = ww => ww.find((ww => 1 === ww.node?.nodeType)) || ww[0];
    let hF = 0,
      EF = 1 / 0,
      ZF = 0;
    const gF = ww => {
      for (const Pw of ww) Pw.interactionId && (EF = Math.min(EF, Pw.interactionId), ZF = Math.max(ZF, Pw.interactionId), hF = ZF ? (ZF - EF) / 7 + 1 : 0)
    };
    let WF;
    const nF = () => WF ? hF : performance.interactionCount ?? 0;
    class sF {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return nF() - this.h
      }
      D() {
        this.h = nF(), this.v.length = 0, this.p.clear()
      }
      S(ww) {
        const Pw = this.T(),
          Uw = Math.min(this.v.length - 1, Math.floor(Pw / 50));
        return !Pw || -1 !== Uw || "soft-navigation" !== ww && "back-forward-cache" !== ww ? this.v[Uw] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ww) {
        if (this.m?.(ww), !ww.interactionId) return;
        const Pw = this.v.at(-1);
        let Uw = this.p.get(ww.interactionId);
        if (Uw || this.v.length < 10 || ww.duration > Pw.k) {
          if (Uw ? ww.duration > Uw.k ? (Uw.entries = [ww], Uw.k = ww.duration) : ww.duration === Uw.k && ww.startTime === Uw.entries[0].startTime && Uw.entries.push(ww) : (Uw = {
              id: ww.interactionId,
              entries: [ww],
              k: ww.duration
            }, this.p.set(Uw.id, Uw), this.v.push(Uw)), this.v.sort(((ww, Pw) => Pw.k - ww.k)), this.v.length > 10) {
            const ww = this.v.splice(10);
            for (const Pw of ww) this.p.delete(Pw.id)
          }
          this.M?.(Uw)
        }
      }
    }
    const aF = ww => {
        const Pw = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Uw = globalThis.requestIdleCallback || setTimeout,
          Fw = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ww();
        else {
          const Dw = pF(ww);
          let uw = -1;
          const jw = () => {
            Fw(uw), Dw()
          };
          addEventListener("visibilitychange", jw, {
            once: !0,
            capture: !0
          }), uw = Uw((() => {
            removeEventListener("visibilitychange", jw, {
              capture: !0
            }), Dw()
          }), {
            timeout: Pw
          })
        }
      },
      AF = [200, 500],
      lF = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = cU(Pw = Object.assign({}, Pw), sF);
        let Fw = [],
          Dw = [],
          uw = 0;
        const jw = new WeakMap,
          pw = new WeakMap;
        let ow = !1;
        const Lw = () => {
            ow || (ow = !0, aF(Kw))
          },
          Kw = () => {
            const ww = new Set(Uw.v.map((ww => jw.get(ww.entries[0])))),
              Pw = Dw.length - 10;
            Dw = Dw.filter(((Uw, Fw) => Fw >= Pw || ww.has(Uw)));
            const pw = new Set;
            for (const Uw of Dw) {
              const ww = tw(Uw.startTime, Uw.processingEnd);
              for (const Pw of ww) pw.add(Pw)
            }
            const Lw = Fw.length - 10;
            Fw = Fw.filter(((ww, Pw) => pw.has(ww) || Pw >= Lw && ww.startTime > uw)), ow = !1
          };
        Uw.m = ww => {
          const Uw = ww.startTime + ww.duration;
          let Fw;
          uw = Math.max(uw, ww.processingEnd);
          for (let uw = Dw.length - 1; uw >= 0; uw--) {
            const jw = Dw[uw];
            if (Math.abs(Uw - jw.renderTime) <= 8) {
              Fw = jw, Fw.startTime = Math.min(ww.startTime, Fw.startTime), Fw.processingStart = Math.min(ww.processingStart, Fw.processingStart), Fw.processingEnd = Math.max(ww.processingEnd, Fw.processingEnd), Pw.includeProcessedEventEntries && Fw.entries.push(ww);
              break
            }
          }
          Fw || (Fw = {
            startTime: ww.startTime,
            processingStart: ww.processingStart,
            processingEnd: ww.processingEnd,
            renderTime: Uw,
            entries: Pw.includeProcessedEventEntries ? [ww] : []
          }, Dw.push(Fw)), ww.interactionId && jw.set(ww, Fw), Lw()
        }, Uw.M = ww => {
          if (!pw.get(ww)) {
            const Uw = ww.entries.find((ww => ww.target))?.target;
            if (Uw) {
              const Fw = Pw.generateTarget?.(Uw) ?? RU(Uw);
              pw.set(ww, Fw)
            } else {
              const Pw = ww.entries.find((ww => ww.targetSelector))?.targetSelector;
              Pw && pw.set(ww, Pw)
            }
          }
        };
        const tw = (ww, Pw) => {
          const Uw = [];
          for (const Dw of Fw)
            if (!(Dw.startTime + Dw.duration < ww)) {
              if (Dw.startTime > Pw) break;
              Uw.push(Dw)
            } return Uw
        };
        DF(["long-animation-frame"], (ww => {
            Fw = Fw.concat(ww), Lw()
          }), Pw),
          function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Uw = UF();
            LF((() => {
              "interactionCount" in performance || WF || (WF = DF(["event"], gF, {
                durationThreshold: 0
              }));
              let Fw, Dw = FF("INP");
              const uw = cU(Pw, sF),
                jw = (Uw, jw, pw, ow, Lw) => {
                  uw.D(), Dw = FF("INP", -1, Uw, jw, pw, ow, Lw), Fw = rU(ww, Dw, AF, Pw.reportAllChanges)
                },
                pw = () => {
                  const ww = uw.S(Dw.navigationType);
                  ww && ww.k !== Dw.value && (Dw.value = ww.k, Dw.entries = ww.entries, Fw())
                },
                ow = ww => {
                  pw(), Fw(!0), jw("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime)
                },
                Lw = function(ww) {
                  let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  aF((() => {
                    for (const Pw of ww) "soft-navigation" !== Pw.entryType ? uw.l(Pw) : ow(Pw);
                    pw(), Pw && Fw(!0)
                  }))
                },
                Kw = ["event", "first-input"];
              uF(Pw) && Kw.push("soft-navigation");
              const tw = DF(Kw, Lw, {
                ...Pw,
                durationThreshold: Pw.durationThreshold ?? 40
              });
              Fw = rU(ww, Dw, AF, Pw.reportAllChanges), tw && (Uw.onHidden((() => {
                Lw(tw.takeRecords(), !0)
              })), VU((() => {
                jw("back-forward-cache", Dw.navigationId, Dw.navigationInteractionId, Dw.navigationURL, JU())
              })))
            }))
          }((Pw => {
            ww((ww => {
              if (0 === ww.entries.length) {
                const Pw = ww.navigationStartTime || 0,
                  Uw = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ww.value,
                    loadState: CU(Pw)
                  };
                return Object.assign(ww, {
                  attribution: Uw
                })
              }
              const Pw = ww.entries[0],
                Fw = jw.get(Pw),
                Dw = Math.max(Fw.processingStart, Pw.startTime),
                uw = Math.max(Pw.startTime + Pw.duration, Dw),
                ow = Math.min(Fw.processingEnd, uw),
                Lw = Fw.entries.sort(((ww, Pw) => ww.processingStart - Pw.processingStart)),
                Kw = tw(Pw.startTime, ow),
                ew = Uw.p.get(Pw.interactionId),
                Qw = {
                  interactionTarget: pw.get(ew),
                  interactionType: Pw.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Pw.startTime,
                  nextPaintTime: uw,
                  processedEventEntries: Lw,
                  longAnimationFrameEntries: Kw,
                  inputDelay: Dw - Pw.startTime,
                  processingDuration: ow - Dw,
                  presentationDelay: uw - ow,
                  loadState: CU(Pw.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ww => {
                const Pw = ww.interactionTime,
                  Uw = ww.nextPaintTime;
                if (!ww.longAnimationFrameEntries?.length || !Pw || !Uw) return;
                const Fw = ww.inputDelay,
                  Dw = ww.processingDuration;
                let uw, jw, pw = 0,
                  ow = 0,
                  Lw = 0,
                  Kw = 0;
                for (const Qw of ww.longAnimationFrameEntries) {
                  ow = ow + Qw.startTime + Qw.duration - Qw.styleAndLayoutStart;
                  for (const ww of Qw.scripts) {
                    const Uw = ww.startTime + ww.duration;
                    if (Uw < Pw) continue;
                    const Lw = Uw - Math.max(Pw, ww.startTime),
                      tw = ww.duration ? Lw / ww.duration * ww.forcedStyleAndLayoutDuration : 0;
                    pw += Lw - tw, ow += tw, Lw > Kw && (jw = ww.startTime < Pw + Fw ? "input-delay" : ww.startTime >= Pw + Fw + Dw ? "presentation-delay" : "processing-duration", uw = ww, Kw = Lw)
                  }
                }
                const tw = ww.longAnimationFrameEntries.at(-1),
                  ew = tw ? tw.startTime + tw.duration : 0;
                ew >= Pw + Fw + Dw && (Lw = Uw - ew), uw && jw && (ww.longestScript = {
                  entry: uw,
                  subpart: jw,
                  intersectingDuration: Kw
                }), ww.totalScriptDuration = pw, ww.totalStyleAndLayoutDuration = ow, ww.totalPaintDuration = Lw, ww.totalUnattributedDuration = Uw - Pw - pw - ow - Lw
              })(Qw), Object.assign(ww, {
                attribution: Qw
              })
            })(Pw))
          }), Pw)
      };
    class dF {
      m;
      u;
      l(ww) {
        this.m?.(ww)
      }
    }
    const HF = [2500, 4e3];
    let qF = 50;
    const MF = [];
    DF(["resource"], (ww => {
      for (const Pw of ww) MF.push(Pw), MF.length > qF && MF.shift()
    }));
    const mF = [800, 1800],
      fF = ww => {
        document.prerendering ? LF((() => fF(ww))) : "complete" !== document.readyState ? addEventListener("load", (() => fF(ww)), !0) : setTimeout(ww)
      },
      BF = "load_state",
      zF = "time_to_first_byte";
    var YF = class {
        constructor(ww, Pw) {
          this.corePushMeasurement = ww, this.webVitalConfig = Pw
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ww;
          ! function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Uw = cU(Pw = Object.assign({}, Pw), GU),
              Fw = new WeakMap;
            Uw.t = ww => {
                if (ww?.sources?.length) {
                  const Uw = QF(ww.sources),
                    Dw = Uw?.node;
                  if (Dw) {
                    const ww = Pw.generateTarget?.(Dw) ?? RU(Dw);
                    Fw.set(Uw, ww)
                  }
                }
              },
              function(ww) {
                let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Uw = UF();
                tF(pF((() => {
                  let Fw, Dw = FF("CLS", 0);
                  const uw = cU(Pw, GU),
                    jw = (Uw, jw, pw, ow, Lw) => {
                      Dw = FF("CLS", 0, Uw, jw, pw, ow, Lw), uw.o = 0, Fw = rU(ww, Dw, eF, Pw.reportAllChanges)
                    },
                    pw = function() {
                      let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      uw.o > Dw.value && (Dw.value = uw.o, Dw.entries = uw.i), Fw(ww)
                    },
                    ow = ww => {
                      pw(!0), jw("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime)
                    },
                    Lw = ww => {
                      for (const Pw of ww) "soft-navigation" !== Pw.entryType ? uw.l(Pw) : ow(Pw);
                      pw()
                    },
                    Kw = ["layout-shift"];
                  uF(Pw) && Kw.push("soft-navigation");
                  const tw = DF(Kw, Lw);
                  tw && (Fw = rU(ww, Dw, eF, Pw.reportAllChanges), Uw.onHidden((() => {
                    Lw(tw.takeRecords()), Fw(!0)
                  })), VU((() => {
                    jw("back-forward-cache", Dw.navigationId, Dw.navigationInteractionId, Dw.navigationURL, JU()), IU(Fw)
                  })), setTimeout(Fw))
                })))
              }((Pw => {
                ww((ww => {
                  let Pw = {};
                  if (ww.entries.length) {
                    const Uw = ww.entries.reduce(((ww, Pw) => ww.value > Pw.value ? ww : Pw));
                    if (Uw?.sources?.length) {
                      const ww = QF(Uw.sources);
                      ww && (Pw = {
                        largestShiftTarget: Fw.get(ww),
                        largestShiftTime: Uw.startTime,
                        largestShiftValue: Uw.value,
                        largestShiftSource: ww,
                        largestShiftEntry: Uw,
                        loadState: CU(Uw.startTime)
                      })
                    }
                  }
                  return Object.assign(ww, {
                    attribution: Pw
                  })
                })(Pw))
              }), Pw)
          }((ww => {
            const {
              loadState: Pw,
              largestShiftValue: Uw,
              largestShiftTime: Fw,
              largestShiftTarget: Dw
            } = ww.attribution, uw = this.buildInitialValues(ww);
            this.addIfPresent(uw, "largest_shift_value", Uw), this.addIfPresent(uw, "largest_shift_time", Fw);
            const jw = this.buildInitialContext(ww);
            this.addIfPresent(jw, BF, Pw), this.addIfPresent(jw, "largest_shift_target", Dw), this.pushMeasurement(uw, jw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureFCP() {
          var ww;
          ! function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Uw = cU(Pw = Object.assign({}, Pw), oF);
            uF(Pw) && (Uw.u = new Map), tF((Pw => {
              ww((ww => {
                let Pw = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ww.value,
                  loadState: CU(JU())
                };
                if ("soft-navigation" !== ww.navigationType) {
                  if (ww.entries.length) {
                    const Uw = vU(),
                      Fw = ww.entries.at(-1);
                    if (Uw) {
                      const Dw = Uw.responseStart,
                        uw = Uw.activationStart || 0,
                        jw = Math.max(0, Dw - uw);
                      Pw = {
                        timeToFirstByte: jw,
                        firstByteToFCP: ww.value - jw,
                        loadState: CU(ww.entries[0].startTime),
                        navigationEntry: Uw,
                        fcpEntry: Fw
                      }
                    }
                  }
                } else {
                  const Fw = Uw.u?.get(ww.navigationId);
                  Fw && (Pw = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ww.value,
                    loadState: "complete",
                    navigationEntry: Fw
                  })
                }
                return Object.assign(ww, {
                  attribution: Pw
                })
              })(Pw))
            }), Pw)
          }((ww => {
            const {
              firstByteToFCP: Pw,
              timeToFirstByte: Uw,
              loadState: Fw
            } = ww.attribution, Dw = this.buildInitialValues(ww);
            this.addIfPresent(Dw, "first_byte_to_fcp", Pw), this.addIfPresent(Dw, zF, Uw);
            const uw = this.buildInitialContext(ww);
            this.addIfPresent(uw, BF, Fw), this.pushMeasurement(Dw, uw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureINP() {
          var ww;
          lF((ww => {
            var Pw;
            const {
              interactionTime: Uw,
              presentationDelay: Fw,
              inputDelay: Dw,
              processingDuration: uw,
              nextPaintTime: jw,
              loadState: pw,
              interactionTarget: ow,
              interactionType: Lw,
              totalScriptDuration: Kw,
              totalStyleAndLayoutDuration: tw,
              totalPaintDuration: ew,
              totalUnattributedDuration: Qw,
              longestScript: hw
            } = ww.attribution, Ew = this.buildInitialValues(ww);
            this.addIfPresent(Ew, "interaction_time", Uw), this.addIfPresent(Ew, "presentation_delay", Fw), this.addIfPresent(Ew, "input_delay", Dw), this.addIfPresent(Ew, "processing_duration", uw), this.addIfPresent(Ew, "next_paint_time", jw), this.addNumberIfDefined(Ew, "total_script_duration", Kw), this.addNumberIfDefined(Ew, "total_style_and_layout_duration", tw), this.addNumberIfDefined(Ew, "total_paint_duration", ew), this.addNumberIfDefined(Ew, "total_unattributed_duration", Qw), this.addNumberIfDefined(Ew, "longest_script_intersecting_duration", null === hw || void 0 === hw ? void 0 : hw.intersectingDuration);
            const Zw = this.buildInitialContext(ww);
            this.addIfPresent(Zw, BF, pw), this.addIfPresent(Zw, "interaction_target", ow), this.addIfPresent(Zw, "interaction_type", Lw), this.addIfPresent(Zw, "longest_script_subpart", null === hw || void 0 === hw ? void 0 : hw.subpart), this.addIfPresent(Zw, "longest_script_invoker_type", null === hw || void 0 === hw ? void 0 : hw.entry.invokerType), (null === (Pw = this.webVitalConfig) || void 0 === Pw ? void 0 : Pw.trackAttributionSources) && (this.addIfPresent(Zw, "longest_script_invoker", null === hw || void 0 === hw ? void 0 : hw.entry.invoker), this.addIfPresent(Zw, "longest_script_source_url", null === hw || void 0 === hw ? void 0 : hw.entry.sourceURL), this.addIfPresent(Zw, "longest_script_source_function_name", null === hw || void 0 === hw ? void 0 : hw.entry.sourceFunctionName), this.addIfPresent(Zw, "longest_script_source_char_position", void 0 !== (null === hw || void 0 === hw ? void 0 : hw.entry.sourceCharPosition) ? String(hw.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Ew, Zw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureLCP() {
          var ww;
          ! function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Pw = Object.assign({}, Pw)).resourceBufferSize && (qF = Pw.resourceBufferSize);
            const Uw = cU(Pw, dF),
              Fw = new WeakMap;
            uF(Pw) && (Uw.u = new Map), Uw.m = ww => {
                const Uw = ww.element;
                if (Uw) {
                  const Dw = Pw.generateTarget?.(Uw) ?? RU(Uw);
                  Fw.set(ww, Dw)
                } else ww.id && Fw.set(ww, `#${ww.id}`)
              },
              function(ww) {
                let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Uw = !1;
                const Fw = uF(Pw);
                LF((() => {
                  let Dw, uw = UF(),
                    jw = FF("LCP");
                  const pw = cU(Pw, dF),
                    ow = (Fw, pw, ow, Lw, Kw) => {
                      jw = FF("LCP", -1, Fw, pw, ow, Lw, Kw), Dw = rU(ww, jw, HF, Pw.reportAllChanges), Uw = !1, "soft-navigation" === Fw && (uw = UF(!0))
                    },
                    Lw = ww => {
                      pw.u && ww.navigationId && jF(pw.u, ww), Uw || Dw(!0), ow("soft-navigation", ww.navigationId, ww.interactionId, ww.name, ww.startTime);
                      const Pw = ww.getLargestInteractionContentfulPaint?.();
                      Pw && Kw([Pw])
                    },
                    Kw = ww => {
                      Pw.reportAllChanges || Fw || (ww = ww.slice(-1));
                      for (const Pw of ww) {
                        if (!Pw) continue;
                        if ("soft-navigation" === Pw.entryType) {
                          Lw(Pw);
                          continue
                        }
                        let ww = 0,
                          Uw = [],
                          Fw = Pw.startTime;
                        if ("largest-contentful-paint" === Pw.entryType) ww = Math.max(Pw.startTime - XU(), 0), pw.l(Pw), Uw = [Pw];
                        else if ("interaction-contentful-paint" === Pw.entryType) {
                          const Dw = Pw;
                          if (!jw.navigationId) continue;
                          if ("interactionId" in Dw && Dw.interactionId != jw.navigationInteractionId) continue;
                          Fw = Dw.largestContentfulPaint?.renderTime || 0, ww = Math.max(Fw - Pw.startTime, 0), Dw.largestContentfulPaint && (pw.l(Dw.largestContentfulPaint), Uw = [Dw.largestContentfulPaint])
                        }
                        Fw < uw.firstHiddenTime && (jw.value = ww, jw.entries = Uw, Dw())
                      }
                    },
                    tw = ["largest-contentful-paint"];
                  Fw && tw.push("interaction-contentful-paint", "soft-navigation");
                  const ew = DF(tw, Kw);
                  if (ew) {
                    Dw = rU(ww, jw, HF, Pw.reportAllChanges);
                    const uw = ["keydown", "click", "visibilitychange"],
                      pw = ww => {
                        if (ww.isTrusted && !Uw) {
                          const ww = jw.id;
                          aF((() => {
                            if (!Uw) {
                              if (!Fw) {
                                ew.disconnect();
                                for (const ww of uw) removeEventListener(ww, pw, {
                                  capture: !0
                                })
                              }
                              ww === jw.id && (Uw = !0, Dw(!0))
                            }
                          }))
                        }
                      };
                    for (const ww of uw) addEventListener(ww, pw, {
                      capture: !0
                    });
                    VU((Fw => {
                      ow("back-forward-cache", jw.navigationId, jw.navigationInteractionId, jw.navigationURL, JU()), Dw = rU(ww, jw, HF, Pw.reportAllChanges), IU((() => {
                        jw.value = performance.now() - Fw.timeStamp, Uw = !0, Dw(!0)
                      }))
                    }))
                  }
                }))
              }((Pw => {
                ww((ww => {
                  let Pw = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ww.value
                  };
                  if (ww.entries.length) {
                    const Dw = ww.entries.at(-1),
                      uw = ww => ww.name === Dw.url && (ww.requestStart || ww.startTime) <= Dw.startTime,
                      jw = Dw.url && (MF.findLast(uw) || performance.getEntriesByType("resource").findLast(uw));
                    let pw;
                    Pw.target = Fw.get(Dw), Pw.lcpEntry = Dw, Dw.url && (Pw.url = Dw.url), jw && (Pw.lcpResourceEntry = jw);
                    let ow = 0,
                      Lw = 0;
                    if ("soft-navigation" !== ww.navigationType ? (pw = vU(), ow = pw?.activationStart ?? 0, Lw = pw?.responseStart ?? 0) : (ow = ww.navigationStartTime || 0, pw = Uw.u?.get(ww.navigationId)), pw) {
                      const Uw = Math.max(0, Lw - ow),
                        Fw = Math.max(Uw, jw ? (jw.requestStart || jw.startTime) - ow : 0),
                        Dw = Math.min(ww.value, Math.max(Fw, jw ? jw.responseEnd - ow : 0));
                      Pw = {
                        ...Pw,
                        timeToFirstByte: Uw,
                        resourceLoadDelay: Fw - Uw,
                        resourceLoadDuration: Dw - Fw,
                        elementRenderDelay: ww.value - Dw,
                        navigationEntry: pw
                      }
                    }
                  }
                  return Object.assign(ww, {
                    attribution: Pw
                  })
                })(Pw))
              }), Pw)
          }((ww => {
            var Pw;
            const {
              elementRenderDelay: Uw,
              resourceLoadDelay: Fw,
              resourceLoadDuration: Dw,
              timeToFirstByte: uw,
              target: jw,
              url: pw,
              lcpResourceEntry: ow
            } = ww.attribution, Lw = this.buildInitialValues(ww);
            this.addIfPresent(Lw, "element_render_delay", Uw), this.addIfPresent(Lw, "resource_load_delay", Fw), this.addIfPresent(Lw, "resource_load_duration", Dw), this.addIfPresent(Lw, zF, uw);
            const Kw = this.buildInitialContext(ww);
            this.addIfPresent(Kw, "element", jw), (null === (Pw = this.webVitalConfig) || void 0 === Pw ? void 0 : Pw.trackAttributionSources) && (this.addIfPresent(Kw, "resource_url", pw), this.addIfPresent(Kw, "resource_delivery_type", null === ow || void 0 === ow ? void 0 : ow.deliveryType), this.addIfPresent(Kw, "resource_initiator_type", null === ow || void 0 === ow ? void 0 : ow.initiatorType)), this.pushMeasurement(Lw, Kw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        measureTTFB() {
          var ww;
          ! function(ww) {
            ! function(ww) {
              let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Uw = uF(Pw);
              let Fw = FF("TTFB"),
                Dw = rU(ww, Fw, mF, Pw.reportAllChanges);
              fF((() => {
                const uw = vU();
                if (uw) {
                  const jw = uw.responseStart;
                  Fw.value = Math.max(jw - XU(), 0), Fw.entries = [uw], Dw(!0), VU((() => {
                    Fw = FF("TTFB", 0, "back-forward-cache", Fw.navigationId, Fw.navigationInteractionId, Fw.navigationURL, JU()), Dw = rU(ww, Fw, mF, Pw.reportAllChanges), Dw(!0)
                  })), Uw && DF(["soft-navigation"], (Uw => {
                    Uw.forEach((Uw => {
                      Uw.navigationId && (Fw = FF("TTFB", 0, "soft-navigation", Uw.navigationId, Uw.interactionId, Uw.name, Uw.startTime), Fw.entries = [Uw], Dw = rU(ww, Fw, mF, Pw.reportAllChanges), Dw(!0))
                    }))
                  }), Pw)
                }
              }))
            }((Pw => {
              ww((ww => {
                const Pw = ww.entries[0];
                let Uw = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Pw
                };
                if (ww.entries.length && Pw instanceof PerformanceNavigationTiming) {
                  const Fw = Pw.activationStart || 0,
                    Dw = Math.max((Pw.workerStart || Pw.fetchStart || 0) - Fw, 0),
                    uw = Math.max(Pw.domainLookupStart - Fw, 0),
                    jw = Math.max(Pw.connectStart - Fw, 0),
                    pw = Math.max(Pw.connectEnd - Fw, 0);
                  Uw = {
                    waitingDuration: Dw,
                    cacheDuration: uw - Dw,
                    dnsDuration: jw - uw,
                    connectionDuration: pw - jw,
                    requestDuration: ww.value - pw,
                    navigationEntry: Pw
                  }
                }
                return Object.assign(ww, {
                  attribution: Uw
                })
              })(Pw))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ww => {
            const {
              dnsDuration: Pw,
              connectionDuration: Uw,
              requestDuration: Fw,
              waitingDuration: Dw,
              cacheDuration: uw
            } = ww.attribution, jw = this.buildInitialValues(ww);
            this.addIfPresent(jw, "dns_duration", Pw), this.addIfPresent(jw, "connection_duration", Uw), this.addIfPresent(jw, "request_duration", Fw), this.addIfPresent(jw, "waiting_duration", Dw), this.addIfPresent(jw, "cache_duration", uw);
            const pw = this.buildInitialContext(ww);
            this.pushMeasurement(jw, pw)
          }), {
            reportAllChanges: null === (ww = this.webVitalConfig) || void 0 === ww ? void 0 : ww.reportAllChanges
          })
        }
        buildInitialValues(ww) {
          return {
            [ww.name.toLowerCase()]: ww.value,
            delta: ww.delta
          }
        }
        buildInitialContext(ww) {
          var Pw;
          const Uw = null !== (Pw = PP("com.grafana.faro.lastNavigationId", Nw)) && void 0 !== Pw ? Pw : kU;
          return {
            id: ww.id,
            rating: ww.rating,
            navigation_type: ww.navigationType,
            navigation_entry_id: Uw
          }
        }
        pushMeasurement(ww, Pw) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ww
          }, {
            context: Pw
          })
        }
        addIfPresent(ww, Pw, Uw) {
          Uw && (ww[Pw] = Uw)
        }
        addNumberIfDefined(ww, Pw, Uw) {
          void 0 !== Uw && (ww[Pw] = Uw)
        }
      },
      SF = class extends UU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = FU
        }
        initialize() {
          this.logDebug("Initializing"), new YF(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const iF = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function kF() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Pw of ww)
        if ("traceparent" === Pw.name) {
          if (!iF.test(Pw.description)) continue;
          const [, ww, Uw] = Pw.description.split("-");
          if (null != ww && null != Uw) return {
            traceId: ww,
            spanId: Uw
          };
          break
        }
    }

    function xF(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Uw,
        monoNow: Fw
      } = Pw;
      return Math.min(Uw, Uw - (Fw - ww))
    }

    function GF(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Uw, Fw] of Object.entries(Pw)) {
        const Pw = ww[Uw];
        return null != Pw && (fw(Fw) ? Fw.includes(Pw) : Pw === Fw)
      }
      return !0
    }

    function vF(ww) {
      const {
        connectEnd: Pw,
        connectStart: Uw,
        decodedBodySize: Fw,
        domainLookupEnd: Dw,
        domainLookupStart: uw,
        duration: jw,
        encodedBodySize: pw,
        fetchStart: ow,
        initiatorType: Lw,
        name: Kw,
        nextHopProtocol: tw,
        redirectEnd: ew,
        redirectStart: Qw,
        renderBlockingStatus: hw,
        requestStart: Ew,
        responseEnd: Zw,
        responseStart: gw,
        responseStatus: Ww,
        secureConnectionStart: nw,
        transferSize: sw,
        workerStart: aw
      } = ww;
      return {
        name: Kw,
        httpHost: yF(Kw),
        duration: RF(jw),
        tcpHandshakeTime: RF(Pw - Uw),
        dnsLookupTime: RF(Dw - uw),
        tlsNegotiationTime: RF(Pw - nw),
        responseStatus: RF(Ww),
        redirectTime: RF(ew - Qw),
        requestTime: RF(gw - Ew),
        responseTime: RF(Zw - gw),
        fetchTime: RF(Zw - ow),
        serviceWorkerTime: RF(aw > 0 ? ow - aw : 0),
        decodedBodySize: RF(Fw),
        encodedBodySize: RF(pw),
        cacheHitStatus: function() {
          let ww = "fullLoad";
          0 === sw ? Fw > 0 && (ww = "cache") : null != Ww ? 304 === Ww && (ww = "conditionalFetch") : pw > 0 && sw < pw && (ww = "conditionalFetch");
          return ww
        }(),
        renderBlockingStatus: RF(hw),
        protocol: tw,
        initiatorType: Lw,
        visibilityState: document.visibilityState,
        ttfb: RF(gw - Ew),
        transferSize: RF(sw)
      }
    }

    function CF(ww) {
      const {
        activationStart: Pw,
        domComplete: Uw,
        domContentLoadedEventEnd: Fw,
        domContentLoadedEventStart: Dw,
        domInteractive: uw,
        fetchStart: jw,
        loadEventEnd: pw,
        loadEventStart: ow,
        responseStart: Lw,
        type: Kw
      } = ww, tw = function() {
        var ww;
        return null != (null === (ww = performance.timing) || void 0 === ww ? void 0 : ww.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return tP(tP({}, vF(ww)), {}, {
        pageLoadTime: RF(Uw - jw),
        documentParsingTime: RF(tw ? uw - tw : null),
        domProcessingTime: RF(Uw - uw),
        domContentLoadHandlerTime: RF(Fw - Dw),
        onLoadTime: RF(pw - ow),
        ttfb: RF(Math.max(Lw - (null !== Pw && void 0 !== Pw ? Pw : 0), 0)),
        type: Kw
      })
    }

    function yF(ww) {
      try {
        return new URL(ww).host || kU
      } catch (Pw) {
        return kU
      }
    }

    function RF(ww) {
      return null == ww ? kU : "number" === typeof ww ? Math.round(ww > 0 ? ww : 0).toString() : ww.toString()
    }
    const OF = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function cF(ww, Pw, Uw, Fw, Dw, uw, jw) {
      try {
        var pw = ww[uw](jw),
          ow = pw.value
      } catch (ww) {
        return void Uw(ww)
      }
      pw.done ? Pw(ow) : Promise.resolve(ow).then(Fw, Dw)
    }

    function TF(ww) {
      return function() {
        var Pw = this,
          Uw = arguments;
        return new Promise((function(Fw, Dw) {
          var uw = ww.apply(Pw, Uw);

          function jw(ww) {
            cF(uw, Fw, Dw, jw, pw, "next", ww)
          }

          function pw(ww) {
            cF(uw, Fw, Dw, jw, pw, "throw", ww)
          }
          jw(void 0)
        }))
      }
    }
    const JF = new nU;
    var VF = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = FU
      }
      initialize() {
        var ww = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Pw = !1;
        const Uw = () => {
          ! function(ww) {
            if ("complete" === document.readyState) ww();
            else {
              const Pw = () => {
                "complete" === document.readyState && (ww(), document.removeEventListener("readystatechange", Pw))
              };
              document.addEventListener("readystatechange", Pw)
            }
          }(TF((function*() {
            if (Pw) return;
            const Uw = ww.api.pushEvent,
              {
                faroNavigationId: Fw
              } = yield function(ww) {
                let Pw;
                const Uw = new Promise((ww => {
                  Pw = ww
                }));
                return new PerformanceObserver((Uw => {
                  var Fw;
                  const [Dw] = Uw.getEntries();
                  if (null == Dw || Iw(Dw.name)) return;
                  const uw = Dw.toJSON();
                  let jw = kF(null === uw || void 0 === uw ? void 0 : uw.serverTiming);
                  const pw = null !== (Fw = PP("com.grafana.faro.lastNavigationId", Nw)) && void 0 !== Fw ? Fw : kU,
                    ow = tP(tP({}, CF(uw)), {}, {
                      faroNavigationId: WP(),
                      faroPreviousNavigationId: pw
                    });
                  UP("com.grafana.faro.lastNavigationId", ow.faroNavigationId, Nw), ww("faro.performance.navigation", ow, void 0, {
                    spanContext: jw,
                    timestampOverwriteMs: xF(uw.startTime)
                  }), Pw(ow)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Uw
              }(Uw);
            Pw || null == Fw || function(ww, Pw, Uw, Fw) {
              const Dw = Fw.trackResources;
              new PerformanceObserver((Fw => {
                const uw = Fw.getEntries(),
                  jw = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const pw of uw) {
                  if (Iw(pw.name)) continue;
                  null === Uw || void 0 === Uw || Uw.notify({
                    type: "resource"
                  });
                  const Fw = pw.toJSON();
                  let uw = kF(null === Fw || void 0 === Fw ? void 0 : Fw.serverTiming);
                  (null == Dw && GF(Fw, OF) || Dw) && Pw("faro.performance.resource", tP(tP({}, vF(Fw)), {}, {
                    faroNavigationId: ww,
                    faroResourceId: WP()
                  }), void 0, {
                    spanContext: uw,
                    timestampOverwriteMs: xF(Fw.startTime, jw)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Fw, Uw, JF, ww.config)
          })))
        };
        this.cancelInitialization = () => {
          Pw = !0, document.removeEventListener("prerenderingchange", Uw)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Uw, {
          once: !0
        }) : Uw()
      }
      destroy() {
        var ww;
        null === (ww = this.cancelInitialization) || void 0 === ww || ww.call(this), this.cancelInitialization = void 0
      }
    };
    const rF = "data-faro-user-action-name",
      IF = rF.replace(/-name$/, "-timeout"),
      XF = 1e3;

    function NF(ww) {
      return `data-${(ww.startsWith("data-")?ww.slice(5):ww).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function bF(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cP;
      if (void 0 === ww) return Pw;
      let Fw = NaN;
      try {
        Fw = "string" === typeof ww && "" === ww.trim() ? NaN : Number(ww)
      } catch (Dw) {}
      return !Number.isFinite(Fw) || Fw <= 0 ? (Uw(`initialActivityTimeout must be a finite number greater than zero; using ${Pw} ms`), Pw) : Fw > 1e3 ? (Uw(`initialActivityTimeout cannot exceed ${XF} ms; clamping to the maximum`), XF) : Fw
    }

    function wD(ww, Pw, Uw) {
      return void 0 !== ww && window.clearTimeout(ww), window.setTimeout((() => {
        Pw()
      }), Uw)
    }

    function PD(ww) {
      return ww.type === WU
    }
    let UD, FD;

    function DD() {
      return UD || (UD = new nU), FD || (FD = new MutationObserver(((ww, Pw) => {
        UD.notify({
          type: "dom-mutation"
        })
      })), FD.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), UD
    }
    const uD = "fetch",
      jD = "xhr";
    let pD, oD, LD, KD, tD = !1;

    function eD() {
      if (pD) return pD;

      function ww(ww) {
        pD.notify({
          type: gU,
          request: ww
        })
      }

      function Pw(ww) {
        pD.notify({
          type: WU,
          request: ww
        })
      }
      return pD = new nU, tD || (! function(ww) {
        let {
          onRequestEnd: Pw,
          onRequestStart: Uw
        } = ww;
        LD || (LD = window.fetch);
        window.fetch = function() {
          var ww, Fw;
          const Dw = null !== (ww = Xw(arguments[0])) && void 0 !== ww ? ww : "",
            uw = Iw(Dw),
            jw = (null !== (Fw = arguments[1]) && void 0 !== Fw ? Fw : {}).method,
            pw = WP();
          return uw || Uw({
            url: Dw,
            method: jw,
            requestId: pw,
            apiType: uD
          }), LD.apply(this, arguments).then((ww => (uw || Pw({
            url: Dw,
            method: jw,
            requestId: pw,
            apiType: uD
          }), ww))).catch((ww => {
            throw uw || Pw({
              url: Dw,
              method: jw,
              requestId: pw,
              apiType: uD
            }), ww
          }))
        }
      }({
        onRequestStart: ww,
        onRequestEnd: Pw
      }), function(ww) {
        let {
          onRequestStart: Pw,
          onRequestEnd: Uw
        } = ww;
        oD || (oD = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ww = arguments[1],
            Fw = Iw(ww),
            Dw = arguments[0],
            uw = WP();
          this.addEventListener("loadstart", (function() {
            Fw || Pw({
              url: ww,
              method: Dw,
              requestId: uw,
              apiType: jD
            })
          })), this.addEventListener("load", (function() {
            Fw || Uw({
              url: ww,
              method: Dw,
              requestId: uw,
              apiType: jD
            })
          })), this.addEventListener("error", (function() {
            Fw || Uw({
              url: ww,
              method: Dw,
              requestId: uw,
              apiType: jD
            })
          })), this.addEventListener("abort", (function() {
            Fw || Uw({
              url: ww,
              method: Dw,
              requestId: uw,
              apiType: jD
            })
          })), oD.apply(this, arguments)
        }
      }({
        onRequestStart: ww,
        onRequestEnd: Pw
      }), tD = !0), pD
    }
    let QD, hD = !1;
    let ED = function(ww) {
      return ww[ww.Started = 0] = "Started", ww[ww.Halted = 1] = "Halted", ww[ww.Cancelled = 2] = "Cancelled", ww[ww.Ended = 3] = "Ended", ww
    }({});
    var ZD = class {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ww, this.logDebug = Pw, this.initialActivityTimeout = Uw, this.http = eD(), this.dom = DD(), this.perf = (KD || (KD = new nU), hD || (QD = JF.subscribe((ww => {
          "resource" === ww.type && KD.notify({
            type: "resource-entry"
          })
        })), hD = !0), KD), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new nU).merge(this.http, this.dom, this.perf).takeWhile((() => [ED.Started, ED.Halted].includes(this.userAction.getState()))).filter((ww => !!(this.userAction.getState() !== ED.Halted || PD(ww) && this.runningRequests.has(ww.request.requestId)))).subscribe((ww => {
          (function(ww) {
            return ww.type === gU
          })(ww) && this.runningRequests.set(ww.request.requestId, ww.request), PD(ww) && this.runningRequests.delete(ww.request.requestId), PD(ww) ? this.userAction.getState() === ED.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ww => [ED.Ended, ED.Cancelled].includes(ww))).first().subscribe((() => this.cleanup())), this.startupTid = wD(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ED.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ED.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = wD(this.haltTid, (() => {
          this.userAction.getState() === ED.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ww, Pw;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ww = this.allMonitorsSub) || void 0 === ww || ww.unsubscribe(), null === (Pw = this.stateSub) || void 0 === Pw || Pw.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ww) {
        void 0 !== ww && window.clearTimeout(ww)
      }
    };

    function gD(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cP;
      var Uw;
      const {
        api: Fw,
        config: Dw,
        internalLogger: uw
      } = ww, jw = bF(null === (Uw = Dw.userActionsInstrumentation) || void 0 === Uw ? void 0 : Uw.initialActivityTimeout, 100, Pw);
      return {
        processUserEvent: function(ww) {
          var Pw, Uw;
          const uw = null !== (Pw = null === (Uw = Dw.userActionsInstrumentation) || void 0 === Uw ? void 0 : Uw.dataAttributeName) && void 0 !== Pw ? Pw : rF,
            jw = ww.target;
          if (!(jw instanceof Element)) return;
          const pw = function(ww, Pw) {
              let Uw = ww;
              for (; Uw;) {
                if (Uw.hasAttribute(Pw)) return Uw;
                Uw = Uw.parentElement
              }
              return null
            }(jw, NF(uw)),
            ow = function(ww, Pw) {
              if (!ww) return;
              const Uw = function(ww) {
                  return NF(ww).slice(5).replace(/-(.)/g, ((ww, Pw) => Pw.toUpperCase()))
                }(Pw),
                Fw = ww.dataset;
              for (const Dw in Fw)
                if (Dw === Uw) return Fw[Dw]
            }(pw, uw);
          if (!pw || !ow) return;
          const Lw = function(ww, Pw) {
            const Uw = ww.getAttribute(function(ww) {
              const Pw = NF(ww);
              return Pw.endsWith("-name") ? `${Pw.slice(0,-5)}-timeout` : `${Pw}-timeout`
            }(Pw));
            return null === Uw ? void 0 : Number(Uw)
          }(pw, uw);
          Fw.startUserAction(ow, {}, {
            triggerName: ww.type,
            initialActivityTimeout: Lw
          })
        },
        processUserActionStarted: function(ww, Uw) {
          const Fw = ww,
            Dw = bF(Uw, jw, Pw);
          new ZD(Fw, uw.debug, Dw).attach()
        }
      }
    }
    const WD = "user_action_start",
      nD = {
        Normal: "normal",
        Critical: "critical"
      };
    var sD = class {
        constructor() {
          this.buffer = []
        }
        addItem(ww) {
          this.buffer.push(ww)
        }
        flushBuffer(ww) {
          if (mw(ww))
            for (const Pw of this.buffer) ww(Pw);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      aD = class extends nU {
        constructor(ww) {
          let {
            name: Pw,
            parentId: Uw,
            trigger: Fw,
            transports: Dw,
            attributes: uw,
            trackUserActionsExcludeItem: jw,
            importance: pw = nD.Normal,
            pushEvent: ow
          } = ww;
          super(), this.name = Pw, this.attributes = uw, this.id = WP(), this.trigger = Fw, this.parentId = null !== Uw && void 0 !== Uw ? Uw : this.id, this.trackUserActionsExcludeItem = jw, this.importance = pw, this._pushEvent = ow, this._itemBuffer = new sD, this._transports = Dw, this._state = 0, this._start()
        }
        addItem(ww) {
          return 0 === this._state && (this._itemBuffer.addItem(ww), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = QP(), this._startTimeMono = hP())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ww => {
            this._transports.execute(ww)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ww = QP(),
            Pw = hP() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ww => {
            if (function(ww, Pw) {
                return (null === Pw || void 0 === Pw ? void 0 : Pw(ww)) || "measurement" === ww.type && "web-vitals" === ww.payload.type
              }(ww, this.trackUserActionsExcludeItem)) return void this._transports.execute(ww);
            const Pw = bP(bP({}, ww), {}, {
              payload: bP(bP({}, ww.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Pw)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", bP({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ww.toString(),
            userActionDuration: Pw.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, xP(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ww => (ww.action = {
              id: this.id,
              name: this.name
            }, ww)
          })
        }
        getState() {
          return this._state
        }
      };
    const AD = new nU;

    function lD(ww, Pw) {
      return !!ww && (0 === (null === ww || void 0 === ww ? void 0 : ww.getState()) && (ww.addItem(Pw), !0))
    }
    var dD = class extends UU {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = FU
        }
        initialize() {
          const {
            processUserEvent: ww,
            processUserActionStarted: Pw
          } = gD(Ew, (ww => this.logWarn(ww)));
          this._processUserEvent = ww, this._processKeydown = Pw => {
            [" ", "Enter"].includes(Pw.key) && ww(Pw)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = AD.subscribe((ww => {
            let {
              type: Uw,
              userAction: Fw,
              initialActivityTimeout: Dw
            } = ww;
            "user_action_start" === Uw && Pw(Fw, Dw)
          }))
        }
        destroy() {
          var ww;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ww = this._userActionSub) || void 0 === ww || ww.unsubscribe()
        }
      },
      HD = class extends UU {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = FU, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ww) {
          const Pw = {
            blockedURI: ww.blockedURI,
            columnNumber: ww.columnNumber,
            disposition: ww.disposition,
            documentURI: ww.documentURI,
            effectiveDirective: ww.effectiveDirective,
            lineNumber: ww.lineNumber,
            originalPolicy: ww.originalPolicy,
            referrer: ww.referrer,
            sample: ww.sample,
            sourceFile: ww.sourceFile,
            statusCode: ww.statusCode,
            violatedDirective: ww.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", xP(Pw))
        }
      };
    var qD = class extends nU {
      constructor(ww, Pw) {
        var Uw, Fw, Dw, uw;
        super(), this._tracking = !1, this.eventsObservable = ww, this._options = {
          inactivityMs: null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.inactivityMs) && void 0 !== Uw ? Uw : 100,
          drainTimeoutMs: null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.drainTimeoutMs) && void 0 !== Fw ? Fw : 1e4,
          isOperationStart: null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.isOperationStart) && void 0 !== Dw ? Dw : () => {},
          isOperationEnd: null !== (uw = null === Pw || void 0 === Pw ? void 0 : Pw.isOperationEnd) && void 0 !== uw ? uw : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ww => {
          var Pw;
          this._lastEventTime = hP(), null === (Pw = this._currentEvents) || void 0 === Pw || Pw.push(ww);
          const Uw = this._options.isOperationStart(ww);
          var Fw;
          Uw && (null === (Fw = this._activeOperations) || void 0 === Fw || Fw.set(Uw, !0));
          const Dw = this._options.isOperationEnd(ww);
          var uw;
          Dw && (null === (uw = this._activeOperations) || void 0 === uw || uw.delete(Dw));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = hP(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ww;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ww = this.hasActiveOperations() ? hP() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ww
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = MD(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = MD(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ww) {
        ww && clearTimeout(ww)
      }
    };

    function MD(ww, Pw, Uw) {
      return ww && clearTimeout(ww), ww = setTimeout((() => {
        Pw()
      }), Uw)
    }
    let mD;
    const fD = new Set,
      BD = new Map;
    let zD, YD, SD, iD, kD, xD, GD, vD, CD = !1;
    var yD = class extends UU {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = FU
      }
      initialize() {
        const ww = eD(),
          Pw = DD(),
          Uw = function() {
            function ww(ww, Pw) {
              const Uw = null !== Pw && void 0 !== Pw ? Pw : location.href;
              Uw !== YD && (zD.notify({
                type: "url-change",
                from: YD,
                to: Uw,
                trigger: ww
              }), YD = Uw)
            }
            if (zD || (zD = new nU, YD = location.href), !CD)
              if ("navigation" in window && "NavigateEvent" in window) {
                GD = Pw => {
                  try {
                    const Uw = null === Pw || void 0 === Pw ? void 0 : Pw.destination;
                    (null === Uw || void 0 === Uw ? void 0 : Uw.sameDocument) && "string" === typeof Uw.url && ww("navigate", Uw.url)
                  } catch (Uw) {}
                }, window.navigation.addEventListener("navigate", GD);
                const Pw = window.NavigateEvent;
                Pw && Pw.prototype && "function" === typeof Pw.prototype.intercept && (vD || (vD = Pw.prototype.intercept), Pw.prototype.intercept = function(Pw) {
                  try {
                    const Pw = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Uw = null === this || void 0 === this ? void 0 : this.destination;
                    Pw && Uw && !1 === Uw.sameDocument && "string" === typeof Uw.url && ww("navigate-intercept", Uw.url)
                  } catch (Uw) {}
                  return vD.call(this, Pw)
                }), CD = !0
              } else SD || (SD = window.history.pushState), window.history.pushState = function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                const Dw = SD.apply(window.history, Uw);
                return ww("pushState"), Dw
              }, iD || (iD = window.history.replaceState), window.history.replaceState = function() {
                for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
                const Dw = iD.apply(window.history, Uw);
                return ww("replaceState"), Dw
              }, kD = () => ww("popstate"), xD = () => ww("hashchange"), window.addEventListener("popstate", kD), window.addEventListener("hashchange", xD), CD = !0;
            return zD
          }(),
          Fw = (Dw = ["pointerdown", "keydown"], mD || (mD = new nU), Dw.forEach((ww => {
            if (!fD.has(ww)) {
              const Pw = () => {
                mD.notify({
                  type: "interaction",
                  name: ww
                })
              };
              window.addEventListener(ww, Pw), fD.add(ww), BD.set(ww, Pw)
            }
          })), mD);
        var Dw;
        const uw = new qD((new nU).merge(ww, Pw, Uw), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ww => function(ww) {
            return ww.type === gU
          }(ww) ? ww.request.requestId : void 0,
          isOperationEnd: ww => function(ww) {
            return ww.type === WU
          }(ww) ? ww.request.requestId : void 0
        });
        uw.filter((ww => "tracking-ended" === ww.message)).subscribe((ww => {
          var Pw, Uw;
          if ((null === (Pw = ww.events) || void 0 === Pw ? void 0 : Pw.some((ww => "url-change" === ww.type))) && (null === (Uw = ww.events) || void 0 === Uw ? void 0 : Uw.some((ww => "dom-mutation" === ww.type)))) {
            var Fw;
            const Pw = null === (Fw = ww.events) || void 0 === Fw ? void 0 : Fw.find((ww => "url-change" === ww.type));
            Ew.api.pushEvent("faro.navigation", {
              fromUrl: null === Pw || void 0 === Pw ? void 0 : Pw.from,
              toUrl: null === Pw || void 0 === Pw ? void 0 : Pw.to,
              sameDocument: String(!0),
              duration: ww.duration
            })
          }
        })), Fw.subscribe((() => {
          uw.startTracking()
        }))
      }
    };

    function RD() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pw = [new dD, new iU, new SF, new DU, new xU, new yD];
      return !1 !== ww.enablePerformanceInstrumentation && Pw.unshift(new VF), !1 !== ww.enableContentSecurityPolicyInstrumentation && Pw.push(new HD), !1 !== ww.captureConsole && Pw.push(new YU), Pw
    }
    var OD = Uw(9737);
    let cD, TD;

    function JD() {
      const ww = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return cD === ww && TD || (TD = new OD.UAParser(ww).getResult(), cD = ww), TD
    }
    const VD = () => {
        const {
          browser: ww,
          os: Pw,
          ua: Uw
        } = JD(), {
          name: Fw,
          version: Dw
        } = ww, {
          name: uw,
          version: jw
        } = Pw, pw = navigator.language, ow = Uw.includes("Mobi"), Lw = function() {
          if (!Fw || !Dw) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Fw && void 0 !== Fw ? Fw : kU,
            version: null !== Dw && void 0 !== Dw ? Dw : kU,
            os: `${null!==uw&&void 0!==uw?uw:kU} ${null!==jw&&void 0!==jw?jw:kU}`,
            userAgent: null !== Uw && void 0 !== Uw ? Uw : kU,
            language: null !== pw && void 0 !== pw ? pw : kU,
            mobile: ow,
            brands: null !== Lw && void 0 !== Lw ? Lw : kU,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      rD = () => {
        const {
          name: ww,
          version: Pw
        } = JD().os;
        if (!ww && !Pw) return {};
        const Uw = {};
        return ww && (Uw.name = ww), Pw && (Uw.version = Pw), {
          os: Uw
        }
      };

    function ID(ww) {
      var Pw, Uw, Fw;
      return {
        id: null !== (Pw = null === (Uw = Ew.config) || void 0 === Uw || null === (Uw = Uw.sessionTracking) || void 0 === Uw || null === (Fw = Uw.generateSessionId) || void 0 === Fw ? void 0 : Fw.call(Uw)) && void 0 !== Pw ? Pw : WP(),
        attributes: ww
      }
    }
    const XD = () => ({
      sdk: {
        name: "faro-web",
        version: FU
      }
    });
    var ND = class extends PU {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let bD = function(ww) {
      return ww.EXCEPTION = "exception", ww.LOG = "log", ww.MEASUREMENT = "measurement", ww.TRACE = "trace", ww.EVENT = "event", ww
    }({});
    const wu = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Pu(ww, Pw) {
      var Uw, Fw;
      if (void 0 === Pw) return ww;
      if (void 0 === ww) return {
        resourceSpans: Pw
      };
      const Dw = null === (Uw = ww.resourceSpans) || void 0 === Uw ? void 0 : Uw[0];
      if (void 0 === Dw) return ww;
      const uw = (null === Dw || void 0 === Dw ? void 0 : Dw.scopeSpans) || [],
        jw = (null === Pw || void 0 === Pw || null === (Fw = Pw[0]) || void 0 === Fw ? void 0 : Fw.scopeSpans) || [];
      return bP(bP({}, ww), {}, {
        resourceSpans: [bP(bP({}, Dw), {}, {
          scopeSpans: [...uw, ...jw]
        })]
      })
    }

    function Uu(ww) {
      let Pw = {
        meta: {}
      };
      return void 0 !== ww[0] && (Pw.meta = ww[0].meta), ww.forEach((ww => {
        switch (ww.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Uw = wu[ww.type],
              Fw = Pw[Uw];
            Pw = bP(bP({}, Pw), {}, {
              [Uw]: void 0 === Fw ? [ww.payload] : [...Fw, ww.payload]
            });
            break
          }
          case "trace":
            Pw = bP(bP({}, Pw), {}, {
              traces: Pu(Pw.traces, ww.payload.resourceSpans)
            })
        }
      })), Pw
    }
    var Fu = class extends ND {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ww, this.name = "@grafana/faro-web-sdk:transport-console", this.version = FU
      }
      send(ww) {
        var Pw;
        return this.unpatchedConsole[null !== (Pw = this.options.level) && void 0 !== Pw ? Pw : sU.DEBUG]("New event", Uu([ww]))
      }
    };
    const Du = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      uu = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      ju = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      pu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      ou = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Lu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Ku(ww) {
      let {
        weekday: Pw,
        day: Uw,
        month: Fw,
        year: Dw,
        hour: uw,
        minute: jw,
        second: pw
      } = ww;
      if (Dw < 1900 || Uw < 1 || uw > 23 || jw > 59 || pw > 60) return;
      const ow = 60 === pw,
        Lw = new Date(0);
      return Lw.setUTCFullYear(Dw, Fw, Uw), Lw.setUTCHours(uw, jw, ow ? 59 : pw, 0), Lw.getUTCDay() === Pw && Lw.getUTCDate() === Uw && Lw.getUTCMonth() === Fw && Lw.getUTCFullYear() === Dw && Lw.getUTCHours() === uw && Lw.getUTCMinutes() === jw && Lw.getUTCSeconds() === (ow ? 59 : pw) ? Lw.getTime() + (ow ? 1e3 : 0) : void 0
    }
    var tu = class {
      constructor(ww) {
        this.options = ww, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ww = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Pw = this.sequence++;
        let Uw = !1;
        return {
          deliver: function() {
            var Uw = TF((function*(Uw) {
              const Fw = ww.options.getNow();
              let Dw, uw = 0;
              for (;;) {
                var jw, pw, ow;
                const Lw = ww.options.retry.maxAttempts - uw,
                  Kw = yield ww.runAttempt((() => Uw(Lw, ww.unloading)), uw > 0);
                if (uw += Kw.attemptsMade, "success" === Kw.kind) return {
                  kind: "success",
                  attempts: uw,
                  elapsedTimeMs: ww.options.getNow() - Fw
                };
                if (Dw = Kw.failure, "terminal" === Kw.kind || ww.unloading) return {
                  kind: "terminal",
                  attempts: uw,
                  elapsedTimeMs: ww.options.getNow() - Fw,
                  failure: Dw
                };
                if (uw >= ww.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: uw,
                  elapsedTimeMs: ww.options.getNow() - Fw,
                  failure: Dw,
                  reason: "retries-exhausted"
                };
                if (null != Kw.retryAfterMs && Kw.retryAfterMs > ww.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: uw,
                  elapsedTimeMs: ww.options.getNow() - Fw,
                  failure: Dw,
                  reason: "retry-after-too-long"
                };
                const tw = Math.min(null !== (jw = Kw.retryAfterMs) && void 0 !== jw ? jw : ww.options.retry.initialBackoffMs * Math.pow(ww.options.retry.backoffMultiplier, uw - 1), ww.options.retry.maxBackoffMs);
                if (null === (pw = (ow = ww.options).onRetry) || void 0 === pw || pw.call(ow, tw, uw + 1), yield ww.waitForTurn(Pw, tw)) {
                  const Pw = ww.options.retry.maxAttempts - uw,
                    Dw = yield ww.runAttempt((() => Uw(Pw, !0)));
                  return uw += Dw.attemptsMade, {
                    kind: "success" === Dw.kind ? "success" : "terminal",
                    attempts: uw,
                    elapsedTimeMs: ww.options.getNow() - Fw,
                    failure: "success" === Dw.kind ? void 0 : Dw.failure
                  }
                }
              }
            }));
            return function(ww) {
              return Uw.apply(this, arguments)
            }
          }(),
          release: () => {
            Uw || (Uw = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ww = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Pw of ww) Pw.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Uw, Fw) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Pw = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ww().then((ww => {
                Pw(), Uw(ww)
              }), (ww => {
                Pw(), Fw(ww)
              }))
            },
            isRedelivery: Pw
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ww = this.options.getNow(),
            Pw = this.attemptQueue.findIndex((Pw => {
              let {
                isRedelivery: Uw
              } = Pw;
              return this.unloading || !Uw || ww >= this.nextSendAt
            }));
          if (Pw < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ww)));
          const [Uw] = this.attemptQueue.splice(Pw, 1);
          Uw.isRedelivery && !this.unloading && (this.nextSendAt = ww + 1), Uw.run()
        }
      }
      waitForTurn(ww, Pw) {
        const Uw = Math.min(Pw * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Pw => {
          this.waiting.push({
            sequence: ww,
            readyAt: this.options.getNow() + Uw,
            resolve: Pw
          }), this.waiting.sort(((ww, Pw) => ww.readyAt === Pw.readyAt ? ww.sequence - Pw.sequence : ww.readyAt - Pw.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ww = this.waiting[0],
          Pw = ww.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Pw = this.waiting.indexOf(ww);
          Pw >= 0 && this.waiting.splice(Pw, 1), ww.resolve(!1), this.scheduleNext()
        }), Math.max(0, Pw - this.options.getNow()))
      }
    };

    function eu(ww, Pw) {
      if (null == ww) return {};
      var Uw, Fw, Dw = function(ww, Pw) {
        if (null == ww) return {};
        var Uw = {};
        for (var Fw in ww)
          if ({}.hasOwnProperty.call(ww, Fw)) {
            if (Pw.includes(Fw)) continue;
            Uw[Fw] = ww[Fw]
          } return Uw
      }(ww, Pw);
      if (Object.getOwnPropertySymbols) {
        var uw = Object.getOwnPropertySymbols(ww);
        for (Fw = 0; Fw < uw.length; Fw++) Uw = uw[Fw], Pw.includes(Uw) || {}.propertyIsEnumerable.call(ww, Uw) && (Dw[Uw] = ww[Uw])
      }
      return Dw
    }

    function Qu(ww) {
      const {
        size: Pw,
        concurrency: Uw
      } = ww, Fw = [];
      let Dw = 0;
      const uw = () => {
        if (Dw < Uw && Fw.length) {
          const {
            producer: ww,
            resolve: Pw,
            reject: Uw
          } = Fw.shift();
          Dw++, ww().then((ww => {
            Dw--, uw(), Pw(ww)
          }), (ww => {
            Dw--, uw(), Uw(ww)
          }))
        }
      };
      return {
        add: ww => {
          if (Fw.length + Dw >= Pw) throw new Error("Task buffer full");
          return new Promise(((Pw, Uw) => {
            Fw.push({
              producer: ww,
              resolve: Pw,
              reject: Uw
            }), uw()
          }))
        }
      }
    }
    const hu = ["headers"],
      Eu = ["keepalive", "signal"],
      Zu = new Set([408, 425, 429, 500, 502, 503, 504]),
      gu = new Set([429, 503]);
    let Wu = 0,
      nu = 0;
    var su = class extends Error {};
    var au = class extends ND {
      constructor(ww) {
        var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw;
        super(), this.options = ww, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = FU, this.pendingCustomSends = 0, this.getNow = null !== (Pw = ww.getNow) && void 0 !== Pw ? Pw : Date.now, this.requestTimeoutMs = null !== (Uw = ww.requestTimeoutMs) && void 0 !== Uw ? Uw : 1e4, this.compressionEnabled = null !== (Fw = ww.requestCompression) && void 0 !== Fw && Fw && "undefined" !== typeof CompressionStream, ww.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new tu({
          bufferSize: null !== (Dw = ww.bufferSize) && void 0 !== Dw ? Dw : 30,
          concurrency: null !== (uw = ww.concurrency) && void 0 !== uw ? uw : 5,
          retry: {
            maxAttempts: null !== (jw = null === (pw = ww.retry) || void 0 === pw ? void 0 : pw.maxAttempts) && void 0 !== jw ? jw : 3,
            initialBackoffMs: null !== (ow = null !== (Lw = null === (Kw = ww.retry) || void 0 === Kw ? void 0 : Kw.initialBackoffMs) && void 0 !== Lw ? Lw : ww.defaultRateLimitBackoffMs) && void 0 !== ow ? ow : 1e3,
            maxBackoffMs: null !== (tw = null === (ew = ww.retry) || void 0 === ew ? void 0 : ew.maxBackoffMs) && void 0 !== tw ? tw : 3e4,
            backoffMultiplier: null !== (Qw = null === (hw = ww.retry) || void 0 === hw ? void 0 : hw.backoffMultiplier) && void 0 !== Qw ? Qw : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Ew = ww.getRandom) && void 0 !== Ew ? Ew : Math.random,
          onRetry: (ww, Pw) => {
            this.logDebug(`Retrying failed request after ${ww}ms. Attempt ${Pw}.`)
          }
        }), this.customPromiseBuffer = Qu({
          size: null !== (Zw = ww.bufferSize) && void 0 !== Zw ? Zw : 30,
          concurrency: null !== (gw = ww.concurrency) && void 0 !== gw ? gw : 5
        }), this.defaultPromiseBuffer = {
          add: ww => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ww);
            const Pw = this.deliveryQueue.reserve();
            if (!Pw) throw new Error("Task buffer full");
            return this.runBufferedTask(Pw, ww)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ww => {
          ww.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ww) {
        var Pw = this;
        return TF((function*() {
          const Uw = Pw.promiseBuffer;
          if (Uw !== Pw.defaultPromiseBuffer || Uw.add !== Pw.defaultBufferAdd) {
            Pw.pendingCustomSends++;
            try {
              yield Uw.add((() => Pw.deliver(ww)))
            } catch (Fw) {
              Pw.logError("Permanent delivery failure", {
                error: Fw,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Pw.pendingCustomSends--
            }
          } else yield Pw.deliver(ww)
        }))()
      }
      runBufferedTask(ww, Pw) {
        return TF((function*() {
          let Uw;
          try {
            return yield ww.deliver(TF((function*() {
              return Uw = yield Pw(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Uw
          } finally {
            ww.release()
          }
        }))()
      }
      deliver(ww) {
        var Pw = this;
        return TF((function*() {
          const Uw = Pw.deliveryQueue.reserve();
          if (Uw) try {
            const Fw = yield Pw.prepareRequest(ww), Dw = yield Uw.deliver(((ww, Uw) => Pw.performAttempt(Fw, ww, Uw)));
            "terminal" === Dw.kind && Pw.logError("retries-exhausted" === Dw.reason ? "Delivery retries exhausted" : "Permanent delivery failure", tP(tP({}, Dw.failure), {}, {
              reason: Dw.reason,
              attempts: Dw.attempts,
              elapsedTimeMs: Dw.elapsedTimeMs
            }))
          } catch (Fw) {
            Pw.logError("Permanent delivery failure", {
              error: Fw,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Uw.release()
          } else Pw.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ww;
        return [this.options.url].concat(null !== (ww = this.config.ignoreUrls) && void 0 !== ww ? ww : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ww) {
        var Pw = this;
        return TF((function*() {
          var Uw, Fw;
          const Dw = Uu(ww),
            uw = null === (Uw = Dw.meta.session) || void 0 === Uw ? void 0 : Uw.id,
            jw = JSON.stringify(Dw),
            pw = null !== (Fw = Pw.options.requestOptions) && void 0 !== Fw ? Fw : {},
            {
              headers: ow = {}
            } = pw,
            Lw = eu(pw, hu),
            {
              keepalive: Kw,
              signal: tw
            } = Lw,
            ew = eu(Lw, Eu),
            Qw = {};
          for (const [ww, Pw] of Object.entries(ow)) Qw[ww] = "function" === typeof Pw ? yield Pw(): Pw;
          let hw = jw,
            Ew = function(ww) {
              return "undefined" === typeof TextEncoder ? ww.length : (new TextEncoder).encode(ww).byteLength
            }(jw);
          const Zw = {};
          return Pw.compressionEnabled && (hw = yield Pw.compress(jw), Ew = hw.size, Zw["Content-Encoding"] = "gzip"), {
            bodySize: Ew,
            sessionId: uw,
            requestInit: tP({
              method: "POST",
              headers: tP(tP(tP(tP(tP({
                "Content-Type": "application/json"
              }, Zw), Qw), Pw.options.apiKey ? {
                "x-api-key": Pw.options.apiKey
              } : {}), uw ? {
                "x-faro-session-id": uw
              } : {}), {}, {
                "Idempotency-Key": WP(20)
              }),
              body: hw
            }, ew)
          }
        }))()
      }
      performAttempt(ww, Pw, Uw) {
        var Fw = this;
        return TF((function*() {
          var Dw;
          const uw = null === (Dw = Fw.options.requestOptions) || void 0 === Dw ? void 0 : Dw.signal;
          if (null === uw || void 0 === uw ? void 0 : uw.aborted) return {
            kind: "terminal",
            failure: {
              error: uw.reason
            },
            attemptsMade: 0
          };
          let jw = 0;
          try {
            var pw;
            const Dw = yield Fw.fetchWithKeepaliveFallback(ww.requestInit, ww.bodySize, !!Uw || (null === (pw = Fw.options.requestOptions) || void 0 === pw ? void 0 : pw.keepalive), Pw, (() => jw++));
            if (Fw.handleResponse(Dw, ww.sessionId), Dw.status >= 200 && Dw.status < 300) return {
              kind: "success",
              attemptsMade: jw
            };
            const uw = {
              status: Dw.status
            };
            return !Zu.has(Dw.status) || Uw ? {
              kind: "terminal",
              failure: uw,
              attemptsMade: jw
            } : {
              kind: "retry",
              failure: uw,
              attemptsMade: jw,
              retryAfterMs: gu.has(Dw.status) ? Fw.getRetryAfterDelayMs(Dw) : void 0
            }
          } catch (ow) {
            const ww = {
              error: ow
            };
            return (null === uw || void 0 === uw ? void 0 : uw.aborted) || !Fw.isFetchNetworkError(ow) || Uw ? {
              kind: "terminal",
              failure: ww,
              attemptsMade: jw
            } : {
              kind: "retry",
              failure: ww,
              attemptsMade: jw
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ww, Pw, Uw, Fw, Dw) {
        var uw = this;
        return TF((function*() {
          const jw = uw.getNow(),
            pw = uw.reserveKeepalive(Pw, Uw);
          try {
            return yield uw.fetchWithTimeout(tP(tP({}, ww), {}, {
              keepalive: pw.keepalive
            }), uw.requestTimeoutMs, Dw)
          } catch (Lw) {
            var ow;
            if (pw.keepalive && Fw > 1 && uw.isFetchNetworkError(Lw) && !(Lw instanceof su) && !(null === (ow = uw.options.requestOptions) || void 0 === ow || null === (ow = ow.signal) || void 0 === ow ? void 0 : ow.aborted)) {
              uw.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Pw = uw.requestTimeoutMs - (uw.getNow() - jw);
              return uw.fetchWithTimeout(tP(tP({}, ww), {}, {
                keepalive: !1
              }), Pw, Dw)
            }
            throw Lw
          } finally {
            pw.release()
          }
        }))()
      }
      fetchWithTimeout(ww, Pw, Uw) {
        var Fw = this;
        return TF((function*() {
          var Dw;
          const uw = null === (Dw = Fw.options.requestOptions) || void 0 === Dw ? void 0 : Dw.signal;
          if (Fw.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Uw(), fetch(Fw.options.url, tP(tP({}, ww), {}, {
            signal: uw
          }));
          if (Pw <= 0) throw new su("Request timed out");
          const jw = new AbortController,
            pw = () => jw.abort(null === uw || void 0 === uw ? void 0 : uw.reason);
          null === uw || void 0 === uw || uw.addEventListener("abort", pw, {
            once: !0
          });
          let ow = !1;
          const Lw = setTimeout((() => {
            ow = !0, jw.abort()
          }), Pw);
          try {
            return Uw(), yield fetch(Fw.options.url, tP(tP({}, ww), {}, {
              signal: jw.signal
            }))
          } catch (Kw) {
            if (ow && !(null === uw || void 0 === uw ? void 0 : uw.aborted)) throw new su("Request timed out");
            throw Kw
          } finally {
            clearTimeout(Lw), null === uw || void 0 === uw || uw.removeEventListener("abort", pw)
          }
        }))()
      }
      getRetryAfterDelayMs(ww) {
        const Pw = ww.headers.get("Retry-After");
        if (!Pw) return;
        if (/^\d+$/.test(Pw)) {
          const ww = 1e3 * Number(Pw);
          return Number.isFinite(ww) ? ww : Number.POSITIVE_INFINITY
        }
        const Uw = this.getNow(),
          Fw = function(ww, Pw) {
            const Uw = Du.exec(ww);
            if (Uw) {
              const [, ww, Pw, Fw, Dw, uw, jw, pw] = Uw;
              return Ku({
                weekday: pu.indexOf(ww),
                day: Number(Pw),
                month: Lu.indexOf(Fw),
                year: Number(Dw),
                hour: Number(uw),
                minute: Number(jw),
                second: Number(pw)
              })
            }
            const Fw = uu.exec(ww);
            if (Fw) {
              const [, ww, Uw, jw, pw, ow, Lw, Kw] = Fw, tw = new Date(Pw);
              if (Number.isNaN(tw.getTime())) return;
              const ew = tw.getUTCFullYear();
              let Qw = 100 * Math.floor(ew / 100) + Number(pw);
              Qw < ew && (Qw += 100);
              const hw = Lu.indexOf(jw),
                Ew = {
                  month: hw,
                  day: Number(Uw),
                  hour: Number(ow),
                  minute: Number(Lw),
                  second: Number(Kw),
                  millisecond: 0
                },
                Zw = {
                  month: tw.getUTCMonth(),
                  day: tw.getUTCDate(),
                  hour: tw.getUTCHours(),
                  minute: tw.getUTCMinutes(),
                  second: tw.getUTCSeconds(),
                  millisecond: tw.getUTCMilliseconds()
                };
              return (Qw > ew + 50 || Qw === ew + 50 && (uw = Zw, ((Dw = Ew).month - uw.month || Dw.day - uw.day || Dw.hour - uw.hour || Dw.minute - uw.minute || Dw.second - uw.second || Dw.millisecond - uw.millisecond) > 0)) && (Qw -= 100), Ku({
                weekday: ou.indexOf(ww),
                day: Number(Uw),
                month: hw,
                year: Qw,
                hour: Number(ow),
                minute: Number(Lw),
                second: Number(Kw)
              })
            }
            var Dw, uw;
            const jw = ju.exec(ww);
            if (!jw) return;
            const [, pw, ow, Lw, Kw, tw, ew, Qw, hw] = jw;
            return Ku({
              weekday: pu.indexOf(pw),
              day: Number(null !== Lw && void 0 !== Lw ? Lw : Kw),
              month: Lu.indexOf(ow),
              year: Number(hw),
              hour: Number(tw),
              minute: Number(ew),
              second: Number(Qw)
            })
          }(Pw, Uw);
        return null == Fw ? void 0 : Math.max(0, Fw - Uw)
      }
      reserveKeepalive(ww, Pw) {
        if (!1 === Pw || ww > 6e4 || Wu + ww > 6e4 || nu >= 9) return {
          keepalive: !1,
          release: cP
        };
        Wu += ww, nu++;
        let Uw = !1;
        return {
          keepalive: !0,
          release: () => {
            Uw || (Uw = !0, Wu -= ww, nu--)
          }
        }
      }
      handleResponse(ww, Pw) {
        202 === ww.status && "invalid" === ww.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Pw), ww.text().catch(cP)
      }
      isFetchNetworkError(ww) {
        return ww instanceof TypeError || ww instanceof su || ww instanceof DOMException && "AbortError" === ww.name
      }
      compress(ww) {
        return TF((function*() {
          const Pw = [],
            Uw = new ReadableStream({
              start(Pw) {
                Pw.enqueue((new TextEncoder).encode(ww)), Pw.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ww,
              value: Fw
            } = yield Uw.read();
            if (ww) return new Blob(Pw);
            Pw.push(Fw)
          }
        }))()
      }
      extendFaroSession(ww, Pw, Uw) {
        var Fw, Dw;
        const uw = ww.sessionTracking;
        if (!(null === uw || void 0 === uw ? void 0 : uw.enabled)) return void Pw("Session expired.");
        const {
          fetchUserSession: jw,
          storeUserSession: pw
        } = OP(uw), ow = null === (Fw = this.metas.value.session) || void 0 === Fw ? void 0 : Fw.id, Lw = null === (Dw = jw()) || void 0 === Dw ? void 0 : Dw.sessionId;
        Uw && Uw === ow && Uw === Lw ? (BP({
          fetchUserSession: jw,
          storeUserSession: pw
        })({
          forceSessionExtend: !0
        }), Pw("Session expired; created new session.")) : Pw("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Au = () => {
      const ww = window.k6;
      return {
        k6: tP({
          isK6Browser: !0
        }, (null === ww || void 0 === ww ? void 0 : ww.testRunId) && {
          testRunId: null === ww || void 0 === ww ? void 0 : ww.testRunId
        })
      }
    };
    let lu, du;

    function Hu() {
      let {
        generatePageId: ww,
        initialPageMeta: Pw
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Uw = location.href;
        return mw(ww) && lu !== Uw && (lu = Uw, du = ww(location)), {
          page: tP(tP({
            url: Uw
          }, du ? {
            id: du
          } : {}), Pw)
        }
      }
    }

    function qu() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wU,
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Uw = JP;
      return Pw > 0 && (Uw.error = Pw >= 1 ? function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        ww.error(`${Uw.prefix}\n`, ...Fw)
      } : cP, Uw.warn = Pw >= 2 ? function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        ww.warn(`${Uw.prefix}\n`, ...Fw)
      } : cP, Uw.info = Pw >= 3 ? function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        ww.info(`${Uw.prefix}\n`, ...Fw)
      } : cP, Uw.debug = Pw >= 4 ? function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        ww.debug(`${Uw.prefix}\n`, ...Fw)
      } : cP), Uw
    }
    const Mu = "faro",
      mu = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      fu = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Bu(ww) {
      var Pw, Uw, Dw, uw, jw, pw;
      const ow = [],
        Kw = qu(ww.unpatchedConsole, ww.internalLoggerLevel);
      ww.transports ? ((ww.url || ww.apiKey) && Kw.error('if "transports" is defined, "url" and "apiKey" should not be defined'), ow.push(...ww.transports)) : ww.url ? ow.push(new au({
        url: ww.url,
        apiKey: ww.apiKey,
        requestCompression: ww.requestCompression
      })) : Kw.error('either "url" or "transports" must be defined');
      const {
        dedupe: tw = !0,
        eventDomain: ew = Fw,
        globalObjectKey: Qw = Mu,
        instrumentations: hw = RD(),
        internalLoggerLevel: Ew = VP,
        isolate: Zw = !1,
        logArgsSerializer: gw = zU,
        metas: Ww = Yu(ww),
        paused: nw = !1,
        preventGlobalExposure: sw = !1,
        unpatchedConsole: aw = wU,
        url: Aw,
        experimental: lw
      } = ww, dw = eu(ww, fu), Hw = null !== (Pw = null === lw || void 0 === lw ? void 0 : lw.trackNavigation) && void 0 !== Pw && Pw, qw = {
        dataAttributeName: NF(null !== (Uw = null === (Dw = ww.userActionsInstrumentation) || void 0 === Dw ? void 0 : Dw.dataAttributeName) && void 0 !== Uw ? Uw : rF),
        excludeItem: null === (uw = ww.userActionsInstrumentation) || void 0 === uw ? void 0 : uw.excludeItem,
        initialActivityTimeout: bF(null === (jw = ww.userActionsInstrumentation) || void 0 === jw ? void 0 : jw.initialActivityTimeout, 100, (ww => Kw.warn(ww)))
      };
      return tP(tP({}, dw), {}, {
        batching: tP(tP({}, mu), ww.batching),
        dedupe: tw,
        globalObjectKey: Qw,
        instrumentations: zu(hw, ww),
        internalLoggerLevel: Ew,
        isolate: Zw,
        logArgsSerializer: gw,
        metas: Ww,
        parseStacktrace: ZU,
        paused: nw,
        preventGlobalExposure: sw,
        transports: ow,
        unpatchedConsole: aw,
        eventDomain: ew,
        ignoreUrls: [...null !== (pw = ww.ignoreUrls) && void 0 !== pw ? pw : [], ...Aw ? [Aw] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: tP(tP(tP({}, Lw), ww.sessionTracking), Su({
          trackGeolocation: ww.trackGeolocation,
          sessionTracking: ww.sessionTracking
        })),
        userActionsInstrumentation: qw,
        experimental: {
          trackNavigation: Hw
        }
      })
    }

    function zu(ww, Pw) {
      let {
        experimental: Uw
      } = Pw;
      var Fw;
      const Dw = null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.trackNavigation) && void 0 !== Fw && Fw;
      return ww.filter((ww => !("@grafana/faro-web-sdk:instrumentation-navigation" === ww.name && !Dw)))
    }

    function Yu(ww) {
      var Pw, Uw, Fw;
      const {
        page: Dw,
        generatePageId: uw
      } = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.pageTracking) && void 0 !== Pw ? Pw : {}, jw = [VD, rD, Hu({
        generatePageId: uw,
        initialPageMeta: Dw
      }), ...null !== (Uw = ww.metas) && void 0 !== Uw ? Uw : [], XD];
      return Mw(null === (Fw = window) || void 0 === Fw ? void 0 : Fw.k6) ? [...jw, Au] : jw
    }

    function Su(ww) {
      let {
        trackGeolocation: Pw,
        sessionTracking: Uw
      } = ww;
      var Fw;
      const Dw = {};
      return Hw(Pw) && (Dw.geoLocationTrackingEnabled = Pw), Vw(Dw) ? {} : {
        session: tP(tP({}, null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.session) && void 0 !== Fw ? Fw : {}), {}, {
          overrides: Dw
        })
      }
    }
    const iu = new WeakSet;

    function ku(ww) {
      return iu.add(ww), ww
    }

    function xu(ww, Pw) {
      if (ww.capture) return ku(ww.capture(Pw));
      const Uw = ku(ww.value);
      return null === Pw || void 0 === Pw || Pw(), Uw
    }

    function Gu(ww) {
      const Pw = `__faroBundleId_${ww}`,
        Uw = null === Kw || void 0 === Kw ? void 0 : Kw[Pw];
      if ("string" === typeof Uw && "" !== Uw) return Uw;
      const Fw = "undefined" !== typeof window ? window[Pw] : void 0;
      return "string" === typeof Fw && "" !== Fw ? Fw : void 0
    }

    function vu(ww) {
      var Pw, Uw;
      const Fw = ww.config.app.name,
        Dw = Fw ? function(ww) {
          return null === Kw || void 0 === Kw ? void 0 : Kw[`__faroGitHash_${ww}`]
        }(Fw) : void 0,
        uw = {
          sdk: {
            version: FU,
            name: "faro"
          },
          app: bP({
            bundleId: Fw && Gu(Fw)
          }, void 0 !== Dw ? {
            gitHash: Dw
          } : {})
        },
        jw = null === (Pw = ww.config.sessionTracking) || void 0 === Pw ? void 0 : Pw.session;
      jw && ww.api.setSession(jw), ww.config.app && (uw.app = bP(bP({}, ww.config.app), uw.app)), ww.config.user && (uw.user = ww.config.user), ww.config.view && (uw.view = ww.config.view), ww.metas.add(uw, ...null !== (Uw = ww.config.metas) && void 0 !== Uw ? Uw : [])
    }
    var Cu = class {
      constructor(ww, Pw) {
        var Uw, Fw;
        this.signalBuffer = [], this.itemLimit = null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.itemLimit) && void 0 !== Uw ? Uw : 50, this.sendTimeout = null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.sendTimeout) && void 0 !== Fw ? Fw : 250, this.paused = (null === Pw || void 0 === Pw ? void 0 : Pw.paused) || !1, this.sendFn = ww, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ww) {
        this.paused || (this.signalBuffer.push(ww), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ww) {
        const Pw = new Map;
        return ww.forEach((ww => {
          const Uw = JSON.stringify(ww.meta);
          let Fw = Pw.get(Uw);
          Fw = void 0 === Fw ? [ww] : [...Fw, ww], Pw.set(Uw, Fw)
        })), Array.from(Pw.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ww = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ww).forEach(this.sendFn)
        } catch (Pw) {
          throw this.signalBuffer = [...ww, ...this.signalBuffer], this.trimBufferToLimit(), Pw
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function yu(ww, Pw, Uw, Fw) {
      var Dw;
      Pw.debug("Initializing transports");
      const uw = [];
      let jw = [];
      const pw = ww => {
        let Pw = ww;
        for (const Fw of jw) {
          const ww = Pw.map(Fw).filter(Boolean);
          if (0 === ww.length) return [];
          Pw = Ru(ww, Uw)
        }
        return Pw
      };
      let ow;
      (null === (Dw = Uw.batching) || void 0 === Dw ? void 0 : Dw.enabled) && (ow = new Cu((ww => {
        const Uw = pw(ww);
        if (0 !== Uw.length)
          for (const Fw of uw) Pw.debug(`Transporting item using ${Fw.name}\n`, Uw), Fw.isBatched() && Fw.send(Uw)
      }), {
        sendTimeout: Uw.batching.sendTimeout,
        itemLimit: Uw.batching.itemLimit,
        paused: Uw.paused
      }));
      return {
        add: function() {
          Pw.debug("Adding transports");
          for (var Dw = arguments.length, jw = new Array(Dw), pw = 0; pw < Dw; pw++) jw[pw] = arguments[pw];
          jw.forEach((Dw => {
            Pw.debug(`Adding "${Dw.name}" transport`), uw.some((ww => ww === Dw)) ? Pw.warn(`Transport ${Dw.name} is already added`) : (Dw.unpatchedConsole = ww, Dw.internalLogger = Pw, Dw.config = Uw, Dw.metas = Fw, uw.push(Dw))
          }))
        },
        addBeforeSendHooks: function() {
          Pw.debug("Adding beforeSendHooks\n", jw);
          for (var ww = arguments.length, Uw = new Array(ww), Fw = 0; Fw < ww; Fw++) Uw[Fw] = arguments[Fw];
          Uw.forEach((ww => {
            ww && jw.push(ww)
          }))
        },
        getBeforeSendHooks: () => [...jw],
        execute: ww => {
          var Dw;
          if (!Uw.paused && yP(Fw).shouldCapture()) {
            if (tw = ww.meta, !iu.has(tw)) {
              var jw, Lw, Kw;
              const Pw = null === (jw = Fw.value.session) || void 0 === jw ? void 0 : jw.id,
                Dw = xu(Fw);
              if (Uw.paused) return;
              const uw = bP({}, ww.meta);
              (null === (Lw = uw.session) || void 0 === Lw ? void 0 : Lw.id) === Pw && (null === (Kw = Dw.session) || void 0 === Kw ? void 0 : Kw.id) !== Pw && (void 0 === Dw.session ? delete uw.session : uw.session = Dw.session), ww = bP(bP({}, ww), {}, {
                meta: ku(uw)
              })
            }
            var tw;
            (null === (Dw = Uw.batching) || void 0 === Dw ? void 0 : Dw.enabled) && (null === ow || void 0 === ow || ow.addItem(ww)), (ww => {
              var Fw;
              if ((null === (Fw = Uw.batching) || void 0 === Fw ? void 0 : Fw.enabled) && uw.every((ww => ww.isBatched()))) return;
              const [Dw] = pw([ww]);
              if (void 0 !== Dw)
                for (const pw of uw) {
                  var jw;
                  Pw.debug(`Transporting item using ${pw.name}\n`, Dw), pw.isBatched() ? (null === (jw = Uw.batching) || void 0 === jw ? void 0 : jw.enabled) || pw.send([Dw]) : pw.send(Dw)
                }
            })(ww)
          }
        },
        isPaused: () => Uw.paused,
        pause: () => {
          Pw.debug("Pausing transports"), null === ow || void 0 === ow || ow.pause(), Uw.paused = !0
        },
        remove: function() {
          Pw.debug("Removing transports");
          for (var ww = arguments.length, Uw = new Array(ww), Fw = 0; Fw < ww; Fw++) Uw[Fw] = arguments[Fw];
          Uw.forEach((ww => {
            Pw.debug(`Removing "${ww.name}" transport`);
            const Uw = uw.indexOf(ww); - 1 !== Uw ? uw.splice(Uw, 1) : Pw.warn(`Transport "${ww.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ww = arguments.length, Uw = new Array(ww), Fw = 0; Fw < ww; Fw++) Uw[Fw] = arguments[Fw];
          Pw.debug("Removing beforeSendHooks"), jw = jw.filter((ww => !Uw.includes(ww)))
        },
        get transports() {
          return [...uw]
        },
        unpause: () => {
          Pw.debug("Unpausing transports"), null === ow || void 0 === ow || ow.start(), Uw.paused = !1
        }
      }
    }

    function Ru(ww, Pw) {
      if (Pw.preserveOriginalError)
        for (const Uw of ww) "exception" === Uw.type && delete Uw.payload.originalError;
      return ww
    }
    let Ou = wU;

    function cu(ww) {
      var Pw;
      return Ou = null !== (Pw = ww.unpatchedConsole) && void 0 !== Pw ? Pw : Ou, Ou
    }
    let Tu, Ju = JP;

    function Vu(ww, Pw) {
      return Ju = qu(ww, Pw.internalLoggerLevel), Ju
    }

    function ru(ww) {
      let {
        internalLogger: Pw,
        config: Uw,
        metas: Fw,
        transports: Dw,
        tracesApi: uw,
        userActionsApi: jw
      } = ww;
      var pw;
      Pw.debug("Initializing exceptions API");
      let ow = null;
      Tu = null !== (pw = Uw.parseStacktrace) && void 0 !== pw ? pw : Tu;
      const Lw = ww => {
          Pw.debug("Changing stacktrace parser"), Tu = null !== ww && void 0 !== ww ? ww : Tu
        },
        {
          ignoreErrors: Kw = [],
          preserveOriginalError: tw
        } = Uw;
      return Lw(Uw.parseStacktrace), {
        changeStacktraceParser: Lw,
        getStacktraceParser: () => Tu,
        pushError: function(ww) {
          let {
            skipDedupe: pw,
            stackFrames: Lw,
            type: ew,
            context: Qw,
            spanContext: hw,
            timestampOverwriteMs: Ew,
            originalError: Zw,
            fingerprint: gw,
            fatal: Ww
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ww, Pw) {
              const {
                message: Uw,
                name: Fw,
                stack: Dw
              } = Pw;
              return uw = ww, jw = Uw + " " + Fw + " " + Dw, uw.some((ww => Aw(ww) ? jw.includes(ww) : !!jw.match(ww)));
              var uw, jw
            }(Kw, null !== Zw && void 0 !== Zw ? Zw : ww)) try {
            var nw, sw;
            if (!yP(Fw).shouldCapture()) return;
            const Kw = xP(bP(bP({}, function(ww) {
                let Pw = ww.cause;
                xw(Pw) ? Pw = ww.cause.toString() : null !== Pw && (Mw(ww.cause) || fw(ww.cause)) ? Pw = kP(ww.cause) : null != Pw && (Pw = ww.cause.toString());
                return null == Pw ? {} : {
                  cause: Pw
                }
              }(null !== Zw && void 0 !== Zw ? Zw : ww)), null !== Qw && void 0 !== Qw ? Qw : {})),
              Aw = bP(bP(bP(bP({
                type: ew || ww.name || "Error",
                value: ww.message,
                timestamp: Ew ? ZP(Ew) : EP(),
                trace: hw ? {
                  trace_id: hw.traceId,
                  span_id: hw.spanId
                } : uw.getTraceContext()
              }, Vw(Kw) ? {} : {
                context: Kw
              }), tw ? {
                originalError: Zw
              } : {}), gw ? {
                fingerprint: gw
              } : {}), void 0 !== Ww ? {
                fatal: Ww
              } : {});
            Lw = null !== (nw = Lw) && void 0 !== nw ? nw : ww.stack ? null === Tu || void 0 === Tu ? void 0 : Tu(ww).frames : void 0, (null === Lw || void 0 === Lw ? void 0 : Lw.length) && (Aw.stacktrace = {
              frames: Lw
            });
            const lw = {
              type: Aw.type,
              value: Aw.value,
              stacktrace: Aw.stacktrace,
              context: Aw.context,
              fingerprint: Aw.fingerprint,
              fatal: null !== (sw = Aw.fatal) && void 0 !== sw && sw
            };
            if (!pw && Uw.dedupe && !aw(ow) && nP(lw, ow)) return void Pw.debug("Skipping error push because it is the same as the last one\n", Aw);
            const dw = ow,
              Hw = xu(Fw);
            if (ow !== dw && !pw && Uw.dedupe && nP(lw, ow)) return;
            ow = lw;
            const qw = {
              meta: Hw,
              payload: Aw,
              type: "exception"
            };
            Pw.debug("Pushing exception\n", qw), lD(jw.getActiveUserAction(), qw) || Dw.execute(qw)
          } catch (lw) {
            Pw.error("Error pushing event", lw)
          }
        }
      }
    }

    function Iu(ww, Pw, Uw, Fw, Dw) {
      Pw.debug("Initializing API");
      let uw = null;
      const jw = function(ww) {
          let {
            transports: Pw,
            internalLogger: Uw,
            config: Fw,
            pushEvent: Dw
          } = ww;
          var uw;
          const jw = null === (uw = Fw.userActionsInstrumentation) || void 0 === uw ? void 0 : uw.excludeItem;
          let pw;
          const ow = () => pw;
          return {
            startUserAction: (ww, Fw, uw) => {
              if (void 0 === ow()) {
                const Uw = new aD({
                  name: ww,
                  transports: Pw,
                  attributes: Fw,
                  trigger: (null === uw || void 0 === uw ? void 0 : uw.triggerName) || "faroApiCall",
                  importance: (null === uw || void 0 === uw ? void 0 : uw.importance) || nD.Normal,
                  trackUserActionsExcludeItem: jw,
                  pushEvent: Dw
                });
                return Uw.filter((ww => [3, 2].includes(ww))).first().subscribe((() => {
                  pw = void 0
                })), AD.notify({
                  type: WD,
                  userAction: Uw,
                  initialActivityTimeout: null === uw || void 0 === uw ? void 0 : uw.initialActivityTimeout
                }), pw = Uw, pw
              }
              Uw.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: ow
          }
        }({
          transports: Dw,
          config: Uw,
          internalLogger: Pw,
          pushEvent: (ww, Uw, Fw, Dw) => {
            uw ? uw(ww, Uw, Fw, Dw) : Pw.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ww,
              attributes: Uw,
              domain: Fw,
              options: Dw
            })
          }
        }),
        pw = function(ww, Pw, Uw, Fw, Dw) {
          let uw;
          return Pw.debug("Initializing traces API"), {
            getOTEL: () => uw,
            getTraceContext: () => {
              const ww = null === uw || void 0 === uw ? void 0 : uw.trace.getSpanContext(uw.context.active());
              return ww ? {
                trace_id: ww.traceId,
                span_id: ww.spanId
              } : void 0
            },
            initOTEL: (ww, Uw) => {
              Pw.debug("Initializing OpenTelemetry"), uw = {
                trace: ww,
                context: Uw
              }
            },
            isOTELInitialized: () => !!uw,
            pushTraces: ww => {
              try {
                if (!yP(Fw).shouldCapture()) return;
                const Uw = {
                  type: "trace",
                  payload: ww,
                  meta: xu(Fw)
                };
                Pw.debug("Pushing trace\n", Uw), Dw.execute(Uw)
              } catch (Uw) {
                Pw.error("Error pushing trace\n", Uw)
              }
            }
          }
        }(0, Pw, 0, Fw, Dw),
        ow = {
          unpatchedConsole: ww,
          internalLogger: Pw,
          userActionsApi: jw,
          config: Uw,
          metas: Fw,
          transports: Dw,
          tracesApi: pw
        },
        Lw = function(ww) {
          let {
            internalLogger: Pw,
            config: Uw,
            metas: Fw,
            transports: Dw,
            tracesApi: uw,
            userActionsApi: jw
          } = ww, pw = null;
          return {
            pushEvent: function(ww, ow, Lw) {
              let {
                skipDedupe: Kw,
                spanContext: tw,
                timestampOverwriteMs: ew,
                customPayloadTransformer: Qw = ww => ww
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!yP(Fw).shouldCapture()) return;
                const hw = xP(ow),
                  Ew = Qw({
                    name: ww,
                    domain: null !== Lw && void 0 !== Lw ? Lw : Uw.eventDomain,
                    attributes: Vw(hw) ? void 0 : hw,
                    timestamp: ew ? ZP(ew) : EP(),
                    trace: tw ? {
                      trace_id: tw.traceId,
                      span_id: tw.spanId
                    } : uw.getTraceContext()
                  }),
                  Zw = {
                    name: Ew.name,
                    attributes: Ew.attributes,
                    domain: Ew.domain
                  };
                if (!Kw && Uw.dedupe && !aw(pw) && nP(Zw, pw)) return void Pw.debug("Skipping event push because it is the same as the last one\n", Ew);
                const gw = pw,
                  Ww = xu(Fw);
                if (pw !== gw && !Kw && Uw.dedupe && nP(Zw, pw)) return;
                pw = Zw;
                const nw = {
                  meta: Ww,
                  payload: Ew,
                  type: "event"
                };
                Pw.debug("Pushing event\n", nw), lD(jw.getActiveUserAction(), nw) || Dw.execute(nw)
              } catch (hw) {
                Pw.error("Error pushing event", hw)
              }
            }
          }
        }(ow);
      return uw = Lw.pushEvent, bP(bP(bP(bP(bP(bP(bP({}, pw), ru(ow)), function(ww) {
        let Pw, Uw, Fw, Dw, {
          internalLogger: uw,
          metas: jw
        } = ww;
        uw.debug("Initializing meta API");
        const pw = ww => {
            Uw && jw.remove(Uw), Uw = {
              user: ww
            }, jw.add(Uw)
          },
          ow = (ww, Uw) => {
            var Fw;
            const Dw = null === Uw || void 0 === Uw ? void 0 : Uw.overrides,
              uw = Dw ? {
                overrides: bP(bP({}, null === Pw || void 0 === Pw || null === (Fw = Pw.session) || void 0 === Fw ? void 0 : Fw.overrides), Dw)
              } : {};
            Pw && jw.remove(Pw), Pw = {
              session: bP(bP({}, Vw(ww) ? void 0 : ww), uw)
            }, jw.add(Pw)
          },
          Lw = (ww, Pw) => {
            yP(jw).notifySessionUpdate({
              type: "replace",
              session: ww,
              overrides: null === Pw || void 0 === Pw ? void 0 : Pw.overrides
            }), ow(ww, Pw)
          },
          Kw = () => jw.value.session,
          tw = () => jw.value.page;
        return {
          setUser: pw,
          resetUser: pw,
          setSession: Lw,
          resetSession: Lw,
          getSession: Kw,
          setView: (ww, Pw) => {
            var Uw;
            if ((null === Pw || void 0 === Pw ? void 0 : Pw.overrides) && (yP(jw).notifySessionUpdate({
                type: "overrides",
                overrides: Pw.overrides
              }), ow(Kw(), {
                overrides: Pw.overrides
              })), (null === Fw || void 0 === Fw || null === (Uw = Fw.view) || void 0 === Uw ? void 0 : Uw.name) === (null === ww || void 0 === ww ? void 0 : ww.name)) return;
            const Dw = Fw;
            Fw = {
              view: ww
            }, jw.add(Fw), Dw && jw.remove(Dw)
          },
          getView: () => jw.value.view,
          setPage: ww => {
            var Pw;
            const Uw = Aw(ww) ? bP(bP({}, null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.page) && void 0 !== Pw ? Pw : tw()), {}, {
              id: ww
            }) : ww;
            Dw && jw.remove(Dw), Dw = {
              page: Uw
            }, jw.add(Dw)
          },
          getPage: tw
        }
      }(ow)), function(ww) {
        let {
          internalLogger: Pw,
          config: Uw,
          metas: Fw,
          transports: Dw,
          tracesApi: uw,
          userActionsApi: jw
        } = ww;
        var pw;
        Pw.debug("Initializing logs API");
        let ow = null;
        const Lw = null !== (pw = Uw.logArgsSerializer) && void 0 !== pw ? pw : zU;
        return {
          pushLog: function(ww) {
            let {
              context: pw,
              level: Kw,
              skipDedupe: tw,
              spanContext: ew,
              timestampOverwriteMs: Qw
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!yP(Fw).shouldCapture()) return;
              const hw = xP(pw),
                Ew = {
                  message: Lw(ww),
                  level: null !== Kw && void 0 !== Kw ? Kw : "log",
                  context: Vw(hw) ? void 0 : hw,
                  timestamp: Qw ? ZP(Qw) : EP(),
                  trace: ew ? {
                    trace_id: ew.traceId,
                    span_id: ew.spanId
                  } : uw.getTraceContext()
                },
                Zw = {
                  message: Ew.message,
                  level: Ew.level,
                  context: Ew.context
                };
              if (!tw && Uw.dedupe && !aw(ow) && nP(Zw, ow)) return void Pw.debug("Skipping log push because it is the same as the last one\n", Ew);
              const gw = ow,
                Ww = xu(Fw);
              if (ow !== gw && !tw && Uw.dedupe && nP(Zw, ow)) return;
              ow = Zw;
              const nw = {
                type: "log",
                payload: Ew,
                meta: Ww
              };
              Pw.debug("Pushing log\n", nw), lD(jw.getActiveUserAction(), nw) || Dw.execute(nw)
            } catch (hw) {
              Pw.error("Error pushing log\n", hw)
            }
          }
        }
      }(ow)), function(ww) {
        let {
          internalLogger: Pw,
          config: Uw,
          metas: Fw,
          transports: Dw,
          tracesApi: uw,
          userActionsApi: jw
        } = ww;
        Pw.debug("Initializing measurements API");
        let pw = null;
        return {
          pushMeasurement: function(ww) {
            let {
              skipDedupe: ow,
              context: Lw,
              spanContext: Kw,
              timestampOverwriteMs: tw
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!yP(Fw).shouldCapture()) return;
              const ew = xP(Lw),
                Qw = bP(bP({}, ww), {}, {
                  trace: Kw ? {
                    trace_id: Kw.traceId,
                    span_id: Kw.spanId
                  } : uw.getTraceContext(),
                  timestamp: tw ? ZP(tw) : EP(),
                  context: Vw(ew) ? void 0 : ew
                }),
                hw = {
                  type: Qw.type,
                  values: Qw.values,
                  context: Qw.context
                };
              if (!ow && Uw.dedupe && !aw(pw) && nP(hw, pw)) return void Pw.debug("Skipping measurement push because it is the same as the last one\n", Qw);
              const Ew = pw,
                Zw = xu(Fw);
              if (pw !== Ew && !ow && Uw.dedupe && nP(hw, pw)) return;
              pw = hw;
              const gw = {
                type: "measurement",
                payload: Qw,
                meta: Zw
              };
              Pw.debug("Pushing measurement\n", gw), lD(jw.getActiveUserAction(), gw) || Dw.execute(gw)
            } catch (ew) {
              Pw.error("Error pushing measurement\n", ew)
            }
          }
        }
      }(ow)), Lw), jw)
    }

    function Xu(ww) {
      const Pw = cu(ww),
        Uw = Vu(Pw, ww);
      if (hw() && !ww.isolate) return void Uw.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Uw.debug("Initializing");
      const Fw = function(ww, Pw) {
          let Uw, Fw = [],
            Dw = [],
            uw = [],
            jw = 0,
            pw = 0;
          const ow = () => Fw.reduce(((ww, Pw) => Object.assign(ww, mw(Pw) ? Pw() : Pw)), {}),
            Lw = () => {
              if (Dw.length) {
                const ww = ow();
                Dw.forEach((Pw => Pw(ww)))
              }
            };
          return {
            add: function() {
              for (var ww = arguments.length, Uw = new Array(ww), Dw = 0; Dw < ww; Dw++) Uw[Dw] = arguments[Dw];
              Pw.debug("Adding metas\n", Uw), Fw.push(...Uw), Lw()
            },
            remove: function() {
              for (var ww = arguments.length, Uw = new Array(ww), Dw = 0; Dw < ww; Dw++) Uw[Dw] = arguments[Dw];
              Pw.debug("Removing metas\n", Uw), Fw = Fw.filter((ww => !Uw.includes(ww))), Lw()
            },
            addListener: ww => {
              Pw.debug("Adding metas listener\n", ww), Dw.push(ww)
            },
            removeListener: ww => {
              Pw.debug("Removing metas listener\n", ww), Dw = Dw.filter((Pw => Pw !== ww))
            },
            capture: ww => {
              var Pw;
              const Fw = void 0 !== Uw,
                Dw = null !== (Pw = Uw) && void 0 !== Pw ? Pw : uw;
              Fw || (Uw = Dw, jw = 0, pw = Dw.length);
              try {
                for (; jw < pw;) {
                  const ww = Dw[jw++];
                  null === ww || void 0 === ww || ww()
                }
                const Pw = ku(ow());
                return null === ww || void 0 === ww || ww(), Pw
              } finally {
                Fw || (Uw = void 0)
              }
            },
            addCaptureListener: ww => {
              uw.push(ww)
            },
            removeCaptureListener: ww => {
              uw = uw.filter((Pw => Pw !== ww))
            },
            get value() {
              return ow()
            }
          }
        }(0, Uw),
        Dw = yu(Pw, Uw, ww, Fw),
        uw = Iu(Pw, Uw, ww, Fw, Dw),
        jw = function(ww, Pw, Uw, Fw, Dw, uw) {
          Pw.debug("Initializing instrumentations");
          const jw = [];
          return {
            add: function() {
              Pw.debug("Adding instrumentations");
              for (var pw = arguments.length, ow = new Array(pw), Lw = 0; Lw < pw; Lw++) ow[Lw] = arguments[Lw];
              ow.forEach((pw => {
                Pw.debug(`Adding "${pw.name}" instrumentation`), jw.some((ww => ww.name === pw.name)) ? Pw.warn(`Instrumentation ${pw.name} is already added`) : (pw.unpatchedConsole = ww, pw.internalLogger = Pw, pw.config = Uw, pw.metas = Fw, pw.transports = Dw, pw.api = uw, jw.push(pw), pw.initialize())
              }))
            },
            get instrumentations() {
              return [...jw]
            },
            remove: function() {
              Pw.debug("Removing instrumentations");
              for (var ww = arguments.length, Uw = new Array(ww), Fw = 0; Fw < ww; Fw++) Uw[Fw] = arguments[Fw];
              Uw.forEach((ww => {
                var Uw, Fw;
                Pw.debug(`Removing "${ww.name}" instrumentation`);
                const Dw = jw.reduce(((Pw, Uw, Fw) => null === Pw && Uw.name === ww.name ? Fw : null), null);
                null !== Dw ? (null === (Uw = (Fw = jw[Dw]).destroy) || void 0 === Uw || Uw.call(Fw), jw.splice(Dw, 1)) : Pw.warn(`Instrumentation "${ww.name}" is not added`)
              }))
            }
          }
        }(Pw, Uw, ww, Fw, Dw, uw),
        pw = Zw(Pw, Uw, ww, Fw, Dw, uw, jw);
      return vu(pw),
        function(ww) {
          ww.transports.add(...ww.config.transports), ww.transports.addBeforeSendHooks(ww.config.beforeSend)
        }(pw),
        function(ww) {
          ww.instrumentations.add(...ww.config.instrumentations)
        }(pw), pw
    }

    function Nu(ww) {
      const Pw = Bu(ww);
      if (Pw) return Xu(Pw)
    }
  },
  9737: function(ww, Pw, Uw) {
    var Fw;
    ! function(Dw, uw) {
      var jw = "function",
        pw = "undefined",
        ow = "object",
        Lw = "string",
        Kw = "major",
        tw = "model",
        ew = "name",
        Qw = "type",
        hw = "vendor",
        Ew = "version",
        Zw = "architecture",
        gw = "console",
        Ww = "mobile",
        nw = "tablet",
        sw = "smarttv",
        aw = "wearable",
        Aw = "embedded",
        lw = "Amazon",
        dw = "Apple",
        Hw = "ASUS",
        qw = "BlackBerry",
        Mw = "Browser",
        mw = "Chrome",
        fw = "Firefox",
        Bw = "Google",
        zw = "Honor",
        Yw = "Huawei",
        Sw = "LG",
        iw = "Microsoft",
        kw = "Motorola",
        xw = "Nvidia",
        Gw = "OnePlus",
        vw = "Opera",
        Cw = "OPPO",
        yw = "Samsung",
        Rw = "Sharp",
        Ow = "Sony",
        Tw = "Xiaomi",
        Jw = "Zebra",
        Vw = "Facebook",
        rw = "Chromium OS",
        Iw = "Mac OS",
        Xw = " Browser",
        Nw = function(ww) {
          for (var Pw = {}, Uw = 0; Uw < ww.length; Uw++) Pw[ww[Uw].toUpperCase()] = ww[Uw];
          return Pw
        },
        bw = function(ww, Pw) {
          return typeof ww === Lw && -1 !== wP(Pw).indexOf(wP(ww))
        },
        wP = function(ww) {
          return ww.toLowerCase()
        },
        PP = function(ww, Pw) {
          if (typeof ww === Lw) return ww = ww.replace(/^\s\s*/, ""), typeof Pw === pw ? ww : ww.substring(0, 500)
        },
        UP = function(ww, Pw) {
          for (var Uw, Fw, Dw, pw, Lw, Kw, tw = 0; tw < Pw.length && !Lw;) {
            var ew = Pw[tw],
              Qw = Pw[tw + 1];
            for (Uw = Fw = 0; Uw < ew.length && !Lw && ew[Uw];)
              if (Lw = ew[Uw++].exec(ww))
                for (Dw = 0; Dw < Qw.length; Dw++) Kw = Lw[++Fw], typeof(pw = Qw[Dw]) === ow && pw.length > 0 ? 2 === pw.length ? typeof pw[1] == jw ? this[pw[0]] = pw[1].call(this, Kw) : this[pw[0]] = pw[1] : 3 === pw.length ? typeof pw[1] !== jw || pw[1].exec && pw[1].test ? this[pw[0]] = Kw ? Kw.replace(pw[1], pw[2]) : uw : this[pw[0]] = Kw ? pw[1].call(this, Kw, pw[2]) : uw : 4 === pw.length && (this[pw[0]] = Kw ? pw[3].call(this, Kw.replace(pw[1], pw[2])) : uw) : this[pw] = Kw || uw;
            tw += 2
          }
        },
        FP = function(ww, Pw) {
          for (var Uw in Pw)
            if (typeof Pw[Uw] === ow && Pw[Uw].length > 0) {
              for (var Fw = 0; Fw < Pw[Uw].length; Fw++)
                if (bw(Pw[Uw][Fw], ww)) return "?" === Uw ? uw : Uw
            } else if (bw(Pw[Uw], ww)) return "?" === Uw ? uw : Uw;
          return Pw.hasOwnProperty("*") ? Pw["*"] : ww
        },
        DP = {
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
        uP = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Ew, [ew, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Ew, [ew, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ew, Ew],
            [/opios[\/ ]+([\w\.]+)/i],
            [Ew, [ew, vw + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Ew, [ew, vw + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Ew, [ew, vw]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Ew, [ew, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Ew, [ew, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ew, Ew],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Ew, [ew, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Ew, [ew, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Ew, [ew, "UC" + Mw]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Ew, [ew, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Ew, [ew, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Ew, [ew, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Ew, [ew, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Ew, [ew, "Smart Lenovo " + Mw]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ew, /(.+)/, "$1 Secure " + Mw], Ew
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Ew, [ew, fw + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Ew, [ew, vw + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Ew, [ew, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Ew, [ew, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Ew, [ew, vw + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Ew, [ew, "MIUI" + Xw]],
            [/fxios\/([\w\.-]+)/i],
            [Ew, [ew, fw]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Ew, [ew, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ew, /(.+)/, "$1Browser"], Ew
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ew, /(.+)/, "$1" + Xw], Ew
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Ew, [ew, yw + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Ew, [ew, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ew, "Sogou Mobile"], Ew
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ew, Ew],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ew],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Ew, ew],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ew, Vw], Ew
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ew, Ew],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Ew, [ew, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Ew, [ew, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Ew, [ew, mw + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ew, mw + " WebView"], Ew
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Ew, [ew, "Android " + Mw]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ew, Ew],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Ew, [ew, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Ew, ew],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ew, [Ew, FP, {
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
            [ew, Ew],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ew, "Netscape"], Ew
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ew, Ew],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Ew, [ew, fw + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ew, [Ew, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ew, [Ew, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Zw, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Zw, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Zw, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Zw, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Zw, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Zw, /ower/, "", wP]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Zw, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Zw, wP]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [tw, [hw, yw],
              [Qw, nw]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [tw, [hw, yw],
              [Qw, Ww]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [tw, [hw, dw],
              [Qw, Ww]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [tw, [hw, dw],
              [Qw, nw]
            ],
            [/(macintosh);/i],
            [tw, [hw, dw]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [tw, [hw, Rw],
              [Qw, Ww]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [tw, [hw, zw],
              [Qw, nw]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [tw, [hw, zw],
              [Qw, Ww]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [tw, [hw, Yw],
              [Qw, nw]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [tw, [hw, Yw],
              [Qw, Ww]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [tw, /_/g, " "],
              [hw, Tw],
              [Qw, nw]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [tw, /_/g, " "],
              [hw, Tw],
              [Qw, Ww]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [tw, [hw, Cw],
              [Qw, Ww]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [tw, [hw, FP, {
                OnePlus: ["304", "403", "203"],
                "*": Cw
              }],
              [Qw, nw]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [tw, [hw, "Vivo"],
              [Qw, Ww]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [tw, [hw, "Realme"],
              [Qw, Ww]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [tw, [hw, kw],
              [Qw, Ww]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [tw, [hw, kw],
              [Qw, nw]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [tw, [hw, Sw],
              [Qw, nw]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [tw, [hw, Sw],
              [Qw, Ww]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [tw, [hw, "Lenovo"],
              [Qw, nw]
            ],
            [/(nokia) (t[12][01])/i],
            [hw, tw, [Qw, nw]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [tw, /_/g, " "],
              [Qw, Ww],
              [hw, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [tw, [hw, Bw],
              [Qw, nw]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [tw, [hw, Bw],
              [Qw, Ww]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [tw, [hw, Ow],
              [Qw, Ww]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [tw, "Xperia Tablet"],
              [hw, Ow],
              [Qw, nw]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [tw, [hw, Gw],
              [Qw, Ww]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [tw, [hw, lw],
              [Qw, nw]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [tw, /(.+)/g, "Fire Phone $1"],
              [hw, lw],
              [Qw, Ww]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [tw, hw, [Qw, nw]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [tw, [hw, qw],
              [Qw, Ww]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [tw, [hw, Hw],
              [Qw, nw]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [tw, [hw, Hw],
              [Qw, Ww]
            ],
            [/(nexus 9)/i],
            [tw, [hw, "HTC"],
              [Qw, nw]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [hw, [tw, /_/g, " "],
              [Qw, Ww]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [tw, [hw, "TCL"],
              [Qw, nw]
            ],
            [/(itel) ((\w+))/i],
            [
              [hw, wP], tw, [Qw, FP, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [tw, [hw, "Acer"],
              [Qw, nw]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [tw, [hw, "Meizu"],
              [Qw, Ww]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [tw, [hw, "Ulefone"],
              [Qw, Ww]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [tw, [hw, "Energizer"],
              [Qw, Ww]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [tw, [hw, "Cat"],
              [Qw, Ww]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [tw, [hw, "Smartfren"],
              [Qw, Ww]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [tw, [hw, "Nothing"],
              [Qw, Ww]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [tw, [hw, "Archos"],
              [Qw, nw]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [tw, [hw, "Archos"],
              [Qw, Ww]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [hw, tw, [Qw, nw]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [hw, tw, [Qw, Ww]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [hw, tw, [Qw, nw]],
            [/(surface duo)/i],
            [tw, [hw, iw],
              [Qw, nw]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [tw, [hw, "Fairphone"],
              [Qw, Ww]
            ],
            [/(u304aa)/i],
            [tw, [hw, "AT&T"],
              [Qw, Ww]
            ],
            [/\bsie-(\w*)/i],
            [tw, [hw, "Siemens"],
              [Qw, Ww]
            ],
            [/\b(rct\w+) b/i],
            [tw, [hw, "RCA"],
              [Qw, nw]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [tw, [hw, "Dell"],
              [Qw, nw]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [tw, [hw, "Verizon"],
              [Qw, nw]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [tw, [hw, "Barnes & Noble"],
              [Qw, nw]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [tw, [hw, "NuVision"],
              [Qw, nw]
            ],
            [/\b(k88) b/i],
            [tw, [hw, "ZTE"],
              [Qw, nw]
            ],
            [/\b(nx\d{3}j) b/i],
            [tw, [hw, "ZTE"],
              [Qw, Ww]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [tw, [hw, "Swiss"],
              [Qw, Ww]
            ],
            [/\b(zur\d{3}) b/i],
            [tw, [hw, "Swiss"],
              [Qw, nw]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [tw, [hw, "Zeki"],
              [Qw, nw]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [hw, "Dragon Touch"], tw, [Qw, nw]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [tw, [hw, "Insignia"],
              [Qw, nw]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [tw, [hw, "NextBook"],
              [Qw, nw]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [hw, "Voice"], tw, [Qw, Ww]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [hw, "LvTel"], tw, [Qw, Ww]
            ],
            [/\b(ph-1) /i],
            [tw, [hw, "Essential"],
              [Qw, Ww]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [tw, [hw, "Envizen"],
              [Qw, nw]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [tw, [hw, "MachSpeed"],
              [Qw, nw]
            ],
            [/\btu_(1491) b/i],
            [tw, [hw, "Rotor"],
              [Qw, nw]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [tw, [hw, xw],
              [Qw, nw]
            ],
            [/(sprint) (\w+)/i],
            [hw, tw, [Qw, Ww]],
            [/(kin\.[onetw]{3})/i],
            [
              [tw, /\./g, " "],
              [hw, iw],
              [Qw, Ww]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [tw, [hw, Jw],
              [Qw, nw]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [tw, [hw, Jw],
              [Qw, Ww]
            ],
            [/smart-tv.+(samsung)/i],
            [hw, [Qw, sw]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [tw, /^/, "SmartTV"],
              [hw, yw],
              [Qw, sw]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [hw, Sw],
              [Qw, sw]
            ],
            [/(apple) ?tv/i],
            [hw, [tw, dw + " TV"],
              [Qw, sw]
            ],
            [/crkey/i],
            [
              [tw, mw + "cast"],
              [hw, Bw],
              [Qw, sw]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [tw, [hw, lw],
              [Qw, sw]
            ],
            [/(shield \w+ tv)/i],
            [tw, [hw, xw],
              [Qw, sw]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [tw, [hw, Rw],
              [Qw, sw]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [tw, [hw, Ow],
              [Qw, sw]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [tw, [hw, Tw],
              [Qw, sw]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [hw, tw, [Qw, sw]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [hw, PP],
              [tw, PP],
              [Qw, sw]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [tw, [Qw, sw]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Qw, sw]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [hw, tw, [Qw, gw]],
            [/droid.+; (shield)( bui|\))/i],
            [tw, [hw, xw],
              [Qw, gw]
            ],
            [/(playstation \w+)/i],
            [tw, [hw, Ow],
              [Qw, gw]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [tw, [hw, iw],
              [Qw, gw]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [tw, [hw, yw],
              [Qw, aw]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [hw, tw, [Qw, aw]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [tw, [hw, Cw],
              [Qw, aw]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [tw, [hw, dw],
              [Qw, aw]
            ],
            [/(opwwe\d{3})/i],
            [tw, [hw, Gw],
              [Qw, aw]
            ],
            [/(moto 360)/i],
            [tw, [hw, kw],
              [Qw, aw]
            ],
            [/(smartwatch 3)/i],
            [tw, [hw, Ow],
              [Qw, aw]
            ],
            [/(g watch r)/i],
            [tw, [hw, Sw],
              [Qw, aw]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [tw, [hw, Jw],
              [Qw, aw]
            ],
            [/droid.+; (glass) \d/i],
            [tw, [hw, Bw],
              [Qw, aw]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [hw, tw, [Qw, aw]],
            [/; (quest( \d| pro)?)/i],
            [tw, [hw, Vw],
              [Qw, aw]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [hw, [Qw, Aw]],
            [/(aeobc)\b/i],
            [tw, [hw, lw],
              [Qw, Aw]
            ],
            [/(homepod).+mac os/i],
            [tw, [hw, dw],
              [Qw, Aw]
            ],
            [/windows iot/i],
            [
              [Qw, Aw]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [tw, [Qw, Ww]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [tw, [Qw, nw]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Qw, nw]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Qw, Ww]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [tw, [hw, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Ew, [ew, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ew, Ew],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Ew, [ew, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ew, Ew],
            [/ladybird\//i],
            [
              [ew, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Ew, ew]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ew, Ew],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ew, [Ew, FP, DP]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Ew, FP, DP],
              [ew, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Ew, /_/g, "."],
              [ew, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ew, Iw],
              [Ew, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Ew, ew],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ew, /(.+)/, "$1 Touch"], Ew
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ew, Ew],
            [/\(bb(10);/i],
            [Ew, [ew, qw]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Ew, [ew, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Ew, [ew, fw + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Ew, [ew, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Ew, [ew, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Ew, [ew, mw + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ew, rw], Ew
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ew, Ew],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ew, "Solaris"], Ew
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ew, Ew]
          ]
        },
        jP = function(ww, Pw) {
          if (typeof ww === ow && (Pw = ww, ww = uw), !(this instanceof jP)) return new jP(ww, Pw).getResult();
          var Uw = typeof Dw !== pw && Dw.navigator ? Dw.navigator : uw,
            Fw = ww || (Uw && Uw.userAgent ? Uw.userAgent : ""),
            gw = Uw && Uw.userAgentData ? Uw.userAgentData : uw,
            sw = Pw ? function(ww, Pw) {
              var Uw = {};
              for (var Fw in ww) Pw[Fw] && Pw[Fw].length % 2 === 0 ? Uw[Fw] = Pw[Fw].concat(ww[Fw]) : Uw[Fw] = ww[Fw];
              return Uw
            }(uP, Pw) : uP,
            aw = Uw && Uw.userAgent == Fw;
          return this.getBrowser = function() {
            var ww, Pw = {};
            return Pw[ew] = uw, Pw[Ew] = uw, UP.call(Pw, Fw, sw.browser), Pw[Kw] = typeof(ww = Pw[Ew]) === Lw ? ww.replace(/[^\d\.]/g, "").split(".")[0] : uw, aw && Uw && Uw.brave && typeof Uw.brave.isBrave == jw && (Pw[ew] = "Brave"), Pw
          }, this.getCPU = function() {
            var ww = {};
            return ww[Zw] = uw, UP.call(ww, Fw, sw.cpu), ww
          }, this.getDevice = function() {
            var ww = {};
            return ww[hw] = uw, ww[tw] = uw, ww[Qw] = uw, UP.call(ww, Fw, sw.device), aw && !ww[Qw] && gw && gw.mobile && (ww[Qw] = Ww), aw && "Macintosh" == ww[tw] && Uw && typeof Uw.standalone !== pw && Uw.maxTouchPoints && Uw.maxTouchPoints > 2 && (ww[tw] = "iPad", ww[Qw] = nw), ww
          }, this.jW = function() {
            var ww = {};
            return ww[ew] = uw, ww[Ew] = uw, UP.call(ww, Fw, sw.engine), ww
          }, this.getOS = function() {
            var ww = {};
            return ww[ew] = uw, ww[Ew] = uw, UP.call(ww, Fw, sw.os), aw && !ww[ew] && gw && gw.platform && "Unknown" != gw.platform && (ww[ew] = gw.platform.replace(/chrome os/i, rw).replace(/macos/i, Iw)), ww
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.jW(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Fw
          }, this.setUA = function(ww) {
            return Fw = typeof ww === Lw && ww.length > 500 ? PP(ww, 500) : ww, this
          }, this.setUA(Fw), this
        };
      jP.VERSION = "1.0.41", jP.BROWSER = Nw([ew, Ew, Kw]), jP.CPU = Nw([Zw]), jP.DEVICE = Nw([tw, hw, Qw, gw, Ww, sw, nw, aw, Aw]), jP.ENGINE = jP.OS = Nw([ew, Ew]), typeof Pw !== pw ? (ww.exports && (Pw = ww.exports = jP), Pw.UAParser = jP) : Uw.amdO ? (Fw = function() {
        return jP
      }.call(Pw, Uw, Pw, ww)) === uw || (ww.exports = Fw) : typeof Dw !== pw && (Dw.UAParser = jP);
      var pP = typeof Dw !== pw && (Dw.jQuery || Dw.Zepto);
      if (pP && !pP.ua) {
        var oP = new jP;
        pP.ua = oP.getResult(), pP.ua.get = function() {
          return oP.getUA()
        }, pP.ua.set = function(ww) {
          oP.setUA(ww);
          var Pw = oP.getResult();
          for (var Uw in Pw) pP.ua[Uw] = Pw[Uw]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);