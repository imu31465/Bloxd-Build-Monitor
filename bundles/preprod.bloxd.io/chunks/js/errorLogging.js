export const id = 41;
export const ids = [41];
export const modules = {
  11280: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      BaseExtension: () => eC,
      BaseInstrumentation: () => CC,
      BaseTransport: () => BS,
      CSPInstrumentation: () => pS,
      ConsoleInstrumentation: () => rC,
      ConsoleTransport: () => Xo,
      EVENT_CLICK: () => Ae,
      EVENT_NAVIGATION: () => ye,
      EVENT_ROUTE_CHANGE: () => fe,
      EVENT_SESSION_EXTEND: () => pe,
      EVENT_SESSION_RESUME: () => le,
      EVENT_SESSION_START: () => Re,
      EVENT_VIEW_CHANGED: () => Ue,
      ErrorsInstrumentation: () => jC,
      FetchTransport: () => Uo,
      InternalLoggerLevel: () => He,
      LogLevel: () => AC,
      MAX_SESSION_PERSISTENCE_TIME: () => Gk,
      NavigationInstrumentation: () => sS,
      Observable: () => cC,
      PerformanceInstrumentation: () => mX,
      PersistentSessionsManager: () => he,
      SESSION_EXPIRATION_TIME: () => Tk,
      SESSION_INACTIVITY_TIME: () => wk,
      STORAGE_KEY: () => Sk,
      SessionInstrumentation: () => SC,
      TransportItemType: () => FS,
      UserActionInstrumentation: () => lS,
      UserActionState: () => QS,
      VERSION: () => XC,
      ViewInstrumentation: () => zC,
      VolatileSessionsManager: () => De,
      WebVitalsInstrumentation: () => MX,
      allLogLevels: () => UC,
      browserMeta: () => mS,
      buildStackFrame: () => oC,
      captureMetas: () => Do,
      createInternalLogger: () => Zo,
      createPromiseBuffer: () => Ko,
      createSession: () => gS,
      deepEqual: () => ce,
      defaultEventDomain: () => Xk,
      defaultExceptionType: () => nC,
      defaultGlobalObjectKey: () => ao,
      defaultInternalLoggerLevel: () => me,
      defaultLogLevel: () => yC,
      faro: () => Jk,
      genShortID: () => xe,
      getCurrentTimestamp: () => Qe,
      getDataFromSafariExtensions: () => uC,
      getIgnoreUrls: () => Ok,
      getInternalFaroFromGlobalObject: () => uk,
      getStackFramesFromError: () => QC,
      getTransportBody: () => Co,
      getUrlFromResource: () => Nk,
      getWebInstrumentations: () => IS,
      globalObject: () => Yk,
      initializeFaro: () => kT,
      internalGlobalObjectKey: () => dk,
      isArray: () => qk,
      isBoolean: () => nk,
      isDomError: () => Ek,
      isDomException: () => sk,
      isElement: () => tk,
      isElementDefined: () => Ik,
      isEmpty: () => mk,
      isError: () => hk,
      isErrorDefined: () => zk,
      isErrorEvent: () => Dk,
      isEvent: () => Lk,
      isEventDefined: () => jk,
      isFunction: () => ak,
      isInstanceOf: () => Ak,
      isInt: () => pk,
      isInternalFaroOnGlobalObject: () => Qk,
      isMap: () => Hk,
      isMapDefined: () => Wk,
      isNull: () => Uk,
      isNumber: () => lk,
      isObject: () => Zk,
      isPrimitive: () => Mk,
      isRegExp: () => bk,
      isString: () => Rk,
      isSymbol: () => fk,
      isSyntheticEvent: () => vk,
      isThenable: () => rk,
      isToString: () => ck,
      isTypeof: () => xk,
      isUndefined: () => yk,
      makeCoreConfig: () => ro,
      noop: () => We,
      osMeta: () => OS,
      parseStacktrace: () => JC,
      sdkMeta: () => NS,
      setInternalFaroOnGlobalObject: () => Kk,
      transportItemTypeToBodyKey: () => ko,
      unknownString: () => LC,
      userActionDataAttribute: () => OX,
      userActionTimeoutDataAttribute: () => gX
    });
    const Xk = "browser",
      Sk = "com.grafana.faro.session",
      Tk = 144e5,
      wk = 9e5,
      ik = 1e3,
      Gk = wk,
      Vk = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Gk
      };
    const Yk = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Ck.g ? Ck.g : "undefined" !== typeof self ? self : void 0;
    const dk = "_faroInternal";

    function uk() {
      return Yk[dk]
    }

    function Kk(kk) {
      kk.config.isolate ? kk.internalLogger.debug("Skipping registering internal Faro instance on global object") : (kk.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Yk, dk, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: kk
      }))
    }

    function Qk() {
      return dk in Yk
    }
    let Jk = {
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

    function Pk(kk, ek, Ck, Xk, Sk, Tk, wk) {
      return ek.debug("Initializing Faro"), Jk = {
          api: Tk,
          config: Ck,
          instrumentations: wk,
          internalLogger: ek,
          metas: Xk,
          pause: Sk.pause,
          transports: Sk,
          unpatchedConsole: kk,
          unpause: Sk.unpause
        }, Kk(Jk),
        function(kk) {
          if (kk.config.preventGlobalExposure) kk.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (kk.internalLogger.debug(`Registering public faro reference in the global scope using "${kk.config.globalObjectKey}" key`), kk.config.globalObjectKey in Yk) return void kk.internalLogger.warn(`Skipping global registration due to key "${kk.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Yk, kk.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: kk
            })
          }
        }(Jk), Jk
    }

    function xk(kk, ek) {
      return typeof kk === ek
    }

    function ck(kk, ek) {
      return Object.prototype.toString.call(kk) === `[object ${ek}]`
    }

    function Ak(kk, ek) {
      try {
        return kk instanceof ek
      } catch (Ck) {
        return !1
      }
    }
    const yk = kk => xk(kk, "undefined"),
      Uk = kk => xk(kk, "null"),
      Rk = kk => xk(kk, "string"),
      lk = kk => xk(kk, "number") && !isNaN(kk) || xk(kk, "bigint"),
      pk = kk => lk(kk) && Number.isInteger(kk),
      nk = kk => xk(kk, "boolean"),
      fk = kk => xk(kk, "symbol"),
      Zk = kk => !Uk(kk) && xk(kk, "object"),
      ak = kk => xk(kk, "function"),
      qk = kk => ck(kk, "Array"),
      bk = kk => ck(kk, "RegExp"),
      rk = kk => ak(null === kk || void 0 === kk ? void 0 : kk.then),
      Mk = kk => !Zk(kk) && !ak(kk),
      jk = "undefined" !== typeof Event,
      Lk = kk => jk && Ak(kk, Event),
      zk = "undefined" !== typeof Error,
      hk = kk => zk && Ak(kk, Error),
      Dk = kk => ck(kk, "ErrorEvent"),
      Ek = kk => ck(kk, "DOMError"),
      sk = kk => ck(kk, "DOMException"),
      Ik = "undefined" !== typeof Element,
      tk = kk => Ik && Ak(kk, Element),
      Wk = "undefined" !== typeof Map,
      Hk = kk => Wk && Ak(kk, Map),
      vk = kk => Zk(kk) && "nativeEvent" in kk && "preventDefault" in kk && "stopPropagation" in kk;

    function mk(kk) {
      return null == kk || (qk(kk) || Rk(kk) ? 0 === kk.length : !!Zk(kk) && 0 === Object.keys(kk).length)
    }

    function Ok() {
      return Jk.transports.transports.flatMap((kk => kk.getIgnoreUrls()))
    }

    function gk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Ok().some((ek => kk && null != kk.match(ek)))
    }

    function Nk(kk) {
      return Rk(kk) ? kk : kk instanceof URL ? kk.href : !mk(kk) && ak(null === kk || void 0 === kk ? void 0 : kk.toString) ? kk.toString() : void 0
    }
    const Bk = "sessionStorage",
      Fk = "localStorage";

    function ke(kk) {
      try {
        let ek;
        ek = window[kk];
        const Ck = "__faro_storage_test__";
        return ek.setItem(Ck, Ck), ek.removeItem(Ck), !0
      } catch (Ck) {
        var ek;
        return null === (ek = Jk.internalLogger) || void 0 === ek || ek.info(`Web storage of type ${kk} is not available. Reason: ${Ck}`), !1
      }
    }

    function ee(kk, ek) {
      return Te(ek) ? window[ek].getItem(kk) : null
    }

    function Ce(kk, ek, Ck) {
      if (Te(Ck)) try {
        window[Ck].setItem(kk, ek)
      } catch (Xk) {}
    }

    function Xe(kk, ek) {
      Te(ek) && window[ek].removeItem(kk)
    }
    const Se = ke(Fk),
      oe = ke(Bk);

    function Te(kk) {
      return kk === Fk ? Se : kk === Bk && oe
    }

    function we(kk) {
      return we = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, we(kk)
    }

    function ie(kk) {
      var ek = function(kk, ek) {
        if ("object" != we(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != we(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == we(ek) ? ek : ek + ""
    }

    function Ge(kk, ek, Ck) {
      return (ek = ie(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Ve(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Ye(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Ve(Object(Ck), !0).forEach((function(ek) {
          Ge(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Ve(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }

    function de() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk;
      var ek, Ck, Xk;
      const Sk = kk.config.sessionTracking,
        Tk = null !== (ek = null !== (Ck = null === Sk || void 0 === Sk || null === (Xk = Sk.sampler) || void 0 === Xk ? void 0 : Xk.call(Sk, {
          metas: kk.metas.value
        })) && void 0 !== Ck ? Ck : null === Sk || void 0 === Sk ? void 0 : Sk.samplingRate) && void 0 !== ek ? ek : 1,
        wk = "number" === typeof Tk ? function(kk) {
          return Math.min(1, Math.max(0, kk))
        }(Tk) : 0;
      if (!(wk > 0)) return !1;
      if (1 === wk) return !0;
      try {
        const kk = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === kk || void 0 === kk ? void 0 : kk.getRandomValues)) {
          const ek = new Uint32Array(1);
          return kk.getRandomValues(ek), ek[0] / Math.pow(2, 32) < wk
        }
      } catch (ik) {}
      return Math.random() < wk
    }

    function ue() {
      return Date.now()
    }

    function Ke() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Qe() {
      return (new Date).toISOString()
    }

    function Je(kk) {
      return new Date(kk).toISOString()
    }
    const Pe = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function xe() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const ek = new Uint32Array(kk),
        Ck = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Ck || void 0 === Ck ? void 0 : Ck.getRandomValues) Ck.getRandomValues(ek);
      else
        for (let Sk = 0; Sk < kk; Sk++) ek[Sk] = Math.floor(4294967296 * Math.random());
      let Xk = "";
      for (let Sk = 0; Sk < kk; Sk++) Xk += Pe[ek[Sk] % 59];
      return Xk
    }

    function ce(kk, ek) {
      if (kk === ek) return !0;
      if (xk(kk, "number") && isNaN(kk)) return xk(ek, "number") && isNaN(ek);
      const Ck = qk(kk),
        Xk = qk(ek);
      if (Ck !== Xk) return !1;
      if (Ck && Xk) {
        const Ck = kk.length;
        if (Ck !== ek.length) return !1;
        for (let Xk = Ck; 0 !== Xk--;)
          if (!ce(kk[Xk], ek[Xk])) return !1;
        return !0
      }
      const Sk = Zk(kk),
        Tk = Zk(ek);
      if (Sk !== Tk) return !1;
      if (kk && ek && Sk && Tk) {
        const Ck = Object.keys(kk),
          Xk = Object.keys(ek);
        if (Ck.length !== Xk.length) return !1;
        for (let kk of Ck)
          if (!Xk.includes(kk)) return !1;
        for (let Sk of Ck)
          if (!ce(kk[Sk], ek[Sk])) return !1;
        return !0
      }
      return !1
    }
    const Ae = "click",
      ye = "navigation",
      Ue = "view_changed",
      Re = "session_start",
      le = "session_resume",
      pe = "session_extend",
      ne = "service_name_override",
      fe = "route_change";

    function Ze() {
      let {
        sessionId: kk,
        started: ek,
        lastActivity: Ck,
        isSampled: Xk = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Sk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
      var Tk;
      const wk = ue(),
        ik = null === (Tk = Sk.config) || void 0 === Tk || null === (Tk = Tk.sessionTracking) || void 0 === Tk ? void 0 : Tk.generateSessionId;
      return null == kk && (kk = "function" === typeof ik ? ik() : xe()), {
        sessionId: kk,
        lastActivity: null !== Ck && void 0 !== Ck ? Ck : wk,
        started: null !== ek && void 0 !== ek ? ek : wk,
        isSampled: Xk
      }
    }

    function ae(kk) {
      if (null == kk) return !1;
      const ek = ue();
      return ek - kk.started < 144e5 && ek - kk.lastActivity < wk
    }

    function qe(kk) {
      let {
        fetchUserSession: ek,
        storeUserSession: Ck,
        adoptSession: Xk,
        updateInterval: Sk = 0
      } = kk, ik = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk, Gk = 0;
      return function() {
        let {
          forceSessionExtend: kk = !1,
          refreshActivity: Vk = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Yk, dk;
        if (!ek || !Ck) return;
        const uk = ue();
        if (!kk && uk < Gk && Gk - uk <= Sk) return;
        const Kk = ik.config.sessionTracking,
          Qk = null === Kk || void 0 === Kk ? void 0 : Kk.persistent;
        if (Qk && !Se || !Qk && !oe) return;
        const Jk = ek();
        if (Gk = Math.min(uk + Sk, (null !== (Yk = null === Jk || void 0 === Jk ? void 0 : Jk.started) && void 0 !== Yk ? Yk : uk) + Tk, (null !== (dk = null === Jk || void 0 === Jk ? void 0 : Jk.lastActivity) && void 0 !== dk ? dk : uk) + wk), !1 === kk && ae(Jk)) {
          var Pk;
          Vk && Ck(Ye(Ye({}, Jk), {}, {
            lastActivity: uk
          }));
          const kk = null === (Pk = ik.metas.value.session) || void 0 === Pk ? void 0 : Pk.id;
          null != Xk && null != Jk.sessionMeta && Jk.sessionId !== kk && Xk(Jk.sessionMeta)
        } else {
          var xk, ck, Ak;
          let kk = re(Ze({
            isSampled: de(ik)
          }, ik), Jk, ik);
          Gk = uk + Sk, Ck(kk), null === (xk = ik.api) || void 0 === xk || xk.setSession(kk.sessionMeta), null === Kk || void 0 === Kk || null === (ck = Kk.onSessionChange) || void 0 === ck || ck.call(Kk, null !== (Ak = null === Jk || void 0 === Jk ? void 0 : Jk.sessionMeta) && void 0 !== Ak ? Ak : null, kk.sessionMeta)
        }
      }
    }

    function be(kk) {
      let ek, {
          fetchUserSession: Ck,
          storeUserSession: Xk,
          updateInterval: Sk = 0
        } = kk,
        Tk = 0;
      return kk => {
        const wk = ue();
        if (kk === ek && wk < Tk && Tk - wk <= Sk) return;
        ek = kk, Tk = wk + Sk;
        const ik = Ck();
        (null === ik || void 0 === ik ? void 0 : ik.sessionId) === kk && ae(ik) && Xk(Ye(Ye({}, ik), {}, {
          lastActivity: wk
        }))
      }
    }

    function re(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jk;
      var Xk, Sk, Tk, wk, ik, Gk;
      const Vk = Ye(Ye({}, kk), {}, {
          sessionMeta: {
            id: kk.sessionId,
            attributes: je(Ye(Ye(Ye({}, null === (Xk = Ck.config.sessionTracking) || void 0 === Xk || null === (Xk = Xk.session) || void 0 === Xk ? void 0 : Xk.attributes), null !== (Sk = null === (Tk = Ck.metas.value.session) || void 0 === Tk ? void 0 : Tk.attributes) && void 0 !== Sk ? Sk : {}), {}, {
              isSampled: kk.isSampled.toString()
            }))
          }
        }),
        Yk = null !== (wk = null === (ik = Ck.metas.value.session) || void 0 === ik ? void 0 : ik.overrides) && void 0 !== wk ? wk : null === ek || void 0 === ek || null === (Gk = ek.sessionMeta) || void 0 === Gk ? void 0 : Gk.overrides;
      mk(Yk) || (Vk.sessionMeta.overrides = Yk);
      const dk = null === ek || void 0 === ek ? void 0 : ek.sessionId;
      return null != dk && (Vk.sessionMeta.attributes.previousSession = dk), Vk
    }

    function Me(kk) {
      let {
        fetchUserSession: ek,
        storeUserSession: Ck
      } = kk, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk, Sk = !1;
      return function(kk) {
        if (Sk) return;
        const Tk = kk.session,
          wk = ek();
        let ik = null === Tk || void 0 === Tk ? void 0 : Tk.id;
        const Gk = null === Tk || void 0 === Tk ? void 0 : Tk.attributes,
          Vk = null === Tk || void 0 === Tk ? void 0 : Tk.overrides,
          Yk = null === wk || void 0 === wk ? void 0 : wk.sessionMeta,
          dk = null === Yk || void 0 === Yk ? void 0 : Yk.overrides,
          uk = !!Vk && !ce(Vk, dk),
          Kk = !!Gk && !ce(Gk, null === Yk || void 0 === Yk ? void 0 : Yk.attributes);
        if (Tk && ik !== (null === wk || void 0 === wk ? void 0 : wk.sessionId) || Kk || uk) {
          var Qk, Jk;
          const kk = null != wk && ik === wk.sessionId,
            ek = re(kk ? wk : Ze({
              sessionId: ik,
              isSampled: de(Xk)
            }, Xk), wk, Xk),
            Tk = null === wk || void 0 === wk || null === (Qk = wk.sessionMeta) || void 0 === Qk || null === (Qk = Qk.attributes) || void 0 === Qk ? void 0 : Qk.previousSession;
          kk && null != Tk && Tk !== ek.sessionId && (ek.sessionMeta.attributes.previousSession = Tk), (null === (Jk = ek.sessionMeta.attributes) || void 0 === Jk ? void 0 : Jk.previousSession) === ek.sessionId && delete ek.sessionMeta.attributes.previousSession, Ck(ek),
            function(kk, ek) {
              let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Sk, Tk, wk;
              if (!ek) return;
              const ik = Ck.serviceName,
                Gk = null !== (Sk = null !== (Tk = Xk.serviceName) && void 0 !== Tk ? Tk : null === (wk = kk.metas.value.app) || void 0 === wk ? void 0 : wk.name) && void 0 !== Sk ? Sk : "";
              ik && ik !== Gk && kk.api.pushEvent(ne, {
                serviceName: ik,
                previousServiceName: Gk
              })
            }(Xk, uk, Vk, dk), Sk = !0;
          try {
            Xk.api.setSession(ek.sessionMeta)
          } finally {
            Sk = !1
          }
        }
      }
    }

    function je(kk) {
      const ek = {};
      for (const Ck of Object.keys(kk)) {
        const Xk = kk[Ck];
        void 0 !== Xk && (ek[Ck] = Xk)
      }
      return ek
    }

    function Le() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== kk && void 0 !== kk ? kk : {}, function() {
        const kk = new WeakSet;
        return function(ek, Ck) {
          if (Zk(Ck) && null !== Ck) {
            if (kk.has(Ck)) return null;
            kk.add(Ck)
          }
          return Ck
        }
      }())
    }

    function ze() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ek = {};
      for (const [Ck, Xk] of Object.entries(kk)) ek[Ck] = Zk(Xk) && null !== Xk ? Le(Xk) : String(Xk);
      return ek
    }
    var he = class kk {
      constructor() {
        var ek = this;
        let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk;
        this.context = Ck, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = kk => {
          this.adopting = !0;
          try {
            var ek;
            null === (ek = this.context.api) || void 0 === ek || ek.setSession(kk)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ek.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = be({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: ik
        }), this.updateUserSession = qe({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: ik
        }, Ck), this.init()
      }
      static removeUserSession() {
        Xe(Sk, kk.storageTypeLocal)
      }
      static storeUserSession(ek) {
        Ce(Sk, Le(ek), kk.storageTypeLocal)
      }
      static fetchUserSession() {
        const ek = ee(Sk, kk.storageTypeLocal);
        return ek ? JSON.parse(ek) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const ek = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            ek && this.recordActivity(ek)
          }
        })), this.context.metas.addListener(Me({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    he.storageTypeLocal = Fk;
    var De = class kk {
      constructor() {
        var ek = this;
        let Ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk;
        this.context = Ck, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: kk = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return ek.updateUserSession({
            refreshActivity: kk
          })
        }, this.recordActivity = be({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: ik
        }), this.updateUserSession = qe({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession,
          updateInterval: ik
        }, Ck), this.init()
      }
      static removeUserSession() {
        Xe(Sk, kk.storageTypeSession)
      }
      static storeUserSession(ek) {
        Ce(Sk, Le(ek), kk.storageTypeSession)
      }
      static fetchUserSession() {
        const ek = ee(Sk, kk.storageTypeSession);
        return ek ? JSON.parse(ek) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var kk;
            this.updateSession({
              refreshActivity: !1
            });
            const ek = null === (kk = this.context.api) || void 0 === kk || null === (kk = kk.getSession()) || void 0 === kk ? void 0 : kk.id;
            ek && this.recordActivity(ek)
          }
        })), this.context.metas.addListener(Me({
          fetchUserSession: kk.fetchUserSession,
          storeUserSession: kk.storeUserSession
        }, this.context))
      }
    };
    De.storageTypeSession = Bk;
    const Ee = new WeakMap;

    function se(kk) {
      let ek = Ee.get(kk);
      if (!ek) {
        let Ck = [],
          Xk = [];
        ek = {
          addSessionUpdateListener: kk => {
            Ck.push(kk)
          },
          removeSessionUpdateListener: kk => {
            Ck = Ck.filter((ek => ek !== kk))
          },
          notifySessionUpdate: kk => {
            Ck.forEach((ek => ek(kk)))
          },
          shouldCapture: () => Xk.every((kk => kk())),
          addCaptureFilter: kk => {
            Xk.push(kk)
          },
          removeCaptureFilter: kk => {
            Xk = Xk.filter((ek => ek !== kk))
          }
        }, Ee.set(kk, ek)
      }
      return ek
    }
    var Ie = class {
      constructor(kk, ek, Ck) {
        this.metas = kk, this.transports = ek, this.onActivate = Ck, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = kk => {
          var ek, Ck, Xk;
          const Sk = this.pending;
          var Tk, wk;
          if ("overrides" === kk.type) return void(this.pending = {
            reset: null !== (Tk = null === Sk || void 0 === Sk ? void 0 : Sk.reset) && void 0 !== Tk && Tk,
            inheritOverrides: null === (wk = null === Sk || void 0 === Sk ? void 0 : Sk.inheritOverrides) || void 0 === wk || wk,
            session: Ye(Ye({}, null === Sk || void 0 === Sk ? void 0 : Sk.session), {}, {
              overrides: Ye(Ye({}, null === Sk || void 0 === Sk ? void 0 : Sk.session.overrides), kk.overrides)
            })
          });
          const ik = kk.session,
            Gk = mk(ik) || null != ik && "id" in ik && !ik.id,
            Vk = null !== (ek = null === ik || void 0 === ik ? void 0 : ik.overrides) && void 0 !== ek ? ek : null === Sk || void 0 === Sk ? void 0 : Sk.session.overrides;
          this.pending = {
            reset: Gk || !(null === ik || void 0 === ik ? void 0 : ik.id) && null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.reset) && void 0 !== Ck && Ck,
            inheritOverrides: !(!kk.overrides && void 0 !== (null === ik || void 0 === ik ? void 0 : ik.overrides)) && (null === (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.inheritOverrides) || void 0 === Xk || Xk),
            session: {
              id: null === ik || void 0 === ik ? void 0 : ik.id,
              attributes: (null === ik || void 0 === ik ? void 0 : ik.attributes) && Ye({}, ik.attributes),
              overrides: kk.overrides ? Ye(Ye({}, null === Sk || void 0 === Sk ? void 0 : Sk.session.overrides), kk.overrides) : Vk && Ye({}, Vk)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var kk, ek;
        this.waiting = !0, se(this.metas).addSessionUpdateListener(this.recordUpdate), se(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (kk = (ek = this.metas).addCaptureListener) || void 0 === kk || kk.call(ek, this.activate), this.activate()
      }
      destroy() {
        var kk, ek;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), se(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (kk = (ek = this.metas).removeCaptureListener) || void 0 === kk || kk.call(ek, this.activate), se(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function te(kk) {
      return (null === kk || void 0 === kk ? void 0 : kk.persistent) ? he : De
    }

    function We() {}
    let He = function(kk) {
      return kk[kk.OFF = 0] = "OFF", kk[kk.ERROR = 1] = "ERROR", kk[kk.WARN = 2] = "WARN", kk[kk.INFO = 3] = "INFO", kk[kk.VERBOSE = 4] = "VERBOSE", kk
    }({});
    const ve = {
        debug: We,
        error: We,
        info: We,
        prefix: "Faro",
        warn: We
      },
      me = 1;

    function Oe(kk) {
      return Oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, Oe(kk)
    }

    function ge(kk) {
      var ek = function(kk, ek) {
        if ("object" != Oe(kk) || !kk) return kk;
        var Ck = kk[Symbol.toPrimitive];
        if (void 0 !== Ck) {
          var Xk = Ck.call(kk, ek || "default");
          if ("object" != Oe(Xk)) return Xk;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === ek ? String : Number)(kk)
      }(kk, "string");
      return "symbol" == Oe(ek) ? ek : ek + ""
    }

    function Ne(kk, ek, Ck) {
      return (ek = ge(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function Be(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function Fe(kk) {
      for (var ek = 1; ek < arguments.length; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? Be(Object(Ck), !0).forEach((function(ek) {
          Ne(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : Be(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }
    const kC = Fe({}, console);
    var eC = class {
        constructor() {
          this.unpatchedConsole = kC, this.internalLogger = ve, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.internalLogger.debug(`${this.name}\n`, ...ek)
        }
        logInfo() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.internalLogger.info(`${this.name}\n`, ...ek)
        }
        logWarn() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.internalLogger.warn(`${this.name}\n`, ...ek)
        }
        logError() {
          for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
          this.internalLogger.error(`${this.name}\n`, ...ek)
        }
      },
      CC = class extends eC {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const XC = "2.12.1";
    var SC = class extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = XC, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(kk) {
        var ek;
        const Ck = kk.session;
        if (Ck && Ck.id !== (null === (ek = this.notifiedSession) || void 0 === ek ? void 0 : ek.id)) {
          var Xk;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Ck);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Xk = Ck.attributes) || void 0 === Xk ? void 0 : Xk.previousSession)) return this.api.pushEvent(pe, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Ck);
          this.notifiedSession = Ck, this.api.pushEvent(Re, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(kk, ek, Ck) {
        const Xk = null === Ck || void 0 === Ck ? void 0 : Ck.session;
        let Sk, Tk, wk = kk.fetchUserSession();
        if (ek.persistent && ek.maxSessionPersistenceTime && wk) {
          const kk = ue();
          wk.lastActivity < kk - ek.maxSessionPersistenceTime && (he.removeUserSession(), wk = null)
        }
        const ik = ae(wk);
        if ((null === Ck || void 0 === Ck ? void 0 : Ck.reset) || !ik || (null === Xk || void 0 === Xk ? void 0 : Xk.id) && Xk.id !== (null === wk || void 0 === wk ? void 0 : wk.sessionId)) {
          var Gk, Vk, Yk, dk, uk, Kk;
          Tk = Ze({
            sessionId: (null === Ck || void 0 === Ck ? void 0 : Ck.reset) ? void 0 : null !== (Gk = null === Xk || void 0 === Xk ? void 0 : Xk.id) && void 0 !== Gk ? Gk : null === (Vk = ek.session) || void 0 === Vk ? void 0 : Vk.id,
            isSampled: de(this)
          }, this);
          const kk = Tk.sessionId,
            Qk = Ck && ik ? null === wk || void 0 === wk || null === (Yk = wk.sessionMeta) || void 0 === Yk ? void 0 : Yk.overrides : void 0,
            Jk = Qk ? Ye(Ye({}, null === (dk = ek.session) || void 0 === dk ? void 0 : dk.overrides), Qk) : null === (uk = ek.session) || void 0 === uk ? void 0 : uk.overrides;
          Tk.sessionMeta = Ye({
            id: kk,
            attributes: Ye({
              isSampled: Tk.isSampled.toString()
            }, null === (Kk = ek.session) || void 0 === Kk ? void 0 : Kk.attributes)
          }, Jk ? {
            overrides: Jk
          } : {}), Sk = Re
        } else {
          var Qk, Jk;
          const kk = null === wk || void 0 === wk ? void 0 : wk.sessionId;
          Tk = Ze({
            sessionId: kk,
            isSampled: wk.isSampled || !1,
            started: null === wk || void 0 === wk ? void 0 : wk.started
          }, this);
          const Ck = null === wk || void 0 === wk ? void 0 : wk.sessionMeta,
            Xk = Ye(Ye({}, null === (Qk = ek.session) || void 0 === Qk ? void 0 : Qk.overrides), null === Ck || void 0 === Ck ? void 0 : Ck.overrides);
          Tk.sessionMeta = Ye(Ye({}, ek.session), {}, {
            id: kk,
            attributes: Ye(Ye(Ye({}, null === (Jk = ek.session) || void 0 === Jk ? void 0 : Jk.attributes), null === Ck || void 0 === Ck ? void 0 : Ck.attributes), {}, {
              isSampled: Tk.isSampled.toString()
            }),
            overrides: Xk
          }), Sk = le
        }
        var Pk;
        if (Xk && (Tk.sessionMeta = Ye(Ye({}, Tk.sessionMeta), {}, {
            attributes: Ye(Ye(Ye({}, null === (Pk = Tk.sessionMeta) || void 0 === Pk ? void 0 : Pk.attributes), Xk.attributes), {}, {
              isSampled: Tk.isSampled.toString()
            })
          }), Xk.overrides)) {
          const kk = (null === Ck || void 0 === Ck ? void 0 : Ck.inheritOverrides) ? Ye(Ye({}, Tk.sessionMeta.overrides), Xk.overrides) : Xk.overrides;
          Object.keys(kk).length > 0 ? Tk.sessionMeta.overrides = kk : delete Tk.sessionMeta.overrides
        }
        return {
          initialSession: Tk,
          lifecycleType: Sk
        }
      }
      registerBeforeSendHook(kk) {
        var ek;
        this.beforeSendHook = ek => {
          var Ck, Xk;
          const Sk = null === (Ck = ek.meta.session) || void 0 === Ck ? void 0 : Ck.id;
          Sk && !this.transports.isPaused() && kk(Sk);
          const Tk = null === (Xk = ek.meta.session) || void 0 === Xk ? void 0 : Xk.attributes;
          if (Tk && "true" === (null === Tk || void 0 === Tk ? void 0 : Tk.isSampled)) {
            var wk;
            let kk = JSON.parse(JSON.stringify(ek));
            const Ck = null === (wk = kk.meta.session) || void 0 === wk ? void 0 : wk.attributes;
            var ik;
            if (null === Ck || void 0 === Ck || delete Ck.isSampled, 0 === Object.keys(null !== Ck && void 0 !== Ck ? Ck : {}).length) null === (ik = kk.meta.session) || void 0 === ik || delete ik.attributes;
            return kk
          }
          return null
        }, null === (ek = this.transports) || void 0 === ek || ek.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var kk;
        this.logDebug("init session instrumentation");
        const ek = document.prerendering;
        var Ck;
        if ((null === (kk = this.config.sessionTracking) || void 0 === kk ? void 0 : kk.enabled) && (ek || this.prerenderSession)) return null !== (Ck = this.prerenderSession) && void 0 !== Ck || (this.prerenderSession = new Ie(this.metas, this.transports, (kk => {
          this.prerenderSession = void 0, this.initializeSession(kk)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(kk) {
        const ek = this.config.sessionTracking;
        if (null === ek || void 0 === ek ? void 0 : ek.enabled) {
          var Ck, Xk;
          const Sk = te(ek),
            Tk = new Sk(this);
          this.isAdoptingSession = Tk.isAdopting, this.registerBeforeSendHook(Tk.recordActivity);
          const {
            initialSession: wk,
            lifecycleType: ik
          } = this.createInitialSession(Sk, ek, kk);
          Sk.storeUserSession(wk);
          const Gk = wk.sessionMeta;
          this.notifiedSession = Gk, this.api.setSession(Gk), this.captureListener = () => {
            this.transports.isPaused() || Tk.updateSession({
              refreshActivity: !1
            })
          }, null === (Ck = (Xk = this.metas).addCaptureListener) || void 0 === Ck || Ck.call(Xk, this.captureListener), ik === Re && this.api.pushEvent(Re, {}, void 0, {
            skipDedupe: !0
          }), ik === le && this.api.pushEvent(le, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var kk, ek, Ck;
        (null === (kk = this.prerenderSession) || void 0 === kk || kk.destroy(), this.captureListener) && (null === (ek = (Ck = this.metas).removeCaptureListener) || void 0 === ek || ek.call(Ck, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function oC(kk, ek, Ck, Xk) {
      const Sk = {
        filename: kk || document.location.href,
        function: ek || "?"
      };
      return void 0 !== Ck && (Sk.lineno = Ck), void 0 !== Xk && (Sk.colno = Xk), Sk
    }
    const TC = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      wC = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      iC = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      GC = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      VC = "safari-extension",
      YC = "safari-web-extension",
      dC = /Minified React error #\d+;/i;

    function uC(kk, ek) {
      const Ck = null === kk || void 0 === kk ? void 0 : kk.includes(VC),
        Xk = !Ck && (null === kk || void 0 === kk ? void 0 : kk.includes("safari-web-extension"));
      return Ck || Xk ? [(null === kk || void 0 === kk ? void 0 : kk.includes("@")) ? kk.split("@")[0] : kk, Ck ? `${VC}:${ek}` : `${YC}:${ek}`] : [kk, ek]
    }
    const KC = 1024;

    function QC(kk) {
      let ek = [];
      kk.stacktrace ? ek = kk.stacktrace.split("\n").filter(((kk, ek) => ek % 2 === 0)) : kk.stack && (ek = kk.stack.split("\n"));
      const Ck = ek.reduce(((ek, Ck, Xk) => {
        if (Ck.length > KC) return ek;
        let Sk, Tk, wk, ik, Gk;
        if (Sk = TC.exec(Ck)) {
          if (Tk = Sk[1], wk = Sk[2], ik = Sk[3], Gk = Sk[4], null === wk || void 0 === wk ? void 0 : wk.startsWith("eval")) {
            const kk = wC.exec(wk);
            kk && (wk = kk[1], ik = kk[2], Gk = kk[3])
          }
          wk = (null === wk || void 0 === wk ? void 0 : wk.startsWith("address at ")) ? wk.substring(11) : wk, [Tk, wk] = uC(Tk, wk)
        } else if (Sk = iC.exec(Ck)) {
          if (Tk = Sk[1], wk = Sk[3], ik = Sk[4], Gk = Sk[5], wk && wk.includes(" > eval")) {
            const kk = GC.exec(wk);
            kk && (Tk = Tk || "eval", wk = kk[1], ik = kk[2])
          } else 0 === Xk && !Gk && lk(kk.columnNumber) && (Gk = String(kk.columnNumber + 1));
          [Tk, wk] = uC(Tk, wk)
        }
        return (wk || Tk) && ek.push(oC(wk, Tk, ik ? Number(ik) : void 0, Gk ? Number(Gk) : void 0)), ek
      }), []);
      return dC.test(kk.message) ? Ck.slice(1) : Ck
    }

    function JC(kk) {
      return {
        frames: QC(kk)
      }
    }
    const PC = "http-request-start",
      xC = "http-request-end";
    var cC = class kk {
      constructor() {
        this.subscribers = []
      }
      subscribe(kk) {
        return this.subscribers.push(kk), {
          unsubscribe: () => this.unsubscribe(kk)
        }
      }
      unsubscribe(kk) {
        this.subscribers = this.subscribers.filter((ek => ek !== kk))
      }
      notify(kk) {
        this.subscribers.forEach((ek => ek(kk)))
      }
      first() {
        const ek = new kk,
          Ck = kk => {
            ek.notify(kk), Xk.unsubscribe()
          },
          Xk = this.subscribe(Ck),
          Sk = ek.unsubscribe.bind(ek);
        return this.withUnsubscribeOverride(ek, Sk, Ck)
      }
      takeWhile(ek) {
        const Ck = new kk,
          Xk = kk => {
            ek(kk) ? Ck.notify(kk) : Ck.unsubscribe(Xk)
          };
        this.subscribe(Xk);
        const Sk = Ck.unsubscribe.bind(Ck);
        return this.withUnsubscribeOverride(Ck, Sk, Xk)
      }
      filter(ek) {
        const Ck = new kk,
          Xk = kk => {
            ek(kk) && Ck.notify(kk)
          };
        this.subscribe(Xk);
        const Sk = Ck.unsubscribe.bind(Ck);
        return this.withUnsubscribeOverride(Ck, Sk, Xk)
      }
      merge() {
        const ek = new kk,
          Ck = [];
        for (var Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
        Sk.forEach((kk => {
          const Xk = kk.subscribe((kk => {
            ek.notify(kk)
          }));
          Ck.push(Xk)
        }));
        const wk = ek.unsubscribeAll.bind(ek);
        return ek.unsubscribe = () => {
          Ck.forEach((kk => kk.unsubscribe())), wk()
        }, ek
      }
      withUnsubscribeOverride(kk, ek, Ck) {
        return kk.unsubscribe = kk => {
          ek(kk), this.unsubscribe(Ck)
        }, kk
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let AC = function(kk) {
      return kk.TRACE = "trace", kk.DEBUG = "debug", kk.INFO = "info", kk.LOG = "log", kk.WARN = "warn", kk.ERROR = "error", kk
    }({});
    const yC = "log",
      UC = ["trace", "debug", "info", "log", "warn", "error"];
    let RC, lC = !1;
    const pC = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      nC = "Error",
      fC = kk => kk.map((kk => Zk(kk) ? Le(kk) : String(kk))).join(" ");

    function ZC(kk) {
      let ek, Ck, Xk, Sk, Tk = [];
      if (Dk(kk) && kk.error) ek = kk.error.message, Ck = kk.error.name, Tk = QC(kk.error);
      else if ((Xk = Ek(kk)) || sk(kk)) {
        const {
          name: Sk,
          message: Tk
        } = kk;
        Ck = null !== Sk && void 0 !== Sk ? Sk : Xk ? "DOMError" : "DOMException", ek = Tk ? `${Ck}: ${Tk}` : Ck
      } else hk(kk) ? (Ck = kk.name, ek = kk.message, Tk = QC(kk)) : (Zk(kk) || (Sk = Lk(kk))) && (Ck = Sk ? kk.constructor.name : void 0, ek = `Non-Error exception captured with keys: ${Object.keys(kk)}`);
      return [ek, Ck, Tk]
    }

    function aC(kk) {
      const [ek, Ck, Xk, Sk, Tk] = kk;
      let wk, ik, Gk = [];
      const Vk = Rk(ek),
        Yk = oC(Ck, "?", Xk, Sk);
      return Tk || !Vk ? ([wk, ik, Gk] = ZC(null !== Tk && void 0 !== Tk ? Tk : ek), 0 === Gk.length && (Gk = [Yk])) : Vk && ([wk, ik] = function(kk) {
        var ek, Ck;
        const Xk = kk.match(pC),
          Sk = null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk[1]) && void 0 !== ek ? ek : nC;
        return [null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk[2]) && void 0 !== Ck ? Ck : kk, Sk]
      }(ek), Gk = [Yk]), {
        value: wk,
        type: ik,
        stackFrames: Gk
      }
    }

    function qC(kk, ek) {
      return hk(kk[0]) ? aC(kk) : {
        value: ek(kk)
      }
    }
    const bC = kk => kk.map((kk => {
      try {
        return String(kk)
      } catch (ek) {
        return ""
      }
    })).join(" ");
    var rC = class kk extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = XC, this.errorSerializer = bC
      }
      initialize() {
        var ek, Ck;
        const Xk = this.config.consoleInstrumentation,
          Sk = (null === Xk || void 0 === Xk ? void 0 : Xk.serializeErrors) || !!(null === Xk || void 0 === Xk ? void 0 : Xk.errorSerializer);
        this.errorSerializer = Sk ? null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.errorSerializer) && void 0 !== ek ? ek : fC : bC;
        const Tk = null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.disabledLevels) && void 0 !== Ck ? Ck : kk.defaultDisabledLevels,
          wk = function(kk) {
            if (RC || (RC = new cC), !lC) {
              const ek = null !== kk && void 0 !== kk ? kk : kC;
              UC.forEach((kk => {
                console[kk] = function() {
                  for (var Ck, Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
                  RC.notify({
                    type: "console",
                    level: kk,
                    args: Sk
                  }), null === (Ck = ek[kk]) || void 0 === Ck || Ck.apply(console, Sk)
                }
              })), lC = !0
            }
            return RC
          }(this.unpatchedConsole);
        this.subscription = wk.subscribe((ek => {
          let {
            level: Ck,
            args: Sk
          } = ek;
          if (!Tk.includes(Ck)) try {
            if (Ck !== AC.ERROR || (null === Xk || void 0 === Xk ? void 0 : Xk.consoleErrorAsLog))
              if (Ck === AC.ERROR && (null === Xk || void 0 === Xk ? void 0 : Xk.consoleErrorAsLog)) {
                const {
                  value: ek,
                  type: Xk,
                  stackFrames: Tk
                } = qC(Sk, this.errorSerializer);
                this.api.pushLog(ek ? [kk.consoleErrorPrefix + ek] : Sk, {
                  level: Ck,
                  context: {
                    value: null !== ek && void 0 !== ek ? ek : "",
                    type: null !== Xk && void 0 !== Xk ? Xk : "",
                    stackFrames: (null === Tk || void 0 === Tk ? void 0 : Tk.length) ? fC(Tk) : ""
                  }
                })
              } else this.api.pushLog(Sk, {
                level: Ck
              });
            else {
              const {
                value: ek,
                type: Ck,
                stackFrames: Xk
              } = qC(Sk, this.errorSerializer);
              if (ek && !Ck && !Xk) return void this.api.pushError(new Error(kk.consoleErrorPrefix + ek));
              this.api.pushError(new Error(kk.consoleErrorPrefix + ek), {
                type: Ck,
                stackFrames: Xk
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
    rC.defaultDisabledLevels = [AC.DEBUG, AC.TRACE, AC.LOG], rC.consoleErrorPrefix = "console.error: ";
    const MC = [];
    var jC = class extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = XC
      }
      initialize() {
        this.logDebug("Initializing"),
          function(kk) {
            const ek = window.onerror;
            window.onerror = function() {
              for (var Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
              try {
                const {
                  value: ek,
                  type: Ck,
                  stackFrames: Sk
                } = aC(Xk), Tk = Xk[4];
                if (ek) {
                  const Xk = {
                    type: Ck,
                    stackFrames: Sk
                  };
                  null != Tk && (Xk.originalError = Tk), kk.pushError(new Error(ek), Xk)
                }
              } finally {
                null === ek || void 0 === ek || ek.apply(window, Xk)
              }
            }
          }(this.api),
          function(kk) {
            const ek = ek => {
              var Ck;
              let Xk, Sk, Tk = ek;
              if (Tk.reason) Tk = ek.reason;
              else if (null === (Ck = ek.detail) || void 0 === Ck ? void 0 : Ck.reason) {
                var wk;
                Tk = null === (wk = ek.detail) || void 0 === wk ? void 0 : wk.reason
              }
              let ik = [];
              Mk(Tk) ? (Xk = `Non-Error promise rejection captured with value: ${String(Tk)}`, Sk = "UnhandledRejection") : [Xk, Sk, ik] = ZC(Tk), Xk && kk.pushError(new Error(Xk), {
                type: Sk,
                stackFrames: ik
              })
            };
            window.addEventListener("unhandledrejection", ek), MC.push(ek)
          }(this.api)
      }
    };
    const LC = "unknown";
    var zC = class extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = XC, this.waitingForActivation = !1, this.sendViewChangedEvent = kk => {
          var ek;
          if (this.waitingForActivation || document.prerendering) return;
          const Ck = kk.view;
          if (Ck && Ck.name !== (null === (ek = this.notifiedView) || void 0 === ek ? void 0 : ek.name)) {
            var Xk, Sk, Tk;
            const kk = null !== (Xk = null === (Sk = this.notifiedView) || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Xk ? Xk : LC;
            this.notifiedView = Ck, this.api.pushEvent(Ue, {
              fromView: kk,
              toView: null !== (Tk = Ck.name) && void 0 !== Tk ? Tk : LC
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
    class hC {
      t;
      o = 0;
      i = [];
      l(kk) {
        if (kk.hadRecentInput) return;
        const ek = this.i[0],
          Ck = this.i.at(-1);
        this.o && ek && Ck && kk.startTime - Ck.startTime < 1e3 && kk.startTime - ek.startTime < 5e3 ? (this.o += kk.value, this.i.push(kk)) : (this.o = kk.value, this.i = [kk]), this.t?.(kk)
      }
    }
    const DC = () => {
        const kk = performance.getEntriesByType("navigation")[0];
        if (kk && kk.responseStart > 0 && kk.responseStart < performance.now()) return kk
      },
      EC = kk => {
        if ("loading" === document.readyState) return "loading";
        const ek = DC();
        if (ek) {
          if (kk < ek.domInteractive) return "loading";
          if (0 === ek.domContentLoadedEventStart || kk < ek.domContentLoadedEventStart) return "dom-interactive";
          if (0 === ek.domComplete || kk < ek.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      sC = kk => {
        const ek = kk.nodeName;
        return 1 === kk.nodeType ? ek.toLowerCase() : ek.toUpperCase().replace(/^#/, "")
      },
      IC = kk => {
        let ek = "";
        try {
          for (; 9 !== kk?.nodeType;) {
            const Ck = kk,
              Xk = Ck.id ? "#" + Ck.id : [sC(Ck), ...Array.from(Ck.classList ?? []).sort()].join(".");
            if (ek.length + Xk.length > 99) return ek || Xk;
            if (ek = ek ? Xk + ">" + ek : Xk, Ck.id) break;
            kk = Ck.parentNode
          }
        } catch {}
        return ek
      },
      tC = new WeakMap;

    function WC(kk, ek) {
      let Ck = tC.get(ek);
      return Ck || (Ck = new WeakMap, tC.set(ek, Ck)), Ck.get(kk) || Ck.set(kk, new ek), Ck.get(kk)
    }
    let HC = -1;
    const vC = () => HC,
      mC = kk => {
        addEventListener("pageshow", (ek => {
          ek.persisted && (HC = ek.timeStamp, kk(ek))
        }), !0)
      },
      OC = (kk, ek, Ck, Xk) => {
        let Sk, Tk;
        return wk => {
          ek.value >= 0 && (wk || Xk) && (Tk = ek.value - (Sk ?? 0), (Tk || void 0 === Sk) && (Sk = ek.value, ek.delta = Tk, ek.rating = ((kk, ek) => kk > ek[1] ? "poor" : kk > ek[0] ? "needs-improvement" : "good")(ek.value, Ck), kk(ek)))
        }
      },
      gC = kk => {
        requestAnimationFrame((() => requestAnimationFrame((() => kk()))))
      },
      NC = () => DC()?.activationStart ?? 0;
    let BC = -1;
    const FC = new Set,
      kX = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      eX = kk => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === kk.type)
            for (const kk of FC) kk();
          isFinite(BC) || (BC = "visibilitychange" === kk.type ? kk.timeStamp : 0, removeEventListener("prerenderingchange", eX, !0))
        }
      },
      CX = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (BC = 1 / 0), BC < 0) {
          const kk = NC(),
            ek = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((ek => "hidden" === ek.name && ek.startTime >= kk))?.startTime;
          BC = ek ?? kX(), addEventListener("visibilitychange", eX, !0), addEventListener("prerenderingchange", eX, !0), mC((() => {
            setTimeout((() => {
              BC = kX()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return BC
          },
          onHidden(kk) {
            FC.add(kk)
          }
        }
      },
      XX = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ck = arguments.length > 2 ? arguments[2] : void 0,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Sk = arguments.length > 4 ? arguments[4] : void 0,
          Tk = arguments.length > 5 ? arguments[5] : void 0,
          wk = arguments.length > 6 ? arguments[6] : void 0;
        const ik = DC(),
          Gk = ik?.navigationId || 0;
        let Vk = "navigate";
        return Ck ? Vk = Ck : vC() >= 0 ? Vk = "back-forward-cache" : ik && (document.prerendering || NC() > 0 ? Vk = "prerender" : document.wasDiscarded ? Vk = "restore" : ik.type && (Vk = ik.type.replace(/_/g, "-"))), {
          name: kk,
          value: ek,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Vk,
          navigationId: Xk || Gk,
          navigationInteractionId: Sk,
          navigationURL: Tk || ik?.name,
          navigationStartTime: wk || 0
        }
      },
      SX = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Xk = kk.filter((kk => PerformanceObserver.supportedEntryTypes.includes(kk)));
          if (Xk.length > 0) {
            const kk = new PerformanceObserver((kk => {
              queueMicrotask((() => {
                const Ck = kk.getEntries();
                Xk.length > 1 && Ck.sort(((kk, ek) => kk.startTime + kk.duration - (ek.startTime + ek.duration))), ek(Ck)
              }))
            }));
            for (const ek of Xk) kk.observe({
              type: ek,
              buffered: !0,
              ...Ck
            });
            return kk
          }
        } catch {}
      },
      oX = kk => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && kk && kk.reportSoftNavs,
      TX = (kk, ek) => {
        if (kk.set(ek.navigationId, ek), kk.size > 2) {
          const ek = kk.keys().next().value;
          void 0 !== ek && kk.delete(ek)
        }
      },
      wX = kk => {
        let ek = !1;
        return () => {
          ek || (kk(), ek = !0)
        }
      };
    class iX {
      u
    }
    const GX = kk => {
        document.prerendering ? addEventListener("prerenderingchange", kk, !0) : kk()
      },
      VX = [1800, 3e3],
      YX = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = oX(ek);
        GX((() => {
          const Xk = WC(ek, iX),
            Sk = CX();
          let Tk, wk = XX("FCP");
          const ik = SX(["paint"], (kk => {
            for (const ek of kk) "first-contentful-paint" === ek.name && (ik.disconnect(), ek.startTime < Sk.firstHiddenTime && (wk.value = Math.max(ek.startTime - NC(), 0), wk.entries.push(ek), wk.navigationId = ek.navigationId || wk.navigationId, Tk(!0)))
          }));
          ik && (Tk = OC(kk, wk, VX, ek.reportAllChanges), mC((Ck => {
            wk = XX("FCP", -1, "back-forward-cache", wk.navigationId, wk.navigationInteractionId, wk.navigationURL, vC()), Tk = OC(kk, wk, VX, ek.reportAllChanges), gC((() => {
              wk.value = performance.now() - Ck.timeStamp, Tk(!0)
            }))
          }))), Ck && SX(["soft-navigation"], (Ck => {
            Ck.forEach((Ck => {
              Xk.u && Ck.navigationId && TX(Xk.u, Ck);
              const Sk = Math.max((Ck.presentationTime || Ck.paintTime || 0) - Ck.startTime, 0);
              wk = XX("FCP", Sk, "soft-navigation", Ck.navigationId, Ck.interactionId, Ck.name, Ck.startTime), Tk = OC(kk, wk, VX, ek.reportAllChanges), Tk(!0)
            }))
          }), ek)
        }))
      },
      dX = [.1, .25],
      uX = kk => kk.find((kk => 1 === kk.node?.nodeType)) || kk[0];
    let KX = 0,
      QX = 1 / 0,
      JX = 0;
    const PX = kk => {
      for (const ek of kk) ek.interactionId && (QX = Math.min(QX, ek.interactionId), JX = Math.max(JX, ek.interactionId), KX = JX ? (JX - QX) / 7 + 1 : 0)
    };
    let xX;
    const cX = () => xX ? KX : performance.interactionCount ?? 0;
    class AX {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return cX() - this.h
      }
      D() {
        this.h = cX(), this.v.length = 0, this.p.clear()
      }
      S(kk) {
        const ek = this.T(),
          Ck = Math.min(this.v.length - 1, Math.floor(ek / 50));
        return !ek || -1 !== Ck || "soft-navigation" !== kk && "back-forward-cache" !== kk ? this.v[Ck] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(kk) {
        if (this.m?.(kk), !kk.interactionId) return;
        const ek = this.v.at(-1);
        let Ck = this.p.get(kk.interactionId);
        if (Ck || this.v.length < 10 || kk.duration > ek.k) {
          if (Ck ? kk.duration > Ck.k ? (Ck.entries = [kk], Ck.k = kk.duration) : kk.duration === Ck.k && kk.startTime === Ck.entries[0].startTime && Ck.entries.push(kk) : (Ck = {
              id: kk.interactionId,
              entries: [kk],
              k: kk.duration
            }, this.p.set(Ck.id, Ck), this.v.push(Ck)), this.v.sort(((kk, ek) => ek.k - kk.k)), this.v.length > 10) {
            const kk = this.v.splice(10);
            for (const ek of kk) this.p.delete(ek.id)
          }
          this.M?.(Ck)
        }
      }
    }
    const yX = kk => {
        const ek = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Ck = globalThis.requestIdleCallback || setTimeout,
          Xk = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) kk();
        else {
          const Sk = wX(kk);
          let Tk = -1;
          const wk = () => {
            Xk(Tk), Sk()
          };
          addEventListener("visibilitychange", wk, {
            once: !0,
            capture: !0
          }), Tk = Ck((() => {
            removeEventListener("visibilitychange", wk, {
              capture: !0
            }), Sk()
          }), {
            timeout: ek
          })
        }
      },
      UX = [200, 500],
      RX = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = WC(ek = Object.assign({}, ek), AX);
        let Xk = [],
          Sk = [],
          Tk = 0;
        const wk = new WeakMap,
          ik = new WeakMap;
        let Gk = !1;
        const Vk = () => {
            Gk || (Gk = !0, yX(Yk))
          },
          Yk = () => {
            const kk = new Set(Ck.v.map((kk => wk.get(kk.entries[0])))),
              ek = Sk.length - 10;
            Sk = Sk.filter(((Ck, Xk) => Xk >= ek || kk.has(Ck)));
            const ik = new Set;
            for (const Ck of Sk) {
              const kk = dk(Ck.startTime, Ck.processingEnd);
              for (const ek of kk) ik.add(ek)
            }
            const Vk = Xk.length - 10;
            Xk = Xk.filter(((kk, ek) => ik.has(kk) || ek >= Vk && kk.startTime > Tk)), Gk = !1
          };
        Ck.m = kk => {
          const Ck = kk.startTime + kk.duration;
          let Xk;
          Tk = Math.max(Tk, kk.processingEnd);
          for (let Tk = Sk.length - 1; Tk >= 0; Tk--) {
            const wk = Sk[Tk];
            if (Math.abs(Ck - wk.renderTime) <= 8) {
              Xk = wk, Xk.startTime = Math.min(kk.startTime, Xk.startTime), Xk.processingStart = Math.min(kk.processingStart, Xk.processingStart), Xk.processingEnd = Math.max(kk.processingEnd, Xk.processingEnd), ek.includeProcessedEventEntries && Xk.entries.push(kk);
              break
            }
          }
          Xk || (Xk = {
            startTime: kk.startTime,
            processingStart: kk.processingStart,
            processingEnd: kk.processingEnd,
            renderTime: Ck,
            entries: ek.includeProcessedEventEntries ? [kk] : []
          }, Sk.push(Xk)), kk.interactionId && wk.set(kk, Xk), Vk()
        }, Ck.M = kk => {
          if (!ik.get(kk)) {
            const Ck = kk.entries.find((kk => kk.target))?.target;
            if (Ck) {
              const Xk = ek.generateTarget?.(Ck) ?? IC(Ck);
              ik.set(kk, Xk)
            } else {
              const ek = kk.entries.find((kk => kk.targetSelector))?.targetSelector;
              ek && ik.set(kk, ek)
            }
          }
        };
        const dk = (kk, ek) => {
          const Ck = [];
          for (const Sk of Xk)
            if (!(Sk.startTime + Sk.duration < kk)) {
              if (Sk.startTime > ek) break;
              Ck.push(Sk)
            } return Ck
        };
        SX(["long-animation-frame"], (kk => {
            Xk = Xk.concat(kk), Vk()
          }), ek),
          function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Ck = CX();
            GX((() => {
              "interactionCount" in performance || xX || (xX = SX(["event"], PX, {
                durationThreshold: 0
              }));
              let Xk, Sk = XX("INP");
              const Tk = WC(ek, AX),
                wk = (Ck, wk, ik, Gk, Vk) => {
                  Tk.D(), Sk = XX("INP", -1, Ck, wk, ik, Gk, Vk), Xk = OC(kk, Sk, UX, ek.reportAllChanges)
                },
                ik = () => {
                  const kk = Tk.S(Sk.navigationType);
                  kk && kk.k !== Sk.value && (Sk.value = kk.k, Sk.entries = kk.entries, Xk())
                },
                Gk = kk => {
                  ik(), Xk(!0), wk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                },
                Vk = function(kk) {
                  let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  yX((() => {
                    for (const ek of kk) "soft-navigation" !== ek.entryType ? Tk.l(ek) : Gk(ek);
                    ik(), ek && Xk(!0)
                  }))
                },
                Yk = ["event", "first-input"];
              oX(ek) && Yk.push("soft-navigation");
              const dk = SX(Yk, Vk, {
                ...ek,
                durationThreshold: ek.durationThreshold ?? 40
              });
              Xk = OC(kk, Sk, UX, ek.reportAllChanges), dk && (Ck.onHidden((() => {
                Vk(dk.takeRecords(), !0)
              })), mC((() => {
                wk("back-forward-cache", Sk.navigationId, Sk.navigationInteractionId, Sk.navigationURL, vC())
              })))
            }))
          }((ek => {
            kk((kk => {
              if (0 === kk.entries.length) {
                const ek = kk.navigationStartTime || 0,
                  Ck = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: kk.value,
                    loadState: EC(ek)
                  };
                return Object.assign(kk, {
                  attribution: Ck
                })
              }
              const ek = kk.entries[0],
                Xk = wk.get(ek),
                Sk = Math.max(Xk.processingStart, ek.startTime),
                Tk = Math.max(ek.startTime + ek.duration, Sk),
                Gk = Math.min(Xk.processingEnd, Tk),
                Vk = Xk.entries.sort(((kk, ek) => kk.processingStart - ek.processingStart)),
                Yk = dk(ek.startTime, Gk),
                uk = Ck.p.get(ek.interactionId),
                Kk = {
                  interactionTarget: ik.get(uk),
                  interactionType: ek.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: ek.startTime,
                  nextPaintTime: Tk,
                  processedEventEntries: Vk,
                  longAnimationFrameEntries: Yk,
                  inputDelay: Sk - ek.startTime,
                  processingDuration: Gk - Sk,
                  presentationDelay: Tk - Gk,
                  loadState: EC(ek.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (kk => {
                const ek = kk.interactionTime,
                  Ck = kk.nextPaintTime;
                if (!kk.longAnimationFrameEntries?.length || !ek || !Ck) return;
                const Xk = kk.inputDelay,
                  Sk = kk.processingDuration;
                let Tk, wk, ik = 0,
                  Gk = 0,
                  Vk = 0,
                  Yk = 0;
                for (const Kk of kk.longAnimationFrameEntries) {
                  Gk = Gk + Kk.startTime + Kk.duration - Kk.styleAndLayoutStart;
                  for (const kk of Kk.scripts) {
                    const Ck = kk.startTime + kk.duration;
                    if (Ck < ek) continue;
                    const Vk = Ck - Math.max(ek, kk.startTime),
                      dk = kk.duration ? Vk / kk.duration * kk.forcedStyleAndLayoutDuration : 0;
                    ik += Vk - dk, Gk += dk, Vk > Yk && (wk = kk.startTime < ek + Xk ? "input-delay" : kk.startTime >= ek + Xk + Sk ? "presentation-delay" : "processing-duration", Tk = kk, Yk = Vk)
                  }
                }
                const dk = kk.longAnimationFrameEntries.at(-1),
                  uk = dk ? dk.startTime + dk.duration : 0;
                uk >= ek + Xk + Sk && (Vk = Ck - uk), Tk && wk && (kk.longestScript = {
                  entry: Tk,
                  subpart: wk,
                  intersectingDuration: Yk
                }), kk.totalScriptDuration = ik, kk.totalStyleAndLayoutDuration = Gk, kk.totalPaintDuration = Vk, kk.totalUnattributedDuration = Ck - ek - ik - Gk - Vk
              })(Kk), Object.assign(kk, {
                attribution: Kk
              })
            })(ek))
          }), ek)
      };
    class lX {
      m;
      u;
      l(kk) {
        this.m?.(kk)
      }
    }
    const pX = [2500, 4e3];
    let nX = 50;
    const fX = [];
    SX(["resource"], (kk => {
      for (const ek of kk) fX.push(ek), fX.length > nX && fX.shift()
    }));
    const ZX = [800, 1800],
      aX = kk => {
        document.prerendering ? GX((() => aX(kk))) : "complete" !== document.readyState ? addEventListener("load", (() => aX(kk)), !0) : setTimeout(kk)
      },
      qX = "load_state",
      bX = "time_to_first_byte";
    var rX = class {
        constructor(kk, ek) {
          this.corePushMeasurement = kk, this.webVitalConfig = ek
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var kk;
          ! function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ck = WC(ek = Object.assign({}, ek), hC),
              Xk = new WeakMap;
            Ck.t = kk => {
                if (kk?.sources?.length) {
                  const Ck = uX(kk.sources),
                    Sk = Ck?.node;
                  if (Sk) {
                    const kk = ek.generateTarget?.(Sk) ?? IC(Sk);
                    Xk.set(Ck, kk)
                  }
                }
              },
              function(kk) {
                let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Ck = CX();
                YX(wX((() => {
                  let Xk, Sk = XX("CLS", 0);
                  const Tk = WC(ek, hC),
                    wk = (Ck, wk, ik, Gk, Vk) => {
                      Sk = XX("CLS", 0, Ck, wk, ik, Gk, Vk), Tk.o = 0, Xk = OC(kk, Sk, dX, ek.reportAllChanges)
                    },
                    ik = function() {
                      let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Tk.o > Sk.value && (Sk.value = Tk.o, Sk.entries = Tk.i), Xk(kk)
                    },
                    Gk = kk => {
                      ik(!0), wk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime)
                    },
                    Vk = kk => {
                      for (const ek of kk) "soft-navigation" !== ek.entryType ? Tk.l(ek) : Gk(ek);
                      ik()
                    },
                    Yk = ["layout-shift"];
                  oX(ek) && Yk.push("soft-navigation");
                  const dk = SX(Yk, Vk);
                  dk && (Xk = OC(kk, Sk, dX, ek.reportAllChanges), Ck.onHidden((() => {
                    Vk(dk.takeRecords()), Xk(!0)
                  })), mC((() => {
                    wk("back-forward-cache", Sk.navigationId, Sk.navigationInteractionId, Sk.navigationURL, vC()), gC(Xk)
                  })), setTimeout(Xk))
                })))
              }((ek => {
                kk((kk => {
                  let ek = {};
                  if (kk.entries.length) {
                    const Ck = kk.entries.reduce(((kk, ek) => kk.value > ek.value ? kk : ek));
                    if (Ck?.sources?.length) {
                      const kk = uX(Ck.sources);
                      kk && (ek = {
                        largestShiftTarget: Xk.get(kk),
                        largestShiftTime: Ck.startTime,
                        largestShiftValue: Ck.value,
                        largestShiftSource: kk,
                        largestShiftEntry: Ck,
                        loadState: EC(Ck.startTime)
                      })
                    }
                  }
                  return Object.assign(kk, {
                    attribution: ek
                  })
                })(ek))
              }), ek)
          }((kk => {
            const {
              loadState: ek,
              largestShiftValue: Ck,
              largestShiftTime: Xk,
              largestShiftTarget: Sk
            } = kk.attribution, Tk = this.buildInitialValues(kk);
            this.addIfPresent(Tk, "largest_shift_value", Ck), this.addIfPresent(Tk, "largest_shift_time", Xk);
            const wk = this.buildInitialContext(kk);
            this.addIfPresent(wk, qX, ek), this.addIfPresent(wk, "largest_shift_target", Sk), this.pushMeasurement(Tk, wk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureFCP() {
          var kk;
          ! function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ck = WC(ek = Object.assign({}, ek), iX);
            oX(ek) && (Ck.u = new Map), YX((ek => {
              kk((kk => {
                let ek = {
                  timeToFirstByte: 0,
                  firstByteToFCP: kk.value,
                  loadState: EC(vC())
                };
                if ("soft-navigation" !== kk.navigationType) {
                  if (kk.entries.length) {
                    const Ck = DC(),
                      Xk = kk.entries.at(-1);
                    if (Ck) {
                      const Sk = Ck.responseStart,
                        Tk = Ck.activationStart || 0,
                        wk = Math.max(0, Sk - Tk);
                      ek = {
                        timeToFirstByte: wk,
                        firstByteToFCP: kk.value - wk,
                        loadState: EC(kk.entries[0].startTime),
                        navigationEntry: Ck,
                        fcpEntry: Xk
                      }
                    }
                  }
                } else {
                  const Xk = Ck.u?.get(kk.navigationId);
                  Xk && (ek = {
                    timeToFirstByte: 0,
                    firstByteToFCP: kk.value,
                    loadState: "complete",
                    navigationEntry: Xk
                  })
                }
                return Object.assign(kk, {
                  attribution: ek
                })
              })(ek))
            }), ek)
          }((kk => {
            const {
              firstByteToFCP: ek,
              timeToFirstByte: Ck,
              loadState: Xk
            } = kk.attribution, Sk = this.buildInitialValues(kk);
            this.addIfPresent(Sk, "first_byte_to_fcp", ek), this.addIfPresent(Sk, bX, Ck);
            const Tk = this.buildInitialContext(kk);
            this.addIfPresent(Tk, qX, Xk), this.pushMeasurement(Sk, Tk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureINP() {
          var kk;
          RX((kk => {
            var ek;
            const {
              interactionTime: Ck,
              presentationDelay: Xk,
              inputDelay: Sk,
              processingDuration: Tk,
              nextPaintTime: wk,
              loadState: ik,
              interactionTarget: Gk,
              interactionType: Vk,
              totalScriptDuration: Yk,
              totalStyleAndLayoutDuration: dk,
              totalPaintDuration: uk,
              totalUnattributedDuration: Kk,
              longestScript: Qk
            } = kk.attribution, Jk = this.buildInitialValues(kk);
            this.addIfPresent(Jk, "interaction_time", Ck), this.addIfPresent(Jk, "presentation_delay", Xk), this.addIfPresent(Jk, "input_delay", Sk), this.addIfPresent(Jk, "processing_duration", Tk), this.addIfPresent(Jk, "next_paint_time", wk), this.addNumberIfDefined(Jk, "total_script_duration", Yk), this.addNumberIfDefined(Jk, "total_style_and_layout_duration", dk), this.addNumberIfDefined(Jk, "total_paint_duration", uk), this.addNumberIfDefined(Jk, "total_unattributed_duration", Kk), this.addNumberIfDefined(Jk, "longest_script_intersecting_duration", null === Qk || void 0 === Qk ? void 0 : Qk.intersectingDuration);
            const Pk = this.buildInitialContext(kk);
            this.addIfPresent(Pk, qX, ik), this.addIfPresent(Pk, "interaction_target", Gk), this.addIfPresent(Pk, "interaction_type", Vk), this.addIfPresent(Pk, "longest_script_subpart", null === Qk || void 0 === Qk ? void 0 : Qk.subpart), this.addIfPresent(Pk, "longest_script_invoker_type", null === Qk || void 0 === Qk ? void 0 : Qk.entry.invokerType), (null === (ek = this.webVitalConfig) || void 0 === ek ? void 0 : ek.trackAttributionSources) && (this.addIfPresent(Pk, "longest_script_invoker", null === Qk || void 0 === Qk ? void 0 : Qk.entry.invoker), this.addIfPresent(Pk, "longest_script_source_url", null === Qk || void 0 === Qk ? void 0 : Qk.entry.sourceURL), this.addIfPresent(Pk, "longest_script_source_function_name", null === Qk || void 0 === Qk ? void 0 : Qk.entry.sourceFunctionName), this.addIfPresent(Pk, "longest_script_source_char_position", void 0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.entry.sourceCharPosition) ? String(Qk.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Jk, Pk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureLCP() {
          var kk;
          ! function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (ek = Object.assign({}, ek)).resourceBufferSize && (nX = ek.resourceBufferSize);
            const Ck = WC(ek, lX),
              Xk = new WeakMap;
            oX(ek) && (Ck.u = new Map), Ck.m = kk => {
                const Ck = kk.element;
                if (Ck) {
                  const Sk = ek.generateTarget?.(Ck) ?? IC(Ck);
                  Xk.set(kk, Sk)
                } else kk.id && Xk.set(kk, `#${kk.id}`)
              },
              function(kk) {
                let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Ck = !1;
                const Xk = oX(ek);
                GX((() => {
                  let Sk, Tk = CX(),
                    wk = XX("LCP");
                  const ik = WC(ek, lX),
                    Gk = (Xk, ik, Gk, Vk, Yk) => {
                      wk = XX("LCP", -1, Xk, ik, Gk, Vk, Yk), Sk = OC(kk, wk, pX, ek.reportAllChanges), Ck = !1, "soft-navigation" === Xk && (Tk = CX(!0))
                    },
                    Vk = kk => {
                      ik.u && kk.navigationId && TX(ik.u, kk), Ck || Sk(!0), Gk("soft-navigation", kk.navigationId, kk.interactionId, kk.name, kk.startTime);
                      const ek = kk.getLargestInteractionContentfulPaint?.();
                      ek && Yk([ek])
                    },
                    Yk = kk => {
                      ek.reportAllChanges || Xk || (kk = kk.slice(-1));
                      for (const ek of kk) {
                        if (!ek) continue;
                        if ("soft-navigation" === ek.entryType) {
                          Vk(ek);
                          continue
                        }
                        let kk = 0,
                          Ck = [],
                          Xk = ek.startTime;
                        if ("largest-contentful-paint" === ek.entryType) kk = Math.max(ek.startTime - NC(), 0), ik.l(ek), Ck = [ek];
                        else if ("interaction-contentful-paint" === ek.entryType) {
                          const Sk = ek;
                          if (!wk.navigationId) continue;
                          if ("interactionId" in Sk && Sk.interactionId != wk.navigationInteractionId) continue;
                          Xk = Sk.largestContentfulPaint?.renderTime || 0, kk = Math.max(Xk - ek.startTime, 0), Sk.largestContentfulPaint && (ik.l(Sk.largestContentfulPaint), Ck = [Sk.largestContentfulPaint])
                        }
                        Xk < Tk.firstHiddenTime && (wk.value = kk, wk.entries = Ck, Sk())
                      }
                    },
                    dk = ["largest-contentful-paint"];
                  Xk && dk.push("interaction-contentful-paint", "soft-navigation");
                  const uk = SX(dk, Yk);
                  if (uk) {
                    Sk = OC(kk, wk, pX, ek.reportAllChanges);
                    const Tk = ["keydown", "click", "visibilitychange"],
                      ik = kk => {
                        if (kk.isTrusted && !Ck) {
                          const kk = wk.id;
                          yX((() => {
                            if (!Ck) {
                              if (!Xk) {
                                uk.disconnect();
                                for (const kk of Tk) removeEventListener(kk, ik, {
                                  capture: !0
                                })
                              }
                              kk === wk.id && (Ck = !0, Sk(!0))
                            }
                          }))
                        }
                      };
                    for (const kk of Tk) addEventListener(kk, ik, {
                      capture: !0
                    });
                    mC((Xk => {
                      Gk("back-forward-cache", wk.navigationId, wk.navigationInteractionId, wk.navigationURL, vC()), Sk = OC(kk, wk, pX, ek.reportAllChanges), gC((() => {
                        wk.value = performance.now() - Xk.timeStamp, Ck = !0, Sk(!0)
                      }))
                    }))
                  }
                }))
              }((ek => {
                kk((kk => {
                  let ek = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: kk.value
                  };
                  if (kk.entries.length) {
                    const Sk = kk.entries.at(-1),
                      Tk = kk => kk.name === Sk.url && (kk.requestStart || kk.startTime) <= Sk.startTime,
                      wk = Sk.url && (fX.findLast(Tk) || performance.getEntriesByType("resource").findLast(Tk));
                    let ik;
                    ek.target = Xk.get(Sk), ek.lcpEntry = Sk, Sk.url && (ek.url = Sk.url), wk && (ek.lcpResourceEntry = wk);
                    let Gk = 0,
                      Vk = 0;
                    if ("soft-navigation" !== kk.navigationType ? (ik = DC(), Gk = ik?.activationStart ?? 0, Vk = ik?.responseStart ?? 0) : (Gk = kk.navigationStartTime || 0, ik = Ck.u?.get(kk.navigationId)), ik) {
                      const Ck = Math.max(0, Vk - Gk),
                        Xk = Math.max(Ck, wk ? (wk.requestStart || wk.startTime) - Gk : 0),
                        Sk = Math.min(kk.value, Math.max(Xk, wk ? wk.responseEnd - Gk : 0));
                      ek = {
                        ...ek,
                        timeToFirstByte: Ck,
                        resourceLoadDelay: Xk - Ck,
                        resourceLoadDuration: Sk - Xk,
                        elementRenderDelay: kk.value - Sk,
                        navigationEntry: ik
                      }
                    }
                  }
                  return Object.assign(kk, {
                    attribution: ek
                  })
                })(ek))
              }), ek)
          }((kk => {
            var ek;
            const {
              elementRenderDelay: Ck,
              resourceLoadDelay: Xk,
              resourceLoadDuration: Sk,
              timeToFirstByte: Tk,
              target: wk,
              url: ik,
              lcpResourceEntry: Gk
            } = kk.attribution, Vk = this.buildInitialValues(kk);
            this.addIfPresent(Vk, "element_render_delay", Ck), this.addIfPresent(Vk, "resource_load_delay", Xk), this.addIfPresent(Vk, "resource_load_duration", Sk), this.addIfPresent(Vk, bX, Tk);
            const Yk = this.buildInitialContext(kk);
            this.addIfPresent(Yk, "element", wk), (null === (ek = this.webVitalConfig) || void 0 === ek ? void 0 : ek.trackAttributionSources) && (this.addIfPresent(Yk, "resource_url", ik), this.addIfPresent(Yk, "resource_delivery_type", null === Gk || void 0 === Gk ? void 0 : Gk.deliveryType), this.addIfPresent(Yk, "resource_initiator_type", null === Gk || void 0 === Gk ? void 0 : Gk.initiatorType)), this.pushMeasurement(Vk, Yk)
          }), {
            reportAllChanges: null === (kk = this.webVitalConfig) || void 0 === kk ? void 0 : kk.reportAllChanges
          })
        }
        measureTTFB() {
          var kk;
          ! function(kk) {
            ! function(kk) {
              let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Ck = oX(ek);
              let Xk = XX("TTFB"),
                Sk = OC(kk, Xk, ZX, ek.reportAllChanges);
              aX((() => {
                const Tk = DC();
                if (Tk) {
                  const wk = Tk.responseStart;
                  Xk.value = Math.max(wk - NC(), 0), Xk.entries = [Tk], Sk(!0), mC((() => {
                    Xk = XX("TTFB", 0, "back-forward-cache", Xk.navigationId, Xk.navigationInteractionId, Xk.navigationURL, vC()), Sk = OC(kk, Xk, ZX, ek.reportAllChanges), Sk(!0)
                  })), Ck && SX(["soft-navigation"], (Ck => {
                    Ck.forEach((Ck => {
                      Ck.navigationId && (Xk = XX("TTFB", 0, "soft-navigation", Ck.navigationId, Ck.interactionId, Ck.name, Ck.startTime), Xk.entries = [Ck], Sk = OC(kk, Xk, ZX, ek.reportAllChanges), Sk(!0))
                    }))
                  }), ek)
                }
              }))
            }((ek => {
              kk((kk => {
                const ek = kk.entries[0];
                let Ck = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: ek
                };
                if (kk.entries.length && ek instanceof PerformanceNavigationTiming) {
                  const Xk = ek.activationStart || 0,
                    Sk = Math.max((ek.workerStart || ek.fetchStart || 0) - Xk, 0),
                    Tk = Math.max(ek.domainLookupStart - Xk, 0),
                    wk = Math.max(ek.connectStart - Xk, 0),
                    ik = Math.max(ek.connectEnd - Xk, 0);
                  Ck = {
                    waitingDuration: Sk,
                    cacheDuration: Tk - Sk,
                    dnsDuration: wk - Tk,
                    connectionDuration: ik - wk,
                    requestDuration: kk.value - ik,
                    navigationEntry: ek
                  }
                }
                return Object.assign(kk, {
                  attribution: Ck
                })
              })(ek))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((kk => {
            const {
              dnsDuration: ek,
              connectionDuration: Ck,
              requestDuration: Xk,
              waitingDuration: Sk,
              cacheDuration: Tk
            } = kk.attribution, wk = this.buildInitialValues(kk);
            this.addIfPresent(wk, "dns_duration", ek), this.addIfPresent(wk, "connection_duration", Ck), this.addIfPresent(wk, "request_duration", Xk), this.addIfPresent(wk, "waiting_duration", Sk), this.addIfPresent(wk, "cache_duration", Tk);
            const ik = this.buildInitialContext(kk);
            this.pushMeasurement(wk, ik)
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
          var ek;
          const Ck = null !== (ek = ee("com.grafana.faro.lastNavigationId", Bk)) && void 0 !== ek ? ek : LC;
          return {
            id: kk.id,
            rating: kk.rating,
            navigation_type: kk.navigationType,
            navigation_entry_id: Ck
          }
        }
        pushMeasurement(kk, ek) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: kk
          }, {
            context: ek
          })
        }
        addIfPresent(kk, ek, Ck) {
          Ck && (kk[ek] = Ck)
        }
        addNumberIfDefined(kk, ek, Ck) {
          void 0 !== Ck && (kk[ek] = Ck)
        }
      },
      MX = class extends CC {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = XC
        }
        initialize() {
          this.logDebug("Initializing"), new rX(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const jX = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function LX() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const ek of kk)
        if ("traceparent" === ek.name) {
          if (!jX.test(ek.description)) continue;
          const [, kk, Ck] = ek.description.split("-");
          if (null != kk && null != Ck) return {
            traceId: kk,
            spanId: Ck
          };
          break
        }
    }

    function zX(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Ck,
        monoNow: Xk
      } = ek;
      return Math.min(Ck, Ck - (Xk - kk))
    }

    function hX(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Ck, Xk] of Object.entries(ek)) {
        const ek = kk[Ck];
        return null != ek && (qk(Xk) ? Xk.includes(ek) : ek === Xk)
      }
      return !0
    }

    function DX(kk) {
      const {
        connectEnd: ek,
        connectStart: Ck,
        decodedBodySize: Xk,
        domainLookupEnd: Sk,
        domainLookupStart: Tk,
        duration: wk,
        encodedBodySize: ik,
        fetchStart: Gk,
        initiatorType: Vk,
        name: Yk,
        nextHopProtocol: dk,
        redirectEnd: uk,
        redirectStart: Kk,
        renderBlockingStatus: Qk,
        requestStart: Jk,
        responseEnd: Pk,
        responseStart: xk,
        responseStatus: ck,
        secureConnectionStart: Ak,
        transferSize: yk,
        workerStart: Uk
      } = kk;
      return {
        name: Yk,
        httpHost: sX(Yk),
        duration: IX(wk),
        tcpHandshakeTime: IX(ek - Ck),
        dnsLookupTime: IX(Sk - Tk),
        tlsNegotiationTime: IX(ek - Ak),
        responseStatus: IX(ck),
        redirectTime: IX(uk - Kk),
        requestTime: IX(xk - Jk),
        responseTime: IX(Pk - xk),
        fetchTime: IX(Pk - Gk),
        serviceWorkerTime: IX(Uk > 0 ? Gk - Uk : 0),
        decodedBodySize: IX(Xk),
        encodedBodySize: IX(ik),
        cacheHitStatus: function() {
          let kk = "fullLoad";
          0 === yk ? Xk > 0 && (kk = "cache") : null != ck ? 304 === ck && (kk = "conditionalFetch") : ik > 0 && yk < ik && (kk = "conditionalFetch");
          return kk
        }(),
        renderBlockingStatus: IX(Qk),
        protocol: dk,
        initiatorType: Vk,
        visibilityState: document.visibilityState,
        ttfb: IX(xk - Jk),
        transferSize: IX(yk)
      }
    }

    function EX(kk) {
      const {
        activationStart: ek,
        domComplete: Ck,
        domContentLoadedEventEnd: Xk,
        domContentLoadedEventStart: Sk,
        domInteractive: Tk,
        fetchStart: wk,
        loadEventEnd: ik,
        loadEventStart: Gk,
        responseStart: Vk,
        type: Yk
      } = kk, dk = function() {
        var kk;
        return null != (null === (kk = performance.timing) || void 0 === kk ? void 0 : kk.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Ye(Ye({}, DX(kk)), {}, {
        pageLoadTime: IX(Ck - wk),
        documentParsingTime: IX(dk ? Tk - dk : null),
        domProcessingTime: IX(Ck - Tk),
        domContentLoadHandlerTime: IX(Xk - Sk),
        onLoadTime: IX(ik - Gk),
        ttfb: IX(Math.max(Vk - (null !== ek && void 0 !== ek ? ek : 0), 0)),
        type: Yk
      })
    }

    function sX(kk) {
      try {
        return new URL(kk).host || LC
      } catch (ek) {
        return LC
      }
    }

    function IX(kk) {
      return null == kk ? LC : "number" === typeof kk ? Math.round(kk > 0 ? kk : 0).toString() : kk.toString()
    }
    const tX = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function WX(kk, ek, Ck, Xk, Sk, Tk, wk) {
      try {
        var ik = kk[Tk](wk),
          Gk = ik.value
      } catch (kk) {
        return void Ck(kk)
      }
      ik.done ? ek(Gk) : Promise.resolve(Gk).then(Xk, Sk)
    }

    function HX(kk) {
      return function() {
        var ek = this,
          Ck = arguments;
        return new Promise((function(Xk, Sk) {
          var Tk = kk.apply(ek, Ck);

          function wk(kk) {
            WX(Tk, Xk, Sk, wk, ik, "next", kk)
          }

          function ik(kk) {
            WX(Tk, Xk, Sk, wk, ik, "throw", kk)
          }
          wk(void 0)
        }))
      }
    }
    const vX = new cC;
    var mX = class extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = XC
      }
      initialize() {
        var kk = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let ek = !1;
        const Ck = () => {
          ! function(kk) {
            if ("complete" === document.readyState) kk();
            else {
              const ek = () => {
                "complete" === document.readyState && (kk(), document.removeEventListener("readystatechange", ek))
              };
              document.addEventListener("readystatechange", ek)
            }
          }(HX((function*() {
            if (ek) return;
            const Ck = kk.api.pushEvent,
              {
                faroNavigationId: Xk
              } = yield function(kk) {
                let ek;
                const Ck = new Promise((kk => {
                  ek = kk
                }));
                return new PerformanceObserver((Ck => {
                  var Xk;
                  const [Sk] = Ck.getEntries();
                  if (null == Sk || gk(Sk.name)) return;
                  const Tk = Sk.toJSON();
                  let wk = LX(null === Tk || void 0 === Tk ? void 0 : Tk.serverTiming);
                  const ik = null !== (Xk = ee("com.grafana.faro.lastNavigationId", Bk)) && void 0 !== Xk ? Xk : LC,
                    Gk = Ye(Ye({}, EX(Tk)), {}, {
                      faroNavigationId: xe(),
                      faroPreviousNavigationId: ik
                    });
                  Ce("com.grafana.faro.lastNavigationId", Gk.faroNavigationId, Bk), kk("faro.performance.navigation", Gk, void 0, {
                    spanContext: wk,
                    timestampOverwriteMs: zX(Tk.startTime)
                  }), ek(Gk)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Ck
              }(Ck);
            ek || null == Xk || function(kk, ek, Ck, Xk) {
              const Sk = Xk.trackResources;
              new PerformanceObserver((Xk => {
                const Tk = Xk.getEntries(),
                  wk = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const ik of Tk) {
                  if (gk(ik.name)) continue;
                  null === Ck || void 0 === Ck || Ck.notify({
                    type: "resource"
                  });
                  const Xk = ik.toJSON();
                  let Tk = LX(null === Xk || void 0 === Xk ? void 0 : Xk.serverTiming);
                  (null == Sk && hX(Xk, tX) || Sk) && ek("faro.performance.resource", Ye(Ye({}, DX(Xk)), {}, {
                    faroNavigationId: kk,
                    faroResourceId: xe()
                  }), void 0, {
                    spanContext: Tk,
                    timestampOverwriteMs: zX(Xk.startTime, wk)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Xk, Ck, vX, kk.config)
          })))
        };
        this.cancelInitialization = () => {
          ek = !0, document.removeEventListener("prerenderingchange", Ck)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Ck, {
          once: !0
        }) : Ck()
      }
      destroy() {
        var kk;
        null === (kk = this.cancelInitialization) || void 0 === kk || kk.call(this), this.cancelInitialization = void 0
      }
    };
    const OX = "data-faro-user-action-name",
      gX = OX.replace(/-name$/, "-timeout"),
      NX = 1e3;

    function BX(kk) {
      return `data-${(kk.startsWith("data-")?kk.slice(5):kk).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function FX(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : We;
      if (void 0 === kk) return ek;
      let Xk = NaN;
      try {
        Xk = "string" === typeof kk && "" === kk.trim() ? NaN : Number(kk)
      } catch (Sk) {}
      return !Number.isFinite(Xk) || Xk <= 0 ? (Ck(`initialActivityTimeout must be a finite number greater than zero; using ${ek} ms`), ek) : Xk > 1e3 ? (Ck(`initialActivityTimeout cannot exceed ${NX} ms; clamping to the maximum`), NX) : Xk
    }

    function kS(kk, ek, Ck) {
      return void 0 !== kk && window.clearTimeout(kk), window.setTimeout((() => {
        ek()
      }), Ck)
    }

    function eS(kk) {
      return kk.type === xC
    }
    let CS, XS;

    function SS() {
      return CS || (CS = new cC), XS || (XS = new MutationObserver(((kk, ek) => {
        CS.notify({
          type: "dom-mutation"
        })
      })), XS.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), CS
    }
    const oS = "fetch",
      TS = "xhr";
    let wS, iS, GS, VS, YS = !1;

    function dS() {
      if (wS) return wS;

      function kk(kk) {
        wS.notify({
          type: PC,
          request: kk
        })
      }

      function ek(kk) {
        wS.notify({
          type: xC,
          request: kk
        })
      }
      return wS = new cC, YS || (! function(kk) {
        let {
          onRequestEnd: ek,
          onRequestStart: Ck
        } = kk;
        GS || (GS = window.fetch);
        window.fetch = function() {
          var kk, Xk;
          const Sk = null !== (kk = Nk(arguments[0])) && void 0 !== kk ? kk : "",
            Tk = gk(Sk),
            wk = (null !== (Xk = arguments[1]) && void 0 !== Xk ? Xk : {}).method,
            ik = xe();
          return Tk || Ck({
            url: Sk,
            method: wk,
            requestId: ik,
            apiType: oS
          }), GS.apply(this, arguments).then((kk => (Tk || ek({
            url: Sk,
            method: wk,
            requestId: ik,
            apiType: oS
          }), kk))).catch((kk => {
            throw Tk || ek({
              url: Sk,
              method: wk,
              requestId: ik,
              apiType: oS
            }), kk
          }))
        }
      }({
        onRequestStart: kk,
        onRequestEnd: ek
      }), function(kk) {
        let {
          onRequestStart: ek,
          onRequestEnd: Ck
        } = kk;
        iS || (iS = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const kk = arguments[1],
            Xk = gk(kk),
            Sk = arguments[0],
            Tk = xe();
          this.addEventListener("loadstart", (function() {
            Xk || ek({
              url: kk,
              method: Sk,
              requestId: Tk,
              apiType: TS
            })
          })), this.addEventListener("load", (function() {
            Xk || Ck({
              url: kk,
              method: Sk,
              requestId: Tk,
              apiType: TS
            })
          })), this.addEventListener("error", (function() {
            Xk || Ck({
              url: kk,
              method: Sk,
              requestId: Tk,
              apiType: TS
            })
          })), this.addEventListener("abort", (function() {
            Xk || Ck({
              url: kk,
              method: Sk,
              requestId: Tk,
              apiType: TS
            })
          })), iS.apply(this, arguments)
        }
      }({
        onRequestStart: kk,
        onRequestEnd: ek
      }), YS = !0), wS
    }
    let uS, KS = !1;
    let QS = function(kk) {
      return kk[kk.Started = 0] = "Started", kk[kk.Halted = 1] = "Halted", kk[kk.Cancelled = 2] = "Cancelled", kk[kk.Ended = 3] = "Ended", kk
    }({});
    var JS = class {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = kk, this.logDebug = ek, this.initialActivityTimeout = Ck, this.http = dS(), this.dom = SS(), this.perf = (VS || (VS = new cC), KS || (uS = vX.subscribe((kk => {
          "resource" === kk.type && VS.notify({
            type: "resource-entry"
          })
        })), KS = !0), VS), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new cC).merge(this.http, this.dom, this.perf).takeWhile((() => [QS.Started, QS.Halted].includes(this.userAction.getState()))).filter((kk => !!(this.userAction.getState() !== QS.Halted || eS(kk) && this.runningRequests.has(kk.request.requestId)))).subscribe((kk => {
          (function(kk) {
            return kk.type === PC
          })(kk) && this.runningRequests.set(kk.request.requestId, kk.request), eS(kk) && this.runningRequests.delete(kk.request.requestId), eS(kk) ? this.userAction.getState() === QS.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((kk => [QS.Ended, QS.Cancelled].includes(kk))).first().subscribe((() => this.cleanup())), this.startupTid = kS(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === QS.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === QS.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = kS(this.haltTid, (() => {
          this.userAction.getState() === QS.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var kk, ek;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (kk = this.allMonitorsSub) || void 0 === kk || kk.unsubscribe(), null === (ek = this.stateSub) || void 0 === ek || ek.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(kk) {
        void 0 !== kk && window.clearTimeout(kk)
      }
    };

    function PS(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : We;
      var Ck;
      const {
        api: Xk,
        config: Sk,
        internalLogger: Tk
      } = kk, wk = FX(null === (Ck = Sk.userActionsInstrumentation) || void 0 === Ck ? void 0 : Ck.initialActivityTimeout, 100, ek);
      return {
        processUserEvent: function(kk) {
          var ek, Ck;
          const Tk = null !== (ek = null === (Ck = Sk.userActionsInstrumentation) || void 0 === Ck ? void 0 : Ck.dataAttributeName) && void 0 !== ek ? ek : OX,
            wk = kk.target;
          if (!(wk instanceof Element)) return;
          const ik = function(kk, ek) {
              let Ck = kk;
              for (; Ck;) {
                if (Ck.hasAttribute(ek)) return Ck;
                Ck = Ck.parentElement
              }
              return null
            }(wk, BX(Tk)),
            Gk = function(kk, ek) {
              if (!kk) return;
              const Ck = function(kk) {
                  return BX(kk).slice(5).replace(/-(.)/g, ((kk, ek) => ek.toUpperCase()))
                }(ek),
                Xk = kk.dataset;
              for (const Sk in Xk)
                if (Sk === Ck) return Xk[Sk]
            }(ik, Tk);
          if (!ik || !Gk) return;
          const Vk = function(kk, ek) {
            const Ck = kk.getAttribute(function(kk) {
              const ek = BX(kk);
              return ek.endsWith("-name") ? `${ek.slice(0,-5)}-timeout` : `${ek}-timeout`
            }(ek));
            return null === Ck ? void 0 : Number(Ck)
          }(ik, Tk);
          Xk.startUserAction(Gk, {}, {
            triggerName: kk.type,
            initialActivityTimeout: Vk
          })
        },
        processUserActionStarted: function(kk, Ck) {
          const Xk = kk,
            Sk = FX(Ck, wk, ek);
          new JS(Xk, Tk.debug, Sk).attach()
        }
      }
    }
    const xS = "user_action_start",
      cS = {
        Normal: "normal",
        Critical: "critical"
      };
    var AS = class {
        constructor() {
          this.buffer = []
        }
        addItem(kk) {
          this.buffer.push(kk)
        }
        flushBuffer(kk) {
          if (ak(kk))
            for (const ek of this.buffer) kk(ek);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      yS = class extends cC {
        constructor(kk) {
          let {
            name: ek,
            parentId: Ck,
            trigger: Xk,
            transports: Sk,
            attributes: Tk,
            trackUserActionsExcludeItem: wk,
            importance: ik = cS.Normal,
            pushEvent: Gk
          } = kk;
          super(), this.name = ek, this.attributes = Tk, this.id = xe(), this.trigger = Xk, this.parentId = null !== Ck && void 0 !== Ck ? Ck : this.id, this.trackUserActionsExcludeItem = wk, this.importance = ik, this._pushEvent = Gk, this._itemBuffer = new AS, this._transports = Sk, this._state = 0, this._start()
        }
        addItem(kk) {
          return 0 === this._state && (this._itemBuffer.addItem(kk), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = ue(), this._startTimeMono = Ke())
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
          const kk = ue(),
            ek = Ke() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((kk => {
            if (function(kk, ek) {
                return (null === ek || void 0 === ek ? void 0 : ek(kk)) || "measurement" === kk.type && "web-vitals" === kk.payload.type
              }(kk, this.trackUserActionsExcludeItem)) return void this._transports.execute(kk);
            const ek = Fe(Fe({}, kk), {}, {
              payload: Fe(Fe({}, kk.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(ek)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Fe({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: kk.toString(),
            userActionDuration: ek.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, ze(this.attributes)), void 0, {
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
    const US = new cC;

    function RS(kk, ek) {
      return !!kk && (0 === (null === kk || void 0 === kk ? void 0 : kk.getState()) && (kk.addItem(ek), !0))
    }
    var lS = class extends CC {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = XC
        }
        initialize() {
          const {
            processUserEvent: kk,
            processUserActionStarted: ek
          } = PS(Jk, (kk => this.logWarn(kk)));
          this._processUserEvent = kk, this._processKeydown = ek => {
            [" ", "Enter"].includes(ek.key) && kk(ek)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = US.subscribe((kk => {
            let {
              type: Ck,
              userAction: Xk,
              initialActivityTimeout: Sk
            } = kk;
            "user_action_start" === Ck && ek(Xk, Sk)
          }))
        }
        destroy() {
          var kk;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (kk = this._userActionSub) || void 0 === kk || kk.unsubscribe()
        }
      },
      pS = class extends CC {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = XC, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(kk) {
          const ek = {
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
          this.api.pushEvent("securitypolicyviolation", ze(ek))
        }
      };
    var nS = class extends cC {
      constructor(kk, ek) {
        var Ck, Xk, Sk, Tk;
        super(), this._tracking = !1, this.eventsObservable = kk, this._options = {
          inactivityMs: null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.inactivityMs) && void 0 !== Ck ? Ck : 100,
          drainTimeoutMs: null !== (Xk = null === ek || void 0 === ek ? void 0 : ek.drainTimeoutMs) && void 0 !== Xk ? Xk : 1e4,
          isOperationStart: null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.isOperationStart) && void 0 !== Sk ? Sk : () => {},
          isOperationEnd: null !== (Tk = null === ek || void 0 === ek ? void 0 : ek.isOperationEnd) && void 0 !== Tk ? Tk : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((kk => {
          var ek;
          this._lastEventTime = Ke(), null === (ek = this._currentEvents) || void 0 === ek || ek.push(kk);
          const Ck = this._options.isOperationStart(kk);
          var Xk;
          Ck && (null === (Xk = this._activeOperations) || void 0 === Xk || Xk.set(Ck, !0));
          const Sk = this._options.isOperationEnd(kk);
          var Tk;
          Sk && (null === (Tk = this._activeOperations) || void 0 === Tk || Tk.delete(Sk));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = Ke(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let kk;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), kk = this.hasActiveOperations() ? Ke() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: kk
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = fS(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = fS(this._drainTid, (() => {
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

    function fS(kk, ek, Ck) {
      return kk && clearTimeout(kk), kk = setTimeout((() => {
        ek()
      }), Ck)
    }
    let ZS;
    const aS = new Set,
      qS = new Map;
    let bS, rS, MS, jS, LS, zS, hS, DS, ES = !1;
    var sS = class extends CC {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = XC
      }
      initialize() {
        const kk = dS(),
          ek = SS(),
          Ck = function() {
            function kk(kk, ek) {
              const Ck = null !== ek && void 0 !== ek ? ek : location.href;
              Ck !== rS && (bS.notify({
                type: "url-change",
                from: rS,
                to: Ck,
                trigger: kk
              }), rS = Ck)
            }
            if (bS || (bS = new cC, rS = location.href), !ES)
              if ("navigation" in window && "NavigateEvent" in window) {
                hS = ek => {
                  try {
                    const Ck = null === ek || void 0 === ek ? void 0 : ek.destination;
                    (null === Ck || void 0 === Ck ? void 0 : Ck.sameDocument) && "string" === typeof Ck.url && kk("navigate", Ck.url)
                  } catch (Ck) {}
                }, window.navigation.addEventListener("navigate", hS);
                const ek = window.NavigateEvent;
                ek && ek.prototype && "function" === typeof ek.prototype.intercept && (DS || (DS = ek.prototype.intercept), ek.prototype.intercept = function(ek) {
                  try {
                    const ek = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Ck = null === this || void 0 === this ? void 0 : this.destination;
                    ek && Ck && !1 === Ck.sameDocument && "string" === typeof Ck.url && kk("navigate-intercept", Ck.url)
                  } catch (Ck) {}
                  return DS.call(this, ek)
                }), ES = !0
              } else MS || (MS = window.history.pushState), window.history.pushState = function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                const Sk = MS.apply(window.history, Ck);
                return kk("pushState"), Sk
              }, jS || (jS = window.history.replaceState), window.history.replaceState = function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                const Sk = jS.apply(window.history, Ck);
                return kk("replaceState"), Sk
              }, LS = () => kk("popstate"), zS = () => kk("hashchange"), window.addEventListener("popstate", LS), window.addEventListener("hashchange", zS), ES = !0;
            return bS
          }(),
          Xk = (Sk = ["pointerdown", "keydown"], ZS || (ZS = new cC), Sk.forEach((kk => {
            if (!aS.has(kk)) {
              const ek = () => {
                ZS.notify({
                  type: "interaction",
                  name: kk
                })
              };
              window.addEventListener(kk, ek), aS.add(kk), qS.set(kk, ek)
            }
          })), ZS);
        var Sk;
        const Tk = new nS((new cC).merge(kk, ek, Ck), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: kk => function(kk) {
            return kk.type === PC
          }(kk) ? kk.request.requestId : void 0,
          isOperationEnd: kk => function(kk) {
            return kk.type === xC
          }(kk) ? kk.request.requestId : void 0
        });
        Tk.filter((kk => "tracking-ended" === kk.message)).subscribe((kk => {
          var ek, Ck;
          if ((null === (ek = kk.events) || void 0 === ek ? void 0 : ek.some((kk => "url-change" === kk.type))) && (null === (Ck = kk.events) || void 0 === Ck ? void 0 : Ck.some((kk => "dom-mutation" === kk.type)))) {
            var Xk;
            const ek = null === (Xk = kk.events) || void 0 === Xk ? void 0 : Xk.find((kk => "url-change" === kk.type));
            Jk.api.pushEvent("faro.navigation", {
              fromUrl: null === ek || void 0 === ek ? void 0 : ek.from,
              toUrl: null === ek || void 0 === ek ? void 0 : ek.to,
              sameDocument: String(!0),
              duration: kk.duration
            })
          }
        })), Xk.subscribe((() => {
          Tk.startTracking()
        }))
      }
    };

    function IS() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const ek = [new lS, new jC, new MX, new SC, new zC, new sS];
      return !1 !== kk.enablePerformanceInstrumentation && ek.unshift(new mX), !1 !== kk.enableContentSecurityPolicyInstrumentation && ek.push(new pS), !1 !== kk.captureConsole && ek.push(new rC), ek
    }
    var tS = Ck(11283);
    let WS, HS;

    function vS() {
      const kk = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return WS === kk && HS || (HS = new tS.UAParser(kk).getResult(), WS = kk), HS
    }
    const mS = () => {
        const {
          browser: kk,
          os: ek,
          ua: Ck
        } = vS(), {
          name: Xk,
          version: Sk
        } = kk, {
          name: Tk,
          version: wk
        } = ek, ik = navigator.language, Gk = Ck.includes("Mobi"), Vk = function() {
          if (!Xk || !Sk) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Xk && void 0 !== Xk ? Xk : LC,
            version: null !== Sk && void 0 !== Sk ? Sk : LC,
            os: `${null!==Tk&&void 0!==Tk?Tk:LC} ${null!==wk&&void 0!==wk?wk:LC}`,
            userAgent: null !== Ck && void 0 !== Ck ? Ck : LC,
            language: null !== ik && void 0 !== ik ? ik : LC,
            mobile: Gk,
            brands: null !== Vk && void 0 !== Vk ? Vk : LC,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      OS = () => {
        const {
          name: kk,
          version: ek
        } = vS().os;
        if (!kk && !ek) return {};
        const Ck = {};
        return kk && (Ck.name = kk), ek && (Ck.version = ek), {
          os: Ck
        }
      };

    function gS(kk) {
      var ek, Ck, Xk;
      return {
        id: null !== (ek = null === (Ck = Jk.config) || void 0 === Ck || null === (Ck = Ck.sessionTracking) || void 0 === Ck || null === (Xk = Ck.generateSessionId) || void 0 === Xk ? void 0 : Xk.call(Ck)) && void 0 !== ek ? ek : xe(),
        attributes: kk
      }
    }
    const NS = () => ({
      sdk: {
        name: "faro-web",
        version: XC
      }
    });
    var BS = class extends eC {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let FS = function(kk) {
      return kk.EXCEPTION = "exception", kk.LOG = "log", kk.MEASUREMENT = "measurement", kk.TRACE = "trace", kk.EVENT = "event", kk
    }({});
    const ko = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function eo(kk, ek) {
      var Ck, Xk;
      if (void 0 === ek) return kk;
      if (void 0 === kk) return {
        resourceSpans: ek
      };
      const Sk = null === (Ck = kk.resourceSpans) || void 0 === Ck ? void 0 : Ck[0];
      if (void 0 === Sk) return kk;
      const Tk = (null === Sk || void 0 === Sk ? void 0 : Sk.scopeSpans) || [],
        wk = (null === ek || void 0 === ek || null === (Xk = ek[0]) || void 0 === Xk ? void 0 : Xk.scopeSpans) || [];
      return Fe(Fe({}, kk), {}, {
        resourceSpans: [Fe(Fe({}, Sk), {}, {
          scopeSpans: [...Tk, ...wk]
        })]
      })
    }

    function Co(kk) {
      let ek = {
        meta: {}
      };
      return void 0 !== kk[0] && (ek.meta = kk[0].meta), kk.forEach((kk => {
        switch (kk.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Ck = ko[kk.type],
              Xk = ek[Ck];
            ek = Fe(Fe({}, ek), {}, {
              [Ck]: void 0 === Xk ? [kk.payload] : [...Xk, kk.payload]
            });
            break
          }
          case "trace":
            ek = Fe(Fe({}, ek), {}, {
              traces: eo(ek.traces, kk.payload.resourceSpans)
            })
        }
      })), ek
    }
    var Xo = class extends BS {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-console", this.version = XC
      }
      send(kk) {
        var ek;
        return this.unpatchedConsole[null !== (ek = this.options.level) && void 0 !== ek ? ek : AC.DEBUG]("New event", Co([kk]))
      }
    };
    const So = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      oo = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      To = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      wo = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      io = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Go = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Vo(kk) {
      let {
        weekday: ek,
        day: Ck,
        month: Xk,
        year: Sk,
        hour: Tk,
        minute: wk,
        second: ik
      } = kk;
      if (Sk < 1900 || Ck < 1 || Tk > 23 || wk > 59 || ik > 60) return;
      const Gk = 60 === ik,
        Vk = new Date(0);
      return Vk.setUTCFullYear(Sk, Xk, Ck), Vk.setUTCHours(Tk, wk, Gk ? 59 : ik, 0), Vk.getUTCDay() === ek && Vk.getUTCDate() === Ck && Vk.getUTCMonth() === Xk && Vk.getUTCFullYear() === Sk && Vk.getUTCHours() === Tk && Vk.getUTCMinutes() === wk && Vk.getUTCSeconds() === (Gk ? 59 : ik) ? Vk.getTime() + (Gk ? 1e3 : 0) : void 0
    }
    var Yo = class {
      constructor(kk) {
        this.options = kk, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var kk = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const ek = this.sequence++;
        let Ck = !1;
        return {
          deliver: function() {
            var Ck = HX((function*(Ck) {
              const Xk = kk.options.getNow();
              let Sk, Tk = 0;
              for (;;) {
                var wk, ik, Gk;
                const Vk = kk.options.retry.maxAttempts - Tk,
                  Yk = yield kk.runAttempt((() => Ck(Vk, kk.unloading)), Tk > 0);
                if (Tk += Yk.attemptsMade, "success" === Yk.kind) return {
                  kind: "success",
                  attempts: Tk,
                  elapsedTimeMs: kk.options.getNow() - Xk
                };
                if (Sk = Yk.failure, "terminal" === Yk.kind || kk.unloading) return {
                  kind: "terminal",
                  attempts: Tk,
                  elapsedTimeMs: kk.options.getNow() - Xk,
                  failure: Sk
                };
                if (Tk >= kk.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Tk,
                  elapsedTimeMs: kk.options.getNow() - Xk,
                  failure: Sk,
                  reason: "retries-exhausted"
                };
                if (null != Yk.retryAfterMs && Yk.retryAfterMs > kk.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Tk,
                  elapsedTimeMs: kk.options.getNow() - Xk,
                  failure: Sk,
                  reason: "retry-after-too-long"
                };
                const dk = Math.min(null !== (wk = Yk.retryAfterMs) && void 0 !== wk ? wk : kk.options.retry.initialBackoffMs * Math.pow(kk.options.retry.backoffMultiplier, Tk - 1), kk.options.retry.maxBackoffMs);
                if (null === (ik = (Gk = kk.options).onRetry) || void 0 === ik || ik.call(Gk, dk, Tk + 1), yield kk.waitForTurn(ek, dk)) {
                  const ek = kk.options.retry.maxAttempts - Tk,
                    Sk = yield kk.runAttempt((() => Ck(ek, !0)));
                  return Tk += Sk.attemptsMade, {
                    kind: "success" === Sk.kind ? "success" : "terminal",
                    attempts: Tk,
                    elapsedTimeMs: kk.options.getNow() - Xk,
                    failure: "success" === Sk.kind ? void 0 : Sk.failure
                  }
                }
              }
            }));
            return function(kk) {
              return Ck.apply(this, arguments)
            }
          }(),
          release: () => {
            Ck || (Ck = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const kk = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const ek of kk) ek.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Ck, Xk) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const ek = () => {
                this.inProgress--, this.runNextAttempt()
              };
              kk().then((kk => {
                ek(), Ck(kk)
              }), (kk => {
                ek(), Xk(kk)
              }))
            },
            isRedelivery: ek
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const kk = this.options.getNow(),
            ek = this.attemptQueue.findIndex((ek => {
              let {
                isRedelivery: Ck
              } = ek;
              return this.unloading || !Ck || kk >= this.nextSendAt
            }));
          if (ek < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - kk)));
          const [Ck] = this.attemptQueue.splice(ek, 1);
          Ck.isRedelivery && !this.unloading && (this.nextSendAt = kk + 1), Ck.run()
        }
      }
      waitForTurn(kk, ek) {
        const Ck = Math.min(ek * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((ek => {
          this.waiting.push({
            sequence: kk,
            readyAt: this.options.getNow() + Ck,
            resolve: ek
          }), this.waiting.sort(((kk, ek) => kk.readyAt === ek.readyAt ? kk.sequence - ek.sequence : kk.readyAt - ek.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const kk = this.waiting[0],
          ek = kk.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const ek = this.waiting.indexOf(kk);
          ek >= 0 && this.waiting.splice(ek, 1), kk.resolve(!1), this.scheduleNext()
        }), Math.max(0, ek - this.options.getNow()))
      }
    };

    function uo(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if ({}.hasOwnProperty.call(kk, Xk)) {
            if (ek.includes(Xk)) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Xk < Tk.length; Xk++) Ck = Tk[Xk], ek.includes(Ck) || {}.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }

    function Ko(kk) {
      const {
        size: ek,
        concurrency: Ck
      } = kk, Xk = [];
      let Sk = 0;
      const Tk = () => {
        if (Sk < Ck && Xk.length) {
          const {
            producer: kk,
            resolve: ek,
            reject: Ck
          } = Xk.shift();
          Sk++, kk().then((kk => {
            Sk--, Tk(), ek(kk)
          }), (kk => {
            Sk--, Tk(), Ck(kk)
          }))
        }
      };
      return {
        add: kk => {
          if (Xk.length + Sk >= ek) throw new Error("Task buffer full");
          return new Promise(((ek, Ck) => {
            Xk.push({
              producer: kk,
              resolve: ek,
              reject: Ck
            }), Tk()
          }))
        }
      }
    }
    const Qo = ["headers"],
      Jo = ["keepalive", "signal"],
      Po = new Set([408, 425, 429, 500, 502, 503, 504]),
      xo = new Set([429, 503]);
    let co = 0,
      Ao = 0;
    var yo = class extends Error {};
    var Uo = class extends BS {
      constructor(kk) {
        var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk;
        super(), this.options = kk, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = XC, this.pendingCustomSends = 0, this.getNow = null !== (ek = kk.getNow) && void 0 !== ek ? ek : Date.now, this.requestTimeoutMs = null !== (Ck = kk.requestTimeoutMs) && void 0 !== Ck ? Ck : 1e4, this.compressionEnabled = null !== (Xk = kk.requestCompression) && void 0 !== Xk && Xk && "undefined" !== typeof CompressionStream, kk.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Yo({
          bufferSize: null !== (Sk = kk.bufferSize) && void 0 !== Sk ? Sk : 30,
          concurrency: null !== (Tk = kk.concurrency) && void 0 !== Tk ? Tk : 5,
          retry: {
            maxAttempts: null !== (wk = null === (ik = kk.retry) || void 0 === ik ? void 0 : ik.maxAttempts) && void 0 !== wk ? wk : 3,
            initialBackoffMs: null !== (Gk = null !== (Vk = null === (Yk = kk.retry) || void 0 === Yk ? void 0 : Yk.initialBackoffMs) && void 0 !== Vk ? Vk : kk.defaultRateLimitBackoffMs) && void 0 !== Gk ? Gk : 1e3,
            maxBackoffMs: null !== (dk = null === (uk = kk.retry) || void 0 === uk ? void 0 : uk.maxBackoffMs) && void 0 !== dk ? dk : 3e4,
            backoffMultiplier: null !== (Kk = null === (Qk = kk.retry) || void 0 === Qk ? void 0 : Qk.backoffMultiplier) && void 0 !== Kk ? Kk : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Jk = kk.getRandom) && void 0 !== Jk ? Jk : Math.random,
          onRetry: (kk, ek) => {
            this.logDebug(`Retrying failed request after ${kk}ms. Attempt ${ek}.`)
          }
        }), this.customPromiseBuffer = Ko({
          size: null !== (Pk = kk.bufferSize) && void 0 !== Pk ? Pk : 30,
          concurrency: null !== (xk = kk.concurrency) && void 0 !== xk ? xk : 5
        }), this.defaultPromiseBuffer = {
          add: kk => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(kk);
            const ek = this.deliveryQueue.reserve();
            if (!ek) throw new Error("Task buffer full");
            return this.runBufferedTask(ek, kk)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (kk => {
          kk.persisted && this.deliveryQueue.resume()
        })))
      }
      send(kk) {
        var ek = this;
        return HX((function*() {
          const Ck = ek.promiseBuffer;
          if (Ck !== ek.defaultPromiseBuffer || Ck.add !== ek.defaultBufferAdd) {
            ek.pendingCustomSends++;
            try {
              yield Ck.add((() => ek.deliver(kk)))
            } catch (Xk) {
              ek.logError("Permanent delivery failure", {
                error: Xk,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              ek.pendingCustomSends--
            }
          } else yield ek.deliver(kk)
        }))()
      }
      runBufferedTask(kk, ek) {
        return HX((function*() {
          let Ck;
          try {
            return yield kk.deliver(HX((function*() {
              return Ck = yield ek(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Ck
          } finally {
            kk.release()
          }
        }))()
      }
      deliver(kk) {
        var ek = this;
        return HX((function*() {
          const Ck = ek.deliveryQueue.reserve();
          if (Ck) try {
            const Xk = yield ek.prepareRequest(kk), Sk = yield Ck.deliver(((kk, Ck) => ek.performAttempt(Xk, kk, Ck)));
            "terminal" === Sk.kind && ek.logError("retries-exhausted" === Sk.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Ye(Ye({}, Sk.failure), {}, {
              reason: Sk.reason,
              attempts: Sk.attempts,
              elapsedTimeMs: Sk.elapsedTimeMs
            }))
          } catch (Xk) {
            ek.logError("Permanent delivery failure", {
              error: Xk,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Ck.release()
          } else ek.logError("Permanent delivery failure", {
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
        var ek = this;
        return HX((function*() {
          var Ck, Xk;
          const Sk = Co(kk),
            Tk = null === (Ck = Sk.meta.session) || void 0 === Ck ? void 0 : Ck.id,
            wk = JSON.stringify(Sk),
            ik = null !== (Xk = ek.options.requestOptions) && void 0 !== Xk ? Xk : {},
            {
              headers: Gk = {}
            } = ik,
            Vk = uo(ik, Qo),
            {
              keepalive: Yk,
              signal: dk
            } = Vk,
            uk = uo(Vk, Jo),
            Kk = {};
          for (const [kk, ek] of Object.entries(Gk)) Kk[kk] = "function" === typeof ek ? yield ek(): ek;
          let Qk = wk,
            Jk = function(kk) {
              return "undefined" === typeof TextEncoder ? kk.length : (new TextEncoder).encode(kk).byteLength
            }(wk);
          const Pk = {};
          return ek.compressionEnabled && (Qk = yield ek.compress(wk), Jk = Qk.size, Pk["Content-Encoding"] = "gzip"), {
            bodySize: Jk,
            sessionId: Tk,
            requestInit: Ye({
              method: "POST",
              headers: Ye(Ye(Ye(Ye(Ye({
                "Content-Type": "application/json"
              }, Pk), Kk), ek.options.apiKey ? {
                "x-api-key": ek.options.apiKey
              } : {}), Tk ? {
                "x-faro-session-id": Tk
              } : {}), {}, {
                "Idempotency-Key": xe(20)
              }),
              body: Qk
            }, uk)
          }
        }))()
      }
      performAttempt(kk, ek, Ck) {
        var Xk = this;
        return HX((function*() {
          var Sk;
          const Tk = null === (Sk = Xk.options.requestOptions) || void 0 === Sk ? void 0 : Sk.signal;
          if (null === Tk || void 0 === Tk ? void 0 : Tk.aborted) return {
            kind: "terminal",
            failure: {
              error: Tk.reason
            },
            attemptsMade: 0
          };
          let wk = 0;
          try {
            var ik;
            const Sk = yield Xk.fetchWithKeepaliveFallback(kk.requestInit, kk.bodySize, !!Ck || (null === (ik = Xk.options.requestOptions) || void 0 === ik ? void 0 : ik.keepalive), ek, (() => wk++));
            if (Xk.handleResponse(Sk, kk.sessionId), Sk.status >= 200 && Sk.status < 300) return {
              kind: "success",
              attemptsMade: wk
            };
            const Tk = {
              status: Sk.status
            };
            return !Po.has(Sk.status) || Ck ? {
              kind: "terminal",
              failure: Tk,
              attemptsMade: wk
            } : {
              kind: "retry",
              failure: Tk,
              attemptsMade: wk,
              retryAfterMs: xo.has(Sk.status) ? Xk.getRetryAfterDelayMs(Sk) : void 0
            }
          } catch (Gk) {
            const kk = {
              error: Gk
            };
            return (null === Tk || void 0 === Tk ? void 0 : Tk.aborted) || !Xk.isFetchNetworkError(Gk) || Ck ? {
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
      fetchWithKeepaliveFallback(kk, ek, Ck, Xk, Sk) {
        var Tk = this;
        return HX((function*() {
          const wk = Tk.getNow(),
            ik = Tk.reserveKeepalive(ek, Ck);
          try {
            return yield Tk.fetchWithTimeout(Ye(Ye({}, kk), {}, {
              keepalive: ik.keepalive
            }), Tk.requestTimeoutMs, Sk)
          } catch (Vk) {
            var Gk;
            if (ik.keepalive && Xk > 1 && Tk.isFetchNetworkError(Vk) && !(Vk instanceof yo) && !(null === (Gk = Tk.options.requestOptions) || void 0 === Gk || null === (Gk = Gk.signal) || void 0 === Gk ? void 0 : Gk.aborted)) {
              Tk.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const ek = Tk.requestTimeoutMs - (Tk.getNow() - wk);
              return Tk.fetchWithTimeout(Ye(Ye({}, kk), {}, {
                keepalive: !1
              }), ek, Sk)
            }
            throw Vk
          } finally {
            ik.release()
          }
        }))()
      }
      fetchWithTimeout(kk, ek, Ck) {
        var Xk = this;
        return HX((function*() {
          var Sk;
          const Tk = null === (Sk = Xk.options.requestOptions) || void 0 === Sk ? void 0 : Sk.signal;
          if (Xk.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Ck(), fetch(Xk.options.url, Ye(Ye({}, kk), {}, {
            signal: Tk
          }));
          if (ek <= 0) throw new yo("Request timed out");
          const wk = new AbortController,
            ik = () => wk.abort(null === Tk || void 0 === Tk ? void 0 : Tk.reason);
          null === Tk || void 0 === Tk || Tk.addEventListener("abort", ik, {
            once: !0
          });
          let Gk = !1;
          const Vk = setTimeout((() => {
            Gk = !0, wk.abort()
          }), ek);
          try {
            return Ck(), yield fetch(Xk.options.url, Ye(Ye({}, kk), {}, {
              signal: wk.signal
            }))
          } catch (Yk) {
            if (Gk && !(null === Tk || void 0 === Tk ? void 0 : Tk.aborted)) throw new yo("Request timed out");
            throw Yk
          } finally {
            clearTimeout(Vk), null === Tk || void 0 === Tk || Tk.removeEventListener("abort", ik)
          }
        }))()
      }
      getRetryAfterDelayMs(kk) {
        const ek = kk.headers.get("Retry-After");
        if (!ek) return;
        if (/^\d+$/.test(ek)) {
          const kk = 1e3 * Number(ek);
          return Number.isFinite(kk) ? kk : Number.POSITIVE_INFINITY
        }
        const Ck = this.getNow(),
          Xk = function(kk, ek) {
            const Ck = So.exec(kk);
            if (Ck) {
              const [, kk, ek, Xk, Sk, Tk, wk, ik] = Ck;
              return Vo({
                weekday: wo.indexOf(kk),
                day: Number(ek),
                month: Go.indexOf(Xk),
                year: Number(Sk),
                hour: Number(Tk),
                minute: Number(wk),
                second: Number(ik)
              })
            }
            const Xk = oo.exec(kk);
            if (Xk) {
              const [, kk, Ck, wk, ik, Gk, Vk, Yk] = Xk, dk = new Date(ek);
              if (Number.isNaN(dk.getTime())) return;
              const uk = dk.getUTCFullYear();
              let Kk = 100 * Math.floor(uk / 100) + Number(ik);
              Kk < uk && (Kk += 100);
              const Qk = Go.indexOf(wk),
                Jk = {
                  month: Qk,
                  day: Number(Ck),
                  hour: Number(Gk),
                  minute: Number(Vk),
                  second: Number(Yk),
                  millisecond: 0
                },
                Pk = {
                  month: dk.getUTCMonth(),
                  day: dk.getUTCDate(),
                  hour: dk.getUTCHours(),
                  minute: dk.getUTCMinutes(),
                  second: dk.getUTCSeconds(),
                  millisecond: dk.getUTCMilliseconds()
                };
              return (Kk > uk + 50 || Kk === uk + 50 && (Tk = Pk, ((Sk = Jk).month - Tk.month || Sk.day - Tk.day || Sk.hour - Tk.hour || Sk.minute - Tk.minute || Sk.second - Tk.second || Sk.millisecond - Tk.millisecond) > 0)) && (Kk -= 100), Vo({
                weekday: io.indexOf(kk),
                day: Number(Ck),
                month: Qk,
                year: Kk,
                hour: Number(Gk),
                minute: Number(Vk),
                second: Number(Yk)
              })
            }
            var Sk, Tk;
            const wk = To.exec(kk);
            if (!wk) return;
            const [, ik, Gk, Vk, Yk, dk, uk, Kk, Qk] = wk;
            return Vo({
              weekday: wo.indexOf(ik),
              day: Number(null !== Vk && void 0 !== Vk ? Vk : Yk),
              month: Go.indexOf(Gk),
              year: Number(Qk),
              hour: Number(dk),
              minute: Number(uk),
              second: Number(Kk)
            })
          }(ek, Ck);
        return null == Xk ? void 0 : Math.max(0, Xk - Ck)
      }
      reserveKeepalive(kk, ek) {
        if (!1 === ek || kk > 6e4 || co + kk > 6e4 || Ao >= 9) return {
          keepalive: !1,
          release: We
        };
        co += kk, Ao++;
        let Ck = !1;
        return {
          keepalive: !0,
          release: () => {
            Ck || (Ck = !0, co -= kk, Ao--)
          }
        }
      }
      handleResponse(kk, ek) {
        202 === kk.status && "invalid" === kk.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), ek), kk.text().catch(We)
      }
      isFetchNetworkError(kk) {
        return kk instanceof TypeError || kk instanceof yo || kk instanceof DOMException && "AbortError" === kk.name
      }
      compress(kk) {
        return HX((function*() {
          const ek = [],
            Ck = new ReadableStream({
              start(ek) {
                ek.enqueue((new TextEncoder).encode(kk)), ek.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: kk,
              value: Xk
            } = yield Ck.read();
            if (kk) return new Blob(ek);
            ek.push(Xk)
          }
        }))()
      }
      extendFaroSession(kk, ek, Ck) {
        var Xk, Sk;
        const Tk = kk.sessionTracking;
        if (!(null === Tk || void 0 === Tk ? void 0 : Tk.enabled)) return void ek("Session expired.");
        const {
          fetchUserSession: wk,
          storeUserSession: ik
        } = te(Tk), Gk = null === (Xk = this.metas.value.session) || void 0 === Xk ? void 0 : Xk.id, Vk = null === (Sk = wk()) || void 0 === Sk ? void 0 : Sk.sessionId;
        Ck && Ck === Gk && Ck === Vk ? (qe({
          fetchUserSession: wk,
          storeUserSession: ik
        })({
          forceSessionExtend: !0
        }), ek("Session expired; created new session.")) : ek("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Ro = () => {
      const kk = window.k6;
      return {
        k6: Ye({
          isK6Browser: !0
        }, (null === kk || void 0 === kk ? void 0 : kk.testRunId) && {
          testRunId: null === kk || void 0 === kk ? void 0 : kk.testRunId
        })
      }
    };
    let po, no;

    function fo() {
      let {
        generatePageId: kk,
        initialPageMeta: ek
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Ck = location.href;
        return ak(kk) && po !== Ck && (po = Ck, no = kk(location)), {
          page: Ye(Ye({
            url: Ck
          }, no ? {
            id: no
          } : {}), ek)
        }
      }
    }

    function Zo() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kC,
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ck = ve;
      return ek > 0 && (Ck.error = ek >= 1 ? function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        kk.error(`${Ck.prefix}\n`, ...Xk)
      } : We, Ck.warn = ek >= 2 ? function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        kk.warn(`${Ck.prefix}\n`, ...Xk)
      } : We, Ck.info = ek >= 3 ? function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        kk.info(`${Ck.prefix}\n`, ...Xk)
      } : We, Ck.debug = ek >= 4 ? function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        kk.debug(`${Ck.prefix}\n`, ...Xk)
      } : We), Ck
    }
    const ao = "faro",
      qo = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      bo = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function ro(kk) {
      var ek, Ck, Sk, Tk, wk, ik;
      const Gk = [],
        Yk = Zo(kk.unpatchedConsole, kk.internalLoggerLevel);
      kk.transports ? ((kk.url || kk.apiKey) && Yk.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Gk.push(...kk.transports)) : kk.url ? Gk.push(new Uo({
        url: kk.url,
        apiKey: kk.apiKey,
        requestCompression: kk.requestCompression
      })) : Yk.error('either "url" or "transports" must be defined');
      const {
        dedupe: dk = !0,
        eventDomain: uk = Xk,
        globalObjectKey: Kk = ao,
        instrumentations: Qk = IS(),
        internalLoggerLevel: Jk = me,
        isolate: Pk = !1,
        logArgsSerializer: xk = bC,
        metas: ck = jo(kk),
        paused: Ak = !1,
        preventGlobalExposure: yk = !1,
        unpatchedConsole: Uk = kC,
        url: Rk,
        experimental: lk
      } = kk, pk = uo(kk, bo), nk = null !== (ek = null === lk || void 0 === lk ? void 0 : lk.trackNavigation) && void 0 !== ek && ek, fk = {
        dataAttributeName: BX(null !== (Ck = null === (Sk = kk.userActionsInstrumentation) || void 0 === Sk ? void 0 : Sk.dataAttributeName) && void 0 !== Ck ? Ck : OX),
        excludeItem: null === (Tk = kk.userActionsInstrumentation) || void 0 === Tk ? void 0 : Tk.excludeItem,
        initialActivityTimeout: FX(null === (wk = kk.userActionsInstrumentation) || void 0 === wk ? void 0 : wk.initialActivityTimeout, 100, (kk => Yk.warn(kk)))
      };
      return Ye(Ye({}, pk), {}, {
        batching: Ye(Ye({}, qo), kk.batching),
        dedupe: dk,
        globalObjectKey: Kk,
        instrumentations: Mo(Qk, kk),
        internalLoggerLevel: Jk,
        isolate: Pk,
        logArgsSerializer: xk,
        metas: ck,
        parseStacktrace: JC,
        paused: Ak,
        preventGlobalExposure: yk,
        transports: Gk,
        unpatchedConsole: Uk,
        eventDomain: uk,
        ignoreUrls: [...null !== (ik = kk.ignoreUrls) && void 0 !== ik ? ik : [], ...Rk ? [Rk] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Ye(Ye(Ye({}, Vk), kk.sessionTracking), Lo({
          trackGeolocation: kk.trackGeolocation,
          sessionTracking: kk.sessionTracking
        })),
        userActionsInstrumentation: fk,
        experimental: {
          trackNavigation: nk
        }
      })
    }

    function Mo(kk, ek) {
      let {
        experimental: Ck
      } = ek;
      var Xk;
      const Sk = null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.trackNavigation) && void 0 !== Xk && Xk;
      return kk.filter((kk => !("@grafana/faro-web-sdk:instrumentation-navigation" === kk.name && !Sk)))
    }

    function jo(kk) {
      var ek, Ck, Xk;
      const {
        page: Sk,
        generatePageId: Tk
      } = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.pageTracking) && void 0 !== ek ? ek : {}, wk = [mS, OS, fo({
        generatePageId: Tk,
        initialPageMeta: Sk
      }), ...null !== (Ck = kk.metas) && void 0 !== Ck ? Ck : [], NS];
      return Zk(null === (Xk = window) || void 0 === Xk ? void 0 : Xk.k6) ? [...wk, Ro] : wk
    }

    function Lo(kk) {
      let {
        trackGeolocation: ek,
        sessionTracking: Ck
      } = kk;
      var Xk;
      const Sk = {};
      return nk(ek) && (Sk.geoLocationTrackingEnabled = ek), mk(Sk) ? {} : {
        session: Ye(Ye({}, null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.session) && void 0 !== Xk ? Xk : {}), {}, {
          overrides: Sk
        })
      }
    }
    const zo = new WeakSet;

    function ho(kk) {
      return zo.add(kk), kk
    }

    function Do(kk, ek) {
      if (kk.capture) return ho(kk.capture(ek));
      const Ck = ho(kk.value);
      return null === ek || void 0 === ek || ek(), Ck
    }

    function Eo(kk) {
      const ek = `__faroBundleId_${kk}`,
        Ck = null === Yk || void 0 === Yk ? void 0 : Yk[ek];
      if ("string" === typeof Ck && "" !== Ck) return Ck;
      const Xk = "undefined" !== typeof window ? window[ek] : void 0;
      return "string" === typeof Xk && "" !== Xk ? Xk : void 0
    }

    function so(kk) {
      var ek, Ck;
      const Xk = kk.config.app.name,
        Sk = Xk ? function(kk) {
          return null === Yk || void 0 === Yk ? void 0 : Yk[`__faroGitHash_${kk}`]
        }(Xk) : void 0,
        Tk = {
          sdk: {
            version: XC,
            name: "faro"
          },
          app: Fe({
            bundleId: Xk && Eo(Xk)
          }, void 0 !== Sk ? {
            gitHash: Sk
          } : {})
        },
        wk = null === (ek = kk.config.sessionTracking) || void 0 === ek ? void 0 : ek.session;
      wk && kk.api.setSession(wk), kk.config.app && (Tk.app = Fe(Fe({}, kk.config.app), Tk.app)), kk.config.user && (Tk.user = kk.config.user), kk.config.view && (Tk.view = kk.config.view), kk.metas.add(Tk, ...null !== (Ck = kk.config.metas) && void 0 !== Ck ? Ck : [])
    }
    var Io = class {
      constructor(kk, ek) {
        var Ck, Xk;
        this.signalBuffer = [], this.itemLimit = null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.itemLimit) && void 0 !== Ck ? Ck : 50, this.sendTimeout = null !== (Xk = null === ek || void 0 === ek ? void 0 : ek.sendTimeout) && void 0 !== Xk ? Xk : 250, this.paused = (null === ek || void 0 === ek ? void 0 : ek.paused) || !1, this.sendFn = kk, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const ek = new Map;
        return kk.forEach((kk => {
          const Ck = JSON.stringify(kk.meta);
          let Xk = ek.get(Ck);
          Xk = void 0 === Xk ? [kk] : [...Xk, kk], ek.set(Ck, Xk)
        })), Array.from(ek.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const kk = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(kk).forEach(this.sendFn)
        } catch (ek) {
          throw this.signalBuffer = [...kk, ...this.signalBuffer], this.trimBufferToLimit(), ek
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function to(kk, ek, Ck, Xk) {
      var Sk;
      ek.debug("Initializing transports");
      const Tk = [];
      let wk = [];
      const ik = kk => {
        let ek = kk;
        for (const Xk of wk) {
          const kk = ek.map(Xk).filter(Boolean);
          if (0 === kk.length) return [];
          ek = Wo(kk, Ck)
        }
        return ek
      };
      let Gk;
      (null === (Sk = Ck.batching) || void 0 === Sk ? void 0 : Sk.enabled) && (Gk = new Io((kk => {
        const Ck = ik(kk);
        if (0 !== Ck.length)
          for (const Xk of Tk) ek.debug(`Transporting item using ${Xk.name}\n`, Ck), Xk.isBatched() && Xk.send(Ck)
      }), {
        sendTimeout: Ck.batching.sendTimeout,
        itemLimit: Ck.batching.itemLimit,
        paused: Ck.paused
      }));
      return {
        add: function() {
          ek.debug("Adding transports");
          for (var Sk = arguments.length, wk = new Array(Sk), ik = 0; ik < Sk; ik++) wk[ik] = arguments[ik];
          wk.forEach((Sk => {
            ek.debug(`Adding "${Sk.name}" transport`), Tk.some((kk => kk === Sk)) ? ek.warn(`Transport ${Sk.name} is already added`) : (Sk.unpatchedConsole = kk, Sk.internalLogger = ek, Sk.config = Ck, Sk.metas = Xk, Tk.push(Sk))
          }))
        },
        addBeforeSendHooks: function() {
          ek.debug("Adding beforeSendHooks\n", wk);
          for (var kk = arguments.length, Ck = new Array(kk), Xk = 0; Xk < kk; Xk++) Ck[Xk] = arguments[Xk];
          Ck.forEach((kk => {
            kk && wk.push(kk)
          }))
        },
        getBeforeSendHooks: () => [...wk],
        execute: kk => {
          var Sk;
          if (!Ck.paused && se(Xk).shouldCapture()) {
            if (dk = kk.meta, !zo.has(dk)) {
              var wk, Vk, Yk;
              const ek = null === (wk = Xk.value.session) || void 0 === wk ? void 0 : wk.id,
                Sk = Do(Xk);
              if (Ck.paused) return;
              const Tk = Fe({}, kk.meta);
              (null === (Vk = Tk.session) || void 0 === Vk ? void 0 : Vk.id) === ek && (null === (Yk = Sk.session) || void 0 === Yk ? void 0 : Yk.id) !== ek && (void 0 === Sk.session ? delete Tk.session : Tk.session = Sk.session), kk = Fe(Fe({}, kk), {}, {
                meta: ho(Tk)
              })
            }
            var dk;
            (null === (Sk = Ck.batching) || void 0 === Sk ? void 0 : Sk.enabled) && (null === Gk || void 0 === Gk || Gk.addItem(kk)), (kk => {
              var Xk;
              if ((null === (Xk = Ck.batching) || void 0 === Xk ? void 0 : Xk.enabled) && Tk.every((kk => kk.isBatched()))) return;
              const [Sk] = ik([kk]);
              if (void 0 !== Sk)
                for (const ik of Tk) {
                  var wk;
                  ek.debug(`Transporting item using ${ik.name}\n`, Sk), ik.isBatched() ? (null === (wk = Ck.batching) || void 0 === wk ? void 0 : wk.enabled) || ik.send([Sk]) : ik.send(Sk)
                }
            })(kk)
          }
        },
        isPaused: () => Ck.paused,
        pause: () => {
          ek.debug("Pausing transports"), null === Gk || void 0 === Gk || Gk.pause(), Ck.paused = !0
        },
        remove: function() {
          ek.debug("Removing transports");
          for (var kk = arguments.length, Ck = new Array(kk), Xk = 0; Xk < kk; Xk++) Ck[Xk] = arguments[Xk];
          Ck.forEach((kk => {
            ek.debug(`Removing "${kk.name}" transport`);
            const Ck = Tk.indexOf(kk); - 1 !== Ck ? Tk.splice(Ck, 1) : ek.warn(`Transport "${kk.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var kk = arguments.length, Ck = new Array(kk), Xk = 0; Xk < kk; Xk++) Ck[Xk] = arguments[Xk];
          ek.debug("Removing beforeSendHooks"), wk = wk.filter((kk => !Ck.includes(kk)))
        },
        get transports() {
          return [...Tk]
        },
        unpause: () => {
          ek.debug("Unpausing transports"), null === Gk || void 0 === Gk || Gk.start(), Ck.paused = !1
        }
      }
    }

    function Wo(kk, ek) {
      if (ek.preserveOriginalError)
        for (const Ck of kk) "exception" === Ck.type && delete Ck.payload.originalError;
      return kk
    }
    let Ho = kC;

    function vo(kk) {
      var ek;
      return Ho = null !== (ek = kk.unpatchedConsole) && void 0 !== ek ? ek : Ho, Ho
    }
    let mo, Oo = ve;

    function go(kk, ek) {
      return Oo = Zo(kk, ek.internalLoggerLevel), Oo
    }

    function No(kk) {
      let {
        internalLogger: ek,
        config: Ck,
        metas: Xk,
        transports: Sk,
        tracesApi: Tk,
        userActionsApi: wk
      } = kk;
      var ik;
      ek.debug("Initializing exceptions API");
      let Gk = null;
      mo = null !== (ik = Ck.parseStacktrace) && void 0 !== ik ? ik : mo;
      const Vk = kk => {
          ek.debug("Changing stacktrace parser"), mo = null !== kk && void 0 !== kk ? kk : mo
        },
        {
          ignoreErrors: Yk = [],
          preserveOriginalError: dk
        } = Ck;
      return Vk(Ck.parseStacktrace), {
        changeStacktraceParser: Vk,
        getStacktraceParser: () => mo,
        pushError: function(kk) {
          let {
            skipDedupe: ik,
            stackFrames: Vk,
            type: uk,
            context: Kk,
            spanContext: Qk,
            timestampOverwriteMs: Jk,
            originalError: Pk,
            fingerprint: xk,
            fatal: ck
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(kk, ek) {
              const {
                message: Ck,
                name: Xk,
                stack: Sk
              } = ek;
              return Tk = kk, wk = Ck + " " + Xk + " " + Sk, Tk.some((kk => Rk(kk) ? wk.includes(kk) : !!wk.match(kk)));
              var Tk, wk
            }(Yk, null !== Pk && void 0 !== Pk ? Pk : kk)) try {
            var Ak, yk;
            if (!se(Xk).shouldCapture()) return;
            const Yk = ze(Fe(Fe({}, function(kk) {
                let ek = kk.cause;
                hk(ek) ? ek = kk.cause.toString() : null !== ek && (Zk(kk.cause) || qk(kk.cause)) ? ek = Le(kk.cause) : null != ek && (ek = kk.cause.toString());
                return null == ek ? {} : {
                  cause: ek
                }
              }(null !== Pk && void 0 !== Pk ? Pk : kk)), null !== Kk && void 0 !== Kk ? Kk : {})),
              Rk = Fe(Fe(Fe(Fe({
                type: uk || kk.name || "Error",
                value: kk.message,
                timestamp: Jk ? Je(Jk) : Qe(),
                trace: Qk ? {
                  trace_id: Qk.traceId,
                  span_id: Qk.spanId
                } : Tk.getTraceContext()
              }, mk(Yk) ? {} : {
                context: Yk
              }), dk ? {
                originalError: Pk
              } : {}), xk ? {
                fingerprint: xk
              } : {}), void 0 !== ck ? {
                fatal: ck
              } : {});
            Vk = null !== (Ak = Vk) && void 0 !== Ak ? Ak : kk.stack ? null === mo || void 0 === mo ? void 0 : mo(kk).frames : void 0, (null === Vk || void 0 === Vk ? void 0 : Vk.length) && (Rk.stacktrace = {
              frames: Vk
            });
            const lk = {
              type: Rk.type,
              value: Rk.value,
              stacktrace: Rk.stacktrace,
              context: Rk.context,
              fingerprint: Rk.fingerprint,
              fatal: null !== (yk = Rk.fatal) && void 0 !== yk && yk
            };
            if (!ik && Ck.dedupe && !Uk(Gk) && ce(lk, Gk)) return void ek.debug("Skipping error push because it is the same as the last one\n", Rk);
            const pk = Gk,
              nk = Do(Xk);
            if (Gk !== pk && !ik && Ck.dedupe && ce(lk, Gk)) return;
            Gk = lk;
            const fk = {
              meta: nk,
              payload: Rk,
              type: "exception"
            };
            ek.debug("Pushing exception\n", fk), RS(wk.getActiveUserAction(), fk) || Sk.execute(fk)
          } catch (lk) {
            ek.error("Error pushing event", lk)
          }
        }
      }
    }

    function Bo(kk, ek, Ck, Xk, Sk) {
      ek.debug("Initializing API");
      let Tk = null;
      const wk = function(kk) {
          let {
            transports: ek,
            internalLogger: Ck,
            config: Xk,
            pushEvent: Sk
          } = kk;
          var Tk;
          const wk = null === (Tk = Xk.userActionsInstrumentation) || void 0 === Tk ? void 0 : Tk.excludeItem;
          let ik;
          const Gk = () => ik;
          return {
            startUserAction: (kk, Xk, Tk) => {
              if (void 0 === Gk()) {
                const Ck = new yS({
                  name: kk,
                  transports: ek,
                  attributes: Xk,
                  trigger: (null === Tk || void 0 === Tk ? void 0 : Tk.triggerName) || "faroApiCall",
                  importance: (null === Tk || void 0 === Tk ? void 0 : Tk.importance) || cS.Normal,
                  trackUserActionsExcludeItem: wk,
                  pushEvent: Sk
                });
                return Ck.filter((kk => [3, 2].includes(kk))).first().subscribe((() => {
                  ik = void 0
                })), US.notify({
                  type: xS,
                  userAction: Ck,
                  initialActivityTimeout: null === Tk || void 0 === Tk ? void 0 : Tk.initialActivityTimeout
                }), ik = Ck, ik
              }
              Ck.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Gk
          }
        }({
          transports: Sk,
          config: Ck,
          internalLogger: ek,
          pushEvent: (kk, Ck, Xk, Sk) => {
            Tk ? Tk(kk, Ck, Xk, Sk) : ek.warn("pushEventImpl is not initialized. Event dropped:", {
              name: kk,
              attributes: Ck,
              domain: Xk,
              options: Sk
            })
          }
        }),
        ik = function(kk, ek, Ck, Xk, Sk) {
          let Tk;
          return ek.debug("Initializing traces API"), {
            getOTEL: () => Tk,
            getTraceContext: () => {
              const kk = null === Tk || void 0 === Tk ? void 0 : Tk.trace.getSpanContext(Tk.context.active());
              return kk ? {
                trace_id: kk.traceId,
                span_id: kk.spanId
              } : void 0
            },
            initOTEL: (kk, Ck) => {
              ek.debug("Initializing OpenTelemetry"), Tk = {
                trace: kk,
                context: Ck
              }
            },
            isOTELInitialized: () => !!Tk,
            pushTraces: kk => {
              try {
                if (!se(Xk).shouldCapture()) return;
                const Ck = {
                  type: "trace",
                  payload: kk,
                  meta: Do(Xk)
                };
                ek.debug("Pushing trace\n", Ck), Sk.execute(Ck)
              } catch (Ck) {
                ek.error("Error pushing trace\n", Ck)
              }
            }
          }
        }(0, ek, 0, Xk, Sk),
        Gk = {
          unpatchedConsole: kk,
          internalLogger: ek,
          userActionsApi: wk,
          config: Ck,
          metas: Xk,
          transports: Sk,
          tracesApi: ik
        },
        Vk = function(kk) {
          let {
            internalLogger: ek,
            config: Ck,
            metas: Xk,
            transports: Sk,
            tracesApi: Tk,
            userActionsApi: wk
          } = kk, ik = null;
          return {
            pushEvent: function(kk, Gk, Vk) {
              let {
                skipDedupe: Yk,
                spanContext: dk,
                timestampOverwriteMs: uk,
                customPayloadTransformer: Kk = kk => kk
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!se(Xk).shouldCapture()) return;
                const Qk = ze(Gk),
                  Jk = Kk({
                    name: kk,
                    domain: null !== Vk && void 0 !== Vk ? Vk : Ck.eventDomain,
                    attributes: mk(Qk) ? void 0 : Qk,
                    timestamp: uk ? Je(uk) : Qe(),
                    trace: dk ? {
                      trace_id: dk.traceId,
                      span_id: dk.spanId
                    } : Tk.getTraceContext()
                  }),
                  Pk = {
                    name: Jk.name,
                    attributes: Jk.attributes,
                    domain: Jk.domain
                  };
                if (!Yk && Ck.dedupe && !Uk(ik) && ce(Pk, ik)) return void ek.debug("Skipping event push because it is the same as the last one\n", Jk);
                const xk = ik,
                  ck = Do(Xk);
                if (ik !== xk && !Yk && Ck.dedupe && ce(Pk, ik)) return;
                ik = Pk;
                const Ak = {
                  meta: ck,
                  payload: Jk,
                  type: "event"
                };
                ek.debug("Pushing event\n", Ak), RS(wk.getActiveUserAction(), Ak) || Sk.execute(Ak)
              } catch (Qk) {
                ek.error("Error pushing event", Qk)
              }
            }
          }
        }(Gk);
      return Tk = Vk.pushEvent, Fe(Fe(Fe(Fe(Fe(Fe(Fe({}, ik), No(Gk)), function(kk) {
        let ek, Ck, Xk, Sk, {
          internalLogger: Tk,
          metas: wk
        } = kk;
        Tk.debug("Initializing meta API");
        const ik = kk => {
            Ck && wk.remove(Ck), Ck = {
              user: kk
            }, wk.add(Ck)
          },
          Gk = (kk, Ck) => {
            var Xk;
            const Sk = null === Ck || void 0 === Ck ? void 0 : Ck.overrides,
              Tk = Sk ? {
                overrides: Fe(Fe({}, null === ek || void 0 === ek || null === (Xk = ek.session) || void 0 === Xk ? void 0 : Xk.overrides), Sk)
              } : {};
            ek && wk.remove(ek), ek = {
              session: Fe(Fe({}, mk(kk) ? void 0 : kk), Tk)
            }, wk.add(ek)
          },
          Vk = (kk, ek) => {
            se(wk).notifySessionUpdate({
              type: "replace",
              session: kk,
              overrides: null === ek || void 0 === ek ? void 0 : ek.overrides
            }), Gk(kk, ek)
          },
          Yk = () => wk.value.session,
          dk = () => wk.value.page;
        return {
          setUser: ik,
          resetUser: ik,
          setSession: Vk,
          resetSession: Vk,
          getSession: Yk,
          setView: (kk, ek) => {
            var Ck;
            if ((null === ek || void 0 === ek ? void 0 : ek.overrides) && (se(wk).notifySessionUpdate({
                type: "overrides",
                overrides: ek.overrides
              }), Gk(Yk(), {
                overrides: ek.overrides
              })), (null === Xk || void 0 === Xk || null === (Ck = Xk.view) || void 0 === Ck ? void 0 : Ck.name) === (null === kk || void 0 === kk ? void 0 : kk.name)) return;
            const Sk = Xk;
            Xk = {
              view: kk
            }, wk.add(Xk), Sk && wk.remove(Sk)
          },
          getView: () => wk.value.view,
          setPage: kk => {
            var ek;
            const Ck = Rk(kk) ? Fe(Fe({}, null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.page) && void 0 !== ek ? ek : dk()), {}, {
              id: kk
            }) : kk;
            Sk && wk.remove(Sk), Sk = {
              page: Ck
            }, wk.add(Sk)
          },
          getPage: dk
        }
      }(Gk)), function(kk) {
        let {
          internalLogger: ek,
          config: Ck,
          metas: Xk,
          transports: Sk,
          tracesApi: Tk,
          userActionsApi: wk
        } = kk;
        var ik;
        ek.debug("Initializing logs API");
        let Gk = null;
        const Vk = null !== (ik = Ck.logArgsSerializer) && void 0 !== ik ? ik : bC;
        return {
          pushLog: function(kk) {
            let {
              context: ik,
              level: Yk,
              skipDedupe: dk,
              spanContext: uk,
              timestampOverwriteMs: Kk
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!se(Xk).shouldCapture()) return;
              const Qk = ze(ik),
                Jk = {
                  message: Vk(kk),
                  level: null !== Yk && void 0 !== Yk ? Yk : "log",
                  context: mk(Qk) ? void 0 : Qk,
                  timestamp: Kk ? Je(Kk) : Qe(),
                  trace: uk ? {
                    trace_id: uk.traceId,
                    span_id: uk.spanId
                  } : Tk.getTraceContext()
                },
                Pk = {
                  message: Jk.message,
                  level: Jk.level,
                  context: Jk.context
                };
              if (!dk && Ck.dedupe && !Uk(Gk) && ce(Pk, Gk)) return void ek.debug("Skipping log push because it is the same as the last one\n", Jk);
              const xk = Gk,
                ck = Do(Xk);
              if (Gk !== xk && !dk && Ck.dedupe && ce(Pk, Gk)) return;
              Gk = Pk;
              const Ak = {
                type: "log",
                payload: Jk,
                meta: ck
              };
              ek.debug("Pushing log\n", Ak), RS(wk.getActiveUserAction(), Ak) || Sk.execute(Ak)
            } catch (Qk) {
              ek.error("Error pushing log\n", Qk)
            }
          }
        }
      }(Gk)), function(kk) {
        let {
          internalLogger: ek,
          config: Ck,
          metas: Xk,
          transports: Sk,
          tracesApi: Tk,
          userActionsApi: wk
        } = kk;
        ek.debug("Initializing measurements API");
        let ik = null;
        return {
          pushMeasurement: function(kk) {
            let {
              skipDedupe: Gk,
              context: Vk,
              spanContext: Yk,
              timestampOverwriteMs: dk
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!se(Xk).shouldCapture()) return;
              const uk = ze(Vk),
                Kk = Fe(Fe({}, kk), {}, {
                  trace: Yk ? {
                    trace_id: Yk.traceId,
                    span_id: Yk.spanId
                  } : Tk.getTraceContext(),
                  timestamp: dk ? Je(dk) : Qe(),
                  context: mk(uk) ? void 0 : uk
                }),
                Qk = {
                  type: Kk.type,
                  values: Kk.values,
                  context: Kk.context
                };
              if (!Gk && Ck.dedupe && !Uk(ik) && ce(Qk, ik)) return void ek.debug("Skipping measurement push because it is the same as the last one\n", Kk);
              const Jk = ik,
                Pk = Do(Xk);
              if (ik !== Jk && !Gk && Ck.dedupe && ce(Qk, ik)) return;
              ik = Qk;
              const xk = {
                type: "measurement",
                payload: Kk,
                meta: Pk
              };
              ek.debug("Pushing measurement\n", xk), RS(wk.getActiveUserAction(), xk) || Sk.execute(xk)
            } catch (uk) {
              ek.error("Error pushing measurement\n", uk)
            }
          }
        }
      }(Gk)), Vk), wk)
    }

    function Fo(kk) {
      const ek = vo(kk),
        Ck = go(ek, kk);
      if (Qk() && !kk.isolate) return void Ck.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Ck.debug("Initializing");
      const Xk = function(kk, ek) {
          let Ck, Xk = [],
            Sk = [],
            Tk = [],
            wk = 0,
            ik = 0;
          const Gk = () => Xk.reduce(((kk, ek) => Object.assign(kk, ak(ek) ? ek() : ek)), {}),
            Vk = () => {
              if (Sk.length) {
                const kk = Gk();
                Sk.forEach((ek => ek(kk)))
              }
            };
          return {
            add: function() {
              for (var kk = arguments.length, Ck = new Array(kk), Sk = 0; Sk < kk; Sk++) Ck[Sk] = arguments[Sk];
              ek.debug("Adding metas\n", Ck), Xk.push(...Ck), Vk()
            },
            remove: function() {
              for (var kk = arguments.length, Ck = new Array(kk), Sk = 0; Sk < kk; Sk++) Ck[Sk] = arguments[Sk];
              ek.debug("Removing metas\n", Ck), Xk = Xk.filter((kk => !Ck.includes(kk))), Vk()
            },
            addListener: kk => {
              ek.debug("Adding metas listener\n", kk), Sk.push(kk)
            },
            removeListener: kk => {
              ek.debug("Removing metas listener\n", kk), Sk = Sk.filter((ek => ek !== kk))
            },
            capture: kk => {
              var ek;
              const Xk = void 0 !== Ck,
                Sk = null !== (ek = Ck) && void 0 !== ek ? ek : Tk;
              Xk || (Ck = Sk, wk = 0, ik = Sk.length);
              try {
                for (; wk < ik;) {
                  const kk = Sk[wk++];
                  null === kk || void 0 === kk || kk()
                }
                const ek = ho(Gk());
                return null === kk || void 0 === kk || kk(), ek
              } finally {
                Xk || (Ck = void 0)
              }
            },
            addCaptureListener: kk => {
              Tk.push(kk)
            },
            removeCaptureListener: kk => {
              Tk = Tk.filter((ek => ek !== kk))
            },
            get value() {
              return Gk()
            }
          }
        }(0, Ck),
        Sk = to(ek, Ck, kk, Xk),
        Tk = Bo(ek, Ck, kk, Xk, Sk),
        wk = function(kk, ek, Ck, Xk, Sk, Tk) {
          ek.debug("Initializing instrumentations");
          const wk = [];
          return {
            add: function() {
              ek.debug("Adding instrumentations");
              for (var ik = arguments.length, Gk = new Array(ik), Vk = 0; Vk < ik; Vk++) Gk[Vk] = arguments[Vk];
              Gk.forEach((ik => {
                ek.debug(`Adding "${ik.name}" instrumentation`), wk.some((kk => kk.name === ik.name)) ? ek.warn(`Instrumentation ${ik.name} is already added`) : (ik.unpatchedConsole = kk, ik.internalLogger = ek, ik.config = Ck, ik.metas = Xk, ik.transports = Sk, ik.api = Tk, wk.push(ik), ik.initialize())
              }))
            },
            get instrumentations() {
              return [...wk]
            },
            remove: function() {
              ek.debug("Removing instrumentations");
              for (var kk = arguments.length, Ck = new Array(kk), Xk = 0; Xk < kk; Xk++) Ck[Xk] = arguments[Xk];
              Ck.forEach((kk => {
                var Ck, Xk;
                ek.debug(`Removing "${kk.name}" instrumentation`);
                const Sk = wk.reduce(((ek, Ck, Xk) => null === ek && Ck.name === kk.name ? Xk : null), null);
                null !== Sk ? (null === (Ck = (Xk = wk[Sk]).destroy) || void 0 === Ck || Ck.call(Xk), wk.splice(Sk, 1)) : ek.warn(`Instrumentation "${kk.name}" is not added`)
              }))
            }
          }
        }(ek, Ck, kk, Xk, Sk, Tk),
        ik = Pk(ek, Ck, kk, Xk, Sk, Tk, wk);
      return so(ik),
        function(kk) {
          kk.transports.add(...kk.config.transports), kk.transports.addBeforeSendHooks(kk.config.beforeSend)
        }(ik),
        function(kk) {
          kk.instrumentations.add(...kk.config.instrumentations)
        }(ik), ik
    }

    function kT(kk) {
      const ek = ro(kk);
      if (ek) return Fo(ek)
    }
  },
  11283: function(kk, ek, Ck) {
    var Xk;
    ! function(Sk, Tk) {
      var wk = "function",
        ik = "undefined",
        Gk = "object",
        Vk = "string",
        Yk = "major",
        dk = "model",
        uk = "name",
        Kk = "type",
        Qk = "vendor",
        Jk = "version",
        Pk = "architecture",
        xk = "console",
        ck = "mobile",
        Ak = "tablet",
        yk = "smarttv",
        Uk = "wearable",
        Rk = "embedded",
        lk = "Amazon",
        pk = "Apple",
        nk = "ASUS",
        fk = "BlackBerry",
        Zk = "Browser",
        ak = "Chrome",
        qk = "Firefox",
        bk = "Google",
        rk = "Honor",
        Mk = "Huawei",
        jk = "LG",
        Lk = "Microsoft",
        zk = "Motorola",
        hk = "Nvidia",
        Dk = "OnePlus",
        Ek = "Opera",
        sk = "OPPO",
        Ik = "Samsung",
        tk = "Sharp",
        Wk = "Sony",
        Hk = "Xiaomi",
        vk = "Zebra",
        mk = "Facebook",
        Ok = "Chromium OS",
        gk = "Mac OS",
        Nk = " Browser",
        Bk = function(kk) {
          for (var ek = {}, Ck = 0; Ck < kk.length; Ck++) ek[kk[Ck].toUpperCase()] = kk[Ck];
          return ek
        },
        Fk = function(kk, ek) {
          return typeof kk === Vk && -1 !== ke(ek).indexOf(ke(kk))
        },
        ke = function(kk) {
          return kk.toLowerCase()
        },
        ee = function(kk, ek) {
          if (typeof kk === Vk) return kk = kk.replace(/^\s\s*/, ""), typeof ek === ik ? kk : kk.substring(0, 500)
        },
        Ce = function(kk, ek) {
          for (var Ck, Xk, Sk, ik, Vk, Yk, dk = 0; dk < ek.length && !Vk;) {
            var uk = ek[dk],
              Kk = ek[dk + 1];
            for (Ck = Xk = 0; Ck < uk.length && !Vk && uk[Ck];)
              if (Vk = uk[Ck++].exec(kk))
                for (Sk = 0; Sk < Kk.length; Sk++) Yk = Vk[++Xk], typeof(ik = Kk[Sk]) === Gk && ik.length > 0 ? 2 === ik.length ? typeof ik[1] == wk ? this[ik[0]] = ik[1].call(this, Yk) : this[ik[0]] = ik[1] : 3 === ik.length ? typeof ik[1] !== wk || ik[1].exec && ik[1].test ? this[ik[0]] = Yk ? Yk.replace(ik[1], ik[2]) : Tk : this[ik[0]] = Yk ? ik[1].call(this, Yk, ik[2]) : Tk : 4 === ik.length && (this[ik[0]] = Yk ? ik[3].call(this, Yk.replace(ik[1], ik[2])) : Tk) : this[ik] = Yk || Tk;
            dk += 2
          }
        },
        Xe = function(kk, ek) {
          for (var Ck in ek)
            if (typeof ek[Ck] === Gk && ek[Ck].length > 0) {
              for (var Xk = 0; Xk < ek[Ck].length; Xk++)
                if (Fk(ek[Ck][Xk], kk)) return "?" === Ck ? Tk : Ck
            } else if (Fk(ek[Ck], kk)) return "?" === Ck ? Tk : Ck;
          return ek.hasOwnProperty("*") ? ek["*"] : kk
        },
        Se = {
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
        oe = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Jk, [uk, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Jk, [uk, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [uk, Jk],
            [/opios[\/ ]+([\w\.]+)/i],
            [Jk, [uk, Ek + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Jk, [uk, Ek + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Jk, [uk, Ek]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Jk, [uk, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Jk, [uk, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [uk, Jk],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Jk, [uk, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Jk, [uk, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Jk, [uk, "UC" + Zk]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Jk, [uk, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Jk, [uk, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Jk, [uk, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Jk, [uk, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Jk, [uk, "Smart Lenovo " + Zk]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [uk, /(.+)/, "$1 Secure " + Zk], Jk
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Jk, [uk, qk + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Jk, [uk, Ek + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Jk, [uk, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Jk, [uk, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Jk, [uk, Ek + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Jk, [uk, "MIUI" + Nk]],
            [/fxios\/([\w\.-]+)/i],
            [Jk, [uk, qk]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Jk, [uk, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [uk, /(.+)/, "$1Browser"], Jk
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [uk, /(.+)/, "$1" + Nk], Jk
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Jk, [uk, Ik + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Jk, [uk, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [uk, "Sogou Mobile"], Jk
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [uk, Jk],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [uk],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Jk, uk],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [uk, mk], Jk
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [uk, Jk],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Jk, [uk, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Jk, [uk, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Jk, [uk, ak + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [uk, ak + " WebView"], Jk
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Jk, [uk, "Android " + Zk]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [uk, Jk],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Jk, [uk, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Jk, uk],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [uk, [Jk, Xe, {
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
            [uk, Jk],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [uk, "Netscape"], Jk
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [uk, Jk],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Jk, [uk, qk + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [uk, [Jk, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [uk, [Jk, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Pk, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Pk, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Pk, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Pk, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Pk, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Pk, /ower/, "", ke]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Pk, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Pk, ke]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [dk, [Qk, Ik],
              [Kk, Ak]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [dk, [Qk, Ik],
              [Kk, ck]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [dk, [Qk, pk],
              [Kk, ck]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [dk, [Qk, pk],
              [Kk, Ak]
            ],
            [/(macintosh);/i],
            [dk, [Qk, pk]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [dk, [Qk, tk],
              [Kk, ck]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [dk, [Qk, rk],
              [Kk, Ak]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [dk, [Qk, rk],
              [Kk, ck]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [dk, [Qk, Mk],
              [Kk, Ak]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [dk, [Qk, Mk],
              [Kk, ck]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [dk, /_/g, " "],
              [Qk, Hk],
              [Kk, Ak]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [dk, /_/g, " "],
              [Qk, Hk],
              [Kk, ck]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [dk, [Qk, sk],
              [Kk, ck]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [dk, [Qk, Xe, {
                OnePlus: ["304", "403", "203"],
                "*": sk
              }],
              [Kk, Ak]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [dk, [Qk, "Vivo"],
              [Kk, ck]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [dk, [Qk, "Realme"],
              [Kk, ck]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [dk, [Qk, zk],
              [Kk, ck]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [dk, [Qk, zk],
              [Kk, Ak]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [dk, [Qk, jk],
              [Kk, Ak]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [dk, [Qk, jk],
              [Kk, ck]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [dk, [Qk, "Lenovo"],
              [Kk, Ak]
            ],
            [/(nokia) (t[12][01])/i],
            [Qk, dk, [Kk, Ak]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [dk, /_/g, " "],
              [Kk, ck],
              [Qk, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [dk, [Qk, bk],
              [Kk, Ak]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [dk, [Qk, bk],
              [Kk, ck]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [dk, [Qk, Wk],
              [Kk, ck]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [dk, "Xperia Tablet"],
              [Qk, Wk],
              [Kk, Ak]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [dk, [Qk, Dk],
              [Kk, ck]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [dk, [Qk, lk],
              [Kk, Ak]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [dk, /(.+)/g, "Fire Phone $1"],
              [Qk, lk],
              [Kk, ck]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [dk, Qk, [Kk, Ak]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [dk, [Qk, fk],
              [Kk, ck]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [dk, [Qk, nk],
              [Kk, Ak]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [dk, [Qk, nk],
              [Kk, ck]
            ],
            [/(nexus 9)/i],
            [dk, [Qk, "HTC"],
              [Kk, Ak]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Qk, [dk, /_/g, " "],
              [Kk, ck]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [dk, [Qk, "TCL"],
              [Kk, Ak]
            ],
            [/(itel) ((\w+))/i],
            [
              [Qk, ke], dk, [Kk, Xe, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [dk, [Qk, "Acer"],
              [Kk, Ak]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [dk, [Qk, "Meizu"],
              [Kk, ck]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [dk, [Qk, "Ulefone"],
              [Kk, ck]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [dk, [Qk, "Energizer"],
              [Kk, ck]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [dk, [Qk, "Cat"],
              [Kk, ck]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [dk, [Qk, "Smartfren"],
              [Kk, ck]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [dk, [Qk, "Nothing"],
              [Kk, ck]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [dk, [Qk, "Archos"],
              [Kk, Ak]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [dk, [Qk, "Archos"],
              [Kk, ck]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Qk, dk, [Kk, Ak]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Qk, dk, [Kk, ck]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Qk, dk, [Kk, Ak]],
            [/(surface duo)/i],
            [dk, [Qk, Lk],
              [Kk, Ak]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [dk, [Qk, "Fairphone"],
              [Kk, ck]
            ],
            [/(u304aa)/i],
            [dk, [Qk, "AT&T"],
              [Kk, ck]
            ],
            [/\bsie-(\w*)/i],
            [dk, [Qk, "Siemens"],
              [Kk, ck]
            ],
            [/\b(rct\w+) b/i],
            [dk, [Qk, "RCA"],
              [Kk, Ak]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [dk, [Qk, "Dell"],
              [Kk, Ak]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [dk, [Qk, "Verizon"],
              [Kk, Ak]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [dk, [Qk, "Barnes & Noble"],
              [Kk, Ak]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [dk, [Qk, "NuVision"],
              [Kk, Ak]
            ],
            [/\b(k88) b/i],
            [dk, [Qk, "ZTE"],
              [Kk, Ak]
            ],
            [/\b(nx\d{3}j) b/i],
            [dk, [Qk, "ZTE"],
              [Kk, ck]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [dk, [Qk, "Swiss"],
              [Kk, ck]
            ],
            [/\b(zur\d{3}) b/i],
            [dk, [Qk, "Swiss"],
              [Kk, Ak]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [dk, [Qk, "Zeki"],
              [Kk, Ak]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Qk, "Dragon Touch"], dk, [Kk, Ak]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [dk, [Qk, "Insignia"],
              [Kk, Ak]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [dk, [Qk, "NextBook"],
              [Kk, Ak]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Qk, "Voice"], dk, [Kk, ck]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Qk, "LvTel"], dk, [Kk, ck]
            ],
            [/\b(ph-1) /i],
            [dk, [Qk, "Essential"],
              [Kk, ck]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [dk, [Qk, "Envizen"],
              [Kk, Ak]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [dk, [Qk, "MachSpeed"],
              [Kk, Ak]
            ],
            [/\btu_(1491) b/i],
            [dk, [Qk, "Rotor"],
              [Kk, Ak]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [dk, [Qk, hk],
              [Kk, Ak]
            ],
            [/(sprint) (\w+)/i],
            [Qk, dk, [Kk, ck]],
            [/(kin\.[onetw]{3})/i],
            [
              [dk, /\./g, " "],
              [Qk, Lk],
              [Kk, ck]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [dk, [Qk, vk],
              [Kk, Ak]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [dk, [Qk, vk],
              [Kk, ck]
            ],
            [/smart-tv.+(samsung)/i],
            [Qk, [Kk, yk]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [dk, /^/, "SmartTV"],
              [Qk, Ik],
              [Kk, yk]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Qk, jk],
              [Kk, yk]
            ],
            [/(apple) ?tv/i],
            [Qk, [dk, pk + " TV"],
              [Kk, yk]
            ],
            [/crkey/i],
            [
              [dk, ak + "cast"],
              [Qk, bk],
              [Kk, yk]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [dk, [Qk, lk],
              [Kk, yk]
            ],
            [/(shield \w+ tv)/i],
            [dk, [Qk, hk],
              [Kk, yk]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [dk, [Qk, tk],
              [Kk, yk]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [dk, [Qk, Wk],
              [Kk, yk]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [dk, [Qk, Hk],
              [Kk, yk]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Qk, dk, [Kk, yk]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Qk, ee],
              [dk, ee],
              [Kk, yk]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [dk, [Kk, yk]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Kk, yk]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Qk, dk, [Kk, xk]],
            [/droid.+; (shield)( bui|\))/i],
            [dk, [Qk, hk],
              [Kk, xk]
            ],
            [/(playstation \w+)/i],
            [dk, [Qk, Wk],
              [Kk, xk]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [dk, [Qk, Lk],
              [Kk, xk]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [dk, [Qk, Ik],
              [Kk, Uk]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Qk, dk, [Kk, Uk]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [dk, [Qk, sk],
              [Kk, Uk]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [dk, [Qk, pk],
              [Kk, Uk]
            ],
            [/(opwwe\d{3})/i],
            [dk, [Qk, Dk],
              [Kk, Uk]
            ],
            [/(moto 360)/i],
            [dk, [Qk, zk],
              [Kk, Uk]
            ],
            [/(smartwatch 3)/i],
            [dk, [Qk, Wk],
              [Kk, Uk]
            ],
            [/(g watch r)/i],
            [dk, [Qk, jk],
              [Kk, Uk]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [dk, [Qk, vk],
              [Kk, Uk]
            ],
            [/droid.+; (glass) \d/i],
            [dk, [Qk, bk],
              [Kk, Uk]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Qk, dk, [Kk, Uk]],
            [/; (quest( \d| pro)?)/i],
            [dk, [Qk, mk],
              [Kk, Uk]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Qk, [Kk, Rk]],
            [/(aeobc)\b/i],
            [dk, [Qk, lk],
              [Kk, Rk]
            ],
            [/(homepod).+mac os/i],
            [dk, [Qk, pk],
              [Kk, Rk]
            ],
            [/windows iot/i],
            [
              [Kk, Rk]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [dk, [Kk, ck]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [dk, [Kk, Ak]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Kk, Ak]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Kk, ck]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [dk, [Qk, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Jk, [uk, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [uk, Jk],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Jk, [uk, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [uk, Jk],
            [/ladybird\//i],
            [
              [uk, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Jk, uk]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [uk, Jk],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [uk, [Jk, Xe, Se]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Jk, Xe, Se],
              [uk, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Jk, /_/g, "."],
              [uk, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [uk, gk],
              [Jk, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Jk, uk],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [uk, /(.+)/, "$1 Touch"], Jk
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [uk, Jk],
            [/\(bb(10);/i],
            [Jk, [uk, fk]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Jk, [uk, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Jk, [uk, qk + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Jk, [uk, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Jk, [uk, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Jk, [uk, ak + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [uk, Ok], Jk
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [uk, Jk],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [uk, "Solaris"], Jk
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [uk, Jk]
          ]
        },
        Te = function(kk, ek) {
          if (typeof kk === Gk && (ek = kk, kk = Tk), !(this instanceof Te)) return new Te(kk, ek).getResult();
          var Ck = typeof Sk !== ik && Sk.navigator ? Sk.navigator : Tk,
            Xk = kk || (Ck && Ck.userAgent ? Ck.userAgent : ""),
            xk = Ck && Ck.userAgentData ? Ck.userAgentData : Tk,
            yk = ek ? function(kk, ek) {
              var Ck = {};
              for (var Xk in kk) ek[Xk] && ek[Xk].length % 2 === 0 ? Ck[Xk] = ek[Xk].concat(kk[Xk]) : Ck[Xk] = kk[Xk];
              return Ck
            }(oe, ek) : oe,
            Uk = Ck && Ck.userAgent == Xk;
          return this.getBrowser = function() {
            var kk, ek = {};
            return ek[uk] = Tk, ek[Jk] = Tk, Ce.call(ek, Xk, yk.browser), ek[Yk] = typeof(kk = ek[Jk]) === Vk ? kk.replace(/[^\d\.]/g, "").split(".")[0] : Tk, Uk && Ck && Ck.brave && typeof Ck.brave.isBrave == wk && (ek[uk] = "Brave"), ek
          }, this.getCPU = function() {
            var kk = {};
            return kk[Pk] = Tk, Ce.call(kk, Xk, yk.cpu), kk
          }, this.getDevice = function() {
            var kk = {};
            return kk[Qk] = Tk, kk[dk] = Tk, kk[Kk] = Tk, Ce.call(kk, Xk, yk.device), Uk && !kk[Kk] && xk && xk.mobile && (kk[Kk] = ck), Uk && "Macintosh" == kk[dk] && Ck && typeof Ck.standalone !== ik && Ck.maxTouchPoints && Ck.maxTouchPoints > 2 && (kk[dk] = "iPad", kk[Kk] = Ak), kk
          }, this.xJ = function() {
            var kk = {};
            return kk[uk] = Tk, kk[Jk] = Tk, Ce.call(kk, Xk, yk.engine), kk
          }, this.getOS = function() {
            var kk = {};
            return kk[uk] = Tk, kk[Jk] = Tk, Ce.call(kk, Xk, yk.os), Uk && !kk[uk] && xk && xk.platform && "Unknown" != xk.platform && (kk[uk] = xk.platform.replace(/chrome os/i, Ok).replace(/macos/i, gk)), kk
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.xJ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Xk
          }, this.setUA = function(kk) {
            return Xk = typeof kk === Vk && kk.length > 500 ? ee(kk, 500) : kk, this
          }, this.setUA(Xk), this
        };
      Te.VERSION = "1.0.41", Te.BROWSER = Bk([uk, Jk, Yk]), Te.CPU = Bk([Pk]), Te.DEVICE = Bk([dk, Qk, Kk, xk, ck, yk, Ak, Uk, Rk]), Te.ENGINE = Te.OS = Bk([uk, Jk]), typeof ek !== ik ? (kk.exports && (ek = kk.exports = Te), ek.UAParser = Te) : Ck.amdO ? (Xk = function() {
        return Te
      }.call(ek, Ck, ek, kk)) === Tk || (kk.exports = Xk) : typeof Sk !== ik && (Sk.UAParser = Te);
      var we = typeof Sk !== ik && (Sk.jQuery || Sk.Zepto);
      if (we && !we.ua) {
        var ie = new Te;
        we.ua = ie.getResult(), we.ua.get = function() {
          return ie.getUA()
        }, we.ua.set = function(kk) {
          ie.setUA(kk);
          var ek = ie.getResult();
          for (var Ck in ek) we.ua[Ck] = ek[Ck]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);