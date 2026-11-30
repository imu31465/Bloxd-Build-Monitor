export const id = 38;
export const ids = [38];
export const modules = {
  7925: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BaseExtension: () => Cl,
      BaseInstrumentation: () => Dl,
      BaseTransport: () => pa,
      CSPInstrumentation: () => Sa,
      ConsoleInstrumentation: () => Tl,
      ConsoleTransport: () => aP,
      EVENT_CLICK: () => RD,
      EVENT_NAVIGATION: () => ED,
      EVENT_ROUTE_CHANGE: () => SD,
      EVENT_SESSION_EXTEND: () => uD,
      EVENT_SESSION_RESUME: () => wD,
      EVENT_SESSION_START: () => nD,
      EVENT_VIEW_CHANGED: () => xD,
      ErrorsInstrumentation: () => Ml,
      FetchTransport: () => nP,
      InternalLoggerLevel: () => WD,
      LogLevel: () => Rl,
      MAX_SESSION_PERSISTENCE_TIME: () => LC,
      NavigationInstrumentation: () => Va,
      Observable: () => Xl,
      PerformanceInstrumentation: () => go,
      PersistentSessionsManager: () => qD,
      SESSION_EXPIRATION_TIME: () => PC,
      SESSION_INACTIVITY_TIME: () => AC,
      STORAGE_KEY: () => aC,
      SessionInstrumentation: () => ol,
      TransportItemType: () => CP,
      UserActionInstrumentation: () => ja,
      UserActionState: () => ya,
      VERSION: () => ll,
      ViewInstrumentation: () => el,
      VolatileSessionsManager: () => tD,
      WebVitalsInstrumentation: () => Io,
      allLogLevels: () => xl,
      browserMeta: () => ga,
      buildStackFrame: () => al,
      captureMetas: () => tP,
      createInternalLogger: () => BP,
      createPromiseBuffer: () => QP,
      createSession: () => Ya,
      deepEqual: () => XD,
      defaultEventDomain: () => oC,
      defaultExceptionType: () => jl,
      defaultGlobalObjectKey: () => sP,
      defaultInternalLoggerLevel: () => fD,
      defaultLogLevel: () => El,
      faro: () => rC,
      genShortID: () => iD,
      getCurrentTimestamp: () => QD,
      getDataFromSafariExtensions: () => hl,
      getIgnoreUrls: () => GC,
      getInternalFaroFromGlobalObject: () => hC,
      getStackFramesFromError: () => Ql,
      getTransportBody: () => oP,
      getUrlFromResource: () => zC,
      getWebInstrumentations: () => Ha,
      globalObject: () => bC,
      initializeFaro: () => pP,
      internalGlobalObjectKey: () => cC,
      isArray: () => ZC,
      isBoolean: () => jC,
      isDomError: () => FC,
      isDomException: () => JC,
      isElement: () => VC,
      isElementDefined: () => OC,
      yc: () => fC,
      isError: () => qC,
      isErrorDefined: () => eC,
      isErrorEvent: () => tC,
      isEvent: () => IC,
      isEventDefined: () => MC,
      isFunction: () => sC,
      isInstanceOf: () => RC,
      isInt: () => uC,
      isInternalFaroOnGlobalObject: () => QC,
      isMap: () => WC,
      isMapDefined: () => HC,
      isNull: () => xC,
      isNumber: () => wC,
      isObject: () => BC,
      isPrimitive: () => dC,
      isRegExp: () => UC,
      isString: () => nC,
      isSymbol: () => SC,
      isSyntheticEvent: () => mC,
      isThenable: () => TC,
      isToString: () => XC,
      isTypeof: () => iC,
      isUndefined: () => EC,
      makeCoreConfig: () => TP,
      noop: () => HD,
      osMeta: () => za,
      parseStacktrace: () => rl,
      sdkMeta: () => Na,
      setInternalFaroOnGlobalObject: () => kC,
      transportItemTypeToBodyKey: () => DP,
      unknownString: () => Il,
      userActionDataAttribute: () => zo,
      userActionTimeoutDataAttribute: () => Yo
    });
    const oC = "browser",
      aC = "com.grafana.faro.session",
      PC = 144e5,
      AC = 9e5,
      KC = 1e3,
      LC = AC,
      vC = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: LC
      };
    const bC = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof lC.g ? lC.g : "undefined" !== typeof self ? self : void 0;
    const cC = "_faroInternal";

    function hC() {
      return bC[cC]
    }

    function kC(CC) {
      CC.config.isolate ? CC.internalLogger.debug("Skipping registering internal Faro instance on global object") : (CC.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(bC, cC, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: CC
      }))
    }

    function QC() {
      return cC in bC
    }
    let rC = {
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

    function yC(CC, DC, lC, oC, aC, PC, AC) {
      return DC.debug("Initializing Faro"), rC = {
          api: PC,
          config: lC,
          instrumentations: AC,
          internalLogger: DC,
          metas: oC,
          pause: aC.pause,
          transports: aC,
          unpatchedConsole: CC,
          unpause: aC.unpause
        }, kC(rC),
        function(CC) {
          if (CC.config.preventGlobalExposure) CC.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (CC.internalLogger.debug(`Registering public faro reference in the global scope using "${CC.config.globalObjectKey}" key`), CC.config.globalObjectKey in bC) return void CC.internalLogger.warn(`Skipping global registration due to key "${CC.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(bC, CC.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: CC
            })
          }
        }(rC), rC
    }

    function iC(CC, DC) {
      return typeof CC === DC
    }

    function XC(CC, DC) {
      return Object.prototype.toString.call(CC) === `[object ${DC}]`
    }

    function RC(CC, DC) {
      try {
        return CC instanceof DC
      } catch (lC) {
        return !1
      }
    }
    const EC = CC => iC(CC, "undefined"),
      xC = CC => iC(CC, "null"),
      nC = CC => iC(CC, "string"),
      wC = CC => iC(CC, "number") && !isNaN(CC) || iC(CC, "bigint"),
      uC = CC => wC(CC) && Number.isInteger(CC),
      jC = CC => iC(CC, "boolean"),
      SC = CC => iC(CC, "symbol"),
      BC = CC => !xC(CC) && iC(CC, "object"),
      sC = CC => iC(CC, "function"),
      ZC = CC => XC(CC, "Array"),
      UC = CC => XC(CC, "RegExp"),
      TC = CC => sC(null === CC || void 0 === CC ? void 0 : CC.then),
      dC = CC => !BC(CC) && !sC(CC),
      MC = "undefined" !== typeof Event,
      IC = CC => MC && RC(CC, Event),
      eC = "undefined" !== typeof Error,
      qC = CC => eC && RC(CC, Error),
      tC = CC => XC(CC, "ErrorEvent"),
      FC = CC => XC(CC, "DOMError"),
      JC = CC => XC(CC, "DOMException"),
      OC = "undefined" !== typeof Element,
      VC = CC => OC && RC(CC, Element),
      HC = "undefined" !== typeof Map,
      WC = CC => HC && RC(CC, Map),
      mC = CC => BC(CC) && "nativeEvent" in CC && "preventDefault" in CC && "stopPropagation" in CC;

    function fC(CC) {
      return null == CC || (ZC(CC) || nC(CC) ? 0 === CC.length : !!BC(CC) && 0 === Object.keys(CC).length)
    }

    function GC() {
      return rC.transports.transports.flatMap((CC => CC.getIgnoreUrls()))
    }

    function gC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return GC().some((DC => CC && null != CC.match(DC)))
    }

    function zC(CC) {
      return nC(CC) ? CC : CC instanceof URL ? CC.href : !fC(CC) && sC(null === CC || void 0 === CC ? void 0 : CC.toString) ? CC.toString() : void 0
    }
    const YC = "sessionStorage",
      NC = "localStorage";

    function pC(CC) {
      try {
        let DC;
        DC = window[CC];
        const lC = "__faro_storage_test__";
        return DC.setItem(lC, lC), DC.removeItem(lC), !0
      } catch (lC) {
        var DC;
        return null === (DC = rC.internalLogger) || void 0 === DC || DC.info(`Web storage of type ${CC} is not available. Reason: ${lC}`), !1
      }
    }

    function CD(CC, DC) {
      return PD(DC) ? window[DC].getItem(CC) : null
    }

    function DD(CC, DC, lC) {
      if (PD(lC)) try {
        window[lC].setItem(CC, DC)
      } catch (oC) {}
    }

    function lD(CC, DC) {
      PD(DC) && window[DC].removeItem(CC)
    }
    const oD = pC(NC),
      aD = pC(YC);

    function PD(CC) {
      return CC === NC ? oD : CC === YC && aD
    }

    function AD(CC) {
      return AD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, AD(CC)
    }

    function KD(CC) {
      var DC = function(CC, DC) {
        if ("object" != AD(CC) || !CC) return CC;
        var lC = CC[Symbol.toPrimitive];
        if (void 0 !== lC) {
          var oC = lC.call(CC, DC || "default");
          if ("object" != AD(oC)) return oC;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DC ? String : Number)(CC)
      }(CC, "string");
      return "symbol" == AD(DC) ? DC : DC + ""
    }

    function LD(CC, DC, lC) {
      return (DC = KD(DC)) in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function vD(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function bD(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? vD(Object(lC), !0).forEach((function(DC) {
          LD(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : vD(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }

    function cD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC;
      var DC, lC, oC;
      const aC = CC.config.sessionTracking,
        PC = null !== (DC = null !== (lC = null === aC || void 0 === aC || null === (oC = aC.sampler) || void 0 === oC ? void 0 : oC.call(aC, {
          metas: CC.metas.value
        })) && void 0 !== lC ? lC : null === aC || void 0 === aC ? void 0 : aC.samplingRate) && void 0 !== DC ? DC : 1,
        AC = "number" === typeof PC ? function(CC) {
          return Math.min(1, Math.max(0, CC))
        }(PC) : 0;
      if (!(AC > 0)) return !1;
      if (1 === AC) return !0;
      try {
        const CC = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === CC || void 0 === CC ? void 0 : CC.getRandomValues)) {
          const DC = new Uint32Array(1);
          return CC.getRandomValues(DC), DC[0] / Math.pow(2, 32) < AC
        }
      } catch (KC) {}
      return Math.random() < AC
    }

    function hD() {
      return Date.now()
    }

    function kD() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function QD() {
      return (new Date).toISOString()
    }

    function rD(CC) {
      return new Date(CC).toISOString()
    }
    const yD = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function iD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const DC = new Uint32Array(CC),
        lC = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === lC || void 0 === lC ? void 0 : lC.getRandomValues) lC.getRandomValues(DC);
      else
        for (let aC = 0; aC < CC; aC++) DC[aC] = Math.floor(4294967296 * Math.random());
      let oC = "";
      for (let aC = 0; aC < CC; aC++) oC += yD[DC[aC] % 59];
      return oC
    }

    function XD(CC, DC) {
      if (CC === DC) return !0;
      if (iC(CC, "number") && isNaN(CC)) return iC(DC, "number") && isNaN(DC);
      const lC = ZC(CC),
        oC = ZC(DC);
      if (lC !== oC) return !1;
      if (lC && oC) {
        const lC = CC.length;
        if (lC !== DC.length) return !1;
        for (let oC = lC; 0 !== oC--;)
          if (!XD(CC[oC], DC[oC])) return !1;
        return !0
      }
      const aC = BC(CC),
        PC = BC(DC);
      if (aC !== PC) return !1;
      if (CC && DC && aC && PC) {
        const lC = Object.keys(CC),
          oC = Object.keys(DC);
        if (lC.length !== oC.length) return !1;
        for (let CC of lC)
          if (!oC.includes(CC)) return !1;
        for (let aC of lC)
          if (!XD(CC[aC], DC[aC])) return !1;
        return !0
      }
      return !1
    }
    const RD = "click",
      ED = "navigation",
      xD = "view_changed",
      nD = "session_start",
      wD = "session_resume",
      uD = "session_extend",
      jD = "service_name_override",
      SD = "route_change";

    function BD() {
      let {
        sessionId: CC,
        started: DC,
        lastActivity: lC,
        isSampled: oC = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, aC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC;
      var PC;
      const AC = hD(),
        KC = null === (PC = aC.config) || void 0 === PC || null === (PC = PC.sessionTracking) || void 0 === PC ? void 0 : PC.generateSessionId;
      return null == CC && (CC = "function" === typeof KC ? KC() : iD()), {
        sessionId: CC,
        lastActivity: null !== lC && void 0 !== lC ? lC : AC,
        started: null !== DC && void 0 !== DC ? DC : AC,
        isSampled: oC
      }
    }

    function sD(CC) {
      if (null == CC) return !1;
      const DC = hD();
      return DC - CC.started < 144e5 && DC - CC.lastActivity < AC
    }

    function ZD(CC) {
      let {
        fetchUserSession: DC,
        storeUserSession: lC,
        adoptSession: oC,
        updateInterval: aC = 0
      } = CC, KC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC, LC = 0;
      return function() {
        let {
          forceSessionExtend: CC = !1,
          refreshActivity: vC = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var bC, cC;
        if (!DC || !lC) return;
        const hC = hD();
        if (!CC && hC < LC && LC - hC <= aC) return;
        const kC = KC.config.sessionTracking,
          QC = null === kC || void 0 === kC ? void 0 : kC.persistent;
        if (QC && !oD || !QC && !aD) return;
        const rC = DC();
        if (LC = Math.min(hC + aC, (null !== (bC = null === rC || void 0 === rC ? void 0 : rC.started) && void 0 !== bC ? bC : hC) + PC, (null !== (cC = null === rC || void 0 === rC ? void 0 : rC.lastActivity) && void 0 !== cC ? cC : hC) + AC), !1 === CC && sD(rC)) {
          var yC;
          vC && lC(bD(bD({}, rC), {}, {
            lastActivity: hC
          }));
          const CC = null === (yC = KC.metas.value.session) || void 0 === yC ? void 0 : yC.id;
          null != oC && null != rC.sessionMeta && rC.sessionId !== CC && oC(rC.sessionMeta)
        } else {
          var iC, XC, RC;
          let CC = TD(BD({
            isSampled: cD(KC)
          }, KC), rC, KC);
          LC = hC + aC, lC(CC), null === (iC = KC.api) || void 0 === iC || iC.setSession(CC.sessionMeta), null === kC || void 0 === kC || null === (XC = kC.onSessionChange) || void 0 === XC || XC.call(kC, null !== (RC = null === rC || void 0 === rC ? void 0 : rC.sessionMeta) && void 0 !== RC ? RC : null, CC.sessionMeta)
        }
      }
    }

    function UD(CC) {
      let DC, {
          fetchUserSession: lC,
          storeUserSession: oC,
          updateInterval: aC = 0
        } = CC,
        PC = 0;
      return CC => {
        const AC = hD();
        if (CC === DC && AC < PC && PC - AC <= aC) return;
        DC = CC, PC = AC + aC;
        const KC = lC();
        (null === KC || void 0 === KC ? void 0 : KC.sessionId) === CC && sD(KC) && oC(bD(bD({}, KC), {}, {
          lastActivity: AC
        }))
      }
    }

    function TD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rC;
      var oC, aC, PC, AC, KC, LC;
      const vC = bD(bD({}, CC), {}, {
          sessionMeta: {
            id: CC.sessionId,
            attributes: MD(bD(bD(bD({}, null === (oC = lC.config.sessionTracking) || void 0 === oC || null === (oC = oC.session) || void 0 === oC ? void 0 : oC.attributes), null !== (aC = null === (PC = lC.metas.value.session) || void 0 === PC ? void 0 : PC.attributes) && void 0 !== aC ? aC : {}), {}, {
              isSampled: CC.isSampled.toString()
            }))
          }
        }),
        bC = null !== (AC = null === (KC = lC.metas.value.session) || void 0 === KC ? void 0 : KC.overrides) && void 0 !== AC ? AC : null === DC || void 0 === DC || null === (LC = DC.sessionMeta) || void 0 === LC ? void 0 : LC.overrides;
      fC(bC) || (vC.sessionMeta.overrides = bC);
      const cC = null === DC || void 0 === DC ? void 0 : DC.sessionId;
      return null != cC && (vC.sessionMeta.attributes.previousSession = cC), vC
    }

    function dD(CC) {
      let {
        fetchUserSession: DC,
        storeUserSession: lC
      } = CC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC, aC = !1;
      return function(CC) {
        if (aC) return;
        const PC = CC.session,
          AC = DC();
        let KC = null === PC || void 0 === PC ? void 0 : PC.id;
        const LC = null === PC || void 0 === PC ? void 0 : PC.attributes,
          vC = null === PC || void 0 === PC ? void 0 : PC.overrides,
          bC = null === AC || void 0 === AC ? void 0 : AC.sessionMeta,
          cC = null === bC || void 0 === bC ? void 0 : bC.overrides,
          hC = !!vC && !XD(vC, cC),
          kC = !!LC && !XD(LC, null === bC || void 0 === bC ? void 0 : bC.attributes);
        if (PC && KC !== (null === AC || void 0 === AC ? void 0 : AC.sessionId) || kC || hC) {
          var QC, rC;
          const CC = null != AC && KC === AC.sessionId,
            DC = TD(CC ? AC : BD({
              sessionId: KC,
              isSampled: cD(oC)
            }, oC), AC, oC),
            PC = null === AC || void 0 === AC || null === (QC = AC.sessionMeta) || void 0 === QC || null === (QC = QC.attributes) || void 0 === QC ? void 0 : QC.previousSession;
          CC && null != PC && PC !== DC.sessionId && (DC.sessionMeta.attributes.previousSession = PC), (null === (rC = DC.sessionMeta.attributes) || void 0 === rC ? void 0 : rC.previousSession) === DC.sessionId && delete DC.sessionMeta.attributes.previousSession, lC(DC),
            function(CC, DC) {
              let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var aC, PC, AC;
              if (!DC) return;
              const KC = lC.serviceName,
                LC = null !== (aC = null !== (PC = oC.serviceName) && void 0 !== PC ? PC : null === (AC = CC.metas.value.app) || void 0 === AC ? void 0 : AC.name) && void 0 !== aC ? aC : "";
              KC && KC !== LC && CC.api.pushEvent(jD, {
                serviceName: KC,
                previousServiceName: LC
              })
            }(oC, hC, vC, cC), aC = !0;
          try {
            oC.api.setSession(DC.sessionMeta)
          } finally {
            aC = !1
          }
        }
      }
    }

    function MD(CC) {
      const DC = {};
      for (const lC of Object.keys(CC)) {
        const oC = CC[lC];
        void 0 !== oC && (DC[lC] = oC)
      }
      return DC
    }

    function ID() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== CC && void 0 !== CC ? CC : {}, function() {
        const CC = new WeakSet;
        return function(DC, lC) {
          if (BC(lC) && null !== lC) {
            if (CC.has(lC)) return null;
            CC.add(lC)
          }
          return lC
        }
      }())
    }

    function eD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DC = {};
      for (const [lC, oC] of Object.entries(CC)) DC[lC] = BC(oC) && null !== oC ? ID(oC) : String(oC);
      return DC
    }
    var qD = class CC {
      constructor() {
        var DC = this;
        let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC;
        this.context = lC, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = CC => {
          this.adopting = !0;
          try {
            var DC;
            null === (DC = this.context.api) || void 0 === DC || DC.setSession(CC)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: CC = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return DC.updateUserSession({
            refreshActivity: CC
          })
        }, this.recordActivity = UD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: KC
        }), this.updateUserSession = ZD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: KC
        }, lC), this.init()
      }
      static removeUserSession() {
        lD(aC, CC.storageTypeLocal)
      }
      static storeUserSession(DC) {
        DD(aC, ID(DC), CC.storageTypeLocal)
      }
      static fetchUserSession() {
        const DC = CD(aC, CC.storageTypeLocal);
        return DC ? JSON.parse(DC) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var CC;
            this.updateSession({
              refreshActivity: !1
            });
            const DC = null === (CC = this.context.api) || void 0 === CC || null === (CC = CC.getSession()) || void 0 === CC ? void 0 : CC.id;
            DC && this.recordActivity(DC)
          }
        })), this.context.metas.addListener(dD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession
        }, this.context))
      }
    };
    qD.storageTypeLocal = NC;
    var tD = class CC {
      constructor() {
        var DC = this;
        let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC;
        this.context = lC, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: CC = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return DC.updateUserSession({
            refreshActivity: CC
          })
        }, this.recordActivity = UD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: KC
        }), this.updateUserSession = ZD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession,
          updateInterval: KC
        }, lC), this.init()
      }
      static removeUserSession() {
        lD(aC, CC.storageTypeSession)
      }
      static storeUserSession(DC) {
        DD(aC, ID(DC), CC.storageTypeSession)
      }
      static fetchUserSession() {
        const DC = CD(aC, CC.storageTypeSession);
        return DC ? JSON.parse(DC) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var CC;
            this.updateSession({
              refreshActivity: !1
            });
            const DC = null === (CC = this.context.api) || void 0 === CC || null === (CC = CC.getSession()) || void 0 === CC ? void 0 : CC.id;
            DC && this.recordActivity(DC)
          }
        })), this.context.metas.addListener(dD({
          fetchUserSession: CC.fetchUserSession,
          storeUserSession: CC.storeUserSession
        }, this.context))
      }
    };
    tD.storageTypeSession = YC;
    const FD = new WeakMap;

    function JD(CC) {
      let DC = FD.get(CC);
      if (!DC) {
        let lC = [],
          oC = [];
        DC = {
          addSessionUpdateListener: CC => {
            lC.push(CC)
          },
          removeSessionUpdateListener: CC => {
            lC = lC.filter((DC => DC !== CC))
          },
          notifySessionUpdate: CC => {
            lC.forEach((DC => DC(CC)))
          },
          shouldCapture: () => oC.every((CC => CC())),
          addCaptureFilter: CC => {
            oC.push(CC)
          },
          removeCaptureFilter: CC => {
            oC = oC.filter((DC => DC !== CC))
          }
        }, FD.set(CC, DC)
      }
      return DC
    }
    var OD = class {
      constructor(CC, DC, lC) {
        this.metas = CC, this.transports = DC, this.onActivate = lC, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = CC => {
          var DC, lC, oC;
          const aC = this.pending;
          var PC, AC;
          if ("overrides" === CC.type) return void(this.pending = {
            reset: null !== (PC = null === aC || void 0 === aC ? void 0 : aC.reset) && void 0 !== PC && PC,
            inheritOverrides: null === (AC = null === aC || void 0 === aC ? void 0 : aC.inheritOverrides) || void 0 === AC || AC,
            session: bD(bD({}, null === aC || void 0 === aC ? void 0 : aC.session), {}, {
              overrides: bD(bD({}, null === aC || void 0 === aC ? void 0 : aC.session.overrides), CC.overrides)
            })
          });
          const KC = CC.session,
            LC = fC(KC) || null != KC && "id" in KC && !KC.id,
            vC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.overrides) && void 0 !== DC ? DC : null === aC || void 0 === aC ? void 0 : aC.session.overrides;
          this.pending = {
            reset: LC || !(null === KC || void 0 === KC ? void 0 : KC.id) && null !== (lC = null === aC || void 0 === aC ? void 0 : aC.reset) && void 0 !== lC && lC,
            inheritOverrides: !(!CC.overrides && void 0 !== (null === KC || void 0 === KC ? void 0 : KC.overrides)) && (null === (oC = null === aC || void 0 === aC ? void 0 : aC.inheritOverrides) || void 0 === oC || oC),
            session: {
              id: null === KC || void 0 === KC ? void 0 : KC.id,
              attributes: (null === KC || void 0 === KC ? void 0 : KC.attributes) && bD({}, KC.attributes),
              overrides: CC.overrides ? bD(bD({}, null === aC || void 0 === aC ? void 0 : aC.session.overrides), CC.overrides) : vC && bD({}, vC)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var CC, DC;
        this.waiting = !0, JD(this.metas).addSessionUpdateListener(this.recordUpdate), JD(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (CC = (DC = this.metas).addCaptureListener) || void 0 === CC || CC.call(DC, this.activate), this.activate()
      }
      destroy() {
        var CC, DC;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), JD(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (CC = (DC = this.metas).removeCaptureListener) || void 0 === CC || CC.call(DC, this.activate), JD(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function VD(CC) {
      return (null === CC || void 0 === CC ? void 0 : CC.persistent) ? qD : tD
    }

    function HD() {}
    let WD = function(CC) {
      return CC[CC.OFF = 0] = "OFF", CC[CC.ERROR = 1] = "ERROR", CC[CC.WARN = 2] = "WARN", CC[CC.INFO = 3] = "INFO", CC[CC.VERBOSE = 4] = "VERBOSE", CC
    }({});
    const mD = {
        debug: HD,
        error: HD,
        info: HD,
        prefix: "Faro",
        warn: HD
      },
      fD = 1;

    function GD(CC) {
      return GD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
        return typeof CC
      } : function(CC) {
        return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
      }, GD(CC)
    }

    function gD(CC) {
      var DC = function(CC, DC) {
        if ("object" != GD(CC) || !CC) return CC;
        var lC = CC[Symbol.toPrimitive];
        if (void 0 !== lC) {
          var oC = lC.call(CC, DC || "default");
          if ("object" != GD(oC)) return oC;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === DC ? String : Number)(CC)
      }(CC, "string");
      return "symbol" == GD(DC) ? DC : DC + ""
    }

    function zD(CC, DC, lC) {
      return (DC = gD(DC)) in CC ? Object.defineProperty(CC, DC, {
        value: lC,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : CC[DC] = lC, CC
    }

    function YD(CC, DC) {
      var lC = Object.keys(CC);
      if (Object.getOwnPropertySymbols) {
        var oC = Object.getOwnPropertySymbols(CC);
        DC && (oC = oC.filter((function(DC) {
          return Object.getOwnPropertyDescriptor(CC, DC).enumerable
        }))), lC.push.apply(lC, oC)
      }
      return lC
    }

    function ND(CC) {
      for (var DC = 1; DC < arguments.length; DC++) {
        var lC = null != arguments[DC] ? arguments[DC] : {};
        DC % 2 ? YD(Object(lC), !0).forEach((function(DC) {
          zD(CC, DC, lC[DC])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : YD(Object(lC)).forEach((function(DC) {
          Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
        }))
      }
      return CC
    }
    const pD = ND({}, console);
    var Cl = class {
        constructor() {
          this.unpatchedConsole = pD, this.internalLogger = mD, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.internalLogger.debug(`${this.name}\n`, ...DC)
        }
        logInfo() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.internalLogger.info(`${this.name}\n`, ...DC)
        }
        logWarn() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.internalLogger.warn(`${this.name}\n`, ...DC)
        }
        logError() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.internalLogger.error(`${this.name}\n`, ...DC)
        }
      },
      Dl = class extends Cl {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const ll = "2.12.1";
    var ol = class extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = ll, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(CC) {
        var DC;
        const lC = CC.session;
        if (lC && lC.id !== (null === (DC = this.notifiedSession) || void 0 === DC ? void 0 : DC.id)) {
          var oC;
          if (this.isAdoptingSession()) return void(this.notifiedSession = lC);
          if (this.notifiedSession && this.notifiedSession.id === (null === (oC = lC.attributes) || void 0 === oC ? void 0 : oC.previousSession)) return this.api.pushEvent(uD, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = lC);
          this.notifiedSession = lC, this.api.pushEvent(nD, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(CC, DC, lC) {
        const oC = null === lC || void 0 === lC ? void 0 : lC.session;
        let aC, PC, AC = CC.fetchUserSession();
        if (DC.persistent && DC.maxSessionPersistenceTime && AC) {
          const CC = hD();
          AC.lastActivity < CC - DC.maxSessionPersistenceTime && (qD.removeUserSession(), AC = null)
        }
        const KC = sD(AC);
        if ((null === lC || void 0 === lC ? void 0 : lC.reset) || !KC || (null === oC || void 0 === oC ? void 0 : oC.id) && oC.id !== (null === AC || void 0 === AC ? void 0 : AC.sessionId)) {
          var LC, vC, bC, cC, hC, kC;
          PC = BD({
            sessionId: (null === lC || void 0 === lC ? void 0 : lC.reset) ? void 0 : null !== (LC = null === oC || void 0 === oC ? void 0 : oC.id) && void 0 !== LC ? LC : null === (vC = DC.session) || void 0 === vC ? void 0 : vC.id,
            isSampled: cD(this)
          }, this);
          const CC = PC.sessionId,
            QC = lC && KC ? null === AC || void 0 === AC || null === (bC = AC.sessionMeta) || void 0 === bC ? void 0 : bC.overrides : void 0,
            rC = QC ? bD(bD({}, null === (cC = DC.session) || void 0 === cC ? void 0 : cC.overrides), QC) : null === (hC = DC.session) || void 0 === hC ? void 0 : hC.overrides;
          PC.sessionMeta = bD({
            id: CC,
            attributes: bD({
              isSampled: PC.isSampled.toString()
            }, null === (kC = DC.session) || void 0 === kC ? void 0 : kC.attributes)
          }, rC ? {
            overrides: rC
          } : {}), aC = nD
        } else {
          var QC, rC;
          const CC = null === AC || void 0 === AC ? void 0 : AC.sessionId;
          PC = BD({
            sessionId: CC,
            isSampled: AC.isSampled || !1,
            started: null === AC || void 0 === AC ? void 0 : AC.started
          }, this);
          const lC = null === AC || void 0 === AC ? void 0 : AC.sessionMeta,
            oC = bD(bD({}, null === (QC = DC.session) || void 0 === QC ? void 0 : QC.overrides), null === lC || void 0 === lC ? void 0 : lC.overrides);
          PC.sessionMeta = bD(bD({}, DC.session), {}, {
            id: CC,
            attributes: bD(bD(bD({}, null === (rC = DC.session) || void 0 === rC ? void 0 : rC.attributes), null === lC || void 0 === lC ? void 0 : lC.attributes), {}, {
              isSampled: PC.isSampled.toString()
            }),
            overrides: oC
          }), aC = wD
        }
        var yC;
        if (oC && (PC.sessionMeta = bD(bD({}, PC.sessionMeta), {}, {
            attributes: bD(bD(bD({}, null === (yC = PC.sessionMeta) || void 0 === yC ? void 0 : yC.attributes), oC.attributes), {}, {
              isSampled: PC.isSampled.toString()
            })
          }), oC.overrides)) {
          const CC = (null === lC || void 0 === lC ? void 0 : lC.inheritOverrides) ? bD(bD({}, PC.sessionMeta.overrides), oC.overrides) : oC.overrides;
          Object.keys(CC).length > 0 ? PC.sessionMeta.overrides = CC : delete PC.sessionMeta.overrides
        }
        return {
          initialSession: PC,
          lifecycleType: aC
        }
      }
      registerBeforeSendHook(CC) {
        var DC;
        this.beforeSendHook = DC => {
          var lC, oC;
          const aC = null === (lC = DC.meta.session) || void 0 === lC ? void 0 : lC.id;
          aC && !this.transports.isPaused() && CC(aC);
          const PC = null === (oC = DC.meta.session) || void 0 === oC ? void 0 : oC.attributes;
          if (PC && "true" === (null === PC || void 0 === PC ? void 0 : PC.isSampled)) {
            var AC;
            let CC = JSON.parse(JSON.stringify(DC));
            const lC = null === (AC = CC.meta.session) || void 0 === AC ? void 0 : AC.attributes;
            var KC;
            if (null === lC || void 0 === lC || delete lC.isSampled, 0 === Object.keys(null !== lC && void 0 !== lC ? lC : {}).length) null === (KC = CC.meta.session) || void 0 === KC || delete KC.attributes;
            return CC
          }
          return null
        }, null === (DC = this.transports) || void 0 === DC || DC.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var CC;
        this.logDebug("init session instrumentation");
        const DC = document.prerendering;
        var lC;
        if ((null === (CC = this.config.sessionTracking) || void 0 === CC ? void 0 : CC.enabled) && (DC || this.prerenderSession)) return null !== (lC = this.prerenderSession) && void 0 !== lC || (this.prerenderSession = new OD(this.metas, this.transports, (CC => {
          this.prerenderSession = void 0, this.initializeSession(CC)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(CC) {
        const DC = this.config.sessionTracking;
        if (null === DC || void 0 === DC ? void 0 : DC.enabled) {
          var lC, oC;
          const aC = VD(DC),
            PC = new aC(this);
          this.isAdoptingSession = PC.isAdopting, this.registerBeforeSendHook(PC.recordActivity);
          const {
            initialSession: AC,
            lifecycleType: KC
          } = this.createInitialSession(aC, DC, CC);
          aC.storeUserSession(AC);
          const LC = AC.sessionMeta;
          this.notifiedSession = LC, this.api.setSession(LC), this.captureListener = () => {
            this.transports.isPaused() || PC.updateSession({
              refreshActivity: !1
            })
          }, null === (lC = (oC = this.metas).addCaptureListener) || void 0 === lC || lC.call(oC, this.captureListener), KC === nD && this.api.pushEvent(nD, {}, void 0, {
            skipDedupe: !0
          }), KC === wD && this.api.pushEvent(wD, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var CC, DC, lC;
        (null === (CC = this.prerenderSession) || void 0 === CC || CC.destroy(), this.captureListener) && (null === (DC = (lC = this.metas).removeCaptureListener) || void 0 === DC || DC.call(lC, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function al(CC, DC, lC, oC) {
      const aC = {
        filename: CC || document.location.href,
        function: DC || "?"
      };
      return void 0 !== lC && (aC.lineno = lC), void 0 !== oC && (aC.colno = oC), aC
    }
    const Pl = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Al = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Kl = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Ll = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      vl = "safari-extension",
      bl = "safari-web-extension",
      cl = /Minified React error #\d+;/i;

    function hl(CC, DC) {
      const lC = null === CC || void 0 === CC ? void 0 : CC.includes(vl),
        oC = !lC && (null === CC || void 0 === CC ? void 0 : CC.includes("safari-web-extension"));
      return lC || oC ? [(null === CC || void 0 === CC ? void 0 : CC.includes("@")) ? CC.split("@")[0] : CC, lC ? `${vl}:${DC}` : `${bl}:${DC}`] : [CC, DC]
    }
    const kl = 1024;

    function Ql(CC) {
      let DC = [];
      CC.stacktrace ? DC = CC.stacktrace.split("\n").filter(((CC, DC) => DC % 2 === 0)) : CC.stack && (DC = CC.stack.split("\n"));
      const lC = DC.reduce(((DC, lC, oC) => {
        if (lC.length > kl) return DC;
        let aC, PC, AC, KC, LC;
        if (aC = Pl.exec(lC)) {
          if (PC = aC[1], AC = aC[2], KC = aC[3], LC = aC[4], null === AC || void 0 === AC ? void 0 : AC.startsWith("eval")) {
            const CC = Al.exec(AC);
            CC && (AC = CC[1], KC = CC[2], LC = CC[3])
          }
          AC = (null === AC || void 0 === AC ? void 0 : AC.startsWith("address at ")) ? AC.substring(11) : AC, [PC, AC] = hl(PC, AC)
        } else if (aC = Kl.exec(lC)) {
          if (PC = aC[1], AC = aC[3], KC = aC[4], LC = aC[5], AC && AC.includes(" > eval")) {
            const CC = Ll.exec(AC);
            CC && (PC = PC || "eval", AC = CC[1], KC = CC[2])
          } else 0 === oC && !LC && wC(CC.columnNumber) && (LC = String(CC.columnNumber + 1));
          [PC, AC] = hl(PC, AC)
        }
        return (AC || PC) && DC.push(al(AC, PC, KC ? Number(KC) : void 0, LC ? Number(LC) : void 0)), DC
      }), []);
      return cl.test(CC.message) ? lC.slice(1) : lC
    }

    function rl(CC) {
      return {
        frames: Ql(CC)
      }
    }
    const yl = "http-request-start",
      il = "http-request-end";
    var Xl = class CC {
      constructor() {
        this.subscribers = []
      }
      subscribe(CC) {
        return this.subscribers.push(CC), {
          unsubscribe: () => this.unsubscribe(CC)
        }
      }
      unsubscribe(CC) {
        this.subscribers = this.subscribers.filter((DC => DC !== CC))
      }
      notify(CC) {
        this.subscribers.forEach((DC => DC(CC)))
      }
      first() {
        const DC = new CC,
          lC = CC => {
            DC.notify(CC), oC.unsubscribe()
          },
          oC = this.subscribe(lC),
          aC = DC.unsubscribe.bind(DC);
        return this.withUnsubscribeOverride(DC, aC, lC)
      }
      takeWhile(DC) {
        const lC = new CC,
          oC = CC => {
            DC(CC) ? lC.notify(CC) : lC.unsubscribe(oC)
          };
        this.subscribe(oC);
        const aC = lC.unsubscribe.bind(lC);
        return this.withUnsubscribeOverride(lC, aC, oC)
      }
      filter(DC) {
        const lC = new CC,
          oC = CC => {
            DC(CC) && lC.notify(CC)
          };
        this.subscribe(oC);
        const aC = lC.unsubscribe.bind(lC);
        return this.withUnsubscribeOverride(lC, aC, oC)
      }
      merge() {
        const DC = new CC,
          lC = [];
        for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
        aC.forEach((CC => {
          const oC = CC.subscribe((CC => {
            DC.notify(CC)
          }));
          lC.push(oC)
        }));
        const AC = DC.unsubscribeAll.bind(DC);
        return DC.unsubscribe = () => {
          lC.forEach((CC => CC.unsubscribe())), AC()
        }, DC
      }
      withUnsubscribeOverride(CC, DC, lC) {
        return CC.unsubscribe = CC => {
          DC(CC), this.unsubscribe(lC)
        }, CC
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Rl = function(CC) {
      return CC.TRACE = "trace", CC.DEBUG = "debug", CC.INFO = "info", CC.LOG = "log", CC.WARN = "warn", CC.ERROR = "error", CC
    }({});
    const El = "log",
      xl = ["trace", "debug", "info", "log", "warn", "error"];
    let nl, wl = !1;
    const ul = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      jl = "Error",
      Sl = CC => CC.map((CC => BC(CC) ? ID(CC) : String(CC))).join(" ");

    function Bl(CC) {
      let DC, lC, oC, aC, PC = [];
      if (tC(CC) && CC.error) DC = CC.error.message, lC = CC.error.name, PC = Ql(CC.error);
      else if ((oC = FC(CC)) || JC(CC)) {
        const {
          name: aC,
          message: PC
        } = CC;
        lC = null !== aC && void 0 !== aC ? aC : oC ? "DOMError" : "DOMException", DC = PC ? `${lC}: ${PC}` : lC
      } else qC(CC) ? (lC = CC.name, DC = CC.message, PC = Ql(CC)) : (BC(CC) || (aC = IC(CC))) && (lC = aC ? CC.constructor.name : void 0, DC = `Non-Error exception captured with keys: ${Object.keys(CC)}`);
      return [DC, lC, PC]
    }

    function sl(CC) {
      const [DC, lC, oC, aC, PC] = CC;
      let AC, KC, LC = [];
      const vC = nC(DC),
        bC = al(lC, "?", oC, aC);
      return PC || !vC ? ([AC, KC, LC] = Bl(null !== PC && void 0 !== PC ? PC : DC), 0 === LC.length && (LC = [bC])) : vC && ([AC, KC] = function(CC) {
        var DC, lC;
        const oC = CC.match(ul),
          aC = null !== (DC = null === oC || void 0 === oC ? void 0 : oC[1]) && void 0 !== DC ? DC : jl;
        return [null !== (lC = null === oC || void 0 === oC ? void 0 : oC[2]) && void 0 !== lC ? lC : CC, aC]
      }(DC), LC = [bC]), {
        value: AC,
        type: KC,
        stackFrames: LC
      }
    }

    function Zl(CC, DC) {
      return qC(CC[0]) ? sl(CC) : {
        value: DC(CC)
      }
    }
    const Ul = CC => CC.map((CC => {
      try {
        return String(CC)
      } catch (DC) {
        return ""
      }
    })).join(" ");
    var Tl = class CC extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = ll, this.errorSerializer = Ul
      }
      initialize() {
        var DC, lC;
        const oC = this.config.consoleInstrumentation,
          aC = (null === oC || void 0 === oC ? void 0 : oC.serializeErrors) || !!(null === oC || void 0 === oC ? void 0 : oC.errorSerializer);
        this.errorSerializer = aC ? null !== (DC = null === oC || void 0 === oC ? void 0 : oC.errorSerializer) && void 0 !== DC ? DC : Sl : Ul;
        const PC = null !== (lC = null === oC || void 0 === oC ? void 0 : oC.disabledLevels) && void 0 !== lC ? lC : CC.defaultDisabledLevels,
          AC = function(CC) {
            if (nl || (nl = new Xl), !wl) {
              const DC = null !== CC && void 0 !== CC ? CC : pD;
              xl.forEach((CC => {
                console[CC] = function() {
                  for (var lC, oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
                  nl.notify({
                    type: "console",
                    level: CC,
                    args: aC
                  }), null === (lC = DC[CC]) || void 0 === lC || lC.apply(console, aC)
                }
              })), wl = !0
            }
            return nl
          }(this.unpatchedConsole);
        this.subscription = AC.subscribe((DC => {
          let {
            level: lC,
            args: aC
          } = DC;
          if (!PC.includes(lC)) try {
            if (lC !== Rl.ERROR || (null === oC || void 0 === oC ? void 0 : oC.consoleErrorAsLog))
              if (lC === Rl.ERROR && (null === oC || void 0 === oC ? void 0 : oC.consoleErrorAsLog)) {
                const {
                  value: DC,
                  type: oC,
                  stackFrames: PC
                } = Zl(aC, this.errorSerializer);
                this.api.pushLog(DC ? [CC.consoleErrorPrefix + DC] : aC, {
                  level: lC,
                  context: {
                    value: null !== DC && void 0 !== DC ? DC : "",
                    type: null !== oC && void 0 !== oC ? oC : "",
                    stackFrames: (null === PC || void 0 === PC ? void 0 : PC.length) ? Sl(PC) : ""
                  }
                })
              } else this.api.pushLog(aC, {
                level: lC
              });
            else {
              const {
                value: DC,
                type: lC,
                stackFrames: oC
              } = Zl(aC, this.errorSerializer);
              if (DC && !lC && !oC) return void this.api.pushError(new Error(CC.consoleErrorPrefix + DC));
              this.api.pushError(new Error(CC.consoleErrorPrefix + DC), {
                type: lC,
                stackFrames: oC
              })
            }
          } catch (AC) {
            this.logError(AC)
          }
        }))
      }
      destroy() {
        var CC;
        null === (CC = this.subscription) || void 0 === CC || CC.unsubscribe(), this.subscription = void 0
      }
    };
    Tl.defaultDisabledLevels = [Rl.DEBUG, Rl.TRACE, Rl.LOG], Tl.consoleErrorPrefix = "console.error: ";
    const dl = [];
    var Ml = class extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = ll
      }
      initialize() {
        this.logDebug("Initializing"),
          function(CC) {
            const DC = window.onerror;
            window.onerror = function() {
              for (var lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
              try {
                const {
                  value: DC,
                  type: lC,
                  stackFrames: aC
                } = sl(oC), PC = oC[4];
                if (DC) {
                  const oC = {
                    type: lC,
                    stackFrames: aC
                  };
                  null != PC && (oC.originalError = PC), CC.pushError(new Error(DC), oC)
                }
              } finally {
                null === DC || void 0 === DC || DC.apply(window, oC)
              }
            }
          }(this.api),
          function(CC) {
            const DC = DC => {
              var lC;
              let oC, aC, PC = DC;
              if (PC.reason) PC = DC.reason;
              else if (null === (lC = DC.detail) || void 0 === lC ? void 0 : lC.reason) {
                var AC;
                PC = null === (AC = DC.detail) || void 0 === AC ? void 0 : AC.reason
              }
              let KC = [];
              dC(PC) ? (oC = `Non-Error promise rejection captured with value: ${String(PC)}`, aC = "UnhandledRejection") : [oC, aC, KC] = Bl(PC), oC && CC.pushError(new Error(oC), {
                type: aC,
                stackFrames: KC
              })
            };
            window.addEventListener("unhandledrejection", DC), dl.push(DC)
          }(this.api)
      }
    };
    const Il = "unknown";
    var el = class extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = ll, this.waitingForActivation = !1, this.sendViewChangedEvent = CC => {
          var DC;
          if (this.waitingForActivation || document.prerendering) return;
          const lC = CC.view;
          if (lC && lC.name !== (null === (DC = this.notifiedView) || void 0 === DC ? void 0 : DC.name)) {
            var oC, aC, PC;
            const CC = null !== (oC = null === (aC = this.notifiedView) || void 0 === aC ? void 0 : aC.name) && void 0 !== oC ? oC : Il;
            this.notifiedView = lC, this.api.pushEvent(xD, {
              fromView: CC,
              toView: null !== (PC = lC.name) && void 0 !== PC ? PC : Il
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
    class ql {
      t;
      o = 0;
      i = [];
      l(CC) {
        if (CC.hadRecentInput) return;
        const DC = this.i[0],
          lC = this.i.at(-1);
        this.o && DC && lC && CC.startTime - lC.startTime < 1e3 && CC.startTime - DC.startTime < 5e3 ? (this.o += CC.value, this.i.push(CC)) : (this.o = CC.value, this.i = [CC]), this.t?.(CC)
      }
    }
    const tl = () => {
        const CC = performance.getEntriesByType("navigation")[0];
        if (CC && CC.responseStart > 0 && CC.responseStart < performance.now()) return CC
      },
      Fl = CC => {
        if ("loading" === document.readyState) return "loading";
        const DC = tl();
        if (DC) {
          if (CC < DC.domInteractive) return "loading";
          if (0 === DC.domContentLoadedEventStart || CC < DC.domContentLoadedEventStart) return "dom-interactive";
          if (0 === DC.domComplete || CC < DC.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Jl = CC => {
        const DC = CC.nodeName;
        return 1 === CC.nodeType ? DC.toLowerCase() : DC.toUpperCase().replace(/^#/, "")
      },
      Ol = CC => {
        let DC = "";
        try {
          for (; 9 !== CC?.nodeType;) {
            const lC = CC,
              oC = lC.id ? "#" + lC.id : [Jl(lC), ...Array.from(lC.classList ?? []).sort()].join(".");
            if (DC.length + oC.length > 99) return DC || oC;
            if (DC = DC ? oC + ">" + DC : oC, lC.id) break;
            CC = lC.parentNode
          }
        } catch {}
        return DC
      },
      Vl = new WeakMap;

    function Hl(CC, DC) {
      let lC = Vl.get(DC);
      return lC || (lC = new WeakMap, Vl.set(DC, lC)), lC.get(CC) || lC.set(CC, new DC), lC.get(CC)
    }
    let Wl = -1;
    const ml = () => Wl,
      fl = CC => {
        addEventListener("pageshow", (DC => {
          DC.persisted && (Wl = DC.timeStamp, CC(DC))
        }), !0)
      },
      Gl = (CC, DC, lC, oC) => {
        let aC, PC;
        return AC => {
          DC.value >= 0 && (AC || oC) && (PC = DC.value - (aC ?? 0), (PC || void 0 === aC) && (aC = DC.value, DC.delta = PC, DC.rating = ((CC, DC) => CC > DC[1] ? "poor" : CC > DC[0] ? "needs-improvement" : "good")(DC.value, lC), CC(DC)))
        }
      },
      gl = CC => {
        requestAnimationFrame((() => requestAnimationFrame((() => CC()))))
      },
      zl = () => tl()?.activationStart ?? 0;
    let Yl = -1;
    const Nl = new Set,
      pl = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Co = CC => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === CC.type)
            for (const CC of Nl) CC();
          isFinite(Yl) || (Yl = "visibilitychange" === CC.type ? CC.timeStamp : 0, removeEventListener("prerenderingchange", Co, !0))
        }
      },
      Do = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Yl = 1 / 0), Yl < 0) {
          const CC = zl(),
            DC = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((DC => "hidden" === DC.name && DC.startTime >= CC))?.startTime;
          Yl = DC ?? pl(), addEventListener("visibilitychange", Co, !0), addEventListener("prerenderingchange", Co, !0), fl((() => {
            setTimeout((() => {
              Yl = pl()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Yl
          },
          onHidden(CC) {
            Nl.add(CC)
          }
        }
      },
      oo = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 ? arguments[4] : void 0,
          PC = arguments.length > 5 ? arguments[5] : void 0,
          AC = arguments.length > 6 ? arguments[6] : void 0;
        const KC = tl(),
          LC = KC?.navigationId || 0;
        let vC = "navigate";
        return lC ? vC = lC : ml() >= 0 ? vC = "back-forward-cache" : KC && (document.prerendering || zl() > 0 ? vC = "prerender" : document.wasDiscarded ? vC = "restore" : KC.type && (vC = KC.type.replace(/_/g, "-"))), {
          name: CC,
          value: DC,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: vC,
          navigationId: oC || LC,
          navigationInteractionId: aC,
          navigationURL: PC || KC?.name,
          navigationStartTime: AC || 0
        }
      },
      ao = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const oC = CC.filter((CC => PerformanceObserver.supportedEntryTypes.includes(CC)));
          if (oC.length > 0) {
            const CC = new PerformanceObserver((CC => {
              queueMicrotask((() => {
                const lC = CC.getEntries();
                oC.length > 1 && lC.sort(((CC, DC) => CC.startTime + CC.duration - (DC.startTime + DC.duration))), DC(lC)
              }))
            }));
            for (const DC of oC) CC.observe({
              type: DC,
              buffered: !0,
              ...lC
            });
            return CC
          }
        } catch {}
      },
      Po = CC => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && CC && CC.reportSoftNavs,
      Ao = (CC, DC) => {
        if (CC.set(DC.navigationId, DC), CC.size > 2) {
          const DC = CC.keys().next().value;
          void 0 !== DC && CC.delete(DC)
        }
      },
      Ko = CC => {
        let DC = !1;
        return () => {
          DC || (CC(), DC = !0)
        }
      };
    class Lo {
      u
    }
    const vo = CC => {
        document.prerendering ? addEventListener("prerenderingchange", CC, !0) : CC()
      },
      bo = [1800, 3e3],
      co = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = Po(DC);
        vo((() => {
          const oC = Hl(DC, Lo),
            aC = Do();
          let PC, AC = oo("FCP");
          const KC = ao(["paint"], (CC => {
            for (const DC of CC) "first-contentful-paint" === DC.name && (KC.disconnect(), DC.startTime < aC.firstHiddenTime && (AC.value = Math.max(DC.startTime - zl(), 0), AC.entries.push(DC), AC.navigationId = DC.navigationId || AC.navigationId, PC(!0)))
          }));
          KC && (PC = Gl(CC, AC, bo, DC.reportAllChanges), fl((lC => {
            AC = oo("FCP", -1, "back-forward-cache", AC.navigationId, AC.navigationInteractionId, AC.navigationURL, ml()), PC = Gl(CC, AC, bo, DC.reportAllChanges), gl((() => {
              AC.value = performance.now() - lC.timeStamp, PC(!0)
            }))
          }))), lC && ao(["soft-navigation"], (lC => {
            lC.forEach((lC => {
              oC.u && lC.navigationId && Ao(oC.u, lC);
              const aC = Math.max((lC.presentationTime || lC.paintTime || 0) - lC.startTime, 0);
              AC = oo("FCP", aC, "soft-navigation", lC.navigationId, lC.interactionId, lC.name, lC.startTime), PC = Gl(CC, AC, bo, DC.reportAllChanges), PC(!0)
            }))
          }), DC)
        }))
      },
      ho = [.1, .25],
      ko = CC => CC.find((CC => 1 === CC.node?.nodeType)) || CC[0];
    let Qo = 0,
      ro = 1 / 0,
      yo = 0;
    const io = CC => {
      for (const DC of CC) DC.interactionId && (ro = Math.min(ro, DC.interactionId), yo = Math.max(yo, DC.interactionId), Qo = yo ? (yo - ro) / 7 + 1 : 0)
    };
    let Xo;
    const Ro = () => Xo ? Qo : performance.interactionCount ?? 0;
    class Eo {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Ro() - this.h
      }
      D() {
        this.h = Ro(), this.v.length = 0, this.p.clear()
      }
      S(CC) {
        const DC = this.T(),
          lC = Math.min(this.v.length - 1, Math.floor(DC / 50));
        return !DC || -1 !== lC || "soft-navigation" !== CC && "back-forward-cache" !== CC ? this.v[lC] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(CC) {
        if (this.m?.(CC), !CC.interactionId) return;
        const DC = this.v.at(-1);
        let lC = this.p.get(CC.interactionId);
        if (lC || this.v.length < 10 || CC.duration > DC.k) {
          if (lC ? CC.duration > lC.k ? (lC.entries = [CC], lC.k = CC.duration) : CC.duration === lC.k && CC.startTime === lC.entries[0].startTime && lC.entries.push(CC) : (lC = {
              id: CC.interactionId,
              entries: [CC],
              k: CC.duration
            }, this.p.set(lC.id, lC), this.v.push(lC)), this.v.sort(((CC, DC) => DC.k - CC.k)), this.v.length > 10) {
            const CC = this.v.splice(10);
            for (const DC of CC) this.p.delete(DC.id)
          }
          this.M?.(lC)
        }
      }
    }
    const xo = CC => {
        const DC = "requestIdleCallback" in globalThis ? 1e3 : 0,
          lC = globalThis.requestIdleCallback || setTimeout,
          oC = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) CC();
        else {
          const aC = Ko(CC);
          let PC = -1;
          const AC = () => {
            oC(PC), aC()
          };
          addEventListener("visibilitychange", AC, {
            once: !0,
            capture: !0
          }), PC = lC((() => {
            removeEventListener("visibilitychange", AC, {
              capture: !0
            }), aC()
          }), {
            timeout: DC
          })
        }
      },
      no = [200, 500],
      wo = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = Hl(DC = Object.assign({}, DC), Eo);
        let oC = [],
          aC = [],
          PC = 0;
        const AC = new WeakMap,
          KC = new WeakMap;
        let LC = !1;
        const vC = () => {
            LC || (LC = !0, xo(bC))
          },
          bC = () => {
            const CC = new Set(lC.v.map((CC => AC.get(CC.entries[0])))),
              DC = aC.length - 10;
            aC = aC.filter(((lC, oC) => oC >= DC || CC.has(lC)));
            const KC = new Set;
            for (const lC of aC) {
              const CC = cC(lC.startTime, lC.processingEnd);
              for (const DC of CC) KC.add(DC)
            }
            const vC = oC.length - 10;
            oC = oC.filter(((CC, DC) => KC.has(CC) || DC >= vC && CC.startTime > PC)), LC = !1
          };
        lC.m = CC => {
          const lC = CC.startTime + CC.duration;
          let oC;
          PC = Math.max(PC, CC.processingEnd);
          for (let PC = aC.length - 1; PC >= 0; PC--) {
            const AC = aC[PC];
            if (Math.abs(lC - AC.renderTime) <= 8) {
              oC = AC, oC.startTime = Math.min(CC.startTime, oC.startTime), oC.processingStart = Math.min(CC.processingStart, oC.processingStart), oC.processingEnd = Math.max(CC.processingEnd, oC.processingEnd), DC.includeProcessedEventEntries && oC.entries.push(CC);
              break
            }
          }
          oC || (oC = {
            startTime: CC.startTime,
            processingStart: CC.processingStart,
            processingEnd: CC.processingEnd,
            renderTime: lC,
            entries: DC.includeProcessedEventEntries ? [CC] : []
          }, aC.push(oC)), CC.interactionId && AC.set(CC, oC), vC()
        }, lC.M = CC => {
          if (!KC.get(CC)) {
            const lC = CC.entries.find((CC => CC.target))?.target;
            if (lC) {
              const oC = DC.generateTarget?.(lC) ?? Ol(lC);
              KC.set(CC, oC)
            } else {
              const DC = CC.entries.find((CC => CC.targetSelector))?.targetSelector;
              DC && KC.set(CC, DC)
            }
          }
        };
        const cC = (CC, DC) => {
          const lC = [];
          for (const aC of oC)
            if (!(aC.startTime + aC.duration < CC)) {
              if (aC.startTime > DC) break;
              lC.push(aC)
            } return lC
        };
        ao(["long-animation-frame"], (CC => {
            oC = oC.concat(CC), vC()
          }), DC),
          function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const lC = Do();
            vo((() => {
              "interactionCount" in performance || Xo || (Xo = ao(["event"], io, {
                durationThreshold: 0
              }));
              let oC, aC = oo("INP");
              const PC = Hl(DC, Eo),
                AC = (lC, AC, KC, LC, vC) => {
                  PC.D(), aC = oo("INP", -1, lC, AC, KC, LC, vC), oC = Gl(CC, aC, no, DC.reportAllChanges)
                },
                KC = () => {
                  const CC = PC.S(aC.navigationType);
                  CC && CC.k !== aC.value && (aC.value = CC.k, aC.entries = CC.entries, oC())
                },
                LC = CC => {
                  KC(), oC(!0), AC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime)
                },
                vC = function(CC) {
                  let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  xo((() => {
                    for (const DC of CC) "soft-navigation" !== DC.entryType ? PC.l(DC) : LC(DC);
                    KC(), DC && oC(!0)
                  }))
                },
                bC = ["event", "first-input"];
              Po(DC) && bC.push("soft-navigation");
              const cC = ao(bC, vC, {
                ...DC,
                durationThreshold: DC.durationThreshold ?? 40
              });
              oC = Gl(CC, aC, no, DC.reportAllChanges), cC && (lC.onHidden((() => {
                vC(cC.takeRecords(), !0)
              })), fl((() => {
                AC("back-forward-cache", aC.navigationId, aC.navigationInteractionId, aC.navigationURL, ml())
              })))
            }))
          }((DC => {
            CC((CC => {
              if (0 === CC.entries.length) {
                const DC = CC.navigationStartTime || 0,
                  lC = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: CC.value,
                    loadState: Fl(DC)
                  };
                return Object.assign(CC, {
                  attribution: lC
                })
              }
              const DC = CC.entries[0],
                oC = AC.get(DC),
                aC = Math.max(oC.processingStart, DC.startTime),
                PC = Math.max(DC.startTime + DC.duration, aC),
                LC = Math.min(oC.processingEnd, PC),
                vC = oC.entries.sort(((CC, DC) => CC.processingStart - DC.processingStart)),
                bC = cC(DC.startTime, LC),
                hC = lC.p.get(DC.interactionId),
                kC = {
                  interactionTarget: KC.get(hC),
                  interactionType: DC.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: DC.startTime,
                  nextPaintTime: PC,
                  processedEventEntries: vC,
                  longAnimationFrameEntries: bC,
                  inputDelay: aC - DC.startTime,
                  processingDuration: LC - aC,
                  presentationDelay: PC - LC,
                  loadState: Fl(DC.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (CC => {
                const DC = CC.interactionTime,
                  lC = CC.nextPaintTime;
                if (!CC.longAnimationFrameEntries?.length || !DC || !lC) return;
                const oC = CC.inputDelay,
                  aC = CC.processingDuration;
                let PC, AC, KC = 0,
                  LC = 0,
                  vC = 0,
                  bC = 0;
                for (const kC of CC.longAnimationFrameEntries) {
                  LC = LC + kC.startTime + kC.duration - kC.styleAndLayoutStart;
                  for (const CC of kC.scripts) {
                    const lC = CC.startTime + CC.duration;
                    if (lC < DC) continue;
                    const vC = lC - Math.max(DC, CC.startTime),
                      cC = CC.duration ? vC / CC.duration * CC.forcedStyleAndLayoutDuration : 0;
                    KC += vC - cC, LC += cC, vC > bC && (AC = CC.startTime < DC + oC ? "input-delay" : CC.startTime >= DC + oC + aC ? "presentation-delay" : "processing-duration", PC = CC, bC = vC)
                  }
                }
                const cC = CC.longAnimationFrameEntries.at(-1),
                  hC = cC ? cC.startTime + cC.duration : 0;
                hC >= DC + oC + aC && (vC = lC - hC), PC && AC && (CC.longestScript = {
                  entry: PC,
                  subpart: AC,
                  intersectingDuration: bC
                }), CC.totalScriptDuration = KC, CC.totalStyleAndLayoutDuration = LC, CC.totalPaintDuration = vC, CC.totalUnattributedDuration = lC - DC - KC - LC - vC
              })(kC), Object.assign(CC, {
                attribution: kC
              })
            })(DC))
          }), DC)
      };
    class uo {
      m;
      u;
      l(CC) {
        this.m?.(CC)
      }
    }
    const jo = [2500, 4e3];
    let So = 50;
    const Bo = [];
    ao(["resource"], (CC => {
      for (const DC of CC) Bo.push(DC), Bo.length > So && Bo.shift()
    }));
    const so = [800, 1800],
      Zo = CC => {
        document.prerendering ? vo((() => Zo(CC))) : "complete" !== document.readyState ? addEventListener("load", (() => Zo(CC)), !0) : setTimeout(CC)
      },
      Uo = "load_state",
      To = "time_to_first_byte";
    var Mo = class {
        constructor(CC, DC) {
          this.corePushMeasurement = CC, this.webVitalConfig = DC
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var CC;
          ! function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const lC = Hl(DC = Object.assign({}, DC), ql),
              oC = new WeakMap;
            lC.t = CC => {
                if (CC?.sources?.length) {
                  const lC = ko(CC.sources),
                    aC = lC?.node;
                  if (aC) {
                    const CC = DC.generateTarget?.(aC) ?? Ol(aC);
                    oC.set(lC, CC)
                  }
                }
              },
              function(CC) {
                let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const lC = Do();
                co(Ko((() => {
                  let oC, aC = oo("CLS", 0);
                  const PC = Hl(DC, ql),
                    AC = (lC, AC, KC, LC, vC) => {
                      aC = oo("CLS", 0, lC, AC, KC, LC, vC), PC.o = 0, oC = Gl(CC, aC, ho, DC.reportAllChanges)
                    },
                    KC = function() {
                      let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      PC.o > aC.value && (aC.value = PC.o, aC.entries = PC.i), oC(CC)
                    },
                    LC = CC => {
                      KC(!0), AC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime)
                    },
                    vC = CC => {
                      for (const DC of CC) "soft-navigation" !== DC.entryType ? PC.l(DC) : LC(DC);
                      KC()
                    },
                    bC = ["layout-shift"];
                  Po(DC) && bC.push("soft-navigation");
                  const cC = ao(bC, vC);
                  cC && (oC = Gl(CC, aC, ho, DC.reportAllChanges), lC.onHidden((() => {
                    vC(cC.takeRecords()), oC(!0)
                  })), fl((() => {
                    AC("back-forward-cache", aC.navigationId, aC.navigationInteractionId, aC.navigationURL, ml()), gl(oC)
                  })), setTimeout(oC))
                })))
              }((DC => {
                CC((CC => {
                  let DC = {};
                  if (CC.entries.length) {
                    const lC = CC.entries.reduce(((CC, DC) => CC.value > DC.value ? CC : DC));
                    if (lC?.sources?.length) {
                      const CC = ko(lC.sources);
                      CC && (DC = {
                        largestShiftTarget: oC.get(CC),
                        largestShiftTime: lC.startTime,
                        largestShiftValue: lC.value,
                        largestShiftSource: CC,
                        largestShiftEntry: lC,
                        loadState: Fl(lC.startTime)
                      })
                    }
                  }
                  return Object.assign(CC, {
                    attribution: DC
                  })
                })(DC))
              }), DC)
          }((CC => {
            const {
              loadState: DC,
              largestShiftValue: lC,
              largestShiftTime: oC,
              largestShiftTarget: aC
            } = CC.attribution, PC = this.buildInitialValues(CC);
            this.addIfPresent(PC, "largest_shift_value", lC), this.addIfPresent(PC, "largest_shift_time", oC);
            const AC = this.buildInitialContext(CC);
            this.addIfPresent(AC, Uo, DC), this.addIfPresent(AC, "largest_shift_target", aC), this.pushMeasurement(PC, AC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureFCP() {
          var CC;
          ! function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const lC = Hl(DC = Object.assign({}, DC), Lo);
            Po(DC) && (lC.u = new Map), co((DC => {
              CC((CC => {
                let DC = {
                  timeToFirstByte: 0,
                  firstByteToFCP: CC.value,
                  loadState: Fl(ml())
                };
                if ("soft-navigation" !== CC.navigationType) {
                  if (CC.entries.length) {
                    const lC = tl(),
                      oC = CC.entries.at(-1);
                    if (lC) {
                      const aC = lC.responseStart,
                        PC = lC.activationStart || 0,
                        AC = Math.max(0, aC - PC);
                      DC = {
                        timeToFirstByte: AC,
                        firstByteToFCP: CC.value - AC,
                        loadState: Fl(CC.entries[0].startTime),
                        navigationEntry: lC,
                        fcpEntry: oC
                      }
                    }
                  }
                } else {
                  const oC = lC.u?.get(CC.navigationId);
                  oC && (DC = {
                    timeToFirstByte: 0,
                    firstByteToFCP: CC.value,
                    loadState: "complete",
                    navigationEntry: oC
                  })
                }
                return Object.assign(CC, {
                  attribution: DC
                })
              })(DC))
            }), DC)
          }((CC => {
            const {
              firstByteToFCP: DC,
              timeToFirstByte: lC,
              loadState: oC
            } = CC.attribution, aC = this.buildInitialValues(CC);
            this.addIfPresent(aC, "first_byte_to_fcp", DC), this.addIfPresent(aC, To, lC);
            const PC = this.buildInitialContext(CC);
            this.addIfPresent(PC, Uo, oC), this.pushMeasurement(aC, PC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureINP() {
          var CC;
          wo((CC => {
            var DC;
            const {
              interactionTime: lC,
              presentationDelay: oC,
              inputDelay: aC,
              processingDuration: PC,
              nextPaintTime: AC,
              loadState: KC,
              interactionTarget: LC,
              interactionType: vC,
              totalScriptDuration: bC,
              totalStyleAndLayoutDuration: cC,
              totalPaintDuration: hC,
              totalUnattributedDuration: kC,
              longestScript: QC
            } = CC.attribution, rC = this.buildInitialValues(CC);
            this.addIfPresent(rC, "interaction_time", lC), this.addIfPresent(rC, "presentation_delay", oC), this.addIfPresent(rC, "input_delay", aC), this.addIfPresent(rC, "processing_duration", PC), this.addIfPresent(rC, "next_paint_time", AC), this.addNumberIfDefined(rC, "total_script_duration", bC), this.addNumberIfDefined(rC, "total_style_and_layout_duration", cC), this.addNumberIfDefined(rC, "total_paint_duration", hC), this.addNumberIfDefined(rC, "total_unattributed_duration", kC), this.addNumberIfDefined(rC, "longest_script_intersecting_duration", null === QC || void 0 === QC ? void 0 : QC.intersectingDuration);
            const yC = this.buildInitialContext(CC);
            this.addIfPresent(yC, Uo, KC), this.addIfPresent(yC, "interaction_target", LC), this.addIfPresent(yC, "interaction_type", vC), this.addIfPresent(yC, "longest_script_subpart", null === QC || void 0 === QC ? void 0 : QC.subpart), this.addIfPresent(yC, "longest_script_invoker_type", null === QC || void 0 === QC ? void 0 : QC.entry.invokerType), (null === (DC = this.webVitalConfig) || void 0 === DC ? void 0 : DC.trackAttributionSources) && (this.addIfPresent(yC, "longest_script_invoker", null === QC || void 0 === QC ? void 0 : QC.entry.invoker), this.addIfPresent(yC, "longest_script_source_url", null === QC || void 0 === QC ? void 0 : QC.entry.sourceURL), this.addIfPresent(yC, "longest_script_source_function_name", null === QC || void 0 === QC ? void 0 : QC.entry.sourceFunctionName), this.addIfPresent(yC, "longest_script_source_char_position", void 0 !== (null === QC || void 0 === QC ? void 0 : QC.entry.sourceCharPosition) ? String(QC.entry.sourceCharPosition) : void 0)), this.pushMeasurement(rC, yC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureLCP() {
          var CC;
          ! function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (DC = Object.assign({}, DC)).resourceBufferSize && (So = DC.resourceBufferSize);
            const lC = Hl(DC, uo),
              oC = new WeakMap;
            Po(DC) && (lC.u = new Map), lC.m = CC => {
                const lC = CC.element;
                if (lC) {
                  const aC = DC.generateTarget?.(lC) ?? Ol(lC);
                  oC.set(CC, aC)
                } else CC.id && oC.set(CC, `#${CC.id}`)
              },
              function(CC) {
                let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  lC = !1;
                const oC = Po(DC);
                vo((() => {
                  let aC, PC = Do(),
                    AC = oo("LCP");
                  const KC = Hl(DC, uo),
                    LC = (oC, KC, LC, vC, bC) => {
                      AC = oo("LCP", -1, oC, KC, LC, vC, bC), aC = Gl(CC, AC, jo, DC.reportAllChanges), lC = !1, "soft-navigation" === oC && (PC = Do(!0))
                    },
                    vC = CC => {
                      KC.u && CC.navigationId && Ao(KC.u, CC), lC || aC(!0), LC("soft-navigation", CC.navigationId, CC.interactionId, CC.name, CC.startTime);
                      const DC = CC.getLargestInteractionContentfulPaint?.();
                      DC && bC([DC])
                    },
                    bC = CC => {
                      DC.reportAllChanges || oC || (CC = CC.slice(-1));
                      for (const DC of CC) {
                        if (!DC) continue;
                        if ("soft-navigation" === DC.entryType) {
                          vC(DC);
                          continue
                        }
                        let CC = 0,
                          lC = [],
                          oC = DC.startTime;
                        if ("largest-contentful-paint" === DC.entryType) CC = Math.max(DC.startTime - zl(), 0), KC.l(DC), lC = [DC];
                        else if ("interaction-contentful-paint" === DC.entryType) {
                          const aC = DC;
                          if (!AC.navigationId) continue;
                          if ("interactionId" in aC && aC.interactionId != AC.navigationInteractionId) continue;
                          oC = aC.largestContentfulPaint?.renderTime || 0, CC = Math.max(oC - DC.startTime, 0), aC.largestContentfulPaint && (KC.l(aC.largestContentfulPaint), lC = [aC.largestContentfulPaint])
                        }
                        oC < PC.firstHiddenTime && (AC.value = CC, AC.entries = lC, aC())
                      }
                    },
                    cC = ["largest-contentful-paint"];
                  oC && cC.push("interaction-contentful-paint", "soft-navigation");
                  const hC = ao(cC, bC);
                  if (hC) {
                    aC = Gl(CC, AC, jo, DC.reportAllChanges);
                    const PC = ["keydown", "click", "visibilitychange"],
                      KC = CC => {
                        if (CC.isTrusted && !lC) {
                          const CC = AC.id;
                          xo((() => {
                            if (!lC) {
                              if (!oC) {
                                hC.disconnect();
                                for (const CC of PC) removeEventListener(CC, KC, {
                                  capture: !0
                                })
                              }
                              CC === AC.id && (lC = !0, aC(!0))
                            }
                          }))
                        }
                      };
                    for (const CC of PC) addEventListener(CC, KC, {
                      capture: !0
                    });
                    fl((oC => {
                      LC("back-forward-cache", AC.navigationId, AC.navigationInteractionId, AC.navigationURL, ml()), aC = Gl(CC, AC, jo, DC.reportAllChanges), gl((() => {
                        AC.value = performance.now() - oC.timeStamp, lC = !0, aC(!0)
                      }))
                    }))
                  }
                }))
              }((DC => {
                CC((CC => {
                  let DC = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: CC.value
                  };
                  if (CC.entries.length) {
                    const aC = CC.entries.at(-1),
                      PC = CC => CC.name === aC.url && (CC.requestStart || CC.startTime) <= aC.startTime,
                      AC = aC.url && (Bo.findLast(PC) || performance.getEntriesByType("resource").findLast(PC));
                    let KC;
                    DC.target = oC.get(aC), DC.lcpEntry = aC, aC.url && (DC.url = aC.url), AC && (DC.lcpResourceEntry = AC);
                    let LC = 0,
                      vC = 0;
                    if ("soft-navigation" !== CC.navigationType ? (KC = tl(), LC = KC?.activationStart ?? 0, vC = KC?.responseStart ?? 0) : (LC = CC.navigationStartTime || 0, KC = lC.u?.get(CC.navigationId)), KC) {
                      const lC = Math.max(0, vC - LC),
                        oC = Math.max(lC, AC ? (AC.requestStart || AC.startTime) - LC : 0),
                        aC = Math.min(CC.value, Math.max(oC, AC ? AC.responseEnd - LC : 0));
                      DC = {
                        ...DC,
                        timeToFirstByte: lC,
                        resourceLoadDelay: oC - lC,
                        resourceLoadDuration: aC - oC,
                        elementRenderDelay: CC.value - aC,
                        navigationEntry: KC
                      }
                    }
                  }
                  return Object.assign(CC, {
                    attribution: DC
                  })
                })(DC))
              }), DC)
          }((CC => {
            var DC;
            const {
              elementRenderDelay: lC,
              resourceLoadDelay: oC,
              resourceLoadDuration: aC,
              timeToFirstByte: PC,
              target: AC,
              url: KC,
              lcpResourceEntry: LC
            } = CC.attribution, vC = this.buildInitialValues(CC);
            this.addIfPresent(vC, "element_render_delay", lC), this.addIfPresent(vC, "resource_load_delay", oC), this.addIfPresent(vC, "resource_load_duration", aC), this.addIfPresent(vC, To, PC);
            const bC = this.buildInitialContext(CC);
            this.addIfPresent(bC, "element", AC), (null === (DC = this.webVitalConfig) || void 0 === DC ? void 0 : DC.trackAttributionSources) && (this.addIfPresent(bC, "resource_url", KC), this.addIfPresent(bC, "resource_delivery_type", null === LC || void 0 === LC ? void 0 : LC.deliveryType), this.addIfPresent(bC, "resource_initiator_type", null === LC || void 0 === LC ? void 0 : LC.initiatorType)), this.pushMeasurement(vC, bC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        measureTTFB() {
          var CC;
          ! function(CC) {
            ! function(CC) {
              let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const lC = Po(DC);
              let oC = oo("TTFB"),
                aC = Gl(CC, oC, so, DC.reportAllChanges);
              Zo((() => {
                const PC = tl();
                if (PC) {
                  const AC = PC.responseStart;
                  oC.value = Math.max(AC - zl(), 0), oC.entries = [PC], aC(!0), fl((() => {
                    oC = oo("TTFB", 0, "back-forward-cache", oC.navigationId, oC.navigationInteractionId, oC.navigationURL, ml()), aC = Gl(CC, oC, so, DC.reportAllChanges), aC(!0)
                  })), lC && ao(["soft-navigation"], (lC => {
                    lC.forEach((lC => {
                      lC.navigationId && (oC = oo("TTFB", 0, "soft-navigation", lC.navigationId, lC.interactionId, lC.name, lC.startTime), oC.entries = [lC], aC = Gl(CC, oC, so, DC.reportAllChanges), aC(!0))
                    }))
                  }), DC)
                }
              }))
            }((DC => {
              CC((CC => {
                const DC = CC.entries[0];
                let lC = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: DC
                };
                if (CC.entries.length && DC instanceof PerformanceNavigationTiming) {
                  const oC = DC.activationStart || 0,
                    aC = Math.max((DC.workerStart || DC.fetchStart || 0) - oC, 0),
                    PC = Math.max(DC.domainLookupStart - oC, 0),
                    AC = Math.max(DC.connectStart - oC, 0),
                    KC = Math.max(DC.connectEnd - oC, 0);
                  lC = {
                    waitingDuration: aC,
                    cacheDuration: PC - aC,
                    dnsDuration: AC - PC,
                    connectionDuration: KC - AC,
                    requestDuration: CC.value - KC,
                    navigationEntry: DC
                  }
                }
                return Object.assign(CC, {
                  attribution: lC
                })
              })(DC))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((CC => {
            const {
              dnsDuration: DC,
              connectionDuration: lC,
              requestDuration: oC,
              waitingDuration: aC,
              cacheDuration: PC
            } = CC.attribution, AC = this.buildInitialValues(CC);
            this.addIfPresent(AC, "dns_duration", DC), this.addIfPresent(AC, "connection_duration", lC), this.addIfPresent(AC, "request_duration", oC), this.addIfPresent(AC, "waiting_duration", aC), this.addIfPresent(AC, "cache_duration", PC);
            const KC = this.buildInitialContext(CC);
            this.pushMeasurement(AC, KC)
          }), {
            reportAllChanges: null === (CC = this.webVitalConfig) || void 0 === CC ? void 0 : CC.reportAllChanges
          })
        }
        buildInitialValues(CC) {
          return {
            [CC.name.toLowerCase()]: CC.value,
            delta: CC.delta
          }
        }
        buildInitialContext(CC) {
          var DC;
          const lC = null !== (DC = CD("com.grafana.faro.lastNavigationId", YC)) && void 0 !== DC ? DC : Il;
          return {
            id: CC.id,
            rating: CC.rating,
            navigation_type: CC.navigationType,
            navigation_entry_id: lC
          }
        }
        pushMeasurement(CC, DC) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: CC
          }, {
            context: DC
          })
        }
        addIfPresent(CC, DC, lC) {
          lC && (CC[DC] = lC)
        }
        addNumberIfDefined(CC, DC, lC) {
          void 0 !== lC && (CC[DC] = lC)
        }
      },
      Io = class extends Dl {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = ll
        }
        initialize() {
          this.logDebug("Initializing"), new Mo(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const eo = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function qo() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const DC of CC)
        if ("traceparent" === DC.name) {
          if (!eo.test(DC.description)) continue;
          const [, CC, lC] = DC.description.split("-");
          if (null != CC && null != lC) return {
            traceId: CC,
            spanId: lC
          };
          break
        }
    }

    function to(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: lC,
        monoNow: oC
      } = DC;
      return Math.min(lC, lC - (oC - CC))
    }

    function Fo(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [lC, oC] of Object.entries(DC)) {
        const DC = CC[lC];
        return null != DC && (ZC(oC) ? oC.includes(DC) : DC === oC)
      }
      return !0
    }

    function Jo(CC) {
      const {
        connectEnd: DC,
        connectStart: lC,
        decodedBodySize: oC,
        domainLookupEnd: aC,
        domainLookupStart: PC,
        duration: AC,
        encodedBodySize: KC,
        fetchStart: LC,
        initiatorType: vC,
        name: bC,
        nextHopProtocol: cC,
        redirectEnd: hC,
        redirectStart: kC,
        renderBlockingStatus: QC,
        requestStart: rC,
        responseEnd: yC,
        responseStart: iC,
        responseStatus: XC,
        secureConnectionStart: RC,
        transferSize: EC,
        workerStart: xC
      } = CC;
      return {
        name: bC,
        httpHost: Vo(bC),
        duration: Ho(AC),
        tcpHandshakeTime: Ho(DC - lC),
        dnsLookupTime: Ho(aC - PC),
        tlsNegotiationTime: Ho(DC - RC),
        responseStatus: Ho(XC),
        redirectTime: Ho(hC - kC),
        requestTime: Ho(iC - rC),
        responseTime: Ho(yC - iC),
        fetchTime: Ho(yC - LC),
        serviceWorkerTime: Ho(xC > 0 ? LC - xC : 0),
        decodedBodySize: Ho(oC),
        encodedBodySize: Ho(KC),
        cacheHitStatus: function() {
          let CC = "fullLoad";
          0 === EC ? oC > 0 && (CC = "cache") : null != XC ? 304 === XC && (CC = "conditionalFetch") : KC > 0 && EC < KC && (CC = "conditionalFetch");
          return CC
        }(),
        renderBlockingStatus: Ho(QC),
        protocol: cC,
        initiatorType: vC,
        visibilityState: document.visibilityState,
        ttfb: Ho(iC - rC),
        transferSize: Ho(EC)
      }
    }

    function Oo(CC) {
      const {
        activationStart: DC,
        domComplete: lC,
        domContentLoadedEventEnd: oC,
        domContentLoadedEventStart: aC,
        domInteractive: PC,
        fetchStart: AC,
        loadEventEnd: KC,
        loadEventStart: LC,
        responseStart: vC,
        type: bC
      } = CC, cC = function() {
        var CC;
        return null != (null === (CC = performance.timing) || void 0 === CC ? void 0 : CC.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return bD(bD({}, Jo(CC)), {}, {
        pageLoadTime: Ho(lC - AC),
        documentParsingTime: Ho(cC ? PC - cC : null),
        domProcessingTime: Ho(lC - PC),
        domContentLoadHandlerTime: Ho(oC - aC),
        onLoadTime: Ho(KC - LC),
        ttfb: Ho(Math.max(vC - (null !== DC && void 0 !== DC ? DC : 0), 0)),
        type: bC
      })
    }

    function Vo(CC) {
      try {
        return new URL(CC).host || Il
      } catch (DC) {
        return Il
      }
    }

    function Ho(CC) {
      return null == CC ? Il : "number" === typeof CC ? Math.round(CC > 0 ? CC : 0).toString() : CC.toString()
    }
    const Wo = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function mo(CC, DC, lC, oC, aC, PC, AC) {
      try {
        var KC = CC[PC](AC),
          LC = KC.value
      } catch (CC) {
        return void lC(CC)
      }
      KC.done ? DC(LC) : Promise.resolve(LC).then(oC, aC)
    }

    function fo(CC) {
      return function() {
        var DC = this,
          lC = arguments;
        return new Promise((function(oC, aC) {
          var PC = CC.apply(DC, lC);

          function AC(CC) {
            mo(PC, oC, aC, AC, KC, "next", CC)
          }

          function KC(CC) {
            mo(PC, oC, aC, AC, KC, "throw", CC)
          }
          AC(void 0)
        }))
      }
    }
    const Go = new Xl;
    var go = class extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = ll
      }
      initialize() {
        var CC = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let DC = !1;
        const lC = () => {
          ! function(CC) {
            if ("complete" === document.readyState) CC();
            else {
              const DC = () => {
                "complete" === document.readyState && (CC(), document.removeEventListener("readystatechange", DC))
              };
              document.addEventListener("readystatechange", DC)
            }
          }(fo((function*() {
            if (DC) return;
            const lC = CC.api.pushEvent,
              {
                faroNavigationId: oC
              } = yield function(CC) {
                let DC;
                const lC = new Promise((CC => {
                  DC = CC
                }));
                return new PerformanceObserver((lC => {
                  var oC;
                  const [aC] = lC.getEntries();
                  if (null == aC || gC(aC.name)) return;
                  const PC = aC.toJSON();
                  let AC = qo(null === PC || void 0 === PC ? void 0 : PC.serverTiming);
                  const KC = null !== (oC = CD("com.grafana.faro.lastNavigationId", YC)) && void 0 !== oC ? oC : Il,
                    LC = bD(bD({}, Oo(PC)), {}, {
                      faroNavigationId: iD(),
                      faroPreviousNavigationId: KC
                    });
                  DD("com.grafana.faro.lastNavigationId", LC.faroNavigationId, YC), CC("faro.performance.navigation", LC, void 0, {
                    spanContext: AC,
                    timestampOverwriteMs: to(PC.startTime)
                  }), DC(LC)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), lC
              }(lC);
            DC || null == oC || function(CC, DC, lC, oC) {
              const aC = oC.trackResources;
              new PerformanceObserver((oC => {
                const PC = oC.getEntries(),
                  AC = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const KC of PC) {
                  if (gC(KC.name)) continue;
                  null === lC || void 0 === lC || lC.notify({
                    type: "resource"
                  });
                  const oC = KC.toJSON();
                  let PC = qo(null === oC || void 0 === oC ? void 0 : oC.serverTiming);
                  (null == aC && Fo(oC, Wo) || aC) && DC("faro.performance.resource", bD(bD({}, Jo(oC)), {}, {
                    faroNavigationId: CC,
                    faroResourceId: iD()
                  }), void 0, {
                    spanContext: PC,
                    timestampOverwriteMs: to(oC.startTime, AC)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(oC, lC, Go, CC.config)
          })))
        };
        this.cancelInitialization = () => {
          DC = !0, document.removeEventListener("prerenderingchange", lC)
        }, document.prerendering ? document.addEventListener("prerenderingchange", lC, {
          once: !0
        }) : lC()
      }
      destroy() {
        var CC;
        null === (CC = this.cancelInitialization) || void 0 === CC || CC.call(this), this.cancelInitialization = void 0
      }
    };
    const zo = "data-faro-user-action-name",
      Yo = zo.replace(/-name$/, "-timeout"),
      No = 1e3;

    function po(CC) {
      return `data-${(CC.startsWith("data-")?CC.slice(5):CC).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Ca(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HD;
      if (void 0 === CC) return DC;
      let oC = NaN;
      try {
        oC = "string" === typeof CC && "" === CC.trim() ? NaN : Number(CC)
      } catch (aC) {}
      return !Number.isFinite(oC) || oC <= 0 ? (lC(`initialActivityTimeout must be a finite number greater than zero; using ${DC} ms`), DC) : oC > 1e3 ? (lC(`initialActivityTimeout cannot exceed ${No} ms; clamping to the maximum`), No) : oC
    }

    function Da(CC, DC, lC) {
      return void 0 !== CC && window.clearTimeout(CC), window.setTimeout((() => {
        DC()
      }), lC)
    }

    function la(CC) {
      return CC.type === il
    }
    let oa, aa;

    function Pa() {
      return oa || (oa = new Xl), aa || (aa = new MutationObserver(((CC, DC) => {
        oa.notify({
          type: "dom-mutation"
        })
      })), aa.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), oa
    }
    const Aa = "fetch",
      Ka = "xhr";
    let La, va, ba, ca, ha = !1;

    function ka() {
      if (La) return La;

      function CC(CC) {
        La.notify({
          type: yl,
          request: CC
        })
      }

      function DC(CC) {
        La.notify({
          type: il,
          request: CC
        })
      }
      return La = new Xl, ha || (! function(CC) {
        let {
          onRequestEnd: DC,
          onRequestStart: lC
        } = CC;
        ba || (ba = window.fetch);
        window.fetch = function() {
          var CC, oC;
          const aC = null !== (CC = zC(arguments[0])) && void 0 !== CC ? CC : "",
            PC = gC(aC),
            AC = (null !== (oC = arguments[1]) && void 0 !== oC ? oC : {}).method,
            KC = iD();
          return PC || lC({
            url: aC,
            method: AC,
            requestId: KC,
            apiType: Aa
          }), ba.apply(this, arguments).then((CC => (PC || DC({
            url: aC,
            method: AC,
            requestId: KC,
            apiType: Aa
          }), CC))).catch((CC => {
            throw PC || DC({
              url: aC,
              method: AC,
              requestId: KC,
              apiType: Aa
            }), CC
          }))
        }
      }({
        onRequestStart: CC,
        onRequestEnd: DC
      }), function(CC) {
        let {
          onRequestStart: DC,
          onRequestEnd: lC
        } = CC;
        va || (va = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const CC = arguments[1],
            oC = gC(CC),
            aC = arguments[0],
            PC = iD();
          this.addEventListener("loadstart", (function() {
            oC || DC({
              url: CC,
              method: aC,
              requestId: PC,
              apiType: Ka
            })
          })), this.addEventListener("load", (function() {
            oC || lC({
              url: CC,
              method: aC,
              requestId: PC,
              apiType: Ka
            })
          })), this.addEventListener("error", (function() {
            oC || lC({
              url: CC,
              method: aC,
              requestId: PC,
              apiType: Ka
            })
          })), this.addEventListener("abort", (function() {
            oC || lC({
              url: CC,
              method: aC,
              requestId: PC,
              apiType: Ka
            })
          })), va.apply(this, arguments)
        }
      }({
        onRequestStart: CC,
        onRequestEnd: DC
      }), ha = !0), La
    }
    let Qa, ra = !1;
    let ya = function(CC) {
      return CC[CC.Started = 0] = "Started", CC[CC.Halted = 1] = "Halted", CC[CC.Cancelled = 2] = "Cancelled", CC[CC.Ended = 3] = "Ended", CC
    }({});
    var ia = class {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = CC, this.logDebug = DC, this.initialActivityTimeout = lC, this.http = ka(), this.dom = Pa(), this.perf = (ca || (ca = new Xl), ra || (Qa = Go.subscribe((CC => {
          "resource" === CC.type && ca.notify({
            type: "resource-entry"
          })
        })), ra = !0), ca), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Xl).merge(this.http, this.dom, this.perf).takeWhile((() => [ya.Started, ya.Halted].includes(this.userAction.getState()))).filter((CC => !!(this.userAction.getState() !== ya.Halted || la(CC) && this.runningRequests.has(CC.request.requestId)))).subscribe((CC => {
          (function(CC) {
            return CC.type === yl
          })(CC) && this.runningRequests.set(CC.request.requestId, CC.request), la(CC) && this.runningRequests.delete(CC.request.requestId), la(CC) ? this.userAction.getState() === ya.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((CC => [ya.Ended, ya.Cancelled].includes(CC))).first().subscribe((() => this.cleanup())), this.startupTid = Da(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === ya.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === ya.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Da(this.haltTid, (() => {
          this.userAction.getState() === ya.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var CC, DC;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (CC = this.allMonitorsSub) || void 0 === CC || CC.unsubscribe(), null === (DC = this.stateSub) || void 0 === DC || DC.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(CC) {
        void 0 !== CC && window.clearTimeout(CC)
      }
    };

    function Xa(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HD;
      var lC;
      const {
        api: oC,
        config: aC,
        internalLogger: PC
      } = CC, AC = Ca(null === (lC = aC.userActionsInstrumentation) || void 0 === lC ? void 0 : lC.initialActivityTimeout, 100, DC);
      return {
        processUserEvent: function(CC) {
          var DC, lC;
          const PC = null !== (DC = null === (lC = aC.userActionsInstrumentation) || void 0 === lC ? void 0 : lC.dataAttributeName) && void 0 !== DC ? DC : zo,
            AC = CC.target;
          if (!(AC instanceof Element)) return;
          const KC = function(CC, DC) {
              let lC = CC;
              for (; lC;) {
                if (lC.hasAttribute(DC)) return lC;
                lC = lC.parentElement
              }
              return null
            }(AC, po(PC)),
            LC = function(CC, DC) {
              if (!CC) return;
              const lC = function(CC) {
                  return po(CC).slice(5).replace(/-(.)/g, ((CC, DC) => DC.toUpperCase()))
                }(DC),
                oC = CC.dataset;
              for (const aC in oC)
                if (aC === lC) return oC[aC]
            }(KC, PC);
          if (!KC || !LC) return;
          const vC = function(CC, DC) {
            const lC = CC.getAttribute(function(CC) {
              const DC = po(CC);
              return DC.endsWith("-name") ? `${DC.slice(0,-5)}-timeout` : `${DC}-timeout`
            }(DC));
            return null === lC ? void 0 : Number(lC)
          }(KC, PC);
          oC.startUserAction(LC, {}, {
            triggerName: CC.type,
            initialActivityTimeout: vC
          })
        },
        processUserActionStarted: function(CC, lC) {
          const oC = CC,
            aC = Ca(lC, AC, DC);
          new ia(oC, PC.debug, aC).attach()
        }
      }
    }
    const Ra = "user_action_start",
      Ea = {
        Normal: "normal",
        Critical: "critical"
      };
    var xa = class {
        constructor() {
          this.buffer = []
        }
        addItem(CC) {
          this.buffer.push(CC)
        }
        flushBuffer(CC) {
          if (sC(CC))
            for (const DC of this.buffer) CC(DC);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      na = class extends Xl {
        constructor(CC) {
          let {
            name: DC,
            parentId: lC,
            trigger: oC,
            transports: aC,
            attributes: PC,
            trackUserActionsExcludeItem: AC,
            importance: KC = Ea.Normal,
            pushEvent: LC
          } = CC;
          super(), this.name = DC, this.attributes = PC, this.id = iD(), this.trigger = oC, this.parentId = null !== lC && void 0 !== lC ? lC : this.id, this.trackUserActionsExcludeItem = AC, this.importance = KC, this._pushEvent = LC, this._itemBuffer = new xa, this._transports = aC, this._state = 0, this._start()
        }
        addItem(CC) {
          return 0 === this._state && (this._itemBuffer.addItem(CC), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = hD(), this._startTimeMono = kD())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((CC => {
            this._transports.execute(CC)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const CC = hD(),
            DC = kD() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((CC => {
            if (function(CC, DC) {
                return (null === DC || void 0 === DC ? void 0 : DC(CC)) || "measurement" === CC.type && "web-vitals" === CC.payload.type
              }(CC, this.trackUserActionsExcludeItem)) return void this._transports.execute(CC);
            const DC = ND(ND({}, CC), {}, {
              payload: ND(ND({}, CC.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(DC)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", ND({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: CC.toString(),
            userActionDuration: DC.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, eD(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: CC => (CC.action = {
              id: this.id,
              name: this.name
            }, CC)
          })
        }
        getState() {
          return this._state
        }
      };
    const wa = new Xl;

    function ua(CC, DC) {
      return !!CC && (0 === (null === CC || void 0 === CC ? void 0 : CC.getState()) && (CC.addItem(DC), !0))
    }
    var ja = class extends Dl {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = ll
        }
        initialize() {
          const {
            processUserEvent: CC,
            processUserActionStarted: DC
          } = Xa(rC, (CC => this.logWarn(CC)));
          this._processUserEvent = CC, this._processKeydown = DC => {
            [" ", "Enter"].includes(DC.key) && CC(DC)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = wa.subscribe((CC => {
            let {
              type: lC,
              userAction: oC,
              initialActivityTimeout: aC
            } = CC;
            "user_action_start" === lC && DC(oC, aC)
          }))
        }
        destroy() {
          var CC;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (CC = this._userActionSub) || void 0 === CC || CC.unsubscribe()
        }
      },
      Sa = class extends Dl {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = ll, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(CC) {
          const DC = {
            blockedURI: CC.blockedURI,
            columnNumber: CC.columnNumber,
            disposition: CC.disposition,
            documentURI: CC.documentURI,
            effectiveDirective: CC.effectiveDirective,
            lineNumber: CC.lineNumber,
            originalPolicy: CC.originalPolicy,
            referrer: CC.referrer,
            sample: CC.sample,
            sourceFile: CC.sourceFile,
            statusCode: CC.statusCode,
            violatedDirective: CC.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", eD(DC))
        }
      };
    var Ba = class extends Xl {
      constructor(CC, DC) {
        var lC, oC, aC, PC;
        super(), this._tracking = !1, this.eventsObservable = CC, this._options = {
          inactivityMs: null !== (lC = null === DC || void 0 === DC ? void 0 : DC.inactivityMs) && void 0 !== lC ? lC : 100,
          drainTimeoutMs: null !== (oC = null === DC || void 0 === DC ? void 0 : DC.drainTimeoutMs) && void 0 !== oC ? oC : 1e4,
          isOperationStart: null !== (aC = null === DC || void 0 === DC ? void 0 : DC.isOperationStart) && void 0 !== aC ? aC : () => {},
          isOperationEnd: null !== (PC = null === DC || void 0 === DC ? void 0 : DC.isOperationEnd) && void 0 !== PC ? PC : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((CC => {
          var DC;
          this._lastEventTime = kD(), null === (DC = this._currentEvents) || void 0 === DC || DC.push(CC);
          const lC = this._options.isOperationStart(CC);
          var oC;
          lC && (null === (oC = this._activeOperations) || void 0 === oC || oC.set(lC, !0));
          const aC = this._options.isOperationEnd(CC);
          var PC;
          aC && (null === (PC = this._activeOperations) || void 0 === PC || PC.delete(aC));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = kD(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let CC;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), CC = this.hasActiveOperations() ? kD() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: CC
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = sa(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = sa(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(CC) {
        CC && clearTimeout(CC)
      }
    };

    function sa(CC, DC, lC) {
      return CC && clearTimeout(CC), CC = setTimeout((() => {
        DC()
      }), lC)
    }
    let Za;
    const Ua = new Set,
      Ta = new Map;
    let da, Ma, Ia, ea, qa, ta, Fa, Ja, Oa = !1;
    var Va = class extends Dl {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = ll
      }
      initialize() {
        const CC = ka(),
          DC = Pa(),
          lC = function() {
            function CC(CC, DC) {
              const lC = null !== DC && void 0 !== DC ? DC : location.href;
              lC !== Ma && (da.notify({
                type: "url-change",
                from: Ma,
                to: lC,
                trigger: CC
              }), Ma = lC)
            }
            if (da || (da = new Xl, Ma = location.href), !Oa)
              if ("navigation" in window && "NavigateEvent" in window) {
                Fa = DC => {
                  try {
                    const lC = null === DC || void 0 === DC ? void 0 : DC.destination;
                    (null === lC || void 0 === lC ? void 0 : lC.sameDocument) && "string" === typeof lC.url && CC("navigate", lC.url)
                  } catch (lC) {}
                }, window.navigation.addEventListener("navigate", Fa);
                const DC = window.NavigateEvent;
                DC && DC.prototype && "function" === typeof DC.prototype.intercept && (Ja || (Ja = DC.prototype.intercept), DC.prototype.intercept = function(DC) {
                  try {
                    const DC = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      lC = null === this || void 0 === this ? void 0 : this.destination;
                    DC && lC && !1 === lC.sameDocument && "string" === typeof lC.url && CC("navigate-intercept", lC.url)
                  } catch (lC) {}
                  return Ja.call(this, DC)
                }), Oa = !0
              } else Ia || (Ia = window.history.pushState), window.history.pushState = function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                const aC = Ia.apply(window.history, lC);
                return CC("pushState"), aC
              }, ea || (ea = window.history.replaceState), window.history.replaceState = function() {
                for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
                const aC = ea.apply(window.history, lC);
                return CC("replaceState"), aC
              }, qa = () => CC("popstate"), ta = () => CC("hashchange"), window.addEventListener("popstate", qa), window.addEventListener("hashchange", ta), Oa = !0;
            return da
          }(),
          oC = (aC = ["pointerdown", "keydown"], Za || (Za = new Xl), aC.forEach((CC => {
            if (!Ua.has(CC)) {
              const DC = () => {
                Za.notify({
                  type: "interaction",
                  name: CC
                })
              };
              window.addEventListener(CC, DC), Ua.add(CC), Ta.set(CC, DC)
            }
          })), Za);
        var aC;
        const PC = new Ba((new Xl).merge(CC, DC, lC), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: CC => function(CC) {
            return CC.type === yl
          }(CC) ? CC.request.requestId : void 0,
          isOperationEnd: CC => function(CC) {
            return CC.type === il
          }(CC) ? CC.request.requestId : void 0
        });
        PC.filter((CC => "tracking-ended" === CC.message)).subscribe((CC => {
          var DC, lC;
          if ((null === (DC = CC.events) || void 0 === DC ? void 0 : DC.some((CC => "url-change" === CC.type))) && (null === (lC = CC.events) || void 0 === lC ? void 0 : lC.some((CC => "dom-mutation" === CC.type)))) {
            var oC;
            const DC = null === (oC = CC.events) || void 0 === oC ? void 0 : oC.find((CC => "url-change" === CC.type));
            rC.api.pushEvent("faro.navigation", {
              fromUrl: null === DC || void 0 === DC ? void 0 : DC.from,
              toUrl: null === DC || void 0 === DC ? void 0 : DC.to,
              sameDocument: String(!0),
              duration: CC.duration
            })
          }
        })), oC.subscribe((() => {
          PC.startTracking()
        }))
      }
    };

    function Ha() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const DC = [new ja, new Ml, new Io, new ol, new el, new Va];
      return !1 !== CC.enablePerformanceInstrumentation && DC.unshift(new go), !1 !== CC.enableContentSecurityPolicyInstrumentation && DC.push(new Sa), !1 !== CC.captureConsole && DC.push(new Tl), DC
    }
    var Wa = lC(7934);
    let ma, fa;

    function Ga() {
      const CC = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ma === CC && fa || (fa = new Wa.UAParser(CC).getResult(), ma = CC), fa
    }
    const ga = () => {
        const {
          browser: CC,
          os: DC,
          ua: lC
        } = Ga(), {
          name: oC,
          version: aC
        } = CC, {
          name: PC,
          version: AC
        } = DC, KC = navigator.language, LC = lC.includes("Mobi"), vC = function() {
          if (!oC || !aC) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== oC && void 0 !== oC ? oC : Il,
            version: null !== aC && void 0 !== aC ? aC : Il,
            os: `${null!==PC&&void 0!==PC?PC:Il} ${null!==AC&&void 0!==AC?AC:Il}`,
            userAgent: null !== lC && void 0 !== lC ? lC : Il,
            language: null !== KC && void 0 !== KC ? KC : Il,
            mobile: LC,
            brands: null !== vC && void 0 !== vC ? vC : Il,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      za = () => {
        const {
          name: CC,
          version: DC
        } = Ga().os;
        if (!CC && !DC) return {};
        const lC = {};
        return CC && (lC.name = CC), DC && (lC.version = DC), {
          os: lC
        }
      };

    function Ya(CC) {
      var DC, lC, oC;
      return {
        id: null !== (DC = null === (lC = rC.config) || void 0 === lC || null === (lC = lC.sessionTracking) || void 0 === lC || null === (oC = lC.generateSessionId) || void 0 === oC ? void 0 : oC.call(lC)) && void 0 !== DC ? DC : iD(),
        attributes: CC
      }
    }
    const Na = () => ({
      sdk: {
        name: "faro-web",
        version: ll
      }
    });
    var pa = class extends Cl {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let CP = function(CC) {
      return CC.EXCEPTION = "exception", CC.LOG = "log", CC.MEASUREMENT = "measurement", CC.TRACE = "trace", CC.EVENT = "event", CC
    }({});
    const DP = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function lP(CC, DC) {
      var lC, oC;
      if (void 0 === DC) return CC;
      if (void 0 === CC) return {
        resourceSpans: DC
      };
      const aC = null === (lC = CC.resourceSpans) || void 0 === lC ? void 0 : lC[0];
      if (void 0 === aC) return CC;
      const PC = (null === aC || void 0 === aC ? void 0 : aC.scopeSpans) || [],
        AC = (null === DC || void 0 === DC || null === (oC = DC[0]) || void 0 === oC ? void 0 : oC.scopeSpans) || [];
      return ND(ND({}, CC), {}, {
        resourceSpans: [ND(ND({}, aC), {}, {
          scopeSpans: [...PC, ...AC]
        })]
      })
    }

    function oP(CC) {
      let DC = {
        meta: {}
      };
      return void 0 !== CC[0] && (DC.meta = CC[0].meta), CC.forEach((CC => {
        switch (CC.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const lC = DP[CC.type],
              oC = DC[lC];
            DC = ND(ND({}, DC), {}, {
              [lC]: void 0 === oC ? [CC.payload] : [...oC, CC.payload]
            });
            break
          }
          case "trace":
            DC = ND(ND({}, DC), {}, {
              traces: lP(DC.traces, CC.payload.resourceSpans)
            })
        }
      })), DC
    }
    var aP = class extends pa {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = CC, this.name = "@grafana/faro-web-sdk:transport-console", this.version = ll
      }
      send(CC) {
        var DC;
        return this.unpatchedConsole[null !== (DC = this.options.level) && void 0 !== DC ? DC : Rl.DEBUG]("New event", oP([CC]))
      }
    };
    const PP = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      AP = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      KP = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      LP = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      vP = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      bP = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function cP(CC) {
      let {
        weekday: DC,
        day: lC,
        month: oC,
        year: aC,
        hour: PC,
        minute: AC,
        second: KC
      } = CC;
      if (aC < 1900 || lC < 1 || PC > 23 || AC > 59 || KC > 60) return;
      const LC = 60 === KC,
        vC = new Date(0);
      return vC.setUTCFullYear(aC, oC, lC), vC.setUTCHours(PC, AC, LC ? 59 : KC, 0), vC.getUTCDay() === DC && vC.getUTCDate() === lC && vC.getUTCMonth() === oC && vC.getUTCFullYear() === aC && vC.getUTCHours() === PC && vC.getUTCMinutes() === AC && vC.getUTCSeconds() === (LC ? 59 : KC) ? vC.getTime() + (LC ? 1e3 : 0) : void 0
    }
    var hP = class {
      constructor(CC) {
        this.options = CC, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var CC = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const DC = this.sequence++;
        let lC = !1;
        return {
          deliver: function() {
            var lC = fo((function*(lC) {
              const oC = CC.options.getNow();
              let aC, PC = 0;
              for (;;) {
                var AC, KC, LC;
                const vC = CC.options.retry.maxAttempts - PC,
                  bC = yield CC.runAttempt((() => lC(vC, CC.unloading)), PC > 0);
                if (PC += bC.attemptsMade, "success" === bC.kind) return {
                  kind: "success",
                  attempts: PC,
                  elapsedTimeMs: CC.options.getNow() - oC
                };
                if (aC = bC.failure, "terminal" === bC.kind || CC.unloading) return {
                  kind: "terminal",
                  attempts: PC,
                  elapsedTimeMs: CC.options.getNow() - oC,
                  failure: aC
                };
                if (PC >= CC.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: PC,
                  elapsedTimeMs: CC.options.getNow() - oC,
                  failure: aC,
                  reason: "retries-exhausted"
                };
                if (null != bC.retryAfterMs && bC.retryAfterMs > CC.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: PC,
                  elapsedTimeMs: CC.options.getNow() - oC,
                  failure: aC,
                  reason: "retry-after-too-long"
                };
                const cC = Math.min(null !== (AC = bC.retryAfterMs) && void 0 !== AC ? AC : CC.options.retry.initialBackoffMs * Math.pow(CC.options.retry.backoffMultiplier, PC - 1), CC.options.retry.maxBackoffMs);
                if (null === (KC = (LC = CC.options).onRetry) || void 0 === KC || KC.call(LC, cC, PC + 1), yield CC.waitForTurn(DC, cC)) {
                  const DC = CC.options.retry.maxAttempts - PC,
                    aC = yield CC.runAttempt((() => lC(DC, !0)));
                  return PC += aC.attemptsMade, {
                    kind: "success" === aC.kind ? "success" : "terminal",
                    attempts: PC,
                    elapsedTimeMs: CC.options.getNow() - oC,
                    failure: "success" === aC.kind ? void 0 : aC.failure
                  }
                }
              }
            }));
            return function(CC) {
              return lC.apply(this, arguments)
            }
          }(),
          release: () => {
            lC || (lC = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const CC = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const DC of CC) DC.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((lC, oC) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const DC = () => {
                this.inProgress--, this.runNextAttempt()
              };
              CC().then((CC => {
                DC(), lC(CC)
              }), (CC => {
                DC(), oC(CC)
              }))
            },
            isRedelivery: DC
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const CC = this.options.getNow(),
            DC = this.attemptQueue.findIndex((DC => {
              let {
                isRedelivery: lC
              } = DC;
              return this.unloading || !lC || CC >= this.nextSendAt
            }));
          if (DC < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - CC)));
          const [lC] = this.attemptQueue.splice(DC, 1);
          lC.isRedelivery && !this.unloading && (this.nextSendAt = CC + 1), lC.run()
        }
      }
      waitForTurn(CC, DC) {
        const lC = Math.min(DC * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((DC => {
          this.waiting.push({
            sequence: CC,
            readyAt: this.options.getNow() + lC,
            resolve: DC
          }), this.waiting.sort(((CC, DC) => CC.readyAt === DC.readyAt ? CC.sequence - DC.sequence : CC.readyAt - DC.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const CC = this.waiting[0],
          DC = CC.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const DC = this.waiting.indexOf(CC);
          DC >= 0 && this.waiting.splice(DC, 1), CC.resolve(!1), this.scheduleNext()
        }), Math.max(0, DC - this.options.getNow()))
      }
    };

    function kP(CC, DC) {
      if (null == CC) return {};
      var lC, oC, aC = function(CC, DC) {
        if (null == CC) return {};
        var lC = {};
        for (var oC in CC)
          if ({}.hasOwnProperty.call(CC, oC)) {
            if (DC.includes(oC)) continue;
            lC[oC] = CC[oC]
          } return lC
      }(CC, DC);
      if (Object.getOwnPropertySymbols) {
        var PC = Object.getOwnPropertySymbols(CC);
        for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.includes(lC) || {}.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
      }
      return aC
    }

    function QP(CC) {
      const {
        size: DC,
        concurrency: lC
      } = CC, oC = [];
      let aC = 0;
      const PC = () => {
        if (aC < lC && oC.length) {
          const {
            producer: CC,
            resolve: DC,
            reject: lC
          } = oC.shift();
          aC++, CC().then((CC => {
            aC--, PC(), DC(CC)
          }), (CC => {
            aC--, PC(), lC(CC)
          }))
        }
      };
      return {
        add: CC => {
          if (oC.length + aC >= DC) throw new Error("Task buffer full");
          return new Promise(((DC, lC) => {
            oC.push({
              producer: CC,
              resolve: DC,
              reject: lC
            }), PC()
          }))
        }
      }
    }
    const rP = ["headers"],
      yP = ["keepalive", "signal"],
      iP = new Set([408, 425, 429, 500, 502, 503, 504]),
      XP = new Set([429, 503]);
    let RP = 0,
      EP = 0;
    var xP = class extends Error {};
    var nP = class extends pa {
      constructor(CC) {
        var DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC;
        super(), this.options = CC, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ll, this.pendingCustomSends = 0, this.getNow = null !== (DC = CC.getNow) && void 0 !== DC ? DC : Date.now, this.requestTimeoutMs = null !== (lC = CC.requestTimeoutMs) && void 0 !== lC ? lC : 1e4, this.compressionEnabled = null !== (oC = CC.requestCompression) && void 0 !== oC && oC && "undefined" !== typeof CompressionStream, CC.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new hP({
          bufferSize: null !== (aC = CC.bufferSize) && void 0 !== aC ? aC : 30,
          concurrency: null !== (PC = CC.concurrency) && void 0 !== PC ? PC : 5,
          retry: {
            maxAttempts: null !== (AC = null === (KC = CC.retry) || void 0 === KC ? void 0 : KC.maxAttempts) && void 0 !== AC ? AC : 3,
            initialBackoffMs: null !== (LC = null !== (vC = null === (bC = CC.retry) || void 0 === bC ? void 0 : bC.initialBackoffMs) && void 0 !== vC ? vC : CC.defaultRateLimitBackoffMs) && void 0 !== LC ? LC : 1e3,
            maxBackoffMs: null !== (cC = null === (hC = CC.retry) || void 0 === hC ? void 0 : hC.maxBackoffMs) && void 0 !== cC ? cC : 3e4,
            backoffMultiplier: null !== (kC = null === (QC = CC.retry) || void 0 === QC ? void 0 : QC.backoffMultiplier) && void 0 !== kC ? kC : 2
          },
          getNow: this.getNow,
          getRandom: null !== (rC = CC.getRandom) && void 0 !== rC ? rC : Math.random,
          onRetry: (CC, DC) => {
            this.logDebug(`Retrying failed request after ${CC}ms. Attempt ${DC}.`)
          }
        }), this.customPromiseBuffer = QP({
          size: null !== (yC = CC.bufferSize) && void 0 !== yC ? yC : 30,
          concurrency: null !== (iC = CC.concurrency) && void 0 !== iC ? iC : 5
        }), this.defaultPromiseBuffer = {
          add: CC => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(CC);
            const DC = this.deliveryQueue.reserve();
            if (!DC) throw new Error("Task buffer full");
            return this.runBufferedTask(DC, CC)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (CC => {
          CC.persisted && this.deliveryQueue.resume()
        })))
      }
      send(CC) {
        var DC = this;
        return fo((function*() {
          const lC = DC.promiseBuffer;
          if (lC !== DC.defaultPromiseBuffer || lC.add !== DC.defaultBufferAdd) {
            DC.pendingCustomSends++;
            try {
              yield lC.add((() => DC.deliver(CC)))
            } catch (oC) {
              DC.logError("Permanent delivery failure", {
                error: oC,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              DC.pendingCustomSends--
            }
          } else yield DC.deliver(CC)
        }))()
      }
      runBufferedTask(CC, DC) {
        return fo((function*() {
          let lC;
          try {
            return yield CC.deliver(fo((function*() {
              return lC = yield DC(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), lC
          } finally {
            CC.release()
          }
        }))()
      }
      deliver(CC) {
        var DC = this;
        return fo((function*() {
          const lC = DC.deliveryQueue.reserve();
          if (lC) try {
            const oC = yield DC.prepareRequest(CC), aC = yield lC.deliver(((CC, lC) => DC.performAttempt(oC, CC, lC)));
            "terminal" === aC.kind && DC.logError("retries-exhausted" === aC.reason ? "Delivery retries exhausted" : "Permanent delivery failure", bD(bD({}, aC.failure), {}, {
              reason: aC.reason,
              attempts: aC.attempts,
              elapsedTimeMs: aC.elapsedTimeMs
            }))
          } catch (oC) {
            DC.logError("Permanent delivery failure", {
              error: oC,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            lC.release()
          } else DC.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var CC;
        return [this.options.url].concat(null !== (CC = this.config.ignoreUrls) && void 0 !== CC ? CC : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(CC) {
        var DC = this;
        return fo((function*() {
          var lC, oC;
          const aC = oP(CC),
            PC = null === (lC = aC.meta.session) || void 0 === lC ? void 0 : lC.id,
            AC = JSON.stringify(aC),
            KC = null !== (oC = DC.options.requestOptions) && void 0 !== oC ? oC : {},
            {
              headers: LC = {}
            } = KC,
            vC = kP(KC, rP),
            {
              keepalive: bC,
              signal: cC
            } = vC,
            hC = kP(vC, yP),
            kC = {};
          for (const [CC, DC] of Object.entries(LC)) kC[CC] = "function" === typeof DC ? yield DC(): DC;
          let QC = AC,
            rC = function(CC) {
              return "undefined" === typeof TextEncoder ? CC.length : (new TextEncoder).encode(CC).byteLength
            }(AC);
          const yC = {};
          return DC.compressionEnabled && (QC = yield DC.compress(AC), rC = QC.size, yC["Content-Encoding"] = "gzip"), {
            bodySize: rC,
            sessionId: PC,
            requestInit: bD({
              method: "POST",
              headers: bD(bD(bD(bD(bD({
                "Content-Type": "application/json"
              }, yC), kC), DC.options.apiKey ? {
                "x-api-key": DC.options.apiKey
              } : {}), PC ? {
                "x-faro-session-id": PC
              } : {}), {}, {
                "Idempotency-Key": iD(20)
              }),
              body: QC
            }, hC)
          }
        }))()
      }
      performAttempt(CC, DC, lC) {
        var oC = this;
        return fo((function*() {
          var aC;
          const PC = null === (aC = oC.options.requestOptions) || void 0 === aC ? void 0 : aC.signal;
          if (null === PC || void 0 === PC ? void 0 : PC.aborted) return {
            kind: "terminal",
            failure: {
              error: PC.reason
            },
            attemptsMade: 0
          };
          let AC = 0;
          try {
            var KC;
            const aC = yield oC.fetchWithKeepaliveFallback(CC.requestInit, CC.bodySize, !!lC || (null === (KC = oC.options.requestOptions) || void 0 === KC ? void 0 : KC.keepalive), DC, (() => AC++));
            if (oC.handleResponse(aC, CC.sessionId), aC.status >= 200 && aC.status < 300) return {
              kind: "success",
              attemptsMade: AC
            };
            const PC = {
              status: aC.status
            };
            return !iP.has(aC.status) || lC ? {
              kind: "terminal",
              failure: PC,
              attemptsMade: AC
            } : {
              kind: "retry",
              failure: PC,
              attemptsMade: AC,
              retryAfterMs: XP.has(aC.status) ? oC.getRetryAfterDelayMs(aC) : void 0
            }
          } catch (LC) {
            const CC = {
              error: LC
            };
            return (null === PC || void 0 === PC ? void 0 : PC.aborted) || !oC.isFetchNetworkError(LC) || lC ? {
              kind: "terminal",
              failure: CC,
              attemptsMade: AC
            } : {
              kind: "retry",
              failure: CC,
              attemptsMade: AC
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(CC, DC, lC, oC, aC) {
        var PC = this;
        return fo((function*() {
          const AC = PC.getNow(),
            KC = PC.reserveKeepalive(DC, lC);
          try {
            return yield PC.fetchWithTimeout(bD(bD({}, CC), {}, {
              keepalive: KC.keepalive
            }), PC.requestTimeoutMs, aC)
          } catch (vC) {
            var LC;
            if (KC.keepalive && oC > 1 && PC.isFetchNetworkError(vC) && !(vC instanceof xP) && !(null === (LC = PC.options.requestOptions) || void 0 === LC || null === (LC = LC.signal) || void 0 === LC ? void 0 : LC.aborted)) {
              PC.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const DC = PC.requestTimeoutMs - (PC.getNow() - AC);
              return PC.fetchWithTimeout(bD(bD({}, CC), {}, {
                keepalive: !1
              }), DC, aC)
            }
            throw vC
          } finally {
            KC.release()
          }
        }))()
      }
      fetchWithTimeout(CC, DC, lC) {
        var oC = this;
        return fo((function*() {
          var aC;
          const PC = null === (aC = oC.options.requestOptions) || void 0 === aC ? void 0 : aC.signal;
          if (oC.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return lC(), fetch(oC.options.url, bD(bD({}, CC), {}, {
            signal: PC
          }));
          if (DC <= 0) throw new xP("Request timed out");
          const AC = new AbortController,
            KC = () => AC.abort(null === PC || void 0 === PC ? void 0 : PC.reason);
          null === PC || void 0 === PC || PC.addEventListener("abort", KC, {
            once: !0
          });
          let LC = !1;
          const vC = setTimeout((() => {
            LC = !0, AC.abort()
          }), DC);
          try {
            return lC(), yield fetch(oC.options.url, bD(bD({}, CC), {}, {
              signal: AC.signal
            }))
          } catch (bC) {
            if (LC && !(null === PC || void 0 === PC ? void 0 : PC.aborted)) throw new xP("Request timed out");
            throw bC
          } finally {
            clearTimeout(vC), null === PC || void 0 === PC || PC.removeEventListener("abort", KC)
          }
        }))()
      }
      getRetryAfterDelayMs(CC) {
        const DC = CC.headers.get("Retry-After");
        if (!DC) return;
        if (/^\d+$/.test(DC)) {
          const CC = 1e3 * Number(DC);
          return Number.isFinite(CC) ? CC : Number.POSITIVE_INFINITY
        }
        const lC = this.getNow(),
          oC = function(CC, DC) {
            const lC = PP.exec(CC);
            if (lC) {
              const [, CC, DC, oC, aC, PC, AC, KC] = lC;
              return cP({
                weekday: LP.indexOf(CC),
                day: Number(DC),
                month: bP.indexOf(oC),
                year: Number(aC),
                hour: Number(PC),
                minute: Number(AC),
                second: Number(KC)
              })
            }
            const oC = AP.exec(CC);
            if (oC) {
              const [, CC, lC, AC, KC, LC, vC, bC] = oC, cC = new Date(DC);
              if (Number.isNaN(cC.getTime())) return;
              const hC = cC.getUTCFullYear();
              let kC = 100 * Math.floor(hC / 100) + Number(KC);
              kC < hC && (kC += 100);
              const QC = bP.indexOf(AC),
                rC = {
                  month: QC,
                  day: Number(lC),
                  hour: Number(LC),
                  minute: Number(vC),
                  second: Number(bC),
                  millisecond: 0
                },
                yC = {
                  month: cC.getUTCMonth(),
                  day: cC.getUTCDate(),
                  hour: cC.getUTCHours(),
                  minute: cC.getUTCMinutes(),
                  second: cC.getUTCSeconds(),
                  millisecond: cC.getUTCMilliseconds()
                };
              return (kC > hC + 50 || kC === hC + 50 && (PC = yC, ((aC = rC).month - PC.month || aC.day - PC.day || aC.hour - PC.hour || aC.minute - PC.minute || aC.second - PC.second || aC.millisecond - PC.millisecond) > 0)) && (kC -= 100), cP({
                weekday: vP.indexOf(CC),
                day: Number(lC),
                month: QC,
                year: kC,
                hour: Number(LC),
                minute: Number(vC),
                second: Number(bC)
              })
            }
            var aC, PC;
            const AC = KP.exec(CC);
            if (!AC) return;
            const [, KC, LC, vC, bC, cC, hC, kC, QC] = AC;
            return cP({
              weekday: LP.indexOf(KC),
              day: Number(null !== vC && void 0 !== vC ? vC : bC),
              month: bP.indexOf(LC),
              year: Number(QC),
              hour: Number(cC),
              minute: Number(hC),
              second: Number(kC)
            })
          }(DC, lC);
        return null == oC ? void 0 : Math.max(0, oC - lC)
      }
      reserveKeepalive(CC, DC) {
        if (!1 === DC || CC > 6e4 || RP + CC > 6e4 || EP >= 9) return {
          keepalive: !1,
          release: HD
        };
        RP += CC, EP++;
        let lC = !1;
        return {
          keepalive: !0,
          release: () => {
            lC || (lC = !0, RP -= CC, EP--)
          }
        }
      }
      handleResponse(CC, DC) {
        202 === CC.status && "invalid" === CC.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), DC), CC.text().catch(HD)
      }
      isFetchNetworkError(CC) {
        return CC instanceof TypeError || CC instanceof xP || CC instanceof DOMException && "AbortError" === CC.name
      }
      compress(CC) {
        return fo((function*() {
          const DC = [],
            lC = new ReadableStream({
              start(DC) {
                DC.enqueue((new TextEncoder).encode(CC)), DC.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: CC,
              value: oC
            } = yield lC.read();
            if (CC) return new Blob(DC);
            DC.push(oC)
          }
        }))()
      }
      extendFaroSession(CC, DC, lC) {
        var oC, aC;
        const PC = CC.sessionTracking;
        if (!(null === PC || void 0 === PC ? void 0 : PC.enabled)) return void DC("Session expired.");
        const {
          fetchUserSession: AC,
          storeUserSession: KC
        } = VD(PC), LC = null === (oC = this.metas.value.session) || void 0 === oC ? void 0 : oC.id, vC = null === (aC = AC()) || void 0 === aC ? void 0 : aC.sessionId;
        lC && lC === LC && lC === vC ? (ZD({
          fetchUserSession: AC,
          storeUserSession: KC
        })({
          forceSessionExtend: !0
        }), DC("Session expired; created new session.")) : DC("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const wP = () => {
      const CC = window.k6;
      return {
        k6: bD({
          isK6Browser: !0
        }, (null === CC || void 0 === CC ? void 0 : CC.testRunId) && {
          testRunId: null === CC || void 0 === CC ? void 0 : CC.testRunId
        })
      }
    };
    let uP, jP;

    function SP() {
      let {
        generatePageId: CC,
        initialPageMeta: DC
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const lC = location.href;
        return sC(CC) && uP !== lC && (uP = lC, jP = CC(location)), {
          page: bD(bD({
            url: lC
          }, jP ? {
            id: jP
          } : {}), DC)
        }
      }
    }

    function BP() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pD,
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const lC = mD;
      return DC > 0 && (lC.error = DC >= 1 ? function() {
        for (var DC = arguments.length, oC = new Array(DC), aC = 0; aC < DC; aC++) oC[aC] = arguments[aC];
        CC.error(`${lC.prefix}\n`, ...oC)
      } : HD, lC.warn = DC >= 2 ? function() {
        for (var DC = arguments.length, oC = new Array(DC), aC = 0; aC < DC; aC++) oC[aC] = arguments[aC];
        CC.warn(`${lC.prefix}\n`, ...oC)
      } : HD, lC.info = DC >= 3 ? function() {
        for (var DC = arguments.length, oC = new Array(DC), aC = 0; aC < DC; aC++) oC[aC] = arguments[aC];
        CC.info(`${lC.prefix}\n`, ...oC)
      } : HD, lC.debug = DC >= 4 ? function() {
        for (var DC = arguments.length, oC = new Array(DC), aC = 0; aC < DC; aC++) oC[aC] = arguments[aC];
        CC.debug(`${lC.prefix}\n`, ...oC)
      } : HD), lC
    }
    const sP = "faro",
      ZP = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      UP = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function TP(CC) {
      var DC, lC, aC, PC, AC, KC;
      const LC = [],
        bC = BP(CC.unpatchedConsole, CC.internalLoggerLevel);
      CC.transports ? ((CC.url || CC.apiKey) && bC.error('if "transports" is defined, "url" and "apiKey" should not be defined'), LC.push(...CC.transports)) : CC.url ? LC.push(new nP({
        url: CC.url,
        apiKey: CC.apiKey,
        requestCompression: CC.requestCompression
      })) : bC.error('either "url" or "transports" must be defined');
      const {
        dedupe: cC = !0,
        eventDomain: hC = oC,
        globalObjectKey: kC = sP,
        instrumentations: QC = Ha(),
        internalLoggerLevel: rC = fD,
        isolate: yC = !1,
        logArgsSerializer: iC = Ul,
        metas: XC = MP(CC),
        paused: RC = !1,
        preventGlobalExposure: EC = !1,
        unpatchedConsole: xC = pD,
        url: nC,
        experimental: wC
      } = CC, uC = kP(CC, UP), jC = null !== (DC = null === wC || void 0 === wC ? void 0 : wC.trackNavigation) && void 0 !== DC && DC, SC = {
        dataAttributeName: po(null !== (lC = null === (aC = CC.userActionsInstrumentation) || void 0 === aC ? void 0 : aC.dataAttributeName) && void 0 !== lC ? lC : zo),
        excludeItem: null === (PC = CC.userActionsInstrumentation) || void 0 === PC ? void 0 : PC.excludeItem,
        initialActivityTimeout: Ca(null === (AC = CC.userActionsInstrumentation) || void 0 === AC ? void 0 : AC.initialActivityTimeout, 100, (CC => bC.warn(CC)))
      };
      return bD(bD({}, uC), {}, {
        batching: bD(bD({}, ZP), CC.batching),
        dedupe: cC,
        globalObjectKey: kC,
        instrumentations: dP(QC, CC),
        internalLoggerLevel: rC,
        isolate: yC,
        logArgsSerializer: iC,
        metas: XC,
        parseStacktrace: rl,
        paused: RC,
        preventGlobalExposure: EC,
        transports: LC,
        unpatchedConsole: xC,
        eventDomain: hC,
        ignoreUrls: [...null !== (KC = CC.ignoreUrls) && void 0 !== KC ? KC : [], ...nC ? [nC] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: bD(bD(bD({}, vC), CC.sessionTracking), IP({
          trackGeolocation: CC.trackGeolocation,
          sessionTracking: CC.sessionTracking
        })),
        userActionsInstrumentation: SC,
        experimental: {
          trackNavigation: jC
        }
      })
    }

    function dP(CC, DC) {
      let {
        experimental: lC
      } = DC;
      var oC;
      const aC = null !== (oC = null === lC || void 0 === lC ? void 0 : lC.trackNavigation) && void 0 !== oC && oC;
      return CC.filter((CC => !("@grafana/faro-web-sdk:instrumentation-navigation" === CC.name && !aC)))
    }

    function MP(CC) {
      var DC, lC, oC;
      const {
        page: aC,
        generatePageId: PC
      } = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.pageTracking) && void 0 !== DC ? DC : {}, AC = [ga, za, SP({
        generatePageId: PC,
        initialPageMeta: aC
      }), ...null !== (lC = CC.metas) && void 0 !== lC ? lC : [], Na];
      return BC(null === (oC = window) || void 0 === oC ? void 0 : oC.k6) ? [...AC, wP] : AC
    }

    function IP(CC) {
      let {
        trackGeolocation: DC,
        sessionTracking: lC
      } = CC;
      var oC;
      const aC = {};
      return jC(DC) && (aC.geoLocationTrackingEnabled = DC), fC(aC) ? {} : {
        session: bD(bD({}, null !== (oC = null === lC || void 0 === lC ? void 0 : lC.session) && void 0 !== oC ? oC : {}), {}, {
          overrides: aC
        })
      }
    }
    const eP = new WeakSet;

    function qP(CC) {
      return eP.add(CC), CC
    }

    function tP(CC, DC) {
      if (CC.capture) return qP(CC.capture(DC));
      const lC = qP(CC.value);
      return null === DC || void 0 === DC || DC(), lC
    }

    function FP(CC) {
      const DC = `__faroBundleId_${CC}`,
        lC = null === bC || void 0 === bC ? void 0 : bC[DC];
      if ("string" === typeof lC && "" !== lC) return lC;
      const oC = "undefined" !== typeof window ? window[DC] : void 0;
      return "string" === typeof oC && "" !== oC ? oC : void 0
    }

    function JP(CC) {
      var DC, lC;
      const oC = CC.config.app.name,
        aC = oC ? function(CC) {
          return null === bC || void 0 === bC ? void 0 : bC[`__faroGitHash_${CC}`]
        }(oC) : void 0,
        PC = {
          sdk: {
            version: ll,
            name: "faro"
          },
          app: ND({
            bundleId: oC && FP(oC)
          }, void 0 !== aC ? {
            gitHash: aC
          } : {})
        },
        AC = null === (DC = CC.config.sessionTracking) || void 0 === DC ? void 0 : DC.session;
      AC && CC.api.setSession(AC), CC.config.app && (PC.app = ND(ND({}, CC.config.app), PC.app)), CC.config.user && (PC.user = CC.config.user), CC.config.view && (PC.view = CC.config.view), CC.metas.add(PC, ...null !== (lC = CC.config.metas) && void 0 !== lC ? lC : [])
    }
    var OP = class {
      constructor(CC, DC) {
        var lC, oC;
        this.signalBuffer = [], this.itemLimit = null !== (lC = null === DC || void 0 === DC ? void 0 : DC.itemLimit) && void 0 !== lC ? lC : 50, this.sendTimeout = null !== (oC = null === DC || void 0 === DC ? void 0 : DC.sendTimeout) && void 0 !== oC ? oC : 250, this.paused = (null === DC || void 0 === DC ? void 0 : DC.paused) || !1, this.sendFn = CC, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(CC) {
        this.paused || (this.signalBuffer.push(CC), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(CC) {
        const DC = new Map;
        return CC.forEach((CC => {
          const lC = JSON.stringify(CC.meta);
          let oC = DC.get(lC);
          oC = void 0 === oC ? [CC] : [...oC, CC], DC.set(lC, oC)
        })), Array.from(DC.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const CC = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(CC).forEach(this.sendFn)
        } catch (DC) {
          throw this.signalBuffer = [...CC, ...this.signalBuffer], this.trimBufferToLimit(), DC
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function VP(CC, DC, lC, oC) {
      var aC;
      DC.debug("Initializing transports");
      const PC = [];
      let AC = [];
      const KC = CC => {
        let DC = CC;
        for (const oC of AC) {
          const CC = DC.map(oC).filter(Boolean);
          if (0 === CC.length) return [];
          DC = HP(CC, lC)
        }
        return DC
      };
      let LC;
      (null === (aC = lC.batching) || void 0 === aC ? void 0 : aC.enabled) && (LC = new OP((CC => {
        const lC = KC(CC);
        if (0 !== lC.length)
          for (const oC of PC) DC.debug(`Transporting item using ${oC.name}\n`, lC), oC.isBatched() && oC.send(lC)
      }), {
        sendTimeout: lC.batching.sendTimeout,
        itemLimit: lC.batching.itemLimit,
        paused: lC.paused
      }));
      return {
        add: function() {
          DC.debug("Adding transports");
          for (var aC = arguments.length, AC = new Array(aC), KC = 0; KC < aC; KC++) AC[KC] = arguments[KC];
          AC.forEach((aC => {
            DC.debug(`Adding "${aC.name}" transport`), PC.some((CC => CC === aC)) ? DC.warn(`Transport ${aC.name} is already added`) : (aC.unpatchedConsole = CC, aC.internalLogger = DC, aC.config = lC, aC.metas = oC, PC.push(aC))
          }))
        },
        addBeforeSendHooks: function() {
          DC.debug("Adding beforeSendHooks\n", AC);
          for (var CC = arguments.length, lC = new Array(CC), oC = 0; oC < CC; oC++) lC[oC] = arguments[oC];
          lC.forEach((CC => {
            CC && AC.push(CC)
          }))
        },
        getBeforeSendHooks: () => [...AC],
        execute: CC => {
          var aC;
          if (!lC.paused && JD(oC).shouldCapture()) {
            if (cC = CC.meta, !eP.has(cC)) {
              var AC, vC, bC;
              const DC = null === (AC = oC.value.session) || void 0 === AC ? void 0 : AC.id,
                aC = tP(oC);
              if (lC.paused) return;
              const PC = ND({}, CC.meta);
              (null === (vC = PC.session) || void 0 === vC ? void 0 : vC.id) === DC && (null === (bC = aC.session) || void 0 === bC ? void 0 : bC.id) !== DC && (void 0 === aC.session ? delete PC.session : PC.session = aC.session), CC = ND(ND({}, CC), {}, {
                meta: qP(PC)
              })
            }
            var cC;
            (null === (aC = lC.batching) || void 0 === aC ? void 0 : aC.enabled) && (null === LC || void 0 === LC || LC.addItem(CC)), (CC => {
              var oC;
              if ((null === (oC = lC.batching) || void 0 === oC ? void 0 : oC.enabled) && PC.every((CC => CC.isBatched()))) return;
              const [aC] = KC([CC]);
              if (void 0 !== aC)
                for (const KC of PC) {
                  var AC;
                  DC.debug(`Transporting item using ${KC.name}\n`, aC), KC.isBatched() ? (null === (AC = lC.batching) || void 0 === AC ? void 0 : AC.enabled) || KC.send([aC]) : KC.send(aC)
                }
            })(CC)
          }
        },
        isPaused: () => lC.paused,
        pause: () => {
          DC.debug("Pausing transports"), null === LC || void 0 === LC || LC.pause(), lC.paused = !0
        },
        remove: function() {
          DC.debug("Removing transports");
          for (var CC = arguments.length, lC = new Array(CC), oC = 0; oC < CC; oC++) lC[oC] = arguments[oC];
          lC.forEach((CC => {
            DC.debug(`Removing "${CC.name}" transport`);
            const lC = PC.indexOf(CC); - 1 !== lC ? PC.splice(lC, 1) : DC.warn(`Transport "${CC.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var CC = arguments.length, lC = new Array(CC), oC = 0; oC < CC; oC++) lC[oC] = arguments[oC];
          DC.debug("Removing beforeSendHooks"), AC = AC.filter((CC => !lC.includes(CC)))
        },
        get transports() {
          return [...PC]
        },
        unpause: () => {
          DC.debug("Unpausing transports"), null === LC || void 0 === LC || LC.start(), lC.paused = !1
        }
      }
    }

    function HP(CC, DC) {
      if (DC.preserveOriginalError)
        for (const lC of CC) "exception" === lC.type && delete lC.payload.originalError;
      return CC
    }
    let WP = pD;

    function mP(CC) {
      var DC;
      return WP = null !== (DC = CC.unpatchedConsole) && void 0 !== DC ? DC : WP, WP
    }
    let fP, GP = mD;

    function gP(CC, DC) {
      return GP = BP(CC, DC.internalLoggerLevel), GP
    }

    function zP(CC) {
      let {
        internalLogger: DC,
        config: lC,
        metas: oC,
        transports: aC,
        tracesApi: PC,
        userActionsApi: AC
      } = CC;
      var KC;
      DC.debug("Initializing exceptions API");
      let LC = null;
      fP = null !== (KC = lC.parseStacktrace) && void 0 !== KC ? KC : fP;
      const vC = CC => {
          DC.debug("Changing stacktrace parser"), fP = null !== CC && void 0 !== CC ? CC : fP
        },
        {
          ignoreErrors: bC = [],
          preserveOriginalError: cC
        } = lC;
      return vC(lC.parseStacktrace), {
        changeStacktraceParser: vC,
        getStacktraceParser: () => fP,
        pushError: function(CC) {
          let {
            skipDedupe: KC,
            stackFrames: vC,
            type: hC,
            context: kC,
            spanContext: QC,
            timestampOverwriteMs: rC,
            originalError: yC,
            fingerprint: iC,
            fatal: XC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(CC, DC) {
              const {
                message: lC,
                name: oC,
                stack: aC
              } = DC;
              return PC = CC, AC = lC + " " + oC + " " + aC, PC.some((CC => nC(CC) ? AC.includes(CC) : !!AC.match(CC)));
              var PC, AC
            }(bC, null !== yC && void 0 !== yC ? yC : CC)) try {
            var RC, EC;
            if (!JD(oC).shouldCapture()) return;
            const bC = eD(ND(ND({}, function(CC) {
                let DC = CC.cause;
                qC(DC) ? DC = CC.cause.toString() : null !== DC && (BC(CC.cause) || ZC(CC.cause)) ? DC = ID(CC.cause) : null != DC && (DC = CC.cause.toString());
                return null == DC ? {} : {
                  cause: DC
                }
              }(null !== yC && void 0 !== yC ? yC : CC)), null !== kC && void 0 !== kC ? kC : {})),
              nC = ND(ND(ND(ND({
                type: hC || CC.name || "Error",
                value: CC.message,
                timestamp: rC ? rD(rC) : QD(),
                trace: QC ? {
                  trace_id: QC.traceId,
                  span_id: QC.spanId
                } : PC.getTraceContext()
              }, fC(bC) ? {} : {
                context: bC
              }), cC ? {
                originalError: yC
              } : {}), iC ? {
                fingerprint: iC
              } : {}), void 0 !== XC ? {
                fatal: XC
              } : {});
            vC = null !== (RC = vC) && void 0 !== RC ? RC : CC.stack ? null === fP || void 0 === fP ? void 0 : fP(CC).frames : void 0, (null === vC || void 0 === vC ? void 0 : vC.length) && (nC.stacktrace = {
              frames: vC
            });
            const wC = {
              type: nC.type,
              value: nC.value,
              stacktrace: nC.stacktrace,
              context: nC.context,
              fingerprint: nC.fingerprint,
              fatal: null !== (EC = nC.fatal) && void 0 !== EC && EC
            };
            if (!KC && lC.dedupe && !xC(LC) && XD(wC, LC)) return void DC.debug("Skipping error push because it is the same as the last one\n", nC);
            const uC = LC,
              jC = tP(oC);
            if (LC !== uC && !KC && lC.dedupe && XD(wC, LC)) return;
            LC = wC;
            const SC = {
              meta: jC,
              payload: nC,
              type: "exception"
            };
            DC.debug("Pushing exception\n", SC), ua(AC.getActiveUserAction(), SC) || aC.execute(SC)
          } catch (wC) {
            DC.error("Error pushing event", wC)
          }
        }
      }
    }

    function YP(CC, DC, lC, oC, aC) {
      DC.debug("Initializing API");
      let PC = null;
      const AC = function(CC) {
          let {
            transports: DC,
            internalLogger: lC,
            config: oC,
            pushEvent: aC
          } = CC;
          var PC;
          const AC = null === (PC = oC.userActionsInstrumentation) || void 0 === PC ? void 0 : PC.excludeItem;
          let KC;
          const LC = () => KC;
          return {
            startUserAction: (CC, oC, PC) => {
              if (void 0 === LC()) {
                const lC = new na({
                  name: CC,
                  transports: DC,
                  attributes: oC,
                  trigger: (null === PC || void 0 === PC ? void 0 : PC.triggerName) || "faroApiCall",
                  importance: (null === PC || void 0 === PC ? void 0 : PC.importance) || Ea.Normal,
                  trackUserActionsExcludeItem: AC,
                  pushEvent: aC
                });
                return lC.filter((CC => [3, 2].includes(CC))).first().subscribe((() => {
                  KC = void 0
                })), wa.notify({
                  type: Ra,
                  userAction: lC,
                  initialActivityTimeout: null === PC || void 0 === PC ? void 0 : PC.initialActivityTimeout
                }), KC = lC, KC
              }
              lC.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: LC
          }
        }({
          transports: aC,
          config: lC,
          internalLogger: DC,
          pushEvent: (CC, lC, oC, aC) => {
            PC ? PC(CC, lC, oC, aC) : DC.warn("pushEventImpl is not initialized. Event dropped:", {
              name: CC,
              attributes: lC,
              domain: oC,
              options: aC
            })
          }
        }),
        KC = function(CC, DC, lC, oC, aC) {
          let PC;
          return DC.debug("Initializing traces API"), {
            getOTEL: () => PC,
            getTraceContext: () => {
              const CC = null === PC || void 0 === PC ? void 0 : PC.trace.getSpanContext(PC.context.active());
              return CC ? {
                trace_id: CC.traceId,
                span_id: CC.spanId
              } : void 0
            },
            initOTEL: (CC, lC) => {
              DC.debug("Initializing OpenTelemetry"), PC = {
                trace: CC,
                context: lC
              }
            },
            isOTELInitialized: () => !!PC,
            pushTraces: CC => {
              try {
                if (!JD(oC).shouldCapture()) return;
                const lC = {
                  type: "trace",
                  payload: CC,
                  meta: tP(oC)
                };
                DC.debug("Pushing trace\n", lC), aC.execute(lC)
              } catch (lC) {
                DC.error("Error pushing trace\n", lC)
              }
            }
          }
        }(0, DC, 0, oC, aC),
        LC = {
          unpatchedConsole: CC,
          internalLogger: DC,
          userActionsApi: AC,
          config: lC,
          metas: oC,
          transports: aC,
          tracesApi: KC
        },
        vC = function(CC) {
          let {
            internalLogger: DC,
            config: lC,
            metas: oC,
            transports: aC,
            tracesApi: PC,
            userActionsApi: AC
          } = CC, KC = null;
          return {
            pushEvent: function(CC, LC, vC) {
              let {
                skipDedupe: bC,
                spanContext: cC,
                timestampOverwriteMs: hC,
                customPayloadTransformer: kC = CC => CC
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!JD(oC).shouldCapture()) return;
                const QC = eD(LC),
                  rC = kC({
                    name: CC,
                    domain: null !== vC && void 0 !== vC ? vC : lC.eventDomain,
                    attributes: fC(QC) ? void 0 : QC,
                    timestamp: hC ? rD(hC) : QD(),
                    trace: cC ? {
                      trace_id: cC.traceId,
                      span_id: cC.spanId
                    } : PC.getTraceContext()
                  }),
                  yC = {
                    name: rC.name,
                    attributes: rC.attributes,
                    domain: rC.domain
                  };
                if (!bC && lC.dedupe && !xC(KC) && XD(yC, KC)) return void DC.debug("Skipping event push because it is the same as the last one\n", rC);
                const iC = KC,
                  XC = tP(oC);
                if (KC !== iC && !bC && lC.dedupe && XD(yC, KC)) return;
                KC = yC;
                const RC = {
                  meta: XC,
                  payload: rC,
                  type: "event"
                };
                DC.debug("Pushing event\n", RC), ua(AC.getActiveUserAction(), RC) || aC.execute(RC)
              } catch (QC) {
                DC.error("Error pushing event", QC)
              }
            }
          }
        }(LC);
      return PC = vC.pushEvent, ND(ND(ND(ND(ND(ND(ND({}, KC), zP(LC)), function(CC) {
        let DC, lC, oC, aC, {
          internalLogger: PC,
          metas: AC
        } = CC;
        PC.debug("Initializing meta API");
        const KC = CC => {
            lC && AC.remove(lC), lC = {
              user: CC
            }, AC.add(lC)
          },
          LC = (CC, lC) => {
            var oC;
            const aC = null === lC || void 0 === lC ? void 0 : lC.overrides,
              PC = aC ? {
                overrides: ND(ND({}, null === DC || void 0 === DC || null === (oC = DC.session) || void 0 === oC ? void 0 : oC.overrides), aC)
              } : {};
            DC && AC.remove(DC), DC = {
              session: ND(ND({}, fC(CC) ? void 0 : CC), PC)
            }, AC.add(DC)
          },
          vC = (CC, DC) => {
            JD(AC).notifySessionUpdate({
              type: "replace",
              session: CC,
              overrides: null === DC || void 0 === DC ? void 0 : DC.overrides
            }), LC(CC, DC)
          },
          bC = () => AC.value.session,
          cC = () => AC.value.page;
        return {
          setUser: KC,
          resetUser: KC,
          setSession: vC,
          resetSession: vC,
          getSession: bC,
          setView: (CC, DC) => {
            var lC;
            if ((null === DC || void 0 === DC ? void 0 : DC.overrides) && (JD(AC).notifySessionUpdate({
                type: "overrides",
                overrides: DC.overrides
              }), LC(bC(), {
                overrides: DC.overrides
              })), (null === oC || void 0 === oC || null === (lC = oC.view) || void 0 === lC ? void 0 : lC.name) === (null === CC || void 0 === CC ? void 0 : CC.name)) return;
            const aC = oC;
            oC = {
              view: CC
            }, AC.add(oC), aC && AC.remove(aC)
          },
          getView: () => AC.value.view,
          setPage: CC => {
            var DC;
            const lC = nC(CC) ? ND(ND({}, null !== (DC = null === aC || void 0 === aC ? void 0 : aC.page) && void 0 !== DC ? DC : cC()), {}, {
              id: CC
            }) : CC;
            aC && AC.remove(aC), aC = {
              page: lC
            }, AC.add(aC)
          },
          getPage: cC
        }
      }(LC)), function(CC) {
        let {
          internalLogger: DC,
          config: lC,
          metas: oC,
          transports: aC,
          tracesApi: PC,
          userActionsApi: AC
        } = CC;
        var KC;
        DC.debug("Initializing logs API");
        let LC = null;
        const vC = null !== (KC = lC.logArgsSerializer) && void 0 !== KC ? KC : Ul;
        return {
          pushLog: function(CC) {
            let {
              context: KC,
              level: bC,
              skipDedupe: cC,
              spanContext: hC,
              timestampOverwriteMs: kC
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!JD(oC).shouldCapture()) return;
              const QC = eD(KC),
                rC = {
                  message: vC(CC),
                  level: null !== bC && void 0 !== bC ? bC : "log",
                  context: fC(QC) ? void 0 : QC,
                  timestamp: kC ? rD(kC) : QD(),
                  trace: hC ? {
                    trace_id: hC.traceId,
                    span_id: hC.spanId
                  } : PC.getTraceContext()
                },
                yC = {
                  message: rC.message,
                  level: rC.level,
                  context: rC.context
                };
              if (!cC && lC.dedupe && !xC(LC) && XD(yC, LC)) return void DC.debug("Skipping log push because it is the same as the last one\n", rC);
              const iC = LC,
                XC = tP(oC);
              if (LC !== iC && !cC && lC.dedupe && XD(yC, LC)) return;
              LC = yC;
              const RC = {
                type: "log",
                payload: rC,
                meta: XC
              };
              DC.debug("Pushing log\n", RC), ua(AC.getActiveUserAction(), RC) || aC.execute(RC)
            } catch (QC) {
              DC.error("Error pushing log\n", QC)
            }
          }
        }
      }(LC)), function(CC) {
        let {
          internalLogger: DC,
          config: lC,
          metas: oC,
          transports: aC,
          tracesApi: PC,
          userActionsApi: AC
        } = CC;
        DC.debug("Initializing measurements API");
        let KC = null;
        return {
          pushMeasurement: function(CC) {
            let {
              skipDedupe: LC,
              context: vC,
              spanContext: bC,
              timestampOverwriteMs: cC
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!JD(oC).shouldCapture()) return;
              const hC = eD(vC),
                kC = ND(ND({}, CC), {}, {
                  trace: bC ? {
                    trace_id: bC.traceId,
                    span_id: bC.spanId
                  } : PC.getTraceContext(),
                  timestamp: cC ? rD(cC) : QD(),
                  context: fC(hC) ? void 0 : hC
                }),
                QC = {
                  type: kC.type,
                  values: kC.values,
                  context: kC.context
                };
              if (!LC && lC.dedupe && !xC(KC) && XD(QC, KC)) return void DC.debug("Skipping measurement push because it is the same as the last one\n", kC);
              const rC = KC,
                yC = tP(oC);
              if (KC !== rC && !LC && lC.dedupe && XD(QC, KC)) return;
              KC = QC;
              const iC = {
                type: "measurement",
                payload: kC,
                meta: yC
              };
              DC.debug("Pushing measurement\n", iC), ua(AC.getActiveUserAction(), iC) || aC.execute(iC)
            } catch (hC) {
              DC.error("Error pushing measurement\n", hC)
            }
          }
        }
      }(LC)), vC), AC)
    }

    function NP(CC) {
      const DC = mP(CC),
        lC = gP(DC, CC);
      if (QC() && !CC.isolate) return void lC.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      lC.debug("Initializing");
      const oC = function(CC, DC) {
          let lC, oC = [],
            aC = [],
            PC = [],
            AC = 0,
            KC = 0;
          const LC = () => oC.reduce(((CC, DC) => Object.assign(CC, sC(DC) ? DC() : DC)), {}),
            vC = () => {
              if (aC.length) {
                const CC = LC();
                aC.forEach((DC => DC(CC)))
              }
            };
          return {
            add: function() {
              for (var CC = arguments.length, lC = new Array(CC), aC = 0; aC < CC; aC++) lC[aC] = arguments[aC];
              DC.debug("Adding metas\n", lC), oC.push(...lC), vC()
            },
            remove: function() {
              for (var CC = arguments.length, lC = new Array(CC), aC = 0; aC < CC; aC++) lC[aC] = arguments[aC];
              DC.debug("Removing metas\n", lC), oC = oC.filter((CC => !lC.includes(CC))), vC()
            },
            addListener: CC => {
              DC.debug("Adding metas listener\n", CC), aC.push(CC)
            },
            removeListener: CC => {
              DC.debug("Removing metas listener\n", CC), aC = aC.filter((DC => DC !== CC))
            },
            capture: CC => {
              var DC;
              const oC = void 0 !== lC,
                aC = null !== (DC = lC) && void 0 !== DC ? DC : PC;
              oC || (lC = aC, AC = 0, KC = aC.length);
              try {
                for (; AC < KC;) {
                  const CC = aC[AC++];
                  null === CC || void 0 === CC || CC()
                }
                const DC = qP(LC());
                return null === CC || void 0 === CC || CC(), DC
              } finally {
                oC || (lC = void 0)
              }
            },
            addCaptureListener: CC => {
              PC.push(CC)
            },
            removeCaptureListener: CC => {
              PC = PC.filter((DC => DC !== CC))
            },
            get value() {
              return LC()
            }
          }
        }(0, lC),
        aC = VP(DC, lC, CC, oC),
        PC = YP(DC, lC, CC, oC, aC),
        AC = function(CC, DC, lC, oC, aC, PC) {
          DC.debug("Initializing instrumentations");
          const AC = [];
          return {
            add: function() {
              DC.debug("Adding instrumentations");
              for (var KC = arguments.length, LC = new Array(KC), vC = 0; vC < KC; vC++) LC[vC] = arguments[vC];
              LC.forEach((KC => {
                DC.debug(`Adding "${KC.name}" instrumentation`), AC.some((CC => CC.name === KC.name)) ? DC.warn(`Instrumentation ${KC.name} is already added`) : (KC.unpatchedConsole = CC, KC.internalLogger = DC, KC.config = lC, KC.metas = oC, KC.transports = aC, KC.api = PC, AC.push(KC), KC.initialize())
              }))
            },
            get instrumentations() {
              return [...AC]
            },
            remove: function() {
              DC.debug("Removing instrumentations");
              for (var CC = arguments.length, lC = new Array(CC), oC = 0; oC < CC; oC++) lC[oC] = arguments[oC];
              lC.forEach((CC => {
                var lC, oC;
                DC.debug(`Removing "${CC.name}" instrumentation`);
                const aC = AC.reduce(((DC, lC, oC) => null === DC && lC.name === CC.name ? oC : null), null);
                null !== aC ? (null === (lC = (oC = AC[aC]).destroy) || void 0 === lC || lC.call(oC), AC.splice(aC, 1)) : DC.warn(`Instrumentation "${CC.name}" is not added`)
              }))
            }
          }
        }(DC, lC, CC, oC, aC, PC),
        KC = yC(DC, lC, CC, oC, aC, PC, AC);
      return JP(KC),
        function(CC) {
          CC.transports.add(...CC.config.transports), CC.transports.addBeforeSendHooks(CC.config.beforeSend)
        }(KC),
        function(CC) {
          CC.instrumentations.add(...CC.config.instrumentations)
        }(KC), KC
    }

    function pP(CC) {
      const DC = TP(CC);
      if (DC) return NP(DC)
    }
  },
  7934: function(CC, DC, lC) {
    var oC;
    ! function(aC, PC) {
      var AC = "function",
        KC = "undefined",
        LC = "object",
        vC = "string",
        bC = "major",
        cC = "model",
        hC = "name",
        kC = "type",
        QC = "vendor",
        rC = "version",
        yC = "architecture",
        iC = "console",
        XC = "mobile",
        RC = "tablet",
        EC = "smarttv",
        xC = "wearable",
        nC = "embedded",
        wC = "Amazon",
        uC = "Apple",
        jC = "ASUS",
        SC = "BlackBerry",
        BC = "Browser",
        sC = "Chrome",
        ZC = "Firefox",
        UC = "Google",
        TC = "Honor",
        dC = "Huawei",
        MC = "LG",
        IC = "Microsoft",
        eC = "Motorola",
        qC = "Nvidia",
        tC = "OnePlus",
        FC = "Opera",
        JC = "OPPO",
        OC = "Samsung",
        VC = "Sharp",
        HC = "Sony",
        WC = "Xiaomi",
        mC = "Zebra",
        fC = "Facebook",
        GC = "Chromium OS",
        gC = "Mac OS",
        zC = " Browser",
        YC = function(CC) {
          for (var DC = {}, lC = 0; lC < CC.length; lC++) DC[CC[lC].toUpperCase()] = CC[lC];
          return DC
        },
        NC = function(CC, DC) {
          return typeof CC === vC && -1 !== pC(DC).indexOf(pC(CC))
        },
        pC = function(CC) {
          return CC.toLowerCase()
        },
        CD = function(CC, DC) {
          if (typeof CC === vC) return CC = CC.replace(/^\s\s*/, ""), typeof DC === KC ? CC : CC.substring(0, 500)
        },
        DD = function(CC, DC) {
          for (var lC, oC, aC, KC, vC, bC, cC = 0; cC < DC.length && !vC;) {
            var hC = DC[cC],
              kC = DC[cC + 1];
            for (lC = oC = 0; lC < hC.length && !vC && hC[lC];)
              if (vC = hC[lC++].exec(CC))
                for (aC = 0; aC < kC.length; aC++) bC = vC[++oC], typeof(KC = kC[aC]) === LC && KC.length > 0 ? 2 === KC.length ? typeof KC[1] == AC ? this[KC[0]] = KC[1].call(this, bC) : this[KC[0]] = KC[1] : 3 === KC.length ? typeof KC[1] !== AC || KC[1].exec && KC[1].test ? this[KC[0]] = bC ? bC.replace(KC[1], KC[2]) : PC : this[KC[0]] = bC ? KC[1].call(this, bC, KC[2]) : PC : 4 === KC.length && (this[KC[0]] = bC ? KC[3].call(this, bC.replace(KC[1], KC[2])) : PC) : this[KC] = bC || PC;
            cC += 2
          }
        },
        lD = function(CC, DC) {
          for (var lC in DC)
            if (typeof DC[lC] === LC && DC[lC].length > 0) {
              for (var oC = 0; oC < DC[lC].length; oC++)
                if (NC(DC[lC][oC], CC)) return "?" === lC ? PC : lC
            } else if (NC(DC[lC], CC)) return "?" === lC ? PC : lC;
          return DC.hasOwnProperty("*") ? DC["*"] : CC
        },
        oD = {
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
        aD = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [rC, [hC, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [rC, [hC, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [hC, rC],
            [/opios[\/ ]+([\w\.]+)/i],
            [rC, [hC, FC + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [rC, [hC, FC + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [rC, [hC, FC]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [rC, [hC, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [rC, [hC, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [hC, rC],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [rC, [hC, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [rC, [hC, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [rC, [hC, "UC" + BC]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [rC, [hC, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [rC, [hC, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [rC, [hC, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [rC, [hC, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [rC, [hC, "Smart Lenovo " + BC]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [hC, /(.+)/, "$1 Secure " + BC], rC
            ],
            [/\bfocus\/([\w\.]+)/i],
            [rC, [hC, ZC + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [rC, [hC, FC + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [rC, [hC, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [rC, [hC, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [rC, [hC, FC + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [rC, [hC, "MIUI" + zC]],
            [/fxios\/([\w\.-]+)/i],
            [rC, [hC, ZC]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [rC, [hC, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [hC, /(.+)/, "$1Browser"], rC
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [hC, /(.+)/, "$1" + zC], rC
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [rC, [hC, OC + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [rC, [hC, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [hC, "Sogou Mobile"], rC
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [hC, rC],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [hC],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [rC, hC],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [hC, fC], rC
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [hC, rC],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [rC, [hC, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [rC, [hC, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [rC, [hC, sC + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [hC, sC + " WebView"], rC
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [rC, [hC, "Android " + BC]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [hC, rC],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [rC, [hC, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [rC, hC],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [hC, [rC, lD, {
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
            [hC, rC],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [hC, "Netscape"], rC
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [hC, rC],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [rC, [hC, ZC + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [hC, [rC, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [hC, [rC, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [yC, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [yC, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [yC, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [yC, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [yC, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [yC, /ower/, "", pC]
            ],
            [/ sun4\w[;\)]/i],
            [
              [yC, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [yC, pC]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [cC, [QC, OC],
              [kC, RC]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [cC, [QC, OC],
              [kC, XC]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [cC, [QC, uC],
              [kC, XC]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [cC, [QC, uC],
              [kC, RC]
            ],
            [/(macintosh);/i],
            [cC, [QC, uC]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [cC, [QC, VC],
              [kC, XC]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [cC, [QC, TC],
              [kC, RC]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [cC, [QC, TC],
              [kC, XC]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [cC, [QC, dC],
              [kC, RC]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [cC, [QC, dC],
              [kC, XC]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [cC, /_/g, " "],
              [QC, WC],
              [kC, RC]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [cC, /_/g, " "],
              [QC, WC],
              [kC, XC]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [cC, [QC, JC],
              [kC, XC]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [cC, [QC, lD, {
                OnePlus: ["304", "403", "203"],
                "*": JC
              }],
              [kC, RC]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [cC, [QC, "Vivo"],
              [kC, XC]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [cC, [QC, "Realme"],
              [kC, XC]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [cC, [QC, eC],
              [kC, XC]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [cC, [QC, eC],
              [kC, RC]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [cC, [QC, MC],
              [kC, RC]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [cC, [QC, MC],
              [kC, XC]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [cC, [QC, "Lenovo"],
              [kC, RC]
            ],
            [/(nokia) (t[12][01])/i],
            [QC, cC, [kC, RC]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [cC, /_/g, " "],
              [kC, XC],
              [QC, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [cC, [QC, UC],
              [kC, RC]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [cC, [QC, UC],
              [kC, XC]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [cC, [QC, HC],
              [kC, XC]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [cC, "Xperia Tablet"],
              [QC, HC],
              [kC, RC]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [cC, [QC, tC],
              [kC, XC]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [cC, [QC, wC],
              [kC, RC]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [cC, /(.+)/g, "Fire Phone $1"],
              [QC, wC],
              [kC, XC]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [cC, QC, [kC, RC]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [cC, [QC, SC],
              [kC, XC]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [cC, [QC, jC],
              [kC, RC]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [cC, [QC, jC],
              [kC, XC]
            ],
            [/(nexus 9)/i],
            [cC, [QC, "HTC"],
              [kC, RC]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [QC, [cC, /_/g, " "],
              [kC, XC]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [cC, [QC, "TCL"],
              [kC, RC]
            ],
            [/(itel) ((\w+))/i],
            [
              [QC, pC], cC, [kC, lD, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [cC, [QC, "Acer"],
              [kC, RC]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [cC, [QC, "Meizu"],
              [kC, XC]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [cC, [QC, "Ulefone"],
              [kC, XC]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [cC, [QC, "Energizer"],
              [kC, XC]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [cC, [QC, "Cat"],
              [kC, XC]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [cC, [QC, "Smartfren"],
              [kC, XC]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [cC, [QC, "Nothing"],
              [kC, XC]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [cC, [QC, "Archos"],
              [kC, RC]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [cC, [QC, "Archos"],
              [kC, XC]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [QC, cC, [kC, RC]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [QC, cC, [kC, XC]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [QC, cC, [kC, RC]],
            [/(surface duo)/i],
            [cC, [QC, IC],
              [kC, RC]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [cC, [QC, "Fairphone"],
              [kC, XC]
            ],
            [/(u304aa)/i],
            [cC, [QC, "AT&T"],
              [kC, XC]
            ],
            [/\bsie-(\w*)/i],
            [cC, [QC, "Siemens"],
              [kC, XC]
            ],
            [/\b(rct\w+) b/i],
            [cC, [QC, "RCA"],
              [kC, RC]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [cC, [QC, "Dell"],
              [kC, RC]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [cC, [QC, "Verizon"],
              [kC, RC]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [cC, [QC, "Barnes & Noble"],
              [kC, RC]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [cC, [QC, "NuVision"],
              [kC, RC]
            ],
            [/\b(k88) b/i],
            [cC, [QC, "ZTE"],
              [kC, RC]
            ],
            [/\b(nx\d{3}j) b/i],
            [cC, [QC, "ZTE"],
              [kC, XC]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [cC, [QC, "Swiss"],
              [kC, XC]
            ],
            [/\b(zur\d{3}) b/i],
            [cC, [QC, "Swiss"],
              [kC, RC]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [cC, [QC, "Zeki"],
              [kC, RC]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [QC, "Dragon Touch"], cC, [kC, RC]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [cC, [QC, "Insignia"],
              [kC, RC]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [cC, [QC, "NextBook"],
              [kC, RC]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [QC, "Voice"], cC, [kC, XC]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [QC, "LvTel"], cC, [kC, XC]
            ],
            [/\b(ph-1) /i],
            [cC, [QC, "Essential"],
              [kC, XC]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [cC, [QC, "Envizen"],
              [kC, RC]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [cC, [QC, "MachSpeed"],
              [kC, RC]
            ],
            [/\btu_(1491) b/i],
            [cC, [QC, "Rotor"],
              [kC, RC]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [cC, [QC, qC],
              [kC, RC]
            ],
            [/(sprint) (\w+)/i],
            [QC, cC, [kC, XC]],
            [/(kin\.[onetw]{3})/i],
            [
              [cC, /\./g, " "],
              [QC, IC],
              [kC, XC]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [cC, [QC, mC],
              [kC, RC]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [cC, [QC, mC],
              [kC, XC]
            ],
            [/smart-tv.+(samsung)/i],
            [QC, [kC, EC]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [cC, /^/, "SmartTV"],
              [QC, OC],
              [kC, EC]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [QC, MC],
              [kC, EC]
            ],
            [/(apple) ?tv/i],
            [QC, [cC, uC + " TV"],
              [kC, EC]
            ],
            [/crkey/i],
            [
              [cC, sC + "cast"],
              [QC, UC],
              [kC, EC]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [cC, [QC, wC],
              [kC, EC]
            ],
            [/(shield \w+ tv)/i],
            [cC, [QC, qC],
              [kC, EC]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [cC, [QC, VC],
              [kC, EC]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [cC, [QC, HC],
              [kC, EC]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [cC, [QC, WC],
              [kC, EC]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [QC, cC, [kC, EC]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [QC, CD],
              [cC, CD],
              [kC, EC]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [cC, [kC, EC]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [kC, EC]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [QC, cC, [kC, iC]],
            [/droid.+; (shield)( bui|\))/i],
            [cC, [QC, qC],
              [kC, iC]
            ],
            [/(playstation \w+)/i],
            [cC, [QC, HC],
              [kC, iC]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [cC, [QC, IC],
              [kC, iC]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [cC, [QC, OC],
              [kC, xC]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [QC, cC, [kC, xC]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [cC, [QC, JC],
              [kC, xC]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [cC, [QC, uC],
              [kC, xC]
            ],
            [/(opwwe\d{3})/i],
            [cC, [QC, tC],
              [kC, xC]
            ],
            [/(moto 360)/i],
            [cC, [QC, eC],
              [kC, xC]
            ],
            [/(smartwatch 3)/i],
            [cC, [QC, HC],
              [kC, xC]
            ],
            [/(g watch r)/i],
            [cC, [QC, MC],
              [kC, xC]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [cC, [QC, mC],
              [kC, xC]
            ],
            [/droid.+; (glass) \d/i],
            [cC, [QC, UC],
              [kC, xC]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [QC, cC, [kC, xC]],
            [/; (quest( \d| pro)?)/i],
            [cC, [QC, fC],
              [kC, xC]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [QC, [kC, nC]],
            [/(aeobc)\b/i],
            [cC, [QC, wC],
              [kC, nC]
            ],
            [/(homepod).+mac os/i],
            [cC, [QC, uC],
              [kC, nC]
            ],
            [/windows iot/i],
            [
              [kC, nC]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [cC, [kC, XC]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [cC, [kC, RC]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [kC, RC]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [kC, XC]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [cC, [QC, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [rC, [hC, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [hC, rC],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [rC, [hC, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [hC, rC],
            [/ladybird\//i],
            [
              [hC, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [rC, hC]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [hC, rC],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [hC, [rC, lD, oD]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [rC, lD, oD],
              [hC, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [rC, /_/g, "."],
              [hC, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [hC, gC],
              [rC, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [rC, hC],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [hC, /(.+)/, "$1 Touch"], rC
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [hC, rC],
            [/\(bb(10);/i],
            [rC, [hC, SC]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [rC, [hC, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [rC, [hC, ZC + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [rC, [hC, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [rC, [hC, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [rC, [hC, sC + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [hC, GC], rC
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [hC, rC],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [hC, "Solaris"], rC
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [hC, rC]
          ]
        },
        PD = function(CC, DC) {
          if (typeof CC === LC && (DC = CC, CC = PC), !(this instanceof PD)) return new PD(CC, DC).getResult();
          var lC = typeof aC !== KC && aC.navigator ? aC.navigator : PC,
            oC = CC || (lC && lC.userAgent ? lC.userAgent : ""),
            iC = lC && lC.userAgentData ? lC.userAgentData : PC,
            EC = DC ? function(CC, DC) {
              var lC = {};
              for (var oC in CC) DC[oC] && DC[oC].length % 2 === 0 ? lC[oC] = DC[oC].concat(CC[oC]) : lC[oC] = CC[oC];
              return lC
            }(aD, DC) : aD,
            xC = lC && lC.userAgent == oC;
          return this.getBrowser = function() {
            var CC, DC = {};
            return DC[hC] = PC, DC[rC] = PC, DD.call(DC, oC, EC.browser), DC[bC] = typeof(CC = DC[rC]) === vC ? CC.replace(/[^\d\.]/g, "").split(".")[0] : PC, xC && lC && lC.brave && typeof lC.brave.isBrave == AC && (DC[hC] = "Brave"), DC
          }, this.getCPU = function() {
            var CC = {};
            return CC[yC] = PC, DD.call(CC, oC, EC.cpu), CC
          }, this.getDevice = function() {
            var CC = {};
            return CC[QC] = PC, CC[cC] = PC, CC[kC] = PC, DD.call(CC, oC, EC.device), xC && !CC[kC] && iC && iC.mobile && (CC[kC] = XC), xC && "Macintosh" == CC[cC] && lC && typeof lC.standalone !== KC && lC.maxTouchPoints && lC.maxTouchPoints > 2 && (CC[cC] = "iPad", CC[kC] = RC), CC
          }, this.eQ = function() {
            var CC = {};
            return CC[hC] = PC, CC[rC] = PC, DD.call(CC, oC, EC.engine), CC
          }, this.getOS = function() {
            var CC = {};
            return CC[hC] = PC, CC[rC] = PC, DD.call(CC, oC, EC.os), xC && !CC[hC] && iC && iC.platform && "Unknown" != iC.platform && (CC[hC] = iC.platform.replace(/chrome os/i, GC).replace(/macos/i, gC)), CC
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.eQ(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return oC
          }, this.setUA = function(CC) {
            return oC = typeof CC === vC && CC.length > 500 ? CD(CC, 500) : CC, this
          }, this.setUA(oC), this
        };
      PD.VERSION = "1.0.41", PD.BROWSER = YC([hC, rC, bC]), PD.CPU = YC([yC]), PD.DEVICE = YC([cC, QC, kC, iC, XC, EC, RC, xC, nC]), PD.ENGINE = PD.OS = YC([hC, rC]), typeof DC !== KC ? (CC.exports && (DC = CC.exports = PD), DC.UAParser = PD) : lC.amdO ? (oC = function() {
        return PD
      }.call(DC, lC, DC, CC)) === PC || (CC.exports = oC) : typeof aC !== KC && (aC.UAParser = PD);
      var AD = typeof aC !== KC && (aC.jQuery || aC.Zepto);
      if (AD && !AD.ua) {
        var KD = new PD;
        AD.ua = KD.getResult(), AD.ua.get = function() {
          return KD.getUA()
        }, AD.ua.set = function(CC) {
          KD.setUA(CC);
          var DC = KD.getResult();
          for (var lC in DC) AD.ua[lC] = DC[lC]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);