export const id = 42;
export const ids = [42];
export const modules = {
  10328: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      BaseExtension: () => eN,
      BaseInstrumentation: () => PN,
      BaseTransport: () => cq,
      CSPInstrumentation: () => jq,
      ConsoleInstrumentation: () => vN,
      ConsoleTransport: () => Ny,
      EVENT_CLICK: () => dP,
      EVENT_NAVIGATION: () => VP,
      EVENT_ROUTE_CHANGE: () => zP,
      EVENT_SESSION_EXTEND: () => jP,
      EVENT_SESSION_RESUME: () => ZP,
      EVENT_SESSION_START: () => SP,
      EVENT_VIEW_CHANGED: () => FP,
      ErrorsInstrumentation: () => AN,
      FetchTransport: () => Vy,
      InternalLoggerLevel: () => BP,
      LogLevel: () => dN,
      MAX_SESSION_PERSISTENCE_TIME: () => le,
      NavigationInstrumentation: () => oq,
      Observable: () => XN,
      PerformanceInstrumentation: () => fM,
      PersistentSessionsManager: () => wP,
      SESSION_EXPIRATION_TIME: () => ye,
      SESSION_INACTIVITY_TIME: () => Ye,
      STORAGE_KEY: () => qe,
      SessionInstrumentation: () => MN,
      TransportItemType: () => aq,
      UserActionInstrumentation: () => Zq,
      UserActionState: () => mq,
      VERSION: () => NN,
      ViewInstrumentation: () => UN,
      VolatileSessionsManager: () => EP,
      WebVitalsInstrumentation: () => pM,
      allLogLevels: () => FN,
      browserMeta: () => fq,
      buildStackFrame: () => qN,
      captureMetas: () => Uy,
      createInternalLogger: () => Ky,
      createPromiseBuffer: () => Ry,
      createSession: () => iq,
      deepEqual: () => XP,
      defaultEventDomain: () => Me,
      defaultExceptionType: () => KN,
      defaultGlobalObjectKey: () => zy,
      defaultInternalLoggerLevel: () => fP,
      defaultLogLevel: () => VN,
      faro: () => he,
      genShortID: () => HP,
      getCurrentTimestamp: () => mP,
      getDataFromSafariExtensions: () => RN,
      getIgnoreUrls: () => Ie,
      getInternalFaroFromGlobalObject: () => Re,
      getStackFramesFromError: () => mN,
      getTransportBody: () => Py,
      getUrlFromResource: () => Oe,
      getWebInstrumentations: () => gq,
      globalObject: () => Qe,
      initializeFaro: () => cy,
      internalGlobalObjectKey: () => xe,
      isArray: () => De,
      isBoolean: () => Ke,
      isDomError: () => Te,
      isDomException: () => oe,
      isElement: () => Ge,
      isElementDefined: () => ge,
      isEmpty: () => fe,
      isError: () => we,
      isErrorDefined: () => Ue,
      isErrorEvent: () => Ee,
      isEvent: () => ne,
      isEventDefined: () => Ae,
      isFunction: () => ke,
      isInstanceOf: () => de,
      isInt: () => je,
      isInternalFaroOnGlobalObject: () => me,
      isMap: () => Be,
      isMapDefined: () => re,
      isNull: () => Fe,
      isNumber: () => Ze,
      isObject: () => We,
      isPrimitive: () => pe,
      isRegExp: () => Je,
      isString: () => Se,
      isSymbol: () => ze,
      isSyntheticEvent: () => Ce,
      isThenable: () => ve,
      isToString: () => Xe,
      isTypeof: () => He,
      isUndefined: () => Ve,
      makeCoreConfig: () => Dy,
      noop: () => rP,
      osMeta: () => Iq,
      parseStacktrace: () => hN,
      sdkMeta: () => Oq,
      setInternalFaroOnGlobalObject: () => Le,
      transportItemTypeToBodyKey: () => bq,
      unknownString: () => nN,
      userActionDataAttribute: () => IM,
      userActionTimeoutDataAttribute: () => iM
    });
    const Me = "browser",
      qe = "com.grafana.faro.session",
      ye = 144e5,
      Ye = 9e5,
      te = 1e3,
      le = Ye,
      se = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: le
      };
    const Qe = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Ne.g ? Ne.g : "undefined" !== typeof self ? self : void 0;
    const xe = "_faroInternal";

    function Re() {
      return Qe[xe]
    }

    function Le(ee) {
      ee.config.isolate ? ee.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ee.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Qe, xe, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ee
      }))
    }

    function me() {
      return xe in Qe
    }
    let he = {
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

    function ue(ee, Pe, Ne, Me, qe, ye, Ye) {
      return Pe.debug("Initializing Faro"), he = {
          api: ye,
          config: Ne,
          instrumentations: Ye,
          internalLogger: Pe,
          metas: Me,
          pause: qe.pause,
          transports: qe,
          unpatchedConsole: ee,
          unpause: qe.unpause
        }, Le(he),
        function(ee) {
          if (ee.config.preventGlobalExposure) ee.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ee.internalLogger.debug(`Registering public faro reference in the global scope using "${ee.config.globalObjectKey}" key`), ee.config.globalObjectKey in Qe) return void ee.internalLogger.warn(`Skipping global registration due to key "${ee.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Qe, ee.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ee
            })
          }
        }(he), he
    }

    function He(ee, Pe) {
      return typeof ee === Pe
    }

    function Xe(ee, Pe) {
      return Object.prototype.toString.call(ee) === `[object ${Pe}]`
    }

    function de(ee, Pe) {
      try {
        return ee instanceof Pe
      } catch (Ne) {
        return !1
      }
    }
    const Ve = ee => He(ee, "undefined"),
      Fe = ee => He(ee, "null"),
      Se = ee => He(ee, "string"),
      Ze = ee => He(ee, "number") && !isNaN(ee) || He(ee, "bigint"),
      je = ee => Ze(ee) && Number.isInteger(ee),
      Ke = ee => He(ee, "boolean"),
      ze = ee => He(ee, "symbol"),
      We = ee => !Fe(ee) && He(ee, "object"),
      ke = ee => He(ee, "function"),
      De = ee => Xe(ee, "Array"),
      Je = ee => Xe(ee, "RegExp"),
      ve = ee => ke(null === ee || void 0 === ee ? void 0 : ee.then),
      pe = ee => !We(ee) && !ke(ee),
      Ae = "undefined" !== typeof Event,
      ne = ee => Ae && de(ee, Event),
      Ue = "undefined" !== typeof Error,
      we = ee => Ue && de(ee, Error),
      Ee = ee => Xe(ee, "ErrorEvent"),
      Te = ee => Xe(ee, "DOMError"),
      oe = ee => Xe(ee, "DOMException"),
      ge = "undefined" !== typeof Element,
      Ge = ee => ge && de(ee, Element),
      re = "undefined" !== typeof Map,
      Be = ee => re && de(ee, Map),
      Ce = ee => We(ee) && "nativeEvent" in ee && "preventDefault" in ee && "stopPropagation" in ee;

    function fe(ee) {
      return null == ee || (De(ee) || Se(ee) ? 0 === ee.length : !!We(ee) && 0 === Object.keys(ee).length)
    }

    function Ie() {
      return he.transports.transports.flatMap((ee => ee.getIgnoreUrls()))
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Ie().some((Pe => ee && null != ee.match(Pe)))
    }

    function Oe(ee) {
      return Se(ee) ? ee : ee instanceof URL ? ee.href : !fe(ee) && ke(null === ee || void 0 === ee ? void 0 : ee.toString) ? ee.toString() : void 0
    }
    const ce = "sessionStorage",
      ae = "localStorage";

    function be(ee) {
      try {
        let Pe;
        Pe = window[ee];
        const Ne = "__faro_storage_test__";
        return Pe.setItem(Ne, Ne), Pe.removeItem(Ne), !0
      } catch (Ne) {
        var Pe;
        return null === (Pe = he.internalLogger) || void 0 === Pe || Pe.info(`Web storage of type ${ee} is not available. Reason: ${Ne}`), !1
      }
    }

    function eP(ee, Pe) {
      return yP(Pe) ? window[Pe].getItem(ee) : null
    }

    function PP(ee, Pe, Ne) {
      if (yP(Ne)) try {
        window[Ne].setItem(ee, Pe)
      } catch (Me) {}
    }

    function NP(ee, Pe) {
      yP(Pe) && window[Pe].removeItem(ee)
    }
    const MP = be(ae),
      qP = be(ce);

    function yP(ee) {
      return ee === ae ? MP : ee === ce && qP
    }

    function YP(ee) {
      return YP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, YP(ee)
    }

    function tP(ee) {
      var Pe = function(ee, Pe) {
        if ("object" != YP(ee) || !ee) return ee;
        var Ne = ee[Symbol.toPrimitive];
        if (void 0 !== Ne) {
          var Me = Ne.call(ee, Pe || "default");
          if ("object" != YP(Me)) return Me;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == YP(Pe) ? Pe : Pe + ""
    }

    function lP(ee, Pe, Ne) {
      return (Pe = tP(Pe)) in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function sP(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function QP(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? sP(Object(Ne), !0).forEach((function(Pe) {
          lP(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : sP(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }

    function xP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : he;
      var Pe, Ne, Me;
      const qe = ee.config.sessionTracking,
        ye = null !== (Pe = null !== (Ne = null === qe || void 0 === qe || null === (Me = qe.sampler) || void 0 === Me ? void 0 : Me.call(qe, {
          metas: ee.metas.value
        })) && void 0 !== Ne ? Ne : null === qe || void 0 === qe ? void 0 : qe.samplingRate) && void 0 !== Pe ? Pe : 1,
        Ye = "number" === typeof ye ? function(ee) {
          return Math.min(1, Math.max(0, ee))
        }(ye) : 0;
      if (!(Ye > 0)) return !1;
      if (1 === Ye) return !0;
      try {
        const ee = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ee || void 0 === ee ? void 0 : ee.getRandomValues)) {
          const Pe = new Uint32Array(1);
          return ee.getRandomValues(Pe), Pe[0] / Math.pow(2, 32) < Ye
        }
      } catch (te) {}
      return Math.random() < Ye
    }

    function RP() {
      return Date.now()
    }

    function LP() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function mP() {
      return (new Date).toISOString()
    }

    function hP(ee) {
      return new Date(ee).toISOString()
    }
    const uP = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function HP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Pe = new Uint32Array(ee),
        Ne = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Ne || void 0 === Ne ? void 0 : Ne.getRandomValues) Ne.getRandomValues(Pe);
      else
        for (let qe = 0; qe < ee; qe++) Pe[qe] = Math.floor(4294967296 * Math.random());
      let Me = "";
      for (let qe = 0; qe < ee; qe++) Me += uP[Pe[qe] % 59];
      return Me
    }

    function XP(ee, Pe) {
      if (ee === Pe) return !0;
      if (He(ee, "number") && isNaN(ee)) return He(Pe, "number") && isNaN(Pe);
      const Ne = De(ee),
        Me = De(Pe);
      if (Ne !== Me) return !1;
      if (Ne && Me) {
        const Ne = ee.length;
        if (Ne !== Pe.length) return !1;
        for (let Me = Ne; 0 !== Me--;)
          if (!XP(ee[Me], Pe[Me])) return !1;
        return !0
      }
      const qe = We(ee),
        ye = We(Pe);
      if (qe !== ye) return !1;
      if (ee && Pe && qe && ye) {
        const Ne = Object.keys(ee),
          Me = Object.keys(Pe);
        if (Ne.length !== Me.length) return !1;
        for (let ee of Ne)
          if (!Me.includes(ee)) return !1;
        for (let qe of Ne)
          if (!XP(ee[qe], Pe[qe])) return !1;
        return !0
      }
      return !1
    }
    const dP = "click",
      VP = "navigation",
      FP = "view_changed",
      SP = "session_start",
      ZP = "session_resume",
      jP = "session_extend",
      KP = "service_name_override",
      zP = "route_change";

    function WP() {
      let {
        sessionId: ee,
        started: Pe,
        lastActivity: Ne,
        isSampled: Me = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : he;
      var ye;
      const Ye = RP(),
        te = null === (ye = qe.config) || void 0 === ye || null === (ye = ye.sessionTracking) || void 0 === ye ? void 0 : ye.generateSessionId;
      return null == ee && (ee = "function" === typeof te ? te() : HP()), {
        sessionId: ee,
        lastActivity: null !== Ne && void 0 !== Ne ? Ne : Ye,
        started: null !== Pe && void 0 !== Pe ? Pe : Ye,
        isSampled: Me
      }
    }

    function kP(ee) {
      if (null == ee) return !1;
      const Pe = RP();
      return Pe - ee.started < 144e5 && Pe - ee.lastActivity < Ye
    }

    function DP(ee) {
      let {
        fetchUserSession: Pe,
        storeUserSession: Ne,
        adoptSession: Me,
        updateInterval: qe = 0
      } = ee, te = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : he, le = 0;
      return function() {
        let {
          forceSessionExtend: ee = !1,
          refreshActivity: se = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Qe, xe;
        if (!Pe || !Ne) return;
        const Re = RP();
        if (!ee && Re < le && le - Re <= qe) return;
        const Le = te.config.sessionTracking,
          me = null === Le || void 0 === Le ? void 0 : Le.persistent;
        if (me && !MP || !me && !qP) return;
        const he = Pe();
        if (le = Math.min(Re + qe, (null !== (Qe = null === he || void 0 === he ? void 0 : he.started) && void 0 !== Qe ? Qe : Re) + ye, (null !== (xe = null === he || void 0 === he ? void 0 : he.lastActivity) && void 0 !== xe ? xe : Re) + Ye), !1 === ee && kP(he)) {
          var ue;
          se && Ne(QP(QP({}, he), {}, {
            lastActivity: Re
          }));
          const ee = null === (ue = te.metas.value.session) || void 0 === ue ? void 0 : ue.id;
          null != Me && null != he.sessionMeta && he.sessionId !== ee && Me(he.sessionMeta)
        } else {
          var He, Xe, de;
          let ee = vP(WP({
            isSampled: xP(te)
          }, te), he, te);
          le = Re + qe, Ne(ee), null === (He = te.api) || void 0 === He || He.setSession(ee.sessionMeta), null === Le || void 0 === Le || null === (Xe = Le.onSessionChange) || void 0 === Xe || Xe.call(Le, null !== (de = null === he || void 0 === he ? void 0 : he.sessionMeta) && void 0 !== de ? de : null, ee.sessionMeta)
        }
      }
    }

    function JP(ee) {
      let Pe, {
          fetchUserSession: Ne,
          storeUserSession: Me,
          updateInterval: qe = 0
        } = ee,
        ye = 0;
      return ee => {
        const Ye = RP();
        if (ee === Pe && Ye < ye && ye - Ye <= qe) return;
        Pe = ee, ye = Ye + qe;
        const te = Ne();
        (null === te || void 0 === te ? void 0 : te.sessionId) === ee && kP(te) && Me(QP(QP({}, te), {}, {
          lastActivity: Ye
        }))
      }
    }

    function vP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : he;
      var Me, qe, ye, Ye, te, le;
      const se = QP(QP({}, ee), {}, {
          sessionMeta: {
            id: ee.sessionId,
            attributes: AP(QP(QP(QP({}, null === (Me = Ne.config.sessionTracking) || void 0 === Me || null === (Me = Me.session) || void 0 === Me ? void 0 : Me.attributes), null !== (qe = null === (ye = Ne.metas.value.session) || void 0 === ye ? void 0 : ye.attributes) && void 0 !== qe ? qe : {}), {}, {
              isSampled: ee.isSampled.toString()
            }))
          }
        }),
        Qe = null !== (Ye = null === (te = Ne.metas.value.session) || void 0 === te ? void 0 : te.overrides) && void 0 !== Ye ? Ye : null === Pe || void 0 === Pe || null === (le = Pe.sessionMeta) || void 0 === le ? void 0 : le.overrides;
      fe(Qe) || (se.sessionMeta.overrides = Qe);
      const xe = null === Pe || void 0 === Pe ? void 0 : Pe.sessionId;
      return null != xe && (se.sessionMeta.attributes.previousSession = xe), se
    }

    function pP(ee) {
      let {
        fetchUserSession: Pe,
        storeUserSession: Ne
      } = ee, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : he, qe = !1;
      return function(ee) {
        if (qe) return;
        const ye = ee.session,
          Ye = Pe();
        let te = null === ye || void 0 === ye ? void 0 : ye.id;
        const le = null === ye || void 0 === ye ? void 0 : ye.attributes,
          se = null === ye || void 0 === ye ? void 0 : ye.overrides,
          Qe = null === Ye || void 0 === Ye ? void 0 : Ye.sessionMeta,
          xe = null === Qe || void 0 === Qe ? void 0 : Qe.overrides,
          Re = !!se && !XP(se, xe),
          Le = !!le && !XP(le, null === Qe || void 0 === Qe ? void 0 : Qe.attributes);
        if (ye && te !== (null === Ye || void 0 === Ye ? void 0 : Ye.sessionId) || Le || Re) {
          var me, he;
          const ee = null != Ye && te === Ye.sessionId,
            Pe = vP(ee ? Ye : WP({
              sessionId: te,
              isSampled: xP(Me)
            }, Me), Ye, Me),
            ye = null === Ye || void 0 === Ye || null === (me = Ye.sessionMeta) || void 0 === me || null === (me = me.attributes) || void 0 === me ? void 0 : me.previousSession;
          ee && null != ye && ye !== Pe.sessionId && (Pe.sessionMeta.attributes.previousSession = ye), (null === (he = Pe.sessionMeta.attributes) || void 0 === he ? void 0 : he.previousSession) === Pe.sessionId && delete Pe.sessionMeta.attributes.previousSession, Ne(Pe),
            function(ee, Pe) {
              let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var qe, ye, Ye;
              if (!Pe) return;
              const te = Ne.serviceName,
                le = null !== (qe = null !== (ye = Me.serviceName) && void 0 !== ye ? ye : null === (Ye = ee.metas.value.app) || void 0 === Ye ? void 0 : Ye.name) && void 0 !== qe ? qe : "";
              te && te !== le && ee.api.pushEvent(KP, {
                serviceName: te,
                previousServiceName: le
              })
            }(Me, Re, se, xe), qe = !0;
          try {
            Me.api.setSession(Pe.sessionMeta)
          } finally {
            qe = !1
          }
        }
      }
    }

    function AP(ee) {
      const Pe = {};
      for (const Ne of Object.keys(ee)) {
        const Me = ee[Ne];
        void 0 !== Me && (Pe[Ne] = Me)
      }
      return Pe
    }

    function nP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ee && void 0 !== ee ? ee : {}, function() {
        const ee = new WeakSet;
        return function(Pe, Ne) {
          if (We(Ne) && null !== Ne) {
            if (ee.has(Ne)) return null;
            ee.add(Ne)
          }
          return Ne
        }
      }())
    }

    function UP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pe = {};
      for (const [Ne, Me] of Object.entries(ee)) Pe[Ne] = We(Me) && null !== Me ? nP(Me) : String(Me);
      return Pe
    }
    var wP = class ee {
      constructor() {
        var Pe = this;
        let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : he;
        this.context = Ne, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ee => {
          this.adopting = !0;
          try {
            var Pe;
            null === (Pe = this.context.api) || void 0 === Pe || Pe.setSession(ee)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Pe.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = JP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: te
        }), this.updateUserSession = DP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: te
        }, Ne), this.init()
      }
      static removeUserSession() {
        NP(qe, ee.storageTypeLocal)
      }
      static storeUserSession(Pe) {
        PP(qe, nP(Pe), ee.storageTypeLocal)
      }
      static fetchUserSession() {
        const Pe = eP(qe, ee.storageTypeLocal);
        return Pe ? JSON.parse(Pe) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Pe = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Pe && this.recordActivity(Pe)
          }
        })), this.context.metas.addListener(pP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    wP.storageTypeLocal = ae;
    var EP = class ee {
      constructor() {
        var Pe = this;
        let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : he;
        this.context = Ne, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Pe.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = JP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: te
        }), this.updateUserSession = DP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: te
        }, Ne), this.init()
      }
      static removeUserSession() {
        NP(qe, ee.storageTypeSession)
      }
      static storeUserSession(Pe) {
        PP(qe, nP(Pe), ee.storageTypeSession)
      }
      static fetchUserSession() {
        const Pe = eP(qe, ee.storageTypeSession);
        return Pe ? JSON.parse(Pe) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Pe = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Pe && this.recordActivity(Pe)
          }
        })), this.context.metas.addListener(pP({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    EP.storageTypeSession = ce;
    const TP = new WeakMap;

    function oP(ee) {
      let Pe = TP.get(ee);
      if (!Pe) {
        let Ne = [],
          Me = [];
        Pe = {
          addSessionUpdateListener: ee => {
            Ne.push(ee)
          },
          removeSessionUpdateListener: ee => {
            Ne = Ne.filter((Pe => Pe !== ee))
          },
          notifySessionUpdate: ee => {
            Ne.forEach((Pe => Pe(ee)))
          },
          shouldCapture: () => Me.every((ee => ee())),
          addCaptureFilter: ee => {
            Me.push(ee)
          },
          removeCaptureFilter: ee => {
            Me = Me.filter((Pe => Pe !== ee))
          }
        }, TP.set(ee, Pe)
      }
      return Pe
    }
    var gP = class {
      constructor(ee, Pe, Ne) {
        this.metas = ee, this.transports = Pe, this.onActivate = Ne, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ee => {
          var Pe, Ne, Me;
          const qe = this.pending;
          var ye, Ye;
          if ("overrides" === ee.type) return void(this.pending = {
            reset: null !== (ye = null === qe || void 0 === qe ? void 0 : qe.reset) && void 0 !== ye && ye,
            inheritOverrides: null === (Ye = null === qe || void 0 === qe ? void 0 : qe.inheritOverrides) || void 0 === Ye || Ye,
            session: QP(QP({}, null === qe || void 0 === qe ? void 0 : qe.session), {}, {
              overrides: QP(QP({}, null === qe || void 0 === qe ? void 0 : qe.session.overrides), ee.overrides)
            })
          });
          const te = ee.session,
            le = fe(te) || null != te && "id" in te && !te.id,
            se = null !== (Pe = null === te || void 0 === te ? void 0 : te.overrides) && void 0 !== Pe ? Pe : null === qe || void 0 === qe ? void 0 : qe.session.overrides;
          this.pending = {
            reset: le || !(null === te || void 0 === te ? void 0 : te.id) && null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.reset) && void 0 !== Ne && Ne,
            inheritOverrides: !(!ee.overrides && void 0 !== (null === te || void 0 === te ? void 0 : te.overrides)) && (null === (Me = null === qe || void 0 === qe ? void 0 : qe.inheritOverrides) || void 0 === Me || Me),
            session: {
              id: null === te || void 0 === te ? void 0 : te.id,
              attributes: (null === te || void 0 === te ? void 0 : te.attributes) && QP({}, te.attributes),
              overrides: ee.overrides ? QP(QP({}, null === qe || void 0 === qe ? void 0 : qe.session.overrides), ee.overrides) : se && QP({}, se)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ee, Pe;
        this.waiting = !0, oP(this.metas).addSessionUpdateListener(this.recordUpdate), oP(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ee = (Pe = this.metas).addCaptureListener) || void 0 === ee || ee.call(Pe, this.activate), this.activate()
      }
      destroy() {
        var ee, Pe;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), oP(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ee = (Pe = this.metas).removeCaptureListener) || void 0 === ee || ee.call(Pe, this.activate), oP(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function GP(ee) {
      return (null === ee || void 0 === ee ? void 0 : ee.persistent) ? wP : EP
    }

    function rP() {}
    let BP = function(ee) {
      return ee[ee.OFF = 0] = "OFF", ee[ee.ERROR = 1] = "ERROR", ee[ee.WARN = 2] = "WARN", ee[ee.INFO = 3] = "INFO", ee[ee.VERBOSE = 4] = "VERBOSE", ee
    }({});
    const CP = {
        debug: rP,
        error: rP,
        info: rP,
        prefix: "Faro",
        warn: rP
      },
      fP = 1;

    function IP(ee) {
      return IP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, IP(ee)
    }

    function iP(ee) {
      var Pe = function(ee, Pe) {
        if ("object" != IP(ee) || !ee) return ee;
        var Ne = ee[Symbol.toPrimitive];
        if (void 0 !== Ne) {
          var Me = Ne.call(ee, Pe || "default");
          if ("object" != IP(Me)) return Me;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Pe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == IP(Pe) ? Pe : Pe + ""
    }

    function OP(ee, Pe, Ne) {
      return (Pe = iP(Pe)) in ee ? Object.defineProperty(ee, Pe, {
        value: Ne,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Pe] = Ne, ee
    }

    function cP(ee, Pe) {
      var Ne = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var Me = Object.getOwnPropertySymbols(ee);
        Pe && (Me = Me.filter((function(Pe) {
          return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
        }))), Ne.push.apply(Ne, Me)
      }
      return Ne
    }

    function aP(ee) {
      for (var Pe = 1; Pe < arguments.length; Pe++) {
        var Ne = null != arguments[Pe] ? arguments[Pe] : {};
        Pe % 2 ? cP(Object(Ne), !0).forEach((function(Pe) {
          OP(ee, Pe, Ne[Pe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : cP(Object(Ne)).forEach((function(Pe) {
          Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
        }))
      }
      return ee
    }
    const bP = aP({}, console);
    var eN = class {
        constructor() {
          this.unpatchedConsole = bP, this.internalLogger = CP, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.internalLogger.debug(`${this.name}\n`, ...Pe)
        }
        logInfo() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.internalLogger.info(`${this.name}\n`, ...Pe)
        }
        logWarn() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.internalLogger.warn(`${this.name}\n`, ...Pe)
        }
        logError() {
          for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
          this.internalLogger.error(`${this.name}\n`, ...Pe)
        }
      },
      PN = class extends eN {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const NN = "2.12.1";
    var MN = class extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = NN, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ee) {
        var Pe;
        const Ne = ee.session;
        if (Ne && Ne.id !== (null === (Pe = this.notifiedSession) || void 0 === Pe ? void 0 : Pe.id)) {
          var Me;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Ne);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Me = Ne.attributes) || void 0 === Me ? void 0 : Me.previousSession)) return this.api.pushEvent(jP, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Ne);
          this.notifiedSession = Ne, this.api.pushEvent(SP, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ee, Pe, Ne) {
        const Me = null === Ne || void 0 === Ne ? void 0 : Ne.session;
        let qe, ye, Ye = ee.fetchUserSession();
        if (Pe.persistent && Pe.maxSessionPersistenceTime && Ye) {
          const ee = RP();
          Ye.lastActivity < ee - Pe.maxSessionPersistenceTime && (wP.removeUserSession(), Ye = null)
        }
        const te = kP(Ye);
        if ((null === Ne || void 0 === Ne ? void 0 : Ne.reset) || !te || (null === Me || void 0 === Me ? void 0 : Me.id) && Me.id !== (null === Ye || void 0 === Ye ? void 0 : Ye.sessionId)) {
          var le, se, Qe, xe, Re, Le;
          ye = WP({
            sessionId: (null === Ne || void 0 === Ne ? void 0 : Ne.reset) ? void 0 : null !== (le = null === Me || void 0 === Me ? void 0 : Me.id) && void 0 !== le ? le : null === (se = Pe.session) || void 0 === se ? void 0 : se.id,
            isSampled: xP(this)
          }, this);
          const ee = ye.sessionId,
            me = Ne && te ? null === Ye || void 0 === Ye || null === (Qe = Ye.sessionMeta) || void 0 === Qe ? void 0 : Qe.overrides : void 0,
            he = me ? QP(QP({}, null === (xe = Pe.session) || void 0 === xe ? void 0 : xe.overrides), me) : null === (Re = Pe.session) || void 0 === Re ? void 0 : Re.overrides;
          ye.sessionMeta = QP({
            id: ee,
            attributes: QP({
              isSampled: ye.isSampled.toString()
            }, null === (Le = Pe.session) || void 0 === Le ? void 0 : Le.attributes)
          }, he ? {
            overrides: he
          } : {}), qe = SP
        } else {
          var me, he;
          const ee = null === Ye || void 0 === Ye ? void 0 : Ye.sessionId;
          ye = WP({
            sessionId: ee,
            isSampled: Ye.isSampled || !1,
            started: null === Ye || void 0 === Ye ? void 0 : Ye.started
          }, this);
          const Ne = null === Ye || void 0 === Ye ? void 0 : Ye.sessionMeta,
            Me = QP(QP({}, null === (me = Pe.session) || void 0 === me ? void 0 : me.overrides), null === Ne || void 0 === Ne ? void 0 : Ne.overrides);
          ye.sessionMeta = QP(QP({}, Pe.session), {}, {
            id: ee,
            attributes: QP(QP(QP({}, null === (he = Pe.session) || void 0 === he ? void 0 : he.attributes), null === Ne || void 0 === Ne ? void 0 : Ne.attributes), {}, {
              isSampled: ye.isSampled.toString()
            }),
            overrides: Me
          }), qe = ZP
        }
        var ue;
        if (Me && (ye.sessionMeta = QP(QP({}, ye.sessionMeta), {}, {
            attributes: QP(QP(QP({}, null === (ue = ye.sessionMeta) || void 0 === ue ? void 0 : ue.attributes), Me.attributes), {}, {
              isSampled: ye.isSampled.toString()
            })
          }), Me.overrides)) {
          const ee = (null === Ne || void 0 === Ne ? void 0 : Ne.inheritOverrides) ? QP(QP({}, ye.sessionMeta.overrides), Me.overrides) : Me.overrides;
          Object.keys(ee).length > 0 ? ye.sessionMeta.overrides = ee : delete ye.sessionMeta.overrides
        }
        return {
          initialSession: ye,
          lifecycleType: qe
        }
      }
      registerBeforeSendHook(ee) {
        var Pe;
        this.beforeSendHook = Pe => {
          var Ne, Me;
          const qe = null === (Ne = Pe.meta.session) || void 0 === Ne ? void 0 : Ne.id;
          qe && !this.transports.isPaused() && ee(qe);
          const ye = null === (Me = Pe.meta.session) || void 0 === Me ? void 0 : Me.attributes;
          if (ye && "true" === (null === ye || void 0 === ye ? void 0 : ye.isSampled)) {
            var Ye;
            let ee = JSON.parse(JSON.stringify(Pe));
            const Ne = null === (Ye = ee.meta.session) || void 0 === Ye ? void 0 : Ye.attributes;
            var te;
            if (null === Ne || void 0 === Ne || delete Ne.isSampled, 0 === Object.keys(null !== Ne && void 0 !== Ne ? Ne : {}).length) null === (te = ee.meta.session) || void 0 === te || delete te.attributes;
            return ee
          }
          return null
        }, null === (Pe = this.transports) || void 0 === Pe || Pe.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ee;
        this.logDebug("init session instrumentation");
        const Pe = document.prerendering;
        var Ne;
        if ((null === (ee = this.config.sessionTracking) || void 0 === ee ? void 0 : ee.enabled) && (Pe || this.prerenderSession)) return null !== (Ne = this.prerenderSession) && void 0 !== Ne || (this.prerenderSession = new gP(this.metas, this.transports, (ee => {
          this.prerenderSession = void 0, this.initializeSession(ee)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ee) {
        const Pe = this.config.sessionTracking;
        if (null === Pe || void 0 === Pe ? void 0 : Pe.enabled) {
          var Ne, Me;
          const qe = GP(Pe),
            ye = new qe(this);
          this.isAdoptingSession = ye.isAdopting, this.registerBeforeSendHook(ye.recordActivity);
          const {
            initialSession: Ye,
            lifecycleType: te
          } = this.createInitialSession(qe, Pe, ee);
          qe.storeUserSession(Ye);
          const le = Ye.sessionMeta;
          this.notifiedSession = le, this.api.setSession(le), this.captureListener = () => {
            this.transports.isPaused() || ye.updateSession({
              refreshActivity: !1
            })
          }, null === (Ne = (Me = this.metas).addCaptureListener) || void 0 === Ne || Ne.call(Me, this.captureListener), te === SP && this.api.pushEvent(SP, {}, void 0, {
            skipDedupe: !0
          }), te === ZP && this.api.pushEvent(ZP, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ee, Pe, Ne;
        (null === (ee = this.prerenderSession) || void 0 === ee || ee.destroy(), this.captureListener) && (null === (Pe = (Ne = this.metas).removeCaptureListener) || void 0 === Pe || Pe.call(Ne, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function qN(ee, Pe, Ne, Me) {
      const qe = {
        filename: ee || document.location.href,
        function: Pe || "?"
      };
      return void 0 !== Ne && (qe.lineno = Ne), void 0 !== Me && (qe.colno = Me), qe
    }
    const yN = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      YN = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      tN = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      lN = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      sN = "safari-extension",
      QN = "safari-web-extension",
      xN = /Minified React error #\d+;/i;

    function RN(ee, Pe) {
      const Ne = null === ee || void 0 === ee ? void 0 : ee.includes(sN),
        Me = !Ne && (null === ee || void 0 === ee ? void 0 : ee.includes("safari-web-extension"));
      return Ne || Me ? [(null === ee || void 0 === ee ? void 0 : ee.includes("@")) ? ee.split("@")[0] : ee, Ne ? `${sN}:${Pe}` : `${QN}:${Pe}`] : [ee, Pe]
    }
    const LN = 1024;

    function mN(ee) {
      let Pe = [];
      ee.stacktrace ? Pe = ee.stacktrace.split("\n").filter(((ee, Pe) => Pe % 2 === 0)) : ee.stack && (Pe = ee.stack.split("\n"));
      const Ne = Pe.reduce(((Pe, Ne, Me) => {
        if (Ne.length > LN) return Pe;
        let qe, ye, Ye, te, le;
        if (qe = yN.exec(Ne)) {
          if (ye = qe[1], Ye = qe[2], te = qe[3], le = qe[4], null === Ye || void 0 === Ye ? void 0 : Ye.startsWith("eval")) {
            const ee = YN.exec(Ye);
            ee && (Ye = ee[1], te = ee[2], le = ee[3])
          }
          Ye = (null === Ye || void 0 === Ye ? void 0 : Ye.startsWith("address at ")) ? Ye.substring(11) : Ye, [ye, Ye] = RN(ye, Ye)
        } else if (qe = tN.exec(Ne)) {
          if (ye = qe[1], Ye = qe[3], te = qe[4], le = qe[5], Ye && Ye.includes(" > eval")) {
            const ee = lN.exec(Ye);
            ee && (ye = ye || "eval", Ye = ee[1], te = ee[2])
          } else 0 === Me && !le && Ze(ee.columnNumber) && (le = String(ee.columnNumber + 1));
          [ye, Ye] = RN(ye, Ye)
        }
        return (Ye || ye) && Pe.push(qN(Ye, ye, te ? Number(te) : void 0, le ? Number(le) : void 0)), Pe
      }), []);
      return xN.test(ee.message) ? Ne.slice(1) : Ne
    }

    function hN(ee) {
      return {
        frames: mN(ee)
      }
    }
    const uN = "http-request-start",
      HN = "http-request-end";
    var XN = class ee {
      constructor() {
        this.subscribers = []
      }
      subscribe(ee) {
        return this.subscribers.push(ee), {
          unsubscribe: () => this.unsubscribe(ee)
        }
      }
      unsubscribe(ee) {
        this.subscribers = this.subscribers.filter((Pe => Pe !== ee))
      }
      notify(ee) {
        this.subscribers.forEach((Pe => Pe(ee)))
      }
      first() {
        const Pe = new ee,
          Ne = ee => {
            Pe.notify(ee), Me.unsubscribe()
          },
          Me = this.subscribe(Ne),
          qe = Pe.unsubscribe.bind(Pe);
        return this.withUnsubscribeOverride(Pe, qe, Ne)
      }
      takeWhile(Pe) {
        const Ne = new ee,
          Me = ee => {
            Pe(ee) ? Ne.notify(ee) : Ne.unsubscribe(Me)
          };
        this.subscribe(Me);
        const qe = Ne.unsubscribe.bind(Ne);
        return this.withUnsubscribeOverride(Ne, qe, Me)
      }
      filter(Pe) {
        const Ne = new ee,
          Me = ee => {
            Pe(ee) && Ne.notify(ee)
          };
        this.subscribe(Me);
        const qe = Ne.unsubscribe.bind(Ne);
        return this.withUnsubscribeOverride(Ne, qe, Me)
      }
      merge() {
        const Pe = new ee,
          Ne = [];
        for (var Me = arguments.length, qe = new Array(Me), ye = 0; ye < Me; ye++) qe[ye] = arguments[ye];
        qe.forEach((ee => {
          const Me = ee.subscribe((ee => {
            Pe.notify(ee)
          }));
          Ne.push(Me)
        }));
        const Ye = Pe.unsubscribeAll.bind(Pe);
        return Pe.unsubscribe = () => {
          Ne.forEach((ee => ee.unsubscribe())), Ye()
        }, Pe
      }
      withUnsubscribeOverride(ee, Pe, Ne) {
        return ee.unsubscribe = ee => {
          Pe(ee), this.unsubscribe(Ne)
        }, ee
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let dN = function(ee) {
      return ee.TRACE = "trace", ee.DEBUG = "debug", ee.INFO = "info", ee.LOG = "log", ee.WARN = "warn", ee.ERROR = "error", ee
    }({});
    const VN = "log",
      FN = ["trace", "debug", "info", "log", "warn", "error"];
    let SN, ZN = !1;
    const jN = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      KN = "Error",
      zN = ee => ee.map((ee => We(ee) ? nP(ee) : String(ee))).join(" ");

    function WN(ee) {
      let Pe, Ne, Me, qe, ye = [];
      if (Ee(ee) && ee.error) Pe = ee.error.message, Ne = ee.error.name, ye = mN(ee.error);
      else if ((Me = Te(ee)) || oe(ee)) {
        const {
          name: qe,
          message: ye
        } = ee;
        Ne = null !== qe && void 0 !== qe ? qe : Me ? "DOMError" : "DOMException", Pe = ye ? `${Ne}: ${ye}` : Ne
      } else we(ee) ? (Ne = ee.name, Pe = ee.message, ye = mN(ee)) : (We(ee) || (qe = ne(ee))) && (Ne = qe ? ee.constructor.name : void 0, Pe = `Non-Error exception captured with keys: ${Object.keys(ee)}`);
      return [Pe, Ne, ye]
    }

    function kN(ee) {
      const [Pe, Ne, Me, qe, ye] = ee;
      let Ye, te, le = [];
      const se = Se(Pe),
        Qe = qN(Ne, "?", Me, qe);
      return ye || !se ? ([Ye, te, le] = WN(null !== ye && void 0 !== ye ? ye : Pe), 0 === le.length && (le = [Qe])) : se && ([Ye, te] = function(ee) {
        var Pe, Ne;
        const Me = ee.match(jN),
          qe = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me[1]) && void 0 !== Pe ? Pe : KN;
        return [null !== (Ne = null === Me || void 0 === Me ? void 0 : Me[2]) && void 0 !== Ne ? Ne : ee, qe]
      }(Pe), le = [Qe]), {
        value: Ye,
        type: te,
        stackFrames: le
      }
    }

    function DN(ee, Pe) {
      return we(ee[0]) ? kN(ee) : {
        value: Pe(ee)
      }
    }
    const JN = ee => ee.map((ee => {
      try {
        return String(ee)
      } catch (Pe) {
        return ""
      }
    })).join(" ");
    var vN = class ee extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = NN, this.errorSerializer = JN
      }
      initialize() {
        var Pe, Ne;
        const Me = this.config.consoleInstrumentation,
          qe = (null === Me || void 0 === Me ? void 0 : Me.serializeErrors) || !!(null === Me || void 0 === Me ? void 0 : Me.errorSerializer);
        this.errorSerializer = qe ? null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.errorSerializer) && void 0 !== Pe ? Pe : zN : JN;
        const ye = null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.disabledLevels) && void 0 !== Ne ? Ne : ee.defaultDisabledLevels,
          Ye = function(ee) {
            if (SN || (SN = new XN), !ZN) {
              const Pe = null !== ee && void 0 !== ee ? ee : bP;
              FN.forEach((ee => {
                console[ee] = function() {
                  for (var Ne, Me = arguments.length, qe = new Array(Me), ye = 0; ye < Me; ye++) qe[ye] = arguments[ye];
                  SN.notify({
                    type: "console",
                    level: ee,
                    args: qe
                  }), null === (Ne = Pe[ee]) || void 0 === Ne || Ne.apply(console, qe)
                }
              })), ZN = !0
            }
            return SN
          }(this.unpatchedConsole);
        this.subscription = Ye.subscribe((Pe => {
          let {
            level: Ne,
            args: qe
          } = Pe;
          if (!ye.includes(Ne)) try {
            if (Ne !== dN.ERROR || (null === Me || void 0 === Me ? void 0 : Me.consoleErrorAsLog))
              if (Ne === dN.ERROR && (null === Me || void 0 === Me ? void 0 : Me.consoleErrorAsLog)) {
                const {
                  value: Pe,
                  type: Me,
                  stackFrames: ye
                } = DN(qe, this.errorSerializer);
                this.api.pushLog(Pe ? [ee.consoleErrorPrefix + Pe] : qe, {
                  level: Ne,
                  context: {
                    value: null !== Pe && void 0 !== Pe ? Pe : "",
                    type: null !== Me && void 0 !== Me ? Me : "",
                    stackFrames: (null === ye || void 0 === ye ? void 0 : ye.length) ? zN(ye) : ""
                  }
                })
              } else this.api.pushLog(qe, {
                level: Ne
              });
            else {
              const {
                value: Pe,
                type: Ne,
                stackFrames: Me
              } = DN(qe, this.errorSerializer);
              if (Pe && !Ne && !Me) return void this.api.pushError(new Error(ee.consoleErrorPrefix + Pe));
              this.api.pushError(new Error(ee.consoleErrorPrefix + Pe), {
                type: Ne,
                stackFrames: Me
              })
            }
          } catch (Ye) {
            this.logError(Ye)
          }
        }))
      }
      destroy() {
        var ee;
        null === (ee = this.subscription) || void 0 === ee || ee.unsubscribe(), this.subscription = void 0
      }
    };
    vN.defaultDisabledLevels = [dN.DEBUG, dN.TRACE, dN.LOG], vN.consoleErrorPrefix = "console.error: ";
    const pN = [];
    var AN = class extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = NN
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ee) {
            const Pe = window.onerror;
            window.onerror = function() {
              for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
              try {
                const {
                  value: Pe,
                  type: Ne,
                  stackFrames: qe
                } = kN(Me), ye = Me[4];
                if (Pe) {
                  const Me = {
                    type: Ne,
                    stackFrames: qe
                  };
                  null != ye && (Me.originalError = ye), ee.pushError(new Error(Pe), Me)
                }
              } finally {
                null === Pe || void 0 === Pe || Pe.apply(window, Me)
              }
            }
          }(this.api),
          function(ee) {
            const Pe = Pe => {
              var Ne;
              let Me, qe, ye = Pe;
              if (ye.reason) ye = Pe.reason;
              else if (null === (Ne = Pe.detail) || void 0 === Ne ? void 0 : Ne.reason) {
                var Ye;
                ye = null === (Ye = Pe.detail) || void 0 === Ye ? void 0 : Ye.reason
              }
              let te = [];
              pe(ye) ? (Me = `Non-Error promise rejection captured with value: ${String(ye)}`, qe = "UnhandledRejection") : [Me, qe, te] = WN(ye), Me && ee.pushError(new Error(Me), {
                type: qe,
                stackFrames: te
              })
            };
            window.addEventListener("unhandledrejection", Pe), pN.push(Pe)
          }(this.api)
      }
    };
    const nN = "unknown";
    var UN = class extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = NN, this.waitingForActivation = !1, this.sendViewChangedEvent = ee => {
          var Pe;
          if (this.waitingForActivation || document.prerendering) return;
          const Ne = ee.view;
          if (Ne && Ne.name !== (null === (Pe = this.notifiedView) || void 0 === Pe ? void 0 : Pe.name)) {
            var Me, qe, ye;
            const ee = null !== (Me = null === (qe = this.notifiedView) || void 0 === qe ? void 0 : qe.name) && void 0 !== Me ? Me : nN;
            this.notifiedView = Ne, this.api.pushEvent(FP, {
              fromView: ee,
              toView: null !== (ye = Ne.name) && void 0 !== ye ? ye : nN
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
    class wN {
      t;
      o = 0;
      i = [];
      l(ee) {
        if (ee.hadRecentInput) return;
        const Pe = this.i[0],
          Ne = this.i.at(-1);
        this.o && Pe && Ne && ee.startTime - Ne.startTime < 1e3 && ee.startTime - Pe.startTime < 5e3 ? (this.o += ee.value, this.i.push(ee)) : (this.o = ee.value, this.i = [ee]), this.t?.(ee)
      }
    }
    const EN = () => {
        const ee = performance.getEntriesByType("navigation")[0];
        if (ee && ee.responseStart > 0 && ee.responseStart < performance.now()) return ee
      },
      TN = ee => {
        if ("loading" === document.readyState) return "loading";
        const Pe = EN();
        if (Pe) {
          if (ee < Pe.domInteractive) return "loading";
          if (0 === Pe.domContentLoadedEventStart || ee < Pe.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Pe.domComplete || ee < Pe.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      oN = ee => {
        const Pe = ee.nodeName;
        return 1 === ee.nodeType ? Pe.toLowerCase() : Pe.toUpperCase().replace(/^#/, "")
      },
      gN = ee => {
        let Pe = "";
        try {
          for (; 9 !== ee?.nodeType;) {
            const Ne = ee,
              Me = Ne.id ? "#" + Ne.id : [oN(Ne), ...Array.from(Ne.classList ?? []).sort()].join(".");
            if (Pe.length + Me.length > 99) return Pe || Me;
            if (Pe = Pe ? Me + ">" + Pe : Me, Ne.id) break;
            ee = Ne.parentNode
          }
        } catch {}
        return Pe
      },
      GN = new WeakMap;

    function rN(ee, Pe) {
      let Ne = GN.get(Pe);
      return Ne || (Ne = new WeakMap, GN.set(Pe, Ne)), Ne.get(ee) || Ne.set(ee, new Pe), Ne.get(ee)
    }
    let BN = -1;
    const CN = () => BN,
      fN = ee => {
        addEventListener("pageshow", (Pe => {
          Pe.persisted && (BN = Pe.timeStamp, ee(Pe))
        }), !0)
      },
      IN = (ee, Pe, Ne, Me) => {
        let qe, ye;
        return Ye => {
          Pe.value >= 0 && (Ye || Me) && (ye = Pe.value - (qe ?? 0), (ye || void 0 === qe) && (qe = Pe.value, Pe.delta = ye, Pe.rating = ((ee, Pe) => ee > Pe[1] ? "poor" : ee > Pe[0] ? "needs-improvement" : "good")(Pe.value, Ne), ee(Pe)))
        }
      },
      iN = ee => {
        requestAnimationFrame((() => requestAnimationFrame((() => ee()))))
      },
      ON = () => EN()?.activationStart ?? 0;
    let cN = -1;
    const aN = new Set,
      bN = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      eM = ee => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ee.type)
            for (const ee of aN) ee();
          isFinite(cN) || (cN = "visibilitychange" === ee.type ? ee.timeStamp : 0, removeEventListener("prerenderingchange", eM, !0))
        }
      },
      PM = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (cN = 1 / 0), cN < 0) {
          const ee = ON(),
            Pe = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Pe => "hidden" === Pe.name && Pe.startTime >= ee))?.startTime;
          cN = Pe ?? bN(), addEventListener("visibilitychange", eM, !0), addEventListener("prerenderingchange", eM, !0), fN((() => {
            setTimeout((() => {
              cN = bN()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return cN
          },
          onHidden(ee) {
            aN.add(ee)
          }
        }
      },
      NM = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ne = arguments.length > 2 ? arguments[2] : void 0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qe = arguments.length > 4 ? arguments[4] : void 0,
          ye = arguments.length > 5 ? arguments[5] : void 0,
          Ye = arguments.length > 6 ? arguments[6] : void 0;
        const te = EN(),
          le = te?.navigationId || 0;
        let se = "navigate";
        return Ne ? se = Ne : CN() >= 0 ? se = "back-forward-cache" : te && (document.prerendering || ON() > 0 ? se = "prerender" : document.wasDiscarded ? se = "restore" : te.type && (se = te.type.replace(/_/g, "-"))), {
          name: ee,
          value: Pe,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: se,
          navigationId: Me || le,
          navigationInteractionId: qe,
          navigationURL: ye || te?.name,
          navigationStartTime: Ye || 0
        }
      },
      MM = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Me = ee.filter((ee => PerformanceObserver.supportedEntryTypes.includes(ee)));
          if (Me.length > 0) {
            const ee = new PerformanceObserver((ee => {
              queueMicrotask((() => {
                const Ne = ee.getEntries();
                Me.length > 1 && Ne.sort(((ee, Pe) => ee.startTime + ee.duration - (Pe.startTime + Pe.duration))), Pe(Ne)
              }))
            }));
            for (const Pe of Me) ee.observe({
              type: Pe,
              buffered: !0,
              ...Ne
            });
            return ee
          }
        } catch {}
      },
      qM = ee => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ee && ee.reportSoftNavs,
      yM = (ee, Pe) => {
        if (ee.set(Pe.navigationId, Pe), ee.size > 2) {
          const Pe = ee.keys().next().value;
          void 0 !== Pe && ee.delete(Pe)
        }
      },
      YM = ee => {
        let Pe = !1;
        return () => {
          Pe || (ee(), Pe = !0)
        }
      };
    class tM {
      u
    }
    const lM = ee => {
        document.prerendering ? addEventListener("prerenderingchange", ee, !0) : ee()
      },
      sM = [1800, 3e3],
      QM = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = qM(Pe);
        lM((() => {
          const Me = rN(Pe, tM),
            qe = PM();
          let ye, Ye = NM("FCP");
          const te = MM(["paint"], (ee => {
            for (const Pe of ee) "first-contentful-paint" === Pe.name && (te.disconnect(), Pe.startTime < qe.firstHiddenTime && (Ye.value = Math.max(Pe.startTime - ON(), 0), Ye.entries.push(Pe), Ye.navigationId = Pe.navigationId || Ye.navigationId, ye(!0)))
          }));
          te && (ye = IN(ee, Ye, sM, Pe.reportAllChanges), fN((Ne => {
            Ye = NM("FCP", -1, "back-forward-cache", Ye.navigationId, Ye.navigationInteractionId, Ye.navigationURL, CN()), ye = IN(ee, Ye, sM, Pe.reportAllChanges), iN((() => {
              Ye.value = performance.now() - Ne.timeStamp, ye(!0)
            }))
          }))), Ne && MM(["soft-navigation"], (Ne => {
            Ne.forEach((Ne => {
              Me.u && Ne.navigationId && yM(Me.u, Ne);
              const qe = Math.max((Ne.presentationTime || Ne.paintTime || 0) - Ne.startTime, 0);
              Ye = NM("FCP", qe, "soft-navigation", Ne.navigationId, Ne.interactionId, Ne.name, Ne.startTime), ye = IN(ee, Ye, sM, Pe.reportAllChanges), ye(!0)
            }))
          }), Pe)
        }))
      },
      xM = [.1, .25],
      RM = ee => ee.find((ee => 1 === ee.node?.nodeType)) || ee[0];
    let LM = 0,
      mM = 1 / 0,
      hM = 0;
    const uM = ee => {
      for (const Pe of ee) Pe.interactionId && (mM = Math.min(mM, Pe.interactionId), hM = Math.max(hM, Pe.interactionId), LM = hM ? (hM - mM) / 7 + 1 : 0)
    };
    let HM;
    const XM = () => HM ? LM : performance.interactionCount ?? 0;
    class dM {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return XM() - this.h
      }
      D() {
        this.h = XM(), this.v.length = 0, this.p.clear()
      }
      S(ee) {
        const Pe = this.T(),
          Ne = Math.min(this.v.length - 1, Math.floor(Pe / 50));
        return !Pe || -1 !== Ne || "soft-navigation" !== ee && "back-forward-cache" !== ee ? this.v[Ne] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ee) {
        if (this.m?.(ee), !ee.interactionId) return;
        const Pe = this.v.at(-1);
        let Ne = this.p.get(ee.interactionId);
        if (Ne || this.v.length < 10 || ee.duration > Pe.k) {
          if (Ne ? ee.duration > Ne.k ? (Ne.entries = [ee], Ne.k = ee.duration) : ee.duration === Ne.k && ee.startTime === Ne.entries[0].startTime && Ne.entries.push(ee) : (Ne = {
              id: ee.interactionId,
              entries: [ee],
              k: ee.duration
            }, this.p.set(Ne.id, Ne), this.v.push(Ne)), this.v.sort(((ee, Pe) => Pe.k - ee.k)), this.v.length > 10) {
            const ee = this.v.splice(10);
            for (const Pe of ee) this.p.delete(Pe.id)
          }
          this.M?.(Ne)
        }
      }
    }
    const VM = ee => {
        const Pe = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Ne = globalThis.requestIdleCallback || setTimeout,
          Me = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ee();
        else {
          const qe = YM(ee);
          let ye = -1;
          const Ye = () => {
            Me(ye), qe()
          };
          addEventListener("visibilitychange", Ye, {
            once: !0,
            capture: !0
          }), ye = Ne((() => {
            removeEventListener("visibilitychange", Ye, {
              capture: !0
            }), qe()
          }), {
            timeout: Pe
          })
        }
      },
      FM = [200, 500],
      SM = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = rN(Pe = Object.assign({}, Pe), dM);
        let Me = [],
          qe = [],
          ye = 0;
        const Ye = new WeakMap,
          te = new WeakMap;
        let le = !1;
        const se = () => {
            le || (le = !0, VM(Qe))
          },
          Qe = () => {
            const ee = new Set(Ne.v.map((ee => Ye.get(ee.entries[0])))),
              Pe = qe.length - 10;
            qe = qe.filter(((Ne, Me) => Me >= Pe || ee.has(Ne)));
            const te = new Set;
            for (const Ne of qe) {
              const ee = xe(Ne.startTime, Ne.processingEnd);
              for (const Pe of ee) te.add(Pe)
            }
            const se = Me.length - 10;
            Me = Me.filter(((ee, Pe) => te.has(ee) || Pe >= se && ee.startTime > ye)), le = !1
          };
        Ne.m = ee => {
          const Ne = ee.startTime + ee.duration;
          let Me;
          ye = Math.max(ye, ee.processingEnd);
          for (let ye = qe.length - 1; ye >= 0; ye--) {
            const Ye = qe[ye];
            if (Math.abs(Ne - Ye.renderTime) <= 8) {
              Me = Ye, Me.startTime = Math.min(ee.startTime, Me.startTime), Me.processingStart = Math.min(ee.processingStart, Me.processingStart), Me.processingEnd = Math.max(ee.processingEnd, Me.processingEnd), Pe.includeProcessedEventEntries && Me.entries.push(ee);
              break
            }
          }
          Me || (Me = {
            startTime: ee.startTime,
            processingStart: ee.processingStart,
            processingEnd: ee.processingEnd,
            renderTime: Ne,
            entries: Pe.includeProcessedEventEntries ? [ee] : []
          }, qe.push(Me)), ee.interactionId && Ye.set(ee, Me), se()
        }, Ne.M = ee => {
          if (!te.get(ee)) {
            const Ne = ee.entries.find((ee => ee.target))?.target;
            if (Ne) {
              const Me = Pe.generateTarget?.(Ne) ?? gN(Ne);
              te.set(ee, Me)
            } else {
              const Pe = ee.entries.find((ee => ee.targetSelector))?.targetSelector;
              Pe && te.set(ee, Pe)
            }
          }
        };
        const xe = (ee, Pe) => {
          const Ne = [];
          for (const qe of Me)
            if (!(qe.startTime + qe.duration < ee)) {
              if (qe.startTime > Pe) break;
              Ne.push(qe)
            } return Ne
        };
        MM(["long-animation-frame"], (ee => {
            Me = Me.concat(ee), se()
          }), Pe),
          function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Ne = PM();
            lM((() => {
              "interactionCount" in performance || HM || (HM = MM(["event"], uM, {
                durationThreshold: 0
              }));
              let Me, qe = NM("INP");
              const ye = rN(Pe, dM),
                Ye = (Ne, Ye, te, le, se) => {
                  ye.D(), qe = NM("INP", -1, Ne, Ye, te, le, se), Me = IN(ee, qe, FM, Pe.reportAllChanges)
                },
                te = () => {
                  const ee = ye.S(qe.navigationType);
                  ee && ee.k !== qe.value && (qe.value = ee.k, qe.entries = ee.entries, Me())
                },
                le = ee => {
                  te(), Me(!0), Ye("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                },
                se = function(ee) {
                  let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  VM((() => {
                    for (const Pe of ee) "soft-navigation" !== Pe.entryType ? ye.l(Pe) : le(Pe);
                    te(), Pe && Me(!0)
                  }))
                },
                Qe = ["event", "first-input"];
              qM(Pe) && Qe.push("soft-navigation");
              const xe = MM(Qe, se, {
                ...Pe,
                durationThreshold: Pe.durationThreshold ?? 40
              });
              Me = IN(ee, qe, FM, Pe.reportAllChanges), xe && (Ne.onHidden((() => {
                se(xe.takeRecords(), !0)
              })), fN((() => {
                Ye("back-forward-cache", qe.navigationId, qe.navigationInteractionId, qe.navigationURL, CN())
              })))
            }))
          }((Pe => {
            ee((ee => {
              if (0 === ee.entries.length) {
                const Pe = ee.navigationStartTime || 0,
                  Ne = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ee.value,
                    loadState: TN(Pe)
                  };
                return Object.assign(ee, {
                  attribution: Ne
                })
              }
              const Pe = ee.entries[0],
                Me = Ye.get(Pe),
                qe = Math.max(Me.processingStart, Pe.startTime),
                ye = Math.max(Pe.startTime + Pe.duration, qe),
                le = Math.min(Me.processingEnd, ye),
                se = Me.entries.sort(((ee, Pe) => ee.processingStart - Pe.processingStart)),
                Qe = xe(Pe.startTime, le),
                Re = Ne.p.get(Pe.interactionId),
                Le = {
                  interactionTarget: te.get(Re),
                  interactionType: Pe.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Pe.startTime,
                  nextPaintTime: ye,
                  processedEventEntries: se,
                  longAnimationFrameEntries: Qe,
                  inputDelay: qe - Pe.startTime,
                  processingDuration: le - qe,
                  presentationDelay: ye - le,
                  loadState: TN(Pe.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ee => {
                const Pe = ee.interactionTime,
                  Ne = ee.nextPaintTime;
                if (!ee.longAnimationFrameEntries?.length || !Pe || !Ne) return;
                const Me = ee.inputDelay,
                  qe = ee.processingDuration;
                let ye, Ye, te = 0,
                  le = 0,
                  se = 0,
                  Qe = 0;
                for (const Le of ee.longAnimationFrameEntries) {
                  le = le + Le.startTime + Le.duration - Le.styleAndLayoutStart;
                  for (const ee of Le.scripts) {
                    const Ne = ee.startTime + ee.duration;
                    if (Ne < Pe) continue;
                    const se = Ne - Math.max(Pe, ee.startTime),
                      xe = ee.duration ? se / ee.duration * ee.forcedStyleAndLayoutDuration : 0;
                    te += se - xe, le += xe, se > Qe && (Ye = ee.startTime < Pe + Me ? "input-delay" : ee.startTime >= Pe + Me + qe ? "presentation-delay" : "processing-duration", ye = ee, Qe = se)
                  }
                }
                const xe = ee.longAnimationFrameEntries.at(-1),
                  Re = xe ? xe.startTime + xe.duration : 0;
                Re >= Pe + Me + qe && (se = Ne - Re), ye && Ye && (ee.longestScript = {
                  entry: ye,
                  subpart: Ye,
                  intersectingDuration: Qe
                }), ee.totalScriptDuration = te, ee.totalStyleAndLayoutDuration = le, ee.totalPaintDuration = se, ee.totalUnattributedDuration = Ne - Pe - te - le - se
              })(Le), Object.assign(ee, {
                attribution: Le
              })
            })(Pe))
          }), Pe)
      };
    class ZM {
      m;
      u;
      l(ee) {
        this.m?.(ee)
      }
    }
    const jM = [2500, 4e3];
    let KM = 50;
    const zM = [];
    MM(["resource"], (ee => {
      for (const Pe of ee) zM.push(Pe), zM.length > KM && zM.shift()
    }));
    const WM = [800, 1800],
      kM = ee => {
        document.prerendering ? lM((() => kM(ee))) : "complete" !== document.readyState ? addEventListener("load", (() => kM(ee)), !0) : setTimeout(ee)
      },
      DM = "load_state",
      JM = "time_to_first_byte";
    var vM = class {
        constructor(ee, Pe) {
          this.corePushMeasurement = ee, this.webVitalConfig = Pe
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ee;
          ! function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ne = rN(Pe = Object.assign({}, Pe), wN),
              Me = new WeakMap;
            Ne.t = ee => {
                if (ee?.sources?.length) {
                  const Ne = RM(ee.sources),
                    qe = Ne?.node;
                  if (qe) {
                    const ee = Pe.generateTarget?.(qe) ?? gN(qe);
                    Me.set(Ne, ee)
                  }
                }
              },
              function(ee) {
                let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Ne = PM();
                QM(YM((() => {
                  let Me, qe = NM("CLS", 0);
                  const ye = rN(Pe, wN),
                    Ye = (Ne, Ye, te, le, se) => {
                      qe = NM("CLS", 0, Ne, Ye, te, le, se), ye.o = 0, Me = IN(ee, qe, xM, Pe.reportAllChanges)
                    },
                    te = function() {
                      let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      ye.o > qe.value && (qe.value = ye.o, qe.entries = ye.i), Me(ee)
                    },
                    le = ee => {
                      te(!0), Ye("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                    },
                    se = ee => {
                      for (const Pe of ee) "soft-navigation" !== Pe.entryType ? ye.l(Pe) : le(Pe);
                      te()
                    },
                    Qe = ["layout-shift"];
                  qM(Pe) && Qe.push("soft-navigation");
                  const xe = MM(Qe, se);
                  xe && (Me = IN(ee, qe, xM, Pe.reportAllChanges), Ne.onHidden((() => {
                    se(xe.takeRecords()), Me(!0)
                  })), fN((() => {
                    Ye("back-forward-cache", qe.navigationId, qe.navigationInteractionId, qe.navigationURL, CN()), iN(Me)
                  })), setTimeout(Me))
                })))
              }((Pe => {
                ee((ee => {
                  let Pe = {};
                  if (ee.entries.length) {
                    const Ne = ee.entries.reduce(((ee, Pe) => ee.value > Pe.value ? ee : Pe));
                    if (Ne?.sources?.length) {
                      const ee = RM(Ne.sources);
                      ee && (Pe = {
                        largestShiftTarget: Me.get(ee),
                        largestShiftTime: Ne.startTime,
                        largestShiftValue: Ne.value,
                        largestShiftSource: ee,
                        largestShiftEntry: Ne,
                        loadState: TN(Ne.startTime)
                      })
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Pe
                  })
                })(Pe))
              }), Pe)
          }((ee => {
            const {
              loadState: Pe,
              largestShiftValue: Ne,
              largestShiftTime: Me,
              largestShiftTarget: qe
            } = ee.attribution, ye = this.buildInitialValues(ee);
            this.addIfPresent(ye, "largest_shift_value", Ne), this.addIfPresent(ye, "largest_shift_time", Me);
            const Ye = this.buildInitialContext(ee);
            this.addIfPresent(Ye, DM, Pe), this.addIfPresent(Ye, "largest_shift_target", qe), this.pushMeasurement(ye, Ye)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureFCP() {
          var ee;
          ! function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ne = rN(Pe = Object.assign({}, Pe), tM);
            qM(Pe) && (Ne.u = new Map), QM((Pe => {
              ee((ee => {
                let Pe = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ee.value,
                  loadState: TN(CN())
                };
                if ("soft-navigation" !== ee.navigationType) {
                  if (ee.entries.length) {
                    const Ne = EN(),
                      Me = ee.entries.at(-1);
                    if (Ne) {
                      const qe = Ne.responseStart,
                        ye = Ne.activationStart || 0,
                        Ye = Math.max(0, qe - ye);
                      Pe = {
                        timeToFirstByte: Ye,
                        firstByteToFCP: ee.value - Ye,
                        loadState: TN(ee.entries[0].startTime),
                        navigationEntry: Ne,
                        fcpEntry: Me
                      }
                    }
                  }
                } else {
                  const Me = Ne.u?.get(ee.navigationId);
                  Me && (Pe = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ee.value,
                    loadState: "complete",
                    navigationEntry: Me
                  })
                }
                return Object.assign(ee, {
                  attribution: Pe
                })
              })(Pe))
            }), Pe)
          }((ee => {
            const {
              firstByteToFCP: Pe,
              timeToFirstByte: Ne,
              loadState: Me
            } = ee.attribution, qe = this.buildInitialValues(ee);
            this.addIfPresent(qe, "first_byte_to_fcp", Pe), this.addIfPresent(qe, JM, Ne);
            const ye = this.buildInitialContext(ee);
            this.addIfPresent(ye, DM, Me), this.pushMeasurement(qe, ye)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureINP() {
          var ee;
          SM((ee => {
            var Pe;
            const {
              interactionTime: Ne,
              presentationDelay: Me,
              inputDelay: qe,
              processingDuration: ye,
              nextPaintTime: Ye,
              loadState: te,
              interactionTarget: le,
              interactionType: se,
              totalScriptDuration: Qe,
              totalStyleAndLayoutDuration: xe,
              totalPaintDuration: Re,
              totalUnattributedDuration: Le,
              longestScript: me
            } = ee.attribution, he = this.buildInitialValues(ee);
            this.addIfPresent(he, "interaction_time", Ne), this.addIfPresent(he, "presentation_delay", Me), this.addIfPresent(he, "input_delay", qe), this.addIfPresent(he, "processing_duration", ye), this.addIfPresent(he, "next_paint_time", Ye), this.addNumberIfDefined(he, "total_script_duration", Qe), this.addNumberIfDefined(he, "total_style_and_layout_duration", xe), this.addNumberIfDefined(he, "total_paint_duration", Re), this.addNumberIfDefined(he, "total_unattributed_duration", Le), this.addNumberIfDefined(he, "longest_script_intersecting_duration", null === me || void 0 === me ? void 0 : me.intersectingDuration);
            const ue = this.buildInitialContext(ee);
            this.addIfPresent(ue, DM, te), this.addIfPresent(ue, "interaction_target", le), this.addIfPresent(ue, "interaction_type", se), this.addIfPresent(ue, "longest_script_subpart", null === me || void 0 === me ? void 0 : me.subpart), this.addIfPresent(ue, "longest_script_invoker_type", null === me || void 0 === me ? void 0 : me.entry.invokerType), (null === (Pe = this.webVitalConfig) || void 0 === Pe ? void 0 : Pe.trackAttributionSources) && (this.addIfPresent(ue, "longest_script_invoker", null === me || void 0 === me ? void 0 : me.entry.invoker), this.addIfPresent(ue, "longest_script_source_url", null === me || void 0 === me ? void 0 : me.entry.sourceURL), this.addIfPresent(ue, "longest_script_source_function_name", null === me || void 0 === me ? void 0 : me.entry.sourceFunctionName), this.addIfPresent(ue, "longest_script_source_char_position", void 0 !== (null === me || void 0 === me ? void 0 : me.entry.sourceCharPosition) ? String(me.entry.sourceCharPosition) : void 0)), this.pushMeasurement(he, ue)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureLCP() {
          var ee;
          ! function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Pe = Object.assign({}, Pe)).resourceBufferSize && (KM = Pe.resourceBufferSize);
            const Ne = rN(Pe, ZM),
              Me = new WeakMap;
            qM(Pe) && (Ne.u = new Map), Ne.m = ee => {
                const Ne = ee.element;
                if (Ne) {
                  const qe = Pe.generateTarget?.(Ne) ?? gN(Ne);
                  Me.set(ee, qe)
                } else ee.id && Me.set(ee, `#${ee.id}`)
              },
              function(ee) {
                let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Ne = !1;
                const Me = qM(Pe);
                lM((() => {
                  let qe, ye = PM(),
                    Ye = NM("LCP");
                  const te = rN(Pe, ZM),
                    le = (Me, te, le, se, Qe) => {
                      Ye = NM("LCP", -1, Me, te, le, se, Qe), qe = IN(ee, Ye, jM, Pe.reportAllChanges), Ne = !1, "soft-navigation" === Me && (ye = PM(!0))
                    },
                    se = ee => {
                      te.u && ee.navigationId && yM(te.u, ee), Ne || qe(!0), le("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime);
                      const Pe = ee.getLargestInteractionContentfulPaint?.();
                      Pe && Qe([Pe])
                    },
                    Qe = ee => {
                      Pe.reportAllChanges || Me || (ee = ee.slice(-1));
                      for (const Pe of ee) {
                        if (!Pe) continue;
                        if ("soft-navigation" === Pe.entryType) {
                          se(Pe);
                          continue
                        }
                        let ee = 0,
                          Ne = [],
                          Me = Pe.startTime;
                        if ("largest-contentful-paint" === Pe.entryType) ee = Math.max(Pe.startTime - ON(), 0), te.l(Pe), Ne = [Pe];
                        else if ("interaction-contentful-paint" === Pe.entryType) {
                          const qe = Pe;
                          if (!Ye.navigationId) continue;
                          if ("interactionId" in qe && qe.interactionId != Ye.navigationInteractionId) continue;
                          Me = qe.largestContentfulPaint?.renderTime || 0, ee = Math.max(Me - Pe.startTime, 0), qe.largestContentfulPaint && (te.l(qe.largestContentfulPaint), Ne = [qe.largestContentfulPaint])
                        }
                        Me < ye.firstHiddenTime && (Ye.value = ee, Ye.entries = Ne, qe())
                      }
                    },
                    xe = ["largest-contentful-paint"];
                  Me && xe.push("interaction-contentful-paint", "soft-navigation");
                  const Re = MM(xe, Qe);
                  if (Re) {
                    qe = IN(ee, Ye, jM, Pe.reportAllChanges);
                    const ye = ["keydown", "click", "visibilitychange"],
                      te = ee => {
                        if (ee.isTrusted && !Ne) {
                          const ee = Ye.id;
                          VM((() => {
                            if (!Ne) {
                              if (!Me) {
                                Re.disconnect();
                                for (const ee of ye) removeEventListener(ee, te, {
                                  capture: !0
                                })
                              }
                              ee === Ye.id && (Ne = !0, qe(!0))
                            }
                          }))
                        }
                      };
                    for (const ee of ye) addEventListener(ee, te, {
                      capture: !0
                    });
                    fN((Me => {
                      le("back-forward-cache", Ye.navigationId, Ye.navigationInteractionId, Ye.navigationURL, CN()), qe = IN(ee, Ye, jM, Pe.reportAllChanges), iN((() => {
                        Ye.value = performance.now() - Me.timeStamp, Ne = !0, qe(!0)
                      }))
                    }))
                  }
                }))
              }((Pe => {
                ee((ee => {
                  let Pe = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ee.value
                  };
                  if (ee.entries.length) {
                    const qe = ee.entries.at(-1),
                      ye = ee => ee.name === qe.url && (ee.requestStart || ee.startTime) <= qe.startTime,
                      Ye = qe.url && (zM.findLast(ye) || performance.getEntriesByType("resource").findLast(ye));
                    let te;
                    Pe.target = Me.get(qe), Pe.lcpEntry = qe, qe.url && (Pe.url = qe.url), Ye && (Pe.lcpResourceEntry = Ye);
                    let le = 0,
                      se = 0;
                    if ("soft-navigation" !== ee.navigationType ? (te = EN(), le = te?.activationStart ?? 0, se = te?.responseStart ?? 0) : (le = ee.navigationStartTime || 0, te = Ne.u?.get(ee.navigationId)), te) {
                      const Ne = Math.max(0, se - le),
                        Me = Math.max(Ne, Ye ? (Ye.requestStart || Ye.startTime) - le : 0),
                        qe = Math.min(ee.value, Math.max(Me, Ye ? Ye.responseEnd - le : 0));
                      Pe = {
                        ...Pe,
                        timeToFirstByte: Ne,
                        resourceLoadDelay: Me - Ne,
                        resourceLoadDuration: qe - Me,
                        elementRenderDelay: ee.value - qe,
                        navigationEntry: te
                      }
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Pe
                  })
                })(Pe))
              }), Pe)
          }((ee => {
            var Pe;
            const {
              elementRenderDelay: Ne,
              resourceLoadDelay: Me,
              resourceLoadDuration: qe,
              timeToFirstByte: ye,
              target: Ye,
              url: te,
              lcpResourceEntry: le
            } = ee.attribution, se = this.buildInitialValues(ee);
            this.addIfPresent(se, "element_render_delay", Ne), this.addIfPresent(se, "resource_load_delay", Me), this.addIfPresent(se, "resource_load_duration", qe), this.addIfPresent(se, JM, ye);
            const Qe = this.buildInitialContext(ee);
            this.addIfPresent(Qe, "element", Ye), (null === (Pe = this.webVitalConfig) || void 0 === Pe ? void 0 : Pe.trackAttributionSources) && (this.addIfPresent(Qe, "resource_url", te), this.addIfPresent(Qe, "resource_delivery_type", null === le || void 0 === le ? void 0 : le.deliveryType), this.addIfPresent(Qe, "resource_initiator_type", null === le || void 0 === le ? void 0 : le.initiatorType)), this.pushMeasurement(se, Qe)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureTTFB() {
          var ee;
          ! function(ee) {
            ! function(ee) {
              let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Ne = qM(Pe);
              let Me = NM("TTFB"),
                qe = IN(ee, Me, WM, Pe.reportAllChanges);
              kM((() => {
                const ye = EN();
                if (ye) {
                  const Ye = ye.responseStart;
                  Me.value = Math.max(Ye - ON(), 0), Me.entries = [ye], qe(!0), fN((() => {
                    Me = NM("TTFB", 0, "back-forward-cache", Me.navigationId, Me.navigationInteractionId, Me.navigationURL, CN()), qe = IN(ee, Me, WM, Pe.reportAllChanges), qe(!0)
                  })), Ne && MM(["soft-navigation"], (Ne => {
                    Ne.forEach((Ne => {
                      Ne.navigationId && (Me = NM("TTFB", 0, "soft-navigation", Ne.navigationId, Ne.interactionId, Ne.name, Ne.startTime), Me.entries = [Ne], qe = IN(ee, Me, WM, Pe.reportAllChanges), qe(!0))
                    }))
                  }), Pe)
                }
              }))
            }((Pe => {
              ee((ee => {
                const Pe = ee.entries[0];
                let Ne = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Pe
                };
                if (ee.entries.length && Pe instanceof PerformanceNavigationTiming) {
                  const Me = Pe.activationStart || 0,
                    qe = Math.max((Pe.workerStart || Pe.fetchStart || 0) - Me, 0),
                    ye = Math.max(Pe.domainLookupStart - Me, 0),
                    Ye = Math.max(Pe.connectStart - Me, 0),
                    te = Math.max(Pe.connectEnd - Me, 0);
                  Ne = {
                    waitingDuration: qe,
                    cacheDuration: ye - qe,
                    dnsDuration: Ye - ye,
                    connectionDuration: te - Ye,
                    requestDuration: ee.value - te,
                    navigationEntry: Pe
                  }
                }
                return Object.assign(ee, {
                  attribution: Ne
                })
              })(Pe))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ee => {
            const {
              dnsDuration: Pe,
              connectionDuration: Ne,
              requestDuration: Me,
              waitingDuration: qe,
              cacheDuration: ye
            } = ee.attribution, Ye = this.buildInitialValues(ee);
            this.addIfPresent(Ye, "dns_duration", Pe), this.addIfPresent(Ye, "connection_duration", Ne), this.addIfPresent(Ye, "request_duration", Me), this.addIfPresent(Ye, "waiting_duration", qe), this.addIfPresent(Ye, "cache_duration", ye);
            const te = this.buildInitialContext(ee);
            this.pushMeasurement(Ye, te)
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
          var Pe;
          const Ne = null !== (Pe = eP("com.grafana.faro.lastNavigationId", ce)) && void 0 !== Pe ? Pe : nN;
          return {
            id: ee.id,
            rating: ee.rating,
            navigation_type: ee.navigationType,
            navigation_entry_id: Ne
          }
        }
        pushMeasurement(ee, Pe) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ee
          }, {
            context: Pe
          })
        }
        addIfPresent(ee, Pe, Ne) {
          Ne && (ee[Pe] = Ne)
        }
        addNumberIfDefined(ee, Pe, Ne) {
          void 0 !== Ne && (ee[Pe] = Ne)
        }
      },
      pM = class extends PN {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = NN
        }
        initialize() {
          this.logDebug("Initializing"), new vM(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const AM = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function nM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Pe of ee)
        if ("traceparent" === Pe.name) {
          if (!AM.test(Pe.description)) continue;
          const [, ee, Ne] = Pe.description.split("-");
          if (null != ee && null != Ne) return {
            traceId: ee,
            spanId: Ne
          };
          break
        }
    }

    function UM(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Ne,
        monoNow: Me
      } = Pe;
      return Math.min(Ne, Ne - (Me - ee))
    }

    function wM(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Ne, Me] of Object.entries(Pe)) {
        const Pe = ee[Ne];
        return null != Pe && (De(Me) ? Me.includes(Pe) : Pe === Me)
      }
      return !0
    }

    function EM(ee) {
      const {
        connectEnd: Pe,
        connectStart: Ne,
        decodedBodySize: Me,
        domainLookupEnd: qe,
        domainLookupStart: ye,
        duration: Ye,
        encodedBodySize: te,
        fetchStart: le,
        initiatorType: se,
        name: Qe,
        nextHopProtocol: xe,
        redirectEnd: Re,
        redirectStart: Le,
        renderBlockingStatus: me,
        requestStart: he,
        responseEnd: ue,
        responseStart: He,
        responseStatus: Xe,
        secureConnectionStart: de,
        transferSize: Ve,
        workerStart: Fe
      } = ee;
      return {
        name: Qe,
        httpHost: oM(Qe),
        duration: gM(Ye),
        tcpHandshakeTime: gM(Pe - Ne),
        dnsLookupTime: gM(qe - ye),
        tlsNegotiationTime: gM(Pe - de),
        responseStatus: gM(Xe),
        redirectTime: gM(Re - Le),
        requestTime: gM(He - he),
        responseTime: gM(ue - He),
        fetchTime: gM(ue - le),
        serviceWorkerTime: gM(Fe > 0 ? le - Fe : 0),
        decodedBodySize: gM(Me),
        encodedBodySize: gM(te),
        cacheHitStatus: function() {
          let ee = "fullLoad";
          0 === Ve ? Me > 0 && (ee = "cache") : null != Xe ? 304 === Xe && (ee = "conditionalFetch") : te > 0 && Ve < te && (ee = "conditionalFetch");
          return ee
        }(),
        renderBlockingStatus: gM(me),
        protocol: xe,
        initiatorType: se,
        visibilityState: document.visibilityState,
        ttfb: gM(He - he),
        transferSize: gM(Ve)
      }
    }

    function TM(ee) {
      const {
        activationStart: Pe,
        domComplete: Ne,
        domContentLoadedEventEnd: Me,
        domContentLoadedEventStart: qe,
        domInteractive: ye,
        fetchStart: Ye,
        loadEventEnd: te,
        loadEventStart: le,
        responseStart: se,
        type: Qe
      } = ee, xe = function() {
        var ee;
        return null != (null === (ee = performance.timing) || void 0 === ee ? void 0 : ee.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return QP(QP({}, EM(ee)), {}, {
        pageLoadTime: gM(Ne - Ye),
        documentParsingTime: gM(xe ? ye - xe : null),
        domProcessingTime: gM(Ne - ye),
        domContentLoadHandlerTime: gM(Me - qe),
        onLoadTime: gM(te - le),
        ttfb: gM(Math.max(se - (null !== Pe && void 0 !== Pe ? Pe : 0), 0)),
        type: Qe
      })
    }

    function oM(ee) {
      try {
        return new URL(ee).host || nN
      } catch (Pe) {
        return nN
      }
    }

    function gM(ee) {
      return null == ee ? nN : "number" === typeof ee ? Math.round(ee > 0 ? ee : 0).toString() : ee.toString()
    }
    const GM = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function rM(ee, Pe, Ne, Me, qe, ye, Ye) {
      try {
        var te = ee[ye](Ye),
          le = te.value
      } catch (ee) {
        return void Ne(ee)
      }
      te.done ? Pe(le) : Promise.resolve(le).then(Me, qe)
    }

    function BM(ee) {
      return function() {
        var Pe = this,
          Ne = arguments;
        return new Promise((function(Me, qe) {
          var ye = ee.apply(Pe, Ne);

          function Ye(ee) {
            rM(ye, Me, qe, Ye, te, "next", ee)
          }

          function te(ee) {
            rM(ye, Me, qe, Ye, te, "throw", ee)
          }
          Ye(void 0)
        }))
      }
    }
    const CM = new XN;
    var fM = class extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = NN
      }
      initialize() {
        var ee = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Pe = !1;
        const Ne = () => {
          ! function(ee) {
            if ("complete" === document.readyState) ee();
            else {
              const Pe = () => {
                "complete" === document.readyState && (ee(), document.removeEventListener("readystatechange", Pe))
              };
              document.addEventListener("readystatechange", Pe)
            }
          }(BM((function*() {
            if (Pe) return;
            const Ne = ee.api.pushEvent,
              {
                faroNavigationId: Me
              } = yield function(ee) {
                let Pe;
                const Ne = new Promise((ee => {
                  Pe = ee
                }));
                return new PerformanceObserver((Ne => {
                  var Me;
                  const [qe] = Ne.getEntries();
                  if (null == qe || ie(qe.name)) return;
                  const ye = qe.toJSON();
                  let Ye = nM(null === ye || void 0 === ye ? void 0 : ye.serverTiming);
                  const te = null !== (Me = eP("com.grafana.faro.lastNavigationId", ce)) && void 0 !== Me ? Me : nN,
                    le = QP(QP({}, TM(ye)), {}, {
                      faroNavigationId: HP(),
                      faroPreviousNavigationId: te
                    });
                  PP("com.grafana.faro.lastNavigationId", le.faroNavigationId, ce), ee("faro.performance.navigation", le, void 0, {
                    spanContext: Ye,
                    timestampOverwriteMs: UM(ye.startTime)
                  }), Pe(le)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Ne
              }(Ne);
            Pe || null == Me || function(ee, Pe, Ne, Me) {
              const qe = Me.trackResources;
              new PerformanceObserver((Me => {
                const ye = Me.getEntries(),
                  Ye = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const te of ye) {
                  if (ie(te.name)) continue;
                  null === Ne || void 0 === Ne || Ne.notify({
                    type: "resource"
                  });
                  const Me = te.toJSON();
                  let ye = nM(null === Me || void 0 === Me ? void 0 : Me.serverTiming);
                  (null == qe && wM(Me, GM) || qe) && Pe("faro.performance.resource", QP(QP({}, EM(Me)), {}, {
                    faroNavigationId: ee,
                    faroResourceId: HP()
                  }), void 0, {
                    spanContext: ye,
                    timestampOverwriteMs: UM(Me.startTime, Ye)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Me, Ne, CM, ee.config)
          })))
        };
        this.cancelInitialization = () => {
          Pe = !0, document.removeEventListener("prerenderingchange", Ne)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Ne, {
          once: !0
        }) : Ne()
      }
      destroy() {
        var ee;
        null === (ee = this.cancelInitialization) || void 0 === ee || ee.call(this), this.cancelInitialization = void 0
      }
    };
    const IM = "data-faro-user-action-name",
      iM = IM.replace(/-name$/, "-timeout"),
      OM = 1e3;

    function cM(ee) {
      return `data-${(ee.startsWith("data-")?ee.slice(5):ee).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function aM(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rP;
      if (void 0 === ee) return Pe;
      let Me = NaN;
      try {
        Me = "string" === typeof ee && "" === ee.trim() ? NaN : Number(ee)
      } catch (qe) {}
      return !Number.isFinite(Me) || Me <= 0 ? (Ne(`initialActivityTimeout must be a finite number greater than zero; using ${Pe} ms`), Pe) : Me > 1e3 ? (Ne(`initialActivityTimeout cannot exceed ${OM} ms; clamping to the maximum`), OM) : Me
    }

    function bM(ee, Pe, Ne) {
      return void 0 !== ee && window.clearTimeout(ee), window.setTimeout((() => {
        Pe()
      }), Ne)
    }

    function eq(ee) {
      return ee.type === HN
    }
    let Pq, Nq;

    function Mq() {
      return Pq || (Pq = new XN), Nq || (Nq = new MutationObserver(((ee, Pe) => {
        Pq.notify({
          type: "dom-mutation"
        })
      })), Nq.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Pq
    }
    const qq = "fetch",
      yq = "xhr";
    let Yq, tq, lq, sq, Qq = !1;

    function xq() {
      if (Yq) return Yq;

      function ee(ee) {
        Yq.notify({
          type: uN,
          request: ee
        })
      }

      function Pe(ee) {
        Yq.notify({
          type: HN,
          request: ee
        })
      }
      return Yq = new XN, Qq || (! function(ee) {
        let {
          onRequestEnd: Pe,
          onRequestStart: Ne
        } = ee;
        lq || (lq = window.fetch);
        window.fetch = function() {
          var ee, Me;
          const qe = null !== (ee = Oe(arguments[0])) && void 0 !== ee ? ee : "",
            ye = ie(qe),
            Ye = (null !== (Me = arguments[1]) && void 0 !== Me ? Me : {}).method,
            te = HP();
          return ye || Ne({
            url: qe,
            method: Ye,
            requestId: te,
            apiType: qq
          }), lq.apply(this, arguments).then((ee => (ye || Pe({
            url: qe,
            method: Ye,
            requestId: te,
            apiType: qq
          }), ee))).catch((ee => {
            throw ye || Pe({
              url: qe,
              method: Ye,
              requestId: te,
              apiType: qq
            }), ee
          }))
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Pe
      }), function(ee) {
        let {
          onRequestStart: Pe,
          onRequestEnd: Ne
        } = ee;
        tq || (tq = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ee = arguments[1],
            Me = ie(ee),
            qe = arguments[0],
            ye = HP();
          this.addEventListener("loadstart", (function() {
            Me || Pe({
              url: ee,
              method: qe,
              requestId: ye,
              apiType: yq
            })
          })), this.addEventListener("load", (function() {
            Me || Ne({
              url: ee,
              method: qe,
              requestId: ye,
              apiType: yq
            })
          })), this.addEventListener("error", (function() {
            Me || Ne({
              url: ee,
              method: qe,
              requestId: ye,
              apiType: yq
            })
          })), this.addEventListener("abort", (function() {
            Me || Ne({
              url: ee,
              method: qe,
              requestId: ye,
              apiType: yq
            })
          })), tq.apply(this, arguments)
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Pe
      }), Qq = !0), Yq
    }
    let Rq, Lq = !1;
    let mq = function(ee) {
      return ee[ee.Started = 0] = "Started", ee[ee.Halted = 1] = "Halted", ee[ee.Cancelled = 2] = "Cancelled", ee[ee.Ended = 3] = "Ended", ee
    }({});
    var hq = class {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ee, this.logDebug = Pe, this.initialActivityTimeout = Ne, this.http = xq(), this.dom = Mq(), this.perf = (sq || (sq = new XN), Lq || (Rq = CM.subscribe((ee => {
          "resource" === ee.type && sq.notify({
            type: "resource-entry"
          })
        })), Lq = !0), sq), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new XN).merge(this.http, this.dom, this.perf).takeWhile((() => [mq.Started, mq.Halted].includes(this.userAction.getState()))).filter((ee => !!(this.userAction.getState() !== mq.Halted || eq(ee) && this.runningRequests.has(ee.request.requestId)))).subscribe((ee => {
          (function(ee) {
            return ee.type === uN
          })(ee) && this.runningRequests.set(ee.request.requestId, ee.request), eq(ee) && this.runningRequests.delete(ee.request.requestId), eq(ee) ? this.userAction.getState() === mq.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ee => [mq.Ended, mq.Cancelled].includes(ee))).first().subscribe((() => this.cleanup())), this.startupTid = bM(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === mq.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === mq.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = bM(this.haltTid, (() => {
          this.userAction.getState() === mq.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ee, Pe;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ee = this.allMonitorsSub) || void 0 === ee || ee.unsubscribe(), null === (Pe = this.stateSub) || void 0 === Pe || Pe.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ee) {
        void 0 !== ee && window.clearTimeout(ee)
      }
    };

    function uq(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rP;
      var Ne;
      const {
        api: Me,
        config: qe,
        internalLogger: ye
      } = ee, Ye = aM(null === (Ne = qe.userActionsInstrumentation) || void 0 === Ne ? void 0 : Ne.initialActivityTimeout, 100, Pe);
      return {
        processUserEvent: function(ee) {
          var Pe, Ne;
          const ye = null !== (Pe = null === (Ne = qe.userActionsInstrumentation) || void 0 === Ne ? void 0 : Ne.dataAttributeName) && void 0 !== Pe ? Pe : IM,
            Ye = ee.target;
          if (!(Ye instanceof Element)) return;
          const te = function(ee, Pe) {
              let Ne = ee;
              for (; Ne;) {
                if (Ne.hasAttribute(Pe)) return Ne;
                Ne = Ne.parentElement
              }
              return null
            }(Ye, cM(ye)),
            le = function(ee, Pe) {
              if (!ee) return;
              const Ne = function(ee) {
                  return cM(ee).slice(5).replace(/-(.)/g, ((ee, Pe) => Pe.toUpperCase()))
                }(Pe),
                Me = ee.dataset;
              for (const qe in Me)
                if (qe === Ne) return Me[qe]
            }(te, ye);
          if (!te || !le) return;
          const se = function(ee, Pe) {
            const Ne = ee.getAttribute(function(ee) {
              const Pe = cM(ee);
              return Pe.endsWith("-name") ? `${Pe.slice(0,-5)}-timeout` : `${Pe}-timeout`
            }(Pe));
            return null === Ne ? void 0 : Number(Ne)
          }(te, ye);
          Me.startUserAction(le, {}, {
            triggerName: ee.type,
            initialActivityTimeout: se
          })
        },
        processUserActionStarted: function(ee, Ne) {
          const Me = ee,
            qe = aM(Ne, Ye, Pe);
          new hq(Me, ye.debug, qe).attach()
        }
      }
    }
    const Hq = "user_action_start",
      Xq = {
        Normal: "normal",
        Critical: "critical"
      };
    var dq = class {
        constructor() {
          this.buffer = []
        }
        addItem(ee) {
          this.buffer.push(ee)
        }
        flushBuffer(ee) {
          if (ke(ee))
            for (const Pe of this.buffer) ee(Pe);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Vq = class extends XN {
        constructor(ee) {
          let {
            name: Pe,
            parentId: Ne,
            trigger: Me,
            transports: qe,
            attributes: ye,
            trackUserActionsExcludeItem: Ye,
            importance: te = Xq.Normal,
            pushEvent: le
          } = ee;
          super(), this.name = Pe, this.attributes = ye, this.id = HP(), this.trigger = Me, this.parentId = null !== Ne && void 0 !== Ne ? Ne : this.id, this.trackUserActionsExcludeItem = Ye, this.importance = te, this._pushEvent = le, this._itemBuffer = new dq, this._transports = qe, this._state = 0, this._start()
        }
        addItem(ee) {
          return 0 === this._state && (this._itemBuffer.addItem(ee), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = RP(), this._startTimeMono = LP())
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
          const ee = RP(),
            Pe = LP() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ee => {
            if (function(ee, Pe) {
                return (null === Pe || void 0 === Pe ? void 0 : Pe(ee)) || "measurement" === ee.type && "web-vitals" === ee.payload.type
              }(ee, this.trackUserActionsExcludeItem)) return void this._transports.execute(ee);
            const Pe = aP(aP({}, ee), {}, {
              payload: aP(aP({}, ee.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Pe)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", aP({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ee.toString(),
            userActionDuration: Pe.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, UP(this.attributes)), void 0, {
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
    const Fq = new XN;

    function Sq(ee, Pe) {
      return !!ee && (0 === (null === ee || void 0 === ee ? void 0 : ee.getState()) && (ee.addItem(Pe), !0))
    }
    var Zq = class extends PN {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = NN
        }
        initialize() {
          const {
            processUserEvent: ee,
            processUserActionStarted: Pe
          } = uq(he, (ee => this.logWarn(ee)));
          this._processUserEvent = ee, this._processKeydown = Pe => {
            [" ", "Enter"].includes(Pe.key) && ee(Pe)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Fq.subscribe((ee => {
            let {
              type: Ne,
              userAction: Me,
              initialActivityTimeout: qe
            } = ee;
            "user_action_start" === Ne && Pe(Me, qe)
          }))
        }
        destroy() {
          var ee;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ee = this._userActionSub) || void 0 === ee || ee.unsubscribe()
        }
      },
      jq = class extends PN {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = NN, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ee) {
          const Pe = {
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
          this.api.pushEvent("securitypolicyviolation", UP(Pe))
        }
      };
    var Kq = class extends XN {
      constructor(ee, Pe) {
        var Ne, Me, qe, ye;
        super(), this._tracking = !1, this.eventsObservable = ee, this._options = {
          inactivityMs: null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.inactivityMs) && void 0 !== Ne ? Ne : 100,
          drainTimeoutMs: null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.drainTimeoutMs) && void 0 !== Me ? Me : 1e4,
          isOperationStart: null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.isOperationStart) && void 0 !== qe ? qe : () => {},
          isOperationEnd: null !== (ye = null === Pe || void 0 === Pe ? void 0 : Pe.isOperationEnd) && void 0 !== ye ? ye : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ee => {
          var Pe;
          this._lastEventTime = LP(), null === (Pe = this._currentEvents) || void 0 === Pe || Pe.push(ee);
          const Ne = this._options.isOperationStart(ee);
          var Me;
          Ne && (null === (Me = this._activeOperations) || void 0 === Me || Me.set(Ne, !0));
          const qe = this._options.isOperationEnd(ee);
          var ye;
          qe && (null === (ye = this._activeOperations) || void 0 === ye || ye.delete(qe));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = LP(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ee;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ee = this.hasActiveOperations() ? LP() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ee
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = zq(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = zq(this._drainTid, (() => {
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

    function zq(ee, Pe, Ne) {
      return ee && clearTimeout(ee), ee = setTimeout((() => {
        Pe()
      }), Ne)
    }
    let Wq;
    const kq = new Set,
      Dq = new Map;
    let Jq, vq, pq, Aq, nq, Uq, wq, Eq, Tq = !1;
    var oq = class extends PN {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = NN
      }
      initialize() {
        const ee = xq(),
          Pe = Mq(),
          Ne = function() {
            function ee(ee, Pe) {
              const Ne = null !== Pe && void 0 !== Pe ? Pe : location.href;
              Ne !== vq && (Jq.notify({
                type: "url-change",
                from: vq,
                to: Ne,
                trigger: ee
              }), vq = Ne)
            }
            if (Jq || (Jq = new XN, vq = location.href), !Tq)
              if ("navigation" in window && "NavigateEvent" in window) {
                wq = Pe => {
                  try {
                    const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.destination;
                    (null === Ne || void 0 === Ne ? void 0 : Ne.sameDocument) && "string" === typeof Ne.url && ee("navigate", Ne.url)
                  } catch (Ne) {}
                }, window.navigation.addEventListener("navigate", wq);
                const Pe = window.NavigateEvent;
                Pe && Pe.prototype && "function" === typeof Pe.prototype.intercept && (Eq || (Eq = Pe.prototype.intercept), Pe.prototype.intercept = function(Pe) {
                  try {
                    const Pe = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Ne = null === this || void 0 === this ? void 0 : this.destination;
                    Pe && Ne && !1 === Ne.sameDocument && "string" === typeof Ne.url && ee("navigate-intercept", Ne.url)
                  } catch (Ne) {}
                  return Eq.call(this, Pe)
                }), Tq = !0
              } else pq || (pq = window.history.pushState), window.history.pushState = function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                const qe = pq.apply(window.history, Ne);
                return ee("pushState"), qe
              }, Aq || (Aq = window.history.replaceState), window.history.replaceState = function() {
                for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
                const qe = Aq.apply(window.history, Ne);
                return ee("replaceState"), qe
              }, nq = () => ee("popstate"), Uq = () => ee("hashchange"), window.addEventListener("popstate", nq), window.addEventListener("hashchange", Uq), Tq = !0;
            return Jq
          }(),
          Me = (qe = ["pointerdown", "keydown"], Wq || (Wq = new XN), qe.forEach((ee => {
            if (!kq.has(ee)) {
              const Pe = () => {
                Wq.notify({
                  type: "interaction",
                  name: ee
                })
              };
              window.addEventListener(ee, Pe), kq.add(ee), Dq.set(ee, Pe)
            }
          })), Wq);
        var qe;
        const ye = new Kq((new XN).merge(ee, Pe, Ne), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ee => function(ee) {
            return ee.type === uN
          }(ee) ? ee.request.requestId : void 0,
          isOperationEnd: ee => function(ee) {
            return ee.type === HN
          }(ee) ? ee.request.requestId : void 0
        });
        ye.filter((ee => "tracking-ended" === ee.message)).subscribe((ee => {
          var Pe, Ne;
          if ((null === (Pe = ee.events) || void 0 === Pe ? void 0 : Pe.some((ee => "url-change" === ee.type))) && (null === (Ne = ee.events) || void 0 === Ne ? void 0 : Ne.some((ee => "dom-mutation" === ee.type)))) {
            var Me;
            const Pe = null === (Me = ee.events) || void 0 === Me ? void 0 : Me.find((ee => "url-change" === ee.type));
            he.api.pushEvent("faro.navigation", {
              fromUrl: null === Pe || void 0 === Pe ? void 0 : Pe.from,
              toUrl: null === Pe || void 0 === Pe ? void 0 : Pe.to,
              sameDocument: String(!0),
              duration: ee.duration
            })
          }
        })), Me.subscribe((() => {
          ye.startTracking()
        }))
      }
    };

    function gq() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Pe = [new Zq, new AN, new pM, new MN, new UN, new oq];
      return !1 !== ee.enablePerformanceInstrumentation && Pe.unshift(new fM), !1 !== ee.enableContentSecurityPolicyInstrumentation && Pe.push(new jq), !1 !== ee.captureConsole && Pe.push(new vN), Pe
    }
    var Gq = Ne(10331);
    let rq, Bq;

    function Cq() {
      const ee = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return rq === ee && Bq || (Bq = new Gq.UAParser(ee).getResult(), rq = ee), Bq
    }
    const fq = () => {
        const {
          browser: ee,
          os: Pe,
          ua: Ne
        } = Cq(), {
          name: Me,
          version: qe
        } = ee, {
          name: ye,
          version: Ye
        } = Pe, te = navigator.language, le = Ne.includes("Mobi"), se = function() {
          if (!Me || !qe) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Me && void 0 !== Me ? Me : nN,
            version: null !== qe && void 0 !== qe ? qe : nN,
            os: `${null!==ye&&void 0!==ye?ye:nN} ${null!==Ye&&void 0!==Ye?Ye:nN}`,
            userAgent: null !== Ne && void 0 !== Ne ? Ne : nN,
            language: null !== te && void 0 !== te ? te : nN,
            mobile: le,
            brands: null !== se && void 0 !== se ? se : nN,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Iq = () => {
        const {
          name: ee,
          version: Pe
        } = Cq().os;
        if (!ee && !Pe) return {};
        const Ne = {};
        return ee && (Ne.name = ee), Pe && (Ne.version = Pe), {
          os: Ne
        }
      };

    function iq(ee) {
      var Pe, Ne, Me;
      return {
        id: null !== (Pe = null === (Ne = he.config) || void 0 === Ne || null === (Ne = Ne.sessionTracking) || void 0 === Ne || null === (Me = Ne.generateSessionId) || void 0 === Me ? void 0 : Me.call(Ne)) && void 0 !== Pe ? Pe : HP(),
        attributes: ee
      }
    }
    const Oq = () => ({
      sdk: {
        name: "faro-web",
        version: NN
      }
    });
    var cq = class extends eN {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let aq = function(ee) {
      return ee.EXCEPTION = "exception", ee.LOG = "log", ee.MEASUREMENT = "measurement", ee.TRACE = "trace", ee.EVENT = "event", ee
    }({});
    const bq = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function ey(ee, Pe) {
      var Ne, Me;
      if (void 0 === Pe) return ee;
      if (void 0 === ee) return {
        resourceSpans: Pe
      };
      const qe = null === (Ne = ee.resourceSpans) || void 0 === Ne ? void 0 : Ne[0];
      if (void 0 === qe) return ee;
      const ye = (null === qe || void 0 === qe ? void 0 : qe.scopeSpans) || [],
        Ye = (null === Pe || void 0 === Pe || null === (Me = Pe[0]) || void 0 === Me ? void 0 : Me.scopeSpans) || [];
      return aP(aP({}, ee), {}, {
        resourceSpans: [aP(aP({}, qe), {}, {
          scopeSpans: [...ye, ...Ye]
        })]
      })
    }

    function Py(ee) {
      let Pe = {
        meta: {}
      };
      return void 0 !== ee[0] && (Pe.meta = ee[0].meta), ee.forEach((ee => {
        switch (ee.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Ne = bq[ee.type],
              Me = Pe[Ne];
            Pe = aP(aP({}, Pe), {}, {
              [Ne]: void 0 === Me ? [ee.payload] : [...Me, ee.payload]
            });
            break
          }
          case "trace":
            Pe = aP(aP({}, Pe), {}, {
              traces: ey(Pe.traces, ee.payload.resourceSpans)
            })
        }
      })), Pe
    }
    var Ny = class extends cq {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-console", this.version = NN
      }
      send(ee) {
        var Pe;
        return this.unpatchedConsole[null !== (Pe = this.options.level) && void 0 !== Pe ? Pe : dN.DEBUG]("New event", Py([ee]))
      }
    };
    const My = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      qy = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      yy = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Yy = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      ty = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      ly = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function sy(ee) {
      let {
        weekday: Pe,
        day: Ne,
        month: Me,
        year: qe,
        hour: ye,
        minute: Ye,
        second: te
      } = ee;
      if (qe < 1900 || Ne < 1 || ye > 23 || Ye > 59 || te > 60) return;
      const le = 60 === te,
        se = new Date(0);
      return se.setUTCFullYear(qe, Me, Ne), se.setUTCHours(ye, Ye, le ? 59 : te, 0), se.getUTCDay() === Pe && se.getUTCDate() === Ne && se.getUTCMonth() === Me && se.getUTCFullYear() === qe && se.getUTCHours() === ye && se.getUTCMinutes() === Ye && se.getUTCSeconds() === (le ? 59 : te) ? se.getTime() + (le ? 1e3 : 0) : void 0
    }
    var Qy = class {
      constructor(ee) {
        this.options = ee, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ee = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Pe = this.sequence++;
        let Ne = !1;
        return {
          deliver: function() {
            var Ne = BM((function*(Ne) {
              const Me = ee.options.getNow();
              let qe, ye = 0;
              for (;;) {
                var Ye, te, le;
                const se = ee.options.retry.maxAttempts - ye,
                  Qe = yield ee.runAttempt((() => Ne(se, ee.unloading)), ye > 0);
                if (ye += Qe.attemptsMade, "success" === Qe.kind) return {
                  kind: "success",
                  attempts: ye,
                  elapsedTimeMs: ee.options.getNow() - Me
                };
                if (qe = Qe.failure, "terminal" === Qe.kind || ee.unloading) return {
                  kind: "terminal",
                  attempts: ye,
                  elapsedTimeMs: ee.options.getNow() - Me,
                  failure: qe
                };
                if (ye >= ee.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: ye,
                  elapsedTimeMs: ee.options.getNow() - Me,
                  failure: qe,
                  reason: "retries-exhausted"
                };
                if (null != Qe.retryAfterMs && Qe.retryAfterMs > ee.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: ye,
                  elapsedTimeMs: ee.options.getNow() - Me,
                  failure: qe,
                  reason: "retry-after-too-long"
                };
                const xe = Math.min(null !== (Ye = Qe.retryAfterMs) && void 0 !== Ye ? Ye : ee.options.retry.initialBackoffMs * Math.pow(ee.options.retry.backoffMultiplier, ye - 1), ee.options.retry.maxBackoffMs);
                if (null === (te = (le = ee.options).onRetry) || void 0 === te || te.call(le, xe, ye + 1), yield ee.waitForTurn(Pe, xe)) {
                  const Pe = ee.options.retry.maxAttempts - ye,
                    qe = yield ee.runAttempt((() => Ne(Pe, !0)));
                  return ye += qe.attemptsMade, {
                    kind: "success" === qe.kind ? "success" : "terminal",
                    attempts: ye,
                    elapsedTimeMs: ee.options.getNow() - Me,
                    failure: "success" === qe.kind ? void 0 : qe.failure
                  }
                }
              }
            }));
            return function(ee) {
              return Ne.apply(this, arguments)
            }
          }(),
          release: () => {
            Ne || (Ne = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ee = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Pe of ee) Pe.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Ne, Me) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Pe = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ee().then((ee => {
                Pe(), Ne(ee)
              }), (ee => {
                Pe(), Me(ee)
              }))
            },
            isRedelivery: Pe
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ee = this.options.getNow(),
            Pe = this.attemptQueue.findIndex((Pe => {
              let {
                isRedelivery: Ne
              } = Pe;
              return this.unloading || !Ne || ee >= this.nextSendAt
            }));
          if (Pe < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ee)));
          const [Ne] = this.attemptQueue.splice(Pe, 1);
          Ne.isRedelivery && !this.unloading && (this.nextSendAt = ee + 1), Ne.run()
        }
      }
      waitForTurn(ee, Pe) {
        const Ne = Math.min(Pe * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Pe => {
          this.waiting.push({
            sequence: ee,
            readyAt: this.options.getNow() + Ne,
            resolve: Pe
          }), this.waiting.sort(((ee, Pe) => ee.readyAt === Pe.readyAt ? ee.sequence - Pe.sequence : ee.readyAt - Pe.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ee = this.waiting[0],
          Pe = ee.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Pe = this.waiting.indexOf(ee);
          Pe >= 0 && this.waiting.splice(Pe, 1), ee.resolve(!1), this.scheduleNext()
        }), Math.max(0, Pe - this.options.getNow()))
      }
    };

    function xy(ee, Pe) {
      if (null == ee) return {};
      var Ne, Me, qe = function(ee, Pe) {
        if (null == ee) return {};
        var Ne = {};
        for (var Me in ee)
          if ({}.hasOwnProperty.call(ee, Me)) {
            if (Pe.includes(Me)) continue;
            Ne[Me] = ee[Me]
          } return Ne
      }(ee, Pe);
      if (Object.getOwnPropertySymbols) {
        var ye = Object.getOwnPropertySymbols(ee);
        for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.includes(Ne) || {}.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
      }
      return qe
    }

    function Ry(ee) {
      const {
        size: Pe,
        concurrency: Ne
      } = ee, Me = [];
      let qe = 0;
      const ye = () => {
        if (qe < Ne && Me.length) {
          const {
            producer: ee,
            resolve: Pe,
            reject: Ne
          } = Me.shift();
          qe++, ee().then((ee => {
            qe--, ye(), Pe(ee)
          }), (ee => {
            qe--, ye(), Ne(ee)
          }))
        }
      };
      return {
        add: ee => {
          if (Me.length + qe >= Pe) throw new Error("Task buffer full");
          return new Promise(((Pe, Ne) => {
            Me.push({
              producer: ee,
              resolve: Pe,
              reject: Ne
            }), ye()
          }))
        }
      }
    }
    const Ly = ["headers"],
      my = ["keepalive", "signal"],
      hy = new Set([408, 425, 429, 500, 502, 503, 504]),
      uy = new Set([429, 503]);
    let Hy = 0,
      Xy = 0;
    var dy = class extends Error {};
    var Vy = class extends cq {
      constructor(ee) {
        var Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He;
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = NN, this.pendingCustomSends = 0, this.getNow = null !== (Pe = ee.getNow) && void 0 !== Pe ? Pe : Date.now, this.requestTimeoutMs = null !== (Ne = ee.requestTimeoutMs) && void 0 !== Ne ? Ne : 1e4, this.compressionEnabled = null !== (Me = ee.requestCompression) && void 0 !== Me && Me && "undefined" !== typeof CompressionStream, ee.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Qy({
          bufferSize: null !== (qe = ee.bufferSize) && void 0 !== qe ? qe : 30,
          concurrency: null !== (ye = ee.concurrency) && void 0 !== ye ? ye : 5,
          retry: {
            maxAttempts: null !== (Ye = null === (te = ee.retry) || void 0 === te ? void 0 : te.maxAttempts) && void 0 !== Ye ? Ye : 3,
            initialBackoffMs: null !== (le = null !== (se = null === (Qe = ee.retry) || void 0 === Qe ? void 0 : Qe.initialBackoffMs) && void 0 !== se ? se : ee.defaultRateLimitBackoffMs) && void 0 !== le ? le : 1e3,
            maxBackoffMs: null !== (xe = null === (Re = ee.retry) || void 0 === Re ? void 0 : Re.maxBackoffMs) && void 0 !== xe ? xe : 3e4,
            backoffMultiplier: null !== (Le = null === (me = ee.retry) || void 0 === me ? void 0 : me.backoffMultiplier) && void 0 !== Le ? Le : 2
          },
          getNow: this.getNow,
          getRandom: null !== (he = ee.getRandom) && void 0 !== he ? he : Math.random,
          onRetry: (ee, Pe) => {
            this.logDebug(`Retrying failed request after ${ee}ms. Attempt ${Pe}.`)
          }
        }), this.customPromiseBuffer = Ry({
          size: null !== (ue = ee.bufferSize) && void 0 !== ue ? ue : 30,
          concurrency: null !== (He = ee.concurrency) && void 0 !== He ? He : 5
        }), this.defaultPromiseBuffer = {
          add: ee => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ee);
            const Pe = this.deliveryQueue.reserve();
            if (!Pe) throw new Error("Task buffer full");
            return this.runBufferedTask(Pe, ee)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ee) {
        var Pe = this;
        return BM((function*() {
          const Ne = Pe.promiseBuffer;
          if (Ne !== Pe.defaultPromiseBuffer || Ne.add !== Pe.defaultBufferAdd) {
            Pe.pendingCustomSends++;
            try {
              yield Ne.add((() => Pe.deliver(ee)))
            } catch (Me) {
              Pe.logError("Permanent delivery failure", {
                error: Me,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Pe.pendingCustomSends--
            }
          } else yield Pe.deliver(ee)
        }))()
      }
      runBufferedTask(ee, Pe) {
        return BM((function*() {
          let Ne;
          try {
            return yield ee.deliver(BM((function*() {
              return Ne = yield Pe(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Ne
          } finally {
            ee.release()
          }
        }))()
      }
      deliver(ee) {
        var Pe = this;
        return BM((function*() {
          const Ne = Pe.deliveryQueue.reserve();
          if (Ne) try {
            const Me = yield Pe.prepareRequest(ee), qe = yield Ne.deliver(((ee, Ne) => Pe.performAttempt(Me, ee, Ne)));
            "terminal" === qe.kind && Pe.logError("retries-exhausted" === qe.reason ? "Delivery retries exhausted" : "Permanent delivery failure", QP(QP({}, qe.failure), {}, {
              reason: qe.reason,
              attempts: qe.attempts,
              elapsedTimeMs: qe.elapsedTimeMs
            }))
          } catch (Me) {
            Pe.logError("Permanent delivery failure", {
              error: Me,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Ne.release()
          } else Pe.logError("Permanent delivery failure", {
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
        var Pe = this;
        return BM((function*() {
          var Ne, Me;
          const qe = Py(ee),
            ye = null === (Ne = qe.meta.session) || void 0 === Ne ? void 0 : Ne.id,
            Ye = JSON.stringify(qe),
            te = null !== (Me = Pe.options.requestOptions) && void 0 !== Me ? Me : {},
            {
              headers: le = {}
            } = te,
            se = xy(te, Ly),
            {
              keepalive: Qe,
              signal: xe
            } = se,
            Re = xy(se, my),
            Le = {};
          for (const [ee, Pe] of Object.entries(le)) Le[ee] = "function" === typeof Pe ? yield Pe(): Pe;
          let me = Ye,
            he = function(ee) {
              return "undefined" === typeof TextEncoder ? ee.length : (new TextEncoder).encode(ee).byteLength
            }(Ye);
          const ue = {};
          return Pe.compressionEnabled && (me = yield Pe.compress(Ye), he = me.size, ue["Content-Encoding"] = "gzip"), {
            bodySize: he,
            sessionId: ye,
            requestInit: QP({
              method: "POST",
              headers: QP(QP(QP(QP(QP({
                "Content-Type": "application/json"
              }, ue), Le), Pe.options.apiKey ? {
                "x-api-key": Pe.options.apiKey
              } : {}), ye ? {
                "x-faro-session-id": ye
              } : {}), {}, {
                "Idempotency-Key": HP(20)
              }),
              body: me
            }, Re)
          }
        }))()
      }
      performAttempt(ee, Pe, Ne) {
        var Me = this;
        return BM((function*() {
          var qe;
          const ye = null === (qe = Me.options.requestOptions) || void 0 === qe ? void 0 : qe.signal;
          if (null === ye || void 0 === ye ? void 0 : ye.aborted) return {
            kind: "terminal",
            failure: {
              error: ye.reason
            },
            attemptsMade: 0
          };
          let Ye = 0;
          try {
            var te;
            const qe = yield Me.fetchWithKeepaliveFallback(ee.requestInit, ee.bodySize, !!Ne || (null === (te = Me.options.requestOptions) || void 0 === te ? void 0 : te.keepalive), Pe, (() => Ye++));
            if (Me.handleResponse(qe, ee.sessionId), qe.status >= 200 && qe.status < 300) return {
              kind: "success",
              attemptsMade: Ye
            };
            const ye = {
              status: qe.status
            };
            return !hy.has(qe.status) || Ne ? {
              kind: "terminal",
              failure: ye,
              attemptsMade: Ye
            } : {
              kind: "retry",
              failure: ye,
              attemptsMade: Ye,
              retryAfterMs: uy.has(qe.status) ? Me.getRetryAfterDelayMs(qe) : void 0
            }
          } catch (le) {
            const ee = {
              error: le
            };
            return (null === ye || void 0 === ye ? void 0 : ye.aborted) || !Me.isFetchNetworkError(le) || Ne ? {
              kind: "terminal",
              failure: ee,
              attemptsMade: Ye
            } : {
              kind: "retry",
              failure: ee,
              attemptsMade: Ye
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ee, Pe, Ne, Me, qe) {
        var ye = this;
        return BM((function*() {
          const Ye = ye.getNow(),
            te = ye.reserveKeepalive(Pe, Ne);
          try {
            return yield ye.fetchWithTimeout(QP(QP({}, ee), {}, {
              keepalive: te.keepalive
            }), ye.requestTimeoutMs, qe)
          } catch (se) {
            var le;
            if (te.keepalive && Me > 1 && ye.isFetchNetworkError(se) && !(se instanceof dy) && !(null === (le = ye.options.requestOptions) || void 0 === le || null === (le = le.signal) || void 0 === le ? void 0 : le.aborted)) {
              ye.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Pe = ye.requestTimeoutMs - (ye.getNow() - Ye);
              return ye.fetchWithTimeout(QP(QP({}, ee), {}, {
                keepalive: !1
              }), Pe, qe)
            }
            throw se
          } finally {
            te.release()
          }
        }))()
      }
      fetchWithTimeout(ee, Pe, Ne) {
        var Me = this;
        return BM((function*() {
          var qe;
          const ye = null === (qe = Me.options.requestOptions) || void 0 === qe ? void 0 : qe.signal;
          if (Me.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Ne(), fetch(Me.options.url, QP(QP({}, ee), {}, {
            signal: ye
          }));
          if (Pe <= 0) throw new dy("Request timed out");
          const Ye = new AbortController,
            te = () => Ye.abort(null === ye || void 0 === ye ? void 0 : ye.reason);
          null === ye || void 0 === ye || ye.addEventListener("abort", te, {
            once: !0
          });
          let le = !1;
          const se = setTimeout((() => {
            le = !0, Ye.abort()
          }), Pe);
          try {
            return Ne(), yield fetch(Me.options.url, QP(QP({}, ee), {}, {
              signal: Ye.signal
            }))
          } catch (Qe) {
            if (le && !(null === ye || void 0 === ye ? void 0 : ye.aborted)) throw new dy("Request timed out");
            throw Qe
          } finally {
            clearTimeout(se), null === ye || void 0 === ye || ye.removeEventListener("abort", te)
          }
        }))()
      }
      getRetryAfterDelayMs(ee) {
        const Pe = ee.headers.get("Retry-After");
        if (!Pe) return;
        if (/^\d+$/.test(Pe)) {
          const ee = 1e3 * Number(Pe);
          return Number.isFinite(ee) ? ee : Number.POSITIVE_INFINITY
        }
        const Ne = this.getNow(),
          Me = function(ee, Pe) {
            const Ne = My.exec(ee);
            if (Ne) {
              const [, ee, Pe, Me, qe, ye, Ye, te] = Ne;
              return sy({
                weekday: Yy.indexOf(ee),
                day: Number(Pe),
                month: ly.indexOf(Me),
                year: Number(qe),
                hour: Number(ye),
                minute: Number(Ye),
                second: Number(te)
              })
            }
            const Me = qy.exec(ee);
            if (Me) {
              const [, ee, Ne, Ye, te, le, se, Qe] = Me, xe = new Date(Pe);
              if (Number.isNaN(xe.getTime())) return;
              const Re = xe.getUTCFullYear();
              let Le = 100 * Math.floor(Re / 100) + Number(te);
              Le < Re && (Le += 100);
              const me = ly.indexOf(Ye),
                he = {
                  month: me,
                  day: Number(Ne),
                  hour: Number(le),
                  minute: Number(se),
                  second: Number(Qe),
                  millisecond: 0
                },
                ue = {
                  month: xe.getUTCMonth(),
                  day: xe.getUTCDate(),
                  hour: xe.getUTCHours(),
                  minute: xe.getUTCMinutes(),
                  second: xe.getUTCSeconds(),
                  millisecond: xe.getUTCMilliseconds()
                };
              return (Le > Re + 50 || Le === Re + 50 && (ye = ue, ((qe = he).month - ye.month || qe.day - ye.day || qe.hour - ye.hour || qe.minute - ye.minute || qe.second - ye.second || qe.millisecond - ye.millisecond) > 0)) && (Le -= 100), sy({
                weekday: ty.indexOf(ee),
                day: Number(Ne),
                month: me,
                year: Le,
                hour: Number(le),
                minute: Number(se),
                second: Number(Qe)
              })
            }
            var qe, ye;
            const Ye = yy.exec(ee);
            if (!Ye) return;
            const [, te, le, se, Qe, xe, Re, Le, me] = Ye;
            return sy({
              weekday: Yy.indexOf(te),
              day: Number(null !== se && void 0 !== se ? se : Qe),
              month: ly.indexOf(le),
              year: Number(me),
              hour: Number(xe),
              minute: Number(Re),
              second: Number(Le)
            })
          }(Pe, Ne);
        return null == Me ? void 0 : Math.max(0, Me - Ne)
      }
      reserveKeepalive(ee, Pe) {
        if (!1 === Pe || ee > 6e4 || Hy + ee > 6e4 || Xy >= 9) return {
          keepalive: !1,
          release: rP
        };
        Hy += ee, Xy++;
        let Ne = !1;
        return {
          keepalive: !0,
          release: () => {
            Ne || (Ne = !0, Hy -= ee, Xy--)
          }
        }
      }
      handleResponse(ee, Pe) {
        202 === ee.status && "invalid" === ee.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Pe), ee.text().catch(rP)
      }
      isFetchNetworkError(ee) {
        return ee instanceof TypeError || ee instanceof dy || ee instanceof DOMException && "AbortError" === ee.name
      }
      compress(ee) {
        return BM((function*() {
          const Pe = [],
            Ne = new ReadableStream({
              start(Pe) {
                Pe.enqueue((new TextEncoder).encode(ee)), Pe.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ee,
              value: Me
            } = yield Ne.read();
            if (ee) return new Blob(Pe);
            Pe.push(Me)
          }
        }))()
      }
      extendFaroSession(ee, Pe, Ne) {
        var Me, qe;
        const ye = ee.sessionTracking;
        if (!(null === ye || void 0 === ye ? void 0 : ye.enabled)) return void Pe("Session expired.");
        const {
          fetchUserSession: Ye,
          storeUserSession: te
        } = GP(ye), le = null === (Me = this.metas.value.session) || void 0 === Me ? void 0 : Me.id, se = null === (qe = Ye()) || void 0 === qe ? void 0 : qe.sessionId;
        Ne && Ne === le && Ne === se ? (DP({
          fetchUserSession: Ye,
          storeUserSession: te
        })({
          forceSessionExtend: !0
        }), Pe("Session expired; created new session.")) : Pe("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Fy = () => {
      const ee = window.k6;
      return {
        k6: QP({
          isK6Browser: !0
        }, (null === ee || void 0 === ee ? void 0 : ee.testRunId) && {
          testRunId: null === ee || void 0 === ee ? void 0 : ee.testRunId
        })
      }
    };
    let Sy, Zy;

    function jy() {
      let {
        generatePageId: ee,
        initialPageMeta: Pe
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Ne = location.href;
        return ke(ee) && Sy !== Ne && (Sy = Ne, Zy = ee(location)), {
          page: QP(QP({
            url: Ne
          }, Zy ? {
            id: Zy
          } : {}), Pe)
        }
      }
    }

    function Ky() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bP,
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ne = CP;
      return Pe > 0 && (Ne.error = Pe >= 1 ? function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        ee.error(`${Ne.prefix}\n`, ...Me)
      } : rP, Ne.warn = Pe >= 2 ? function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        ee.warn(`${Ne.prefix}\n`, ...Me)
      } : rP, Ne.info = Pe >= 3 ? function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        ee.info(`${Ne.prefix}\n`, ...Me)
      } : rP, Ne.debug = Pe >= 4 ? function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        ee.debug(`${Ne.prefix}\n`, ...Me)
      } : rP), Ne
    }
    const zy = "faro",
      Wy = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      ky = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Dy(ee) {
      var Pe, Ne, qe, ye, Ye, te;
      const le = [],
        Qe = Ky(ee.unpatchedConsole, ee.internalLoggerLevel);
      ee.transports ? ((ee.url || ee.apiKey) && Qe.error('if "transports" is defined, "url" and "apiKey" should not be defined'), le.push(...ee.transports)) : ee.url ? le.push(new Vy({
        url: ee.url,
        apiKey: ee.apiKey,
        requestCompression: ee.requestCompression
      })) : Qe.error('either "url" or "transports" must be defined');
      const {
        dedupe: xe = !0,
        eventDomain: Re = Me,
        globalObjectKey: Le = zy,
        instrumentations: me = gq(),
        internalLoggerLevel: he = fP,
        isolate: ue = !1,
        logArgsSerializer: He = JN,
        metas: Xe = vy(ee),
        paused: de = !1,
        preventGlobalExposure: Ve = !1,
        unpatchedConsole: Fe = bP,
        url: Se,
        experimental: Ze
      } = ee, je = xy(ee, ky), Ke = null !== (Pe = null === Ze || void 0 === Ze ? void 0 : Ze.trackNavigation) && void 0 !== Pe && Pe, ze = {
        dataAttributeName: cM(null !== (Ne = null === (qe = ee.userActionsInstrumentation) || void 0 === qe ? void 0 : qe.dataAttributeName) && void 0 !== Ne ? Ne : IM),
        excludeItem: null === (ye = ee.userActionsInstrumentation) || void 0 === ye ? void 0 : ye.excludeItem,
        initialActivityTimeout: aM(null === (Ye = ee.userActionsInstrumentation) || void 0 === Ye ? void 0 : Ye.initialActivityTimeout, 100, (ee => Qe.warn(ee)))
      };
      return QP(QP({}, je), {}, {
        batching: QP(QP({}, Wy), ee.batching),
        dedupe: xe,
        globalObjectKey: Le,
        instrumentations: Jy(me, ee),
        internalLoggerLevel: he,
        isolate: ue,
        logArgsSerializer: He,
        metas: Xe,
        parseStacktrace: hN,
        paused: de,
        preventGlobalExposure: Ve,
        transports: le,
        unpatchedConsole: Fe,
        eventDomain: Re,
        ignoreUrls: [...null !== (te = ee.ignoreUrls) && void 0 !== te ? te : [], ...Se ? [Se] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: QP(QP(QP({}, se), ee.sessionTracking), py({
          trackGeolocation: ee.trackGeolocation,
          sessionTracking: ee.sessionTracking
        })),
        userActionsInstrumentation: ze,
        experimental: {
          trackNavigation: Ke
        }
      })
    }

    function Jy(ee, Pe) {
      let {
        experimental: Ne
      } = Pe;
      var Me;
      const qe = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.trackNavigation) && void 0 !== Me && Me;
      return ee.filter((ee => !("@grafana/faro-web-sdk:instrumentation-navigation" === ee.name && !qe)))
    }

    function vy(ee) {
      var Pe, Ne, Me;
      const {
        page: qe,
        generatePageId: ye
      } = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.pageTracking) && void 0 !== Pe ? Pe : {}, Ye = [fq, Iq, jy({
        generatePageId: ye,
        initialPageMeta: qe
      }), ...null !== (Ne = ee.metas) && void 0 !== Ne ? Ne : [], Oq];
      return We(null === (Me = window) || void 0 === Me ? void 0 : Me.k6) ? [...Ye, Fy] : Ye
    }

    function py(ee) {
      let {
        trackGeolocation: Pe,
        sessionTracking: Ne
      } = ee;
      var Me;
      const qe = {};
      return Ke(Pe) && (qe.geoLocationTrackingEnabled = Pe), fe(qe) ? {} : {
        session: QP(QP({}, null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.session) && void 0 !== Me ? Me : {}), {}, {
          overrides: qe
        })
      }
    }
    const Ay = new WeakSet;

    function ny(ee) {
      return Ay.add(ee), ee
    }

    function Uy(ee, Pe) {
      if (ee.capture) return ny(ee.capture(Pe));
      const Ne = ny(ee.value);
      return null === Pe || void 0 === Pe || Pe(), Ne
    }

    function wy(ee) {
      const Pe = `__faroBundleId_${ee}`,
        Ne = null === Qe || void 0 === Qe ? void 0 : Qe[Pe];
      if ("string" === typeof Ne && "" !== Ne) return Ne;
      const Me = "undefined" !== typeof window ? window[Pe] : void 0;
      return "string" === typeof Me && "" !== Me ? Me : void 0
    }

    function Ey(ee) {
      var Pe, Ne;
      const Me = ee.config.app.name,
        qe = Me ? function(ee) {
          return null === Qe || void 0 === Qe ? void 0 : Qe[`__faroGitHash_${ee}`]
        }(Me) : void 0,
        ye = {
          sdk: {
            version: NN,
            name: "faro"
          },
          app: aP({
            bundleId: Me && wy(Me)
          }, void 0 !== qe ? {
            gitHash: qe
          } : {})
        },
        Ye = null === (Pe = ee.config.sessionTracking) || void 0 === Pe ? void 0 : Pe.session;
      Ye && ee.api.setSession(Ye), ee.config.app && (ye.app = aP(aP({}, ee.config.app), ye.app)), ee.config.user && (ye.user = ee.config.user), ee.config.view && (ye.view = ee.config.view), ee.metas.add(ye, ...null !== (Ne = ee.config.metas) && void 0 !== Ne ? Ne : [])
    }
    var Ty = class {
      constructor(ee, Pe) {
        var Ne, Me;
        this.signalBuffer = [], this.itemLimit = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.itemLimit) && void 0 !== Ne ? Ne : 50, this.sendTimeout = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.sendTimeout) && void 0 !== Me ? Me : 250, this.paused = (null === Pe || void 0 === Pe ? void 0 : Pe.paused) || !1, this.sendFn = ee, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Pe = new Map;
        return ee.forEach((ee => {
          const Ne = JSON.stringify(ee.meta);
          let Me = Pe.get(Ne);
          Me = void 0 === Me ? [ee] : [...Me, ee], Pe.set(Ne, Me)
        })), Array.from(Pe.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ee = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ee).forEach(this.sendFn)
        } catch (Pe) {
          throw this.signalBuffer = [...ee, ...this.signalBuffer], this.trimBufferToLimit(), Pe
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function oy(ee, Pe, Ne, Me) {
      var qe;
      Pe.debug("Initializing transports");
      const ye = [];
      let Ye = [];
      const te = ee => {
        let Pe = ee;
        for (const Me of Ye) {
          const ee = Pe.map(Me).filter(Boolean);
          if (0 === ee.length) return [];
          Pe = gy(ee, Ne)
        }
        return Pe
      };
      let le;
      (null === (qe = Ne.batching) || void 0 === qe ? void 0 : qe.enabled) && (le = new Ty((ee => {
        const Ne = te(ee);
        if (0 !== Ne.length)
          for (const Me of ye) Pe.debug(`Transporting item using ${Me.name}\n`, Ne), Me.isBatched() && Me.send(Ne)
      }), {
        sendTimeout: Ne.batching.sendTimeout,
        itemLimit: Ne.batching.itemLimit,
        paused: Ne.paused
      }));
      return {
        add: function() {
          Pe.debug("Adding transports");
          for (var qe = arguments.length, Ye = new Array(qe), te = 0; te < qe; te++) Ye[te] = arguments[te];
          Ye.forEach((qe => {
            Pe.debug(`Adding "${qe.name}" transport`), ye.some((ee => ee === qe)) ? Pe.warn(`Transport ${qe.name} is already added`) : (qe.unpatchedConsole = ee, qe.internalLogger = Pe, qe.config = Ne, qe.metas = Me, ye.push(qe))
          }))
        },
        addBeforeSendHooks: function() {
          Pe.debug("Adding beforeSendHooks\n", Ye);
          for (var ee = arguments.length, Ne = new Array(ee), Me = 0; Me < ee; Me++) Ne[Me] = arguments[Me];
          Ne.forEach((ee => {
            ee && Ye.push(ee)
          }))
        },
        getBeforeSendHooks: () => [...Ye],
        execute: ee => {
          var qe;
          if (!Ne.paused && oP(Me).shouldCapture()) {
            if (xe = ee.meta, !Ay.has(xe)) {
              var Ye, se, Qe;
              const Pe = null === (Ye = Me.value.session) || void 0 === Ye ? void 0 : Ye.id,
                qe = Uy(Me);
              if (Ne.paused) return;
              const ye = aP({}, ee.meta);
              (null === (se = ye.session) || void 0 === se ? void 0 : se.id) === Pe && (null === (Qe = qe.session) || void 0 === Qe ? void 0 : Qe.id) !== Pe && (void 0 === qe.session ? delete ye.session : ye.session = qe.session), ee = aP(aP({}, ee), {}, {
                meta: ny(ye)
              })
            }
            var xe;
            (null === (qe = Ne.batching) || void 0 === qe ? void 0 : qe.enabled) && (null === le || void 0 === le || le.addItem(ee)), (ee => {
              var Me;
              if ((null === (Me = Ne.batching) || void 0 === Me ? void 0 : Me.enabled) && ye.every((ee => ee.isBatched()))) return;
              const [qe] = te([ee]);
              if (void 0 !== qe)
                for (const te of ye) {
                  var Ye;
                  Pe.debug(`Transporting item using ${te.name}\n`, qe), te.isBatched() ? (null === (Ye = Ne.batching) || void 0 === Ye ? void 0 : Ye.enabled) || te.send([qe]) : te.send(qe)
                }
            })(ee)
          }
        },
        isPaused: () => Ne.paused,
        pause: () => {
          Pe.debug("Pausing transports"), null === le || void 0 === le || le.pause(), Ne.paused = !0
        },
        remove: function() {
          Pe.debug("Removing transports");
          for (var ee = arguments.length, Ne = new Array(ee), Me = 0; Me < ee; Me++) Ne[Me] = arguments[Me];
          Ne.forEach((ee => {
            Pe.debug(`Removing "${ee.name}" transport`);
            const Ne = ye.indexOf(ee); - 1 !== Ne ? ye.splice(Ne, 1) : Pe.warn(`Transport "${ee.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ee = arguments.length, Ne = new Array(ee), Me = 0; Me < ee; Me++) Ne[Me] = arguments[Me];
          Pe.debug("Removing beforeSendHooks"), Ye = Ye.filter((ee => !Ne.includes(ee)))
        },
        get transports() {
          return [...ye]
        },
        unpause: () => {
          Pe.debug("Unpausing transports"), null === le || void 0 === le || le.start(), Ne.paused = !1
        }
      }
    }

    function gy(ee, Pe) {
      if (Pe.preserveOriginalError)
        for (const Ne of ee) "exception" === Ne.type && delete Ne.payload.originalError;
      return ee
    }
    let Gy = bP;

    function ry(ee) {
      var Pe;
      return Gy = null !== (Pe = ee.unpatchedConsole) && void 0 !== Pe ? Pe : Gy, Gy
    }
    let By, Cy = CP;

    function fy(ee, Pe) {
      return Cy = Ky(ee, Pe.internalLoggerLevel), Cy
    }

    function Iy(ee) {
      let {
        internalLogger: Pe,
        config: Ne,
        metas: Me,
        transports: qe,
        tracesApi: ye,
        userActionsApi: Ye
      } = ee;
      var te;
      Pe.debug("Initializing exceptions API");
      let le = null;
      By = null !== (te = Ne.parseStacktrace) && void 0 !== te ? te : By;
      const se = ee => {
          Pe.debug("Changing stacktrace parser"), By = null !== ee && void 0 !== ee ? ee : By
        },
        {
          ignoreErrors: Qe = [],
          preserveOriginalError: xe
        } = Ne;
      return se(Ne.parseStacktrace), {
        changeStacktraceParser: se,
        getStacktraceParser: () => By,
        pushError: function(ee) {
          let {
            skipDedupe: te,
            stackFrames: se,
            type: Re,
            context: Le,
            spanContext: me,
            timestampOverwriteMs: he,
            originalError: ue,
            fingerprint: He,
            fatal: Xe
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ee, Pe) {
              const {
                message: Ne,
                name: Me,
                stack: qe
              } = Pe;
              return ye = ee, Ye = Ne + " " + Me + " " + qe, ye.some((ee => Se(ee) ? Ye.includes(ee) : !!Ye.match(ee)));
              var ye, Ye
            }(Qe, null !== ue && void 0 !== ue ? ue : ee)) try {
            var de, Ve;
            if (!oP(Me).shouldCapture()) return;
            const Qe = UP(aP(aP({}, function(ee) {
                let Pe = ee.cause;
                we(Pe) ? Pe = ee.cause.toString() : null !== Pe && (We(ee.cause) || De(ee.cause)) ? Pe = nP(ee.cause) : null != Pe && (Pe = ee.cause.toString());
                return null == Pe ? {} : {
                  cause: Pe
                }
              }(null !== ue && void 0 !== ue ? ue : ee)), null !== Le && void 0 !== Le ? Le : {})),
              Se = aP(aP(aP(aP({
                type: Re || ee.name || "Error",
                value: ee.message,
                timestamp: he ? hP(he) : mP(),
                trace: me ? {
                  trace_id: me.traceId,
                  span_id: me.spanId
                } : ye.getTraceContext()
              }, fe(Qe) ? {} : {
                context: Qe
              }), xe ? {
                originalError: ue
              } : {}), He ? {
                fingerprint: He
              } : {}), void 0 !== Xe ? {
                fatal: Xe
              } : {});
            se = null !== (de = se) && void 0 !== de ? de : ee.stack ? null === By || void 0 === By ? void 0 : By(ee).frames : void 0, (null === se || void 0 === se ? void 0 : se.length) && (Se.stacktrace = {
              frames: se
            });
            const Ze = {
              type: Se.type,
              value: Se.value,
              stacktrace: Se.stacktrace,
              context: Se.context,
              fingerprint: Se.fingerprint,
              fatal: null !== (Ve = Se.fatal) && void 0 !== Ve && Ve
            };
            if (!te && Ne.dedupe && !Fe(le) && XP(Ze, le)) return void Pe.debug("Skipping error push because it is the same as the last one\n", Se);
            const je = le,
              Ke = Uy(Me);
            if (le !== je && !te && Ne.dedupe && XP(Ze, le)) return;
            le = Ze;
            const ze = {
              meta: Ke,
              payload: Se,
              type: "exception"
            };
            Pe.debug("Pushing exception\n", ze), Sq(Ye.getActiveUserAction(), ze) || qe.execute(ze)
          } catch (Ze) {
            Pe.error("Error pushing event", Ze)
          }
        }
      }
    }

    function iy(ee, Pe, Ne, Me, qe) {
      Pe.debug("Initializing API");
      let ye = null;
      const Ye = function(ee) {
          let {
            transports: Pe,
            internalLogger: Ne,
            config: Me,
            pushEvent: qe
          } = ee;
          var ye;
          const Ye = null === (ye = Me.userActionsInstrumentation) || void 0 === ye ? void 0 : ye.excludeItem;
          let te;
          const le = () => te;
          return {
            startUserAction: (ee, Me, ye) => {
              if (void 0 === le()) {
                const Ne = new Vq({
                  name: ee,
                  transports: Pe,
                  attributes: Me,
                  trigger: (null === ye || void 0 === ye ? void 0 : ye.triggerName) || "faroApiCall",
                  importance: (null === ye || void 0 === ye ? void 0 : ye.importance) || Xq.Normal,
                  trackUserActionsExcludeItem: Ye,
                  pushEvent: qe
                });
                return Ne.filter((ee => [3, 2].includes(ee))).first().subscribe((() => {
                  te = void 0
                })), Fq.notify({
                  type: Hq,
                  userAction: Ne,
                  initialActivityTimeout: null === ye || void 0 === ye ? void 0 : ye.initialActivityTimeout
                }), te = Ne, te
              }
              Ne.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: le
          }
        }({
          transports: qe,
          config: Ne,
          internalLogger: Pe,
          pushEvent: (ee, Ne, Me, qe) => {
            ye ? ye(ee, Ne, Me, qe) : Pe.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ee,
              attributes: Ne,
              domain: Me,
              options: qe
            })
          }
        }),
        te = function(ee, Pe, Ne, Me, qe) {
          let ye;
          return Pe.debug("Initializing traces API"), {
            getOTEL: () => ye,
            getTraceContext: () => {
              const ee = null === ye || void 0 === ye ? void 0 : ye.trace.getSpanContext(ye.context.active());
              return ee ? {
                trace_id: ee.traceId,
                span_id: ee.spanId
              } : void 0
            },
            initOTEL: (ee, Ne) => {
              Pe.debug("Initializing OpenTelemetry"), ye = {
                trace: ee,
                context: Ne
              }
            },
            isOTELInitialized: () => !!ye,
            pushTraces: ee => {
              try {
                if (!oP(Me).shouldCapture()) return;
                const Ne = {
                  type: "trace",
                  payload: ee,
                  meta: Uy(Me)
                };
                Pe.debug("Pushing trace\n", Ne), qe.execute(Ne)
              } catch (Ne) {
                Pe.error("Error pushing trace\n", Ne)
              }
            }
          }
        }(0, Pe, 0, Me, qe),
        le = {
          unpatchedConsole: ee,
          internalLogger: Pe,
          userActionsApi: Ye,
          config: Ne,
          metas: Me,
          transports: qe,
          tracesApi: te
        },
        se = function(ee) {
          let {
            internalLogger: Pe,
            config: Ne,
            metas: Me,
            transports: qe,
            tracesApi: ye,
            userActionsApi: Ye
          } = ee, te = null;
          return {
            pushEvent: function(ee, le, se) {
              let {
                skipDedupe: Qe,
                spanContext: xe,
                timestampOverwriteMs: Re,
                customPayloadTransformer: Le = ee => ee
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!oP(Me).shouldCapture()) return;
                const me = UP(le),
                  he = Le({
                    name: ee,
                    domain: null !== se && void 0 !== se ? se : Ne.eventDomain,
                    attributes: fe(me) ? void 0 : me,
                    timestamp: Re ? hP(Re) : mP(),
                    trace: xe ? {
                      trace_id: xe.traceId,
                      span_id: xe.spanId
                    } : ye.getTraceContext()
                  }),
                  ue = {
                    name: he.name,
                    attributes: he.attributes,
                    domain: he.domain
                  };
                if (!Qe && Ne.dedupe && !Fe(te) && XP(ue, te)) return void Pe.debug("Skipping event push because it is the same as the last one\n", he);
                const He = te,
                  Xe = Uy(Me);
                if (te !== He && !Qe && Ne.dedupe && XP(ue, te)) return;
                te = ue;
                const de = {
                  meta: Xe,
                  payload: he,
                  type: "event"
                };
                Pe.debug("Pushing event\n", de), Sq(Ye.getActiveUserAction(), de) || qe.execute(de)
              } catch (me) {
                Pe.error("Error pushing event", me)
              }
            }
          }
        }(le);
      return ye = se.pushEvent, aP(aP(aP(aP(aP(aP(aP({}, te), Iy(le)), function(ee) {
        let Pe, Ne, Me, qe, {
          internalLogger: ye,
          metas: Ye
        } = ee;
        ye.debug("Initializing meta API");
        const te = ee => {
            Ne && Ye.remove(Ne), Ne = {
              user: ee
            }, Ye.add(Ne)
          },
          le = (ee, Ne) => {
            var Me;
            const qe = null === Ne || void 0 === Ne ? void 0 : Ne.overrides,
              ye = qe ? {
                overrides: aP(aP({}, null === Pe || void 0 === Pe || null === (Me = Pe.session) || void 0 === Me ? void 0 : Me.overrides), qe)
              } : {};
            Pe && Ye.remove(Pe), Pe = {
              session: aP(aP({}, fe(ee) ? void 0 : ee), ye)
            }, Ye.add(Pe)
          },
          se = (ee, Pe) => {
            oP(Ye).notifySessionUpdate({
              type: "replace",
              session: ee,
              overrides: null === Pe || void 0 === Pe ? void 0 : Pe.overrides
            }), le(ee, Pe)
          },
          Qe = () => Ye.value.session,
          xe = () => Ye.value.page;
        return {
          setUser: te,
          resetUser: te,
          setSession: se,
          resetSession: se,
          getSession: Qe,
          setView: (ee, Pe) => {
            var Ne;
            if ((null === Pe || void 0 === Pe ? void 0 : Pe.overrides) && (oP(Ye).notifySessionUpdate({
                type: "overrides",
                overrides: Pe.overrides
              }), le(Qe(), {
                overrides: Pe.overrides
              })), (null === Me || void 0 === Me || null === (Ne = Me.view) || void 0 === Ne ? void 0 : Ne.name) === (null === ee || void 0 === ee ? void 0 : ee.name)) return;
            const qe = Me;
            Me = {
              view: ee
            }, Ye.add(Me), qe && Ye.remove(qe)
          },
          getView: () => Ye.value.view,
          setPage: ee => {
            var Pe;
            const Ne = Se(ee) ? aP(aP({}, null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.page) && void 0 !== Pe ? Pe : xe()), {}, {
              id: ee
            }) : ee;
            qe && Ye.remove(qe), qe = {
              page: Ne
            }, Ye.add(qe)
          },
          getPage: xe
        }
      }(le)), function(ee) {
        let {
          internalLogger: Pe,
          config: Ne,
          metas: Me,
          transports: qe,
          tracesApi: ye,
          userActionsApi: Ye
        } = ee;
        var te;
        Pe.debug("Initializing logs API");
        let le = null;
        const se = null !== (te = Ne.logArgsSerializer) && void 0 !== te ? te : JN;
        return {
          pushLog: function(ee) {
            let {
              context: te,
              level: Qe,
              skipDedupe: xe,
              spanContext: Re,
              timestampOverwriteMs: Le
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oP(Me).shouldCapture()) return;
              const me = UP(te),
                he = {
                  message: se(ee),
                  level: null !== Qe && void 0 !== Qe ? Qe : "log",
                  context: fe(me) ? void 0 : me,
                  timestamp: Le ? hP(Le) : mP(),
                  trace: Re ? {
                    trace_id: Re.traceId,
                    span_id: Re.spanId
                  } : ye.getTraceContext()
                },
                ue = {
                  message: he.message,
                  level: he.level,
                  context: he.context
                };
              if (!xe && Ne.dedupe && !Fe(le) && XP(ue, le)) return void Pe.debug("Skipping log push because it is the same as the last one\n", he);
              const He = le,
                Xe = Uy(Me);
              if (le !== He && !xe && Ne.dedupe && XP(ue, le)) return;
              le = ue;
              const de = {
                type: "log",
                payload: he,
                meta: Xe
              };
              Pe.debug("Pushing log\n", de), Sq(Ye.getActiveUserAction(), de) || qe.execute(de)
            } catch (me) {
              Pe.error("Error pushing log\n", me)
            }
          }
        }
      }(le)), function(ee) {
        let {
          internalLogger: Pe,
          config: Ne,
          metas: Me,
          transports: qe,
          tracesApi: ye,
          userActionsApi: Ye
        } = ee;
        Pe.debug("Initializing measurements API");
        let te = null;
        return {
          pushMeasurement: function(ee) {
            let {
              skipDedupe: le,
              context: se,
              spanContext: Qe,
              timestampOverwriteMs: xe
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!oP(Me).shouldCapture()) return;
              const Re = UP(se),
                Le = aP(aP({}, ee), {}, {
                  trace: Qe ? {
                    trace_id: Qe.traceId,
                    span_id: Qe.spanId
                  } : ye.getTraceContext(),
                  timestamp: xe ? hP(xe) : mP(),
                  context: fe(Re) ? void 0 : Re
                }),
                me = {
                  type: Le.type,
                  values: Le.values,
                  context: Le.context
                };
              if (!le && Ne.dedupe && !Fe(te) && XP(me, te)) return void Pe.debug("Skipping measurement push because it is the same as the last one\n", Le);
              const he = te,
                ue = Uy(Me);
              if (te !== he && !le && Ne.dedupe && XP(me, te)) return;
              te = me;
              const He = {
                type: "measurement",
                payload: Le,
                meta: ue
              };
              Pe.debug("Pushing measurement\n", He), Sq(Ye.getActiveUserAction(), He) || qe.execute(He)
            } catch (Re) {
              Pe.error("Error pushing measurement\n", Re)
            }
          }
        }
      }(le)), se), Ye)
    }

    function Oy(ee) {
      const Pe = ry(ee),
        Ne = fy(Pe, ee);
      if (me() && !ee.isolate) return void Ne.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Ne.debug("Initializing");
      const Me = function(ee, Pe) {
          let Ne, Me = [],
            qe = [],
            ye = [],
            Ye = 0,
            te = 0;
          const le = () => Me.reduce(((ee, Pe) => Object.assign(ee, ke(Pe) ? Pe() : Pe)), {}),
            se = () => {
              if (qe.length) {
                const ee = le();
                qe.forEach((Pe => Pe(ee)))
              }
            };
          return {
            add: function() {
              for (var ee = arguments.length, Ne = new Array(ee), qe = 0; qe < ee; qe++) Ne[qe] = arguments[qe];
              Pe.debug("Adding metas\n", Ne), Me.push(...Ne), se()
            },
            remove: function() {
              for (var ee = arguments.length, Ne = new Array(ee), qe = 0; qe < ee; qe++) Ne[qe] = arguments[qe];
              Pe.debug("Removing metas\n", Ne), Me = Me.filter((ee => !Ne.includes(ee))), se()
            },
            addListener: ee => {
              Pe.debug("Adding metas listener\n", ee), qe.push(ee)
            },
            removeListener: ee => {
              Pe.debug("Removing metas listener\n", ee), qe = qe.filter((Pe => Pe !== ee))
            },
            capture: ee => {
              var Pe;
              const Me = void 0 !== Ne,
                qe = null !== (Pe = Ne) && void 0 !== Pe ? Pe : ye;
              Me || (Ne = qe, Ye = 0, te = qe.length);
              try {
                for (; Ye < te;) {
                  const ee = qe[Ye++];
                  null === ee || void 0 === ee || ee()
                }
                const Pe = ny(le());
                return null === ee || void 0 === ee || ee(), Pe
              } finally {
                Me || (Ne = void 0)
              }
            },
            addCaptureListener: ee => {
              ye.push(ee)
            },
            removeCaptureListener: ee => {
              ye = ye.filter((Pe => Pe !== ee))
            },
            get value() {
              return le()
            }
          }
        }(0, Ne),
        qe = oy(Pe, Ne, ee, Me),
        ye = iy(Pe, Ne, ee, Me, qe),
        Ye = function(ee, Pe, Ne, Me, qe, ye) {
          Pe.debug("Initializing instrumentations");
          const Ye = [];
          return {
            add: function() {
              Pe.debug("Adding instrumentations");
              for (var te = arguments.length, le = new Array(te), se = 0; se < te; se++) le[se] = arguments[se];
              le.forEach((te => {
                Pe.debug(`Adding "${te.name}" instrumentation`), Ye.some((ee => ee.name === te.name)) ? Pe.warn(`Instrumentation ${te.name} is already added`) : (te.unpatchedConsole = ee, te.internalLogger = Pe, te.config = Ne, te.metas = Me, te.transports = qe, te.api = ye, Ye.push(te), te.initialize())
              }))
            },
            get instrumentations() {
              return [...Ye]
            },
            remove: function() {
              Pe.debug("Removing instrumentations");
              for (var ee = arguments.length, Ne = new Array(ee), Me = 0; Me < ee; Me++) Ne[Me] = arguments[Me];
              Ne.forEach((ee => {
                var Ne, Me;
                Pe.debug(`Removing "${ee.name}" instrumentation`);
                const qe = Ye.reduce(((Pe, Ne, Me) => null === Pe && Ne.name === ee.name ? Me : null), null);
                null !== qe ? (null === (Ne = (Me = Ye[qe]).destroy) || void 0 === Ne || Ne.call(Me), Ye.splice(qe, 1)) : Pe.warn(`Instrumentation "${ee.name}" is not added`)
              }))
            }
          }
        }(Pe, Ne, ee, Me, qe, ye),
        te = ue(Pe, Ne, ee, Me, qe, ye, Ye);
      return Ey(te),
        function(ee) {
          ee.transports.add(...ee.config.transports), ee.transports.addBeforeSendHooks(ee.config.beforeSend)
        }(te),
        function(ee) {
          ee.instrumentations.add(...ee.config.instrumentations)
        }(te), te
    }

    function cy(ee) {
      const Pe = Dy(ee);
      if (Pe) return Oy(Pe)
    }
  },
  10331: function(ee, Pe, Ne) {
    var Me;
    ! function(qe, ye) {
      var Ye = "function",
        te = "undefined",
        le = "object",
        se = "string",
        Qe = "major",
        xe = "model",
        Re = "name",
        Le = "type",
        me = "vendor",
        he = "version",
        ue = "architecture",
        He = "console",
        Xe = "mobile",
        de = "tablet",
        Ve = "smarttv",
        Fe = "wearable",
        Se = "embedded",
        Ze = "Amazon",
        je = "Apple",
        Ke = "ASUS",
        ze = "BlackBerry",
        We = "Browser",
        ke = "Chrome",
        De = "Firefox",
        Je = "Google",
        ve = "Honor",
        pe = "Huawei",
        Ae = "LG",
        ne = "Microsoft",
        Ue = "Motorola",
        we = "Nvidia",
        Ee = "OnePlus",
        Te = "Opera",
        oe = "OPPO",
        ge = "Samsung",
        Ge = "Sharp",
        re = "Sony",
        Be = "Xiaomi",
        Ce = "Zebra",
        fe = "Facebook",
        Ie = "Chromium OS",
        ie = "Mac OS",
        Oe = " Browser",
        ce = function(ee) {
          for (var Pe = {}, Ne = 0; Ne < ee.length; Ne++) Pe[ee[Ne].toUpperCase()] = ee[Ne];
          return Pe
        },
        ae = function(ee, Pe) {
          return typeof ee === se && -1 !== be(Pe).indexOf(be(ee))
        },
        be = function(ee) {
          return ee.toLowerCase()
        },
        eP = function(ee, Pe) {
          if (typeof ee === se) return ee = ee.replace(/^\s\s*/, ""), typeof Pe === te ? ee : ee.substring(0, 500)
        },
        PP = function(ee, Pe) {
          for (var Ne, Me, qe, te, se, Qe, xe = 0; xe < Pe.length && !se;) {
            var Re = Pe[xe],
              Le = Pe[xe + 1];
            for (Ne = Me = 0; Ne < Re.length && !se && Re[Ne];)
              if (se = Re[Ne++].exec(ee))
                for (qe = 0; qe < Le.length; qe++) Qe = se[++Me], typeof(te = Le[qe]) === le && te.length > 0 ? 2 === te.length ? typeof te[1] == Ye ? this[te[0]] = te[1].call(this, Qe) : this[te[0]] = te[1] : 3 === te.length ? typeof te[1] !== Ye || te[1].exec && te[1].test ? this[te[0]] = Qe ? Qe.replace(te[1], te[2]) : ye : this[te[0]] = Qe ? te[1].call(this, Qe, te[2]) : ye : 4 === te.length && (this[te[0]] = Qe ? te[3].call(this, Qe.replace(te[1], te[2])) : ye) : this[te] = Qe || ye;
            xe += 2
          }
        },
        NP = function(ee, Pe) {
          for (var Ne in Pe)
            if (typeof Pe[Ne] === le && Pe[Ne].length > 0) {
              for (var Me = 0; Me < Pe[Ne].length; Me++)
                if (ae(Pe[Ne][Me], ee)) return "?" === Ne ? ye : Ne
            } else if (ae(Pe[Ne], ee)) return "?" === Ne ? ye : Ne;
          return Pe.hasOwnProperty("*") ? Pe["*"] : ee
        },
        MP = {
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
        qP = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [he, [Re, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [he, [Re, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Re, he],
            [/opios[\/ ]+([\w\.]+)/i],
            [he, [Re, Te + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [he, [Re, Te + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [he, [Re, Te]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [he, [Re, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [he, [Re, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Re, he],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [he, [Re, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [he, [Re, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [he, [Re, "UC" + We]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [he, [Re, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [he, [Re, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [he, [Re, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [he, [Re, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [he, [Re, "Smart Lenovo " + We]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Re, /(.+)/, "$1 Secure " + We], he
            ],
            [/\bfocus\/([\w\.]+)/i],
            [he, [Re, De + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [he, [Re, Te + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [he, [Re, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [he, [Re, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [he, [Re, Te + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [he, [Re, "MIUI" + Oe]],
            [/fxios\/([\w\.-]+)/i],
            [he, [Re, De]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [he, [Re, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Re, /(.+)/, "$1Browser"], he
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Re, /(.+)/, "$1" + Oe], he
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [he, [Re, ge + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [he, [Re, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Re, "Sogou Mobile"], he
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Re, he],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Re],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [he, Re],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Re, fe], he
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Re, he],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [he, [Re, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [he, [Re, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [he, [Re, ke + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Re, ke + " WebView"], he
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [he, [Re, "Android " + We]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Re, he],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [he, [Re, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [he, Re],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Re, [he, NP, {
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
            [Re, he],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Re, "Netscape"], he
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Re, he],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [he, [Re, De + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Re, [he, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Re, [he, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [ue, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [ue, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [ue, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [ue, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [ue, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [ue, /ower/, "", be]
            ],
            [/ sun4\w[;\)]/i],
            [
              [ue, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [ue, be]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [xe, [me, ge],
              [Le, de]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [xe, [me, ge],
              [Le, Xe]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [xe, [me, je],
              [Le, Xe]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [xe, [me, je],
              [Le, de]
            ],
            [/(macintosh);/i],
            [xe, [me, je]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [xe, [me, Ge],
              [Le, Xe]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [xe, [me, ve],
              [Le, de]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [xe, [me, ve],
              [Le, Xe]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [xe, [me, pe],
              [Le, de]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [xe, [me, pe],
              [Le, Xe]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [xe, /_/g, " "],
              [me, Be],
              [Le, de]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [xe, /_/g, " "],
              [me, Be],
              [Le, Xe]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [xe, [me, oe],
              [Le, Xe]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [xe, [me, NP, {
                OnePlus: ["304", "403", "203"],
                "*": oe
              }],
              [Le, de]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [xe, [me, "Vivo"],
              [Le, Xe]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [xe, [me, "Realme"],
              [Le, Xe]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [xe, [me, Ue],
              [Le, Xe]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [xe, [me, Ue],
              [Le, de]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [xe, [me, Ae],
              [Le, de]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [xe, [me, Ae],
              [Le, Xe]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [xe, [me, "Lenovo"],
              [Le, de]
            ],
            [/(nokia) (t[12][01])/i],
            [me, xe, [Le, de]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [xe, /_/g, " "],
              [Le, Xe],
              [me, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [xe, [me, Je],
              [Le, de]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [xe, [me, Je],
              [Le, Xe]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [xe, [me, re],
              [Le, Xe]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [xe, "Xperia Tablet"],
              [me, re],
              [Le, de]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [xe, [me, Ee],
              [Le, Xe]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [xe, [me, Ze],
              [Le, de]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [xe, /(.+)/g, "Fire Phone $1"],
              [me, Ze],
              [Le, Xe]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [xe, me, [Le, de]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [xe, [me, ze],
              [Le, Xe]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [xe, [me, Ke],
              [Le, de]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [xe, [me, Ke],
              [Le, Xe]
            ],
            [/(nexus 9)/i],
            [xe, [me, "HTC"],
              [Le, de]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [me, [xe, /_/g, " "],
              [Le, Xe]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [xe, [me, "TCL"],
              [Le, de]
            ],
            [/(itel) ((\w+))/i],
            [
              [me, be], xe, [Le, NP, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [xe, [me, "Acer"],
              [Le, de]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [xe, [me, "Meizu"],
              [Le, Xe]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [xe, [me, "Ulefone"],
              [Le, Xe]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [xe, [me, "Energizer"],
              [Le, Xe]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [xe, [me, "Cat"],
              [Le, Xe]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [xe, [me, "Smartfren"],
              [Le, Xe]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [xe, [me, "Nothing"],
              [Le, Xe]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [xe, [me, "Archos"],
              [Le, de]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [xe, [me, "Archos"],
              [Le, Xe]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [me, xe, [Le, de]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [me, xe, [Le, Xe]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [me, xe, [Le, de]],
            [/(surface duo)/i],
            [xe, [me, ne],
              [Le, de]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [xe, [me, "Fairphone"],
              [Le, Xe]
            ],
            [/(u304aa)/i],
            [xe, [me, "AT&T"],
              [Le, Xe]
            ],
            [/\bsie-(\w*)/i],
            [xe, [me, "Siemens"],
              [Le, Xe]
            ],
            [/\b(rct\w+) b/i],
            [xe, [me, "RCA"],
              [Le, de]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [xe, [me, "Dell"],
              [Le, de]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [xe, [me, "Verizon"],
              [Le, de]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [xe, [me, "Barnes & Noble"],
              [Le, de]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [xe, [me, "NuVision"],
              [Le, de]
            ],
            [/\b(k88) b/i],
            [xe, [me, "ZTE"],
              [Le, de]
            ],
            [/\b(nx\d{3}j) b/i],
            [xe, [me, "ZTE"],
              [Le, Xe]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [xe, [me, "Swiss"],
              [Le, Xe]
            ],
            [/\b(zur\d{3}) b/i],
            [xe, [me, "Swiss"],
              [Le, de]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [xe, [me, "Zeki"],
              [Le, de]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [me, "Dragon Touch"], xe, [Le, de]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [xe, [me, "Insignia"],
              [Le, de]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [xe, [me, "NextBook"],
              [Le, de]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [me, "Voice"], xe, [Le, Xe]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [me, "LvTel"], xe, [Le, Xe]
            ],
            [/\b(ph-1) /i],
            [xe, [me, "Essential"],
              [Le, Xe]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [xe, [me, "Envizen"],
              [Le, de]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [xe, [me, "MachSpeed"],
              [Le, de]
            ],
            [/\btu_(1491) b/i],
            [xe, [me, "Rotor"],
              [Le, de]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [xe, [me, we],
              [Le, de]
            ],
            [/(sprint) (\w+)/i],
            [me, xe, [Le, Xe]],
            [/(kin\.[onetw]{3})/i],
            [
              [xe, /\./g, " "],
              [me, ne],
              [Le, Xe]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [xe, [me, Ce],
              [Le, de]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [xe, [me, Ce],
              [Le, Xe]
            ],
            [/smart-tv.+(samsung)/i],
            [me, [Le, Ve]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [xe, /^/, "SmartTV"],
              [me, ge],
              [Le, Ve]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [me, Ae],
              [Le, Ve]
            ],
            [/(apple) ?tv/i],
            [me, [xe, je + " TV"],
              [Le, Ve]
            ],
            [/crkey/i],
            [
              [xe, ke + "cast"],
              [me, Je],
              [Le, Ve]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [xe, [me, Ze],
              [Le, Ve]
            ],
            [/(shield \w+ tv)/i],
            [xe, [me, we],
              [Le, Ve]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [xe, [me, Ge],
              [Le, Ve]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [xe, [me, re],
              [Le, Ve]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [xe, [me, Be],
              [Le, Ve]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [me, xe, [Le, Ve]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [me, eP],
              [xe, eP],
              [Le, Ve]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [xe, [Le, Ve]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Le, Ve]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [me, xe, [Le, He]],
            [/droid.+; (shield)( bui|\))/i],
            [xe, [me, we],
              [Le, He]
            ],
            [/(playstation \w+)/i],
            [xe, [me, re],
              [Le, He]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [xe, [me, ne],
              [Le, He]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [xe, [me, ge],
              [Le, Fe]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [me, xe, [Le, Fe]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [xe, [me, oe],
              [Le, Fe]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [xe, [me, je],
              [Le, Fe]
            ],
            [/(opwwe\d{3})/i],
            [xe, [me, Ee],
              [Le, Fe]
            ],
            [/(moto 360)/i],
            [xe, [me, Ue],
              [Le, Fe]
            ],
            [/(smartwatch 3)/i],
            [xe, [me, re],
              [Le, Fe]
            ],
            [/(g watch r)/i],
            [xe, [me, Ae],
              [Le, Fe]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [xe, [me, Ce],
              [Le, Fe]
            ],
            [/droid.+; (glass) \d/i],
            [xe, [me, Je],
              [Le, Fe]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [me, xe, [Le, Fe]],
            [/; (quest( \d| pro)?)/i],
            [xe, [me, fe],
              [Le, Fe]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [me, [Le, Se]],
            [/(aeobc)\b/i],
            [xe, [me, Ze],
              [Le, Se]
            ],
            [/(homepod).+mac os/i],
            [xe, [me, je],
              [Le, Se]
            ],
            [/windows iot/i],
            [
              [Le, Se]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [xe, [Le, Xe]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [xe, [Le, de]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Le, de]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Le, Xe]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [xe, [me, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [he, [Re, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Re, he],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [he, [Re, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Re, he],
            [/ladybird\//i],
            [
              [Re, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [he, Re]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Re, he],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Re, [he, NP, MP]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [he, NP, MP],
              [Re, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [he, /_/g, "."],
              [Re, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Re, ie],
              [he, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [he, Re],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Re, /(.+)/, "$1 Touch"], he
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Re, he],
            [/\(bb(10);/i],
            [he, [Re, ze]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [he, [Re, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [he, [Re, De + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [he, [Re, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [he, [Re, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [he, [Re, ke + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Re, Ie], he
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Re, he],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Re, "Solaris"], he
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Re, he]
          ]
        },
        yP = function(ee, Pe) {
          if (typeof ee === le && (Pe = ee, ee = ye), !(this instanceof yP)) return new yP(ee, Pe).getResult();
          var Ne = typeof qe !== te && qe.navigator ? qe.navigator : ye,
            Me = ee || (Ne && Ne.userAgent ? Ne.userAgent : ""),
            He = Ne && Ne.userAgentData ? Ne.userAgentData : ye,
            Ve = Pe ? function(ee, Pe) {
              var Ne = {};
              for (var Me in ee) Pe[Me] && Pe[Me].length % 2 === 0 ? Ne[Me] = Pe[Me].concat(ee[Me]) : Ne[Me] = ee[Me];
              return Ne
            }(qP, Pe) : qP,
            Fe = Ne && Ne.userAgent == Me;
          return this.getBrowser = function() {
            var ee, Pe = {};
            return Pe[Re] = ye, Pe[he] = ye, PP.call(Pe, Me, Ve.browser), Pe[Qe] = typeof(ee = Pe[he]) === se ? ee.replace(/[^\d\.]/g, "").split(".")[0] : ye, Fe && Ne && Ne.brave && typeof Ne.brave.isBrave == Ye && (Pe[Re] = "Brave"), Pe
          }, this.getCPU = function() {
            var ee = {};
            return ee[ue] = ye, PP.call(ee, Me, Ve.cpu), ee
          }, this.getDevice = function() {
            var ee = {};
            return ee[me] = ye, ee[xe] = ye, ee[Le] = ye, PP.call(ee, Me, Ve.device), Fe && !ee[Le] && He && He.mobile && (ee[Le] = Xe), Fe && "Macintosh" == ee[xe] && Ne && typeof Ne.standalone !== te && Ne.maxTouchPoints && Ne.maxTouchPoints > 2 && (ee[xe] = "iPad", ee[Le] = de), ee
          }, this.IH = function() {
            var ee = {};
            return ee[Re] = ye, ee[he] = ye, PP.call(ee, Me, Ve.engine), ee
          }, this.getOS = function() {
            var ee = {};
            return ee[Re] = ye, ee[he] = ye, PP.call(ee, Me, Ve.os), Fe && !ee[Re] && He && He.platform && "Unknown" != He.platform && (ee[Re] = He.platform.replace(/chrome os/i, Ie).replace(/macos/i, ie)), ee
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.IH(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Me
          }, this.setUA = function(ee) {
            return Me = typeof ee === se && ee.length > 500 ? eP(ee, 500) : ee, this
          }, this.setUA(Me), this
        };
      yP.VERSION = "1.0.41", yP.BROWSER = ce([Re, he, Qe]), yP.CPU = ce([ue]), yP.DEVICE = ce([xe, me, Le, He, Xe, Ve, de, Fe, Se]), yP.ENGINE = yP.OS = ce([Re, he]), typeof Pe !== te ? (ee.exports && (Pe = ee.exports = yP), Pe.UAParser = yP) : Ne.amdO ? (Me = function() {
        return yP
      }.call(Pe, Ne, Pe, ee)) === ye || (ee.exports = Me) : typeof qe !== te && (qe.UAParser = yP);
      var YP = typeof qe !== te && (qe.jQuery || qe.Zepto);
      if (YP && !YP.ua) {
        var tP = new yP;
        YP.ua = tP.getResult(), YP.ua.get = function() {
          return tP.getUA()
        }, YP.ua.set = function(ee) {
          tP.setUA(ee);
          var Pe = tP.getResult();
          for (var Ne in Pe) YP.ua[Ne] = Pe[Ne]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);