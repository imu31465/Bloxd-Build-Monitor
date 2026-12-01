export const id = 40;
export const ids = [40];
export const modules = {
  7878: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BaseExtension: () => eP,
      BaseInstrumentation: () => MP,
      BaseTransport: () => tf,
      CSPInstrumentation: () => vf,
      ConsoleInstrumentation: () => JP,
      ConsoleTransport: () => fE,
      EVENT_CLICK: () => ZM,
      EVENT_NAVIGATION: () => SM,
      EVENT_ROUTE_CHANGE: () => nM,
      EVENT_SESSION_EXTEND: () => bM,
      EVENT_SESSION_RESUME: () => DM,
      EVENT_SESSION_START: () => IM,
      EVENT_VIEW_CHANGED: () => rM,
      ErrorsInstrumentation: () => lP,
      FetchTransport: () => IE,
      InternalLoggerLevel: () => HM,
      LogLevel: () => ZP,
      MAX_SESSION_PERSISTENCE_TIME: () => Fe,
      NavigationInstrumentation: () => Yf,
      Observable: () => uP,
      PerformanceInstrumentation: () => zB,
      PersistentSessionsManager: () => yM,
      SESSION_EXPIRATION_TIME: () => Ee,
      SESSION_INACTIVITY_TIME: () => Ne,
      STORAGE_KEY: () => fe,
      SessionInstrumentation: () => BP,
      TransportItemType: () => eE,
      UserActionInstrumentation: () => bf,
      UserActionState: () => mf,
      VERSION: () => PP,
      ViewInstrumentation: () => VP,
      VolatileSessionsManager: () => LM,
      WebVitalsInstrumentation: () => XB,
      allLogLevels: () => rP,
      browserMeta: () => pf,
      buildStackFrame: () => fP,
      captureMetas: () => LE,
      createInternalLogger: () => AE,
      createPromiseBuffer: () => dE,
      createSession: () => sf,
      deepEqual: () => uM,
      defaultEventDomain: () => Be,
      defaultExceptionType: () => vP,
      defaultGlobalObjectKey: () => aE,
      defaultInternalLoggerLevel: () => zM,
      defaultLogLevel: () => SP,
      faro: () => me,
      genShortID: () => RM,
      getCurrentTimestamp: () => dM,
      getDataFromSafariExtensions: () => kP,
      getIgnoreUrls: () => pe,
      getInternalFaroFromGlobalObject: () => ke,
      getStackFramesFromError: () => dP,
      getTransportBody: () => BE,
      getUrlFromResource: () => je,
      getWebInstrumentations: () => Tf,
      globalObject: () => Ue,
      initializeFaro: () => tE,
      internalGlobalObjectKey: () => Ke,
      isArray: () => oe,
      isBoolean: () => ve,
      isDomError: () => Ce,
      isDomException: () => We,
      isElement: () => Te,
      isElementDefined: () => Ye,
      iK: () => ze,
      isError: () => ye,
      isErrorDefined: () => Ve,
      isErrorEvent: () => Le,
      isEvent: () => Ge,
      isEventDefined: () => le,
      isFunction: () => ae,
      isInstanceOf: () => Ze,
      isInt: () => be,
      isInternalFaroOnGlobalObject: () => de,
      isMap: () => He,
      isMapDefined: () => xe,
      isNull: () => re,
      isNumber: () => De,
      isObject: () => Ae,
      isPrimitive: () => Xe,
      isRegExp: () => we,
      isString: () => Ie,
      isSymbol: () => ne,
      isSyntheticEvent: () => qe,
      isThenable: () => Je,
      isToString: () => ue,
      isTypeof: () => Re,
      isUndefined: () => Se,
      makeCoreConfig: () => JE,
      noop: () => xM,
      osMeta: () => jf,
      parseStacktrace: () => mP,
      sdkMeta: () => hf,
      setInternalFaroOnGlobalObject: () => ie,
      transportItemTypeToBodyKey: () => ME,
      unknownString: () => GP,
      userActionDataAttribute: () => pB,
      userActionTimeoutDataAttribute: () => cB
    });
    const Be = "browser",
      fe = "com.grafana.faro.session",
      Ee = 144e5,
      Ne = 9e5,
      Qe = 1e3,
      Fe = Ne,
      ge = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Fe
      };
    const Ue = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Pe.g ? Pe.g : "undefined" !== typeof self ? self : void 0;
    const Ke = "_faroInternal";

    function ke() {
      return Ue[Ke]
    }

    function ie(ee) {
      ee.config.isolate ? ee.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ee.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Ue, Ke, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ee
      }))
    }

    function de() {
      return Ke in Ue
    }
    let me = {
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

    function Oe(ee, Me, Pe, Be, fe, Ee, Ne) {
      return Me.debug("Initializing Faro"), me = {
          api: Ee,
          config: Pe,
          instrumentations: Ne,
          internalLogger: Me,
          metas: Be,
          pause: fe.pause,
          transports: fe,
          unpatchedConsole: ee,
          unpause: fe.unpause
        }, ie(me),
        function(ee) {
          if (ee.config.preventGlobalExposure) ee.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ee.internalLogger.debug(`Registering public faro reference in the global scope using "${ee.config.globalObjectKey}" key`), ee.config.globalObjectKey in Ue) return void ee.internalLogger.warn(`Skipping global registration due to key "${ee.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Ue, ee.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ee
            })
          }
        }(me), me
    }

    function Re(ee, Me) {
      return typeof ee === Me
    }

    function ue(ee, Me) {
      return Object.prototype.toString.call(ee) === `[object ${Me}]`
    }

    function Ze(ee, Me) {
      try {
        return ee instanceof Me
      } catch (Pe) {
        return !1
      }
    }
    const Se = ee => Re(ee, "undefined"),
      re = ee => Re(ee, "null"),
      Ie = ee => Re(ee, "string"),
      De = ee => Re(ee, "number") && !isNaN(ee) || Re(ee, "bigint"),
      be = ee => De(ee) && Number.isInteger(ee),
      ve = ee => Re(ee, "boolean"),
      ne = ee => Re(ee, "symbol"),
      Ae = ee => !re(ee) && Re(ee, "object"),
      ae = ee => Re(ee, "function"),
      oe = ee => ue(ee, "Array"),
      we = ee => ue(ee, "RegExp"),
      Je = ee => ae(null === ee || void 0 === ee ? void 0 : ee.then),
      Xe = ee => !Ae(ee) && !ae(ee),
      le = "undefined" !== typeof Event,
      Ge = ee => le && Ze(ee, Event),
      Ve = "undefined" !== typeof Error,
      ye = ee => Ve && Ze(ee, Error),
      Le = ee => ue(ee, "ErrorEvent"),
      Ce = ee => ue(ee, "DOMError"),
      We = ee => ue(ee, "DOMException"),
      Ye = "undefined" !== typeof Element,
      Te = ee => Ye && Ze(ee, Element),
      xe = "undefined" !== typeof Map,
      He = ee => xe && Ze(ee, Map),
      qe = ee => Ae(ee) && "nativeEvent" in ee && "preventDefault" in ee && "stopPropagation" in ee;

    function ze(ee) {
      return null == ee || (oe(ee) || Ie(ee) ? 0 === ee.length : !!Ae(ee) && 0 === Object.keys(ee).length)
    }

    function pe() {
      return me.transports.transports.flatMap((ee => ee.getIgnoreUrls()))
    }

    function ce() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return pe().some((Me => ee && null != ee.match(Me)))
    }

    function je(ee) {
      return Ie(ee) ? ee : ee instanceof URL ? ee.href : !ze(ee) && ae(null === ee || void 0 === ee ? void 0 : ee.toString) ? ee.toString() : void 0
    }
    const se = "sessionStorage",
      he = "localStorage";

    function te(ee) {
      try {
        let Me;
        Me = window[ee];
        const Pe = "__faro_storage_test__";
        return Me.setItem(Pe, Pe), Me.removeItem(Pe), !0
      } catch (Pe) {
        var Me;
        return null === (Me = me.internalLogger) || void 0 === Me || Me.info(`Web storage of type ${ee} is not available. Reason: ${Pe}`), !1
      }
    }

    function eM(ee, Me) {
      return EM(Me) ? window[Me].getItem(ee) : null
    }

    function MM(ee, Me, Pe) {
      if (EM(Pe)) try {
        window[Pe].setItem(ee, Me)
      } catch (Be) {}
    }

    function PM(ee, Me) {
      EM(Me) && window[Me].removeItem(ee)
    }
    const BM = te(he),
      fM = te(se);

    function EM(ee) {
      return ee === he ? BM : ee === se && fM
    }

    function NM(ee) {
      return NM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, NM(ee)
    }

    function QM(ee) {
      var Me = function(ee, Me) {
        if ("object" != NM(ee) || !ee) return ee;
        var Pe = ee[Symbol.toPrimitive];
        if (void 0 !== Pe) {
          var Be = Pe.call(ee, Me || "default");
          if ("object" != NM(Be)) return Be;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Me ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == NM(Me) ? Me : Me + ""
    }

    function FM(ee, Me, Pe) {
      return (Me = QM(Me)) in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function gM(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function UM(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? gM(Object(Pe), !0).forEach((function(Me) {
          FM(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : gM(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }

    function KM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : me;
      var Me, Pe, Be;
      const fe = ee.config.sessionTracking,
        Ee = null !== (Me = null !== (Pe = null === fe || void 0 === fe || null === (Be = fe.sampler) || void 0 === Be ? void 0 : Be.call(fe, {
          metas: ee.metas.value
        })) && void 0 !== Pe ? Pe : null === fe || void 0 === fe ? void 0 : fe.samplingRate) && void 0 !== Me ? Me : 1,
        Ne = "number" === typeof Ee ? function(ee) {
          return Math.min(1, Math.max(0, ee))
        }(Ee) : 0;
      if (!(Ne > 0)) return !1;
      if (1 === Ne) return !0;
      try {
        const ee = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ee || void 0 === ee ? void 0 : ee.getRandomValues)) {
          const Me = new Uint32Array(1);
          return ee.getRandomValues(Me), Me[0] / Math.pow(2, 32) < Ne
        }
      } catch (Qe) {}
      return Math.random() < Ne
    }

    function kM() {
      return Date.now()
    }

    function iM() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function dM() {
      return (new Date).toISOString()
    }

    function mM(ee) {
      return new Date(ee).toISOString()
    }
    const OM = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function RM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Me = new Uint32Array(ee),
        Pe = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Pe || void 0 === Pe ? void 0 : Pe.getRandomValues) Pe.getRandomValues(Me);
      else
        for (let fe = 0; fe < ee; fe++) Me[fe] = Math.floor(4294967296 * Math.random());
      let Be = "";
      for (let fe = 0; fe < ee; fe++) Be += OM[Me[fe] % 59];
      return Be
    }

    function uM(ee, Me) {
      if (ee === Me) return !0;
      if (Re(ee, "number") && isNaN(ee)) return Re(Me, "number") && isNaN(Me);
      const Pe = oe(ee),
        Be = oe(Me);
      if (Pe !== Be) return !1;
      if (Pe && Be) {
        const Pe = ee.length;
        if (Pe !== Me.length) return !1;
        for (let Be = Pe; 0 !== Be--;)
          if (!uM(ee[Be], Me[Be])) return !1;
        return !0
      }
      const fe = Ae(ee),
        Ee = Ae(Me);
      if (fe !== Ee) return !1;
      if (ee && Me && fe && Ee) {
        const Pe = Object.keys(ee),
          Be = Object.keys(Me);
        if (Pe.length !== Be.length) return !1;
        for (let ee of Pe)
          if (!Be.includes(ee)) return !1;
        for (let fe of Pe)
          if (!uM(ee[fe], Me[fe])) return !1;
        return !0
      }
      return !1
    }
    const ZM = "click",
      SM = "navigation",
      rM = "view_changed",
      IM = "session_start",
      DM = "session_resume",
      bM = "session_extend",
      vM = "service_name_override",
      nM = "route_change";

    function AM() {
      let {
        sessionId: ee,
        started: Me,
        lastActivity: Pe,
        isSampled: Be = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, fe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me;
      var Ee;
      const Ne = kM(),
        Qe = null === (Ee = fe.config) || void 0 === Ee || null === (Ee = Ee.sessionTracking) || void 0 === Ee ? void 0 : Ee.generateSessionId;
      return null == ee && (ee = "function" === typeof Qe ? Qe() : RM()), {
        sessionId: ee,
        lastActivity: null !== Pe && void 0 !== Pe ? Pe : Ne,
        started: null !== Me && void 0 !== Me ? Me : Ne,
        isSampled: Be
      }
    }

    function aM(ee) {
      if (null == ee) return !1;
      const Me = kM();
      return Me - ee.started < 144e5 && Me - ee.lastActivity < Ne
    }

    function oM(ee) {
      let {
        fetchUserSession: Me,
        storeUserSession: Pe,
        adoptSession: Be,
        updateInterval: fe = 0
      } = ee, Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me, Fe = 0;
      return function() {
        let {
          forceSessionExtend: ee = !1,
          refreshActivity: ge = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Ue, Ke;
        if (!Me || !Pe) return;
        const ke = kM();
        if (!ee && ke < Fe && Fe - ke <= fe) return;
        const ie = Qe.config.sessionTracking,
          de = null === ie || void 0 === ie ? void 0 : ie.persistent;
        if (de && !BM || !de && !fM) return;
        const me = Me();
        if (Fe = Math.min(ke + fe, (null !== (Ue = null === me || void 0 === me ? void 0 : me.started) && void 0 !== Ue ? Ue : ke) + Ee, (null !== (Ke = null === me || void 0 === me ? void 0 : me.lastActivity) && void 0 !== Ke ? Ke : ke) + Ne), !1 === ee && aM(me)) {
          var Oe;
          ge && Pe(UM(UM({}, me), {}, {
            lastActivity: ke
          }));
          const ee = null === (Oe = Qe.metas.value.session) || void 0 === Oe ? void 0 : Oe.id;
          null != Be && null != me.sessionMeta && me.sessionId !== ee && Be(me.sessionMeta)
        } else {
          var Re, ue, Ze;
          let ee = JM(AM({
            isSampled: KM(Qe)
          }, Qe), me, Qe);
          Fe = ke + fe, Pe(ee), null === (Re = Qe.api) || void 0 === Re || Re.setSession(ee.sessionMeta), null === ie || void 0 === ie || null === (ue = ie.onSessionChange) || void 0 === ue || ue.call(ie, null !== (Ze = null === me || void 0 === me ? void 0 : me.sessionMeta) && void 0 !== Ze ? Ze : null, ee.sessionMeta)
        }
      }
    }

    function wM(ee) {
      let Me, {
          fetchUserSession: Pe,
          storeUserSession: Be,
          updateInterval: fe = 0
        } = ee,
        Ee = 0;
      return ee => {
        const Ne = kM();
        if (ee === Me && Ne < Ee && Ee - Ne <= fe) return;
        Me = ee, Ee = Ne + fe;
        const Qe = Pe();
        (null === Qe || void 0 === Qe ? void 0 : Qe.sessionId) === ee && aM(Qe) && Be(UM(UM({}, Qe), {}, {
          lastActivity: Ne
        }))
      }
    }

    function JM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : me;
      var Be, fe, Ee, Ne, Qe, Fe;
      const ge = UM(UM({}, ee), {}, {
          sessionMeta: {
            id: ee.sessionId,
            attributes: lM(UM(UM(UM({}, null === (Be = Pe.config.sessionTracking) || void 0 === Be || null === (Be = Be.session) || void 0 === Be ? void 0 : Be.attributes), null !== (fe = null === (Ee = Pe.metas.value.session) || void 0 === Ee ? void 0 : Ee.attributes) && void 0 !== fe ? fe : {}), {}, {
              isSampled: ee.isSampled.toString()
            }))
          }
        }),
        Ue = null !== (Ne = null === (Qe = Pe.metas.value.session) || void 0 === Qe ? void 0 : Qe.overrides) && void 0 !== Ne ? Ne : null === Me || void 0 === Me || null === (Fe = Me.sessionMeta) || void 0 === Fe ? void 0 : Fe.overrides;
      ze(Ue) || (ge.sessionMeta.overrides = Ue);
      const Ke = null === Me || void 0 === Me ? void 0 : Me.sessionId;
      return null != Ke && (ge.sessionMeta.attributes.previousSession = Ke), ge
    }

    function XM(ee) {
      let {
        fetchUserSession: Me,
        storeUserSession: Pe
      } = ee, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me, fe = !1;
      return function(ee) {
        if (fe) return;
        const Ee = ee.session,
          Ne = Me();
        let Qe = null === Ee || void 0 === Ee ? void 0 : Ee.id;
        const Fe = null === Ee || void 0 === Ee ? void 0 : Ee.attributes,
          ge = null === Ee || void 0 === Ee ? void 0 : Ee.overrides,
          Ue = null === Ne || void 0 === Ne ? void 0 : Ne.sessionMeta,
          Ke = null === Ue || void 0 === Ue ? void 0 : Ue.overrides,
          ke = !!ge && !uM(ge, Ke),
          ie = !!Fe && !uM(Fe, null === Ue || void 0 === Ue ? void 0 : Ue.attributes);
        if (Ee && Qe !== (null === Ne || void 0 === Ne ? void 0 : Ne.sessionId) || ie || ke) {
          var de, me;
          const ee = null != Ne && Qe === Ne.sessionId,
            Me = JM(ee ? Ne : AM({
              sessionId: Qe,
              isSampled: KM(Be)
            }, Be), Ne, Be),
            Ee = null === Ne || void 0 === Ne || null === (de = Ne.sessionMeta) || void 0 === de || null === (de = de.attributes) || void 0 === de ? void 0 : de.previousSession;
          ee && null != Ee && Ee !== Me.sessionId && (Me.sessionMeta.attributes.previousSession = Ee), (null === (me = Me.sessionMeta.attributes) || void 0 === me ? void 0 : me.previousSession) === Me.sessionId && delete Me.sessionMeta.attributes.previousSession, Pe(Me),
            function(ee, Me) {
              let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var fe, Ee, Ne;
              if (!Me) return;
              const Qe = Pe.serviceName,
                Fe = null !== (fe = null !== (Ee = Be.serviceName) && void 0 !== Ee ? Ee : null === (Ne = ee.metas.value.app) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== fe ? fe : "";
              Qe && Qe !== Fe && ee.api.pushEvent(vM, {
                serviceName: Qe,
                previousServiceName: Fe
              })
            }(Be, ke, ge, Ke), fe = !0;
          try {
            Be.api.setSession(Me.sessionMeta)
          } finally {
            fe = !1
          }
        }
      }
    }

    function lM(ee) {
      const Me = {};
      for (const Pe of Object.keys(ee)) {
        const Be = ee[Pe];
        void 0 !== Be && (Me[Pe] = Be)
      }
      return Me
    }

    function GM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ee && void 0 !== ee ? ee : {}, function() {
        const ee = new WeakSet;
        return function(Me, Pe) {
          if (Ae(Pe) && null !== Pe) {
            if (ee.has(Pe)) return null;
            ee.add(Pe)
          }
          return Pe
        }
      }())
    }

    function VM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Me = {};
      for (const [Pe, Be] of Object.entries(ee)) Me[Pe] = Ae(Be) && null !== Be ? GM(Be) : String(Be);
      return Me
    }
    var yM = class ee {
      constructor() {
        var Me = this;
        let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : me;
        this.context = Pe, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ee => {
          this.adopting = !0;
          try {
            var Me;
            null === (Me = this.context.api) || void 0 === Me || Me.setSession(ee)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Me.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = wM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: Qe
        }), this.updateUserSession = oM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Qe
        }, Pe), this.init()
      }
      static removeUserSession() {
        PM(fe, ee.storageTypeLocal)
      }
      static storeUserSession(Me) {
        MM(fe, GM(Me), ee.storageTypeLocal)
      }
      static fetchUserSession() {
        const Me = eM(fe, ee.storageTypeLocal);
        return Me ? JSON.parse(Me) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Me = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Me && this.recordActivity(Me)
          }
        })), this.context.metas.addListener(XM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    yM.storageTypeLocal = he;
    var LM = class ee {
      constructor() {
        var Me = this;
        let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : me;
        this.context = Pe, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Me.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = wM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: Qe
        }), this.updateUserSession = oM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: Qe
        }, Pe), this.init()
      }
      static removeUserSession() {
        PM(fe, ee.storageTypeSession)
      }
      static storeUserSession(Me) {
        MM(fe, GM(Me), ee.storageTypeSession)
      }
      static fetchUserSession() {
        const Me = eM(fe, ee.storageTypeSession);
        return Me ? JSON.parse(Me) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Me = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Me && this.recordActivity(Me)
          }
        })), this.context.metas.addListener(XM({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    LM.storageTypeSession = se;
    const CM = new WeakMap;

    function WM(ee) {
      let Me = CM.get(ee);
      if (!Me) {
        let Pe = [],
          Be = [];
        Me = {
          addSessionUpdateListener: ee => {
            Pe.push(ee)
          },
          removeSessionUpdateListener: ee => {
            Pe = Pe.filter((Me => Me !== ee))
          },
          notifySessionUpdate: ee => {
            Pe.forEach((Me => Me(ee)))
          },
          shouldCapture: () => Be.every((ee => ee())),
          addCaptureFilter: ee => {
            Be.push(ee)
          },
          removeCaptureFilter: ee => {
            Be = Be.filter((Me => Me !== ee))
          }
        }, CM.set(ee, Me)
      }
      return Me
    }
    var YM = class {
      constructor(ee, Me, Pe) {
        this.metas = ee, this.transports = Me, this.onActivate = Pe, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ee => {
          var Me, Pe, Be;
          const fe = this.pending;
          var Ee, Ne;
          if ("overrides" === ee.type) return void(this.pending = {
            reset: null !== (Ee = null === fe || void 0 === fe ? void 0 : fe.reset) && void 0 !== Ee && Ee,
            inheritOverrides: null === (Ne = null === fe || void 0 === fe ? void 0 : fe.inheritOverrides) || void 0 === Ne || Ne,
            session: UM(UM({}, null === fe || void 0 === fe ? void 0 : fe.session), {}, {
              overrides: UM(UM({}, null === fe || void 0 === fe ? void 0 : fe.session.overrides), ee.overrides)
            })
          });
          const Qe = ee.session,
            Fe = ze(Qe) || null != Qe && "id" in Qe && !Qe.id,
            ge = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.overrides) && void 0 !== Me ? Me : null === fe || void 0 === fe ? void 0 : fe.session.overrides;
          this.pending = {
            reset: Fe || !(null === Qe || void 0 === Qe ? void 0 : Qe.id) && null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.reset) && void 0 !== Pe && Pe,
            inheritOverrides: !(!ee.overrides && void 0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.overrides)) && (null === (Be = null === fe || void 0 === fe ? void 0 : fe.inheritOverrides) || void 0 === Be || Be),
            session: {
              id: null === Qe || void 0 === Qe ? void 0 : Qe.id,
              attributes: (null === Qe || void 0 === Qe ? void 0 : Qe.attributes) && UM({}, Qe.attributes),
              overrides: ee.overrides ? UM(UM({}, null === fe || void 0 === fe ? void 0 : fe.session.overrides), ee.overrides) : ge && UM({}, ge)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ee, Me;
        this.waiting = !0, WM(this.metas).addSessionUpdateListener(this.recordUpdate), WM(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ee = (Me = this.metas).addCaptureListener) || void 0 === ee || ee.call(Me, this.activate), this.activate()
      }
      destroy() {
        var ee, Me;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), WM(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ee = (Me = this.metas).removeCaptureListener) || void 0 === ee || ee.call(Me, this.activate), WM(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function TM(ee) {
      return (null === ee || void 0 === ee ? void 0 : ee.persistent) ? yM : LM
    }

    function xM() {}
    let HM = function(ee) {
      return ee[ee.OFF = 0] = "OFF", ee[ee.ERROR = 1] = "ERROR", ee[ee.WARN = 2] = "WARN", ee[ee.INFO = 3] = "INFO", ee[ee.VERBOSE = 4] = "VERBOSE", ee
    }({});
    const qM = {
        debug: xM,
        error: xM,
        info: xM,
        prefix: "Faro",
        warn: xM
      },
      zM = 1;

    function pM(ee) {
      return pM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, pM(ee)
    }

    function cM(ee) {
      var Me = function(ee, Me) {
        if ("object" != pM(ee) || !ee) return ee;
        var Pe = ee[Symbol.toPrimitive];
        if (void 0 !== Pe) {
          var Be = Pe.call(ee, Me || "default");
          if ("object" != pM(Be)) return Be;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Me ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == pM(Me) ? Me : Me + ""
    }

    function jM(ee, Me, Pe) {
      return (Me = cM(Me)) in ee ? Object.defineProperty(ee, Me, {
        value: Pe,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Me] = Pe, ee
    }

    function sM(ee, Me) {
      var Pe = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Be = Object.getOwnPropertySymbols(ee);
        Me && (Be = Be.filter((function(Me) {
          return Object.getOwnPropertyDescriptor(ee, Me).enumerable
        }))), Pe.push.apply(Pe, Be)
      }
      return Pe
    }

    function hM(ee) {
      for (var Me = 1; Me < arguments.length; Me++) {
        var Pe = null != arguments[Me] ? arguments[Me] : {};
        Me % 2 ? sM(Object(Pe), !0).forEach((function(Me) {
          jM(ee, Me, Pe[Me])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : sM(Object(Pe)).forEach((function(Me) {
          Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
        }))
      }
      return ee
    }
    const tM = hM({}, console);
    var eP = class {
        constructor() {
          this.unpatchedConsole = tM, this.internalLogger = qM, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.internalLogger.debug(`${this.name}\n`, ...Me)
        }
        logInfo() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.internalLogger.info(`${this.name}\n`, ...Me)
        }
        logWarn() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.internalLogger.warn(`${this.name}\n`, ...Me)
        }
        logError() {
          for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
          this.internalLogger.error(`${this.name}\n`, ...Me)
        }
      },
      MP = class extends eP {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const PP = "2.12.1";
    var BP = class extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = PP, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ee) {
        var Me;
        const Pe = ee.session;
        if (Pe && Pe.id !== (null === (Me = this.notifiedSession) || void 0 === Me ? void 0 : Me.id)) {
          var Be;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Pe);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Be = Pe.attributes) || void 0 === Be ? void 0 : Be.previousSession)) return this.api.pushEvent(bM, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Pe);
          this.notifiedSession = Pe, this.api.pushEvent(IM, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ee, Me, Pe) {
        const Be = null === Pe || void 0 === Pe ? void 0 : Pe.session;
        let fe, Ee, Ne = ee.fetchUserSession();
        if (Me.persistent && Me.maxSessionPersistenceTime && Ne) {
          const ee = kM();
          Ne.lastActivity < ee - Me.maxSessionPersistenceTime && (yM.removeUserSession(), Ne = null)
        }
        const Qe = aM(Ne);
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.reset) || !Qe || (null === Be || void 0 === Be ? void 0 : Be.id) && Be.id !== (null === Ne || void 0 === Ne ? void 0 : Ne.sessionId)) {
          var Fe, ge, Ue, Ke, ke, ie;
          Ee = AM({
            sessionId: (null === Pe || void 0 === Pe ? void 0 : Pe.reset) ? void 0 : null !== (Fe = null === Be || void 0 === Be ? void 0 : Be.id) && void 0 !== Fe ? Fe : null === (ge = Me.session) || void 0 === ge ? void 0 : ge.id,
            isSampled: KM(this)
          }, this);
          const ee = Ee.sessionId,
            de = Pe && Qe ? null === Ne || void 0 === Ne || null === (Ue = Ne.sessionMeta) || void 0 === Ue ? void 0 : Ue.overrides : void 0,
            me = de ? UM(UM({}, null === (Ke = Me.session) || void 0 === Ke ? void 0 : Ke.overrides), de) : null === (ke = Me.session) || void 0 === ke ? void 0 : ke.overrides;
          Ee.sessionMeta = UM({
            id: ee,
            attributes: UM({
              isSampled: Ee.isSampled.toString()
            }, null === (ie = Me.session) || void 0 === ie ? void 0 : ie.attributes)
          }, me ? {
            overrides: me
          } : {}), fe = IM
        } else {
          var de, me;
          const ee = null === Ne || void 0 === Ne ? void 0 : Ne.sessionId;
          Ee = AM({
            sessionId: ee,
            isSampled: Ne.isSampled || !1,
            started: null === Ne || void 0 === Ne ? void 0 : Ne.started
          }, this);
          const Pe = null === Ne || void 0 === Ne ? void 0 : Ne.sessionMeta,
            Be = UM(UM({}, null === (de = Me.session) || void 0 === de ? void 0 : de.overrides), null === Pe || void 0 === Pe ? void 0 : Pe.overrides);
          Ee.sessionMeta = UM(UM({}, Me.session), {}, {
            id: ee,
            attributes: UM(UM(UM({}, null === (me = Me.session) || void 0 === me ? void 0 : me.attributes), null === Pe || void 0 === Pe ? void 0 : Pe.attributes), {}, {
              isSampled: Ee.isSampled.toString()
            }),
            overrides: Be
          }), fe = DM
        }
        var Oe;
        if (Be && (Ee.sessionMeta = UM(UM({}, Ee.sessionMeta), {}, {
            attributes: UM(UM(UM({}, null === (Oe = Ee.sessionMeta) || void 0 === Oe ? void 0 : Oe.attributes), Be.attributes), {}, {
              isSampled: Ee.isSampled.toString()
            })
          }), Be.overrides)) {
          const ee = (null === Pe || void 0 === Pe ? void 0 : Pe.inheritOverrides) ? UM(UM({}, Ee.sessionMeta.overrides), Be.overrides) : Be.overrides;
          Object.keys(ee).length > 0 ? Ee.sessionMeta.overrides = ee : delete Ee.sessionMeta.overrides
        }
        return {
          initialSession: Ee,
          lifecycleType: fe
        }
      }
      registerBeforeSendHook(ee) {
        var Me;
        this.beforeSendHook = Me => {
          var Pe, Be;
          const fe = null === (Pe = Me.meta.session) || void 0 === Pe ? void 0 : Pe.id;
          fe && !this.transports.isPaused() && ee(fe);
          const Ee = null === (Be = Me.meta.session) || void 0 === Be ? void 0 : Be.attributes;
          if (Ee && "true" === (null === Ee || void 0 === Ee ? void 0 : Ee.isSampled)) {
            var Ne;
            let ee = JSON.parse(JSON.stringify(Me));
            const Pe = null === (Ne = ee.meta.session) || void 0 === Ne ? void 0 : Ne.attributes;
            var Qe;
            if (null === Pe || void 0 === Pe || delete Pe.isSampled, 0 === Object.keys(null !== Pe && void 0 !== Pe ? Pe : {}).length) null === (Qe = ee.meta.session) || void 0 === Qe || delete Qe.attributes;
            return ee
          }
          return null
        }, null === (Me = this.transports) || void 0 === Me || Me.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ee;
        this.logDebug("init session instrumentation");
        const Me = document.prerendering;
        var Pe;
        if ((null === (ee = this.config.sessionTracking) || void 0 === ee ? void 0 : ee.enabled) && (Me || this.prerenderSession)) return null !== (Pe = this.prerenderSession) && void 0 !== Pe || (this.prerenderSession = new YM(this.metas, this.transports, (ee => {
          this.prerenderSession = void 0, this.initializeSession(ee)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ee) {
        const Me = this.config.sessionTracking;
        if (null === Me || void 0 === Me ? void 0 : Me.enabled) {
          var Pe, Be;
          const fe = TM(Me),
            Ee = new fe(this);
          this.isAdoptingSession = Ee.isAdopting, this.registerBeforeSendHook(Ee.recordActivity);
          const {
            initialSession: Ne,
            lifecycleType: Qe
          } = this.createInitialSession(fe, Me, ee);
          fe.storeUserSession(Ne);
          const Fe = Ne.sessionMeta;
          this.notifiedSession = Fe, this.api.setSession(Fe), this.captureListener = () => {
            this.transports.isPaused() || Ee.updateSession({
              refreshActivity: !1
            })
          }, null === (Pe = (Be = this.metas).addCaptureListener) || void 0 === Pe || Pe.call(Be, this.captureListener), Qe === IM && this.api.pushEvent(IM, {}, void 0, {
            skipDedupe: !0
          }), Qe === DM && this.api.pushEvent(DM, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ee, Me, Pe;
        (null === (ee = this.prerenderSession) || void 0 === ee || ee.destroy(), this.captureListener) && (null === (Me = (Pe = this.metas).removeCaptureListener) || void 0 === Me || Me.call(Pe, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function fP(ee, Me, Pe, Be) {
      const fe = {
        filename: ee || document.location.href,
        function: Me || "?"
      };
      return void 0 !== Pe && (fe.lineno = Pe), void 0 !== Be && (fe.colno = Be), fe
    }
    const EP = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      NP = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      QP = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      FP = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      gP = "safari-extension",
      UP = "safari-web-extension",
      KP = /Minified React error #\d+;/i;

    function kP(ee, Me) {
      const Pe = null === ee || void 0 === ee ? void 0 : ee.includes(gP),
        Be = !Pe && (null === ee || void 0 === ee ? void 0 : ee.includes("safari-web-extension"));
      return Pe || Be ? [(null === ee || void 0 === ee ? void 0 : ee.includes("@")) ? ee.split("@")[0] : ee, Pe ? `${gP}:${Me}` : `${UP}:${Me}`] : [ee, Me]
    }
    const iP = 1024;

    function dP(ee) {
      let Me = [];
      ee.stacktrace ? Me = ee.stacktrace.split("\n").filter(((ee, Me) => Me % 2 === 0)) : ee.stack && (Me = ee.stack.split("\n"));
      const Pe = Me.reduce(((Me, Pe, Be) => {
        if (Pe.length > iP) return Me;
        let fe, Ee, Ne, Qe, Fe;
        if (fe = EP.exec(Pe)) {
          if (Ee = fe[1], Ne = fe[2], Qe = fe[3], Fe = fe[4], null === Ne || void 0 === Ne ? void 0 : Ne.startsWith("eval")) {
            const ee = NP.exec(Ne);
            ee && (Ne = ee[1], Qe = ee[2], Fe = ee[3])
          }
          Ne = (null === Ne || void 0 === Ne ? void 0 : Ne.startsWith("address at ")) ? Ne.substring(11) : Ne, [Ee, Ne] = kP(Ee, Ne)
        } else if (fe = QP.exec(Pe)) {
          if (Ee = fe[1], Ne = fe[3], Qe = fe[4], Fe = fe[5], Ne && Ne.includes(" > eval")) {
            const ee = FP.exec(Ne);
            ee && (Ee = Ee || "eval", Ne = ee[1], Qe = ee[2])
          } else 0 === Be && !Fe && De(ee.columnNumber) && (Fe = String(ee.columnNumber + 1));
          [Ee, Ne] = kP(Ee, Ne)
        }
        return (Ne || Ee) && Me.push(fP(Ne, Ee, Qe ? Number(Qe) : void 0, Fe ? Number(Fe) : void 0)), Me
      }), []);
      return KP.test(ee.message) ? Pe.slice(1) : Pe
    }

    function mP(ee) {
      return {
        frames: dP(ee)
      }
    }
    const OP = "http-request-start",
      RP = "http-request-end";
    var uP = class ee {
      constructor() {
        this.subscribers = []
      }
      subscribe(ee) {
        return this.subscribers.push(ee), {
          unsubscribe: () => this.unsubscribe(ee)
        }
      }
      unsubscribe(ee) {
        this.subscribers = this.subscribers.filter((Me => Me !== ee))
      }
      notify(ee) {
        this.subscribers.forEach((Me => Me(ee)))
      }
      first() {
        const Me = new ee,
          Pe = ee => {
            Me.notify(ee), Be.unsubscribe()
          },
          Be = this.subscribe(Pe),
          fe = Me.unsubscribe.bind(Me);
        return this.withUnsubscribeOverride(Me, fe, Pe)
      }
      takeWhile(Me) {
        const Pe = new ee,
          Be = ee => {
            Me(ee) ? Pe.notify(ee) : Pe.unsubscribe(Be)
          };
        this.subscribe(Be);
        const fe = Pe.unsubscribe.bind(Pe);
        return this.withUnsubscribeOverride(Pe, fe, Be)
      }
      filter(Me) {
        const Pe = new ee,
          Be = ee => {
            Me(ee) && Pe.notify(ee)
          };
        this.subscribe(Be);
        const fe = Pe.unsubscribe.bind(Pe);
        return this.withUnsubscribeOverride(Pe, fe, Be)
      }
      merge() {
        const Me = new ee,
          Pe = [];
        for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
        fe.forEach((ee => {
          const Be = ee.subscribe((ee => {
            Me.notify(ee)
          }));
          Pe.push(Be)
        }));
        const Ne = Me.unsubscribeAll.bind(Me);
        return Me.unsubscribe = () => {
          Pe.forEach((ee => ee.unsubscribe())), Ne()
        }, Me
      }
      withUnsubscribeOverride(ee, Me, Pe) {
        return ee.unsubscribe = ee => {
          Me(ee), this.unsubscribe(Pe)
        }, ee
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let ZP = function(ee) {
      return ee.TRACE = "trace", ee.DEBUG = "debug", ee.INFO = "info", ee.LOG = "log", ee.WARN = "warn", ee.ERROR = "error", ee
    }({});
    const SP = "log",
      rP = ["trace", "debug", "info", "log", "warn", "error"];
    let IP, DP = !1;
    const bP = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      vP = "Error",
      nP = ee => ee.map((ee => Ae(ee) ? GM(ee) : String(ee))).join(" ");

    function AP(ee) {
      let Me, Pe, Be, fe, Ee = [];
      if (Le(ee) && ee.error) Me = ee.error.message, Pe = ee.error.name, Ee = dP(ee.error);
      else if ((Be = Ce(ee)) || We(ee)) {
        const {
          name: fe,
          message: Ee
        } = ee;
        Pe = null !== fe && void 0 !== fe ? fe : Be ? "DOMError" : "DOMException", Me = Ee ? `${Pe}: ${Ee}` : Pe
      } else ye(ee) ? (Pe = ee.name, Me = ee.message, Ee = dP(ee)) : (Ae(ee) || (fe = Ge(ee))) && (Pe = fe ? ee.constructor.name : void 0, Me = `Non-Error exception captured with keys: ${Object.keys(ee)}`);
      return [Me, Pe, Ee]
    }

    function aP(ee) {
      const [Me, Pe, Be, fe, Ee] = ee;
      let Ne, Qe, Fe = [];
      const ge = Ie(Me),
        Ue = fP(Pe, "?", Be, fe);
      return Ee || !ge ? ([Ne, Qe, Fe] = AP(null !== Ee && void 0 !== Ee ? Ee : Me), 0 === Fe.length && (Fe = [Ue])) : ge && ([Ne, Qe] = function(ee) {
        var Me, Pe;
        const Be = ee.match(bP),
          fe = null !== (Me = null === Be || void 0 === Be ? void 0 : Be[1]) && void 0 !== Me ? Me : vP;
        return [null !== (Pe = null === Be || void 0 === Be ? void 0 : Be[2]) && void 0 !== Pe ? Pe : ee, fe]
      }(Me), Fe = [Ue]), {
        value: Ne,
        type: Qe,
        stackFrames: Fe
      }
    }

    function oP(ee, Me) {
      return ye(ee[0]) ? aP(ee) : {
        value: Me(ee)
      }
    }
    const wP = ee => ee.map((ee => {
      try {
        return String(ee)
      } catch (Me) {
        return ""
      }
    })).join(" ");
    var JP = class ee extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = PP, this.errorSerializer = wP
      }
      initialize() {
        var Me, Pe;
        const Be = this.config.consoleInstrumentation,
          fe = (null === Be || void 0 === Be ? void 0 : Be.serializeErrors) || !!(null === Be || void 0 === Be ? void 0 : Be.errorSerializer);
        this.errorSerializer = fe ? null !== (Me = null === Be || void 0 === Be ? void 0 : Be.errorSerializer) && void 0 !== Me ? Me : nP : wP;
        const Ee = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.disabledLevels) && void 0 !== Pe ? Pe : ee.defaultDisabledLevels,
          Ne = function(ee) {
            if (IP || (IP = new uP), !DP) {
              const Me = null !== ee && void 0 !== ee ? ee : tM;
              rP.forEach((ee => {
                console[ee] = function() {
                  for (var Pe, Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
                  IP.notify({
                    type: "console",
                    level: ee,
                    args: fe
                  }), null === (Pe = Me[ee]) || void 0 === Pe || Pe.apply(console, fe)
                }
              })), DP = !0
            }
            return IP
          }(this.unpatchedConsole);
        this.subscription = Ne.subscribe((Me => {
          let {
            level: Pe,
            args: fe
          } = Me;
          if (!Ee.includes(Pe)) try {
            if (Pe !== ZP.ERROR || (null === Be || void 0 === Be ? void 0 : Be.consoleErrorAsLog))
              if (Pe === ZP.ERROR && (null === Be || void 0 === Be ? void 0 : Be.consoleErrorAsLog)) {
                const {
                  value: Me,
                  type: Be,
                  stackFrames: Ee
                } = oP(fe, this.errorSerializer);
                this.api.pushLog(Me ? [ee.consoleErrorPrefix + Me] : fe, {
                  level: Pe,
                  context: {
                    value: null !== Me && void 0 !== Me ? Me : "",
                    type: null !== Be && void 0 !== Be ? Be : "",
                    stackFrames: (null === Ee || void 0 === Ee ? void 0 : Ee.length) ? nP(Ee) : ""
                  }
                })
              } else this.api.pushLog(fe, {
                level: Pe
              });
            else {
              const {
                value: Me,
                type: Pe,
                stackFrames: Be
              } = oP(fe, this.errorSerializer);
              if (Me && !Pe && !Be) return void this.api.pushError(new Error(ee.consoleErrorPrefix + Me));
              this.api.pushError(new Error(ee.consoleErrorPrefix + Me), {
                type: Pe,
                stackFrames: Be
              })
            }
          } catch (Ne) {
            this.logError(Ne)
          }
        }))
      }
      destroy() {
        var ee;
        null === (ee = this.subscription) || void 0 === ee || ee.unsubscribe(), this.subscription = void 0
      }
    };
    JP.defaultDisabledLevels = [ZP.DEBUG, ZP.TRACE, ZP.LOG], JP.consoleErrorPrefix = "console.error: ";
    const XP = [];
    var lP = class extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = PP
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ee) {
            const Me = window.onerror;
            window.onerror = function() {
              for (var Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
              try {
                const {
                  value: Me,
                  type: Pe,
                  stackFrames: fe
                } = aP(Be), Ee = Be[4];
                if (Me) {
                  const Be = {
                    type: Pe,
                    stackFrames: fe
                  };
                  null != Ee && (Be.originalError = Ee), ee.pushError(new Error(Me), Be)
                }
              } finally {
                null === Me || void 0 === Me || Me.apply(window, Be)
              }
            }
          }(this.api),
          function(ee) {
            const Me = Me => {
              var Pe;
              let Be, fe, Ee = Me;
              if (Ee.reason) Ee = Me.reason;
              else if (null === (Pe = Me.detail) || void 0 === Pe ? void 0 : Pe.reason) {
                var Ne;
                Ee = null === (Ne = Me.detail) || void 0 === Ne ? void 0 : Ne.reason
              }
              let Qe = [];
              Xe(Ee) ? (Be = `Non-Error promise rejection captured with value: ${String(Ee)}`, fe = "UnhandledRejection") : [Be, fe, Qe] = AP(Ee), Be && ee.pushError(new Error(Be), {
                type: fe,
                stackFrames: Qe
              })
            };
            window.addEventListener("unhandledrejection", Me), XP.push(Me)
          }(this.api)
      }
    };
    const GP = "unknown";
    var VP = class extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = PP, this.waitingForActivation = !1, this.sendViewChangedEvent = ee => {
          var Me;
          if (this.waitingForActivation || document.prerendering) return;
          const Pe = ee.view;
          if (Pe && Pe.name !== (null === (Me = this.notifiedView) || void 0 === Me ? void 0 : Me.name)) {
            var Be, fe, Ee;
            const ee = null !== (Be = null === (fe = this.notifiedView) || void 0 === fe ? void 0 : fe.name) && void 0 !== Be ? Be : GP;
            this.notifiedView = Pe, this.api.pushEvent(rM, {
              fromView: ee,
              toView: null !== (Ee = Pe.name) && void 0 !== Ee ? Ee : GP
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
    class yP {
      t;
      o = 0;
      i = [];
      l(ee) {
        if (ee.hadRecentInput) return;
        const Me = this.i[0],
          Pe = this.i.at(-1);
        this.o && Me && Pe && ee.startTime - Pe.startTime < 1e3 && ee.startTime - Me.startTime < 5e3 ? (this.o += ee.value, this.i.push(ee)) : (this.o = ee.value, this.i = [ee]), this.t?.(ee)
      }
    }
    const LP = () => {
        const ee = performance.getEntriesByType("navigation")[0];
        if (ee && ee.responseStart > 0 && ee.responseStart < performance.now()) return ee
      },
      CP = ee => {
        if ("loading" === document.readyState) return "loading";
        const Me = LP();
        if (Me) {
          if (ee < Me.domInteractive) return "loading";
          if (0 === Me.domContentLoadedEventStart || ee < Me.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Me.domComplete || ee < Me.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      WP = ee => {
        const Me = ee.nodeName;
        return 1 === ee.nodeType ? Me.toLowerCase() : Me.toUpperCase().replace(/^#/, "")
      },
      YP = ee => {
        let Me = "";
        try {
          for (; 9 !== ee?.nodeType;) {
            const Pe = ee,
              Be = Pe.id ? "#" + Pe.id : [WP(Pe), ...Array.from(Pe.classList ?? []).sort()].join(".");
            if (Me.length + Be.length > 99) return Me || Be;
            if (Me = Me ? Be + ">" + Me : Be, Pe.id) break;
            ee = Pe.parentNode
          }
        } catch {}
        return Me
      },
      TP = new WeakMap;

    function xP(ee, Me) {
      let Pe = TP.get(Me);
      return Pe || (Pe = new WeakMap, TP.set(Me, Pe)), Pe.get(ee) || Pe.set(ee, new Me), Pe.get(ee)
    }
    let HP = -1;
    const qP = () => HP,
      zP = ee => {
        addEventListener("pageshow", (Me => {
          Me.persisted && (HP = Me.timeStamp, ee(Me))
        }), !0)
      },
      pP = (ee, Me, Pe, Be) => {
        let fe, Ee;
        return Ne => {
          Me.value >= 0 && (Ne || Be) && (Ee = Me.value - (fe ?? 0), (Ee || void 0 === fe) && (fe = Me.value, Me.delta = Ee, Me.rating = ((ee, Me) => ee > Me[1] ? "poor" : ee > Me[0] ? "needs-improvement" : "good")(Me.value, Pe), ee(Me)))
        }
      },
      cP = ee => {
        requestAnimationFrame((() => requestAnimationFrame((() => ee()))))
      },
      jP = () => LP()?.activationStart ?? 0;
    let sP = -1;
    const hP = new Set,
      tP = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      eB = ee => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ee.type)
            for (const ee of hP) ee();
          isFinite(sP) || (sP = "visibilitychange" === ee.type ? ee.timeStamp : 0, removeEventListener("prerenderingchange", eB, !0))
        }
      },
      MB = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (sP = 1 / 0), sP < 0) {
          const ee = jP(),
            Me = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Me => "hidden" === Me.name && Me.startTime >= ee))?.startTime;
          sP = Me ?? tP(), addEventListener("visibilitychange", eB, !0), addEventListener("prerenderingchange", eB, !0), zP((() => {
            setTimeout((() => {
              sP = tP()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return sP
          },
          onHidden(ee) {
            hP.add(ee)
          }
        }
      },
      PB = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Ne = arguments.length > 6 ? arguments[6] : void 0;
        const Qe = LP(),
          Fe = Qe?.navigationId || 0;
        let ge = "navigate";
        return Pe ? ge = Pe : qP() >= 0 ? ge = "back-forward-cache" : Qe && (document.prerendering || jP() > 0 ? ge = "prerender" : document.wasDiscarded ? ge = "restore" : Qe.type && (ge = Qe.type.replace(/_/g, "-"))), {
          name: ee,
          value: Me,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: ge,
          navigationId: Be || Fe,
          navigationInteractionId: fe,
          navigationURL: Ee || Qe?.name,
          navigationStartTime: Ne || 0
        }
      },
      BB = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Be = ee.filter((ee => PerformanceObserver.supportedEntryTypes.includes(ee)));
          if (Be.length > 0) {
            const ee = new PerformanceObserver((ee => {
              queueMicrotask((() => {
                const Pe = ee.getEntries();
                Be.length > 1 && Pe.sort(((ee, Me) => ee.startTime + ee.duration - (Me.startTime + Me.duration))), Me(Pe)
              }))
            }));
            for (const Me of Be) ee.observe({
              type: Me,
              buffered: !0,
              ...Pe
            });
            return ee
          }
        } catch {}
      },
      fB = ee => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ee && ee.reportSoftNavs,
      EB = (ee, Me) => {
        if (ee.set(Me.navigationId, Me), ee.size > 2) {
          const Me = ee.keys().next().value;
          void 0 !== Me && ee.delete(Me)
        }
      },
      NB = ee => {
        let Me = !1;
        return () => {
          Me || (ee(), Me = !0)
        }
      };
    class QB {
      u
    }
    const FB = ee => {
        document.prerendering ? addEventListener("prerenderingchange", ee, !0) : ee()
      },
      gB = [1800, 3e3],
      UB = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = fB(Me);
        FB((() => {
          const Be = xP(Me, QB),
            fe = MB();
          let Ee, Ne = PB("FCP");
          const Qe = BB(["paint"], (ee => {
            for (const Me of ee) "first-contentful-paint" === Me.name && (Qe.disconnect(), Me.startTime < fe.firstHiddenTime && (Ne.value = Math.max(Me.startTime - jP(), 0), Ne.entries.push(Me), Ne.navigationId = Me.navigationId || Ne.navigationId, Ee(!0)))
          }));
          Qe && (Ee = pP(ee, Ne, gB, Me.reportAllChanges), zP((Pe => {
            Ne = PB("FCP", -1, "back-forward-cache", Ne.navigationId, Ne.navigationInteractionId, Ne.navigationURL, qP()), Ee = pP(ee, Ne, gB, Me.reportAllChanges), cP((() => {
              Ne.value = performance.now() - Pe.timeStamp, Ee(!0)
            }))
          }))), Pe && BB(["soft-navigation"], (Pe => {
            Pe.forEach((Pe => {
              Be.u && Pe.navigationId && EB(Be.u, Pe);
              const fe = Math.max((Pe.presentationTime || Pe.paintTime || 0) - Pe.startTime, 0);
              Ne = PB("FCP", fe, "soft-navigation", Pe.navigationId, Pe.interactionId, Pe.name, Pe.startTime), Ee = pP(ee, Ne, gB, Me.reportAllChanges), Ee(!0)
            }))
          }), Me)
        }))
      },
      KB = [.1, .25],
      kB = ee => ee.find((ee => 1 === ee.node?.nodeType)) || ee[0];
    let iB = 0,
      dB = 1 / 0,
      mB = 0;
    const OB = ee => {
      for (const Me of ee) Me.interactionId && (dB = Math.min(dB, Me.interactionId), mB = Math.max(mB, Me.interactionId), iB = mB ? (mB - dB) / 7 + 1 : 0)
    };
    let RB;
    const uB = () => RB ? iB : performance.interactionCount ?? 0;
    class ZB {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return uB() - this.h
      }
      D() {
        this.h = uB(), this.v.length = 0, this.p.clear()
      }
      S(ee) {
        const Me = this.T(),
          Pe = Math.min(this.v.length - 1, Math.floor(Me / 50));
        return !Me || -1 !== Pe || "soft-navigation" !== ee && "back-forward-cache" !== ee ? this.v[Pe] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ee) {
        if (this.m?.(ee), !ee.interactionId) return;
        const Me = this.v.at(-1);
        let Pe = this.p.get(ee.interactionId);
        if (Pe || this.v.length < 10 || ee.duration > Me.k) {
          if (Pe ? ee.duration > Pe.k ? (Pe.entries = [ee], Pe.k = ee.duration) : ee.duration === Pe.k && ee.startTime === Pe.entries[0].startTime && Pe.entries.push(ee) : (Pe = {
              id: ee.interactionId,
              entries: [ee],
              k: ee.duration
            }, this.p.set(Pe.id, Pe), this.v.push(Pe)), this.v.sort(((ee, Me) => Me.k - ee.k)), this.v.length > 10) {
            const ee = this.v.splice(10);
            for (const Me of ee) this.p.delete(Me.id)
          }
          this.M?.(Pe)
        }
      }
    }
    const SB = ee => {
        const Me = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Pe = globalThis.requestIdleCallback || setTimeout,
          Be = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ee();
        else {
          const fe = NB(ee);
          let Ee = -1;
          const Ne = () => {
            Be(Ee), fe()
          };
          addEventListener("visibilitychange", Ne, {
            once: !0,
            capture: !0
          }), Ee = Pe((() => {
            removeEventListener("visibilitychange", Ne, {
              capture: !0
            }), fe()
          }), {
            timeout: Me
          })
        }
      },
      rB = [200, 500],
      IB = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = xP(Me = Object.assign({}, Me), ZB);
        let Be = [],
          fe = [],
          Ee = 0;
        const Ne = new WeakMap,
          Qe = new WeakMap;
        let Fe = !1;
        const ge = () => {
            Fe || (Fe = !0, SB(Ue))
          },
          Ue = () => {
            const ee = new Set(Pe.v.map((ee => Ne.get(ee.entries[0])))),
              Me = fe.length - 10;
            fe = fe.filter(((Pe, Be) => Be >= Me || ee.has(Pe)));
            const Qe = new Set;
            for (const Pe of fe) {
              const ee = Ke(Pe.startTime, Pe.processingEnd);
              for (const Me of ee) Qe.add(Me)
            }
            const ge = Be.length - 10;
            Be = Be.filter(((ee, Me) => Qe.has(ee) || Me >= ge && ee.startTime > Ee)), Fe = !1
          };
        Pe.m = ee => {
          const Pe = ee.startTime + ee.duration;
          let Be;
          Ee = Math.max(Ee, ee.processingEnd);
          for (let Ee = fe.length - 1; Ee >= 0; Ee--) {
            const Ne = fe[Ee];
            if (Math.abs(Pe - Ne.renderTime) <= 8) {
              Be = Ne, Be.startTime = Math.min(ee.startTime, Be.startTime), Be.processingStart = Math.min(ee.processingStart, Be.processingStart), Be.processingEnd = Math.max(ee.processingEnd, Be.processingEnd), Me.includeProcessedEventEntries && Be.entries.push(ee);
              break
            }
          }
          Be || (Be = {
            startTime: ee.startTime,
            processingStart: ee.processingStart,
            processingEnd: ee.processingEnd,
            renderTime: Pe,
            entries: Me.includeProcessedEventEntries ? [ee] : []
          }, fe.push(Be)), ee.interactionId && Ne.set(ee, Be), ge()
        }, Pe.M = ee => {
          if (!Qe.get(ee)) {
            const Pe = ee.entries.find((ee => ee.target))?.target;
            if (Pe) {
              const Be = Me.generateTarget?.(Pe) ?? YP(Pe);
              Qe.set(ee, Be)
            } else {
              const Me = ee.entries.find((ee => ee.targetSelector))?.targetSelector;
              Me && Qe.set(ee, Me)
            }
          }
        };
        const Ke = (ee, Me) => {
          const Pe = [];
          for (const fe of Be)
            if (!(fe.startTime + fe.duration < ee)) {
              if (fe.startTime > Me) break;
              Pe.push(fe)
            } return Pe
        };
        BB(["long-animation-frame"], (ee => {
            Be = Be.concat(ee), ge()
          }), Me),
          function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Pe = MB();
            FB((() => {
              "interactionCount" in performance || RB || (RB = BB(["event"], OB, {
                durationThreshold: 0
              }));
              let Be, fe = PB("INP");
              const Ee = xP(Me, ZB),
                Ne = (Pe, Ne, Qe, Fe, ge) => {
                  Ee.D(), fe = PB("INP", -1, Pe, Ne, Qe, Fe, ge), Be = pP(ee, fe, rB, Me.reportAllChanges)
                },
                Qe = () => {
                  const ee = Ee.S(fe.navigationType);
                  ee && ee.k !== fe.value && (fe.value = ee.k, fe.entries = ee.entries, Be())
                },
                Fe = ee => {
                  Qe(), Be(!0), Ne("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                },
                ge = function(ee) {
                  let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  SB((() => {
                    for (const Me of ee) "soft-navigation" !== Me.entryType ? Ee.l(Me) : Fe(Me);
                    Qe(), Me && Be(!0)
                  }))
                },
                Ue = ["event", "first-input"];
              fB(Me) && Ue.push("soft-navigation");
              const Ke = BB(Ue, ge, {
                ...Me,
                durationThreshold: Me.durationThreshold ?? 40
              });
              Be = pP(ee, fe, rB, Me.reportAllChanges), Ke && (Pe.onHidden((() => {
                ge(Ke.takeRecords(), !0)
              })), zP((() => {
                Ne("back-forward-cache", fe.navigationId, fe.navigationInteractionId, fe.navigationURL, qP())
              })))
            }))
          }((Me => {
            ee((ee => {
              if (0 === ee.entries.length) {
                const Me = ee.navigationStartTime || 0,
                  Pe = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ee.value,
                    loadState: CP(Me)
                  };
                return Object.assign(ee, {
                  attribution: Pe
                })
              }
              const Me = ee.entries[0],
                Be = Ne.get(Me),
                fe = Math.max(Be.processingStart, Me.startTime),
                Ee = Math.max(Me.startTime + Me.duration, fe),
                Fe = Math.min(Be.processingEnd, Ee),
                ge = Be.entries.sort(((ee, Me) => ee.processingStart - Me.processingStart)),
                Ue = Ke(Me.startTime, Fe),
                ke = Pe.p.get(Me.interactionId),
                ie = {
                  interactionTarget: Qe.get(ke),
                  interactionType: Me.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Me.startTime,
                  nextPaintTime: Ee,
                  processedEventEntries: ge,
                  longAnimationFrameEntries: Ue,
                  inputDelay: fe - Me.startTime,
                  processingDuration: Fe - fe,
                  presentationDelay: Ee - Fe,
                  loadState: CP(Me.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ee => {
                const Me = ee.interactionTime,
                  Pe = ee.nextPaintTime;
                if (!ee.longAnimationFrameEntries?.length || !Me || !Pe) return;
                const Be = ee.inputDelay,
                  fe = ee.processingDuration;
                let Ee, Ne, Qe = 0,
                  Fe = 0,
                  ge = 0,
                  Ue = 0;
                for (const ie of ee.longAnimationFrameEntries) {
                  Fe = Fe + ie.startTime + ie.duration - ie.styleAndLayoutStart;
                  for (const ee of ie.scripts) {
                    const Pe = ee.startTime + ee.duration;
                    if (Pe < Me) continue;
                    const ge = Pe - Math.max(Me, ee.startTime),
                      Ke = ee.duration ? ge / ee.duration * ee.forcedStyleAndLayoutDuration : 0;
                    Qe += ge - Ke, Fe += Ke, ge > Ue && (Ne = ee.startTime < Me + Be ? "input-delay" : ee.startTime >= Me + Be + fe ? "presentation-delay" : "processing-duration", Ee = ee, Ue = ge)
                  }
                }
                const Ke = ee.longAnimationFrameEntries.at(-1),
                  ke = Ke ? Ke.startTime + Ke.duration : 0;
                ke >= Me + Be + fe && (ge = Pe - ke), Ee && Ne && (ee.longestScript = {
                  entry: Ee,
                  subpart: Ne,
                  intersectingDuration: Ue
                }), ee.totalScriptDuration = Qe, ee.totalStyleAndLayoutDuration = Fe, ee.totalPaintDuration = ge, ee.totalUnattributedDuration = Pe - Me - Qe - Fe - ge
              })(ie), Object.assign(ee, {
                attribution: ie
              })
            })(Me))
          }), Me)
      };
    class DB {
      m;
      u;
      l(ee) {
        this.m?.(ee)
      }
    }
    const bB = [2500, 4e3];
    let vB = 50;
    const nB = [];
    BB(["resource"], (ee => {
      for (const Me of ee) nB.push(Me), nB.length > vB && nB.shift()
    }));
    const AB = [800, 1800],
      aB = ee => {
        document.prerendering ? FB((() => aB(ee))) : "complete" !== document.readyState ? addEventListener("load", (() => aB(ee)), !0) : setTimeout(ee)
      },
      oB = "load_state",
      wB = "time_to_first_byte";
    var JB = class {
        constructor(ee, Me) {
          this.corePushMeasurement = ee, this.webVitalConfig = Me
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ee;
          ! function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Pe = xP(Me = Object.assign({}, Me), yP),
              Be = new WeakMap;
            Pe.t = ee => {
                if (ee?.sources?.length) {
                  const Pe = kB(ee.sources),
                    fe = Pe?.node;
                  if (fe) {
                    const ee = Me.generateTarget?.(fe) ?? YP(fe);
                    Be.set(Pe, ee)
                  }
                }
              },
              function(ee) {
                let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Pe = MB();
                UB(NB((() => {
                  let Be, fe = PB("CLS", 0);
                  const Ee = xP(Me, yP),
                    Ne = (Pe, Ne, Qe, Fe, ge) => {
                      fe = PB("CLS", 0, Pe, Ne, Qe, Fe, ge), Ee.o = 0, Be = pP(ee, fe, KB, Me.reportAllChanges)
                    },
                    Qe = function() {
                      let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Ee.o > fe.value && (fe.value = Ee.o, fe.entries = Ee.i), Be(ee)
                    },
                    Fe = ee => {
                      Qe(!0), Ne("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                    },
                    ge = ee => {
                      for (const Me of ee) "soft-navigation" !== Me.entryType ? Ee.l(Me) : Fe(Me);
                      Qe()
                    },
                    Ue = ["layout-shift"];
                  fB(Me) && Ue.push("soft-navigation");
                  const Ke = BB(Ue, ge);
                  Ke && (Be = pP(ee, fe, KB, Me.reportAllChanges), Pe.onHidden((() => {
                    ge(Ke.takeRecords()), Be(!0)
                  })), zP((() => {
                    Ne("back-forward-cache", fe.navigationId, fe.navigationInteractionId, fe.navigationURL, qP()), cP(Be)
                  })), setTimeout(Be))
                })))
              }((Me => {
                ee((ee => {
                  let Me = {};
                  if (ee.entries.length) {
                    const Pe = ee.entries.reduce(((ee, Me) => ee.value > Me.value ? ee : Me));
                    if (Pe?.sources?.length) {
                      const ee = kB(Pe.sources);
                      ee && (Me = {
                        largestShiftTarget: Be.get(ee),
                        largestShiftTime: Pe.startTime,
                        largestShiftValue: Pe.value,
                        largestShiftSource: ee,
                        largestShiftEntry: Pe,
                        loadState: CP(Pe.startTime)
                      })
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Me
                  })
                })(Me))
              }), Me)
          }((ee => {
            const {
              loadState: Me,
              largestShiftValue: Pe,
              largestShiftTime: Be,
              largestShiftTarget: fe
            } = ee.attribution, Ee = this.buildInitialValues(ee);
            this.addIfPresent(Ee, "largest_shift_value", Pe), this.addIfPresent(Ee, "largest_shift_time", Be);
            const Ne = this.buildInitialContext(ee);
            this.addIfPresent(Ne, oB, Me), this.addIfPresent(Ne, "largest_shift_target", fe), this.pushMeasurement(Ee, Ne)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureFCP() {
          var ee;
          ! function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Pe = xP(Me = Object.assign({}, Me), QB);
            fB(Me) && (Pe.u = new Map), UB((Me => {
              ee((ee => {
                let Me = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ee.value,
                  loadState: CP(qP())
                };
                if ("soft-navigation" !== ee.navigationType) {
                  if (ee.entries.length) {
                    const Pe = LP(),
                      Be = ee.entries.at(-1);
                    if (Pe) {
                      const fe = Pe.responseStart,
                        Ee = Pe.activationStart || 0,
                        Ne = Math.max(0, fe - Ee);
                      Me = {
                        timeToFirstByte: Ne,
                        firstByteToFCP: ee.value - Ne,
                        loadState: CP(ee.entries[0].startTime),
                        navigationEntry: Pe,
                        fcpEntry: Be
                      }
                    }
                  }
                } else {
                  const Be = Pe.u?.get(ee.navigationId);
                  Be && (Me = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ee.value,
                    loadState: "complete",
                    navigationEntry: Be
                  })
                }
                return Object.assign(ee, {
                  attribution: Me
                })
              })(Me))
            }), Me)
          }((ee => {
            const {
              firstByteToFCP: Me,
              timeToFirstByte: Pe,
              loadState: Be
            } = ee.attribution, fe = this.buildInitialValues(ee);
            this.addIfPresent(fe, "first_byte_to_fcp", Me), this.addIfPresent(fe, wB, Pe);
            const Ee = this.buildInitialContext(ee);
            this.addIfPresent(Ee, oB, Be), this.pushMeasurement(fe, Ee)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureINP() {
          var ee;
          IB((ee => {
            var Me;
            const {
              interactionTime: Pe,
              presentationDelay: Be,
              inputDelay: fe,
              processingDuration: Ee,
              nextPaintTime: Ne,
              loadState: Qe,
              interactionTarget: Fe,
              interactionType: ge,
              totalScriptDuration: Ue,
              totalStyleAndLayoutDuration: Ke,
              totalPaintDuration: ke,
              totalUnattributedDuration: ie,
              longestScript: de
            } = ee.attribution, me = this.buildInitialValues(ee);
            this.addIfPresent(me, "interaction_time", Pe), this.addIfPresent(me, "presentation_delay", Be), this.addIfPresent(me, "input_delay", fe), this.addIfPresent(me, "processing_duration", Ee), this.addIfPresent(me, "next_paint_time", Ne), this.addNumberIfDefined(me, "total_script_duration", Ue), this.addNumberIfDefined(me, "total_style_and_layout_duration", Ke), this.addNumberIfDefined(me, "total_paint_duration", ke), this.addNumberIfDefined(me, "total_unattributed_duration", ie), this.addNumberIfDefined(me, "longest_script_intersecting_duration", null === de || void 0 === de ? void 0 : de.intersectingDuration);
            const Oe = this.buildInitialContext(ee);
            this.addIfPresent(Oe, oB, Qe), this.addIfPresent(Oe, "interaction_target", Fe), this.addIfPresent(Oe, "interaction_type", ge), this.addIfPresent(Oe, "longest_script_subpart", null === de || void 0 === de ? void 0 : de.subpart), this.addIfPresent(Oe, "longest_script_invoker_type", null === de || void 0 === de ? void 0 : de.entry.invokerType), (null === (Me = this.webVitalConfig) || void 0 === Me ? void 0 : Me.trackAttributionSources) && (this.addIfPresent(Oe, "longest_script_invoker", null === de || void 0 === de ? void 0 : de.entry.invoker), this.addIfPresent(Oe, "longest_script_source_url", null === de || void 0 === de ? void 0 : de.entry.sourceURL), this.addIfPresent(Oe, "longest_script_source_function_name", null === de || void 0 === de ? void 0 : de.entry.sourceFunctionName), this.addIfPresent(Oe, "longest_script_source_char_position", void 0 !== (null === de || void 0 === de ? void 0 : de.entry.sourceCharPosition) ? String(de.entry.sourceCharPosition) : void 0)), this.pushMeasurement(me, Oe)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureLCP() {
          var ee;
          ! function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Me = Object.assign({}, Me)).resourceBufferSize && (vB = Me.resourceBufferSize);
            const Pe = xP(Me, DB),
              Be = new WeakMap;
            fB(Me) && (Pe.u = new Map), Pe.m = ee => {
                const Pe = ee.element;
                if (Pe) {
                  const fe = Me.generateTarget?.(Pe) ?? YP(Pe);
                  Be.set(ee, fe)
                } else ee.id && Be.set(ee, `#${ee.id}`)
              },
              function(ee) {
                let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Pe = !1;
                const Be = fB(Me);
                FB((() => {
                  let fe, Ee = MB(),
                    Ne = PB("LCP");
                  const Qe = xP(Me, DB),
                    Fe = (Be, Qe, Fe, ge, Ue) => {
                      Ne = PB("LCP", -1, Be, Qe, Fe, ge, Ue), fe = pP(ee, Ne, bB, Me.reportAllChanges), Pe = !1, "soft-navigation" === Be && (Ee = MB(!0))
                    },
                    ge = ee => {
                      Qe.u && ee.navigationId && EB(Qe.u, ee), Pe || fe(!0), Fe("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime);
                      const Me = ee.getLargestInteractionContentfulPaint?.();
                      Me && Ue([Me])
                    },
                    Ue = ee => {
                      Me.reportAllChanges || Be || (ee = ee.slice(-1));
                      for (const Me of ee) {
                        if (!Me) continue;
                        if ("soft-navigation" === Me.entryType) {
                          ge(Me);
                          continue
                        }
                        let ee = 0,
                          Pe = [],
                          Be = Me.startTime;
                        if ("largest-contentful-paint" === Me.entryType) ee = Math.max(Me.startTime - jP(), 0), Qe.l(Me), Pe = [Me];
                        else if ("interaction-contentful-paint" === Me.entryType) {
                          const fe = Me;
                          if (!Ne.navigationId) continue;
                          if ("interactionId" in fe && fe.interactionId != Ne.navigationInteractionId) continue;
                          Be = fe.largestContentfulPaint?.renderTime || 0, ee = Math.max(Be - Me.startTime, 0), fe.largestContentfulPaint && (Qe.l(fe.largestContentfulPaint), Pe = [fe.largestContentfulPaint])
                        }
                        Be < Ee.firstHiddenTime && (Ne.value = ee, Ne.entries = Pe, fe())
                      }
                    },
                    Ke = ["largest-contentful-paint"];
                  Be && Ke.push("interaction-contentful-paint", "soft-navigation");
                  const ke = BB(Ke, Ue);
                  if (ke) {
                    fe = pP(ee, Ne, bB, Me.reportAllChanges);
                    const Ee = ["keydown", "click", "visibilitychange"],
                      Qe = ee => {
                        if (ee.isTrusted && !Pe) {
                          const ee = Ne.id;
                          SB((() => {
                            if (!Pe) {
                              if (!Be) {
                                ke.disconnect();
                                for (const ee of Ee) removeEventListener(ee, Qe, {
                                  capture: !0
                                })
                              }
                              ee === Ne.id && (Pe = !0, fe(!0))
                            }
                          }))
                        }
                      };
                    for (const ee of Ee) addEventListener(ee, Qe, {
                      capture: !0
                    });
                    zP((Be => {
                      Fe("back-forward-cache", Ne.navigationId, Ne.navigationInteractionId, Ne.navigationURL, qP()), fe = pP(ee, Ne, bB, Me.reportAllChanges), cP((() => {
                        Ne.value = performance.now() - Be.timeStamp, Pe = !0, fe(!0)
                      }))
                    }))
                  }
                }))
              }((Me => {
                ee((ee => {
                  let Me = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ee.value
                  };
                  if (ee.entries.length) {
                    const fe = ee.entries.at(-1),
                      Ee = ee => ee.name === fe.url && (ee.requestStart || ee.startTime) <= fe.startTime,
                      Ne = fe.url && (nB.findLast(Ee) || performance.getEntriesByType("resource").findLast(Ee));
                    let Qe;
                    Me.target = Be.get(fe), Me.lcpEntry = fe, fe.url && (Me.url = fe.url), Ne && (Me.lcpResourceEntry = Ne);
                    let Fe = 0,
                      ge = 0;
                    if ("soft-navigation" !== ee.navigationType ? (Qe = LP(), Fe = Qe?.activationStart ?? 0, ge = Qe?.responseStart ?? 0) : (Fe = ee.navigationStartTime || 0, Qe = Pe.u?.get(ee.navigationId)), Qe) {
                      const Pe = Math.max(0, ge - Fe),
                        Be = Math.max(Pe, Ne ? (Ne.requestStart || Ne.startTime) - Fe : 0),
                        fe = Math.min(ee.value, Math.max(Be, Ne ? Ne.responseEnd - Fe : 0));
                      Me = {
                        ...Me,
                        timeToFirstByte: Pe,
                        resourceLoadDelay: Be - Pe,
                        resourceLoadDuration: fe - Be,
                        elementRenderDelay: ee.value - fe,
                        navigationEntry: Qe
                      }
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Me
                  })
                })(Me))
              }), Me)
          }((ee => {
            var Me;
            const {
              elementRenderDelay: Pe,
              resourceLoadDelay: Be,
              resourceLoadDuration: fe,
              timeToFirstByte: Ee,
              target: Ne,
              url: Qe,
              lcpResourceEntry: Fe
            } = ee.attribution, ge = this.buildInitialValues(ee);
            this.addIfPresent(ge, "element_render_delay", Pe), this.addIfPresent(ge, "resource_load_delay", Be), this.addIfPresent(ge, "resource_load_duration", fe), this.addIfPresent(ge, wB, Ee);
            const Ue = this.buildInitialContext(ee);
            this.addIfPresent(Ue, "element", Ne), (null === (Me = this.webVitalConfig) || void 0 === Me ? void 0 : Me.trackAttributionSources) && (this.addIfPresent(Ue, "resource_url", Qe), this.addIfPresent(Ue, "resource_delivery_type", null === Fe || void 0 === Fe ? void 0 : Fe.deliveryType), this.addIfPresent(Ue, "resource_initiator_type", null === Fe || void 0 === Fe ? void 0 : Fe.initiatorType)), this.pushMeasurement(ge, Ue)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureTTFB() {
          var ee;
          ! function(ee) {
            ! function(ee) {
              let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Pe = fB(Me);
              let Be = PB("TTFB"),
                fe = pP(ee, Be, AB, Me.reportAllChanges);
              aB((() => {
                const Ee = LP();
                if (Ee) {
                  const Ne = Ee.responseStart;
                  Be.value = Math.max(Ne - jP(), 0), Be.entries = [Ee], fe(!0), zP((() => {
                    Be = PB("TTFB", 0, "back-forward-cache", Be.navigationId, Be.navigationInteractionId, Be.navigationURL, qP()), fe = pP(ee, Be, AB, Me.reportAllChanges), fe(!0)
                  })), Pe && BB(["soft-navigation"], (Pe => {
                    Pe.forEach((Pe => {
                      Pe.navigationId && (Be = PB("TTFB", 0, "soft-navigation", Pe.navigationId, Pe.interactionId, Pe.name, Pe.startTime), Be.entries = [Pe], fe = pP(ee, Be, AB, Me.reportAllChanges), fe(!0))
                    }))
                  }), Me)
                }
              }))
            }((Me => {
              ee((ee => {
                const Me = ee.entries[0];
                let Pe = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Me
                };
                if (ee.entries.length && Me instanceof PerformanceNavigationTiming) {
                  const Be = Me.activationStart || 0,
                    fe = Math.max((Me.workerStart || Me.fetchStart || 0) - Be, 0),
                    Ee = Math.max(Me.domainLookupStart - Be, 0),
                    Ne = Math.max(Me.connectStart - Be, 0),
                    Qe = Math.max(Me.connectEnd - Be, 0);
                  Pe = {
                    waitingDuration: fe,
                    cacheDuration: Ee - fe,
                    dnsDuration: Ne - Ee,
                    connectionDuration: Qe - Ne,
                    requestDuration: ee.value - Qe,
                    navigationEntry: Me
                  }
                }
                return Object.assign(ee, {
                  attribution: Pe
                })
              })(Me))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ee => {
            const {
              dnsDuration: Me,
              connectionDuration: Pe,
              requestDuration: Be,
              waitingDuration: fe,
              cacheDuration: Ee
            } = ee.attribution, Ne = this.buildInitialValues(ee);
            this.addIfPresent(Ne, "dns_duration", Me), this.addIfPresent(Ne, "connection_duration", Pe), this.addIfPresent(Ne, "request_duration", Be), this.addIfPresent(Ne, "waiting_duration", fe), this.addIfPresent(Ne, "cache_duration", Ee);
            const Qe = this.buildInitialContext(ee);
            this.pushMeasurement(Ne, Qe)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        buildInitialValues(ee) {
          return {
            [ee.name.toLowerCase()]: ee.value,
            delta: ee.delta
          }
        }
        buildInitialContext(ee) {
          var Me;
          const Pe = null !== (Me = eM("com.grafana.faro.lastNavigationId", se)) && void 0 !== Me ? Me : GP;
          return {
            id: ee.id,
            rating: ee.rating,
            navigation_type: ee.navigationType,
            navigation_entry_id: Pe
          }
        }
        pushMeasurement(ee, Me) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ee
          }, {
            context: Me
          })
        }
        addIfPresent(ee, Me, Pe) {
          Pe && (ee[Me] = Pe)
        }
        addNumberIfDefined(ee, Me, Pe) {
          void 0 !== Pe && (ee[Me] = Pe)
        }
      },
      XB = class extends MP {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = PP
        }
        initialize() {
          this.logDebug("Initializing"), new JB(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const lB = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function GB() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Me of ee)
        if ("traceparent" === Me.name) {
          if (!lB.test(Me.description)) continue;
          const [, ee, Pe] = Me.description.split("-");
          if (null != ee && null != Pe) return {
            traceId: ee,
            spanId: Pe
          };
          break
        }
    }

    function VB(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Pe,
        monoNow: Be
      } = Me;
      return Math.min(Pe, Pe - (Be - ee))
    }

    function yB(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Pe, Be] of Object.entries(Me)) {
        const Me = ee[Pe];
        return null != Me && (oe(Be) ? Be.includes(Me) : Me === Be)
      }
      return !0
    }

    function LB(ee) {
      const {
        connectEnd: Me,
        connectStart: Pe,
        decodedBodySize: Be,
        domainLookupEnd: fe,
        domainLookupStart: Ee,
        duration: Ne,
        encodedBodySize: Qe,
        fetchStart: Fe,
        initiatorType: ge,
        name: Ue,
        nextHopProtocol: Ke,
        redirectEnd: ke,
        redirectStart: ie,
        renderBlockingStatus: de,
        requestStart: me,
        responseEnd: Oe,
        responseStart: Re,
        responseStatus: ue,
        secureConnectionStart: Ze,
        transferSize: Se,
        workerStart: re
      } = ee;
      return {
        name: Ue,
        httpHost: WB(Ue),
        duration: YB(Ne),
        tcpHandshakeTime: YB(Me - Pe),
        dnsLookupTime: YB(fe - Ee),
        tlsNegotiationTime: YB(Me - Ze),
        responseStatus: YB(ue),
        redirectTime: YB(ke - ie),
        requestTime: YB(Re - me),
        responseTime: YB(Oe - Re),
        fetchTime: YB(Oe - Fe),
        serviceWorkerTime: YB(re > 0 ? Fe - re : 0),
        decodedBodySize: YB(Be),
        encodedBodySize: YB(Qe),
        cacheHitStatus: function() {
          let ee = "fullLoad";
          0 === Se ? Be > 0 && (ee = "cache") : null != ue ? 304 === ue && (ee = "conditionalFetch") : Qe > 0 && Se < Qe && (ee = "conditionalFetch");
          return ee
        }(),
        renderBlockingStatus: YB(de),
        protocol: Ke,
        initiatorType: ge,
        visibilityState: document.visibilityState,
        ttfb: YB(Re - me),
        transferSize: YB(Se)
      }
    }

    function CB(ee) {
      const {
        activationStart: Me,
        domComplete: Pe,
        domContentLoadedEventEnd: Be,
        domContentLoadedEventStart: fe,
        domInteractive: Ee,
        fetchStart: Ne,
        loadEventEnd: Qe,
        loadEventStart: Fe,
        responseStart: ge,
        type: Ue
      } = ee, Ke = function() {
        var ee;
        return null != (null === (ee = performance.timing) || void 0 === ee ? void 0 : ee.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return UM(UM({}, LB(ee)), {}, {
        pageLoadTime: YB(Pe - Ne),
        documentParsingTime: YB(Ke ? Ee - Ke : null),
        domProcessingTime: YB(Pe - Ee),
        domContentLoadHandlerTime: YB(Be - fe),
        onLoadTime: YB(Qe - Fe),
        ttfb: YB(Math.max(ge - (null !== Me && void 0 !== Me ? Me : 0), 0)),
        type: Ue
      })
    }

    function WB(ee) {
      try {
        return new URL(ee).host || GP
      } catch (Me) {
        return GP
      }
    }

    function YB(ee) {
      return null == ee ? GP : "number" === typeof ee ? Math.round(ee > 0 ? ee : 0).toString() : ee.toString()
    }
    const TB = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function xB(ee, Me, Pe, Be, fe, Ee, Ne) {
      try {
        var Qe = ee[Ee](Ne),
          Fe = Qe.value
      } catch (ee) {
        return void Pe(ee)
      }
      Qe.done ? Me(Fe) : Promise.resolve(Fe).then(Be, fe)
    }

    function HB(ee) {
      return function() {
        var Me = this,
          Pe = arguments;
        return new Promise((function(Be, fe) {
          var Ee = ee.apply(Me, Pe);

          function Ne(ee) {
            xB(Ee, Be, fe, Ne, Qe, "next", ee)
          }

          function Qe(ee) {
            xB(Ee, Be, fe, Ne, Qe, "throw", ee)
          }
          Ne(void 0)
        }))
      }
    }
    const qB = new uP;
    var zB = class extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = PP
      }
      initialize() {
        var ee = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Me = !1;
        const Pe = () => {
          ! function(ee) {
            if ("complete" === document.readyState) ee();
            else {
              const Me = () => {
                "complete" === document.readyState && (ee(), document.removeEventListener("readystatechange", Me))
              };
              document.addEventListener("readystatechange", Me)
            }
          }(HB((function*() {
            if (Me) return;
            const Pe = ee.api.pushEvent,
              {
                faroNavigationId: Be
              } = yield function(ee) {
                let Me;
                const Pe = new Promise((ee => {
                  Me = ee
                }));
                return new PerformanceObserver((Pe => {
                  var Be;
                  const [fe] = Pe.getEntries();
                  if (null == fe || ce(fe.name)) return;
                  const Ee = fe.toJSON();
                  let Ne = GB(null === Ee || void 0 === Ee ? void 0 : Ee.serverTiming);
                  const Qe = null !== (Be = eM("com.grafana.faro.lastNavigationId", se)) && void 0 !== Be ? Be : GP,
                    Fe = UM(UM({}, CB(Ee)), {}, {
                      faroNavigationId: RM(),
                      faroPreviousNavigationId: Qe
                    });
                  MM("com.grafana.faro.lastNavigationId", Fe.faroNavigationId, se), ee("faro.performance.navigation", Fe, void 0, {
                    spanContext: Ne,
                    timestampOverwriteMs: VB(Ee.startTime)
                  }), Me(Fe)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Pe
              }(Pe);
            Me || null == Be || function(ee, Me, Pe, Be) {
              const fe = Be.trackResources;
              new PerformanceObserver((Be => {
                const Ee = Be.getEntries(),
                  Ne = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Qe of Ee) {
                  if (ce(Qe.name)) continue;
                  null === Pe || void 0 === Pe || Pe.notify({
                    type: "resource"
                  });
                  const Be = Qe.toJSON();
                  let Ee = GB(null === Be || void 0 === Be ? void 0 : Be.serverTiming);
                  (null == fe && yB(Be, TB) || fe) && Me("faro.performance.resource", UM(UM({}, LB(Be)), {}, {
                    faroNavigationId: ee,
                    faroResourceId: RM()
                  }), void 0, {
                    spanContext: Ee,
                    timestampOverwriteMs: VB(Be.startTime, Ne)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Be, Pe, qB, ee.config)
          })))
        };
        this.cancelInitialization = () => {
          Me = !0, document.removeEventListener("prerenderingchange", Pe)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Pe, {
          once: !0
        }) : Pe()
      }
      destroy() {
        var ee;
        null === (ee = this.cancelInitialization) || void 0 === ee || ee.call(this), this.cancelInitialization = void 0
      }
    };
    const pB = "data-faro-user-action-name",
      cB = pB.replace(/-name$/, "-timeout"),
      jB = 1e3;

    function sB(ee) {
      return `data-${(ee.startsWith("data-")?ee.slice(5):ee).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function hB(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xM;
      if (void 0 === ee) return Me;
      let Be = NaN;
      try {
        Be = "string" === typeof ee && "" === ee.trim() ? NaN : Number(ee)
      } catch (fe) {}
      return !Number.isFinite(Be) || Be <= 0 ? (Pe(`initialActivityTimeout must be a finite number greater than zero; using ${Me} ms`), Me) : Be > 1e3 ? (Pe(`initialActivityTimeout cannot exceed ${jB} ms; clamping to the maximum`), jB) : Be
    }

    function tB(ee, Me, Pe) {
      return void 0 !== ee && window.clearTimeout(ee), window.setTimeout((() => {
        Me()
      }), Pe)
    }

    function ef(ee) {
      return ee.type === RP
    }
    let Mf, Pf;

    function Bf() {
      return Mf || (Mf = new uP), Pf || (Pf = new MutationObserver(((ee, Me) => {
        Mf.notify({
          type: "dom-mutation"
        })
      })), Pf.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Mf
    }
    const ff = "fetch",
      Ef = "xhr";
    let Nf, Qf, Ff, gf, Uf = !1;

    function Kf() {
      if (Nf) return Nf;

      function ee(ee) {
        Nf.notify({
          type: OP,
          request: ee
        })
      }

      function Me(ee) {
        Nf.notify({
          type: RP,
          request: ee
        })
      }
      return Nf = new uP, Uf || (! function(ee) {
        let {
          onRequestEnd: Me,
          onRequestStart: Pe
        } = ee;
        Ff || (Ff = window.fetch);
        window.fetch = function() {
          var ee, Be;
          const fe = null !== (ee = je(arguments[0])) && void 0 !== ee ? ee : "",
            Ee = ce(fe),
            Ne = (null !== (Be = arguments[1]) && void 0 !== Be ? Be : {}).method,
            Qe = RM();
          return Ee || Pe({
            url: fe,
            method: Ne,
            requestId: Qe,
            apiType: ff
          }), Ff.apply(this, arguments).then((ee => (Ee || Me({
            url: fe,
            method: Ne,
            requestId: Qe,
            apiType: ff
          }), ee))).catch((ee => {
            throw Ee || Me({
              url: fe,
              method: Ne,
              requestId: Qe,
              apiType: ff
            }), ee
          }))
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Me
      }), function(ee) {
        let {
          onRequestStart: Me,
          onRequestEnd: Pe
        } = ee;
        Qf || (Qf = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ee = arguments[1],
            Be = ce(ee),
            fe = arguments[0],
            Ee = RM();
          this.addEventListener("loadstart", (function() {
            Be || Me({
              url: ee,
              method: fe,
              requestId: Ee,
              apiType: Ef
            })
          })), this.addEventListener("load", (function() {
            Be || Pe({
              url: ee,
              method: fe,
              requestId: Ee,
              apiType: Ef
            })
          })), this.addEventListener("error", (function() {
            Be || Pe({
              url: ee,
              method: fe,
              requestId: Ee,
              apiType: Ef
            })
          })), this.addEventListener("abort", (function() {
            Be || Pe({
              url: ee,
              method: fe,
              requestId: Ee,
              apiType: Ef
            })
          })), Qf.apply(this, arguments)
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Me
      }), Uf = !0), Nf
    }
    let kf, df = !1;
    let mf = function(ee) {
      return ee[ee.Started = 0] = "Started", ee[ee.Halted = 1] = "Halted", ee[ee.Cancelled = 2] = "Cancelled", ee[ee.Ended = 3] = "Ended", ee
    }({});
    var Of = class {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ee, this.logDebug = Me, this.initialActivityTimeout = Pe, this.http = Kf(), this.dom = Bf(), this.perf = (gf || (gf = new uP), df || (kf = qB.subscribe((ee => {
          "resource" === ee.type && gf.notify({
            type: "resource-entry"
          })
        })), df = !0), gf), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new uP).merge(this.http, this.dom, this.perf).takeWhile((() => [mf.Started, mf.Halted].includes(this.userAction.getState()))).filter((ee => !!(this.userAction.getState() !== mf.Halted || ef(ee) && this.runningRequests.has(ee.request.requestId)))).subscribe((ee => {
          (function(ee) {
            return ee.type === OP
          })(ee) && this.runningRequests.set(ee.request.requestId, ee.request), ef(ee) && this.runningRequests.delete(ee.request.requestId), ef(ee) ? this.userAction.getState() === mf.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ee => [mf.Ended, mf.Cancelled].includes(ee))).first().subscribe((() => this.cleanup())), this.startupTid = tB(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === mf.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === mf.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = tB(this.haltTid, (() => {
          this.userAction.getState() === mf.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ee, Me;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ee = this.allMonitorsSub) || void 0 === ee || ee.unsubscribe(), null === (Me = this.stateSub) || void 0 === Me || Me.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ee) {
        void 0 !== ee && window.clearTimeout(ee)
      }
    };

    function Rf(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xM;
      var Pe;
      const {
        api: Be,
        config: fe,
        internalLogger: Ee
      } = ee, Ne = hB(null === (Pe = fe.userActionsInstrumentation) || void 0 === Pe ? void 0 : Pe.initialActivityTimeout, 100, Me);
      return {
        processUserEvent: function(ee) {
          var Me, Pe;
          const Ee = null !== (Me = null === (Pe = fe.userActionsInstrumentation) || void 0 === Pe ? void 0 : Pe.dataAttributeName) && void 0 !== Me ? Me : pB,
            Ne = ee.target;
          if (!(Ne instanceof Element)) return;
          const Qe = function(ee, Me) {
              let Pe = ee;
              for (; Pe;) {
                if (Pe.hasAttribute(Me)) return Pe;
                Pe = Pe.parentElement
              }
              return null
            }(Ne, sB(Ee)),
            Fe = function(ee, Me) {
              if (!ee) return;
              const Pe = function(ee) {
                  return sB(ee).slice(5).replace(/-(.)/g, ((ee, Me) => Me.toUpperCase()))
                }(Me),
                Be = ee.dataset;
              for (const fe in Be)
                if (fe === Pe) return Be[fe]
            }(Qe, Ee);
          if (!Qe || !Fe) return;
          const ge = function(ee, Me) {
            const Pe = ee.getAttribute(function(ee) {
              const Me = sB(ee);
              return Me.endsWith("-name") ? `${Me.slice(0,-5)}-timeout` : `${Me}-timeout`
            }(Me));
            return null === Pe ? void 0 : Number(Pe)
          }(Qe, Ee);
          Be.startUserAction(Fe, {}, {
            triggerName: ee.type,
            initialActivityTimeout: ge
          })
        },
        processUserActionStarted: function(ee, Pe) {
          const Be = ee,
            fe = hB(Pe, Ne, Me);
          new Of(Be, Ee.debug, fe).attach()
        }
      }
    }
    const uf = "user_action_start",
      Zf = {
        Normal: "normal",
        Critical: "critical"
      };
    var Sf = class {
        constructor() {
          this.buffer = []
        }
        addItem(ee) {
          this.buffer.push(ee)
        }
        flushBuffer(ee) {
          if (ae(ee))
            for (const Me of this.buffer) ee(Me);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      rf = class extends uP {
        constructor(ee) {
          let {
            name: Me,
            parentId: Pe,
            trigger: Be,
            transports: fe,
            attributes: Ee,
            trackUserActionsExcludeItem: Ne,
            importance: Qe = Zf.Normal,
            pushEvent: Fe
          } = ee;
          super(), this.name = Me, this.attributes = Ee, this.id = RM(), this.trigger = Be, this.parentId = null !== Pe && void 0 !== Pe ? Pe : this.id, this.trackUserActionsExcludeItem = Ne, this.importance = Qe, this._pushEvent = Fe, this._itemBuffer = new Sf, this._transports = fe, this._state = 0, this._start()
        }
        addItem(ee) {
          return 0 === this._state && (this._itemBuffer.addItem(ee), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = kM(), this._startTimeMono = iM())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((ee => {
            this._transports.execute(ee)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const ee = kM(),
            Me = iM() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ee => {
            if (function(ee, Me) {
                return (null === Me || void 0 === Me ? void 0 : Me(ee)) || "measurement" === ee.type && "web-vitals" === ee.payload.type
              }(ee, this.trackUserActionsExcludeItem)) return void this._transports.execute(ee);
            const Me = hM(hM({}, ee), {}, {
              payload: hM(hM({}, ee.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Me)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", hM({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ee.toString(),
            userActionDuration: Me.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, VM(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: ee => (ee.action = {
              id: this.id,
              name: this.name
            }, ee)
          })
        }
        getState() {
          return this._state
        }
      };
    const If = new uP;

    function Df(ee, Me) {
      return !!ee && (0 === (null === ee || void 0 === ee ? void 0 : ee.getState()) && (ee.addItem(Me), !0))
    }
    var bf = class extends MP {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = PP
        }
        initialize() {
          const {
            processUserEvent: ee,
            processUserActionStarted: Me
          } = Rf(me, (ee => this.logWarn(ee)));
          this._processUserEvent = ee, this._processKeydown = Me => {
            [" ", "Enter"].includes(Me.key) && ee(Me)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = If.subscribe((ee => {
            let {
              type: Pe,
              userAction: Be,
              initialActivityTimeout: fe
            } = ee;
            "user_action_start" === Pe && Me(Be, fe)
          }))
        }
        destroy() {
          var ee;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ee = this._userActionSub) || void 0 === ee || ee.unsubscribe()
        }
      },
      vf = class extends MP {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = PP, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ee) {
          const Me = {
            blockedURI: ee.blockedURI,
            columnNumber: ee.columnNumber,
            disposition: ee.disposition,
            documentURI: ee.documentURI,
            effectiveDirective: ee.effectiveDirective,
            lineNumber: ee.lineNumber,
            originalPolicy: ee.originalPolicy,
            referrer: ee.referrer,
            sample: ee.sample,
            sourceFile: ee.sourceFile,
            statusCode: ee.statusCode,
            violatedDirective: ee.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", VM(Me))
        }
      };
    var nf = class extends uP {
      constructor(ee, Me) {
        var Pe, Be, fe, Ee;
        super(), this._tracking = !1, this.eventsObservable = ee, this._options = {
          inactivityMs: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.inactivityMs) && void 0 !== Pe ? Pe : 100,
          drainTimeoutMs: null !== (Be = null === Me || void 0 === Me ? void 0 : Me.drainTimeoutMs) && void 0 !== Be ? Be : 1e4,
          isOperationStart: null !== (fe = null === Me || void 0 === Me ? void 0 : Me.isOperationStart) && void 0 !== fe ? fe : () => {},
          isOperationEnd: null !== (Ee = null === Me || void 0 === Me ? void 0 : Me.isOperationEnd) && void 0 !== Ee ? Ee : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ee => {
          var Me;
          this._lastEventTime = iM(), null === (Me = this._currentEvents) || void 0 === Me || Me.push(ee);
          const Pe = this._options.isOperationStart(ee);
          var Be;
          Pe && (null === (Be = this._activeOperations) || void 0 === Be || Be.set(Pe, !0));
          const fe = this._options.isOperationEnd(ee);
          var Ee;
          fe && (null === (Ee = this._activeOperations) || void 0 === Ee || Ee.delete(fe));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = iM(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ee;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ee = this.hasActiveOperations() ? iM() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ee
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Af(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Af(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(ee) {
        ee && clearTimeout(ee)
      }
    };

    function Af(ee, Me, Pe) {
      return ee && clearTimeout(ee), ee = setTimeout((() => {
        Me()
      }), Pe)
    }
    let af;
    const of = new Set, wf = new Map;
    let Jf, Xf, lf, Gf, Vf, yf, Lf, Cf, Wf = !1;
    var Yf = class extends MP {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = PP
      }
      initialize() {
        const ee = Kf(),
          Me = Bf(),
          Pe = function() {
            function ee(ee, Me) {
              const Pe = null !== Me && void 0 !== Me ? Me : location.href;
              Pe !== Xf && (Jf.notify({
                type: "url-change",
                from: Xf,
                to: Pe,
                trigger: ee
              }), Xf = Pe)
            }
            if (Jf || (Jf = new uP, Xf = location.href), !Wf)
              if ("navigation" in window && "NavigateEvent" in window) {
                Lf = Me => {
                  try {
                    const Pe = null === Me || void 0 === Me ? void 0 : Me.destination;
                    (null === Pe || void 0 === Pe ? void 0 : Pe.sameDocument) && "string" === typeof Pe.url && ee("navigate", Pe.url)
                  } catch (Pe) {}
                }, window.navigation.addEventListener("navigate", Lf);
                const Me = window.NavigateEvent;
                Me && Me.prototype && "function" === typeof Me.prototype.intercept && (Cf || (Cf = Me.prototype.intercept), Me.prototype.intercept = function(Me) {
                  try {
                    const Me = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Pe = null === this || void 0 === this ? void 0 : this.destination;
                    Me && Pe && !1 === Pe.sameDocument && "string" === typeof Pe.url && ee("navigate-intercept", Pe.url)
                  } catch (Pe) {}
                  return Cf.call(this, Me)
                }), Wf = !0
              } else lf || (lf = window.history.pushState), window.history.pushState = function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                const fe = lf.apply(window.history, Pe);
                return ee("pushState"), fe
              }, Gf || (Gf = window.history.replaceState), window.history.replaceState = function() {
                for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
                const fe = Gf.apply(window.history, Pe);
                return ee("replaceState"), fe
              }, Vf = () => ee("popstate"), yf = () => ee("hashchange"), window.addEventListener("popstate", Vf), window.addEventListener("hashchange", yf), Wf = !0;
            return Jf
          }(),
          Be = (fe = ["pointerdown", "keydown"], af || (af = new uP), fe.forEach((ee => {
            if (!of.has(ee)) {
              const Me = () => {
                af.notify({
                  type: "interaction",
                  name: ee
                })
              };
              window.addEventListener(ee, Me), of.add(ee), wf.set(ee, Me)
            }
          })), af);
        var fe;
        const Ee = new nf((new uP).merge(ee, Me, Pe), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ee => function(ee) {
            return ee.type === OP
          }(ee) ? ee.request.requestId : void 0,
          isOperationEnd: ee => function(ee) {
            return ee.type === RP
          }(ee) ? ee.request.requestId : void 0
        });
        Ee.filter((ee => "tracking-ended" === ee.message)).subscribe((ee => {
          var Me, Pe;
          if ((null === (Me = ee.events) || void 0 === Me ? void 0 : Me.some((ee => "url-change" === ee.type))) && (null === (Pe = ee.events) || void 0 === Pe ? void 0 : Pe.some((ee => "dom-mutation" === ee.type)))) {
            var Be;
            const Me = null === (Be = ee.events) || void 0 === Be ? void 0 : Be.find((ee => "url-change" === ee.type));
            me.api.pushEvent("faro.navigation", {
              fromUrl: null === Me || void 0 === Me ? void 0 : Me.from,
              toUrl: null === Me || void 0 === Me ? void 0 : Me.to,
              sameDocument: String(!0),
              duration: ee.duration
            })
          }
        })), Be.subscribe((() => {
          Ee.startTracking()
        }))
      }
    };

    function Tf() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Me = [new bf, new lP, new XB, new BP, new VP, new Yf];
      return !1 !== ee.enablePerformanceInstrumentation && Me.unshift(new zB), !1 !== ee.enableContentSecurityPolicyInstrumentation && Me.push(new vf), !1 !== ee.captureConsole && Me.push(new JP), Me
    }
    var xf = Pe(7887);
    let Hf, qf;

    function zf() {
      const ee = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Hf === ee && qf || (qf = new xf.UAParser(ee).getResult(), Hf = ee), qf
    }
    const pf = () => {
        const {
          browser: ee,
          os: Me,
          ua: Pe
        } = zf(), {
          name: Be,
          version: fe
        } = ee, {
          name: Ee,
          version: Ne
        } = Me, Qe = navigator.language, Fe = Pe.includes("Mobi"), ge = function() {
          if (!Be || !fe) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Be && void 0 !== Be ? Be : GP,
            version: null !== fe && void 0 !== fe ? fe : GP,
            os: `${null!==Ee&&void 0!==Ee?Ee:GP} ${null!==Ne&&void 0!==Ne?Ne:GP}`,
            userAgent: null !== Pe && void 0 !== Pe ? Pe : GP,
            language: null !== Qe && void 0 !== Qe ? Qe : GP,
            mobile: Fe,
            brands: null !== ge && void 0 !== ge ? ge : GP,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      jf = () => {
        const {
          name: ee,
          version: Me
        } = zf().os;
        if (!ee && !Me) return {};
        const Pe = {};
        return ee && (Pe.name = ee), Me && (Pe.version = Me), {
          os: Pe
        }
      };

    function sf(ee) {
      var Me, Pe, Be;
      return {
        id: null !== (Me = null === (Pe = me.config) || void 0 === Pe || null === (Pe = Pe.sessionTracking) || void 0 === Pe || null === (Be = Pe.generateSessionId) || void 0 === Be ? void 0 : Be.call(Pe)) && void 0 !== Me ? Me : RM(),
        attributes: ee
      }
    }
    const hf = () => ({
      sdk: {
        name: "faro-web",
        version: PP
      }
    });
    var tf = class extends eP {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let eE = function(ee) {
      return ee.EXCEPTION = "exception", ee.LOG = "log", ee.MEASUREMENT = "measurement", ee.TRACE = "trace", ee.EVENT = "event", ee
    }({});
    const ME = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function PE(ee, Me) {
      var Pe, Be;
      if (void 0 === Me) return ee;
      if (void 0 === ee) return {
        resourceSpans: Me
      };
      const fe = null === (Pe = ee.resourceSpans) || void 0 === Pe ? void 0 : Pe[0];
      if (void 0 === fe) return ee;
      const Ee = (null === fe || void 0 === fe ? void 0 : fe.scopeSpans) || [],
        Ne = (null === Me || void 0 === Me || null === (Be = Me[0]) || void 0 === Be ? void 0 : Be.scopeSpans) || [];
      return hM(hM({}, ee), {}, {
        resourceSpans: [hM(hM({}, fe), {}, {
          scopeSpans: [...Ee, ...Ne]
        })]
      })
    }

    function BE(ee) {
      let Me = {
        meta: {}
      };
      return void 0 !== ee[0] && (Me.meta = ee[0].meta), ee.forEach((ee => {
        switch (ee.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Pe = ME[ee.type],
              Be = Me[Pe];
            Me = hM(hM({}, Me), {}, {
              [Pe]: void 0 === Be ? [ee.payload] : [...Be, ee.payload]
            });
            break
          }
          case "trace":
            Me = hM(hM({}, Me), {}, {
              traces: PE(Me.traces, ee.payload.resourceSpans)
            })
        }
      })), Me
    }
    var fE = class extends tf {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-console", this.version = PP
      }
      send(ee) {
        var Me;
        return this.unpatchedConsole[null !== (Me = this.options.level) && void 0 !== Me ? Me : ZP.DEBUG]("New event", BE([ee]))
      }
    };
    const EE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      NE = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      QE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      FE = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      gE = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      UE = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function KE(ee) {
      let {
        weekday: Me,
        day: Pe,
        month: Be,
        year: fe,
        hour: Ee,
        minute: Ne,
        second: Qe
      } = ee;
      if (fe < 1900 || Pe < 1 || Ee > 23 || Ne > 59 || Qe > 60) return;
      const Fe = 60 === Qe,
        ge = new Date(0);
      return ge.setUTCFullYear(fe, Be, Pe), ge.setUTCHours(Ee, Ne, Fe ? 59 : Qe, 0), ge.getUTCDay() === Me && ge.getUTCDate() === Pe && ge.getUTCMonth() === Be && ge.getUTCFullYear() === fe && ge.getUTCHours() === Ee && ge.getUTCMinutes() === Ne && ge.getUTCSeconds() === (Fe ? 59 : Qe) ? ge.getTime() + (Fe ? 1e3 : 0) : void 0
    }
    var kE = class {
      constructor(ee) {
        this.options = ee, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ee = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Me = this.sequence++;
        let Pe = !1;
        return {
          deliver: function() {
            var Pe = HB((function*(Pe) {
              const Be = ee.options.getNow();
              let fe, Ee = 0;
              for (;;) {
                var Ne, Qe, Fe;
                const ge = ee.options.retry.maxAttempts - Ee,
                  Ue = yield ee.runAttempt((() => Pe(ge, ee.unloading)), Ee > 0);
                if (Ee += Ue.attemptsMade, "success" === Ue.kind) return {
                  kind: "success",
                  attempts: Ee,
                  elapsedTimeMs: ee.options.getNow() - Be
                };
                if (fe = Ue.failure, "terminal" === Ue.kind || ee.unloading) return {
                  kind: "terminal",
                  attempts: Ee,
                  elapsedTimeMs: ee.options.getNow() - Be,
                  failure: fe
                };
                if (Ee >= ee.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Ee,
                  elapsedTimeMs: ee.options.getNow() - Be,
                  failure: fe,
                  reason: "retries-exhausted"
                };
                if (null != Ue.retryAfterMs && Ue.retryAfterMs > ee.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Ee,
                  elapsedTimeMs: ee.options.getNow() - Be,
                  failure: fe,
                  reason: "retry-after-too-long"
                };
                const Ke = Math.min(null !== (Ne = Ue.retryAfterMs) && void 0 !== Ne ? Ne : ee.options.retry.initialBackoffMs * Math.pow(ee.options.retry.backoffMultiplier, Ee - 1), ee.options.retry.maxBackoffMs);
                if (null === (Qe = (Fe = ee.options).onRetry) || void 0 === Qe || Qe.call(Fe, Ke, Ee + 1), yield ee.waitForTurn(Me, Ke)) {
                  const Me = ee.options.retry.maxAttempts - Ee,
                    fe = yield ee.runAttempt((() => Pe(Me, !0)));
                  return Ee += fe.attemptsMade, {
                    kind: "success" === fe.kind ? "success" : "terminal",
                    attempts: Ee,
                    elapsedTimeMs: ee.options.getNow() - Be,
                    failure: "success" === fe.kind ? void 0 : fe.failure
                  }
                }
              }
            }));
            return function(ee) {
              return Pe.apply(this, arguments)
            }
          }(),
          release: () => {
            Pe || (Pe = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ee = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Me of ee) Me.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Pe, Be) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Me = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ee().then((ee => {
                Me(), Pe(ee)
              }), (ee => {
                Me(), Be(ee)
              }))
            },
            isRedelivery: Me
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ee = this.options.getNow(),
            Me = this.attemptQueue.findIndex((Me => {
              let {
                isRedelivery: Pe
              } = Me;
              return this.unloading || !Pe || ee >= this.nextSendAt
            }));
          if (Me < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ee)));
          const [Pe] = this.attemptQueue.splice(Me, 1);
          Pe.isRedelivery && !this.unloading && (this.nextSendAt = ee + 1), Pe.run()
        }
      }
      waitForTurn(ee, Me) {
        const Pe = Math.min(Me * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Me => {
          this.waiting.push({
            sequence: ee,
            readyAt: this.options.getNow() + Pe,
            resolve: Me
          }), this.waiting.sort(((ee, Me) => ee.readyAt === Me.readyAt ? ee.sequence - Me.sequence : ee.readyAt - Me.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ee = this.waiting[0],
          Me = ee.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Me = this.waiting.indexOf(ee);
          Me >= 0 && this.waiting.splice(Me, 1), ee.resolve(!1), this.scheduleNext()
        }), Math.max(0, Me - this.options.getNow()))
      }
    };

    function iE(ee, Me) {
      if (null == ee) return {};
      var Pe, Be, fe = function(ee, Me) {
        if (null == ee) return {};
        var Pe = {};
        for (var Be in ee)
          if ({}.hasOwnProperty.call(ee, Be)) {
            if (Me.includes(Be)) continue;
            Pe[Be] = ee[Be]
          } return Pe
      }(ee, Me);
      if (Object.getOwnPropertySymbols) {
        var Ee = Object.getOwnPropertySymbols(ee);
        for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], Me.includes(Pe) || {}.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
      }
      return fe
    }

    function dE(ee) {
      const {
        size: Me,
        concurrency: Pe
      } = ee, Be = [];
      let fe = 0;
      const Ee = () => {
        if (fe < Pe && Be.length) {
          const {
            producer: ee,
            resolve: Me,
            reject: Pe
          } = Be.shift();
          fe++, ee().then((ee => {
            fe--, Ee(), Me(ee)
          }), (ee => {
            fe--, Ee(), Pe(ee)
          }))
        }
      };
      return {
        add: ee => {
          if (Be.length + fe >= Me) throw new Error("Task buffer full");
          return new Promise(((Me, Pe) => {
            Be.push({
              producer: ee,
              resolve: Me,
              reject: Pe
            }), Ee()
          }))
        }
      }
    }
    const mE = ["headers"],
      OE = ["keepalive", "signal"],
      RE = new Set([408, 425, 429, 500, 502, 503, 504]),
      uE = new Set([429, 503]);
    let ZE = 0,
      SE = 0;
    var rE = class extends Error {};
    var IE = class extends tf {
      constructor(ee) {
        var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re;
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = PP, this.pendingCustomSends = 0, this.getNow = null !== (Me = ee.getNow) && void 0 !== Me ? Me : Date.now, this.requestTimeoutMs = null !== (Pe = ee.requestTimeoutMs) && void 0 !== Pe ? Pe : 1e4, this.compressionEnabled = null !== (Be = ee.requestCompression) && void 0 !== Be && Be && "undefined" !== typeof CompressionStream, ee.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new kE({
          bufferSize: null !== (fe = ee.bufferSize) && void 0 !== fe ? fe : 30,
          concurrency: null !== (Ee = ee.concurrency) && void 0 !== Ee ? Ee : 5,
          retry: {
            maxAttempts: null !== (Ne = null === (Qe = ee.retry) || void 0 === Qe ? void 0 : Qe.maxAttempts) && void 0 !== Ne ? Ne : 3,
            initialBackoffMs: null !== (Fe = null !== (ge = null === (Ue = ee.retry) || void 0 === Ue ? void 0 : Ue.initialBackoffMs) && void 0 !== ge ? ge : ee.defaultRateLimitBackoffMs) && void 0 !== Fe ? Fe : 1e3,
            maxBackoffMs: null !== (Ke = null === (ke = ee.retry) || void 0 === ke ? void 0 : ke.maxBackoffMs) && void 0 !== Ke ? Ke : 3e4,
            backoffMultiplier: null !== (ie = null === (de = ee.retry) || void 0 === de ? void 0 : de.backoffMultiplier) && void 0 !== ie ? ie : 2
          },
          getNow: this.getNow,
          getRandom: null !== (me = ee.getRandom) && void 0 !== me ? me : Math.random,
          onRetry: (ee, Me) => {
            this.logDebug(`Retrying failed request after ${ee}ms. Attempt ${Me}.`)
          }
        }), this.customPromiseBuffer = dE({
          size: null !== (Oe = ee.bufferSize) && void 0 !== Oe ? Oe : 30,
          concurrency: null !== (Re = ee.concurrency) && void 0 !== Re ? Re : 5
        }), this.defaultPromiseBuffer = {
          add: ee => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ee);
            const Me = this.deliveryQueue.reserve();
            if (!Me) throw new Error("Task buffer full");
            return this.runBufferedTask(Me, ee)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ee) {
        var Me = this;
        return HB((function*() {
          const Pe = Me.promiseBuffer;
          if (Pe !== Me.defaultPromiseBuffer || Pe.add !== Me.defaultBufferAdd) {
            Me.pendingCustomSends++;
            try {
              yield Pe.add((() => Me.deliver(ee)))
            } catch (Be) {
              Me.logError("Permanent delivery failure", {
                error: Be,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Me.pendingCustomSends--
            }
          } else yield Me.deliver(ee)
        }))()
      }
      runBufferedTask(ee, Me) {
        return HB((function*() {
          let Pe;
          try {
            return yield ee.deliver(HB((function*() {
              return Pe = yield Me(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Pe
          } finally {
            ee.release()
          }
        }))()
      }
      deliver(ee) {
        var Me = this;
        return HB((function*() {
          const Pe = Me.deliveryQueue.reserve();
          if (Pe) try {
            const Be = yield Me.prepareRequest(ee), fe = yield Pe.deliver(((ee, Pe) => Me.performAttempt(Be, ee, Pe)));
            "terminal" === fe.kind && Me.logError("retries-exhausted" === fe.reason ? "Delivery retries exhausted" : "Permanent delivery failure", UM(UM({}, fe.failure), {}, {
              reason: fe.reason,
              attempts: fe.attempts,
              elapsedTimeMs: fe.elapsedTimeMs
            }))
          } catch (Be) {
            Me.logError("Permanent delivery failure", {
              error: Be,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Pe.release()
          } else Me.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var ee;
        return [this.options.url].concat(null !== (ee = this.config.ignoreUrls) && void 0 !== ee ? ee : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(ee) {
        var Me = this;
        return HB((function*() {
          var Pe, Be;
          const fe = BE(ee),
            Ee = null === (Pe = fe.meta.session) || void 0 === Pe ? void 0 : Pe.id,
            Ne = JSON.stringify(fe),
            Qe = null !== (Be = Me.options.requestOptions) && void 0 !== Be ? Be : {},
            {
              headers: Fe = {}
            } = Qe,
            ge = iE(Qe, mE),
            {
              keepalive: Ue,
              signal: Ke
            } = ge,
            ke = iE(ge, OE),
            ie = {};
          for (const [ee, Me] of Object.entries(Fe)) ie[ee] = "function" === typeof Me ? yield Me(): Me;
          let de = Ne,
            me = function(ee) {
              return "undefined" === typeof TextEncoder ? ee.length : (new TextEncoder).encode(ee).byteLength
            }(Ne);
          const Oe = {};
          return Me.compressionEnabled && (de = yield Me.compress(Ne), me = de.size, Oe["Content-Encoding"] = "gzip"), {
            bodySize: me,
            sessionId: Ee,
            requestInit: UM({
              method: "POST",
              headers: UM(UM(UM(UM(UM({
                "Content-Type": "application/json"
              }, Oe), ie), Me.options.apiKey ? {
                "x-api-key": Me.options.apiKey
              } : {}), Ee ? {
                "x-faro-session-id": Ee
              } : {}), {}, {
                "Idempotency-Key": RM(20)
              }),
              body: de
            }, ke)
          }
        }))()
      }
      performAttempt(ee, Me, Pe) {
        var Be = this;
        return HB((function*() {
          var fe;
          const Ee = null === (fe = Be.options.requestOptions) || void 0 === fe ? void 0 : fe.signal;
          if (null === Ee || void 0 === Ee ? void 0 : Ee.aborted) return {
            kind: "terminal",
            failure: {
              error: Ee.reason
            },
            attemptsMade: 0
          };
          let Ne = 0;
          try {
            var Qe;
            const fe = yield Be.fetchWithKeepaliveFallback(ee.requestInit, ee.bodySize, !!Pe || (null === (Qe = Be.options.requestOptions) || void 0 === Qe ? void 0 : Qe.keepalive), Me, (() => Ne++));
            if (Be.handleResponse(fe, ee.sessionId), fe.status >= 200 && fe.status < 300) return {
              kind: "success",
              attemptsMade: Ne
            };
            const Ee = {
              status: fe.status
            };
            return !RE.has(fe.status) || Pe ? {
              kind: "terminal",
              failure: Ee,
              attemptsMade: Ne
            } : {
              kind: "retry",
              failure: Ee,
              attemptsMade: Ne,
              retryAfterMs: uE.has(fe.status) ? Be.getRetryAfterDelayMs(fe) : void 0
            }
          } catch (Fe) {
            const ee = {
              error: Fe
            };
            return (null === Ee || void 0 === Ee ? void 0 : Ee.aborted) || !Be.isFetchNetworkError(Fe) || Pe ? {
              kind: "terminal",
              failure: ee,
              attemptsMade: Ne
            } : {
              kind: "retry",
              failure: ee,
              attemptsMade: Ne
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ee, Me, Pe, Be, fe) {
        var Ee = this;
        return HB((function*() {
          const Ne = Ee.getNow(),
            Qe = Ee.reserveKeepalive(Me, Pe);
          try {
            return yield Ee.fetchWithTimeout(UM(UM({}, ee), {}, {
              keepalive: Qe.keepalive
            }), Ee.requestTimeoutMs, fe)
          } catch (ge) {
            var Fe;
            if (Qe.keepalive && Be > 1 && Ee.isFetchNetworkError(ge) && !(ge instanceof rE) && !(null === (Fe = Ee.options.requestOptions) || void 0 === Fe || null === (Fe = Fe.signal) || void 0 === Fe ? void 0 : Fe.aborted)) {
              Ee.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Me = Ee.requestTimeoutMs - (Ee.getNow() - Ne);
              return Ee.fetchWithTimeout(UM(UM({}, ee), {}, {
                keepalive: !1
              }), Me, fe)
            }
            throw ge
          } finally {
            Qe.release()
          }
        }))()
      }
      fetchWithTimeout(ee, Me, Pe) {
        var Be = this;
        return HB((function*() {
          var fe;
          const Ee = null === (fe = Be.options.requestOptions) || void 0 === fe ? void 0 : fe.signal;
          if (Be.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Pe(), fetch(Be.options.url, UM(UM({}, ee), {}, {
            signal: Ee
          }));
          if (Me <= 0) throw new rE("Request timed out");
          const Ne = new AbortController,
            Qe = () => Ne.abort(null === Ee || void 0 === Ee ? void 0 : Ee.reason);
          null === Ee || void 0 === Ee || Ee.addEventListener("abort", Qe, {
            once: !0
          });
          let Fe = !1;
          const ge = setTimeout((() => {
            Fe = !0, Ne.abort()
          }), Me);
          try {
            return Pe(), yield fetch(Be.options.url, UM(UM({}, ee), {}, {
              signal: Ne.signal
            }))
          } catch (Ue) {
            if (Fe && !(null === Ee || void 0 === Ee ? void 0 : Ee.aborted)) throw new rE("Request timed out");
            throw Ue
          } finally {
            clearTimeout(ge), null === Ee || void 0 === Ee || Ee.removeEventListener("abort", Qe)
          }
        }))()
      }
      getRetryAfterDelayMs(ee) {
        const Me = ee.headers.get("Retry-After");
        if (!Me) return;
        if (/^\d+$/.test(Me)) {
          const ee = 1e3 * Number(Me);
          return Number.isFinite(ee) ? ee : Number.POSITIVE_INFINITY
        }
        const Pe = this.getNow(),
          Be = function(ee, Me) {
            const Pe = EE.exec(ee);
            if (Pe) {
              const [, ee, Me, Be, fe, Ee, Ne, Qe] = Pe;
              return KE({
                weekday: FE.indexOf(ee),
                day: Number(Me),
                month: UE.indexOf(Be),
                year: Number(fe),
                hour: Number(Ee),
                minute: Number(Ne),
                second: Number(Qe)
              })
            }
            const Be = NE.exec(ee);
            if (Be) {
              const [, ee, Pe, Ne, Qe, Fe, ge, Ue] = Be, Ke = new Date(Me);
              if (Number.isNaN(Ke.getTime())) return;
              const ke = Ke.getUTCFullYear();
              let ie = 100 * Math.floor(ke / 100) + Number(Qe);
              ie < ke && (ie += 100);
              const de = UE.indexOf(Ne),
                me = {
                  month: de,
                  day: Number(Pe),
                  hour: Number(Fe),
                  minute: Number(ge),
                  second: Number(Ue),
                  millisecond: 0
                },
                Oe = {
                  month: Ke.getUTCMonth(),
                  day: Ke.getUTCDate(),
                  hour: Ke.getUTCHours(),
                  minute: Ke.getUTCMinutes(),
                  second: Ke.getUTCSeconds(),
                  millisecond: Ke.getUTCMilliseconds()
                };
              return (ie > ke + 50 || ie === ke + 50 && (Ee = Oe, ((fe = me).month - Ee.month || fe.day - Ee.day || fe.hour - Ee.hour || fe.minute - Ee.minute || fe.second - Ee.second || fe.millisecond - Ee.millisecond) > 0)) && (ie -= 100), KE({
                weekday: gE.indexOf(ee),
                day: Number(Pe),
                month: de,
                year: ie,
                hour: Number(Fe),
                minute: Number(ge),
                second: Number(Ue)
              })
            }
            var fe, Ee;
            const Ne = QE.exec(ee);
            if (!Ne) return;
            const [, Qe, Fe, ge, Ue, Ke, ke, ie, de] = Ne;
            return KE({
              weekday: FE.indexOf(Qe),
              day: Number(null !== ge && void 0 !== ge ? ge : Ue),
              month: UE.indexOf(Fe),
              year: Number(de),
              hour: Number(Ke),
              minute: Number(ke),
              second: Number(ie)
            })
          }(Me, Pe);
        return null == Be ? void 0 : Math.max(0, Be - Pe)
      }
      reserveKeepalive(ee, Me) {
        if (!1 === Me || ee > 6e4 || ZE + ee > 6e4 || SE >= 9) return {
          keepalive: !1,
          release: xM
        };
        ZE += ee, SE++;
        let Pe = !1;
        return {
          keepalive: !0,
          release: () => {
            Pe || (Pe = !0, ZE -= ee, SE--)
          }
        }
      }
      handleResponse(ee, Me) {
        202 === ee.status && "invalid" === ee.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Me), ee.text().catch(xM)
      }
      isFetchNetworkError(ee) {
        return ee instanceof TypeError || ee instanceof rE || ee instanceof DOMException && "AbortError" === ee.name
      }
      compress(ee) {
        return HB((function*() {
          const Me = [],
            Pe = new ReadableStream({
              start(Me) {
                Me.enqueue((new TextEncoder).encode(ee)), Me.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ee,
              value: Be
            } = yield Pe.read();
            if (ee) return new Blob(Me);
            Me.push(Be)
          }
        }))()
      }
      extendFaroSession(ee, Me, Pe) {
        var Be, fe;
        const Ee = ee.sessionTracking;
        if (!(null === Ee || void 0 === Ee ? void 0 : Ee.enabled)) return void Me("Session expired.");
        const {
          fetchUserSession: Ne,
          storeUserSession: Qe
        } = TM(Ee), Fe = null === (Be = this.metas.value.session) || void 0 === Be ? void 0 : Be.id, ge = null === (fe = Ne()) || void 0 === fe ? void 0 : fe.sessionId;
        Pe && Pe === Fe && Pe === ge ? (oM({
          fetchUserSession: Ne,
          storeUserSession: Qe
        })({
          forceSessionExtend: !0
        }), Me("Session expired; created new session.")) : Me("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const DE = () => {
      const ee = window.k6;
      return {
        k6: UM({
          isK6Browser: !0
        }, (null === ee || void 0 === ee ? void 0 : ee.testRunId) && {
          testRunId: null === ee || void 0 === ee ? void 0 : ee.testRunId
        })
      }
    };
    let bE, vE;

    function nE() {
      let {
        generatePageId: ee,
        initialPageMeta: Me
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Pe = location.href;
        return ae(ee) && bE !== Pe && (bE = Pe, vE = ee(location)), {
          page: UM(UM({
            url: Pe
          }, vE ? {
            id: vE
          } : {}), Me)
        }
      }
    }

    function AE() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tM,
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Pe = qM;
      return Me > 0 && (Pe.error = Me >= 1 ? function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        ee.error(`${Pe.prefix}\n`, ...Be)
      } : xM, Pe.warn = Me >= 2 ? function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        ee.warn(`${Pe.prefix}\n`, ...Be)
      } : xM, Pe.info = Me >= 3 ? function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        ee.info(`${Pe.prefix}\n`, ...Be)
      } : xM, Pe.debug = Me >= 4 ? function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        ee.debug(`${Pe.prefix}\n`, ...Be)
      } : xM), Pe
    }
    const aE = "faro",
      oE = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      wE = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function JE(ee) {
      var Me, Pe, fe, Ee, Ne, Qe;
      const Fe = [],
        Ue = AE(ee.unpatchedConsole, ee.internalLoggerLevel);
      ee.transports ? ((ee.url || ee.apiKey) && Ue.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Fe.push(...ee.transports)) : ee.url ? Fe.push(new IE({
        url: ee.url,
        apiKey: ee.apiKey,
        requestCompression: ee.requestCompression
      })) : Ue.error('either "url" or "transports" must be defined');
      const {
        dedupe: Ke = !0,
        eventDomain: ke = Be,
        globalObjectKey: ie = aE,
        instrumentations: de = Tf(),
        internalLoggerLevel: me = zM,
        isolate: Oe = !1,
        logArgsSerializer: Re = wP,
        metas: ue = lE(ee),
        paused: Ze = !1,
        preventGlobalExposure: Se = !1,
        unpatchedConsole: re = tM,
        url: Ie,
        experimental: De
      } = ee, be = iE(ee, wE), ve = null !== (Me = null === De || void 0 === De ? void 0 : De.trackNavigation) && void 0 !== Me && Me, ne = {
        dataAttributeName: sB(null !== (Pe = null === (fe = ee.userActionsInstrumentation) || void 0 === fe ? void 0 : fe.dataAttributeName) && void 0 !== Pe ? Pe : pB),
        excludeItem: null === (Ee = ee.userActionsInstrumentation) || void 0 === Ee ? void 0 : Ee.excludeItem,
        initialActivityTimeout: hB(null === (Ne = ee.userActionsInstrumentation) || void 0 === Ne ? void 0 : Ne.initialActivityTimeout, 100, (ee => Ue.warn(ee)))
      };
      return UM(UM({}, be), {}, {
        batching: UM(UM({}, oE), ee.batching),
        dedupe: Ke,
        globalObjectKey: ie,
        instrumentations: XE(de, ee),
        internalLoggerLevel: me,
        isolate: Oe,
        logArgsSerializer: Re,
        metas: ue,
        parseStacktrace: mP,
        paused: Ze,
        preventGlobalExposure: Se,
        transports: Fe,
        unpatchedConsole: re,
        eventDomain: ke,
        ignoreUrls: [...null !== (Qe = ee.ignoreUrls) && void 0 !== Qe ? Qe : [], ...Ie ? [Ie] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: UM(UM(UM({}, ge), ee.sessionTracking), GE({
          trackGeolocation: ee.trackGeolocation,
          sessionTracking: ee.sessionTracking
        })),
        userActionsInstrumentation: ne,
        experimental: {
          trackNavigation: ve
        }
      })
    }

    function XE(ee, Me) {
      let {
        experimental: Pe
      } = Me;
      var Be;
      const fe = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.trackNavigation) && void 0 !== Be && Be;
      return ee.filter((ee => !("@grafana/faro-web-sdk:instrumentation-navigation" === ee.name && !fe)))
    }

    function lE(ee) {
      var Me, Pe, Be;
      const {
        page: fe,
        generatePageId: Ee
      } = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.pageTracking) && void 0 !== Me ? Me : {}, Ne = [pf, jf, nE({
        generatePageId: Ee,
        initialPageMeta: fe
      }), ...null !== (Pe = ee.metas) && void 0 !== Pe ? Pe : [], hf];
      return Ae(null === (Be = window) || void 0 === Be ? void 0 : Be.k6) ? [...Ne, DE] : Ne
    }

    function GE(ee) {
      let {
        trackGeolocation: Me,
        sessionTracking: Pe
      } = ee;
      var Be;
      const fe = {};
      return ve(Me) && (fe.geoLocationTrackingEnabled = Me), ze(fe) ? {} : {
        session: UM(UM({}, null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.session) && void 0 !== Be ? Be : {}), {}, {
          overrides: fe
        })
      }
    }
    const VE = new WeakSet;

    function yE(ee) {
      return VE.add(ee), ee
    }

    function LE(ee, Me) {
      if (ee.capture) return yE(ee.capture(Me));
      const Pe = yE(ee.value);
      return null === Me || void 0 === Me || Me(), Pe
    }

    function CE(ee) {
      const Me = `__faroBundleId_${ee}`,
        Pe = null === Ue || void 0 === Ue ? void 0 : Ue[Me];
      if ("string" === typeof Pe && "" !== Pe) return Pe;
      const Be = "undefined" !== typeof window ? window[Me] : void 0;
      return "string" === typeof Be && "" !== Be ? Be : void 0
    }

    function WE(ee) {
      var Me, Pe;
      const Be = ee.config.app.name,
        fe = Be ? function(ee) {
          return null === Ue || void 0 === Ue ? void 0 : Ue[`__faroGitHash_${ee}`]
        }(Be) : void 0,
        Ee = {
          sdk: {
            version: PP,
            name: "faro"
          },
          app: hM({
            bundleId: Be && CE(Be)
          }, void 0 !== fe ? {
            gitHash: fe
          } : {})
        },
        Ne = null === (Me = ee.config.sessionTracking) || void 0 === Me ? void 0 : Me.session;
      Ne && ee.api.setSession(Ne), ee.config.app && (Ee.app = hM(hM({}, ee.config.app), Ee.app)), ee.config.user && (Ee.user = ee.config.user), ee.config.view && (Ee.view = ee.config.view), ee.metas.add(Ee, ...null !== (Pe = ee.config.metas) && void 0 !== Pe ? Pe : [])
    }
    var YE = class {
      constructor(ee, Me) {
        var Pe, Be;
        this.signalBuffer = [], this.itemLimit = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.itemLimit) && void 0 !== Pe ? Pe : 50, this.sendTimeout = null !== (Be = null === Me || void 0 === Me ? void 0 : Me.sendTimeout) && void 0 !== Be ? Be : 250, this.paused = (null === Me || void 0 === Me ? void 0 : Me.paused) || !1, this.sendFn = ee, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(ee) {
        this.paused || (this.signalBuffer.push(ee), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(ee) {
        const Me = new Map;
        return ee.forEach((ee => {
          const Pe = JSON.stringify(ee.meta);
          let Be = Me.get(Pe);
          Be = void 0 === Be ? [ee] : [...Be, ee], Me.set(Pe, Be)
        })), Array.from(Me.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ee = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ee).forEach(this.sendFn)
        } catch (Me) {
          throw this.signalBuffer = [...ee, ...this.signalBuffer], this.trimBufferToLimit(), Me
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function TE(ee, Me, Pe, Be) {
      var fe;
      Me.debug("Initializing transports");
      const Ee = [];
      let Ne = [];
      const Qe = ee => {
        let Me = ee;
        for (const Be of Ne) {
          const ee = Me.map(Be).filter(Boolean);
          if (0 === ee.length) return [];
          Me = xE(ee, Pe)
        }
        return Me
      };
      let Fe;
      (null === (fe = Pe.batching) || void 0 === fe ? void 0 : fe.enabled) && (Fe = new YE((ee => {
        const Pe = Qe(ee);
        if (0 !== Pe.length)
          for (const Be of Ee) Me.debug(`Transporting item using ${Be.name}\n`, Pe), Be.isBatched() && Be.send(Pe)
      }), {
        sendTimeout: Pe.batching.sendTimeout,
        itemLimit: Pe.batching.itemLimit,
        paused: Pe.paused
      }));
      return {
        add: function() {
          Me.debug("Adding transports");
          for (var fe = arguments.length, Ne = new Array(fe), Qe = 0; Qe < fe; Qe++) Ne[Qe] = arguments[Qe];
          Ne.forEach((fe => {
            Me.debug(`Adding "${fe.name}" transport`), Ee.some((ee => ee === fe)) ? Me.warn(`Transport ${fe.name} is already added`) : (fe.unpatchedConsole = ee, fe.internalLogger = Me, fe.config = Pe, fe.metas = Be, Ee.push(fe))
          }))
        },
        addBeforeSendHooks: function() {
          Me.debug("Adding beforeSendHooks\n", Ne);
          for (var ee = arguments.length, Pe = new Array(ee), Be = 0; Be < ee; Be++) Pe[Be] = arguments[Be];
          Pe.forEach((ee => {
            ee && Ne.push(ee)
          }))
        },
        getBeforeSendHooks: () => [...Ne],
        execute: ee => {
          var fe;
          if (!Pe.paused && WM(Be).shouldCapture()) {
            if (Ke = ee.meta, !VE.has(Ke)) {
              var Ne, ge, Ue;
              const Me = null === (Ne = Be.value.session) || void 0 === Ne ? void 0 : Ne.id,
                fe = LE(Be);
              if (Pe.paused) return;
              const Ee = hM({}, ee.meta);
              (null === (ge = Ee.session) || void 0 === ge ? void 0 : ge.id) === Me && (null === (Ue = fe.session) || void 0 === Ue ? void 0 : Ue.id) !== Me && (void 0 === fe.session ? delete Ee.session : Ee.session = fe.session), ee = hM(hM({}, ee), {}, {
                meta: yE(Ee)
              })
            }
            var Ke;
            (null === (fe = Pe.batching) || void 0 === fe ? void 0 : fe.enabled) && (null === Fe || void 0 === Fe || Fe.addItem(ee)), (ee => {
              var Be;
              if ((null === (Be = Pe.batching) || void 0 === Be ? void 0 : Be.enabled) && Ee.every((ee => ee.isBatched()))) return;
              const [fe] = Qe([ee]);
              if (void 0 !== fe)
                for (const Qe of Ee) {
                  var Ne;
                  Me.debug(`Transporting item using ${Qe.name}\n`, fe), Qe.isBatched() ? (null === (Ne = Pe.batching) || void 0 === Ne ? void 0 : Ne.enabled) || Qe.send([fe]) : Qe.send(fe)
                }
            })(ee)
          }
        },
        isPaused: () => Pe.paused,
        pause: () => {
          Me.debug("Pausing transports"), null === Fe || void 0 === Fe || Fe.pause(), Pe.paused = !0
        },
        remove: function() {
          Me.debug("Removing transports");
          for (var ee = arguments.length, Pe = new Array(ee), Be = 0; Be < ee; Be++) Pe[Be] = arguments[Be];
          Pe.forEach((ee => {
            Me.debug(`Removing "${ee.name}" transport`);
            const Pe = Ee.indexOf(ee); - 1 !== Pe ? Ee.splice(Pe, 1) : Me.warn(`Transport "${ee.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ee = arguments.length, Pe = new Array(ee), Be = 0; Be < ee; Be++) Pe[Be] = arguments[Be];
          Me.debug("Removing beforeSendHooks"), Ne = Ne.filter((ee => !Pe.includes(ee)))
        },
        get transports() {
          return [...Ee]
        },
        unpause: () => {
          Me.debug("Unpausing transports"), null === Fe || void 0 === Fe || Fe.start(), Pe.paused = !1
        }
      }
    }

    function xE(ee, Me) {
      if (Me.preserveOriginalError)
        for (const Pe of ee) "exception" === Pe.type && delete Pe.payload.originalError;
      return ee
    }
    let HE = tM;

    function qE(ee) {
      var Me;
      return HE = null !== (Me = ee.unpatchedConsole) && void 0 !== Me ? Me : HE, HE
    }
    let zE, pE = qM;

    function cE(ee, Me) {
      return pE = AE(ee, Me.internalLoggerLevel), pE
    }

    function jE(ee) {
      let {
        internalLogger: Me,
        config: Pe,
        metas: Be,
        transports: fe,
        tracesApi: Ee,
        userActionsApi: Ne
      } = ee;
      var Qe;
      Me.debug("Initializing exceptions API");
      let Fe = null;
      zE = null !== (Qe = Pe.parseStacktrace) && void 0 !== Qe ? Qe : zE;
      const ge = ee => {
          Me.debug("Changing stacktrace parser"), zE = null !== ee && void 0 !== ee ? ee : zE
        },
        {
          ignoreErrors: Ue = [],
          preserveOriginalError: Ke
        } = Pe;
      return ge(Pe.parseStacktrace), {
        changeStacktraceParser: ge,
        getStacktraceParser: () => zE,
        pushError: function(ee) {
          let {
            skipDedupe: Qe,
            stackFrames: ge,
            type: ke,
            context: ie,
            spanContext: de,
            timestampOverwriteMs: me,
            originalError: Oe,
            fingerprint: Re,
            fatal: ue
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ee, Me) {
              const {
                message: Pe,
                name: Be,
                stack: fe
              } = Me;
              return Ee = ee, Ne = Pe + " " + Be + " " + fe, Ee.some((ee => Ie(ee) ? Ne.includes(ee) : !!Ne.match(ee)));
              var Ee, Ne
            }(Ue, null !== Oe && void 0 !== Oe ? Oe : ee)) try {
            var Ze, Se;
            if (!WM(Be).shouldCapture()) return;
            const Ue = VM(hM(hM({}, function(ee) {
                let Me = ee.cause;
                ye(Me) ? Me = ee.cause.toString() : null !== Me && (Ae(ee.cause) || oe(ee.cause)) ? Me = GM(ee.cause) : null != Me && (Me = ee.cause.toString());
                return null == Me ? {} : {
                  cause: Me
                }
              }(null !== Oe && void 0 !== Oe ? Oe : ee)), null !== ie && void 0 !== ie ? ie : {})),
              Ie = hM(hM(hM(hM({
                type: ke || ee.name || "Error",
                value: ee.message,
                timestamp: me ? mM(me) : dM(),
                trace: de ? {
                  trace_id: de.traceId,
                  span_id: de.spanId
                } : Ee.getTraceContext()
              }, ze(Ue) ? {} : {
                context: Ue
              }), Ke ? {
                originalError: Oe
              } : {}), Re ? {
                fingerprint: Re
              } : {}), void 0 !== ue ? {
                fatal: ue
              } : {});
            ge = null !== (Ze = ge) && void 0 !== Ze ? Ze : ee.stack ? null === zE || void 0 === zE ? void 0 : zE(ee).frames : void 0, (null === ge || void 0 === ge ? void 0 : ge.length) && (Ie.stacktrace = {
              frames: ge
            });
            const De = {
              type: Ie.type,
              value: Ie.value,
              stacktrace: Ie.stacktrace,
              context: Ie.context,
              fingerprint: Ie.fingerprint,
              fatal: null !== (Se = Ie.fatal) && void 0 !== Se && Se
            };
            if (!Qe && Pe.dedupe && !re(Fe) && uM(De, Fe)) return void Me.debug("Skipping error push because it is the same as the last one\n", Ie);
            const be = Fe,
              ve = LE(Be);
            if (Fe !== be && !Qe && Pe.dedupe && uM(De, Fe)) return;
            Fe = De;
            const ne = {
              meta: ve,
              payload: Ie,
              type: "exception"
            };
            Me.debug("Pushing exception\n", ne), Df(Ne.getActiveUserAction(), ne) || fe.execute(ne)
          } catch (De) {
            Me.error("Error pushing event", De)
          }
        }
      }
    }

    function sE(ee, Me, Pe, Be, fe) {
      Me.debug("Initializing API");
      let Ee = null;
      const Ne = function(ee) {
          let {
            transports: Me,
            internalLogger: Pe,
            config: Be,
            pushEvent: fe
          } = ee;
          var Ee;
          const Ne = null === (Ee = Be.userActionsInstrumentation) || void 0 === Ee ? void 0 : Ee.excludeItem;
          let Qe;
          const Fe = () => Qe;
          return {
            startUserAction: (ee, Be, Ee) => {
              if (void 0 === Fe()) {
                const Pe = new rf({
                  name: ee,
                  transports: Me,
                  attributes: Be,
                  trigger: (null === Ee || void 0 === Ee ? void 0 : Ee.triggerName) || "faroApiCall",
                  importance: (null === Ee || void 0 === Ee ? void 0 : Ee.importance) || Zf.Normal,
                  trackUserActionsExcludeItem: Ne,
                  pushEvent: fe
                });
                return Pe.filter((ee => [3, 2].includes(ee))).first().subscribe((() => {
                  Qe = void 0
                })), If.notify({
                  type: uf,
                  userAction: Pe,
                  initialActivityTimeout: null === Ee || void 0 === Ee ? void 0 : Ee.initialActivityTimeout
                }), Qe = Pe, Qe
              }
              Pe.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Fe
          }
        }({
          transports: fe,
          config: Pe,
          internalLogger: Me,
          pushEvent: (ee, Pe, Be, fe) => {
            Ee ? Ee(ee, Pe, Be, fe) : Me.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ee,
              attributes: Pe,
              domain: Be,
              options: fe
            })
          }
        }),
        Qe = function(ee, Me, Pe, Be, fe) {
          let Ee;
          return Me.debug("Initializing traces API"), {
            getOTEL: () => Ee,
            getTraceContext: () => {
              const ee = null === Ee || void 0 === Ee ? void 0 : Ee.trace.getSpanContext(Ee.context.active());
              return ee ? {
                trace_id: ee.traceId,
                span_id: ee.spanId
              } : void 0
            },
            initOTEL: (ee, Pe) => {
              Me.debug("Initializing OpenTelemetry"), Ee = {
                trace: ee,
                context: Pe
              }
            },
            isOTELInitialized: () => !!Ee,
            pushTraces: ee => {
              try {
                if (!WM(Be).shouldCapture()) return;
                const Pe = {
                  type: "trace",
                  payload: ee,
                  meta: LE(Be)
                };
                Me.debug("Pushing trace\n", Pe), fe.execute(Pe)
              } catch (Pe) {
                Me.error("Error pushing trace\n", Pe)
              }
            }
          }
        }(0, Me, 0, Be, fe),
        Fe = {
          unpatchedConsole: ee,
          internalLogger: Me,
          userActionsApi: Ne,
          config: Pe,
          metas: Be,
          transports: fe,
          tracesApi: Qe
        },
        ge = function(ee) {
          let {
            internalLogger: Me,
            config: Pe,
            metas: Be,
            transports: fe,
            tracesApi: Ee,
            userActionsApi: Ne
          } = ee, Qe = null;
          return {
            pushEvent: function(ee, Fe, ge) {
              let {
                skipDedupe: Ue,
                spanContext: Ke,
                timestampOverwriteMs: ke,
                customPayloadTransformer: ie = ee => ee
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!WM(Be).shouldCapture()) return;
                const de = VM(Fe),
                  me = ie({
                    name: ee,
                    domain: null !== ge && void 0 !== ge ? ge : Pe.eventDomain,
                    attributes: ze(de) ? void 0 : de,
                    timestamp: ke ? mM(ke) : dM(),
                    trace: Ke ? {
                      trace_id: Ke.traceId,
                      span_id: Ke.spanId
                    } : Ee.getTraceContext()
                  }),
                  Oe = {
                    name: me.name,
                    attributes: me.attributes,
                    domain: me.domain
                  };
                if (!Ue && Pe.dedupe && !re(Qe) && uM(Oe, Qe)) return void Me.debug("Skipping event push because it is the same as the last one\n", me);
                const Re = Qe,
                  ue = LE(Be);
                if (Qe !== Re && !Ue && Pe.dedupe && uM(Oe, Qe)) return;
                Qe = Oe;
                const Ze = {
                  meta: ue,
                  payload: me,
                  type: "event"
                };
                Me.debug("Pushing event\n", Ze), Df(Ne.getActiveUserAction(), Ze) || fe.execute(Ze)
              } catch (de) {
                Me.error("Error pushing event", de)
              }
            }
          }
        }(Fe);
      return Ee = ge.pushEvent, hM(hM(hM(hM(hM(hM(hM({}, Qe), jE(Fe)), function(ee) {
        let Me, Pe, Be, fe, {
          internalLogger: Ee,
          metas: Ne
        } = ee;
        Ee.debug("Initializing meta API");
        const Qe = ee => {
            Pe && Ne.remove(Pe), Pe = {
              user: ee
            }, Ne.add(Pe)
          },
          Fe = (ee, Pe) => {
            var Be;
            const fe = null === Pe || void 0 === Pe ? void 0 : Pe.overrides,
              Ee = fe ? {
                overrides: hM(hM({}, null === Me || void 0 === Me || null === (Be = Me.session) || void 0 === Be ? void 0 : Be.overrides), fe)
              } : {};
            Me && Ne.remove(Me), Me = {
              session: hM(hM({}, ze(ee) ? void 0 : ee), Ee)
            }, Ne.add(Me)
          },
          ge = (ee, Me) => {
            WM(Ne).notifySessionUpdate({
              type: "replace",
              session: ee,
              overrides: null === Me || void 0 === Me ? void 0 : Me.overrides
            }), Fe(ee, Me)
          },
          Ue = () => Ne.value.session,
          Ke = () => Ne.value.page;
        return {
          setUser: Qe,
          resetUser: Qe,
          setSession: ge,
          resetSession: ge,
          getSession: Ue,
          setView: (ee, Me) => {
            var Pe;
            if ((null === Me || void 0 === Me ? void 0 : Me.overrides) && (WM(Ne).notifySessionUpdate({
                type: "overrides",
                overrides: Me.overrides
              }), Fe(Ue(), {
                overrides: Me.overrides
              })), (null === Be || void 0 === Be || null === (Pe = Be.view) || void 0 === Pe ? void 0 : Pe.name) === (null === ee || void 0 === ee ? void 0 : ee.name)) return;
            const fe = Be;
            Be = {
              view: ee
            }, Ne.add(Be), fe && Ne.remove(fe)
          },
          getView: () => Ne.value.view,
          setPage: ee => {
            var Me;
            const Pe = Ie(ee) ? hM(hM({}, null !== (Me = null === fe || void 0 === fe ? void 0 : fe.page) && void 0 !== Me ? Me : Ke()), {}, {
              id: ee
            }) : ee;
            fe && Ne.remove(fe), fe = {
              page: Pe
            }, Ne.add(fe)
          },
          getPage: Ke
        }
      }(Fe)), function(ee) {
        let {
          internalLogger: Me,
          config: Pe,
          metas: Be,
          transports: fe,
          tracesApi: Ee,
          userActionsApi: Ne
        } = ee;
        var Qe;
        Me.debug("Initializing logs API");
        let Fe = null;
        const ge = null !== (Qe = Pe.logArgsSerializer) && void 0 !== Qe ? Qe : wP;
        return {
          pushLog: function(ee) {
            let {
              context: Qe,
              level: Ue,
              skipDedupe: Ke,
              spanContext: ke,
              timestampOverwriteMs: ie
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!WM(Be).shouldCapture()) return;
              const de = VM(Qe),
                me = {
                  message: ge(ee),
                  level: null !== Ue && void 0 !== Ue ? Ue : "log",
                  context: ze(de) ? void 0 : de,
                  timestamp: ie ? mM(ie) : dM(),
                  trace: ke ? {
                    trace_id: ke.traceId,
                    span_id: ke.spanId
                  } : Ee.getTraceContext()
                },
                Oe = {
                  message: me.message,
                  level: me.level,
                  context: me.context
                };
              if (!Ke && Pe.dedupe && !re(Fe) && uM(Oe, Fe)) return void Me.debug("Skipping log push because it is the same as the last one\n", me);
              const Re = Fe,
                ue = LE(Be);
              if (Fe !== Re && !Ke && Pe.dedupe && uM(Oe, Fe)) return;
              Fe = Oe;
              const Ze = {
                type: "log",
                payload: me,
                meta: ue
              };
              Me.debug("Pushing log\n", Ze), Df(Ne.getActiveUserAction(), Ze) || fe.execute(Ze)
            } catch (de) {
              Me.error("Error pushing log\n", de)
            }
          }
        }
      }(Fe)), function(ee) {
        let {
          internalLogger: Me,
          config: Pe,
          metas: Be,
          transports: fe,
          tracesApi: Ee,
          userActionsApi: Ne
        } = ee;
        Me.debug("Initializing measurements API");
        let Qe = null;
        return {
          pushMeasurement: function(ee) {
            let {
              skipDedupe: Fe,
              context: ge,
              spanContext: Ue,
              timestampOverwriteMs: Ke
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!WM(Be).shouldCapture()) return;
              const ke = VM(ge),
                ie = hM(hM({}, ee), {}, {
                  trace: Ue ? {
                    trace_id: Ue.traceId,
                    span_id: Ue.spanId
                  } : Ee.getTraceContext(),
                  timestamp: Ke ? mM(Ke) : dM(),
                  context: ze(ke) ? void 0 : ke
                }),
                de = {
                  type: ie.type,
                  values: ie.values,
                  context: ie.context
                };
              if (!Fe && Pe.dedupe && !re(Qe) && uM(de, Qe)) return void Me.debug("Skipping measurement push because it is the same as the last one\n", ie);
              const me = Qe,
                Oe = LE(Be);
              if (Qe !== me && !Fe && Pe.dedupe && uM(de, Qe)) return;
              Qe = de;
              const Re = {
                type: "measurement",
                payload: ie,
                meta: Oe
              };
              Me.debug("Pushing measurement\n", Re), Df(Ne.getActiveUserAction(), Re) || fe.execute(Re)
            } catch (ke) {
              Me.error("Error pushing measurement\n", ke)
            }
          }
        }
      }(Fe)), ge), Ne)
    }

    function hE(ee) {
      const Me = qE(ee),
        Pe = cE(Me, ee);
      if (de() && !ee.isolate) return void Pe.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Pe.debug("Initializing");
      const Be = function(ee, Me) {
          let Pe, Be = [],
            fe = [],
            Ee = [],
            Ne = 0,
            Qe = 0;
          const Fe = () => Be.reduce(((ee, Me) => Object.assign(ee, ae(Me) ? Me() : Me)), {}),
            ge = () => {
              if (fe.length) {
                const ee = Fe();
                fe.forEach((Me => Me(ee)))
              }
            };
          return {
            add: function() {
              for (var ee = arguments.length, Pe = new Array(ee), fe = 0; fe < ee; fe++) Pe[fe] = arguments[fe];
              Me.debug("Adding metas\n", Pe), Be.push(...Pe), ge()
            },
            remove: function() {
              for (var ee = arguments.length, Pe = new Array(ee), fe = 0; fe < ee; fe++) Pe[fe] = arguments[fe];
              Me.debug("Removing metas\n", Pe), Be = Be.filter((ee => !Pe.includes(ee))), ge()
            },
            addListener: ee => {
              Me.debug("Adding metas listener\n", ee), fe.push(ee)
            },
            removeListener: ee => {
              Me.debug("Removing metas listener\n", ee), fe = fe.filter((Me => Me !== ee))
            },
            capture: ee => {
              var Me;
              const Be = void 0 !== Pe,
                fe = null !== (Me = Pe) && void 0 !== Me ? Me : Ee;
              Be || (Pe = fe, Ne = 0, Qe = fe.length);
              try {
                for (; Ne < Qe;) {
                  const ee = fe[Ne++];
                  null === ee || void 0 === ee || ee()
                }
                const Me = yE(Fe());
                return null === ee || void 0 === ee || ee(), Me
              } finally {
                Be || (Pe = void 0)
              }
            },
            addCaptureListener: ee => {
              Ee.push(ee)
            },
            removeCaptureListener: ee => {
              Ee = Ee.filter((Me => Me !== ee))
            },
            get value() {
              return Fe()
            }
          }
        }(0, Pe),
        fe = TE(Me, Pe, ee, Be),
        Ee = sE(Me, Pe, ee, Be, fe),
        Ne = function(ee, Me, Pe, Be, fe, Ee) {
          Me.debug("Initializing instrumentations");
          const Ne = [];
          return {
            add: function() {
              Me.debug("Adding instrumentations");
              for (var Qe = arguments.length, Fe = new Array(Qe), ge = 0; ge < Qe; ge++) Fe[ge] = arguments[ge];
              Fe.forEach((Qe => {
                Me.debug(`Adding "${Qe.name}" instrumentation`), Ne.some((ee => ee.name === Qe.name)) ? Me.warn(`Instrumentation ${Qe.name} is already added`) : (Qe.unpatchedConsole = ee, Qe.internalLogger = Me, Qe.config = Pe, Qe.metas = Be, Qe.transports = fe, Qe.api = Ee, Ne.push(Qe), Qe.initialize())
              }))
            },
            get instrumentations() {
              return [...Ne]
            },
            remove: function() {
              Me.debug("Removing instrumentations");
              for (var ee = arguments.length, Pe = new Array(ee), Be = 0; Be < ee; Be++) Pe[Be] = arguments[Be];
              Pe.forEach((ee => {
                var Pe, Be;
                Me.debug(`Removing "${ee.name}" instrumentation`);
                const fe = Ne.reduce(((Me, Pe, Be) => null === Me && Pe.name === ee.name ? Be : null), null);
                null !== fe ? (null === (Pe = (Be = Ne[fe]).destroy) || void 0 === Pe || Pe.call(Be), Ne.splice(fe, 1)) : Me.warn(`Instrumentation "${ee.name}" is not added`)
              }))
            }
          }
        }(Me, Pe, ee, Be, fe, Ee),
        Qe = Oe(Me, Pe, ee, Be, fe, Ee, Ne);
      return WE(Qe),
        function(ee) {
          ee.transports.add(...ee.config.transports), ee.transports.addBeforeSendHooks(ee.config.beforeSend)
        }(Qe),
        function(ee) {
          ee.instrumentations.add(...ee.config.instrumentations)
        }(Qe), Qe
    }

    function tE(ee) {
      const Me = JE(ee);
      if (Me) return hE(Me)
    }
  },
  7887: function(ee, Me, Pe) {
    var Be;
    ! function(fe, Ee) {
      var Ne = "function",
        Qe = "undefined",
        Fe = "object",
        ge = "string",
        Ue = "major",
        Ke = "model",
        ke = "name",
        ie = "type",
        de = "vendor",
        me = "version",
        Oe = "architecture",
        Re = "console",
        ue = "mobile",
        Ze = "tablet",
        Se = "smarttv",
        re = "wearable",
        Ie = "embedded",
        De = "Amazon",
        be = "Apple",
        ve = "ASUS",
        ne = "BlackBerry",
        Ae = "Browser",
        ae = "Chrome",
        oe = "Firefox",
        we = "Google",
        Je = "Honor",
        Xe = "Huawei",
        le = "LG",
        Ge = "Microsoft",
        Ve = "Motorola",
        ye = "Nvidia",
        Le = "OnePlus",
        Ce = "Opera",
        We = "OPPO",
        Ye = "Samsung",
        Te = "Sharp",
        xe = "Sony",
        He = "Xiaomi",
        qe = "Zebra",
        ze = "Facebook",
        pe = "Chromium OS",
        ce = "Mac OS",
        je = " Browser",
        se = function(ee) {
          for (var Me = {}, Pe = 0; Pe < ee.length; Pe++) Me[ee[Pe].toUpperCase()] = ee[Pe];
          return Me
        },
        he = function(ee, Me) {
          return typeof ee === ge && -1 !== te(Me).indexOf(te(ee))
        },
        te = function(ee) {
          return ee.toLowerCase()
        },
        eM = function(ee, Me) {
          if (typeof ee === ge) return ee = ee.replace(/^\s\s*/, ""), typeof Me === Qe ? ee : ee.substring(0, 500)
        },
        MM = function(ee, Me) {
          for (var Pe, Be, fe, Qe, ge, Ue, Ke = 0; Ke < Me.length && !ge;) {
            var ke = Me[Ke],
              ie = Me[Ke + 1];
            for (Pe = Be = 0; Pe < ke.length && !ge && ke[Pe];)
              if (ge = ke[Pe++].exec(ee))
                for (fe = 0; fe < ie.length; fe++) Ue = ge[++Be], typeof(Qe = ie[fe]) === Fe && Qe.length > 0 ? 2 === Qe.length ? typeof Qe[1] == Ne ? this[Qe[0]] = Qe[1].call(this, Ue) : this[Qe[0]] = Qe[1] : 3 === Qe.length ? typeof Qe[1] !== Ne || Qe[1].exec && Qe[1].test ? this[Qe[0]] = Ue ? Ue.replace(Qe[1], Qe[2]) : Ee : this[Qe[0]] = Ue ? Qe[1].call(this, Ue, Qe[2]) : Ee : 4 === Qe.length && (this[Qe[0]] = Ue ? Qe[3].call(this, Ue.replace(Qe[1], Qe[2])) : Ee) : this[Qe] = Ue || Ee;
            Ke += 2
          }
        },
        PM = function(ee, Me) {
          for (var Pe in Me)
            if (typeof Me[Pe] === Fe && Me[Pe].length > 0) {
              for (var Be = 0; Be < Me[Pe].length; Be++)
                if (he(Me[Pe][Be], ee)) return "?" === Pe ? Ee : Pe
            } else if (he(Me[Pe], ee)) return "?" === Pe ? Ee : Pe;
          return Me.hasOwnProperty("*") ? Me["*"] : ee
        },
        BM = {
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
        fM = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [me, [ke, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [me, [ke, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ke, me],
            [/opios[\/ ]+([\w\.]+)/i],
            [me, [ke, Ce + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [me, [ke, Ce + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [me, [ke, Ce]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [me, [ke, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [me, [ke, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ke, me],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [me, [ke, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [me, [ke, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [me, [ke, "UC" + Ae]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [me, [ke, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [me, [ke, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [me, [ke, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [me, [ke, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [me, [ke, "Smart Lenovo " + Ae]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ke, /(.+)/, "$1 Secure " + Ae], me
            ],
            [/\bfocus\/([\w\.]+)/i],
            [me, [ke, oe + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [me, [ke, Ce + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [me, [ke, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [me, [ke, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [me, [ke, Ce + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [me, [ke, "MIUI" + je]],
            [/fxios\/([\w\.-]+)/i],
            [me, [ke, oe]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [me, [ke, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ke, /(.+)/, "$1Browser"], me
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ke, /(.+)/, "$1" + je], me
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [me, [ke, Ye + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [me, [ke, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ke, "Sogou Mobile"], me
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ke, me],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ke],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [me, ke],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ke, ze], me
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ke, me],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [me, [ke, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [me, [ke, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [me, [ke, ae + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ke, ae + " WebView"], me
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [me, [ke, "Android " + Ae]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ke, me],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [me, [ke, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [me, ke],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ke, [me, PM, {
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
            [ke, me],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ke, "Netscape"], me
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ke, me],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [me, [ke, oe + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ke, [me, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ke, [me, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Oe, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Oe, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Oe, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Oe, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Oe, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Oe, /ower/, "", te]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Oe, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Oe, te]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Ke, [de, Ye],
              [ie, Ze]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Ke, [de, Ye],
              [ie, ue]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Ke, [de, be],
              [ie, ue]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Ke, [de, be],
              [ie, Ze]
            ],
            [/(macintosh);/i],
            [Ke, [de, be]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Ke, [de, Te],
              [ie, ue]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Ke, [de, Je],
              [ie, Ze]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Ke, [de, Je],
              [ie, ue]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Ke, [de, Xe],
              [ie, Ze]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Ke, [de, Xe],
              [ie, ue]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Ke, /_/g, " "],
              [de, He],
              [ie, Ze]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Ke, /_/g, " "],
              [de, He],
              [ie, ue]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Ke, [de, We],
              [ie, ue]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Ke, [de, PM, {
                OnePlus: ["304", "403", "203"],
                "*": We
              }],
              [ie, Ze]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Ke, [de, "Vivo"],
              [ie, ue]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Ke, [de, "Realme"],
              [ie, ue]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Ke, [de, Ve],
              [ie, ue]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Ke, [de, Ve],
              [ie, Ze]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Ke, [de, le],
              [ie, Ze]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Ke, [de, le],
              [ie, ue]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Ke, [de, "Lenovo"],
              [ie, Ze]
            ],
            [/(nokia) (t[12][01])/i],
            [de, Ke, [ie, Ze]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Ke, /_/g, " "],
              [ie, ue],
              [de, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Ke, [de, we],
              [ie, Ze]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Ke, [de, we],
              [ie, ue]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Ke, [de, xe],
              [ie, ue]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Ke, "Xperia Tablet"],
              [de, xe],
              [ie, Ze]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Ke, [de, Le],
              [ie, ue]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Ke, [de, De],
              [ie, Ze]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Ke, /(.+)/g, "Fire Phone $1"],
              [de, De],
              [ie, ue]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Ke, de, [ie, Ze]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Ke, [de, ne],
              [ie, ue]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Ke, [de, ve],
              [ie, Ze]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Ke, [de, ve],
              [ie, ue]
            ],
            [/(nexus 9)/i],
            [Ke, [de, "HTC"],
              [ie, Ze]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [de, [Ke, /_/g, " "],
              [ie, ue]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Ke, [de, "TCL"],
              [ie, Ze]
            ],
            [/(itel) ((\w+))/i],
            [
              [de, te], Ke, [ie, PM, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Ke, [de, "Acer"],
              [ie, Ze]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Ke, [de, "Meizu"],
              [ie, ue]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Ke, [de, "Ulefone"],
              [ie, ue]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Ke, [de, "Energizer"],
              [ie, ue]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Ke, [de, "Cat"],
              [ie, ue]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Ke, [de, "Smartfren"],
              [ie, ue]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Ke, [de, "Nothing"],
              [ie, ue]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Ke, [de, "Archos"],
              [ie, Ze]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Ke, [de, "Archos"],
              [ie, ue]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [de, Ke, [ie, Ze]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [de, Ke, [ie, ue]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [de, Ke, [ie, Ze]],
            [/(surface duo)/i],
            [Ke, [de, Ge],
              [ie, Ze]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Ke, [de, "Fairphone"],
              [ie, ue]
            ],
            [/(u304aa)/i],
            [Ke, [de, "AT&T"],
              [ie, ue]
            ],
            [/\bsie-(\w*)/i],
            [Ke, [de, "Siemens"],
              [ie, ue]
            ],
            [/\b(rct\w+) b/i],
            [Ke, [de, "RCA"],
              [ie, Ze]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Ke, [de, "Dell"],
              [ie, Ze]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Ke, [de, "Verizon"],
              [ie, Ze]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Ke, [de, "Barnes & Noble"],
              [ie, Ze]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Ke, [de, "NuVision"],
              [ie, Ze]
            ],
            [/\b(k88) b/i],
            [Ke, [de, "ZTE"],
              [ie, Ze]
            ],
            [/\b(nx\d{3}j) b/i],
            [Ke, [de, "ZTE"],
              [ie, ue]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Ke, [de, "Swiss"],
              [ie, ue]
            ],
            [/\b(zur\d{3}) b/i],
            [Ke, [de, "Swiss"],
              [ie, Ze]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Ke, [de, "Zeki"],
              [ie, Ze]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [de, "Dragon Touch"], Ke, [ie, Ze]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Ke, [de, "Insignia"],
              [ie, Ze]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Ke, [de, "NextBook"],
              [ie, Ze]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [de, "Voice"], Ke, [ie, ue]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [de, "LvTel"], Ke, [ie, ue]
            ],
            [/\b(ph-1) /i],
            [Ke, [de, "Essential"],
              [ie, ue]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Ke, [de, "Envizen"],
              [ie, Ze]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Ke, [de, "MachSpeed"],
              [ie, Ze]
            ],
            [/\btu_(1491) b/i],
            [Ke, [de, "Rotor"],
              [ie, Ze]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Ke, [de, ye],
              [ie, Ze]
            ],
            [/(sprint) (\w+)/i],
            [de, Ke, [ie, ue]],
            [/(kin\.[onetw]{3})/i],
            [
              [Ke, /\./g, " "],
              [de, Ge],
              [ie, ue]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Ke, [de, qe],
              [ie, Ze]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Ke, [de, qe],
              [ie, ue]
            ],
            [/smart-tv.+(samsung)/i],
            [de, [ie, Se]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Ke, /^/, "SmartTV"],
              [de, Ye],
              [ie, Se]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [de, le],
              [ie, Se]
            ],
            [/(apple) ?tv/i],
            [de, [Ke, be + " TV"],
              [ie, Se]
            ],
            [/crkey/i],
            [
              [Ke, ae + "cast"],
              [de, we],
              [ie, Se]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Ke, [de, De],
              [ie, Se]
            ],
            [/(shield \w+ tv)/i],
            [Ke, [de, ye],
              [ie, Se]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Ke, [de, Te],
              [ie, Se]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Ke, [de, xe],
              [ie, Se]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Ke, [de, He],
              [ie, Se]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [de, Ke, [ie, Se]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [de, eM],
              [Ke, eM],
              [ie, Se]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Ke, [ie, Se]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [ie, Se]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [de, Ke, [ie, Re]],
            [/droid.+; (shield)( bui|\))/i],
            [Ke, [de, ye],
              [ie, Re]
            ],
            [/(playstation \w+)/i],
            [Ke, [de, xe],
              [ie, Re]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Ke, [de, Ge],
              [ie, Re]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Ke, [de, Ye],
              [ie, re]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [de, Ke, [ie, re]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Ke, [de, We],
              [ie, re]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Ke, [de, be],
              [ie, re]
            ],
            [/(opwwe\d{3})/i],
            [Ke, [de, Le],
              [ie, re]
            ],
            [/(moto 360)/i],
            [Ke, [de, Ve],
              [ie, re]
            ],
            [/(smartwatch 3)/i],
            [Ke, [de, xe],
              [ie, re]
            ],
            [/(g watch r)/i],
            [Ke, [de, le],
              [ie, re]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Ke, [de, qe],
              [ie, re]
            ],
            [/droid.+; (glass) \d/i],
            [Ke, [de, we],
              [ie, re]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [de, Ke, [ie, re]],
            [/; (quest( \d| pro)?)/i],
            [Ke, [de, ze],
              [ie, re]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [de, [ie, Ie]],
            [/(aeobc)\b/i],
            [Ke, [de, De],
              [ie, Ie]
            ],
            [/(homepod).+mac os/i],
            [Ke, [de, be],
              [ie, Ie]
            ],
            [/windows iot/i],
            [
              [ie, Ie]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Ke, [ie, ue]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Ke, [ie, Ze]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [ie, Ze]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [ie, ue]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Ke, [de, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [me, [ke, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ke, me],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [me, [ke, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ke, me],
            [/ladybird\//i],
            [
              [ke, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [me, ke]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ke, me],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ke, [me, PM, BM]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [me, PM, BM],
              [ke, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [me, /_/g, "."],
              [ke, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ke, ce],
              [me, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [me, ke],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ke, /(.+)/, "$1 Touch"], me
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ke, me],
            [/\(bb(10);/i],
            [me, [ke, ne]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [me, [ke, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [me, [ke, oe + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [me, [ke, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [me, [ke, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [me, [ke, ae + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ke, pe], me
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ke, me],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ke, "Solaris"], me
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ke, me]
          ]
        },
        EM = function(ee, Me) {
          if (typeof ee === Fe && (Me = ee, ee = Ee), !(this instanceof EM)) return new EM(ee, Me).getResult();
          var Pe = typeof fe !== Qe && fe.navigator ? fe.navigator : Ee,
            Be = ee || (Pe && Pe.userAgent ? Pe.userAgent : ""),
            Re = Pe && Pe.userAgentData ? Pe.userAgentData : Ee,
            Se = Me ? function(ee, Me) {
              var Pe = {};
              for (var Be in ee) Me[Be] && Me[Be].length % 2 === 0 ? Pe[Be] = Me[Be].concat(ee[Be]) : Pe[Be] = ee[Be];
              return Pe
            }(fM, Me) : fM,
            re = Pe && Pe.userAgent == Be;
          return this.getBrowser = function() {
            var ee, Me = {};
            return Me[ke] = Ee, Me[me] = Ee, MM.call(Me, Be, Se.browser), Me[Ue] = typeof(ee = Me[me]) === ge ? ee.replace(/[^\d\.]/g, "").split(".")[0] : Ee, re && Pe && Pe.brave && typeof Pe.brave.isBrave == Ne && (Me[ke] = "Brave"), Me
          }, this.getCPU = function() {
            var ee = {};
            return ee[Oe] = Ee, MM.call(ee, Be, Se.cpu), ee
          }, this.getDevice = function() {
            var ee = {};
            return ee[de] = Ee, ee[Ke] = Ee, ee[ie] = Ee, MM.call(ee, Be, Se.device), re && !ee[ie] && Re && Re.mobile && (ee[ie] = ue), re && "Macintosh" == ee[Ke] && Pe && typeof Pe.standalone !== Qe && Pe.maxTouchPoints && Pe.maxTouchPoints > 2 && (ee[Ke] = "iPad", ee[ie] = Ze), ee
          }, this.xd = function() {
            var ee = {};
            return ee[ke] = Ee, ee[me] = Ee, MM.call(ee, Be, Se.engine), ee
          }, this.getOS = function() {
            var ee = {};
            return ee[ke] = Ee, ee[me] = Ee, MM.call(ee, Be, Se.os), re && !ee[ke] && Re && Re.platform && "Unknown" != Re.platform && (ee[ke] = Re.platform.replace(/chrome os/i, pe).replace(/macos/i, ce)), ee
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.xd(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Be
          }, this.setUA = function(ee) {
            return Be = typeof ee === ge && ee.length > 500 ? eM(ee, 500) : ee, this
          }, this.setUA(Be), this
        };
      EM.VERSION = "1.0.41", EM.BROWSER = se([ke, me, Ue]), EM.CPU = se([Oe]), EM.DEVICE = se([Ke, de, ie, Re, ue, Se, Ze, re, Ie]), EM.ENGINE = EM.OS = se([ke, me]), typeof Me !== Qe ? (ee.exports && (Me = ee.exports = EM), Me.UAParser = EM) : Pe.amdO ? (Be = function() {
        return EM
      }.call(Me, Pe, Me, ee)) === Ee || (ee.exports = Be) : typeof fe !== Qe && (fe.UAParser = EM);
      var NM = typeof fe !== Qe && (fe.jQuery || fe.Zepto);
      if (NM && !NM.ua) {
        var QM = new EM;
        NM.ua = QM.getResult(), NM.ua.get = function() {
          return QM.getUA()
        }, NM.ua.set = function(ee) {
          QM.setUA(ee);
          var Me = QM.getResult();
          for (var Pe in Me) NM.ua[Pe] = Me[Pe]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);