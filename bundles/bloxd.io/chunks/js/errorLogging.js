export const id = 42;
export const ids = [42];
export const modules = {
  8848: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BaseExtension: () => bI,
      BaseInstrumentation: () => eI,
      BaseTransport: () => fL,
      CSPInstrumentation: () => Be,
      ConsoleInstrumentation: () => RI,
      ConsoleTransport: () => LL,
      EVENT_CLICK: () => Tt,
      EVENT_NAVIGATION: () => Ot,
      EVENT_ROUTE_CHANGE: () => Yt,
      EVENT_SESSION_EXTEND: () => Bt,
      EVENT_SESSION_RESUME: () => lt,
      EVENT_SESSION_START: () => Kt,
      EVENT_VIEW_CHANGED: () => kt,
      ErrorsInstrumentation: () => yI,
      FetchTransport: () => OL,
      InternalLoggerLevel: () => Wt,
      LogLevel: () => TI,
      MAX_SESSION_PERSISTENCE_TIME: () => af,
      NavigationInstrumentation: () => Ze,
      Observable: () => rI,
      PerformanceInstrumentation: () => gb,
      PersistentSessionsManager: () => vt,
      SESSION_EXPIRATION_TIME: () => Lf,
      SESSION_INACTIVITY_TIME: () => nf,
      STORAGE_KEY: () => ef,
      SessionInstrumentation: () => nI,
      TransportItemType: () => tL,
      UserActionInstrumentation: () => le,
      UserActionState: () => Ce,
      VERSION: () => LI,
      ViewInstrumentation: () => hI,
      VolatileSessionsManager: () => Nt,
      WebVitalsInstrumentation: () => Pb,
      allLogLevels: () => kI,
      browserMeta: () => ge,
      buildStackFrame: () => EI,
      captureMetas: () => hL,
      createInternalLogger: () => QL,
      createPromiseBuffer: () => XL,
      createSession: () => Fe,
      deepEqual: () => rt,
      defaultEventDomain: () => bf,
      defaultExceptionType: () => QI,
      defaultGlobalObjectKey: () => YL,
      defaultInternalLoggerLevel: () => gt,
      defaultLogLevel: () => OI,
      faro: () => of,
      genShortID: () => Jt,
      getCurrentTimestamp: () => Ct,
      getDataFromSafariExtensions: () => XI,
      getIgnoreUrls: () => gf,
      getInternalFaroFromGlobalObject: () => zf,
      getStackFramesFromError: () => CI,
      getTransportBody: () => eL,
      getUrlFromResource: () => Ff,
      getWebInstrumentations: () => xe,
      globalObject: () => sf,
      initializeFaro: () => fn,
      internalGlobalObjectKey: () => Df,
      isArray: () => Af,
      isBoolean: () => lf,
      isDomError: () => vf,
      isDomException: () => Nf,
      isElement: () => Zf,
      isElementDefined: () => Gf,
      Ms: () => qf,
      isError: () => mf,
      isErrorDefined: () => yf,
      isErrorEvent: () => hf,
      isEvent: () => Pf,
      isEventDefined: () => Rf,
      isFunction: () => Yf,
      isInstanceOf: () => Jf,
      isInt: () => Kf,
      isInternalFaroOnGlobalObject: () => Xf,
      isMap: () => Mf,
      isMapDefined: () => xf,
      isNull: () => Tf,
      isNumber: () => kf,
      isObject: () => Qf,
      isPrimitive: () => jf,
      isRegExp: () => Sf,
      isString: () => Of,
      isSymbol: () => Bf,
      isSyntheticEvent: () => Wf,
      isThenable: () => Vf,
      isToString: () => Uf,
      isTypeof: () => wf,
      isUndefined: () => rf,
      makeCoreConfig: () => VL,
      noop: () => Mt,
      osMeta: () => pe,
      parseStacktrace: () => wI,
      sdkMeta: () => He,
      setInternalFaroOnGlobalObject: () => uf,
      transportItemTypeToBodyKey: () => IL,
      unknownString: () => mI,
      userActionDataAttribute: () => pb,
      userActionTimeoutDataAttribute: () => Fb
    });
    const bf = "browser",
      ef = "com.grafana.faro.session",
      Lf = 144e5,
      nf = 9e5,
      Ef = 1e3,
      af = nf,
      df = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: af
      };
    const sf = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof If.g ? If.g : "undefined" !== typeof self ? self : void 0;
    const Df = "_faroInternal";

    function zf() {
      return sf[Df]
    }

    function uf(ff) {
      ff.config.isolate ? ff.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ff.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(sf, Df, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ff
      }))
    }

    function Xf() {
      return Df in sf
    }
    let of = {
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

    function Cf(ff, tf, If, bf, ef, Lf, nf) {
      return tf.debug("Initializing Faro"), of = {
          api: Lf,
          config: If,
          instrumentations: nf,
          internalLogger: tf,
          metas: bf,
          pause: ef.pause,
          transports: ef,
          unpatchedConsole: ff,
          unpause: ef.unpause
        }, uf(of),
        function(ff) {
          if (ff.config.preventGlobalExposure) ff.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ff.internalLogger.debug(`Registering public faro reference in the global scope using "${ff.config.globalObjectKey}" key`), ff.config.globalObjectKey in sf) return void ff.internalLogger.warn(`Skipping global registration due to key "${ff.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(sf, ff.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ff
            })
          }
        }(of), of
    }

    function wf(ff, tf) {
      return typeof ff === tf
    }

    function Uf(ff, tf) {
      return Object.prototype.toString.call(ff) === `[object ${tf}]`
    }

    function Jf(ff, tf) {
      try {
        return ff instanceof tf
      } catch (If) {
        return !1
      }
    }
    const rf = ff => wf(ff, "undefined"),
      Tf = ff => wf(ff, "null"),
      Of = ff => wf(ff, "string"),
      kf = ff => wf(ff, "number") && !isNaN(ff) || wf(ff, "bigint"),
      Kf = ff => kf(ff) && Number.isInteger(ff),
      lf = ff => wf(ff, "boolean"),
      Bf = ff => wf(ff, "symbol"),
      Qf = ff => !Tf(ff) && wf(ff, "object"),
      Yf = ff => wf(ff, "function"),
      Af = ff => Uf(ff, "Array"),
      Sf = ff => Uf(ff, "RegExp"),
      Vf = ff => Yf(null === ff || void 0 === ff ? void 0 : ff.then),
      jf = ff => !Qf(ff) && !Yf(ff),
      Rf = "undefined" !== typeof Event,
      Pf = ff => Rf && Jf(ff, Event),
      yf = "undefined" !== typeof Error,
      mf = ff => yf && Jf(ff, Error),
      hf = ff => Uf(ff, "ErrorEvent"),
      vf = ff => Uf(ff, "DOMError"),
      Nf = ff => Uf(ff, "DOMException"),
      Gf = "undefined" !== typeof Element,
      Zf = ff => Gf && Jf(ff, Element),
      xf = "undefined" !== typeof Map,
      Mf = ff => xf && Jf(ff, Map),
      Wf = ff => Qf(ff) && "nativeEvent" in ff && "preventDefault" in ff && "stopPropagation" in ff;

    function qf(ff) {
      return null == ff || (Af(ff) || Of(ff) ? 0 === ff.length : !!Qf(ff) && 0 === Object.keys(ff).length)
    }

    function gf() {
      return of.transports.transports.flatMap((ff => ff.getIgnoreUrls()))
    }

    function pf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return gf().some((tf => ff && null != ff.match(tf)))
    }

    function Ff(ff) {
      return Of(ff) ? ff : ff instanceof URL ? ff.href : !qf(ff) && Yf(null === ff || void 0 === ff ? void 0 : ff.toString) ? ff.toString() : void 0
    }
    const Hf = "sessionStorage",
      ft = "localStorage";

    function tt(ff) {
      try {
        let tf;
        tf = window[ff];
        const If = "__faro_storage_test__";
        return tf.setItem(If, If), tf.removeItem(If), !0
      } catch (If) {
        var tf;
        return null === (tf = of.internalLogger) || void 0 === tf || tf.info(`Web storage of type ${ff} is not available. Reason: ${If}`), !1
      }
    }

    function It(ff, tf) {
      return Et(tf) ? window[tf].getItem(ff) : null
    }

    function bt(ff, tf, If) {
      if (Et(If)) try {
        window[If].setItem(ff, tf)
      } catch (bf) {}
    }

    function et(ff, tf) {
      Et(tf) && window[tf].removeItem(ff)
    }
    const Lt = tt(ft),
      nt = tt(Hf);

    function Et(ff) {
      return ff === ft ? Lt : ff === Hf && nt
    }

    function dt(ff) {
      return dt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, dt(ff)
    }

    function ct(ff) {
      var tf = function(ff, tf) {
        if ("object" != dt(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != dt(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == dt(tf) ? tf : tf + ""
    }

    function st(ff, tf, If) {
      return (tf = ct(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Dt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function zt(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Dt(Object(If), !0).forEach((function(tf) {
          st(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Dt(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function ut() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : of;
      var tf, If, bf;
      const ef = ff.config.sessionTracking,
        Lf = null !== (tf = null !== (If = null === ef || void 0 === ef || null === (bf = ef.sampler) || void 0 === bf ? void 0 : bf.call(ef, {
          metas: ff.metas.value
        })) && void 0 !== If ? If : null === ef || void 0 === ef ? void 0 : ef.samplingRate) && void 0 !== tf ? tf : 1,
        nf = "number" === typeof Lf ? function(ff) {
          return Math.min(1, Math.max(0, ff))
        }(Lf) : 0;
      if (!(nf > 0)) return !1;
      if (1 === nf) return !0;
      try {
        const ff = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ff || void 0 === ff ? void 0 : ff.getRandomValues)) {
          const tf = new Uint32Array(1);
          return ff.getRandomValues(tf), tf[0] / Math.pow(2, 32) < nf
        }
      } catch (Ef) {}
      return Math.random() < nf
    }

    function Xt() {
      return Date.now()
    }

    function ot() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Ct() {
      return (new Date).toISOString()
    }

    function wt(ff) {
      return new Date(ff).toISOString()
    }
    const Ut = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Jt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const tf = new Uint32Array(ff),
        If = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === If || void 0 === If ? void 0 : If.getRandomValues) If.getRandomValues(tf);
      else
        for (let ef = 0; ef < ff; ef++) tf[ef] = Math.floor(4294967296 * Math.random());
      let bf = "";
      for (let ef = 0; ef < ff; ef++) bf += Ut[tf[ef] % 59];
      return bf
    }

    function rt(ff, tf) {
      if (ff === tf) return !0;
      if (wf(ff, "number") && isNaN(ff)) return wf(tf, "number") && isNaN(tf);
      const If = Af(ff),
        bf = Af(tf);
      if (If !== bf) return !1;
      if (If && bf) {
        const If = ff.length;
        if (If !== tf.length) return !1;
        for (let bf = If; 0 !== bf--;)
          if (!rt(ff[bf], tf[bf])) return !1;
        return !0
      }
      const ef = Qf(ff),
        Lf = Qf(tf);
      if (ef !== Lf) return !1;
      if (ff && tf && ef && Lf) {
        const If = Object.keys(ff),
          bf = Object.keys(tf);
        if (If.length !== bf.length) return !1;
        for (let ff of If)
          if (!bf.includes(ff)) return !1;
        for (let ef of If)
          if (!rt(ff[ef], tf[ef])) return !1;
        return !0
      }
      return !1
    }
    const Tt = "click",
      Ot = "navigation",
      kt = "view_changed",
      Kt = "session_start",
      lt = "session_resume",
      Bt = "session_extend",
      Qt = "service_name_override",
      Yt = "route_change";

    function At() {
      let {
        sessionId: ff,
        started: tf,
        lastActivity: If,
        isSampled: bf = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, ef = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : of;
      var Lf;
      const nf = Xt(),
        Ef = null === (Lf = ef.config) || void 0 === Lf || null === (Lf = Lf.sessionTracking) || void 0 === Lf ? void 0 : Lf.generateSessionId;
      return null == ff && (ff = "function" === typeof Ef ? Ef() : Jt()), {
        sessionId: ff,
        lastActivity: null !== If && void 0 !== If ? If : nf,
        started: null !== tf && void 0 !== tf ? tf : nf,
        isSampled: bf
      }
    }

    function St(ff) {
      if (null == ff) return !1;
      const tf = Xt();
      return tf - ff.started < 144e5 && tf - ff.lastActivity < nf
    }

    function Vt(ff) {
      let {
        fetchUserSession: tf,
        storeUserSession: If,
        adoptSession: bf,
        updateInterval: ef = 0
      } = ff, Ef = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : of, af = 0;
      return function() {
        let {
          forceSessionExtend: ff = !1,
          refreshActivity: df = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var sf, Df;
        if (!tf || !If) return;
        const zf = Xt();
        if (!ff && zf < af && af - zf <= ef) return;
        const uf = Ef.config.sessionTracking,
          Xf = null === uf || void 0 === uf ? void 0 : uf.persistent;
        if (Xf && !Lt || !Xf && !nt) return;
        const of = tf();
        if (af = Math.min(zf + ef, (null !== (sf = null === of || void 0 === of ? void 0 : of.started) && void 0 !== sf ? sf : zf) + Lf, (null !== (Df = null === of || void 0 === of ? void 0 : of.lastActivity) && void 0 !== Df ? Df : zf) + nf), !1 === ff && St(of)) {
          var Cf;
          df && If(zt(zt({}, of), {}, {
            lastActivity: zf
          }));
          const ff = null === (Cf = Ef.metas.value.session) || void 0 === Cf ? void 0 : Cf.id;
          null != bf && null != of.sessionMeta && of.sessionId !== ff && bf(of.sessionMeta)
        } else {
          var wf, Uf, Jf;
          let ff = Rt(At({
            isSampled: ut(Ef)
          }, Ef), of, Ef);
          af = zf + ef, If(ff), null === (wf = Ef.api) || void 0 === wf || wf.setSession(ff.sessionMeta), null === uf || void 0 === uf || null === (Uf = uf.onSessionChange) || void 0 === Uf || Uf.call(uf, null !== (Jf = null === of || void 0 === of ? void 0 : of.sessionMeta) && void 0 !== Jf ? Jf : null, ff.sessionMeta)
        }
      }
    }

    function jt(ff) {
      let tf, {
          fetchUserSession: If,
          storeUserSession: bf,
          updateInterval: ef = 0
        } = ff,
        Lf = 0;
      return ff => {
        const nf = Xt();
        if (ff === tf && nf < Lf && Lf - nf <= ef) return;
        tf = ff, Lf = nf + ef;
        const Ef = If();
        (null === Ef || void 0 === Ef ? void 0 : Ef.sessionId) === ff && St(Ef) && bf(zt(zt({}, Ef), {}, {
          lastActivity: nf
        }))
      }
    }

    function Rt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : of;
      var bf, ef, Lf, nf, Ef, af;
      const df = zt(zt({}, ff), {}, {
          sessionMeta: {
            id: ff.sessionId,
            attributes: yt(zt(zt(zt({}, null === (bf = If.config.sessionTracking) || void 0 === bf || null === (bf = bf.session) || void 0 === bf ? void 0 : bf.attributes), null !== (ef = null === (Lf = If.metas.value.session) || void 0 === Lf ? void 0 : Lf.attributes) && void 0 !== ef ? ef : {}), {}, {
              isSampled: ff.isSampled.toString()
            }))
          }
        }),
        sf = null !== (nf = null === (Ef = If.metas.value.session) || void 0 === Ef ? void 0 : Ef.overrides) && void 0 !== nf ? nf : null === tf || void 0 === tf || null === (af = tf.sessionMeta) || void 0 === af ? void 0 : af.overrides;
      qf(sf) || (df.sessionMeta.overrides = sf);
      const Df = null === tf || void 0 === tf ? void 0 : tf.sessionId;
      return null != Df && (df.sessionMeta.attributes.previousSession = Df), df
    }

    function Pt(ff) {
      let {
        fetchUserSession: tf,
        storeUserSession: If
      } = ff, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : of, ef = !1;
      return function(ff) {
        if (ef) return;
        const Lf = ff.session,
          nf = tf();
        let Ef = null === Lf || void 0 === Lf ? void 0 : Lf.id;
        const af = null === Lf || void 0 === Lf ? void 0 : Lf.attributes,
          df = null === Lf || void 0 === Lf ? void 0 : Lf.overrides,
          sf = null === nf || void 0 === nf ? void 0 : nf.sessionMeta,
          Df = null === sf || void 0 === sf ? void 0 : sf.overrides,
          zf = !!df && !rt(df, Df),
          uf = !!af && !rt(af, null === sf || void 0 === sf ? void 0 : sf.attributes);
        if (Lf && Ef !== (null === nf || void 0 === nf ? void 0 : nf.sessionId) || uf || zf) {
          var Xf, of;
          const ff = null != nf && Ef === nf.sessionId,
            tf = Rt(ff ? nf : At({
              sessionId: Ef,
              isSampled: ut(bf)
            }, bf), nf, bf),
            Lf = null === nf || void 0 === nf || null === (Xf = nf.sessionMeta) || void 0 === Xf || null === (Xf = Xf.attributes) || void 0 === Xf ? void 0 : Xf.previousSession;
          ff && null != Lf && Lf !== tf.sessionId && (tf.sessionMeta.attributes.previousSession = Lf), (null === (of = tf.sessionMeta.attributes) || void 0 === of ? void 0 : of.previousSession) === tf.sessionId && delete tf.sessionMeta.attributes.previousSession, If(tf),
            function(ff, tf) {
              let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var ef, Lf, nf;
              if (!tf) return;
              const Ef = If.serviceName,
                af = null !== (ef = null !== (Lf = bf.serviceName) && void 0 !== Lf ? Lf : null === (nf = ff.metas.value.app) || void 0 === nf ? void 0 : nf.name) && void 0 !== ef ? ef : "";
              Ef && Ef !== af && ff.api.pushEvent(Qt, {
                serviceName: Ef,
                previousServiceName: af
              })
            }(bf, zf, df, Df), ef = !0;
          try {
            bf.api.setSession(tf.sessionMeta)
          } finally {
            ef = !1
          }
        }
      }
    }

    function yt(ff) {
      const tf = {};
      for (const If of Object.keys(ff)) {
        const bf = ff[If];
        void 0 !== bf && (tf[If] = bf)
      }
      return tf
    }

    function mt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ff && void 0 !== ff ? ff : {}, function() {
        const ff = new WeakSet;
        return function(tf, If) {
          if (Qf(If) && null !== If) {
            if (ff.has(If)) return null;
            ff.add(If)
          }
          return If
        }
      }())
    }

    function ht() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const tf = {};
      for (const [If, bf] of Object.entries(ff)) tf[If] = Qf(bf) && null !== bf ? mt(bf) : String(bf);
      return tf
    }
    var vt = class ff {
      constructor() {
        var tf = this;
        let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : of;
        this.context = If, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ff => {
          this.adopting = !0;
          try {
            var tf;
            null === (tf = this.context.api) || void 0 === tf || tf.setSession(ff)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ff = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return tf.updateUserSession({
            refreshActivity: ff
          })
        }, this.recordActivity = jt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession,
          updateInterval: Ef
        }), this.updateUserSession = Vt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Ef
        }, If), this.init()
      }
      static removeUserSession() {
        et(ef, ff.storageTypeLocal)
      }
      static storeUserSession(tf) {
        bt(ef, mt(tf), ff.storageTypeLocal)
      }
      static fetchUserSession() {
        const tf = It(ef, ff.storageTypeLocal);
        return tf ? JSON.parse(tf) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ff;
            this.updateSession({
              refreshActivity: !1
            });
            const tf = null === (ff = this.context.api) || void 0 === ff || null === (ff = ff.getSession()) || void 0 === ff ? void 0 : ff.id;
            tf && this.recordActivity(tf)
          }
        })), this.context.metas.addListener(Pt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession
        }, this.context))
      }
    };
    vt.storageTypeLocal = ft;
    var Nt = class ff {
      constructor() {
        var tf = this;
        let If = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : of;
        this.context = If, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ff = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return tf.updateUserSession({
            refreshActivity: ff
          })
        }, this.recordActivity = jt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession,
          updateInterval: Ef
        }), this.updateUserSession = Vt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession,
          updateInterval: Ef
        }, If), this.init()
      }
      static removeUserSession() {
        et(ef, ff.storageTypeSession)
      }
      static storeUserSession(tf) {
        bt(ef, mt(tf), ff.storageTypeSession)
      }
      static fetchUserSession() {
        const tf = It(ef, ff.storageTypeSession);
        return tf ? JSON.parse(tf) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ff;
            this.updateSession({
              refreshActivity: !1
            });
            const tf = null === (ff = this.context.api) || void 0 === ff || null === (ff = ff.getSession()) || void 0 === ff ? void 0 : ff.id;
            tf && this.recordActivity(tf)
          }
        })), this.context.metas.addListener(Pt({
          fetchUserSession: ff.fetchUserSession,
          storeUserSession: ff.storeUserSession
        }, this.context))
      }
    };
    Nt.storageTypeSession = Hf;
    const Gt = new WeakMap;

    function Zt(ff) {
      let tf = Gt.get(ff);
      if (!tf) {
        let If = [],
          bf = [];
        tf = {
          addSessionUpdateListener: ff => {
            If.push(ff)
          },
          removeSessionUpdateListener: ff => {
            If = If.filter((tf => tf !== ff))
          },
          notifySessionUpdate: ff => {
            If.forEach((tf => tf(ff)))
          },
          shouldCapture: () => bf.every((ff => ff())),
          addCaptureFilter: ff => {
            bf.push(ff)
          },
          removeCaptureFilter: ff => {
            bf = bf.filter((tf => tf !== ff))
          }
        }, Gt.set(ff, tf)
      }
      return tf
    }
    var xt = class {
      constructor(ff, tf, If) {
        this.metas = ff, this.transports = tf, this.onActivate = If, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ff => {
          var tf, If, bf;
          const ef = this.pending;
          var Lf, nf;
          if ("overrides" === ff.type) return void(this.pending = {
            reset: null !== (Lf = null === ef || void 0 === ef ? void 0 : ef.reset) && void 0 !== Lf && Lf,
            inheritOverrides: null === (nf = null === ef || void 0 === ef ? void 0 : ef.inheritOverrides) || void 0 === nf || nf,
            session: zt(zt({}, null === ef || void 0 === ef ? void 0 : ef.session), {}, {
              overrides: zt(zt({}, null === ef || void 0 === ef ? void 0 : ef.session.overrides), ff.overrides)
            })
          });
          const Ef = ff.session,
            af = qf(Ef) || null != Ef && "id" in Ef && !Ef.id,
            df = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.overrides) && void 0 !== tf ? tf : null === ef || void 0 === ef ? void 0 : ef.session.overrides;
          this.pending = {
            reset: af || !(null === Ef || void 0 === Ef ? void 0 : Ef.id) && null !== (If = null === ef || void 0 === ef ? void 0 : ef.reset) && void 0 !== If && If,
            inheritOverrides: !(!ff.overrides && void 0 !== (null === Ef || void 0 === Ef ? void 0 : Ef.overrides)) && (null === (bf = null === ef || void 0 === ef ? void 0 : ef.inheritOverrides) || void 0 === bf || bf),
            session: {
              id: null === Ef || void 0 === Ef ? void 0 : Ef.id,
              attributes: (null === Ef || void 0 === Ef ? void 0 : Ef.attributes) && zt({}, Ef.attributes),
              overrides: ff.overrides ? zt(zt({}, null === ef || void 0 === ef ? void 0 : ef.session.overrides), ff.overrides) : df && zt({}, df)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ff, tf;
        this.waiting = !0, Zt(this.metas).addSessionUpdateListener(this.recordUpdate), Zt(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ff = (tf = this.metas).addCaptureListener) || void 0 === ff || ff.call(tf, this.activate), this.activate()
      }
      destroy() {
        var ff, tf;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Zt(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ff = (tf = this.metas).removeCaptureListener) || void 0 === ff || ff.call(tf, this.activate), Zt(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function it(ff) {
      return (null === ff || void 0 === ff ? void 0 : ff.persistent) ? vt : Nt
    }

    function Mt() {}
    let Wt = function(ff) {
      return ff[ff.OFF = 0] = "OFF", ff[ff.ERROR = 1] = "ERROR", ff[ff.WARN = 2] = "WARN", ff[ff.INFO = 3] = "INFO", ff[ff.VERBOSE = 4] = "VERBOSE", ff
    }({});
    const qt = {
        debug: Mt,
        error: Mt,
        info: Mt,
        prefix: "Faro",
        warn: Mt
      },
      gt = 1;

    function pt(ff) {
      return pt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, pt(ff)
    }

    function Ft(ff) {
      var tf = function(ff, tf) {
        if ("object" != pt(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != pt(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == pt(tf) ? tf : tf + ""
    }

    function Ht(ff, tf, If) {
      return (tf = Ft(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function fI(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function tI(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? fI(Object(If), !0).forEach((function(tf) {
          Ht(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : fI(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }
    const II = tI({}, console);
    var bI = class {
        constructor() {
          this.unpatchedConsole = II, this.internalLogger = qt, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.internalLogger.debug(`${this.name}\n`, ...tf)
        }
        logInfo() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.internalLogger.info(`${this.name}\n`, ...tf)
        }
        logWarn() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.internalLogger.warn(`${this.name}\n`, ...tf)
        }
        logError() {
          for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
          this.internalLogger.error(`${this.name}\n`, ...tf)
        }
      },
      eI = class extends bI {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const LI = "2.12.1";
    var nI = class extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = LI, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ff) {
        var tf;
        const If = ff.session;
        if (If && If.id !== (null === (tf = this.notifiedSession) || void 0 === tf ? void 0 : tf.id)) {
          var bf;
          if (this.isAdoptingSession()) return void(this.notifiedSession = If);
          if (this.notifiedSession && this.notifiedSession.id === (null === (bf = If.attributes) || void 0 === bf ? void 0 : bf.previousSession)) return this.api.pushEvent(Bt, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = If);
          this.notifiedSession = If, this.api.pushEvent(Kt, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ff, tf, If) {
        const bf = null === If || void 0 === If ? void 0 : If.session;
        let ef, Lf, nf = ff.fetchUserSession();
        if (tf.persistent && tf.maxSessionPersistenceTime && nf) {
          const ff = Xt();
          nf.lastActivity < ff - tf.maxSessionPersistenceTime && (vt.removeUserSession(), nf = null)
        }
        const Ef = St(nf);
        if ((null === If || void 0 === If ? void 0 : If.reset) || !Ef || (null === bf || void 0 === bf ? void 0 : bf.id) && bf.id !== (null === nf || void 0 === nf ? void 0 : nf.sessionId)) {
          var af, df, sf, Df, zf, uf;
          Lf = At({
            sessionId: (null === If || void 0 === If ? void 0 : If.reset) ? void 0 : null !== (af = null === bf || void 0 === bf ? void 0 : bf.id) && void 0 !== af ? af : null === (df = tf.session) || void 0 === df ? void 0 : df.id,
            isSampled: ut(this)
          }, this);
          const ff = Lf.sessionId,
            Xf = If && Ef ? null === nf || void 0 === nf || null === (sf = nf.sessionMeta) || void 0 === sf ? void 0 : sf.overrides : void 0,
            of = Xf ? zt(zt({}, null === (Df = tf.session) || void 0 === Df ? void 0 : Df.overrides), Xf) : null === (zf = tf.session) || void 0 === zf ? void 0 : zf.overrides;
          Lf.sessionMeta = zt({
            id: ff,
            attributes: zt({
              isSampled: Lf.isSampled.toString()
            }, null === (uf = tf.session) || void 0 === uf ? void 0 : uf.attributes)
          }, of ? {
            overrides: of
          } : {}), ef = Kt
        } else {
          var Xf, of;
          const ff = null === nf || void 0 === nf ? void 0 : nf.sessionId;
          Lf = At({
            sessionId: ff,
            isSampled: nf.isSampled || !1,
            started: null === nf || void 0 === nf ? void 0 : nf.started
          }, this);
          const If = null === nf || void 0 === nf ? void 0 : nf.sessionMeta,
            bf = zt(zt({}, null === (Xf = tf.session) || void 0 === Xf ? void 0 : Xf.overrides), null === If || void 0 === If ? void 0 : If.overrides);
          Lf.sessionMeta = zt(zt({}, tf.session), {}, {
            id: ff,
            attributes: zt(zt(zt({}, null === (of = tf.session) || void 0 === of ? void 0 : of.attributes), null === If || void 0 === If ? void 0 : If.attributes), {}, {
              isSampled: Lf.isSampled.toString()
            }),
            overrides: bf
          }), ef = lt
        }
        var Cf;
        if (bf && (Lf.sessionMeta = zt(zt({}, Lf.sessionMeta), {}, {
            attributes: zt(zt(zt({}, null === (Cf = Lf.sessionMeta) || void 0 === Cf ? void 0 : Cf.attributes), bf.attributes), {}, {
              isSampled: Lf.isSampled.toString()
            })
          }), bf.overrides)) {
          const ff = (null === If || void 0 === If ? void 0 : If.inheritOverrides) ? zt(zt({}, Lf.sessionMeta.overrides), bf.overrides) : bf.overrides;
          Object.keys(ff).length > 0 ? Lf.sessionMeta.overrides = ff : delete Lf.sessionMeta.overrides
        }
        return {
          initialSession: Lf,
          lifecycleType: ef
        }
      }
      registerBeforeSendHook(ff) {
        var tf;
        this.beforeSendHook = tf => {
          var If, bf;
          const ef = null === (If = tf.meta.session) || void 0 === If ? void 0 : If.id;
          ef && !this.transports.isPaused() && ff(ef);
          const Lf = null === (bf = tf.meta.session) || void 0 === bf ? void 0 : bf.attributes;
          if (Lf && "true" === (null === Lf || void 0 === Lf ? void 0 : Lf.isSampled)) {
            var nf;
            let ff = JSON.parse(JSON.stringify(tf));
            const If = null === (nf = ff.meta.session) || void 0 === nf ? void 0 : nf.attributes;
            var Ef;
            if (null === If || void 0 === If || delete If.isSampled, 0 === Object.keys(null !== If && void 0 !== If ? If : {}).length) null === (Ef = ff.meta.session) || void 0 === Ef || delete Ef.attributes;
            return ff
          }
          return null
        }, null === (tf = this.transports) || void 0 === tf || tf.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ff;
        this.logDebug("init session instrumentation");
        const tf = document.prerendering;
        var If;
        if ((null === (ff = this.config.sessionTracking) || void 0 === ff ? void 0 : ff.enabled) && (tf || this.prerenderSession)) return null !== (If = this.prerenderSession) && void 0 !== If || (this.prerenderSession = new xt(this.metas, this.transports, (ff => {
          this.prerenderSession = void 0, this.initializeSession(ff)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ff) {
        const tf = this.config.sessionTracking;
        if (null === tf || void 0 === tf ? void 0 : tf.enabled) {
          var If, bf;
          const ef = it(tf),
            Lf = new ef(this);
          this.isAdoptingSession = Lf.isAdopting, this.registerBeforeSendHook(Lf.recordActivity);
          const {
            initialSession: nf,
            lifecycleType: Ef
          } = this.createInitialSession(ef, tf, ff);
          ef.storeUserSession(nf);
          const af = nf.sessionMeta;
          this.notifiedSession = af, this.api.setSession(af), this.captureListener = () => {
            this.transports.isPaused() || Lf.updateSession({
              refreshActivity: !1
            })
          }, null === (If = (bf = this.metas).addCaptureListener) || void 0 === If || If.call(bf, this.captureListener), Ef === Kt && this.api.pushEvent(Kt, {}, void 0, {
            skipDedupe: !0
          }), Ef === lt && this.api.pushEvent(lt, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ff, tf, If;
        (null === (ff = this.prerenderSession) || void 0 === ff || ff.destroy(), this.captureListener) && (null === (tf = (If = this.metas).removeCaptureListener) || void 0 === tf || tf.call(If, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function EI(ff, tf, If, bf) {
      const ef = {
        filename: ff || document.location.href,
        function: tf || "?"
      };
      return void 0 !== If && (ef.lineno = If), void 0 !== bf && (ef.colno = bf), ef
    }
    const aI = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      dI = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      cI = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      sI = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      DI = "safari-extension",
      zI = "safari-web-extension",
      uI = /Minified React error #\d+;/i;

    function XI(ff, tf) {
      const If = null === ff || void 0 === ff ? void 0 : ff.includes(DI),
        bf = !If && (null === ff || void 0 === ff ? void 0 : ff.includes("safari-web-extension"));
      return If || bf ? [(null === ff || void 0 === ff ? void 0 : ff.includes("@")) ? ff.split("@")[0] : ff, If ? `${DI}:${tf}` : `${zI}:${tf}`] : [ff, tf]
    }
    const oI = 1024;

    function CI(ff) {
      let tf = [];
      ff.stacktrace ? tf = ff.stacktrace.split("\n").filter(((ff, tf) => tf % 2 === 0)) : ff.stack && (tf = ff.stack.split("\n"));
      const If = tf.reduce(((tf, If, bf) => {
        if (If.length > oI) return tf;
        let ef, Lf, nf, Ef, af;
        if (ef = aI.exec(If)) {
          if (Lf = ef[1], nf = ef[2], Ef = ef[3], af = ef[4], null === nf || void 0 === nf ? void 0 : nf.startsWith("eval")) {
            const ff = dI.exec(nf);
            ff && (nf = ff[1], Ef = ff[2], af = ff[3])
          }
          nf = (null === nf || void 0 === nf ? void 0 : nf.startsWith("address at ")) ? nf.substring(11) : nf, [Lf, nf] = XI(Lf, nf)
        } else if (ef = cI.exec(If)) {
          if (Lf = ef[1], nf = ef[3], Ef = ef[4], af = ef[5], nf && nf.includes(" > eval")) {
            const ff = sI.exec(nf);
            ff && (Lf = Lf || "eval", nf = ff[1], Ef = ff[2])
          } else 0 === bf && !af && kf(ff.columnNumber) && (af = String(ff.columnNumber + 1));
          [Lf, nf] = XI(Lf, nf)
        }
        return (nf || Lf) && tf.push(EI(nf, Lf, Ef ? Number(Ef) : void 0, af ? Number(af) : void 0)), tf
      }), []);
      return uI.test(ff.message) ? If.slice(1) : If
    }

    function wI(ff) {
      return {
        frames: CI(ff)
      }
    }
    const UI = "http-request-start",
      JI = "http-request-end";
    var rI = class ff {
      constructor() {
        this.subscribers = []
      }
      subscribe(ff) {
        return this.subscribers.push(ff), {
          unsubscribe: () => this.unsubscribe(ff)
        }
      }
      unsubscribe(ff) {
        this.subscribers = this.subscribers.filter((tf => tf !== ff))
      }
      notify(ff) {
        this.subscribers.forEach((tf => tf(ff)))
      }
      first() {
        const tf = new ff,
          If = ff => {
            tf.notify(ff), bf.unsubscribe()
          },
          bf = this.subscribe(If),
          ef = tf.unsubscribe.bind(tf);
        return this.withUnsubscribeOverride(tf, ef, If)
      }
      takeWhile(tf) {
        const If = new ff,
          bf = ff => {
            tf(ff) ? If.notify(ff) : If.unsubscribe(bf)
          };
        this.subscribe(bf);
        const ef = If.unsubscribe.bind(If);
        return this.withUnsubscribeOverride(If, ef, bf)
      }
      filter(tf) {
        const If = new ff,
          bf = ff => {
            tf(ff) && If.notify(ff)
          };
        this.subscribe(bf);
        const ef = If.unsubscribe.bind(If);
        return this.withUnsubscribeOverride(If, ef, bf)
      }
      merge() {
        const tf = new ff,
          If = [];
        for (var bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
        ef.forEach((ff => {
          const bf = ff.subscribe((ff => {
            tf.notify(ff)
          }));
          If.push(bf)
        }));
        const nf = tf.unsubscribeAll.bind(tf);
        return tf.unsubscribe = () => {
          If.forEach((ff => ff.unsubscribe())), nf()
        }, tf
      }
      withUnsubscribeOverride(ff, tf, If) {
        return ff.unsubscribe = ff => {
          tf(ff), this.unsubscribe(If)
        }, ff
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let TI = function(ff) {
      return ff.TRACE = "trace", ff.DEBUG = "debug", ff.INFO = "info", ff.LOG = "log", ff.WARN = "warn", ff.ERROR = "error", ff
    }({});
    const OI = "log",
      kI = ["trace", "debug", "info", "log", "warn", "error"];
    let KI, lI = !1;
    const BI = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      QI = "Error",
      YI = ff => ff.map((ff => Qf(ff) ? mt(ff) : String(ff))).join(" ");

    function AI(ff) {
      let tf, If, bf, ef, Lf = [];
      if (hf(ff) && ff.error) tf = ff.error.message, If = ff.error.name, Lf = CI(ff.error);
      else if ((bf = vf(ff)) || Nf(ff)) {
        const {
          name: ef,
          message: Lf
        } = ff;
        If = null !== ef && void 0 !== ef ? ef : bf ? "DOMError" : "DOMException", tf = Lf ? `${If}: ${Lf}` : If
      } else mf(ff) ? (If = ff.name, tf = ff.message, Lf = CI(ff)) : (Qf(ff) || (ef = Pf(ff))) && (If = ef ? ff.constructor.name : void 0, tf = `Non-Error exception captured with keys: ${Object.keys(ff)}`);
      return [tf, If, Lf]
    }

    function SI(ff) {
      const [tf, If, bf, ef, Lf] = ff;
      let nf, Ef, af = [];
      const df = Of(tf),
        sf = EI(If, "?", bf, ef);
      return Lf || !df ? ([nf, Ef, af] = AI(null !== Lf && void 0 !== Lf ? Lf : tf), 0 === af.length && (af = [sf])) : df && ([nf, Ef] = function(ff) {
        var tf, If;
        const bf = ff.match(BI),
          ef = null !== (tf = null === bf || void 0 === bf ? void 0 : bf[1]) && void 0 !== tf ? tf : QI;
        return [null !== (If = null === bf || void 0 === bf ? void 0 : bf[2]) && void 0 !== If ? If : ff, ef]
      }(tf), af = [sf]), {
        value: nf,
        type: Ef,
        stackFrames: af
      }
    }

    function VI(ff, tf) {
      return mf(ff[0]) ? SI(ff) : {
        value: tf(ff)
      }
    }
    const jI = ff => ff.map((ff => {
      try {
        return String(ff)
      } catch (tf) {
        return ""
      }
    })).join(" ");
    var RI = class ff extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = LI, this.errorSerializer = jI
      }
      initialize() {
        var tf, If;
        const bf = this.config.consoleInstrumentation,
          ef = (null === bf || void 0 === bf ? void 0 : bf.serializeErrors) || !!(null === bf || void 0 === bf ? void 0 : bf.errorSerializer);
        this.errorSerializer = ef ? null !== (tf = null === bf || void 0 === bf ? void 0 : bf.errorSerializer) && void 0 !== tf ? tf : YI : jI;
        const Lf = null !== (If = null === bf || void 0 === bf ? void 0 : bf.disabledLevels) && void 0 !== If ? If : ff.defaultDisabledLevels,
          nf = function(ff) {
            if (KI || (KI = new rI), !lI) {
              const tf = null !== ff && void 0 !== ff ? ff : II;
              kI.forEach((ff => {
                console[ff] = function() {
                  for (var If, bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
                  KI.notify({
                    type: "console",
                    level: ff,
                    args: ef
                  }), null === (If = tf[ff]) || void 0 === If || If.apply(console, ef)
                }
              })), lI = !0
            }
            return KI
          }(this.unpatchedConsole);
        this.subscription = nf.subscribe((tf => {
          let {
            level: If,
            args: ef
          } = tf;
          if (!Lf.includes(If)) try {
            if (If !== TI.ERROR || (null === bf || void 0 === bf ? void 0 : bf.consoleErrorAsLog))
              if (If === TI.ERROR && (null === bf || void 0 === bf ? void 0 : bf.consoleErrorAsLog)) {
                const {
                  value: tf,
                  type: bf,
                  stackFrames: Lf
                } = VI(ef, this.errorSerializer);
                this.api.pushLog(tf ? [ff.consoleErrorPrefix + tf] : ef, {
                  level: If,
                  context: {
                    value: null !== tf && void 0 !== tf ? tf : "",
                    type: null !== bf && void 0 !== bf ? bf : "",
                    stackFrames: (null === Lf || void 0 === Lf ? void 0 : Lf.length) ? YI(Lf) : ""
                  }
                })
              } else this.api.pushLog(ef, {
                level: If
              });
            else {
              const {
                value: tf,
                type: If,
                stackFrames: bf
              } = VI(ef, this.errorSerializer);
              if (tf && !If && !bf) return void this.api.pushError(new Error(ff.consoleErrorPrefix + tf));
              this.api.pushError(new Error(ff.consoleErrorPrefix + tf), {
                type: If,
                stackFrames: bf
              })
            }
          } catch (nf) {
            this.logError(nf)
          }
        }))
      }
      destroy() {
        var ff;
        null === (ff = this.subscription) || void 0 === ff || ff.unsubscribe(), this.subscription = void 0
      }
    };
    RI.defaultDisabledLevels = [TI.DEBUG, TI.TRACE, TI.LOG], RI.consoleErrorPrefix = "console.error: ";
    const PI = [];
    var yI = class extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = LI
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ff) {
            const tf = window.onerror;
            window.onerror = function() {
              for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
              try {
                const {
                  value: tf,
                  type: If,
                  stackFrames: ef
                } = SI(bf), Lf = bf[4];
                if (tf) {
                  const bf = {
                    type: If,
                    stackFrames: ef
                  };
                  null != Lf && (bf.originalError = Lf), ff.pushError(new Error(tf), bf)
                }
              } finally {
                null === tf || void 0 === tf || tf.apply(window, bf)
              }
            }
          }(this.api),
          function(ff) {
            const tf = tf => {
              var If;
              let bf, ef, Lf = tf;
              if (Lf.reason) Lf = tf.reason;
              else if (null === (If = tf.detail) || void 0 === If ? void 0 : If.reason) {
                var nf;
                Lf = null === (nf = tf.detail) || void 0 === nf ? void 0 : nf.reason
              }
              let Ef = [];
              jf(Lf) ? (bf = `Non-Error promise rejection captured with value: ${String(Lf)}`, ef = "UnhandledRejection") : [bf, ef, Ef] = AI(Lf), bf && ff.pushError(new Error(bf), {
                type: ef,
                stackFrames: Ef
              })
            };
            window.addEventListener("unhandledrejection", tf), PI.push(tf)
          }(this.api)
      }
    };
    const mI = "unknown";
    var hI = class extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = LI, this.waitingForActivation = !1, this.sendViewChangedEvent = ff => {
          var tf;
          if (this.waitingForActivation || document.prerendering) return;
          const If = ff.view;
          if (If && If.name !== (null === (tf = this.notifiedView) || void 0 === tf ? void 0 : tf.name)) {
            var bf, ef, Lf;
            const ff = null !== (bf = null === (ef = this.notifiedView) || void 0 === ef ? void 0 : ef.name) && void 0 !== bf ? bf : mI;
            this.notifiedView = If, this.api.pushEvent(kt, {
              fromView: ff,
              toView: null !== (Lf = If.name) && void 0 !== Lf ? Lf : mI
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
    class vI {
      t;
      o = 0;
      i = [];
      l(ff) {
        if (ff.hadRecentInput) return;
        const tf = this.i[0],
          If = this.i.at(-1);
        this.o && tf && If && ff.startTime - If.startTime < 1e3 && ff.startTime - tf.startTime < 5e3 ? (this.o += ff.value, this.i.push(ff)) : (this.o = ff.value, this.i = [ff]), this.t?.(ff)
      }
    }
    const NI = () => {
        const ff = performance.getEntriesByType("navigation")[0];
        if (ff && ff.responseStart > 0 && ff.responseStart < performance.now()) return ff
      },
      GI = ff => {
        if ("loading" === document.readyState) return "loading";
        const tf = NI();
        if (tf) {
          if (ff < tf.domInteractive) return "loading";
          if (0 === tf.domContentLoadedEventStart || ff < tf.domContentLoadedEventStart) return "dom-interactive";
          if (0 === tf.domComplete || ff < tf.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      ZI = ff => {
        const tf = ff.nodeName;
        return 1 === ff.nodeType ? tf.toLowerCase() : tf.toUpperCase().replace(/^#/, "")
      },
      xI = ff => {
        let tf = "";
        try {
          for (; 9 !== ff?.nodeType;) {
            const If = ff,
              bf = If.id ? "#" + If.id : [ZI(If), ...Array.from(If.classList ?? []).sort()].join(".");
            if (tf.length + bf.length > 99) return tf || bf;
            if (tf = tf ? bf + ">" + tf : bf, If.id) break;
            ff = If.parentNode
          }
        } catch {}
        return tf
      },
      iI = new WeakMap;

    function MI(ff, tf) {
      let If = iI.get(tf);
      return If || (If = new WeakMap, iI.set(tf, If)), If.get(ff) || If.set(ff, new tf), If.get(ff)
    }
    let WI = -1;
    const qI = () => WI,
      gI = ff => {
        addEventListener("pageshow", (tf => {
          tf.persisted && (WI = tf.timeStamp, ff(tf))
        }), !0)
      },
      pI = (ff, tf, If, bf) => {
        let ef, Lf;
        return nf => {
          tf.value >= 0 && (nf || bf) && (Lf = tf.value - (ef ?? 0), (Lf || void 0 === ef) && (ef = tf.value, tf.delta = Lf, tf.rating = ((ff, tf) => ff > tf[1] ? "poor" : ff > tf[0] ? "needs-improvement" : "good")(tf.value, If), ff(tf)))
        }
      },
      FI = ff => {
        requestAnimationFrame((() => requestAnimationFrame((() => ff()))))
      },
      HI = () => NI()?.activationStart ?? 0;
    let fb = -1;
    const tb = new Set,
      Ib = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      bb = ff => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ff.type)
            for (const ff of tb) ff();
          isFinite(fb) || (fb = "visibilitychange" === ff.type ? ff.timeStamp : 0, removeEventListener("prerenderingchange", bb, !0))
        }
      },
      eb = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (fb = 1 / 0), fb < 0) {
          const ff = HI(),
            tf = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((tf => "hidden" === tf.name && tf.startTime >= ff))?.startTime;
          fb = tf ?? Ib(), addEventListener("visibilitychange", bb, !0), addEventListener("prerenderingchange", bb, !0), gI((() => {
            setTimeout((() => {
              fb = Ib()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return fb
          },
          onHidden(ff) {
            tb.add(ff)
          }
        }
      },
      Lb = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          If = arguments.length > 2 ? arguments[2] : void 0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ef = arguments.length > 4 ? arguments[4] : void 0,
          Lf = arguments.length > 5 ? arguments[5] : void 0,
          nf = arguments.length > 6 ? arguments[6] : void 0;
        const Ef = NI(),
          af = Ef?.navigationId || 0;
        let df = "navigate";
        return If ? df = If : qI() >= 0 ? df = "back-forward-cache" : Ef && (document.prerendering || HI() > 0 ? df = "prerender" : document.wasDiscarded ? df = "restore" : Ef.type && (df = Ef.type.replace(/_/g, "-"))), {
          name: ff,
          value: tf,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: df,
          navigationId: bf || af,
          navigationInteractionId: ef,
          navigationURL: Lf || Ef?.name,
          navigationStartTime: nf || 0
        }
      },
      nb = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const bf = ff.filter((ff => PerformanceObserver.supportedEntryTypes.includes(ff)));
          if (bf.length > 0) {
            const ff = new PerformanceObserver((ff => {
              queueMicrotask((() => {
                const If = ff.getEntries();
                bf.length > 1 && If.sort(((ff, tf) => ff.startTime + ff.duration - (tf.startTime + tf.duration))), tf(If)
              }))
            }));
            for (const tf of bf) ff.observe({
              type: tf,
              buffered: !0,
              ...If
            });
            return ff
          }
        } catch {}
      },
      Eb = ff => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ff && ff.reportSoftNavs,
      ab = (ff, tf) => {
        if (ff.set(tf.navigationId, tf), ff.size > 2) {
          const tf = ff.keys().next().value;
          void 0 !== tf && ff.delete(tf)
        }
      },
      db = ff => {
        let tf = !1;
        return () => {
          tf || (ff(), tf = !0)
        }
      };
    class cb {
      u
    }
    const sb = ff => {
        document.prerendering ? addEventListener("prerenderingchange", ff, !0) : ff()
      },
      Db = [1800, 3e3],
      zb = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = Eb(tf);
        sb((() => {
          const bf = MI(tf, cb),
            ef = eb();
          let Lf, nf = Lb("FCP");
          const Ef = nb(["paint"], (ff => {
            for (const tf of ff) "first-contentful-paint" === tf.name && (Ef.disconnect(), tf.startTime < ef.firstHiddenTime && (nf.value = Math.max(tf.startTime - HI(), 0), nf.entries.push(tf), nf.navigationId = tf.navigationId || nf.navigationId, Lf(!0)))
          }));
          Ef && (Lf = pI(ff, nf, Db, tf.reportAllChanges), gI((If => {
            nf = Lb("FCP", -1, "back-forward-cache", nf.navigationId, nf.navigationInteractionId, nf.navigationURL, qI()), Lf = pI(ff, nf, Db, tf.reportAllChanges), FI((() => {
              nf.value = performance.now() - If.timeStamp, Lf(!0)
            }))
          }))), If && nb(["soft-navigation"], (If => {
            If.forEach((If => {
              bf.u && If.navigationId && ab(bf.u, If);
              const ef = Math.max((If.presentationTime || If.paintTime || 0) - If.startTime, 0);
              nf = Lb("FCP", ef, "soft-navigation", If.navigationId, If.interactionId, If.name, If.startTime), Lf = pI(ff, nf, Db, tf.reportAllChanges), Lf(!0)
            }))
          }), tf)
        }))
      },
      ub = [.1, .25],
      Xb = ff => ff.find((ff => 1 === ff.node?.nodeType)) || ff[0];
    let ob = 0,
      Cb = 1 / 0,
      wb = 0;
    const Ub = ff => {
      for (const tf of ff) tf.interactionId && (Cb = Math.min(Cb, tf.interactionId), wb = Math.max(wb, tf.interactionId), ob = wb ? (wb - Cb) / 7 + 1 : 0)
    };
    let Jb;
    const rb = () => Jb ? ob : performance.interactionCount ?? 0;
    class Tb {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return rb() - this.h
      }
      D() {
        this.h = rb(), this.v.length = 0, this.p.clear()
      }
      S(ff) {
        const tf = this.T(),
          If = Math.min(this.v.length - 1, Math.floor(tf / 50));
        return !tf || -1 !== If || "soft-navigation" !== ff && "back-forward-cache" !== ff ? this.v[If] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ff) {
        if (this.m?.(ff), !ff.interactionId) return;
        const tf = this.v.at(-1);
        let If = this.p.get(ff.interactionId);
        if (If || this.v.length < 10 || ff.duration > tf.k) {
          if (If ? ff.duration > If.k ? (If.entries = [ff], If.k = ff.duration) : ff.duration === If.k && ff.startTime === If.entries[0].startTime && If.entries.push(ff) : (If = {
              id: ff.interactionId,
              entries: [ff],
              k: ff.duration
            }, this.p.set(If.id, If), this.v.push(If)), this.v.sort(((ff, tf) => tf.k - ff.k)), this.v.length > 10) {
            const ff = this.v.splice(10);
            for (const tf of ff) this.p.delete(tf.id)
          }
          this.M?.(If)
        }
      }
    }
    const Ob = ff => {
        const tf = "requestIdleCallback" in globalThis ? 1e3 : 0,
          If = globalThis.requestIdleCallback || setTimeout,
          bf = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ff();
        else {
          const ef = db(ff);
          let Lf = -1;
          const nf = () => {
            bf(Lf), ef()
          };
          addEventListener("visibilitychange", nf, {
            once: !0,
            capture: !0
          }), Lf = If((() => {
            removeEventListener("visibilitychange", nf, {
              capture: !0
            }), ef()
          }), {
            timeout: tf
          })
        }
      },
      kb = [200, 500],
      Kb = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = MI(tf = Object.assign({}, tf), Tb);
        let bf = [],
          ef = [],
          Lf = 0;
        const nf = new WeakMap,
          Ef = new WeakMap;
        let af = !1;
        const df = () => {
            af || (af = !0, Ob(sf))
          },
          sf = () => {
            const ff = new Set(If.v.map((ff => nf.get(ff.entries[0])))),
              tf = ef.length - 10;
            ef = ef.filter(((If, bf) => bf >= tf || ff.has(If)));
            const Ef = new Set;
            for (const If of ef) {
              const ff = Df(If.startTime, If.processingEnd);
              for (const tf of ff) Ef.add(tf)
            }
            const df = bf.length - 10;
            bf = bf.filter(((ff, tf) => Ef.has(ff) || tf >= df && ff.startTime > Lf)), af = !1
          };
        If.m = ff => {
          const If = ff.startTime + ff.duration;
          let bf;
          Lf = Math.max(Lf, ff.processingEnd);
          for (let Lf = ef.length - 1; Lf >= 0; Lf--) {
            const nf = ef[Lf];
            if (Math.abs(If - nf.renderTime) <= 8) {
              bf = nf, bf.startTime = Math.min(ff.startTime, bf.startTime), bf.processingStart = Math.min(ff.processingStart, bf.processingStart), bf.processingEnd = Math.max(ff.processingEnd, bf.processingEnd), tf.includeProcessedEventEntries && bf.entries.push(ff);
              break
            }
          }
          bf || (bf = {
            startTime: ff.startTime,
            processingStart: ff.processingStart,
            processingEnd: ff.processingEnd,
            renderTime: If,
            entries: tf.includeProcessedEventEntries ? [ff] : []
          }, ef.push(bf)), ff.interactionId && nf.set(ff, bf), df()
        }, If.M = ff => {
          if (!Ef.get(ff)) {
            const If = ff.entries.find((ff => ff.target))?.target;
            if (If) {
              const bf = tf.generateTarget?.(If) ?? xI(If);
              Ef.set(ff, bf)
            } else {
              const tf = ff.entries.find((ff => ff.targetSelector))?.targetSelector;
              tf && Ef.set(ff, tf)
            }
          }
        };
        const Df = (ff, tf) => {
          const If = [];
          for (const ef of bf)
            if (!(ef.startTime + ef.duration < ff)) {
              if (ef.startTime > tf) break;
              If.push(ef)
            } return If
        };
        nb(["long-animation-frame"], (ff => {
            bf = bf.concat(ff), df()
          }), tf),
          function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const If = eb();
            sb((() => {
              "interactionCount" in performance || Jb || (Jb = nb(["event"], Ub, {
                durationThreshold: 0
              }));
              let bf, ef = Lb("INP");
              const Lf = MI(tf, Tb),
                nf = (If, nf, Ef, af, df) => {
                  Lf.D(), ef = Lb("INP", -1, If, nf, Ef, af, df), bf = pI(ff, ef, kb, tf.reportAllChanges)
                },
                Ef = () => {
                  const ff = Lf.S(ef.navigationType);
                  ff && ff.k !== ef.value && (ef.value = ff.k, ef.entries = ff.entries, bf())
                },
                af = ff => {
                  Ef(), bf(!0), nf("soft-navigation", ff.navigationId, ff.interactionId, ff.name, ff.startTime)
                },
                df = function(ff) {
                  let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Ob((() => {
                    for (const tf of ff) "soft-navigation" !== tf.entryType ? Lf.l(tf) : af(tf);
                    Ef(), tf && bf(!0)
                  }))
                },
                sf = ["event", "first-input"];
              Eb(tf) && sf.push("soft-navigation");
              const Df = nb(sf, df, {
                ...tf,
                durationThreshold: tf.durationThreshold ?? 40
              });
              bf = pI(ff, ef, kb, tf.reportAllChanges), Df && (If.onHidden((() => {
                df(Df.takeRecords(), !0)
              })), gI((() => {
                nf("back-forward-cache", ef.navigationId, ef.navigationInteractionId, ef.navigationURL, qI())
              })))
            }))
          }((tf => {
            ff((ff => {
              if (0 === ff.entries.length) {
                const tf = ff.navigationStartTime || 0,
                  If = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ff.value,
                    loadState: GI(tf)
                  };
                return Object.assign(ff, {
                  attribution: If
                })
              }
              const tf = ff.entries[0],
                bf = nf.get(tf),
                ef = Math.max(bf.processingStart, tf.startTime),
                Lf = Math.max(tf.startTime + tf.duration, ef),
                af = Math.min(bf.processingEnd, Lf),
                df = bf.entries.sort(((ff, tf) => ff.processingStart - tf.processingStart)),
                sf = Df(tf.startTime, af),
                zf = If.p.get(tf.interactionId),
                uf = {
                  interactionTarget: Ef.get(zf),
                  interactionType: tf.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: tf.startTime,
                  nextPaintTime: Lf,
                  processedEventEntries: df,
                  longAnimationFrameEntries: sf,
                  inputDelay: ef - tf.startTime,
                  processingDuration: af - ef,
                  presentationDelay: Lf - af,
                  loadState: GI(tf.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ff => {
                const tf = ff.interactionTime,
                  If = ff.nextPaintTime;
                if (!ff.longAnimationFrameEntries?.length || !tf || !If) return;
                const bf = ff.inputDelay,
                  ef = ff.processingDuration;
                let Lf, nf, Ef = 0,
                  af = 0,
                  df = 0,
                  sf = 0;
                for (const uf of ff.longAnimationFrameEntries) {
                  af = af + uf.startTime + uf.duration - uf.styleAndLayoutStart;
                  for (const ff of uf.scripts) {
                    const If = ff.startTime + ff.duration;
                    if (If < tf) continue;
                    const df = If - Math.max(tf, ff.startTime),
                      Df = ff.duration ? df / ff.duration * ff.forcedStyleAndLayoutDuration : 0;
                    Ef += df - Df, af += Df, df > sf && (nf = ff.startTime < tf + bf ? "input-delay" : ff.startTime >= tf + bf + ef ? "presentation-delay" : "processing-duration", Lf = ff, sf = df)
                  }
                }
                const Df = ff.longAnimationFrameEntries.at(-1),
                  zf = Df ? Df.startTime + Df.duration : 0;
                zf >= tf + bf + ef && (df = If - zf), Lf && nf && (ff.longestScript = {
                  entry: Lf,
                  subpart: nf,
                  intersectingDuration: sf
                }), ff.totalScriptDuration = Ef, ff.totalStyleAndLayoutDuration = af, ff.totalPaintDuration = df, ff.totalUnattributedDuration = If - tf - Ef - af - df
              })(uf), Object.assign(ff, {
                attribution: uf
              })
            })(tf))
          }), tf)
      };
    class lb {
      m;
      u;
      l(ff) {
        this.m?.(ff)
      }
    }
    const Bb = [2500, 4e3];
    let Qb = 50;
    const Yb = [];
    nb(["resource"], (ff => {
      for (const tf of ff) Yb.push(tf), Yb.length > Qb && Yb.shift()
    }));
    const Ab = [800, 1800],
      Sb = ff => {
        document.prerendering ? sb((() => Sb(ff))) : "complete" !== document.readyState ? addEventListener("load", (() => Sb(ff)), !0) : setTimeout(ff)
      },
      Vb = "load_state",
      jb = "time_to_first_byte";
    var Rb = class {
        constructor(ff, tf) {
          this.corePushMeasurement = ff, this.webVitalConfig = tf
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ff;
          ! function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const If = MI(tf = Object.assign({}, tf), vI),
              bf = new WeakMap;
            If.t = ff => {
                if (ff?.sources?.length) {
                  const If = Xb(ff.sources),
                    ef = If?.node;
                  if (ef) {
                    const ff = tf.generateTarget?.(ef) ?? xI(ef);
                    bf.set(If, ff)
                  }
                }
              },
              function(ff) {
                let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const If = eb();
                zb(db((() => {
                  let bf, ef = Lb("CLS", 0);
                  const Lf = MI(tf, vI),
                    nf = (If, nf, Ef, af, df) => {
                      ef = Lb("CLS", 0, If, nf, Ef, af, df), Lf.o = 0, bf = pI(ff, ef, ub, tf.reportAllChanges)
                    },
                    Ef = function() {
                      let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Lf.o > ef.value && (ef.value = Lf.o, ef.entries = Lf.i), bf(ff)
                    },
                    af = ff => {
                      Ef(!0), nf("soft-navigation", ff.navigationId, ff.interactionId, ff.name, ff.startTime)
                    },
                    df = ff => {
                      for (const tf of ff) "soft-navigation" !== tf.entryType ? Lf.l(tf) : af(tf);
                      Ef()
                    },
                    sf = ["layout-shift"];
                  Eb(tf) && sf.push("soft-navigation");
                  const Df = nb(sf, df);
                  Df && (bf = pI(ff, ef, ub, tf.reportAllChanges), If.onHidden((() => {
                    df(Df.takeRecords()), bf(!0)
                  })), gI((() => {
                    nf("back-forward-cache", ef.navigationId, ef.navigationInteractionId, ef.navigationURL, qI()), FI(bf)
                  })), setTimeout(bf))
                })))
              }((tf => {
                ff((ff => {
                  let tf = {};
                  if (ff.entries.length) {
                    const If = ff.entries.reduce(((ff, tf) => ff.value > tf.value ? ff : tf));
                    if (If?.sources?.length) {
                      const ff = Xb(If.sources);
                      ff && (tf = {
                        largestShiftTarget: bf.get(ff),
                        largestShiftTime: If.startTime,
                        largestShiftValue: If.value,
                        largestShiftSource: ff,
                        largestShiftEntry: If,
                        loadState: GI(If.startTime)
                      })
                    }
                  }
                  return Object.assign(ff, {
                    attribution: tf
                  })
                })(tf))
              }), tf)
          }((ff => {
            const {
              loadState: tf,
              largestShiftValue: If,
              largestShiftTime: bf,
              largestShiftTarget: ef
            } = ff.attribution, Lf = this.buildInitialValues(ff);
            this.addIfPresent(Lf, "largest_shift_value", If), this.addIfPresent(Lf, "largest_shift_time", bf);
            const nf = this.buildInitialContext(ff);
            this.addIfPresent(nf, Vb, tf), this.addIfPresent(nf, "largest_shift_target", ef), this.pushMeasurement(Lf, nf)
          }), {
            reportAllChanges: null === (ff = this.webVitalConfig) || void 0 === ff ? void 0 : ff.reportAllChanges
          })
        }
        measureFCP() {
          var ff;
          ! function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const If = MI(tf = Object.assign({}, tf), cb);
            Eb(tf) && (If.u = new Map), zb((tf => {
              ff((ff => {
                let tf = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ff.value,
                  loadState: GI(qI())
                };
                if ("soft-navigation" !== ff.navigationType) {
                  if (ff.entries.length) {
                    const If = NI(),
                      bf = ff.entries.at(-1);
                    if (If) {
                      const ef = If.responseStart,
                        Lf = If.activationStart || 0,
                        nf = Math.max(0, ef - Lf);
                      tf = {
                        timeToFirstByte: nf,
                        firstByteToFCP: ff.value - nf,
                        loadState: GI(ff.entries[0].startTime),
                        navigationEntry: If,
                        fcpEntry: bf
                      }
                    }
                  }
                } else {
                  const bf = If.u?.get(ff.navigationId);
                  bf && (tf = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ff.value,
                    loadState: "complete",
                    navigationEntry: bf
                  })
                }
                return Object.assign(ff, {
                  attribution: tf
                })
              })(tf))
            }), tf)
          }((ff => {
            const {
              firstByteToFCP: tf,
              timeToFirstByte: If,
              loadState: bf
            } = ff.attribution, ef = this.buildInitialValues(ff);
            this.addIfPresent(ef, "first_byte_to_fcp", tf), this.addIfPresent(ef, jb, If);
            const Lf = this.buildInitialContext(ff);
            this.addIfPresent(Lf, Vb, bf), this.pushMeasurement(ef, Lf)
          }), {
            reportAllChanges: null === (ff = this.webVitalConfig) || void 0 === ff ? void 0 : ff.reportAllChanges
          })
        }
        measureINP() {
          var ff;
          Kb((ff => {
            var tf;
            const {
              interactionTime: If,
              presentationDelay: bf,
              inputDelay: ef,
              processingDuration: Lf,
              nextPaintTime: nf,
              loadState: Ef,
              interactionTarget: af,
              interactionType: df,
              totalScriptDuration: sf,
              totalStyleAndLayoutDuration: Df,
              totalPaintDuration: zf,
              totalUnattributedDuration: uf,
              longestScript: Xf
            } = ff.attribution, of = this.buildInitialValues(ff);
            this.addIfPresent(of, "interaction_time", If), this.addIfPresent(of, "presentation_delay", bf), this.addIfPresent(of, "input_delay", ef), this.addIfPresent(of, "processing_duration", Lf), this.addIfPresent(of, "next_paint_time", nf), this.addNumberIfDefined(of, "total_script_duration", sf), this.addNumberIfDefined(of, "total_style_and_layout_duration", Df), this.addNumberIfDefined(of, "total_paint_duration", zf), this.addNumberIfDefined(of, "total_unattributed_duration", uf), this.addNumberIfDefined(of, "longest_script_intersecting_duration", null === Xf || void 0 === Xf ? void 0 : Xf.intersectingDuration);
            const Cf = this.buildInitialContext(ff);
            this.addIfPresent(Cf, Vb, Ef), this.addIfPresent(Cf, "interaction_target", af), this.addIfPresent(Cf, "interaction_type", df), this.addIfPresent(Cf, "longest_script_subpart", null === Xf || void 0 === Xf ? void 0 : Xf.subpart), this.addIfPresent(Cf, "longest_script_invoker_type", null === Xf || void 0 === Xf ? void 0 : Xf.entry.invokerType), (null === (tf = this.webVitalConfig) || void 0 === tf ? void 0 : tf.trackAttributionSources) && (this.addIfPresent(Cf, "longest_script_invoker", null === Xf || void 0 === Xf ? void 0 : Xf.entry.invoker), this.addIfPresent(Cf, "longest_script_source_url", null === Xf || void 0 === Xf ? void 0 : Xf.entry.sourceURL), this.addIfPresent(Cf, "longest_script_source_function_name", null === Xf || void 0 === Xf ? void 0 : Xf.entry.sourceFunctionName), this.addIfPresent(Cf, "longest_script_source_char_position", void 0 !== (null === Xf || void 0 === Xf ? void 0 : Xf.entry.sourceCharPosition) ? String(Xf.entry.sourceCharPosition) : void 0)), this.pushMeasurement(of, Cf)
          }), {
            reportAllChanges: null === (ff = this.webVitalConfig) || void 0 === ff ? void 0 : ff.reportAllChanges
          })
        }
        measureLCP() {
          var ff;
          ! function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (tf = Object.assign({}, tf)).resourceBufferSize && (Qb = tf.resourceBufferSize);
            const If = MI(tf, lb),
              bf = new WeakMap;
            Eb(tf) && (If.u = new Map), If.m = ff => {
                const If = ff.element;
                if (If) {
                  const ef = tf.generateTarget?.(If) ?? xI(If);
                  bf.set(ff, ef)
                } else ff.id && bf.set(ff, `#${ff.id}`)
              },
              function(ff) {
                let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  If = !1;
                const bf = Eb(tf);
                sb((() => {
                  let ef, Lf = eb(),
                    nf = Lb("LCP");
                  const Ef = MI(tf, lb),
                    af = (bf, Ef, af, df, sf) => {
                      nf = Lb("LCP", -1, bf, Ef, af, df, sf), ef = pI(ff, nf, Bb, tf.reportAllChanges), If = !1, "soft-navigation" === bf && (Lf = eb(!0))
                    },
                    df = ff => {
                      Ef.u && ff.navigationId && ab(Ef.u, ff), If || ef(!0), af("soft-navigation", ff.navigationId, ff.interactionId, ff.name, ff.startTime);
                      const tf = ff.getLargestInteractionContentfulPaint?.();
                      tf && sf([tf])
                    },
                    sf = ff => {
                      tf.reportAllChanges || bf || (ff = ff.slice(-1));
                      for (const tf of ff) {
                        if (!tf) continue;
                        if ("soft-navigation" === tf.entryType) {
                          df(tf);
                          continue
                        }
                        let ff = 0,
                          If = [],
                          bf = tf.startTime;
                        if ("largest-contentful-paint" === tf.entryType) ff = Math.max(tf.startTime - HI(), 0), Ef.l(tf), If = [tf];
                        else if ("interaction-contentful-paint" === tf.entryType) {
                          const ef = tf;
                          if (!nf.navigationId) continue;
                          if ("interactionId" in ef && ef.interactionId != nf.navigationInteractionId) continue;
                          bf = ef.largestContentfulPaint?.renderTime || 0, ff = Math.max(bf - tf.startTime, 0), ef.largestContentfulPaint && (Ef.l(ef.largestContentfulPaint), If = [ef.largestContentfulPaint])
                        }
                        bf < Lf.firstHiddenTime && (nf.value = ff, nf.entries = If, ef())
                      }
                    },
                    Df = ["largest-contentful-paint"];
                  bf && Df.push("interaction-contentful-paint", "soft-navigation");
                  const zf = nb(Df, sf);
                  if (zf) {
                    ef = pI(ff, nf, Bb, tf.reportAllChanges);
                    const Lf = ["keydown", "click", "visibilitychange"],
                      Ef = ff => {
                        if (ff.isTrusted && !If) {
                          const ff = nf.id;
                          Ob((() => {
                            if (!If) {
                              if (!bf) {
                                zf.disconnect();
                                for (const ff of Lf) removeEventListener(ff, Ef, {
                                  capture: !0
                                })
                              }
                              ff === nf.id && (If = !0, ef(!0))
                            }
                          }))
                        }
                      };
                    for (const ff of Lf) addEventListener(ff, Ef, {
                      capture: !0
                    });
                    gI((bf => {
                      af("back-forward-cache", nf.navigationId, nf.navigationInteractionId, nf.navigationURL, qI()), ef = pI(ff, nf, Bb, tf.reportAllChanges), FI((() => {
                        nf.value = performance.now() - bf.timeStamp, If = !0, ef(!0)
                      }))
                    }))
                  }
                }))
              }((tf => {
                ff((ff => {
                  let tf = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ff.value
                  };
                  if (ff.entries.length) {
                    const ef = ff.entries.at(-1),
                      Lf = ff => ff.name === ef.url && (ff.requestStart || ff.startTime) <= ef.startTime,
                      nf = ef.url && (Yb.findLast(Lf) || performance.getEntriesByType("resource").findLast(Lf));
                    let Ef;
                    tf.target = bf.get(ef), tf.lcpEntry = ef, ef.url && (tf.url = ef.url), nf && (tf.lcpResourceEntry = nf);
                    let af = 0,
                      df = 0;
                    if ("soft-navigation" !== ff.navigationType ? (Ef = NI(), af = Ef?.activationStart ?? 0, df = Ef?.responseStart ?? 0) : (af = ff.navigationStartTime || 0, Ef = If.u?.get(ff.navigationId)), Ef) {
                      const If = Math.max(0, df - af),
                        bf = Math.max(If, nf ? (nf.requestStart || nf.startTime) - af : 0),
                        ef = Math.min(ff.value, Math.max(bf, nf ? nf.responseEnd - af : 0));
                      tf = {
                        ...tf,
                        timeToFirstByte: If,
                        resourceLoadDelay: bf - If,
                        resourceLoadDuration: ef - bf,
                        elementRenderDelay: ff.value - ef,
                        navigationEntry: Ef
                      }
                    }
                  }
                  return Object.assign(ff, {
                    attribution: tf
                  })
                })(tf))
              }), tf)
          }((ff => {
            var tf;
            const {
              elementRenderDelay: If,
              resourceLoadDelay: bf,
              resourceLoadDuration: ef,
              timeToFirstByte: Lf,
              target: nf,
              url: Ef,
              lcpResourceEntry: af
            } = ff.attribution, df = this.buildInitialValues(ff);
            this.addIfPresent(df, "element_render_delay", If), this.addIfPresent(df, "resource_load_delay", bf), this.addIfPresent(df, "resource_load_duration", ef), this.addIfPresent(df, jb, Lf);
            const sf = this.buildInitialContext(ff);
            this.addIfPresent(sf, "element", nf), (null === (tf = this.webVitalConfig) || void 0 === tf ? void 0 : tf.trackAttributionSources) && (this.addIfPresent(sf, "resource_url", Ef), this.addIfPresent(sf, "resource_delivery_type", null === af || void 0 === af ? void 0 : af.deliveryType), this.addIfPresent(sf, "resource_initiator_type", null === af || void 0 === af ? void 0 : af.initiatorType)), this.pushMeasurement(df, sf)
          }), {
            reportAllChanges: null === (ff = this.webVitalConfig) || void 0 === ff ? void 0 : ff.reportAllChanges
          })
        }
        measureTTFB() {
          var ff;
          ! function(ff) {
            ! function(ff) {
              let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const If = Eb(tf);
              let bf = Lb("TTFB"),
                ef = pI(ff, bf, Ab, tf.reportAllChanges);
              Sb((() => {
                const Lf = NI();
                if (Lf) {
                  const nf = Lf.responseStart;
                  bf.value = Math.max(nf - HI(), 0), bf.entries = [Lf], ef(!0), gI((() => {
                    bf = Lb("TTFB", 0, "back-forward-cache", bf.navigationId, bf.navigationInteractionId, bf.navigationURL, qI()), ef = pI(ff, bf, Ab, tf.reportAllChanges), ef(!0)
                  })), If && nb(["soft-navigation"], (If => {
                    If.forEach((If => {
                      If.navigationId && (bf = Lb("TTFB", 0, "soft-navigation", If.navigationId, If.interactionId, If.name, If.startTime), bf.entries = [If], ef = pI(ff, bf, Ab, tf.reportAllChanges), ef(!0))
                    }))
                  }), tf)
                }
              }))
            }((tf => {
              ff((ff => {
                const tf = ff.entries[0];
                let If = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: tf
                };
                if (ff.entries.length && tf instanceof PerformanceNavigationTiming) {
                  const bf = tf.activationStart || 0,
                    ef = Math.max((tf.workerStart || tf.fetchStart || 0) - bf, 0),
                    Lf = Math.max(tf.domainLookupStart - bf, 0),
                    nf = Math.max(tf.connectStart - bf, 0),
                    Ef = Math.max(tf.connectEnd - bf, 0);
                  If = {
                    waitingDuration: ef,
                    cacheDuration: Lf - ef,
                    dnsDuration: nf - Lf,
                    connectionDuration: Ef - nf,
                    requestDuration: ff.value - Ef,
                    navigationEntry: tf
                  }
                }
                return Object.assign(ff, {
                  attribution: If
                })
              })(tf))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ff => {
            const {
              dnsDuration: tf,
              connectionDuration: If,
              requestDuration: bf,
              waitingDuration: ef,
              cacheDuration: Lf
            } = ff.attribution, nf = this.buildInitialValues(ff);
            this.addIfPresent(nf, "dns_duration", tf), this.addIfPresent(nf, "connection_duration", If), this.addIfPresent(nf, "request_duration", bf), this.addIfPresent(nf, "waiting_duration", ef), this.addIfPresent(nf, "cache_duration", Lf);
            const Ef = this.buildInitialContext(ff);
            this.pushMeasurement(nf, Ef)
          }), {
            reportAllChanges: null === (ff = this.webVitalConfig) || void 0 === ff ? void 0 : ff.reportAllChanges
          })
        }
        buildInitialValues(ff) {
          return {
            [ff.name.toLowerCase()]: ff.value,
            delta: ff.delta
          }
        }
        buildInitialContext(ff) {
          var tf;
          const If = null !== (tf = It("com.grafana.faro.lastNavigationId", Hf)) && void 0 !== tf ? tf : mI;
          return {
            id: ff.id,
            rating: ff.rating,
            navigation_type: ff.navigationType,
            navigation_entry_id: If
          }
        }
        pushMeasurement(ff, tf) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ff
          }, {
            context: tf
          })
        }
        addIfPresent(ff, tf, If) {
          If && (ff[tf] = If)
        }
        addNumberIfDefined(ff, tf, If) {
          void 0 !== If && (ff[tf] = If)
        }
      },
      Pb = class extends eI {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = LI
        }
        initialize() {
          this.logDebug("Initializing"), new Rb(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const yb = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function mb() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const tf of ff)
        if ("traceparent" === tf.name) {
          if (!yb.test(tf.description)) continue;
          const [, ff, If] = tf.description.split("-");
          if (null != ff && null != If) return {
            traceId: ff,
            spanId: If
          };
          break
        }
    }

    function hb(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: If,
        monoNow: bf
      } = tf;
      return Math.min(If, If - (bf - ff))
    }

    function vb(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [If, bf] of Object.entries(tf)) {
        const tf = ff[If];
        return null != tf && (Af(bf) ? bf.includes(tf) : tf === bf)
      }
      return !0
    }

    function Nb(ff) {
      const {
        connectEnd: tf,
        connectStart: If,
        decodedBodySize: bf,
        domainLookupEnd: ef,
        domainLookupStart: Lf,
        duration: nf,
        encodedBodySize: Ef,
        fetchStart: af,
        initiatorType: df,
        name: sf,
        nextHopProtocol: Df,
        redirectEnd: zf,
        redirectStart: uf,
        renderBlockingStatus: Xf,
        requestStart: of,
        responseEnd: Cf,
        responseStart: wf,
        responseStatus: Uf,
        secureConnectionStart: Jf,
        transferSize: rf,
        workerStart: Tf
      } = ff;
      return {
        name: sf,
        httpHost: Zb(sf),
        duration: xb(nf),
        tcpHandshakeTime: xb(tf - If),
        dnsLookupTime: xb(ef - Lf),
        tlsNegotiationTime: xb(tf - Jf),
        responseStatus: xb(Uf),
        redirectTime: xb(zf - uf),
        requestTime: xb(wf - of),
        responseTime: xb(Cf - wf),
        fetchTime: xb(Cf - af),
        serviceWorkerTime: xb(Tf > 0 ? af - Tf : 0),
        decodedBodySize: xb(bf),
        encodedBodySize: xb(Ef),
        cacheHitStatus: function() {
          let ff = "fullLoad";
          0 === rf ? bf > 0 && (ff = "cache") : null != Uf ? 304 === Uf && (ff = "conditionalFetch") : Ef > 0 && rf < Ef && (ff = "conditionalFetch");
          return ff
        }(),
        renderBlockingStatus: xb(Xf),
        protocol: Df,
        initiatorType: df,
        visibilityState: document.visibilityState,
        ttfb: xb(wf - of),
        transferSize: xb(rf)
      }
    }

    function Gb(ff) {
      const {
        activationStart: tf,
        domComplete: If,
        domContentLoadedEventEnd: bf,
        domContentLoadedEventStart: ef,
        domInteractive: Lf,
        fetchStart: nf,
        loadEventEnd: Ef,
        loadEventStart: af,
        responseStart: df,
        type: sf
      } = ff, Df = function() {
        var ff;
        return null != (null === (ff = performance.timing) || void 0 === ff ? void 0 : ff.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return zt(zt({}, Nb(ff)), {}, {
        pageLoadTime: xb(If - nf),
        documentParsingTime: xb(Df ? Lf - Df : null),
        domProcessingTime: xb(If - Lf),
        domContentLoadHandlerTime: xb(bf - ef),
        onLoadTime: xb(Ef - af),
        ttfb: xb(Math.max(df - (null !== tf && void 0 !== tf ? tf : 0), 0)),
        type: sf
      })
    }

    function Zb(ff) {
      try {
        return new URL(ff).host || mI
      } catch (tf) {
        return mI
      }
    }

    function xb(ff) {
      return null == ff ? mI : "number" === typeof ff ? Math.round(ff > 0 ? ff : 0).toString() : ff.toString()
    }
    const ib = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Mb(ff, tf, If, bf, ef, Lf, nf) {
      try {
        var Ef = ff[Lf](nf),
          af = Ef.value
      } catch (ff) {
        return void If(ff)
      }
      Ef.done ? tf(af) : Promise.resolve(af).then(bf, ef)
    }

    function Wb(ff) {
      return function() {
        var tf = this,
          If = arguments;
        return new Promise((function(bf, ef) {
          var Lf = ff.apply(tf, If);

          function nf(ff) {
            Mb(Lf, bf, ef, nf, Ef, "next", ff)
          }

          function Ef(ff) {
            Mb(Lf, bf, ef, nf, Ef, "throw", ff)
          }
          nf(void 0)
        }))
      }
    }
    const qb = new rI;
    var gb = class extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = LI
      }
      initialize() {
        var ff = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let tf = !1;
        const If = () => {
          ! function(ff) {
            if ("complete" === document.readyState) ff();
            else {
              const tf = () => {
                "complete" === document.readyState && (ff(), document.removeEventListener("readystatechange", tf))
              };
              document.addEventListener("readystatechange", tf)
            }
          }(Wb((function*() {
            if (tf) return;
            const If = ff.api.pushEvent,
              {
                faroNavigationId: bf
              } = yield function(ff) {
                let tf;
                const If = new Promise((ff => {
                  tf = ff
                }));
                return new PerformanceObserver((If => {
                  var bf;
                  const [ef] = If.getEntries();
                  if (null == ef || pf(ef.name)) return;
                  const Lf = ef.toJSON();
                  let nf = mb(null === Lf || void 0 === Lf ? void 0 : Lf.serverTiming);
                  const Ef = null !== (bf = It("com.grafana.faro.lastNavigationId", Hf)) && void 0 !== bf ? bf : mI,
                    af = zt(zt({}, Gb(Lf)), {}, {
                      faroNavigationId: Jt(),
                      faroPreviousNavigationId: Ef
                    });
                  bt("com.grafana.faro.lastNavigationId", af.faroNavigationId, Hf), ff("faro.performance.navigation", af, void 0, {
                    spanContext: nf,
                    timestampOverwriteMs: hb(Lf.startTime)
                  }), tf(af)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), If
              }(If);
            tf || null == bf || function(ff, tf, If, bf) {
              const ef = bf.trackResources;
              new PerformanceObserver((bf => {
                const Lf = bf.getEntries(),
                  nf = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Ef of Lf) {
                  if (pf(Ef.name)) continue;
                  null === If || void 0 === If || If.notify({
                    type: "resource"
                  });
                  const bf = Ef.toJSON();
                  let Lf = mb(null === bf || void 0 === bf ? void 0 : bf.serverTiming);
                  (null == ef && vb(bf, ib) || ef) && tf("faro.performance.resource", zt(zt({}, Nb(bf)), {}, {
                    faroNavigationId: ff,
                    faroResourceId: Jt()
                  }), void 0, {
                    spanContext: Lf,
                    timestampOverwriteMs: hb(bf.startTime, nf)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(bf, If, qb, ff.config)
          })))
        };
        this.cancelInitialization = () => {
          tf = !0, document.removeEventListener("prerenderingchange", If)
        }, document.prerendering ? document.addEventListener("prerenderingchange", If, {
          once: !0
        }) : If()
      }
      destroy() {
        var ff;
        null === (ff = this.cancelInitialization) || void 0 === ff || ff.call(this), this.cancelInitialization = void 0
      }
    };
    const pb = "data-faro-user-action-name",
      Fb = pb.replace(/-name$/, "-timeout"),
      Hb = 1e3;

    function fe(ff) {
      return `data-${(ff.startsWith("data-")?ff.slice(5):ff).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function te(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mt;
      if (void 0 === ff) return tf;
      let bf = NaN;
      try {
        bf = "string" === typeof ff && "" === ff.trim() ? NaN : Number(ff)
      } catch (ef) {}
      return !Number.isFinite(bf) || bf <= 0 ? (If(`initialActivityTimeout must be a finite number greater than zero; using ${tf} ms`), tf) : bf > 1e3 ? (If(`initialActivityTimeout cannot exceed ${Hb} ms; clamping to the maximum`), Hb) : bf
    }

    function Ie(ff, tf, If) {
      return void 0 !== ff && window.clearTimeout(ff), window.setTimeout((() => {
        tf()
      }), If)
    }

    function be(ff) {
      return ff.type === JI
    }
    let ee, Le;

    function ne() {
      return ee || (ee = new rI), Le || (Le = new MutationObserver(((ff, tf) => {
        ee.notify({
          type: "dom-mutation"
        })
      })), Le.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), ee
    }
    const Ee = "fetch",
      ae = "xhr";
    let de, ce, se, De, ze = !1;

    function ue() {
      if (de) return de;

      function ff(ff) {
        de.notify({
          type: UI,
          request: ff
        })
      }

      function tf(ff) {
        de.notify({
          type: JI,
          request: ff
        })
      }
      return de = new rI, ze || (! function(ff) {
        let {
          onRequestEnd: tf,
          onRequestStart: If
        } = ff;
        se || (se = window.fetch);
        window.fetch = function() {
          var ff, bf;
          const ef = null !== (ff = Ff(arguments[0])) && void 0 !== ff ? ff : "",
            Lf = pf(ef),
            nf = (null !== (bf = arguments[1]) && void 0 !== bf ? bf : {}).method,
            Ef = Jt();
          return Lf || If({
            url: ef,
            method: nf,
            requestId: Ef,
            apiType: Ee
          }), se.apply(this, arguments).then((ff => (Lf || tf({
            url: ef,
            method: nf,
            requestId: Ef,
            apiType: Ee
          }), ff))).catch((ff => {
            throw Lf || tf({
              url: ef,
              method: nf,
              requestId: Ef,
              apiType: Ee
            }), ff
          }))
        }
      }({
        onRequestStart: ff,
        onRequestEnd: tf
      }), function(ff) {
        let {
          onRequestStart: tf,
          onRequestEnd: If
        } = ff;
        ce || (ce = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ff = arguments[1],
            bf = pf(ff),
            ef = arguments[0],
            Lf = Jt();
          this.addEventListener("loadstart", (function() {
            bf || tf({
              url: ff,
              method: ef,
              requestId: Lf,
              apiType: ae
            })
          })), this.addEventListener("load", (function() {
            bf || If({
              url: ff,
              method: ef,
              requestId: Lf,
              apiType: ae
            })
          })), this.addEventListener("error", (function() {
            bf || If({
              url: ff,
              method: ef,
              requestId: Lf,
              apiType: ae
            })
          })), this.addEventListener("abort", (function() {
            bf || If({
              url: ff,
              method: ef,
              requestId: Lf,
              apiType: ae
            })
          })), ce.apply(this, arguments)
        }
      }({
        onRequestStart: ff,
        onRequestEnd: tf
      }), ze = !0), de
    }
    let Xe, oe = !1;
    let Ce = function(ff) {
      return ff[ff.Started = 0] = "Started", ff[ff.Halted = 1] = "Halted", ff[ff.Cancelled = 2] = "Cancelled", ff[ff.Ended = 3] = "Ended", ff
    }({});
    var we = class {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ff, this.logDebug = tf, this.initialActivityTimeout = If, this.http = ue(), this.dom = ne(), this.perf = (De || (De = new rI), oe || (Xe = qb.subscribe((ff => {
          "resource" === ff.type && De.notify({
            type: "resource-entry"
          })
        })), oe = !0), De), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new rI).merge(this.http, this.dom, this.perf).takeWhile((() => [Ce.Started, Ce.Halted].includes(this.userAction.getState()))).filter((ff => !!(this.userAction.getState() !== Ce.Halted || be(ff) && this.runningRequests.has(ff.request.requestId)))).subscribe((ff => {
          (function(ff) {
            return ff.type === UI
          })(ff) && this.runningRequests.set(ff.request.requestId, ff.request), be(ff) && this.runningRequests.delete(ff.request.requestId), be(ff) ? this.userAction.getState() === Ce.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ff => [Ce.Ended, Ce.Cancelled].includes(ff))).first().subscribe((() => this.cleanup())), this.startupTid = Ie(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Ce.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Ce.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ie(this.haltTid, (() => {
          this.userAction.getState() === Ce.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ff, tf;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ff = this.allMonitorsSub) || void 0 === ff || ff.unsubscribe(), null === (tf = this.stateSub) || void 0 === tf || tf.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ff) {
        void 0 !== ff && window.clearTimeout(ff)
      }
    };

    function Ue(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mt;
      var If;
      const {
        api: bf,
        config: ef,
        internalLogger: Lf
      } = ff, nf = te(null === (If = ef.userActionsInstrumentation) || void 0 === If ? void 0 : If.initialActivityTimeout, 100, tf);
      return {
        processUserEvent: function(ff) {
          var tf, If;
          const Lf = null !== (tf = null === (If = ef.userActionsInstrumentation) || void 0 === If ? void 0 : If.dataAttributeName) && void 0 !== tf ? tf : pb,
            nf = ff.target;
          if (!(nf instanceof Element)) return;
          const Ef = function(ff, tf) {
              let If = ff;
              for (; If;) {
                if (If.hasAttribute(tf)) return If;
                If = If.parentElement
              }
              return null
            }(nf, fe(Lf)),
            af = function(ff, tf) {
              if (!ff) return;
              const If = function(ff) {
                  return fe(ff).slice(5).replace(/-(.)/g, ((ff, tf) => tf.toUpperCase()))
                }(tf),
                bf = ff.dataset;
              for (const ef in bf)
                if (ef === If) return bf[ef]
            }(Ef, Lf);
          if (!Ef || !af) return;
          const df = function(ff, tf) {
            const If = ff.getAttribute(function(ff) {
              const tf = fe(ff);
              return tf.endsWith("-name") ? `${tf.slice(0,-5)}-timeout` : `${tf}-timeout`
            }(tf));
            return null === If ? void 0 : Number(If)
          }(Ef, Lf);
          bf.startUserAction(af, {}, {
            triggerName: ff.type,
            initialActivityTimeout: df
          })
        },
        processUserActionStarted: function(ff, If) {
          const bf = ff,
            ef = te(If, nf, tf);
          new we(bf, Lf.debug, ef).attach()
        }
      }
    }
    const Je = "user_action_start",
      re = {
        Normal: "normal",
        Critical: "critical"
      };
    var Te = class {
        constructor() {
          this.buffer = []
        }
        addItem(ff) {
          this.buffer.push(ff)
        }
        flushBuffer(ff) {
          if (Yf(ff))
            for (const tf of this.buffer) ff(tf);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Oe = class extends rI {
        constructor(ff) {
          let {
            name: tf,
            parentId: If,
            trigger: bf,
            transports: ef,
            attributes: Lf,
            trackUserActionsExcludeItem: nf,
            importance: Ef = re.Normal,
            pushEvent: af
          } = ff;
          super(), this.name = tf, this.attributes = Lf, this.id = Jt(), this.trigger = bf, this.parentId = null !== If && void 0 !== If ? If : this.id, this.trackUserActionsExcludeItem = nf, this.importance = Ef, this._pushEvent = af, this._itemBuffer = new Te, this._transports = ef, this._state = 0, this._start()
        }
        addItem(ff) {
          return 0 === this._state && (this._itemBuffer.addItem(ff), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Xt(), this._startTimeMono = ot())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ff => {
            this._transports.execute(ff)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ff = Xt(),
            tf = ot() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ff => {
            if (function(ff, tf) {
                return (null === tf || void 0 === tf ? void 0 : tf(ff)) || "measurement" === ff.type && "web-vitals" === ff.payload.type
              }(ff, this.trackUserActionsExcludeItem)) return void this._transports.execute(ff);
            const tf = tI(tI({}, ff), {}, {
              payload: tI(tI({}, ff.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(tf)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", tI({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ff.toString(),
            userActionDuration: tf.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, ht(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ff => (ff.action = {
              id: this.id,
              name: this.name
            }, ff)
          })
        }
        getState() {
          return this._state
        }
      };
    const ke = new rI;

    function Ke(ff, tf) {
      return !!ff && (0 === (null === ff || void 0 === ff ? void 0 : ff.getState()) && (ff.addItem(tf), !0))
    }
    var le = class extends eI {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = LI
        }
        initialize() {
          const {
            processUserEvent: ff,
            processUserActionStarted: tf
          } = Ue(of, (ff => this.logWarn(ff)));
          this._processUserEvent = ff, this._processKeydown = tf => {
            [" ", "Enter"].includes(tf.key) && ff(tf)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ke.subscribe((ff => {
            let {
              type: If,
              userAction: bf,
              initialActivityTimeout: ef
            } = ff;
            "user_action_start" === If && tf(bf, ef)
          }))
        }
        destroy() {
          var ff;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ff = this._userActionSub) || void 0 === ff || ff.unsubscribe()
        }
      },
      Be = class extends eI {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = LI, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ff) {
          const tf = {
            blockedURI: ff.blockedURI,
            columnNumber: ff.columnNumber,
            disposition: ff.disposition,
            documentURI: ff.documentURI,
            effectiveDirective: ff.effectiveDirective,
            lineNumber: ff.lineNumber,
            originalPolicy: ff.originalPolicy,
            referrer: ff.referrer,
            sample: ff.sample,
            sourceFile: ff.sourceFile,
            statusCode: ff.statusCode,
            violatedDirective: ff.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", ht(tf))
        }
      };
    var Qe = class extends rI {
      constructor(ff, tf) {
        var If, bf, ef, Lf;
        super(), this._tracking = !1, this.eventsObservable = ff, this._options = {
          inactivityMs: null !== (If = null === tf || void 0 === tf ? void 0 : tf.inactivityMs) && void 0 !== If ? If : 100,
          drainTimeoutMs: null !== (bf = null === tf || void 0 === tf ? void 0 : tf.drainTimeoutMs) && void 0 !== bf ? bf : 1e4,
          isOperationStart: null !== (ef = null === tf || void 0 === tf ? void 0 : tf.isOperationStart) && void 0 !== ef ? ef : () => {},
          isOperationEnd: null !== (Lf = null === tf || void 0 === tf ? void 0 : tf.isOperationEnd) && void 0 !== Lf ? Lf : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ff => {
          var tf;
          this._lastEventTime = ot(), null === (tf = this._currentEvents) || void 0 === tf || tf.push(ff);
          const If = this._options.isOperationStart(ff);
          var bf;
          If && (null === (bf = this._activeOperations) || void 0 === bf || bf.set(If, !0));
          const ef = this._options.isOperationEnd(ff);
          var Lf;
          ef && (null === (Lf = this._activeOperations) || void 0 === Lf || Lf.delete(ef));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = ot(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ff;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ff = this.hasActiveOperations() ? ot() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ff
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ye(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ye(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ff) {
        ff && clearTimeout(ff)
      }
    };

    function Ye(ff, tf, If) {
      return ff && clearTimeout(ff), ff = setTimeout((() => {
        tf()
      }), If)
    }
    let Ae;
    const Se = new Set,
      Ve = new Map;
    let je, Re, Pe, ye, me, he, ve, Ne, Ge = !1;
    var Ze = class extends eI {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = LI
      }
      initialize() {
        const ff = ue(),
          tf = ne(),
          If = function() {
            function ff(ff, tf) {
              const If = null !== tf && void 0 !== tf ? tf : location.href;
              If !== Re && (je.notify({
                type: "url-change",
                from: Re,
                to: If,
                trigger: ff
              }), Re = If)
            }
            if (je || (je = new rI, Re = location.href), !Ge)
              if ("navigation" in window && "NavigateEvent" in window) {
                ve = tf => {
                  try {
                    const If = null === tf || void 0 === tf ? void 0 : tf.destination;
                    (null === If || void 0 === If ? void 0 : If.sameDocument) && "string" === typeof If.url && ff("navigate", If.url)
                  } catch (If) {}
                }, window.navigation.addEventListener("navigate", ve);
                const tf = window.NavigateEvent;
                tf && tf.prototype && "function" === typeof tf.prototype.intercept && (Ne || (Ne = tf.prototype.intercept), tf.prototype.intercept = function(tf) {
                  try {
                    const tf = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      If = null === this || void 0 === this ? void 0 : this.destination;
                    tf && If && !1 === If.sameDocument && "string" === typeof If.url && ff("navigate-intercept", If.url)
                  } catch (If) {}
                  return Ne.call(this, tf)
                }), Ge = !0
              } else Pe || (Pe = window.history.pushState), window.history.pushState = function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                const ef = Pe.apply(window.history, If);
                return ff("pushState"), ef
              }, ye || (ye = window.history.replaceState), window.history.replaceState = function() {
                for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
                const ef = ye.apply(window.history, If);
                return ff("replaceState"), ef
              }, me = () => ff("popstate"), he = () => ff("hashchange"), window.addEventListener("popstate", me), window.addEventListener("hashchange", he), Ge = !0;
            return je
          }(),
          bf = (ef = ["pointerdown", "keydown"], Ae || (Ae = new rI), ef.forEach((ff => {
            if (!Se.has(ff)) {
              const tf = () => {
                Ae.notify({
                  type: "interaction",
                  name: ff
                })
              };
              window.addEventListener(ff, tf), Se.add(ff), Ve.set(ff, tf)
            }
          })), Ae);
        var ef;
        const Lf = new Qe((new rI).merge(ff, tf, If), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ff => function(ff) {
            return ff.type === UI
          }(ff) ? ff.request.requestId : void 0,
          isOperationEnd: ff => function(ff) {
            return ff.type === JI
          }(ff) ? ff.request.requestId : void 0
        });
        Lf.filter((ff => "tracking-ended" === ff.message)).subscribe((ff => {
          var tf, If;
          if ((null === (tf = ff.events) || void 0 === tf ? void 0 : tf.some((ff => "url-change" === ff.type))) && (null === (If = ff.events) || void 0 === If ? void 0 : If.some((ff => "dom-mutation" === ff.type)))) {
            var bf;
            const tf = null === (bf = ff.events) || void 0 === bf ? void 0 : bf.find((ff => "url-change" === ff.type));
            of.api.pushEvent("faro.navigation", {
              fromUrl: null === tf || void 0 === tf ? void 0 : tf.from,
              toUrl: null === tf || void 0 === tf ? void 0 : tf.to,
              sameDocument: String(!0),
              duration: ff.duration
            })
          }
        })), bf.subscribe((() => {
          Lf.startTracking()
        }))
      }
    };

    function xe() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const tf = [new le, new yI, new Pb, new nI, new hI, new Ze];
      return !1 !== ff.enablePerformanceInstrumentation && tf.unshift(new gb), !1 !== ff.enableContentSecurityPolicyInstrumentation && tf.push(new Be), !1 !== ff.captureConsole && tf.push(new RI), tf
    }
    var ie = If(8855);
    let Me, We;

    function qe() {
      const ff = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Me === ff && We || (We = new ie.UAParser(ff).getResult(), Me = ff), We
    }
    const ge = () => {
        const {
          browser: ff,
          os: tf,
          ua: If
        } = qe(), {
          name: bf,
          version: ef
        } = ff, {
          name: Lf,
          version: nf
        } = tf, Ef = navigator.language, af = If.includes("Mobi"), df = function() {
          if (!bf || !ef) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== bf && void 0 !== bf ? bf : mI,
            version: null !== ef && void 0 !== ef ? ef : mI,
            os: `${null!==Lf&&void 0!==Lf?Lf:mI} ${null!==nf&&void 0!==nf?nf:mI}`,
            userAgent: null !== If && void 0 !== If ? If : mI,
            language: null !== Ef && void 0 !== Ef ? Ef : mI,
            mobile: af,
            brands: null !== df && void 0 !== df ? df : mI,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      pe = () => {
        const {
          name: ff,
          version: tf
        } = qe().os;
        if (!ff && !tf) return {};
        const If = {};
        return ff && (If.name = ff), tf && (If.version = tf), {
          os: If
        }
      };

    function Fe(ff) {
      var tf, If, bf;
      return {
        id: null !== (tf = null === (If = of.config) || void 0 === If || null === (If = If.sessionTracking) || void 0 === If || null === (bf = If.generateSessionId) || void 0 === bf ? void 0 : bf.call(If)) && void 0 !== tf ? tf : Jt(),
        attributes: ff
      }
    }
    const He = () => ({
      sdk: {
        name: "faro-web",
        version: LI
      }
    });
    var fL = class extends bI {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let tL = function(ff) {
      return ff.EXCEPTION = "exception", ff.LOG = "log", ff.MEASUREMENT = "measurement", ff.TRACE = "trace", ff.EVENT = "event", ff
    }({});
    const IL = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function bL(ff, tf) {
      var If, bf;
      if (void 0 === tf) return ff;
      if (void 0 === ff) return {
        resourceSpans: tf
      };
      const ef = null === (If = ff.resourceSpans) || void 0 === If ? void 0 : If[0];
      if (void 0 === ef) return ff;
      const Lf = (null === ef || void 0 === ef ? void 0 : ef.scopeSpans) || [],
        nf = (null === tf || void 0 === tf || null === (bf = tf[0]) || void 0 === bf ? void 0 : bf.scopeSpans) || [];
      return tI(tI({}, ff), {}, {
        resourceSpans: [tI(tI({}, ef), {}, {
          scopeSpans: [...Lf, ...nf]
        })]
      })
    }

    function eL(ff) {
      let tf = {
        meta: {}
      };
      return void 0 !== ff[0] && (tf.meta = ff[0].meta), ff.forEach((ff => {
        switch (ff.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const If = IL[ff.type],
              bf = tf[If];
            tf = tI(tI({}, tf), {}, {
              [If]: void 0 === bf ? [ff.payload] : [...bf, ff.payload]
            });
            break
          }
          case "trace":
            tf = tI(tI({}, tf), {}, {
              traces: bL(tf.traces, ff.payload.resourceSpans)
            })
        }
      })), tf
    }
    var LL = class extends fL {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ff, this.name = "@grafana/faro-web-sdk:transport-console", this.version = LI
      }
      send(ff) {
        var tf;
        return this.unpatchedConsole[null !== (tf = this.options.level) && void 0 !== tf ? tf : TI.DEBUG]("New event", eL([ff]))
      }
    };
    const nL = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      EL = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      aL = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      dL = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      cL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      sL = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function DL(ff) {
      let {
        weekday: tf,
        day: If,
        month: bf,
        year: ef,
        hour: Lf,
        minute: nf,
        second: Ef
      } = ff;
      if (ef < 1900 || If < 1 || Lf > 23 || nf > 59 || Ef > 60) return;
      const af = 60 === Ef,
        df = new Date(0);
      return df.setUTCFullYear(ef, bf, If), df.setUTCHours(Lf, nf, af ? 59 : Ef, 0), df.getUTCDay() === tf && df.getUTCDate() === If && df.getUTCMonth() === bf && df.getUTCFullYear() === ef && df.getUTCHours() === Lf && df.getUTCMinutes() === nf && df.getUTCSeconds() === (af ? 59 : Ef) ? df.getTime() + (af ? 1e3 : 0) : void 0
    }
    var zL = class {
      constructor(ff) {
        this.options = ff, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ff = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const tf = this.sequence++;
        let If = !1;
        return {
          deliver: function() {
            var If = Wb((function*(If) {
              const bf = ff.options.getNow();
              let ef, Lf = 0;
              for (;;) {
                var nf, Ef, af;
                const df = ff.options.retry.maxAttempts - Lf,
                  sf = yield ff.runAttempt((() => If(df, ff.unloading)), Lf > 0);
                if (Lf += sf.attemptsMade, "success" === sf.kind) return {
                  kind: "success",
                  attempts: Lf,
                  elapsedTimeMs: ff.options.getNow() - bf
                };
                if (ef = sf.failure, "terminal" === sf.kind || ff.unloading) return {
                  kind: "terminal",
                  attempts: Lf,
                  elapsedTimeMs: ff.options.getNow() - bf,
                  failure: ef
                };
                if (Lf >= ff.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Lf,
                  elapsedTimeMs: ff.options.getNow() - bf,
                  failure: ef,
                  reason: "retries-exhausted"
                };
                if (null != sf.retryAfterMs && sf.retryAfterMs > ff.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Lf,
                  elapsedTimeMs: ff.options.getNow() - bf,
                  failure: ef,
                  reason: "retry-after-too-long"
                };
                const Df = Math.min(null !== (nf = sf.retryAfterMs) && void 0 !== nf ? nf : ff.options.retry.initialBackoffMs * Math.pow(ff.options.retry.backoffMultiplier, Lf - 1), ff.options.retry.maxBackoffMs);
                if (null === (Ef = (af = ff.options).onRetry) || void 0 === Ef || Ef.call(af, Df, Lf + 1), yield ff.waitForTurn(tf, Df)) {
                  const tf = ff.options.retry.maxAttempts - Lf,
                    ef = yield ff.runAttempt((() => If(tf, !0)));
                  return Lf += ef.attemptsMade, {
                    kind: "success" === ef.kind ? "success" : "terminal",
                    attempts: Lf,
                    elapsedTimeMs: ff.options.getNow() - bf,
                    failure: "success" === ef.kind ? void 0 : ef.failure
                  }
                }
              }
            }));
            return function(ff) {
              return If.apply(this, arguments)
            }
          }(),
          release: () => {
            If || (If = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ff = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const tf of ff) tf.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((If, bf) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const tf = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ff().then((ff => {
                tf(), If(ff)
              }), (ff => {
                tf(), bf(ff)
              }))
            },
            isRedelivery: tf
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ff = this.options.getNow(),
            tf = this.attemptQueue.findIndex((tf => {
              let {
                isRedelivery: If
              } = tf;
              return this.unloading || !If || ff >= this.nextSendAt
            }));
          if (tf < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ff)));
          const [If] = this.attemptQueue.splice(tf, 1);
          If.isRedelivery && !this.unloading && (this.nextSendAt = ff + 1), If.run()
        }
      }
      waitForTurn(ff, tf) {
        const If = Math.min(tf * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((tf => {
          this.waiting.push({
            sequence: ff,
            readyAt: this.options.getNow() + If,
            resolve: tf
          }), this.waiting.sort(((ff, tf) => ff.readyAt === tf.readyAt ? ff.sequence - tf.sequence : ff.readyAt - tf.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ff = this.waiting[0],
          tf = ff.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const tf = this.waiting.indexOf(ff);
          tf >= 0 && this.waiting.splice(tf, 1), ff.resolve(!1), this.scheduleNext()
        }), Math.max(0, tf - this.options.getNow()))
      }
    };

    function uL(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if ({}.hasOwnProperty.call(ff, bf)) {
            if (tf.includes(bf)) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.includes(If) || {}.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function XL(ff) {
      const {
        size: tf,
        concurrency: If
      } = ff, bf = [];
      let ef = 0;
      const Lf = () => {
        if (ef < If && bf.length) {
          const {
            producer: ff,
            resolve: tf,
            reject: If
          } = bf.shift();
          ef++, ff().then((ff => {
            ef--, Lf(), tf(ff)
          }), (ff => {
            ef--, Lf(), If(ff)
          }))
        }
      };
      return {
        add: ff => {
          if (bf.length + ef >= tf) throw new Error("Task buffer full");
          return new Promise(((tf, If) => {
            bf.push({
              producer: ff,
              resolve: tf,
              reject: If
            }), Lf()
          }))
        }
      }
    }
    const oL = ["headers"],
      CL = ["keepalive", "signal"],
      wL = new Set([408, 425, 429, 500, 502, 503, 504]),
      UL = new Set([429, 503]);
    let JL = 0,
      rL = 0;
    var TL = class extends Error {};
    var OL = class extends fL {
      constructor(ff) {
        var tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf;
        super(), this.options = ff, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = LI, this.pendingCustomSends = 0, this.getNow = null !== (tf = ff.getNow) && void 0 !== tf ? tf : Date.now, this.requestTimeoutMs = null !== (If = ff.requestTimeoutMs) && void 0 !== If ? If : 1e4, this.compressionEnabled = null !== (bf = ff.requestCompression) && void 0 !== bf && bf && "undefined" !== typeof CompressionStream, ff.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new zL({
          bufferSize: null !== (ef = ff.bufferSize) && void 0 !== ef ? ef : 30,
          concurrency: null !== (Lf = ff.concurrency) && void 0 !== Lf ? Lf : 5,
          retry: {
            maxAttempts: null !== (nf = null === (Ef = ff.retry) || void 0 === Ef ? void 0 : Ef.maxAttempts) && void 0 !== nf ? nf : 3,
            initialBackoffMs: null !== (af = null !== (df = null === (sf = ff.retry) || void 0 === sf ? void 0 : sf.initialBackoffMs) && void 0 !== df ? df : ff.defaultRateLimitBackoffMs) && void 0 !== af ? af : 1e3,
            maxBackoffMs: null !== (Df = null === (zf = ff.retry) || void 0 === zf ? void 0 : zf.maxBackoffMs) && void 0 !== Df ? Df : 3e4,
            backoffMultiplier: null !== (uf = null === (Xf = ff.retry) || void 0 === Xf ? void 0 : Xf.backoffMultiplier) && void 0 !== uf ? uf : 2
          },
          getNow: this.getNow,
          getRandom: null !== (of = ff.getRandom) && void 0 !== of ? of : Math.random,
          onRetry: (ff, tf) => {
            this.logDebug(`Retrying failed request after ${ff}ms. Attempt ${tf}.`)
          }
        }), this.customPromiseBuffer = XL({
          size: null !== (Cf = ff.bufferSize) && void 0 !== Cf ? Cf : 30,
          concurrency: null !== (wf = ff.concurrency) && void 0 !== wf ? wf : 5
        }), this.defaultPromiseBuffer = {
          add: ff => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ff);
            const tf = this.deliveryQueue.reserve();
            if (!tf) throw new Error("Task buffer full");
            return this.runBufferedTask(tf, ff)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ff => {
          ff.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ff) {
        var tf = this;
        return Wb((function*() {
          const If = tf.promiseBuffer;
          if (If !== tf.defaultPromiseBuffer || If.add !== tf.defaultBufferAdd) {
            tf.pendingCustomSends++;
            try {
              yield If.add((() => tf.deliver(ff)))
            } catch (bf) {
              tf.logError("Permanent delivery failure", {
                error: bf,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              tf.pendingCustomSends--
            }
          } else yield tf.deliver(ff)
        }))()
      }
      runBufferedTask(ff, tf) {
        return Wb((function*() {
          let If;
          try {
            return yield ff.deliver(Wb((function*() {
              return If = yield tf(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), If
          } finally {
            ff.release()
          }
        }))()
      }
      deliver(ff) {
        var tf = this;
        return Wb((function*() {
          const If = tf.deliveryQueue.reserve();
          if (If) try {
            const bf = yield tf.prepareRequest(ff), ef = yield If.deliver(((ff, If) => tf.performAttempt(bf, ff, If)));
            "terminal" === ef.kind && tf.logError("retries-exhausted" === ef.reason ? "Delivery retries exhausted" : "Permanent delivery failure", zt(zt({}, ef.failure), {}, {
              reason: ef.reason,
              attempts: ef.attempts,
              elapsedTimeMs: ef.elapsedTimeMs
            }))
          } catch (bf) {
            tf.logError("Permanent delivery failure", {
              error: bf,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            If.release()
          } else tf.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ff;
        return [this.options.url].concat(null !== (ff = this.config.ignoreUrls) && void 0 !== ff ? ff : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ff) {
        var tf = this;
        return Wb((function*() {
          var If, bf;
          const ef = eL(ff),
            Lf = null === (If = ef.meta.session) || void 0 === If ? void 0 : If.id,
            nf = JSON.stringify(ef),
            Ef = null !== (bf = tf.options.requestOptions) && void 0 !== bf ? bf : {},
            {
              headers: af = {}
            } = Ef,
            df = uL(Ef, oL),
            {
              keepalive: sf,
              signal: Df
            } = df,
            zf = uL(df, CL),
            uf = {};
          for (const [ff, tf] of Object.entries(af)) uf[ff] = "function" === typeof tf ? yield tf(): tf;
          let Xf = nf,
            of = function(ff) {
              return "undefined" === typeof TextEncoder ? ff.length : (new TextEncoder).encode(ff).byteLength
            }(nf);
          const Cf = {};
          return tf.compressionEnabled && (Xf = yield tf.compress(nf), of = Xf.size, Cf["Content-Encoding"] = "gzip"), {
            bodySize: of,
            sessionId: Lf,
            requestInit: zt({
              method: "POST",
              headers: zt(zt(zt(zt(zt({
                "Content-Type": "application/json"
              }, Cf), uf), tf.options.apiKey ? {
                "x-api-key": tf.options.apiKey
              } : {}), Lf ? {
                "x-faro-session-id": Lf
              } : {}), {}, {
                "Idempotency-Key": Jt(20)
              }),
              body: Xf
            }, zf)
          }
        }))()
      }
      performAttempt(ff, tf, If) {
        var bf = this;
        return Wb((function*() {
          var ef;
          const Lf = null === (ef = bf.options.requestOptions) || void 0 === ef ? void 0 : ef.signal;
          if (null === Lf || void 0 === Lf ? void 0 : Lf.aborted) return {
            kind: "terminal",
            failure: {
              error: Lf.reason
            },
            attemptsMade: 0
          };
          let nf = 0;
          try {
            var Ef;
            const ef = yield bf.fetchWithKeepaliveFallback(ff.requestInit, ff.bodySize, !!If || (null === (Ef = bf.options.requestOptions) || void 0 === Ef ? void 0 : Ef.keepalive), tf, (() => nf++));
            if (bf.handleResponse(ef, ff.sessionId), ef.status >= 200 && ef.status < 300) return {
              kind: "success",
              attemptsMade: nf
            };
            const Lf = {
              status: ef.status
            };
            return !wL.has(ef.status) || If ? {
              kind: "terminal",
              failure: Lf,
              attemptsMade: nf
            } : {
              kind: "retry",
              failure: Lf,
              attemptsMade: nf,
              retryAfterMs: UL.has(ef.status) ? bf.getRetryAfterDelayMs(ef) : void 0
            }
          } catch (af) {
            const ff = {
              error: af
            };
            return (null === Lf || void 0 === Lf ? void 0 : Lf.aborted) || !bf.isFetchNetworkError(af) || If ? {
              kind: "terminal",
              failure: ff,
              attemptsMade: nf
            } : {
              kind: "retry",
              failure: ff,
              attemptsMade: nf
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ff, tf, If, bf, ef) {
        var Lf = this;
        return Wb((function*() {
          const nf = Lf.getNow(),
            Ef = Lf.reserveKeepalive(tf, If);
          try {
            return yield Lf.fetchWithTimeout(zt(zt({}, ff), {}, {
              keepalive: Ef.keepalive
            }), Lf.requestTimeoutMs, ef)
          } catch (df) {
            var af;
            if (Ef.keepalive && bf > 1 && Lf.isFetchNetworkError(df) && !(df instanceof TL) && !(null === (af = Lf.options.requestOptions) || void 0 === af || null === (af = af.signal) || void 0 === af ? void 0 : af.aborted)) {
              Lf.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const tf = Lf.requestTimeoutMs - (Lf.getNow() - nf);
              return Lf.fetchWithTimeout(zt(zt({}, ff), {}, {
                keepalive: !1
              }), tf, ef)
            }
            throw df
          } finally {
            Ef.release()
          }
        }))()
      }
      fetchWithTimeout(ff, tf, If) {
        var bf = this;
        return Wb((function*() {
          var ef;
          const Lf = null === (ef = bf.options.requestOptions) || void 0 === ef ? void 0 : ef.signal;
          if (bf.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return If(), fetch(bf.options.url, zt(zt({}, ff), {}, {
            signal: Lf
          }));
          if (tf <= 0) throw new TL("Request timed out");
          const nf = new AbortController,
            Ef = () => nf.abort(null === Lf || void 0 === Lf ? void 0 : Lf.reason);
          null === Lf || void 0 === Lf || Lf.addEventListener("abort", Ef, {
            once: !0
          });
          let af = !1;
          const df = setTimeout((() => {
            af = !0, nf.abort()
          }), tf);
          try {
            return If(), yield fetch(bf.options.url, zt(zt({}, ff), {}, {
              signal: nf.signal
            }))
          } catch (sf) {
            if (af && !(null === Lf || void 0 === Lf ? void 0 : Lf.aborted)) throw new TL("Request timed out");
            throw sf
          } finally {
            clearTimeout(df), null === Lf || void 0 === Lf || Lf.removeEventListener("abort", Ef)
          }
        }))()
      }
      getRetryAfterDelayMs(ff) {
        const tf = ff.headers.get("Retry-After");
        if (!tf) return;
        if (/^\d+$/.test(tf)) {
          const ff = 1e3 * Number(tf);
          return Number.isFinite(ff) ? ff : Number.POSITIVE_INFINITY
        }
        const If = this.getNow(),
          bf = function(ff, tf) {
            const If = nL.exec(ff);
            if (If) {
              const [, ff, tf, bf, ef, Lf, nf, Ef] = If;
              return DL({
                weekday: dL.indexOf(ff),
                day: Number(tf),
                month: sL.indexOf(bf),
                year: Number(ef),
                hour: Number(Lf),
                minute: Number(nf),
                second: Number(Ef)
              })
            }
            const bf = EL.exec(ff);
            if (bf) {
              const [, ff, If, nf, Ef, af, df, sf] = bf, Df = new Date(tf);
              if (Number.isNaN(Df.getTime())) return;
              const zf = Df.getUTCFullYear();
              let uf = 100 * Math.floor(zf / 100) + Number(Ef);
              uf < zf && (uf += 100);
              const Xf = sL.indexOf(nf),
                of = {
                  month: Xf,
                  day: Number(If),
                  hour: Number(af),
                  minute: Number(df),
                  second: Number(sf),
                  millisecond: 0
                },
                Cf = {
                  month: Df.getUTCMonth(),
                  day: Df.getUTCDate(),
                  hour: Df.getUTCHours(),
                  minute: Df.getUTCMinutes(),
                  second: Df.getUTCSeconds(),
                  millisecond: Df.getUTCMilliseconds()
                };
              return (uf > zf + 50 || uf === zf + 50 && (Lf = Cf, ((ef = of).month - Lf.month || ef.day - Lf.day || ef.hour - Lf.hour || ef.minute - Lf.minute || ef.second - Lf.second || ef.millisecond - Lf.millisecond) > 0)) && (uf -= 100), DL({
                weekday: cL.indexOf(ff),
                day: Number(If),
                month: Xf,
                year: uf,
                hour: Number(af),
                minute: Number(df),
                second: Number(sf)
              })
            }
            var ef, Lf;
            const nf = aL.exec(ff);
            if (!nf) return;
            const [, Ef, af, df, sf, Df, zf, uf, Xf] = nf;
            return DL({
              weekday: dL.indexOf(Ef),
              day: Number(null !== df && void 0 !== df ? df : sf),
              month: sL.indexOf(af),
              year: Number(Xf),
              hour: Number(Df),
              minute: Number(zf),
              second: Number(uf)
            })
          }(tf, If);
        return null == bf ? void 0 : Math.max(0, bf - If)
      }
      reserveKeepalive(ff, tf) {
        if (!1 === tf || ff > 6e4 || JL + ff > 6e4 || rL >= 9) return {
          keepalive: !1,
          release: Mt
        };
        JL += ff, rL++;
        let If = !1;
        return {
          keepalive: !0,
          release: () => {
            If || (If = !0, JL -= ff, rL--)
          }
        }
      }
      handleResponse(ff, tf) {
        202 === ff.status && "invalid" === ff.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), tf), ff.text().catch(Mt)
      }
      isFetchNetworkError(ff) {
        return ff instanceof TypeError || ff instanceof TL || ff instanceof DOMException && "AbortError" === ff.name
      }
      compress(ff) {
        return Wb((function*() {
          const tf = [],
            If = new ReadableStream({
              start(tf) {
                tf.enqueue((new TextEncoder).encode(ff)), tf.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ff,
              value: bf
            } = yield If.read();
            if (ff) return new Blob(tf);
            tf.push(bf)
          }
        }))()
      }
      extendFaroSession(ff, tf, If) {
        var bf, ef;
        const Lf = ff.sessionTracking;
        if (!(null === Lf || void 0 === Lf ? void 0 : Lf.enabled)) return void tf("Session expired.");
        const {
          fetchUserSession: nf,
          storeUserSession: Ef
        } = it(Lf), af = null === (bf = this.metas.value.session) || void 0 === bf ? void 0 : bf.id, df = null === (ef = nf()) || void 0 === ef ? void 0 : ef.sessionId;
        If && If === af && If === df ? (Vt({
          fetchUserSession: nf,
          storeUserSession: Ef
        })({
          forceSessionExtend: !0
        }), tf("Session expired; created new session.")) : tf("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const kL = () => {
      const ff = window.k6;
      return {
        k6: zt({
          isK6Browser: !0
        }, (null === ff || void 0 === ff ? void 0 : ff.testRunId) && {
          testRunId: null === ff || void 0 === ff ? void 0 : ff.testRunId
        })
      }
    };
    let KL, lL;

    function BL() {
      let {
        generatePageId: ff,
        initialPageMeta: tf
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const If = location.href;
        return Yf(ff) && KL !== If && (KL = If, lL = ff(location)), {
          page: zt(zt({
            url: If
          }, lL ? {
            id: lL
          } : {}), tf)
        }
      }
    }

    function QL() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : II,
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const If = qt;
      return tf > 0 && (If.error = tf >= 1 ? function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        ff.error(`${If.prefix}\n`, ...bf)
      } : Mt, If.warn = tf >= 2 ? function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        ff.warn(`${If.prefix}\n`, ...bf)
      } : Mt, If.info = tf >= 3 ? function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        ff.info(`${If.prefix}\n`, ...bf)
      } : Mt, If.debug = tf >= 4 ? function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        ff.debug(`${If.prefix}\n`, ...bf)
      } : Mt), If
    }
    const YL = "faro",
      AL = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      SL = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function VL(ff) {
      var tf, If, ef, Lf, nf, Ef;
      const af = [],
        sf = QL(ff.unpatchedConsole, ff.internalLoggerLevel);
      ff.transports ? ((ff.url || ff.apiKey) && sf.error('if "transports" is defined, "url" and "apiKey" should not be defined'), af.push(...ff.transports)) : ff.url ? af.push(new OL({
        url: ff.url,
        apiKey: ff.apiKey,
        requestCompression: ff.requestCompression
      })) : sf.error('either "url" or "transports" must be defined');
      const {
        dedupe: Df = !0,
        eventDomain: zf = bf,
        globalObjectKey: uf = YL,
        instrumentations: Xf = xe(),
        internalLoggerLevel: of = gt,
        isolate: Cf = !1,
        logArgsSerializer: wf = jI,
        metas: Uf = RL(ff),
        paused: Jf = !1,
        preventGlobalExposure: rf = !1,
        unpatchedConsole: Tf = II,
        url: Of,
        experimental: kf
      } = ff, Kf = uL(ff, SL), lf = null !== (tf = null === kf || void 0 === kf ? void 0 : kf.trackNavigation) && void 0 !== tf && tf, Bf = {
        dataAttributeName: fe(null !== (If = null === (ef = ff.userActionsInstrumentation) || void 0 === ef ? void 0 : ef.dataAttributeName) && void 0 !== If ? If : pb),
        excludeItem: null === (Lf = ff.userActionsInstrumentation) || void 0 === Lf ? void 0 : Lf.excludeItem,
        initialActivityTimeout: te(null === (nf = ff.userActionsInstrumentation) || void 0 === nf ? void 0 : nf.initialActivityTimeout, 100, (ff => sf.warn(ff)))
      };
      return zt(zt({}, Kf), {}, {
        batching: zt(zt({}, AL), ff.batching),
        dedupe: Df,
        globalObjectKey: uf,
        instrumentations: jL(Xf, ff),
        internalLoggerLevel: of,
        isolate: Cf,
        logArgsSerializer: wf,
        metas: Uf,
        parseStacktrace: wI,
        paused: Jf,
        preventGlobalExposure: rf,
        transports: af,
        unpatchedConsole: Tf,
        eventDomain: zf,
        ignoreUrls: [...null !== (Ef = ff.ignoreUrls) && void 0 !== Ef ? Ef : [], ...Of ? [Of] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: zt(zt(zt({}, df), ff.sessionTracking), PL({
          trackGeolocation: ff.trackGeolocation,
          sessionTracking: ff.sessionTracking
        })),
        userActionsInstrumentation: Bf,
        experimental: {
          trackNavigation: lf
        }
      })
    }

    function jL(ff, tf) {
      let {
        experimental: If
      } = tf;
      var bf;
      const ef = null !== (bf = null === If || void 0 === If ? void 0 : If.trackNavigation) && void 0 !== bf && bf;
      return ff.filter((ff => !("@grafana/faro-web-sdk:instrumentation-navigation" === ff.name && !ef)))
    }

    function RL(ff) {
      var tf, If, bf;
      const {
        page: ef,
        generatePageId: Lf
      } = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.pageTracking) && void 0 !== tf ? tf : {}, nf = [ge, pe, BL({
        generatePageId: Lf,
        initialPageMeta: ef
      }), ...null !== (If = ff.metas) && void 0 !== If ? If : [], He];
      return Qf(null === (bf = window) || void 0 === bf ? void 0 : bf.k6) ? [...nf, kL] : nf
    }

    function PL(ff) {
      let {
        trackGeolocation: tf,
        sessionTracking: If
      } = ff;
      var bf;
      const ef = {};
      return lf(tf) && (ef.geoLocationTrackingEnabled = tf), qf(ef) ? {} : {
        session: zt(zt({}, null !== (bf = null === If || void 0 === If ? void 0 : If.session) && void 0 !== bf ? bf : {}), {}, {
          overrides: ef
        })
      }
    }
    const yL = new WeakSet;

    function mL(ff) {
      return yL.add(ff), ff
    }

    function hL(ff, tf) {
      if (ff.capture) return mL(ff.capture(tf));
      const If = mL(ff.value);
      return null === tf || void 0 === tf || tf(), If
    }

    function vL(ff) {
      const tf = `__faroBundleId_${ff}`,
        If = null === sf || void 0 === sf ? void 0 : sf[tf];
      if ("string" === typeof If && "" !== If) return If;
      const bf = "undefined" !== typeof window ? window[tf] : void 0;
      return "string" === typeof bf && "" !== bf ? bf : void 0
    }

    function NL(ff) {
      var tf, If;
      const bf = ff.config.app.name,
        ef = bf ? function(ff) {
          return null === sf || void 0 === sf ? void 0 : sf[`__faroGitHash_${ff}`]
        }(bf) : void 0,
        Lf = {
          sdk: {
            version: LI,
            name: "faro"
          },
          app: tI({
            bundleId: bf && vL(bf)
          }, void 0 !== ef ? {
            gitHash: ef
          } : {})
        },
        nf = null === (tf = ff.config.sessionTracking) || void 0 === tf ? void 0 : tf.session;
      nf && ff.api.setSession(nf), ff.config.app && (Lf.app = tI(tI({}, ff.config.app), Lf.app)), ff.config.user && (Lf.user = ff.config.user), ff.config.view && (Lf.view = ff.config.view), ff.metas.add(Lf, ...null !== (If = ff.config.metas) && void 0 !== If ? If : [])
    }
    var GL = class {
      constructor(ff, tf) {
        var If, bf;
        this.signalBuffer = [], this.itemLimit = null !== (If = null === tf || void 0 === tf ? void 0 : tf.itemLimit) && void 0 !== If ? If : 50, this.sendTimeout = null !== (bf = null === tf || void 0 === tf ? void 0 : tf.sendTimeout) && void 0 !== bf ? bf : 250, this.paused = (null === tf || void 0 === tf ? void 0 : tf.paused) || !1, this.sendFn = ff, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ff) {
        this.paused || (this.signalBuffer.push(ff), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ff) {
        const tf = new Map;
        return ff.forEach((ff => {
          const If = JSON.stringify(ff.meta);
          let bf = tf.get(If);
          bf = void 0 === bf ? [ff] : [...bf, ff], tf.set(If, bf)
        })), Array.from(tf.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ff = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ff).forEach(this.sendFn)
        } catch (tf) {
          throw this.signalBuffer = [...ff, ...this.signalBuffer], this.trimBufferToLimit(), tf
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function ZL(ff, tf, If, bf) {
      var ef;
      tf.debug("Initializing transports");
      const Lf = [];
      let nf = [];
      const Ef = ff => {
        let tf = ff;
        for (const bf of nf) {
          const ff = tf.map(bf).filter(Boolean);
          if (0 === ff.length) return [];
          tf = xL(ff, If)
        }
        return tf
      };
      let af;
      (null === (ef = If.batching) || void 0 === ef ? void 0 : ef.enabled) && (af = new GL((ff => {
        const If = Ef(ff);
        if (0 !== If.length)
          for (const bf of Lf) tf.debug(`Transporting item using ${bf.name}\n`, If), bf.isBatched() && bf.send(If)
      }), {
        sendTimeout: If.batching.sendTimeout,
        itemLimit: If.batching.itemLimit,
        paused: If.paused
      }));
      return {
        add: function() {
          tf.debug("Adding transports");
          for (var ef = arguments.length, nf = new Array(ef), Ef = 0; Ef < ef; Ef++) nf[Ef] = arguments[Ef];
          nf.forEach((ef => {
            tf.debug(`Adding "${ef.name}" transport`), Lf.some((ff => ff === ef)) ? tf.warn(`Transport ${ef.name} is already added`) : (ef.unpatchedConsole = ff, ef.internalLogger = tf, ef.config = If, ef.metas = bf, Lf.push(ef))
          }))
        },
        addBeforeSendHooks: function() {
          tf.debug("Adding beforeSendHooks\n", nf);
          for (var ff = arguments.length, If = new Array(ff), bf = 0; bf < ff; bf++) If[bf] = arguments[bf];
          If.forEach((ff => {
            ff && nf.push(ff)
          }))
        },
        getBeforeSendHooks: () => [...nf],
        execute: ff => {
          var ef;
          if (!If.paused && Zt(bf).shouldCapture()) {
            if (Df = ff.meta, !yL.has(Df)) {
              var nf, df, sf;
              const tf = null === (nf = bf.value.session) || void 0 === nf ? void 0 : nf.id,
                ef = hL(bf);
              if (If.paused) return;
              const Lf = tI({}, ff.meta);
              (null === (df = Lf.session) || void 0 === df ? void 0 : df.id) === tf && (null === (sf = ef.session) || void 0 === sf ? void 0 : sf.id) !== tf && (void 0 === ef.session ? delete Lf.session : Lf.session = ef.session), ff = tI(tI({}, ff), {}, {
                meta: mL(Lf)
              })
            }
            var Df;
            (null === (ef = If.batching) || void 0 === ef ? void 0 : ef.enabled) && (null === af || void 0 === af || af.addItem(ff)), (ff => {
              var bf;
              if ((null === (bf = If.batching) || void 0 === bf ? void 0 : bf.enabled) && Lf.every((ff => ff.isBatched()))) return;
              const [ef] = Ef([ff]);
              if (void 0 !== ef)
                for (const Ef of Lf) {
                  var nf;
                  tf.debug(`Transporting item using ${Ef.name}\n`, ef), Ef.isBatched() ? (null === (nf = If.batching) || void 0 === nf ? void 0 : nf.enabled) || Ef.send([ef]) : Ef.send(ef)
                }
            })(ff)
          }
        },
        isPaused: () => If.paused,
        pause: () => {
          tf.debug("Pausing transports"), null === af || void 0 === af || af.pause(), If.paused = !0
        },
        remove: function() {
          tf.debug("Removing transports");
          for (var ff = arguments.length, If = new Array(ff), bf = 0; bf < ff; bf++) If[bf] = arguments[bf];
          If.forEach((ff => {
            tf.debug(`Removing "${ff.name}" transport`);
            const If = Lf.indexOf(ff); - 1 !== If ? Lf.splice(If, 1) : tf.warn(`Transport "${ff.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ff = arguments.length, If = new Array(ff), bf = 0; bf < ff; bf++) If[bf] = arguments[bf];
          tf.debug("Removing beforeSendHooks"), nf = nf.filter((ff => !If.includes(ff)))
        },
        get transports() {
          return [...Lf]
        },
        unpause: () => {
          tf.debug("Unpausing transports"), null === af || void 0 === af || af.start(), If.paused = !1
        }
      }
    }

    function xL(ff, tf) {
      if (tf.preserveOriginalError)
        for (const If of ff) "exception" === If.type && delete If.payload.originalError;
      return ff
    }
    let iL = II;

    function ML(ff) {
      var tf;
      return iL = null !== (tf = ff.unpatchedConsole) && void 0 !== tf ? tf : iL, iL
    }
    let WL, qL = qt;

    function gL(ff, tf) {
      return qL = QL(ff, tf.internalLoggerLevel), qL
    }

    function pL(ff) {
      let {
        internalLogger: tf,
        config: If,
        metas: bf,
        transports: ef,
        tracesApi: Lf,
        userActionsApi: nf
      } = ff;
      var Ef;
      tf.debug("Initializing exceptions API");
      let af = null;
      WL = null !== (Ef = If.parseStacktrace) && void 0 !== Ef ? Ef : WL;
      const df = ff => {
          tf.debug("Changing stacktrace parser"), WL = null !== ff && void 0 !== ff ? ff : WL
        },
        {
          ignoreErrors: sf = [],
          preserveOriginalError: Df
        } = If;
      return df(If.parseStacktrace), {
        changeStacktraceParser: df,
        getStacktraceParser: () => WL,
        pushError: function(ff) {
          let {
            skipDedupe: Ef,
            stackFrames: df,
            type: zf,
            context: uf,
            spanContext: Xf,
            timestampOverwriteMs: of,
            originalError: Cf,
            fingerprint: wf,
            fatal: Uf
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ff, tf) {
              const {
                message: If,
                name: bf,
                stack: ef
              } = tf;
              return Lf = ff, nf = If + " " + bf + " " + ef, Lf.some((ff => Of(ff) ? nf.includes(ff) : !!nf.match(ff)));
              var Lf, nf
            }(sf, null !== Cf && void 0 !== Cf ? Cf : ff)) try {
            var Jf, rf;
            if (!Zt(bf).shouldCapture()) return;
            const sf = ht(tI(tI({}, function(ff) {
                let tf = ff.cause;
                mf(tf) ? tf = ff.cause.toString() : null !== tf && (Qf(ff.cause) || Af(ff.cause)) ? tf = mt(ff.cause) : null != tf && (tf = ff.cause.toString());
                return null == tf ? {} : {
                  cause: tf
                }
              }(null !== Cf && void 0 !== Cf ? Cf : ff)), null !== uf && void 0 !== uf ? uf : {})),
              Of = tI(tI(tI(tI({
                type: zf || ff.name || "Error",
                value: ff.message,
                timestamp: of ? wt(of) : Ct(),
                trace: Xf ? {
                  trace_id: Xf.traceId,
                  span_id: Xf.spanId
                } : Lf.getTraceContext()
              }, qf(sf) ? {} : {
                context: sf
              }), Df ? {
                originalError: Cf
              } : {}), wf ? {
                fingerprint: wf
              } : {}), void 0 !== Uf ? {
                fatal: Uf
              } : {});
            df = null !== (Jf = df) && void 0 !== Jf ? Jf : ff.stack ? null === WL || void 0 === WL ? void 0 : WL(ff).frames : void 0, (null === df || void 0 === df ? void 0 : df.length) && (Of.stacktrace = {
              frames: df
            });
            const kf = {
              type: Of.type,
              value: Of.value,
              stacktrace: Of.stacktrace,
              context: Of.context,
              fingerprint: Of.fingerprint,
              fatal: null !== (rf = Of.fatal) && void 0 !== rf && rf
            };
            if (!Ef && If.dedupe && !Tf(af) && rt(kf, af)) return void tf.debug("Skipping error push because it is the same as the last one\n", Of);
            const Kf = af,
              lf = hL(bf);
            if (af !== Kf && !Ef && If.dedupe && rt(kf, af)) return;
            af = kf;
            const Bf = {
              meta: lf,
              payload: Of,
              type: "exception"
            };
            tf.debug("Pushing exception\n", Bf), Ke(nf.getActiveUserAction(), Bf) || ef.execute(Bf)
          } catch (kf) {
            tf.error("Error pushing event", kf)
          }
        }
      }
    }

    function FL(ff, tf, If, bf, ef) {
      tf.debug("Initializing API");
      let Lf = null;
      const nf = function(ff) {
          let {
            transports: tf,
            internalLogger: If,
            config: bf,
            pushEvent: ef
          } = ff;
          var Lf;
          const nf = null === (Lf = bf.userActionsInstrumentation) || void 0 === Lf ? void 0 : Lf.excludeItem;
          let Ef;
          const af = () => Ef;
          return {
            startUserAction: (ff, bf, Lf) => {
              if (void 0 === af()) {
                const If = new Oe({
                  name: ff,
                  transports: tf,
                  attributes: bf,
                  trigger: (null === Lf || void 0 === Lf ? void 0 : Lf.triggerName) || "faroApiCall",
                  importance: (null === Lf || void 0 === Lf ? void 0 : Lf.importance) || re.Normal,
                  trackUserActionsExcludeItem: nf,
                  pushEvent: ef
                });
                return If.filter((ff => [3, 2].includes(ff))).first().subscribe((() => {
                  Ef = void 0
                })), ke.notify({
                  type: Je,
                  userAction: If,
                  initialActivityTimeout: null === Lf || void 0 === Lf ? void 0 : Lf.initialActivityTimeout
                }), Ef = If, Ef
              }
              If.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: af
          }
        }({
          transports: ef,
          config: If,
          internalLogger: tf,
          pushEvent: (ff, If, bf, ef) => {
            Lf ? Lf(ff, If, bf, ef) : tf.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ff,
              attributes: If,
              domain: bf,
              options: ef
            })
          }
        }),
        Ef = function(ff, tf, If, bf, ef) {
          let Lf;
          return tf.debug("Initializing traces API"), {
            getOTEL: () => Lf,
            getTraceContext: () => {
              const ff = null === Lf || void 0 === Lf ? void 0 : Lf.trace.getSpanContext(Lf.context.active());
              return ff ? {
                trace_id: ff.traceId,
                span_id: ff.spanId
              } : void 0
            },
            initOTEL: (ff, If) => {
              tf.debug("Initializing OpenTelemetry"), Lf = {
                trace: ff,
                context: If
              }
            },
            isOTELInitialized: () => !!Lf,
            pushTraces: ff => {
              try {
                if (!Zt(bf).shouldCapture()) return;
                const If = {
                  type: "trace",
                  payload: ff,
                  meta: hL(bf)
                };
                tf.debug("Pushing trace\n", If), ef.execute(If)
              } catch (If) {
                tf.error("Error pushing trace\n", If)
              }
            }
          }
        }(0, tf, 0, bf, ef),
        af = {
          unpatchedConsole: ff,
          internalLogger: tf,
          userActionsApi: nf,
          config: If,
          metas: bf,
          transports: ef,
          tracesApi: Ef
        },
        df = function(ff) {
          let {
            internalLogger: tf,
            config: If,
            metas: bf,
            transports: ef,
            tracesApi: Lf,
            userActionsApi: nf
          } = ff, Ef = null;
          return {
            pushEvent: function(ff, af, df) {
              let {
                skipDedupe: sf,
                spanContext: Df,
                timestampOverwriteMs: zf,
                customPayloadTransformer: uf = ff => ff
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Zt(bf).shouldCapture()) return;
                const Xf = ht(af),
                  of = uf({
                    name: ff,
                    domain: null !== df && void 0 !== df ? df : If.eventDomain,
                    attributes: qf(Xf) ? void 0 : Xf,
                    timestamp: zf ? wt(zf) : Ct(),
                    trace: Df ? {
                      trace_id: Df.traceId,
                      span_id: Df.spanId
                    } : Lf.getTraceContext()
                  }),
                  Cf = {
                    name: of.name,
                    attributes: of.attributes,
                    domain: of.domain
                  };
                if (!sf && If.dedupe && !Tf(Ef) && rt(Cf, Ef)) return void tf.debug("Skipping event push because it is the same as the last one\n", of);
                const wf = Ef,
                  Uf = hL(bf);
                if (Ef !== wf && !sf && If.dedupe && rt(Cf, Ef)) return;
                Ef = Cf;
                const Jf = {
                  meta: Uf,
                  payload: of,
                  type: "event"
                };
                tf.debug("Pushing event\n", Jf), Ke(nf.getActiveUserAction(), Jf) || ef.execute(Jf)
              } catch (Xf) {
                tf.error("Error pushing event", Xf)
              }
            }
          }
        }(af);
      return Lf = df.pushEvent, tI(tI(tI(tI(tI(tI(tI({}, Ef), pL(af)), function(ff) {
        let tf, If, bf, ef, {
          internalLogger: Lf,
          metas: nf
        } = ff;
        Lf.debug("Initializing meta API");
        const Ef = ff => {
            If && nf.remove(If), If = {
              user: ff
            }, nf.add(If)
          },
          af = (ff, If) => {
            var bf;
            const ef = null === If || void 0 === If ? void 0 : If.overrides,
              Lf = ef ? {
                overrides: tI(tI({}, null === tf || void 0 === tf || null === (bf = tf.session) || void 0 === bf ? void 0 : bf.overrides), ef)
              } : {};
            tf && nf.remove(tf), tf = {
              session: tI(tI({}, qf(ff) ? void 0 : ff), Lf)
            }, nf.add(tf)
          },
          df = (ff, tf) => {
            Zt(nf).notifySessionUpdate({
              type: "replace",
              session: ff,
              overrides: null === tf || void 0 === tf ? void 0 : tf.overrides
            }), af(ff, tf)
          },
          sf = () => nf.value.session,
          Df = () => nf.value.page;
        return {
          setUser: Ef,
          resetUser: Ef,
          setSession: df,
          resetSession: df,
          getSession: sf,
          setView: (ff, tf) => {
            var If;
            if ((null === tf || void 0 === tf ? void 0 : tf.overrides) && (Zt(nf).notifySessionUpdate({
                type: "overrides",
                overrides: tf.overrides
              }), af(sf(), {
                overrides: tf.overrides
              })), (null === bf || void 0 === bf || null === (If = bf.view) || void 0 === If ? void 0 : If.name) === (null === ff || void 0 === ff ? void 0 : ff.name)) return;
            const ef = bf;
            bf = {
              view: ff
            }, nf.add(bf), ef && nf.remove(ef)
          },
          getView: () => nf.value.view,
          setPage: ff => {
            var tf;
            const If = Of(ff) ? tI(tI({}, null !== (tf = null === ef || void 0 === ef ? void 0 : ef.page) && void 0 !== tf ? tf : Df()), {}, {
              id: ff
            }) : ff;
            ef && nf.remove(ef), ef = {
              page: If
            }, nf.add(ef)
          },
          getPage: Df
        }
      }(af)), function(ff) {
        let {
          internalLogger: tf,
          config: If,
          metas: bf,
          transports: ef,
          tracesApi: Lf,
          userActionsApi: nf
        } = ff;
        var Ef;
        tf.debug("Initializing logs API");
        let af = null;
        const df = null !== (Ef = If.logArgsSerializer) && void 0 !== Ef ? Ef : jI;
        return {
          pushLog: function(ff) {
            let {
              context: Ef,
              level: sf,
              skipDedupe: Df,
              spanContext: zf,
              timestampOverwriteMs: uf
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Zt(bf).shouldCapture()) return;
              const Xf = ht(Ef),
                of = {
                  message: df(ff),
                  level: null !== sf && void 0 !== sf ? sf : "log",
                  context: qf(Xf) ? void 0 : Xf,
                  timestamp: uf ? wt(uf) : Ct(),
                  trace: zf ? {
                    trace_id: zf.traceId,
                    span_id: zf.spanId
                  } : Lf.getTraceContext()
                },
                Cf = {
                  message: of.message,
                  level: of.level,
                  context: of.context
                };
              if (!Df && If.dedupe && !Tf(af) && rt(Cf, af)) return void tf.debug("Skipping log push because it is the same as the last one\n", of);
              const wf = af,
                Uf = hL(bf);
              if (af !== wf && !Df && If.dedupe && rt(Cf, af)) return;
              af = Cf;
              const Jf = {
                type: "log",
                payload: of,
                meta: Uf
              };
              tf.debug("Pushing log\n", Jf), Ke(nf.getActiveUserAction(), Jf) || ef.execute(Jf)
            } catch (Xf) {
              tf.error("Error pushing log\n", Xf)
            }
          }
        }
      }(af)), function(ff) {
        let {
          internalLogger: tf,
          config: If,
          metas: bf,
          transports: ef,
          tracesApi: Lf,
          userActionsApi: nf
        } = ff;
        tf.debug("Initializing measurements API");
        let Ef = null;
        return {
          pushMeasurement: function(ff) {
            let {
              skipDedupe: af,
              context: df,
              spanContext: sf,
              timestampOverwriteMs: Df
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Zt(bf).shouldCapture()) return;
              const zf = ht(df),
                uf = tI(tI({}, ff), {}, {
                  trace: sf ? {
                    trace_id: sf.traceId,
                    span_id: sf.spanId
                  } : Lf.getTraceContext(),
                  timestamp: Df ? wt(Df) : Ct(),
                  context: qf(zf) ? void 0 : zf
                }),
                Xf = {
                  type: uf.type,
                  values: uf.values,
                  context: uf.context
                };
              if (!af && If.dedupe && !Tf(Ef) && rt(Xf, Ef)) return void tf.debug("Skipping measurement push because it is the same as the last one\n", uf);
              const of = Ef, Cf = hL(bf);
              if (Ef !== of && !af && If.dedupe && rt(Xf, Ef)) return;
              Ef = Xf;
              const wf = {
                type: "measurement",
                payload: uf,
                meta: Cf
              };
              tf.debug("Pushing measurement\n", wf), Ke(nf.getActiveUserAction(), wf) || ef.execute(wf)
            } catch (zf) {
              tf.error("Error pushing measurement\n", zf)
            }
          }
        }
      }(af)), df), nf)
    }

    function HL(ff) {
      const tf = ML(ff),
        If = gL(tf, ff);
      if (Xf() && !ff.isolate) return void If.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      If.debug("Initializing");
      const bf = function(ff, tf) {
          let If, bf = [],
            ef = [],
            Lf = [],
            nf = 0,
            Ef = 0;
          const af = () => bf.reduce(((ff, tf) => Object.assign(ff, Yf(tf) ? tf() : tf)), {}),
            df = () => {
              if (ef.length) {
                const ff = af();
                ef.forEach((tf => tf(ff)))
              }
            };
          return {
            add: function() {
              for (var ff = arguments.length, If = new Array(ff), ef = 0; ef < ff; ef++) If[ef] = arguments[ef];
              tf.debug("Adding metas\n", If), bf.push(...If), df()
            },
            remove: function() {
              for (var ff = arguments.length, If = new Array(ff), ef = 0; ef < ff; ef++) If[ef] = arguments[ef];
              tf.debug("Removing metas\n", If), bf = bf.filter((ff => !If.includes(ff))), df()
            },
            addListener: ff => {
              tf.debug("Adding metas listener\n", ff), ef.push(ff)
            },
            removeListener: ff => {
              tf.debug("Removing metas listener\n", ff), ef = ef.filter((tf => tf !== ff))
            },
            capture: ff => {
              var tf;
              const bf = void 0 !== If,
                ef = null !== (tf = If) && void 0 !== tf ? tf : Lf;
              bf || (If = ef, nf = 0, Ef = ef.length);
              try {
                for (; nf < Ef;) {
                  const ff = ef[nf++];
                  null === ff || void 0 === ff || ff()
                }
                const tf = mL(af());
                return null === ff || void 0 === ff || ff(), tf
              } finally {
                bf || (If = void 0)
              }
            },
            addCaptureListener: ff => {
              Lf.push(ff)
            },
            removeCaptureListener: ff => {
              Lf = Lf.filter((tf => tf !== ff))
            },
            get value() {
              return af()
            }
          }
        }(0, If),
        ef = ZL(tf, If, ff, bf),
        Lf = FL(tf, If, ff, bf, ef),
        nf = function(ff, tf, If, bf, ef, Lf) {
          tf.debug("Initializing instrumentations");
          const nf = [];
          return {
            add: function() {
              tf.debug("Adding instrumentations");
              for (var Ef = arguments.length, af = new Array(Ef), df = 0; df < Ef; df++) af[df] = arguments[df];
              af.forEach((Ef => {
                tf.debug(`Adding "${Ef.name}" instrumentation`), nf.some((ff => ff.name === Ef.name)) ? tf.warn(`Instrumentation ${Ef.name} is already added`) : (Ef.unpatchedConsole = ff, Ef.internalLogger = tf, Ef.config = If, Ef.metas = bf, Ef.transports = ef, Ef.api = Lf, nf.push(Ef), Ef.initialize())
              }))
            },
            get instrumentations() {
              return [...nf]
            },
            remove: function() {
              tf.debug("Removing instrumentations");
              for (var ff = arguments.length, If = new Array(ff), bf = 0; bf < ff; bf++) If[bf] = arguments[bf];
              If.forEach((ff => {
                var If, bf;
                tf.debug(`Removing "${ff.name}" instrumentation`);
                const ef = nf.reduce(((tf, If, bf) => null === tf && If.name === ff.name ? bf : null), null);
                null !== ef ? (null === (If = (bf = nf[ef]).destroy) || void 0 === If || If.call(bf), nf.splice(ef, 1)) : tf.warn(`Instrumentation "${ff.name}" is not added`)
              }))
            }
          }
        }(tf, If, ff, bf, ef, Lf),
        Ef = Cf(tf, If, ff, bf, ef, Lf, nf);
      return NL(Ef),
        function(ff) {
          ff.transports.add(...ff.config.transports), ff.transports.addBeforeSendHooks(ff.config.beforeSend)
        }(Ef),
        function(ff) {
          ff.instrumentations.add(...ff.config.instrumentations)
        }(Ef), Ef
    }

    function fn(ff) {
      const tf = VL(ff);
      if (tf) return HL(tf)
    }
  },
  8855: function(ff, tf, If) {
    var bf;
    ! function(ef, Lf) {
      var nf = "function",
        Ef = "undefined",
        af = "object",
        df = "string",
        sf = "major",
        Df = "model",
        zf = "name",
        uf = "type",
        Xf = "vendor",
        of = "version",
        Cf = "architecture",
        wf = "console",
        Uf = "mobile",
        Jf = "tablet",
        rf = "smarttv",
        Tf = "wearable",
        Of = "embedded",
        kf = "Amazon",
        Kf = "Apple",
        lf = "ASUS",
        Bf = "BlackBerry",
        Qf = "Browser",
        Yf = "Chrome",
        Af = "Firefox",
        Sf = "Google",
        Vf = "Honor",
        jf = "Huawei",
        Rf = "LG",
        Pf = "Microsoft",
        yf = "Motorola",
        mf = "Nvidia",
        hf = "OnePlus",
        vf = "Opera",
        Nf = "OPPO",
        Gf = "Samsung",
        Zf = "Sharp",
        xf = "Sony",
        Mf = "Xiaomi",
        Wf = "Zebra",
        qf = "Facebook",
        gf = "Chromium OS",
        pf = "Mac OS",
        Ff = " Browser",
        Hf = function(ff) {
          for (var tf = {}, If = 0; If < ff.length; If++) tf[ff[If].toUpperCase()] = ff[If];
          return tf
        },
        ft = function(ff, tf) {
          return typeof ff === df && -1 !== tt(tf).indexOf(tt(ff))
        },
        tt = function(ff) {
          return ff.toLowerCase()
        },
        It = function(ff, tf) {
          if (typeof ff === df) return ff = ff.replace(/^\s\s*/, ""), typeof tf === Ef ? ff : ff.substring(0, 500)
        },
        bt = function(ff, tf) {
          for (var If, bf, ef, Ef, df, sf, Df = 0; Df < tf.length && !df;) {
            var zf = tf[Df],
              uf = tf[Df + 1];
            for (If = bf = 0; If < zf.length && !df && zf[If];)
              if (df = zf[If++].exec(ff))
                for (ef = 0; ef < uf.length; ef++) sf = df[++bf], typeof(Ef = uf[ef]) === af && Ef.length > 0 ? 2 === Ef.length ? typeof Ef[1] == nf ? this[Ef[0]] = Ef[1].call(this, sf) : this[Ef[0]] = Ef[1] : 3 === Ef.length ? typeof Ef[1] !== nf || Ef[1].exec && Ef[1].test ? this[Ef[0]] = sf ? sf.replace(Ef[1], Ef[2]) : Lf : this[Ef[0]] = sf ? Ef[1].call(this, sf, Ef[2]) : Lf : 4 === Ef.length && (this[Ef[0]] = sf ? Ef[3].call(this, sf.replace(Ef[1], Ef[2])) : Lf) : this[Ef] = sf || Lf;
            Df += 2
          }
        },
        et = function(ff, tf) {
          for (var If in tf)
            if (typeof tf[If] === af && tf[If].length > 0) {
              for (var bf = 0; bf < tf[If].length; bf++)
                if (ft(tf[If][bf], ff)) return "?" === If ? Lf : If
            } else if (ft(tf[If], ff)) return "?" === If ? Lf : If;
          return tf.hasOwnProperty("*") ? tf["*"] : ff
        },
        Lt = {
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
        nt = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [of, [zf, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [of, [zf, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [zf, of],
            [/opios[\/ ]+([\w\.]+)/i],
            [of, [zf, vf + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [of, [zf, vf + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [of, [zf, vf]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [of, [zf, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [of, [zf, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [zf, of],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [of, [zf, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [of, [zf, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [of, [zf, "UC" + Qf]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [of, [zf, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [of, [zf, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [of, [zf, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [of, [zf, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [of, [zf, "Smart Lenovo " + Qf]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [zf, /(.+)/, "$1 Secure " + Qf], of
            ],
            [/\bfocus\/([\w\.]+)/i],
            [of, [zf, Af + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [of, [zf, vf + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [of, [zf, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [of, [zf, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [of, [zf, vf + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [of, [zf, "MIUI" + Ff]],
            [/fxios\/([\w\.-]+)/i],
            [of, [zf, Af]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [of, [zf, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [zf, /(.+)/, "$1Browser"], of
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [zf, /(.+)/, "$1" + Ff], of
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [of, [zf, Gf + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [of, [zf, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [zf, "Sogou Mobile"], of
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [zf, of],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [zf],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [of, zf],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [zf, qf], of
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [zf, of],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [of, [zf, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [of, [zf, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [of, [zf, Yf + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [zf, Yf + " WebView"], of
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [of, [zf, "Android " + Qf]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [zf, of],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [of, [zf, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [of, zf],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [zf, [of, et, {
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
            [zf, of],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [zf, "Netscape"], of
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [zf, of],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [of, [zf, Af + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [zf, [of, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [zf, [of, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Cf, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Cf, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Cf, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Cf, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Cf, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Cf, /ower/, "", tt]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Cf, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Cf, tt]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Df, [Xf, Gf],
              [uf, Jf]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Df, [Xf, Gf],
              [uf, Uf]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Df, [Xf, Kf],
              [uf, Uf]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Df, [Xf, Kf],
              [uf, Jf]
            ],
            [/(macintosh);/i],
            [Df, [Xf, Kf]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Df, [Xf, Zf],
              [uf, Uf]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Df, [Xf, Vf],
              [uf, Jf]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Df, [Xf, Vf],
              [uf, Uf]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Df, [Xf, jf],
              [uf, Jf]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Df, [Xf, jf],
              [uf, Uf]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Df, /_/g, " "],
              [Xf, Mf],
              [uf, Jf]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Df, /_/g, " "],
              [Xf, Mf],
              [uf, Uf]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Df, [Xf, Nf],
              [uf, Uf]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Df, [Xf, et, {
                OnePlus: ["304", "403", "203"],
                "*": Nf
              }],
              [uf, Jf]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Df, [Xf, "Vivo"],
              [uf, Uf]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Df, [Xf, "Realme"],
              [uf, Uf]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Df, [Xf, yf],
              [uf, Uf]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Df, [Xf, yf],
              [uf, Jf]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Df, [Xf, Rf],
              [uf, Jf]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Df, [Xf, Rf],
              [uf, Uf]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Df, [Xf, "Lenovo"],
              [uf, Jf]
            ],
            [/(nokia) (t[12][01])/i],
            [Xf, Df, [uf, Jf]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Df, /_/g, " "],
              [uf, Uf],
              [Xf, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Df, [Xf, Sf],
              [uf, Jf]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Df, [Xf, Sf],
              [uf, Uf]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Df, [Xf, xf],
              [uf, Uf]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Df, "Xperia Tablet"],
              [Xf, xf],
              [uf, Jf]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Df, [Xf, hf],
              [uf, Uf]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Df, [Xf, kf],
              [uf, Jf]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Df, /(.+)/g, "Fire Phone $1"],
              [Xf, kf],
              [uf, Uf]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Df, Xf, [uf, Jf]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Df, [Xf, Bf],
              [uf, Uf]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Df, [Xf, lf],
              [uf, Jf]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Df, [Xf, lf],
              [uf, Uf]
            ],
            [/(nexus 9)/i],
            [Df, [Xf, "HTC"],
              [uf, Jf]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Xf, [Df, /_/g, " "],
              [uf, Uf]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Df, [Xf, "TCL"],
              [uf, Jf]
            ],
            [/(itel) ((\w+))/i],
            [
              [Xf, tt], Df, [uf, et, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Df, [Xf, "Acer"],
              [uf, Jf]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Df, [Xf, "Meizu"],
              [uf, Uf]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Df, [Xf, "Ulefone"],
              [uf, Uf]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Df, [Xf, "Energizer"],
              [uf, Uf]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Df, [Xf, "Cat"],
              [uf, Uf]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Df, [Xf, "Smartfren"],
              [uf, Uf]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Df, [Xf, "Nothing"],
              [uf, Uf]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Df, [Xf, "Archos"],
              [uf, Jf]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Df, [Xf, "Archos"],
              [uf, Uf]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Xf, Df, [uf, Jf]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Xf, Df, [uf, Uf]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Xf, Df, [uf, Jf]],
            [/(surface duo)/i],
            [Df, [Xf, Pf],
              [uf, Jf]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Df, [Xf, "Fairphone"],
              [uf, Uf]
            ],
            [/(u304aa)/i],
            [Df, [Xf, "AT&T"],
              [uf, Uf]
            ],
            [/\bsie-(\w*)/i],
            [Df, [Xf, "Siemens"],
              [uf, Uf]
            ],
            [/\b(rct\w+) b/i],
            [Df, [Xf, "RCA"],
              [uf, Jf]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Df, [Xf, "Dell"],
              [uf, Jf]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Df, [Xf, "Verizon"],
              [uf, Jf]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Df, [Xf, "Barnes & Noble"],
              [uf, Jf]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Df, [Xf, "NuVision"],
              [uf, Jf]
            ],
            [/\b(k88) b/i],
            [Df, [Xf, "ZTE"],
              [uf, Jf]
            ],
            [/\b(nx\d{3}j) b/i],
            [Df, [Xf, "ZTE"],
              [uf, Uf]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Df, [Xf, "Swiss"],
              [uf, Uf]
            ],
            [/\b(zur\d{3}) b/i],
            [Df, [Xf, "Swiss"],
              [uf, Jf]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Df, [Xf, "Zeki"],
              [uf, Jf]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Xf, "Dragon Touch"], Df, [uf, Jf]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Df, [Xf, "Insignia"],
              [uf, Jf]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Df, [Xf, "NextBook"],
              [uf, Jf]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Xf, "Voice"], Df, [uf, Uf]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Xf, "LvTel"], Df, [uf, Uf]
            ],
            [/\b(ph-1) /i],
            [Df, [Xf, "Essential"],
              [uf, Uf]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Df, [Xf, "Envizen"],
              [uf, Jf]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Df, [Xf, "MachSpeed"],
              [uf, Jf]
            ],
            [/\btu_(1491) b/i],
            [Df, [Xf, "Rotor"],
              [uf, Jf]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Df, [Xf, mf],
              [uf, Jf]
            ],
            [/(sprint) (\w+)/i],
            [Xf, Df, [uf, Uf]],
            [/(kin\.[onetw]{3})/i],
            [
              [Df, /\./g, " "],
              [Xf, Pf],
              [uf, Uf]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Df, [Xf, Wf],
              [uf, Jf]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Df, [Xf, Wf],
              [uf, Uf]
            ],
            [/smart-tv.+(samsung)/i],
            [Xf, [uf, rf]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Df, /^/, "SmartTV"],
              [Xf, Gf],
              [uf, rf]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Xf, Rf],
              [uf, rf]
            ],
            [/(apple) ?tv/i],
            [Xf, [Df, Kf + " TV"],
              [uf, rf]
            ],
            [/crkey/i],
            [
              [Df, Yf + "cast"],
              [Xf, Sf],
              [uf, rf]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Df, [Xf, kf],
              [uf, rf]
            ],
            [/(shield \w+ tv)/i],
            [Df, [Xf, mf],
              [uf, rf]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Df, [Xf, Zf],
              [uf, rf]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Df, [Xf, xf],
              [uf, rf]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Df, [Xf, Mf],
              [uf, rf]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Xf, Df, [uf, rf]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Xf, It],
              [Df, It],
              [uf, rf]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Df, [uf, rf]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [uf, rf]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Xf, Df, [uf, wf]],
            [/droid.+; (shield)( bui|\))/i],
            [Df, [Xf, mf],
              [uf, wf]
            ],
            [/(playstation \w+)/i],
            [Df, [Xf, xf],
              [uf, wf]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Df, [Xf, Pf],
              [uf, wf]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Df, [Xf, Gf],
              [uf, Tf]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Xf, Df, [uf, Tf]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Df, [Xf, Nf],
              [uf, Tf]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Df, [Xf, Kf],
              [uf, Tf]
            ],
            [/(opwwe\d{3})/i],
            [Df, [Xf, hf],
              [uf, Tf]
            ],
            [/(moto 360)/i],
            [Df, [Xf, yf],
              [uf, Tf]
            ],
            [/(smartwatch 3)/i],
            [Df, [Xf, xf],
              [uf, Tf]
            ],
            [/(g watch r)/i],
            [Df, [Xf, Rf],
              [uf, Tf]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Df, [Xf, Wf],
              [uf, Tf]
            ],
            [/droid.+; (glass) \d/i],
            [Df, [Xf, Sf],
              [uf, Tf]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Xf, Df, [uf, Tf]],
            [/; (quest( \d| pro)?)/i],
            [Df, [Xf, qf],
              [uf, Tf]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Xf, [uf, Of]],
            [/(aeobc)\b/i],
            [Df, [Xf, kf],
              [uf, Of]
            ],
            [/(homepod).+mac os/i],
            [Df, [Xf, Kf],
              [uf, Of]
            ],
            [/windows iot/i],
            [
              [uf, Of]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Df, [uf, Uf]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Df, [uf, Jf]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [uf, Jf]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [uf, Uf]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Df, [Xf, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [of, [zf, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [zf, of],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [of, [zf, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [zf, of],
            [/ladybird\//i],
            [
              [zf, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [of, zf]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [zf, of],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [zf, [of, et, Lt]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [of, et, Lt],
              [zf, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [of, /_/g, "."],
              [zf, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [zf, pf],
              [of, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [of, zf],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [zf, /(.+)/, "$1 Touch"], of
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [zf, of],
            [/\(bb(10);/i],
            [of, [zf, Bf]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [of, [zf, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [of, [zf, Af + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [of, [zf, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [of, [zf, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [of, [zf, Yf + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [zf, gf], of
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [zf, of],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [zf, "Solaris"], of
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [zf, of]
          ]
        },
        Et = function(ff, tf) {
          if (typeof ff === af && (tf = ff, ff = Lf), !(this instanceof Et)) return new Et(ff, tf).getResult();
          var If = typeof ef !== Ef && ef.navigator ? ef.navigator : Lf,
            bf = ff || (If && If.userAgent ? If.userAgent : ""),
            wf = If && If.userAgentData ? If.userAgentData : Lf,
            rf = tf ? function(ff, tf) {
              var If = {};
              for (var bf in ff) tf[bf] && tf[bf].length % 2 === 0 ? If[bf] = tf[bf].concat(ff[bf]) : If[bf] = ff[bf];
              return If
            }(nt, tf) : nt,
            Tf = If && If.userAgent == bf;
          return this.getBrowser = function() {
            var ff, tf = {};
            return tf[zf] = Lf, tf[of] = Lf, bt.call(tf, bf, rf.browser), tf[sf] = typeof(ff = tf[of]) === df ? ff.replace(/[^\d\.]/g, "").split(".")[0] : Lf, Tf && If && If.brave && typeof If.brave.isBrave == nf && (tf[zf] = "Brave"), tf
          }, this.getCPU = function() {
            var ff = {};
            return ff[Cf] = Lf, bt.call(ff, bf, rf.cpu), ff
          }, this.getDevice = function() {
            var ff = {};
            return ff[Xf] = Lf, ff[Df] = Lf, ff[uf] = Lf, bt.call(ff, bf, rf.device), Tf && !ff[uf] && wf && wf.mobile && (ff[uf] = Uf), Tf && "Macintosh" == ff[Df] && If && typeof If.standalone !== Ef && If.maxTouchPoints && If.maxTouchPoints > 2 && (ff[Df] = "iPad", ff[uf] = Jf), ff
          }, this.mC = function() {
            var ff = {};
            return ff[zf] = Lf, ff[of] = Lf, bt.call(ff, bf, rf.engine), ff
          }, this.getOS = function() {
            var ff = {};
            return ff[zf] = Lf, ff[of] = Lf, bt.call(ff, bf, rf.os), Tf && !ff[zf] && wf && wf.platform && "Unknown" != wf.platform && (ff[zf] = wf.platform.replace(/chrome os/i, gf).replace(/macos/i, pf)), ff
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.mC(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return bf
          }, this.setUA = function(ff) {
            return bf = typeof ff === df && ff.length > 500 ? It(ff, 500) : ff, this
          }, this.setUA(bf), this
        };
      Et.VERSION = "1.0.41", Et.BROWSER = Hf([zf, of, sf]), Et.CPU = Hf([Cf]), Et.DEVICE = Hf([Df, Xf, uf, wf, Uf, rf, Jf, Tf, Of]), Et.ENGINE = Et.OS = Hf([zf, of]), typeof tf !== Ef ? (ff.exports && (tf = ff.exports = Et), tf.UAParser = Et) : If.amdO ? (bf = function() {
        return Et
      }.call(tf, If, tf, ff)) === Lf || (ff.exports = bf) : typeof ef !== Ef && (ef.UAParser = Et);
      var dt = typeof ef !== Ef && (ef.jQuery || ef.Zepto);
      if (dt && !dt.ua) {
        var ct = new Et;
        dt.ua = ct.getResult(), dt.ua.get = function() {
          return ct.getUA()
        }, dt.ua.set = function(ff) {
          ct.setUA(ff);
          var tf = ct.getResult();
          for (var If in tf) dt.ua[If] = tf[If]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);