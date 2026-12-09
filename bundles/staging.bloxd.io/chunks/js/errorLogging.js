export const id = 41;
export const ids = [41];
export const modules = {
  8719: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BaseExtension: () => ej,
      BaseInstrumentation: () => Qj,
      BaseTransport: () => uM,
      CSPInstrumentation: () => GM,
      ConsoleInstrumentation: () => Tj,
      ConsoleTransport: () => ja,
      EVENT_CLICK: () => pQ,
      EVENT_NAVIGATION: () => cQ,
      EVENT_ROUTE_CHANGE: () => gQ,
      EVENT_SESSION_EXTEND: () => GQ,
      EVENT_SESSION_RESUME: () => hQ,
      EVENT_SESSION_START: () => SQ,
      EVENT_VIEW_CHANGED: () => vQ,
      ErrorsInstrumentation: () => qj,
      FetchTransport: () => ca,
      InternalLoggerLevel: () => kQ,
      LogLevel: () => pj,
      MAX_SESSION_PERSISTENCE_TIME: () => Ye,
      NavigationInstrumentation: () => HM,
      Observable: () => mj,
      PerformanceInstrumentation: () => Xl,
      PersistentSessionsManager: () => CQ,
      SESSION_EXPIRATION_TIME: () => ae,
      SESSION_INACTIVITY_TIME: () => Re,
      STORAGE_KEY: () => Me,
      SessionInstrumentation: () => lj,
      TransportItemType: () => ZM,
      UserActionInstrumentation: () => hM,
      UserActionState: () => wM,
      VERSION: () => jj,
      ViewInstrumentation: () => Wj,
      VolatileSessionsManager: () => yQ,
      WebVitalsInstrumentation: () => Ul,
      allLogLevels: () => vj,
      browserMeta: () => XM,
      buildStackFrame: () => Mj,
      captureMetas: () => Wa,
      createInternalLogger: () => Fa,
      createPromiseBuffer: () => ia,
      createSession: () => EM,
      deepEqual: () => mQ,
      defaultEventDomain: () => le,
      defaultExceptionType: () => Fj,
      defaultGlobalObjectKey: () => ga,
      defaultInternalLoggerLevel: () => XQ,
      defaultLogLevel: () => cj,
      faro: () => fe,
      genShortID: () => PQ,
      getCurrentTimestamp: () => wQ,
      getDataFromSafariExtensions: () => ij,
      getIgnoreUrls: () => xe,
      getInternalFaroFromGlobalObject: () => ie,
      getStackFramesFromError: () => wj,
      getTransportBody: () => Qa,
      getUrlFromResource: () => Ve,
      getWebInstrumentations: () => sM,
      globalObject: () => oe,
      initializeFaro: () => ua,
      internalGlobalObjectKey: () => Ke,
      isArray: () => ze,
      isBoolean: () => Fe,
      isDomError: () => Ie,
      isDomException: () => He,
      isElement: () => be,
      isElementDefined: () => se,
      LK: () => Xe,
      isError: () => Ce,
      isErrorDefined: () => We,
      isErrorEvent: () => ye,
      isEvent: () => Je,
      isEventDefined: () => qe,
      isFunction: () => Be,
      isInstanceOf: () => pe,
      isInt: () => Ge,
      isInternalFaroOnGlobalObject: () => we,
      isMap: () => ke,
      isMapDefined: () => de,
      isNull: () => ve,
      isNumber: () => he,
      isObject: () => te,
      isPrimitive: () => Ue,
      isRegExp: () => Le,
      isString: () => Se,
      isSymbol: () => ge,
      isSyntheticEvent: () => Oe,
      isThenable: () => Te,
      isToString: () => me,
      isTypeof: () => Pe,
      isUndefined: () => ce,
      makeCoreConfig: () => za,
      noop: () => dQ,
      osMeta: () => xM,
      parseStacktrace: () => fj,
      sdkMeta: () => VM,
      setInternalFaroOnGlobalObject: () => Ae,
      transportItemTypeToBodyKey: () => DM,
      unknownString: () => Jj,
      userActionDataAttribute: () => xl,
      userActionTimeoutDataAttribute: () => El
    });
    const le = "browser",
      Me = "com.grafana.faro.session",
      ae = 144e5,
      Re = 9e5,
      ne = 1e3,
      Ye = Re,
      re = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Ye
      };
    const oe = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof je.g ? je.g : "undefined" !== typeof self ? self : void 0;
    const Ke = "_faroInternal";

    function ie() {
      return oe[Ke]
    }

    function Ae(ee) {
      ee.config.isolate ? ee.internalLogger.debug("Skipping registering internal Faro instance on global object") : (ee.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(oe, Ke, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: ee
      }))
    }

    function we() {
      return Ke in oe
    }
    let fe = {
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

    function Ne(ee, Qe, je, le, Me, ae, Re) {
      return Qe.debug("Initializing Faro"), fe = {
          api: ae,
          config: je,
          instrumentations: Re,
          internalLogger: Qe,
          metas: le,
          pause: Me.pause,
          transports: Me,
          unpatchedConsole: ee,
          unpause: Me.unpause
        }, Ae(fe),
        function(ee) {
          if (ee.config.preventGlobalExposure) ee.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (ee.internalLogger.debug(`Registering public faro reference in the global scope using "${ee.config.globalObjectKey}" key`), ee.config.globalObjectKey in oe) return void ee.internalLogger.warn(`Skipping global registration due to key "${ee.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(oe, ee.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: ee
            })
          }
        }(fe), fe
    }

    function Pe(ee, Qe) {
      return typeof ee === Qe
    }

    function me(ee, Qe) {
      return Object.prototype.toString.call(ee) === `[object ${Qe}]`
    }

    function pe(ee, Qe) {
      try {
        return ee instanceof Qe
      } catch (je) {
        return !1
      }
    }
    const ce = ee => Pe(ee, "undefined"),
      ve = ee => Pe(ee, "null"),
      Se = ee => Pe(ee, "string"),
      he = ee => Pe(ee, "number") && !isNaN(ee) || Pe(ee, "bigint"),
      Ge = ee => he(ee) && Number.isInteger(ee),
      Fe = ee => Pe(ee, "boolean"),
      ge = ee => Pe(ee, "symbol"),
      te = ee => !ve(ee) && Pe(ee, "object"),
      Be = ee => Pe(ee, "function"),
      ze = ee => me(ee, "Array"),
      Le = ee => me(ee, "RegExp"),
      Te = ee => Be(null === ee || void 0 === ee ? void 0 : ee.then),
      Ue = ee => !te(ee) && !Be(ee),
      qe = "undefined" !== typeof Event,
      Je = ee => qe && pe(ee, Event),
      We = "undefined" !== typeof Error,
      Ce = ee => We && pe(ee, Error),
      ye = ee => me(ee, "ErrorEvent"),
      Ie = ee => me(ee, "DOMError"),
      He = ee => me(ee, "DOMException"),
      se = "undefined" !== typeof Element,
      be = ee => se && pe(ee, Element),
      de = "undefined" !== typeof Map,
      ke = ee => de && pe(ee, Map),
      Oe = ee => te(ee) && "nativeEvent" in ee && "preventDefault" in ee && "stopPropagation" in ee;

    function Xe(ee) {
      return null == ee || (ze(ee) || Se(ee) ? 0 === ee.length : !!te(ee) && 0 === Object.keys(ee).length)
    }

    function xe() {
      return fe.transports.transports.flatMap((ee => ee.getIgnoreUrls()))
    }

    function Ee() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return xe().some((Qe => ee && null != ee.match(Qe)))
    }

    function Ve(ee) {
      return Se(ee) ? ee : ee instanceof URL ? ee.href : !Xe(ee) && Be(null === ee || void 0 === ee ? void 0 : ee.toString) ? ee.toString() : void 0
    }
    const ue = "sessionStorage",
      Ze = "localStorage";

    function De(ee) {
      try {
        let Qe;
        Qe = window[ee];
        const je = "__faro_storage_test__";
        return Qe.setItem(je, je), Qe.removeItem(je), !0
      } catch (je) {
        var Qe;
        return null === (Qe = fe.internalLogger) || void 0 === Qe || Qe.info(`Web storage of type ${ee} is not available. Reason: ${je}`), !1
      }
    }

    function eQ(ee, Qe) {
      return aQ(Qe) ? window[Qe].getItem(ee) : null
    }

    function QQ(ee, Qe, je) {
      if (aQ(je)) try {
        window[je].setItem(ee, Qe)
      } catch (le) {}
    }

    function jQ(ee, Qe) {
      aQ(Qe) && window[Qe].removeItem(ee)
    }
    const lQ = De(Ze),
      MQ = De(ue);

    function aQ(ee) {
      return ee === Ze ? lQ : ee === ue && MQ
    }

    function RQ(ee) {
      return RQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, RQ(ee)
    }

    function nQ(ee) {
      var Qe = function(ee, Qe) {
        if ("object" != RQ(ee) || !ee) return ee;
        var je = ee[Symbol.toPrimitive];
        if (void 0 !== je) {
          var le = je.call(ee, Qe || "default");
          if ("object" != RQ(le)) return le;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == RQ(Qe) ? Qe : Qe + ""
    }

    function YQ(ee, Qe, je) {
      return (Qe = nQ(Qe)) in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function rQ(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function oQ(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? rQ(Object(je), !0).forEach((function(Qe) {
          YQ(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : rQ(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }

    function KQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
      var Qe, je, le;
      const Me = ee.config.sessionTracking,
        ae = null !== (Qe = null !== (je = null === Me || void 0 === Me || null === (le = Me.sampler) || void 0 === le ? void 0 : le.call(Me, {
          metas: ee.metas.value
        })) && void 0 !== je ? je : null === Me || void 0 === Me ? void 0 : Me.samplingRate) && void 0 !== Qe ? Qe : 1,
        Re = "number" === typeof ae ? function(ee) {
          return Math.min(1, Math.max(0, ee))
        }(ae) : 0;
      if (!(Re > 0)) return !1;
      if (1 === Re) return !0;
      try {
        const ee = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === ee || void 0 === ee ? void 0 : ee.getRandomValues)) {
          const Qe = new Uint32Array(1);
          return ee.getRandomValues(Qe), Qe[0] / Math.pow(2, 32) < Re
        }
      } catch (ne) {}
      return Math.random() < Re
    }

    function iQ() {
      return Date.now()
    }

    function AQ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function wQ() {
      return (new Date).toISOString()
    }

    function fQ(ee) {
      return new Date(ee).toISOString()
    }
    const NQ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function PQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Qe = new Uint32Array(ee),
        je = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === je || void 0 === je ? void 0 : je.getRandomValues) je.getRandomValues(Qe);
      else
        for (let Me = 0; Me < ee; Me++) Qe[Me] = Math.floor(4294967296 * Math.random());
      let le = "";
      for (let Me = 0; Me < ee; Me++) le += NQ[Qe[Me] % 59];
      return le
    }

    function mQ(ee, Qe) {
      if (ee === Qe) return !0;
      if (Pe(ee, "number") && isNaN(ee)) return Pe(Qe, "number") && isNaN(Qe);
      const je = ze(ee),
        le = ze(Qe);
      if (je !== le) return !1;
      if (je && le) {
        const je = ee.length;
        if (je !== Qe.length) return !1;
        for (let le = je; 0 !== le--;)
          if (!mQ(ee[le], Qe[le])) return !1;
        return !0
      }
      const Me = te(ee),
        ae = te(Qe);
      if (Me !== ae) return !1;
      if (ee && Qe && Me && ae) {
        const je = Object.keys(ee),
          le = Object.keys(Qe);
        if (je.length !== le.length) return !1;
        for (let ee of je)
          if (!le.includes(ee)) return !1;
        for (let Me of je)
          if (!mQ(ee[Me], Qe[Me])) return !1;
        return !0
      }
      return !1
    }
    const pQ = "click",
      cQ = "navigation",
      vQ = "view_changed",
      SQ = "session_start",
      hQ = "session_resume",
      GQ = "session_extend",
      FQ = "service_name_override",
      gQ = "route_change";

    function tQ() {
      let {
        sessionId: ee,
        started: Qe,
        lastActivity: je,
        isSampled: le = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
      var ae;
      const Re = iQ(),
        ne = null === (ae = Me.config) || void 0 === ae || null === (ae = ae.sessionTracking) || void 0 === ae ? void 0 : ae.generateSessionId;
      return null == ee && (ee = "function" === typeof ne ? ne() : PQ()), {
        sessionId: ee,
        lastActivity: null !== je && void 0 !== je ? je : Re,
        started: null !== Qe && void 0 !== Qe ? Qe : Re,
        isSampled: le
      }
    }

    function BQ(ee) {
      if (null == ee) return !1;
      const Qe = iQ();
      return Qe - ee.started < 144e5 && Qe - ee.lastActivity < Re
    }

    function zQ(ee) {
      let {
        fetchUserSession: Qe,
        storeUserSession: je,
        adoptSession: le,
        updateInterval: Me = 0
      } = ee, ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe, Ye = 0;
      return function() {
        let {
          forceSessionExtend: ee = !1,
          refreshActivity: re = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var oe, Ke;
        if (!Qe || !je) return;
        const ie = iQ();
        if (!ee && ie < Ye && Ye - ie <= Me) return;
        const Ae = ne.config.sessionTracking,
          we = null === Ae || void 0 === Ae ? void 0 : Ae.persistent;
        if (we && !lQ || !we && !MQ) return;
        const fe = Qe();
        if (Ye = Math.min(ie + Me, (null !== (oe = null === fe || void 0 === fe ? void 0 : fe.started) && void 0 !== oe ? oe : ie) + ae, (null !== (Ke = null === fe || void 0 === fe ? void 0 : fe.lastActivity) && void 0 !== Ke ? Ke : ie) + Re), !1 === ee && BQ(fe)) {
          var Ne;
          re && je(oQ(oQ({}, fe), {}, {
            lastActivity: ie
          }));
          const ee = null === (Ne = ne.metas.value.session) || void 0 === Ne ? void 0 : Ne.id;
          null != le && null != fe.sessionMeta && fe.sessionId !== ee && le(fe.sessionMeta)
        } else {
          var Pe, me, pe;
          let ee = TQ(tQ({
            isSampled: KQ(ne)
          }, ne), fe, ne);
          Ye = ie + Me, je(ee), null === (Pe = ne.api) || void 0 === Pe || Pe.setSession(ee.sessionMeta), null === Ae || void 0 === Ae || null === (me = Ae.onSessionChange) || void 0 === me || me.call(Ae, null !== (pe = null === fe || void 0 === fe ? void 0 : fe.sessionMeta) && void 0 !== pe ? pe : null, ee.sessionMeta)
        }
      }
    }

    function LQ(ee) {
      let Qe, {
          fetchUserSession: je,
          storeUserSession: le,
          updateInterval: Me = 0
        } = ee,
        ae = 0;
      return ee => {
        const Re = iQ();
        if (ee === Qe && Re < ae && ae - Re <= Me) return;
        Qe = ee, ae = Re + Me;
        const ne = je();
        (null === ne || void 0 === ne ? void 0 : ne.sessionId) === ee && BQ(ne) && le(oQ(oQ({}, ne), {}, {
          lastActivity: Re
        }))
      }
    }

    function TQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe;
      var le, Me, ae, Re, ne, Ye;
      const re = oQ(oQ({}, ee), {}, {
          sessionMeta: {
            id: ee.sessionId,
            attributes: qQ(oQ(oQ(oQ({}, null === (le = je.config.sessionTracking) || void 0 === le || null === (le = le.session) || void 0 === le ? void 0 : le.attributes), null !== (Me = null === (ae = je.metas.value.session) || void 0 === ae ? void 0 : ae.attributes) && void 0 !== Me ? Me : {}), {}, {
              isSampled: ee.isSampled.toString()
            }))
          }
        }),
        oe = null !== (Re = null === (ne = je.metas.value.session) || void 0 === ne ? void 0 : ne.overrides) && void 0 !== Re ? Re : null === Qe || void 0 === Qe || null === (Ye = Qe.sessionMeta) || void 0 === Ye ? void 0 : Ye.overrides;
      Xe(oe) || (re.sessionMeta.overrides = oe);
      const Ke = null === Qe || void 0 === Qe ? void 0 : Qe.sessionId;
      return null != Ke && (re.sessionMeta.attributes.previousSession = Ke), re
    }

    function UQ(ee) {
      let {
        fetchUserSession: Qe,
        storeUserSession: je
      } = ee, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe, Me = !1;
      return function(ee) {
        if (Me) return;
        const ae = ee.session,
          Re = Qe();
        let ne = null === ae || void 0 === ae ? void 0 : ae.id;
        const Ye = null === ae || void 0 === ae ? void 0 : ae.attributes,
          re = null === ae || void 0 === ae ? void 0 : ae.overrides,
          oe = null === Re || void 0 === Re ? void 0 : Re.sessionMeta,
          Ke = null === oe || void 0 === oe ? void 0 : oe.overrides,
          ie = !!re && !mQ(re, Ke),
          Ae = !!Ye && !mQ(Ye, null === oe || void 0 === oe ? void 0 : oe.attributes);
        if (ae && ne !== (null === Re || void 0 === Re ? void 0 : Re.sessionId) || Ae || ie) {
          var we, fe;
          const ee = null != Re && ne === Re.sessionId,
            Qe = TQ(ee ? Re : tQ({
              sessionId: ne,
              isSampled: KQ(le)
            }, le), Re, le),
            ae = null === Re || void 0 === Re || null === (we = Re.sessionMeta) || void 0 === we || null === (we = we.attributes) || void 0 === we ? void 0 : we.previousSession;
          ee && null != ae && ae !== Qe.sessionId && (Qe.sessionMeta.attributes.previousSession = ae), (null === (fe = Qe.sessionMeta.attributes) || void 0 === fe ? void 0 : fe.previousSession) === Qe.sessionId && delete Qe.sessionMeta.attributes.previousSession, je(Qe),
            function(ee, Qe) {
              let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Me, ae, Re;
              if (!Qe) return;
              const ne = je.serviceName,
                Ye = null !== (Me = null !== (ae = le.serviceName) && void 0 !== ae ? ae : null === (Re = ee.metas.value.app) || void 0 === Re ? void 0 : Re.name) && void 0 !== Me ? Me : "";
              ne && ne !== Ye && ee.api.pushEvent(FQ, {
                serviceName: ne,
                previousServiceName: Ye
              })
            }(le, ie, re, Ke), Me = !0;
          try {
            le.api.setSession(Qe.sessionMeta)
          } finally {
            Me = !1
          }
        }
      }
    }

    function qQ(ee) {
      const Qe = {};
      for (const je of Object.keys(ee)) {
        const le = ee[je];
        void 0 !== le && (Qe[je] = le)
      }
      return Qe
    }

    function JQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== ee && void 0 !== ee ? ee : {}, function() {
        const ee = new WeakSet;
        return function(Qe, je) {
          if (te(je) && null !== je) {
            if (ee.has(je)) return null;
            ee.add(je)
          }
          return je
        }
      }())
    }

    function WQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qe = {};
      for (const [je, le] of Object.entries(ee)) Qe[je] = te(le) && null !== le ? JQ(le) : String(le);
      return Qe
    }
    var CQ = class ee {
      constructor() {
        var Qe = this;
        let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
        this.context = je, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = ee => {
          this.adopting = !0;
          try {
            var Qe;
            null === (Qe = this.context.api) || void 0 === Qe || Qe.setSession(ee)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Qe.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = LQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: ne
        }), this.updateUserSession = zQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: ne
        }, je), this.init()
      }
      static removeUserSession() {
        jQ(Me, ee.storageTypeLocal)
      }
      static storeUserSession(Qe) {
        QQ(Me, JQ(Qe), ee.storageTypeLocal)
      }
      static fetchUserSession() {
        const Qe = eQ(Me, ee.storageTypeLocal);
        return Qe ? JSON.parse(Qe) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Qe = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Qe && this.recordActivity(Qe)
          }
        })), this.context.metas.addListener(UQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    CQ.storageTypeLocal = Ze;
    var yQ = class ee {
      constructor() {
        var Qe = this;
        let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
        this.context = je, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: ee = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Qe.updateUserSession({
            refreshActivity: ee
          })
        }, this.recordActivity = LQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: ne
        }), this.updateUserSession = zQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession,
          updateInterval: ne
        }, je), this.init()
      }
      static removeUserSession() {
        jQ(Me, ee.storageTypeSession)
      }
      static storeUserSession(Qe) {
        QQ(Me, JQ(Qe), ee.storageTypeSession)
      }
      static fetchUserSession() {
        const Qe = eQ(Me, ee.storageTypeSession);
        return Qe ? JSON.parse(Qe) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var ee;
            this.updateSession({
              refreshActivity: !1
            });
            const Qe = null === (ee = this.context.api) || void 0 === ee || null === (ee = ee.getSession()) || void 0 === ee ? void 0 : ee.id;
            Qe && this.recordActivity(Qe)
          }
        })), this.context.metas.addListener(UQ({
          fetchUserSession: ee.fetchUserSession,
          storeUserSession: ee.storeUserSession
        }, this.context))
      }
    };
    yQ.storageTypeSession = ue;
    const IQ = new WeakMap;

    function HQ(ee) {
      let Qe = IQ.get(ee);
      if (!Qe) {
        let je = [],
          le = [];
        Qe = {
          addSessionUpdateListener: ee => {
            je.push(ee)
          },
          removeSessionUpdateListener: ee => {
            je = je.filter((Qe => Qe !== ee))
          },
          notifySessionUpdate: ee => {
            je.forEach((Qe => Qe(ee)))
          },
          shouldCapture: () => le.every((ee => ee())),
          addCaptureFilter: ee => {
            le.push(ee)
          },
          removeCaptureFilter: ee => {
            le = le.filter((Qe => Qe !== ee))
          }
        }, IQ.set(ee, Qe)
      }
      return Qe
    }
    var sQ = class {
      constructor(ee, Qe, je) {
        this.metas = ee, this.transports = Qe, this.onActivate = je, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = ee => {
          var Qe, je, le;
          const Me = this.pending;
          var ae, Re;
          if ("overrides" === ee.type) return void(this.pending = {
            reset: null !== (ae = null === Me || void 0 === Me ? void 0 : Me.reset) && void 0 !== ae && ae,
            inheritOverrides: null === (Re = null === Me || void 0 === Me ? void 0 : Me.inheritOverrides) || void 0 === Re || Re,
            session: oQ(oQ({}, null === Me || void 0 === Me ? void 0 : Me.session), {}, {
              overrides: oQ(oQ({}, null === Me || void 0 === Me ? void 0 : Me.session.overrides), ee.overrides)
            })
          });
          const ne = ee.session,
            Ye = Xe(ne) || null != ne && "id" in ne && !ne.id,
            re = null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.overrides) && void 0 !== Qe ? Qe : null === Me || void 0 === Me ? void 0 : Me.session.overrides;
          this.pending = {
            reset: Ye || !(null === ne || void 0 === ne ? void 0 : ne.id) && null !== (je = null === Me || void 0 === Me ? void 0 : Me.reset) && void 0 !== je && je,
            inheritOverrides: !(!ee.overrides && void 0 !== (null === ne || void 0 === ne ? void 0 : ne.overrides)) && (null === (le = null === Me || void 0 === Me ? void 0 : Me.inheritOverrides) || void 0 === le || le),
            session: {
              id: null === ne || void 0 === ne ? void 0 : ne.id,
              attributes: (null === ne || void 0 === ne ? void 0 : ne.attributes) && oQ({}, ne.attributes),
              overrides: ee.overrides ? oQ(oQ({}, null === Me || void 0 === Me ? void 0 : Me.session.overrides), ee.overrides) : re && oQ({}, re)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var ee, Qe;
        this.waiting = !0, HQ(this.metas).addSessionUpdateListener(this.recordUpdate), HQ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (ee = (Qe = this.metas).addCaptureListener) || void 0 === ee || ee.call(Qe, this.activate), this.activate()
      }
      destroy() {
        var ee, Qe;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), HQ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (ee = (Qe = this.metas).removeCaptureListener) || void 0 === ee || ee.call(Qe, this.activate), HQ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function bQ(ee) {
      return (null === ee || void 0 === ee ? void 0 : ee.persistent) ? CQ : yQ
    }

    function dQ() {}
    let kQ = function(ee) {
      return ee[ee.OFF = 0] = "OFF", ee[ee.ERROR = 1] = "ERROR", ee[ee.WARN = 2] = "WARN", ee[ee.INFO = 3] = "INFO", ee[ee.VERBOSE = 4] = "VERBOSE", ee
    }({});
    const OQ = {
        debug: dQ,
        error: dQ,
        info: dQ,
        prefix: "Faro",
        warn: dQ
      },
      XQ = 1;

    function xQ(ee) {
      return xQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
        return typeof ee
      } : function(ee) {
        return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
      }, xQ(ee)
    }

    function EQ(ee) {
      var Qe = function(ee, Qe) {
        if ("object" != xQ(ee) || !ee) return ee;
        var je = ee[Symbol.toPrimitive];
        if (void 0 !== je) {
          var le = je.call(ee, Qe || "default");
          if ("object" != xQ(le)) return le;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Qe ? String : Number)(ee)
      }(ee, "string");
      return "symbol" == xQ(Qe) ? Qe : Qe + ""
    }

    function VQ(ee, Qe, je) {
      return (Qe = EQ(Qe)) in ee ? Object.defineProperty(ee, Qe, {
        value: je,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ee[Qe] = je, ee
    }

    function uQ(ee, Qe) {
      var je = Object.keys(ee);
      if (Object.getOwnPropertySymbols) {
        var le = Object.getOwnPropertySymbols(ee);
        Qe && (le = le.filter((function(Qe) {
          return Object.getOwnPropertyDescriptor(ee, Qe).enumerable
        }))), je.push.apply(je, le)
      }
      return je
    }

    function ZQ(ee) {
      for (var Qe = 1; Qe < arguments.length; Qe++) {
        var je = null != arguments[Qe] ? arguments[Qe] : {};
        Qe % 2 ? uQ(Object(je), !0).forEach((function(Qe) {
          VQ(ee, Qe, je[Qe])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(je)) : uQ(Object(je)).forEach((function(Qe) {
          Object.defineProperty(ee, Qe, Object.getOwnPropertyDescriptor(je, Qe))
        }))
      }
      return ee
    }
    const DQ = ZQ({}, console);
    var ej = class {
        constructor() {
          this.unpatchedConsole = DQ, this.internalLogger = OQ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.internalLogger.debug(`${this.name}\n`, ...Qe)
        }
        logInfo() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.internalLogger.info(`${this.name}\n`, ...Qe)
        }
        logWarn() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.internalLogger.warn(`${this.name}\n`, ...Qe)
        }
        logError() {
          for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
          this.internalLogger.error(`${this.name}\n`, ...Qe)
        }
      },
      Qj = class extends ej {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const jj = "2.12.1";
    var lj = class extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = jj, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(ee) {
        var Qe;
        const je = ee.session;
        if (je && je.id !== (null === (Qe = this.notifiedSession) || void 0 === Qe ? void 0 : Qe.id)) {
          var le;
          if (this.isAdoptingSession()) return void(this.notifiedSession = je);
          if (this.notifiedSession && this.notifiedSession.id === (null === (le = je.attributes) || void 0 === le ? void 0 : le.previousSession)) return this.api.pushEvent(GQ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = je);
          this.notifiedSession = je, this.api.pushEvent(SQ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(ee, Qe, je) {
        const le = null === je || void 0 === je ? void 0 : je.session;
        let Me, ae, Re = ee.fetchUserSession();
        if (Qe.persistent && Qe.maxSessionPersistenceTime && Re) {
          const ee = iQ();
          Re.lastActivity < ee - Qe.maxSessionPersistenceTime && (CQ.removeUserSession(), Re = null)
        }
        const ne = BQ(Re);
        if ((null === je || void 0 === je ? void 0 : je.reset) || !ne || (null === le || void 0 === le ? void 0 : le.id) && le.id !== (null === Re || void 0 === Re ? void 0 : Re.sessionId)) {
          var Ye, re, oe, Ke, ie, Ae;
          ae = tQ({
            sessionId: (null === je || void 0 === je ? void 0 : je.reset) ? void 0 : null !== (Ye = null === le || void 0 === le ? void 0 : le.id) && void 0 !== Ye ? Ye : null === (re = Qe.session) || void 0 === re ? void 0 : re.id,
            isSampled: KQ(this)
          }, this);
          const ee = ae.sessionId,
            we = je && ne ? null === Re || void 0 === Re || null === (oe = Re.sessionMeta) || void 0 === oe ? void 0 : oe.overrides : void 0,
            fe = we ? oQ(oQ({}, null === (Ke = Qe.session) || void 0 === Ke ? void 0 : Ke.overrides), we) : null === (ie = Qe.session) || void 0 === ie ? void 0 : ie.overrides;
          ae.sessionMeta = oQ({
            id: ee,
            attributes: oQ({
              isSampled: ae.isSampled.toString()
            }, null === (Ae = Qe.session) || void 0 === Ae ? void 0 : Ae.attributes)
          }, fe ? {
            overrides: fe
          } : {}), Me = SQ
        } else {
          var we, fe;
          const ee = null === Re || void 0 === Re ? void 0 : Re.sessionId;
          ae = tQ({
            sessionId: ee,
            isSampled: Re.isSampled || !1,
            started: null === Re || void 0 === Re ? void 0 : Re.started
          }, this);
          const je = null === Re || void 0 === Re ? void 0 : Re.sessionMeta,
            le = oQ(oQ({}, null === (we = Qe.session) || void 0 === we ? void 0 : we.overrides), null === je || void 0 === je ? void 0 : je.overrides);
          ae.sessionMeta = oQ(oQ({}, Qe.session), {}, {
            id: ee,
            attributes: oQ(oQ(oQ({}, null === (fe = Qe.session) || void 0 === fe ? void 0 : fe.attributes), null === je || void 0 === je ? void 0 : je.attributes), {}, {
              isSampled: ae.isSampled.toString()
            }),
            overrides: le
          }), Me = hQ
        }
        var Ne;
        if (le && (ae.sessionMeta = oQ(oQ({}, ae.sessionMeta), {}, {
            attributes: oQ(oQ(oQ({}, null === (Ne = ae.sessionMeta) || void 0 === Ne ? void 0 : Ne.attributes), le.attributes), {}, {
              isSampled: ae.isSampled.toString()
            })
          }), le.overrides)) {
          const ee = (null === je || void 0 === je ? void 0 : je.inheritOverrides) ? oQ(oQ({}, ae.sessionMeta.overrides), le.overrides) : le.overrides;
          Object.keys(ee).length > 0 ? ae.sessionMeta.overrides = ee : delete ae.sessionMeta.overrides
        }
        return {
          initialSession: ae,
          lifecycleType: Me
        }
      }
      registerBeforeSendHook(ee) {
        var Qe;
        this.beforeSendHook = Qe => {
          var je, le;
          const Me = null === (je = Qe.meta.session) || void 0 === je ? void 0 : je.id;
          Me && !this.transports.isPaused() && ee(Me);
          const ae = null === (le = Qe.meta.session) || void 0 === le ? void 0 : le.attributes;
          if (ae && "true" === (null === ae || void 0 === ae ? void 0 : ae.isSampled)) {
            var Re;
            let ee = JSON.parse(JSON.stringify(Qe));
            const je = null === (Re = ee.meta.session) || void 0 === Re ? void 0 : Re.attributes;
            var ne;
            if (null === je || void 0 === je || delete je.isSampled, 0 === Object.keys(null !== je && void 0 !== je ? je : {}).length) null === (ne = ee.meta.session) || void 0 === ne || delete ne.attributes;
            return ee
          }
          return null
        }, null === (Qe = this.transports) || void 0 === Qe || Qe.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var ee;
        this.logDebug("init session instrumentation");
        const Qe = document.prerendering;
        var je;
        if ((null === (ee = this.config.sessionTracking) || void 0 === ee ? void 0 : ee.enabled) && (Qe || this.prerenderSession)) return null !== (je = this.prerenderSession) && void 0 !== je || (this.prerenderSession = new sQ(this.metas, this.transports, (ee => {
          this.prerenderSession = void 0, this.initializeSession(ee)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(ee) {
        const Qe = this.config.sessionTracking;
        if (null === Qe || void 0 === Qe ? void 0 : Qe.enabled) {
          var je, le;
          const Me = bQ(Qe),
            ae = new Me(this);
          this.isAdoptingSession = ae.isAdopting, this.registerBeforeSendHook(ae.recordActivity);
          const {
            initialSession: Re,
            lifecycleType: ne
          } = this.createInitialSession(Me, Qe, ee);
          Me.storeUserSession(Re);
          const Ye = Re.sessionMeta;
          this.notifiedSession = Ye, this.api.setSession(Ye), this.captureListener = () => {
            this.transports.isPaused() || ae.updateSession({
              refreshActivity: !1
            })
          }, null === (je = (le = this.metas).addCaptureListener) || void 0 === je || je.call(le, this.captureListener), ne === SQ && this.api.pushEvent(SQ, {}, void 0, {
            skipDedupe: !0
          }), ne === hQ && this.api.pushEvent(hQ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var ee, Qe, je;
        (null === (ee = this.prerenderSession) || void 0 === ee || ee.destroy(), this.captureListener) && (null === (Qe = (je = this.metas).removeCaptureListener) || void 0 === Qe || Qe.call(je, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Mj(ee, Qe, je, le) {
      const Me = {
        filename: ee || document.location.href,
        function: Qe || "?"
      };
      return void 0 !== je && (Me.lineno = je), void 0 !== le && (Me.colno = le), Me
    }
    const aj = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Rj = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      nj = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Yj = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      rj = "safari-extension",
      oj = "safari-web-extension",
      Kj = /Minified React error #\d+;/i;

    function ij(ee, Qe) {
      const je = null === ee || void 0 === ee ? void 0 : ee.includes(rj),
        le = !je && (null === ee || void 0 === ee ? void 0 : ee.includes("safari-web-extension"));
      return je || le ? [(null === ee || void 0 === ee ? void 0 : ee.includes("@")) ? ee.split("@")[0] : ee, je ? `${rj}:${Qe}` : `${oj}:${Qe}`] : [ee, Qe]
    }
    const Aj = 1024;

    function wj(ee) {
      let Qe = [];
      ee.stacktrace ? Qe = ee.stacktrace.split("\n").filter(((ee, Qe) => Qe % 2 === 0)) : ee.stack && (Qe = ee.stack.split("\n"));
      const je = Qe.reduce(((Qe, je, le) => {
        if (je.length > Aj) return Qe;
        let Me, ae, Re, ne, Ye;
        if (Me = aj.exec(je)) {
          if (ae = Me[1], Re = Me[2], ne = Me[3], Ye = Me[4], null === Re || void 0 === Re ? void 0 : Re.startsWith("eval")) {
            const ee = Rj.exec(Re);
            ee && (Re = ee[1], ne = ee[2], Ye = ee[3])
          }
          Re = (null === Re || void 0 === Re ? void 0 : Re.startsWith("address at ")) ? Re.substring(11) : Re, [ae, Re] = ij(ae, Re)
        } else if (Me = nj.exec(je)) {
          if (ae = Me[1], Re = Me[3], ne = Me[4], Ye = Me[5], Re && Re.includes(" > eval")) {
            const ee = Yj.exec(Re);
            ee && (ae = ae || "eval", Re = ee[1], ne = ee[2])
          } else 0 === le && !Ye && he(ee.columnNumber) && (Ye = String(ee.columnNumber + 1));
          [ae, Re] = ij(ae, Re)
        }
        return (Re || ae) && Qe.push(Mj(Re, ae, ne ? Number(ne) : void 0, Ye ? Number(Ye) : void 0)), Qe
      }), []);
      return Kj.test(ee.message) ? je.slice(1) : je
    }

    function fj(ee) {
      return {
        frames: wj(ee)
      }
    }
    const Nj = "http-request-start",
      Pj = "http-request-end";
    var mj = class ee {
      constructor() {
        this.subscribers = []
      }
      subscribe(ee) {
        return this.subscribers.push(ee), {
          unsubscribe: () => this.unsubscribe(ee)
        }
      }
      unsubscribe(ee) {
        this.subscribers = this.subscribers.filter((Qe => Qe !== ee))
      }
      notify(ee) {
        this.subscribers.forEach((Qe => Qe(ee)))
      }
      first() {
        const Qe = new ee,
          je = ee => {
            Qe.notify(ee), le.unsubscribe()
          },
          le = this.subscribe(je),
          Me = Qe.unsubscribe.bind(Qe);
        return this.withUnsubscribeOverride(Qe, Me, je)
      }
      takeWhile(Qe) {
        const je = new ee,
          le = ee => {
            Qe(ee) ? je.notify(ee) : je.unsubscribe(le)
          };
        this.subscribe(le);
        const Me = je.unsubscribe.bind(je);
        return this.withUnsubscribeOverride(je, Me, le)
      }
      filter(Qe) {
        const je = new ee,
          le = ee => {
            Qe(ee) && je.notify(ee)
          };
        this.subscribe(le);
        const Me = je.unsubscribe.bind(je);
        return this.withUnsubscribeOverride(je, Me, le)
      }
      merge() {
        const Qe = new ee,
          je = [];
        for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
        Me.forEach((ee => {
          const le = ee.subscribe((ee => {
            Qe.notify(ee)
          }));
          je.push(le)
        }));
        const Re = Qe.unsubscribeAll.bind(Qe);
        return Qe.unsubscribe = () => {
          je.forEach((ee => ee.unsubscribe())), Re()
        }, Qe
      }
      withUnsubscribeOverride(ee, Qe, je) {
        return ee.unsubscribe = ee => {
          Qe(ee), this.unsubscribe(je)
        }, ee
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let pj = function(ee) {
      return ee.TRACE = "trace", ee.DEBUG = "debug", ee.INFO = "info", ee.LOG = "log", ee.WARN = "warn", ee.ERROR = "error", ee
    }({});
    const cj = "log",
      vj = ["trace", "debug", "info", "log", "warn", "error"];
    let Sj, hj = !1;
    const Gj = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Fj = "Error",
      gj = ee => ee.map((ee => te(ee) ? JQ(ee) : String(ee))).join(" ");

    function tj(ee) {
      let Qe, je, le, Me, ae = [];
      if (ye(ee) && ee.error) Qe = ee.error.message, je = ee.error.name, ae = wj(ee.error);
      else if ((le = Ie(ee)) || He(ee)) {
        const {
          name: Me,
          message: ae
        } = ee;
        je = null !== Me && void 0 !== Me ? Me : le ? "DOMError" : "DOMException", Qe = ae ? `${je}: ${ae}` : je
      } else Ce(ee) ? (je = ee.name, Qe = ee.message, ae = wj(ee)) : (te(ee) || (Me = Je(ee))) && (je = Me ? ee.constructor.name : void 0, Qe = `Non-Error exception captured with keys: ${Object.keys(ee)}`);
      return [Qe, je, ae]
    }

    function Bj(ee) {
      const [Qe, je, le, Me, ae] = ee;
      let Re, ne, Ye = [];
      const re = Se(Qe),
        oe = Mj(je, "?", le, Me);
      return ae || !re ? ([Re, ne, Ye] = tj(null !== ae && void 0 !== ae ? ae : Qe), 0 === Ye.length && (Ye = [oe])) : re && ([Re, ne] = function(ee) {
        var Qe, je;
        const le = ee.match(Gj),
          Me = null !== (Qe = null === le || void 0 === le ? void 0 : le[1]) && void 0 !== Qe ? Qe : Fj;
        return [null !== (je = null === le || void 0 === le ? void 0 : le[2]) && void 0 !== je ? je : ee, Me]
      }(Qe), Ye = [oe]), {
        value: Re,
        type: ne,
        stackFrames: Ye
      }
    }

    function zj(ee, Qe) {
      return Ce(ee[0]) ? Bj(ee) : {
        value: Qe(ee)
      }
    }
    const Lj = ee => ee.map((ee => {
      try {
        return String(ee)
      } catch (Qe) {
        return ""
      }
    })).join(" ");
    var Tj = class ee extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = jj, this.errorSerializer = Lj
      }
      initialize() {
        var Qe, je;
        const le = this.config.consoleInstrumentation,
          Me = (null === le || void 0 === le ? void 0 : le.serializeErrors) || !!(null === le || void 0 === le ? void 0 : le.errorSerializer);
        this.errorSerializer = Me ? null !== (Qe = null === le || void 0 === le ? void 0 : le.errorSerializer) && void 0 !== Qe ? Qe : gj : Lj;
        const ae = null !== (je = null === le || void 0 === le ? void 0 : le.disabledLevels) && void 0 !== je ? je : ee.defaultDisabledLevels,
          Re = function(ee) {
            if (Sj || (Sj = new mj), !hj) {
              const Qe = null !== ee && void 0 !== ee ? ee : DQ;
              vj.forEach((ee => {
                console[ee] = function() {
                  for (var je, le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
                  Sj.notify({
                    type: "console",
                    level: ee,
                    args: Me
                  }), null === (je = Qe[ee]) || void 0 === je || je.apply(console, Me)
                }
              })), hj = !0
            }
            return Sj
          }(this.unpatchedConsole);
        this.subscription = Re.subscribe((Qe => {
          let {
            level: je,
            args: Me
          } = Qe;
          if (!ae.includes(je)) try {
            if (je !== pj.ERROR || (null === le || void 0 === le ? void 0 : le.consoleErrorAsLog))
              if (je === pj.ERROR && (null === le || void 0 === le ? void 0 : le.consoleErrorAsLog)) {
                const {
                  value: Qe,
                  type: le,
                  stackFrames: ae
                } = zj(Me, this.errorSerializer);
                this.api.pushLog(Qe ? [ee.consoleErrorPrefix + Qe] : Me, {
                  level: je,
                  context: {
                    value: null !== Qe && void 0 !== Qe ? Qe : "",
                    type: null !== le && void 0 !== le ? le : "",
                    stackFrames: (null === ae || void 0 === ae ? void 0 : ae.length) ? gj(ae) : ""
                  }
                })
              } else this.api.pushLog(Me, {
                level: je
              });
            else {
              const {
                value: Qe,
                type: je,
                stackFrames: le
              } = zj(Me, this.errorSerializer);
              if (Qe && !je && !le) return void this.api.pushError(new Error(ee.consoleErrorPrefix + Qe));
              this.api.pushError(new Error(ee.consoleErrorPrefix + Qe), {
                type: je,
                stackFrames: le
              })
            }
          } catch (Re) {
            this.logError(Re)
          }
        }))
      }
      destroy() {
        var ee;
        null === (ee = this.subscription) || void 0 === ee || ee.unsubscribe(), this.subscription = void 0
      }
    };
    Tj.defaultDisabledLevels = [pj.DEBUG, pj.TRACE, pj.LOG], Tj.consoleErrorPrefix = "console.error: ";
    const Uj = [];
    var qj = class extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = jj
      }
      initialize() {
        this.logDebug("Initializing"),
          function(ee) {
            const Qe = window.onerror;
            window.onerror = function() {
              for (var je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
              try {
                const {
                  value: Qe,
                  type: je,
                  stackFrames: Me
                } = Bj(le), ae = le[4];
                if (Qe) {
                  const le = {
                    type: je,
                    stackFrames: Me
                  };
                  null != ae && (le.originalError = ae), ee.pushError(new Error(Qe), le)
                }
              } finally {
                null === Qe || void 0 === Qe || Qe.apply(window, le)
              }
            }
          }(this.api),
          function(ee) {
            const Qe = Qe => {
              var je;
              let le, Me, ae = Qe;
              if (ae.reason) ae = Qe.reason;
              else if (null === (je = Qe.detail) || void 0 === je ? void 0 : je.reason) {
                var Re;
                ae = null === (Re = Qe.detail) || void 0 === Re ? void 0 : Re.reason
              }
              let ne = [];
              Ue(ae) ? (le = `Non-Error promise rejection captured with value: ${String(ae)}`, Me = "UnhandledRejection") : [le, Me, ne] = tj(ae), le && ee.pushError(new Error(le), {
                type: Me,
                stackFrames: ne
              })
            };
            window.addEventListener("unhandledrejection", Qe), Uj.push(Qe)
          }(this.api)
      }
    };
    const Jj = "unknown";
    var Wj = class extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = jj, this.waitingForActivation = !1, this.sendViewChangedEvent = ee => {
          var Qe;
          if (this.waitingForActivation || document.prerendering) return;
          const je = ee.view;
          if (je && je.name !== (null === (Qe = this.notifiedView) || void 0 === Qe ? void 0 : Qe.name)) {
            var le, Me, ae;
            const ee = null !== (le = null === (Me = this.notifiedView) || void 0 === Me ? void 0 : Me.name) && void 0 !== le ? le : Jj;
            this.notifiedView = je, this.api.pushEvent(vQ, {
              fromView: ee,
              toView: null !== (ae = je.name) && void 0 !== ae ? ae : Jj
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
    class Cj {
      t;
      o = 0;
      i = [];
      l(ee) {
        if (ee.hadRecentInput) return;
        const Qe = this.i[0],
          je = this.i.at(-1);
        this.o && Qe && je && ee.startTime - je.startTime < 1e3 && ee.startTime - Qe.startTime < 5e3 ? (this.o += ee.value, this.i.push(ee)) : (this.o = ee.value, this.i = [ee]), this.t?.(ee)
      }
    }
    const yj = () => {
        const ee = performance.getEntriesByType("navigation")[0];
        if (ee && ee.responseStart > 0 && ee.responseStart < performance.now()) return ee
      },
      Ij = ee => {
        if ("loading" === document.readyState) return "loading";
        const Qe = yj();
        if (Qe) {
          if (ee < Qe.domInteractive) return "loading";
          if (0 === Qe.domContentLoadedEventStart || ee < Qe.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Qe.domComplete || ee < Qe.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Hj = ee => {
        const Qe = ee.nodeName;
        return 1 === ee.nodeType ? Qe.toLowerCase() : Qe.toUpperCase().replace(/^#/, "")
      },
      sj = ee => {
        let Qe = "";
        try {
          for (; 9 !== ee?.nodeType;) {
            const je = ee,
              le = je.id ? "#" + je.id : [Hj(je), ...Array.from(je.classList ?? []).sort()].join(".");
            if (Qe.length + le.length > 99) return Qe || le;
            if (Qe = Qe ? le + ">" + Qe : le, je.id) break;
            ee = je.parentNode
          }
        } catch {}
        return Qe
      },
      bj = new WeakMap;

    function dj(ee, Qe) {
      let je = bj.get(Qe);
      return je || (je = new WeakMap, bj.set(Qe, je)), je.get(ee) || je.set(ee, new Qe), je.get(ee)
    }
    let kj = -1;
    const Oj = () => kj,
      Xj = ee => {
        addEventListener("pageshow", (Qe => {
          Qe.persisted && (kj = Qe.timeStamp, ee(Qe))
        }), !0)
      },
      xj = (ee, Qe, je, le) => {
        let Me, ae;
        return Re => {
          Qe.value >= 0 && (Re || le) && (ae = Qe.value - (Me ?? 0), (ae || void 0 === Me) && (Me = Qe.value, Qe.delta = ae, Qe.rating = ((ee, Qe) => ee > Qe[1] ? "poor" : ee > Qe[0] ? "needs-improvement" : "good")(Qe.value, je), ee(Qe)))
        }
      },
      Ej = ee => {
        requestAnimationFrame((() => requestAnimationFrame((() => ee()))))
      },
      Vj = () => yj()?.activationStart ?? 0;
    let uj = -1;
    const Zj = new Set,
      Dj = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      el = ee => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === ee.type)
            for (const ee of Zj) ee();
          isFinite(uj) || (uj = "visibilitychange" === ee.type ? ee.timeStamp : 0, removeEventListener("prerenderingchange", el, !0))
        }
      },
      Ql = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (uj = 1 / 0), uj < 0) {
          const ee = Vj(),
            Qe = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Qe => "hidden" === Qe.name && Qe.startTime >= ee))?.startTime;
          uj = Qe ?? Dj(), addEventListener("visibilitychange", el, !0), addEventListener("prerenderingchange", el, !0), Xj((() => {
            setTimeout((() => {
              uj = Dj()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return uj
          },
          onHidden(ee) {
            Zj.add(ee)
          }
        }
      },
      jl = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          Re = arguments.length > 6 ? arguments[6] : void 0;
        const ne = yj(),
          Ye = ne?.navigationId || 0;
        let re = "navigate";
        return je ? re = je : Oj() >= 0 ? re = "back-forward-cache" : ne && (document.prerendering || Vj() > 0 ? re = "prerender" : document.wasDiscarded ? re = "restore" : ne.type && (re = ne.type.replace(/_/g, "-"))), {
          name: ee,
          value: Qe,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: re,
          navigationId: le || Ye,
          navigationInteractionId: Me,
          navigationURL: ae || ne?.name,
          navigationStartTime: Re || 0
        }
      },
      ll = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const le = ee.filter((ee => PerformanceObserver.supportedEntryTypes.includes(ee)));
          if (le.length > 0) {
            const ee = new PerformanceObserver((ee => {
              queueMicrotask((() => {
                const je = ee.getEntries();
                le.length > 1 && je.sort(((ee, Qe) => ee.startTime + ee.duration - (Qe.startTime + Qe.duration))), Qe(je)
              }))
            }));
            for (const Qe of le) ee.observe({
              type: Qe,
              buffered: !0,
              ...je
            });
            return ee
          }
        } catch {}
      },
      Ml = ee => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && ee && ee.reportSoftNavs,
      al = (ee, Qe) => {
        if (ee.set(Qe.navigationId, Qe), ee.size > 2) {
          const Qe = ee.keys().next().value;
          void 0 !== Qe && ee.delete(Qe)
        }
      },
      Rl = ee => {
        let Qe = !1;
        return () => {
          Qe || (ee(), Qe = !0)
        }
      };
    class nl {
      u
    }
    const Yl = ee => {
        document.prerendering ? addEventListener("prerenderingchange", ee, !0) : ee()
      },
      rl = [1800, 3e3],
      ol = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = Ml(Qe);
        Yl((() => {
          const le = dj(Qe, nl),
            Me = Ql();
          let ae, Re = jl("FCP");
          const ne = ll(["paint"], (ee => {
            for (const Qe of ee) "first-contentful-paint" === Qe.name && (ne.disconnect(), Qe.startTime < Me.firstHiddenTime && (Re.value = Math.max(Qe.startTime - Vj(), 0), Re.entries.push(Qe), Re.navigationId = Qe.navigationId || Re.navigationId, ae(!0)))
          }));
          ne && (ae = xj(ee, Re, rl, Qe.reportAllChanges), Xj((je => {
            Re = jl("FCP", -1, "back-forward-cache", Re.navigationId, Re.navigationInteractionId, Re.navigationURL, Oj()), ae = xj(ee, Re, rl, Qe.reportAllChanges), Ej((() => {
              Re.value = performance.now() - je.timeStamp, ae(!0)
            }))
          }))), je && ll(["soft-navigation"], (je => {
            je.forEach((je => {
              le.u && je.navigationId && al(le.u, je);
              const Me = Math.max((je.presentationTime || je.paintTime || 0) - je.startTime, 0);
              Re = jl("FCP", Me, "soft-navigation", je.navigationId, je.interactionId, je.name, je.startTime), ae = xj(ee, Re, rl, Qe.reportAllChanges), ae(!0)
            }))
          }), Qe)
        }))
      },
      Kl = [.1, .25],
      il = ee => ee.find((ee => 1 === ee.node?.nodeType)) || ee[0];
    let Al = 0,
      wl = 1 / 0,
      fl = 0;
    const Nl = ee => {
      for (const Qe of ee) Qe.interactionId && (wl = Math.min(wl, Qe.interactionId), fl = Math.max(fl, Qe.interactionId), Al = fl ? (fl - wl) / 7 + 1 : 0)
    };
    let Pl;
    const ml = () => Pl ? Al : performance.interactionCount ?? 0;
    class pl {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return ml() - this.h
      }
      D() {
        this.h = ml(), this.v.length = 0, this.p.clear()
      }
      S(ee) {
        const Qe = this.T(),
          je = Math.min(this.v.length - 1, Math.floor(Qe / 50));
        return !Qe || -1 !== je || "soft-navigation" !== ee && "back-forward-cache" !== ee ? this.v[je] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(ee) {
        if (this.m?.(ee), !ee.interactionId) return;
        const Qe = this.v.at(-1);
        let je = this.p.get(ee.interactionId);
        if (je || this.v.length < 10 || ee.duration > Qe.k) {
          if (je ? ee.duration > je.k ? (je.entries = [ee], je.k = ee.duration) : ee.duration === je.k && ee.startTime === je.entries[0].startTime && je.entries.push(ee) : (je = {
              id: ee.interactionId,
              entries: [ee],
              k: ee.duration
            }, this.p.set(je.id, je), this.v.push(je)), this.v.sort(((ee, Qe) => Qe.k - ee.k)), this.v.length > 10) {
            const ee = this.v.splice(10);
            for (const Qe of ee) this.p.delete(Qe.id)
          }
          this.M?.(je)
        }
      }
    }
    const cl = ee => {
        const Qe = "requestIdleCallback" in globalThis ? 1e3 : 0,
          je = globalThis.requestIdleCallback || setTimeout,
          le = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) ee();
        else {
          const Me = Rl(ee);
          let ae = -1;
          const Re = () => {
            le(ae), Me()
          };
          addEventListener("visibilitychange", Re, {
            once: !0,
            capture: !0
          }), ae = je((() => {
            removeEventListener("visibilitychange", Re, {
              capture: !0
            }), Me()
          }), {
            timeout: Qe
          })
        }
      },
      vl = [200, 500],
      Sl = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = dj(Qe = Object.assign({}, Qe), pl);
        let le = [],
          Me = [],
          ae = 0;
        const Re = new WeakMap,
          ne = new WeakMap;
        let Ye = !1;
        const re = () => {
            Ye || (Ye = !0, cl(oe))
          },
          oe = () => {
            const ee = new Set(je.v.map((ee => Re.get(ee.entries[0])))),
              Qe = Me.length - 10;
            Me = Me.filter(((je, le) => le >= Qe || ee.has(je)));
            const ne = new Set;
            for (const je of Me) {
              const ee = Ke(je.startTime, je.processingEnd);
              for (const Qe of ee) ne.add(Qe)
            }
            const re = le.length - 10;
            le = le.filter(((ee, Qe) => ne.has(ee) || Qe >= re && ee.startTime > ae)), Ye = !1
          };
        je.m = ee => {
          const je = ee.startTime + ee.duration;
          let le;
          ae = Math.max(ae, ee.processingEnd);
          for (let ae = Me.length - 1; ae >= 0; ae--) {
            const Re = Me[ae];
            if (Math.abs(je - Re.renderTime) <= 8) {
              le = Re, le.startTime = Math.min(ee.startTime, le.startTime), le.processingStart = Math.min(ee.processingStart, le.processingStart), le.processingEnd = Math.max(ee.processingEnd, le.processingEnd), Qe.includeProcessedEventEntries && le.entries.push(ee);
              break
            }
          }
          le || (le = {
            startTime: ee.startTime,
            processingStart: ee.processingStart,
            processingEnd: ee.processingEnd,
            renderTime: je,
            entries: Qe.includeProcessedEventEntries ? [ee] : []
          }, Me.push(le)), ee.interactionId && Re.set(ee, le), re()
        }, je.M = ee => {
          if (!ne.get(ee)) {
            const je = ee.entries.find((ee => ee.target))?.target;
            if (je) {
              const le = Qe.generateTarget?.(je) ?? sj(je);
              ne.set(ee, le)
            } else {
              const Qe = ee.entries.find((ee => ee.targetSelector))?.targetSelector;
              Qe && ne.set(ee, Qe)
            }
          }
        };
        const Ke = (ee, Qe) => {
          const je = [];
          for (const Me of le)
            if (!(Me.startTime + Me.duration < ee)) {
              if (Me.startTime > Qe) break;
              je.push(Me)
            } return je
        };
        ll(["long-animation-frame"], (ee => {
            le = le.concat(ee), re()
          }), Qe),
          function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const je = Ql();
            Yl((() => {
              "interactionCount" in performance || Pl || (Pl = ll(["event"], Nl, {
                durationThreshold: 0
              }));
              let le, Me = jl("INP");
              const ae = dj(Qe, pl),
                Re = (je, Re, ne, Ye, re) => {
                  ae.D(), Me = jl("INP", -1, je, Re, ne, Ye, re), le = xj(ee, Me, vl, Qe.reportAllChanges)
                },
                ne = () => {
                  const ee = ae.S(Me.navigationType);
                  ee && ee.k !== Me.value && (Me.value = ee.k, Me.entries = ee.entries, le())
                },
                Ye = ee => {
                  ne(), le(!0), Re("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                },
                re = function(ee) {
                  let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  cl((() => {
                    for (const Qe of ee) "soft-navigation" !== Qe.entryType ? ae.l(Qe) : Ye(Qe);
                    ne(), Qe && le(!0)
                  }))
                },
                oe = ["event", "first-input"];
              Ml(Qe) && oe.push("soft-navigation");
              const Ke = ll(oe, re, {
                ...Qe,
                durationThreshold: Qe.durationThreshold ?? 40
              });
              le = xj(ee, Me, vl, Qe.reportAllChanges), Ke && (je.onHidden((() => {
                re(Ke.takeRecords(), !0)
              })), Xj((() => {
                Re("back-forward-cache", Me.navigationId, Me.navigationInteractionId, Me.navigationURL, Oj())
              })))
            }))
          }((Qe => {
            ee((ee => {
              if (0 === ee.entries.length) {
                const Qe = ee.navigationStartTime || 0,
                  je = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: ee.value,
                    loadState: Ij(Qe)
                  };
                return Object.assign(ee, {
                  attribution: je
                })
              }
              const Qe = ee.entries[0],
                le = Re.get(Qe),
                Me = Math.max(le.processingStart, Qe.startTime),
                ae = Math.max(Qe.startTime + Qe.duration, Me),
                Ye = Math.min(le.processingEnd, ae),
                re = le.entries.sort(((ee, Qe) => ee.processingStart - Qe.processingStart)),
                oe = Ke(Qe.startTime, Ye),
                ie = je.p.get(Qe.interactionId),
                Ae = {
                  interactionTarget: ne.get(ie),
                  interactionType: Qe.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Qe.startTime,
                  nextPaintTime: ae,
                  processedEventEntries: re,
                  longAnimationFrameEntries: oe,
                  inputDelay: Me - Qe.startTime,
                  processingDuration: Ye - Me,
                  presentationDelay: ae - Ye,
                  loadState: Ij(Qe.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (ee => {
                const Qe = ee.interactionTime,
                  je = ee.nextPaintTime;
                if (!ee.longAnimationFrameEntries?.length || !Qe || !je) return;
                const le = ee.inputDelay,
                  Me = ee.processingDuration;
                let ae, Re, ne = 0,
                  Ye = 0,
                  re = 0,
                  oe = 0;
                for (const Ae of ee.longAnimationFrameEntries) {
                  Ye = Ye + Ae.startTime + Ae.duration - Ae.styleAndLayoutStart;
                  for (const ee of Ae.scripts) {
                    const je = ee.startTime + ee.duration;
                    if (je < Qe) continue;
                    const re = je - Math.max(Qe, ee.startTime),
                      Ke = ee.duration ? re / ee.duration * ee.forcedStyleAndLayoutDuration : 0;
                    ne += re - Ke, Ye += Ke, re > oe && (Re = ee.startTime < Qe + le ? "input-delay" : ee.startTime >= Qe + le + Me ? "presentation-delay" : "processing-duration", ae = ee, oe = re)
                  }
                }
                const Ke = ee.longAnimationFrameEntries.at(-1),
                  ie = Ke ? Ke.startTime + Ke.duration : 0;
                ie >= Qe + le + Me && (re = je - ie), ae && Re && (ee.longestScript = {
                  entry: ae,
                  subpart: Re,
                  intersectingDuration: oe
                }), ee.totalScriptDuration = ne, ee.totalStyleAndLayoutDuration = Ye, ee.totalPaintDuration = re, ee.totalUnattributedDuration = je - Qe - ne - Ye - re
              })(Ae), Object.assign(ee, {
                attribution: Ae
              })
            })(Qe))
          }), Qe)
      };
    class hl {
      m;
      u;
      l(ee) {
        this.m?.(ee)
      }
    }
    const Gl = [2500, 4e3];
    let Fl = 50;
    const gl = [];
    ll(["resource"], (ee => {
      for (const Qe of ee) gl.push(Qe), gl.length > Fl && gl.shift()
    }));
    const tl = [800, 1800],
      Bl = ee => {
        document.prerendering ? Yl((() => Bl(ee))) : "complete" !== document.readyState ? addEventListener("load", (() => Bl(ee)), !0) : setTimeout(ee)
      },
      zl = "load_state",
      Ll = "time_to_first_byte";
    var Tl = class {
        constructor(ee, Qe) {
          this.corePushMeasurement = ee, this.webVitalConfig = Qe
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var ee;
          ! function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const je = dj(Qe = Object.assign({}, Qe), Cj),
              le = new WeakMap;
            je.t = ee => {
                if (ee?.sources?.length) {
                  const je = il(ee.sources),
                    Me = je?.node;
                  if (Me) {
                    const ee = Qe.generateTarget?.(Me) ?? sj(Me);
                    le.set(je, ee)
                  }
                }
              },
              function(ee) {
                let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const je = Ql();
                ol(Rl((() => {
                  let le, Me = jl("CLS", 0);
                  const ae = dj(Qe, Cj),
                    Re = (je, Re, ne, Ye, re) => {
                      Me = jl("CLS", 0, je, Re, ne, Ye, re), ae.o = 0, le = xj(ee, Me, Kl, Qe.reportAllChanges)
                    },
                    ne = function() {
                      let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      ae.o > Me.value && (Me.value = ae.o, Me.entries = ae.i), le(ee)
                    },
                    Ye = ee => {
                      ne(!0), Re("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime)
                    },
                    re = ee => {
                      for (const Qe of ee) "soft-navigation" !== Qe.entryType ? ae.l(Qe) : Ye(Qe);
                      ne()
                    },
                    oe = ["layout-shift"];
                  Ml(Qe) && oe.push("soft-navigation");
                  const Ke = ll(oe, re);
                  Ke && (le = xj(ee, Me, Kl, Qe.reportAllChanges), je.onHidden((() => {
                    re(Ke.takeRecords()), le(!0)
                  })), Xj((() => {
                    Re("back-forward-cache", Me.navigationId, Me.navigationInteractionId, Me.navigationURL, Oj()), Ej(le)
                  })), setTimeout(le))
                })))
              }((Qe => {
                ee((ee => {
                  let Qe = {};
                  if (ee.entries.length) {
                    const je = ee.entries.reduce(((ee, Qe) => ee.value > Qe.value ? ee : Qe));
                    if (je?.sources?.length) {
                      const ee = il(je.sources);
                      ee && (Qe = {
                        largestShiftTarget: le.get(ee),
                        largestShiftTime: je.startTime,
                        largestShiftValue: je.value,
                        largestShiftSource: ee,
                        largestShiftEntry: je,
                        loadState: Ij(je.startTime)
                      })
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Qe
                  })
                })(Qe))
              }), Qe)
          }((ee => {
            const {
              loadState: Qe,
              largestShiftValue: je,
              largestShiftTime: le,
              largestShiftTarget: Me
            } = ee.attribution, ae = this.buildInitialValues(ee);
            this.addIfPresent(ae, "largest_shift_value", je), this.addIfPresent(ae, "largest_shift_time", le);
            const Re = this.buildInitialContext(ee);
            this.addIfPresent(Re, zl, Qe), this.addIfPresent(Re, "largest_shift_target", Me), this.pushMeasurement(ae, Re)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureFCP() {
          var ee;
          ! function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const je = dj(Qe = Object.assign({}, Qe), nl);
            Ml(Qe) && (je.u = new Map), ol((Qe => {
              ee((ee => {
                let Qe = {
                  timeToFirstByte: 0,
                  firstByteToFCP: ee.value,
                  loadState: Ij(Oj())
                };
                if ("soft-navigation" !== ee.navigationType) {
                  if (ee.entries.length) {
                    const je = yj(),
                      le = ee.entries.at(-1);
                    if (je) {
                      const Me = je.responseStart,
                        ae = je.activationStart || 0,
                        Re = Math.max(0, Me - ae);
                      Qe = {
                        timeToFirstByte: Re,
                        firstByteToFCP: ee.value - Re,
                        loadState: Ij(ee.entries[0].startTime),
                        navigationEntry: je,
                        fcpEntry: le
                      }
                    }
                  }
                } else {
                  const le = je.u?.get(ee.navigationId);
                  le && (Qe = {
                    timeToFirstByte: 0,
                    firstByteToFCP: ee.value,
                    loadState: "complete",
                    navigationEntry: le
                  })
                }
                return Object.assign(ee, {
                  attribution: Qe
                })
              })(Qe))
            }), Qe)
          }((ee => {
            const {
              firstByteToFCP: Qe,
              timeToFirstByte: je,
              loadState: le
            } = ee.attribution, Me = this.buildInitialValues(ee);
            this.addIfPresent(Me, "first_byte_to_fcp", Qe), this.addIfPresent(Me, Ll, je);
            const ae = this.buildInitialContext(ee);
            this.addIfPresent(ae, zl, le), this.pushMeasurement(Me, ae)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureINP() {
          var ee;
          Sl((ee => {
            var Qe;
            const {
              interactionTime: je,
              presentationDelay: le,
              inputDelay: Me,
              processingDuration: ae,
              nextPaintTime: Re,
              loadState: ne,
              interactionTarget: Ye,
              interactionType: re,
              totalScriptDuration: oe,
              totalStyleAndLayoutDuration: Ke,
              totalPaintDuration: ie,
              totalUnattributedDuration: Ae,
              longestScript: we
            } = ee.attribution, fe = this.buildInitialValues(ee);
            this.addIfPresent(fe, "interaction_time", je), this.addIfPresent(fe, "presentation_delay", le), this.addIfPresent(fe, "input_delay", Me), this.addIfPresent(fe, "processing_duration", ae), this.addIfPresent(fe, "next_paint_time", Re), this.addNumberIfDefined(fe, "total_script_duration", oe), this.addNumberIfDefined(fe, "total_style_and_layout_duration", Ke), this.addNumberIfDefined(fe, "total_paint_duration", ie), this.addNumberIfDefined(fe, "total_unattributed_duration", Ae), this.addNumberIfDefined(fe, "longest_script_intersecting_duration", null === we || void 0 === we ? void 0 : we.intersectingDuration);
            const Ne = this.buildInitialContext(ee);
            this.addIfPresent(Ne, zl, ne), this.addIfPresent(Ne, "interaction_target", Ye), this.addIfPresent(Ne, "interaction_type", re), this.addIfPresent(Ne, "longest_script_subpart", null === we || void 0 === we ? void 0 : we.subpart), this.addIfPresent(Ne, "longest_script_invoker_type", null === we || void 0 === we ? void 0 : we.entry.invokerType), (null === (Qe = this.webVitalConfig) || void 0 === Qe ? void 0 : Qe.trackAttributionSources) && (this.addIfPresent(Ne, "longest_script_invoker", null === we || void 0 === we ? void 0 : we.entry.invoker), this.addIfPresent(Ne, "longest_script_source_url", null === we || void 0 === we ? void 0 : we.entry.sourceURL), this.addIfPresent(Ne, "longest_script_source_function_name", null === we || void 0 === we ? void 0 : we.entry.sourceFunctionName), this.addIfPresent(Ne, "longest_script_source_char_position", void 0 !== (null === we || void 0 === we ? void 0 : we.entry.sourceCharPosition) ? String(we.entry.sourceCharPosition) : void 0)), this.pushMeasurement(fe, Ne)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureLCP() {
          var ee;
          ! function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Qe = Object.assign({}, Qe)).resourceBufferSize && (Fl = Qe.resourceBufferSize);
            const je = dj(Qe, hl),
              le = new WeakMap;
            Ml(Qe) && (je.u = new Map), je.m = ee => {
                const je = ee.element;
                if (je) {
                  const Me = Qe.generateTarget?.(je) ?? sj(je);
                  le.set(ee, Me)
                } else ee.id && le.set(ee, `#${ee.id}`)
              },
              function(ee) {
                let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  je = !1;
                const le = Ml(Qe);
                Yl((() => {
                  let Me, ae = Ql(),
                    Re = jl("LCP");
                  const ne = dj(Qe, hl),
                    Ye = (le, ne, Ye, re, oe) => {
                      Re = jl("LCP", -1, le, ne, Ye, re, oe), Me = xj(ee, Re, Gl, Qe.reportAllChanges), je = !1, "soft-navigation" === le && (ae = Ql(!0))
                    },
                    re = ee => {
                      ne.u && ee.navigationId && al(ne.u, ee), je || Me(!0), Ye("soft-navigation", ee.navigationId, ee.interactionId, ee.name, ee.startTime);
                      const Qe = ee.getLargestInteractionContentfulPaint?.();
                      Qe && oe([Qe])
                    },
                    oe = ee => {
                      Qe.reportAllChanges || le || (ee = ee.slice(-1));
                      for (const Qe of ee) {
                        if (!Qe) continue;
                        if ("soft-navigation" === Qe.entryType) {
                          re(Qe);
                          continue
                        }
                        let ee = 0,
                          je = [],
                          le = Qe.startTime;
                        if ("largest-contentful-paint" === Qe.entryType) ee = Math.max(Qe.startTime - Vj(), 0), ne.l(Qe), je = [Qe];
                        else if ("interaction-contentful-paint" === Qe.entryType) {
                          const Me = Qe;
                          if (!Re.navigationId) continue;
                          if ("interactionId" in Me && Me.interactionId != Re.navigationInteractionId) continue;
                          le = Me.largestContentfulPaint?.renderTime || 0, ee = Math.max(le - Qe.startTime, 0), Me.largestContentfulPaint && (ne.l(Me.largestContentfulPaint), je = [Me.largestContentfulPaint])
                        }
                        le < ae.firstHiddenTime && (Re.value = ee, Re.entries = je, Me())
                      }
                    },
                    Ke = ["largest-contentful-paint"];
                  le && Ke.push("interaction-contentful-paint", "soft-navigation");
                  const ie = ll(Ke, oe);
                  if (ie) {
                    Me = xj(ee, Re, Gl, Qe.reportAllChanges);
                    const ae = ["keydown", "click", "visibilitychange"],
                      ne = ee => {
                        if (ee.isTrusted && !je) {
                          const ee = Re.id;
                          cl((() => {
                            if (!je) {
                              if (!le) {
                                ie.disconnect();
                                for (const ee of ae) removeEventListener(ee, ne, {
                                  capture: !0
                                })
                              }
                              ee === Re.id && (je = !0, Me(!0))
                            }
                          }))
                        }
                      };
                    for (const ee of ae) addEventListener(ee, ne, {
                      capture: !0
                    });
                    Xj((le => {
                      Ye("back-forward-cache", Re.navigationId, Re.navigationInteractionId, Re.navigationURL, Oj()), Me = xj(ee, Re, Gl, Qe.reportAllChanges), Ej((() => {
                        Re.value = performance.now() - le.timeStamp, je = !0, Me(!0)
                      }))
                    }))
                  }
                }))
              }((Qe => {
                ee((ee => {
                  let Qe = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: ee.value
                  };
                  if (ee.entries.length) {
                    const Me = ee.entries.at(-1),
                      ae = ee => ee.name === Me.url && (ee.requestStart || ee.startTime) <= Me.startTime,
                      Re = Me.url && (gl.findLast(ae) || performance.getEntriesByType("resource").findLast(ae));
                    let ne;
                    Qe.target = le.get(Me), Qe.lcpEntry = Me, Me.url && (Qe.url = Me.url), Re && (Qe.lcpResourceEntry = Re);
                    let Ye = 0,
                      re = 0;
                    if ("soft-navigation" !== ee.navigationType ? (ne = yj(), Ye = ne?.activationStart ?? 0, re = ne?.responseStart ?? 0) : (Ye = ee.navigationStartTime || 0, ne = je.u?.get(ee.navigationId)), ne) {
                      const je = Math.max(0, re - Ye),
                        le = Math.max(je, Re ? (Re.requestStart || Re.startTime) - Ye : 0),
                        Me = Math.min(ee.value, Math.max(le, Re ? Re.responseEnd - Ye : 0));
                      Qe = {
                        ...Qe,
                        timeToFirstByte: je,
                        resourceLoadDelay: le - je,
                        resourceLoadDuration: Me - le,
                        elementRenderDelay: ee.value - Me,
                        navigationEntry: ne
                      }
                    }
                  }
                  return Object.assign(ee, {
                    attribution: Qe
                  })
                })(Qe))
              }), Qe)
          }((ee => {
            var Qe;
            const {
              elementRenderDelay: je,
              resourceLoadDelay: le,
              resourceLoadDuration: Me,
              timeToFirstByte: ae,
              target: Re,
              url: ne,
              lcpResourceEntry: Ye
            } = ee.attribution, re = this.buildInitialValues(ee);
            this.addIfPresent(re, "element_render_delay", je), this.addIfPresent(re, "resource_load_delay", le), this.addIfPresent(re, "resource_load_duration", Me), this.addIfPresent(re, Ll, ae);
            const oe = this.buildInitialContext(ee);
            this.addIfPresent(oe, "element", Re), (null === (Qe = this.webVitalConfig) || void 0 === Qe ? void 0 : Qe.trackAttributionSources) && (this.addIfPresent(oe, "resource_url", ne), this.addIfPresent(oe, "resource_delivery_type", null === Ye || void 0 === Ye ? void 0 : Ye.deliveryType), this.addIfPresent(oe, "resource_initiator_type", null === Ye || void 0 === Ye ? void 0 : Ye.initiatorType)), this.pushMeasurement(re, oe)
          }), {
            reportAllChanges: null === (ee = this.webVitalConfig) || void 0 === ee ? void 0 : ee.reportAllChanges
          })
        }
        measureTTFB() {
          var ee;
          ! function(ee) {
            ! function(ee) {
              let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const je = Ml(Qe);
              let le = jl("TTFB"),
                Me = xj(ee, le, tl, Qe.reportAllChanges);
              Bl((() => {
                const ae = yj();
                if (ae) {
                  const Re = ae.responseStart;
                  le.value = Math.max(Re - Vj(), 0), le.entries = [ae], Me(!0), Xj((() => {
                    le = jl("TTFB", 0, "back-forward-cache", le.navigationId, le.navigationInteractionId, le.navigationURL, Oj()), Me = xj(ee, le, tl, Qe.reportAllChanges), Me(!0)
                  })), je && ll(["soft-navigation"], (je => {
                    je.forEach((je => {
                      je.navigationId && (le = jl("TTFB", 0, "soft-navigation", je.navigationId, je.interactionId, je.name, je.startTime), le.entries = [je], Me = xj(ee, le, tl, Qe.reportAllChanges), Me(!0))
                    }))
                  }), Qe)
                }
              }))
            }((Qe => {
              ee((ee => {
                const Qe = ee.entries[0];
                let je = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Qe
                };
                if (ee.entries.length && Qe instanceof PerformanceNavigationTiming) {
                  const le = Qe.activationStart || 0,
                    Me = Math.max((Qe.workerStart || Qe.fetchStart || 0) - le, 0),
                    ae = Math.max(Qe.domainLookupStart - le, 0),
                    Re = Math.max(Qe.connectStart - le, 0),
                    ne = Math.max(Qe.connectEnd - le, 0);
                  je = {
                    waitingDuration: Me,
                    cacheDuration: ae - Me,
                    dnsDuration: Re - ae,
                    connectionDuration: ne - Re,
                    requestDuration: ee.value - ne,
                    navigationEntry: Qe
                  }
                }
                return Object.assign(ee, {
                  attribution: je
                })
              })(Qe))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((ee => {
            const {
              dnsDuration: Qe,
              connectionDuration: je,
              requestDuration: le,
              waitingDuration: Me,
              cacheDuration: ae
            } = ee.attribution, Re = this.buildInitialValues(ee);
            this.addIfPresent(Re, "dns_duration", Qe), this.addIfPresent(Re, "connection_duration", je), this.addIfPresent(Re, "request_duration", le), this.addIfPresent(Re, "waiting_duration", Me), this.addIfPresent(Re, "cache_duration", ae);
            const ne = this.buildInitialContext(ee);
            this.pushMeasurement(Re, ne)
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
          var Qe;
          const je = null !== (Qe = eQ("com.grafana.faro.lastNavigationId", ue)) && void 0 !== Qe ? Qe : Jj;
          return {
            id: ee.id,
            rating: ee.rating,
            navigation_type: ee.navigationType,
            navigation_entry_id: je
          }
        }
        pushMeasurement(ee, Qe) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: ee
          }, {
            context: Qe
          })
        }
        addIfPresent(ee, Qe, je) {
          je && (ee[Qe] = je)
        }
        addNumberIfDefined(ee, Qe, je) {
          void 0 !== je && (ee[Qe] = je)
        }
      },
      Ul = class extends Qj {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = jj
        }
        initialize() {
          this.logDebug("Initializing"), new Tl(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const ql = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Jl() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Qe of ee)
        if ("traceparent" === Qe.name) {
          if (!ql.test(Qe.description)) continue;
          const [, ee, je] = Qe.description.split("-");
          if (null != ee && null != je) return {
            traceId: ee,
            spanId: je
          };
          break
        }
    }

    function Wl(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: je,
        monoNow: le
      } = Qe;
      return Math.min(je, je - (le - ee))
    }

    function Cl(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [je, le] of Object.entries(Qe)) {
        const Qe = ee[je];
        return null != Qe && (ze(le) ? le.includes(Qe) : Qe === le)
      }
      return !0
    }

    function yl(ee) {
      const {
        connectEnd: Qe,
        connectStart: je,
        decodedBodySize: le,
        domainLookupEnd: Me,
        domainLookupStart: ae,
        duration: Re,
        encodedBodySize: ne,
        fetchStart: Ye,
        initiatorType: re,
        name: oe,
        nextHopProtocol: Ke,
        redirectEnd: ie,
        redirectStart: Ae,
        renderBlockingStatus: we,
        requestStart: fe,
        responseEnd: Ne,
        responseStart: Pe,
        responseStatus: me,
        secureConnectionStart: pe,
        transferSize: ce,
        workerStart: ve
      } = ee;
      return {
        name: oe,
        httpHost: Hl(oe),
        duration: sl(Re),
        tcpHandshakeTime: sl(Qe - je),
        dnsLookupTime: sl(Me - ae),
        tlsNegotiationTime: sl(Qe - pe),
        responseStatus: sl(me),
        redirectTime: sl(ie - Ae),
        requestTime: sl(Pe - fe),
        responseTime: sl(Ne - Pe),
        fetchTime: sl(Ne - Ye),
        serviceWorkerTime: sl(ve > 0 ? Ye - ve : 0),
        decodedBodySize: sl(le),
        encodedBodySize: sl(ne),
        cacheHitStatus: function() {
          let ee = "fullLoad";
          0 === ce ? le > 0 && (ee = "cache") : null != me ? 304 === me && (ee = "conditionalFetch") : ne > 0 && ce < ne && (ee = "conditionalFetch");
          return ee
        }(),
        renderBlockingStatus: sl(we),
        protocol: Ke,
        initiatorType: re,
        visibilityState: document.visibilityState,
        ttfb: sl(Pe - fe),
        transferSize: sl(ce)
      }
    }

    function Il(ee) {
      const {
        activationStart: Qe,
        domComplete: je,
        domContentLoadedEventEnd: le,
        domContentLoadedEventStart: Me,
        domInteractive: ae,
        fetchStart: Re,
        loadEventEnd: ne,
        loadEventStart: Ye,
        responseStart: re,
        type: oe
      } = ee, Ke = function() {
        var ee;
        return null != (null === (ee = performance.timing) || void 0 === ee ? void 0 : ee.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return oQ(oQ({}, yl(ee)), {}, {
        pageLoadTime: sl(je - Re),
        documentParsingTime: sl(Ke ? ae - Ke : null),
        domProcessingTime: sl(je - ae),
        domContentLoadHandlerTime: sl(le - Me),
        onLoadTime: sl(ne - Ye),
        ttfb: sl(Math.max(re - (null !== Qe && void 0 !== Qe ? Qe : 0), 0)),
        type: oe
      })
    }

    function Hl(ee) {
      try {
        return new URL(ee).host || Jj
      } catch (Qe) {
        return Jj
      }
    }

    function sl(ee) {
      return null == ee ? Jj : "number" === typeof ee ? Math.round(ee > 0 ? ee : 0).toString() : ee.toString()
    }
    const bl = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function dl(ee, Qe, je, le, Me, ae, Re) {
      try {
        var ne = ee[ae](Re),
          Ye = ne.value
      } catch (ee) {
        return void je(ee)
      }
      ne.done ? Qe(Ye) : Promise.resolve(Ye).then(le, Me)
    }

    function kl(ee) {
      return function() {
        var Qe = this,
          je = arguments;
        return new Promise((function(le, Me) {
          var ae = ee.apply(Qe, je);

          function Re(ee) {
            dl(ae, le, Me, Re, ne, "next", ee)
          }

          function ne(ee) {
            dl(ae, le, Me, Re, ne, "throw", ee)
          }
          Re(void 0)
        }))
      }
    }
    const Ol = new mj;
    var Xl = class extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = jj
      }
      initialize() {
        var ee = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Qe = !1;
        const je = () => {
          ! function(ee) {
            if ("complete" === document.readyState) ee();
            else {
              const Qe = () => {
                "complete" === document.readyState && (ee(), document.removeEventListener("readystatechange", Qe))
              };
              document.addEventListener("readystatechange", Qe)
            }
          }(kl((function*() {
            if (Qe) return;
            const je = ee.api.pushEvent,
              {
                faroNavigationId: le
              } = yield function(ee) {
                let Qe;
                const je = new Promise((ee => {
                  Qe = ee
                }));
                return new PerformanceObserver((je => {
                  var le;
                  const [Me] = je.getEntries();
                  if (null == Me || Ee(Me.name)) return;
                  const ae = Me.toJSON();
                  let Re = Jl(null === ae || void 0 === ae ? void 0 : ae.serverTiming);
                  const ne = null !== (le = eQ("com.grafana.faro.lastNavigationId", ue)) && void 0 !== le ? le : Jj,
                    Ye = oQ(oQ({}, Il(ae)), {}, {
                      faroNavigationId: PQ(),
                      faroPreviousNavigationId: ne
                    });
                  QQ("com.grafana.faro.lastNavigationId", Ye.faroNavigationId, ue), ee("faro.performance.navigation", Ye, void 0, {
                    spanContext: Re,
                    timestampOverwriteMs: Wl(ae.startTime)
                  }), Qe(Ye)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), je
              }(je);
            Qe || null == le || function(ee, Qe, je, le) {
              const Me = le.trackResources;
              new PerformanceObserver((le => {
                const ae = le.getEntries(),
                  Re = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const ne of ae) {
                  if (Ee(ne.name)) continue;
                  null === je || void 0 === je || je.notify({
                    type: "resource"
                  });
                  const le = ne.toJSON();
                  let ae = Jl(null === le || void 0 === le ? void 0 : le.serverTiming);
                  (null == Me && Cl(le, bl) || Me) && Qe("faro.performance.resource", oQ(oQ({}, yl(le)), {}, {
                    faroNavigationId: ee,
                    faroResourceId: PQ()
                  }), void 0, {
                    spanContext: ae,
                    timestampOverwriteMs: Wl(le.startTime, Re)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(le, je, Ol, ee.config)
          })))
        };
        this.cancelInitialization = () => {
          Qe = !0, document.removeEventListener("prerenderingchange", je)
        }, document.prerendering ? document.addEventListener("prerenderingchange", je, {
          once: !0
        }) : je()
      }
      destroy() {
        var ee;
        null === (ee = this.cancelInitialization) || void 0 === ee || ee.call(this), this.cancelInitialization = void 0
      }
    };
    const xl = "data-faro-user-action-name",
      El = xl.replace(/-name$/, "-timeout"),
      Vl = 1e3;

    function ul(ee) {
      return `data-${(ee.startsWith("data-")?ee.slice(5):ee).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Zl(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dQ;
      if (void 0 === ee) return Qe;
      let le = NaN;
      try {
        le = "string" === typeof ee && "" === ee.trim() ? NaN : Number(ee)
      } catch (Me) {}
      return !Number.isFinite(le) || le <= 0 ? (je(`initialActivityTimeout must be a finite number greater than zero; using ${Qe} ms`), Qe) : le > 1e3 ? (je(`initialActivityTimeout cannot exceed ${Vl} ms; clamping to the maximum`), Vl) : le
    }

    function Dl(ee, Qe, je) {
      return void 0 !== ee && window.clearTimeout(ee), window.setTimeout((() => {
        Qe()
      }), je)
    }

    function eM(ee) {
      return ee.type === Pj
    }
    let QM, jM;

    function lM() {
      return QM || (QM = new mj), jM || (jM = new MutationObserver(((ee, Qe) => {
        QM.notify({
          type: "dom-mutation"
        })
      })), jM.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), QM
    }
    const MM = "fetch",
      aM = "xhr";
    let RM, nM, YM, rM, oM = !1;

    function KM() {
      if (RM) return RM;

      function ee(ee) {
        RM.notify({
          type: Nj,
          request: ee
        })
      }

      function Qe(ee) {
        RM.notify({
          type: Pj,
          request: ee
        })
      }
      return RM = new mj, oM || (! function(ee) {
        let {
          onRequestEnd: Qe,
          onRequestStart: je
        } = ee;
        YM || (YM = window.fetch);
        window.fetch = function() {
          var ee, le;
          const Me = null !== (ee = Ve(arguments[0])) && void 0 !== ee ? ee : "",
            ae = Ee(Me),
            Re = (null !== (le = arguments[1]) && void 0 !== le ? le : {}).method,
            ne = PQ();
          return ae || je({
            url: Me,
            method: Re,
            requestId: ne,
            apiType: MM
          }), YM.apply(this, arguments).then((ee => (ae || Qe({
            url: Me,
            method: Re,
            requestId: ne,
            apiType: MM
          }), ee))).catch((ee => {
            throw ae || Qe({
              url: Me,
              method: Re,
              requestId: ne,
              apiType: MM
            }), ee
          }))
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Qe
      }), function(ee) {
        let {
          onRequestStart: Qe,
          onRequestEnd: je
        } = ee;
        nM || (nM = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const ee = arguments[1],
            le = Ee(ee),
            Me = arguments[0],
            ae = PQ();
          this.addEventListener("loadstart", (function() {
            le || Qe({
              url: ee,
              method: Me,
              requestId: ae,
              apiType: aM
            })
          })), this.addEventListener("load", (function() {
            le || je({
              url: ee,
              method: Me,
              requestId: ae,
              apiType: aM
            })
          })), this.addEventListener("error", (function() {
            le || je({
              url: ee,
              method: Me,
              requestId: ae,
              apiType: aM
            })
          })), this.addEventListener("abort", (function() {
            le || je({
              url: ee,
              method: Me,
              requestId: ae,
              apiType: aM
            })
          })), nM.apply(this, arguments)
        }
      }({
        onRequestStart: ee,
        onRequestEnd: Qe
      }), oM = !0), RM
    }
    let iM, AM = !1;
    let wM = function(ee) {
      return ee[ee.Started = 0] = "Started", ee[ee.Halted = 1] = "Halted", ee[ee.Cancelled = 2] = "Cancelled", ee[ee.Ended = 3] = "Ended", ee
    }({});
    var fM = class {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = ee, this.logDebug = Qe, this.initialActivityTimeout = je, this.http = KM(), this.dom = lM(), this.perf = (rM || (rM = new mj), AM || (iM = Ol.subscribe((ee => {
          "resource" === ee.type && rM.notify({
            type: "resource-entry"
          })
        })), AM = !0), rM), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new mj).merge(this.http, this.dom, this.perf).takeWhile((() => [wM.Started, wM.Halted].includes(this.userAction.getState()))).filter((ee => !!(this.userAction.getState() !== wM.Halted || eM(ee) && this.runningRequests.has(ee.request.requestId)))).subscribe((ee => {
          (function(ee) {
            return ee.type === Nj
          })(ee) && this.runningRequests.set(ee.request.requestId, ee.request), eM(ee) && this.runningRequests.delete(ee.request.requestId), eM(ee) ? this.userAction.getState() === wM.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((ee => [wM.Ended, wM.Cancelled].includes(ee))).first().subscribe((() => this.cleanup())), this.startupTid = Dl(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === wM.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === wM.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Dl(this.haltTid, (() => {
          this.userAction.getState() === wM.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var ee, Qe;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (ee = this.allMonitorsSub) || void 0 === ee || ee.unsubscribe(), null === (Qe = this.stateSub) || void 0 === Qe || Qe.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(ee) {
        void 0 !== ee && window.clearTimeout(ee)
      }
    };

    function NM(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dQ;
      var je;
      const {
        api: le,
        config: Me,
        internalLogger: ae
      } = ee, Re = Zl(null === (je = Me.userActionsInstrumentation) || void 0 === je ? void 0 : je.initialActivityTimeout, 100, Qe);
      return {
        processUserEvent: function(ee) {
          var Qe, je;
          const ae = null !== (Qe = null === (je = Me.userActionsInstrumentation) || void 0 === je ? void 0 : je.dataAttributeName) && void 0 !== Qe ? Qe : xl,
            Re = ee.target;
          if (!(Re instanceof Element)) return;
          const ne = function(ee, Qe) {
              let je = ee;
              for (; je;) {
                if (je.hasAttribute(Qe)) return je;
                je = je.parentElement
              }
              return null
            }(Re, ul(ae)),
            Ye = function(ee, Qe) {
              if (!ee) return;
              const je = function(ee) {
                  return ul(ee).slice(5).replace(/-(.)/g, ((ee, Qe) => Qe.toUpperCase()))
                }(Qe),
                le = ee.dataset;
              for (const Me in le)
                if (Me === je) return le[Me]
            }(ne, ae);
          if (!ne || !Ye) return;
          const re = function(ee, Qe) {
            const je = ee.getAttribute(function(ee) {
              const Qe = ul(ee);
              return Qe.endsWith("-name") ? `${Qe.slice(0,-5)}-timeout` : `${Qe}-timeout`
            }(Qe));
            return null === je ? void 0 : Number(je)
          }(ne, ae);
          le.startUserAction(Ye, {}, {
            triggerName: ee.type,
            initialActivityTimeout: re
          })
        },
        processUserActionStarted: function(ee, je) {
          const le = ee,
            Me = Zl(je, Re, Qe);
          new fM(le, ae.debug, Me).attach()
        }
      }
    }
    const PM = "user_action_start",
      mM = {
        Normal: "normal",
        Critical: "critical"
      };
    var pM = class {
        constructor() {
          this.buffer = []
        }
        addItem(ee) {
          this.buffer.push(ee)
        }
        flushBuffer(ee) {
          if (Be(ee))
            for (const Qe of this.buffer) ee(Qe);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      cM = class extends mj {
        constructor(ee) {
          let {
            name: Qe,
            parentId: je,
            trigger: le,
            transports: Me,
            attributes: ae,
            trackUserActionsExcludeItem: Re,
            importance: ne = mM.Normal,
            pushEvent: Ye
          } = ee;
          super(), this.name = Qe, this.attributes = ae, this.id = PQ(), this.trigger = le, this.parentId = null !== je && void 0 !== je ? je : this.id, this.trackUserActionsExcludeItem = Re, this.importance = ne, this._pushEvent = Ye, this._itemBuffer = new pM, this._transports = Me, this._state = 0, this._start()
        }
        addItem(ee) {
          return 0 === this._state && (this._itemBuffer.addItem(ee), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = iQ(), this._startTimeMono = AQ())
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
          const ee = iQ(),
            Qe = AQ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((ee => {
            if (function(ee, Qe) {
                return (null === Qe || void 0 === Qe ? void 0 : Qe(ee)) || "measurement" === ee.type && "web-vitals" === ee.payload.type
              }(ee, this.trackUserActionsExcludeItem)) return void this._transports.execute(ee);
            const Qe = ZQ(ZQ({}, ee), {}, {
              payload: ZQ(ZQ({}, ee.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Qe)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", ZQ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: ee.toString(),
            userActionDuration: Qe.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, WQ(this.attributes)), void 0, {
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
    const vM = new mj;

    function SM(ee, Qe) {
      return !!ee && (0 === (null === ee || void 0 === ee ? void 0 : ee.getState()) && (ee.addItem(Qe), !0))
    }
    var hM = class extends Qj {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = jj
        }
        initialize() {
          const {
            processUserEvent: ee,
            processUserActionStarted: Qe
          } = NM(fe, (ee => this.logWarn(ee)));
          this._processUserEvent = ee, this._processKeydown = Qe => {
            [" ", "Enter"].includes(Qe.key) && ee(Qe)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = vM.subscribe((ee => {
            let {
              type: je,
              userAction: le,
              initialActivityTimeout: Me
            } = ee;
            "user_action_start" === je && Qe(le, Me)
          }))
        }
        destroy() {
          var ee;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (ee = this._userActionSub) || void 0 === ee || ee.unsubscribe()
        }
      },
      GM = class extends Qj {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = jj, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(ee) {
          const Qe = {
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
          this.api.pushEvent("securitypolicyviolation", WQ(Qe))
        }
      };
    var FM = class extends mj {
      constructor(ee, Qe) {
        var je, le, Me, ae;
        super(), this._tracking = !1, this.eventsObservable = ee, this._options = {
          inactivityMs: null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.inactivityMs) && void 0 !== je ? je : 100,
          drainTimeoutMs: null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.drainTimeoutMs) && void 0 !== le ? le : 1e4,
          isOperationStart: null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.isOperationStart) && void 0 !== Me ? Me : () => {},
          isOperationEnd: null !== (ae = null === Qe || void 0 === Qe ? void 0 : Qe.isOperationEnd) && void 0 !== ae ? ae : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((ee => {
          var Qe;
          this._lastEventTime = AQ(), null === (Qe = this._currentEvents) || void 0 === Qe || Qe.push(ee);
          const je = this._options.isOperationStart(ee);
          var le;
          je && (null === (le = this._activeOperations) || void 0 === le || le.set(je, !0));
          const Me = this._options.isOperationEnd(ee);
          var ae;
          Me && (null === (ae = this._activeOperations) || void 0 === ae || ae.delete(Me));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = AQ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let ee;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), ee = this.hasActiveOperations() ? AQ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: ee
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = gM(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = gM(this._drainTid, (() => {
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

    function gM(ee, Qe, je) {
      return ee && clearTimeout(ee), ee = setTimeout((() => {
        Qe()
      }), je)
    }
    let tM;
    const BM = new Set,
      zM = new Map;
    let LM, TM, UM, qM, JM, WM, CM, yM, IM = !1;
    var HM = class extends Qj {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = jj
      }
      initialize() {
        const ee = KM(),
          Qe = lM(),
          je = function() {
            function ee(ee, Qe) {
              const je = null !== Qe && void 0 !== Qe ? Qe : location.href;
              je !== TM && (LM.notify({
                type: "url-change",
                from: TM,
                to: je,
                trigger: ee
              }), TM = je)
            }
            if (LM || (LM = new mj, TM = location.href), !IM)
              if ("navigation" in window && "NavigateEvent" in window) {
                CM = Qe => {
                  try {
                    const je = null === Qe || void 0 === Qe ? void 0 : Qe.destination;
                    (null === je || void 0 === je ? void 0 : je.sameDocument) && "string" === typeof je.url && ee("navigate", je.url)
                  } catch (je) {}
                }, window.navigation.addEventListener("navigate", CM);
                const Qe = window.NavigateEvent;
                Qe && Qe.prototype && "function" === typeof Qe.prototype.intercept && (yM || (yM = Qe.prototype.intercept), Qe.prototype.intercept = function(Qe) {
                  try {
                    const Qe = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      je = null === this || void 0 === this ? void 0 : this.destination;
                    Qe && je && !1 === je.sameDocument && "string" === typeof je.url && ee("navigate-intercept", je.url)
                  } catch (je) {}
                  return yM.call(this, Qe)
                }), IM = !0
              } else UM || (UM = window.history.pushState), window.history.pushState = function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                const Me = UM.apply(window.history, je);
                return ee("pushState"), Me
              }, qM || (qM = window.history.replaceState), window.history.replaceState = function() {
                for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
                const Me = qM.apply(window.history, je);
                return ee("replaceState"), Me
              }, JM = () => ee("popstate"), WM = () => ee("hashchange"), window.addEventListener("popstate", JM), window.addEventListener("hashchange", WM), IM = !0;
            return LM
          }(),
          le = (Me = ["pointerdown", "keydown"], tM || (tM = new mj), Me.forEach((ee => {
            if (!BM.has(ee)) {
              const Qe = () => {
                tM.notify({
                  type: "interaction",
                  name: ee
                })
              };
              window.addEventListener(ee, Qe), BM.add(ee), zM.set(ee, Qe)
            }
          })), tM);
        var Me;
        const ae = new FM((new mj).merge(ee, Qe, je), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: ee => function(ee) {
            return ee.type === Nj
          }(ee) ? ee.request.requestId : void 0,
          isOperationEnd: ee => function(ee) {
            return ee.type === Pj
          }(ee) ? ee.request.requestId : void 0
        });
        ae.filter((ee => "tracking-ended" === ee.message)).subscribe((ee => {
          var Qe, je;
          if ((null === (Qe = ee.events) || void 0 === Qe ? void 0 : Qe.some((ee => "url-change" === ee.type))) && (null === (je = ee.events) || void 0 === je ? void 0 : je.some((ee => "dom-mutation" === ee.type)))) {
            var le;
            const Qe = null === (le = ee.events) || void 0 === le ? void 0 : le.find((ee => "url-change" === ee.type));
            fe.api.pushEvent("faro.navigation", {
              fromUrl: null === Qe || void 0 === Qe ? void 0 : Qe.from,
              toUrl: null === Qe || void 0 === Qe ? void 0 : Qe.to,
              sameDocument: String(!0),
              duration: ee.duration
            })
          }
        })), le.subscribe((() => {
          ae.startTracking()
        }))
      }
    };

    function sM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Qe = [new hM, new qj, new Ul, new lj, new Wj, new HM];
      return !1 !== ee.enablePerformanceInstrumentation && Qe.unshift(new Xl), !1 !== ee.enableContentSecurityPolicyInstrumentation && Qe.push(new GM), !1 !== ee.captureConsole && Qe.push(new Tj), Qe
    }
    var bM = je(8721);
    let dM, kM;

    function OM() {
      const ee = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return dM === ee && kM || (kM = new bM.UAParser(ee).getResult(), dM = ee), kM
    }
    const XM = () => {
        const {
          browser: ee,
          os: Qe,
          ua: je
        } = OM(), {
          name: le,
          version: Me
        } = ee, {
          name: ae,
          version: Re
        } = Qe, ne = navigator.language, Ye = je.includes("Mobi"), re = function() {
          if (!le || !Me) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== le && void 0 !== le ? le : Jj,
            version: null !== Me && void 0 !== Me ? Me : Jj,
            os: `${null!==ae&&void 0!==ae?ae:Jj} ${null!==Re&&void 0!==Re?Re:Jj}`,
            userAgent: null !== je && void 0 !== je ? je : Jj,
            language: null !== ne && void 0 !== ne ? ne : Jj,
            mobile: Ye,
            brands: null !== re && void 0 !== re ? re : Jj,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      xM = () => {
        const {
          name: ee,
          version: Qe
        } = OM().os;
        if (!ee && !Qe) return {};
        const je = {};
        return ee && (je.name = ee), Qe && (je.version = Qe), {
          os: je
        }
      };

    function EM(ee) {
      var Qe, je, le;
      return {
        id: null !== (Qe = null === (je = fe.config) || void 0 === je || null === (je = je.sessionTracking) || void 0 === je || null === (le = je.generateSessionId) || void 0 === le ? void 0 : le.call(je)) && void 0 !== Qe ? Qe : PQ(),
        attributes: ee
      }
    }
    const VM = () => ({
      sdk: {
        name: "faro-web",
        version: jj
      }
    });
    var uM = class extends ej {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let ZM = function(ee) {
      return ee.EXCEPTION = "exception", ee.LOG = "log", ee.MEASUREMENT = "measurement", ee.TRACE = "trace", ee.EVENT = "event", ee
    }({});
    const DM = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function ea(ee, Qe) {
      var je, le;
      if (void 0 === Qe) return ee;
      if (void 0 === ee) return {
        resourceSpans: Qe
      };
      const Me = null === (je = ee.resourceSpans) || void 0 === je ? void 0 : je[0];
      if (void 0 === Me) return ee;
      const ae = (null === Me || void 0 === Me ? void 0 : Me.scopeSpans) || [],
        Re = (null === Qe || void 0 === Qe || null === (le = Qe[0]) || void 0 === le ? void 0 : le.scopeSpans) || [];
      return ZQ(ZQ({}, ee), {}, {
        resourceSpans: [ZQ(ZQ({}, Me), {}, {
          scopeSpans: [...ae, ...Re]
        })]
      })
    }

    function Qa(ee) {
      let Qe = {
        meta: {}
      };
      return void 0 !== ee[0] && (Qe.meta = ee[0].meta), ee.forEach((ee => {
        switch (ee.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const je = DM[ee.type],
              le = Qe[je];
            Qe = ZQ(ZQ({}, Qe), {}, {
              [je]: void 0 === le ? [ee.payload] : [...le, ee.payload]
            });
            break
          }
          case "trace":
            Qe = ZQ(ZQ({}, Qe), {}, {
              traces: ea(Qe.traces, ee.payload.resourceSpans)
            })
        }
      })), Qe
    }
    var ja = class extends uM {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-console", this.version = jj
      }
      send(ee) {
        var Qe;
        return this.unpatchedConsole[null !== (Qe = this.options.level) && void 0 !== Qe ? Qe : pj.DEBUG]("New event", Qa([ee]))
      }
    };
    const la = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Ma = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      aa = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Ra = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      na = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Ya = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function ra(ee) {
      let {
        weekday: Qe,
        day: je,
        month: le,
        year: Me,
        hour: ae,
        minute: Re,
        second: ne
      } = ee;
      if (Me < 1900 || je < 1 || ae > 23 || Re > 59 || ne > 60) return;
      const Ye = 60 === ne,
        re = new Date(0);
      return re.setUTCFullYear(Me, le, je), re.setUTCHours(ae, Re, Ye ? 59 : ne, 0), re.getUTCDay() === Qe && re.getUTCDate() === je && re.getUTCMonth() === le && re.getUTCFullYear() === Me && re.getUTCHours() === ae && re.getUTCMinutes() === Re && re.getUTCSeconds() === (Ye ? 59 : ne) ? re.getTime() + (Ye ? 1e3 : 0) : void 0
    }
    var oa = class {
      constructor(ee) {
        this.options = ee, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var ee = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Qe = this.sequence++;
        let je = !1;
        return {
          deliver: function() {
            var je = kl((function*(je) {
              const le = ee.options.getNow();
              let Me, ae = 0;
              for (;;) {
                var Re, ne, Ye;
                const re = ee.options.retry.maxAttempts - ae,
                  oe = yield ee.runAttempt((() => je(re, ee.unloading)), ae > 0);
                if (ae += oe.attemptsMade, "success" === oe.kind) return {
                  kind: "success",
                  attempts: ae,
                  elapsedTimeMs: ee.options.getNow() - le
                };
                if (Me = oe.failure, "terminal" === oe.kind || ee.unloading) return {
                  kind: "terminal",
                  attempts: ae,
                  elapsedTimeMs: ee.options.getNow() - le,
                  failure: Me
                };
                if (ae >= ee.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: ae,
                  elapsedTimeMs: ee.options.getNow() - le,
                  failure: Me,
                  reason: "retries-exhausted"
                };
                if (null != oe.retryAfterMs && oe.retryAfterMs > ee.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: ae,
                  elapsedTimeMs: ee.options.getNow() - le,
                  failure: Me,
                  reason: "retry-after-too-long"
                };
                const Ke = Math.min(null !== (Re = oe.retryAfterMs) && void 0 !== Re ? Re : ee.options.retry.initialBackoffMs * Math.pow(ee.options.retry.backoffMultiplier, ae - 1), ee.options.retry.maxBackoffMs);
                if (null === (ne = (Ye = ee.options).onRetry) || void 0 === ne || ne.call(Ye, Ke, ae + 1), yield ee.waitForTurn(Qe, Ke)) {
                  const Qe = ee.options.retry.maxAttempts - ae,
                    Me = yield ee.runAttempt((() => je(Qe, !0)));
                  return ae += Me.attemptsMade, {
                    kind: "success" === Me.kind ? "success" : "terminal",
                    attempts: ae,
                    elapsedTimeMs: ee.options.getNow() - le,
                    failure: "success" === Me.kind ? void 0 : Me.failure
                  }
                }
              }
            }));
            return function(ee) {
              return je.apply(this, arguments)
            }
          }(),
          release: () => {
            je || (je = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const ee = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Qe of ee) Qe.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((je, le) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Qe = () => {
                this.inProgress--, this.runNextAttempt()
              };
              ee().then((ee => {
                Qe(), je(ee)
              }), (ee => {
                Qe(), le(ee)
              }))
            },
            isRedelivery: Qe
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const ee = this.options.getNow(),
            Qe = this.attemptQueue.findIndex((Qe => {
              let {
                isRedelivery: je
              } = Qe;
              return this.unloading || !je || ee >= this.nextSendAt
            }));
          if (Qe < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - ee)));
          const [je] = this.attemptQueue.splice(Qe, 1);
          je.isRedelivery && !this.unloading && (this.nextSendAt = ee + 1), je.run()
        }
      }
      waitForTurn(ee, Qe) {
        const je = Math.min(Qe * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Qe => {
          this.waiting.push({
            sequence: ee,
            readyAt: this.options.getNow() + je,
            resolve: Qe
          }), this.waiting.sort(((ee, Qe) => ee.readyAt === Qe.readyAt ? ee.sequence - Qe.sequence : ee.readyAt - Qe.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const ee = this.waiting[0],
          Qe = ee.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Qe = this.waiting.indexOf(ee);
          Qe >= 0 && this.waiting.splice(Qe, 1), ee.resolve(!1), this.scheduleNext()
        }), Math.max(0, Qe - this.options.getNow()))
      }
    };

    function Ka(ee, Qe) {
      if (null == ee) return {};
      var je, le, Me = function(ee, Qe) {
        if (null == ee) return {};
        var je = {};
        for (var le in ee)
          if ({}.hasOwnProperty.call(ee, le)) {
            if (Qe.includes(le)) continue;
            je[le] = ee[le]
          } return je
      }(ee, Qe);
      if (Object.getOwnPropertySymbols) {
        var ae = Object.getOwnPropertySymbols(ee);
        for (le = 0; le < ae.length; le++) je = ae[le], Qe.includes(je) || {}.propertyIsEnumerable.call(ee, je) && (Me[je] = ee[je])
      }
      return Me
    }

    function ia(ee) {
      const {
        size: Qe,
        concurrency: je
      } = ee, le = [];
      let Me = 0;
      const ae = () => {
        if (Me < je && le.length) {
          const {
            producer: ee,
            resolve: Qe,
            reject: je
          } = le.shift();
          Me++, ee().then((ee => {
            Me--, ae(), Qe(ee)
          }), (ee => {
            Me--, ae(), je(ee)
          }))
        }
      };
      return {
        add: ee => {
          if (le.length + Me >= Qe) throw new Error("Task buffer full");
          return new Promise(((Qe, je) => {
            le.push({
              producer: ee,
              resolve: Qe,
              reject: je
            }), ae()
          }))
        }
      }
    }
    const Aa = ["headers"],
      wa = ["keepalive", "signal"],
      fa = new Set([408, 425, 429, 500, 502, 503, 504]),
      Na = new Set([429, 503]);
    let Pa = 0,
      ma = 0;
    var pa = class extends Error {};
    var ca = class extends uM {
      constructor(ee) {
        var Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe;
        super(), this.options = ee, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = jj, this.pendingCustomSends = 0, this.getNow = null !== (Qe = ee.getNow) && void 0 !== Qe ? Qe : Date.now, this.requestTimeoutMs = null !== (je = ee.requestTimeoutMs) && void 0 !== je ? je : 1e4, this.compressionEnabled = null !== (le = ee.requestCompression) && void 0 !== le && le && "undefined" !== typeof CompressionStream, ee.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new oa({
          bufferSize: null !== (Me = ee.bufferSize) && void 0 !== Me ? Me : 30,
          concurrency: null !== (ae = ee.concurrency) && void 0 !== ae ? ae : 5,
          retry: {
            maxAttempts: null !== (Re = null === (ne = ee.retry) || void 0 === ne ? void 0 : ne.maxAttempts) && void 0 !== Re ? Re : 3,
            initialBackoffMs: null !== (Ye = null !== (re = null === (oe = ee.retry) || void 0 === oe ? void 0 : oe.initialBackoffMs) && void 0 !== re ? re : ee.defaultRateLimitBackoffMs) && void 0 !== Ye ? Ye : 1e3,
            maxBackoffMs: null !== (Ke = null === (ie = ee.retry) || void 0 === ie ? void 0 : ie.maxBackoffMs) && void 0 !== Ke ? Ke : 3e4,
            backoffMultiplier: null !== (Ae = null === (we = ee.retry) || void 0 === we ? void 0 : we.backoffMultiplier) && void 0 !== Ae ? Ae : 2
          },
          getNow: this.getNow,
          getRandom: null !== (fe = ee.getRandom) && void 0 !== fe ? fe : Math.random,
          onRetry: (ee, Qe) => {
            this.logDebug(`Retrying failed request after ${ee}ms. Attempt ${Qe}.`)
          }
        }), this.customPromiseBuffer = ia({
          size: null !== (Ne = ee.bufferSize) && void 0 !== Ne ? Ne : 30,
          concurrency: null !== (Pe = ee.concurrency) && void 0 !== Pe ? Pe : 5
        }), this.defaultPromiseBuffer = {
          add: ee => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(ee);
            const Qe = this.deliveryQueue.reserve();
            if (!Qe) throw new Error("Task buffer full");
            return this.runBufferedTask(Qe, ee)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (ee => {
          ee.persisted && this.deliveryQueue.resume()
        })))
      }
      send(ee) {
        var Qe = this;
        return kl((function*() {
          const je = Qe.promiseBuffer;
          if (je !== Qe.defaultPromiseBuffer || je.add !== Qe.defaultBufferAdd) {
            Qe.pendingCustomSends++;
            try {
              yield je.add((() => Qe.deliver(ee)))
            } catch (le) {
              Qe.logError("Permanent delivery failure", {
                error: le,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Qe.pendingCustomSends--
            }
          } else yield Qe.deliver(ee)
        }))()
      }
      runBufferedTask(ee, Qe) {
        return kl((function*() {
          let je;
          try {
            return yield ee.deliver(kl((function*() {
              return je = yield Qe(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), je
          } finally {
            ee.release()
          }
        }))()
      }
      deliver(ee) {
        var Qe = this;
        return kl((function*() {
          const je = Qe.deliveryQueue.reserve();
          if (je) try {
            const le = yield Qe.prepareRequest(ee), Me = yield je.deliver(((ee, je) => Qe.performAttempt(le, ee, je)));
            "terminal" === Me.kind && Qe.logError("retries-exhausted" === Me.reason ? "Delivery retries exhausted" : "Permanent delivery failure", oQ(oQ({}, Me.failure), {}, {
              reason: Me.reason,
              attempts: Me.attempts,
              elapsedTimeMs: Me.elapsedTimeMs
            }))
          } catch (le) {
            Qe.logError("Permanent delivery failure", {
              error: le,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            je.release()
          } else Qe.logError("Permanent delivery failure", {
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
        var Qe = this;
        return kl((function*() {
          var je, le;
          const Me = Qa(ee),
            ae = null === (je = Me.meta.session) || void 0 === je ? void 0 : je.id,
            Re = JSON.stringify(Me),
            ne = null !== (le = Qe.options.requestOptions) && void 0 !== le ? le : {},
            {
              headers: Ye = {}
            } = ne,
            re = Ka(ne, Aa),
            {
              keepalive: oe,
              signal: Ke
            } = re,
            ie = Ka(re, wa),
            Ae = {};
          for (const [ee, Qe] of Object.entries(Ye)) Ae[ee] = "function" === typeof Qe ? yield Qe(): Qe;
          let we = Re,
            fe = function(ee) {
              return "undefined" === typeof TextEncoder ? ee.length : (new TextEncoder).encode(ee).byteLength
            }(Re);
          const Ne = {};
          return Qe.compressionEnabled && (we = yield Qe.compress(Re), fe = we.size, Ne["Content-Encoding"] = "gzip"), {
            bodySize: fe,
            sessionId: ae,
            requestInit: oQ({
              method: "POST",
              headers: oQ(oQ(oQ(oQ(oQ({
                "Content-Type": "application/json"
              }, Ne), Ae), Qe.options.apiKey ? {
                "x-api-key": Qe.options.apiKey
              } : {}), ae ? {
                "x-faro-session-id": ae
              } : {}), {}, {
                "Idempotency-Key": PQ(20)
              }),
              body: we
            }, ie)
          }
        }))()
      }
      performAttempt(ee, Qe, je) {
        var le = this;
        return kl((function*() {
          var Me;
          const ae = null === (Me = le.options.requestOptions) || void 0 === Me ? void 0 : Me.signal;
          if (null === ae || void 0 === ae ? void 0 : ae.aborted) return {
            kind: "terminal",
            failure: {
              error: ae.reason
            },
            attemptsMade: 0
          };
          let Re = 0;
          try {
            var ne;
            const Me = yield le.fetchWithKeepaliveFallback(ee.requestInit, ee.bodySize, !!je || (null === (ne = le.options.requestOptions) || void 0 === ne ? void 0 : ne.keepalive), Qe, (() => Re++));
            if (le.handleResponse(Me, ee.sessionId), Me.status >= 200 && Me.status < 300) return {
              kind: "success",
              attemptsMade: Re
            };
            const ae = {
              status: Me.status
            };
            return !fa.has(Me.status) || je ? {
              kind: "terminal",
              failure: ae,
              attemptsMade: Re
            } : {
              kind: "retry",
              failure: ae,
              attemptsMade: Re,
              retryAfterMs: Na.has(Me.status) ? le.getRetryAfterDelayMs(Me) : void 0
            }
          } catch (Ye) {
            const ee = {
              error: Ye
            };
            return (null === ae || void 0 === ae ? void 0 : ae.aborted) || !le.isFetchNetworkError(Ye) || je ? {
              kind: "terminal",
              failure: ee,
              attemptsMade: Re
            } : {
              kind: "retry",
              failure: ee,
              attemptsMade: Re
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(ee, Qe, je, le, Me) {
        var ae = this;
        return kl((function*() {
          const Re = ae.getNow(),
            ne = ae.reserveKeepalive(Qe, je);
          try {
            return yield ae.fetchWithTimeout(oQ(oQ({}, ee), {}, {
              keepalive: ne.keepalive
            }), ae.requestTimeoutMs, Me)
          } catch (re) {
            var Ye;
            if (ne.keepalive && le > 1 && ae.isFetchNetworkError(re) && !(re instanceof pa) && !(null === (Ye = ae.options.requestOptions) || void 0 === Ye || null === (Ye = Ye.signal) || void 0 === Ye ? void 0 : Ye.aborted)) {
              ae.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Qe = ae.requestTimeoutMs - (ae.getNow() - Re);
              return ae.fetchWithTimeout(oQ(oQ({}, ee), {}, {
                keepalive: !1
              }), Qe, Me)
            }
            throw re
          } finally {
            ne.release()
          }
        }))()
      }
      fetchWithTimeout(ee, Qe, je) {
        var le = this;
        return kl((function*() {
          var Me;
          const ae = null === (Me = le.options.requestOptions) || void 0 === Me ? void 0 : Me.signal;
          if (le.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return je(), fetch(le.options.url, oQ(oQ({}, ee), {}, {
            signal: ae
          }));
          if (Qe <= 0) throw new pa("Request timed out");
          const Re = new AbortController,
            ne = () => Re.abort(null === ae || void 0 === ae ? void 0 : ae.reason);
          null === ae || void 0 === ae || ae.addEventListener("abort", ne, {
            once: !0
          });
          let Ye = !1;
          const re = setTimeout((() => {
            Ye = !0, Re.abort()
          }), Qe);
          try {
            return je(), yield fetch(le.options.url, oQ(oQ({}, ee), {}, {
              signal: Re.signal
            }))
          } catch (oe) {
            if (Ye && !(null === ae || void 0 === ae ? void 0 : ae.aborted)) throw new pa("Request timed out");
            throw oe
          } finally {
            clearTimeout(re), null === ae || void 0 === ae || ae.removeEventListener("abort", ne)
          }
        }))()
      }
      getRetryAfterDelayMs(ee) {
        const Qe = ee.headers.get("Retry-After");
        if (!Qe) return;
        if (/^\d+$/.test(Qe)) {
          const ee = 1e3 * Number(Qe);
          return Number.isFinite(ee) ? ee : Number.POSITIVE_INFINITY
        }
        const je = this.getNow(),
          le = function(ee, Qe) {
            const je = la.exec(ee);
            if (je) {
              const [, ee, Qe, le, Me, ae, Re, ne] = je;
              return ra({
                weekday: Ra.indexOf(ee),
                day: Number(Qe),
                month: Ya.indexOf(le),
                year: Number(Me),
                hour: Number(ae),
                minute: Number(Re),
                second: Number(ne)
              })
            }
            const le = Ma.exec(ee);
            if (le) {
              const [, ee, je, Re, ne, Ye, re, oe] = le, Ke = new Date(Qe);
              if (Number.isNaN(Ke.getTime())) return;
              const ie = Ke.getUTCFullYear();
              let Ae = 100 * Math.floor(ie / 100) + Number(ne);
              Ae < ie && (Ae += 100);
              const we = Ya.indexOf(Re),
                fe = {
                  month: we,
                  day: Number(je),
                  hour: Number(Ye),
                  minute: Number(re),
                  second: Number(oe),
                  millisecond: 0
                },
                Ne = {
                  month: Ke.getUTCMonth(),
                  day: Ke.getUTCDate(),
                  hour: Ke.getUTCHours(),
                  minute: Ke.getUTCMinutes(),
                  second: Ke.getUTCSeconds(),
                  millisecond: Ke.getUTCMilliseconds()
                };
              return (Ae > ie + 50 || Ae === ie + 50 && (ae = Ne, ((Me = fe).month - ae.month || Me.day - ae.day || Me.hour - ae.hour || Me.minute - ae.minute || Me.second - ae.second || Me.millisecond - ae.millisecond) > 0)) && (Ae -= 100), ra({
                weekday: na.indexOf(ee),
                day: Number(je),
                month: we,
                year: Ae,
                hour: Number(Ye),
                minute: Number(re),
                second: Number(oe)
              })
            }
            var Me, ae;
            const Re = aa.exec(ee);
            if (!Re) return;
            const [, ne, Ye, re, oe, Ke, ie, Ae, we] = Re;
            return ra({
              weekday: Ra.indexOf(ne),
              day: Number(null !== re && void 0 !== re ? re : oe),
              month: Ya.indexOf(Ye),
              year: Number(we),
              hour: Number(Ke),
              minute: Number(ie),
              second: Number(Ae)
            })
          }(Qe, je);
        return null == le ? void 0 : Math.max(0, le - je)
      }
      reserveKeepalive(ee, Qe) {
        if (!1 === Qe || ee > 6e4 || Pa + ee > 6e4 || ma >= 9) return {
          keepalive: !1,
          release: dQ
        };
        Pa += ee, ma++;
        let je = !1;
        return {
          keepalive: !0,
          release: () => {
            je || (je = !0, Pa -= ee, ma--)
          }
        }
      }
      handleResponse(ee, Qe) {
        202 === ee.status && "invalid" === ee.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Qe), ee.text().catch(dQ)
      }
      isFetchNetworkError(ee) {
        return ee instanceof TypeError || ee instanceof pa || ee instanceof DOMException && "AbortError" === ee.name
      }
      compress(ee) {
        return kl((function*() {
          const Qe = [],
            je = new ReadableStream({
              start(Qe) {
                Qe.enqueue((new TextEncoder).encode(ee)), Qe.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: ee,
              value: le
            } = yield je.read();
            if (ee) return new Blob(Qe);
            Qe.push(le)
          }
        }))()
      }
      extendFaroSession(ee, Qe, je) {
        var le, Me;
        const ae = ee.sessionTracking;
        if (!(null === ae || void 0 === ae ? void 0 : ae.enabled)) return void Qe("Session expired.");
        const {
          fetchUserSession: Re,
          storeUserSession: ne
        } = bQ(ae), Ye = null === (le = this.metas.value.session) || void 0 === le ? void 0 : le.id, re = null === (Me = Re()) || void 0 === Me ? void 0 : Me.sessionId;
        je && je === Ye && je === re ? (zQ({
          fetchUserSession: Re,
          storeUserSession: ne
        })({
          forceSessionExtend: !0
        }), Qe("Session expired; created new session.")) : Qe("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const va = () => {
      const ee = window.k6;
      return {
        k6: oQ({
          isK6Browser: !0
        }, (null === ee || void 0 === ee ? void 0 : ee.testRunId) && {
          testRunId: null === ee || void 0 === ee ? void 0 : ee.testRunId
        })
      }
    };
    let Sa, ha;

    function Ga() {
      let {
        generatePageId: ee,
        initialPageMeta: Qe
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const je = location.href;
        return Be(ee) && Sa !== je && (Sa = je, ha = ee(location)), {
          page: oQ(oQ({
            url: je
          }, ha ? {
            id: ha
          } : {}), Qe)
        }
      }
    }

    function Fa() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DQ,
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const je = OQ;
      return Qe > 0 && (je.error = Qe >= 1 ? function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        ee.error(`${je.prefix}\n`, ...le)
      } : dQ, je.warn = Qe >= 2 ? function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        ee.warn(`${je.prefix}\n`, ...le)
      } : dQ, je.info = Qe >= 3 ? function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        ee.info(`${je.prefix}\n`, ...le)
      } : dQ, je.debug = Qe >= 4 ? function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        ee.debug(`${je.prefix}\n`, ...le)
      } : dQ), je
    }
    const ga = "faro",
      ta = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Ba = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function za(ee) {
      var Qe, je, Me, ae, Re, ne;
      const Ye = [],
        oe = Fa(ee.unpatchedConsole, ee.internalLoggerLevel);
      ee.transports ? ((ee.url || ee.apiKey) && oe.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Ye.push(...ee.transports)) : ee.url ? Ye.push(new ca({
        url: ee.url,
        apiKey: ee.apiKey,
        requestCompression: ee.requestCompression
      })) : oe.error('either "url" or "transports" must be defined');
      const {
        dedupe: Ke = !0,
        eventDomain: ie = le,
        globalObjectKey: Ae = ga,
        instrumentations: we = sM(),
        internalLoggerLevel: fe = XQ,
        isolate: Ne = !1,
        logArgsSerializer: Pe = Lj,
        metas: me = Ta(ee),
        paused: pe = !1,
        preventGlobalExposure: ce = !1,
        unpatchedConsole: ve = DQ,
        url: Se,
        experimental: he
      } = ee, Ge = Ka(ee, Ba), Fe = null !== (Qe = null === he || void 0 === he ? void 0 : he.trackNavigation) && void 0 !== Qe && Qe, ge = {
        dataAttributeName: ul(null !== (je = null === (Me = ee.userActionsInstrumentation) || void 0 === Me ? void 0 : Me.dataAttributeName) && void 0 !== je ? je : xl),
        excludeItem: null === (ae = ee.userActionsInstrumentation) || void 0 === ae ? void 0 : ae.excludeItem,
        initialActivityTimeout: Zl(null === (Re = ee.userActionsInstrumentation) || void 0 === Re ? void 0 : Re.initialActivityTimeout, 100, (ee => oe.warn(ee)))
      };
      return oQ(oQ({}, Ge), {}, {
        batching: oQ(oQ({}, ta), ee.batching),
        dedupe: Ke,
        globalObjectKey: Ae,
        instrumentations: La(we, ee),
        internalLoggerLevel: fe,
        isolate: Ne,
        logArgsSerializer: Pe,
        metas: me,
        parseStacktrace: fj,
        paused: pe,
        preventGlobalExposure: ce,
        transports: Ye,
        unpatchedConsole: ve,
        eventDomain: ie,
        ignoreUrls: [...null !== (ne = ee.ignoreUrls) && void 0 !== ne ? ne : [], ...Se ? [Se] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: oQ(oQ(oQ({}, re), ee.sessionTracking), Ua({
          trackGeolocation: ee.trackGeolocation,
          sessionTracking: ee.sessionTracking
        })),
        userActionsInstrumentation: ge,
        experimental: {
          trackNavigation: Fe
        }
      })
    }

    function La(ee, Qe) {
      let {
        experimental: je
      } = Qe;
      var le;
      const Me = null !== (le = null === je || void 0 === je ? void 0 : je.trackNavigation) && void 0 !== le && le;
      return ee.filter((ee => !("@grafana/faro-web-sdk:instrumentation-navigation" === ee.name && !Me)))
    }

    function Ta(ee) {
      var Qe, je, le;
      const {
        page: Me,
        generatePageId: ae
      } = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.pageTracking) && void 0 !== Qe ? Qe : {}, Re = [XM, xM, Ga({
        generatePageId: ae,
        initialPageMeta: Me
      }), ...null !== (je = ee.metas) && void 0 !== je ? je : [], VM];
      return te(null === (le = window) || void 0 === le ? void 0 : le.k6) ? [...Re, va] : Re
    }

    function Ua(ee) {
      let {
        trackGeolocation: Qe,
        sessionTracking: je
      } = ee;
      var le;
      const Me = {};
      return Fe(Qe) && (Me.geoLocationTrackingEnabled = Qe), Xe(Me) ? {} : {
        session: oQ(oQ({}, null !== (le = null === je || void 0 === je ? void 0 : je.session) && void 0 !== le ? le : {}), {}, {
          overrides: Me
        })
      }
    }
    const qa = new WeakSet;

    function Ja(ee) {
      return qa.add(ee), ee
    }

    function Wa(ee, Qe) {
      if (ee.capture) return Ja(ee.capture(Qe));
      const je = Ja(ee.value);
      return null === Qe || void 0 === Qe || Qe(), je
    }

    function Ca(ee) {
      const Qe = `__faroBundleId_${ee}`,
        je = null === oe || void 0 === oe ? void 0 : oe[Qe];
      if ("string" === typeof je && "" !== je) return je;
      const le = "undefined" !== typeof window ? window[Qe] : void 0;
      return "string" === typeof le && "" !== le ? le : void 0
    }

    function ya(ee) {
      var Qe, je;
      const le = ee.config.app.name,
        Me = le ? function(ee) {
          return null === oe || void 0 === oe ? void 0 : oe[`__faroGitHash_${ee}`]
        }(le) : void 0,
        ae = {
          sdk: {
            version: jj,
            name: "faro"
          },
          app: ZQ({
            bundleId: le && Ca(le)
          }, void 0 !== Me ? {
            gitHash: Me
          } : {})
        },
        Re = null === (Qe = ee.config.sessionTracking) || void 0 === Qe ? void 0 : Qe.session;
      Re && ee.api.setSession(Re), ee.config.app && (ae.app = ZQ(ZQ({}, ee.config.app), ae.app)), ee.config.user && (ae.user = ee.config.user), ee.config.view && (ae.view = ee.config.view), ee.metas.add(ae, ...null !== (je = ee.config.metas) && void 0 !== je ? je : [])
    }
    var Ia = class {
      constructor(ee, Qe) {
        var je, le;
        this.signalBuffer = [], this.itemLimit = null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.itemLimit) && void 0 !== je ? je : 50, this.sendTimeout = null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.sendTimeout) && void 0 !== le ? le : 250, this.paused = (null === Qe || void 0 === Qe ? void 0 : Qe.paused) || !1, this.sendFn = ee, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Qe = new Map;
        return ee.forEach((ee => {
          const je = JSON.stringify(ee.meta);
          let le = Qe.get(je);
          le = void 0 === le ? [ee] : [...le, ee], Qe.set(je, le)
        })), Array.from(Qe.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const ee = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(ee).forEach(this.sendFn)
        } catch (Qe) {
          throw this.signalBuffer = [...ee, ...this.signalBuffer], this.trimBufferToLimit(), Qe
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Ha(ee, Qe, je, le) {
      var Me;
      Qe.debug("Initializing transports");
      const ae = [];
      let Re = [];
      const ne = ee => {
        let Qe = ee;
        for (const le of Re) {
          const ee = Qe.map(le).filter(Boolean);
          if (0 === ee.length) return [];
          Qe = sa(ee, je)
        }
        return Qe
      };
      let Ye;
      (null === (Me = je.batching) || void 0 === Me ? void 0 : Me.enabled) && (Ye = new Ia((ee => {
        const je = ne(ee);
        if (0 !== je.length)
          for (const le of ae) Qe.debug(`Transporting item using ${le.name}\n`, je), le.isBatched() && le.send(je)
      }), {
        sendTimeout: je.batching.sendTimeout,
        itemLimit: je.batching.itemLimit,
        paused: je.paused
      }));
      return {
        add: function() {
          Qe.debug("Adding transports");
          for (var Me = arguments.length, Re = new Array(Me), ne = 0; ne < Me; ne++) Re[ne] = arguments[ne];
          Re.forEach((Me => {
            Qe.debug(`Adding "${Me.name}" transport`), ae.some((ee => ee === Me)) ? Qe.warn(`Transport ${Me.name} is already added`) : (Me.unpatchedConsole = ee, Me.internalLogger = Qe, Me.config = je, Me.metas = le, ae.push(Me))
          }))
        },
        addBeforeSendHooks: function() {
          Qe.debug("Adding beforeSendHooks\n", Re);
          for (var ee = arguments.length, je = new Array(ee), le = 0; le < ee; le++) je[le] = arguments[le];
          je.forEach((ee => {
            ee && Re.push(ee)
          }))
        },
        getBeforeSendHooks: () => [...Re],
        execute: ee => {
          var Me;
          if (!je.paused && HQ(le).shouldCapture()) {
            if (Ke = ee.meta, !qa.has(Ke)) {
              var Re, re, oe;
              const Qe = null === (Re = le.value.session) || void 0 === Re ? void 0 : Re.id,
                Me = Wa(le);
              if (je.paused) return;
              const ae = ZQ({}, ee.meta);
              (null === (re = ae.session) || void 0 === re ? void 0 : re.id) === Qe && (null === (oe = Me.session) || void 0 === oe ? void 0 : oe.id) !== Qe && (void 0 === Me.session ? delete ae.session : ae.session = Me.session), ee = ZQ(ZQ({}, ee), {}, {
                meta: Ja(ae)
              })
            }
            var Ke;
            (null === (Me = je.batching) || void 0 === Me ? void 0 : Me.enabled) && (null === Ye || void 0 === Ye || Ye.addItem(ee)), (ee => {
              var le;
              if ((null === (le = je.batching) || void 0 === le ? void 0 : le.enabled) && ae.every((ee => ee.isBatched()))) return;
              const [Me] = ne([ee]);
              if (void 0 !== Me)
                for (const ne of ae) {
                  var Re;
                  Qe.debug(`Transporting item using ${ne.name}\n`, Me), ne.isBatched() ? (null === (Re = je.batching) || void 0 === Re ? void 0 : Re.enabled) || ne.send([Me]) : ne.send(Me)
                }
            })(ee)
          }
        },
        isPaused: () => je.paused,
        pause: () => {
          Qe.debug("Pausing transports"), null === Ye || void 0 === Ye || Ye.pause(), je.paused = !0
        },
        remove: function() {
          Qe.debug("Removing transports");
          for (var ee = arguments.length, je = new Array(ee), le = 0; le < ee; le++) je[le] = arguments[le];
          je.forEach((ee => {
            Qe.debug(`Removing "${ee.name}" transport`);
            const je = ae.indexOf(ee); - 1 !== je ? ae.splice(je, 1) : Qe.warn(`Transport "${ee.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var ee = arguments.length, je = new Array(ee), le = 0; le < ee; le++) je[le] = arguments[le];
          Qe.debug("Removing beforeSendHooks"), Re = Re.filter((ee => !je.includes(ee)))
        },
        get transports() {
          return [...ae]
        },
        unpause: () => {
          Qe.debug("Unpausing transports"), null === Ye || void 0 === Ye || Ye.start(), je.paused = !1
        }
      }
    }

    function sa(ee, Qe) {
      if (Qe.preserveOriginalError)
        for (const je of ee) "exception" === je.type && delete je.payload.originalError;
      return ee
    }
    let ba = DQ;

    function da(ee) {
      var Qe;
      return ba = null !== (Qe = ee.unpatchedConsole) && void 0 !== Qe ? Qe : ba, ba
    }
    let ka, Oa = OQ;

    function Xa(ee, Qe) {
      return Oa = Fa(ee, Qe.internalLoggerLevel), Oa
    }

    function xa(ee) {
      let {
        internalLogger: Qe,
        config: je,
        metas: le,
        transports: Me,
        tracesApi: ae,
        userActionsApi: Re
      } = ee;
      var ne;
      Qe.debug("Initializing exceptions API");
      let Ye = null;
      ka = null !== (ne = je.parseStacktrace) && void 0 !== ne ? ne : ka;
      const re = ee => {
          Qe.debug("Changing stacktrace parser"), ka = null !== ee && void 0 !== ee ? ee : ka
        },
        {
          ignoreErrors: oe = [],
          preserveOriginalError: Ke
        } = je;
      return re(je.parseStacktrace), {
        changeStacktraceParser: re,
        getStacktraceParser: () => ka,
        pushError: function(ee) {
          let {
            skipDedupe: ne,
            stackFrames: re,
            type: ie,
            context: Ae,
            spanContext: we,
            timestampOverwriteMs: fe,
            originalError: Ne,
            fingerprint: Pe,
            fatal: me
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(ee, Qe) {
              const {
                message: je,
                name: le,
                stack: Me
              } = Qe;
              return ae = ee, Re = je + " " + le + " " + Me, ae.some((ee => Se(ee) ? Re.includes(ee) : !!Re.match(ee)));
              var ae, Re
            }(oe, null !== Ne && void 0 !== Ne ? Ne : ee)) try {
            var pe, ce;
            if (!HQ(le).shouldCapture()) return;
            const oe = WQ(ZQ(ZQ({}, function(ee) {
                let Qe = ee.cause;
                Ce(Qe) ? Qe = ee.cause.toString() : null !== Qe && (te(ee.cause) || ze(ee.cause)) ? Qe = JQ(ee.cause) : null != Qe && (Qe = ee.cause.toString());
                return null == Qe ? {} : {
                  cause: Qe
                }
              }(null !== Ne && void 0 !== Ne ? Ne : ee)), null !== Ae && void 0 !== Ae ? Ae : {})),
              Se = ZQ(ZQ(ZQ(ZQ({
                type: ie || ee.name || "Error",
                value: ee.message,
                timestamp: fe ? fQ(fe) : wQ(),
                trace: we ? {
                  trace_id: we.traceId,
                  span_id: we.spanId
                } : ae.getTraceContext()
              }, Xe(oe) ? {} : {
                context: oe
              }), Ke ? {
                originalError: Ne
              } : {}), Pe ? {
                fingerprint: Pe
              } : {}), void 0 !== me ? {
                fatal: me
              } : {});
            re = null !== (pe = re) && void 0 !== pe ? pe : ee.stack ? null === ka || void 0 === ka ? void 0 : ka(ee).frames : void 0, (null === re || void 0 === re ? void 0 : re.length) && (Se.stacktrace = {
              frames: re
            });
            const he = {
              type: Se.type,
              value: Se.value,
              stacktrace: Se.stacktrace,
              context: Se.context,
              fingerprint: Se.fingerprint,
              fatal: null !== (ce = Se.fatal) && void 0 !== ce && ce
            };
            if (!ne && je.dedupe && !ve(Ye) && mQ(he, Ye)) return void Qe.debug("Skipping error push because it is the same as the last one\n", Se);
            const Ge = Ye,
              Fe = Wa(le);
            if (Ye !== Ge && !ne && je.dedupe && mQ(he, Ye)) return;
            Ye = he;
            const ge = {
              meta: Fe,
              payload: Se,
              type: "exception"
            };
            Qe.debug("Pushing exception\n", ge), SM(Re.getActiveUserAction(), ge) || Me.execute(ge)
          } catch (he) {
            Qe.error("Error pushing event", he)
          }
        }
      }
    }

    function Ea(ee, Qe, je, le, Me) {
      Qe.debug("Initializing API");
      let ae = null;
      const Re = function(ee) {
          let {
            transports: Qe,
            internalLogger: je,
            config: le,
            pushEvent: Me
          } = ee;
          var ae;
          const Re = null === (ae = le.userActionsInstrumentation) || void 0 === ae ? void 0 : ae.excludeItem;
          let ne;
          const Ye = () => ne;
          return {
            startUserAction: (ee, le, ae) => {
              if (void 0 === Ye()) {
                const je = new cM({
                  name: ee,
                  transports: Qe,
                  attributes: le,
                  trigger: (null === ae || void 0 === ae ? void 0 : ae.triggerName) || "faroApiCall",
                  importance: (null === ae || void 0 === ae ? void 0 : ae.importance) || mM.Normal,
                  trackUserActionsExcludeItem: Re,
                  pushEvent: Me
                });
                return je.filter((ee => [3, 2].includes(ee))).first().subscribe((() => {
                  ne = void 0
                })), vM.notify({
                  type: PM,
                  userAction: je,
                  initialActivityTimeout: null === ae || void 0 === ae ? void 0 : ae.initialActivityTimeout
                }), ne = je, ne
              }
              je.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Ye
          }
        }({
          transports: Me,
          config: je,
          internalLogger: Qe,
          pushEvent: (ee, je, le, Me) => {
            ae ? ae(ee, je, le, Me) : Qe.warn("pushEventImpl is not initialized. Event dropped:", {
              name: ee,
              attributes: je,
              domain: le,
              options: Me
            })
          }
        }),
        ne = function(ee, Qe, je, le, Me) {
          let ae;
          return Qe.debug("Initializing traces API"), {
            getOTEL: () => ae,
            getTraceContext: () => {
              const ee = null === ae || void 0 === ae ? void 0 : ae.trace.getSpanContext(ae.context.active());
              return ee ? {
                trace_id: ee.traceId,
                span_id: ee.spanId
              } : void 0
            },
            initOTEL: (ee, je) => {
              Qe.debug("Initializing OpenTelemetry"), ae = {
                trace: ee,
                context: je
              }
            },
            isOTELInitialized: () => !!ae,
            pushTraces: ee => {
              try {
                if (!HQ(le).shouldCapture()) return;
                const je = {
                  type: "trace",
                  payload: ee,
                  meta: Wa(le)
                };
                Qe.debug("Pushing trace\n", je), Me.execute(je)
              } catch (je) {
                Qe.error("Error pushing trace\n", je)
              }
            }
          }
        }(0, Qe, 0, le, Me),
        Ye = {
          unpatchedConsole: ee,
          internalLogger: Qe,
          userActionsApi: Re,
          config: je,
          metas: le,
          transports: Me,
          tracesApi: ne
        },
        re = function(ee) {
          let {
            internalLogger: Qe,
            config: je,
            metas: le,
            transports: Me,
            tracesApi: ae,
            userActionsApi: Re
          } = ee, ne = null;
          return {
            pushEvent: function(ee, Ye, re) {
              let {
                skipDedupe: oe,
                spanContext: Ke,
                timestampOverwriteMs: ie,
                customPayloadTransformer: Ae = ee => ee
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!HQ(le).shouldCapture()) return;
                const we = WQ(Ye),
                  fe = Ae({
                    name: ee,
                    domain: null !== re && void 0 !== re ? re : je.eventDomain,
                    attributes: Xe(we) ? void 0 : we,
                    timestamp: ie ? fQ(ie) : wQ(),
                    trace: Ke ? {
                      trace_id: Ke.traceId,
                      span_id: Ke.spanId
                    } : ae.getTraceContext()
                  }),
                  Ne = {
                    name: fe.name,
                    attributes: fe.attributes,
                    domain: fe.domain
                  };
                if (!oe && je.dedupe && !ve(ne) && mQ(Ne, ne)) return void Qe.debug("Skipping event push because it is the same as the last one\n", fe);
                const Pe = ne,
                  me = Wa(le);
                if (ne !== Pe && !oe && je.dedupe && mQ(Ne, ne)) return;
                ne = Ne;
                const pe = {
                  meta: me,
                  payload: fe,
                  type: "event"
                };
                Qe.debug("Pushing event\n", pe), SM(Re.getActiveUserAction(), pe) || Me.execute(pe)
              } catch (we) {
                Qe.error("Error pushing event", we)
              }
            }
          }
        }(Ye);
      return ae = re.pushEvent, ZQ(ZQ(ZQ(ZQ(ZQ(ZQ(ZQ({}, ne), xa(Ye)), function(ee) {
        let Qe, je, le, Me, {
          internalLogger: ae,
          metas: Re
        } = ee;
        ae.debug("Initializing meta API");
        const ne = ee => {
            je && Re.remove(je), je = {
              user: ee
            }, Re.add(je)
          },
          Ye = (ee, je) => {
            var le;
            const Me = null === je || void 0 === je ? void 0 : je.overrides,
              ae = Me ? {
                overrides: ZQ(ZQ({}, null === Qe || void 0 === Qe || null === (le = Qe.session) || void 0 === le ? void 0 : le.overrides), Me)
              } : {};
            Qe && Re.remove(Qe), Qe = {
              session: ZQ(ZQ({}, Xe(ee) ? void 0 : ee), ae)
            }, Re.add(Qe)
          },
          re = (ee, Qe) => {
            HQ(Re).notifySessionUpdate({
              type: "replace",
              session: ee,
              overrides: null === Qe || void 0 === Qe ? void 0 : Qe.overrides
            }), Ye(ee, Qe)
          },
          oe = () => Re.value.session,
          Ke = () => Re.value.page;
        return {
          setUser: ne,
          resetUser: ne,
          setSession: re,
          resetSession: re,
          getSession: oe,
          setView: (ee, Qe) => {
            var je;
            if ((null === Qe || void 0 === Qe ? void 0 : Qe.overrides) && (HQ(Re).notifySessionUpdate({
                type: "overrides",
                overrides: Qe.overrides
              }), Ye(oe(), {
                overrides: Qe.overrides
              })), (null === le || void 0 === le || null === (je = le.view) || void 0 === je ? void 0 : je.name) === (null === ee || void 0 === ee ? void 0 : ee.name)) return;
            const Me = le;
            le = {
              view: ee
            }, Re.add(le), Me && Re.remove(Me)
          },
          getView: () => Re.value.view,
          setPage: ee => {
            var Qe;
            const je = Se(ee) ? ZQ(ZQ({}, null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.page) && void 0 !== Qe ? Qe : Ke()), {}, {
              id: ee
            }) : ee;
            Me && Re.remove(Me), Me = {
              page: je
            }, Re.add(Me)
          },
          getPage: Ke
        }
      }(Ye)), function(ee) {
        let {
          internalLogger: Qe,
          config: je,
          metas: le,
          transports: Me,
          tracesApi: ae,
          userActionsApi: Re
        } = ee;
        var ne;
        Qe.debug("Initializing logs API");
        let Ye = null;
        const re = null !== (ne = je.logArgsSerializer) && void 0 !== ne ? ne : Lj;
        return {
          pushLog: function(ee) {
            let {
              context: ne,
              level: oe,
              skipDedupe: Ke,
              spanContext: ie,
              timestampOverwriteMs: Ae
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!HQ(le).shouldCapture()) return;
              const we = WQ(ne),
                fe = {
                  message: re(ee),
                  level: null !== oe && void 0 !== oe ? oe : "log",
                  context: Xe(we) ? void 0 : we,
                  timestamp: Ae ? fQ(Ae) : wQ(),
                  trace: ie ? {
                    trace_id: ie.traceId,
                    span_id: ie.spanId
                  } : ae.getTraceContext()
                },
                Ne = {
                  message: fe.message,
                  level: fe.level,
                  context: fe.context
                };
              if (!Ke && je.dedupe && !ve(Ye) && mQ(Ne, Ye)) return void Qe.debug("Skipping log push because it is the same as the last one\n", fe);
              const Pe = Ye,
                me = Wa(le);
              if (Ye !== Pe && !Ke && je.dedupe && mQ(Ne, Ye)) return;
              Ye = Ne;
              const pe = {
                type: "log",
                payload: fe,
                meta: me
              };
              Qe.debug("Pushing log\n", pe), SM(Re.getActiveUserAction(), pe) || Me.execute(pe)
            } catch (we) {
              Qe.error("Error pushing log\n", we)
            }
          }
        }
      }(Ye)), function(ee) {
        let {
          internalLogger: Qe,
          config: je,
          metas: le,
          transports: Me,
          tracesApi: ae,
          userActionsApi: Re
        } = ee;
        Qe.debug("Initializing measurements API");
        let ne = null;
        return {
          pushMeasurement: function(ee) {
            let {
              skipDedupe: Ye,
              context: re,
              spanContext: oe,
              timestampOverwriteMs: Ke
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!HQ(le).shouldCapture()) return;
              const ie = WQ(re),
                Ae = ZQ(ZQ({}, ee), {}, {
                  trace: oe ? {
                    trace_id: oe.traceId,
                    span_id: oe.spanId
                  } : ae.getTraceContext(),
                  timestamp: Ke ? fQ(Ke) : wQ(),
                  context: Xe(ie) ? void 0 : ie
                }),
                we = {
                  type: Ae.type,
                  values: Ae.values,
                  context: Ae.context
                };
              if (!Ye && je.dedupe && !ve(ne) && mQ(we, ne)) return void Qe.debug("Skipping measurement push because it is the same as the last one\n", Ae);
              const fe = ne,
                Ne = Wa(le);
              if (ne !== fe && !Ye && je.dedupe && mQ(we, ne)) return;
              ne = we;
              const Pe = {
                type: "measurement",
                payload: Ae,
                meta: Ne
              };
              Qe.debug("Pushing measurement\n", Pe), SM(Re.getActiveUserAction(), Pe) || Me.execute(Pe)
            } catch (ie) {
              Qe.error("Error pushing measurement\n", ie)
            }
          }
        }
      }(Ye)), re), Re)
    }

    function Va(ee) {
      const Qe = da(ee),
        je = Xa(Qe, ee);
      if (we() && !ee.isolate) return void je.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      je.debug("Initializing");
      const le = function(ee, Qe) {
          let je, le = [],
            Me = [],
            ae = [],
            Re = 0,
            ne = 0;
          const Ye = () => le.reduce(((ee, Qe) => Object.assign(ee, Be(Qe) ? Qe() : Qe)), {}),
            re = () => {
              if (Me.length) {
                const ee = Ye();
                Me.forEach((Qe => Qe(ee)))
              }
            };
          return {
            add: function() {
              for (var ee = arguments.length, je = new Array(ee), Me = 0; Me < ee; Me++) je[Me] = arguments[Me];
              Qe.debug("Adding metas\n", je), le.push(...je), re()
            },
            remove: function() {
              for (var ee = arguments.length, je = new Array(ee), Me = 0; Me < ee; Me++) je[Me] = arguments[Me];
              Qe.debug("Removing metas\n", je), le = le.filter((ee => !je.includes(ee))), re()
            },
            addListener: ee => {
              Qe.debug("Adding metas listener\n", ee), Me.push(ee)
            },
            removeListener: ee => {
              Qe.debug("Removing metas listener\n", ee), Me = Me.filter((Qe => Qe !== ee))
            },
            capture: ee => {
              var Qe;
              const le = void 0 !== je,
                Me = null !== (Qe = je) && void 0 !== Qe ? Qe : ae;
              le || (je = Me, Re = 0, ne = Me.length);
              try {
                for (; Re < ne;) {
                  const ee = Me[Re++];
                  null === ee || void 0 === ee || ee()
                }
                const Qe = Ja(Ye());
                return null === ee || void 0 === ee || ee(), Qe
              } finally {
                le || (je = void 0)
              }
            },
            addCaptureListener: ee => {
              ae.push(ee)
            },
            removeCaptureListener: ee => {
              ae = ae.filter((Qe => Qe !== ee))
            },
            get value() {
              return Ye()
            }
          }
        }(0, je),
        Me = Ha(Qe, je, ee, le),
        ae = Ea(Qe, je, ee, le, Me),
        Re = function(ee, Qe, je, le, Me, ae) {
          Qe.debug("Initializing instrumentations");
          const Re = [];
          return {
            add: function() {
              Qe.debug("Adding instrumentations");
              for (var ne = arguments.length, Ye = new Array(ne), re = 0; re < ne; re++) Ye[re] = arguments[re];
              Ye.forEach((ne => {
                Qe.debug(`Adding "${ne.name}" instrumentation`), Re.some((ee => ee.name === ne.name)) ? Qe.warn(`Instrumentation ${ne.name} is already added`) : (ne.unpatchedConsole = ee, ne.internalLogger = Qe, ne.config = je, ne.metas = le, ne.transports = Me, ne.api = ae, Re.push(ne), ne.initialize())
              }))
            },
            get instrumentations() {
              return [...Re]
            },
            remove: function() {
              Qe.debug("Removing instrumentations");
              for (var ee = arguments.length, je = new Array(ee), le = 0; le < ee; le++) je[le] = arguments[le];
              je.forEach((ee => {
                var je, le;
                Qe.debug(`Removing "${ee.name}" instrumentation`);
                const Me = Re.reduce(((Qe, je, le) => null === Qe && je.name === ee.name ? le : null), null);
                null !== Me ? (null === (je = (le = Re[Me]).destroy) || void 0 === je || je.call(le), Re.splice(Me, 1)) : Qe.warn(`Instrumentation "${ee.name}" is not added`)
              }))
            }
          }
        }(Qe, je, ee, le, Me, ae),
        ne = Ne(Qe, je, ee, le, Me, ae, Re);
      return ya(ne),
        function(ee) {
          ee.transports.add(...ee.config.transports), ee.transports.addBeforeSendHooks(ee.config.beforeSend)
        }(ne),
        function(ee) {
          ee.instrumentations.add(...ee.config.instrumentations)
        }(ne), ne
    }

    function ua(ee) {
      const Qe = za(ee);
      if (Qe) return Va(Qe)
    }
  },
  8721: function(ee, Qe, je) {
    var le;
    ! function(Me, ae) {
      var Re = "function",
        ne = "undefined",
        Ye = "object",
        re = "string",
        oe = "major",
        Ke = "model",
        ie = "name",
        Ae = "type",
        we = "vendor",
        fe = "version",
        Ne = "architecture",
        Pe = "console",
        me = "mobile",
        pe = "tablet",
        ce = "smarttv",
        ve = "wearable",
        Se = "embedded",
        he = "Amazon",
        Ge = "Apple",
        Fe = "ASUS",
        ge = "BlackBerry",
        te = "Browser",
        Be = "Chrome",
        ze = "Firefox",
        Le = "Google",
        Te = "Honor",
        Ue = "Huawei",
        qe = "LG",
        Je = "Microsoft",
        We = "Motorola",
        Ce = "Nvidia",
        ye = "OnePlus",
        Ie = "Opera",
        He = "OPPO",
        se = "Samsung",
        be = "Sharp",
        de = "Sony",
        ke = "Xiaomi",
        Oe = "Zebra",
        Xe = "Facebook",
        xe = "Chromium OS",
        Ee = "Mac OS",
        Ve = " Browser",
        ue = function(ee) {
          for (var Qe = {}, je = 0; je < ee.length; je++) Qe[ee[je].toUpperCase()] = ee[je];
          return Qe
        },
        Ze = function(ee, Qe) {
          return typeof ee === re && -1 !== De(Qe).indexOf(De(ee))
        },
        De = function(ee) {
          return ee.toLowerCase()
        },
        eQ = function(ee, Qe) {
          if (typeof ee === re) return ee = ee.replace(/^\s\s*/, ""), typeof Qe === ne ? ee : ee.substring(0, 500)
        },
        QQ = function(ee, Qe) {
          for (var je, le, Me, ne, re, oe, Ke = 0; Ke < Qe.length && !re;) {
            var ie = Qe[Ke],
              Ae = Qe[Ke + 1];
            for (je = le = 0; je < ie.length && !re && ie[je];)
              if (re = ie[je++].exec(ee))
                for (Me = 0; Me < Ae.length; Me++) oe = re[++le], typeof(ne = Ae[Me]) === Ye && ne.length > 0 ? 2 === ne.length ? typeof ne[1] == Re ? this[ne[0]] = ne[1].call(this, oe) : this[ne[0]] = ne[1] : 3 === ne.length ? typeof ne[1] !== Re || ne[1].exec && ne[1].test ? this[ne[0]] = oe ? oe.replace(ne[1], ne[2]) : ae : this[ne[0]] = oe ? ne[1].call(this, oe, ne[2]) : ae : 4 === ne.length && (this[ne[0]] = oe ? ne[3].call(this, oe.replace(ne[1], ne[2])) : ae) : this[ne] = oe || ae;
            Ke += 2
          }
        },
        jQ = function(ee, Qe) {
          for (var je in Qe)
            if (typeof Qe[je] === Ye && Qe[je].length > 0) {
              for (var le = 0; le < Qe[je].length; le++)
                if (Ze(Qe[je][le], ee)) return "?" === je ? ae : je
            } else if (Ze(Qe[je], ee)) return "?" === je ? ae : je;
          return Qe.hasOwnProperty("*") ? Qe["*"] : ee
        },
        lQ = {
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
        MQ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [fe, [ie, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [fe, [ie, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ie, fe],
            [/opios[\/ ]+([\w\.]+)/i],
            [fe, [ie, Ie + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [fe, [ie, Ie + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [fe, [ie, Ie]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [fe, [ie, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [fe, [ie, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ie, fe],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [fe, [ie, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [fe, [ie, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [fe, [ie, "UC" + te]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [fe, [ie, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [fe, [ie, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [fe, [ie, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [fe, [ie, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [fe, [ie, "Smart Lenovo " + te]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ie, /(.+)/, "$1 Secure " + te], fe
            ],
            [/\bfocus\/([\w\.]+)/i],
            [fe, [ie, ze + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [fe, [ie, Ie + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [fe, [ie, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [fe, [ie, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [fe, [ie, Ie + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [fe, [ie, "MIUI" + Ve]],
            [/fxios\/([\w\.-]+)/i],
            [fe, [ie, ze]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [fe, [ie, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ie, /(.+)/, "$1Browser"], fe
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ie, /(.+)/, "$1" + Ve], fe
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [fe, [ie, se + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [fe, [ie, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ie, "Sogou Mobile"], fe
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ie, fe],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ie],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [fe, ie],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ie, Xe], fe
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ie, fe],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [fe, [ie, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [fe, [ie, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [fe, [ie, Be + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ie, Be + " WebView"], fe
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [fe, [ie, "Android " + te]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ie, fe],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [fe, [ie, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [fe, ie],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ie, [fe, jQ, {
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
            [ie, fe],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ie, "Netscape"], fe
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ie, fe],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [fe, [ie, ze + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ie, [fe, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ie, [fe, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Ne, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Ne, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Ne, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Ne, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Ne, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Ne, /ower/, "", De]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Ne, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Ne, De]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Ke, [we, se],
              [Ae, pe]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Ke, [we, se],
              [Ae, me]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Ke, [we, Ge],
              [Ae, me]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Ke, [we, Ge],
              [Ae, pe]
            ],
            [/(macintosh);/i],
            [Ke, [we, Ge]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Ke, [we, be],
              [Ae, me]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Ke, [we, Te],
              [Ae, pe]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Ke, [we, Te],
              [Ae, me]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Ke, [we, Ue],
              [Ae, pe]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Ke, [we, Ue],
              [Ae, me]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Ke, /_/g, " "],
              [we, ke],
              [Ae, pe]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Ke, /_/g, " "],
              [we, ke],
              [Ae, me]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Ke, [we, He],
              [Ae, me]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Ke, [we, jQ, {
                OnePlus: ["304", "403", "203"],
                "*": He
              }],
              [Ae, pe]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Ke, [we, "Vivo"],
              [Ae, me]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Ke, [we, "Realme"],
              [Ae, me]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Ke, [we, We],
              [Ae, me]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Ke, [we, We],
              [Ae, pe]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Ke, [we, qe],
              [Ae, pe]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Ke, [we, qe],
              [Ae, me]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Ke, [we, "Lenovo"],
              [Ae, pe]
            ],
            [/(nokia) (t[12][01])/i],
            [we, Ke, [Ae, pe]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Ke, /_/g, " "],
              [Ae, me],
              [we, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Ke, [we, Le],
              [Ae, pe]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Ke, [we, Le],
              [Ae, me]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Ke, [we, de],
              [Ae, me]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Ke, "Xperia Tablet"],
              [we, de],
              [Ae, pe]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Ke, [we, ye],
              [Ae, me]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Ke, [we, he],
              [Ae, pe]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Ke, /(.+)/g, "Fire Phone $1"],
              [we, he],
              [Ae, me]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Ke, we, [Ae, pe]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Ke, [we, ge],
              [Ae, me]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Ke, [we, Fe],
              [Ae, pe]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Ke, [we, Fe],
              [Ae, me]
            ],
            [/(nexus 9)/i],
            [Ke, [we, "HTC"],
              [Ae, pe]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [we, [Ke, /_/g, " "],
              [Ae, me]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Ke, [we, "TCL"],
              [Ae, pe]
            ],
            [/(itel) ((\w+))/i],
            [
              [we, De], Ke, [Ae, jQ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Ke, [we, "Acer"],
              [Ae, pe]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Ke, [we, "Meizu"],
              [Ae, me]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Ke, [we, "Ulefone"],
              [Ae, me]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Ke, [we, "Energizer"],
              [Ae, me]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Ke, [we, "Cat"],
              [Ae, me]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Ke, [we, "Smartfren"],
              [Ae, me]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Ke, [we, "Nothing"],
              [Ae, me]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Ke, [we, "Archos"],
              [Ae, pe]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Ke, [we, "Archos"],
              [Ae, me]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [we, Ke, [Ae, pe]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [we, Ke, [Ae, me]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [we, Ke, [Ae, pe]],
            [/(surface duo)/i],
            [Ke, [we, Je],
              [Ae, pe]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Ke, [we, "Fairphone"],
              [Ae, me]
            ],
            [/(u304aa)/i],
            [Ke, [we, "AT&T"],
              [Ae, me]
            ],
            [/\bsie-(\w*)/i],
            [Ke, [we, "Siemens"],
              [Ae, me]
            ],
            [/\b(rct\w+) b/i],
            [Ke, [we, "RCA"],
              [Ae, pe]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Ke, [we, "Dell"],
              [Ae, pe]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Ke, [we, "Verizon"],
              [Ae, pe]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Ke, [we, "Barnes & Noble"],
              [Ae, pe]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Ke, [we, "NuVision"],
              [Ae, pe]
            ],
            [/\b(k88) b/i],
            [Ke, [we, "ZTE"],
              [Ae, pe]
            ],
            [/\b(nx\d{3}j) b/i],
            [Ke, [we, "ZTE"],
              [Ae, me]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Ke, [we, "Swiss"],
              [Ae, me]
            ],
            [/\b(zur\d{3}) b/i],
            [Ke, [we, "Swiss"],
              [Ae, pe]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Ke, [we, "Zeki"],
              [Ae, pe]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [we, "Dragon Touch"], Ke, [Ae, pe]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Ke, [we, "Insignia"],
              [Ae, pe]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Ke, [we, "NextBook"],
              [Ae, pe]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [we, "Voice"], Ke, [Ae, me]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [we, "LvTel"], Ke, [Ae, me]
            ],
            [/\b(ph-1) /i],
            [Ke, [we, "Essential"],
              [Ae, me]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Ke, [we, "Envizen"],
              [Ae, pe]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Ke, [we, "MachSpeed"],
              [Ae, pe]
            ],
            [/\btu_(1491) b/i],
            [Ke, [we, "Rotor"],
              [Ae, pe]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Ke, [we, Ce],
              [Ae, pe]
            ],
            [/(sprint) (\w+)/i],
            [we, Ke, [Ae, me]],
            [/(kin\.[onetw]{3})/i],
            [
              [Ke, /\./g, " "],
              [we, Je],
              [Ae, me]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Ke, [we, Oe],
              [Ae, pe]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Ke, [we, Oe],
              [Ae, me]
            ],
            [/smart-tv.+(samsung)/i],
            [we, [Ae, ce]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Ke, /^/, "SmartTV"],
              [we, se],
              [Ae, ce]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [we, qe],
              [Ae, ce]
            ],
            [/(apple) ?tv/i],
            [we, [Ke, Ge + " TV"],
              [Ae, ce]
            ],
            [/crkey/i],
            [
              [Ke, Be + "cast"],
              [we, Le],
              [Ae, ce]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Ke, [we, he],
              [Ae, ce]
            ],
            [/(shield \w+ tv)/i],
            [Ke, [we, Ce],
              [Ae, ce]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Ke, [we, be],
              [Ae, ce]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Ke, [we, de],
              [Ae, ce]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Ke, [we, ke],
              [Ae, ce]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [we, Ke, [Ae, ce]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [we, eQ],
              [Ke, eQ],
              [Ae, ce]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Ke, [Ae, ce]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Ae, ce]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [we, Ke, [Ae, Pe]],
            [/droid.+; (shield)( bui|\))/i],
            [Ke, [we, Ce],
              [Ae, Pe]
            ],
            [/(playstation \w+)/i],
            [Ke, [we, de],
              [Ae, Pe]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Ke, [we, Je],
              [Ae, Pe]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Ke, [we, se],
              [Ae, ve]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [we, Ke, [Ae, ve]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Ke, [we, He],
              [Ae, ve]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Ke, [we, Ge],
              [Ae, ve]
            ],
            [/(opwwe\d{3})/i],
            [Ke, [we, ye],
              [Ae, ve]
            ],
            [/(moto 360)/i],
            [Ke, [we, We],
              [Ae, ve]
            ],
            [/(smartwatch 3)/i],
            [Ke, [we, de],
              [Ae, ve]
            ],
            [/(g watch r)/i],
            [Ke, [we, qe],
              [Ae, ve]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Ke, [we, Oe],
              [Ae, ve]
            ],
            [/droid.+; (glass) \d/i],
            [Ke, [we, Le],
              [Ae, ve]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [we, Ke, [Ae, ve]],
            [/; (quest( \d| pro)?)/i],
            [Ke, [we, Xe],
              [Ae, ve]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [we, [Ae, Se]],
            [/(aeobc)\b/i],
            [Ke, [we, he],
              [Ae, Se]
            ],
            [/(homepod).+mac os/i],
            [Ke, [we, Ge],
              [Ae, Se]
            ],
            [/windows iot/i],
            [
              [Ae, Se]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Ke, [Ae, me]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Ke, [Ae, pe]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Ae, pe]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Ae, me]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Ke, [we, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [fe, [ie, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ie, fe],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [fe, [ie, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ie, fe],
            [/ladybird\//i],
            [
              [ie, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [fe, ie]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ie, fe],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ie, [fe, jQ, lQ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [fe, jQ, lQ],
              [ie, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [fe, /_/g, "."],
              [ie, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ie, Ee],
              [fe, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [fe, ie],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ie, /(.+)/, "$1 Touch"], fe
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ie, fe],
            [/\(bb(10);/i],
            [fe, [ie, ge]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [fe, [ie, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [fe, [ie, ze + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [fe, [ie, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [fe, [ie, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [fe, [ie, Be + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ie, xe], fe
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ie, fe],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ie, "Solaris"], fe
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ie, fe]
          ]
        },
        aQ = function(ee, Qe) {
          if (typeof ee === Ye && (Qe = ee, ee = ae), !(this instanceof aQ)) return new aQ(ee, Qe).getResult();
          var je = typeof Me !== ne && Me.navigator ? Me.navigator : ae,
            le = ee || (je && je.userAgent ? je.userAgent : ""),
            Pe = je && je.userAgentData ? je.userAgentData : ae,
            ce = Qe ? function(ee, Qe) {
              var je = {};
              for (var le in ee) Qe[le] && Qe[le].length % 2 === 0 ? je[le] = Qe[le].concat(ee[le]) : je[le] = ee[le];
              return je
            }(MQ, Qe) : MQ,
            ve = je && je.userAgent == le;
          return this.getBrowser = function() {
            var ee, Qe = {};
            return Qe[ie] = ae, Qe[fe] = ae, QQ.call(Qe, le, ce.browser), Qe[oe] = typeof(ee = Qe[fe]) === re ? ee.replace(/[^\d\.]/g, "").split(".")[0] : ae, ve && je && je.brave && typeof je.brave.isBrave == Re && (Qe[ie] = "Brave"), Qe
          }, this.getCPU = function() {
            var ee = {};
            return ee[Ne] = ae, QQ.call(ee, le, ce.cpu), ee
          }, this.getDevice = function() {
            var ee = {};
            return ee[we] = ae, ee[Ke] = ae, ee[Ae] = ae, QQ.call(ee, le, ce.device), ve && !ee[Ae] && Pe && Pe.mobile && (ee[Ae] = me), ve && "Macintosh" == ee[Ke] && je && typeof je.standalone !== ne && je.maxTouchPoints && je.maxTouchPoints > 2 && (ee[Ke] = "iPad", ee[Ae] = pe), ee
          }, this.Dw = function() {
            var ee = {};
            return ee[ie] = ae, ee[fe] = ae, QQ.call(ee, le, ce.engine), ee
          }, this.getOS = function() {
            var ee = {};
            return ee[ie] = ae, ee[fe] = ae, QQ.call(ee, le, ce.os), ve && !ee[ie] && Pe && Pe.platform && "Unknown" != Pe.platform && (ee[ie] = Pe.platform.replace(/chrome os/i, xe).replace(/macos/i, Ee)), ee
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.Dw(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return le
          }, this.setUA = function(ee) {
            return le = typeof ee === re && ee.length > 500 ? eQ(ee, 500) : ee, this
          }, this.setUA(le), this
        };
      aQ.VERSION = "1.0.41", aQ.BROWSER = ue([ie, fe, oe]), aQ.CPU = ue([Ne]), aQ.DEVICE = ue([Ke, we, Ae, Pe, me, ce, pe, ve, Se]), aQ.ENGINE = aQ.OS = ue([ie, fe]), typeof Qe !== ne ? (ee.exports && (Qe = ee.exports = aQ), Qe.UAParser = aQ) : je.amdO ? (le = function() {
        return aQ
      }.call(Qe, je, Qe, ee)) === ae || (ee.exports = le) : typeof Me !== ne && (Me.UAParser = aQ);
      var RQ = typeof Me !== ne && (Me.jQuery || Me.Zepto);
      if (RQ && !RQ.ua) {
        var nQ = new aQ;
        RQ.ua = nQ.getResult(), RQ.ua.get = function() {
          return nQ.getUA()
        }, RQ.ua.set = function(ee) {
          nQ.setUA(ee);
          var Qe = nQ.getResult();
          for (var je in Qe) RQ.ua[je] = Qe[je]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);