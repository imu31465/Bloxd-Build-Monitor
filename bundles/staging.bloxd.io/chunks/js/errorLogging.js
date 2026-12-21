export const id = 42;
export const ids = [42];
export const modules = {
  10206: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      BaseExtension: () => Rj,
      BaseInstrumentation: () => jj,
      BaseTransport: () => OY,
      CSPInstrumentation: () => KY,
      ConsoleInstrumentation: () => oj,
      ConsoleTransport: () => rQ,
      EVENT_CLICK: () => dR,
      EVENT_NAVIGATION: () => lR,
      EVENT_ROUTE_CHANGE: () => pR,
      EVENT_SESSION_EXTEND: () => KR,
      EVENT_SESSION_RESUME: () => nR,
      EVENT_SESSION_START: () => qR,
      EVENT_VIEW_CHANGED: () => SR,
      ErrorsInstrumentation: () => Xj,
      FetchTransport: () => lQ,
      InternalLoggerLevel: () => PR,
      LogLevel: () => dj,
      MAX_SESSION_PERSISTENCE_TIME: () => ck,
      NavigationInstrumentation: () => iY,
      Observable: () => Ij,
      PerformanceInstrumentation: () => hr,
      PersistentSessionsManager: () => NR,
      SESSION_EXPIRATION_TIME: () => Qk,
      SESSION_INACTIVITY_TIME: () => wk,
      STORAGE_KEY: () => Yk,
      SessionInstrumentation: () => Yj,
      TransportItemType: () => MY,
      UserActionInstrumentation: () => nY,
      UserActionState: () => LY,
      VERSION: () => rj,
      ViewInstrumentation: () => Jj,
      VolatileSessionsManager: () => vR,
      WebVitalsInstrumentation: () => tr,
      allLogLevels: () => Sj,
      browserMeta: () => hY,
      buildStackFrame: () => Qj,
      captureMetas: () => JQ,
      createInternalLogger: () => aQ,
      createPromiseBuffer: () => EQ,
      createSession: () => eY,
      deepEqual: () => IR,
      defaultEventDomain: () => rk,
      defaultExceptionType: () => aj,
      defaultGlobalObjectKey: () => pQ,
      defaultInternalLoggerLevel: () => hR,
      defaultLogLevel: () => lj,
      faro: () => Lk,
      genShortID: () => BR,
      getCurrentTimestamp: () => LR,
      getDataFromSafariExtensions: () => Ej,
      getIgnoreUrls: () => gk,
      getInternalFaroFromGlobalObject: () => Ck,
      getStackFramesFromError: () => Lj,
      getTransportBody: () => jQ,
      getUrlFromResource: () => Wk,
      getWebInstrumentations: () => VY,
      globalObject: () => Uk,
      initializeFaro: () => OQ,
      internalGlobalObjectKey: () => Ak,
      isArray: () => Fk,
      isBoolean: () => Kk,
      isDomError: () => fk,
      isDomException: () => ik,
      isElement: () => sk,
      isElementDefined: () => Vk,
      isEmpty: () => hk,
      isError: () => Nk,
      isErrorDefined: () => Jk,
      isErrorEvent: () => vk,
      isEvent: () => xk,
      isEventDefined: () => Xk,
      isFunction: () => zk,
      isInstanceOf: () => Ik,
      isInt: () => nk,
      isInternalFaroOnGlobalObject: () => Gk,
      isMap: () => Pk,
      isMapDefined: () => uk,
      isNull: () => lk,
      isNumber: () => qk,
      isObject: () => pk,
      isPrimitive: () => tk,
      isRegExp: () => Hk,
      isString: () => Sk,
      isSymbol: () => ak,
      isSyntheticEvent: () => mk,
      isThenable: () => Zk,
      isToString: () => Bk,
      isTypeof: () => bk,
      isUndefined: () => dk,
      makeCoreConfig: () => HQ,
      noop: () => uR,
      osMeta: () => gY,
      parseStacktrace: () => Dj,
      sdkMeta: () => WY,
      setInternalFaroOnGlobalObject: () => Ek,
      transportItemTypeToBodyKey: () => kQ,
      unknownString: () => xj,
      userActionDataAttribute: () => gr,
      userActionTimeoutDataAttribute: () => er
    });
    const rk = "browser",
      Yk = "com.grafana.faro.session",
      Qk = 144e5,
      wk = 9e5,
      Tk = 1e3,
      ck = wk,
      yk = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: ck
      };
    const Uk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof jk.g ? jk.g : "undefined" !== typeof self ? self : void 0;
    const Ak = "_faroInternal";

    function Ck() {
      return Uk[Ak]
    }

    function Ek(kk) {
      kk.config.isolate ? kk.internalLogger.debug("Skipping registering internal Faro instance on global object") : (kk.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Uk, Ak, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: kk
      }))
    }

    function Gk() {
      return Ak in Uk
    }
    let Lk = {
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

    function Dk(kk, Rk, jk, rk, Yk, Qk, wk) {
      return Rk.debug("Initializing Faro"), Lk = {
          api: Qk,
          config: jk,
          instrumentations: wk,
          internalLogger: Rk,
          metas: rk,
          pause: Yk.pause,
          transports: Yk,
          unpatchedConsole: kk,
          unpause: Yk.unpause
        }, Ek(Lk),
        function(kk) {
          if (kk.config.preventGlobalExposure) kk.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (kk.internalLogger.debug(`Registering public faro reference in the global scope using "${kk.config.globalObjectKey}" key`), kk.config.globalObjectKey in Uk) return void kk.internalLogger.warn(`Skipping global registration due to key "${kk.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Uk, kk.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: kk
            })
          }
        }(Lk), Lk
    }

    function bk(kk, Rk) {
      return typeof kk === Rk
    }

    function Bk(kk, Rk) {
      return Object.prototype.toString.call(kk) === `[object ${Rk}]`
    }

    function Ik(kk, Rk) {
      try {
        return kk instanceof Rk
      } catch (jk) {
        return !1
      }
    }
    const dk = kk => bk(kk, "undefined"),
      lk = kk => bk(kk, "null"),
      Sk = kk => bk(kk, "string"),
      qk = kk => bk(kk, "number") && !isNaN(kk) || bk(kk, "bigint"),
      nk = kk => qk(kk) && Number.isInteger(kk),
      Kk = kk => bk(kk, "boolean"),
      ak = kk => bk(kk, "symbol"),
      pk = kk => !lk(kk) && bk(kk, "object"),
      zk = kk => bk(kk, "function"),
      Fk = kk => Bk(kk, "Array"),
      Hk = kk => Bk(kk, "RegExp"),
      Zk = kk => zk(null === kk || void 0 === kk ? void 0 : kk.then),
      tk = kk => !pk(kk) && !zk(kk),
      Xk = "undefined" !== typeof Event,
      xk = kk => Xk && Ik(kk, Event),
      Jk = "undefined" !== typeof Error,
      Nk = kk => Jk && Ik(kk, Error),
      vk = kk => Bk(kk, "ErrorEvent"),
      fk = kk => Bk(kk, "DOMError"),
      ik = kk => Bk(kk, "DOMException"),
      Vk = "undefined" !== typeof Element,
      sk = kk => Vk && Ik(kk, Element),
      uk = "undefined" !== typeof Map,
      Pk = kk => uk && Ik(kk, Map),
      mk = kk => pk(kk) && "nativeEvent" in kk && "preventDefault" in kk && "stopPropagation" in kk;

    function hk(kk) {
      return null == kk || (Fk(kk) || Sk(kk) ? 0 === kk.length : !!pk(kk) && 0 === Object.keys(kk).length)
    }

    function gk() {
      return Lk.transports.transports.flatMap((kk => kk.getIgnoreUrls()))
    }

    function ek() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return gk().some((Rk => kk && null != kk.match(Rk)))
    }

    function Wk(kk) {
      return Sk(kk) ? kk : kk instanceof URL ? kk.href : !hk(kk) && zk(null === kk || void 0 === kk ? void 0 : kk.toString) ? kk.toString() : void 0
    }
    const Ok = "sessionStorage",
      Mk = "localStorage";

    function kR(kk) {
      try {
        let Rk;
        Rk = window[kk];
        const jk = "__faro_storage_test__";
        return Rk.setItem(jk, jk), Rk.removeItem(jk), !0
      } catch (jk) {
        var Rk;
        return null === (Rk = Lk.internalLogger) || void 0 === Rk || Rk.info(`Web storage of type ${kk} is not available. Reason: ${jk}`), !1
      }
    }

    function RR(kk, Rk) {
      return wR(Rk) ? window[Rk].getItem(kk) : null
    }

    function jR(kk, Rk, jk) {
      if (wR(jk)) try {
        window[jk].setItem(kk, Rk)
      } catch (rk) {}
    }

    function rR(kk, Rk) {
      wR(Rk) && window[Rk].removeItem(kk)
    }
    const YR = kR(Mk),
      QR = kR(Ok);

    function wR(kk) {
      return kk === Mk ? YR : kk === Ok && QR
    }

    function TR(kk) {
      return TR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, TR(kk)
    }

    function cR(kk) {
      var Rk = function(kk, Rk) {
        if ("object" != TR(kk) || !kk) return kk;
        var jk = kk[Symbol.toPrimitive];
        if (void 0 !== jk) {
          var rk = jk.call(kk, Rk || "default");
          if ("object" != TR(rk)) return rk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Rk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == TR(Rk) ? Rk : Rk + ""
    }

    function yR(kk, Rk, jk) {
      return (Rk = cR(Rk)) in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function UR(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function AR(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? UR(Object(jk), !0).forEach((function(Rk) {
          yR(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : UR(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }

    function CR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lk;
      var Rk, jk, rk;
      const Yk = kk.config.sessionTracking,
        Qk = null !== (Rk = null !== (jk = null === Yk || void 0 === Yk || null === (rk = Yk.sampler) || void 0 === rk ? void 0 : rk.call(Yk, {
          metas: kk.metas.value
        })) && void 0 !== jk ? jk : null === Yk || void 0 === Yk ? void 0 : Yk.samplingRate) && void 0 !== Rk ? Rk : 1,
        wk = "number" === typeof Qk ? function(kk) {
          return Math.min(1, Math.max(0, kk))
        }(Qk) : 0;
      if (!(wk > 0)) return !1;
      if (1 === wk) return !0;
      try {
        const kk = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === kk || void 0 === kk ? void 0 : kk.getRandomValues)) {
          const Rk = new Uint32Array(1);
          return kk.getRandomValues(Rk), Rk[0] / Math.pow(2, 32) < wk
        }
      } catch (Tk) {}
      return Math.random() < wk
    }

    function ER() {
      return Date.now()
    }

    function GR() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function LR() {
      return (new Date).toISOString()
    }

    function DR(kk) {
      return new Date(kk).toISOString()
    }
    const bR = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function BR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Rk = new Uint32Array(kk),
        jk = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === jk || void 0 === jk ? void 0 : jk.getRandomValues) jk.getRandomValues(Rk);
      else
        for (let Yk = 0; Yk < kk; Yk++) Rk[Yk] = Math.floor(4294967296 * Math.random());
      let rk = "";
      for (let Yk = 0; Yk < kk; Yk++) rk += bR[Rk[Yk] % 59];
      return rk
    }

    function IR(kk, Rk) {
      if (kk === Rk) return !0;
      if (bk(kk, "number") && isNaN(kk)) return bk(Rk, "number") && isNaN(Rk);
      const jk = Fk(kk),
        rk = Fk(Rk);
      if (jk !== rk) return !1;
      if (jk && rk) {
        const jk = kk.length;
        if (jk !== Rk.length) return !1;
        for (let rk = jk; 0 !== rk--;)
          if (!IR(kk[rk], Rk[rk])) return !1;
        return !0
      }
      const Yk = pk(kk),
        Qk = pk(Rk);
      if (Yk !== Qk) return !1;
      if (kk && Rk && Yk && Qk) {
        const jk = Object.keys(kk),
          rk = Object.keys(Rk);
        if (jk.length !== rk.length) return !1;
        for (let kk of jk)
          if (!rk.includes(kk)) return !1;
        for (let Yk of jk)
          if (!IR(kk[Yk], Rk[Yk])) return !1;
        return !0
      }
      return !1
    }
    const dR = "click",
      lR = "navigation",
      SR = "view_changed",
      qR = "session_start",
      nR = "session_resume",
      KR = "session_extend",
      aR = "service_name_override",
      pR = "route_change";

    function zR() {
      let {
        sessionId: kk,
        started: Rk,
        lastActivity: jk,
        isSampled: rk = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Yk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lk;
      var Qk;
      const wk = ER(),
        Tk = null === (Qk = Yk.config) || void 0 === Qk || null === (Qk = Qk.sessionTracking) || void 0 === Qk ? void 0 : Qk.generateSessionId;
      return null == kk && (kk = "function" === typeof Tk ? Tk() : BR()), {
        sessionId: kk,
        lastActivity: null !== jk && void 0 !== jk ? jk : wk,
        started: null !== Rk && void 0 !== Rk ? Rk : wk,
        isSampled: rk
      }
    }

    function FR(kk) {
      if (null == kk) return !1;
      const Rk = ER();
      return Rk - kk.started < 144e5 && Rk - kk.lastActivity < wk
    }

    function HR(kk) {
      let {
        fetchUserSession: Rk,
        storeUserSession: jk,
        adoptSession: rk,
        updateInterval: Yk = 0
      } = kk, Tk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lk, ck = 0;
      return function() {
        let {
          forceSessionExtend: kk = !1,
          refreshActivity: yk = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Uk, Ak;
        if (!Rk || !jk) return;
        const Ck = ER();
        if (!kk && Ck < ck && ck - Ck <= Yk) return;
        const Ek = Tk.config.sessionTracking,
          Gk = null === Ek || void 0 === Ek ? void 0 : Ek.persistent;
        if (Gk && !YR || !Gk && !QR) return;
        const Lk = Rk();
        if (ck = Math.min(Ck + Yk, (null !== (Uk = null === Lk || void 0 === Lk ? void 0 : Lk.started) && void 0 !== Uk ? Uk : Ck) + Qk, (null !== (Ak = null === Lk || void 0 === Lk ? void 0 : Lk.lastActivity) && void 0 !== Ak ? Ak : Ck) + wk), !1 === kk && FR(Lk)) {
          var Dk;
          yk && jk(AR(AR({}, Lk), {}, {
            lastActivity: Ck
          }));
          const kk = null === (Dk = Tk.metas.value.session) || void 0 === Dk ? void 0 : Dk.id;
          null != rk && null != Lk.sessionMeta && Lk.sessionId !== kk && rk(Lk.sessionMeta)
        } else {
          var bk, Bk, Ik;
          let kk = oR(zR({
            isSampled: CR(Tk)
          }, Tk), Lk, Tk);
          ck = Ck + Yk, jk(kk), null === (bk = Tk.api) || void 0 === bk || bk.setSession(kk.sessionMeta), null === Ek || void 0 === Ek || null === (Bk = Ek.onSessionChange) || void 0 === Bk || Bk.call(Ek, null !== (Ik = null === Lk || void 0 === Lk ? void 0 : Lk.sessionMeta) && void 0 !== Ik ? Ik : null, kk.sessionMeta)
        }
      }
    }

    function ZR(kk) {
      let Rk, {
          fetchUserSession: jk,
          storeUserSession: rk,
          updateInterval: Yk = 0
        } = kk,
        Qk = 0;
      return kk => {
        const wk = ER();
        if (kk === Rk && wk < Qk && Qk - wk <= Yk) return;
        Rk = kk, Qk = wk + Yk;
        const Tk = jk();
        (null === Tk || void 0 === Tk ? void 0 : Tk.sessionId) === kk && FR(Tk) && rk(AR(AR({}, Tk), {}, {
          lastActivity: wk
        }))
      }
    }

    function oR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lk;
      var rk, Yk, Qk, wk, Tk, ck;
      const yk = AR(AR({}, kk), {}, {
          sessionMeta: {
            id: kk.sessionId,
            attributes: XR(AR(AR(AR({}, null === (rk = jk.config.sessionTracking) || void 0 === rk || null === (rk = rk.session) || void 0 === rk ? void 0 : rk.attributes), null !== (Yk = null === (Qk = jk.metas.value.session) || void 0 === Qk ? void 0 : Qk.attributes) && void 0 !== Yk ? Yk : {}), {}, {
              isSampled: kk.isSampled.toString()
            }))
          }
        }),
        Uk = null !== (wk = null === (Tk = jk.metas.value.session) || void 0 === Tk ? void 0 : Tk.overrides) && void 0 !== wk ? wk : null === Rk || void 0 === Rk || null === (ck = Rk.sessionMeta) || void 0 === ck ? void 0 : ck.overrides;
      hk(Uk) || (yk.sessionMeta.overrides = Uk);
      const Ak = null === Rk || void 0 === Rk ? void 0 : Rk.sessionId;
      return null != Ak && (yk.sessionMeta.attributes.previousSession = Ak), yk
    }

    function tR(kk) {
      let {
        fetchUserSession: Rk,
        storeUserSession: jk
      } = kk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lk, Yk = !1;
      return function(kk) {
        if (Yk) return;
        const Qk = kk.session,
          wk = Rk();
        let Tk = null === Qk || void 0 === Qk ? void 0 : Qk.id;
        const ck = null === Qk || void 0 === Qk ? void 0 : Qk.attributes,
          yk = null === Qk || void 0 === Qk ? void 0 : Qk.overrides,
          Uk = null === wk || void 0 === wk ? void 0 : wk.sessionMeta,
          Ak = null === Uk || void 0 === Uk ? void 0 : Uk.overrides,
          Ck = !!yk && !IR(yk, Ak),
          Ek = !!ck && !IR(ck, null === Uk || void 0 === Uk ? void 0 : Uk.attributes);
        if (Qk && Tk !== (null === wk || void 0 === wk ? void 0 : wk.sessionId) || Ek || Ck) {
          var Gk, Lk;
          const kk = null != wk && Tk === wk.sessionId,
            Rk = oR(kk ? wk : zR({
              sessionId: Tk,
              isSampled: CR(rk)
            }, rk), wk, rk),
            Qk = null === wk || void 0 === wk || null === (Gk = wk.sessionMeta) || void 0 === Gk || null === (Gk = Gk.attributes) || void 0 === Gk ? void 0 : Gk.previousSession;
          kk && null != Qk && Qk !== Rk.sessionId && (Rk.sessionMeta.attributes.previousSession = Qk), (null === (Lk = Rk.sessionMeta.attributes) || void 0 === Lk ? void 0 : Lk.previousSession) === Rk.sessionId && delete Rk.sessionMeta.attributes.previousSession, jk(Rk),
            function(kk, Rk) {
              let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Yk, Qk, wk;
              if (!Rk) return;
              const Tk = jk.serviceName,
                ck = null !== (Yk = null !== (Qk = rk.serviceName) && void 0 !== Qk ? Qk : null === (wk = kk.metas.value.app) || void 0 === wk ? void 0 : wk.name) && void 0 !== Yk ? Yk : "";
              Tk && Tk !== ck && kk.api.pushEvent(aR, {
                serviceName: Tk,
                previousServiceName: ck
              })
            }(rk, Ck, yk, Ak), Yk = !0;
          try {
            rk.api.setSession(Rk.sessionMeta)
          } finally {
            Yk = !1
          }
        }
      }
    }

    function XR(kk) {
      const Rk = {};
      for (const jk of Object.keys(kk)) {
        const rk = kk[jk];
        void 0 !== rk && (Rk[jk] = rk)
      }
      return Rk
    }

    function xR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== kk && void 0 !== kk ? kk : {}, function() {
        const kk = new WeakSet;
        return function(Rk, jk) {
          if (pk(jk) && null !== jk) {
            if (kk.has(jk)) return null;
            kk.add(jk)
          }
          return jk
        }
      }())
    }

    function JR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Rk = {};
      for (const [jk, rk] of Object.entries(kk)) Rk[jk] = pk(rk) && null !== rk ? xR(rk) : String(rk);
      return Rk
    }
    var NR = class kk {
      constructor() {
        var Rk = this;
        let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lk;
        this.context = jk, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = kk => {
          this.adopting = !0;
          try {
            var Rk;
            null === (Rk = this.context.api) || void 0 === Rk || Rk.setSession(kk)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Rk.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = ZR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Tk
        }), this.updateUserSession = HR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Tk
        }, jk), this.init()
      }
      static removeUserSession() {
        rR(Yk, kk.storageTypeLocal)
      }
      static storeUserSession(Rk) {
        jR(Yk, xR(Rk), kk.storageTypeLocal)
      }
      static fetchUserSession() {
        const Rk = RR(Yk, kk.storageTypeLocal);
        return Rk ? JSON.parse(Rk) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const Rk = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            Rk && this.recordActivity(Rk)
          }
        })), this.context.metas.addListener(tR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    NR.storageTypeLocal = Mk;
    var vR = class kk {
      constructor() {
        var Rk = this;
        let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lk;
        this.context = jk, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Rk.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = ZR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Tk
        }), this.updateUserSession = HR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: Tk
        }, jk), this.init()
      }
      static removeUserSession() {
        rR(Yk, kk.storageTypeSession)
      }
      static storeUserSession(Rk) {
        jR(Yk, xR(Rk), kk.storageTypeSession)
      }
      static fetchUserSession() {
        const Rk = RR(Yk, kk.storageTypeSession);
        return Rk ? JSON.parse(Rk) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const Rk = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            Rk && this.recordActivity(Rk)
          }
        })), this.context.metas.addListener(tR({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    vR.storageTypeSession = Ok;
    const fR = new WeakMap;

    function iR(kk) {
      let Rk = fR.get(kk);
      if (!Rk) {
        let jk = [],
          rk = [];
        Rk = {
          addSessionUpdateListener: kk => {
            jk.push(kk)
          },
          removeSessionUpdateListener: kk => {
            jk = jk.filter((Rk => Rk !== kk))
          },
          notifySessionUpdate: kk => {
            jk.forEach((Rk => Rk(kk)))
          },
          shouldCapture: () => rk.every((kk => kk())),
          addCaptureFilter: kk => {
            rk.push(kk)
          },
          removeCaptureFilter: kk => {
            rk = rk.filter((Rk => Rk !== kk))
          }
        }, fR.set(kk, Rk)
      }
      return Rk
    }
    var VR = class {
      constructor(kk, Rk, jk) {
        this.metas = kk, this.transports = Rk, this.onActivate = jk, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = kk => {
          var Rk, jk, rk;
          const Yk = this.pending;
          var Qk, wk;
          if ("overrides" === kk.type) return void(this.pending = {
            reset: null !== (Qk = null === Yk || void 0 === Yk ? void 0 : Yk.reset) && void 0 !== Qk && Qk,
            inheritOverrides: null === (wk = null === Yk || void 0 === Yk ? void 0 : Yk.inheritOverrides) || void 0 === wk || wk,
            session: AR(AR({}, null === Yk || void 0 === Yk ? void 0 : Yk.session), {}, {
              overrides: AR(AR({}, null === Yk || void 0 === Yk ? void 0 : Yk.session.overrides), kk.overrides)
            })
          });
          const Tk = kk.session,
            ck = hk(Tk) || null != Tk && "id" in Tk && !Tk.id,
            yk = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.overrides) && void 0 !== Rk ? Rk : null === Yk || void 0 === Yk ? void 0 : Yk.session.overrides;
          this.pending = {
            reset: ck || !(null === Tk || void 0 === Tk ? void 0 : Tk.id) && null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.reset) && void 0 !== jk && jk,
            inheritOverrides: !(!kk.overrides && void 0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.overrides)) && (null === (rk = null === Yk || void 0 === Yk ? void 0 : Yk.inheritOverrides) || void 0 === rk || rk),
            session: {
              id: null === Tk || void 0 === Tk ? void 0 : Tk.id,
              attributes: (null === Tk || void 0 === Tk ? void 0 : Tk.attributes) && AR({}, Tk.attributes),
              overrides: kk.overrides ? AR(AR({}, null === Yk || void 0 === Yk ? void 0 : Yk.session.overrides), kk.overrides) : yk && AR({}, yk)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var kk, Rk;
        this.waiting = !0, iR(this.metas).addSessionUpdateListener(this.recordUpdate), iR(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (kk = (Rk = this.metas).addCaptureListener) || void 0 === kk || kk.call(Rk, this.activate), this.activate()
      }
      destroy() {
        var kk, Rk;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), iR(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (kk = (Rk = this.metas).removeCaptureListener) || void 0 === kk || kk.call(Rk, this.activate), iR(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function sR(kk) {
      return (null === kk || void 0 === kk ? void 0 : kk.persistent) ? NR : vR
    }

    function uR() {}
    let PR = function(kk) {
      return kk[kk.OFF = 0] = "OFF", kk[kk.ERROR = 1] = "ERROR", kk[kk.WARN = 2] = "WARN", kk[kk.INFO = 3] = "INFO", kk[kk.VERBOSE = 4] = "VERBOSE", kk
    }({});
    const mR = {
        debug: uR,
        error: uR,
        info: uR,
        prefix: "Faro",
        warn: uR
      },
      hR = 1;

    function gR(kk) {
      return gR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, gR(kk)
    }

    function eR(kk) {
      var Rk = function(kk, Rk) {
        if ("object" != gR(kk) || !kk) return kk;
        var jk = kk[Symbol.toPrimitive];
        if (void 0 !== jk) {
          var rk = jk.call(kk, Rk || "default");
          if ("object" != gR(rk)) return rk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Rk ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == gR(Rk) ? Rk : Rk + ""
    }

    function WR(kk, Rk, jk) {
      return (Rk = eR(Rk)) in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function OR(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function MR(kk) {
      for (var Rk = 1; Rk < arguments.length; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? OR(Object(jk), !0).forEach((function(Rk) {
          WR(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : OR(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }
    const kj = MR({}, console);
    var Rj = class {
        constructor() {
          this.unpatchedConsole = kj, this.internalLogger = mR, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.internalLogger.debug(`${this.name}\n`, ...Rk)
        }
        logInfo() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.internalLogger.info(`${this.name}\n`, ...Rk)
        }
        logWarn() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.internalLogger.warn(`${this.name}\n`, ...Rk)
        }
        logError() {
          for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
          this.internalLogger.error(`${this.name}\n`, ...Rk)
        }
      },
      jj = class extends Rj {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const rj = "2.12.1";
    var Yj = class extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = rj, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(kk) {
        var Rk;
        const jk = kk.session;
        if (jk && jk.id !== (null === (Rk = this.notifiedSession) || void 0 === Rk ? void 0 : Rk.id)) {
          var rk;
          if (this.isAdoptingSession()) return void(this.notifiedSession = jk);
          if (this.notifiedSession && this.notifiedSession.id === (null === (rk = jk.attributes) || void 0 === rk ? void 0 : rk.previousSession)) return this.api.pushEvent(KR, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = jk);
          this.notifiedSession = jk, this.api.pushEvent(qR, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(kk, Rk, jk) {
        const rk = null === jk || void 0 === jk ? void 0 : jk.session;
        let Yk, Qk, wk = kk.fetchUserSession();
        if (Rk.persistent && Rk.maxSessionPersistenceTime && wk) {
          const kk = ER();
          wk.lastActivity < kk - Rk.maxSessionPersistenceTime && (NR.removeUserSession(), wk = null)
        }
        const Tk = FR(wk);
        if ((null === jk || void 0 === jk ? void 0 : jk.reset) || !Tk || (null === rk || void 0 === rk ? void 0 : rk.id) && rk.id !== (null === wk || void 0 === wk ? void 0 : wk.sessionId)) {
          var ck, yk, Uk, Ak, Ck, Ek;
          Qk = zR({
            sessionId: (null === jk || void 0 === jk ? void 0 : jk.reset) ? void 0 : null !== (ck = null === rk || void 0 === rk ? void 0 : rk.id) && void 0 !== ck ? ck : null === (yk = Rk.session) || void 0 === yk ? void 0 : yk.id,
            isSampled: CR(this)
          }, this);
          const kk = Qk.sessionId,
            Gk = jk && Tk ? null === wk || void 0 === wk || null === (Uk = wk.sessionMeta) || void 0 === Uk ? void 0 : Uk.overrides : void 0,
            Lk = Gk ? AR(AR({}, null === (Ak = Rk.session) || void 0 === Ak ? void 0 : Ak.overrides), Gk) : null === (Ck = Rk.session) || void 0 === Ck ? void 0 : Ck.overrides;
          Qk.sessionMeta = AR({
            id: kk,
            attributes: AR({
              isSampled: Qk.isSampled.toString()
            }, null === (Ek = Rk.session) || void 0 === Ek ? void 0 : Ek.attributes)
          }, Lk ? {
            overrides: Lk
          } : {}), Yk = qR
        } else {
          var Gk, Lk;
          const kk = null === wk || void 0 === wk ? void 0 : wk.sessionId;
          Qk = zR({
            sessionId: kk,
            isSampled: wk.isSampled || !1,
            started: null === wk || void 0 === wk ? void 0 : wk.started
          }, this);
          const jk = null === wk || void 0 === wk ? void 0 : wk.sessionMeta,
            rk = AR(AR({}, null === (Gk = Rk.session) || void 0 === Gk ? void 0 : Gk.overrides), null === jk || void 0 === jk ? void 0 : jk.overrides);
          Qk.sessionMeta = AR(AR({}, Rk.session), {}, {
            id: kk,
            attributes: AR(AR(AR({}, null === (Lk = Rk.session) || void 0 === Lk ? void 0 : Lk.attributes), null === jk || void 0 === jk ? void 0 : jk.attributes), {}, {
              isSampled: Qk.isSampled.toString()
            }),
            overrides: rk
          }), Yk = nR
        }
        var Dk;
        if (rk && (Qk.sessionMeta = AR(AR({}, Qk.sessionMeta), {}, {
            attributes: AR(AR(AR({}, null === (Dk = Qk.sessionMeta) || void 0 === Dk ? void 0 : Dk.attributes), rk.attributes), {}, {
              isSampled: Qk.isSampled.toString()
            })
          }), rk.overrides)) {
          const kk = (null === jk || void 0 === jk ? void 0 : jk.inheritOverrides) ? AR(AR({}, Qk.sessionMeta.overrides), rk.overrides) : rk.overrides;
          Object.keys(kk).length > 0 ? Qk.sessionMeta.overrides = kk : delete Qk.sessionMeta.overrides
        }
        return {
          initialSession: Qk,
          lifecycleType: Yk
        }
      }
      registerBeforeSendHook(kk) {
        var Rk;
        this.beforeSendHook = Rk => {
          var jk, rk;
          const Yk = null === (jk = Rk.meta.session) || void 0 === jk ? void 0 : jk.id;
          Yk && !this.transports.isPaused() && kk(Yk);
          const Qk = null === (rk = Rk.meta.session) || void 0 === rk ? void 0 : rk.attributes;
          if (Qk && "true" === (null === Qk || void 0 === Qk ? void 0 : Qk.isSampled)) {
            var wk;
            let kk = JSON.parse(JSON.stringify(Rk));
            const jk = null === (wk = kk.meta.session) || void 0 === wk ? void 0 : wk.attributes;
            var Tk;
            if (null === jk || void 0 === jk || delete jk.isSampled, 0 === Object.keys(null !== jk && void 0 !== jk ? jk : {}).length) null === (Tk = kk.meta.session) || void 0 === Tk || delete Tk.attributes;
            return kk
          }
          return null
        }, null === (Rk = this.transports) || void 0 === Rk || Rk.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var kk;
        this.logDebug("init session instrumentation");
        const Rk = document.prerendering;
        var jk;
        if ((null === (kk = this.config.sessionTracking) || void 0 === kk ? void 0 : kk.enabled) && (Rk || this.prerenderSession)) return null !== (jk = this.prerenderSession) && void 0 !== jk || (this.prerenderSession = new VR(this.metas, this.transports, (kk => {
          this.prerenderSession = void 0, this.initializeSession(kk)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(kk) {
        const Rk = this.config.sessionTracking;
        if (null === Rk || void 0 === Rk ? void 0 : Rk.enabled) {
          var jk, rk;
          const Yk = sR(Rk),
            Qk = new Yk(this);
          this.isAdoptingSession = Qk.isAdopting, this.registerBeforeSendHook(Qk.recordActivity);
          const {
            initialSession: wk,
            lifecycleType: Tk
          } = this.createInitialSession(Yk, Rk, kk);
          Yk.storeUserSession(wk);
          const ck = wk.sessionMeta;
          this.notifiedSession = ck, this.api.setSession(ck), this.captureListener = () => {
            this.transports.isPaused() || Qk.updateSession({
              refreshActivity: !1
            })
          }, null === (jk = (rk = this.metas).addCaptureListener) || void 0 === jk || jk.call(rk, this.captureListener), Tk === qR && this.api.pushEvent(qR, {}, void 0, {
            skipDedupe: !0
          }), Tk === nR && this.api.pushEvent(nR, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var kk, Rk, jk;
        (null === (kk = this.prerenderSession) || void 0 === kk || kk.destroy(), this.captureListener) && (null === (Rk = (jk = this.metas).removeCaptureListener) || void 0 === Rk || Rk.call(jk, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Qj(kk, Rk, jk, rk) {
      const Yk = {
        filename: kk || document.location.href,
        function: Rk || "?"
      };
      return void 0 !== jk && (Yk.lineno = jk), void 0 !== rk && (Yk.colno = rk), Yk
    }
    const wj = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Tj = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      cj = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      yj = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Uj = "safari-extension",
      Aj = "safari-web-extension",
      Cj = /Minified React error #\d+;/i;

    function Ej(kk, Rk) {
      const jk = null === kk || void 0 === kk ? void 0 : kk.includes(Uj),
        rk = !jk && (null === kk || void 0 === kk ? void 0 : kk.includes("safari-web-extension"));
      return jk || rk ? [(null === kk || void 0 === kk ? void 0 : kk.includes("@")) ? kk.split("@")[0] : kk, jk ? `${Uj}:${Rk}` : `${Aj}:${Rk}`] : [kk, Rk]
    }
    const Gj = 1024;

    function Lj(kk) {
      let Rk = [];
      kk.stacktrace ? Rk = kk.stacktrace.split("\n").filter(((kk, Rk) => Rk % 2 === 0)) : kk.stack && (Rk = kk.stack.split("\n"));
      const jk = Rk.reduce(((Rk, jk, rk) => {
        if (jk.length > Gj) return Rk;
        let Yk, Qk, wk, Tk, ck;
        if (Yk = wj.exec(jk)) {
          if (Qk = Yk[1], wk = Yk[2], Tk = Yk[3], ck = Yk[4], null === wk || void 0 === wk ? void 0 : wk.startsWith("eval")) {
            const kk = Tj.exec(wk);
            kk && (wk = kk[1], Tk = kk[2], ck = kk[3])
          }
          wk = (null === wk || void 0 === wk ? void 0 : wk.startsWith("address at ")) ? wk.substring(11) : wk, [Qk, wk] = Ej(Qk, wk)
        } else if (Yk = cj.exec(jk)) {
          if (Qk = Yk[1], wk = Yk[3], Tk = Yk[4], ck = Yk[5], wk && wk.includes(" > eval")) {
            const kk = yj.exec(wk);
            kk && (Qk = Qk || "eval", wk = kk[1], Tk = kk[2])
          } else 0 === rk && !ck && qk(kk.columnNumber) && (ck = String(kk.columnNumber + 1));
          [Qk, wk] = Ej(Qk, wk)
        }
        return (wk || Qk) && Rk.push(Qj(wk, Qk, Tk ? Number(Tk) : void 0, ck ? Number(ck) : void 0)), Rk
      }), []);
      return Cj.test(kk.message) ? jk.slice(1) : jk
    }

    function Dj(kk) {
      return {
        frames: Lj(kk)
      }
    }
    const bj = "http-request-start",
      Bj = "http-request-end";
    var Ij = class kk {
      constructor() {
        this.subscribers = []
      }
      subscribe(kk) {
        return this.subscribers.push(kk), {
          unsubscribe: () => this.unsubscribe(kk)
        }
      }
      unsubscribe(kk) {
        this.subscribers = this.subscribers.filter((Rk => Rk !== kk))
      }
      notify(kk) {
        this.subscribers.forEach((Rk => Rk(kk)))
      }
      first() {
        const Rk = new kk,
          jk = kk => {
            Rk.notify(kk), rk.unsubscribe()
          },
          rk = this.subscribe(jk),
          Yk = Rk.unsubscribe.bind(Rk);
        return this.withUnsubscribeOverride(Rk, Yk, jk)
      }
      takeWhile(Rk) {
        const jk = new kk,
          rk = kk => {
            Rk(kk) ? jk.notify(kk) : jk.unsubscribe(rk)
          };
        this.subscribe(rk);
        const Yk = jk.unsubscribe.bind(jk);
        return this.withUnsubscribeOverride(jk, Yk, rk)
      }
      filter(Rk) {
        const jk = new kk,
          rk = kk => {
            Rk(kk) && jk.notify(kk)
          };
        this.subscribe(rk);
        const Yk = jk.unsubscribe.bind(jk);
        return this.withUnsubscribeOverride(jk, Yk, rk)
      }
      merge() {
        const Rk = new kk,
          jk = [];
        for (var rk = arguments.length, Yk = new Array(rk), Qk = 0; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
        Yk.forEach((kk => {
          const rk = kk.subscribe((kk => {
            Rk.notify(kk)
          }));
          jk.push(rk)
        }));
        const wk = Rk.unsubscribeAll.bind(Rk);
        return Rk.unsubscribe = () => {
          jk.forEach((kk => kk.unsubscribe())), wk()
        }, Rk
      }
      withUnsubscribeOverride(kk, Rk, jk) {
        return kk.unsubscribe = kk => {
          Rk(kk), this.unsubscribe(jk)
        }, kk
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let dj = function(kk) {
      return kk.TRACE = "trace", kk.DEBUG = "debug", kk.INFO = "info", kk.LOG = "log", kk.WARN = "warn", kk.ERROR = "error", kk
    }({});
    const lj = "log",
      Sj = ["trace", "debug", "info", "log", "warn", "error"];
    let qj, nj = !1;
    const Kj = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      aj = "Error",
      pj = kk => kk.map((kk => pk(kk) ? xR(kk) : String(kk))).join(" ");

    function zj(kk) {
      let Rk, jk, rk, Yk, Qk = [];
      if (vk(kk) && kk.error) Rk = kk.error.message, jk = kk.error.name, Qk = Lj(kk.error);
      else if ((rk = fk(kk)) || ik(kk)) {
        const {
          name: Yk,
          message: Qk
        } = kk;
        jk = null !== Yk && void 0 !== Yk ? Yk : rk ? "DOMError" : "DOMException", Rk = Qk ? `${jk}: ${Qk}` : jk
      } else Nk(kk) ? (jk = kk.name, Rk = kk.message, Qk = Lj(kk)) : (pk(kk) || (Yk = xk(kk))) && (jk = Yk ? kk.constructor.name : void 0, Rk = `Non-Error exception captured with keys: ${Object.keys(kk)}`);
      return [Rk, jk, Qk]
    }

    function Fj(kk) {
      const [Rk, jk, rk, Yk, Qk] = kk;
      let wk, Tk, ck = [];
      const yk = Sk(Rk),
        Uk = Qj(jk, "?", rk, Yk);
      return Qk || !yk ? ([wk, Tk, ck] = zj(null !== Qk && void 0 !== Qk ? Qk : Rk), 0 === ck.length && (ck = [Uk])) : yk && ([wk, Tk] = function(kk) {
        var Rk, jk;
        const rk = kk.match(Kj),
          Yk = null !== (Rk = null === rk || void 0 === rk ? void 0 : rk[1]) && void 0 !== Rk ? Rk : aj;
        return [null !== (jk = null === rk || void 0 === rk ? void 0 : rk[2]) && void 0 !== jk ? jk : kk, Yk]
      }(Rk), ck = [Uk]), {
        value: wk,
        type: Tk,
        stackFrames: ck
      }
    }

    function Hj(kk, Rk) {
      return Nk(kk[0]) ? Fj(kk) : {
        value: Rk(kk)
      }
    }
    const Zj = kk => kk.map((kk => {
      try {
        return String(kk)
      } catch (Rk) {
        return ""
      }
    })).join(" ");
    var oj = class kk extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = rj, this.errorSerializer = Zj
      }
      initialize() {
        var Rk, jk;
        const rk = this.config.consoleInstrumentation,
          Yk = (null === rk || void 0 === rk ? void 0 : rk.serializeErrors) || !!(null === rk || void 0 === rk ? void 0 : rk.errorSerializer);
        this.errorSerializer = Yk ? null !== (Rk = null === rk || void 0 === rk ? void 0 : rk.errorSerializer) && void 0 !== Rk ? Rk : pj : Zj;
        const Qk = null !== (jk = null === rk || void 0 === rk ? void 0 : rk.disabledLevels) && void 0 !== jk ? jk : kk.defaultDisabledLevels,
          wk = function(kk) {
            if (qj || (qj = new Ij), !nj) {
              const Rk = null !== kk && void 0 !== kk ? kk : kj;
              Sj.forEach((kk => {
                console[kk] = function() {
                  for (var jk, rk = arguments.length, Yk = new Array(rk), Qk = 0; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
                  qj.notify({
                    type: "console",
                    level: kk,
                    args: Yk
                  }), null === (jk = Rk[kk]) || void 0 === jk || jk.apply(console, Yk)
                }
              })), nj = !0
            }
            return qj
          }(this.unpatchedConsole);
        this.subscription = wk.subscribe((Rk => {
          let {
            level: jk,
            args: Yk
          } = Rk;
          if (!Qk.includes(jk)) try {
            if (jk !== dj.ERROR || (null === rk || void 0 === rk ? void 0 : rk.consoleErrorAsLog))
              if (jk === dj.ERROR && (null === rk || void 0 === rk ? void 0 : rk.consoleErrorAsLog)) {
                const {
                  value: Rk,
                  type: rk,
                  stackFrames: Qk
                } = Hj(Yk, this.errorSerializer);
                this.api.pushLog(Rk ? [kk.consoleErrorPrefix + Rk] : Yk, {
                  level: jk,
                  context: {
                    value: null !== Rk && void 0 !== Rk ? Rk : "",
                    type: null !== rk && void 0 !== rk ? rk : "",
                    stackFrames: (null === Qk || void 0 === Qk ? void 0 : Qk.length) ? pj(Qk) : ""
                  }
                })
              } else this.api.pushLog(Yk, {
                level: jk
              });
            else {
              const {
                value: Rk,
                type: jk,
                stackFrames: rk
              } = Hj(Yk, this.errorSerializer);
              if (Rk && !jk && !rk) return void this.api.pushError(new Error(kk.consoleErrorPrefix + Rk));
              this.api.pushError(new Error(kk.consoleErrorPrefix + Rk), {
                type: jk,
                stackFrames: rk
              })
            }
          } catch (wk) {
            this.logError(wk)
          }
        }))
      }
      destroy() {
        var kk;
        null === (kk = this.subscription) || void 0 === kk || kk.unsubscribe(), this.subscription = void 0
      }
    };
    oj.defaultDisabledLevels = [dj.DEBUG, dj.TRACE, dj.LOG], oj.consoleErrorPrefix = "console.error: ";
    const tj = [];
    var Xj = class extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = rj
      }
      initialize() {
        this.logDebug("Initializing"),
          function(kk) {
            const Rk = window.onerror;
            window.onerror = function() {
              for (var jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
              try {
                const {
                  value: Rk,
                  type: jk,
                  stackFrames: Yk
                } = Fj(rk), Qk = rk[4];
                if (Rk) {
                  const rk = {
                    type: jk,
                    stackFrames: Yk
                  };
                  null != Qk && (rk.originalError = Qk), kk.pushError(new Error(Rk), rk)
                }
              } finally {
                null === Rk || void 0 === Rk || Rk.apply(window, rk)
              }
            }
          }(this.api),
          function(kk) {
            const Rk = Rk => {
              var jk;
              let rk, Yk, Qk = Rk;
              if (Qk.reason) Qk = Rk.reason;
              else if (null === (jk = Rk.detail) || void 0 === jk ? void 0 : jk.reason) {
                var wk;
                Qk = null === (wk = Rk.detail) || void 0 === wk ? void 0 : wk.reason
              }
              let Tk = [];
              tk(Qk) ? (rk = `Non-Error promise rejection captured with value: ${String(Qk)}`, Yk = "UnhandledRejection") : [rk, Yk, Tk] = zj(Qk), rk && kk.pushError(new Error(rk), {
                type: Yk,
                stackFrames: Tk
              })
            };
            window.addEventListener("unhandledrejection", Rk), tj.push(Rk)
          }(this.api)
      }
    };
    const xj = "unknown";
    var Jj = class extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = rj, this.waitingForActivation = !1, this.sendViewChangedEvent = kk => {
          var Rk;
          if (this.waitingForActivation || document.prerendering) return;
          const jk = kk.view;
          if (jk && jk.name !== (null === (Rk = this.notifiedView) || void 0 === Rk ? void 0 : Rk.name)) {
            var rk, Yk, Qk;
            const kk = null !== (rk = null === (Yk = this.notifiedView) || void 0 === Yk ? void 0 : Yk.name) && void 0 !== rk ? rk : xj;
            this.notifiedView = jk, this.api.pushEvent(SR, {
              fromView: kk,
              toView: null !== (Qk = jk.name) && void 0 !== Qk ? Qk : xj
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
    class Nj {
      t;
      o = 0;
      i = [];
      l(kk) {
        if (kk.hadRecentInput) return;
        const Rk = this.i[0],
          jk = this.i.at(-1);
        this.o && Rk && jk && kk.startTime - jk.startTime < 1e3 && kk.startTime - Rk.startTime < 5e3 ? (this.o += kk.value, this.i.push(kk)) : (this.o = kk.value, this.i = [kk]), this.t?.(kk)
      }
    }
    const vj = () => {
        const kk = performance.getEntriesByType("navigation")[0];
        if (kk && kk.responseStart > 0 && kk.responseStart < performance.now()) return kk
      },
      fj = kk => {
        if ("loading" === document.readyState) return "loading";
        const Rk = vj();
        if (Rk) {
          if (kk < Rk.domInteractive) return "loading";
          if (0 === Rk.domContentLoadedEventStart || kk < Rk.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Rk.domComplete || kk < Rk.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      ij = kk => {
        const Rk = kk.nodeName;
        return 1 === kk.nodeType ? Rk.toLowerCase() : Rk.toUpperCase().replace(/^#/, "")
      },
      Vj = kk => {
        let Rk = "";
        try {
          for (; 9 !== kk?.nodeType;) {
            const jk = kk,
              rk = jk.id ? "#" + jk.id : [ij(jk), ...Array.from(jk.classList ?? []).sort()].join(".");
            if (Rk.length + rk.length > 99) return Rk || rk;
            if (Rk = Rk ? rk + ">" + Rk : rk, jk.id) break;
            kk = jk.parentNode
          }
        } catch {}
        return Rk
      },
      sj = new WeakMap;

    function uj(kk, Rk) {
      let jk = sj.get(Rk);
      return jk || (jk = new WeakMap, sj.set(Rk, jk)), jk.get(kk) || jk.set(kk, new Rk), jk.get(kk)
    }
    let Pj = -1;
    const mj = () => Pj,
      hj = kk => {
        addEventListener("pageshow", (Rk => {
          Rk.persisted && (Pj = Rk.timeStamp, kk(Rk))
        }), !0)
      },
      gj = (kk, Rk, jk, rk) => {
        let Yk, Qk;
        return wk => {
          Rk.value >= 0 && (wk || rk) && (Qk = Rk.value - (Yk ?? 0), (Qk || void 0 === Yk) && (Yk = Rk.value, Rk.delta = Qk, Rk.rating = ((kk, Rk) => kk > Rk[1] ? "poor" : kk > Rk[0] ? "needs-improvement" : "good")(Rk.value, jk), kk(Rk)))
        }
      },
      ej = kk => {
        requestAnimationFrame((() => requestAnimationFrame((() => kk()))))
      },
      Wj = () => vj()?.activationStart ?? 0;
    let Oj = -1;
    const Mj = new Set,
      kr = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Rr = kk => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === kk.type)
            for (const kk of Mj) kk();
          isFinite(Oj) || (Oj = "visibilitychange" === kk.type ? kk.timeStamp : 0, removeEventListener("prerenderingchange", Rr, !0))
        }
      },
      jr = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Oj = 1 / 0), Oj < 0) {
          const kk = Wj(),
            Rk = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Rk => "hidden" === Rk.name && Rk.startTime >= kk))?.startTime;
          Oj = Rk ?? kr(), addEventListener("visibilitychange", Rr, !0), addEventListener("prerenderingchange", Rr, !0), hj((() => {
            setTimeout((() => {
              Oj = kr()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Oj
          },
          onHidden(kk) {
            Mj.add(kk)
          }
        }
      },
      rr = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          jk = arguments.length > 2 ? arguments[2] : void 0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Yk = arguments.length > 4 ? arguments[4] : void 0,
          Qk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0;
        const Tk = vj(),
          ck = Tk?.navigationId || 0;
        let yk = "navigate";
        return jk ? yk = jk : mj() >= 0 ? yk = "back-forward-cache" : Tk && (document.prerendering || Wj() > 0 ? yk = "prerender" : document.wasDiscarded ? yk = "restore" : Tk.type && (yk = Tk.type.replace(/_/g, "-"))), {
          name: kk,
          value: Rk,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: yk,
          navigationId: rk || ck,
          navigationInteractionId: Yk,
          navigationURL: Qk || Tk?.name,
          navigationStartTime: wk || 0
        }
      },
      Yr = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const rk = kk.filter((kk => PerformanceObserver.supportedEntryTypes.includes(kk)));
          if (rk.length > 0) {
            const kk = new PerformanceObserver((kk => {
              queueMicrotask((() => {
                const jk = kk.getEntries();
                rk.length > 1 && jk.sort(((kk, Rk) => kk.startTime + kk.duration - (Rk.startTime + Rk.duration))), Rk(jk)
              }))
            }));
            for (const Rk of rk) kk.observe({
              type: Rk,
              buffered: !0,
              ...jk
            });
            return kk
          }
        } catch {}
      },
      Qr = kk => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && kk && kk.reportSoftNavs,
      wr = (kk, Rk) => {
        if (kk.set(Rk.navigationId, Rk), kk.size > 2) {
          const Rk = kk.keys().next().value;
          void 0 !== Rk && kk.delete(Rk)
        }
      },
      Tr = kk => {
        let Rk = !1;
        return () => {
          Rk || (kk(), Rk = !0)
        }
      };
    class cr {
      u
    }
    const yr = kk => {
        document.prerendering ? addEventListener("prerenderingchange", kk, !0) : kk()
      },
      Ur = [1800, 3e3],
      Ar = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = Qr(Rk);
        yr((() => {
          const rk = uj(Rk, cr),
            Yk = jr();
          let Qk, wk = rr("FCP");
          const Tk = Yr(["paint"], (kk => {
            for (const Rk of kk) "first-contentful-paint" === Rk.name && (Tk.disconnect(), Rk.startTime < Yk.firstHiddenTime && (wk.value = Math.max(Rk.startTime - Wj(), 0), wk.entries.push(Rk), wk.navigationId = Rk.navigationId || wk.navigationId, Qk(!0)))
          }));
          Tk && (Qk = gj(kk, wk, Ur, Rk.reportAllChanges), hj((jk => {
            wk = rr("FCP", -1, "back-forward-cache", wk.navigationId, wk.navigationInteractionId, wk.navigationURL, mj()), Qk = gj(kk, wk, Ur, Rk.reportAllChanges), ej((() => {
              wk.value = performance.now() - jk.timeStamp, Qk(!0)
            }))
          }))), jk && Yr(["soft-navigation"], (jk => {
            jk.forEach((jk => {
              rk.u && jk.navigationId && wr(rk.u, jk);
              const Yk = Math.max((jk.presentationTime || jk.paintTime || 0) - jk.startTime, 0);
              wk = rr("FCP", Yk, "soft-navigation", jk.navigationId, jk.interactionId, jk.name, jk.startTime), Qk = gj(kk, wk, Ur, Rk.reportAllChanges), Qk(!0)
            }))
          }), Rk)
        }))
      },
      Cr = [.1, .25],
      Er = kk => kk.find((kk => 1 === kk.node?.nodeType)) || kk[0];
    let Gr = 0,
      Lr = 1 / 0,
      Dr = 0;
    const br = kk => {
      for (const Rk of kk) Rk.interactionId && (Lr = Math.min(Lr, Rk.interactionId), Dr = Math.max(Dr, Rk.interactionId), Gr = Dr ? (Dr - Lr) / 7 + 1 : 0)
    };
    let Br;
    const Ir = () => Br ? Gr : performance.interactionCount ?? 0;
    class dr {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Ir() - this.h
      }
      D() {
        this.h = Ir(), this.v.length = 0, this.p.clear()
      }
      S(kk) {
        const Rk = this.T(),
          jk = Math.min(this.v.length - 1, Math.floor(Rk / 50));
        return !Rk || -1 !== jk || "soft-navigation" !== kk && "back-forward-cache" !== kk ? this.v[jk] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(kk) {
        if (this.m?.(kk), !kk.interactionId) return;
        const Rk = this.v.at(-1);
        let jk = this.p.get(kk.interactionId);
        if (jk || this.v.length < 10 || kk.duration > Rk.k) {
          if (jk ? kk.duration > jk.k ? (jk.entries = [kk], jk.k = kk.duration) : kk.duration === jk.k && kk.startTime === jk.entries[0].startTime && jk.entries.push(kk) : (jk = {
              id: kk.interactionId,
              entries: [kk],
              k: kk.duration
            }, this.p.set(jk.id, jk), this.v.push(jk)), this.v.sort(((kk, Rk) => Rk.k - kk.k)), this.v.length > 10) {
            const kk = this.v.splice(10);
            for (const Rk of kk) this.p.delete(Rk.id)
          }
          this.M?.(jk)
        }
      }
    }
    const lr = kk => {
        const Rk = "requestIdleCallback" in globalThis ? 1e3 : 0,
          jk = globalThis.requestIdleCallback || setTimeout,
          rk = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) kk();
        else {
          const Yk = Tr(kk);
          let Qk = -1;
          const wk = () => {
            rk(Qk), Yk()
          };
          addEventListener("visibilitychange", wk, {
            once: !0,
            capture: !0
          }), Qk = jk((() => {
            removeEventListener("visibilitychange", wk, {
              capture: !0
            }), Yk()
          }), {
            timeout: Rk
          })
        }
      },
      Sr = [200, 500],
      qr = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = uj(Rk = Object.assign({}, Rk), dr);
        let rk = [],
          Yk = [],
          Qk = 0;
        const wk = new WeakMap,
          Tk = new WeakMap;
        let ck = !1;
        const yk = () => {
            ck || (ck = !0, lr(Uk))
          },
          Uk = () => {
            const kk = new Set(jk.v.map((kk => wk.get(kk.entries[0])))),
              Rk = Yk.length - 10;
            Yk = Yk.filter(((jk, rk) => rk >= Rk || kk.has(jk)));
            const Tk = new Set;
            for (const jk of Yk) {
              const kk = Ak(jk.startTime, jk.processingEnd);
              for (const Rk of kk) Tk.add(Rk)
            }
            const yk = rk.length - 10;
            rk = rk.filter(((kk, Rk) => Tk.has(kk) || Rk >= yk && kk.startTime > Qk)), ck = !1
          };
        jk.m = kk => {
          const jk = kk.startTime + kk.duration;
          let rk;
          Qk = Math.max(Qk, kk.processingEnd);
          for (let Qk = Yk.length - 1; Qk >= 0; Qk--) {
            const wk = Yk[Qk];
            if (Math.abs(jk - wk.renderTime) <= 8) {
              rk = wk, rk.startTime = Math.min(kk.startTime, rk.startTime), rk.processingStart = Math.min(kk.processingStart, rk.processingStart), rk.processingEnd = Math.max(kk.processingEnd, rk.processingEnd), Rk.includeProcessedEventEntries && rk.entries.push(kk);
              break
            }
          }
          rk || (rk = {
            startTime: kk.startTime,
            processingStart: kk.processingStart,
            processingEnd: kk.processingEnd,
            renderTime: jk,
            entries: Rk.includeProcessedEventEntries ? [kk] : []
          }, Yk.push(rk)), kk.interactionId && wk.set(kk, rk), yk()
        }, jk.M = kk => {
          if (!Tk.get(kk)) {
            const jk = kk.entries.find((kk => kk.target))?.target;
            if (jk) {
              const rk = Rk.generateTarget?.(jk) ?? Vj(jk);
              Tk.set(kk, rk)
            } else {
              const Rk = kk.entries.find((kk => kk.targetSelector))?.targetSelector;
              Rk && Tk.set(kk, Rk)
            }
          }
        };
        const Ak = (kk, Rk) => {
          const jk = [];
          for (const Yk of rk)
            if (!(Yk.startTime + Yk.duration < kk)) {
              if (Yk.startTime > Rk) break;
              jk.push(Yk)
            } return jk
        };
        Yr(["long-animation-frame"], (kk => {
            rk = rk.concat(kk), yk()
          }), Rk),
          function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const jk = jr();
            yr((() => {
              "interactionCount" in performance || Br || (Br = Yr(["event"], br, {
                durationThreshold: 0
              }));
              let rk, Yk = rr("INP");
              const Qk = uj(Rk, dr),
                wk = (jk, wk, Tk, ck, yk) => {
                  Qk.D(), Yk = rr("INP", -1, jk, wk, Tk, ck, yk), rk = gj(kk, Yk, Sr, Rk.reportAllChanges)
                },
                Tk = () => {
                  const kk = Qk.S(Yk.navigationType);
                  kk && kk.k !== Yk.value && (Yk.value = kk.k, Yk.entries = kk.entries, rk())
                },
                ck = kk => {
                  Tk(), rk(!0), wk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                },
                yk = function(kk) {
                  let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  lr((() => {
                    for (const Rk of kk) "soft-navigation" !== Rk.entryType ? Qk.l(Rk) : ck(Rk);
                    Tk(), Rk && rk(!0)
                  }))
                },
                Uk = ["event", "first-input"];
              Qr(Rk) && Uk.push("soft-navigation");
              const Ak = Yr(Uk, yk, {
                ...Rk,
                durationThreshold: Rk.durationThreshold ?? 40
              });
              rk = gj(kk, Yk, Sr, Rk.reportAllChanges), Ak && (jk.onHidden((() => {
                yk(Ak.takeRecords(), !0)
              })), hj((() => {
                wk("back-forward-cache", Yk.navigationId, Yk.navigationInteractionId, Yk.navigationURL, mj())
              })))
            }))
          }((Rk => {
            kk((kk => {
              if (0 === kk.entries.length) {
                const Rk = kk.navigationStartTime || 0,
                  jk = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: kk.value,
                    loadState: fj(Rk)
                  };
                return Object.assign(kk, {
                  attribution: jk
                })
              }
              const Rk = kk.entries[0],
                rk = wk.get(Rk),
                Yk = Math.max(rk.processingStart, Rk.startTime),
                Qk = Math.max(Rk.startTime + Rk.duration, Yk),
                ck = Math.min(rk.processingEnd, Qk),
                yk = rk.entries.sort(((kk, Rk) => kk.processingStart - Rk.processingStart)),
                Uk = Ak(Rk.startTime, ck),
                Ck = jk.p.get(Rk.interactionId),
                Ek = {
                  interactionTarget: Tk.get(Ck),
                  interactionType: Rk.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Rk.startTime,
                  nextPaintTime: Qk,
                  processedEventEntries: yk,
                  longAnimationFrameEntries: Uk,
                  inputDelay: Yk - Rk.startTime,
                  processingDuration: ck - Yk,
                  presentationDelay: Qk - ck,
                  loadState: fj(Rk.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (kk => {
                const Rk = kk.interactionTime,
                  jk = kk.nextPaintTime;
                if (!kk.longAnimationFrameEntries?.length || !Rk || !jk) return;
                const rk = kk.inputDelay,
                  Yk = kk.processingDuration;
                let Qk, wk, Tk = 0,
                  ck = 0,
                  yk = 0,
                  Uk = 0;
                for (const Ek of kk.longAnimationFrameEntries) {
                  ck = ck + Ek.startTime + Ek.duration - Ek.styleAndLayoutStart;
                  for (const kk of Ek.scripts) {
                    const jk = kk.startTime + kk.duration;
                    if (jk < Rk) continue;
                    const yk = jk - Math.max(Rk, kk.startTime),
                      Ak = kk.duration ? yk / kk.duration * kk.forcedStyleAndLayoutDuration : 0;
                    Tk += yk - Ak, ck += Ak, yk > Uk && (wk = kk.startTime < Rk + rk ? "input-delay" : kk.startTime >= Rk + rk + Yk ? "presentation-delay" : "processing-duration", Qk = kk, Uk = yk)
                  }
                }
                const Ak = kk.longAnimationFrameEntries.at(-1),
                  Ck = Ak ? Ak.startTime + Ak.duration : 0;
                Ck >= Rk + rk + Yk && (yk = jk - Ck), Qk && wk && (kk.longestScript = {
                  entry: Qk,
                  subpart: wk,
                  intersectingDuration: Uk
                }), kk.totalScriptDuration = Tk, kk.totalStyleAndLayoutDuration = ck, kk.totalPaintDuration = yk, kk.totalUnattributedDuration = jk - Rk - Tk - ck - yk
              })(Ek), Object.assign(kk, {
                attribution: Ek
              })
            })(Rk))
          }), Rk)
      };
    class nr {
      m;
      u;
      l(kk) {
        this.m?.(kk)
      }
    }
    const Kr = [2500, 4e3];
    let ar = 50;
    const pr = [];
    Yr(["resource"], (kk => {
      for (const Rk of kk) pr.push(Rk), pr.length > ar && pr.shift()
    }));
    const zr = [800, 1800],
      Fr = kk => {
        document.prerendering ? yr((() => Fr(kk))) : "complete" !== document.readyState ? addEventListener("load", (() => Fr(kk)), !0) : setTimeout(kk)
      },
      Hr = "load_state",
      Zr = "time_to_first_byte";
    var or = class {
        constructor(kk, Rk) {
          this.corePushMeasurement = kk, this.webVitalConfig = Rk
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var kk;
          ! function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const jk = uj(Rk = Object.assign({}, Rk), Nj),
              rk = new WeakMap;
            jk.t = kk => {
                if (kk?.sources?.length) {
                  const jk = Er(kk.sources),
                    Yk = jk?.node;
                  if (Yk) {
                    const kk = Rk.generateTarget?.(Yk) ?? Vj(Yk);
                    rk.set(jk, kk)
                  }
                }
              },
              function(kk) {
                let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const jk = jr();
                Ar(Tr((() => {
                  let rk, Yk = rr("CLS", 0);
                  const Qk = uj(Rk, Nj),
                    wk = (jk, wk, Tk, ck, yk) => {
                      Yk = rr("CLS", 0, jk, wk, Tk, ck, yk), Qk.o = 0, rk = gj(kk, Yk, Cr, Rk.reportAllChanges)
                    },
                    Tk = function() {
                      let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Qk.o > Yk.value && (Yk.value = Qk.o, Yk.entries = Qk.i), rk(kk)
                    },
                    ck = kk => {
                      Tk(!0), wk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                    },
                    yk = kk => {
                      for (const Rk of kk) "soft-navigation" !== Rk.entryType ? Qk.l(Rk) : ck(Rk);
                      Tk()
                    },
                    Uk = ["layout-shift"];
                  Qr(Rk) && Uk.push("soft-navigation");
                  const Ak = Yr(Uk, yk);
                  Ak && (rk = gj(kk, Yk, Cr, Rk.reportAllChanges), jk.onHidden((() => {
                    yk(Ak.takeRecords()), rk(!0)
                  })), hj((() => {
                    wk("back-forward-cache", Yk.navigationId, Yk.navigationInteractionId, Yk.navigationURL, mj()), ej(rk)
                  })), setTimeout(rk))
                })))
              }((Rk => {
                kk((kk => {
                  let Rk = {};
                  if (kk.entries.length) {
                    const jk = kk.entries.reduce(((kk, Rk) => kk.value > Rk.value ? kk : Rk));
                    if (jk?.sources?.length) {
                      const kk = Er(jk.sources);
                      kk && (Rk = {
                        largestShiftTarget: rk.get(kk),
                        largestShiftTime: jk.startTime,
                        largestShiftValue: jk.value,
                        largestShiftSource: kk,
                        largestShiftEntry: jk,
                        loadState: fj(jk.startTime)
                      })
                    }
                  }
                  return Object.assign(kk, {
                    attribution: Rk
                  })
                })(Rk))
              }), Rk)
          }((kk => {
            const {
              loadState: Rk,
              largestShiftValue: jk,
              largestShiftTime: rk,
              largestShiftTarget: Yk
            } = kk.attribution, Qk = this.buildInitialValues(kk);
            this.addIfPresent(Qk, "largest_shift_value", jk), this.addIfPresent(Qk, "largest_shift_time", rk);
            const wk = this.buildInitialContext(kk);
            this.addIfPresent(wk, Hr, Rk), this.addIfPresent(wk, "largest_shift_target", Yk), this.pushMeasurement(Qk, wk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureFCP() {
          var kk;
          ! function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const jk = uj(Rk = Object.assign({}, Rk), cr);
            Qr(Rk) && (jk.u = new Map), Ar((Rk => {
              kk((kk => {
                let Rk = {
                  timeToFirstByte: 0,
                  firstByteToFCP: kk.value,
                  loadState: fj(mj())
                };
                if ("soft-navigation" !== kk.navigationType) {
                  if (kk.entries.length) {
                    const jk = vj(),
                      rk = kk.entries.at(-1);
                    if (jk) {
                      const Yk = jk.responseStart,
                        Qk = jk.activationStart || 0,
                        wk = Math.max(0, Yk - Qk);
                      Rk = {
                        timeToFirstByte: wk,
                        firstByteToFCP: kk.value - wk,
                        loadState: fj(kk.entries[0].startTime),
                        navigationEntry: jk,
                        fcpEntry: rk
                      }
                    }
                  }
                } else {
                  const rk = jk.u?.get(kk.navigationId);
                  rk && (Rk = {
                    timeToFirstByte: 0,
                    firstByteToFCP: kk.value,
                    loadState: "complete",
                    navigationEntry: rk
                  })
                }
                return Object.assign(kk, {
                  attribution: Rk
                })
              })(Rk))
            }), Rk)
          }((kk => {
            const {
              firstByteToFCP: Rk,
              timeToFirstByte: jk,
              loadState: rk
            } = kk.attribution, Yk = this.buildInitialValues(kk);
            this.addIfPresent(Yk, "first_byte_to_fcp", Rk), this.addIfPresent(Yk, Zr, jk);
            const Qk = this.buildInitialContext(kk);
            this.addIfPresent(Qk, Hr, rk), this.pushMeasurement(Yk, Qk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureINP() {
          var kk;
          qr((kk => {
            var Rk;
            const {
              interactionTime: jk,
              presentationDelay: rk,
              inputDelay: Yk,
              processingDuration: Qk,
              nextPaintTime: wk,
              loadState: Tk,
              interactionTarget: ck,
              interactionType: yk,
              totalScriptDuration: Uk,
              totalStyleAndLayoutDuration: Ak,
              totalPaintDuration: Ck,
              totalUnattributedDuration: Ek,
              longestScript: Gk
            } = kk.attribution, Lk = this.buildInitialValues(kk);
            this.addIfPresent(Lk, "interaction_time", jk), this.addIfPresent(Lk, "presentation_delay", rk), this.addIfPresent(Lk, "input_delay", Yk), this.addIfPresent(Lk, "processing_duration", Qk), this.addIfPresent(Lk, "next_paint_time", wk), this.addNumberIfDefined(Lk, "total_script_duration", Uk), this.addNumberIfDefined(Lk, "total_style_and_layout_duration", Ak), this.addNumberIfDefined(Lk, "total_paint_duration", Ck), this.addNumberIfDefined(Lk, "total_unattributed_duration", Ek), this.addNumberIfDefined(Lk, "longest_script_intersecting_duration", null === Gk || void 0 === Gk ? void 0 : Gk.intersectingDuration);
            const Dk = this.buildInitialContext(kk);
            this.addIfPresent(Dk, Hr, Tk), this.addIfPresent(Dk, "interaction_target", ck), this.addIfPresent(Dk, "interaction_type", yk), this.addIfPresent(Dk, "longest_script_subpart", null === Gk || void 0 === Gk ? void 0 : Gk.subpart), this.addIfPresent(Dk, "longest_script_invoker_type", null === Gk || void 0 === Gk ? void 0 : Gk.entry.invokerType), (null === (Rk = this.webVitalConfig) || void 0 === Rk ? void 0 : Rk.trackAttributionSources) && (this.addIfPresent(Dk, "longest_script_invoker", null === Gk || void 0 === Gk ? void 0 : Gk.entry.invoker), this.addIfPresent(Dk, "longest_script_source_url", null === Gk || void 0 === Gk ? void 0 : Gk.entry.sourceURL), this.addIfPresent(Dk, "longest_script_source_function_name", null === Gk || void 0 === Gk ? void 0 : Gk.entry.sourceFunctionName), this.addIfPresent(Dk, "longest_script_source_char_position", void 0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.entry.sourceCharPosition) ? String(Gk.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Lk, Dk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureLCP() {
          var kk;
          ! function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Rk = Object.assign({}, Rk)).resourceBufferSize && (ar = Rk.resourceBufferSize);
            const jk = uj(Rk, nr),
              rk = new WeakMap;
            Qr(Rk) && (jk.u = new Map), jk.m = kk => {
                const jk = kk.element;
                if (jk) {
                  const Yk = Rk.generateTarget?.(jk) ?? Vj(jk);
                  rk.set(kk, Yk)
                } else kk.id && rk.set(kk, `#${kk.id}`)
              },
              function(kk) {
                let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  jk = !1;
                const rk = Qr(Rk);
                yr((() => {
                  let Yk, Qk = jr(),
                    wk = rr("LCP");
                  const Tk = uj(Rk, nr),
                    ck = (rk, Tk, ck, yk, Uk) => {
                      wk = rr("LCP", -1, rk, Tk, ck, yk, Uk), Yk = gj(kk, wk, Kr, Rk.reportAllChanges), jk = !1, "soft-navigation" === rk && (Qk = jr(!0))
                    },
                    yk = kk => {
                      Tk.u && kk.navigationId && wr(Tk.u, kk), jk || Yk(!0), ck("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime);
                      const Rk = kk.getLargestInteractionContentfulPaint?.();
                      Rk && Uk([Rk])
                    },
                    Uk = kk => {
                      Rk.reportAllChanges || rk || (kk = kk.slice(-1));
                      for (const Rk of kk) {
                        if (!Rk) continue;
                        if ("soft-navigation" === Rk.entryType) {
                          yk(Rk);
                          continue
                        }
                        let kk = 0,
                          jk = [],
                          rk = Rk.startTime;
                        if ("largest-contentful-paint" === Rk.entryType) kk = Math.max(Rk.startTime - Wj(), 0), Tk.l(Rk), jk = [Rk];
                        else if ("interaction-contentful-paint" === Rk.entryType) {
                          const Yk = Rk;
                          if (!wk.navigationId) continue;
                          if ("interactionId" in Yk && Yk.interactionId != wk.navigationInteractionId) continue;
                          rk = Yk.largestContentfulPaint?.renderTime || 0, kk = Math.max(rk - Rk.startTime, 0), Yk.largestContentfulPaint && (Tk.l(Yk.largestContentfulPaint), jk = [Yk.largestContentfulPaint])
                        }
                        rk < Qk.firstHiddenTime && (wk.value = kk, wk.entries = jk, Yk())
                      }
                    },
                    Ak = ["largest-contentful-paint"];
                  rk && Ak.push("interaction-contentful-paint", "soft-navigation");
                  const Ck = Yr(Ak, Uk);
                  if (Ck) {
                    Yk = gj(kk, wk, Kr, Rk.reportAllChanges);
                    const Qk = ["keydown", "click", "visibilitychange"],
                      Tk = kk => {
                        if (kk.isTrusted && !jk) {
                          const kk = wk.id;
                          lr((() => {
                            if (!jk) {
                              if (!rk) {
                                Ck.disconnect();
                                for (const kk of Qk) removeEventListener(kk, Tk, {
                                  capture: !0
                                })
                              }
                              kk === wk.id && (jk = !0, Yk(!0))
                            }
                          }))
                        }
                      };
                    for (const kk of Qk) addEventListener(kk, Tk, {
                      capture: !0
                    });
                    hj((rk => {
                      ck("back-forward-cache", wk.navigationId, wk.navigationInteractionId, wk.navigationURL, mj()), Yk = gj(kk, wk, Kr, Rk.reportAllChanges), ej((() => {
                        wk.value = performance.now() - rk.timeStamp, jk = !0, Yk(!0)
                      }))
                    }))
                  }
                }))
              }((Rk => {
                kk((kk => {
                  let Rk = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: kk.value
                  };
                  if (kk.entries.length) {
                    const Yk = kk.entries.at(-1),
                      Qk = kk => kk.name === Yk.url && (kk.requestStart || kk.startTime) <= Yk.startTime,
                      wk = Yk.url && (pr.findLast(Qk) || performance.getEntriesByType("resource").findLast(Qk));
                    let Tk;
                    Rk.target = rk.get(Yk), Rk.lcpEntry = Yk, Yk.url && (Rk.url = Yk.url), wk && (Rk.lcpResourceEntry = wk);
                    let ck = 0,
                      yk = 0;
                    if ("soft-navigation" !== kk.navigationType ? (Tk = vj(), ck = Tk?.activationStart ?? 0, yk = Tk?.responseStart ?? 0) : (ck = kk.navigationStartTime || 0, Tk = jk.u?.get(kk.navigationId)), Tk) {
                      const jk = Math.max(0, yk - ck),
                        rk = Math.max(jk, wk ? (wk.requestStart || wk.startTime) - ck : 0),
                        Yk = Math.min(kk.value, Math.max(rk, wk ? wk.responseEnd - ck : 0));
                      Rk = {
                        ...Rk,
                        timeToFirstByte: jk,
                        resourceLoadDelay: rk - jk,
                        resourceLoadDuration: Yk - rk,
                        elementRenderDelay: kk.value - Yk,
                        navigationEntry: Tk
                      }
                    }
                  }
                  return Object.assign(kk, {
                    attribution: Rk
                  })
                })(Rk))
              }), Rk)
          }((kk => {
            var Rk;
            const {
              elementRenderDelay: jk,
              resourceLoadDelay: rk,
              resourceLoadDuration: Yk,
              timeToFirstByte: Qk,
              target: wk,
              url: Tk,
              lcpResourceEntry: ck
            } = kk.attribution, yk = this.buildInitialValues(kk);
            this.addIfPresent(yk, "element_render_delay", jk), this.addIfPresent(yk, "resource_load_delay", rk), this.addIfPresent(yk, "resource_load_duration", Yk), this.addIfPresent(yk, Zr, Qk);
            const Uk = this.buildInitialContext(kk);
            this.addIfPresent(Uk, "element", wk), (null === (Rk = this.webVitalConfig) || void 0 === Rk ? void 0 : Rk.trackAttributionSources) && (this.addIfPresent(Uk, "resource_url", Tk), this.addIfPresent(Uk, "resource_delivery_type", null === ck || void 0 === ck ? void 0 : ck.deliveryType), this.addIfPresent(Uk, "resource_initiator_type", null === ck || void 0 === ck ? void 0 : ck.initiatorType)), this.pushMeasurement(yk, Uk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureTTFB() {
          var kk;
          ! function(kk) {
            ! function(kk) {
              let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const jk = Qr(Rk);
              let rk = rr("TTFB"),
                Yk = gj(kk, rk, zr, Rk.reportAllChanges);
              Fr((() => {
                const Qk = vj();
                if (Qk) {
                  const wk = Qk.responseStart;
                  rk.value = Math.max(wk - Wj(), 0), rk.entries = [Qk], Yk(!0), hj((() => {
                    rk = rr("TTFB", 0, "back-forward-cache", rk.navigationId, rk.navigationInteractionId, rk.navigationURL, mj()), Yk = gj(kk, rk, zr, Rk.reportAllChanges), Yk(!0)
                  })), jk && Yr(["soft-navigation"], (jk => {
                    jk.forEach((jk => {
                      jk.navigationId && (rk = rr("TTFB", 0, "soft-navigation", jk.navigationId, jk.interactionId, jk.name, jk.startTime), rk.entries = [jk], Yk = gj(kk, rk, zr, Rk.reportAllChanges), Yk(!0))
                    }))
                  }), Rk)
                }
              }))
            }((Rk => {
              kk((kk => {
                const Rk = kk.entries[0];
                let jk = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Rk
                };
                if (kk.entries.length && Rk instanceof PerformanceNavigationTiming) {
                  const rk = Rk.activationStart || 0,
                    Yk = Math.max((Rk.workerStart || Rk.fetchStart || 0) - rk, 0),
                    Qk = Math.max(Rk.domainLookupStart - rk, 0),
                    wk = Math.max(Rk.connectStart - rk, 0),
                    Tk = Math.max(Rk.connectEnd - rk, 0);
                  jk = {
                    waitingDuration: Yk,
                    cacheDuration: Qk - Yk,
                    dnsDuration: wk - Qk,
                    connectionDuration: Tk - wk,
                    requestDuration: kk.value - Tk,
                    navigationEntry: Rk
                  }
                }
                return Object.assign(kk, {
                  attribution: jk
                })
              })(Rk))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((kk => {
            const {
              dnsDuration: Rk,
              connectionDuration: jk,
              requestDuration: rk,
              waitingDuration: Yk,
              cacheDuration: Qk
            } = kk.attribution, wk = this.buildInitialValues(kk);
            this.addIfPresent(wk, "dns_duration", Rk), this.addIfPresent(wk, "connection_duration", jk), this.addIfPresent(wk, "request_duration", rk), this.addIfPresent(wk, "waiting_duration", Yk), this.addIfPresent(wk, "cache_duration", Qk);
            const Tk = this.buildInitialContext(kk);
            this.pushMeasurement(wk, Tk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        buildInitialValues(kk) {
          return {
            [kk.name.toLowerCase()]: kk.value,
            delta: kk.delta
          }
        }
        buildInitialContext(kk) {
          var Rk;
          const jk = null !== (Rk = RR("com.grafana.faro.lastNavigationId", Ok)) && void 0 !== Rk ? Rk : xj;
          return {
            id: kk.id,
            rating: kk.rating,
            navigation_type: kk.navigationType,
            navigation_entry_id: jk
          }
        }
        pushMeasurement(kk, Rk) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: kk
          }, {
            context: Rk
          })
        }
        addIfPresent(kk, Rk, jk) {
          jk && (kk[Rk] = jk)
        }
        addNumberIfDefined(kk, Rk, jk) {
          void 0 !== jk && (kk[Rk] = jk)
        }
      },
      tr = class extends jj {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = rj
        }
        initialize() {
          this.logDebug("Initializing"), new or(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Xr = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function xr() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Rk of kk)
        if ("traceparent" === Rk.name) {
          if (!Xr.test(Rk.description)) continue;
          const [, kk, jk] = Rk.description.split("-");
          if (null != kk && null != jk) return {
            traceId: kk,
            spanId: jk
          };
          break
        }
    }

    function Jr(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: jk,
        monoNow: rk
      } = Rk;
      return Math.min(jk, jk - (rk - kk))
    }

    function Nr(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [jk, rk] of Object.entries(Rk)) {
        const Rk = kk[jk];
        return null != Rk && (Fk(rk) ? rk.includes(Rk) : Rk === rk)
      }
      return !0
    }

    function vr(kk) {
      const {
        connectEnd: Rk,
        connectStart: jk,
        decodedBodySize: rk,
        domainLookupEnd: Yk,
        domainLookupStart: Qk,
        duration: wk,
        encodedBodySize: Tk,
        fetchStart: ck,
        initiatorType: yk,
        name: Uk,
        nextHopProtocol: Ak,
        redirectEnd: Ck,
        redirectStart: Ek,
        renderBlockingStatus: Gk,
        requestStart: Lk,
        responseEnd: Dk,
        responseStart: bk,
        responseStatus: Bk,
        secureConnectionStart: Ik,
        transferSize: dk,
        workerStart: lk
      } = kk;
      return {
        name: Uk,
        httpHost: ir(Uk),
        duration: Vr(wk),
        tcpHandshakeTime: Vr(Rk - jk),
        dnsLookupTime: Vr(Yk - Qk),
        tlsNegotiationTime: Vr(Rk - Ik),
        responseStatus: Vr(Bk),
        redirectTime: Vr(Ck - Ek),
        requestTime: Vr(bk - Lk),
        responseTime: Vr(Dk - bk),
        fetchTime: Vr(Dk - ck),
        serviceWorkerTime: Vr(lk > 0 ? ck - lk : 0),
        decodedBodySize: Vr(rk),
        encodedBodySize: Vr(Tk),
        cacheHitStatus: function() {
          let kk = "fullLoad";
          0 === dk ? rk > 0 && (kk = "cache") : null != Bk ? 304 === Bk && (kk = "conditionalFetch") : Tk > 0 && dk < Tk && (kk = "conditionalFetch");
          return kk
        }(),
        renderBlockingStatus: Vr(Gk),
        protocol: Ak,
        initiatorType: yk,
        visibilityState: document.visibilityState,
        ttfb: Vr(bk - Lk),
        transferSize: Vr(dk)
      }
    }

    function fr(kk) {
      const {
        activationStart: Rk,
        domComplete: jk,
        domContentLoadedEventEnd: rk,
        domContentLoadedEventStart: Yk,
        domInteractive: Qk,
        fetchStart: wk,
        loadEventEnd: Tk,
        loadEventStart: ck,
        responseStart: yk,
        type: Uk
      } = kk, Ak = function() {
        var kk;
        return null != (null === (kk = performance.timing) || void 0 === kk ? void 0 : kk.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return AR(AR({}, vr(kk)), {}, {
        pageLoadTime: Vr(jk - wk),
        documentParsingTime: Vr(Ak ? Qk - Ak : null),
        domProcessingTime: Vr(jk - Qk),
        domContentLoadHandlerTime: Vr(rk - Yk),
        onLoadTime: Vr(Tk - ck),
        ttfb: Vr(Math.max(yk - (null !== Rk && void 0 !== Rk ? Rk : 0), 0)),
        type: Uk
      })
    }

    function ir(kk) {
      try {
        return new URL(kk).host || xj
      } catch (Rk) {
        return xj
      }
    }

    function Vr(kk) {
      return null == kk ? xj : "number" === typeof kk ? Math.round(kk > 0 ? kk : 0).toString() : kk.toString()
    }
    const sr = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function ur(kk, Rk, jk, rk, Yk, Qk, wk) {
      try {
        var Tk = kk[Qk](wk),
          ck = Tk.value
      } catch (kk) {
        return void jk(kk)
      }
      Tk.done ? Rk(ck) : Promise.resolve(ck).then(rk, Yk)
    }

    function Pr(kk) {
      return function() {
        var Rk = this,
          jk = arguments;
        return new Promise((function(rk, Yk) {
          var Qk = kk.apply(Rk, jk);

          function wk(kk) {
            ur(Qk, rk, Yk, wk, Tk, "next", kk)
          }

          function Tk(kk) {
            ur(Qk, rk, Yk, wk, Tk, "throw", kk)
          }
          wk(void 0)
        }))
      }
    }
    const mr = new Ij;
    var hr = class extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = rj
      }
      initialize() {
        var kk = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Rk = !1;
        const jk = () => {
          ! function(kk) {
            if ("complete" === document.readyState) kk();
            else {
              const Rk = () => {
                "complete" === document.readyState && (kk(), document.removeEventListener("readystatechange", Rk))
              };
              document.addEventListener("readystatechange", Rk)
            }
          }(Pr((function*() {
            if (Rk) return;
            const jk = kk.api.pushEvent,
              {
                faroNavigationId: rk
              } = yield function(kk) {
                let Rk;
                const jk = new Promise((kk => {
                  Rk = kk
                }));
                return new PerformanceObserver((jk => {
                  var rk;
                  const [Yk] = jk.getEntries();
                  if (null == Yk || ek(Yk.name)) return;
                  const Qk = Yk.toJSON();
                  let wk = xr(null === Qk || void 0 === Qk ? void 0 : Qk.serverTiming);
                  const Tk = null !== (rk = RR("com.grafana.faro.lastNavigationId", Ok)) && void 0 !== rk ? rk : xj,
                    ck = AR(AR({}, fr(Qk)), {}, {
                      faroNavigationId: BR(),
                      faroPreviousNavigationId: Tk
                    });
                  jR("com.grafana.faro.lastNavigationId", ck.faroNavigationId, Ok), kk("faro.performance.navigation", ck, void 0, {
                    spanContext: wk,
                    timestampOverwriteMs: Jr(Qk.startTime)
                  }), Rk(ck)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), jk
              }(jk);
            Rk || null == rk || function(kk, Rk, jk, rk) {
              const Yk = rk.trackResources;
              new PerformanceObserver((rk => {
                const Qk = rk.getEntries(),
                  wk = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Tk of Qk) {
                  if (ek(Tk.name)) continue;
                  null === jk || void 0 === jk || jk.notify({
                    type: "resource"
                  });
                  const rk = Tk.toJSON();
                  let Qk = xr(null === rk || void 0 === rk ? void 0 : rk.serverTiming);
                  (null == Yk && Nr(rk, sr) || Yk) && Rk("faro.performance.resource", AR(AR({}, vr(rk)), {}, {
                    faroNavigationId: kk,
                    faroResourceId: BR()
                  }), void 0, {
                    spanContext: Qk,
                    timestampOverwriteMs: Jr(rk.startTime, wk)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(rk, jk, mr, kk.config)
          })))
        };
        this.cancelInitialization = () => {
          Rk = !0, document.removeEventListener("prerenderingchange", jk)
        }, document.prerendering ? document.addEventListener("prerenderingchange", jk, {
          once: !0
        }) : jk()
      }
      destroy() {
        var kk;
        null === (kk = this.cancelInitialization) || void 0 === kk || kk.call(this), this.cancelInitialization = void 0
      }
    };
    const gr = "data-faro-user-action-name",
      er = gr.replace(/-name$/, "-timeout"),
      Wr = 1e3;

    function Or(kk) {
      return `data-${(kk.startsWith("data-")?kk.slice(5):kk).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Mr(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uR;
      if (void 0 === kk) return Rk;
      let rk = NaN;
      try {
        rk = "string" === typeof kk && "" === kk.trim() ? NaN : Number(kk)
      } catch (Yk) {}
      return !Number.isFinite(rk) || rk <= 0 ? (jk(`initialActivityTimeout must be a finite number greater than zero; using ${Rk} ms`), Rk) : rk > 1e3 ? (jk(`initialActivityTimeout cannot exceed ${Wr} ms; clamping to the maximum`), Wr) : rk
    }

    function kY(kk, Rk, jk) {
      return void 0 !== kk && window.clearTimeout(kk), window.setTimeout((() => {
        Rk()
      }), jk)
    }

    function RY(kk) {
      return kk.type === Bj
    }
    let jY, rY;

    function YY() {
      return jY || (jY = new Ij), rY || (rY = new MutationObserver(((kk, Rk) => {
        jY.notify({
          type: "dom-mutation"
        })
      })), rY.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), jY
    }
    const QY = "fetch",
      wY = "xhr";
    let TY, cY, yY, UY, AY = !1;

    function CY() {
      if (TY) return TY;

      function kk(kk) {
        TY.notify({
          type: bj,
          request: kk
        })
      }

      function Rk(kk) {
        TY.notify({
          type: Bj,
          request: kk
        })
      }
      return TY = new Ij, AY || (! function(kk) {
        let {
          onRequestEnd: Rk,
          onRequestStart: jk
        } = kk;
        yY || (yY = window.fetch);
        window.fetch = function() {
          var kk, rk;
          const Yk = null !== (kk = Wk(arguments[0])) && void 0 !== kk ? kk : "",
            Qk = ek(Yk),
            wk = (null !== (rk = arguments[1]) && void 0 !== rk ? rk : {}).method,
            Tk = BR();
          return Qk || jk({
            url: Yk,
            method: wk,
            requestId: Tk,
            apiType: QY
          }), yY.apply(this, arguments).then((kk => (Qk || Rk({
            url: Yk,
            method: wk,
            requestId: Tk,
            apiType: QY
          }), kk))).catch((kk => {
            throw Qk || Rk({
              url: Yk,
              method: wk,
              requestId: Tk,
              apiType: QY
            }), kk
          }))
        }
      }({
        onRequestStart: kk,
        onRequestEnd: Rk
      }), function(kk) {
        let {
          onRequestStart: Rk,
          onRequestEnd: jk
        } = kk;
        cY || (cY = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const kk = arguments[1],
            rk = ek(kk),
            Yk = arguments[0],
            Qk = BR();
          this.addEventListener("loadstart", (function() {
            rk || Rk({
              url: kk,
              method: Yk,
              requestId: Qk,
              apiType: wY
            })
          })), this.addEventListener("load", (function() {
            rk || jk({
              url: kk,
              method: Yk,
              requestId: Qk,
              apiType: wY
            })
          })), this.addEventListener("error", (function() {
            rk || jk({
              url: kk,
              method: Yk,
              requestId: Qk,
              apiType: wY
            })
          })), this.addEventListener("abort", (function() {
            rk || jk({
              url: kk,
              method: Yk,
              requestId: Qk,
              apiType: wY
            })
          })), cY.apply(this, arguments)
        }
      }({
        onRequestStart: kk,
        onRequestEnd: Rk
      }), AY = !0), TY
    }
    let EY, GY = !1;
    let LY = function(kk) {
      return kk[kk.Started = 0] = "Started", kk[kk.Halted = 1] = "Halted", kk[kk.Cancelled = 2] = "Cancelled", kk[kk.Ended = 3] = "Ended", kk
    }({});
    var DY = class {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = kk, this.logDebug = Rk, this.initialActivityTimeout = jk, this.http = CY(), this.dom = YY(), this.perf = (UY || (UY = new Ij), GY || (EY = mr.subscribe((kk => {
          "resource" === kk.type && UY.notify({
            type: "resource-entry"
          })
        })), GY = !0), UY), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Ij).merge(this.http, this.dom, this.perf).takeWhile((() => [LY.Started, LY.Halted].includes(this.userAction.getState()))).filter((kk => !!(this.userAction.getState() !== LY.Halted || RY(kk) && this.runningRequests.has(kk.request.requestId)))).subscribe((kk => {
          (function(kk) {
            return kk.type === bj
          })(kk) && this.runningRequests.set(kk.request.requestId, kk.request), RY(kk) && this.runningRequests.delete(kk.request.requestId), RY(kk) ? this.userAction.getState() === LY.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((kk => [LY.Ended, LY.Cancelled].includes(kk))).first().subscribe((() => this.cleanup())), this.startupTid = kY(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === LY.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === LY.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = kY(this.haltTid, (() => {
          this.userAction.getState() === LY.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var kk, Rk;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (kk = this.allMonitorsSub) || void 0 === kk || kk.unsubscribe(), null === (Rk = this.stateSub) || void 0 === Rk || Rk.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(kk) {
        void 0 !== kk && window.clearTimeout(kk)
      }
    };

    function bY(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uR;
      var jk;
      const {
        api: rk,
        config: Yk,
        internalLogger: Qk
      } = kk, wk = Mr(null === (jk = Yk.userActionsInstrumentation) || void 0 === jk ? void 0 : jk.initialActivityTimeout, 100, Rk);
      return {
        processUserEvent: function(kk) {
          var Rk, jk;
          const Qk = null !== (Rk = null === (jk = Yk.userActionsInstrumentation) || void 0 === jk ? void 0 : jk.dataAttributeName) && void 0 !== Rk ? Rk : gr,
            wk = kk.target;
          if (!(wk instanceof Element)) return;
          const Tk = function(kk, Rk) {
              let jk = kk;
              for (; jk;) {
                if (jk.hasAttribute(Rk)) return jk;
                jk = jk.parentElement
              }
              return null
            }(wk, Or(Qk)),
            ck = function(kk, Rk) {
              if (!kk) return;
              const jk = function(kk) {
                  return Or(kk).slice(5).replace(/-(.)/g, ((kk, Rk) => Rk.toUpperCase()))
                }(Rk),
                rk = kk.dataset;
              for (const Yk in rk)
                if (Yk === jk) return rk[Yk]
            }(Tk, Qk);
          if (!Tk || !ck) return;
          const yk = function(kk, Rk) {
            const jk = kk.getAttribute(function(kk) {
              const Rk = Or(kk);
              return Rk.endsWith("-name") ? `${Rk.slice(0,-5)}-timeout` : `${Rk}-timeout`
            }(Rk));
            return null === jk ? void 0 : Number(jk)
          }(Tk, Qk);
          rk.startUserAction(ck, {}, {
            triggerName: kk.type,
            initialActivityTimeout: yk
          })
        },
        processUserActionStarted: function(kk, jk) {
          const rk = kk,
            Yk = Mr(jk, wk, Rk);
          new DY(rk, Qk.debug, Yk).attach()
        }
      }
    }
    const BY = "user_action_start",
      IY = {
        Normal: "normal",
        Critical: "critical"
      };
    var dY = class {
        constructor() {
          this.buffer = []
        }
        addItem(kk) {
          this.buffer.push(kk)
        }
        flushBuffer(kk) {
          if (zk(kk))
            for (const Rk of this.buffer) kk(Rk);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      lY = class extends Ij {
        constructor(kk) {
          let {
            name: Rk,
            parentId: jk,
            trigger: rk,
            transports: Yk,
            attributes: Qk,
            trackUserActionsExcludeItem: wk,
            importance: Tk = IY.Normal,
            pushEvent: ck
          } = kk;
          super(), this.name = Rk, this.attributes = Qk, this.id = BR(), this.trigger = rk, this.parentId = null !== jk && void 0 !== jk ? jk : this.id, this.trackUserActionsExcludeItem = wk, this.importance = Tk, this._pushEvent = ck, this._itemBuffer = new dY, this._transports = Yk, this._state = 0, this._start()
        }
        addItem(kk) {
          return 0 === this._state && (this._itemBuffer.addItem(kk), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = ER(), this._startTimeMono = GR())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((kk => {
            this._transports.execute(kk)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const kk = ER(),
            Rk = GR() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((kk => {
            if (function(kk, Rk) {
                return (null === Rk || void 0 === Rk ? void 0 : Rk(kk)) || "measurement" === kk.type && "web-vitals" === kk.payload.type
              }(kk, this.trackUserActionsExcludeItem)) return void this._transports.execute(kk);
            const Rk = MR(MR({}, kk), {}, {
              payload: MR(MR({}, kk.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Rk)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", MR({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: kk.toString(),
            userActionDuration: Rk.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, JR(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: kk => (kk.action = {
              id: this.id,
              name: this.name
            }, kk)
          })
        }
        getState() {
          return this._state
        }
      };
    const SY = new Ij;

    function qY(kk, Rk) {
      return !!kk && (0 === (null === kk || void 0 === kk ? void 0 : kk.getState()) && (kk.addItem(Rk), !0))
    }
    var nY = class extends jj {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = rj
        }
        initialize() {
          const {
            processUserEvent: kk,
            processUserActionStarted: Rk
          } = bY(Lk, (kk => this.logWarn(kk)));
          this._processUserEvent = kk, this._processKeydown = Rk => {
            [" ", "Enter"].includes(Rk.key) && kk(Rk)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = SY.subscribe((kk => {
            let {
              type: jk,
              userAction: rk,
              initialActivityTimeout: Yk
            } = kk;
            "user_action_start" === jk && Rk(rk, Yk)
          }))
        }
        destroy() {
          var kk;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (kk = this._userActionSub) || void 0 === kk || kk.unsubscribe()
        }
      },
      KY = class extends jj {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = rj, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(kk) {
          const Rk = {
            blockedURI: kk.blockedURI,
            columnNumber: kk.columnNumber,
            disposition: kk.disposition,
            documentURI: kk.documentURI,
            effectiveDirective: kk.effectiveDirective,
            lineNumber: kk.lineNumber,
            originalPolicy: kk.originalPolicy,
            referrer: kk.referrer,
            sample: kk.sample,
            sourceFile: kk.sourceFile,
            statusCode: kk.statusCode,
            violatedDirective: kk.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", JR(Rk))
        }
      };
    var aY = class extends Ij {
      constructor(kk, Rk) {
        var jk, rk, Yk, Qk;
        super(), this._tracking = !1, this.eventsObservable = kk, this._options = {
          inactivityMs: null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.inactivityMs) && void 0 !== jk ? jk : 100,
          drainTimeoutMs: null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.drainTimeoutMs) && void 0 !== rk ? rk : 1e4,
          isOperationStart: null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.isOperationStart) && void 0 !== Yk ? Yk : () => {},
          isOperationEnd: null !== (Qk = null === Rk || void 0 === Rk ? void 0 : Rk.isOperationEnd) && void 0 !== Qk ? Qk : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((kk => {
          var Rk;
          this._lastEventTime = GR(), null === (Rk = this._currentEvents) || void 0 === Rk || Rk.push(kk);
          const jk = this._options.isOperationStart(kk);
          var rk;
          jk && (null === (rk = this._activeOperations) || void 0 === rk || rk.set(jk, !0));
          const Yk = this._options.isOperationEnd(kk);
          var Qk;
          Yk && (null === (Qk = this._activeOperations) || void 0 === Qk || Qk.delete(Yk));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = GR(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let kk;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), kk = this.hasActiveOperations() ? GR() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: kk
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = pY(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = pY(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(kk) {
        kk && clearTimeout(kk)
      }
    };

    function pY(kk, Rk, jk) {
      return kk && clearTimeout(kk), kk = setTimeout((() => {
        Rk()
      }), jk)
    }
    let zY;
    const FY = new Set,
      HY = new Map;
    let ZY, oY, tY, XY, xY, JY, NY, vY, fY = !1;
    var iY = class extends jj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = rj
      }
      initialize() {
        const kk = CY(),
          Rk = YY(),
          jk = function() {
            function kk(kk, Rk) {
              const jk = null !== Rk && void 0 !== Rk ? Rk : location.href;
              jk !== oY && (ZY.notify({
                type: "url-change",
                from: oY,
                to: jk,
                trigger: kk
              }), oY = jk)
            }
            if (ZY || (ZY = new Ij, oY = location.href), !fY)
              if ("navigation" in window && "NavigateEvent" in window) {
                NY = Rk => {
                  try {
                    const jk = null === Rk || void 0 === Rk ? void 0 : Rk.destination;
                    (null === jk || void 0 === jk ? void 0 : jk.sameDocument) && "string" === typeof jk.url && kk("navigate", jk.url)
                  } catch (jk) {}
                }, window.navigation.addEventListener("navigate", NY);
                const Rk = window.NavigateEvent;
                Rk && Rk.prototype && "function" === typeof Rk.prototype.intercept && (vY || (vY = Rk.prototype.intercept), Rk.prototype.intercept = function(Rk) {
                  try {
                    const Rk = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      jk = null === this || void 0 === this ? void 0 : this.destination;
                    Rk && jk && !1 === jk.sameDocument && "string" === typeof jk.url && kk("navigate-intercept", jk.url)
                  } catch (jk) {}
                  return vY.call(this, Rk)
                }), fY = !0
              } else tY || (tY = window.history.pushState), window.history.pushState = function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                const Yk = tY.apply(window.history, jk);
                return kk("pushState"), Yk
              }, XY || (XY = window.history.replaceState), window.history.replaceState = function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                const Yk = XY.apply(window.history, jk);
                return kk("replaceState"), Yk
              }, xY = () => kk("popstate"), JY = () => kk("hashchange"), window.addEventListener("popstate", xY), window.addEventListener("hashchange", JY), fY = !0;
            return ZY
          }(),
          rk = (Yk = ["pointerdown", "keydown"], zY || (zY = new Ij), Yk.forEach((kk => {
            if (!FY.has(kk)) {
              const Rk = () => {
                zY.notify({
                  type: "interaction",
                  name: kk
                })
              };
              window.addEventListener(kk, Rk), FY.add(kk), HY.set(kk, Rk)
            }
          })), zY);
        var Yk;
        const Qk = new aY((new Ij).merge(kk, Rk, jk), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: kk => function(kk) {
            return kk.type === bj
          }(kk) ? kk.request.requestId : void 0,
          isOperationEnd: kk => function(kk) {
            return kk.type === Bj
          }(kk) ? kk.request.requestId : void 0
        });
        Qk.filter((kk => "tracking-ended" === kk.message)).subscribe((kk => {
          var Rk, jk;
          if ((null === (Rk = kk.events) || void 0 === Rk ? void 0 : Rk.some((kk => "url-change" === kk.type))) && (null === (jk = kk.events) || void 0 === jk ? void 0 : jk.some((kk => "dom-mutation" === kk.type)))) {
            var rk;
            const Rk = null === (rk = kk.events) || void 0 === rk ? void 0 : rk.find((kk => "url-change" === kk.type));
            Lk.api.pushEvent("faro.navigation", {
              fromUrl: null === Rk || void 0 === Rk ? void 0 : Rk.from,
              toUrl: null === Rk || void 0 === Rk ? void 0 : Rk.to,
              sameDocument: String(!0),
              duration: kk.duration
            })
          }
        })), rk.subscribe((() => {
          Qk.startTracking()
        }))
      }
    };

    function VY() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Rk = [new nY, new Xj, new tr, new Yj, new Jj, new iY];
      return !1 !== kk.enablePerformanceInstrumentation && Rk.unshift(new hr), !1 !== kk.enableContentSecurityPolicyInstrumentation && Rk.push(new KY), !1 !== kk.captureConsole && Rk.push(new oj), Rk
    }
    var sY = jk(10211);
    let uY, PY;

    function mY() {
      const kk = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return uY === kk && PY || (PY = new sY.UAParser(kk).getResult(), uY = kk), PY
    }
    const hY = () => {
        const {
          browser: kk,
          os: Rk,
          ua: jk
        } = mY(), {
          name: rk,
          version: Yk
        } = kk, {
          name: Qk,
          version: wk
        } = Rk, Tk = navigator.language, ck = jk.includes("Mobi"), yk = function() {
          if (!rk || !Yk) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== rk && void 0 !== rk ? rk : xj,
            version: null !== Yk && void 0 !== Yk ? Yk : xj,
            os: `${null!==Qk&&void 0!==Qk?Qk:xj} ${null!==wk&&void 0!==wk?wk:xj}`,
            userAgent: null !== jk && void 0 !== jk ? jk : xj,
            language: null !== Tk && void 0 !== Tk ? Tk : xj,
            mobile: ck,
            brands: null !== yk && void 0 !== yk ? yk : xj,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      gY = () => {
        const {
          name: kk,
          version: Rk
        } = mY().os;
        if (!kk && !Rk) return {};
        const jk = {};
        return kk && (jk.name = kk), Rk && (jk.version = Rk), {
          os: jk
        }
      };

    function eY(kk) {
      var Rk, jk, rk;
      return {
        id: null !== (Rk = null === (jk = Lk.config) || void 0 === jk || null === (jk = jk.sessionTracking) || void 0 === jk || null === (rk = jk.generateSessionId) || void 0 === rk ? void 0 : rk.call(jk)) && void 0 !== Rk ? Rk : BR(),
        attributes: kk
      }
    }
    const WY = () => ({
      sdk: {
        name: "faro-web",
        version: rj
      }
    });
    var OY = class extends Rj {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let MY = function(kk) {
      return kk.EXCEPTION = "exception", kk.LOG = "log", kk.MEASUREMENT = "measurement", kk.TRACE = "trace", kk.EVENT = "event", kk
    }({});
    const kQ = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function RQ(kk, Rk) {
      var jk, rk;
      if (void 0 === Rk) return kk;
      if (void 0 === kk) return {
        resourceSpans: Rk
      };
      const Yk = null === (jk = kk.resourceSpans) || void 0 === jk ? void 0 : jk[0];
      if (void 0 === Yk) return kk;
      const Qk = (null === Yk || void 0 === Yk ? void 0 : Yk.scopeSpans) || [],
        wk = (null === Rk || void 0 === Rk || null === (rk = Rk[0]) || void 0 === rk ? void 0 : rk.scopeSpans) || [];
      return MR(MR({}, kk), {}, {
        resourceSpans: [MR(MR({}, Yk), {}, {
          scopeSpans: [...Qk, ...wk]
        })]
      })
    }

    function jQ(kk) {
      let Rk = {
        meta: {}
      };
      return void 0 !== kk[0] && (Rk.meta = kk[0].meta), kk.forEach((kk => {
        switch (kk.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const jk = kQ[kk.type],
              rk = Rk[jk];
            Rk = MR(MR({}, Rk), {}, {
              [jk]: void 0 === rk ? [kk.payload] : [...rk, kk.payload]
            });
            break
          }
          case "trace":
            Rk = MR(MR({}, Rk), {}, {
              traces: RQ(Rk.traces, kk.payload.resourceSpans)
            })
        }
      })), Rk
    }
    var rQ = class extends OY {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-console", this.version = rj
      }
      send(kk) {
        var Rk;
        return this.unpatchedConsole[null !== (Rk = this.options.level) && void 0 !== Rk ? Rk : dj.DEBUG]("New event", jQ([kk]))
      }
    };
    const YQ = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      QQ = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      wQ = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      TQ = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      cQ = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      yQ = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function UQ(kk) {
      let {
        weekday: Rk,
        day: jk,
        month: rk,
        year: Yk,
        hour: Qk,
        minute: wk,
        second: Tk
      } = kk;
      if (Yk < 1900 || jk < 1 || Qk > 23 || wk > 59 || Tk > 60) return;
      const ck = 60 === Tk,
        yk = new Date(0);
      return yk.setUTCFullYear(Yk, rk, jk), yk.setUTCHours(Qk, wk, ck ? 59 : Tk, 0), yk.getUTCDay() === Rk && yk.getUTCDate() === jk && yk.getUTCMonth() === rk && yk.getUTCFullYear() === Yk && yk.getUTCHours() === Qk && yk.getUTCMinutes() === wk && yk.getUTCSeconds() === (ck ? 59 : Tk) ? yk.getTime() + (ck ? 1e3 : 0) : void 0
    }
    var AQ = class {
      constructor(kk) {
        this.options = kk, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var kk = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Rk = this.sequence++;
        let jk = !1;
        return {
          deliver: function() {
            var jk = Pr((function*(jk) {
              const rk = kk.options.getNow();
              let Yk, Qk = 0;
              for (;;) {
                var wk, Tk, ck;
                const yk = kk.options.retry.maxAttempts - Qk,
                  Uk = yield kk.runAttempt((() => jk(yk, kk.unloading)), Qk > 0);
                if (Qk += Uk.attemptsMade, "success" === Uk.kind) return {
                  kind: "success",
                  attempts: Qk,
                  elapsedTimeMs: kk.options.getNow() - rk
                };
                if (Yk = Uk.failure, "terminal" === Uk.kind || kk.unloading) return {
                  kind: "terminal",
                  attempts: Qk,
                  elapsedTimeMs: kk.options.getNow() - rk,
                  failure: Yk
                };
                if (Qk >= kk.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Qk,
                  elapsedTimeMs: kk.options.getNow() - rk,
                  failure: Yk,
                  reason: "retries-exhausted"
                };
                if (null != Uk.retryAfterMs && Uk.retryAfterMs > kk.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Qk,
                  elapsedTimeMs: kk.options.getNow() - rk,
                  failure: Yk,
                  reason: "retry-after-too-long"
                };
                const Ak = Math.min(null !== (wk = Uk.retryAfterMs) && void 0 !== wk ? wk : kk.options.retry.initialBackoffMs * Math.pow(kk.options.retry.backoffMultiplier, Qk - 1), kk.options.retry.maxBackoffMs);
                if (null === (Tk = (ck = kk.options).onRetry) || void 0 === Tk || Tk.call(ck, Ak, Qk + 1), yield kk.waitForTurn(Rk, Ak)) {
                  const Rk = kk.options.retry.maxAttempts - Qk,
                    Yk = yield kk.runAttempt((() => jk(Rk, !0)));
                  return Qk += Yk.attemptsMade, {
                    kind: "success" === Yk.kind ? "success" : "terminal",
                    attempts: Qk,
                    elapsedTimeMs: kk.options.getNow() - rk,
                    failure: "success" === Yk.kind ? void 0 : Yk.failure
                  }
                }
              }
            }));
            return function(kk) {
              return jk.apply(this, arguments)
            }
          }(),
          release: () => {
            jk || (jk = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const kk = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Rk of kk) Rk.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((jk, rk) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Rk = () => {
                this.inProgress--, this.runNextAttempt()
              };
              kk().then((kk => {
                Rk(), jk(kk)
              }), (kk => {
                Rk(), rk(kk)
              }))
            },
            isRedelivery: Rk
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const kk = this.options.getNow(),
            Rk = this.attemptQueue.findIndex((Rk => {
              let {
                isRedelivery: jk
              } = Rk;
              return this.unloading || !jk || kk >= this.nextSendAt
            }));
          if (Rk < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - kk)));
          const [jk] = this.attemptQueue.splice(Rk, 1);
          jk.isRedelivery && !this.unloading && (this.nextSendAt = kk + 1), jk.run()
        }
      }
      waitForTurn(kk, Rk) {
        const jk = Math.min(Rk * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Rk => {
          this.waiting.push({
            sequence: kk,
            readyAt: this.options.getNow() + jk,
            resolve: Rk
          }), this.waiting.sort(((kk, Rk) => kk.readyAt === Rk.readyAt ? kk.sequence - Rk.sequence : kk.readyAt - Rk.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const kk = this.waiting[0],
          Rk = kk.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Rk = this.waiting.indexOf(kk);
          Rk >= 0 && this.waiting.splice(Rk, 1), kk.resolve(!1), this.scheduleNext()
        }), Math.max(0, Rk - this.options.getNow()))
      }
    };

    function CQ(kk, Rk) {
      if (null == kk) return {};
      var jk, rk, Yk = function(kk, Rk) {
        if (null == kk) return {};
        var jk = {};
        for (var rk in kk)
          if ({}.hasOwnProperty.call(kk, rk)) {
            if (Rk.includes(rk)) continue;
            jk[rk] = kk[rk]
          } return jk
      }(kk, Rk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        for (rk = 0; rk < Qk.length; rk++) jk = Qk[rk], Rk.includes(jk) || {}.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
      }
      return Yk
    }

    function EQ(kk) {
      const {
        size: Rk,
        concurrency: jk
      } = kk, rk = [];
      let Yk = 0;
      const Qk = () => {
        if (Yk < jk && rk.length) {
          const {
            producer: kk,
            resolve: Rk,
            reject: jk
          } = rk.shift();
          Yk++, kk().then((kk => {
            Yk--, Qk(), Rk(kk)
          }), (kk => {
            Yk--, Qk(), jk(kk)
          }))
        }
      };
      return {
        add: kk => {
          if (rk.length + Yk >= Rk) throw new Error("Task buffer full");
          return new Promise(((Rk, jk) => {
            rk.push({
              producer: kk,
              resolve: Rk,
              reject: jk
            }), Qk()
          }))
        }
      }
    }
    const GQ = ["headers"],
      LQ = ["keepalive", "signal"],
      DQ = new Set([408, 425, 429, 500, 502, 503, 504]),
      bQ = new Set([429, 503]);
    let BQ = 0,
      IQ = 0;
    var dQ = class extends Error {};
    var lQ = class extends OY {
      constructor(kk) {
        var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk;
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = rj, this.pendingCustomSends = 0, this.getNow = null !== (Rk = kk.getNow) && void 0 !== Rk ? Rk : Date.now, this.requestTimeoutMs = null !== (jk = kk.requestTimeoutMs) && void 0 !== jk ? jk : 1e4, this.compressionEnabled = null !== (rk = kk.requestCompression) && void 0 !== rk && rk && "undefined" !== typeof CompressionStream, kk.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new AQ({
          bufferSize: null !== (Yk = kk.bufferSize) && void 0 !== Yk ? Yk : 30,
          concurrency: null !== (Qk = kk.concurrency) && void 0 !== Qk ? Qk : 5,
          retry: {
            maxAttempts: null !== (wk = null === (Tk = kk.retry) || void 0 === Tk ? void 0 : Tk.maxAttempts) && void 0 !== wk ? wk : 3,
            initialBackoffMs: null !== (ck = null !== (yk = null === (Uk = kk.retry) || void 0 === Uk ? void 0 : Uk.initialBackoffMs) && void 0 !== yk ? yk : kk.defaultRateLimitBackoffMs) && void 0 !== ck ? ck : 1e3,
            maxBackoffMs: null !== (Ak = null === (Ck = kk.retry) || void 0 === Ck ? void 0 : Ck.maxBackoffMs) && void 0 !== Ak ? Ak : 3e4,
            backoffMultiplier: null !== (Ek = null === (Gk = kk.retry) || void 0 === Gk ? void 0 : Gk.backoffMultiplier) && void 0 !== Ek ? Ek : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Lk = kk.getRandom) && void 0 !== Lk ? Lk : Math.random,
          onRetry: (kk, Rk) => {
            this.logDebug(`Retrying failed request after ${kk}ms. Attempt ${Rk}.`)
          }
        }), this.customPromiseBuffer = EQ({
          size: null !== (Dk = kk.bufferSize) && void 0 !== Dk ? Dk : 30,
          concurrency: null !== (bk = kk.concurrency) && void 0 !== bk ? bk : 5
        }), this.defaultPromiseBuffer = {
          add: kk => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(kk);
            const Rk = this.deliveryQueue.reserve();
            if (!Rk) throw new Error("Task buffer full");
            return this.runBufferedTask(Rk, kk)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.deliveryQueue.resume()
        })))
      }
      send(kk) {
        var Rk = this;
        return Pr((function*() {
          const jk = Rk.promiseBuffer;
          if (jk !== Rk.defaultPromiseBuffer || jk.add !== Rk.defaultBufferAdd) {
            Rk.pendingCustomSends++;
            try {
              yield jk.add((() => Rk.deliver(kk)))
            } catch (rk) {
              Rk.logError("Permanent delivery failure", {
                error: rk,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Rk.pendingCustomSends--
            }
          } else yield Rk.deliver(kk)
        }))()
      }
      runBufferedTask(kk, Rk) {
        return Pr((function*() {
          let jk;
          try {
            return yield kk.deliver(Pr((function*() {
              return jk = yield Rk(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), jk
          } finally {
            kk.release()
          }
        }))()
      }
      deliver(kk) {
        var Rk = this;
        return Pr((function*() {
          const jk = Rk.deliveryQueue.reserve();
          if (jk) try {
            const rk = yield Rk.prepareRequest(kk), Yk = yield jk.deliver(((kk, jk) => Rk.performAttempt(rk, kk, jk)));
            "terminal" === Yk.kind && Rk.logError("retries-exhausted" === Yk.reason ? "Delivery retries exhausted" : "Permanent delivery failure", AR(AR({}, Yk.failure), {}, {
              reason: Yk.reason,
              attempts: Yk.attempts,
              elapsedTimeMs: Yk.elapsedTimeMs
            }))
          } catch (rk) {
            Rk.logError("Permanent delivery failure", {
              error: rk,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            jk.release()
          } else Rk.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var kk;
        return [this.options.url].concat(null !== (kk = this.config.ignoreUrls) && void 0 !== kk ? kk : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(kk) {
        var Rk = this;
        return Pr((function*() {
          var jk, rk;
          const Yk = jQ(kk),
            Qk = null === (jk = Yk.meta.session) || void 0 === jk ? void 0 : jk.id,
            wk = JSON.stringify(Yk),
            Tk = null !== (rk = Rk.options.requestOptions) && void 0 !== rk ? rk : {},
            {
              headers: ck = {}
            } = Tk,
            yk = CQ(Tk, GQ),
            {
              keepalive: Uk,
              signal: Ak
            } = yk,
            Ck = CQ(yk, LQ),
            Ek = {};
          for (const [kk, Rk] of Object.entries(ck)) Ek[kk] = "function" === typeof Rk ? yield Rk(): Rk;
          let Gk = wk,
            Lk = function(kk) {
              return "undefined" === typeof TextEncoder ? kk.length : (new TextEncoder).encode(kk).byteLength
            }(wk);
          const Dk = {};
          return Rk.compressionEnabled && (Gk = yield Rk.compress(wk), Lk = Gk.size, Dk["Content-Encoding"] = "gzip"), {
            bodySize: Lk,
            sessionId: Qk,
            requestInit: AR({
              method: "POST",
              headers: AR(AR(AR(AR(AR({
                "Content-Type": "application/json"
              }, Dk), Ek), Rk.options.apiKey ? {
                "x-api-key": Rk.options.apiKey
              } : {}), Qk ? {
                "x-faro-session-id": Qk
              } : {}), {}, {
                "Idempotency-Key": BR(20)
              }),
              body: Gk
            }, Ck)
          }
        }))()
      }
      performAttempt(kk, Rk, jk) {
        var rk = this;
        return Pr((function*() {
          var Yk;
          const Qk = null === (Yk = rk.options.requestOptions) || void 0 === Yk ? void 0 : Yk.signal;
          if (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) return {
            kind: "terminal",
            failure: {
              error: Qk.reason
            },
            attemptsMade: 0
          };
          let wk = 0;
          try {
            var Tk;
            const Yk = yield rk.fetchWithKeepaliveFallback(kk.requestInit, kk.bodySize, !!jk || (null === (Tk = rk.options.requestOptions) || void 0 === Tk ? void 0 : Tk.keepalive), Rk, (() => wk++));
            if (rk.handleResponse(Yk, kk.sessionId), Yk.status >= 200 && Yk.status < 300) return {
              kind: "success",
              attemptsMade: wk
            };
            const Qk = {
              status: Yk.status
            };
            return !DQ.has(Yk.status) || jk ? {
              kind: "terminal",
              failure: Qk,
              attemptsMade: wk
            } : {
              kind: "retry",
              failure: Qk,
              attemptsMade: wk,
              retryAfterMs: bQ.has(Yk.status) ? rk.getRetryAfterDelayMs(Yk) : void 0
            }
          } catch (ck) {
            const kk = {
              error: ck
            };
            return (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) || !rk.isFetchNetworkError(ck) || jk ? {
              kind: "terminal",
              failure: kk,
              attemptsMade: wk
            } : {
              kind: "retry",
              failure: kk,
              attemptsMade: wk
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(kk, Rk, jk, rk, Yk) {
        var Qk = this;
        return Pr((function*() {
          const wk = Qk.getNow(),
            Tk = Qk.reserveKeepalive(Rk, jk);
          try {
            return yield Qk.fetchWithTimeout(AR(AR({}, kk), {}, {
              keepalive: Tk.keepalive
            }), Qk.requestTimeoutMs, Yk)
          } catch (yk) {
            var ck;
            if (Tk.keepalive && rk > 1 && Qk.isFetchNetworkError(yk) && !(yk instanceof dQ) && !(null === (ck = Qk.options.requestOptions) || void 0 === ck || null === (ck = ck.signal) || void 0 === ck ? void 0 : ck.aborted)) {
              Qk.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Rk = Qk.requestTimeoutMs - (Qk.getNow() - wk);
              return Qk.fetchWithTimeout(AR(AR({}, kk), {}, {
                keepalive: !1
              }), Rk, Yk)
            }
            throw yk
          } finally {
            Tk.release()
          }
        }))()
      }
      fetchWithTimeout(kk, Rk, jk) {
        var rk = this;
        return Pr((function*() {
          var Yk;
          const Qk = null === (Yk = rk.options.requestOptions) || void 0 === Yk ? void 0 : Yk.signal;
          if (rk.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return jk(), fetch(rk.options.url, AR(AR({}, kk), {}, {
            signal: Qk
          }));
          if (Rk <= 0) throw new dQ("Request timed out");
          const wk = new AbortController,
            Tk = () => wk.abort(null === Qk || void 0 === Qk ? void 0 : Qk.reason);
          null === Qk || void 0 === Qk || Qk.addEventListener("abort", Tk, {
            once: !0
          });
          let ck = !1;
          const yk = setTimeout((() => {
            ck = !0, wk.abort()
          }), Rk);
          try {
            return jk(), yield fetch(rk.options.url, AR(AR({}, kk), {}, {
              signal: wk.signal
            }))
          } catch (Uk) {
            if (ck && !(null === Qk || void 0 === Qk ? void 0 : Qk.aborted)) throw new dQ("Request timed out");
            throw Uk
          } finally {
            clearTimeout(yk), null === Qk || void 0 === Qk || Qk.removeEventListener("abort", Tk)
          }
        }))()
      }
      getRetryAfterDelayMs(kk) {
        const Rk = kk.headers.get("Retry-After");
        if (!Rk) return;
        if (/^\d+$/.test(Rk)) {
          const kk = 1e3 * Number(Rk);
          return Number.isFinite(kk) ? kk : Number.POSITIVE_INFINITY
        }
        const jk = this.getNow(),
          rk = function(kk, Rk) {
            const jk = YQ.exec(kk);
            if (jk) {
              const [, kk, Rk, rk, Yk, Qk, wk, Tk] = jk;
              return UQ({
                weekday: TQ.indexOf(kk),
                day: Number(Rk),
                month: yQ.indexOf(rk),
                year: Number(Yk),
                hour: Number(Qk),
                minute: Number(wk),
                second: Number(Tk)
              })
            }
            const rk = QQ.exec(kk);
            if (rk) {
              const [, kk, jk, wk, Tk, ck, yk, Uk] = rk, Ak = new Date(Rk);
              if (Number.isNaN(Ak.getTime())) return;
              const Ck = Ak.getUTCFullYear();
              let Ek = 100 * Math.floor(Ck / 100) + Number(Tk);
              Ek < Ck && (Ek += 100);
              const Gk = yQ.indexOf(wk),
                Lk = {
                  month: Gk,
                  day: Number(jk),
                  hour: Number(ck),
                  minute: Number(yk),
                  second: Number(Uk),
                  millisecond: 0
                },
                Dk = {
                  month: Ak.getUTCMonth(),
                  day: Ak.getUTCDate(),
                  hour: Ak.getUTCHours(),
                  minute: Ak.getUTCMinutes(),
                  second: Ak.getUTCSeconds(),
                  millisecond: Ak.getUTCMilliseconds()
                };
              return (Ek > Ck + 50 || Ek === Ck + 50 && (Qk = Dk, ((Yk = Lk).month - Qk.month || Yk.day - Qk.day || Yk.hour - Qk.hour || Yk.minute - Qk.minute || Yk.second - Qk.second || Yk.millisecond - Qk.millisecond) > 0)) && (Ek -= 100), UQ({
                weekday: cQ.indexOf(kk),
                day: Number(jk),
                month: Gk,
                year: Ek,
                hour: Number(ck),
                minute: Number(yk),
                second: Number(Uk)
              })
            }
            var Yk, Qk;
            const wk = wQ.exec(kk);
            if (!wk) return;
            const [, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk] = wk;
            return UQ({
              weekday: TQ.indexOf(Tk),
              day: Number(null !== yk && void 0 !== yk ? yk : Uk),
              month: yQ.indexOf(ck),
              year: Number(Gk),
              hour: Number(Ak),
              minute: Number(Ck),
              second: Number(Ek)
            })
          }(Rk, jk);
        return null == rk ? void 0 : Math.max(0, rk - jk)
      }
      reserveKeepalive(kk, Rk) {
        if (!1 === Rk || kk > 6e4 || BQ + kk > 6e4 || IQ >= 9) return {
          keepalive: !1,
          release: uR
        };
        BQ += kk, IQ++;
        let jk = !1;
        return {
          keepalive: !0,
          release: () => {
            jk || (jk = !0, BQ -= kk, IQ--)
          }
        }
      }
      handleResponse(kk, Rk) {
        202 === kk.status && "invalid" === kk.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Rk), kk.text().catch(uR)
      }
      isFetchNetworkError(kk) {
        return kk instanceof TypeError || kk instanceof dQ || kk instanceof DOMException && "AbortError" === kk.name
      }
      compress(kk) {
        return Pr((function*() {
          const Rk = [],
            jk = new ReadableStream({
              start(Rk) {
                Rk.enqueue((new TextEncoder).encode(kk)), Rk.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: kk,
              value: rk
            } = yield jk.read();
            if (kk) return new Blob(Rk);
            Rk.push(rk)
          }
        }))()
      }
      extendFaroSession(kk, Rk, jk) {
        var rk, Yk;
        const Qk = kk.sessionTracking;
        if (!(null === Qk || void 0 === Qk ? void 0 : Qk.enabled)) return void Rk("Session expired.");
        const {
          fetchUserSession: wk,
          storeUserSession: Tk
        } = sR(Qk), ck = null === (rk = this.metas.value.session) || void 0 === rk ? void 0 : rk.id, yk = null === (Yk = wk()) || void 0 === Yk ? void 0 : Yk.sessionId;
        jk && jk === ck && jk === yk ? (HR({
          fetchUserSession: wk,
          storeUserSession: Tk
        })({
          forceSessionExtend: !0
        }), Rk("Session expired; created new session.")) : Rk("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const SQ = () => {
      const kk = window.k6;
      return {
        k6: AR({
          isK6Browser: !0
        }, (null === kk || void 0 === kk ? void 0 : kk.testRunId) && {
          testRunId: null === kk || void 0 === kk ? void 0 : kk.testRunId
        })
      }
    };
    let qQ, nQ;

    function KQ() {
      let {
        generatePageId: kk,
        initialPageMeta: Rk
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const jk = location.href;
        return zk(kk) && qQ !== jk && (qQ = jk, nQ = kk(location)), {
          page: AR(AR({
            url: jk
          }, nQ ? {
            id: nQ
          } : {}), Rk)
        }
      }
    }

    function aQ() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kj,
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const jk = mR;
      return Rk > 0 && (jk.error = Rk >= 1 ? function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        kk.error(`${jk.prefix}\n`, ...rk)
      } : uR, jk.warn = Rk >= 2 ? function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        kk.warn(`${jk.prefix}\n`, ...rk)
      } : uR, jk.info = Rk >= 3 ? function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        kk.info(`${jk.prefix}\n`, ...rk)
      } : uR, jk.debug = Rk >= 4 ? function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        kk.debug(`${jk.prefix}\n`, ...rk)
      } : uR), jk
    }
    const pQ = "faro",
      zQ = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      FQ = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function HQ(kk) {
      var Rk, jk, Yk, Qk, wk, Tk;
      const ck = [],
        Uk = aQ(kk.unpatchedConsole, kk.internalLoggerLevel);
      kk.transports ? ((kk.url || kk.apiKey) && Uk.error('if "transports" is defined, "url" and "apiKey" should not be defined'), ck.push(...kk.transports)) : kk.url ? ck.push(new lQ({
        url: kk.url,
        apiKey: kk.apiKey,
        requestCompression: kk.requestCompression
      })) : Uk.error('either "url" or "transports" must be defined');
      const {
        dedupe: Ak = !0,
        eventDomain: Ck = rk,
        globalObjectKey: Ek = pQ,
        instrumentations: Gk = VY(),
        internalLoggerLevel: Lk = hR,
        isolate: Dk = !1,
        logArgsSerializer: bk = Zj,
        metas: Bk = oQ(kk),
        paused: Ik = !1,
        preventGlobalExposure: dk = !1,
        unpatchedConsole: lk = kj,
        url: Sk,
        experimental: qk
      } = kk, nk = CQ(kk, FQ), Kk = null !== (Rk = null === qk || void 0 === qk ? void 0 : qk.trackNavigation) && void 0 !== Rk && Rk, ak = {
        dataAttributeName: Or(null !== (jk = null === (Yk = kk.userActionsInstrumentation) || void 0 === Yk ? void 0 : Yk.dataAttributeName) && void 0 !== jk ? jk : gr),
        excludeItem: null === (Qk = kk.userActionsInstrumentation) || void 0 === Qk ? void 0 : Qk.excludeItem,
        initialActivityTimeout: Mr(null === (wk = kk.userActionsInstrumentation) || void 0 === wk ? void 0 : wk.initialActivityTimeout, 100, (kk => Uk.warn(kk)))
      };
      return AR(AR({}, nk), {}, {
        batching: AR(AR({}, zQ), kk.batching),
        dedupe: Ak,
        globalObjectKey: Ek,
        instrumentations: ZQ(Gk, kk),
        internalLoggerLevel: Lk,
        isolate: Dk,
        logArgsSerializer: bk,
        metas: Bk,
        parseStacktrace: Dj,
        paused: Ik,
        preventGlobalExposure: dk,
        transports: ck,
        unpatchedConsole: lk,
        eventDomain: Ck,
        ignoreUrls: [...null !== (Tk = kk.ignoreUrls) && void 0 !== Tk ? Tk : [], ...Sk ? [Sk] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: AR(AR(AR({}, yk), kk.sessionTracking), tQ({
          trackGeolocation: kk.trackGeolocation,
          sessionTracking: kk.sessionTracking
        })),
        userActionsInstrumentation: ak,
        experimental: {
          trackNavigation: Kk
        }
      })
    }

    function ZQ(kk, Rk) {
      let {
        experimental: jk
      } = Rk;
      var rk;
      const Yk = null !== (rk = null === jk || void 0 === jk ? void 0 : jk.trackNavigation) && void 0 !== rk && rk;
      return kk.filter((kk => !("@grafana/faro-web-sdk:instrumentation-navigation" === kk.name && !Yk)))
    }

    function oQ(kk) {
      var Rk, jk, rk;
      const {
        page: Yk,
        generatePageId: Qk
      } = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.pageTracking) && void 0 !== Rk ? Rk : {}, wk = [hY, gY, KQ({
        generatePageId: Qk,
        initialPageMeta: Yk
      }), ...null !== (jk = kk.metas) && void 0 !== jk ? jk : [], WY];
      return pk(null === (rk = window) || void 0 === rk ? void 0 : rk.k6) ? [...wk, SQ] : wk
    }

    function tQ(kk) {
      let {
        trackGeolocation: Rk,
        sessionTracking: jk
      } = kk;
      var rk;
      const Yk = {};
      return Kk(Rk) && (Yk.geoLocationTrackingEnabled = Rk), hk(Yk) ? {} : {
        session: AR(AR({}, null !== (rk = null === jk || void 0 === jk ? void 0 : jk.session) && void 0 !== rk ? rk : {}), {}, {
          overrides: Yk
        })
      }
    }
    const XQ = new WeakSet;

    function xQ(kk) {
      return XQ.add(kk), kk
    }

    function JQ(kk, Rk) {
      if (kk.capture) return xQ(kk.capture(Rk));
      const jk = xQ(kk.value);
      return null === Rk || void 0 === Rk || Rk(), jk
    }

    function NQ(kk) {
      const Rk = `__faroBundleId_${kk}`,
        jk = null === Uk || void 0 === Uk ? void 0 : Uk[Rk];
      if ("string" === typeof jk && "" !== jk) return jk;
      const rk = "undefined" !== typeof window ? window[Rk] : void 0;
      return "string" === typeof rk && "" !== rk ? rk : void 0
    }

    function vQ(kk) {
      var Rk, jk;
      const rk = kk.config.app.name,
        Yk = rk ? function(kk) {
          return null === Uk || void 0 === Uk ? void 0 : Uk[`__faroGitHash_${kk}`]
        }(rk) : void 0,
        Qk = {
          sdk: {
            version: rj,
            name: "faro"
          },
          app: MR({
            bundleId: rk && NQ(rk)
          }, void 0 !== Yk ? {
            gitHash: Yk
          } : {})
        },
        wk = null === (Rk = kk.config.sessionTracking) || void 0 === Rk ? void 0 : Rk.session;
      wk && kk.api.setSession(wk), kk.config.app && (Qk.app = MR(MR({}, kk.config.app), Qk.app)), kk.config.user && (Qk.user = kk.config.user), kk.config.view && (Qk.view = kk.config.view), kk.metas.add(Qk, ...null !== (jk = kk.config.metas) && void 0 !== jk ? jk : [])
    }
    var fQ = class {
      constructor(kk, Rk) {
        var jk, rk;
        this.signalBuffer = [], this.itemLimit = null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.itemLimit) && void 0 !== jk ? jk : 50, this.sendTimeout = null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.sendTimeout) && void 0 !== rk ? rk : 250, this.paused = (null === Rk || void 0 === Rk ? void 0 : Rk.paused) || !1, this.sendFn = kk, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(kk) {
        this.paused || (this.signalBuffer.push(kk), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(kk) {
        const Rk = new Map;
        return kk.forEach((kk => {
          const jk = JSON.stringify(kk.meta);
          let rk = Rk.get(jk);
          rk = void 0 === rk ? [kk] : [...rk, kk], Rk.set(jk, rk)
        })), Array.from(Rk.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const kk = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(kk).forEach(this.sendFn)
        } catch (Rk) {
          throw this.signalBuffer = [...kk, ...this.signalBuffer], this.trimBufferToLimit(), Rk
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function iQ(kk, Rk, jk, rk) {
      var Yk;
      Rk.debug("Initializing transports");
      const Qk = [];
      let wk = [];
      const Tk = kk => {
        let Rk = kk;
        for (const rk of wk) {
          const kk = Rk.map(rk).filter(Boolean);
          if (0 === kk.length) return [];
          Rk = VQ(kk, jk)
        }
        return Rk
      };
      let ck;
      (null === (Yk = jk.batching) || void 0 === Yk ? void 0 : Yk.enabled) && (ck = new fQ((kk => {
        const jk = Tk(kk);
        if (0 !== jk.length)
          for (const rk of Qk) Rk.debug(`Transporting item using ${rk.name}\n`, jk), rk.isBatched() && rk.send(jk)
      }), {
        sendTimeout: jk.batching.sendTimeout,
        itemLimit: jk.batching.itemLimit,
        paused: jk.paused
      }));
      return {
        add: function() {
          Rk.debug("Adding transports");
          for (var Yk = arguments.length, wk = new Array(Yk), Tk = 0; Tk < Yk; Tk++) wk[Tk] = arguments[Tk];
          wk.forEach((Yk => {
            Rk.debug(`Adding "${Yk.name}" transport`), Qk.some((kk => kk === Yk)) ? Rk.warn(`Transport ${Yk.name} is already added`) : (Yk.unpatchedConsole = kk, Yk.internalLogger = Rk, Yk.config = jk, Yk.metas = rk, Qk.push(Yk))
          }))
        },
        addBeforeSendHooks: function() {
          Rk.debug("Adding beforeSendHooks\n", wk);
          for (var kk = arguments.length, jk = new Array(kk), rk = 0; rk < kk; rk++) jk[rk] = arguments[rk];
          jk.forEach((kk => {
            kk && wk.push(kk)
          }))
        },
        getBeforeSendHooks: () => [...wk],
        execute: kk => {
          var Yk;
          if (!jk.paused && iR(rk).shouldCapture()) {
            if (Ak = kk.meta, !XQ.has(Ak)) {
              var wk, yk, Uk;
              const Rk = null === (wk = rk.value.session) || void 0 === wk ? void 0 : wk.id,
                Yk = JQ(rk);
              if (jk.paused) return;
              const Qk = MR({}, kk.meta);
              (null === (yk = Qk.session) || void 0 === yk ? void 0 : yk.id) === Rk && (null === (Uk = Yk.session) || void 0 === Uk ? void 0 : Uk.id) !== Rk && (void 0 === Yk.session ? delete Qk.session : Qk.session = Yk.session), kk = MR(MR({}, kk), {}, {
                meta: xQ(Qk)
              })
            }
            var Ak;
            (null === (Yk = jk.batching) || void 0 === Yk ? void 0 : Yk.enabled) && (null === ck || void 0 === ck || ck.addItem(kk)), (kk => {
              var rk;
              if ((null === (rk = jk.batching) || void 0 === rk ? void 0 : rk.enabled) && Qk.every((kk => kk.isBatched()))) return;
              const [Yk] = Tk([kk]);
              if (void 0 !== Yk)
                for (const Tk of Qk) {
                  var wk;
                  Rk.debug(`Transporting item using ${Tk.name}\n`, Yk), Tk.isBatched() ? (null === (wk = jk.batching) || void 0 === wk ? void 0 : wk.enabled) || Tk.send([Yk]) : Tk.send(Yk)
                }
            })(kk)
          }
        },
        isPaused: () => jk.paused,
        pause: () => {
          Rk.debug("Pausing transports"), null === ck || void 0 === ck || ck.pause(), jk.paused = !0
        },
        remove: function() {
          Rk.debug("Removing transports");
          for (var kk = arguments.length, jk = new Array(kk), rk = 0; rk < kk; rk++) jk[rk] = arguments[rk];
          jk.forEach((kk => {
            Rk.debug(`Removing "${kk.name}" transport`);
            const jk = Qk.indexOf(kk); - 1 !== jk ? Qk.splice(jk, 1) : Rk.warn(`Transport "${kk.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var kk = arguments.length, jk = new Array(kk), rk = 0; rk < kk; rk++) jk[rk] = arguments[rk];
          Rk.debug("Removing beforeSendHooks"), wk = wk.filter((kk => !jk.includes(kk)))
        },
        get transports() {
          return [...Qk]
        },
        unpause: () => {
          Rk.debug("Unpausing transports"), null === ck || void 0 === ck || ck.start(), jk.paused = !1
        }
      }
    }

    function VQ(kk, Rk) {
      if (Rk.preserveOriginalError)
        for (const jk of kk) "exception" === jk.type && delete jk.payload.originalError;
      return kk
    }
    let sQ = kj;

    function uQ(kk) {
      var Rk;
      return sQ = null !== (Rk = kk.unpatchedConsole) && void 0 !== Rk ? Rk : sQ, sQ
    }
    let PQ, mQ = mR;

    function hQ(kk, Rk) {
      return mQ = aQ(kk, Rk.internalLoggerLevel), mQ
    }

    function gQ(kk) {
      let {
        internalLogger: Rk,
        config: jk,
        metas: rk,
        transports: Yk,
        tracesApi: Qk,
        userActionsApi: wk
      } = kk;
      var Tk;
      Rk.debug("Initializing exceptions API");
      let ck = null;
      PQ = null !== (Tk = jk.parseStacktrace) && void 0 !== Tk ? Tk : PQ;
      const yk = kk => {
          Rk.debug("Changing stacktrace parser"), PQ = null !== kk && void 0 !== kk ? kk : PQ
        },
        {
          ignoreErrors: Uk = [],
          preserveOriginalError: Ak
        } = jk;
      return yk(jk.parseStacktrace), {
        changeStacktraceParser: yk,
        getStacktraceParser: () => PQ,
        pushError: function(kk) {
          let {
            skipDedupe: Tk,
            stackFrames: yk,
            type: Ck,
            context: Ek,
            spanContext: Gk,
            timestampOverwriteMs: Lk,
            originalError: Dk,
            fingerprint: bk,
            fatal: Bk
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(kk, Rk) {
              const {
                message: jk,
                name: rk,
                stack: Yk
              } = Rk;
              return Qk = kk, wk = jk + " " + rk + " " + Yk, Qk.some((kk => Sk(kk) ? wk.includes(kk) : !!wk.match(kk)));
              var Qk, wk
            }(Uk, null !== Dk && void 0 !== Dk ? Dk : kk)) try {
            var Ik, dk;
            if (!iR(rk).shouldCapture()) return;
            const Uk = JR(MR(MR({}, function(kk) {
                let Rk = kk.cause;
                Nk(Rk) ? Rk = kk.cause.toString() : null !== Rk && (pk(kk.cause) || Fk(kk.cause)) ? Rk = xR(kk.cause) : null != Rk && (Rk = kk.cause.toString());
                return null == Rk ? {} : {
                  cause: Rk
                }
              }(null !== Dk && void 0 !== Dk ? Dk : kk)), null !== Ek && void 0 !== Ek ? Ek : {})),
              Sk = MR(MR(MR(MR({
                type: Ck || kk.name || "Error",
                value: kk.message,
                timestamp: Lk ? DR(Lk) : LR(),
                trace: Gk ? {
                  trace_id: Gk.traceId,
                  span_id: Gk.spanId
                } : Qk.getTraceContext()
              }, hk(Uk) ? {} : {
                context: Uk
              }), Ak ? {
                originalError: Dk
              } : {}), bk ? {
                fingerprint: bk
              } : {}), void 0 !== Bk ? {
                fatal: Bk
              } : {});
            yk = null !== (Ik = yk) && void 0 !== Ik ? Ik : kk.stack ? null === PQ || void 0 === PQ ? void 0 : PQ(kk).frames : void 0, (null === yk || void 0 === yk ? void 0 : yk.length) && (Sk.stacktrace = {
              frames: yk
            });
            const qk = {
              type: Sk.type,
              value: Sk.value,
              stacktrace: Sk.stacktrace,
              context: Sk.context,
              fingerprint: Sk.fingerprint,
              fatal: null !== (dk = Sk.fatal) && void 0 !== dk && dk
            };
            if (!Tk && jk.dedupe && !lk(ck) && IR(qk, ck)) return void Rk.debug("Skipping error push because it is the same as the last one\n", Sk);
            const nk = ck,
              Kk = JQ(rk);
            if (ck !== nk && !Tk && jk.dedupe && IR(qk, ck)) return;
            ck = qk;
            const ak = {
              meta: Kk,
              payload: Sk,
              type: "exception"
            };
            Rk.debug("Pushing exception\n", ak), qY(wk.getActiveUserAction(), ak) || Yk.execute(ak)
          } catch (qk) {
            Rk.error("Error pushing event", qk)
          }
        }
      }
    }

    function eQ(kk, Rk, jk, rk, Yk) {
      Rk.debug("Initializing API");
      let Qk = null;
      const wk = function(kk) {
          let {
            transports: Rk,
            internalLogger: jk,
            config: rk,
            pushEvent: Yk
          } = kk;
          var Qk;
          const wk = null === (Qk = rk.userActionsInstrumentation) || void 0 === Qk ? void 0 : Qk.excludeItem;
          let Tk;
          const ck = () => Tk;
          return {
            startUserAction: (kk, rk, Qk) => {
              if (void 0 === ck()) {
                const jk = new lY({
                  name: kk,
                  transports: Rk,
                  attributes: rk,
                  trigger: (null === Qk || void 0 === Qk ? void 0 : Qk.triggerName) || "faroApiCall",
                  importance: (null === Qk || void 0 === Qk ? void 0 : Qk.importance) || IY.Normal,
                  trackUserActionsExcludeItem: wk,
                  pushEvent: Yk
                });
                return jk.filter((kk => [3, 2].includes(kk))).first().subscribe((() => {
                  Tk = void 0
                })), SY.notify({
                  type: BY,
                  userAction: jk,
                  initialActivityTimeout: null === Qk || void 0 === Qk ? void 0 : Qk.initialActivityTimeout
                }), Tk = jk, Tk
              }
              jk.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: ck
          }
        }({
          transports: Yk,
          config: jk,
          internalLogger: Rk,
          pushEvent: (kk, jk, rk, Yk) => {
            Qk ? Qk(kk, jk, rk, Yk) : Rk.warn("pushEventImpl is not initialized. Event dropped:", {
              name: kk,
              attributes: jk,
              domain: rk,
              options: Yk
            })
          }
        }),
        Tk = function(kk, Rk, jk, rk, Yk) {
          let Qk;
          return Rk.debug("Initializing traces API"), {
            getOTEL: () => Qk,
            getTraceContext: () => {
              const kk = null === Qk || void 0 === Qk ? void 0 : Qk.trace.getSpanContext(Qk.context.active());
              return kk ? {
                trace_id: kk.traceId,
                span_id: kk.spanId
              } : void 0
            },
            initOTEL: (kk, jk) => {
              Rk.debug("Initializing OpenTelemetry"), Qk = {
                trace: kk,
                context: jk
              }
            },
            isOTELInitialized: () => !!Qk,
            pushTraces: kk => {
              try {
                if (!iR(rk).shouldCapture()) return;
                const jk = {
                  type: "trace",
                  payload: kk,
                  meta: JQ(rk)
                };
                Rk.debug("Pushing trace\n", jk), Yk.execute(jk)
              } catch (jk) {
                Rk.error("Error pushing trace\n", jk)
              }
            }
          }
        }(0, Rk, 0, rk, Yk),
        ck = {
          unpatchedConsole: kk,
          internalLogger: Rk,
          userActionsApi: wk,
          config: jk,
          metas: rk,
          transports: Yk,
          tracesApi: Tk
        },
        yk = function(kk) {
          let {
            internalLogger: Rk,
            config: jk,
            metas: rk,
            transports: Yk,
            tracesApi: Qk,
            userActionsApi: wk
          } = kk, Tk = null;
          return {
            pushEvent: function(kk, ck, yk) {
              let {
                skipDedupe: Uk,
                spanContext: Ak,
                timestampOverwriteMs: Ck,
                customPayloadTransformer: Ek = kk => kk
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!iR(rk).shouldCapture()) return;
                const Gk = JR(ck),
                  Lk = Ek({
                    name: kk,
                    domain: null !== yk && void 0 !== yk ? yk : jk.eventDomain,
                    attributes: hk(Gk) ? void 0 : Gk,
                    timestamp: Ck ? DR(Ck) : LR(),
                    trace: Ak ? {
                      trace_id: Ak.traceId,
                      span_id: Ak.spanId
                    } : Qk.getTraceContext()
                  }),
                  Dk = {
                    name: Lk.name,
                    attributes: Lk.attributes,
                    domain: Lk.domain
                  };
                if (!Uk && jk.dedupe && !lk(Tk) && IR(Dk, Tk)) return void Rk.debug("Skipping event push because it is the same as the last one\n", Lk);
                const bk = Tk,
                  Bk = JQ(rk);
                if (Tk !== bk && !Uk && jk.dedupe && IR(Dk, Tk)) return;
                Tk = Dk;
                const Ik = {
                  meta: Bk,
                  payload: Lk,
                  type: "event"
                };
                Rk.debug("Pushing event\n", Ik), qY(wk.getActiveUserAction(), Ik) || Yk.execute(Ik)
              } catch (Gk) {
                Rk.error("Error pushing event", Gk)
              }
            }
          }
        }(ck);
      return Qk = yk.pushEvent, MR(MR(MR(MR(MR(MR(MR({}, Tk), gQ(ck)), function(kk) {
        let Rk, jk, rk, Yk, {
          internalLogger: Qk,
          metas: wk
        } = kk;
        Qk.debug("Initializing meta API");
        const Tk = kk => {
            jk && wk.remove(jk), jk = {
              user: kk
            }, wk.add(jk)
          },
          ck = (kk, jk) => {
            var rk;
            const Yk = null === jk || void 0 === jk ? void 0 : jk.overrides,
              Qk = Yk ? {
                overrides: MR(MR({}, null === Rk || void 0 === Rk || null === (rk = Rk.session) || void 0 === rk ? void 0 : rk.overrides), Yk)
              } : {};
            Rk && wk.remove(Rk), Rk = {
              session: MR(MR({}, hk(kk) ? void 0 : kk), Qk)
            }, wk.add(Rk)
          },
          yk = (kk, Rk) => {
            iR(wk).notifySessionUpdate({
              type: "replace",
              session: kk,
              overrides: null === Rk || void 0 === Rk ? void 0 : Rk.overrides
            }), ck(kk, Rk)
          },
          Uk = () => wk.value.session,
          Ak = () => wk.value.page;
        return {
          setUser: Tk,
          resetUser: Tk,
          setSession: yk,
          resetSession: yk,
          getSession: Uk,
          setView: (kk, Rk) => {
            var jk;
            if ((null === Rk || void 0 === Rk ? void 0 : Rk.overrides) && (iR(wk).notifySessionUpdate({
                type: "overrides",
                overrides: Rk.overrides
              }), ck(Uk(), {
                overrides: Rk.overrides
              })), (null === rk || void 0 === rk || null === (jk = rk.view) || void 0 === jk ? void 0 : jk.name) === (null === kk || void 0 === kk ? void 0 : kk.name)) return;
            const Yk = rk;
            rk = {
              view: kk
            }, wk.add(rk), Yk && wk.remove(Yk)
          },
          getView: () => wk.value.view,
          setPage: kk => {
            var Rk;
            const jk = Sk(kk) ? MR(MR({}, null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.page) && void 0 !== Rk ? Rk : Ak()), {}, {
              id: kk
            }) : kk;
            Yk && wk.remove(Yk), Yk = {
              page: jk
            }, wk.add(Yk)
          },
          getPage: Ak
        }
      }(ck)), function(kk) {
        let {
          internalLogger: Rk,
          config: jk,
          metas: rk,
          transports: Yk,
          tracesApi: Qk,
          userActionsApi: wk
        } = kk;
        var Tk;
        Rk.debug("Initializing logs API");
        let ck = null;
        const yk = null !== (Tk = jk.logArgsSerializer) && void 0 !== Tk ? Tk : Zj;
        return {
          pushLog: function(kk) {
            let {
              context: Tk,
              level: Uk,
              skipDedupe: Ak,
              spanContext: Ck,
              timestampOverwriteMs: Ek
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!iR(rk).shouldCapture()) return;
              const Gk = JR(Tk),
                Lk = {
                  message: yk(kk),
                  level: null !== Uk && void 0 !== Uk ? Uk : "log",
                  context: hk(Gk) ? void 0 : Gk,
                  timestamp: Ek ? DR(Ek) : LR(),
                  trace: Ck ? {
                    trace_id: Ck.traceId,
                    span_id: Ck.spanId
                  } : Qk.getTraceContext()
                },
                Dk = {
                  message: Lk.message,
                  level: Lk.level,
                  context: Lk.context
                };
              if (!Ak && jk.dedupe && !lk(ck) && IR(Dk, ck)) return void Rk.debug("Skipping log push because it is the same as the last one\n", Lk);
              const bk = ck,
                Bk = JQ(rk);
              if (ck !== bk && !Ak && jk.dedupe && IR(Dk, ck)) return;
              ck = Dk;
              const Ik = {
                type: "log",
                payload: Lk,
                meta: Bk
              };
              Rk.debug("Pushing log\n", Ik), qY(wk.getActiveUserAction(), Ik) || Yk.execute(Ik)
            } catch (Gk) {
              Rk.error("Error pushing log\n", Gk)
            }
          }
        }
      }(ck)), function(kk) {
        let {
          internalLogger: Rk,
          config: jk,
          metas: rk,
          transports: Yk,
          tracesApi: Qk,
          userActionsApi: wk
        } = kk;
        Rk.debug("Initializing measurements API");
        let Tk = null;
        return {
          pushMeasurement: function(kk) {
            let {
              skipDedupe: ck,
              context: yk,
              spanContext: Uk,
              timestampOverwriteMs: Ak
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!iR(rk).shouldCapture()) return;
              const Ck = JR(yk),
                Ek = MR(MR({}, kk), {}, {
                  trace: Uk ? {
                    trace_id: Uk.traceId,
                    span_id: Uk.spanId
                  } : Qk.getTraceContext(),
                  timestamp: Ak ? DR(Ak) : LR(),
                  context: hk(Ck) ? void 0 : Ck
                }),
                Gk = {
                  type: Ek.type,
                  values: Ek.values,
                  context: Ek.context
                };
              if (!ck && jk.dedupe && !lk(Tk) && IR(Gk, Tk)) return void Rk.debug("Skipping measurement push because it is the same as the last one\n", Ek);
              const Lk = Tk,
                Dk = JQ(rk);
              if (Tk !== Lk && !ck && jk.dedupe && IR(Gk, Tk)) return;
              Tk = Gk;
              const bk = {
                type: "measurement",
                payload: Ek,
                meta: Dk
              };
              Rk.debug("Pushing measurement\n", bk), qY(wk.getActiveUserAction(), bk) || Yk.execute(bk)
            } catch (Ck) {
              Rk.error("Error pushing measurement\n", Ck)
            }
          }
        }
      }(ck)), yk), wk)
    }

    function WQ(kk) {
      const Rk = uQ(kk),
        jk = hQ(Rk, kk);
      if (Gk() && !kk.isolate) return void jk.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      jk.debug("Initializing");
      const rk = function(kk, Rk) {
          let jk, rk = [],
            Yk = [],
            Qk = [],
            wk = 0,
            Tk = 0;
          const ck = () => rk.reduce(((kk, Rk) => Object.assign(kk, zk(Rk) ? Rk() : Rk)), {}),
            yk = () => {
              if (Yk.length) {
                const kk = ck();
                Yk.forEach((Rk => Rk(kk)))
              }
            };
          return {
            add: function() {
              for (var kk = arguments.length, jk = new Array(kk), Yk = 0; Yk < kk; Yk++) jk[Yk] = arguments[Yk];
              Rk.debug("Adding metas\n", jk), rk.push(...jk), yk()
            },
            remove: function() {
              for (var kk = arguments.length, jk = new Array(kk), Yk = 0; Yk < kk; Yk++) jk[Yk] = arguments[Yk];
              Rk.debug("Removing metas\n", jk), rk = rk.filter((kk => !jk.includes(kk))), yk()
            },
            addListener: kk => {
              Rk.debug("Adding metas listener\n", kk), Yk.push(kk)
            },
            removeListener: kk => {
              Rk.debug("Removing metas listener\n", kk), Yk = Yk.filter((Rk => Rk !== kk))
            },
            capture: kk => {
              var Rk;
              const rk = void 0 !== jk,
                Yk = null !== (Rk = jk) && void 0 !== Rk ? Rk : Qk;
              rk || (jk = Yk, wk = 0, Tk = Yk.length);
              try {
                for (; wk < Tk;) {
                  const kk = Yk[wk++];
                  null === kk || void 0 === kk || kk()
                }
                const Rk = xQ(ck());
                return null === kk || void 0 === kk || kk(), Rk
              } finally {
                rk || (jk = void 0)
              }
            },
            addCaptureListener: kk => {
              Qk.push(kk)
            },
            removeCaptureListener: kk => {
              Qk = Qk.filter((Rk => Rk !== kk))
            },
            get value() {
              return ck()
            }
          }
        }(0, jk),
        Yk = iQ(Rk, jk, kk, rk),
        Qk = eQ(Rk, jk, kk, rk, Yk),
        wk = function(kk, Rk, jk, rk, Yk, Qk) {
          Rk.debug("Initializing instrumentations");
          const wk = [];
          return {
            add: function() {
              Rk.debug("Adding instrumentations");
              for (var Tk = arguments.length, ck = new Array(Tk), yk = 0; yk < Tk; yk++) ck[yk] = arguments[yk];
              ck.forEach((Tk => {
                Rk.debug(`Adding "${Tk.name}" instrumentation`), wk.some((kk => kk.name === Tk.name)) ? Rk.warn(`Instrumentation ${Tk.name} is already added`) : (Tk.unpatchedConsole = kk, Tk.internalLogger = Rk, Tk.config = jk, Tk.metas = rk, Tk.transports = Yk, Tk.api = Qk, wk.push(Tk), Tk.initialize())
              }))
            },
            get instrumentations() {
              return [...wk]
            },
            remove: function() {
              Rk.debug("Removing instrumentations");
              for (var kk = arguments.length, jk = new Array(kk), rk = 0; rk < kk; rk++) jk[rk] = arguments[rk];
              jk.forEach((kk => {
                var jk, rk;
                Rk.debug(`Removing "${kk.name}" instrumentation`);
                const Yk = wk.reduce(((Rk, jk, rk) => null === Rk && jk.name === kk.name ? rk : null), null);
                null !== Yk ? (null === (jk = (rk = wk[Yk]).destroy) || void 0 === jk || jk.call(rk), wk.splice(Yk, 1)) : Rk.warn(`Instrumentation "${kk.name}" is not added`)
              }))
            }
          }
        }(Rk, jk, kk, rk, Yk, Qk),
        Tk = Dk(Rk, jk, kk, rk, Yk, Qk, wk);
      return vQ(Tk),
        function(kk) {
          kk.transports.add(...kk.config.transports), kk.transports.addBeforeSendHooks(kk.config.beforeSend)
        }(Tk),
        function(kk) {
          kk.instrumentations.add(...kk.config.instrumentations)
        }(Tk), Tk
    }

    function OQ(kk) {
      const Rk = HQ(kk);
      if (Rk) return WQ(Rk)
    }
  },
  10211: function(kk, Rk, jk) {
    var rk;
    ! function(Yk, Qk) {
      var wk = "function",
        Tk = "undefined",
        ck = "object",
        yk = "string",
        Uk = "major",
        Ak = "model",
        Ck = "name",
        Ek = "type",
        Gk = "vendor",
        Lk = "version",
        Dk = "architecture",
        bk = "console",
        Bk = "mobile",
        Ik = "tablet",
        dk = "smarttv",
        lk = "wearable",
        Sk = "embedded",
        qk = "Amazon",
        nk = "Apple",
        Kk = "ASUS",
        ak = "BlackBerry",
        pk = "Browser",
        zk = "Chrome",
        Fk = "Firefox",
        Hk = "Google",
        Zk = "Honor",
        tk = "Huawei",
        Xk = "LG",
        xk = "Microsoft",
        Jk = "Motorola",
        Nk = "Nvidia",
        vk = "OnePlus",
        fk = "Opera",
        ik = "OPPO",
        Vk = "Samsung",
        sk = "Sharp",
        uk = "Sony",
        Pk = "Xiaomi",
        mk = "Zebra",
        hk = "Facebook",
        gk = "Chromium OS",
        ek = "Mac OS",
        Wk = " Browser",
        Ok = function(kk) {
          for (var Rk = {}, jk = 0; jk < kk.length; jk++) Rk[kk[jk].toUpperCase()] = kk[jk];
          return Rk
        },
        Mk = function(kk, Rk) {
          return typeof kk === yk && -1 !== kR(Rk).indexOf(kR(kk))
        },
        kR = function(kk) {
          return kk.toLowerCase()
        },
        RR = function(kk, Rk) {
          if (typeof kk === yk) return kk = kk.replace(/^\s\s*/, ""), typeof Rk === Tk ? kk : kk.substring(0, 500)
        },
        jR = function(kk, Rk) {
          for (var jk, rk, Yk, Tk, yk, Uk, Ak = 0; Ak < Rk.length && !yk;) {
            var Ck = Rk[Ak],
              Ek = Rk[Ak + 1];
            for (jk = rk = 0; jk < Ck.length && !yk && Ck[jk];)
              if (yk = Ck[jk++].exec(kk))
                for (Yk = 0; Yk < Ek.length; Yk++) Uk = yk[++rk], typeof(Tk = Ek[Yk]) === ck && Tk.length > 0 ? 2 === Tk.length ? typeof Tk[1] == wk ? this[Tk[0]] = Tk[1].call(this, Uk) : this[Tk[0]] = Tk[1] : 3 === Tk.length ? typeof Tk[1] !== wk || Tk[1].exec && Tk[1].test ? this[Tk[0]] = Uk ? Uk.replace(Tk[1], Tk[2]) : Qk : this[Tk[0]] = Uk ? Tk[1].call(this, Uk, Tk[2]) : Qk : 4 === Tk.length && (this[Tk[0]] = Uk ? Tk[3].call(this, Uk.replace(Tk[1], Tk[2])) : Qk) : this[Tk] = Uk || Qk;
            Ak += 2
          }
        },
        rR = function(kk, Rk) {
          for (var jk in Rk)
            if (typeof Rk[jk] === ck && Rk[jk].length > 0) {
              for (var rk = 0; rk < Rk[jk].length; rk++)
                if (Mk(Rk[jk][rk], kk)) return "?" === jk ? Qk : jk
            } else if (Mk(Rk[jk], kk)) return "?" === jk ? Qk : jk;
          return Rk.hasOwnProperty("*") ? Rk["*"] : kk
        },
        YR = {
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
            [Lk, [Ck, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Lk, [Ck, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Ck, Lk],
            [/opios[\/ ]+([\w\.]+)/i],
            [Lk, [Ck, fk + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Lk, [Ck, fk + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Lk, [Ck, fk]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Lk, [Ck, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Lk, [Ck, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Ck, Lk],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Lk, [Ck, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Lk, [Ck, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Lk, [Ck, "UC" + pk]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Lk, [Ck, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Lk, [Ck, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Lk, [Ck, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Lk, [Ck, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Lk, [Ck, "Smart Lenovo " + pk]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Ck, /(.+)/, "$1 Secure " + pk], Lk
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Lk, [Ck, Fk + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Lk, [Ck, fk + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Lk, [Ck, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Lk, [Ck, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Lk, [Ck, fk + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Lk, [Ck, "MIUI" + Wk]],
            [/fxios\/([\w\.-]+)/i],
            [Lk, [Ck, Fk]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Lk, [Ck, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Ck, /(.+)/, "$1Browser"], Lk
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Ck, /(.+)/, "$1" + Wk], Lk
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Lk, [Ck, Vk + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Lk, [Ck, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Ck, "Sogou Mobile"], Lk
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Ck, Lk],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Ck],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Lk, Ck],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Ck, hk], Lk
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Ck, Lk],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Lk, [Ck, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Lk, [Ck, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Lk, [Ck, zk + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Ck, zk + " WebView"], Lk
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Lk, [Ck, "Android " + pk]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Ck, Lk],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Lk, [Ck, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Lk, Ck],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Ck, [Lk, rR, {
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
            [Ck, Lk],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Ck, "Netscape"], Lk
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Ck, Lk],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Lk, [Ck, Fk + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Ck, [Lk, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Ck, [Lk, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Dk, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Dk, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Dk, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Dk, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Dk, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Dk, /ower/, "", kR]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Dk, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Dk, kR]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Ak, [Gk, Vk],
              [Ek, Ik]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Ak, [Gk, Vk],
              [Ek, Bk]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Ak, [Gk, nk],
              [Ek, Bk]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Ak, [Gk, nk],
              [Ek, Ik]
            ],
            [/(macintosh);/i],
            [Ak, [Gk, nk]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Ak, [Gk, sk],
              [Ek, Bk]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Ak, [Gk, Zk],
              [Ek, Ik]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Ak, [Gk, Zk],
              [Ek, Bk]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Ak, [Gk, tk],
              [Ek, Ik]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Ak, [Gk, tk],
              [Ek, Bk]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Ak, /_/g, " "],
              [Gk, Pk],
              [Ek, Ik]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Ak, /_/g, " "],
              [Gk, Pk],
              [Ek, Bk]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Ak, [Gk, ik],
              [Ek, Bk]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Ak, [Gk, rR, {
                OnePlus: ["304", "403", "203"],
                "*": ik
              }],
              [Ek, Ik]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Ak, [Gk, "Vivo"],
              [Ek, Bk]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Ak, [Gk, "Realme"],
              [Ek, Bk]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Ak, [Gk, Jk],
              [Ek, Bk]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Ak, [Gk, Jk],
              [Ek, Ik]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Ak, [Gk, Xk],
              [Ek, Ik]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Ak, [Gk, Xk],
              [Ek, Bk]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Ak, [Gk, "Lenovo"],
              [Ek, Ik]
            ],
            [/(nokia) (t[12][01])/i],
            [Gk, Ak, [Ek, Ik]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Ak, /_/g, " "],
              [Ek, Bk],
              [Gk, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Ak, [Gk, Hk],
              [Ek, Ik]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Ak, [Gk, Hk],
              [Ek, Bk]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Ak, [Gk, uk],
              [Ek, Bk]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Ak, "Xperia Tablet"],
              [Gk, uk],
              [Ek, Ik]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Ak, [Gk, vk],
              [Ek, Bk]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Ak, [Gk, qk],
              [Ek, Ik]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Ak, /(.+)/g, "Fire Phone $1"],
              [Gk, qk],
              [Ek, Bk]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Ak, Gk, [Ek, Ik]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Ak, [Gk, ak],
              [Ek, Bk]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Ak, [Gk, Kk],
              [Ek, Ik]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Ak, [Gk, Kk],
              [Ek, Bk]
            ],
            [/(nexus 9)/i],
            [Ak, [Gk, "HTC"],
              [Ek, Ik]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Gk, [Ak, /_/g, " "],
              [Ek, Bk]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Ak, [Gk, "TCL"],
              [Ek, Ik]
            ],
            [/(itel) ((\w+))/i],
            [
              [Gk, kR], Ak, [Ek, rR, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Ak, [Gk, "Acer"],
              [Ek, Ik]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Ak, [Gk, "Meizu"],
              [Ek, Bk]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Ak, [Gk, "Ulefone"],
              [Ek, Bk]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Ak, [Gk, "Energizer"],
              [Ek, Bk]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Ak, [Gk, "Cat"],
              [Ek, Bk]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Ak, [Gk, "Smartfren"],
              [Ek, Bk]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Ak, [Gk, "Nothing"],
              [Ek, Bk]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Ak, [Gk, "Archos"],
              [Ek, Ik]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Ak, [Gk, "Archos"],
              [Ek, Bk]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Gk, Ak, [Ek, Ik]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Gk, Ak, [Ek, Bk]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Gk, Ak, [Ek, Ik]],
            [/(surface duo)/i],
            [Ak, [Gk, xk],
              [Ek, Ik]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Ak, [Gk, "Fairphone"],
              [Ek, Bk]
            ],
            [/(u304aa)/i],
            [Ak, [Gk, "AT&T"],
              [Ek, Bk]
            ],
            [/\bsie-(\w*)/i],
            [Ak, [Gk, "Siemens"],
              [Ek, Bk]
            ],
            [/\b(rct\w+) b/i],
            [Ak, [Gk, "RCA"],
              [Ek, Ik]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Ak, [Gk, "Dell"],
              [Ek, Ik]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Ak, [Gk, "Verizon"],
              [Ek, Ik]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Ak, [Gk, "Barnes & Noble"],
              [Ek, Ik]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Ak, [Gk, "NuVision"],
              [Ek, Ik]
            ],
            [/\b(k88) b/i],
            [Ak, [Gk, "ZTE"],
              [Ek, Ik]
            ],
            [/\b(nx\d{3}j) b/i],
            [Ak, [Gk, "ZTE"],
              [Ek, Bk]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Ak, [Gk, "Swiss"],
              [Ek, Bk]
            ],
            [/\b(zur\d{3}) b/i],
            [Ak, [Gk, "Swiss"],
              [Ek, Ik]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Ak, [Gk, "Zeki"],
              [Ek, Ik]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Gk, "Dragon Touch"], Ak, [Ek, Ik]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Ak, [Gk, "Insignia"],
              [Ek, Ik]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Ak, [Gk, "NextBook"],
              [Ek, Ik]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Gk, "Voice"], Ak, [Ek, Bk]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Gk, "LvTel"], Ak, [Ek, Bk]
            ],
            [/\b(ph-1) /i],
            [Ak, [Gk, "Essential"],
              [Ek, Bk]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Ak, [Gk, "Envizen"],
              [Ek, Ik]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Ak, [Gk, "MachSpeed"],
              [Ek, Ik]
            ],
            [/\btu_(1491) b/i],
            [Ak, [Gk, "Rotor"],
              [Ek, Ik]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Ak, [Gk, Nk],
              [Ek, Ik]
            ],
            [/(sprint) (\w+)/i],
            [Gk, Ak, [Ek, Bk]],
            [/(kin\.[onetw]{3})/i],
            [
              [Ak, /\./g, " "],
              [Gk, xk],
              [Ek, Bk]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Ak, [Gk, mk],
              [Ek, Ik]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Ak, [Gk, mk],
              [Ek, Bk]
            ],
            [/smart-tv.+(samsung)/i],
            [Gk, [Ek, dk]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Ak, /^/, "SmartTV"],
              [Gk, Vk],
              [Ek, dk]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Gk, Xk],
              [Ek, dk]
            ],
            [/(apple) ?tv/i],
            [Gk, [Ak, nk + " TV"],
              [Ek, dk]
            ],
            [/crkey/i],
            [
              [Ak, zk + "cast"],
              [Gk, Hk],
              [Ek, dk]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Ak, [Gk, qk],
              [Ek, dk]
            ],
            [/(shield \w+ tv)/i],
            [Ak, [Gk, Nk],
              [Ek, dk]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Ak, [Gk, sk],
              [Ek, dk]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Ak, [Gk, uk],
              [Ek, dk]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Ak, [Gk, Pk],
              [Ek, dk]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Gk, Ak, [Ek, dk]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Gk, RR],
              [Ak, RR],
              [Ek, dk]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Ak, [Ek, dk]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Ek, dk]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Gk, Ak, [Ek, bk]],
            [/droid.+; (shield)( bui|\))/i],
            [Ak, [Gk, Nk],
              [Ek, bk]
            ],
            [/(playstation \w+)/i],
            [Ak, [Gk, uk],
              [Ek, bk]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Ak, [Gk, xk],
              [Ek, bk]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Ak, [Gk, Vk],
              [Ek, lk]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Gk, Ak, [Ek, lk]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Ak, [Gk, ik],
              [Ek, lk]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Ak, [Gk, nk],
              [Ek, lk]
            ],
            [/(opwwe\d{3})/i],
            [Ak, [Gk, vk],
              [Ek, lk]
            ],
            [/(moto 360)/i],
            [Ak, [Gk, Jk],
              [Ek, lk]
            ],
            [/(smartwatch 3)/i],
            [Ak, [Gk, uk],
              [Ek, lk]
            ],
            [/(g watch r)/i],
            [Ak, [Gk, Xk],
              [Ek, lk]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Ak, [Gk, mk],
              [Ek, lk]
            ],
            [/droid.+; (glass) \d/i],
            [Ak, [Gk, Hk],
              [Ek, lk]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Gk, Ak, [Ek, lk]],
            [/; (quest( \d| pro)?)/i],
            [Ak, [Gk, hk],
              [Ek, lk]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Gk, [Ek, Sk]],
            [/(aeobc)\b/i],
            [Ak, [Gk, qk],
              [Ek, Sk]
            ],
            [/(homepod).+mac os/i],
            [Ak, [Gk, nk],
              [Ek, Sk]
            ],
            [/windows iot/i],
            [
              [Ek, Sk]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Ak, [Ek, Bk]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Ak, [Ek, Ik]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Ek, Ik]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Ek, Bk]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Ak, [Gk, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Lk, [Ck, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Ck, Lk],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Lk, [Ck, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Ck, Lk],
            [/ladybird\//i],
            [
              [Ck, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Lk, Ck]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Ck, Lk],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Ck, [Lk, rR, YR]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Lk, rR, YR],
              [Ck, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Lk, /_/g, "."],
              [Ck, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Ck, ek],
              [Lk, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Lk, Ck],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Ck, /(.+)/, "$1 Touch"], Lk
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Ck, Lk],
            [/\(bb(10);/i],
            [Lk, [Ck, ak]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Lk, [Ck, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Lk, [Ck, Fk + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Lk, [Ck, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Lk, [Ck, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Lk, [Ck, zk + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Ck, gk], Lk
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Ck, Lk],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Ck, "Solaris"], Lk
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Ck, Lk]
          ]
        },
        wR = function(kk, Rk) {
          if (typeof kk === ck && (Rk = kk, kk = Qk), !(this instanceof wR)) return new wR(kk, Rk).getResult();
          var jk = typeof Yk !== Tk && Yk.navigator ? Yk.navigator : Qk,
            rk = kk || (jk && jk.userAgent ? jk.userAgent : ""),
            bk = jk && jk.userAgentData ? jk.userAgentData : Qk,
            dk = Rk ? function(kk, Rk) {
              var jk = {};
              for (var rk in kk) Rk[rk] && Rk[rk].length % 2 === 0 ? jk[rk] = Rk[rk].concat(kk[rk]) : jk[rk] = kk[rk];
              return jk
            }(QR, Rk) : QR,
            lk = jk && jk.userAgent == rk;
          return this.getBrowser = function() {
            var kk, Rk = {};
            return Rk[Ck] = Qk, Rk[Lk] = Qk, jR.call(Rk, rk, dk.browser), Rk[Uk] = typeof(kk = Rk[Lk]) === yk ? kk.replace(/[^\d\.]/g, "").split(".")[0] : Qk, lk && jk && jk.brave && typeof jk.brave.isBrave == wk && (Rk[Ck] = "Brave"), Rk
          }, this.getCPU = function() {
            var kk = {};
            return kk[Dk] = Qk, jR.call(kk, rk, dk.cpu), kk
          }, this.getDevice = function() {
            var kk = {};
            return kk[Gk] = Qk, kk[Ak] = Qk, kk[Ek] = Qk, jR.call(kk, rk, dk.device), lk && !kk[Ek] && bk && bk.mobile && (kk[Ek] = Bk), lk && "Macintosh" == kk[Ak] && jk && typeof jk.standalone !== Tk && jk.maxTouchPoints && jk.maxTouchPoints > 2 && (kk[Ak] = "iPad", kk[Ek] = Ik), kk
          }, this.YB = function() {
            var kk = {};
            return kk[Ck] = Qk, kk[Lk] = Qk, jR.call(kk, rk, dk.engine), kk
          }, this.getOS = function() {
            var kk = {};
            return kk[Ck] = Qk, kk[Lk] = Qk, jR.call(kk, rk, dk.os), lk && !kk[Ck] && bk && bk.platform && "Unknown" != bk.platform && (kk[Ck] = bk.platform.replace(/chrome os/i, gk).replace(/macos/i, ek)), kk
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.YB(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return rk
          }, this.setUA = function(kk) {
            return rk = typeof kk === yk && kk.length > 500 ? RR(kk, 500) : kk, this
          }, this.setUA(rk), this
        };
      wR.VERSION = "1.0.41", wR.BROWSER = Ok([Ck, Lk, Uk]), wR.CPU = Ok([Dk]), wR.DEVICE = Ok([Ak, Gk, Ek, bk, Bk, dk, Ik, lk, Sk]), wR.ENGINE = wR.OS = Ok([Ck, Lk]), typeof Rk !== Tk ? (kk.exports && (Rk = kk.exports = wR), Rk.UAParser = wR) : jk.amdO ? (rk = function() {
        return wR
      }.call(Rk, jk, Rk, kk)) === Qk || (kk.exports = rk) : typeof Yk !== Tk && (Yk.UAParser = wR);
      var TR = typeof Yk !== Tk && (Yk.jQuery || Yk.Zepto);
      if (TR && !TR.ua) {
        var cR = new wR;
        TR.ua = cR.getResult(), TR.ua.get = function() {
          return cR.getUA()
        }, TR.ua.set = function(kk) {
          cR.setUA(kk);
          var Rk = cR.getResult();
          for (var jk in Rk) TR.ua[jk] = Rk[jk]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);