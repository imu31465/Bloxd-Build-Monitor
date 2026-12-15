export const id = 42;
export const ids = [42];
export const modules = {
  9268: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      BaseExtension: () => OE,
      BaseInstrumentation: () => yE,
      BaseTransport: () => SL,
      CSPInstrumentation: () => ZL,
      ConsoleInstrumentation: () => sE,
      ConsoleTransport: () => kz,
      EVENT_CLICK: () => Ry,
      EVENT_NAVIGATION: () => Ky,
      EVENT_ROUTE_CHANGE: () => vy,
      EVENT_SESSION_EXTEND: () => Gy,
      EVENT_SESSION_RESUME: () => fy,
      EVENT_SESSION_START: () => Fy,
      EVENT_VIEW_CHANGED: () => cy,
      ErrorsInstrumentation: () => iE,
      FetchTransport: () => cz,
      InternalLoggerLevel: () => ay,
      LogLevel: () => RE,
      MAX_SESSION_PERSISTENCE_TIME: () => BO,
      NavigationInstrumentation: () => IL,
      Observable: () => UE,
      PerformanceInstrumentation: () => rk,
      PersistentSessionsManager: () => uy,
      SESSION_EXPIRATION_TIME: () => zO,
      SESSION_INACTIVITY_TIME: () => nO,
      STORAGE_KEY: () => LO,
      SessionInstrumentation: () => kE,
      TransportItemType: () => ML,
      UserActionInstrumentation: () => GL,
      UserActionState: () => wL,
      VERSION: () => EE,
      ViewInstrumentation: () => TE,
      VolatileSessionsManager: () => qy,
      WebVitalsInstrumentation: () => ik,
      allLogLevels: () => cE,
      browserMeta: () => rL,
      buildStackFrame: () => LE,
      captureMetas: () => uz,
      createInternalLogger: () => vz,
      createPromiseBuffer: () => tz,
      createSession: () => AL,
      deepEqual: () => Uy,
      defaultEventDomain: () => kO,
      defaultExceptionType: () => ZE,
      defaultGlobalObjectKey: () => Jz,
      defaultInternalLoggerLevel: () => Py,
      defaultLogLevel: () => KE,
      faro: () => wO,
      genShortID: () => Dy,
      getCurrentTimestamp: () => gy,
      getDataFromSafariExtensions: () => VE,
      getIgnoreUrls: () => rO,
      getInternalFaroFromGlobalObject: () => VO,
      getStackFramesFromError: () => gE,
      getTransportBody: () => Ez,
      getUrlFromResource: () => AO,
      getWebInstrumentations: () => YL,
      globalObject: () => QO,
      initializeFaro: () => Sz,
      internalGlobalObjectKey: () => hO,
      isArray: () => mO,
      isBoolean: () => ZO,
      isDomError: () => xO,
      isDomException: () => NO,
      isElement: () => YO,
      isElementDefined: () => IO,
      isEmpty: () => PO,
      isError: () => uO,
      isErrorDefined: () => TO,
      isErrorEvent: () => qO,
      isEvent: () => lO,
      isEventDefined: () => iO,
      isFunction: () => pO,
      isInstanceOf: () => RO,
      isInt: () => GO,
      isInternalFaroOnGlobalObject: () => gO,
      isMap: () => aO,
      isMapDefined: () => XO,
      isNull: () => cO,
      isNumber: () => fO,
      isObject: () => JO,
      isPrimitive: () => oO,
      isRegExp: () => jO,
      isString: () => FO,
      isSymbol: () => vO,
      isSyntheticEvent: () => CO,
      isThenable: () => sO,
      isToString: () => UO,
      isTypeof: () => DO,
      isUndefined: () => KO,
      makeCoreConfig: () => jz,
      noop: () => Xy,
      osMeta: () => WL,
      parseStacktrace: () => wE,
      sdkMeta: () => eL,
      setInternalFaroOnGlobalObject: () => tO,
      transportItemTypeToBodyKey: () => Oz,
      unknownString: () => lE,
      userActionDataAttribute: () => Wk,
      userActionTimeoutDataAttribute: () => Ak
    });
    const kO = "browser",
      LO = "com.grafana.faro.session",
      zO = 144e5,
      nO = 9e5,
      dO = 1e3,
      BO = nO,
      HO = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: BO
      };
    const QO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof EO.g ? EO.g : "undefined" !== typeof self ? self : void 0;
    const hO = "_faroInternal";

    function VO() {
      return QO[hO]
    }

    function tO(OO) {
      OO.config.isolate ? OO.internalLogger.debug("Skipping registering internal Faro instance on global object") : (OO.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(QO, hO, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: OO
      }))
    }

    function gO() {
      return hO in QO
    }
    let wO = {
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

    function bO(OO, yO, EO, kO, LO, zO, nO) {
      return yO.debug("Initializing Faro"), wO = {
          api: zO,
          config: EO,
          instrumentations: nO,
          internalLogger: yO,
          metas: kO,
          pause: LO.pause,
          transports: LO,
          unpatchedConsole: OO,
          unpause: LO.unpause
        }, tO(wO),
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
        }(wO), wO
    }

    function DO(OO, yO) {
      return typeof OO === yO
    }

    function UO(OO, yO) {
      return Object.prototype.toString.call(OO) === `[object ${yO}]`
    }

    function RO(OO, yO) {
      try {
        return OO instanceof yO
      } catch (EO) {
        return !1
      }
    }
    const KO = OO => DO(OO, "undefined"),
      cO = OO => DO(OO, "null"),
      FO = OO => DO(OO, "string"),
      fO = OO => DO(OO, "number") && !isNaN(OO) || DO(OO, "bigint"),
      GO = OO => fO(OO) && Number.isInteger(OO),
      ZO = OO => DO(OO, "boolean"),
      vO = OO => DO(OO, "symbol"),
      JO = OO => !cO(OO) && DO(OO, "object"),
      pO = OO => DO(OO, "function"),
      mO = OO => UO(OO, "Array"),
      jO = OO => UO(OO, "RegExp"),
      sO = OO => pO(null === OO || void 0 === OO ? void 0 : OO.then),
      oO = OO => !JO(OO) && !pO(OO),
      iO = "undefined" !== typeof Event,
      lO = OO => iO && RO(OO, Event),
      TO = "undefined" !== typeof Error,
      uO = OO => TO && RO(OO, Error),
      qO = OO => UO(OO, "ErrorEvent"),
      xO = OO => UO(OO, "DOMError"),
      NO = OO => UO(OO, "DOMException"),
      IO = "undefined" !== typeof Element,
      YO = OO => IO && RO(OO, Element),
      XO = "undefined" !== typeof Map,
      aO = OO => XO && RO(OO, Map),
      CO = OO => JO(OO) && "nativeEvent" in OO && "preventDefault" in OO && "stopPropagation" in OO;

    function PO(OO) {
      return null == OO || (mO(OO) || FO(OO) ? 0 === OO.length : !!JO(OO) && 0 === Object.keys(OO).length)
    }

    function rO() {
      return wO.transports.transports.flatMap((OO => OO.getIgnoreUrls()))
    }

    function WO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return rO().some((yO => OO && null != OO.match(yO)))
    }

    function AO(OO) {
      return FO(OO) ? OO : OO instanceof URL ? OO.href : !PO(OO) && pO(null === OO || void 0 === OO ? void 0 : OO.toString) ? OO.toString() : void 0
    }
    const eO = "sessionStorage",
      SO = "localStorage";

    function MO(OO) {
      try {
        let yO;
        yO = window[OO];
        const EO = "__faro_storage_test__";
        return yO.setItem(EO, EO), yO.removeItem(EO), !0
      } catch (EO) {
        var yO;
        return null === (yO = wO.internalLogger) || void 0 === yO || yO.info(`Web storage of type ${OO} is not available. Reason: ${EO}`), !1
      }
    }

    function Oy(OO, yO) {
      return zy(yO) ? window[yO].getItem(OO) : null
    }

    function yy(OO, yO, EO) {
      if (zy(EO)) try {
        window[EO].setItem(OO, yO)
      } catch (kO) {}
    }

    function Ey(OO, yO) {
      zy(yO) && window[yO].removeItem(OO)
    }
    const ky = MO(SO),
      Ly = MO(eO);

    function zy(OO) {
      return OO === SO ? ky : OO === eO && Ly
    }

    function ny(OO) {
      return ny = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, ny(OO)
    }

    function dy(OO) {
      var yO = function(OO, yO) {
        if ("object" != ny(OO) || !OO) return OO;
        var EO = OO[Symbol.toPrimitive];
        if (void 0 !== EO) {
          var kO = EO.call(OO, yO || "default");
          if ("object" != ny(kO)) return kO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === yO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == ny(yO) ? yO : yO + ""
    }

    function By(OO, yO, EO) {
      return (yO = dy(yO)) in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function Hy(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function Qy(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? Hy(Object(EO), !0).forEach((function(yO) {
          By(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : Hy(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }

    function hy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wO;
      var yO, EO, kO;
      const LO = OO.config.sessionTracking,
        zO = null !== (yO = null !== (EO = null === LO || void 0 === LO || null === (kO = LO.sampler) || void 0 === kO ? void 0 : kO.call(LO, {
          metas: OO.metas.value
        })) && void 0 !== EO ? EO : null === LO || void 0 === LO ? void 0 : LO.samplingRate) && void 0 !== yO ? yO : 1,
        nO = "number" === typeof zO ? function(OO) {
          return Math.min(1, Math.max(0, OO))
        }(zO) : 0;
      if (!(nO > 0)) return !1;
      if (1 === nO) return !0;
      try {
        const OO = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === OO || void 0 === OO ? void 0 : OO.getRandomValues)) {
          const yO = new Uint32Array(1);
          return OO.getRandomValues(yO), yO[0] / Math.pow(2, 32) < nO
        }
      } catch (dO) {}
      return Math.random() < nO
    }

    function Vy() {
      return Date.now()
    }

    function ty() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function gy() {
      return (new Date).toISOString()
    }

    function wy(OO) {
      return new Date(OO).toISOString()
    }
    const by = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function Dy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const yO = new Uint32Array(OO),
        EO = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === EO || void 0 === EO ? void 0 : EO.getRandomValues) EO.getRandomValues(yO);
      else
        for (let LO = 0; LO < OO; LO++) yO[LO] = Math.floor(4294967296 * Math.random());
      let kO = "";
      for (let LO = 0; LO < OO; LO++) kO += by[yO[LO] % 59];
      return kO
    }

    function Uy(OO, yO) {
      if (OO === yO) return !0;
      if (DO(OO, "number") && isNaN(OO)) return DO(yO, "number") && isNaN(yO);
      const EO = mO(OO),
        kO = mO(yO);
      if (EO !== kO) return !1;
      if (EO && kO) {
        const EO = OO.length;
        if (EO !== yO.length) return !1;
        for (let kO = EO; 0 !== kO--;)
          if (!Uy(OO[kO], yO[kO])) return !1;
        return !0
      }
      const LO = JO(OO),
        zO = JO(yO);
      if (LO !== zO) return !1;
      if (OO && yO && LO && zO) {
        const EO = Object.keys(OO),
          kO = Object.keys(yO);
        if (EO.length !== kO.length) return !1;
        for (let OO of EO)
          if (!kO.includes(OO)) return !1;
        for (let LO of EO)
          if (!Uy(OO[LO], yO[LO])) return !1;
        return !0
      }
      return !1
    }
    const Ry = "click",
      Ky = "navigation",
      cy = "view_changed",
      Fy = "session_start",
      fy = "session_resume",
      Gy = "session_extend",
      Zy = "service_name_override",
      vy = "route_change";

    function Jy() {
      let {
        sessionId: OO,
        started: yO,
        lastActivity: EO,
        isSampled: kO = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, LO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO;
      var zO;
      const nO = Vy(),
        dO = null === (zO = LO.config) || void 0 === zO || null === (zO = zO.sessionTracking) || void 0 === zO ? void 0 : zO.generateSessionId;
      return null == OO && (OO = "function" === typeof dO ? dO() : Dy()), {
        sessionId: OO,
        lastActivity: null !== EO && void 0 !== EO ? EO : nO,
        started: null !== yO && void 0 !== yO ? yO : nO,
        isSampled: kO
      }
    }

    function py(OO) {
      if (null == OO) return !1;
      const yO = Vy();
      return yO - OO.started < 144e5 && yO - OO.lastActivity < nO
    }

    function my(OO) {
      let {
        fetchUserSession: yO,
        storeUserSession: EO,
        adoptSession: kO,
        updateInterval: LO = 0
      } = OO, dO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO, BO = 0;
      return function() {
        let {
          forceSessionExtend: OO = !1,
          refreshActivity: HO = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var QO, hO;
        if (!yO || !EO) return;
        const VO = Vy();
        if (!OO && VO < BO && BO - VO <= LO) return;
        const tO = dO.config.sessionTracking,
          gO = null === tO || void 0 === tO ? void 0 : tO.persistent;
        if (gO && !ky || !gO && !Ly) return;
        const wO = yO();
        if (BO = Math.min(VO + LO, (null !== (QO = null === wO || void 0 === wO ? void 0 : wO.started) && void 0 !== QO ? QO : VO) + zO, (null !== (hO = null === wO || void 0 === wO ? void 0 : wO.lastActivity) && void 0 !== hO ? hO : VO) + nO), !1 === OO && py(wO)) {
          var bO;
          HO && EO(Qy(Qy({}, wO), {}, {
            lastActivity: VO
          }));
          const OO = null === (bO = dO.metas.value.session) || void 0 === bO ? void 0 : bO.id;
          null != kO && null != wO.sessionMeta && wO.sessionId !== OO && kO(wO.sessionMeta)
        } else {
          var DO, UO, RO;
          let OO = sy(Jy({
            isSampled: hy(dO)
          }, dO), wO, dO);
          BO = VO + LO, EO(OO), null === (DO = dO.api) || void 0 === DO || DO.setSession(OO.sessionMeta), null === tO || void 0 === tO || null === (UO = tO.onSessionChange) || void 0 === UO || UO.call(tO, null !== (RO = null === wO || void 0 === wO ? void 0 : wO.sessionMeta) && void 0 !== RO ? RO : null, OO.sessionMeta)
        }
      }
    }

    function jy(OO) {
      let yO, {
          fetchUserSession: EO,
          storeUserSession: kO,
          updateInterval: LO = 0
        } = OO,
        zO = 0;
      return OO => {
        const nO = Vy();
        if (OO === yO && nO < zO && zO - nO <= LO) return;
        yO = OO, zO = nO + LO;
        const dO = EO();
        (null === dO || void 0 === dO ? void 0 : dO.sessionId) === OO && py(dO) && kO(Qy(Qy({}, dO), {}, {
          lastActivity: nO
        }))
      }
    }

    function sy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wO;
      var kO, LO, zO, nO, dO, BO;
      const HO = Qy(Qy({}, OO), {}, {
          sessionMeta: {
            id: OO.sessionId,
            attributes: iy(Qy(Qy(Qy({}, null === (kO = EO.config.sessionTracking) || void 0 === kO || null === (kO = kO.session) || void 0 === kO ? void 0 : kO.attributes), null !== (LO = null === (zO = EO.metas.value.session) || void 0 === zO ? void 0 : zO.attributes) && void 0 !== LO ? LO : {}), {}, {
              isSampled: OO.isSampled.toString()
            }))
          }
        }),
        QO = null !== (nO = null === (dO = EO.metas.value.session) || void 0 === dO ? void 0 : dO.overrides) && void 0 !== nO ? nO : null === yO || void 0 === yO || null === (BO = yO.sessionMeta) || void 0 === BO ? void 0 : BO.overrides;
      PO(QO) || (HO.sessionMeta.overrides = QO);
      const hO = null === yO || void 0 === yO ? void 0 : yO.sessionId;
      return null != hO && (HO.sessionMeta.attributes.previousSession = hO), HO
    }

    function oy(OO) {
      let {
        fetchUserSession: yO,
        storeUserSession: EO
      } = OO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO, LO = !1;
      return function(OO) {
        if (LO) return;
        const zO = OO.session,
          nO = yO();
        let dO = null === zO || void 0 === zO ? void 0 : zO.id;
        const BO = null === zO || void 0 === zO ? void 0 : zO.attributes,
          HO = null === zO || void 0 === zO ? void 0 : zO.overrides,
          QO = null === nO || void 0 === nO ? void 0 : nO.sessionMeta,
          hO = null === QO || void 0 === QO ? void 0 : QO.overrides,
          VO = !!HO && !Uy(HO, hO),
          tO = !!BO && !Uy(BO, null === QO || void 0 === QO ? void 0 : QO.attributes);
        if (zO && dO !== (null === nO || void 0 === nO ? void 0 : nO.sessionId) || tO || VO) {
          var gO, wO;
          const OO = null != nO && dO === nO.sessionId,
            yO = sy(OO ? nO : Jy({
              sessionId: dO,
              isSampled: hy(kO)
            }, kO), nO, kO),
            zO = null === nO || void 0 === nO || null === (gO = nO.sessionMeta) || void 0 === gO || null === (gO = gO.attributes) || void 0 === gO ? void 0 : gO.previousSession;
          OO && null != zO && zO !== yO.sessionId && (yO.sessionMeta.attributes.previousSession = zO), (null === (wO = yO.sessionMeta.attributes) || void 0 === wO ? void 0 : wO.previousSession) === yO.sessionId && delete yO.sessionMeta.attributes.previousSession, EO(yO),
            function(OO, yO) {
              let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var LO, zO, nO;
              if (!yO) return;
              const dO = EO.serviceName,
                BO = null !== (LO = null !== (zO = kO.serviceName) && void 0 !== zO ? zO : null === (nO = OO.metas.value.app) || void 0 === nO ? void 0 : nO.name) && void 0 !== LO ? LO : "";
              dO && dO !== BO && OO.api.pushEvent(Zy, {
                serviceName: dO,
                previousServiceName: BO
              })
            }(kO, VO, HO, hO), LO = !0;
          try {
            kO.api.setSession(yO.sessionMeta)
          } finally {
            LO = !1
          }
        }
      }
    }

    function iy(OO) {
      const yO = {};
      for (const EO of Object.keys(OO)) {
        const kO = OO[EO];
        void 0 !== kO && (yO[EO] = kO)
      }
      return yO
    }

    function ly() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== OO && void 0 !== OO ? OO : {}, function() {
        const OO = new WeakSet;
        return function(yO, EO) {
          if (JO(EO) && null !== EO) {
            if (OO.has(EO)) return null;
            OO.add(EO)
          }
          return EO
        }
      }())
    }

    function Ty() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const yO = {};
      for (const [EO, kO] of Object.entries(OO)) yO[EO] = JO(kO) && null !== kO ? ly(kO) : String(kO);
      return yO
    }
    var uy = class OO {
      constructor() {
        var yO = this;
        let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wO;
        this.context = EO, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = OO => {
          this.adopting = !0;
          try {
            var yO;
            null === (yO = this.context.api) || void 0 === yO || yO.setSession(OO)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: OO = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return yO.updateUserSession({
            refreshActivity: OO
          })
        }, this.recordActivity = jy({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: dO
        }), this.updateUserSession = my({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: dO
        }, EO), this.init()
      }
      static removeUserSession() {
        Ey(LO, OO.storageTypeLocal)
      }
      static storeUserSession(yO) {
        yy(LO, ly(yO), OO.storageTypeLocal)
      }
      static fetchUserSession() {
        const yO = Oy(LO, OO.storageTypeLocal);
        return yO ? JSON.parse(yO) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var OO;
            this.updateSession({
              refreshActivity: !1
            });
            const yO = null === (OO = this.context.api) || void 0 === OO || null === (OO = OO.getSession()) || void 0 === OO ? void 0 : OO.id;
            yO && this.recordActivity(yO)
          }
        })), this.context.metas.addListener(oy({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession
        }, this.context))
      }
    };
    uy.storageTypeLocal = SO;
    var qy = class OO {
      constructor() {
        var yO = this;
        let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wO;
        this.context = EO, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: OO = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return yO.updateUserSession({
            refreshActivity: OO
          })
        }, this.recordActivity = jy({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: dO
        }), this.updateUserSession = my({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession,
          updateInterval: dO
        }, EO), this.init()
      }
      static removeUserSession() {
        Ey(LO, OO.storageTypeSession)
      }
      static storeUserSession(yO) {
        yy(LO, ly(yO), OO.storageTypeSession)
      }
      static fetchUserSession() {
        const yO = Oy(LO, OO.storageTypeSession);
        return yO ? JSON.parse(yO) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var OO;
            this.updateSession({
              refreshActivity: !1
            });
            const yO = null === (OO = this.context.api) || void 0 === OO || null === (OO = OO.getSession()) || void 0 === OO ? void 0 : OO.id;
            yO && this.recordActivity(yO)
          }
        })), this.context.metas.addListener(oy({
          fetchUserSession: OO.fetchUserSession,
          storeUserSession: OO.storeUserSession
        }, this.context))
      }
    };
    qy.storageTypeSession = eO;
    const xy = new WeakMap;

    function Ny(OO) {
      let yO = xy.get(OO);
      if (!yO) {
        let EO = [],
          kO = [];
        yO = {
          addSessionUpdateListener: OO => {
            EO.push(OO)
          },
          removeSessionUpdateListener: OO => {
            EO = EO.filter((yO => yO !== OO))
          },
          notifySessionUpdate: OO => {
            EO.forEach((yO => yO(OO)))
          },
          shouldCapture: () => kO.every((OO => OO())),
          addCaptureFilter: OO => {
            kO.push(OO)
          },
          removeCaptureFilter: OO => {
            kO = kO.filter((yO => yO !== OO))
          }
        }, xy.set(OO, yO)
      }
      return yO
    }
    var Iy = class {
      constructor(OO, yO, EO) {
        this.metas = OO, this.transports = yO, this.onActivate = EO, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = OO => {
          var yO, EO, kO;
          const LO = this.pending;
          var zO, nO;
          if ("overrides" === OO.type) return void(this.pending = {
            reset: null !== (zO = null === LO || void 0 === LO ? void 0 : LO.reset) && void 0 !== zO && zO,
            inheritOverrides: null === (nO = null === LO || void 0 === LO ? void 0 : LO.inheritOverrides) || void 0 === nO || nO,
            session: Qy(Qy({}, null === LO || void 0 === LO ? void 0 : LO.session), {}, {
              overrides: Qy(Qy({}, null === LO || void 0 === LO ? void 0 : LO.session.overrides), OO.overrides)
            })
          });
          const dO = OO.session,
            BO = PO(dO) || null != dO && "id" in dO && !dO.id,
            HO = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.overrides) && void 0 !== yO ? yO : null === LO || void 0 === LO ? void 0 : LO.session.overrides;
          this.pending = {
            reset: BO || !(null === dO || void 0 === dO ? void 0 : dO.id) && null !== (EO = null === LO || void 0 === LO ? void 0 : LO.reset) && void 0 !== EO && EO,
            inheritOverrides: !(!OO.overrides && void 0 !== (null === dO || void 0 === dO ? void 0 : dO.overrides)) && (null === (kO = null === LO || void 0 === LO ? void 0 : LO.inheritOverrides) || void 0 === kO || kO),
            session: {
              id: null === dO || void 0 === dO ? void 0 : dO.id,
              attributes: (null === dO || void 0 === dO ? void 0 : dO.attributes) && Qy({}, dO.attributes),
              overrides: OO.overrides ? Qy(Qy({}, null === LO || void 0 === LO ? void 0 : LO.session.overrides), OO.overrides) : HO && Qy({}, HO)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var OO, yO;
        this.waiting = !0, Ny(this.metas).addSessionUpdateListener(this.recordUpdate), Ny(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (OO = (yO = this.metas).addCaptureListener) || void 0 === OO || OO.call(yO, this.activate), this.activate()
      }
      destroy() {
        var OO, yO;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Ny(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (OO = (yO = this.metas).removeCaptureListener) || void 0 === OO || OO.call(yO, this.activate), Ny(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Yy(OO) {
      return (null === OO || void 0 === OO ? void 0 : OO.persistent) ? uy : qy
    }

    function Xy() {}
    let ay = function(OO) {
      return OO[OO.OFF = 0] = "OFF", OO[OO.ERROR = 1] = "ERROR", OO[OO.WARN = 2] = "WARN", OO[OO.INFO = 3] = "INFO", OO[OO.VERBOSE = 4] = "VERBOSE", OO
    }({});
    const Cy = {
        debug: Xy,
        error: Xy,
        info: Xy,
        prefix: "Faro",
        warn: Xy
      },
      Py = 1;

    function ry(OO) {
      return ry = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
        return typeof OO
      } : function(OO) {
        return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
      }, ry(OO)
    }

    function Wy(OO) {
      var yO = function(OO, yO) {
        if ("object" != ry(OO) || !OO) return OO;
        var EO = OO[Symbol.toPrimitive];
        if (void 0 !== EO) {
          var kO = EO.call(OO, yO || "default");
          if ("object" != ry(kO)) return kO;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === yO ? String : Number)(OO)
      }(OO, "string");
      return "symbol" == ry(yO) ? yO : yO + ""
    }

    function Ay(OO, yO, EO) {
      return (yO = Wy(yO)) in OO ? Object.defineProperty(OO, yO, {
        value: EO,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : OO[yO] = EO, OO
    }

    function ey(OO, yO) {
      var EO = Object.keys(OO);
      if (Object.getOwnPropertySymbols) {
        var kO = Object.getOwnPropertySymbols(OO);
        yO && (kO = kO.filter((function(yO) {
          return Object.getOwnPropertyDescriptor(OO, yO).enumerable
        }))), EO.push.apply(EO, kO)
      }
      return EO
    }

    function Sy(OO) {
      for (var yO = 1; yO < arguments.length; yO++) {
        var EO = null != arguments[yO] ? arguments[yO] : {};
        yO % 2 ? ey(Object(EO), !0).forEach((function(yO) {
          Ay(OO, yO, EO[yO])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(EO)) : ey(Object(EO)).forEach((function(yO) {
          Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(EO, yO))
        }))
      }
      return OO
    }
    const My = Sy({}, console);
    var OE = class {
        constructor() {
          this.unpatchedConsole = My, this.internalLogger = Cy, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.internalLogger.debug(`${this.name}\n`, ...yO)
        }
        logInfo() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.internalLogger.info(`${this.name}\n`, ...yO)
        }
        logWarn() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.internalLogger.warn(`${this.name}\n`, ...yO)
        }
        logError() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.internalLogger.error(`${this.name}\n`, ...yO)
        }
      },
      yE = class extends OE {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const EE = "2.12.1";
    var kE = class extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = EE, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(OO) {
        var yO;
        const EO = OO.session;
        if (EO && EO.id !== (null === (yO = this.notifiedSession) || void 0 === yO ? void 0 : yO.id)) {
          var kO;
          if (this.isAdoptingSession()) return void(this.notifiedSession = EO);
          if (this.notifiedSession && this.notifiedSession.id === (null === (kO = EO.attributes) || void 0 === kO ? void 0 : kO.previousSession)) return this.api.pushEvent(Gy, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = EO);
          this.notifiedSession = EO, this.api.pushEvent(Fy, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(OO, yO, EO) {
        const kO = null === EO || void 0 === EO ? void 0 : EO.session;
        let LO, zO, nO = OO.fetchUserSession();
        if (yO.persistent && yO.maxSessionPersistenceTime && nO) {
          const OO = Vy();
          nO.lastActivity < OO - yO.maxSessionPersistenceTime && (uy.removeUserSession(), nO = null)
        }
        const dO = py(nO);
        if ((null === EO || void 0 === EO ? void 0 : EO.reset) || !dO || (null === kO || void 0 === kO ? void 0 : kO.id) && kO.id !== (null === nO || void 0 === nO ? void 0 : nO.sessionId)) {
          var BO, HO, QO, hO, VO, tO;
          zO = Jy({
            sessionId: (null === EO || void 0 === EO ? void 0 : EO.reset) ? void 0 : null !== (BO = null === kO || void 0 === kO ? void 0 : kO.id) && void 0 !== BO ? BO : null === (HO = yO.session) || void 0 === HO ? void 0 : HO.id,
            isSampled: hy(this)
          }, this);
          const OO = zO.sessionId,
            gO = EO && dO ? null === nO || void 0 === nO || null === (QO = nO.sessionMeta) || void 0 === QO ? void 0 : QO.overrides : void 0,
            wO = gO ? Qy(Qy({}, null === (hO = yO.session) || void 0 === hO ? void 0 : hO.overrides), gO) : null === (VO = yO.session) || void 0 === VO ? void 0 : VO.overrides;
          zO.sessionMeta = Qy({
            id: OO,
            attributes: Qy({
              isSampled: zO.isSampled.toString()
            }, null === (tO = yO.session) || void 0 === tO ? void 0 : tO.attributes)
          }, wO ? {
            overrides: wO
          } : {}), LO = Fy
        } else {
          var gO, wO;
          const OO = null === nO || void 0 === nO ? void 0 : nO.sessionId;
          zO = Jy({
            sessionId: OO,
            isSampled: nO.isSampled || !1,
            started: null === nO || void 0 === nO ? void 0 : nO.started
          }, this);
          const EO = null === nO || void 0 === nO ? void 0 : nO.sessionMeta,
            kO = Qy(Qy({}, null === (gO = yO.session) || void 0 === gO ? void 0 : gO.overrides), null === EO || void 0 === EO ? void 0 : EO.overrides);
          zO.sessionMeta = Qy(Qy({}, yO.session), {}, {
            id: OO,
            attributes: Qy(Qy(Qy({}, null === (wO = yO.session) || void 0 === wO ? void 0 : wO.attributes), null === EO || void 0 === EO ? void 0 : EO.attributes), {}, {
              isSampled: zO.isSampled.toString()
            }),
            overrides: kO
          }), LO = fy
        }
        var bO;
        if (kO && (zO.sessionMeta = Qy(Qy({}, zO.sessionMeta), {}, {
            attributes: Qy(Qy(Qy({}, null === (bO = zO.sessionMeta) || void 0 === bO ? void 0 : bO.attributes), kO.attributes), {}, {
              isSampled: zO.isSampled.toString()
            })
          }), kO.overrides)) {
          const OO = (null === EO || void 0 === EO ? void 0 : EO.inheritOverrides) ? Qy(Qy({}, zO.sessionMeta.overrides), kO.overrides) : kO.overrides;
          Object.keys(OO).length > 0 ? zO.sessionMeta.overrides = OO : delete zO.sessionMeta.overrides
        }
        return {
          initialSession: zO,
          lifecycleType: LO
        }
      }
      registerBeforeSendHook(OO) {
        var yO;
        this.beforeSendHook = yO => {
          var EO, kO;
          const LO = null === (EO = yO.meta.session) || void 0 === EO ? void 0 : EO.id;
          LO && !this.transports.isPaused() && OO(LO);
          const zO = null === (kO = yO.meta.session) || void 0 === kO ? void 0 : kO.attributes;
          if (zO && "true" === (null === zO || void 0 === zO ? void 0 : zO.isSampled)) {
            var nO;
            let OO = JSON.parse(JSON.stringify(yO));
            const EO = null === (nO = OO.meta.session) || void 0 === nO ? void 0 : nO.attributes;
            var dO;
            if (null === EO || void 0 === EO || delete EO.isSampled, 0 === Object.keys(null !== EO && void 0 !== EO ? EO : {}).length) null === (dO = OO.meta.session) || void 0 === dO || delete dO.attributes;
            return OO
          }
          return null
        }, null === (yO = this.transports) || void 0 === yO || yO.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var OO;
        this.logDebug("init session instrumentation");
        const yO = document.prerendering;
        var EO;
        if ((null === (OO = this.config.sessionTracking) || void 0 === OO ? void 0 : OO.enabled) && (yO || this.prerenderSession)) return null !== (EO = this.prerenderSession) && void 0 !== EO || (this.prerenderSession = new Iy(this.metas, this.transports, (OO => {
          this.prerenderSession = void 0, this.initializeSession(OO)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(OO) {
        const yO = this.config.sessionTracking;
        if (null === yO || void 0 === yO ? void 0 : yO.enabled) {
          var EO, kO;
          const LO = Yy(yO),
            zO = new LO(this);
          this.isAdoptingSession = zO.isAdopting, this.registerBeforeSendHook(zO.recordActivity);
          const {
            initialSession: nO,
            lifecycleType: dO
          } = this.createInitialSession(LO, yO, OO);
          LO.storeUserSession(nO);
          const BO = nO.sessionMeta;
          this.notifiedSession = BO, this.api.setSession(BO), this.captureListener = () => {
            this.transports.isPaused() || zO.updateSession({
              refreshActivity: !1
            })
          }, null === (EO = (kO = this.metas).addCaptureListener) || void 0 === EO || EO.call(kO, this.captureListener), dO === Fy && this.api.pushEvent(Fy, {}, void 0, {
            skipDedupe: !0
          }), dO === fy && this.api.pushEvent(fy, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var OO, yO, EO;
        (null === (OO = this.prerenderSession) || void 0 === OO || OO.destroy(), this.captureListener) && (null === (yO = (EO = this.metas).removeCaptureListener) || void 0 === yO || yO.call(EO, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function LE(OO, yO, EO, kO) {
      const LO = {
        filename: OO || document.location.href,
        function: yO || "?"
      };
      return void 0 !== EO && (LO.lineno = EO), void 0 !== kO && (LO.colno = kO), LO
    }
    const zE = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      nE = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      dE = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      BE = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      HE = "safari-extension",
      QE = "safari-web-extension",
      hE = /Minified React error #\d+;/i;

    function VE(OO, yO) {
      const EO = null === OO || void 0 === OO ? void 0 : OO.includes(HE),
        kO = !EO && (null === OO || void 0 === OO ? void 0 : OO.includes("safari-web-extension"));
      return EO || kO ? [(null === OO || void 0 === OO ? void 0 : OO.includes("@")) ? OO.split("@")[0] : OO, EO ? `${HE}:${yO}` : `${QE}:${yO}`] : [OO, yO]
    }
    const tE = 1024;

    function gE(OO) {
      let yO = [];
      OO.stacktrace ? yO = OO.stacktrace.split("\n").filter(((OO, yO) => yO % 2 === 0)) : OO.stack && (yO = OO.stack.split("\n"));
      const EO = yO.reduce(((yO, EO, kO) => {
        if (EO.length > tE) return yO;
        let LO, zO, nO, dO, BO;
        if (LO = zE.exec(EO)) {
          if (zO = LO[1], nO = LO[2], dO = LO[3], BO = LO[4], null === nO || void 0 === nO ? void 0 : nO.startsWith("eval")) {
            const OO = nE.exec(nO);
            OO && (nO = OO[1], dO = OO[2], BO = OO[3])
          }
          nO = (null === nO || void 0 === nO ? void 0 : nO.startsWith("address at ")) ? nO.substring(11) : nO, [zO, nO] = VE(zO, nO)
        } else if (LO = dE.exec(EO)) {
          if (zO = LO[1], nO = LO[3], dO = LO[4], BO = LO[5], nO && nO.includes(" > eval")) {
            const OO = BE.exec(nO);
            OO && (zO = zO || "eval", nO = OO[1], dO = OO[2])
          } else 0 === kO && !BO && fO(OO.columnNumber) && (BO = String(OO.columnNumber + 1));
          [zO, nO] = VE(zO, nO)
        }
        return (nO || zO) && yO.push(LE(nO, zO, dO ? Number(dO) : void 0, BO ? Number(BO) : void 0)), yO
      }), []);
      return hE.test(OO.message) ? EO.slice(1) : EO
    }

    function wE(OO) {
      return {
        frames: gE(OO)
      }
    }
    const bE = "http-request-start",
      DE = "http-request-end";
    var UE = class OO {
      constructor() {
        this.subscribers = []
      }
      subscribe(OO) {
        return this.subscribers.push(OO), {
          unsubscribe: () => this.unsubscribe(OO)
        }
      }
      unsubscribe(OO) {
        this.subscribers = this.subscribers.filter((yO => yO !== OO))
      }
      notify(OO) {
        this.subscribers.forEach((yO => yO(OO)))
      }
      first() {
        const yO = new OO,
          EO = OO => {
            yO.notify(OO), kO.unsubscribe()
          },
          kO = this.subscribe(EO),
          LO = yO.unsubscribe.bind(yO);
        return this.withUnsubscribeOverride(yO, LO, EO)
      }
      takeWhile(yO) {
        const EO = new OO,
          kO = OO => {
            yO(OO) ? EO.notify(OO) : EO.unsubscribe(kO)
          };
        this.subscribe(kO);
        const LO = EO.unsubscribe.bind(EO);
        return this.withUnsubscribeOverride(EO, LO, kO)
      }
      filter(yO) {
        const EO = new OO,
          kO = OO => {
            yO(OO) && EO.notify(OO)
          };
        this.subscribe(kO);
        const LO = EO.unsubscribe.bind(EO);
        return this.withUnsubscribeOverride(EO, LO, kO)
      }
      merge() {
        const yO = new OO,
          EO = [];
        for (var kO = arguments.length, LO = new Array(kO), zO = 0; zO < kO; zO++) LO[zO] = arguments[zO];
        LO.forEach((OO => {
          const kO = OO.subscribe((OO => {
            yO.notify(OO)
          }));
          EO.push(kO)
        }));
        const nO = yO.unsubscribeAll.bind(yO);
        return yO.unsubscribe = () => {
          EO.forEach((OO => OO.unsubscribe())), nO()
        }, yO
      }
      withUnsubscribeOverride(OO, yO, EO) {
        return OO.unsubscribe = OO => {
          yO(OO), this.unsubscribe(EO)
        }, OO
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let RE = function(OO) {
      return OO.TRACE = "trace", OO.DEBUG = "debug", OO.INFO = "info", OO.LOG = "log", OO.WARN = "warn", OO.ERROR = "error", OO
    }({});
    const KE = "log",
      cE = ["trace", "debug", "info", "log", "warn", "error"];
    let FE, fE = !1;
    const GE = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      ZE = "Error",
      vE = OO => OO.map((OO => JO(OO) ? ly(OO) : String(OO))).join(" ");

    function JE(OO) {
      let yO, EO, kO, LO, zO = [];
      if (qO(OO) && OO.error) yO = OO.error.message, EO = OO.error.name, zO = gE(OO.error);
      else if ((kO = xO(OO)) || NO(OO)) {
        const {
          name: LO,
          message: zO
        } = OO;
        EO = null !== LO && void 0 !== LO ? LO : kO ? "DOMError" : "DOMException", yO = zO ? `${EO}: ${zO}` : EO
      } else uO(OO) ? (EO = OO.name, yO = OO.message, zO = gE(OO)) : (JO(OO) || (LO = lO(OO))) && (EO = LO ? OO.constructor.name : void 0, yO = `Non-Error exception captured with keys: ${Object.keys(OO)}`);
      return [yO, EO, zO]
    }

    function pE(OO) {
      const [yO, EO, kO, LO, zO] = OO;
      let nO, dO, BO = [];
      const HO = FO(yO),
        QO = LE(EO, "?", kO, LO);
      return zO || !HO ? ([nO, dO, BO] = JE(null !== zO && void 0 !== zO ? zO : yO), 0 === BO.length && (BO = [QO])) : HO && ([nO, dO] = function(OO) {
        var yO, EO;
        const kO = OO.match(GE),
          LO = null !== (yO = null === kO || void 0 === kO ? void 0 : kO[1]) && void 0 !== yO ? yO : ZE;
        return [null !== (EO = null === kO || void 0 === kO ? void 0 : kO[2]) && void 0 !== EO ? EO : OO, LO]
      }(yO), BO = [QO]), {
        value: nO,
        type: dO,
        stackFrames: BO
      }
    }

    function mE(OO, yO) {
      return uO(OO[0]) ? pE(OO) : {
        value: yO(OO)
      }
    }
    const jE = OO => OO.map((OO => {
      try {
        return String(OO)
      } catch (yO) {
        return ""
      }
    })).join(" ");
    var sE = class OO extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = EE, this.errorSerializer = jE
      }
      initialize() {
        var yO, EO;
        const kO = this.config.consoleInstrumentation,
          LO = (null === kO || void 0 === kO ? void 0 : kO.serializeErrors) || !!(null === kO || void 0 === kO ? void 0 : kO.errorSerializer);
        this.errorSerializer = LO ? null !== (yO = null === kO || void 0 === kO ? void 0 : kO.errorSerializer) && void 0 !== yO ? yO : vE : jE;
        const zO = null !== (EO = null === kO || void 0 === kO ? void 0 : kO.disabledLevels) && void 0 !== EO ? EO : OO.defaultDisabledLevels,
          nO = function(OO) {
            if (FE || (FE = new UE), !fE) {
              const yO = null !== OO && void 0 !== OO ? OO : My;
              cE.forEach((OO => {
                console[OO] = function() {
                  for (var EO, kO = arguments.length, LO = new Array(kO), zO = 0; zO < kO; zO++) LO[zO] = arguments[zO];
                  FE.notify({
                    type: "console",
                    level: OO,
                    args: LO
                  }), null === (EO = yO[OO]) || void 0 === EO || EO.apply(console, LO)
                }
              })), fE = !0
            }
            return FE
          }(this.unpatchedConsole);
        this.subscription = nO.subscribe((yO => {
          let {
            level: EO,
            args: LO
          } = yO;
          if (!zO.includes(EO)) try {
            if (EO !== RE.ERROR || (null === kO || void 0 === kO ? void 0 : kO.consoleErrorAsLog))
              if (EO === RE.ERROR && (null === kO || void 0 === kO ? void 0 : kO.consoleErrorAsLog)) {
                const {
                  value: yO,
                  type: kO,
                  stackFrames: zO
                } = mE(LO, this.errorSerializer);
                this.api.pushLog(yO ? [OO.consoleErrorPrefix + yO] : LO, {
                  level: EO,
                  context: {
                    value: null !== yO && void 0 !== yO ? yO : "",
                    type: null !== kO && void 0 !== kO ? kO : "",
                    stackFrames: (null === zO || void 0 === zO ? void 0 : zO.length) ? vE(zO) : ""
                  }
                })
              } else this.api.pushLog(LO, {
                level: EO
              });
            else {
              const {
                value: yO,
                type: EO,
                stackFrames: kO
              } = mE(LO, this.errorSerializer);
              if (yO && !EO && !kO) return void this.api.pushError(new Error(OO.consoleErrorPrefix + yO));
              this.api.pushError(new Error(OO.consoleErrorPrefix + yO), {
                type: EO,
                stackFrames: kO
              })
            }
          } catch (nO) {
            this.logError(nO)
          }
        }))
      }
      destroy() {
        var OO;
        null === (OO = this.subscription) || void 0 === OO || OO.unsubscribe(), this.subscription = void 0
      }
    };
    sE.defaultDisabledLevels = [RE.DEBUG, RE.TRACE, RE.LOG], sE.consoleErrorPrefix = "console.error: ";
    const oE = [];
    var iE = class extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = EE
      }
      initialize() {
        this.logDebug("Initializing"),
          function(OO) {
            const yO = window.onerror;
            window.onerror = function() {
              for (var EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
              try {
                const {
                  value: yO,
                  type: EO,
                  stackFrames: LO
                } = pE(kO), zO = kO[4];
                if (yO) {
                  const kO = {
                    type: EO,
                    stackFrames: LO
                  };
                  null != zO && (kO.originalError = zO), OO.pushError(new Error(yO), kO)
                }
              } finally {
                null === yO || void 0 === yO || yO.apply(window, kO)
              }
            }
          }(this.api),
          function(OO) {
            const yO = yO => {
              var EO;
              let kO, LO, zO = yO;
              if (zO.reason) zO = yO.reason;
              else if (null === (EO = yO.detail) || void 0 === EO ? void 0 : EO.reason) {
                var nO;
                zO = null === (nO = yO.detail) || void 0 === nO ? void 0 : nO.reason
              }
              let dO = [];
              oO(zO) ? (kO = `Non-Error promise rejection captured with value: ${String(zO)}`, LO = "UnhandledRejection") : [kO, LO, dO] = JE(zO), kO && OO.pushError(new Error(kO), {
                type: LO,
                stackFrames: dO
              })
            };
            window.addEventListener("unhandledrejection", yO), oE.push(yO)
          }(this.api)
      }
    };
    const lE = "unknown";
    var TE = class extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = EE, this.waitingForActivation = !1, this.sendViewChangedEvent = OO => {
          var yO;
          if (this.waitingForActivation || document.prerendering) return;
          const EO = OO.view;
          if (EO && EO.name !== (null === (yO = this.notifiedView) || void 0 === yO ? void 0 : yO.name)) {
            var kO, LO, zO;
            const OO = null !== (kO = null === (LO = this.notifiedView) || void 0 === LO ? void 0 : LO.name) && void 0 !== kO ? kO : lE;
            this.notifiedView = EO, this.api.pushEvent(cy, {
              fromView: OO,
              toView: null !== (zO = EO.name) && void 0 !== zO ? zO : lE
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
    class uE {
      t;
      o = 0;
      i = [];
      l(OO) {
        if (OO.hadRecentInput) return;
        const yO = this.i[0],
          EO = this.i.at(-1);
        this.o && yO && EO && OO.startTime - EO.startTime < 1e3 && OO.startTime - yO.startTime < 5e3 ? (this.o += OO.value, this.i.push(OO)) : (this.o = OO.value, this.i = [OO]), this.t?.(OO)
      }
    }
    const qE = () => {
        const OO = performance.getEntriesByType("navigation")[0];
        if (OO && OO.responseStart > 0 && OO.responseStart < performance.now()) return OO
      },
      xE = OO => {
        if ("loading" === document.readyState) return "loading";
        const yO = qE();
        if (yO) {
          if (OO < yO.domInteractive) return "loading";
          if (0 === yO.domContentLoadedEventStart || OO < yO.domContentLoadedEventStart) return "dom-interactive";
          if (0 === yO.domComplete || OO < yO.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      NE = OO => {
        const yO = OO.nodeName;
        return 1 === OO.nodeType ? yO.toLowerCase() : yO.toUpperCase().replace(/^#/, "")
      },
      IE = OO => {
        let yO = "";
        try {
          for (; 9 !== OO?.nodeType;) {
            const EO = OO,
              kO = EO.id ? "#" + EO.id : [NE(EO), ...Array.from(EO.classList ?? []).sort()].join(".");
            if (yO.length + kO.length > 99) return yO || kO;
            if (yO = yO ? kO + ">" + yO : kO, EO.id) break;
            OO = EO.parentNode
          }
        } catch {}
        return yO
      },
      YE = new WeakMap;

    function XE(OO, yO) {
      let EO = YE.get(yO);
      return EO || (EO = new WeakMap, YE.set(yO, EO)), EO.get(OO) || EO.set(OO, new yO), EO.get(OO)
    }
    let aE = -1;
    const CE = () => aE,
      PE = OO => {
        addEventListener("pageshow", (yO => {
          yO.persisted && (aE = yO.timeStamp, OO(yO))
        }), !0)
      },
      rE = (OO, yO, EO, kO) => {
        let LO, zO;
        return nO => {
          yO.value >= 0 && (nO || kO) && (zO = yO.value - (LO ?? 0), (zO || void 0 === LO) && (LO = yO.value, yO.delta = zO, yO.rating = ((OO, yO) => OO > yO[1] ? "poor" : OO > yO[0] ? "needs-improvement" : "good")(yO.value, EO), OO(yO)))
        }
      },
      WE = OO => {
        requestAnimationFrame((() => requestAnimationFrame((() => OO()))))
      },
      AE = () => qE()?.activationStart ?? 0;
    let eE = -1;
    const SE = new Set,
      ME = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Ok = OO => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === OO.type)
            for (const OO of SE) OO();
          isFinite(eE) || (eE = "visibilitychange" === OO.type ? OO.timeStamp : 0, removeEventListener("prerenderingchange", Ok, !0))
        }
      },
      yk = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (eE = 1 / 0), eE < 0) {
          const OO = AE(),
            yO = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((yO => "hidden" === yO.name && yO.startTime >= OO))?.startTime;
          eE = yO ?? ME(), addEventListener("visibilitychange", Ok, !0), addEventListener("prerenderingchange", Ok, !0), PE((() => {
            setTimeout((() => {
              eE = ME()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return eE
          },
          onHidden(OO) {
            SE.add(OO)
          }
        }
      },
      Ek = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          EO = arguments.length > 2 ? arguments[2] : void 0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          LO = arguments.length > 4 ? arguments[4] : void 0,
          zO = arguments.length > 5 ? arguments[5] : void 0,
          nO = arguments.length > 6 ? arguments[6] : void 0;
        const dO = qE(),
          BO = dO?.navigationId || 0;
        let HO = "navigate";
        return EO ? HO = EO : CE() >= 0 ? HO = "back-forward-cache" : dO && (document.prerendering || AE() > 0 ? HO = "prerender" : document.wasDiscarded ? HO = "restore" : dO.type && (HO = dO.type.replace(/_/g, "-"))), {
          name: OO,
          value: yO,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: HO,
          navigationId: kO || BO,
          navigationInteractionId: LO,
          navigationURL: zO || dO?.name,
          navigationStartTime: nO || 0
        }
      },
      kk = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const kO = OO.filter((OO => PerformanceObserver.supportedEntryTypes.includes(OO)));
          if (kO.length > 0) {
            const OO = new PerformanceObserver((OO => {
              queueMicrotask((() => {
                const EO = OO.getEntries();
                kO.length > 1 && EO.sort(((OO, yO) => OO.startTime + OO.duration - (yO.startTime + yO.duration))), yO(EO)
              }))
            }));
            for (const yO of kO) OO.observe({
              type: yO,
              buffered: !0,
              ...EO
            });
            return OO
          }
        } catch {}
      },
      Lk = OO => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && OO && OO.reportSoftNavs,
      zk = (OO, yO) => {
        if (OO.set(yO.navigationId, yO), OO.size > 2) {
          const yO = OO.keys().next().value;
          void 0 !== yO && OO.delete(yO)
        }
      },
      nk = OO => {
        let yO = !1;
        return () => {
          yO || (OO(), yO = !0)
        }
      };
    class dk {
      u
    }
    const Bk = OO => {
        document.prerendering ? addEventListener("prerenderingchange", OO, !0) : OO()
      },
      Hk = [1800, 3e3],
      Qk = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = Lk(yO);
        Bk((() => {
          const kO = XE(yO, dk),
            LO = yk();
          let zO, nO = Ek("FCP");
          const dO = kk(["paint"], (OO => {
            for (const yO of OO) "first-contentful-paint" === yO.name && (dO.disconnect(), yO.startTime < LO.firstHiddenTime && (nO.value = Math.max(yO.startTime - AE(), 0), nO.entries.push(yO), nO.navigationId = yO.navigationId || nO.navigationId, zO(!0)))
          }));
          dO && (zO = rE(OO, nO, Hk, yO.reportAllChanges), PE((EO => {
            nO = Ek("FCP", -1, "back-forward-cache", nO.navigationId, nO.navigationInteractionId, nO.navigationURL, CE()), zO = rE(OO, nO, Hk, yO.reportAllChanges), WE((() => {
              nO.value = performance.now() - EO.timeStamp, zO(!0)
            }))
          }))), EO && kk(["soft-navigation"], (EO => {
            EO.forEach((EO => {
              kO.u && EO.navigationId && zk(kO.u, EO);
              const LO = Math.max((EO.presentationTime || EO.paintTime || 0) - EO.startTime, 0);
              nO = Ek("FCP", LO, "soft-navigation", EO.navigationId, EO.interactionId, EO.name, EO.startTime), zO = rE(OO, nO, Hk, yO.reportAllChanges), zO(!0)
            }))
          }), yO)
        }))
      },
      hk = [.1, .25],
      Vk = OO => OO.find((OO => 1 === OO.node?.nodeType)) || OO[0];
    let tk = 0,
      gk = 1 / 0,
      wk = 0;
    const bk = OO => {
      for (const yO of OO) yO.interactionId && (gk = Math.min(gk, yO.interactionId), wk = Math.max(wk, yO.interactionId), tk = wk ? (wk - gk) / 7 + 1 : 0)
    };
    let Dk;
    const Uk = () => Dk ? tk : performance.interactionCount ?? 0;
    class Rk {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Uk() - this.h
      }
      D() {
        this.h = Uk(), this.v.length = 0, this.p.clear()
      }
      S(OO) {
        const yO = this.T(),
          EO = Math.min(this.v.length - 1, Math.floor(yO / 50));
        return !yO || -1 !== EO || "soft-navigation" !== OO && "back-forward-cache" !== OO ? this.v[EO] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(OO) {
        if (this.m?.(OO), !OO.interactionId) return;
        const yO = this.v.at(-1);
        let EO = this.p.get(OO.interactionId);
        if (EO || this.v.length < 10 || OO.duration > yO.k) {
          if (EO ? OO.duration > EO.k ? (EO.entries = [OO], EO.k = OO.duration) : OO.duration === EO.k && OO.startTime === EO.entries[0].startTime && EO.entries.push(OO) : (EO = {
              id: OO.interactionId,
              entries: [OO],
              k: OO.duration
            }, this.p.set(EO.id, EO), this.v.push(EO)), this.v.sort(((OO, yO) => yO.k - OO.k)), this.v.length > 10) {
            const OO = this.v.splice(10);
            for (const yO of OO) this.p.delete(yO.id)
          }
          this.M?.(EO)
        }
      }
    }
    const Kk = OO => {
        const yO = "requestIdleCallback" in globalThis ? 1e3 : 0,
          EO = globalThis.requestIdleCallback || setTimeout,
          kO = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) OO();
        else {
          const LO = nk(OO);
          let zO = -1;
          const nO = () => {
            kO(zO), LO()
          };
          addEventListener("visibilitychange", nO, {
            once: !0,
            capture: !0
          }), zO = EO((() => {
            removeEventListener("visibilitychange", nO, {
              capture: !0
            }), LO()
          }), {
            timeout: yO
          })
        }
      },
      ck = [200, 500],
      Fk = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = XE(yO = Object.assign({}, yO), Rk);
        let kO = [],
          LO = [],
          zO = 0;
        const nO = new WeakMap,
          dO = new WeakMap;
        let BO = !1;
        const HO = () => {
            BO || (BO = !0, Kk(QO))
          },
          QO = () => {
            const OO = new Set(EO.v.map((OO => nO.get(OO.entries[0])))),
              yO = LO.length - 10;
            LO = LO.filter(((EO, kO) => kO >= yO || OO.has(EO)));
            const dO = new Set;
            for (const EO of LO) {
              const OO = hO(EO.startTime, EO.processingEnd);
              for (const yO of OO) dO.add(yO)
            }
            const HO = kO.length - 10;
            kO = kO.filter(((OO, yO) => dO.has(OO) || yO >= HO && OO.startTime > zO)), BO = !1
          };
        EO.m = OO => {
          const EO = OO.startTime + OO.duration;
          let kO;
          zO = Math.max(zO, OO.processingEnd);
          for (let zO = LO.length - 1; zO >= 0; zO--) {
            const nO = LO[zO];
            if (Math.abs(EO - nO.renderTime) <= 8) {
              kO = nO, kO.startTime = Math.min(OO.startTime, kO.startTime), kO.processingStart = Math.min(OO.processingStart, kO.processingStart), kO.processingEnd = Math.max(OO.processingEnd, kO.processingEnd), yO.includeProcessedEventEntries && kO.entries.push(OO);
              break
            }
          }
          kO || (kO = {
            startTime: OO.startTime,
            processingStart: OO.processingStart,
            processingEnd: OO.processingEnd,
            renderTime: EO,
            entries: yO.includeProcessedEventEntries ? [OO] : []
          }, LO.push(kO)), OO.interactionId && nO.set(OO, kO), HO()
        }, EO.M = OO => {
          if (!dO.get(OO)) {
            const EO = OO.entries.find((OO => OO.target))?.target;
            if (EO) {
              const kO = yO.generateTarget?.(EO) ?? IE(EO);
              dO.set(OO, kO)
            } else {
              const yO = OO.entries.find((OO => OO.targetSelector))?.targetSelector;
              yO && dO.set(OO, yO)
            }
          }
        };
        const hO = (OO, yO) => {
          const EO = [];
          for (const LO of kO)
            if (!(LO.startTime + LO.duration < OO)) {
              if (LO.startTime > yO) break;
              EO.push(LO)
            } return EO
        };
        kk(["long-animation-frame"], (OO => {
            kO = kO.concat(OO), HO()
          }), yO),
          function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const EO = yk();
            Bk((() => {
              "interactionCount" in performance || Dk || (Dk = kk(["event"], bk, {
                durationThreshold: 0
              }));
              let kO, LO = Ek("INP");
              const zO = XE(yO, Rk),
                nO = (EO, nO, dO, BO, HO) => {
                  zO.D(), LO = Ek("INP", -1, EO, nO, dO, BO, HO), kO = rE(OO, LO, ck, yO.reportAllChanges)
                },
                dO = () => {
                  const OO = zO.S(LO.navigationType);
                  OO && OO.k !== LO.value && (LO.value = OO.k, LO.entries = OO.entries, kO())
                },
                BO = OO => {
                  dO(), kO(!0), nO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime)
                },
                HO = function(OO) {
                  let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Kk((() => {
                    for (const yO of OO) "soft-navigation" !== yO.entryType ? zO.l(yO) : BO(yO);
                    dO(), yO && kO(!0)
                  }))
                },
                QO = ["event", "first-input"];
              Lk(yO) && QO.push("soft-navigation");
              const hO = kk(QO, HO, {
                ...yO,
                durationThreshold: yO.durationThreshold ?? 40
              });
              kO = rE(OO, LO, ck, yO.reportAllChanges), hO && (EO.onHidden((() => {
                HO(hO.takeRecords(), !0)
              })), PE((() => {
                nO("back-forward-cache", LO.navigationId, LO.navigationInteractionId, LO.navigationURL, CE())
              })))
            }))
          }((yO => {
            OO((OO => {
              if (0 === OO.entries.length) {
                const yO = OO.navigationStartTime || 0,
                  EO = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: OO.value,
                    loadState: xE(yO)
                  };
                return Object.assign(OO, {
                  attribution: EO
                })
              }
              const yO = OO.entries[0],
                kO = nO.get(yO),
                LO = Math.max(kO.processingStart, yO.startTime),
                zO = Math.max(yO.startTime + yO.duration, LO),
                BO = Math.min(kO.processingEnd, zO),
                HO = kO.entries.sort(((OO, yO) => OO.processingStart - yO.processingStart)),
                QO = hO(yO.startTime, BO),
                VO = EO.p.get(yO.interactionId),
                tO = {
                  interactionTarget: dO.get(VO),
                  interactionType: yO.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: yO.startTime,
                  nextPaintTime: zO,
                  processedEventEntries: HO,
                  longAnimationFrameEntries: QO,
                  inputDelay: LO - yO.startTime,
                  processingDuration: BO - LO,
                  presentationDelay: zO - BO,
                  loadState: xE(yO.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (OO => {
                const yO = OO.interactionTime,
                  EO = OO.nextPaintTime;
                if (!OO.longAnimationFrameEntries?.length || !yO || !EO) return;
                const kO = OO.inputDelay,
                  LO = OO.processingDuration;
                let zO, nO, dO = 0,
                  BO = 0,
                  HO = 0,
                  QO = 0;
                for (const tO of OO.longAnimationFrameEntries) {
                  BO = BO + tO.startTime + tO.duration - tO.styleAndLayoutStart;
                  for (const OO of tO.scripts) {
                    const EO = OO.startTime + OO.duration;
                    if (EO < yO) continue;
                    const HO = EO - Math.max(yO, OO.startTime),
                      hO = OO.duration ? HO / OO.duration * OO.forcedStyleAndLayoutDuration : 0;
                    dO += HO - hO, BO += hO, HO > QO && (nO = OO.startTime < yO + kO ? "input-delay" : OO.startTime >= yO + kO + LO ? "presentation-delay" : "processing-duration", zO = OO, QO = HO)
                  }
                }
                const hO = OO.longAnimationFrameEntries.at(-1),
                  VO = hO ? hO.startTime + hO.duration : 0;
                VO >= yO + kO + LO && (HO = EO - VO), zO && nO && (OO.longestScript = {
                  entry: zO,
                  subpart: nO,
                  intersectingDuration: QO
                }), OO.totalScriptDuration = dO, OO.totalStyleAndLayoutDuration = BO, OO.totalPaintDuration = HO, OO.totalUnattributedDuration = EO - yO - dO - BO - HO
              })(tO), Object.assign(OO, {
                attribution: tO
              })
            })(yO))
          }), yO)
      };
    class fk {
      m;
      u;
      l(OO) {
        this.m?.(OO)
      }
    }
    const Gk = [2500, 4e3];
    let Zk = 50;
    const vk = [];
    kk(["resource"], (OO => {
      for (const yO of OO) vk.push(yO), vk.length > Zk && vk.shift()
    }));
    const Jk = [800, 1800],
      pk = OO => {
        document.prerendering ? Bk((() => pk(OO))) : "complete" !== document.readyState ? addEventListener("load", (() => pk(OO)), !0) : setTimeout(OO)
      },
      mk = "load_state",
      jk = "time_to_first_byte";
    var sk = class {
        constructor(OO, yO) {
          this.corePushMeasurement = OO, this.webVitalConfig = yO
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var OO;
          ! function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const EO = XE(yO = Object.assign({}, yO), uE),
              kO = new WeakMap;
            EO.t = OO => {
                if (OO?.sources?.length) {
                  const EO = Vk(OO.sources),
                    LO = EO?.node;
                  if (LO) {
                    const OO = yO.generateTarget?.(LO) ?? IE(LO);
                    kO.set(EO, OO)
                  }
                }
              },
              function(OO) {
                let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const EO = yk();
                Qk(nk((() => {
                  let kO, LO = Ek("CLS", 0);
                  const zO = XE(yO, uE),
                    nO = (EO, nO, dO, BO, HO) => {
                      LO = Ek("CLS", 0, EO, nO, dO, BO, HO), zO.o = 0, kO = rE(OO, LO, hk, yO.reportAllChanges)
                    },
                    dO = function() {
                      let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      zO.o > LO.value && (LO.value = zO.o, LO.entries = zO.i), kO(OO)
                    },
                    BO = OO => {
                      dO(!0), nO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime)
                    },
                    HO = OO => {
                      for (const yO of OO) "soft-navigation" !== yO.entryType ? zO.l(yO) : BO(yO);
                      dO()
                    },
                    QO = ["layout-shift"];
                  Lk(yO) && QO.push("soft-navigation");
                  const hO = kk(QO, HO);
                  hO && (kO = rE(OO, LO, hk, yO.reportAllChanges), EO.onHidden((() => {
                    HO(hO.takeRecords()), kO(!0)
                  })), PE((() => {
                    nO("back-forward-cache", LO.navigationId, LO.navigationInteractionId, LO.navigationURL, CE()), WE(kO)
                  })), setTimeout(kO))
                })))
              }((yO => {
                OO((OO => {
                  let yO = {};
                  if (OO.entries.length) {
                    const EO = OO.entries.reduce(((OO, yO) => OO.value > yO.value ? OO : yO));
                    if (EO?.sources?.length) {
                      const OO = Vk(EO.sources);
                      OO && (yO = {
                        largestShiftTarget: kO.get(OO),
                        largestShiftTime: EO.startTime,
                        largestShiftValue: EO.value,
                        largestShiftSource: OO,
                        largestShiftEntry: EO,
                        loadState: xE(EO.startTime)
                      })
                    }
                  }
                  return Object.assign(OO, {
                    attribution: yO
                  })
                })(yO))
              }), yO)
          }((OO => {
            const {
              loadState: yO,
              largestShiftValue: EO,
              largestShiftTime: kO,
              largestShiftTarget: LO
            } = OO.attribution, zO = this.buildInitialValues(OO);
            this.addIfPresent(zO, "largest_shift_value", EO), this.addIfPresent(zO, "largest_shift_time", kO);
            const nO = this.buildInitialContext(OO);
            this.addIfPresent(nO, mk, yO), this.addIfPresent(nO, "largest_shift_target", LO), this.pushMeasurement(zO, nO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureFCP() {
          var OO;
          ! function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const EO = XE(yO = Object.assign({}, yO), dk);
            Lk(yO) && (EO.u = new Map), Qk((yO => {
              OO((OO => {
                let yO = {
                  timeToFirstByte: 0,
                  firstByteToFCP: OO.value,
                  loadState: xE(CE())
                };
                if ("soft-navigation" !== OO.navigationType) {
                  if (OO.entries.length) {
                    const EO = qE(),
                      kO = OO.entries.at(-1);
                    if (EO) {
                      const LO = EO.responseStart,
                        zO = EO.activationStart || 0,
                        nO = Math.max(0, LO - zO);
                      yO = {
                        timeToFirstByte: nO,
                        firstByteToFCP: OO.value - nO,
                        loadState: xE(OO.entries[0].startTime),
                        navigationEntry: EO,
                        fcpEntry: kO
                      }
                    }
                  }
                } else {
                  const kO = EO.u?.get(OO.navigationId);
                  kO && (yO = {
                    timeToFirstByte: 0,
                    firstByteToFCP: OO.value,
                    loadState: "complete",
                    navigationEntry: kO
                  })
                }
                return Object.assign(OO, {
                  attribution: yO
                })
              })(yO))
            }), yO)
          }((OO => {
            const {
              firstByteToFCP: yO,
              timeToFirstByte: EO,
              loadState: kO
            } = OO.attribution, LO = this.buildInitialValues(OO);
            this.addIfPresent(LO, "first_byte_to_fcp", yO), this.addIfPresent(LO, jk, EO);
            const zO = this.buildInitialContext(OO);
            this.addIfPresent(zO, mk, kO), this.pushMeasurement(LO, zO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureINP() {
          var OO;
          Fk((OO => {
            var yO;
            const {
              interactionTime: EO,
              presentationDelay: kO,
              inputDelay: LO,
              processingDuration: zO,
              nextPaintTime: nO,
              loadState: dO,
              interactionTarget: BO,
              interactionType: HO,
              totalScriptDuration: QO,
              totalStyleAndLayoutDuration: hO,
              totalPaintDuration: VO,
              totalUnattributedDuration: tO,
              longestScript: gO
            } = OO.attribution, wO = this.buildInitialValues(OO);
            this.addIfPresent(wO, "interaction_time", EO), this.addIfPresent(wO, "presentation_delay", kO), this.addIfPresent(wO, "input_delay", LO), this.addIfPresent(wO, "processing_duration", zO), this.addIfPresent(wO, "next_paint_time", nO), this.addNumberIfDefined(wO, "total_script_duration", QO), this.addNumberIfDefined(wO, "total_style_and_layout_duration", hO), this.addNumberIfDefined(wO, "total_paint_duration", VO), this.addNumberIfDefined(wO, "total_unattributed_duration", tO), this.addNumberIfDefined(wO, "longest_script_intersecting_duration", null === gO || void 0 === gO ? void 0 : gO.intersectingDuration);
            const bO = this.buildInitialContext(OO);
            this.addIfPresent(bO, mk, dO), this.addIfPresent(bO, "interaction_target", BO), this.addIfPresent(bO, "interaction_type", HO), this.addIfPresent(bO, "longest_script_subpart", null === gO || void 0 === gO ? void 0 : gO.subpart), this.addIfPresent(bO, "longest_script_invoker_type", null === gO || void 0 === gO ? void 0 : gO.entry.invokerType), (null === (yO = this.webVitalConfig) || void 0 === yO ? void 0 : yO.trackAttributionSources) && (this.addIfPresent(bO, "longest_script_invoker", null === gO || void 0 === gO ? void 0 : gO.entry.invoker), this.addIfPresent(bO, "longest_script_source_url", null === gO || void 0 === gO ? void 0 : gO.entry.sourceURL), this.addIfPresent(bO, "longest_script_source_function_name", null === gO || void 0 === gO ? void 0 : gO.entry.sourceFunctionName), this.addIfPresent(bO, "longest_script_source_char_position", void 0 !== (null === gO || void 0 === gO ? void 0 : gO.entry.sourceCharPosition) ? String(gO.entry.sourceCharPosition) : void 0)), this.pushMeasurement(wO, bO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureLCP() {
          var OO;
          ! function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (yO = Object.assign({}, yO)).resourceBufferSize && (Zk = yO.resourceBufferSize);
            const EO = XE(yO, fk),
              kO = new WeakMap;
            Lk(yO) && (EO.u = new Map), EO.m = OO => {
                const EO = OO.element;
                if (EO) {
                  const LO = yO.generateTarget?.(EO) ?? IE(EO);
                  kO.set(OO, LO)
                } else OO.id && kO.set(OO, `#${OO.id}`)
              },
              function(OO) {
                let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  EO = !1;
                const kO = Lk(yO);
                Bk((() => {
                  let LO, zO = yk(),
                    nO = Ek("LCP");
                  const dO = XE(yO, fk),
                    BO = (kO, dO, BO, HO, QO) => {
                      nO = Ek("LCP", -1, kO, dO, BO, HO, QO), LO = rE(OO, nO, Gk, yO.reportAllChanges), EO = !1, "soft-navigation" === kO && (zO = yk(!0))
                    },
                    HO = OO => {
                      dO.u && OO.navigationId && zk(dO.u, OO), EO || LO(!0), BO("soft-navigation", OO.navigationId, OO.interactionId, OO.name, OO.startTime);
                      const yO = OO.getLargestInteractionContentfulPaint?.();
                      yO && QO([yO])
                    },
                    QO = OO => {
                      yO.reportAllChanges || kO || (OO = OO.slice(-1));
                      for (const yO of OO) {
                        if (!yO) continue;
                        if ("soft-navigation" === yO.entryType) {
                          HO(yO);
                          continue
                        }
                        let OO = 0,
                          EO = [],
                          kO = yO.startTime;
                        if ("largest-contentful-paint" === yO.entryType) OO = Math.max(yO.startTime - AE(), 0), dO.l(yO), EO = [yO];
                        else if ("interaction-contentful-paint" === yO.entryType) {
                          const LO = yO;
                          if (!nO.navigationId) continue;
                          if ("interactionId" in LO && LO.interactionId != nO.navigationInteractionId) continue;
                          kO = LO.largestContentfulPaint?.renderTime || 0, OO = Math.max(kO - yO.startTime, 0), LO.largestContentfulPaint && (dO.l(LO.largestContentfulPaint), EO = [LO.largestContentfulPaint])
                        }
                        kO < zO.firstHiddenTime && (nO.value = OO, nO.entries = EO, LO())
                      }
                    },
                    hO = ["largest-contentful-paint"];
                  kO && hO.push("interaction-contentful-paint", "soft-navigation");
                  const VO = kk(hO, QO);
                  if (VO) {
                    LO = rE(OO, nO, Gk, yO.reportAllChanges);
                    const zO = ["keydown", "click", "visibilitychange"],
                      dO = OO => {
                        if (OO.isTrusted && !EO) {
                          const OO = nO.id;
                          Kk((() => {
                            if (!EO) {
                              if (!kO) {
                                VO.disconnect();
                                for (const OO of zO) removeEventListener(OO, dO, {
                                  capture: !0
                                })
                              }
                              OO === nO.id && (EO = !0, LO(!0))
                            }
                          }))
                        }
                      };
                    for (const OO of zO) addEventListener(OO, dO, {
                      capture: !0
                    });
                    PE((kO => {
                      BO("back-forward-cache", nO.navigationId, nO.navigationInteractionId, nO.navigationURL, CE()), LO = rE(OO, nO, Gk, yO.reportAllChanges), WE((() => {
                        nO.value = performance.now() - kO.timeStamp, EO = !0, LO(!0)
                      }))
                    }))
                  }
                }))
              }((yO => {
                OO((OO => {
                  let yO = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: OO.value
                  };
                  if (OO.entries.length) {
                    const LO = OO.entries.at(-1),
                      zO = OO => OO.name === LO.url && (OO.requestStart || OO.startTime) <= LO.startTime,
                      nO = LO.url && (vk.findLast(zO) || performance.getEntriesByType("resource").findLast(zO));
                    let dO;
                    yO.target = kO.get(LO), yO.lcpEntry = LO, LO.url && (yO.url = LO.url), nO && (yO.lcpResourceEntry = nO);
                    let BO = 0,
                      HO = 0;
                    if ("soft-navigation" !== OO.navigationType ? (dO = qE(), BO = dO?.activationStart ?? 0, HO = dO?.responseStart ?? 0) : (BO = OO.navigationStartTime || 0, dO = EO.u?.get(OO.navigationId)), dO) {
                      const EO = Math.max(0, HO - BO),
                        kO = Math.max(EO, nO ? (nO.requestStart || nO.startTime) - BO : 0),
                        LO = Math.min(OO.value, Math.max(kO, nO ? nO.responseEnd - BO : 0));
                      yO = {
                        ...yO,
                        timeToFirstByte: EO,
                        resourceLoadDelay: kO - EO,
                        resourceLoadDuration: LO - kO,
                        elementRenderDelay: OO.value - LO,
                        navigationEntry: dO
                      }
                    }
                  }
                  return Object.assign(OO, {
                    attribution: yO
                  })
                })(yO))
              }), yO)
          }((OO => {
            var yO;
            const {
              elementRenderDelay: EO,
              resourceLoadDelay: kO,
              resourceLoadDuration: LO,
              timeToFirstByte: zO,
              target: nO,
              url: dO,
              lcpResourceEntry: BO
            } = OO.attribution, HO = this.buildInitialValues(OO);
            this.addIfPresent(HO, "element_render_delay", EO), this.addIfPresent(HO, "resource_load_delay", kO), this.addIfPresent(HO, "resource_load_duration", LO), this.addIfPresent(HO, jk, zO);
            const QO = this.buildInitialContext(OO);
            this.addIfPresent(QO, "element", nO), (null === (yO = this.webVitalConfig) || void 0 === yO ? void 0 : yO.trackAttributionSources) && (this.addIfPresent(QO, "resource_url", dO), this.addIfPresent(QO, "resource_delivery_type", null === BO || void 0 === BO ? void 0 : BO.deliveryType), this.addIfPresent(QO, "resource_initiator_type", null === BO || void 0 === BO ? void 0 : BO.initiatorType)), this.pushMeasurement(HO, QO)
          }), {
            reportAllChanges: null === (OO = this.webVitalConfig) || void 0 === OO ? void 0 : OO.reportAllChanges
          })
        }
        measureTTFB() {
          var OO;
          ! function(OO) {
            ! function(OO) {
              let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const EO = Lk(yO);
              let kO = Ek("TTFB"),
                LO = rE(OO, kO, Jk, yO.reportAllChanges);
              pk((() => {
                const zO = qE();
                if (zO) {
                  const nO = zO.responseStart;
                  kO.value = Math.max(nO - AE(), 0), kO.entries = [zO], LO(!0), PE((() => {
                    kO = Ek("TTFB", 0, "back-forward-cache", kO.navigationId, kO.navigationInteractionId, kO.navigationURL, CE()), LO = rE(OO, kO, Jk, yO.reportAllChanges), LO(!0)
                  })), EO && kk(["soft-navigation"], (EO => {
                    EO.forEach((EO => {
                      EO.navigationId && (kO = Ek("TTFB", 0, "soft-navigation", EO.navigationId, EO.interactionId, EO.name, EO.startTime), kO.entries = [EO], LO = rE(OO, kO, Jk, yO.reportAllChanges), LO(!0))
                    }))
                  }), yO)
                }
              }))
            }((yO => {
              OO((OO => {
                const yO = OO.entries[0];
                let EO = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: yO
                };
                if (OO.entries.length && yO instanceof PerformanceNavigationTiming) {
                  const kO = yO.activationStart || 0,
                    LO = Math.max((yO.workerStart || yO.fetchStart || 0) - kO, 0),
                    zO = Math.max(yO.domainLookupStart - kO, 0),
                    nO = Math.max(yO.connectStart - kO, 0),
                    dO = Math.max(yO.connectEnd - kO, 0);
                  EO = {
                    waitingDuration: LO,
                    cacheDuration: zO - LO,
                    dnsDuration: nO - zO,
                    connectionDuration: dO - nO,
                    requestDuration: OO.value - dO,
                    navigationEntry: yO
                  }
                }
                return Object.assign(OO, {
                  attribution: EO
                })
              })(yO))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((OO => {
            const {
              dnsDuration: yO,
              connectionDuration: EO,
              requestDuration: kO,
              waitingDuration: LO,
              cacheDuration: zO
            } = OO.attribution, nO = this.buildInitialValues(OO);
            this.addIfPresent(nO, "dns_duration", yO), this.addIfPresent(nO, "connection_duration", EO), this.addIfPresent(nO, "request_duration", kO), this.addIfPresent(nO, "waiting_duration", LO), this.addIfPresent(nO, "cache_duration", zO);
            const dO = this.buildInitialContext(OO);
            this.pushMeasurement(nO, dO)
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
          var yO;
          const EO = null !== (yO = Oy("com.grafana.faro.lastNavigationId", eO)) && void 0 !== yO ? yO : lE;
          return {
            id: OO.id,
            rating: OO.rating,
            navigation_type: OO.navigationType,
            navigation_entry_id: EO
          }
        }
        pushMeasurement(OO, yO) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: OO
          }, {
            context: yO
          })
        }
        addIfPresent(OO, yO, EO) {
          EO && (OO[yO] = EO)
        }
        addNumberIfDefined(OO, yO, EO) {
          void 0 !== EO && (OO[yO] = EO)
        }
      },
      ik = class extends yE {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = EE
        }
        initialize() {
          this.logDebug("Initializing"), new sk(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const lk = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Tk() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const yO of OO)
        if ("traceparent" === yO.name) {
          if (!lk.test(yO.description)) continue;
          const [, OO, EO] = yO.description.split("-");
          if (null != OO && null != EO) return {
            traceId: OO,
            spanId: EO
          };
          break
        }
    }

    function uk(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: EO,
        monoNow: kO
      } = yO;
      return Math.min(EO, EO - (kO - OO))
    }

    function qk(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [EO, kO] of Object.entries(yO)) {
        const yO = OO[EO];
        return null != yO && (mO(kO) ? kO.includes(yO) : yO === kO)
      }
      return !0
    }

    function xk(OO) {
      const {
        connectEnd: yO,
        connectStart: EO,
        decodedBodySize: kO,
        domainLookupEnd: LO,
        domainLookupStart: zO,
        duration: nO,
        encodedBodySize: dO,
        fetchStart: BO,
        initiatorType: HO,
        name: QO,
        nextHopProtocol: hO,
        redirectEnd: VO,
        redirectStart: tO,
        renderBlockingStatus: gO,
        requestStart: wO,
        responseEnd: bO,
        responseStart: DO,
        responseStatus: UO,
        secureConnectionStart: RO,
        transferSize: KO,
        workerStart: cO
      } = OO;
      return {
        name: QO,
        httpHost: Ik(QO),
        duration: Yk(nO),
        tcpHandshakeTime: Yk(yO - EO),
        dnsLookupTime: Yk(LO - zO),
        tlsNegotiationTime: Yk(yO - RO),
        responseStatus: Yk(UO),
        redirectTime: Yk(VO - tO),
        requestTime: Yk(DO - wO),
        responseTime: Yk(bO - DO),
        fetchTime: Yk(bO - BO),
        serviceWorkerTime: Yk(cO > 0 ? BO - cO : 0),
        decodedBodySize: Yk(kO),
        encodedBodySize: Yk(dO),
        cacheHitStatus: function() {
          let OO = "fullLoad";
          0 === KO ? kO > 0 && (OO = "cache") : null != UO ? 304 === UO && (OO = "conditionalFetch") : dO > 0 && KO < dO && (OO = "conditionalFetch");
          return OO
        }(),
        renderBlockingStatus: Yk(gO),
        protocol: hO,
        initiatorType: HO,
        visibilityState: document.visibilityState,
        ttfb: Yk(DO - wO),
        transferSize: Yk(KO)
      }
    }

    function Nk(OO) {
      const {
        activationStart: yO,
        domComplete: EO,
        domContentLoadedEventEnd: kO,
        domContentLoadedEventStart: LO,
        domInteractive: zO,
        fetchStart: nO,
        loadEventEnd: dO,
        loadEventStart: BO,
        responseStart: HO,
        type: QO
      } = OO, hO = function() {
        var OO;
        return null != (null === (OO = performance.timing) || void 0 === OO ? void 0 : OO.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Qy(Qy({}, xk(OO)), {}, {
        pageLoadTime: Yk(EO - nO),
        documentParsingTime: Yk(hO ? zO - hO : null),
        domProcessingTime: Yk(EO - zO),
        domContentLoadHandlerTime: Yk(kO - LO),
        onLoadTime: Yk(dO - BO),
        ttfb: Yk(Math.max(HO - (null !== yO && void 0 !== yO ? yO : 0), 0)),
        type: QO
      })
    }

    function Ik(OO) {
      try {
        return new URL(OO).host || lE
      } catch (yO) {
        return lE
      }
    }

    function Yk(OO) {
      return null == OO ? lE : "number" === typeof OO ? Math.round(OO > 0 ? OO : 0).toString() : OO.toString()
    }
    const Xk = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function ak(OO, yO, EO, kO, LO, zO, nO) {
      try {
        var dO = OO[zO](nO),
          BO = dO.value
      } catch (OO) {
        return void EO(OO)
      }
      dO.done ? yO(BO) : Promise.resolve(BO).then(kO, LO)
    }

    function Ck(OO) {
      return function() {
        var yO = this,
          EO = arguments;
        return new Promise((function(kO, LO) {
          var zO = OO.apply(yO, EO);

          function nO(OO) {
            ak(zO, kO, LO, nO, dO, "next", OO)
          }

          function dO(OO) {
            ak(zO, kO, LO, nO, dO, "throw", OO)
          }
          nO(void 0)
        }))
      }
    }
    const Pk = new UE;
    var rk = class extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = EE
      }
      initialize() {
        var OO = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let yO = !1;
        const EO = () => {
          ! function(OO) {
            if ("complete" === document.readyState) OO();
            else {
              const yO = () => {
                "complete" === document.readyState && (OO(), document.removeEventListener("readystatechange", yO))
              };
              document.addEventListener("readystatechange", yO)
            }
          }(Ck((function*() {
            if (yO) return;
            const EO = OO.api.pushEvent,
              {
                faroNavigationId: kO
              } = yield function(OO) {
                let yO;
                const EO = new Promise((OO => {
                  yO = OO
                }));
                return new PerformanceObserver((EO => {
                  var kO;
                  const [LO] = EO.getEntries();
                  if (null == LO || WO(LO.name)) return;
                  const zO = LO.toJSON();
                  let nO = Tk(null === zO || void 0 === zO ? void 0 : zO.serverTiming);
                  const dO = null !== (kO = Oy("com.grafana.faro.lastNavigationId", eO)) && void 0 !== kO ? kO : lE,
                    BO = Qy(Qy({}, Nk(zO)), {}, {
                      faroNavigationId: Dy(),
                      faroPreviousNavigationId: dO
                    });
                  yy("com.grafana.faro.lastNavigationId", BO.faroNavigationId, eO), OO("faro.performance.navigation", BO, void 0, {
                    spanContext: nO,
                    timestampOverwriteMs: uk(zO.startTime)
                  }), yO(BO)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), EO
              }(EO);
            yO || null == kO || function(OO, yO, EO, kO) {
              const LO = kO.trackResources;
              new PerformanceObserver((kO => {
                const zO = kO.getEntries(),
                  nO = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const dO of zO) {
                  if (WO(dO.name)) continue;
                  null === EO || void 0 === EO || EO.notify({
                    type: "resource"
                  });
                  const kO = dO.toJSON();
                  let zO = Tk(null === kO || void 0 === kO ? void 0 : kO.serverTiming);
                  (null == LO && qk(kO, Xk) || LO) && yO("faro.performance.resource", Qy(Qy({}, xk(kO)), {}, {
                    faroNavigationId: OO,
                    faroResourceId: Dy()
                  }), void 0, {
                    spanContext: zO,
                    timestampOverwriteMs: uk(kO.startTime, nO)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(kO, EO, Pk, OO.config)
          })))
        };
        this.cancelInitialization = () => {
          yO = !0, document.removeEventListener("prerenderingchange", EO)
        }, document.prerendering ? document.addEventListener("prerenderingchange", EO, {
          once: !0
        }) : EO()
      }
      destroy() {
        var OO;
        null === (OO = this.cancelInitialization) || void 0 === OO || OO.call(this), this.cancelInitialization = void 0
      }
    };
    const Wk = "data-faro-user-action-name",
      Ak = Wk.replace(/-name$/, "-timeout"),
      ek = 1e3;

    function Sk(OO) {
      return `data-${(OO.startsWith("data-")?OO.slice(5):OO).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Mk(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xy;
      if (void 0 === OO) return yO;
      let kO = NaN;
      try {
        kO = "string" === typeof OO && "" === OO.trim() ? NaN : Number(OO)
      } catch (LO) {}
      return !Number.isFinite(kO) || kO <= 0 ? (EO(`initialActivityTimeout must be a finite number greater than zero; using ${yO} ms`), yO) : kO > 1e3 ? (EO(`initialActivityTimeout cannot exceed ${ek} ms; clamping to the maximum`), ek) : kO
    }

    function OL(OO, yO, EO) {
      return void 0 !== OO && window.clearTimeout(OO), window.setTimeout((() => {
        yO()
      }), EO)
    }

    function yL(OO) {
      return OO.type === DE
    }
    let EL, kL;

    function LL() {
      return EL || (EL = new UE), kL || (kL = new MutationObserver(((OO, yO) => {
        EL.notify({
          type: "dom-mutation"
        })
      })), kL.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), EL
    }
    const zL = "fetch",
      nL = "xhr";
    let dL, BL, HL, QL, hL = !1;

    function VL() {
      if (dL) return dL;

      function OO(OO) {
        dL.notify({
          type: bE,
          request: OO
        })
      }

      function yO(OO) {
        dL.notify({
          type: DE,
          request: OO
        })
      }
      return dL = new UE, hL || (! function(OO) {
        let {
          onRequestEnd: yO,
          onRequestStart: EO
        } = OO;
        HL || (HL = window.fetch);
        window.fetch = function() {
          var OO, kO;
          const LO = null !== (OO = AO(arguments[0])) && void 0 !== OO ? OO : "",
            zO = WO(LO),
            nO = (null !== (kO = arguments[1]) && void 0 !== kO ? kO : {}).method,
            dO = Dy();
          return zO || EO({
            url: LO,
            method: nO,
            requestId: dO,
            apiType: zL
          }), HL.apply(this, arguments).then((OO => (zO || yO({
            url: LO,
            method: nO,
            requestId: dO,
            apiType: zL
          }), OO))).catch((OO => {
            throw zO || yO({
              url: LO,
              method: nO,
              requestId: dO,
              apiType: zL
            }), OO
          }))
        }
      }({
        onRequestStart: OO,
        onRequestEnd: yO
      }), function(OO) {
        let {
          onRequestStart: yO,
          onRequestEnd: EO
        } = OO;
        BL || (BL = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const OO = arguments[1],
            kO = WO(OO),
            LO = arguments[0],
            zO = Dy();
          this.addEventListener("loadstart", (function() {
            kO || yO({
              url: OO,
              method: LO,
              requestId: zO,
              apiType: nL
            })
          })), this.addEventListener("load", (function() {
            kO || EO({
              url: OO,
              method: LO,
              requestId: zO,
              apiType: nL
            })
          })), this.addEventListener("error", (function() {
            kO || EO({
              url: OO,
              method: LO,
              requestId: zO,
              apiType: nL
            })
          })), this.addEventListener("abort", (function() {
            kO || EO({
              url: OO,
              method: LO,
              requestId: zO,
              apiType: nL
            })
          })), BL.apply(this, arguments)
        }
      }({
        onRequestStart: OO,
        onRequestEnd: yO
      }), hL = !0), dL
    }
    let tL, gL = !1;
    let wL = function(OO) {
      return OO[OO.Started = 0] = "Started", OO[OO.Halted = 1] = "Halted", OO[OO.Cancelled = 2] = "Cancelled", OO[OO.Ended = 3] = "Ended", OO
    }({});
    var bL = class {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = OO, this.logDebug = yO, this.initialActivityTimeout = EO, this.http = VL(), this.dom = LL(), this.perf = (QL || (QL = new UE), gL || (tL = Pk.subscribe((OO => {
          "resource" === OO.type && QL.notify({
            type: "resource-entry"
          })
        })), gL = !0), QL), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new UE).merge(this.http, this.dom, this.perf).takeWhile((() => [wL.Started, wL.Halted].includes(this.userAction.getState()))).filter((OO => !!(this.userAction.getState() !== wL.Halted || yL(OO) && this.runningRequests.has(OO.request.requestId)))).subscribe((OO => {
          (function(OO) {
            return OO.type === bE
          })(OO) && this.runningRequests.set(OO.request.requestId, OO.request), yL(OO) && this.runningRequests.delete(OO.request.requestId), yL(OO) ? this.userAction.getState() === wL.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((OO => [wL.Ended, wL.Cancelled].includes(OO))).first().subscribe((() => this.cleanup())), this.startupTid = OL(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === wL.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === wL.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = OL(this.haltTid, (() => {
          this.userAction.getState() === wL.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var OO, yO;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (OO = this.allMonitorsSub) || void 0 === OO || OO.unsubscribe(), null === (yO = this.stateSub) || void 0 === yO || yO.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(OO) {
        void 0 !== OO && window.clearTimeout(OO)
      }
    };

    function DL(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xy;
      var EO;
      const {
        api: kO,
        config: LO,
        internalLogger: zO
      } = OO, nO = Mk(null === (EO = LO.userActionsInstrumentation) || void 0 === EO ? void 0 : EO.initialActivityTimeout, 100, yO);
      return {
        processUserEvent: function(OO) {
          var yO, EO;
          const zO = null !== (yO = null === (EO = LO.userActionsInstrumentation) || void 0 === EO ? void 0 : EO.dataAttributeName) && void 0 !== yO ? yO : Wk,
            nO = OO.target;
          if (!(nO instanceof Element)) return;
          const dO = function(OO, yO) {
              let EO = OO;
              for (; EO;) {
                if (EO.hasAttribute(yO)) return EO;
                EO = EO.parentElement
              }
              return null
            }(nO, Sk(zO)),
            BO = function(OO, yO) {
              if (!OO) return;
              const EO = function(OO) {
                  return Sk(OO).slice(5).replace(/-(.)/g, ((OO, yO) => yO.toUpperCase()))
                }(yO),
                kO = OO.dataset;
              for (const LO in kO)
                if (LO === EO) return kO[LO]
            }(dO, zO);
          if (!dO || !BO) return;
          const HO = function(OO, yO) {
            const EO = OO.getAttribute(function(OO) {
              const yO = Sk(OO);
              return yO.endsWith("-name") ? `${yO.slice(0,-5)}-timeout` : `${yO}-timeout`
            }(yO));
            return null === EO ? void 0 : Number(EO)
          }(dO, zO);
          kO.startUserAction(BO, {}, {
            triggerName: OO.type,
            initialActivityTimeout: HO
          })
        },
        processUserActionStarted: function(OO, EO) {
          const kO = OO,
            LO = Mk(EO, nO, yO);
          new bL(kO, zO.debug, LO).attach()
        }
      }
    }
    const UL = "user_action_start",
      RL = {
        Normal: "normal",
        Critical: "critical"
      };
    var KL = class {
        constructor() {
          this.buffer = []
        }
        addItem(OO) {
          this.buffer.push(OO)
        }
        flushBuffer(OO) {
          if (pO(OO))
            for (const yO of this.buffer) OO(yO);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      cL = class extends UE {
        constructor(OO) {
          let {
            name: yO,
            parentId: EO,
            trigger: kO,
            transports: LO,
            attributes: zO,
            trackUserActionsExcludeItem: nO,
            importance: dO = RL.Normal,
            pushEvent: BO
          } = OO;
          super(), this.name = yO, this.attributes = zO, this.id = Dy(), this.trigger = kO, this.parentId = null !== EO && void 0 !== EO ? EO : this.id, this.trackUserActionsExcludeItem = nO, this.importance = dO, this._pushEvent = BO, this._itemBuffer = new KL, this._transports = LO, this._state = 0, this._start()
        }
        addItem(OO) {
          return 0 === this._state && (this._itemBuffer.addItem(OO), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = Vy(), this._startTimeMono = ty())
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
          const OO = Vy(),
            yO = ty() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((OO => {
            if (function(OO, yO) {
                return (null === yO || void 0 === yO ? void 0 : yO(OO)) || "measurement" === OO.type && "web-vitals" === OO.payload.type
              }(OO, this.trackUserActionsExcludeItem)) return void this._transports.execute(OO);
            const yO = Sy(Sy({}, OO), {}, {
              payload: Sy(Sy({}, OO.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(yO)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Sy({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: OO.toString(),
            userActionDuration: yO.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Ty(this.attributes)), void 0, {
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
    const FL = new UE;

    function fL(OO, yO) {
      return !!OO && (0 === (null === OO || void 0 === OO ? void 0 : OO.getState()) && (OO.addItem(yO), !0))
    }
    var GL = class extends yE {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = EE
        }
        initialize() {
          const {
            processUserEvent: OO,
            processUserActionStarted: yO
          } = DL(wO, (OO => this.logWarn(OO)));
          this._processUserEvent = OO, this._processKeydown = yO => {
            [" ", "Enter"].includes(yO.key) && OO(yO)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = FL.subscribe((OO => {
            let {
              type: EO,
              userAction: kO,
              initialActivityTimeout: LO
            } = OO;
            "user_action_start" === EO && yO(kO, LO)
          }))
        }
        destroy() {
          var OO;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (OO = this._userActionSub) || void 0 === OO || OO.unsubscribe()
        }
      },
      ZL = class extends yE {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = EE, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(OO) {
          const yO = {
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
          this.api.pushEvent("securitypolicyviolation", Ty(yO))
        }
      };
    var vL = class extends UE {
      constructor(OO, yO) {
        var EO, kO, LO, zO;
        super(), this._tracking = !1, this.eventsObservable = OO, this._options = {
          inactivityMs: null !== (EO = null === yO || void 0 === yO ? void 0 : yO.inactivityMs) && void 0 !== EO ? EO : 100,
          drainTimeoutMs: null !== (kO = null === yO || void 0 === yO ? void 0 : yO.drainTimeoutMs) && void 0 !== kO ? kO : 1e4,
          isOperationStart: null !== (LO = null === yO || void 0 === yO ? void 0 : yO.isOperationStart) && void 0 !== LO ? LO : () => {},
          isOperationEnd: null !== (zO = null === yO || void 0 === yO ? void 0 : yO.isOperationEnd) && void 0 !== zO ? zO : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((OO => {
          var yO;
          this._lastEventTime = ty(), null === (yO = this._currentEvents) || void 0 === yO || yO.push(OO);
          const EO = this._options.isOperationStart(OO);
          var kO;
          EO && (null === (kO = this._activeOperations) || void 0 === kO || kO.set(EO, !0));
          const LO = this._options.isOperationEnd(OO);
          var zO;
          LO && (null === (zO = this._activeOperations) || void 0 === zO || zO.delete(LO));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = ty(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let OO;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), OO = this.hasActiveOperations() ? ty() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: OO
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = JL(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = JL(this._drainTid, (() => {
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

    function JL(OO, yO, EO) {
      return OO && clearTimeout(OO), OO = setTimeout((() => {
        yO()
      }), EO)
    }
    let pL;
    const mL = new Set,
      jL = new Map;
    let sL, oL, iL, lL, TL, uL, qL, xL, NL = !1;
    var IL = class extends yE {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = EE
      }
      initialize() {
        const OO = VL(),
          yO = LL(),
          EO = function() {
            function OO(OO, yO) {
              const EO = null !== yO && void 0 !== yO ? yO : location.href;
              EO !== oL && (sL.notify({
                type: "url-change",
                from: oL,
                to: EO,
                trigger: OO
              }), oL = EO)
            }
            if (sL || (sL = new UE, oL = location.href), !NL)
              if ("navigation" in window && "NavigateEvent" in window) {
                qL = yO => {
                  try {
                    const EO = null === yO || void 0 === yO ? void 0 : yO.destination;
                    (null === EO || void 0 === EO ? void 0 : EO.sameDocument) && "string" === typeof EO.url && OO("navigate", EO.url)
                  } catch (EO) {}
                }, window.navigation.addEventListener("navigate", qL);
                const yO = window.NavigateEvent;
                yO && yO.prototype && "function" === typeof yO.prototype.intercept && (xL || (xL = yO.prototype.intercept), yO.prototype.intercept = function(yO) {
                  try {
                    const yO = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      EO = null === this || void 0 === this ? void 0 : this.destination;
                    yO && EO && !1 === EO.sameDocument && "string" === typeof EO.url && OO("navigate-intercept", EO.url)
                  } catch (EO) {}
                  return xL.call(this, yO)
                }), NL = !0
              } else iL || (iL = window.history.pushState), window.history.pushState = function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                const LO = iL.apply(window.history, EO);
                return OO("pushState"), LO
              }, lL || (lL = window.history.replaceState), window.history.replaceState = function() {
                for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
                const LO = lL.apply(window.history, EO);
                return OO("replaceState"), LO
              }, TL = () => OO("popstate"), uL = () => OO("hashchange"), window.addEventListener("popstate", TL), window.addEventListener("hashchange", uL), NL = !0;
            return sL
          }(),
          kO = (LO = ["pointerdown", "keydown"], pL || (pL = new UE), LO.forEach((OO => {
            if (!mL.has(OO)) {
              const yO = () => {
                pL.notify({
                  type: "interaction",
                  name: OO
                })
              };
              window.addEventListener(OO, yO), mL.add(OO), jL.set(OO, yO)
            }
          })), pL);
        var LO;
        const zO = new vL((new UE).merge(OO, yO, EO), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: OO => function(OO) {
            return OO.type === bE
          }(OO) ? OO.request.requestId : void 0,
          isOperationEnd: OO => function(OO) {
            return OO.type === DE
          }(OO) ? OO.request.requestId : void 0
        });
        zO.filter((OO => "tracking-ended" === OO.message)).subscribe((OO => {
          var yO, EO;
          if ((null === (yO = OO.events) || void 0 === yO ? void 0 : yO.some((OO => "url-change" === OO.type))) && (null === (EO = OO.events) || void 0 === EO ? void 0 : EO.some((OO => "dom-mutation" === OO.type)))) {
            var kO;
            const yO = null === (kO = OO.events) || void 0 === kO ? void 0 : kO.find((OO => "url-change" === OO.type));
            wO.api.pushEvent("faro.navigation", {
              fromUrl: null === yO || void 0 === yO ? void 0 : yO.from,
              toUrl: null === yO || void 0 === yO ? void 0 : yO.to,
              sameDocument: String(!0),
              duration: OO.duration
            })
          }
        })), kO.subscribe((() => {
          zO.startTracking()
        }))
      }
    };

    function YL() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const yO = [new GL, new iE, new ik, new kE, new TE, new IL];
      return !1 !== OO.enablePerformanceInstrumentation && yO.unshift(new rk), !1 !== OO.enableContentSecurityPolicyInstrumentation && yO.push(new ZL), !1 !== OO.captureConsole && yO.push(new sE), yO
    }
    var XL = EO(9275);
    let aL, CL;

    function PL() {
      const OO = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return aL === OO && CL || (CL = new XL.UAParser(OO).getResult(), aL = OO), CL
    }
    const rL = () => {
        const {
          browser: OO,
          os: yO,
          ua: EO
        } = PL(), {
          name: kO,
          version: LO
        } = OO, {
          name: zO,
          version: nO
        } = yO, dO = navigator.language, BO = EO.includes("Mobi"), HO = function() {
          if (!kO || !LO) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== kO && void 0 !== kO ? kO : lE,
            version: null !== LO && void 0 !== LO ? LO : lE,
            os: `${null!==zO&&void 0!==zO?zO:lE} ${null!==nO&&void 0!==nO?nO:lE}`,
            userAgent: null !== EO && void 0 !== EO ? EO : lE,
            language: null !== dO && void 0 !== dO ? dO : lE,
            mobile: BO,
            brands: null !== HO && void 0 !== HO ? HO : lE,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      WL = () => {
        const {
          name: OO,
          version: yO
        } = PL().os;
        if (!OO && !yO) return {};
        const EO = {};
        return OO && (EO.name = OO), yO && (EO.version = yO), {
          os: EO
        }
      };

    function AL(OO) {
      var yO, EO, kO;
      return {
        id: null !== (yO = null === (EO = wO.config) || void 0 === EO || null === (EO = EO.sessionTracking) || void 0 === EO || null === (kO = EO.generateSessionId) || void 0 === kO ? void 0 : kO.call(EO)) && void 0 !== yO ? yO : Dy(),
        attributes: OO
      }
    }
    const eL = () => ({
      sdk: {
        name: "faro-web",
        version: EE
      }
    });
    var SL = class extends OE {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let ML = function(OO) {
      return OO.EXCEPTION = "exception", OO.LOG = "log", OO.MEASUREMENT = "measurement", OO.TRACE = "trace", OO.EVENT = "event", OO
    }({});
    const Oz = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function yz(OO, yO) {
      var EO, kO;
      if (void 0 === yO) return OO;
      if (void 0 === OO) return {
        resourceSpans: yO
      };
      const LO = null === (EO = OO.resourceSpans) || void 0 === EO ? void 0 : EO[0];
      if (void 0 === LO) return OO;
      const zO = (null === LO || void 0 === LO ? void 0 : LO.scopeSpans) || [],
        nO = (null === yO || void 0 === yO || null === (kO = yO[0]) || void 0 === kO ? void 0 : kO.scopeSpans) || [];
      return Sy(Sy({}, OO), {}, {
        resourceSpans: [Sy(Sy({}, LO), {}, {
          scopeSpans: [...zO, ...nO]
        })]
      })
    }

    function Ez(OO) {
      let yO = {
        meta: {}
      };
      return void 0 !== OO[0] && (yO.meta = OO[0].meta), OO.forEach((OO => {
        switch (OO.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const EO = Oz[OO.type],
              kO = yO[EO];
            yO = Sy(Sy({}, yO), {}, {
              [EO]: void 0 === kO ? [OO.payload] : [...kO, OO.payload]
            });
            break
          }
          case "trace":
            yO = Sy(Sy({}, yO), {}, {
              traces: yz(yO.traces, OO.payload.resourceSpans)
            })
        }
      })), yO
    }
    var kz = class extends SL {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = OO, this.name = "@grafana/faro-web-sdk:transport-console", this.version = EE
      }
      send(OO) {
        var yO;
        return this.unpatchedConsole[null !== (yO = this.options.level) && void 0 !== yO ? yO : RE.DEBUG]("New event", Ez([OO]))
      }
    };
    const Lz = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      zz = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      nz = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      dz = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Bz = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Hz = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Qz(OO) {
      let {
        weekday: yO,
        day: EO,
        month: kO,
        year: LO,
        hour: zO,
        minute: nO,
        second: dO
      } = OO;
      if (LO < 1900 || EO < 1 || zO > 23 || nO > 59 || dO > 60) return;
      const BO = 60 === dO,
        HO = new Date(0);
      return HO.setUTCFullYear(LO, kO, EO), HO.setUTCHours(zO, nO, BO ? 59 : dO, 0), HO.getUTCDay() === yO && HO.getUTCDate() === EO && HO.getUTCMonth() === kO && HO.getUTCFullYear() === LO && HO.getUTCHours() === zO && HO.getUTCMinutes() === nO && HO.getUTCSeconds() === (BO ? 59 : dO) ? HO.getTime() + (BO ? 1e3 : 0) : void 0
    }
    var hz = class {
      constructor(OO) {
        this.options = OO, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var OO = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const yO = this.sequence++;
        let EO = !1;
        return {
          deliver: function() {
            var EO = Ck((function*(EO) {
              const kO = OO.options.getNow();
              let LO, zO = 0;
              for (;;) {
                var nO, dO, BO;
                const HO = OO.options.retry.maxAttempts - zO,
                  QO = yield OO.runAttempt((() => EO(HO, OO.unloading)), zO > 0);
                if (zO += QO.attemptsMade, "success" === QO.kind) return {
                  kind: "success",
                  attempts: zO,
                  elapsedTimeMs: OO.options.getNow() - kO
                };
                if (LO = QO.failure, "terminal" === QO.kind || OO.unloading) return {
                  kind: "terminal",
                  attempts: zO,
                  elapsedTimeMs: OO.options.getNow() - kO,
                  failure: LO
                };
                if (zO >= OO.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: zO,
                  elapsedTimeMs: OO.options.getNow() - kO,
                  failure: LO,
                  reason: "retries-exhausted"
                };
                if (null != QO.retryAfterMs && QO.retryAfterMs > OO.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: zO,
                  elapsedTimeMs: OO.options.getNow() - kO,
                  failure: LO,
                  reason: "retry-after-too-long"
                };
                const hO = Math.min(null !== (nO = QO.retryAfterMs) && void 0 !== nO ? nO : OO.options.retry.initialBackoffMs * Math.pow(OO.options.retry.backoffMultiplier, zO - 1), OO.options.retry.maxBackoffMs);
                if (null === (dO = (BO = OO.options).onRetry) || void 0 === dO || dO.call(BO, hO, zO + 1), yield OO.waitForTurn(yO, hO)) {
                  const yO = OO.options.retry.maxAttempts - zO,
                    LO = yield OO.runAttempt((() => EO(yO, !0)));
                  return zO += LO.attemptsMade, {
                    kind: "success" === LO.kind ? "success" : "terminal",
                    attempts: zO,
                    elapsedTimeMs: OO.options.getNow() - kO,
                    failure: "success" === LO.kind ? void 0 : LO.failure
                  }
                }
              }
            }));
            return function(OO) {
              return EO.apply(this, arguments)
            }
          }(),
          release: () => {
            EO || (EO = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const OO = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const yO of OO) yO.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((EO, kO) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const yO = () => {
                this.inProgress--, this.runNextAttempt()
              };
              OO().then((OO => {
                yO(), EO(OO)
              }), (OO => {
                yO(), kO(OO)
              }))
            },
            isRedelivery: yO
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const OO = this.options.getNow(),
            yO = this.attemptQueue.findIndex((yO => {
              let {
                isRedelivery: EO
              } = yO;
              return this.unloading || !EO || OO >= this.nextSendAt
            }));
          if (yO < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - OO)));
          const [EO] = this.attemptQueue.splice(yO, 1);
          EO.isRedelivery && !this.unloading && (this.nextSendAt = OO + 1), EO.run()
        }
      }
      waitForTurn(OO, yO) {
        const EO = Math.min(yO * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((yO => {
          this.waiting.push({
            sequence: OO,
            readyAt: this.options.getNow() + EO,
            resolve: yO
          }), this.waiting.sort(((OO, yO) => OO.readyAt === yO.readyAt ? OO.sequence - yO.sequence : OO.readyAt - yO.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const OO = this.waiting[0],
          yO = OO.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const yO = this.waiting.indexOf(OO);
          yO >= 0 && this.waiting.splice(yO, 1), OO.resolve(!1), this.scheduleNext()
        }), Math.max(0, yO - this.options.getNow()))
      }
    };

    function Vz(OO, yO) {
      if (null == OO) return {};
      var EO, kO, LO = function(OO, yO) {
        if (null == OO) return {};
        var EO = {};
        for (var kO in OO)
          if ({}.hasOwnProperty.call(OO, kO)) {
            if (yO.includes(kO)) continue;
            EO[kO] = OO[kO]
          } return EO
      }(OO, yO);
      if (Object.getOwnPropertySymbols) {
        var zO = Object.getOwnPropertySymbols(OO);
        for (kO = 0; kO < zO.length; kO++) EO = zO[kO], yO.includes(EO) || {}.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
      }
      return LO
    }

    function tz(OO) {
      const {
        size: yO,
        concurrency: EO
      } = OO, kO = [];
      let LO = 0;
      const zO = () => {
        if (LO < EO && kO.length) {
          const {
            producer: OO,
            resolve: yO,
            reject: EO
          } = kO.shift();
          LO++, OO().then((OO => {
            LO--, zO(), yO(OO)
          }), (OO => {
            LO--, zO(), EO(OO)
          }))
        }
      };
      return {
        add: OO => {
          if (kO.length + LO >= yO) throw new Error("Task buffer full");
          return new Promise(((yO, EO) => {
            kO.push({
              producer: OO,
              resolve: yO,
              reject: EO
            }), zO()
          }))
        }
      }
    }
    const gz = ["headers"],
      wz = ["keepalive", "signal"],
      bz = new Set([408, 425, 429, 500, 502, 503, 504]),
      Dz = new Set([429, 503]);
    let Uz = 0,
      Rz = 0;
    var Kz = class extends Error {};
    var cz = class extends SL {
      constructor(OO) {
        var yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO;
        super(), this.options = OO, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = EE, this.pendingCustomSends = 0, this.getNow = null !== (yO = OO.getNow) && void 0 !== yO ? yO : Date.now, this.requestTimeoutMs = null !== (EO = OO.requestTimeoutMs) && void 0 !== EO ? EO : 1e4, this.compressionEnabled = null !== (kO = OO.requestCompression) && void 0 !== kO && kO && "undefined" !== typeof CompressionStream, OO.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new hz({
          bufferSize: null !== (LO = OO.bufferSize) && void 0 !== LO ? LO : 30,
          concurrency: null !== (zO = OO.concurrency) && void 0 !== zO ? zO : 5,
          retry: {
            maxAttempts: null !== (nO = null === (dO = OO.retry) || void 0 === dO ? void 0 : dO.maxAttempts) && void 0 !== nO ? nO : 3,
            initialBackoffMs: null !== (BO = null !== (HO = null === (QO = OO.retry) || void 0 === QO ? void 0 : QO.initialBackoffMs) && void 0 !== HO ? HO : OO.defaultRateLimitBackoffMs) && void 0 !== BO ? BO : 1e3,
            maxBackoffMs: null !== (hO = null === (VO = OO.retry) || void 0 === VO ? void 0 : VO.maxBackoffMs) && void 0 !== hO ? hO : 3e4,
            backoffMultiplier: null !== (tO = null === (gO = OO.retry) || void 0 === gO ? void 0 : gO.backoffMultiplier) && void 0 !== tO ? tO : 2
          },
          getNow: this.getNow,
          getRandom: null !== (wO = OO.getRandom) && void 0 !== wO ? wO : Math.random,
          onRetry: (OO, yO) => {
            this.logDebug(`Retrying failed request after ${OO}ms. Attempt ${yO}.`)
          }
        }), this.customPromiseBuffer = tz({
          size: null !== (bO = OO.bufferSize) && void 0 !== bO ? bO : 30,
          concurrency: null !== (DO = OO.concurrency) && void 0 !== DO ? DO : 5
        }), this.defaultPromiseBuffer = {
          add: OO => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(OO);
            const yO = this.deliveryQueue.reserve();
            if (!yO) throw new Error("Task buffer full");
            return this.runBufferedTask(yO, OO)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (OO => {
          OO.persisted && this.deliveryQueue.resume()
        })))
      }
      send(OO) {
        var yO = this;
        return Ck((function*() {
          const EO = yO.promiseBuffer;
          if (EO !== yO.defaultPromiseBuffer || EO.add !== yO.defaultBufferAdd) {
            yO.pendingCustomSends++;
            try {
              yield EO.add((() => yO.deliver(OO)))
            } catch (kO) {
              yO.logError("Permanent delivery failure", {
                error: kO,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              yO.pendingCustomSends--
            }
          } else yield yO.deliver(OO)
        }))()
      }
      runBufferedTask(OO, yO) {
        return Ck((function*() {
          let EO;
          try {
            return yield OO.deliver(Ck((function*() {
              return EO = yield yO(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), EO
          } finally {
            OO.release()
          }
        }))()
      }
      deliver(OO) {
        var yO = this;
        return Ck((function*() {
          const EO = yO.deliveryQueue.reserve();
          if (EO) try {
            const kO = yield yO.prepareRequest(OO), LO = yield EO.deliver(((OO, EO) => yO.performAttempt(kO, OO, EO)));
            "terminal" === LO.kind && yO.logError("retries-exhausted" === LO.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Qy(Qy({}, LO.failure), {}, {
              reason: LO.reason,
              attempts: LO.attempts,
              elapsedTimeMs: LO.elapsedTimeMs
            }))
          } catch (kO) {
            yO.logError("Permanent delivery failure", {
              error: kO,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            EO.release()
          } else yO.logError("Permanent delivery failure", {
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
        var yO = this;
        return Ck((function*() {
          var EO, kO;
          const LO = Ez(OO),
            zO = null === (EO = LO.meta.session) || void 0 === EO ? void 0 : EO.id,
            nO = JSON.stringify(LO),
            dO = null !== (kO = yO.options.requestOptions) && void 0 !== kO ? kO : {},
            {
              headers: BO = {}
            } = dO,
            HO = Vz(dO, gz),
            {
              keepalive: QO,
              signal: hO
            } = HO,
            VO = Vz(HO, wz),
            tO = {};
          for (const [OO, yO] of Object.entries(BO)) tO[OO] = "function" === typeof yO ? yield yO(): yO;
          let gO = nO,
            wO = function(OO) {
              return "undefined" === typeof TextEncoder ? OO.length : (new TextEncoder).encode(OO).byteLength
            }(nO);
          const bO = {};
          return yO.compressionEnabled && (gO = yield yO.compress(nO), wO = gO.size, bO["Content-Encoding"] = "gzip"), {
            bodySize: wO,
            sessionId: zO,
            requestInit: Qy({
              method: "POST",
              headers: Qy(Qy(Qy(Qy(Qy({
                "Content-Type": "application/json"
              }, bO), tO), yO.options.apiKey ? {
                "x-api-key": yO.options.apiKey
              } : {}), zO ? {
                "x-faro-session-id": zO
              } : {}), {}, {
                "Idempotency-Key": Dy(20)
              }),
              body: gO
            }, VO)
          }
        }))()
      }
      performAttempt(OO, yO, EO) {
        var kO = this;
        return Ck((function*() {
          var LO;
          const zO = null === (LO = kO.options.requestOptions) || void 0 === LO ? void 0 : LO.signal;
          if (null === zO || void 0 === zO ? void 0 : zO.aborted) return {
            kind: "terminal",
            failure: {
              error: zO.reason
            },
            attemptsMade: 0
          };
          let nO = 0;
          try {
            var dO;
            const LO = yield kO.fetchWithKeepaliveFallback(OO.requestInit, OO.bodySize, !!EO || (null === (dO = kO.options.requestOptions) || void 0 === dO ? void 0 : dO.keepalive), yO, (() => nO++));
            if (kO.handleResponse(LO, OO.sessionId), LO.status >= 200 && LO.status < 300) return {
              kind: "success",
              attemptsMade: nO
            };
            const zO = {
              status: LO.status
            };
            return !bz.has(LO.status) || EO ? {
              kind: "terminal",
              failure: zO,
              attemptsMade: nO
            } : {
              kind: "retry",
              failure: zO,
              attemptsMade: nO,
              retryAfterMs: Dz.has(LO.status) ? kO.getRetryAfterDelayMs(LO) : void 0
            }
          } catch (BO) {
            const OO = {
              error: BO
            };
            return (null === zO || void 0 === zO ? void 0 : zO.aborted) || !kO.isFetchNetworkError(BO) || EO ? {
              kind: "terminal",
              failure: OO,
              attemptsMade: nO
            } : {
              kind: "retry",
              failure: OO,
              attemptsMade: nO
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(OO, yO, EO, kO, LO) {
        var zO = this;
        return Ck((function*() {
          const nO = zO.getNow(),
            dO = zO.reserveKeepalive(yO, EO);
          try {
            return yield zO.fetchWithTimeout(Qy(Qy({}, OO), {}, {
              keepalive: dO.keepalive
            }), zO.requestTimeoutMs, LO)
          } catch (HO) {
            var BO;
            if (dO.keepalive && kO > 1 && zO.isFetchNetworkError(HO) && !(HO instanceof Kz) && !(null === (BO = zO.options.requestOptions) || void 0 === BO || null === (BO = BO.signal) || void 0 === BO ? void 0 : BO.aborted)) {
              zO.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const yO = zO.requestTimeoutMs - (zO.getNow() - nO);
              return zO.fetchWithTimeout(Qy(Qy({}, OO), {}, {
                keepalive: !1
              }), yO, LO)
            }
            throw HO
          } finally {
            dO.release()
          }
        }))()
      }
      fetchWithTimeout(OO, yO, EO) {
        var kO = this;
        return Ck((function*() {
          var LO;
          const zO = null === (LO = kO.options.requestOptions) || void 0 === LO ? void 0 : LO.signal;
          if (kO.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return EO(), fetch(kO.options.url, Qy(Qy({}, OO), {}, {
            signal: zO
          }));
          if (yO <= 0) throw new Kz("Request timed out");
          const nO = new AbortController,
            dO = () => nO.abort(null === zO || void 0 === zO ? void 0 : zO.reason);
          null === zO || void 0 === zO || zO.addEventListener("abort", dO, {
            once: !0
          });
          let BO = !1;
          const HO = setTimeout((() => {
            BO = !0, nO.abort()
          }), yO);
          try {
            return EO(), yield fetch(kO.options.url, Qy(Qy({}, OO), {}, {
              signal: nO.signal
            }))
          } catch (QO) {
            if (BO && !(null === zO || void 0 === zO ? void 0 : zO.aborted)) throw new Kz("Request timed out");
            throw QO
          } finally {
            clearTimeout(HO), null === zO || void 0 === zO || zO.removeEventListener("abort", dO)
          }
        }))()
      }
      getRetryAfterDelayMs(OO) {
        const yO = OO.headers.get("Retry-After");
        if (!yO) return;
        if (/^\d+$/.test(yO)) {
          const OO = 1e3 * Number(yO);
          return Number.isFinite(OO) ? OO : Number.POSITIVE_INFINITY
        }
        const EO = this.getNow(),
          kO = function(OO, yO) {
            const EO = Lz.exec(OO);
            if (EO) {
              const [, OO, yO, kO, LO, zO, nO, dO] = EO;
              return Qz({
                weekday: dz.indexOf(OO),
                day: Number(yO),
                month: Hz.indexOf(kO),
                year: Number(LO),
                hour: Number(zO),
                minute: Number(nO),
                second: Number(dO)
              })
            }
            const kO = zz.exec(OO);
            if (kO) {
              const [, OO, EO, nO, dO, BO, HO, QO] = kO, hO = new Date(yO);
              if (Number.isNaN(hO.getTime())) return;
              const VO = hO.getUTCFullYear();
              let tO = 100 * Math.floor(VO / 100) + Number(dO);
              tO < VO && (tO += 100);
              const gO = Hz.indexOf(nO),
                wO = {
                  month: gO,
                  day: Number(EO),
                  hour: Number(BO),
                  minute: Number(HO),
                  second: Number(QO),
                  millisecond: 0
                },
                bO = {
                  month: hO.getUTCMonth(),
                  day: hO.getUTCDate(),
                  hour: hO.getUTCHours(),
                  minute: hO.getUTCMinutes(),
                  second: hO.getUTCSeconds(),
                  millisecond: hO.getUTCMilliseconds()
                };
              return (tO > VO + 50 || tO === VO + 50 && (zO = bO, ((LO = wO).month - zO.month || LO.day - zO.day || LO.hour - zO.hour || LO.minute - zO.minute || LO.second - zO.second || LO.millisecond - zO.millisecond) > 0)) && (tO -= 100), Qz({
                weekday: Bz.indexOf(OO),
                day: Number(EO),
                month: gO,
                year: tO,
                hour: Number(BO),
                minute: Number(HO),
                second: Number(QO)
              })
            }
            var LO, zO;
            const nO = nz.exec(OO);
            if (!nO) return;
            const [, dO, BO, HO, QO, hO, VO, tO, gO] = nO;
            return Qz({
              weekday: dz.indexOf(dO),
              day: Number(null !== HO && void 0 !== HO ? HO : QO),
              month: Hz.indexOf(BO),
              year: Number(gO),
              hour: Number(hO),
              minute: Number(VO),
              second: Number(tO)
            })
          }(yO, EO);
        return null == kO ? void 0 : Math.max(0, kO - EO)
      }
      reserveKeepalive(OO, yO) {
        if (!1 === yO || OO > 6e4 || Uz + OO > 6e4 || Rz >= 9) return {
          keepalive: !1,
          release: Xy
        };
        Uz += OO, Rz++;
        let EO = !1;
        return {
          keepalive: !0,
          release: () => {
            EO || (EO = !0, Uz -= OO, Rz--)
          }
        }
      }
      handleResponse(OO, yO) {
        202 === OO.status && "invalid" === OO.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), yO), OO.text().catch(Xy)
      }
      isFetchNetworkError(OO) {
        return OO instanceof TypeError || OO instanceof Kz || OO instanceof DOMException && "AbortError" === OO.name
      }
      compress(OO) {
        return Ck((function*() {
          const yO = [],
            EO = new ReadableStream({
              start(yO) {
                yO.enqueue((new TextEncoder).encode(OO)), yO.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: OO,
              value: kO
            } = yield EO.read();
            if (OO) return new Blob(yO);
            yO.push(kO)
          }
        }))()
      }
      extendFaroSession(OO, yO, EO) {
        var kO, LO;
        const zO = OO.sessionTracking;
        if (!(null === zO || void 0 === zO ? void 0 : zO.enabled)) return void yO("Session expired.");
        const {
          fetchUserSession: nO,
          storeUserSession: dO
        } = Yy(zO), BO = null === (kO = this.metas.value.session) || void 0 === kO ? void 0 : kO.id, HO = null === (LO = nO()) || void 0 === LO ? void 0 : LO.sessionId;
        EO && EO === BO && EO === HO ? (my({
          fetchUserSession: nO,
          storeUserSession: dO
        })({
          forceSessionExtend: !0
        }), yO("Session expired; created new session.")) : yO("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Fz = () => {
      const OO = window.k6;
      return {
        k6: Qy({
          isK6Browser: !0
        }, (null === OO || void 0 === OO ? void 0 : OO.testRunId) && {
          testRunId: null === OO || void 0 === OO ? void 0 : OO.testRunId
        })
      }
    };
    let fz, Gz;

    function Zz() {
      let {
        generatePageId: OO,
        initialPageMeta: yO
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const EO = location.href;
        return pO(OO) && fz !== EO && (fz = EO, Gz = OO(location)), {
          page: Qy(Qy({
            url: EO
          }, Gz ? {
            id: Gz
          } : {}), yO)
        }
      }
    }

    function vz() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : My,
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const EO = Cy;
      return yO > 0 && (EO.error = yO >= 1 ? function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        OO.error(`${EO.prefix}\n`, ...kO)
      } : Xy, EO.warn = yO >= 2 ? function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        OO.warn(`${EO.prefix}\n`, ...kO)
      } : Xy, EO.info = yO >= 3 ? function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        OO.info(`${EO.prefix}\n`, ...kO)
      } : Xy, EO.debug = yO >= 4 ? function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        OO.debug(`${EO.prefix}\n`, ...kO)
      } : Xy), EO
    }
    const Jz = "faro",
      pz = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      mz = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function jz(OO) {
      var yO, EO, LO, zO, nO, dO;
      const BO = [],
        QO = vz(OO.unpatchedConsole, OO.internalLoggerLevel);
      OO.transports ? ((OO.url || OO.apiKey) && QO.error('if "transports" is defined, "url" and "apiKey" should not be defined'), BO.push(...OO.transports)) : OO.url ? BO.push(new cz({
        url: OO.url,
        apiKey: OO.apiKey,
        requestCompression: OO.requestCompression
      })) : QO.error('either "url" or "transports" must be defined');
      const {
        dedupe: hO = !0,
        eventDomain: VO = kO,
        globalObjectKey: tO = Jz,
        instrumentations: gO = YL(),
        internalLoggerLevel: wO = Py,
        isolate: bO = !1,
        logArgsSerializer: DO = jE,
        metas: UO = oz(OO),
        paused: RO = !1,
        preventGlobalExposure: KO = !1,
        unpatchedConsole: cO = My,
        url: FO,
        experimental: fO
      } = OO, GO = Vz(OO, mz), ZO = null !== (yO = null === fO || void 0 === fO ? void 0 : fO.trackNavigation) && void 0 !== yO && yO, vO = {
        dataAttributeName: Sk(null !== (EO = null === (LO = OO.userActionsInstrumentation) || void 0 === LO ? void 0 : LO.dataAttributeName) && void 0 !== EO ? EO : Wk),
        excludeItem: null === (zO = OO.userActionsInstrumentation) || void 0 === zO ? void 0 : zO.excludeItem,
        initialActivityTimeout: Mk(null === (nO = OO.userActionsInstrumentation) || void 0 === nO ? void 0 : nO.initialActivityTimeout, 100, (OO => QO.warn(OO)))
      };
      return Qy(Qy({}, GO), {}, {
        batching: Qy(Qy({}, pz), OO.batching),
        dedupe: hO,
        globalObjectKey: tO,
        instrumentations: sz(gO, OO),
        internalLoggerLevel: wO,
        isolate: bO,
        logArgsSerializer: DO,
        metas: UO,
        parseStacktrace: wE,
        paused: RO,
        preventGlobalExposure: KO,
        transports: BO,
        unpatchedConsole: cO,
        eventDomain: VO,
        ignoreUrls: [...null !== (dO = OO.ignoreUrls) && void 0 !== dO ? dO : [], ...FO ? [FO] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Qy(Qy(Qy({}, HO), OO.sessionTracking), iz({
          trackGeolocation: OO.trackGeolocation,
          sessionTracking: OO.sessionTracking
        })),
        userActionsInstrumentation: vO,
        experimental: {
          trackNavigation: ZO
        }
      })
    }

    function sz(OO, yO) {
      let {
        experimental: EO
      } = yO;
      var kO;
      const LO = null !== (kO = null === EO || void 0 === EO ? void 0 : EO.trackNavigation) && void 0 !== kO && kO;
      return OO.filter((OO => !("@grafana/faro-web-sdk:instrumentation-navigation" === OO.name && !LO)))
    }

    function oz(OO) {
      var yO, EO, kO;
      const {
        page: LO,
        generatePageId: zO
      } = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.pageTracking) && void 0 !== yO ? yO : {}, nO = [rL, WL, Zz({
        generatePageId: zO,
        initialPageMeta: LO
      }), ...null !== (EO = OO.metas) && void 0 !== EO ? EO : [], eL];
      return JO(null === (kO = window) || void 0 === kO ? void 0 : kO.k6) ? [...nO, Fz] : nO
    }

    function iz(OO) {
      let {
        trackGeolocation: yO,
        sessionTracking: EO
      } = OO;
      var kO;
      const LO = {};
      return ZO(yO) && (LO.geoLocationTrackingEnabled = yO), PO(LO) ? {} : {
        session: Qy(Qy({}, null !== (kO = null === EO || void 0 === EO ? void 0 : EO.session) && void 0 !== kO ? kO : {}), {}, {
          overrides: LO
        })
      }
    }
    const lz = new WeakSet;

    function Tz(OO) {
      return lz.add(OO), OO
    }

    function uz(OO, yO) {
      if (OO.capture) return Tz(OO.capture(yO));
      const EO = Tz(OO.value);
      return null === yO || void 0 === yO || yO(), EO
    }

    function qz(OO) {
      const yO = `__faroBundleId_${OO}`,
        EO = null === QO || void 0 === QO ? void 0 : QO[yO];
      if ("string" === typeof EO && "" !== EO) return EO;
      const kO = "undefined" !== typeof window ? window[yO] : void 0;
      return "string" === typeof kO && "" !== kO ? kO : void 0
    }

    function xz(OO) {
      var yO, EO;
      const kO = OO.config.app.name,
        LO = kO ? function(OO) {
          return null === QO || void 0 === QO ? void 0 : QO[`__faroGitHash_${OO}`]
        }(kO) : void 0,
        zO = {
          sdk: {
            version: EE,
            name: "faro"
          },
          app: Sy({
            bundleId: kO && qz(kO)
          }, void 0 !== LO ? {
            gitHash: LO
          } : {})
        },
        nO = null === (yO = OO.config.sessionTracking) || void 0 === yO ? void 0 : yO.session;
      nO && OO.api.setSession(nO), OO.config.app && (zO.app = Sy(Sy({}, OO.config.app), zO.app)), OO.config.user && (zO.user = OO.config.user), OO.config.view && (zO.view = OO.config.view), OO.metas.add(zO, ...null !== (EO = OO.config.metas) && void 0 !== EO ? EO : [])
    }
    var Nz = class {
      constructor(OO, yO) {
        var EO, kO;
        this.signalBuffer = [], this.itemLimit = null !== (EO = null === yO || void 0 === yO ? void 0 : yO.itemLimit) && void 0 !== EO ? EO : 50, this.sendTimeout = null !== (kO = null === yO || void 0 === yO ? void 0 : yO.sendTimeout) && void 0 !== kO ? kO : 250, this.paused = (null === yO || void 0 === yO ? void 0 : yO.paused) || !1, this.sendFn = OO, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const yO = new Map;
        return OO.forEach((OO => {
          const EO = JSON.stringify(OO.meta);
          let kO = yO.get(EO);
          kO = void 0 === kO ? [OO] : [...kO, OO], yO.set(EO, kO)
        })), Array.from(yO.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const OO = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(OO).forEach(this.sendFn)
        } catch (yO) {
          throw this.signalBuffer = [...OO, ...this.signalBuffer], this.trimBufferToLimit(), yO
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Iz(OO, yO, EO, kO) {
      var LO;
      yO.debug("Initializing transports");
      const zO = [];
      let nO = [];
      const dO = OO => {
        let yO = OO;
        for (const kO of nO) {
          const OO = yO.map(kO).filter(Boolean);
          if (0 === OO.length) return [];
          yO = Yz(OO, EO)
        }
        return yO
      };
      let BO;
      (null === (LO = EO.batching) || void 0 === LO ? void 0 : LO.enabled) && (BO = new Nz((OO => {
        const EO = dO(OO);
        if (0 !== EO.length)
          for (const kO of zO) yO.debug(`Transporting item using ${kO.name}\n`, EO), kO.isBatched() && kO.send(EO)
      }), {
        sendTimeout: EO.batching.sendTimeout,
        itemLimit: EO.batching.itemLimit,
        paused: EO.paused
      }));
      return {
        add: function() {
          yO.debug("Adding transports");
          for (var LO = arguments.length, nO = new Array(LO), dO = 0; dO < LO; dO++) nO[dO] = arguments[dO];
          nO.forEach((LO => {
            yO.debug(`Adding "${LO.name}" transport`), zO.some((OO => OO === LO)) ? yO.warn(`Transport ${LO.name} is already added`) : (LO.unpatchedConsole = OO, LO.internalLogger = yO, LO.config = EO, LO.metas = kO, zO.push(LO))
          }))
        },
        addBeforeSendHooks: function() {
          yO.debug("Adding beforeSendHooks\n", nO);
          for (var OO = arguments.length, EO = new Array(OO), kO = 0; kO < OO; kO++) EO[kO] = arguments[kO];
          EO.forEach((OO => {
            OO && nO.push(OO)
          }))
        },
        getBeforeSendHooks: () => [...nO],
        execute: OO => {
          var LO;
          if (!EO.paused && Ny(kO).shouldCapture()) {
            if (hO = OO.meta, !lz.has(hO)) {
              var nO, HO, QO;
              const yO = null === (nO = kO.value.session) || void 0 === nO ? void 0 : nO.id,
                LO = uz(kO);
              if (EO.paused) return;
              const zO = Sy({}, OO.meta);
              (null === (HO = zO.session) || void 0 === HO ? void 0 : HO.id) === yO && (null === (QO = LO.session) || void 0 === QO ? void 0 : QO.id) !== yO && (void 0 === LO.session ? delete zO.session : zO.session = LO.session), OO = Sy(Sy({}, OO), {}, {
                meta: Tz(zO)
              })
            }
            var hO;
            (null === (LO = EO.batching) || void 0 === LO ? void 0 : LO.enabled) && (null === BO || void 0 === BO || BO.addItem(OO)), (OO => {
              var kO;
              if ((null === (kO = EO.batching) || void 0 === kO ? void 0 : kO.enabled) && zO.every((OO => OO.isBatched()))) return;
              const [LO] = dO([OO]);
              if (void 0 !== LO)
                for (const dO of zO) {
                  var nO;
                  yO.debug(`Transporting item using ${dO.name}\n`, LO), dO.isBatched() ? (null === (nO = EO.batching) || void 0 === nO ? void 0 : nO.enabled) || dO.send([LO]) : dO.send(LO)
                }
            })(OO)
          }
        },
        isPaused: () => EO.paused,
        pause: () => {
          yO.debug("Pausing transports"), null === BO || void 0 === BO || BO.pause(), EO.paused = !0
        },
        remove: function() {
          yO.debug("Removing transports");
          for (var OO = arguments.length, EO = new Array(OO), kO = 0; kO < OO; kO++) EO[kO] = arguments[kO];
          EO.forEach((OO => {
            yO.debug(`Removing "${OO.name}" transport`);
            const EO = zO.indexOf(OO); - 1 !== EO ? zO.splice(EO, 1) : yO.warn(`Transport "${OO.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var OO = arguments.length, EO = new Array(OO), kO = 0; kO < OO; kO++) EO[kO] = arguments[kO];
          yO.debug("Removing beforeSendHooks"), nO = nO.filter((OO => !EO.includes(OO)))
        },
        get transports() {
          return [...zO]
        },
        unpause: () => {
          yO.debug("Unpausing transports"), null === BO || void 0 === BO || BO.start(), EO.paused = !1
        }
      }
    }

    function Yz(OO, yO) {
      if (yO.preserveOriginalError)
        for (const EO of OO) "exception" === EO.type && delete EO.payload.originalError;
      return OO
    }
    let Xz = My;

    function az(OO) {
      var yO;
      return Xz = null !== (yO = OO.unpatchedConsole) && void 0 !== yO ? yO : Xz, Xz
    }
    let Cz, Pz = Cy;

    function rz(OO, yO) {
      return Pz = vz(OO, yO.internalLoggerLevel), Pz
    }

    function Wz(OO) {
      let {
        internalLogger: yO,
        config: EO,
        metas: kO,
        transports: LO,
        tracesApi: zO,
        userActionsApi: nO
      } = OO;
      var dO;
      yO.debug("Initializing exceptions API");
      let BO = null;
      Cz = null !== (dO = EO.parseStacktrace) && void 0 !== dO ? dO : Cz;
      const HO = OO => {
          yO.debug("Changing stacktrace parser"), Cz = null !== OO && void 0 !== OO ? OO : Cz
        },
        {
          ignoreErrors: QO = [],
          preserveOriginalError: hO
        } = EO;
      return HO(EO.parseStacktrace), {
        changeStacktraceParser: HO,
        getStacktraceParser: () => Cz,
        pushError: function(OO) {
          let {
            skipDedupe: dO,
            stackFrames: HO,
            type: VO,
            context: tO,
            spanContext: gO,
            timestampOverwriteMs: wO,
            originalError: bO,
            fingerprint: DO,
            fatal: UO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(OO, yO) {
              const {
                message: EO,
                name: kO,
                stack: LO
              } = yO;
              return zO = OO, nO = EO + " " + kO + " " + LO, zO.some((OO => FO(OO) ? nO.includes(OO) : !!nO.match(OO)));
              var zO, nO
            }(QO, null !== bO && void 0 !== bO ? bO : OO)) try {
            var RO, KO;
            if (!Ny(kO).shouldCapture()) return;
            const QO = Ty(Sy(Sy({}, function(OO) {
                let yO = OO.cause;
                uO(yO) ? yO = OO.cause.toString() : null !== yO && (JO(OO.cause) || mO(OO.cause)) ? yO = ly(OO.cause) : null != yO && (yO = OO.cause.toString());
                return null == yO ? {} : {
                  cause: yO
                }
              }(null !== bO && void 0 !== bO ? bO : OO)), null !== tO && void 0 !== tO ? tO : {})),
              FO = Sy(Sy(Sy(Sy({
                type: VO || OO.name || "Error",
                value: OO.message,
                timestamp: wO ? wy(wO) : gy(),
                trace: gO ? {
                  trace_id: gO.traceId,
                  span_id: gO.spanId
                } : zO.getTraceContext()
              }, PO(QO) ? {} : {
                context: QO
              }), hO ? {
                originalError: bO
              } : {}), DO ? {
                fingerprint: DO
              } : {}), void 0 !== UO ? {
                fatal: UO
              } : {});
            HO = null !== (RO = HO) && void 0 !== RO ? RO : OO.stack ? null === Cz || void 0 === Cz ? void 0 : Cz(OO).frames : void 0, (null === HO || void 0 === HO ? void 0 : HO.length) && (FO.stacktrace = {
              frames: HO
            });
            const fO = {
              type: FO.type,
              value: FO.value,
              stacktrace: FO.stacktrace,
              context: FO.context,
              fingerprint: FO.fingerprint,
              fatal: null !== (KO = FO.fatal) && void 0 !== KO && KO
            };
            if (!dO && EO.dedupe && !cO(BO) && Uy(fO, BO)) return void yO.debug("Skipping error push because it is the same as the last one\n", FO);
            const GO = BO,
              ZO = uz(kO);
            if (BO !== GO && !dO && EO.dedupe && Uy(fO, BO)) return;
            BO = fO;
            const vO = {
              meta: ZO,
              payload: FO,
              type: "exception"
            };
            yO.debug("Pushing exception\n", vO), fL(nO.getActiveUserAction(), vO) || LO.execute(vO)
          } catch (fO) {
            yO.error("Error pushing event", fO)
          }
        }
      }
    }

    function Az(OO, yO, EO, kO, LO) {
      yO.debug("Initializing API");
      let zO = null;
      const nO = function(OO) {
          let {
            transports: yO,
            internalLogger: EO,
            config: kO,
            pushEvent: LO
          } = OO;
          var zO;
          const nO = null === (zO = kO.userActionsInstrumentation) || void 0 === zO ? void 0 : zO.excludeItem;
          let dO;
          const BO = () => dO;
          return {
            startUserAction: (OO, kO, zO) => {
              if (void 0 === BO()) {
                const EO = new cL({
                  name: OO,
                  transports: yO,
                  attributes: kO,
                  trigger: (null === zO || void 0 === zO ? void 0 : zO.triggerName) || "faroApiCall",
                  importance: (null === zO || void 0 === zO ? void 0 : zO.importance) || RL.Normal,
                  trackUserActionsExcludeItem: nO,
                  pushEvent: LO
                });
                return EO.filter((OO => [3, 2].includes(OO))).first().subscribe((() => {
                  dO = void 0
                })), FL.notify({
                  type: UL,
                  userAction: EO,
                  initialActivityTimeout: null === zO || void 0 === zO ? void 0 : zO.initialActivityTimeout
                }), dO = EO, dO
              }
              EO.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: BO
          }
        }({
          transports: LO,
          config: EO,
          internalLogger: yO,
          pushEvent: (OO, EO, kO, LO) => {
            zO ? zO(OO, EO, kO, LO) : yO.warn("pushEventImpl is not initialized. Event dropped:", {
              name: OO,
              attributes: EO,
              domain: kO,
              options: LO
            })
          }
        }),
        dO = function(OO, yO, EO, kO, LO) {
          let zO;
          return yO.debug("Initializing traces API"), {
            getOTEL: () => zO,
            getTraceContext: () => {
              const OO = null === zO || void 0 === zO ? void 0 : zO.trace.getSpanContext(zO.context.active());
              return OO ? {
                trace_id: OO.traceId,
                span_id: OO.spanId
              } : void 0
            },
            initOTEL: (OO, EO) => {
              yO.debug("Initializing OpenTelemetry"), zO = {
                trace: OO,
                context: EO
              }
            },
            isOTELInitialized: () => !!zO,
            pushTraces: OO => {
              try {
                if (!Ny(kO).shouldCapture()) return;
                const EO = {
                  type: "trace",
                  payload: OO,
                  meta: uz(kO)
                };
                yO.debug("Pushing trace\n", EO), LO.execute(EO)
              } catch (EO) {
                yO.error("Error pushing trace\n", EO)
              }
            }
          }
        }(0, yO, 0, kO, LO),
        BO = {
          unpatchedConsole: OO,
          internalLogger: yO,
          userActionsApi: nO,
          config: EO,
          metas: kO,
          transports: LO,
          tracesApi: dO
        },
        HO = function(OO) {
          let {
            internalLogger: yO,
            config: EO,
            metas: kO,
            transports: LO,
            tracesApi: zO,
            userActionsApi: nO
          } = OO, dO = null;
          return {
            pushEvent: function(OO, BO, HO) {
              let {
                skipDedupe: QO,
                spanContext: hO,
                timestampOverwriteMs: VO,
                customPayloadTransformer: tO = OO => OO
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Ny(kO).shouldCapture()) return;
                const gO = Ty(BO),
                  wO = tO({
                    name: OO,
                    domain: null !== HO && void 0 !== HO ? HO : EO.eventDomain,
                    attributes: PO(gO) ? void 0 : gO,
                    timestamp: VO ? wy(VO) : gy(),
                    trace: hO ? {
                      trace_id: hO.traceId,
                      span_id: hO.spanId
                    } : zO.getTraceContext()
                  }),
                  bO = {
                    name: wO.name,
                    attributes: wO.attributes,
                    domain: wO.domain
                  };
                if (!QO && EO.dedupe && !cO(dO) && Uy(bO, dO)) return void yO.debug("Skipping event push because it is the same as the last one\n", wO);
                const DO = dO,
                  UO = uz(kO);
                if (dO !== DO && !QO && EO.dedupe && Uy(bO, dO)) return;
                dO = bO;
                const RO = {
                  meta: UO,
                  payload: wO,
                  type: "event"
                };
                yO.debug("Pushing event\n", RO), fL(nO.getActiveUserAction(), RO) || LO.execute(RO)
              } catch (gO) {
                yO.error("Error pushing event", gO)
              }
            }
          }
        }(BO);
      return zO = HO.pushEvent, Sy(Sy(Sy(Sy(Sy(Sy(Sy({}, dO), Wz(BO)), function(OO) {
        let yO, EO, kO, LO, {
          internalLogger: zO,
          metas: nO
        } = OO;
        zO.debug("Initializing meta API");
        const dO = OO => {
            EO && nO.remove(EO), EO = {
              user: OO
            }, nO.add(EO)
          },
          BO = (OO, EO) => {
            var kO;
            const LO = null === EO || void 0 === EO ? void 0 : EO.overrides,
              zO = LO ? {
                overrides: Sy(Sy({}, null === yO || void 0 === yO || null === (kO = yO.session) || void 0 === kO ? void 0 : kO.overrides), LO)
              } : {};
            yO && nO.remove(yO), yO = {
              session: Sy(Sy({}, PO(OO) ? void 0 : OO), zO)
            }, nO.add(yO)
          },
          HO = (OO, yO) => {
            Ny(nO).notifySessionUpdate({
              type: "replace",
              session: OO,
              overrides: null === yO || void 0 === yO ? void 0 : yO.overrides
            }), BO(OO, yO)
          },
          QO = () => nO.value.session,
          hO = () => nO.value.page;
        return {
          setUser: dO,
          resetUser: dO,
          setSession: HO,
          resetSession: HO,
          getSession: QO,
          setView: (OO, yO) => {
            var EO;
            if ((null === yO || void 0 === yO ? void 0 : yO.overrides) && (Ny(nO).notifySessionUpdate({
                type: "overrides",
                overrides: yO.overrides
              }), BO(QO(), {
                overrides: yO.overrides
              })), (null === kO || void 0 === kO || null === (EO = kO.view) || void 0 === EO ? void 0 : EO.name) === (null === OO || void 0 === OO ? void 0 : OO.name)) return;
            const LO = kO;
            kO = {
              view: OO
            }, nO.add(kO), LO && nO.remove(LO)
          },
          getView: () => nO.value.view,
          setPage: OO => {
            var yO;
            const EO = FO(OO) ? Sy(Sy({}, null !== (yO = null === LO || void 0 === LO ? void 0 : LO.page) && void 0 !== yO ? yO : hO()), {}, {
              id: OO
            }) : OO;
            LO && nO.remove(LO), LO = {
              page: EO
            }, nO.add(LO)
          },
          getPage: hO
        }
      }(BO)), function(OO) {
        let {
          internalLogger: yO,
          config: EO,
          metas: kO,
          transports: LO,
          tracesApi: zO,
          userActionsApi: nO
        } = OO;
        var dO;
        yO.debug("Initializing logs API");
        let BO = null;
        const HO = null !== (dO = EO.logArgsSerializer) && void 0 !== dO ? dO : jE;
        return {
          pushLog: function(OO) {
            let {
              context: dO,
              level: QO,
              skipDedupe: hO,
              spanContext: VO,
              timestampOverwriteMs: tO
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Ny(kO).shouldCapture()) return;
              const gO = Ty(dO),
                wO = {
                  message: HO(OO),
                  level: null !== QO && void 0 !== QO ? QO : "log",
                  context: PO(gO) ? void 0 : gO,
                  timestamp: tO ? wy(tO) : gy(),
                  trace: VO ? {
                    trace_id: VO.traceId,
                    span_id: VO.spanId
                  } : zO.getTraceContext()
                },
                bO = {
                  message: wO.message,
                  level: wO.level,
                  context: wO.context
                };
              if (!hO && EO.dedupe && !cO(BO) && Uy(bO, BO)) return void yO.debug("Skipping log push because it is the same as the last one\n", wO);
              const DO = BO,
                UO = uz(kO);
              if (BO !== DO && !hO && EO.dedupe && Uy(bO, BO)) return;
              BO = bO;
              const RO = {
                type: "log",
                payload: wO,
                meta: UO
              };
              yO.debug("Pushing log\n", RO), fL(nO.getActiveUserAction(), RO) || LO.execute(RO)
            } catch (gO) {
              yO.error("Error pushing log\n", gO)
            }
          }
        }
      }(BO)), function(OO) {
        let {
          internalLogger: yO,
          config: EO,
          metas: kO,
          transports: LO,
          tracesApi: zO,
          userActionsApi: nO
        } = OO;
        yO.debug("Initializing measurements API");
        let dO = null;
        return {
          pushMeasurement: function(OO) {
            let {
              skipDedupe: BO,
              context: HO,
              spanContext: QO,
              timestampOverwriteMs: hO
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Ny(kO).shouldCapture()) return;
              const VO = Ty(HO),
                tO = Sy(Sy({}, OO), {}, {
                  trace: QO ? {
                    trace_id: QO.traceId,
                    span_id: QO.spanId
                  } : zO.getTraceContext(),
                  timestamp: hO ? wy(hO) : gy(),
                  context: PO(VO) ? void 0 : VO
                }),
                gO = {
                  type: tO.type,
                  values: tO.values,
                  context: tO.context
                };
              if (!BO && EO.dedupe && !cO(dO) && Uy(gO, dO)) return void yO.debug("Skipping measurement push because it is the same as the last one\n", tO);
              const wO = dO,
                bO = uz(kO);
              if (dO !== wO && !BO && EO.dedupe && Uy(gO, dO)) return;
              dO = gO;
              const DO = {
                type: "measurement",
                payload: tO,
                meta: bO
              };
              yO.debug("Pushing measurement\n", DO), fL(nO.getActiveUserAction(), DO) || LO.execute(DO)
            } catch (VO) {
              yO.error("Error pushing measurement\n", VO)
            }
          }
        }
      }(BO)), HO), nO)
    }

    function ez(OO) {
      const yO = az(OO),
        EO = rz(yO, OO);
      if (gO() && !OO.isolate) return void EO.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      EO.debug("Initializing");
      const kO = function(OO, yO) {
          let EO, kO = [],
            LO = [],
            zO = [],
            nO = 0,
            dO = 0;
          const BO = () => kO.reduce(((OO, yO) => Object.assign(OO, pO(yO) ? yO() : yO)), {}),
            HO = () => {
              if (LO.length) {
                const OO = BO();
                LO.forEach((yO => yO(OO)))
              }
            };
          return {
            add: function() {
              for (var OO = arguments.length, EO = new Array(OO), LO = 0; LO < OO; LO++) EO[LO] = arguments[LO];
              yO.debug("Adding metas\n", EO), kO.push(...EO), HO()
            },
            remove: function() {
              for (var OO = arguments.length, EO = new Array(OO), LO = 0; LO < OO; LO++) EO[LO] = arguments[LO];
              yO.debug("Removing metas\n", EO), kO = kO.filter((OO => !EO.includes(OO))), HO()
            },
            addListener: OO => {
              yO.debug("Adding metas listener\n", OO), LO.push(OO)
            },
            removeListener: OO => {
              yO.debug("Removing metas listener\n", OO), LO = LO.filter((yO => yO !== OO))
            },
            capture: OO => {
              var yO;
              const kO = void 0 !== EO,
                LO = null !== (yO = EO) && void 0 !== yO ? yO : zO;
              kO || (EO = LO, nO = 0, dO = LO.length);
              try {
                for (; nO < dO;) {
                  const OO = LO[nO++];
                  null === OO || void 0 === OO || OO()
                }
                const yO = Tz(BO());
                return null === OO || void 0 === OO || OO(), yO
              } finally {
                kO || (EO = void 0)
              }
            },
            addCaptureListener: OO => {
              zO.push(OO)
            },
            removeCaptureListener: OO => {
              zO = zO.filter((yO => yO !== OO))
            },
            get value() {
              return BO()
            }
          }
        }(0, EO),
        LO = Iz(yO, EO, OO, kO),
        zO = Az(yO, EO, OO, kO, LO),
        nO = function(OO, yO, EO, kO, LO, zO) {
          yO.debug("Initializing instrumentations");
          const nO = [];
          return {
            add: function() {
              yO.debug("Adding instrumentations");
              for (var dO = arguments.length, BO = new Array(dO), HO = 0; HO < dO; HO++) BO[HO] = arguments[HO];
              BO.forEach((dO => {
                yO.debug(`Adding "${dO.name}" instrumentation`), nO.some((OO => OO.name === dO.name)) ? yO.warn(`Instrumentation ${dO.name} is already added`) : (dO.unpatchedConsole = OO, dO.internalLogger = yO, dO.config = EO, dO.metas = kO, dO.transports = LO, dO.api = zO, nO.push(dO), dO.initialize())
              }))
            },
            get instrumentations() {
              return [...nO]
            },
            remove: function() {
              yO.debug("Removing instrumentations");
              for (var OO = arguments.length, EO = new Array(OO), kO = 0; kO < OO; kO++) EO[kO] = arguments[kO];
              EO.forEach((OO => {
                var EO, kO;
                yO.debug(`Removing "${OO.name}" instrumentation`);
                const LO = nO.reduce(((yO, EO, kO) => null === yO && EO.name === OO.name ? kO : null), null);
                null !== LO ? (null === (EO = (kO = nO[LO]).destroy) || void 0 === EO || EO.call(kO), nO.splice(LO, 1)) : yO.warn(`Instrumentation "${OO.name}" is not added`)
              }))
            }
          }
        }(yO, EO, OO, kO, LO, zO),
        dO = bO(yO, EO, OO, kO, LO, zO, nO);
      return xz(dO),
        function(OO) {
          OO.transports.add(...OO.config.transports), OO.transports.addBeforeSendHooks(OO.config.beforeSend)
        }(dO),
        function(OO) {
          OO.instrumentations.add(...OO.config.instrumentations)
        }(dO), dO
    }

    function Sz(OO) {
      const yO = jz(OO);
      if (yO) return ez(yO)
    }
  },
  9275: function(OO, yO, EO) {
    var kO;
    ! function(LO, zO) {
      var nO = "function",
        dO = "undefined",
        BO = "object",
        HO = "string",
        QO = "major",
        hO = "model",
        VO = "name",
        tO = "type",
        gO = "vendor",
        wO = "version",
        bO = "architecture",
        DO = "console",
        UO = "mobile",
        RO = "tablet",
        KO = "smarttv",
        cO = "wearable",
        FO = "embedded",
        fO = "Amazon",
        GO = "Apple",
        ZO = "ASUS",
        vO = "BlackBerry",
        JO = "Browser",
        pO = "Chrome",
        mO = "Firefox",
        jO = "Google",
        sO = "Honor",
        oO = "Huawei",
        iO = "LG",
        lO = "Microsoft",
        TO = "Motorola",
        uO = "Nvidia",
        qO = "OnePlus",
        xO = "Opera",
        NO = "OPPO",
        IO = "Samsung",
        YO = "Sharp",
        XO = "Sony",
        aO = "Xiaomi",
        CO = "Zebra",
        PO = "Facebook",
        rO = "Chromium OS",
        WO = "Mac OS",
        AO = " Browser",
        eO = function(OO) {
          for (var yO = {}, EO = 0; EO < OO.length; EO++) yO[OO[EO].toUpperCase()] = OO[EO];
          return yO
        },
        SO = function(OO, yO) {
          return typeof OO === HO && -1 !== MO(yO).indexOf(MO(OO))
        },
        MO = function(OO) {
          return OO.toLowerCase()
        },
        Oy = function(OO, yO) {
          if (typeof OO === HO) return OO = OO.replace(/^\s\s*/, ""), typeof yO === dO ? OO : OO.substring(0, 500)
        },
        yy = function(OO, yO) {
          for (var EO, kO, LO, dO, HO, QO, hO = 0; hO < yO.length && !HO;) {
            var VO = yO[hO],
              tO = yO[hO + 1];
            for (EO = kO = 0; EO < VO.length && !HO && VO[EO];)
              if (HO = VO[EO++].exec(OO))
                for (LO = 0; LO < tO.length; LO++) QO = HO[++kO], typeof(dO = tO[LO]) === BO && dO.length > 0 ? 2 === dO.length ? typeof dO[1] == nO ? this[dO[0]] = dO[1].call(this, QO) : this[dO[0]] = dO[1] : 3 === dO.length ? typeof dO[1] !== nO || dO[1].exec && dO[1].test ? this[dO[0]] = QO ? QO.replace(dO[1], dO[2]) : zO : this[dO[0]] = QO ? dO[1].call(this, QO, dO[2]) : zO : 4 === dO.length && (this[dO[0]] = QO ? dO[3].call(this, QO.replace(dO[1], dO[2])) : zO) : this[dO] = QO || zO;
            hO += 2
          }
        },
        Ey = function(OO, yO) {
          for (var EO in yO)
            if (typeof yO[EO] === BO && yO[EO].length > 0) {
              for (var kO = 0; kO < yO[EO].length; kO++)
                if (SO(yO[EO][kO], OO)) return "?" === EO ? zO : EO
            } else if (SO(yO[EO], OO)) return "?" === EO ? zO : EO;
          return yO.hasOwnProperty("*") ? yO["*"] : OO
        },
        ky = {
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
        Ly = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [wO, [VO, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [wO, [VO, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [VO, wO],
            [/opios[\/ ]+([\w\.]+)/i],
            [wO, [VO, xO + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [wO, [VO, xO + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [wO, [VO, xO]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [wO, [VO, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [wO, [VO, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [VO, wO],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [wO, [VO, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [wO, [VO, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [wO, [VO, "UC" + JO]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [wO, [VO, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [wO, [VO, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [wO, [VO, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [wO, [VO, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [wO, [VO, "Smart Lenovo " + JO]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [VO, /(.+)/, "$1 Secure " + JO], wO
            ],
            [/\bfocus\/([\w\.]+)/i],
            [wO, [VO, mO + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [wO, [VO, xO + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [wO, [VO, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [wO, [VO, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [wO, [VO, xO + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [wO, [VO, "MIUI" + AO]],
            [/fxios\/([\w\.-]+)/i],
            [wO, [VO, mO]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [wO, [VO, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [VO, /(.+)/, "$1Browser"], wO
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [VO, /(.+)/, "$1" + AO], wO
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [wO, [VO, IO + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [wO, [VO, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [VO, "Sogou Mobile"], wO
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [VO, wO],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [VO],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [wO, VO],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [VO, PO], wO
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [VO, wO],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [wO, [VO, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [wO, [VO, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [wO, [VO, pO + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [VO, pO + " WebView"], wO
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [wO, [VO, "Android " + JO]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [VO, wO],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [wO, [VO, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [wO, VO],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [VO, [wO, Ey, {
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
            [VO, wO],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [VO, "Netscape"], wO
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [VO, wO],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [wO, [VO, mO + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [VO, [wO, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [VO, [wO, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [bO, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [bO, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [bO, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [bO, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [bO, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [bO, /ower/, "", MO]
            ],
            [/ sun4\w[;\)]/i],
            [
              [bO, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [bO, MO]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [hO, [gO, IO],
              [tO, RO]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [hO, [gO, IO],
              [tO, UO]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [hO, [gO, GO],
              [tO, UO]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [hO, [gO, GO],
              [tO, RO]
            ],
            [/(macintosh);/i],
            [hO, [gO, GO]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [hO, [gO, YO],
              [tO, UO]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [hO, [gO, sO],
              [tO, RO]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [hO, [gO, sO],
              [tO, UO]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [hO, [gO, oO],
              [tO, RO]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [hO, [gO, oO],
              [tO, UO]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [hO, /_/g, " "],
              [gO, aO],
              [tO, RO]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [hO, /_/g, " "],
              [gO, aO],
              [tO, UO]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [hO, [gO, NO],
              [tO, UO]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [hO, [gO, Ey, {
                OnePlus: ["304", "403", "203"],
                "*": NO
              }],
              [tO, RO]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [hO, [gO, "Vivo"],
              [tO, UO]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [hO, [gO, "Realme"],
              [tO, UO]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [hO, [gO, TO],
              [tO, UO]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [hO, [gO, TO],
              [tO, RO]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [hO, [gO, iO],
              [tO, RO]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [hO, [gO, iO],
              [tO, UO]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [hO, [gO, "Lenovo"],
              [tO, RO]
            ],
            [/(nokia) (t[12][01])/i],
            [gO, hO, [tO, RO]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [hO, /_/g, " "],
              [tO, UO],
              [gO, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [hO, [gO, jO],
              [tO, RO]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [hO, [gO, jO],
              [tO, UO]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [hO, [gO, XO],
              [tO, UO]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [hO, "Xperia Tablet"],
              [gO, XO],
              [tO, RO]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [hO, [gO, qO],
              [tO, UO]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [hO, [gO, fO],
              [tO, RO]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [hO, /(.+)/g, "Fire Phone $1"],
              [gO, fO],
              [tO, UO]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [hO, gO, [tO, RO]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [hO, [gO, vO],
              [tO, UO]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [hO, [gO, ZO],
              [tO, RO]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [hO, [gO, ZO],
              [tO, UO]
            ],
            [/(nexus 9)/i],
            [hO, [gO, "HTC"],
              [tO, RO]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [gO, [hO, /_/g, " "],
              [tO, UO]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [hO, [gO, "TCL"],
              [tO, RO]
            ],
            [/(itel) ((\w+))/i],
            [
              [gO, MO], hO, [tO, Ey, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [hO, [gO, "Acer"],
              [tO, RO]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [hO, [gO, "Meizu"],
              [tO, UO]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [hO, [gO, "Ulefone"],
              [tO, UO]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [hO, [gO, "Energizer"],
              [tO, UO]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [hO, [gO, "Cat"],
              [tO, UO]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [hO, [gO, "Smartfren"],
              [tO, UO]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [hO, [gO, "Nothing"],
              [tO, UO]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [hO, [gO, "Archos"],
              [tO, RO]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [hO, [gO, "Archos"],
              [tO, UO]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [gO, hO, [tO, RO]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [gO, hO, [tO, UO]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [gO, hO, [tO, RO]],
            [/(surface duo)/i],
            [hO, [gO, lO],
              [tO, RO]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [hO, [gO, "Fairphone"],
              [tO, UO]
            ],
            [/(u304aa)/i],
            [hO, [gO, "AT&T"],
              [tO, UO]
            ],
            [/\bsie-(\w*)/i],
            [hO, [gO, "Siemens"],
              [tO, UO]
            ],
            [/\b(rct\w+) b/i],
            [hO, [gO, "RCA"],
              [tO, RO]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [hO, [gO, "Dell"],
              [tO, RO]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [hO, [gO, "Verizon"],
              [tO, RO]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [hO, [gO, "Barnes & Noble"],
              [tO, RO]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [hO, [gO, "NuVision"],
              [tO, RO]
            ],
            [/\b(k88) b/i],
            [hO, [gO, "ZTE"],
              [tO, RO]
            ],
            [/\b(nx\d{3}j) b/i],
            [hO, [gO, "ZTE"],
              [tO, UO]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [hO, [gO, "Swiss"],
              [tO, UO]
            ],
            [/\b(zur\d{3}) b/i],
            [hO, [gO, "Swiss"],
              [tO, RO]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [hO, [gO, "Zeki"],
              [tO, RO]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [gO, "Dragon Touch"], hO, [tO, RO]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [hO, [gO, "Insignia"],
              [tO, RO]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [hO, [gO, "NextBook"],
              [tO, RO]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [gO, "Voice"], hO, [tO, UO]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [gO, "LvTel"], hO, [tO, UO]
            ],
            [/\b(ph-1) /i],
            [hO, [gO, "Essential"],
              [tO, UO]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [hO, [gO, "Envizen"],
              [tO, RO]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [hO, [gO, "MachSpeed"],
              [tO, RO]
            ],
            [/\btu_(1491) b/i],
            [hO, [gO, "Rotor"],
              [tO, RO]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [hO, [gO, uO],
              [tO, RO]
            ],
            [/(sprint) (\w+)/i],
            [gO, hO, [tO, UO]],
            [/(kin\.[onetw]{3})/i],
            [
              [hO, /\./g, " "],
              [gO, lO],
              [tO, UO]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [hO, [gO, CO],
              [tO, RO]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [hO, [gO, CO],
              [tO, UO]
            ],
            [/smart-tv.+(samsung)/i],
            [gO, [tO, KO]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [hO, /^/, "SmartTV"],
              [gO, IO],
              [tO, KO]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [gO, iO],
              [tO, KO]
            ],
            [/(apple) ?tv/i],
            [gO, [hO, GO + " TV"],
              [tO, KO]
            ],
            [/crkey/i],
            [
              [hO, pO + "cast"],
              [gO, jO],
              [tO, KO]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [hO, [gO, fO],
              [tO, KO]
            ],
            [/(shield \w+ tv)/i],
            [hO, [gO, uO],
              [tO, KO]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [hO, [gO, YO],
              [tO, KO]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [hO, [gO, XO],
              [tO, KO]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [hO, [gO, aO],
              [tO, KO]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [gO, hO, [tO, KO]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [gO, Oy],
              [hO, Oy],
              [tO, KO]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [hO, [tO, KO]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [tO, KO]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [gO, hO, [tO, DO]],
            [/droid.+; (shield)( bui|\))/i],
            [hO, [gO, uO],
              [tO, DO]
            ],
            [/(playstation \w+)/i],
            [hO, [gO, XO],
              [tO, DO]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [hO, [gO, lO],
              [tO, DO]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [hO, [gO, IO],
              [tO, cO]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [gO, hO, [tO, cO]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [hO, [gO, NO],
              [tO, cO]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [hO, [gO, GO],
              [tO, cO]
            ],
            [/(opwwe\d{3})/i],
            [hO, [gO, qO],
              [tO, cO]
            ],
            [/(moto 360)/i],
            [hO, [gO, TO],
              [tO, cO]
            ],
            [/(smartwatch 3)/i],
            [hO, [gO, XO],
              [tO, cO]
            ],
            [/(g watch r)/i],
            [hO, [gO, iO],
              [tO, cO]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [hO, [gO, CO],
              [tO, cO]
            ],
            [/droid.+; (glass) \d/i],
            [hO, [gO, jO],
              [tO, cO]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [gO, hO, [tO, cO]],
            [/; (quest( \d| pro)?)/i],
            [hO, [gO, PO],
              [tO, cO]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [gO, [tO, FO]],
            [/(aeobc)\b/i],
            [hO, [gO, fO],
              [tO, FO]
            ],
            [/(homepod).+mac os/i],
            [hO, [gO, GO],
              [tO, FO]
            ],
            [/windows iot/i],
            [
              [tO, FO]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [hO, [tO, UO]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [hO, [tO, RO]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [tO, RO]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [tO, UO]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [hO, [gO, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [wO, [VO, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [VO, wO],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [wO, [VO, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [VO, wO],
            [/ladybird\//i],
            [
              [VO, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [wO, VO]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [VO, wO],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [VO, [wO, Ey, ky]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [wO, Ey, ky],
              [VO, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [wO, /_/g, "."],
              [VO, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [VO, WO],
              [wO, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [wO, VO],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [VO, /(.+)/, "$1 Touch"], wO
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [VO, wO],
            [/\(bb(10);/i],
            [wO, [VO, vO]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [wO, [VO, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [wO, [VO, mO + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [wO, [VO, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [wO, [VO, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [wO, [VO, pO + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [VO, rO], wO
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [VO, wO],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [VO, "Solaris"], wO
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [VO, wO]
          ]
        },
        zy = function(OO, yO) {
          if (typeof OO === BO && (yO = OO, OO = zO), !(this instanceof zy)) return new zy(OO, yO).getResult();
          var EO = typeof LO !== dO && LO.navigator ? LO.navigator : zO,
            kO = OO || (EO && EO.userAgent ? EO.userAgent : ""),
            DO = EO && EO.userAgentData ? EO.userAgentData : zO,
            KO = yO ? function(OO, yO) {
              var EO = {};
              for (var kO in OO) yO[kO] && yO[kO].length % 2 === 0 ? EO[kO] = yO[kO].concat(OO[kO]) : EO[kO] = OO[kO];
              return EO
            }(Ly, yO) : Ly,
            cO = EO && EO.userAgent == kO;
          return this.getBrowser = function() {
            var OO, yO = {};
            return yO[VO] = zO, yO[wO] = zO, yy.call(yO, kO, KO.browser), yO[QO] = typeof(OO = yO[wO]) === HO ? OO.replace(/[^\d\.]/g, "").split(".")[0] : zO, cO && EO && EO.brave && typeof EO.brave.isBrave == nO && (yO[VO] = "Brave"), yO
          }, this.getCPU = function() {
            var OO = {};
            return OO[bO] = zO, yy.call(OO, kO, KO.cpu), OO
          }, this.getDevice = function() {
            var OO = {};
            return OO[gO] = zO, OO[hO] = zO, OO[tO] = zO, yy.call(OO, kO, KO.device), cO && !OO[tO] && DO && DO.mobile && (OO[tO] = UO), cO && "Macintosh" == OO[hO] && EO && typeof EO.standalone !== dO && EO.maxTouchPoints && EO.maxTouchPoints > 2 && (OO[hO] = "iPad", OO[tO] = RO), OO
          }, this.IU = function() {
            var OO = {};
            return OO[VO] = zO, OO[wO] = zO, yy.call(OO, kO, KO.engine), OO
          }, this.getOS = function() {
            var OO = {};
            return OO[VO] = zO, OO[wO] = zO, yy.call(OO, kO, KO.os), cO && !OO[VO] && DO && DO.platform && "Unknown" != DO.platform && (OO[VO] = DO.platform.replace(/chrome os/i, rO).replace(/macos/i, WO)), OO
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.IU(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return kO
          }, this.setUA = function(OO) {
            return kO = typeof OO === HO && OO.length > 500 ? Oy(OO, 500) : OO, this
          }, this.setUA(kO), this
        };
      zy.VERSION = "1.0.41", zy.BROWSER = eO([VO, wO, QO]), zy.CPU = eO([bO]), zy.DEVICE = eO([hO, gO, tO, DO, UO, KO, RO, cO, FO]), zy.ENGINE = zy.OS = eO([VO, wO]), typeof yO !== dO ? (OO.exports && (yO = OO.exports = zy), yO.UAParser = zy) : EO.amdO ? (kO = function() {
        return zy
      }.call(yO, EO, yO, OO)) === zO || (OO.exports = kO) : typeof LO !== dO && (LO.UAParser = zy);
      var ny = typeof LO !== dO && (LO.jQuery || LO.Zepto);
      if (ny && !ny.ua) {
        var dy = new zy;
        ny.ua = dy.getResult(), ny.ua.get = function() {
          return dy.getUA()
        }, ny.ua.set = function(OO) {
          dy.setUA(OO);
          var yO = dy.getResult();
          for (var EO in yO) ny.ua[EO] = yO[EO]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);