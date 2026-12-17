export const id = 42;
export const ids = [42];
export const modules = {
  10158: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BaseExtension: () => OM,
      BaseInstrumentation: () => DM,
      BaseTransport: () => bS,
      CSPInstrumentation: () => sS,
      ConsoleInstrumentation: () => YM,
      ConsoleTransport: () => MH,
      EVENT_CLICK: () => wD,
      EVENT_NAVIGATION: () => CD,
      EVENT_ROUTE_CHANGE: () => RD,
      EVENT_SESSION_EXTEND: () => sD,
      EVENT_SESSION_RESUME: () => UD,
      EVENT_SESSION_START: () => KD,
      EVENT_VIEW_CHANGED: () => ZD,
      ErrorsInstrumentation: () => fM,
      FetchTransport: () => CH,
      InternalLoggerLevel: () => mD,
      LogLevel: () => wM,
      MAX_SESSION_PERSISTENCE_TIME: () => kO,
      NavigationInstrumentation: () => rS,
      Observable: () => pM,
      PerformanceInstrumentation: () => tT,
      PersistentSessionsManager: () => dD,
      SESSION_EXPIRATION_TIME: () => HO,
      SESSION_INACTIVITY_TIME: () => IO,
      STORAGE_KEY: () => SO,
      SessionInstrumentation: () => TM,
      TransportItemType: () => GS,
      UserActionInstrumentation: () => US,
      UserActionState: () => ES,
      VERSION: () => MM,
      ViewInstrumentation: () => lM,
      VolatileSessionsManager: () => qD,
      WebVitalsInstrumentation: () => WT,
      allLogLevels: () => ZM,
      browserMeta: () => tS,
      buildStackFrame: () => SM,
      captureMetas: () => lH,
      createInternalLogger: () => AH,
      createPromiseBuffer: () => gH,
      createSession: () => vS,
      deepEqual: () => pD,
      defaultEventDomain: () => TO,
      defaultExceptionType: () => AM,
      defaultGlobalObjectKey: () => RH,
      defaultInternalLoggerLevel: () => tD,
      defaultLogLevel: () => CM,
      faro: () => PO,
      genShortID: () => XD,
      getCurrentTimestamp: () => ED,
      getDataFromSafariExtensions: () => gM,
      getIgnoreUrls: () => oO,
      getInternalFaroFromGlobalObject: () => gO,
      getStackFramesFromError: () => EM,
      getTransportBody: () => DH,
      getUrlFromResource: () => VO,
      getWebInstrumentations: () => cS,
      globalObject: () => QO,
      initializeFaro: () => bH,
      internalGlobalObjectKey: () => LO,
      isArray: () => yO,
      isBoolean: () => AO,
      isDomError: () => hO,
      isDomException: () => rO,
      isElement: () => JO,
      isElementDefined: () => cO,
      isEmpty: () => tO,
      isError: () => dO,
      isErrorDefined: () => lO,
      isErrorEvent: () => qO,
      isEvent: () => NO,
      isEventDefined: () => fO,
      isFunction: () => eO,
      isInstanceOf: () => wO,
      isInt: () => sO,
      isInternalFaroOnGlobalObject: () => EO,
      isMap: () => mO,
      isMapDefined: () => BO,
      isNull: () => ZO,
      isNumber: () => UO,
      isObject: () => jO,
      isPrimitive: () => WO,
      isRegExp: () => iO,
      isString: () => KO,
      isSymbol: () => RO,
      isSyntheticEvent: () => FO,
      isThenable: () => YO,
      isToString: () => pO,
      isTypeof: () => XO,
      isUndefined: () => CO,
      makeCoreConfig: () => yH,
      noop: () => BD,
      osMeta: () => oS,
      parseStacktrace: () => PM,
      sdkMeta: () => VS,
      setInternalFaroOnGlobalObject: () => zO,
      transportItemTypeToBodyKey: () => nS,
      unknownString: () => NM,
      userActionDataAttribute: () => oT,
      userActionTimeoutDataAttribute: () => vT
    });
    const TO = "browser",
      SO = "com.grafana.faro.session",
      HO = 144e5,
      IO = 9e5,
      uO = 1e3,
      kO = IO,
      aO = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: kO
      };
    const QO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof MO.g ? MO.g : "undefined" !== typeof self ? self : void 0;
    const LO = "_faroInternal";

    function gO() {
      return QO[LO]
    }

    function zO(OO) {
      OO.config.isolate ? OO.internalLogger.debug("Skipping registering internal Faro instance on global object") : (OO.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(QO, LO, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: OO
      }))
    }

    function EO() {
      return LO in QO
    }
    let PO = {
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

    function xO(OO, DO, MO, TO, SO, HO, IO) {
      return DO.debug("Initializing Faro"), PO = {
          api: HO,
          config: MO,
          instrumentations: IO,
          internalLogger: DO,
          metas: TO,
          pause: SO.pause,
          transports: SO,
          unpatchedConsole: OO,
          unpause: SO.unpause
        }, zO(PO),
        function(OO) {
          if (OO.config.preventGlobalExposure) OO.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (OO.internalLogger.debug(`Registering public faro reference in the global scope using "${OO.config.globalObjectKey}" key`), OO.config.globalObjectKey in QO) return void OO.internalLogger.warn(`Skipping global registration due to key "${OO.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(QO, OO.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: OO
            })
          }
        }(PO), PO
    }

    function XO(OO, DO) {
      return typeof OO === DO
    }

    function pO(OO, DO) {
      return Object.prototype.toString.call(OO) === `[object ${DO}]`
    }

    function wO(OO, DO) {
      try {
        return OO instanceof DO
      } catch (MO) {
        return !1
      }
    }
    const CO = OO => XO(OO, "undefined"),
      ZO = OO => XO(OO, "null"),
      KO = OO => XO(OO, "string"),
      UO = OO => XO(OO, "number") && !isNaN(OO) || XO(OO, "bigint"),
      sO = OO => UO(OO) && Number.isInteger(OO),
      AO = OO => XO(OO, "boolean"),
      RO = OO => XO(OO, "symbol"),
      jO = OO => !ZO(OO) && XO(OO, "object"),
      eO = OO => XO(OO, "function"),
      yO = OO => pO(OO, "Array"),
      iO = OO => pO(OO, "RegExp"),
      YO = OO => eO(null === OO || void 0 === OO ? void 0 : OO.then),
      WO = OO => !jO(OO) && !eO(OO),
      fO = "undefined" !== typeof Event,
      NO = OO => fO && wO(OO, Event),
      lO = "undefined" !== typeof Error,
      dO = OO => lO && wO(OO, Error),
      qO = OO => pO(OO, "ErrorEvent"),
      hO = OO => pO(OO, "DOMError"),
      rO = OO => pO(OO, "DOMException"),
      cO = "undefined" !== typeof Element,
      JO = OO => cO && wO(OO, Element),
      BO = "undefined" !== typeof Map,
      mO = OO => BO && wO(OO, Map),
      FO = OO => jO(OO) && "nativeEvent" in OO && "preventDefault" in OO && "stopPropagation" in OO;

    function tO(OO) {
      return null == OO || (yO(OO) || KO(OO) ? 0 === OO.length : !!jO(OO) && 0 === Object.keys(OO).length)
    }

    function oO() {
      return PO.transports.transports.flatMap((OO => OO.getIgnoreUrls()))
    }

    function vO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return oO().some((DO => OO && null != OO.match(DO)))
    }

    function VO(OO) {
      return KO(OO) ? OO : OO instanceof URL ? OO.href : !tO(OO) && eO(null === OO || void 0 === OO ? void 0 : OO.toString) ? OO.toString() : void 0
    }
    const bO = "sessionStorage",
      GO = "localStorage";

    function nO(OO) {
      try {
        let DO;
        DO = window[OO];
        const MO = "__faro_storage_test__";
        return DO.setItem(MO, MO), DO.removeItem(MO), !0
      } catch (MO) {
        var DO;
        return null === (DO = PO.internalLogger) || void 0 === DO || DO.info(`Web storage of type ${OO} is not available. Reason: ${MO}`), !1
      }
    }

    function OD(OO, DO) {
      return HD(DO) ? window[DO].getItem(OO) : null
    }

    function DD(OO, DO, MO) {
      if (HD(MO)) try {
        window[MO].setItem(OO, DO)
      } catch (TO) {}
    }

    function MD(OO, DO) {
      HD(DO) && window[DO].removeItem(OO)
    }
    const TD = nO(GO),
      SD = nO(bO);

    function HD(OO) {
      return OO === GO ? TD : OO === bO && SD
    }

    function ID(OO) {
      return ID = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, ID(OO)
    }

    function uD(OO) {
      var DO = function(OO, DO) {
        if ("object" != ID(OO) || !OO) return OO;
        var MO = OO[Symbol.toPrimitive];
        if (void 0 !== MO) {
          var TO = MO.call(OO, DO || "default");
          if ("object" != ID(TO)) return TO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == ID(DO) ? DO : DO + ""
    }

    function kD(OO, DO, MO) {
      return (DO = uD(DO)) in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function aD(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function QD(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? aD(Object(MO), !0).forEach((function(DO) {
          kD(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : aD(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }

    function LD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PO;
      var DO, MO, TO;
      const SO = OO.config.sessionTracking,
        HO = null !== (DO = null !== (MO = null === SO || void 0 === SO || null === (TO = SO.sampler) || void 0 === TO ? void 0 : TO.call(SO, {
          metas: OO.metas.value
        })) && void 0 !== MO ? MO : null === SO || void 0 === SO ? void 0 : SO.samplingRate) && void 0 !== DO ? DO : 1,
        IO = "number" === typeof HO ? function(OO) {
          return Math.min(1, Math.max(0, OO))
        }(HO) : 0;
      if (!(IO > 0)) return !1;
      if (1 === IO) return !0;
      try {
        const OO = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === OO || void 0 === OO ? void 0 : OO.getRandomValues)) {
          const DO = new Uint32Array(1);
          return OO.getRandomValues(DO), DO[0] / Math.pow(2, 32) < IO
        }
      } catch (uO) {}
      return Math.random() < IO
    }

    function gD() {
      return Date.now()
    }

    function zD() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function ED() {
      return (new Date).toISOString()
    }

    function PD(OO) {
      return new Date(OO).toISOString()
    }
    const xD = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function XD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const DO = new Uint32Array(OO),
        MO = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === MO || void 0 === MO ? void 0 : MO.getRandomValues) MO.getRandomValues(DO);
      else
        for (let SO = 0; SO < OO; SO++) DO[SO] = Math.floor(4294967296 * Math.random());
      let TO = "";
      for (let SO = 0; SO < OO; SO++) TO += xD[DO[SO] % 59];
      return TO
    }

    function pD(OO, DO) {
      if (OO === DO) return !0;
      if (XO(OO, "number") && isNaN(OO)) return XO(DO, "number") && isNaN(DO);
      const MO = yO(OO),
        TO = yO(DO);
      if (MO !== TO) return !1;
      if (MO && TO) {
        const MO = OO.length;
        if (MO !== DO.length) return !1;
        for (let TO = MO; 0 !== TO--;)
          if (!pD(OO[TO], DO[TO])) return !1;
        return !0
      }
      const SO = jO(OO),
        HO = jO(DO);
      if (SO !== HO) return !1;
      if (OO && DO && SO && HO) {
        const MO = Object.keys(OO),
          TO = Object.keys(DO);
        if (MO.length !== TO.length) return !1;
        for (let OO of MO)
          if (!TO.includes(OO)) return !1;
        for (let SO of MO)
          if (!pD(OO[SO], DO[SO])) return !1;
        return !0
      }
      return !1
    }
    const wD = "click",
      CD = "navigation",
      ZD = "view_changed",
      KD = "session_start",
      UD = "session_resume",
      sD = "session_extend",
      AD = "service_name_override",
      RD = "route_change";

    function jD() {
      let {
        sessionId: OO,
        started: DO,
        lastActivity: MO,
        isSampled: TO = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, SO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO;
      var HO;
      const IO = gD(),
        uO = null === (HO = SO.config) || void 0 === HO || null === (HO = HO.sessionTracking) || void 0 === HO ? void 0 : HO.generateSessionId;
      return null == OO && (OO = "function" === typeof uO ? uO() : XD()), {
        sessionId: OO,
        lastActivity: null !== MO && void 0 !== MO ? MO : IO,
        started: null !== DO && void 0 !== DO ? DO : IO,
        isSampled: TO
      }
    }

    function eD(OO) {
      if (null == OO) return !1;
      const DO = gD();
      return DO - OO.started < 144e5 && DO - OO.lastActivity < IO
    }

    function yD(OO) {
      let {
        fetchUserSession: DO,
        storeUserSession: MO,
        adoptSession: TO,
        updateInterval: SO = 0
      } = OO, uO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO, kO = 0;
      return function() {
        let {
          forceSessionExtend: OO = !1,
          refreshActivity: aO = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var QO, LO;
        if (!DO || !MO) return;
        const gO = gD();
        if (!OO && gO < kO && kO - gO <= SO) return;
        const zO = uO.config.sessionTracking,
          EO = null === zO || void 0 === zO ? void 0 : zO.persistent;
        if (EO && !TD || !EO && !SD) return;
        const PO = DO();
        if (kO = Math.min(gO + SO, (null !== (QO = null === PO || void 0 === PO ? void 0 : PO.started) && void 0 !== QO ? QO : gO) + HO, (null !== (LO = null === PO || void 0 === PO ? void 0 : PO.lastActivity) && void 0 !== LO ? LO : gO) + IO), !1 === OO && eD(PO)) {
          var xO;
          aO && MO(QD(QD({}, PO), {}, {
            lastActivity: gO
          }));
          const OO = null === (xO = uO.metas.value.session) || void 0 === xO ? void 0 : xO.id;
          null != TO && null != PO.sessionMeta && PO.sessionId !== OO && TO(PO.sessionMeta)
        } else {
          var XO, pO, wO;
          let OO = YD(jD({
            isSampled: LD(uO)
          }, uO), PO, uO);
          kO = gO + SO, MO(OO), null === (XO = uO.api) || void 0 === XO || XO.setSession(OO.sessionMeta), null === zO || void 0 === zO || null === (pO = zO.onSessionChange) || void 0 === pO || pO.call(zO, null !== (wO = null === PO || void 0 === PO ? void 0 : PO.sessionMeta) && void 0 !== wO ? wO : null, OO.sessionMeta)
        }
      }
    }

    function iD(OO) {
      let DO, {
          fetchUserSession: MO,
          storeUserSession: TO,
          updateInterval: SO = 0
        } = OO,
        HO = 0;
      return OO => {
        const IO = gD();
        if (OO === DO && IO < HO && HO - IO <= SO) return;
        DO = OO, HO = IO + SO;
        const uO = MO();
        (null === uO || void 0 === uO ? void 0 : uO.sessionId) === OO && eD(uO) && TO(QD(QD({}, uO), {}, {
          lastActivity: IO
        }))
      }
    }

    function YD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PO;
      var TO, SO, HO, IO, uO, kO;
      const aO = QD(QD({}, OO), {}, {
          sessionMeta: {
            id: OO.sessionId,
            attributes: fD(QD(QD(QD({}, null === (TO = MO.config.sessionTracking) || void 0 === TO || null === (TO = TO.session) || void 0 === TO ? void 0 : TO.attributes), null !== (SO = null === (HO = MO.metas.value.session) || void 0 === HO ? void 0 : HO.attributes) && void 0 !== SO ? SO : {}), {}, {
              isSampled: OO.isSampled.toString()
            }))
          }
        }),
        QO = null !== (IO = null === (uO = MO.metas.value.session) || void 0 === uO ? void 0 : uO.overrides) && void 0 !== IO ? IO : null === DO || void 0 === DO || null === (kO = DO.sessionMeta) || void 0 === kO ? void 0 : kO.overrides;
      tO(QO) || (aO.sessionMeta.overrides = QO);
      const LO = null === DO || void 0 === DO ? void 0 : DO.sessionId;
      return null != LO && (aO.sessionMeta.attributes.previousSession = LO), aO
    }

    function WD(OO) {
      let {
        fetchUserSession: DO,
        storeUserSession: MO
      } = OO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO, SO = !1;
      return function(OO) {
        if (SO) return;
        const HO = OO.session,
          IO = DO();
        let uO = null === HO || void 0 === HO ? void 0 : HO.id;
        const kO = null === HO || void 0 === HO ? void 0 : HO.attributes,
          aO = null === HO || void 0 === HO ? void 0 : HO.overrides,
          QO = null === IO || void 0 === IO ? void 0 : IO.sessionMeta,
          LO = null === QO || void 0 === QO ? void 0 : QO.overrides,
          gO = !!aO && !pD(aO, LO),
          zO = !!kO && !pD(kO, null === QO || void 0 === QO ? void 0 : QO.attributes);
        if (HO && uO !== (null === IO || void 0 === IO ? void 0 : IO.sessionId) || zO || gO) {
          var EO, PO;
          const OO = null != IO && uO === IO.sessionId,
            DO = YD(OO ? IO : jD({
              sessionId: uO,
              isSampled: LD(TO)
            }, TO), IO, TO),
            HO = null === IO || void 0 === IO || null === (EO = IO.sessionMeta) || void 0 === EO || null === (EO = EO.attributes) || void 0 === EO ? void 0 : EO.previousSession;
          OO && null != HO && HO !== DO.sessionId && (DO.sessionMeta.attributes.previousSession = HO), (null === (PO = DO.sessionMeta.attributes) || void 0 === PO ? void 0 : PO.previousSession) === DO.sessionId && delete DO.sessionMeta.attributes.previousSession, MO(DO),
            function(OO, DO) {
              let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var SO, HO, IO;
              if (!DO) return;
              const uO = MO.serviceName,
                kO = null !== (SO = null !== (HO = TO.serviceName) && void 0 !== HO ? HO : null === (IO = OO.metas.value.app) || void 0 === IO ? void 0 : IO.name) && void 0 !== SO ? SO : "";
              uO && uO !== kO && OO.api.pushEvent(AD, {
                serviceName: uO,
                previousServiceName: kO
              })
            }(TO, gO, aO, LO), SO = !0;
          try {
            TO.api.setSession(DO.sessionMeta)
          } finally {
            SO = !1
          }
        }
      }
    }

    function fD(OO) {
      const DO = {};
      for (const MO of Object.keys(OO)) {
        const TO = OO[MO];
        void 0 !== TO && (DO[MO] = TO)
      }
      return DO
    }

    function ND() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== OO && void 0 !== OO ? OO : {}, function() {
        const OO = new WeakSet;
        return function(DO, MO) {
          if (jO(MO) && null !== MO) {
            if (OO.has(MO)) return null;
            OO.add(MO)
          }
          return MO
        }
      }())
    }

    function lD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DO = {};
      for (const [MO, TO] of Object.entries(OO)) DO[MO] = jO(TO) && null !== TO ? ND(TO) : String(TO);
      return DO
    }
    var dD = class OO {
      constructor() {
        var DO = this;
        let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PO;
        this.context = MO, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = OO => {
          this.adopting = !0;
          try {
            var DO;
            null === (DO = this.context.api) || void 0 === DO || DO.setSession(OO)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: OO = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return DO.updateUserSession({
            refreshActivity: OO
          })
        }, this.recordActivity = iD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: uO
        }), this.updateUserSession = yD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: uO
        }, MO), this.init()
      }
      static removeUserSession() {
        MD(SO, OO.storageTypeLocal)
      }
      static storeUserSession(DO) {
        DD(SO, ND(DO), OO.storageTypeLocal)
      }
      static fetchUserSession() {
        const DO = OD(SO, OO.storageTypeLocal);
        return DO ? JSON.parse(DO) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var OO;
            this.updateSession({
              refreshActivity: !1
            });
            const DO = null === (OO = this.context.api) || void 0 === OO || null === (OO = OO.getSession()) || void 0 === OO ? void 0 : OO.id;
            DO && this.recordActivity(DO)
          }
        })), this.context.metas.addListener(WD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession
        }, this.context))
      }
    };
    dD.storageTypeLocal = GO;
    var qD = class OO {
      constructor() {
        var DO = this;
        let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PO;
        this.context = MO, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: OO = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return DO.updateUserSession({
            refreshActivity: OO
          })
        }, this.recordActivity = iD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: uO
        }), this.updateUserSession = yD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: uO
        }, MO), this.init()
      }
      static removeUserSession() {
        MD(SO, OO.storageTypeSession)
      }
      static storeUserSession(DO) {
        DD(SO, ND(DO), OO.storageTypeSession)
      }
      static fetchUserSession() {
        const DO = OD(SO, OO.storageTypeSession);
        return DO ? JSON.parse(DO) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var OO;
            this.updateSession({
              refreshActivity: !1
            });
            const DO = null === (OO = this.context.api) || void 0 === OO || null === (OO = OO.getSession()) || void 0 === OO ? void 0 : OO.id;
            DO && this.recordActivity(DO)
          }
        })), this.context.metas.addListener(WD({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession
        }, this.context))
      }
    };
    qD.storageTypeSession = bO;
    const hD = new WeakMap;

    function rD(OO) {
      let DO = hD.get(OO);
      if (!DO) {
        let MO = [],
          TO = [];
        DO = {
          addSessionUpdateListener: OO => {
            MO.push(OO)
          },
          removeSessionUpdateListener: OO => {
            MO = MO.filter((DO => DO !== OO))
          },
          notifySessionUpdate: OO => {
            MO.forEach((DO => DO(OO)))
          },
          shouldCapture: () => TO.every((OO => OO())),
          addCaptureFilter: OO => {
            TO.push(OO)
          },
          removeCaptureFilter: OO => {
            TO = TO.filter((DO => DO !== OO))
          }
        }, hD.set(OO, DO)
      }
      return DO
    }
    var cD = class {
      constructor(OO, DO, MO) {
        this.metas = OO, this.transports = DO, this.onActivate = MO, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = OO => {
          var DO, MO, TO;
          const SO = this.pending;
          var HO, IO;
          if ("overrides" === OO.type) return void(this.pending = {
            reset: null !== (HO = null === SO || void 0 === SO ? void 0 : SO.reset) && void 0 !== HO && HO,
            inheritOverrides: null === (IO = null === SO || void 0 === SO ? void 0 : SO.inheritOverrides) || void 0 === IO || IO,
            session: QD(QD({}, null === SO || void 0 === SO ? void 0 : SO.session), {}, {
              overrides: QD(QD({}, null === SO || void 0 === SO ? void 0 : SO.session.overrides), OO.overrides)
            })
          });
          const uO = OO.session,
            kO = tO(uO) || null != uO && "id" in uO && !uO.id,
            aO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.overrides) && void 0 !== DO ? DO : null === SO || void 0 === SO ? void 0 : SO.session.overrides;
          this.pending = {
            reset: kO || !(null === uO || void 0 === uO ? void 0 : uO.id) && null !== (MO = null === SO || void 0 === SO ? void 0 : SO.reset) && void 0 !== MO && MO,
            inheritOverrides: !(!OO.overrides && void 0 !== (null === uO || void 0 === uO ? void 0 : uO.overrides)) && (null === (TO = null === SO || void 0 === SO ? void 0 : SO.inheritOverrides) || void 0 === TO || TO),
            session: {
              id: null === uO || void 0 === uO ? void 0 : uO.id,
              attributes: (null === uO || void 0 === uO ? void 0 : uO.attributes) && QD({}, uO.attributes),
              overrides: OO.overrides ? QD(QD({}, null === SO || void 0 === SO ? void 0 : SO.session.overrides), OO.overrides) : aO && QD({}, aO)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var OO, DO;
        this.waiting = !0, rD(this.metas).addSessionUpdateListener(this.recordUpdate), rD(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (OO = (DO = this.metas).addCaptureListener) || void 0 === OO || OO.call(DO, this.activate), this.activate()
      }
      destroy() {
        var OO, DO;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), rD(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (OO = (DO = this.metas).removeCaptureListener) || void 0 === OO || OO.call(DO, this.activate), rD(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function JD(OO) {
      return (null === OO || void 0 === OO ? void 0 : OO.persistent) ? dD : qD
    }

    function BD() {}
    let mD = function(OO) {
      return OO[OO.OFF = 0] = "OFF", OO[OO.ERROR = 1] = "ERROR", OO[OO.WARN = 2] = "WARN", OO[OO.INFO = 3] = "INFO", OO[OO.VERBOSE = 4] = "VERBOSE", OO
    }({});
    const FD = {
        debug: BD,
        error: BD,
        info: BD,
        prefix: "Faro",
        warn: BD
      },
      tD = 1;

    function oD(OO) {
      return oD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, oD(OO)
    }

    function vD(OO) {
      var DO = function(OO, DO) {
        if ("object" != oD(OO) || !OO) return OO;
        var MO = OO[Symbol.toPrimitive];
        if (void 0 !== MO) {
          var TO = MO.call(OO, DO || "default");
          if ("object" != oD(TO)) return TO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == oD(DO) ? DO : DO + ""
    }

    function VD(OO, DO, MO) {
      return (DO = vD(DO)) in OO ? Object.defineProperty(OO, DO, {
        value: MO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[DO] = MO, OO
    }

    function bD(OO, DO) {
      var MO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var TO = Object.getOwnPropertySymbols(OO);
        DO && (TO = TO.filter((function(DO) {
          return Object.getOwnPropertyDescriptor(OO, DO).enumerable
        }))), MO.push.apply(MO, TO)
      }
      return MO
    }

    function GD(OO) {
      for (var DO = 1; DO < arguments.length; DO++) {
        var MO = null != arguments[DO] ? arguments[DO] : {};
        DO % 2 ? bD(Object(MO), !0).forEach((function(DO) {
          VD(OO, DO, MO[DO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(MO)) : bD(Object(MO)).forEach((function(DO) {
          Object.defineProperty(OO, DO, Object.getOwnPropertyDescriptor(MO, DO))
        }))
      }
      return OO
    }
    const nD = GD({}, console);
    var OM = class {
        constructor() {
          this.unpatchedConsole = nD, this.internalLogger = FD, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.internalLogger.debug(`${this.name}\n`, ...DO)
        }
        logInfo() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.internalLogger.info(`${this.name}\n`, ...DO)
        }
        logWarn() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.internalLogger.warn(`${this.name}\n`, ...DO)
        }
        logError() {
          for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
          this.internalLogger.error(`${this.name}\n`, ...DO)
        }
      },
      DM = class extends OM {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const MM = "2.12.1";
    var TM = class extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = MM, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(OO) {
        var DO;
        const MO = OO.session;
        if (MO && MO.id !== (null === (DO = this.notifiedSession) || void 0 === DO ? void 0 : DO.id)) {
          var TO;
          if (this.isAdoptingSession()) return void(this.notifiedSession = MO);
          if (this.notifiedSession && this.notifiedSession.id === (null === (TO = MO.attributes) || void 0 === TO ? void 0 : TO.previousSession)) return this.api.pushEvent(sD, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = MO);
          this.notifiedSession = MO, this.api.pushEvent(KD, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(OO, DO, MO) {
        const TO = null === MO || void 0 === MO ? void 0 : MO.session;
        let SO, HO, IO = OO.fetchUserSession();
        if (DO.persistent && DO.maxSessionPersistenceTime && IO) {
          const OO = gD();
          IO.lastActivity < OO - DO.maxSessionPersistenceTime && (dD.removeUserSession(), IO = null)
        }
        const uO = eD(IO);
        if ((null === MO || void 0 === MO ? void 0 : MO.reset) || !uO || (null === TO || void 0 === TO ? void 0 : TO.id) && TO.id !== (null === IO || void 0 === IO ? void 0 : IO.sessionId)) {
          var kO, aO, QO, LO, gO, zO;
          HO = jD({
            sessionId: (null === MO || void 0 === MO ? void 0 : MO.reset) ? void 0 : null !== (kO = null === TO || void 0 === TO ? void 0 : TO.id) && void 0 !== kO ? kO : null === (aO = DO.session) || void 0 === aO ? void 0 : aO.id,
            isSampled: LD(this)
          }, this);
          const OO = HO.sessionId,
            EO = MO && uO ? null === IO || void 0 === IO || null === (QO = IO.sessionMeta) || void 0 === QO ? void 0 : QO.overrides : void 0,
            PO = EO ? QD(QD({}, null === (LO = DO.session) || void 0 === LO ? void 0 : LO.overrides), EO) : null === (gO = DO.session) || void 0 === gO ? void 0 : gO.overrides;
          HO.sessionMeta = QD({
            id: OO,
            attributes: QD({
              isSampled: HO.isSampled.toString()
            }, null === (zO = DO.session) || void 0 === zO ? void 0 : zO.attributes)
          }, PO ? {
            overrides: PO
          } : {}), SO = KD
        } else {
          var EO, PO;
          const OO = null === IO || void 0 === IO ? void 0 : IO.sessionId;
          HO = jD({
            sessionId: OO,
            isSampled: IO.isSampled || !1,
            started: null === IO || void 0 === IO ? void 0 : IO.started
          }, this);
          const MO = null === IO || void 0 === IO ? void 0 : IO.sessionMeta,
            TO = QD(QD({}, null === (EO = DO.session) || void 0 === EO ? void 0 : EO.overrides), null === MO || void 0 === MO ? void 0 : MO.overrides);
          HO.sessionMeta = QD(QD({}, DO.session), {}, {
            id: OO,
            attributes: QD(QD(QD({}, null === (PO = DO.session) || void 0 === PO ? void 0 : PO.attributes), null === MO || void 0 === MO ? void 0 : MO.attributes), {}, {
              isSampled: HO.isSampled.toString()
            }),
            overrides: TO
          }), SO = UD
        }
        var xO;
        if (TO && (HO.sessionMeta = QD(QD({}, HO.sessionMeta), {}, {
            attributes: QD(QD(QD({}, null === (xO = HO.sessionMeta) || void 0 === xO ? void 0 : xO.attributes), TO.attributes), {}, {
              isSampled: HO.isSampled.toString()
            })
          }), TO.overrides)) {
          const OO = (null === MO || void 0 === MO ? void 0 : MO.inheritOverrides) ? QD(QD({}, HO.sessionMeta.overrides), TO.overrides) : TO.overrides;
          Object.keys(OO).length > 0 ? HO.sessionMeta.overrides = OO : delete HO.sessionMeta.overrides
        }
        return {
          initialSession: HO,
          lifecycleType: SO
        }
      }
      registerBeforeSendHook(OO) {
        var DO;
        this.beforeSendHook = DO => {
          var MO, TO;
          const SO = null === (MO = DO.meta.session) || void 0 === MO ? void 0 : MO.id;
          SO && !this.transports.isPaused() && OO(SO);
          const HO = null === (TO = DO.meta.session) || void 0 === TO ? void 0 : TO.attributes;
          if (HO && "true" === (null === HO || void 0 === HO ? void 0 : HO.isSampled)) {
            var IO;
            let OO = JSON.parse(JSON.stringify(DO));
            const MO = null === (IO = OO.meta.session) || void 0 === IO ? void 0 : IO.attributes;
            var uO;
            if (null === MO || void 0 === MO || delete MO.isSampled, 0 === Object.keys(null !== MO && void 0 !== MO ? MO : {}).length) null === (uO = OO.meta.session) || void 0 === uO || delete uO.attributes;
            return OO
          }
          return null
        }, null === (DO = this.transports) || void 0 === DO || DO.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var OO;
        this.logDebug("init session instrumentation");
        const DO = document.prerendering;
        var MO;
        if ((null === (OO = this.config.sessionTracking) || void 0 === OO ? void 0 : OO.enabled) && (DO || this.prerenderSession)) return null !== (MO = this.prerenderSession) && void 0 !== MO || (this.prerenderSession = new cD(this.metas, this.transports, (OO => {
          this.prerenderSession = void 0, this.initializeSession(OO)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(OO) {
        const DO = this.config.sessionTracking;
        if (null === DO || void 0 === DO ? void 0 : DO.enabled) {
          var MO, TO;
          const SO = JD(DO),
            HO = new SO(this);
          this.isAdoptingSession = HO.isAdopting, this.registerBeforeSendHook(HO.recordActivity);
          const {
            initialSession: IO,
            lifecycleType: uO
          } = this.createInitialSession(SO, DO, OO);
          SO.storeUserSession(IO);
          const kO = IO.sessionMeta;
          this.notifiedSession = kO, this.api.setSession(kO), this.captureListener = () => {
            this.transports.isPaused() || HO.updateSession({
              refreshActivity: !1
            })
          }, null === (MO = (TO = this.metas).addCaptureListener) || void 0 === MO || MO.call(TO, this.captureListener), uO === KD && this.api.pushEvent(KD, {}, void 0, {
            skipDedupe: !0
          }), uO === UD && this.api.pushEvent(UD, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var OO, DO, MO;
        (null === (OO = this.prerenderSession) || void 0 === OO || OO.destroy(), this.captureListener) && (null === (DO = (MO = this.metas).removeCaptureListener) || void 0 === DO || DO.call(MO, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function SM(OO, DO, MO, TO) {
      const SO = {
        filename: OO || document.location.href,
        function: DO || "?"
      };
      return void 0 !== MO && (SO.lineno = MO), void 0 !== TO && (SO.colno = TO), SO
    }
    const HM = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      IM = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      uM = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      kM = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      aM = "safari-extension",
      QM = "safari-web-extension",
      LM = /Minified React error #\d+;/i;

    function gM(OO, DO) {
      const MO = null === OO || void 0 === OO ? void 0 : OO.includes(aM),
        TO = !MO && (null === OO || void 0 === OO ? void 0 : OO.includes("safari-web-extension"));
      return MO || TO ? [(null === OO || void 0 === OO ? void 0 : OO.includes("@")) ? OO.split("@")[0] : OO, MO ? `${aM}:${DO}` : `${QM}:${DO}`] : [OO, DO]
    }
    const zM = 1024;

    function EM(OO) {
      let DO = [];
      OO.stacktrace ? DO = OO.stacktrace.split("\n").filter(((OO, DO) => DO % 2 === 0)) : OO.stack && (DO = OO.stack.split("\n"));
      const MO = DO.reduce(((DO, MO, TO) => {
        if (MO.length > zM) return DO;
        let SO, HO, IO, uO, kO;
        if (SO = HM.exec(MO)) {
          if (HO = SO[1], IO = SO[2], uO = SO[3], kO = SO[4], null === IO || void 0 === IO ? void 0 : IO.startsWith("eval")) {
            const OO = IM.exec(IO);
            OO && (IO = OO[1], uO = OO[2], kO = OO[3])
          }
          IO = (null === IO || void 0 === IO ? void 0 : IO.startsWith("address at ")) ? IO.substring(11) : IO, [HO, IO] = gM(HO, IO)
        } else if (SO = uM.exec(MO)) {
          if (HO = SO[1], IO = SO[3], uO = SO[4], kO = SO[5], IO && IO.includes(" > eval")) {
            const OO = kM.exec(IO);
            OO && (HO = HO || "eval", IO = OO[1], uO = OO[2])
          } else 0 === TO && !kO && UO(OO.columnNumber) && (kO = String(OO.columnNumber + 1));
          [HO, IO] = gM(HO, IO)
        }
        return (IO || HO) && DO.push(SM(IO, HO, uO ? Number(uO) : void 0, kO ? Number(kO) : void 0)), DO
      }), []);
      return LM.test(OO.message) ? MO.slice(1) : MO
    }

    function PM(OO) {
      return {
        frames: EM(OO)
      }
    }
    const xM = "http-request-start",
      XM = "http-request-end";
    var pM = class OO {
      constructor() {
        this.subscribers = []
      }
      subscribe(OO) {
        return this.subscribers.push(OO), {
          unsubscribe: () => this.unsubscribe(OO)
        }
      }
      unsubscribe(OO) {
        this.subscribers = this.subscribers.filter((DO => DO !== OO))
      }
      notify(OO) {
        this.subscribers.forEach((DO => DO(OO)))
      }
      first() {
        const DO = new OO,
          MO = OO => {
            DO.notify(OO), TO.unsubscribe()
          },
          TO = this.subscribe(MO),
          SO = DO.unsubscribe.bind(DO);
        return this.withUnsubscribeOverride(DO, SO, MO)
      }
      takeWhile(DO) {
        const MO = new OO,
          TO = OO => {
            DO(OO) ? MO.notify(OO) : MO.unsubscribe(TO)
          };
        this.subscribe(TO);
        const SO = MO.unsubscribe.bind(MO);
        return this.withUnsubscribeOverride(MO, SO, TO)
      }
      filter(DO) {
        const MO = new OO,
          TO = OO => {
            DO(OO) && MO.notify(OO)
          };
        this.subscribe(TO);
        const SO = MO.unsubscribe.bind(MO);
        return this.withUnsubscribeOverride(MO, SO, TO)
      }
      merge() {
        const DO = new OO,
          MO = [];
        for (var TO = arguments.length, SO = new Array(TO), HO = 0; HO < TO; HO++) SO[HO] = arguments[HO];
        SO.forEach((OO => {
          const TO = OO.subscribe((OO => {
            DO.notify(OO)
          }));
          MO.push(TO)
        }));
        const IO = DO.unsubscribeAll.bind(DO);
        return DO.unsubscribe = () => {
          MO.forEach((OO => OO.unsubscribe())), IO()
        }, DO
      }
      withUnsubscribeOverride(OO, DO, MO) {
        return OO.unsubscribe = OO => {
          DO(OO), this.unsubscribe(MO)
        }, OO
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let wM = function(OO) {
      return OO.TRACE = "trace", OO.DEBUG = "debug", OO.INFO = "info", OO.LOG = "log", OO.WARN = "warn", OO.ERROR = "error", OO
    }({});
    const CM = "log",
      ZM = ["trace", "debug", "info", "log", "warn", "error"];
    let KM, UM = !1;
    const sM = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      AM = "Error",
      RM = OO => OO.map((OO => jO(OO) ? ND(OO) : String(OO))).join(" ");

    function jM(OO) {
      let DO, MO, TO, SO, HO = [];
      if (qO(OO) && OO.error) DO = OO.error.message, MO = OO.error.name, HO = EM(OO.error);
      else if ((TO = hO(OO)) || rO(OO)) {
        const {
          name: SO,
          message: HO
        } = OO;
        MO = null !== SO && void 0 !== SO ? SO : TO ? "DOMError" : "DOMException", DO = HO ? `${MO}: ${HO}` : MO
      } else dO(OO) ? (MO = OO.name, DO = OO.message, HO = EM(OO)) : (jO(OO) || (SO = NO(OO))) && (MO = SO ? OO.constructor.name : void 0, DO = `Non-Error exception captured with keys: ${Object.keys(OO)}`);
      return [DO, MO, HO]
    }

    function eM(OO) {
      const [DO, MO, TO, SO, HO] = OO;
      let IO, uO, kO = [];
      const aO = KO(DO),
        QO = SM(MO, "?", TO, SO);
      return HO || !aO ? ([IO, uO, kO] = jM(null !== HO && void 0 !== HO ? HO : DO), 0 === kO.length && (kO = [QO])) : aO && ([IO, uO] = function(OO) {
        var DO, MO;
        const TO = OO.match(sM),
          SO = null !== (DO = null === TO || void 0 === TO ? void 0 : TO[1]) && void 0 !== DO ? DO : AM;
        return [null !== (MO = null === TO || void 0 === TO ? void 0 : TO[2]) && void 0 !== MO ? MO : OO, SO]
      }(DO), kO = [QO]), {
        value: IO,
        type: uO,
        stackFrames: kO
      }
    }

    function yM(OO, DO) {
      return dO(OO[0]) ? eM(OO) : {
        value: DO(OO)
      }
    }
    const iM = OO => OO.map((OO => {
      try {
        return String(OO)
      } catch (DO) {
        return ""
      }
    })).join(" ");
    var YM = class OO extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = MM, this.errorSerializer = iM
      }
      initialize() {
        var DO, MO;
        const TO = this.config.consoleInstrumentation,
          SO = (null === TO || void 0 === TO ? void 0 : TO.serializeErrors) || !!(null === TO || void 0 === TO ? void 0 : TO.errorSerializer);
        this.errorSerializer = SO ? null !== (DO = null === TO || void 0 === TO ? void 0 : TO.errorSerializer) && void 0 !== DO ? DO : RM : iM;
        const HO = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.disabledLevels) && void 0 !== MO ? MO : OO.defaultDisabledLevels,
          IO = function(OO) {
            if (KM || (KM = new pM), !UM) {
              const DO = null !== OO && void 0 !== OO ? OO : nD;
              ZM.forEach((OO => {
                console[OO] = function() {
                  for (var MO, TO = arguments.length, SO = new Array(TO), HO = 0; HO < TO; HO++) SO[HO] = arguments[HO];
                  KM.notify({
                    type: "console",
                    level: OO,
                    args: SO
                  }), null === (MO = DO[OO]) || void 0 === MO || MO.apply(console, SO)
                }
              })), UM = !0
            }
            return KM
          }(this.unpatchedConsole);
        this.subscription = IO.subscribe((DO => {
          let {
            level: MO,
            args: SO
          } = DO;
          if (!HO.includes(MO)) try {
            if (MO !== wM.ERROR || (null === TO || void 0 === TO ? void 0 : TO.consoleErrorAsLog))
              if (MO === wM.ERROR && (null === TO || void 0 === TO ? void 0 : TO.consoleErrorAsLog)) {
                const {
                  value: DO,
                  type: TO,
                  stackFrames: HO
                } = yM(SO, this.errorSerializer);
                this.api.pushLog(DO ? [OO.consoleErrorPrefix + DO] : SO, {
                  level: MO,
                  context: {
                    value: null !== DO && void 0 !== DO ? DO : "",
                    type: null !== TO && void 0 !== TO ? TO : "",
                    stackFrames: (null === HO || void 0 === HO ? void 0 : HO.length) ? RM(HO) : ""
                  }
                })
              } else this.api.pushLog(SO, {
                level: MO
              });
            else {
              const {
                value: DO,
                type: MO,
                stackFrames: TO
              } = yM(SO, this.errorSerializer);
              if (DO && !MO && !TO) return void this.api.pushError(new Error(OO.consoleErrorPrefix + DO));
              this.api.pushError(new Error(OO.consoleErrorPrefix + DO), {
                type: MO,
                stackFrames: TO
              })
            }
          } catch (IO) {
            this.logError(IO)
          }
        }))
      }
      destroy() {
        var OO;
        null === (OO = this.subscription) || void 0 === OO || OO.unsubscribe(), this.subscription = void 0
      }
    };
    YM.defaultDisabledLevels = [wM.DEBUG, wM.TRACE, wM.LOG], YM.consoleErrorPrefix = "console.error: ";
    const WM = [];
    var fM = class extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = MM
      }
      initialize() {
        this.logDebug("Initializing"),
          function(OO) {
            const DO = window.onerror;
            window.onerror = function() {
              for (var MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
              try {
                const {
                  value: DO,
                  type: MO,
                  stackFrames: SO
                } = eM(TO), HO = TO[4];
                if (DO) {
                  const TO = {
                    type: MO,
                    stackFrames: SO
                  };
                  null != HO && (TO.originalError = HO), OO.pushError(new Error(DO), TO)
                }
              } finally {
                null === DO || void 0 === DO || DO.apply(window, TO)
              }
            }
          }(this.api),
          function(OO) {
            const DO = DO => {
              var MO;
              let TO, SO, HO = DO;
              if (HO.reason) HO = DO.reason;
              else if (null === (MO = DO.detail) || void 0 === MO ? void 0 : MO.reason) {
                var IO;
                HO = null === (IO = DO.detail) || void 0 === IO ? void 0 : IO.reason
              }
              let uO = [];
              WO(HO) ? (TO = `Non-Error promise rejection captured with value: ${String(HO)}`, SO = "UnhandledRejection") : [TO, SO, uO] = jM(HO), TO && OO.pushError(new Error(TO), {
                type: SO,
                stackFrames: uO
              })
            };
            window.addEventListener("unhandledrejection", DO), WM.push(DO)
          }(this.api)
      }
    };
    const NM = "unknown";
    var lM = class extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = MM, this.waitingForActivation = !1, this.sendViewChangedEvent = OO => {
          var DO;
          if (this.waitingForActivation || document.prerendering) return;
          const MO = OO.view;
          if (MO && MO.name !== (null === (DO = this.notifiedView) || void 0 === DO ? void 0 : DO.name)) {
            var TO, SO, HO;
            const OO = null !== (TO = null === (SO = this.notifiedView) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : NM;
            this.notifiedView = MO, this.api.pushEvent(ZD, {
              fromView: OO,
              toView: null !== (HO = MO.name) && void 0 !== HO ? HO : NM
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
    class dM {
      t;
      o = 0;
      i = [];
      l(OO) {
        if (OO.hadRecentInput) return;
        const DO = this.i[0],
          MO = this.i.at(-1);
        this.o && DO && MO && OO.startTime - MO.startTime < 1e3 && OO.startTime - DO.startTime < 5e3 ? (this.o += OO.value, this.i.push(OO)) : (this.o = OO.value, this.i = [OO]), this.t?.(OO)
      }
    }
    const qM = () => {
        const OO = performance.getEntriesByType("navigation")[0];
        if (OO && OO.responseStart > 0 && OO.responseStart < performance.now()) return OO
      },
      hM = OO => {
        if ("loading" === document.readyState) return "loading";
        const DO = qM();
        if (DO) {
          if (OO < DO.domInteractive) return "loading";
          if (0 === DO.domContentLoadedEventStart || OO < DO.domContentLoadedEventStart) return "dom-interactive";
          if (0 === DO.domComplete || OO < DO.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      rM = OO => {
        const DO = OO.nodeName;
        return 1 === OO.nodeType ? DO.toLowerCase() : DO.toUpperCase().replace(/^#/, "")
      },
      cM = OO => {
        let DO = "";
        try {
          for (; 9 !== OO?.nodeType;) {
            const MO = OO,
              TO = MO.id ? "#" + MO.id : [rM(MO), ...Array.from(MO.classList ?? []).sort()].join(".");
            if (DO.length + TO.length > 99) return DO || TO;
            if (DO = DO ? TO + ">" + DO : TO, MO.id) break;
            OO = MO.parentNode
          }
        } catch {}
        return DO
      },
      JM = new WeakMap;

    function BM(OO, DO) {
      let MO = JM.get(DO);
      return MO || (MO = new WeakMap, JM.set(DO, MO)), MO.get(OO) || MO.set(OO, new DO), MO.get(OO)
    }
    let mM = -1;
    const FM = () => mM,
      tM = OO => {
        addEventListener("pageshow", (DO => {
          DO.persisted && (mM = DO.timeStamp, OO(DO))
        }), !0)
      },
      oM = (OO, DO, MO, TO) => {
        let SO, HO;
        return IO => {
          DO.value >= 0 && (IO || TO) && (HO = DO.value - (SO ?? 0), (HO || void 0 === SO) && (SO = DO.value, DO.delta = HO, DO.rating = ((OO, DO) => OO > DO[1] ? "poor" : OO > DO[0] ? "needs-improvement" : "good")(DO.value, MO), OO(DO)))
        }
      },
      vM = OO => {
        requestAnimationFrame((() => requestAnimationFrame((() => OO()))))
      },
      VM = () => qM()?.activationStart ?? 0;
    let bM = -1;
    const GM = new Set,
      nM = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      OT = OO => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === OO.type)
            for (const OO of GM) OO();
          isFinite(bM) || (bM = "visibilitychange" === OO.type ? OO.timeStamp : 0, removeEventListener("prerenderingchange", OT, !0))
        }
      },
      DT = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (bM = 1 / 0), bM < 0) {
          const OO = VM(),
            DO = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((DO => "hidden" === DO.name && DO.startTime >= OO))?.startTime;
          bM = DO ?? nM(), addEventListener("visibilitychange", OT, !0), addEventListener("prerenderingchange", OT, !0), tM((() => {
            setTimeout((() => {
              bM = nM()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return bM
          },
          onHidden(OO) {
            GM.add(OO)
          }
        }
      },
      MT = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          MO = arguments.length > 2 ? arguments[2] : void 0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          SO = arguments.length > 4 ? arguments[4] : void 0,
          HO = arguments.length > 5 ? arguments[5] : void 0,
          IO = arguments.length > 6 ? arguments[6] : void 0;
        const uO = qM(),
          kO = uO?.navigationId || 0;
        let aO = "navigate";
        return MO ? aO = MO : FM() >= 0 ? aO = "back-forward-cache" : uO && (document.prerendering || VM() > 0 ? aO = "prerender" : document.wasDiscarded ? aO = "restore" : uO.type && (aO = uO.type.replace(/_/g, "-"))), {
          name: OO,
          value: DO,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: aO,
          navigationId: TO || kO,
          navigationInteractionId: SO,
          navigationURL: HO || uO?.name,
          navigationStartTime: IO || 0
        }
      },
      TT = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const TO = OO.filter((OO => PerformanceObserver.supportedEntryTypes.includes(OO)));
          if (TO.length > 0) {
            const OO = new PerformanceObserver((OO => {
              queueMicrotask((() => {
                const MO = OO.getEntries();
                TO.length > 1 && MO.sort(((OO, DO) => OO.startTime + OO.duration - (DO.startTime + DO.duration))), DO(MO)
              }))
            }));
            for (const DO of TO) OO.observe({
              type: DO,
              buffered: !0,
              ...MO
            });
            return OO
          }
        } catch {}
      },
      ST = OO => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && OO && OO.reportSoftNavs,
      HT = (OO, DO) => {
        if (OO.set(DO.navigationId, DO), OO.size > 2) {
          const DO = OO.keys().next().value;
          void 0 !== DO && OO.delete(DO)
        }
      },
      IT = OO => {
        let DO = !1;
        return () => {
          DO || (OO(), DO = !0)
        }
      };
    class uT {
      u
    }
    const kT = OO => {
        document.prerendering ? addEventListener("prerenderingchange", OO, !0) : OO()
      },
      aT = [1800, 3e3],
      QT = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = ST(DO);
        kT((() => {
          const TO = BM(DO, uT),
            SO = DT();
          let HO, IO = MT("FCP");
          const uO = TT(["paint"], (OO => {
            for (const DO of OO) "first-contentful-paint" === DO.name && (uO.disconnect(), DO.startTime < SO.firstHiddenTime && (IO.value = Math.max(DO.startTime - VM(), 0), IO.entries.push(DO), IO.navigationId = DO.navigationId || IO.navigationId, HO(!0)))
          }));
          uO && (HO = oM(OO, IO, aT, DO.reportAllChanges), tM((MO => {
            IO = MT("FCP", -1, "back-forward-cache", IO.navigationId, IO.navigationInteractionId, IO.navigationURL, FM()), HO = oM(OO, IO, aT, DO.reportAllChanges), vM((() => {
              IO.value = performance.now() - MO.timeStamp, HO(!0)
            }))
          }))), MO && TT(["soft-navigation"], (MO => {
            MO.forEach((MO => {
              TO.u && MO.navigationId && HT(TO.u, MO);
              const SO = Math.max((MO.presentationTime || MO.paintTime || 0) - MO.startTime, 0);
              IO = MT("FCP", SO, "soft-navigation", MO.navigationId, MO.interactionId, MO.name, MO.startTime), HO = oM(OO, IO, aT, DO.reportAllChanges), HO(!0)
            }))
          }), DO)
        }))
      },
      LT = [.1, .25],
      gT = OO => OO.find((OO => 1 === OO.node?.nodeType)) || OO[0];
    let zT = 0,
      ET = 1 / 0,
      PT = 0;
    const xT = OO => {
      for (const DO of OO) DO.interactionId && (ET = Math.min(ET, DO.interactionId), PT = Math.max(PT, DO.interactionId), zT = PT ? (PT - ET) / 7 + 1 : 0)
    };
    let XT;
    const pT = () => XT ? zT : performance.interactionCount ?? 0;
    class wT {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return pT() - this.h
      }
      D() {
        this.h = pT(), this.v.length = 0, this.p.clear()
      }
      S(OO) {
        const DO = this.T(),
          MO = Math.min(this.v.length - 1, Math.floor(DO / 50));
        return !DO || -1 !== MO || "soft-navigation" !== OO && "back-forward-cache" !== OO ? this.v[MO] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(OO) {
        if (this.m?.(OO), !OO.interactionId) return;
        const DO = this.v.at(-1);
        let MO = this.p.get(OO.interactionId);
        if (MO || this.v.length < 10 || OO.duration > DO.k) {
          if (MO ? OO.duration > MO.k ? (MO.entries = [OO], MO.k = OO.duration) : OO.duration === MO.k && OO.startTime === MO.entries[0].startTime && MO.entries.push(OO) : (MO = {
              id: OO.interactionId,
              entries: [OO],
              k: OO.duration
            }, this.p.set(MO.id, MO), this.v.push(MO)), this.v.sort(((OO, DO) => DO.k - OO.k)), this.v.length > 10) {
            const OO = this.v.splice(10);
            for (const DO of OO) this.p.delete(DO.id)
          }
          this.M?.(MO)
        }
      }
    }
    const CT = OO => {
        const DO = "requestIdleCallback" in globalThis ? 1e3 : 0,
          MO = globalThis.requestIdleCallback || setTimeout,
          TO = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) OO();
        else {
          const SO = IT(OO);
          let HO = -1;
          const IO = () => {
            TO(HO), SO()
          };
          addEventListener("visibilitychange", IO, {
            once: !0,
            capture: !0
          }), HO = MO((() => {
            removeEventListener("visibilitychange", IO, {
              capture: !0
            }), SO()
          }), {
            timeout: DO
          })
        }
      },
      ZT = [200, 500],
      KT = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = BM(DO = Object.assign({}, DO), wT);
        let TO = [],
          SO = [],
          HO = 0;
        const IO = new WeakMap,
          uO = new WeakMap;
        let kO = !1;
        const aO = () => {
            kO || (kO = !0, CT(QO))
          },
          QO = () => {
            const OO = new Set(MO.v.map((OO => IO.get(OO.entries[0])))),
              DO = SO.length - 10;
            SO = SO.filter(((MO, TO) => TO >= DO || OO.has(MO)));
            const uO = new Set;
            for (const MO of SO) {
              const OO = LO(MO.startTime, MO.processingEnd);
              for (const DO of OO) uO.add(DO)
            }
            const aO = TO.length - 10;
            TO = TO.filter(((OO, DO) => uO.has(OO) || DO >= aO && OO.startTime > HO)), kO = !1
          };
        MO.m = OO => {
          const MO = OO.startTime + OO.duration;
          let TO;
          HO = Math.max(HO, OO.processingEnd);
          for (let HO = SO.length - 1; HO >= 0; HO--) {
            const IO = SO[HO];
            if (Math.abs(MO - IO.renderTime) <= 8) {
              TO = IO, TO.startTime = Math.min(OO.startTime, TO.startTime), TO.processingStart = Math.min(OO.processingStart, TO.processingStart), TO.processingEnd = Math.max(OO.processingEnd, TO.processingEnd), DO.includeProcessedEventEntries && TO.entries.push(OO);
              break
            }
          }
          TO || (TO = {
            startTime: OO.startTime,
            processingStart: OO.processingStart,
            processingEnd: OO.processingEnd,
            renderTime: MO,
            entries: DO.includeProcessedEventEntries ? [OO] : []
          }, SO.push(TO)), OO.interactionId && IO.set(OO, TO), aO()
        }, MO.M = OO => {
          if (!uO.get(OO)) {
            const MO = OO.entries.find((OO => OO.target))?.target;
            if (MO) {
              const TO = DO.generateTarget?.(MO) ?? cM(MO);
              uO.set(OO, TO)
            } else {
              const DO = OO.entries.find((OO => OO.targetSelector))?.targetSelector;
              DO && uO.set(OO, DO)
            }
          }
        };
        const LO = (OO, DO) => {
          const MO = [];
          for (const SO of TO)
            if (!(SO.startTime + SO.duration < OO)) {
              if (SO.startTime > DO) break;
              MO.push(SO)
            } return MO
        };
        TT(["long-animation-frame"], (OO => {
            TO = TO.concat(OO), aO()
          }), DO),
          function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const MO = DT();
            kT((() => {
              "interactionCount" in performance || XT || (XT = TT(["event"], xT, {
                durationThreshold: 0
              }));
              let TO, SO = MT("INP");
              const HO = BM(DO, wT),
                IO = (MO, IO, uO, kO, aO) => {
                  HO.D(), SO = MT("INP", -1, MO, IO, uO, kO, aO), TO = oM(OO, SO, ZT, DO.reportAllChanges)
                },
                uO = () => {
                  const OO = HO.S(SO.navigationType);
                  OO && OO.k !== SO.value && (SO.value = OO.k, SO.entries = OO.entries, TO())
                },
                kO = OO => {
                  uO(), TO(!0), IO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime)
                },
                aO = function(OO) {
                  let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  CT((() => {
                    for (const DO of OO) "soft-navigation" !== DO.entryType ? HO.l(DO) : kO(DO);
                    uO(), DO && TO(!0)
                  }))
                },
                QO = ["event", "first-input"];
              ST(DO) && QO.push("soft-navigation");
              const LO = TT(QO, aO, {
                ...DO,
                durationThreshold: DO.durationThreshold ?? 40
              });
              TO = oM(OO, SO, ZT, DO.reportAllChanges), LO && (MO.onHidden((() => {
                aO(LO.takeRecords(), !0)
              })), tM((() => {
                IO("back-forward-cache", SO.navigationId, SO.navigationInteractionId, SO.navigationURL, FM())
              })))
            }))
          }((DO => {
            OO((OO => {
              if (0 === OO.entries.length) {
                const DO = OO.navigationStartTime || 0,
                  MO = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: OO.value,
                    loadState: hM(DO)
                  };
                return Object.assign(OO, {
                  attribution: MO
                })
              }
              const DO = OO.entries[0],
                TO = IO.get(DO),
                SO = Math.max(TO.processingStart, DO.startTime),
                HO = Math.max(DO.startTime + DO.duration, SO),
                kO = Math.min(TO.processingEnd, HO),
                aO = TO.entries.sort(((OO, DO) => OO.processingStart - DO.processingStart)),
                QO = LO(DO.startTime, kO),
                gO = MO.p.get(DO.interactionId),
                zO = {
                  interactionTarget: uO.get(gO),
                  interactionType: DO.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: DO.startTime,
                  nextPaintTime: HO,
                  processedEventEntries: aO,
                  longAnimationFrameEntries: QO,
                  inputDelay: SO - DO.startTime,
                  processingDuration: kO - SO,
                  presentationDelay: HO - kO,
                  loadState: hM(DO.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (OO => {
                const DO = OO.interactionTime,
                  MO = OO.nextPaintTime;
                if (!OO.longAnimationFrameEntries?.length || !DO || !MO) return;
                const TO = OO.inputDelay,
                  SO = OO.processingDuration;
                let HO, IO, uO = 0,
                  kO = 0,
                  aO = 0,
                  QO = 0;
                for (const zO of OO.longAnimationFrameEntries) {
                  kO = kO + zO.startTime + zO.duration - zO.styleAndLayoutStart;
                  for (const OO of zO.scripts) {
                    const MO = OO.startTime + OO.duration;
                    if (MO < DO) continue;
                    const aO = MO - Math.max(DO, OO.startTime),
                      LO = OO.duration ? aO / OO.duration * OO.forcedStyleAndLayoutDuration : 0;
                    uO += aO - LO, kO += LO, aO > QO && (IO = OO.startTime < DO + TO ? "input-delay" : OO.startTime >= DO + TO + SO ? "presentation-delay" : "processing-duration", HO = OO, QO = aO)
                  }
                }
                const LO = OO.longAnimationFrameEntries.at(-1),
                  gO = LO ? LO.startTime + LO.duration : 0;
                gO >= DO + TO + SO && (aO = MO - gO), HO && IO && (OO.longestScript = {
                  entry: HO,
                  subpart: IO,
                  intersectingDuration: QO
                }), OO.totalScriptDuration = uO, OO.totalStyleAndLayoutDuration = kO, OO.totalPaintDuration = aO, OO.totalUnattributedDuration = MO - DO - uO - kO - aO
              })(zO), Object.assign(OO, {
                attribution: zO
              })
            })(DO))
          }), DO)
      };
    class UT {
      m;
      u;
      l(OO) {
        this.m?.(OO)
      }
    }
    const sT = [2500, 4e3];
    let AT = 50;
    const RT = [];
    TT(["resource"], (OO => {
      for (const DO of OO) RT.push(DO), RT.length > AT && RT.shift()
    }));
    const jT = [800, 1800],
      eT = OO => {
        document.prerendering ? kT((() => eT(OO))) : "complete" !== document.readyState ? addEventListener("load", (() => eT(OO)), !0) : setTimeout(OO)
      },
      yT = "load_state",
      iT = "time_to_first_byte";
    var YT = class {
        constructor(OO, DO) {
          this.corePushMeasurement = OO, this.webVitalConfig = DO
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var OO;
          ! function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const MO = BM(DO = Object.assign({}, DO), dM),
              TO = new WeakMap;
            MO.t = OO => {
                if (OO?.sources?.length) {
                  const MO = gT(OO.sources),
                    SO = MO?.node;
                  if (SO) {
                    const OO = DO.generateTarget?.(SO) ?? cM(SO);
                    TO.set(MO, OO)
                  }
                }
              },
              function(OO) {
                let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const MO = DT();
                QT(IT((() => {
                  let TO, SO = MT("CLS", 0);
                  const HO = BM(DO, dM),
                    IO = (MO, IO, uO, kO, aO) => {
                      SO = MT("CLS", 0, MO, IO, uO, kO, aO), HO.o = 0, TO = oM(OO, SO, LT, DO.reportAllChanges)
                    },
                    uO = function() {
                      let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      HO.o > SO.value && (SO.value = HO.o, SO.entries = HO.i), TO(OO)
                    },
                    kO = OO => {
                      uO(!0), IO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime)
                    },
                    aO = OO => {
                      for (const DO of OO) "soft-navigation" !== DO.entryType ? HO.l(DO) : kO(DO);
                      uO()
                    },
                    QO = ["layout-shift"];
                  ST(DO) && QO.push("soft-navigation");
                  const LO = TT(QO, aO);
                  LO && (TO = oM(OO, SO, LT, DO.reportAllChanges), MO.onHidden((() => {
                    aO(LO.takeRecords()), TO(!0)
                  })), tM((() => {
                    IO("back-forward-cache", SO.navigationId, SO.navigationInteractionId, SO.navigationURL, FM()), vM(TO)
                  })), setTimeout(TO))
                })))
              }((DO => {
                OO((OO => {
                  let DO = {};
                  if (OO.entries.length) {
                    const MO = OO.entries.reduce(((OO, DO) => OO.value > DO.value ? OO : DO));
                    if (MO?.sources?.length) {
                      const OO = gT(MO.sources);
                      OO && (DO = {
                        largestShiftTarget: TO.get(OO),
                        largestShiftTime: MO.startTime,
                        largestShiftValue: MO.value,
                        largestShiftSource: OO,
                        largestShiftEntry: MO,
                        loadState: hM(MO.startTime)
                      })
                    }
                  }
                  return Object.assign(OO, {
                    attribution: DO
                  })
                })(DO))
              }), DO)
          }((OO => {
            const {
              loadState: DO,
              largestShiftValue: MO,
              largestShiftTime: TO,
              largestShiftTarget: SO
            } = OO.attribution, HO = this.buildInitialValues(OO);
            this.addIfPresent(HO, "largest_shift_value", MO), this.addIfPresent(HO, "largest_shift_time", TO);
            const IO = this.buildInitialContext(OO);
            this.addIfPresent(IO, yT, DO), this.addIfPresent(IO, "largest_shift_target", SO), this.pushMeasurement(HO, IO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureFCP() {
          var OO;
          ! function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const MO = BM(DO = Object.assign({}, DO), uT);
            ST(DO) && (MO.u = new Map), QT((DO => {
              OO((OO => {
                let DO = {
                  timeToFirstByte: 0,
                  firstByteToFCP: OO.value,
                  loadState: hM(FM())
                };
                if ("soft-navigation" !== OO.navigationType) {
                  if (OO.entries.length) {
                    const MO = qM(),
                      TO = OO.entries.at(-1);
                    if (MO) {
                      const SO = MO.responseStart,
                        HO = MO.activationStart || 0,
                        IO = Math.max(0, SO - HO);
                      DO = {
                        timeToFirstByte: IO,
                        firstByteToFCP: OO.value - IO,
                        loadState: hM(OO.entries[0].startTime),
                        navigationEntry: MO,
                        fcpEntry: TO
                      }
                    }
                  }
                } else {
                  const TO = MO.u?.get(OO.navigationId);
                  TO && (DO = {
                    timeToFirstByte: 0,
                    firstByteToFCP: OO.value,
                    loadState: "complete",
                    navigationEntry: TO
                  })
                }
                return Object.assign(OO, {
                  attribution: DO
                })
              })(DO))
            }), DO)
          }((OO => {
            const {
              firstByteToFCP: DO,
              timeToFirstByte: MO,
              loadState: TO
            } = OO.attribution, SO = this.buildInitialValues(OO);
            this.addIfPresent(SO, "first_byte_to_fcp", DO), this.addIfPresent(SO, iT, MO);
            const HO = this.buildInitialContext(OO);
            this.addIfPresent(HO, yT, TO), this.pushMeasurement(SO, HO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureINP() {
          var OO;
          KT((OO => {
            var DO;
            const {
              interactionTime: MO,
              presentationDelay: TO,
              inputDelay: SO,
              processingDuration: HO,
              nextPaintTime: IO,
              loadState: uO,
              interactionTarget: kO,
              interactionType: aO,
              totalScriptDuration: QO,
              totalStyleAndLayoutDuration: LO,
              totalPaintDuration: gO,
              totalUnattributedDuration: zO,
              longestScript: EO
            } = OO.attribution, PO = this.buildInitialValues(OO);
            this.addIfPresent(PO, "interaction_time", MO), this.addIfPresent(PO, "presentation_delay", TO), this.addIfPresent(PO, "input_delay", SO), this.addIfPresent(PO, "processing_duration", HO), this.addIfPresent(PO, "next_paint_time", IO), this.addNumberIfDefined(PO, "total_script_duration", QO), this.addNumberIfDefined(PO, "total_style_and_layout_duration", LO), this.addNumberIfDefined(PO, "total_paint_duration", gO), this.addNumberIfDefined(PO, "total_unattributed_duration", zO), this.addNumberIfDefined(PO, "longest_script_intersecting_duration", null === EO || void 0 === EO ? void 0 : EO.intersectingDuration);
            const xO = this.buildInitialContext(OO);
            this.addIfPresent(xO, yT, uO), this.addIfPresent(xO, "interaction_target", kO), this.addIfPresent(xO, "interaction_type", aO), this.addIfPresent(xO, "longest_script_subpart", null === EO || void 0 === EO ? void 0 : EO.subpart), this.addIfPresent(xO, "longest_script_invoker_type", null === EO || void 0 === EO ? void 0 : EO.entry.invokerType), (null === (DO = this.webVitalConfig) || void 0 === DO ? void 0 : DO.trackAttributionSources) && (this.addIfPresent(xO, "longest_script_invoker", null === EO || void 0 === EO ? void 0 : EO.entry.invoker), this.addIfPresent(xO, "longest_script_source_url", null === EO || void 0 === EO ? void 0 : EO.entry.sourceURL), this.addIfPresent(xO, "longest_script_source_function_name", null === EO || void 0 === EO ? void 0 : EO.entry.sourceFunctionName), this.addIfPresent(xO, "longest_script_source_char_position", void 0 !== (null === EO || void 0 === EO ? void 0 : EO.entry.sourceCharPosition) ? String(EO.entry.sourceCharPosition) : void 0)), this.pushMeasurement(PO, xO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureLCP() {
          var OO;
          ! function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (DO = Object.assign({}, DO)).resourceBufferSize && (AT = DO.resourceBufferSize);
            const MO = BM(DO, UT),
              TO = new WeakMap;
            ST(DO) && (MO.u = new Map), MO.m = OO => {
                const MO = OO.element;
                if (MO) {
                  const SO = DO.generateTarget?.(MO) ?? cM(MO);
                  TO.set(OO, SO)
                } else OO.id && TO.set(OO, `#${OO.id}`)
              },
              function(OO) {
                let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  MO = !1;
                const TO = ST(DO);
                kT((() => {
                  let SO, HO = DT(),
                    IO = MT("LCP");
                  const uO = BM(DO, UT),
                    kO = (TO, uO, kO, aO, QO) => {
                      IO = MT("LCP", -1, TO, uO, kO, aO, QO), SO = oM(OO, IO, sT, DO.reportAllChanges), MO = !1, "soft-navigation" === TO && (HO = DT(!0))
                    },
                    aO = OO => {
                      uO.u && OO.navigationId && HT(uO.u, OO), MO || SO(!0), kO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime);
                      const DO = OO.getLargestInteractionContentfulPaint?.();
                      DO && QO([DO])
                    },
                    QO = OO => {
                      DO.reportAllChanges || TO || (OO = OO.slice(-1));
                      for (const DO of OO) {
                        if (!DO) continue;
                        if ("soft-navigation" === DO.entryType) {
                          aO(DO);
                          continue
                        }
                        let OO = 0,
                          MO = [],
                          TO = DO.startTime;
                        if ("largest-contentful-paint" === DO.entryType) OO = Math.max(DO.startTime - VM(), 0), uO.l(DO), MO = [DO];
                        else if ("interaction-contentful-paint" === DO.entryType) {
                          const SO = DO;
                          if (!IO.navigationId) continue;
                          if ("interactionId" in SO && SO.interactionId != IO.navigationInteractionId) continue;
                          TO = SO.largestContentfulPaint?.renderTime || 0, OO = Math.max(TO - DO.startTime, 0), SO.largestContentfulPaint && (uO.l(SO.largestContentfulPaint), MO = [SO.largestContentfulPaint])
                        }
                        TO < HO.firstHiddenTime && (IO.value = OO, IO.entries = MO, SO())
                      }
                    },
                    LO = ["largest-contentful-paint"];
                  TO && LO.push("interaction-contentful-paint", "soft-navigation");
                  const gO = TT(LO, QO);
                  if (gO) {
                    SO = oM(OO, IO, sT, DO.reportAllChanges);
                    const HO = ["keydown", "click", "visibilitychange"],
                      uO = OO => {
                        if (OO.isTrusted && !MO) {
                          const OO = IO.id;
                          CT((() => {
                            if (!MO) {
                              if (!TO) {
                                gO.disconnect();
                                for (const OO of HO) removeEventListener(OO, uO, {
                                  capture: !0
                                })
                              }
                              OO === IO.id && (MO = !0, SO(!0))
                            }
                          }))
                        }
                      };
                    for (const OO of HO) addEventListener(OO, uO, {
                      capture: !0
                    });
                    tM((TO => {
                      kO("back-forward-cache", IO.navigationId, IO.navigationInteractionId, IO.navigationURL, FM()), SO = oM(OO, IO, sT, DO.reportAllChanges), vM((() => {
                        IO.value = performance.now() - TO.timeStamp, MO = !0, SO(!0)
                      }))
                    }))
                  }
                }))
              }((DO => {
                OO((OO => {
                  let DO = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: OO.value
                  };
                  if (OO.entries.length) {
                    const SO = OO.entries.at(-1),
                      HO = OO => OO.name === SO.url && (OO.requestStart || OO.startTime) <= SO.startTime,
                      IO = SO.url && (RT.findLast(HO) || performance.getEntriesByType("resource").findLast(HO));
                    let uO;
                    DO.target = TO.get(SO), DO.lcpEntry = SO, SO.url && (DO.url = SO.url), IO && (DO.lcpResourceEntry = IO);
                    let kO = 0,
                      aO = 0;
                    if ("soft-navigation" !== OO.navigationType ? (uO = qM(), kO = uO?.activationStart ?? 0, aO = uO?.responseStart ?? 0) : (kO = OO.navigationStartTime || 0, uO = MO.u?.get(OO.navigationId)), uO) {
                      const MO = Math.max(0, aO - kO),
                        TO = Math.max(MO, IO ? (IO.requestStart || IO.startTime) - kO : 0),
                        SO = Math.min(OO.value, Math.max(TO, IO ? IO.responseEnd - kO : 0));
                      DO = {
                        ...DO,
                        timeToFirstByte: MO,
                        resourceLoadDelay: TO - MO,
                        resourceLoadDuration: SO - TO,
                        elementRenderDelay: OO.value - SO,
                        navigationEntry: uO
                      }
                    }
                  }
                  return Object.assign(OO, {
                    attribution: DO
                  })
                })(DO))
              }), DO)
          }((OO => {
            var DO;
            const {
              elementRenderDelay: MO,
              resourceLoadDelay: TO,
              resourceLoadDuration: SO,
              timeToFirstByte: HO,
              target: IO,
              url: uO,
              lcpResourceEntry: kO
            } = OO.attribution, aO = this.buildInitialValues(OO);
            this.addIfPresent(aO, "element_render_delay", MO), this.addIfPresent(aO, "resource_load_delay", TO), this.addIfPresent(aO, "resource_load_duration", SO), this.addIfPresent(aO, iT, HO);
            const QO = this.buildInitialContext(OO);
            this.addIfPresent(QO, "element", IO), (null === (DO = this.webVitalConfig) || void 0 === DO ? void 0 : DO.trackAttributionSources) && (this.addIfPresent(QO, "resource_url", uO), this.addIfPresent(QO, "resource_delivery_type", null === kO || void 0 === kO ? void 0 : kO.deliveryType), this.addIfPresent(QO, "resource_initiator_type", null === kO || void 0 === kO ? void 0 : kO.initiatorType)), this.pushMeasurement(aO, QO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureTTFB() {
          var OO;
          ! function(OO) {
            ! function(OO) {
              let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const MO = ST(DO);
              let TO = MT("TTFB"),
                SO = oM(OO, TO, jT, DO.reportAllChanges);
              eT((() => {
                const HO = qM();
                if (HO) {
                  const IO = HO.responseStart;
                  TO.value = Math.max(IO - VM(), 0), TO.entries = [HO], SO(!0), tM((() => {
                    TO = MT("TTFB", 0, "back-forward-cache", TO.navigationId, TO.navigationInteractionId, TO.navigationURL, FM()), SO = oM(OO, TO, jT, DO.reportAllChanges), SO(!0)
                  })), MO && TT(["soft-navigation"], (MO => {
                    MO.forEach((MO => {
                      MO.navigationId && (TO = MT("TTFB", 0, "soft-navigation", MO.navigationId, MO.interactionId, MO.name, MO.startTime), TO.entries = [MO], SO = oM(OO, TO, jT, DO.reportAllChanges), SO(!0))
                    }))
                  }), DO)
                }
              }))
            }((DO => {
              OO((OO => {
                const DO = OO.entries[0];
                let MO = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: DO
                };
                if (OO.entries.length && DO instanceof PerformanceNavigationTiming) {
                  const TO = DO.activationStart || 0,
                    SO = Math.max((DO.workerStart || DO.fetchStart || 0) - TO, 0),
                    HO = Math.max(DO.domainLookupStart - TO, 0),
                    IO = Math.max(DO.connectStart - TO, 0),
                    uO = Math.max(DO.connectEnd - TO, 0);
                  MO = {
                    waitingDuration: SO,
                    cacheDuration: HO - SO,
                    dnsDuration: IO - HO,
                    connectionDuration: uO - IO,
                    requestDuration: OO.value - uO,
                    navigationEntry: DO
                  }
                }
                return Object.assign(OO, {
                  attribution: MO
                })
              })(DO))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((OO => {
            const {
              dnsDuration: DO,
              connectionDuration: MO,
              requestDuration: TO,
              waitingDuration: SO,
              cacheDuration: HO
            } = OO.attribution, IO = this.buildInitialValues(OO);
            this.addIfPresent(IO, "dns_duration", DO), this.addIfPresent(IO, "connection_duration", MO), this.addIfPresent(IO, "request_duration", TO), this.addIfPresent(IO, "waiting_duration", SO), this.addIfPresent(IO, "cache_duration", HO);
            const uO = this.buildInitialContext(OO);
            this.pushMeasurement(IO, uO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        buildInitialValues(OO) {
          return {
            [OO.name.toLowerCase()]: OO.value,
            delta: OO.delta
          }
        }
        buildInitialContext(OO) {
          var DO;
          const MO = null !== (DO = OD("com.grafana.faro.lastNavigationId", bO)) && void 0 !== DO ? DO : NM;
          return {
            id: OO.id,
            rating: OO.rating,
            navigation_type: OO.navigationType,
            navigation_entry_id: MO
          }
        }
        pushMeasurement(OO, DO) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: OO
          }, {
            context: DO
          })
        }
        addIfPresent(OO, DO, MO) {
          MO && (OO[DO] = MO)
        }
        addNumberIfDefined(OO, DO, MO) {
          void 0 !== MO && (OO[DO] = MO)
        }
      },
      WT = class extends DM {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = MM
        }
        initialize() {
          this.logDebug("Initializing"), new YT(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const fT = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function NT() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const DO of OO)
        if ("traceparent" === DO.name) {
          if (!fT.test(DO.description)) continue;
          const [, OO, MO] = DO.description.split("-");
          if (null != OO && null != MO) return {
            traceId: OO,
            spanId: MO
          };
          break
        }
    }

    function lT(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: MO,
        monoNow: TO
      } = DO;
      return Math.min(MO, MO - (TO - OO))
    }

    function dT(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [MO, TO] of Object.entries(DO)) {
        const DO = OO[MO];
        return null != DO && (yO(TO) ? TO.includes(DO) : DO === TO)
      }
      return !0
    }

    function qT(OO) {
      const {
        connectEnd: DO,
        connectStart: MO,
        decodedBodySize: TO,
        domainLookupEnd: SO,
        domainLookupStart: HO,
        duration: IO,
        encodedBodySize: uO,
        fetchStart: kO,
        initiatorType: aO,
        name: QO,
        nextHopProtocol: LO,
        redirectEnd: gO,
        redirectStart: zO,
        renderBlockingStatus: EO,
        requestStart: PO,
        responseEnd: xO,
        responseStart: XO,
        responseStatus: pO,
        secureConnectionStart: wO,
        transferSize: CO,
        workerStart: ZO
      } = OO;
      return {
        name: QO,
        httpHost: rT(QO),
        duration: cT(IO),
        tcpHandshakeTime: cT(DO - MO),
        dnsLookupTime: cT(SO - HO),
        tlsNegotiationTime: cT(DO - wO),
        responseStatus: cT(pO),
        redirectTime: cT(gO - zO),
        requestTime: cT(XO - PO),
        responseTime: cT(xO - XO),
        fetchTime: cT(xO - kO),
        serviceWorkerTime: cT(ZO > 0 ? kO - ZO : 0),
        decodedBodySize: cT(TO),
        encodedBodySize: cT(uO),
        cacheHitStatus: function() {
          let OO = "fullLoad";
          0 === CO ? TO > 0 && (OO = "cache") : null != pO ? 304 === pO && (OO = "conditionalFetch") : uO > 0 && CO < uO && (OO = "conditionalFetch");
          return OO
        }(),
        renderBlockingStatus: cT(EO),
        protocol: LO,
        initiatorType: aO,
        visibilityState: document.visibilityState,
        ttfb: cT(XO - PO),
        transferSize: cT(CO)
      }
    }

    function hT(OO) {
      const {
        activationStart: DO,
        domComplete: MO,
        domContentLoadedEventEnd: TO,
        domContentLoadedEventStart: SO,
        domInteractive: HO,
        fetchStart: IO,
        loadEventEnd: uO,
        loadEventStart: kO,
        responseStart: aO,
        type: QO
      } = OO, LO = function() {
        var OO;
        return null != (null === (OO = performance.timing) || void 0 === OO ? void 0 : OO.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return QD(QD({}, qT(OO)), {}, {
        pageLoadTime: cT(MO - IO),
        documentParsingTime: cT(LO ? HO - LO : null),
        domProcessingTime: cT(MO - HO),
        domContentLoadHandlerTime: cT(TO - SO),
        onLoadTime: cT(uO - kO),
        ttfb: cT(Math.max(aO - (null !== DO && void 0 !== DO ? DO : 0), 0)),
        type: QO
      })
    }

    function rT(OO) {
      try {
        return new URL(OO).host || NM
      } catch (DO) {
        return NM
      }
    }

    function cT(OO) {
      return null == OO ? NM : "number" === typeof OO ? Math.round(OO > 0 ? OO : 0).toString() : OO.toString()
    }
    const JT = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function BT(OO, DO, MO, TO, SO, HO, IO) {
      try {
        var uO = OO[HO](IO),
          kO = uO.value
      } catch (OO) {
        return void MO(OO)
      }
      uO.done ? DO(kO) : Promise.resolve(kO).then(TO, SO)
    }

    function mT(OO) {
      return function() {
        var DO = this,
          MO = arguments;
        return new Promise((function(TO, SO) {
          var HO = OO.apply(DO, MO);

          function IO(OO) {
            BT(HO, TO, SO, IO, uO, "next", OO)
          }

          function uO(OO) {
            BT(HO, TO, SO, IO, uO, "throw", OO)
          }
          IO(void 0)
        }))
      }
    }
    const FT = new pM;
    var tT = class extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = MM
      }
      initialize() {
        var OO = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let DO = !1;
        const MO = () => {
          ! function(OO) {
            if ("complete" === document.readyState) OO();
            else {
              const DO = () => {
                "complete" === document.readyState && (OO(), document.removeEventListener("readystatechange", DO))
              };
              document.addEventListener("readystatechange", DO)
            }
          }(mT((function*() {
            if (DO) return;
            const MO = OO.api.pushEvent,
              {
                faroNavigationId: TO
              } = yield function(OO) {
                let DO;
                const MO = new Promise((OO => {
                  DO = OO
                }));
                return new PerformanceObserver((MO => {
                  var TO;
                  const [SO] = MO.getEntries();
                  if (null == SO || vO(SO.name)) return;
                  const HO = SO.toJSON();
                  let IO = NT(null === HO || void 0 === HO ? void 0 : HO.serverTiming);
                  const uO = null !== (TO = OD("com.grafana.faro.lastNavigationId", bO)) && void 0 !== TO ? TO : NM,
                    kO = QD(QD({}, hT(HO)), {}, {
                      faroNavigationId: XD(),
                      faroPreviousNavigationId: uO
                    });
                  DD("com.grafana.faro.lastNavigationId", kO.faroNavigationId, bO), OO("faro.performance.navigation", kO, void 0, {
                    spanContext: IO,
                    timestampOverwriteMs: lT(HO.startTime)
                  }), DO(kO)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), MO
              }(MO);
            DO || null == TO || function(OO, DO, MO, TO) {
              const SO = TO.trackResources;
              new PerformanceObserver((TO => {
                const HO = TO.getEntries(),
                  IO = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const uO of HO) {
                  if (vO(uO.name)) continue;
                  null === MO || void 0 === MO || MO.notify({
                    type: "resource"
                  });
                  const TO = uO.toJSON();
                  let HO = NT(null === TO || void 0 === TO ? void 0 : TO.serverTiming);
                  (null == SO && dT(TO, JT) || SO) && DO("faro.performance.resource", QD(QD({}, qT(TO)), {}, {
                    faroNavigationId: OO,
                    faroResourceId: XD()
                  }), void 0, {
                    spanContext: HO,
                    timestampOverwriteMs: lT(TO.startTime, IO)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(TO, MO, FT, OO.config)
          })))
        };
        this.cancelInitialization = () => {
          DO = !0, document.removeEventListener("prerenderingchange", MO)
        }, document.prerendering ? document.addEventListener("prerenderingchange", MO, {
          once: !0
        }) : MO()
      }
      destroy() {
        var OO;
        null === (OO = this.cancelInitialization) || void 0 === OO || OO.call(this), this.cancelInitialization = void 0
      }
    };
    const oT = "data-faro-user-action-name",
      vT = oT.replace(/-name$/, "-timeout"),
      VT = 1e3;

    function bT(OO) {
      return `data-${(OO.startsWith("data-")?OO.slice(5):OO).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function GT(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BD;
      if (void 0 === OO) return DO;
      let TO = NaN;
      try {
        TO = "string" === typeof OO && "" === OO.trim() ? NaN : Number(OO)
      } catch (SO) {}
      return !Number.isFinite(TO) || TO <= 0 ? (MO(`initialActivityTimeout must be a finite number greater than zero; using ${DO} ms`), DO) : TO > 1e3 ? (MO(`initialActivityTimeout cannot exceed ${VT} ms; clamping to the maximum`), VT) : TO
    }

    function nT(OO, DO, MO) {
      return void 0 !== OO && window.clearTimeout(OO), window.setTimeout((() => {
        DO()
      }), MO)
    }

    function OS(OO) {
      return OO.type === XM
    }
    let DS, MS;

    function TS() {
      return DS || (DS = new pM), MS || (MS = new MutationObserver(((OO, DO) => {
        DS.notify({
          type: "dom-mutation"
        })
      })), MS.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), DS
    }
    const SS = "fetch",
      HS = "xhr";
    let IS, uS, kS, aS, QS = !1;

    function LS() {
      if (IS) return IS;

      function OO(OO) {
        IS.notify({
          type: xM,
          request: OO
        })
      }

      function DO(OO) {
        IS.notify({
          type: XM,
          request: OO
        })
      }
      return IS = new pM, QS || (! function(OO) {
        let {
          onRequestEnd: DO,
          onRequestStart: MO
        } = OO;
        kS || (kS = window.fetch);
        window.fetch = function() {
          var OO, TO;
          const SO = null !== (OO = VO(arguments[0])) && void 0 !== OO ? OO : "",
            HO = vO(SO),
            IO = (null !== (TO = arguments[1]) && void 0 !== TO ? TO : {}).method,
            uO = XD();
          return HO || MO({
            url: SO,
            method: IO,
            requestId: uO,
            apiType: SS
          }), kS.apply(this, arguments).then((OO => (HO || DO({
            url: SO,
            method: IO,
            requestId: uO,
            apiType: SS
          }), OO))).catch((OO => {
            throw HO || DO({
              url: SO,
              method: IO,
              requestId: uO,
              apiType: SS
            }), OO
          }))
        }
      }({
        onRequestStart: OO,
        onRequestEnd: DO
      }), function(OO) {
        let {
          onRequestStart: DO,
          onRequestEnd: MO
        } = OO;
        uS || (uS = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const OO = arguments[1],
            TO = vO(OO),
            SO = arguments[0],
            HO = XD();
          this.addEventListener("loadstart", (function() {
            TO || DO({
              url: OO,
              method: SO,
              requestId: HO,
              apiType: HS
            })
          })), this.addEventListener("load", (function() {
            TO || MO({
              url: OO,
              method: SO,
              requestId: HO,
              apiType: HS
            })
          })), this.addEventListener("error", (function() {
            TO || MO({
              url: OO,
              method: SO,
              requestId: HO,
              apiType: HS
            })
          })), this.addEventListener("abort", (function() {
            TO || MO({
              url: OO,
              method: SO,
              requestId: HO,
              apiType: HS
            })
          })), uS.apply(this, arguments)
        }
      }({
        onRequestStart: OO,
        onRequestEnd: DO
      }), QS = !0), IS
    }
    let gS, zS = !1;
    let ES = function(OO) {
      return OO[OO.Started = 0] = "Started", OO[OO.Halted = 1] = "Halted", OO[OO.Cancelled = 2] = "Cancelled", OO[OO.Ended = 3] = "Ended", OO
    }({});
    var PS = class {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = OO, this.logDebug = DO, this.initialActivityTimeout = MO, this.http = LS(), this.dom = TS(), this.perf = (aS || (aS = new pM), zS || (gS = FT.subscribe((OO => {
          "resource" === OO.type && aS.notify({
            type: "resource-entry"
          })
        })), zS = !0), aS), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new pM).merge(this.http, this.dom, this.perf).takeWhile((() => [ES.Started, ES.Halted].includes(this.userAction.getState()))).filter((OO => !!(this.userAction.getState() !== ES.Halted || OS(OO) && this.runningRequests.has(OO.request.requestId)))).subscribe((OO => {
          (function(OO) {
            return OO.type === xM
          })(OO) && this.runningRequests.set(OO.request.requestId, OO.request), OS(OO) && this.runningRequests.delete(OO.request.requestId), OS(OO) ? this.userAction.getState() === ES.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((OO => [ES.Ended, ES.Cancelled].includes(OO))).first().subscribe((() => this.cleanup())), this.startupTid = nT(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ES.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ES.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = nT(this.haltTid, (() => {
          this.userAction.getState() === ES.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var OO, DO;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (OO = this.allMonitorsSub) || void 0 === OO || OO.unsubscribe(), null === (DO = this.stateSub) || void 0 === DO || DO.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(OO) {
        void 0 !== OO && window.clearTimeout(OO)
      }
    };

    function xS(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BD;
      var MO;
      const {
        api: TO,
        config: SO,
        internalLogger: HO
      } = OO, IO = GT(null === (MO = SO.userActionsInstrumentation) || void 0 === MO ? void 0 : MO.initialActivityTimeout, 100, DO);
      return {
        processUserEvent: function(OO) {
          var DO, MO;
          const HO = null !== (DO = null === (MO = SO.userActionsInstrumentation) || void 0 === MO ? void 0 : MO.dataAttributeName) && void 0 !== DO ? DO : oT,
            IO = OO.target;
          if (!(IO instanceof Element)) return;
          const uO = function(OO, DO) {
              let MO = OO;
              for (; MO;) {
                if (MO.hasAttribute(DO)) return MO;
                MO = MO.parentElement
              }
              return null
            }(IO, bT(HO)),
            kO = function(OO, DO) {
              if (!OO) return;
              const MO = function(OO) {
                  return bT(OO).slice(5).replace(/-(.)/g, ((OO, DO) => DO.toUpperCase()))
                }(DO),
                TO = OO.dataset;
              for (const SO in TO)
                if (SO === MO) return TO[SO]
            }(uO, HO);
          if (!uO || !kO) return;
          const aO = function(OO, DO) {
            const MO = OO.getAttribute(function(OO) {
              const DO = bT(OO);
              return DO.endsWith("-name") ? `${DO.slice(0,-5)}-timeout` : `${DO}-timeout`
            }(DO));
            return null === MO ? void 0 : Number(MO)
          }(uO, HO);
          TO.startUserAction(kO, {}, {
            triggerName: OO.type,
            initialActivityTimeout: aO
          })
        },
        processUserActionStarted: function(OO, MO) {
          const TO = OO,
            SO = GT(MO, IO, DO);
          new PS(TO, HO.debug, SO).attach()
        }
      }
    }
    const XS = "user_action_start",
      pS = {
        Normal: "normal",
        Critical: "critical"
      };
    var wS = class {
        constructor() {
          this.buffer = []
        }
        addItem(OO) {
          this.buffer.push(OO)
        }
        flushBuffer(OO) {
          if (eO(OO))
            for (const DO of this.buffer) OO(DO);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      CS = class extends pM {
        constructor(OO) {
          let {
            name: DO,
            parentId: MO,
            trigger: TO,
            transports: SO,
            attributes: HO,
            trackUserActionsExcludeItem: IO,
            importance: uO = pS.Normal,
            pushEvent: kO
          } = OO;
          super(), this.name = DO, this.attributes = HO, this.id = XD(), this.trigger = TO, this.parentId = null !== MO && void 0 !== MO ? MO : this.id, this.trackUserActionsExcludeItem = IO, this.importance = uO, this._pushEvent = kO, this._itemBuffer = new wS, this._transports = SO, this._state = 0, this._start()
        }
        addItem(OO) {
          return 0 === this._state && (this._itemBuffer.addItem(OO), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = gD(), this._startTimeMono = zD())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((OO => {
            this._transports.execute(OO)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const OO = gD(),
            DO = zD() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((OO => {
            if (function(OO, DO) {
                return (null === DO || void 0 === DO ? void 0 : DO(OO)) || "measurement" === OO.type && "web-vitals" === OO.payload.type
              }(OO, this.trackUserActionsExcludeItem)) return void this._transports.execute(OO);
            const DO = GD(GD({}, OO), {}, {
              payload: GD(GD({}, OO.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(DO)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", GD({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: OO.toString(),
            userActionDuration: DO.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, lD(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: OO => (OO.action = {
              id: this.id,
              name: this.name
            }, OO)
          })
        }
        getState() {
          return this._state
        }
      };
    const ZS = new pM;

    function KS(OO, DO) {
      return !!OO && (0 === (null === OO || void 0 === OO ? void 0 : OO.getState()) && (OO.addItem(DO), !0))
    }
    var US = class extends DM {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = MM
        }
        initialize() {
          const {
            processUserEvent: OO,
            processUserActionStarted: DO
          } = xS(PO, (OO => this.logWarn(OO)));
          this._processUserEvent = OO, this._processKeydown = DO => {
            [" ", "Enter"].includes(DO.key) && OO(DO)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ZS.subscribe((OO => {
            let {
              type: MO,
              userAction: TO,
              initialActivityTimeout: SO
            } = OO;
            "user_action_start" === MO && DO(TO, SO)
          }))
        }
        destroy() {
          var OO;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (OO = this._userActionSub) || void 0 === OO || OO.unsubscribe()
        }
      },
      sS = class extends DM {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = MM, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(OO) {
          const DO = {
            blockedURI: OO.blockedURI,
            columnNumber: OO.columnNumber,
            disposition: OO.disposition,
            documentURI: OO.documentURI,
            effectiveDirective: OO.effectiveDirective,
            lineNumber: OO.lineNumber,
            originalPolicy: OO.originalPolicy,
            referrer: OO.referrer,
            sample: OO.sample,
            sourceFile: OO.sourceFile,
            statusCode: OO.statusCode,
            violatedDirective: OO.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", lD(DO))
        }
      };
    var AS = class extends pM {
      constructor(OO, DO) {
        var MO, TO, SO, HO;
        super(), this._tracking = !1, this.eventsObservable = OO, this._options = {
          inactivityMs: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.inactivityMs) && void 0 !== MO ? MO : 100,
          drainTimeoutMs: null !== (TO = null === DO || void 0 === DO ? void 0 : DO.drainTimeoutMs) && void 0 !== TO ? TO : 1e4,
          isOperationStart: null !== (SO = null === DO || void 0 === DO ? void 0 : DO.isOperationStart) && void 0 !== SO ? SO : () => {},
          isOperationEnd: null !== (HO = null === DO || void 0 === DO ? void 0 : DO.isOperationEnd) && void 0 !== HO ? HO : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((OO => {
          var DO;
          this._lastEventTime = zD(), null === (DO = this._currentEvents) || void 0 === DO || DO.push(OO);
          const MO = this._options.isOperationStart(OO);
          var TO;
          MO && (null === (TO = this._activeOperations) || void 0 === TO || TO.set(MO, !0));
          const SO = this._options.isOperationEnd(OO);
          var HO;
          SO && (null === (HO = this._activeOperations) || void 0 === HO || HO.delete(SO));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = zD(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let OO;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), OO = this.hasActiveOperations() ? zD() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: OO
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = RS(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = RS(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(OO) {
        OO && clearTimeout(OO)
      }
    };

    function RS(OO, DO, MO) {
      return OO && clearTimeout(OO), OO = setTimeout((() => {
        DO()
      }), MO)
    }
    let jS;
    const eS = new Set,
      yS = new Map;
    let iS, YS, WS, fS, NS, lS, dS, qS, hS = !1;
    var rS = class extends DM {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = MM
      }
      initialize() {
        const OO = LS(),
          DO = TS(),
          MO = function() {
            function OO(OO, DO) {
              const MO = null !== DO && void 0 !== DO ? DO : location.href;
              MO !== YS && (iS.notify({
                type: "url-change",
                from: YS,
                to: MO,
                trigger: OO
              }), YS = MO)
            }
            if (iS || (iS = new pM, YS = location.href), !hS)
              if ("navigation" in window && "NavigateEvent" in window) {
                dS = DO => {
                  try {
                    const MO = null === DO || void 0 === DO ? void 0 : DO.destination;
                    (null === MO || void 0 === MO ? void 0 : MO.sameDocument) && "string" === typeof MO.url && OO("navigate", MO.url)
                  } catch (MO) {}
                }, window.navigation.addEventListener("navigate", dS);
                const DO = window.NavigateEvent;
                DO && DO.prototype && "function" === typeof DO.prototype.intercept && (qS || (qS = DO.prototype.intercept), DO.prototype.intercept = function(DO) {
                  try {
                    const DO = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      MO = null === this || void 0 === this ? void 0 : this.destination;
                    DO && MO && !1 === MO.sameDocument && "string" === typeof MO.url && OO("navigate-intercept", MO.url)
                  } catch (MO) {}
                  return qS.call(this, DO)
                }), hS = !0
              } else WS || (WS = window.history.pushState), window.history.pushState = function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                const SO = WS.apply(window.history, MO);
                return OO("pushState"), SO
              }, fS || (fS = window.history.replaceState), window.history.replaceState = function() {
                for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
                const SO = fS.apply(window.history, MO);
                return OO("replaceState"), SO
              }, NS = () => OO("popstate"), lS = () => OO("hashchange"), window.addEventListener("popstate", NS), window.addEventListener("hashchange", lS), hS = !0;
            return iS
          }(),
          TO = (SO = ["pointerdown", "keydown"], jS || (jS = new pM), SO.forEach((OO => {
            if (!eS.has(OO)) {
              const DO = () => {
                jS.notify({
                  type: "interaction",
                  name: OO
                })
              };
              window.addEventListener(OO, DO), eS.add(OO), yS.set(OO, DO)
            }
          })), jS);
        var SO;
        const HO = new AS((new pM).merge(OO, DO, MO), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: OO => function(OO) {
            return OO.type === xM
          }(OO) ? OO.request.requestId : void 0,
          isOperationEnd: OO => function(OO) {
            return OO.type === XM
          }(OO) ? OO.request.requestId : void 0
        });
        HO.filter((OO => "tracking-ended" === OO.message)).subscribe((OO => {
          var DO, MO;
          if ((null === (DO = OO.events) || void 0 === DO ? void 0 : DO.some((OO => "url-change" === OO.type))) && (null === (MO = OO.events) || void 0 === MO ? void 0 : MO.some((OO => "dom-mutation" === OO.type)))) {
            var TO;
            const DO = null === (TO = OO.events) || void 0 === TO ? void 0 : TO.find((OO => "url-change" === OO.type));
            PO.api.pushEvent("faro.navigation", {
              fromUrl: null === DO || void 0 === DO ? void 0 : DO.from,
              toUrl: null === DO || void 0 === DO ? void 0 : DO.to,
              sameDocument: String(!0),
              duration: OO.duration
            })
          }
        })), TO.subscribe((() => {
          HO.startTracking()
        }))
      }
    };

    function cS() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DO = [new US, new fM, new WT, new TM, new lM, new rS];
      return !1 !== OO.enablePerformanceInstrumentation && DO.unshift(new tT), !1 !== OO.enableContentSecurityPolicyInstrumentation && DO.push(new sS), !1 !== OO.captureConsole && DO.push(new YM), DO
    }
    var JS = MO(10163);
    let BS, mS;

    function FS() {
      const OO = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return BS === OO && mS || (mS = new JS.UAParser(OO).getResult(), BS = OO), mS
    }
    const tS = () => {
        const {
          browser: OO,
          os: DO,
          ua: MO
        } = FS(), {
          name: TO,
          version: SO
        } = OO, {
          name: HO,
          version: IO
        } = DO, uO = navigator.language, kO = MO.includes("Mobi"), aO = function() {
          if (!TO || !SO) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== TO && void 0 !== TO ? TO : NM,
            version: null !== SO && void 0 !== SO ? SO : NM,
            os: `${null!==HO&&void 0!==HO?HO:NM} ${null!==IO&&void 0!==IO?IO:NM}`,
            userAgent: null !== MO && void 0 !== MO ? MO : NM,
            language: null !== uO && void 0 !== uO ? uO : NM,
            mobile: kO,
            brands: null !== aO && void 0 !== aO ? aO : NM,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      oS = () => {
        const {
          name: OO,
          version: DO
        } = FS().os;
        if (!OO && !DO) return {};
        const MO = {};
        return OO && (MO.name = OO), DO && (MO.version = DO), {
          os: MO
        }
      };

    function vS(OO) {
      var DO, MO, TO;
      return {
        id: null !== (DO = null === (MO = PO.config) || void 0 === MO || null === (MO = MO.sessionTracking) || void 0 === MO || null === (TO = MO.generateSessionId) || void 0 === TO ? void 0 : TO.call(MO)) && void 0 !== DO ? DO : XD(),
        attributes: OO
      }
    }
    const VS = () => ({
      sdk: {
        name: "faro-web",
        version: MM
      }
    });
    var bS = class extends OM {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let GS = function(OO) {
      return OO.EXCEPTION = "exception", OO.LOG = "log", OO.MEASUREMENT = "measurement", OO.TRACE = "trace", OO.EVENT = "event", OO
    }({});
    const nS = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function OH(OO, DO) {
      var MO, TO;
      if (void 0 === DO) return OO;
      if (void 0 === OO) return {
        resourceSpans: DO
      };
      const SO = null === (MO = OO.resourceSpans) || void 0 === MO ? void 0 : MO[0];
      if (void 0 === SO) return OO;
      const HO = (null === SO || void 0 === SO ? void 0 : SO.scopeSpans) || [],
        IO = (null === DO || void 0 === DO || null === (TO = DO[0]) || void 0 === TO ? void 0 : TO.scopeSpans) || [];
      return GD(GD({}, OO), {}, {
        resourceSpans: [GD(GD({}, SO), {}, {
          scopeSpans: [...HO, ...IO]
        })]
      })
    }

    function DH(OO) {
      let DO = {
        meta: {}
      };
      return void 0 !== OO[0] && (DO.meta = OO[0].meta), OO.forEach((OO => {
        switch (OO.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const MO = nS[OO.type],
              TO = DO[MO];
            DO = GD(GD({}, DO), {}, {
              [MO]: void 0 === TO ? [OO.payload] : [...TO, OO.payload]
            });
            break
          }
          case "trace":
            DO = GD(GD({}, DO), {}, {
              traces: OH(DO.traces, OO.payload.resourceSpans)
            })
        }
      })), DO
    }
    var MH = class extends bS {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = OO, this.name = "@grafana/faro-web-sdk:transport-console", this.version = MM
      }
      send(OO) {
        var DO;
        return this.unpatchedConsole[null !== (DO = this.options.level) && void 0 !== DO ? DO : wM.DEBUG]("New event", DH([OO]))
      }
    };
    const TH = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      SH = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      HH = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      IH = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      uH = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      kH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function aH(OO) {
      let {
        weekday: DO,
        day: MO,
        month: TO,
        year: SO,
        hour: HO,
        minute: IO,
        second: uO
      } = OO;
      if (SO < 1900 || MO < 1 || HO > 23 || IO > 59 || uO > 60) return;
      const kO = 60 === uO,
        aO = new Date(0);
      return aO.setUTCFullYear(SO, TO, MO), aO.setUTCHours(HO, IO, kO ? 59 : uO, 0), aO.getUTCDay() === DO && aO.getUTCDate() === MO && aO.getUTCMonth() === TO && aO.getUTCFullYear() === SO && aO.getUTCHours() === HO && aO.getUTCMinutes() === IO && aO.getUTCSeconds() === (kO ? 59 : uO) ? aO.getTime() + (kO ? 1e3 : 0) : void 0
    }
    var QH = class {
      constructor(OO) {
        this.options = OO, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var OO = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const DO = this.sequence++;
        let MO = !1;
        return {
          deliver: function() {
            var MO = mT((function*(MO) {
              const TO = OO.options.getNow();
              let SO, HO = 0;
              for (;;) {
                var IO, uO, kO;
                const aO = OO.options.retry.maxAttempts - HO,
                  QO = yield OO.runAttempt((() => MO(aO, OO.unloading)), HO > 0);
                if (HO += QO.attemptsMade, "success" === QO.kind) return {
                  kind: "success",
                  attempts: HO,
                  elapsedTimeMs: OO.options.getNow() - TO
                };
                if (SO = QO.failure, "terminal" === QO.kind || OO.unloading) return {
                  kind: "terminal",
                  attempts: HO,
                  elapsedTimeMs: OO.options.getNow() - TO,
                  failure: SO
                };
                if (HO >= OO.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: HO,
                  elapsedTimeMs: OO.options.getNow() - TO,
                  failure: SO,
                  reason: "retries-exhausted"
                };
                if (null != QO.retryAfterMs && QO.retryAfterMs > OO.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: HO,
                  elapsedTimeMs: OO.options.getNow() - TO,
                  failure: SO,
                  reason: "retry-after-too-long"
                };
                const LO = Math.min(null !== (IO = QO.retryAfterMs) && void 0 !== IO ? IO : OO.options.retry.initialBackoffMs * Math.pow(OO.options.retry.backoffMultiplier, HO - 1), OO.options.retry.maxBackoffMs);
                if (null === (uO = (kO = OO.options).onRetry) || void 0 === uO || uO.call(kO, LO, HO + 1), yield OO.waitForTurn(DO, LO)) {
                  const DO = OO.options.retry.maxAttempts - HO,
                    SO = yield OO.runAttempt((() => MO(DO, !0)));
                  return HO += SO.attemptsMade, {
                    kind: "success" === SO.kind ? "success" : "terminal",
                    attempts: HO,
                    elapsedTimeMs: OO.options.getNow() - TO,
                    failure: "success" === SO.kind ? void 0 : SO.failure
                  }
                }
              }
            }));
            return function(OO) {
              return MO.apply(this, arguments)
            }
          }(),
          release: () => {
            MO || (MO = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const OO = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const DO of OO) DO.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((MO, TO) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const DO = () => {
                this.inProgress--, this.runNextAttempt()
              };
              OO().then((OO => {
                DO(), MO(OO)
              }), (OO => {
                DO(), TO(OO)
              }))
            },
            isRedelivery: DO
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const OO = this.options.getNow(),
            DO = this.attemptQueue.findIndex((DO => {
              let {
                isRedelivery: MO
              } = DO;
              return this.unloading || !MO || OO >= this.nextSendAt
            }));
          if (DO < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - OO)));
          const [MO] = this.attemptQueue.splice(DO, 1);
          MO.isRedelivery && !this.unloading && (this.nextSendAt = OO + 1), MO.run()
        }
      }
      waitForTurn(OO, DO) {
        const MO = Math.min(DO * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((DO => {
          this.waiting.push({
            sequence: OO,
            readyAt: this.options.getNow() + MO,
            resolve: DO
          }), this.waiting.sort(((OO, DO) => OO.readyAt === DO.readyAt ? OO.sequence - DO.sequence : OO.readyAt - DO.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const OO = this.waiting[0],
          DO = OO.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const DO = this.waiting.indexOf(OO);
          DO >= 0 && this.waiting.splice(DO, 1), OO.resolve(!1), this.scheduleNext()
        }), Math.max(0, DO - this.options.getNow()))
      }
    };

    function LH(OO, DO) {
      if (null == OO) return {};
      var MO, TO, SO = function(OO, DO) {
        if (null == OO) return {};
        var MO = {};
        for (var TO in OO)
          if ({}.hasOwnProperty.call(OO, TO)) {
            if (DO.includes(TO)) continue;
            MO[TO] = OO[TO]
          } return MO
      }(OO, DO);
      if (Object.getOwnPropertySymbols) {
        var HO = Object.getOwnPropertySymbols(OO);
        for (TO = 0; TO < HO.length; TO++) MO = HO[TO], DO.includes(MO) || {}.propertyIsEnumerable.call(OO, MO) && (SO[MO] = OO[MO])
      }
      return SO
    }

    function gH(OO) {
      const {
        size: DO,
        concurrency: MO
      } = OO, TO = [];
      let SO = 0;
      const HO = () => {
        if (SO < MO && TO.length) {
          const {
            producer: OO,
            resolve: DO,
            reject: MO
          } = TO.shift();
          SO++, OO().then((OO => {
            SO--, HO(), DO(OO)
          }), (OO => {
            SO--, HO(), MO(OO)
          }))
        }
      };
      return {
        add: OO => {
          if (TO.length + SO >= DO) throw new Error("Task buffer full");
          return new Promise(((DO, MO) => {
            TO.push({
              producer: OO,
              resolve: DO,
              reject: MO
            }), HO()
          }))
        }
      }
    }
    const zH = ["headers"],
      EH = ["keepalive", "signal"],
      PH = new Set([408, 425, 429, 500, 502, 503, 504]),
      xH = new Set([429, 503]);
    let XH = 0,
      pH = 0;
    var wH = class extends Error {};
    var CH = class extends bS {
      constructor(OO) {
        var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO;
        super(), this.options = OO, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = MM, this.pendingCustomSends = 0, this.getNow = null !== (DO = OO.getNow) && void 0 !== DO ? DO : Date.now, this.requestTimeoutMs = null !== (MO = OO.requestTimeoutMs) && void 0 !== MO ? MO : 1e4, this.compressionEnabled = null !== (TO = OO.requestCompression) && void 0 !== TO && TO && "undefined" !== typeof CompressionStream, OO.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new QH({
          bufferSize: null !== (SO = OO.bufferSize) && void 0 !== SO ? SO : 30,
          concurrency: null !== (HO = OO.concurrency) && void 0 !== HO ? HO : 5,
          retry: {
            maxAttempts: null !== (IO = null === (uO = OO.retry) || void 0 === uO ? void 0 : uO.maxAttempts) && void 0 !== IO ? IO : 3,
            initialBackoffMs: null !== (kO = null !== (aO = null === (QO = OO.retry) || void 0 === QO ? void 0 : QO.initialBackoffMs) && void 0 !== aO ? aO : OO.defaultRateLimitBackoffMs) && void 0 !== kO ? kO : 1e3,
            maxBackoffMs: null !== (LO = null === (gO = OO.retry) || void 0 === gO ? void 0 : gO.maxBackoffMs) && void 0 !== LO ? LO : 3e4,
            backoffMultiplier: null !== (zO = null === (EO = OO.retry) || void 0 === EO ? void 0 : EO.backoffMultiplier) && void 0 !== zO ? zO : 2
          },
          getNow: this.getNow,
          getRandom: null !== (PO = OO.getRandom) && void 0 !== PO ? PO : Math.random,
          onRetry: (OO, DO) => {
            this.logDebug(`Retrying failed request after ${OO}ms. Attempt ${DO}.`)
          }
        }), this.customPromiseBuffer = gH({
          size: null !== (xO = OO.bufferSize) && void 0 !== xO ? xO : 30,
          concurrency: null !== (XO = OO.concurrency) && void 0 !== XO ? XO : 5
        }), this.defaultPromiseBuffer = {
          add: OO => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(OO);
            const DO = this.deliveryQueue.reserve();
            if (!DO) throw new Error("Task buffer full");
            return this.runBufferedTask(DO, OO)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (OO => {
          OO.persisted && this.deliveryQueue.resume()
        })))
      }
      send(OO) {
        var DO = this;
        return mT((function*() {
          const MO = DO.promiseBuffer;
          if (MO !== DO.defaultPromiseBuffer || MO.add !== DO.defaultBufferAdd) {
            DO.pendingCustomSends++;
            try {
              yield MO.add((() => DO.deliver(OO)))
            } catch (TO) {
              DO.logError("Permanent delivery failure", {
                error: TO,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              DO.pendingCustomSends--
            }
          } else yield DO.deliver(OO)
        }))()
      }
      runBufferedTask(OO, DO) {
        return mT((function*() {
          let MO;
          try {
            return yield OO.deliver(mT((function*() {
              return MO = yield DO(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), MO
          } finally {
            OO.release()
          }
        }))()
      }
      deliver(OO) {
        var DO = this;
        return mT((function*() {
          const MO = DO.deliveryQueue.reserve();
          if (MO) try {
            const TO = yield DO.prepareRequest(OO), SO = yield MO.deliver(((OO, MO) => DO.performAttempt(TO, OO, MO)));
            "terminal" === SO.kind && DO.logError("retries-exhausted" === SO.reason ? "Delivery retries exhausted" : "Permanent delivery failure", QD(QD({}, SO.failure), {}, {
              reason: SO.reason,
              attempts: SO.attempts,
              elapsedTimeMs: SO.elapsedTimeMs
            }))
          } catch (TO) {
            DO.logError("Permanent delivery failure", {
              error: TO,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            MO.release()
          } else DO.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var OO;
        return [this.options.url].concat(null !== (OO = this.config.ignoreUrls) && void 0 !== OO ? OO : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(OO) {
        var DO = this;
        return mT((function*() {
          var MO, TO;
          const SO = DH(OO),
            HO = null === (MO = SO.meta.session) || void 0 === MO ? void 0 : MO.id,
            IO = JSON.stringify(SO),
            uO = null !== (TO = DO.options.requestOptions) && void 0 !== TO ? TO : {},
            {
              headers: kO = {}
            } = uO,
            aO = LH(uO, zH),
            {
              keepalive: QO,
              signal: LO
            } = aO,
            gO = LH(aO, EH),
            zO = {};
          for (const [OO, DO] of Object.entries(kO)) zO[OO] = "function" === typeof DO ? yield DO(): DO;
          let EO = IO,
            PO = function(OO) {
              return "undefined" === typeof TextEncoder ? OO.length : (new TextEncoder).encode(OO).byteLength
            }(IO);
          const xO = {};
          return DO.compressionEnabled && (EO = yield DO.compress(IO), PO = EO.size, xO["Content-Encoding"] = "gzip"), {
            bodySize: PO,
            sessionId: HO,
            requestInit: QD({
              method: "POST",
              headers: QD(QD(QD(QD(QD({
                "Content-Type": "application/json"
              }, xO), zO), DO.options.apiKey ? {
                "x-api-key": DO.options.apiKey
              } : {}), HO ? {
                "x-faro-session-id": HO
              } : {}), {}, {
                "Idempotency-Key": XD(20)
              }),
              body: EO
            }, gO)
          }
        }))()
      }
      performAttempt(OO, DO, MO) {
        var TO = this;
        return mT((function*() {
          var SO;
          const HO = null === (SO = TO.options.requestOptions) || void 0 === SO ? void 0 : SO.signal;
          if (null === HO || void 0 === HO ? void 0 : HO.aborted) return {
            kind: "terminal",
            failure: {
              error: HO.reason
            },
            attemptsMade: 0
          };
          let IO = 0;
          try {
            var uO;
            const SO = yield TO.fetchWithKeepaliveFallback(OO.requestInit, OO.bodySize, !!MO || (null === (uO = TO.options.requestOptions) || void 0 === uO ? void 0 : uO.keepalive), DO, (() => IO++));
            if (TO.handleResponse(SO, OO.sessionId), SO.status >= 200 && SO.status < 300) return {
              kind: "success",
              attemptsMade: IO
            };
            const HO = {
              status: SO.status
            };
            return !PH.has(SO.status) || MO ? {
              kind: "terminal",
              failure: HO,
              attemptsMade: IO
            } : {
              kind: "retry",
              failure: HO,
              attemptsMade: IO,
              retryAfterMs: xH.has(SO.status) ? TO.getRetryAfterDelayMs(SO) : void 0
            }
          } catch (kO) {
            const OO = {
              error: kO
            };
            return (null === HO || void 0 === HO ? void 0 : HO.aborted) || !TO.isFetchNetworkError(kO) || MO ? {
              kind: "terminal",
              failure: OO,
              attemptsMade: IO
            } : {
              kind: "retry",
              failure: OO,
              attemptsMade: IO
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(OO, DO, MO, TO, SO) {
        var HO = this;
        return mT((function*() {
          const IO = HO.getNow(),
            uO = HO.reserveKeepalive(DO, MO);
          try {
            return yield HO.fetchWithTimeout(QD(QD({}, OO), {}, {
              keepalive: uO.keepalive
            }), HO.requestTimeoutMs, SO)
          } catch (aO) {
            var kO;
            if (uO.keepalive && TO > 1 && HO.isFetchNetworkError(aO) && !(aO instanceof wH) && !(null === (kO = HO.options.requestOptions) || void 0 === kO || null === (kO = kO.signal) || void 0 === kO ? void 0 : kO.aborted)) {
              HO.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const DO = HO.requestTimeoutMs - (HO.getNow() - IO);
              return HO.fetchWithTimeout(QD(QD({}, OO), {}, {
                keepalive: !1
              }), DO, SO)
            }
            throw aO
          } finally {
            uO.release()
          }
        }))()
      }
      fetchWithTimeout(OO, DO, MO) {
        var TO = this;
        return mT((function*() {
          var SO;
          const HO = null === (SO = TO.options.requestOptions) || void 0 === SO ? void 0 : SO.signal;
          if (TO.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return MO(), fetch(TO.options.url, QD(QD({}, OO), {}, {
            signal: HO
          }));
          if (DO <= 0) throw new wH("Request timed out");
          const IO = new AbortController,
            uO = () => IO.abort(null === HO || void 0 === HO ? void 0 : HO.reason);
          null === HO || void 0 === HO || HO.addEventListener("abort", uO, {
            once: !0
          });
          let kO = !1;
          const aO = setTimeout((() => {
            kO = !0, IO.abort()
          }), DO);
          try {
            return MO(), yield fetch(TO.options.url, QD(QD({}, OO), {}, {
              signal: IO.signal
            }))
          } catch (QO) {
            if (kO && !(null === HO || void 0 === HO ? void 0 : HO.aborted)) throw new wH("Request timed out");
            throw QO
          } finally {
            clearTimeout(aO), null === HO || void 0 === HO || HO.removeEventListener("abort", uO)
          }
        }))()
      }
      getRetryAfterDelayMs(OO) {
        const DO = OO.headers.get("Retry-After");
        if (!DO) return;
        if (/^\d+$/.test(DO)) {
          const OO = 1e3 * Number(DO);
          return Number.isFinite(OO) ? OO : Number.POSITIVE_INFINITY
        }
        const MO = this.getNow(),
          TO = function(OO, DO) {
            const MO = TH.exec(OO);
            if (MO) {
              const [, OO, DO, TO, SO, HO, IO, uO] = MO;
              return aH({
                weekday: IH.indexOf(OO),
                day: Number(DO),
                month: kH.indexOf(TO),
                year: Number(SO),
                hour: Number(HO),
                minute: Number(IO),
                second: Number(uO)
              })
            }
            const TO = SH.exec(OO);
            if (TO) {
              const [, OO, MO, IO, uO, kO, aO, QO] = TO, LO = new Date(DO);
              if (Number.isNaN(LO.getTime())) return;
              const gO = LO.getUTCFullYear();
              let zO = 100 * Math.floor(gO / 100) + Number(uO);
              zO < gO && (zO += 100);
              const EO = kH.indexOf(IO),
                PO = {
                  month: EO,
                  day: Number(MO),
                  hour: Number(kO),
                  minute: Number(aO),
                  second: Number(QO),
                  millisecond: 0
                },
                xO = {
                  month: LO.getUTCMonth(),
                  day: LO.getUTCDate(),
                  hour: LO.getUTCHours(),
                  minute: LO.getUTCMinutes(),
                  second: LO.getUTCSeconds(),
                  millisecond: LO.getUTCMilliseconds()
                };
              return (zO > gO + 50 || zO === gO + 50 && (HO = xO, ((SO = PO).month - HO.month || SO.day - HO.day || SO.hour - HO.hour || SO.minute - HO.minute || SO.second - HO.second || SO.millisecond - HO.millisecond) > 0)) && (zO -= 100), aH({
                weekday: uH.indexOf(OO),
                day: Number(MO),
                month: EO,
                year: zO,
                hour: Number(kO),
                minute: Number(aO),
                second: Number(QO)
              })
            }
            var SO, HO;
            const IO = HH.exec(OO);
            if (!IO) return;
            const [, uO, kO, aO, QO, LO, gO, zO, EO] = IO;
            return aH({
              weekday: IH.indexOf(uO),
              day: Number(null !== aO && void 0 !== aO ? aO : QO),
              month: kH.indexOf(kO),
              year: Number(EO),
              hour: Number(LO),
              minute: Number(gO),
              second: Number(zO)
            })
          }(DO, MO);
        return null == TO ? void 0 : Math.max(0, TO - MO)
      }
      reserveKeepalive(OO, DO) {
        if (!1 === DO || OO > 6e4 || XH + OO > 6e4 || pH >= 9) return {
          keepalive: !1,
          release: BD
        };
        XH += OO, pH++;
        let MO = !1;
        return {
          keepalive: !0,
          release: () => {
            MO || (MO = !0, XH -= OO, pH--)
          }
        }
      }
      handleResponse(OO, DO) {
        202 === OO.status && "invalid" === OO.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), DO), OO.text().catch(BD)
      }
      isFetchNetworkError(OO) {
        return OO instanceof TypeError || OO instanceof wH || OO instanceof DOMException && "AbortError" === OO.name
      }
      compress(OO) {
        return mT((function*() {
          const DO = [],
            MO = new ReadableStream({
              start(DO) {
                DO.enqueue((new TextEncoder).encode(OO)), DO.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: OO,
              value: TO
            } = yield MO.read();
            if (OO) return new Blob(DO);
            DO.push(TO)
          }
        }))()
      }
      extendFaroSession(OO, DO, MO) {
        var TO, SO;
        const HO = OO.sessionTracking;
        if (!(null === HO || void 0 === HO ? void 0 : HO.enabled)) return void DO("Session expired.");
        const {
          fetchUserSession: IO,
          storeUserSession: uO
        } = JD(HO), kO = null === (TO = this.metas.value.session) || void 0 === TO ? void 0 : TO.id, aO = null === (SO = IO()) || void 0 === SO ? void 0 : SO.sessionId;
        MO && MO === kO && MO === aO ? (yD({
          fetchUserSession: IO,
          storeUserSession: uO
        })({
          forceSessionExtend: !0
        }), DO("Session expired; created new session.")) : DO("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const ZH = () => {
      const OO = window.k6;
      return {
        k6: QD({
          isK6Browser: !0
        }, (null === OO || void 0 === OO ? void 0 : OO.testRunId) && {
          testRunId: null === OO || void 0 === OO ? void 0 : OO.testRunId
        })
      }
    };
    let KH, UH;

    function sH() {
      let {
        generatePageId: OO,
        initialPageMeta: DO
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const MO = location.href;
        return eO(OO) && KH !== MO && (KH = MO, UH = OO(location)), {
          page: QD(QD({
            url: MO
          }, UH ? {
            id: UH
          } : {}), DO)
        }
      }
    }

    function AH() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nD,
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const MO = FD;
      return DO > 0 && (MO.error = DO >= 1 ? function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        OO.error(`${MO.prefix}\n`, ...TO)
      } : BD, MO.warn = DO >= 2 ? function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        OO.warn(`${MO.prefix}\n`, ...TO)
      } : BD, MO.info = DO >= 3 ? function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        OO.info(`${MO.prefix}\n`, ...TO)
      } : BD, MO.debug = DO >= 4 ? function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        OO.debug(`${MO.prefix}\n`, ...TO)
      } : BD), MO
    }
    const RH = "faro",
      jH = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      eH = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function yH(OO) {
      var DO, MO, SO, HO, IO, uO;
      const kO = [],
        QO = AH(OO.unpatchedConsole, OO.internalLoggerLevel);
      OO.transports ? ((OO.url || OO.apiKey) && QO.error('if "transports" is defined, "url" and "apiKey" should not be defined'), kO.push(...OO.transports)) : OO.url ? kO.push(new CH({
        url: OO.url,
        apiKey: OO.apiKey,
        requestCompression: OO.requestCompression
      })) : QO.error('either "url" or "transports" must be defined');
      const {
        dedupe: LO = !0,
        eventDomain: gO = TO,
        globalObjectKey: zO = RH,
        instrumentations: EO = cS(),
        internalLoggerLevel: PO = tD,
        isolate: xO = !1,
        logArgsSerializer: XO = iM,
        metas: pO = YH(OO),
        paused: wO = !1,
        preventGlobalExposure: CO = !1,
        unpatchedConsole: ZO = nD,
        url: KO,
        experimental: UO
      } = OO, sO = LH(OO, eH), AO = null !== (DO = null === UO || void 0 === UO ? void 0 : UO.trackNavigation) && void 0 !== DO && DO, RO = {
        dataAttributeName: bT(null !== (MO = null === (SO = OO.userActionsInstrumentation) || void 0 === SO ? void 0 : SO.dataAttributeName) && void 0 !== MO ? MO : oT),
        excludeItem: null === (HO = OO.userActionsInstrumentation) || void 0 === HO ? void 0 : HO.excludeItem,
        initialActivityTimeout: GT(null === (IO = OO.userActionsInstrumentation) || void 0 === IO ? void 0 : IO.initialActivityTimeout, 100, (OO => QO.warn(OO)))
      };
      return QD(QD({}, sO), {}, {
        batching: QD(QD({}, jH), OO.batching),
        dedupe: LO,
        globalObjectKey: zO,
        instrumentations: iH(EO, OO),
        internalLoggerLevel: PO,
        isolate: xO,
        logArgsSerializer: XO,
        metas: pO,
        parseStacktrace: PM,
        paused: wO,
        preventGlobalExposure: CO,
        transports: kO,
        unpatchedConsole: ZO,
        eventDomain: gO,
        ignoreUrls: [...null !== (uO = OO.ignoreUrls) && void 0 !== uO ? uO : [], ...KO ? [KO] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: QD(QD(QD({}, aO), OO.sessionTracking), WH({
          trackGeolocation: OO.trackGeolocation,
          sessionTracking: OO.sessionTracking
        })),
        userActionsInstrumentation: RO,
        experimental: {
          trackNavigation: AO
        }
      })
    }

    function iH(OO, DO) {
      let {
        experimental: MO
      } = DO;
      var TO;
      const SO = null !== (TO = null === MO || void 0 === MO ? void 0 : MO.trackNavigation) && void 0 !== TO && TO;
      return OO.filter((OO => !("@grafana/faro-web-sdk:instrumentation-navigation" === OO.name && !SO)))
    }

    function YH(OO) {
      var DO, MO, TO;
      const {
        page: SO,
        generatePageId: HO
      } = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.pageTracking) && void 0 !== DO ? DO : {}, IO = [tS, oS, sH({
        generatePageId: HO,
        initialPageMeta: SO
      }), ...null !== (MO = OO.metas) && void 0 !== MO ? MO : [], VS];
      return jO(null === (TO = window) || void 0 === TO ? void 0 : TO.k6) ? [...IO, ZH] : IO
    }

    function WH(OO) {
      let {
        trackGeolocation: DO,
        sessionTracking: MO
      } = OO;
      var TO;
      const SO = {};
      return AO(DO) && (SO.geoLocationTrackingEnabled = DO), tO(SO) ? {} : {
        session: QD(QD({}, null !== (TO = null === MO || void 0 === MO ? void 0 : MO.session) && void 0 !== TO ? TO : {}), {}, {
          overrides: SO
        })
      }
    }
    const fH = new WeakSet;

    function NH(OO) {
      return fH.add(OO), OO
    }

    function lH(OO, DO) {
      if (OO.capture) return NH(OO.capture(DO));
      const MO = NH(OO.value);
      return null === DO || void 0 === DO || DO(), MO
    }

    function dH(OO) {
      const DO = `__faroBundleId_${OO}`,
        MO = null === QO || void 0 === QO ? void 0 : QO[DO];
      if ("string" === typeof MO && "" !== MO) return MO;
      const TO = "undefined" !== typeof window ? window[DO] : void 0;
      return "string" === typeof TO && "" !== TO ? TO : void 0
    }

    function qH(OO) {
      var DO, MO;
      const TO = OO.config.app.name,
        SO = TO ? function(OO) {
          return null === QO || void 0 === QO ? void 0 : QO[`__faroGitHash_${OO}`]
        }(TO) : void 0,
        HO = {
          sdk: {
            version: MM,
            name: "faro"
          },
          app: GD({
            bundleId: TO && dH(TO)
          }, void 0 !== SO ? {
            gitHash: SO
          } : {})
        },
        IO = null === (DO = OO.config.sessionTracking) || void 0 === DO ? void 0 : DO.session;
      IO && OO.api.setSession(IO), OO.config.app && (HO.app = GD(GD({}, OO.config.app), HO.app)), OO.config.user && (HO.user = OO.config.user), OO.config.view && (HO.view = OO.config.view), OO.metas.add(HO, ...null !== (MO = OO.config.metas) && void 0 !== MO ? MO : [])
    }
    var hH = class {
      constructor(OO, DO) {
        var MO, TO;
        this.signalBuffer = [], this.itemLimit = null !== (MO = null === DO || void 0 === DO ? void 0 : DO.itemLimit) && void 0 !== MO ? MO : 50, this.sendTimeout = null !== (TO = null === DO || void 0 === DO ? void 0 : DO.sendTimeout) && void 0 !== TO ? TO : 250, this.paused = (null === DO || void 0 === DO ? void 0 : DO.paused) || !1, this.sendFn = OO, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(OO) {
        this.paused || (this.signalBuffer.push(OO), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(OO) {
        const DO = new Map;
        return OO.forEach((OO => {
          const MO = JSON.stringify(OO.meta);
          let TO = DO.get(MO);
          TO = void 0 === TO ? [OO] : [...TO, OO], DO.set(MO, TO)
        })), Array.from(DO.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const OO = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(OO).forEach(this.sendFn)
        } catch (DO) {
          throw this.signalBuffer = [...OO, ...this.signalBuffer], this.trimBufferToLimit(), DO
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function rH(OO, DO, MO, TO) {
      var SO;
      DO.debug("Initializing transports");
      const HO = [];
      let IO = [];
      const uO = OO => {
        let DO = OO;
        for (const TO of IO) {
          const OO = DO.map(TO).filter(Boolean);
          if (0 === OO.length) return [];
          DO = cH(OO, MO)
        }
        return DO
      };
      let kO;
      (null === (SO = MO.batching) || void 0 === SO ? void 0 : SO.enabled) && (kO = new hH((OO => {
        const MO = uO(OO);
        if (0 !== MO.length)
          for (const TO of HO) DO.debug(`Transporting item using ${TO.name}\n`, MO), TO.isBatched() && TO.send(MO)
      }), {
        sendTimeout: MO.batching.sendTimeout,
        itemLimit: MO.batching.itemLimit,
        paused: MO.paused
      }));
      return {
        add: function() {
          DO.debug("Adding transports");
          for (var SO = arguments.length, IO = new Array(SO), uO = 0; uO < SO; uO++) IO[uO] = arguments[uO];
          IO.forEach((SO => {
            DO.debug(`Adding "${SO.name}" transport`), HO.some((OO => OO === SO)) ? DO.warn(`Transport ${SO.name} is already added`) : (SO.unpatchedConsole = OO, SO.internalLogger = DO, SO.config = MO, SO.metas = TO, HO.push(SO))
          }))
        },
        addBeforeSendHooks: function() {
          DO.debug("Adding beforeSendHooks\n", IO);
          for (var OO = arguments.length, MO = new Array(OO), TO = 0; TO < OO; TO++) MO[TO] = arguments[TO];
          MO.forEach((OO => {
            OO && IO.push(OO)
          }))
        },
        getBeforeSendHooks: () => [...IO],
        execute: OO => {
          var SO;
          if (!MO.paused && rD(TO).shouldCapture()) {
            if (LO = OO.meta, !fH.has(LO)) {
              var IO, aO, QO;
              const DO = null === (IO = TO.value.session) || void 0 === IO ? void 0 : IO.id,
                SO = lH(TO);
              if (MO.paused) return;
              const HO = GD({}, OO.meta);
              (null === (aO = HO.session) || void 0 === aO ? void 0 : aO.id) === DO && (null === (QO = SO.session) || void 0 === QO ? void 0 : QO.id) !== DO && (void 0 === SO.session ? delete HO.session : HO.session = SO.session), OO = GD(GD({}, OO), {}, {
                meta: NH(HO)
              })
            }
            var LO;
            (null === (SO = MO.batching) || void 0 === SO ? void 0 : SO.enabled) && (null === kO || void 0 === kO || kO.addItem(OO)), (OO => {
              var TO;
              if ((null === (TO = MO.batching) || void 0 === TO ? void 0 : TO.enabled) && HO.every((OO => OO.isBatched()))) return;
              const [SO] = uO([OO]);
              if (void 0 !== SO)
                for (const uO of HO) {
                  var IO;
                  DO.debug(`Transporting item using ${uO.name}\n`, SO), uO.isBatched() ? (null === (IO = MO.batching) || void 0 === IO ? void 0 : IO.enabled) || uO.send([SO]) : uO.send(SO)
                }
            })(OO)
          }
        },
        isPaused: () => MO.paused,
        pause: () => {
          DO.debug("Pausing transports"), null === kO || void 0 === kO || kO.pause(), MO.paused = !0
        },
        remove: function() {
          DO.debug("Removing transports");
          for (var OO = arguments.length, MO = new Array(OO), TO = 0; TO < OO; TO++) MO[TO] = arguments[TO];
          MO.forEach((OO => {
            DO.debug(`Removing "${OO.name}" transport`);
            const MO = HO.indexOf(OO); - 1 !== MO ? HO.splice(MO, 1) : DO.warn(`Transport "${OO.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var OO = arguments.length, MO = new Array(OO), TO = 0; TO < OO; TO++) MO[TO] = arguments[TO];
          DO.debug("Removing beforeSendHooks"), IO = IO.filter((OO => !MO.includes(OO)))
        },
        get transports() {
          return [...HO]
        },
        unpause: () => {
          DO.debug("Unpausing transports"), null === kO || void 0 === kO || kO.start(), MO.paused = !1
        }
      }
    }

    function cH(OO, DO) {
      if (DO.preserveOriginalError)
        for (const MO of OO) "exception" === MO.type && delete MO.payload.originalError;
      return OO
    }
    let JH = nD;

    function BH(OO) {
      var DO;
      return JH = null !== (DO = OO.unpatchedConsole) && void 0 !== DO ? DO : JH, JH
    }
    let mH, FH = FD;

    function tH(OO, DO) {
      return FH = AH(OO, DO.internalLoggerLevel), FH
    }

    function oH(OO) {
      let {
        internalLogger: DO,
        config: MO,
        metas: TO,
        transports: SO,
        tracesApi: HO,
        userActionsApi: IO
      } = OO;
      var uO;
      DO.debug("Initializing exceptions API");
      let kO = null;
      mH = null !== (uO = MO.parseStacktrace) && void 0 !== uO ? uO : mH;
      const aO = OO => {
          DO.debug("Changing stacktrace parser"), mH = null !== OO && void 0 !== OO ? OO : mH
        },
        {
          ignoreErrors: QO = [],
          preserveOriginalError: LO
        } = MO;
      return aO(MO.parseStacktrace), {
        changeStacktraceParser: aO,
        getStacktraceParser: () => mH,
        pushError: function(OO) {
          let {
            skipDedupe: uO,
            stackFrames: aO,
            type: gO,
            context: zO,
            spanContext: EO,
            timestampOverwriteMs: PO,
            originalError: xO,
            fingerprint: XO,
            fatal: pO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(OO, DO) {
              const {
                message: MO,
                name: TO,
                stack: SO
              } = DO;
              return HO = OO, IO = MO + " " + TO + " " + SO, HO.some((OO => KO(OO) ? IO.includes(OO) : !!IO.match(OO)));
              var HO, IO
            }(QO, null !== xO && void 0 !== xO ? xO : OO)) try {
            var wO, CO;
            if (!rD(TO).shouldCapture()) return;
            const QO = lD(GD(GD({}, function(OO) {
                let DO = OO.cause;
                dO(DO) ? DO = OO.cause.toString() : null !== DO && (jO(OO.cause) || yO(OO.cause)) ? DO = ND(OO.cause) : null != DO && (DO = OO.cause.toString());
                return null == DO ? {} : {
                  cause: DO
                }
              }(null !== xO && void 0 !== xO ? xO : OO)), null !== zO && void 0 !== zO ? zO : {})),
              KO = GD(GD(GD(GD({
                type: gO || OO.name || "Error",
                value: OO.message,
                timestamp: PO ? PD(PO) : ED(),
                trace: EO ? {
                  trace_id: EO.traceId,
                  span_id: EO.spanId
                } : HO.getTraceContext()
              }, tO(QO) ? {} : {
                context: QO
              }), LO ? {
                originalError: xO
              } : {}), XO ? {
                fingerprint: XO
              } : {}), void 0 !== pO ? {
                fatal: pO
              } : {});
            aO = null !== (wO = aO) && void 0 !== wO ? wO : OO.stack ? null === mH || void 0 === mH ? void 0 : mH(OO).frames : void 0, (null === aO || void 0 === aO ? void 0 : aO.length) && (KO.stacktrace = {
              frames: aO
            });
            const UO = {
              type: KO.type,
              value: KO.value,
              stacktrace: KO.stacktrace,
              context: KO.context,
              fingerprint: KO.fingerprint,
              fatal: null !== (CO = KO.fatal) && void 0 !== CO && CO
            };
            if (!uO && MO.dedupe && !ZO(kO) && pD(UO, kO)) return void DO.debug("Skipping error push because it is the same as the last one\n", KO);
            const sO = kO,
              AO = lH(TO);
            if (kO !== sO && !uO && MO.dedupe && pD(UO, kO)) return;
            kO = UO;
            const RO = {
              meta: AO,
              payload: KO,
              type: "exception"
            };
            DO.debug("Pushing exception\n", RO), KS(IO.getActiveUserAction(), RO) || SO.execute(RO)
          } catch (UO) {
            DO.error("Error pushing event", UO)
          }
        }
      }
    }

    function vH(OO, DO, MO, TO, SO) {
      DO.debug("Initializing API");
      let HO = null;
      const IO = function(OO) {
          let {
            transports: DO,
            internalLogger: MO,
            config: TO,
            pushEvent: SO
          } = OO;
          var HO;
          const IO = null === (HO = TO.userActionsInstrumentation) || void 0 === HO ? void 0 : HO.excludeItem;
          let uO;
          const kO = () => uO;
          return {
            startUserAction: (OO, TO, HO) => {
              if (void 0 === kO()) {
                const MO = new CS({
                  name: OO,
                  transports: DO,
                  attributes: TO,
                  trigger: (null === HO || void 0 === HO ? void 0 : HO.triggerName) || "faroApiCall",
                  importance: (null === HO || void 0 === HO ? void 0 : HO.importance) || pS.Normal,
                  trackUserActionsExcludeItem: IO,
                  pushEvent: SO
                });
                return MO.filter((OO => [3, 2].includes(OO))).first().subscribe((() => {
                  uO = void 0
                })), ZS.notify({
                  type: XS,
                  userAction: MO,
                  initialActivityTimeout: null === HO || void 0 === HO ? void 0 : HO.initialActivityTimeout
                }), uO = MO, uO
              }
              MO.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: kO
          }
        }({
          transports: SO,
          config: MO,
          internalLogger: DO,
          pushEvent: (OO, MO, TO, SO) => {
            HO ? HO(OO, MO, TO, SO) : DO.warn("pushEventImpl is not initialized. Event dropped:", {
              name: OO,
              attributes: MO,
              domain: TO,
              options: SO
            })
          }
        }),
        uO = function(OO, DO, MO, TO, SO) {
          let HO;
          return DO.debug("Initializing traces API"), {
            getOTEL: () => HO,
            getTraceContext: () => {
              const OO = null === HO || void 0 === HO ? void 0 : HO.trace.getSpanContext(HO.context.active());
              return OO ? {
                trace_id: OO.traceId,
                span_id: OO.spanId
              } : void 0
            },
            initOTEL: (OO, MO) => {
              DO.debug("Initializing OpenTelemetry"), HO = {
                trace: OO,
                context: MO
              }
            },
            isOTELInitialized: () => !!HO,
            pushTraces: OO => {
              try {
                if (!rD(TO).shouldCapture()) return;
                const MO = {
                  type: "trace",
                  payload: OO,
                  meta: lH(TO)
                };
                DO.debug("Pushing trace\n", MO), SO.execute(MO)
              } catch (MO) {
                DO.error("Error pushing trace\n", MO)
              }
            }
          }
        }(0, DO, 0, TO, SO),
        kO = {
          unpatchedConsole: OO,
          internalLogger: DO,
          userActionsApi: IO,
          config: MO,
          metas: TO,
          transports: SO,
          tracesApi: uO
        },
        aO = function(OO) {
          let {
            internalLogger: DO,
            config: MO,
            metas: TO,
            transports: SO,
            tracesApi: HO,
            userActionsApi: IO
          } = OO, uO = null;
          return {
            pushEvent: function(OO, kO, aO) {
              let {
                skipDedupe: QO,
                spanContext: LO,
                timestampOverwriteMs: gO,
                customPayloadTransformer: zO = OO => OO
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!rD(TO).shouldCapture()) return;
                const EO = lD(kO),
                  PO = zO({
                    name: OO,
                    domain: null !== aO && void 0 !== aO ? aO : MO.eventDomain,
                    attributes: tO(EO) ? void 0 : EO,
                    timestamp: gO ? PD(gO) : ED(),
                    trace: LO ? {
                      trace_id: LO.traceId,
                      span_id: LO.spanId
                    } : HO.getTraceContext()
                  }),
                  xO = {
                    name: PO.name,
                    attributes: PO.attributes,
                    domain: PO.domain
                  };
                if (!QO && MO.dedupe && !ZO(uO) && pD(xO, uO)) return void DO.debug("Skipping event push because it is the same as the last one\n", PO);
                const XO = uO,
                  pO = lH(TO);
                if (uO !== XO && !QO && MO.dedupe && pD(xO, uO)) return;
                uO = xO;
                const wO = {
                  meta: pO,
                  payload: PO,
                  type: "event"
                };
                DO.debug("Pushing event\n", wO), KS(IO.getActiveUserAction(), wO) || SO.execute(wO)
              } catch (EO) {
                DO.error("Error pushing event", EO)
              }
            }
          }
        }(kO);
      return HO = aO.pushEvent, GD(GD(GD(GD(GD(GD(GD({}, uO), oH(kO)), function(OO) {
        let DO, MO, TO, SO, {
          internalLogger: HO,
          metas: IO
        } = OO;
        HO.debug("Initializing meta API");
        const uO = OO => {
            MO && IO.remove(MO), MO = {
              user: OO
            }, IO.add(MO)
          },
          kO = (OO, MO) => {
            var TO;
            const SO = null === MO || void 0 === MO ? void 0 : MO.overrides,
              HO = SO ? {
                overrides: GD(GD({}, null === DO || void 0 === DO || null === (TO = DO.session) || void 0 === TO ? void 0 : TO.overrides), SO)
              } : {};
            DO && IO.remove(DO), DO = {
              session: GD(GD({}, tO(OO) ? void 0 : OO), HO)
            }, IO.add(DO)
          },
          aO = (OO, DO) => {
            rD(IO).notifySessionUpdate({
              type: "replace",
              session: OO,
              overrides: null === DO || void 0 === DO ? void 0 : DO.overrides
            }), kO(OO, DO)
          },
          QO = () => IO.value.session,
          LO = () => IO.value.page;
        return {
          setUser: uO,
          resetUser: uO,
          setSession: aO,
          resetSession: aO,
          getSession: QO,
          setView: (OO, DO) => {
            var MO;
            if ((null === DO || void 0 === DO ? void 0 : DO.overrides) && (rD(IO).notifySessionUpdate({
                type: "overrides",
                overrides: DO.overrides
              }), kO(QO(), {
                overrides: DO.overrides
              })), (null === TO || void 0 === TO || null === (MO = TO.view) || void 0 === MO ? void 0 : MO.name) === (null === OO || void 0 === OO ? void 0 : OO.name)) return;
            const SO = TO;
            TO = {
              view: OO
            }, IO.add(TO), SO && IO.remove(SO)
          },
          getView: () => IO.value.view,
          setPage: OO => {
            var DO;
            const MO = KO(OO) ? GD(GD({}, null !== (DO = null === SO || void 0 === SO ? void 0 : SO.page) && void 0 !== DO ? DO : LO()), {}, {
              id: OO
            }) : OO;
            SO && IO.remove(SO), SO = {
              page: MO
            }, IO.add(SO)
          },
          getPage: LO
        }
      }(kO)), function(OO) {
        let {
          internalLogger: DO,
          config: MO,
          metas: TO,
          transports: SO,
          tracesApi: HO,
          userActionsApi: IO
        } = OO;
        var uO;
        DO.debug("Initializing logs API");
        let kO = null;
        const aO = null !== (uO = MO.logArgsSerializer) && void 0 !== uO ? uO : iM;
        return {
          pushLog: function(OO) {
            let {
              context: uO,
              level: QO,
              skipDedupe: LO,
              spanContext: gO,
              timestampOverwriteMs: zO
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rD(TO).shouldCapture()) return;
              const EO = lD(uO),
                PO = {
                  message: aO(OO),
                  level: null !== QO && void 0 !== QO ? QO : "log",
                  context: tO(EO) ? void 0 : EO,
                  timestamp: zO ? PD(zO) : ED(),
                  trace: gO ? {
                    trace_id: gO.traceId,
                    span_id: gO.spanId
                  } : HO.getTraceContext()
                },
                xO = {
                  message: PO.message,
                  level: PO.level,
                  context: PO.context
                };
              if (!LO && MO.dedupe && !ZO(kO) && pD(xO, kO)) return void DO.debug("Skipping log push because it is the same as the last one\n", PO);
              const XO = kO,
                pO = lH(TO);
              if (kO !== XO && !LO && MO.dedupe && pD(xO, kO)) return;
              kO = xO;
              const wO = {
                type: "log",
                payload: PO,
                meta: pO
              };
              DO.debug("Pushing log\n", wO), KS(IO.getActiveUserAction(), wO) || SO.execute(wO)
            } catch (EO) {
              DO.error("Error pushing log\n", EO)
            }
          }
        }
      }(kO)), function(OO) {
        let {
          internalLogger: DO,
          config: MO,
          metas: TO,
          transports: SO,
          tracesApi: HO,
          userActionsApi: IO
        } = OO;
        DO.debug("Initializing measurements API");
        let uO = null;
        return {
          pushMeasurement: function(OO) {
            let {
              skipDedupe: kO,
              context: aO,
              spanContext: QO,
              timestampOverwriteMs: LO
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!rD(TO).shouldCapture()) return;
              const gO = lD(aO),
                zO = GD(GD({}, OO), {}, {
                  trace: QO ? {
                    trace_id: QO.traceId,
                    span_id: QO.spanId
                  } : HO.getTraceContext(),
                  timestamp: LO ? PD(LO) : ED(),
                  context: tO(gO) ? void 0 : gO
                }),
                EO = {
                  type: zO.type,
                  values: zO.values,
                  context: zO.context
                };
              if (!kO && MO.dedupe && !ZO(uO) && pD(EO, uO)) return void DO.debug("Skipping measurement push because it is the same as the last one\n", zO);
              const PO = uO,
                xO = lH(TO);
              if (uO !== PO && !kO && MO.dedupe && pD(EO, uO)) return;
              uO = EO;
              const XO = {
                type: "measurement",
                payload: zO,
                meta: xO
              };
              DO.debug("Pushing measurement\n", XO), KS(IO.getActiveUserAction(), XO) || SO.execute(XO)
            } catch (gO) {
              DO.error("Error pushing measurement\n", gO)
            }
          }
        }
      }(kO)), aO), IO)
    }

    function VH(OO) {
      const DO = BH(OO),
        MO = tH(DO, OO);
      if (EO() && !OO.isolate) return void MO.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      MO.debug("Initializing");
      const TO = function(OO, DO) {
          let MO, TO = [],
            SO = [],
            HO = [],
            IO = 0,
            uO = 0;
          const kO = () => TO.reduce(((OO, DO) => Object.assign(OO, eO(DO) ? DO() : DO)), {}),
            aO = () => {
              if (SO.length) {
                const OO = kO();
                SO.forEach((DO => DO(OO)))
              }
            };
          return {
            add: function() {
              for (var OO = arguments.length, MO = new Array(OO), SO = 0; SO < OO; SO++) MO[SO] = arguments[SO];
              DO.debug("Adding metas\n", MO), TO.push(...MO), aO()
            },
            remove: function() {
              for (var OO = arguments.length, MO = new Array(OO), SO = 0; SO < OO; SO++) MO[SO] = arguments[SO];
              DO.debug("Removing metas\n", MO), TO = TO.filter((OO => !MO.includes(OO))), aO()
            },
            addListener: OO => {
              DO.debug("Adding metas listener\n", OO), SO.push(OO)
            },
            removeListener: OO => {
              DO.debug("Removing metas listener\n", OO), SO = SO.filter((DO => DO !== OO))
            },
            capture: OO => {
              var DO;
              const TO = void 0 !== MO,
                SO = null !== (DO = MO) && void 0 !== DO ? DO : HO;
              TO || (MO = SO, IO = 0, uO = SO.length);
              try {
                for (; IO < uO;) {
                  const OO = SO[IO++];
                  null === OO || void 0 === OO || OO()
                }
                const DO = NH(kO());
                return null === OO || void 0 === OO || OO(), DO
              } finally {
                TO || (MO = void 0)
              }
            },
            addCaptureListener: OO => {
              HO.push(OO)
            },
            removeCaptureListener: OO => {
              HO = HO.filter((DO => DO !== OO))
            },
            get value() {
              return kO()
            }
          }
        }(0, MO),
        SO = rH(DO, MO, OO, TO),
        HO = vH(DO, MO, OO, TO, SO),
        IO = function(OO, DO, MO, TO, SO, HO) {
          DO.debug("Initializing instrumentations");
          const IO = [];
          return {
            add: function() {
              DO.debug("Adding instrumentations");
              for (var uO = arguments.length, kO = new Array(uO), aO = 0; aO < uO; aO++) kO[aO] = arguments[aO];
              kO.forEach((uO => {
                DO.debug(`Adding "${uO.name}" instrumentation`), IO.some((OO => OO.name === uO.name)) ? DO.warn(`Instrumentation ${uO.name} is already added`) : (uO.unpatchedConsole = OO, uO.internalLogger = DO, uO.config = MO, uO.metas = TO, uO.transports = SO, uO.api = HO, IO.push(uO), uO.initialize())
              }))
            },
            get instrumentations() {
              return [...IO]
            },
            remove: function() {
              DO.debug("Removing instrumentations");
              for (var OO = arguments.length, MO = new Array(OO), TO = 0; TO < OO; TO++) MO[TO] = arguments[TO];
              MO.forEach((OO => {
                var MO, TO;
                DO.debug(`Removing "${OO.name}" instrumentation`);
                const SO = IO.reduce(((DO, MO, TO) => null === DO && MO.name === OO.name ? TO : null), null);
                null !== SO ? (null === (MO = (TO = IO[SO]).destroy) || void 0 === MO || MO.call(TO), IO.splice(SO, 1)) : DO.warn(`Instrumentation "${OO.name}" is not added`)
              }))
            }
          }
        }(DO, MO, OO, TO, SO, HO),
        uO = xO(DO, MO, OO, TO, SO, HO, IO);
      return qH(uO),
        function(OO) {
          OO.transports.add(...OO.config.transports), OO.transports.addBeforeSendHooks(OO.config.beforeSend)
        }(uO),
        function(OO) {
          OO.instrumentations.add(...OO.config.instrumentations)
        }(uO), uO
    }

    function bH(OO) {
      const DO = yH(OO);
      if (DO) return VH(DO)
    }
  },
  10163: function(OO, DO, MO) {
    var TO;
    ! function(SO, HO) {
      var IO = "function",
        uO = "undefined",
        kO = "object",
        aO = "string",
        QO = "major",
        LO = "model",
        gO = "name",
        zO = "type",
        EO = "vendor",
        PO = "version",
        xO = "architecture",
        XO = "console",
        pO = "mobile",
        wO = "tablet",
        CO = "smarttv",
        ZO = "wearable",
        KO = "embedded",
        UO = "Amazon",
        sO = "Apple",
        AO = "ASUS",
        RO = "BlackBerry",
        jO = "Browser",
        eO = "Chrome",
        yO = "Firefox",
        iO = "Google",
        YO = "Honor",
        WO = "Huawei",
        fO = "LG",
        NO = "Microsoft",
        lO = "Motorola",
        dO = "Nvidia",
        qO = "OnePlus",
        hO = "Opera",
        rO = "OPPO",
        cO = "Samsung",
        JO = "Sharp",
        BO = "Sony",
        mO = "Xiaomi",
        FO = "Zebra",
        tO = "Facebook",
        oO = "Chromium OS",
        vO = "Mac OS",
        VO = " Browser",
        bO = function(OO) {
          for (var DO = {}, MO = 0; MO < OO.length; MO++) DO[OO[MO].toUpperCase()] = OO[MO];
          return DO
        },
        GO = function(OO, DO) {
          return typeof OO === aO && -1 !== nO(DO).indexOf(nO(OO))
        },
        nO = function(OO) {
          return OO.toLowerCase()
        },
        OD = function(OO, DO) {
          if (typeof OO === aO) return OO = OO.replace(/^\s\s*/, ""), typeof DO === uO ? OO : OO.substring(0, 500)
        },
        DD = function(OO, DO) {
          for (var MO, TO, SO, uO, aO, QO, LO = 0; LO < DO.length && !aO;) {
            var gO = DO[LO],
              zO = DO[LO + 1];
            for (MO = TO = 0; MO < gO.length && !aO && gO[MO];)
              if (aO = gO[MO++].exec(OO))
                for (SO = 0; SO < zO.length; SO++) QO = aO[++TO], typeof(uO = zO[SO]) === kO && uO.length > 0 ? 2 === uO.length ? typeof uO[1] == IO ? this[uO[0]] = uO[1].call(this, QO) : this[uO[0]] = uO[1] : 3 === uO.length ? typeof uO[1] !== IO || uO[1].exec && uO[1].test ? this[uO[0]] = QO ? QO.replace(uO[1], uO[2]) : HO : this[uO[0]] = QO ? uO[1].call(this, QO, uO[2]) : HO : 4 === uO.length && (this[uO[0]] = QO ? uO[3].call(this, QO.replace(uO[1], uO[2])) : HO) : this[uO] = QO || HO;
            LO += 2
          }
        },
        MD = function(OO, DO) {
          for (var MO in DO)
            if (typeof DO[MO] === kO && DO[MO].length > 0) {
              for (var TO = 0; TO < DO[MO].length; TO++)
                if (GO(DO[MO][TO], OO)) return "?" === MO ? HO : MO
            } else if (GO(DO[MO], OO)) return "?" === MO ? HO : MO;
          return DO.hasOwnProperty("*") ? DO["*"] : OO
        },
        TD = {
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
        SD = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [PO, [gO, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [PO, [gO, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [gO, PO],
            [/opios[\/ ]+([\w\.]+)/i],
            [PO, [gO, hO + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [PO, [gO, hO + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [PO, [gO, hO]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [PO, [gO, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [PO, [gO, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [gO, PO],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [PO, [gO, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [PO, [gO, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [PO, [gO, "UC" + jO]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [PO, [gO, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [PO, [gO, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [PO, [gO, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [PO, [gO, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [PO, [gO, "Smart Lenovo " + jO]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [gO, /(.+)/, "$1 Secure " + jO], PO
            ],
            [/\bfocus\/([\w\.]+)/i],
            [PO, [gO, yO + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [PO, [gO, hO + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [PO, [gO, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [PO, [gO, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [PO, [gO, hO + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [PO, [gO, "MIUI" + VO]],
            [/fxios\/([\w\.-]+)/i],
            [PO, [gO, yO]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [PO, [gO, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [gO, /(.+)/, "$1Browser"], PO
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [gO, /(.+)/, "$1" + VO], PO
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [PO, [gO, cO + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [PO, [gO, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [gO, "Sogou Mobile"], PO
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [gO, PO],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [gO],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [PO, gO],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [gO, tO], PO
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [gO, PO],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [PO, [gO, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [PO, [gO, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [PO, [gO, eO + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [gO, eO + " WebView"], PO
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [PO, [gO, "Android " + jO]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [gO, PO],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [PO, [gO, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [PO, gO],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [gO, [PO, MD, {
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
            [gO, PO],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [gO, "Netscape"], PO
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [gO, PO],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [PO, [gO, yO + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [gO, [PO, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [gO, [PO, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [xO, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [xO, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [xO, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [xO, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [xO, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [xO, /ower/, "", nO]
            ],
            [/ sun4\w[;\)]/i],
            [
              [xO, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [xO, nO]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [LO, [EO, cO],
              [zO, wO]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [LO, [EO, cO],
              [zO, pO]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [LO, [EO, sO],
              [zO, pO]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [LO, [EO, sO],
              [zO, wO]
            ],
            [/(macintosh);/i],
            [LO, [EO, sO]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [LO, [EO, JO],
              [zO, pO]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [LO, [EO, YO],
              [zO, wO]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [LO, [EO, YO],
              [zO, pO]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [LO, [EO, WO],
              [zO, wO]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [LO, [EO, WO],
              [zO, pO]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [LO, /_/g, " "],
              [EO, mO],
              [zO, wO]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [LO, /_/g, " "],
              [EO, mO],
              [zO, pO]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [LO, [EO, rO],
              [zO, pO]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [LO, [EO, MD, {
                OnePlus: ["304", "403", "203"],
                "*": rO
              }],
              [zO, wO]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [LO, [EO, "Vivo"],
              [zO, pO]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [LO, [EO, "Realme"],
              [zO, pO]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [LO, [EO, lO],
              [zO, pO]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [LO, [EO, lO],
              [zO, wO]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [LO, [EO, fO],
              [zO, wO]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [LO, [EO, fO],
              [zO, pO]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [LO, [EO, "Lenovo"],
              [zO, wO]
            ],
            [/(nokia) (t[12][01])/i],
            [EO, LO, [zO, wO]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [LO, /_/g, " "],
              [zO, pO],
              [EO, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [LO, [EO, iO],
              [zO, wO]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [LO, [EO, iO],
              [zO, pO]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [LO, [EO, BO],
              [zO, pO]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [LO, "Xperia Tablet"],
              [EO, BO],
              [zO, wO]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [LO, [EO, qO],
              [zO, pO]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [LO, [EO, UO],
              [zO, wO]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [LO, /(.+)/g, "Fire Phone $1"],
              [EO, UO],
              [zO, pO]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [LO, EO, [zO, wO]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [LO, [EO, RO],
              [zO, pO]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [LO, [EO, AO],
              [zO, wO]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [LO, [EO, AO],
              [zO, pO]
            ],
            [/(nexus 9)/i],
            [LO, [EO, "HTC"],
              [zO, wO]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [EO, [LO, /_/g, " "],
              [zO, pO]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [LO, [EO, "TCL"],
              [zO, wO]
            ],
            [/(itel) ((\w+))/i],
            [
              [EO, nO], LO, [zO, MD, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [LO, [EO, "Acer"],
              [zO, wO]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [LO, [EO, "Meizu"],
              [zO, pO]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [LO, [EO, "Ulefone"],
              [zO, pO]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [LO, [EO, "Energizer"],
              [zO, pO]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [LO, [EO, "Cat"],
              [zO, pO]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [LO, [EO, "Smartfren"],
              [zO, pO]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [LO, [EO, "Nothing"],
              [zO, pO]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [LO, [EO, "Archos"],
              [zO, wO]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [LO, [EO, "Archos"],
              [zO, pO]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [EO, LO, [zO, wO]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [EO, LO, [zO, pO]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [EO, LO, [zO, wO]],
            [/(surface duo)/i],
            [LO, [EO, NO],
              [zO, wO]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [LO, [EO, "Fairphone"],
              [zO, pO]
            ],
            [/(u304aa)/i],
            [LO, [EO, "AT&T"],
              [zO, pO]
            ],
            [/\bsie-(\w*)/i],
            [LO, [EO, "Siemens"],
              [zO, pO]
            ],
            [/\b(rct\w+) b/i],
            [LO, [EO, "RCA"],
              [zO, wO]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [LO, [EO, "Dell"],
              [zO, wO]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [LO, [EO, "Verizon"],
              [zO, wO]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [LO, [EO, "Barnes & Noble"],
              [zO, wO]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [LO, [EO, "NuVision"],
              [zO, wO]
            ],
            [/\b(k88) b/i],
            [LO, [EO, "ZTE"],
              [zO, wO]
            ],
            [/\b(nx\d{3}j) b/i],
            [LO, [EO, "ZTE"],
              [zO, pO]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [LO, [EO, "Swiss"],
              [zO, pO]
            ],
            [/\b(zur\d{3}) b/i],
            [LO, [EO, "Swiss"],
              [zO, wO]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [LO, [EO, "Zeki"],
              [zO, wO]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [EO, "Dragon Touch"], LO, [zO, wO]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [LO, [EO, "Insignia"],
              [zO, wO]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [LO, [EO, "NextBook"],
              [zO, wO]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [EO, "Voice"], LO, [zO, pO]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [EO, "LvTel"], LO, [zO, pO]
            ],
            [/\b(ph-1) /i],
            [LO, [EO, "Essential"],
              [zO, pO]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [LO, [EO, "Envizen"],
              [zO, wO]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [LO, [EO, "MachSpeed"],
              [zO, wO]
            ],
            [/\btu_(1491) b/i],
            [LO, [EO, "Rotor"],
              [zO, wO]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [LO, [EO, dO],
              [zO, wO]
            ],
            [/(sprint) (\w+)/i],
            [EO, LO, [zO, pO]],
            [/(kin\.[onetw]{3})/i],
            [
              [LO, /\./g, " "],
              [EO, NO],
              [zO, pO]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [LO, [EO, FO],
              [zO, wO]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [LO, [EO, FO],
              [zO, pO]
            ],
            [/smart-tv.+(samsung)/i],
            [EO, [zO, CO]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [LO, /^/, "SmartTV"],
              [EO, cO],
              [zO, CO]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [EO, fO],
              [zO, CO]
            ],
            [/(apple) ?tv/i],
            [EO, [LO, sO + " TV"],
              [zO, CO]
            ],
            [/crkey/i],
            [
              [LO, eO + "cast"],
              [EO, iO],
              [zO, CO]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [LO, [EO, UO],
              [zO, CO]
            ],
            [/(shield \w+ tv)/i],
            [LO, [EO, dO],
              [zO, CO]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [LO, [EO, JO],
              [zO, CO]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [LO, [EO, BO],
              [zO, CO]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [LO, [EO, mO],
              [zO, CO]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [EO, LO, [zO, CO]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [EO, OD],
              [LO, OD],
              [zO, CO]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [LO, [zO, CO]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [zO, CO]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [EO, LO, [zO, XO]],
            [/droid.+; (shield)( bui|\))/i],
            [LO, [EO, dO],
              [zO, XO]
            ],
            [/(playstation \w+)/i],
            [LO, [EO, BO],
              [zO, XO]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [LO, [EO, NO],
              [zO, XO]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [LO, [EO, cO],
              [zO, ZO]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [EO, LO, [zO, ZO]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [LO, [EO, rO],
              [zO, ZO]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [LO, [EO, sO],
              [zO, ZO]
            ],
            [/(opwwe\d{3})/i],
            [LO, [EO, qO],
              [zO, ZO]
            ],
            [/(moto 360)/i],
            [LO, [EO, lO],
              [zO, ZO]
            ],
            [/(smartwatch 3)/i],
            [LO, [EO, BO],
              [zO, ZO]
            ],
            [/(g watch r)/i],
            [LO, [EO, fO],
              [zO, ZO]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [LO, [EO, FO],
              [zO, ZO]
            ],
            [/droid.+; (glass) \d/i],
            [LO, [EO, iO],
              [zO, ZO]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [EO, LO, [zO, ZO]],
            [/; (quest( \d| pro)?)/i],
            [LO, [EO, tO],
              [zO, ZO]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [EO, [zO, KO]],
            [/(aeobc)\b/i],
            [LO, [EO, UO],
              [zO, KO]
            ],
            [/(homepod).+mac os/i],
            [LO, [EO, sO],
              [zO, KO]
            ],
            [/windows iot/i],
            [
              [zO, KO]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [LO, [zO, pO]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [LO, [zO, wO]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [zO, wO]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [zO, pO]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [LO, [EO, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [PO, [gO, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [gO, PO],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [PO, [gO, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [gO, PO],
            [/ladybird\//i],
            [
              [gO, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [PO, gO]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [gO, PO],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [gO, [PO, MD, TD]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [PO, MD, TD],
              [gO, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [PO, /_/g, "."],
              [gO, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [gO, vO],
              [PO, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [PO, gO],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [gO, /(.+)/, "$1 Touch"], PO
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [gO, PO],
            [/\(bb(10);/i],
            [PO, [gO, RO]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [PO, [gO, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [PO, [gO, yO + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [PO, [gO, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [PO, [gO, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [PO, [gO, eO + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [gO, oO], PO
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [gO, PO],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [gO, "Solaris"], PO
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [gO, PO]
          ]
        },
        HD = function(OO, DO) {
          if (typeof OO === kO && (DO = OO, OO = HO), !(this instanceof HD)) return new HD(OO, DO).getResult();
          var MO = typeof SO !== uO && SO.navigator ? SO.navigator : HO,
            TO = OO || (MO && MO.userAgent ? MO.userAgent : ""),
            XO = MO && MO.userAgentData ? MO.userAgentData : HO,
            CO = DO ? function(OO, DO) {
              var MO = {};
              for (var TO in OO) DO[TO] && DO[TO].length % 2 === 0 ? MO[TO] = DO[TO].concat(OO[TO]) : MO[TO] = OO[TO];
              return MO
            }(SD, DO) : SD,
            ZO = MO && MO.userAgent == TO;
          return this.getBrowser = function() {
            var OO, DO = {};
            return DO[gO] = HO, DO[PO] = HO, DD.call(DO, TO, CO.browser), DO[QO] = typeof(OO = DO[PO]) === aO ? OO.replace(/[^\d\.]/g, "").split(".")[0] : HO, ZO && MO && MO.brave && typeof MO.brave.isBrave == IO && (DO[gO] = "Brave"), DO
          }, this.getCPU = function() {
            var OO = {};
            return OO[xO] = HO, DD.call(OO, TO, CO.cpu), OO
          }, this.getDevice = function() {
            var OO = {};
            return OO[EO] = HO, OO[LO] = HO, OO[zO] = HO, DD.call(OO, TO, CO.device), ZO && !OO[zO] && XO && XO.mobile && (OO[zO] = pO), ZO && "Macintosh" == OO[LO] && MO && typeof MO.standalone !== uO && MO.maxTouchPoints && MO.maxTouchPoints > 2 && (OO[LO] = "iPad", OO[zO] = wO), OO
          }, this.Dp = function() {
            var OO = {};
            return OO[gO] = HO, OO[PO] = HO, DD.call(OO, TO, CO.engine), OO
          }, this.getOS = function() {
            var OO = {};
            return OO[gO] = HO, OO[PO] = HO, DD.call(OO, TO, CO.os), ZO && !OO[gO] && XO && XO.platform && "Unknown" != XO.platform && (OO[gO] = XO.platform.replace(/chrome os/i, oO).replace(/macos/i, vO)), OO
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.Dp(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return TO
          }, this.setUA = function(OO) {
            return TO = typeof OO === aO && OO.length > 500 ? OD(OO, 500) : OO, this
          }, this.setUA(TO), this
        };
      HD.VERSION = "1.0.41", HD.BROWSER = bO([gO, PO, QO]), HD.CPU = bO([xO]), HD.DEVICE = bO([LO, EO, zO, XO, pO, CO, wO, ZO, KO]), HD.ENGINE = HD.OS = bO([gO, PO]), typeof DO !== uO ? (OO.exports && (DO = OO.exports = HD), DO.UAParser = HD) : MO.amdO ? (TO = function() {
        return HD
      }.call(DO, MO, DO, OO)) === HO || (OO.exports = TO) : typeof SO !== uO && (SO.UAParser = HD);
      var ID = typeof SO !== uO && (SO.jQuery || SO.Zepto);
      if (ID && !ID.ua) {
        var uD = new HD;
        ID.ua = uD.getResult(), ID.ua.get = function() {
          return uD.getUA()
        }, ID.ua.set = function(OO) {
          uD.setUA(OO);
          var DO = uD.getResult();
          for (var MO in DO) ID.ua[MO] = DO[MO]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);