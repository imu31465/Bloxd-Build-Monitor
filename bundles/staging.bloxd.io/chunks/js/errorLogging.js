export const id = 42;
export const ids = [42];
export const modules = {
  9533: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      BaseExtension: () => Yb,
      BaseInstrumentation: () => Qb,
      BaseTransport: () => SH,
      CSPInstrumentation: () => PH,
      ConsoleInstrumentation: () => gb,
      ConsoleTransport: () => bv,
      EVENT_CLICK: () => DQ,
      EVENT_NAVIGATION: () => GQ,
      EVENT_ROUTE_CHANGE: () => jQ,
      EVENT_SESSION_EXTEND: () => PQ,
      EVENT_SESSION_RESUME: () => mQ,
      EVENT_SESSION_START: () => LQ,
      EVENT_VIEW_CHANGED: () => AQ,
      ErrorsInstrumentation: () => ib,
      FetchTransport: () => Gv,
      InternalLoggerLevel: () => nQ,
      LogLevel: () => Db,
      MAX_SESSION_PERSISTENCE_TIME: () => VY,
      NavigationInstrumentation: () => UH,
      Observable: () => eb,
      PerformanceInstrumentation: () => al,
      PersistentSessionsManager: () => WQ,
      SESSION_EXPIRATION_TIME: () => vY,
      SESSION_INACTIVITY_TIME: () => qY,
      STORAGE_KEY: () => HY,
      SessionInstrumentation: () => lb,
      TransportItemType: () => JH,
      UserActionInstrumentation: () => mH,
      UserActionState: () => oH,
      VERSION: () => bb,
      ViewInstrumentation: () => Ob,
      VolatileSessionsManager: () => tQ,
      WebVitalsInstrumentation: () => zl,
      allLogLevels: () => Ab,
      browserMeta: () => aH,
      buildStackFrame: () => Hb,
      captureMetas: () => Ov,
      createInternalLogger: () => rv,
      createPromiseBuffer: () => fv,
      createSession: () => TH,
      deepEqual: () => eQ,
      defaultEventDomain: () => lY,
      defaultExceptionType: () => rb,
      defaultGlobalObjectKey: () => jv,
      defaultInternalLoggerLevel: () => aQ,
      defaultLogLevel: () => Gb,
      faro: () => FY,
      genShortID: () => KQ,
      getCurrentTimestamp: () => oQ,
      getDataFromSafariExtensions: () => fb,
      getIgnoreUrls: () => XY,
      getInternalFaroFromGlobalObject: () => fY,
      getStackFramesFromError: () => ob,
      getTransportBody: () => Qv,
      getUrlFromResource: () => RY,
      getWebInstrumentations: () => NH,
      globalObject: () => pY,
      initializeFaro: () => Sv,
      internalGlobalObjectKey: () => ZY,
      isArray: () => wY,
      isBoolean: () => rY,
      isDomError: () => EY,
      isDomException: () => UY,
      isElement: () => IY,
      isElementDefined: () => NY,
      isEmpty: () => aY,
      isError: () => WY,
      isErrorDefined: () => OY,
      isErrorEvent: () => tY,
      isEvent: () => uY,
      isEventDefined: () => iY,
      isFunction: () => hY,
      isInstanceOf: () => DY,
      isInt: () => PY,
      isInternalFaroOnGlobalObject: () => oY,
      isMap: () => nY,
      isMapDefined: () => sY,
      isNull: () => AY,
      isNumber: () => mY,
      isObject: () => cY,
      isPrimitive: () => zY,
      isRegExp: () => dY,
      isString: () => LY,
      isSymbol: () => jY,
      isSyntheticEvent: () => MY,
      isThenable: () => gY,
      isToString: () => eY,
      isTypeof: () => KY,
      isUndefined: () => GY,
      makeCoreConfig: () => wv,
      noop: () => sQ,
      osMeta: () => XH,
      parseStacktrace: () => Fb,
      sdkMeta: () => RH,
      setInternalFaroOnGlobalObject: () => CY,
      transportItemTypeToBodyKey: () => kH,
      unknownString: () => ub,
      userActionDataAttribute: () => Xl,
      userActionTimeoutDataAttribute: () => Tl
    });
    const lY = "browser",
      HY = "com.grafana.faro.session",
      vY = 144e5,
      qY = 9e5,
      BY = 1e3,
      VY = qY,
      yY = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: VY
      };
    const pY = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof bY.g ? bY.g : "undefined" !== typeof self ? self : void 0;
    const ZY = "_faroInternal";

    function fY() {
      return pY[ZY]
    }

    function CY(YY) {
      YY.config.isolate ? YY.internalLogger.debug("Skipping registering internal Faro instance on global object") : (YY.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(pY, ZY, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: YY
      }))
    }

    function oY() {
      return ZY in pY
    }
    let FY = {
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

    function xY(YY, QY, bY, lY, HY, vY, qY) {
      return QY.debug("Initializing Faro"), FY = {
          api: vY,
          config: bY,
          instrumentations: qY,
          internalLogger: QY,
          metas: lY,
          pause: HY.pause,
          transports: HY,
          unpatchedConsole: YY,
          unpause: HY.unpause
        }, CY(FY),
        function(YY) {
          if (YY.config.preventGlobalExposure) YY.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (YY.internalLogger.debug(`Registering public faro reference in the global scope using "${YY.config.globalObjectKey}" key`), YY.config.globalObjectKey in pY) return void YY.internalLogger.warn(`Skipping global registration due to key "${YY.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(pY, YY.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: YY
            })
          }
        }(FY), FY
    }

    function KY(YY, QY) {
      return typeof YY === QY
    }

    function eY(YY, QY) {
      return Object.prototype.toString.call(YY) === `[object ${QY}]`
    }

    function DY(YY, QY) {
      try {
        return YY instanceof QY
      } catch (bY) {
        return !1
      }
    }
    const GY = YY => KY(YY, "undefined"),
      AY = YY => KY(YY, "null"),
      LY = YY => KY(YY, "string"),
      mY = YY => KY(YY, "number") && !isNaN(YY) || KY(YY, "bigint"),
      PY = YY => mY(YY) && Number.isInteger(YY),
      rY = YY => KY(YY, "boolean"),
      jY = YY => KY(YY, "symbol"),
      cY = YY => !AY(YY) && KY(YY, "object"),
      hY = YY => KY(YY, "function"),
      wY = YY => eY(YY, "Array"),
      dY = YY => eY(YY, "RegExp"),
      gY = YY => hY(null === YY || void 0 === YY ? void 0 : YY.then),
      zY = YY => !cY(YY) && !hY(YY),
      iY = "undefined" !== typeof Event,
      uY = YY => iY && DY(YY, Event),
      OY = "undefined" !== typeof Error,
      WY = YY => OY && DY(YY, Error),
      tY = YY => eY(YY, "ErrorEvent"),
      EY = YY => eY(YY, "DOMError"),
      UY = YY => eY(YY, "DOMException"),
      NY = "undefined" !== typeof Element,
      IY = YY => NY && DY(YY, Element),
      sY = "undefined" !== typeof Map,
      nY = YY => sY && DY(YY, Map),
      MY = YY => cY(YY) && "nativeEvent" in YY && "preventDefault" in YY && "stopPropagation" in YY;

    function aY(YY) {
      return null == YY || (wY(YY) || LY(YY) ? 0 === YY.length : !!cY(YY) && 0 === Object.keys(YY).length)
    }

    function XY() {
      return FY.transports.transports.flatMap((YY => YY.getIgnoreUrls()))
    }

    function TY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return XY().some((QY => YY && null != YY.match(QY)))
    }

    function RY(YY) {
      return LY(YY) ? YY : YY instanceof URL ? YY.href : !aY(YY) && hY(null === YY || void 0 === YY ? void 0 : YY.toString) ? YY.toString() : void 0
    }
    const SY = "sessionStorage",
      JY = "localStorage";

    function kY(YY) {
      try {
        let QY;
        QY = window[YY];
        const bY = "__faro_storage_test__";
        return QY.setItem(bY, bY), QY.removeItem(bY), !0
      } catch (bY) {
        var QY;
        return null === (QY = FY.internalLogger) || void 0 === QY || QY.info(`Web storage of type ${YY} is not available. Reason: ${bY}`), !1
      }
    }

    function YQ(YY, QY) {
      return vQ(QY) ? window[QY].getItem(YY) : null
    }

    function QQ(YY, QY, bY) {
      if (vQ(bY)) try {
        window[bY].setItem(YY, QY)
      } catch (lY) {}
    }

    function bQ(YY, QY) {
      vQ(QY) && window[QY].removeItem(YY)
    }
    const lQ = kY(JY),
      HQ = kY(SY);

    function vQ(YY) {
      return YY === JY ? lQ : YY === SY && HQ
    }

    function qQ(YY) {
      return qQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, qQ(YY)
    }

    function BQ(YY) {
      var QY = function(YY, QY) {
        if ("object" != qQ(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != qQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == qQ(QY) ? QY : QY + ""
    }

    function VQ(YY, QY, bY) {
      return (QY = BQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function yQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function pQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? yQ(Object(bY), !0).forEach((function(QY) {
          VQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : yQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function ZQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FY;
      var QY, bY, lY;
      const HY = YY.config.sessionTracking,
        vY = null !== (QY = null !== (bY = null === HY || void 0 === HY || null === (lY = HY.sampler) || void 0 === lY ? void 0 : lY.call(HY, {
          metas: YY.metas.value
        })) && void 0 !== bY ? bY : null === HY || void 0 === HY ? void 0 : HY.samplingRate) && void 0 !== QY ? QY : 1,
        qY = "number" === typeof vY ? function(YY) {
          return Math.min(1, Math.max(0, YY))
        }(vY) : 0;
      if (!(qY > 0)) return !1;
      if (1 === qY) return !0;
      try {
        const YY = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === YY || void 0 === YY ? void 0 : YY.getRandomValues)) {
          const QY = new Uint32Array(1);
          return YY.getRandomValues(QY), QY[0] / Math.pow(2, 32) < qY
        }
      } catch (BY) {}
      return Math.random() < qY
    }

    function fQ() {
      return Date.now()
    }

    function CQ() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function oQ() {
      return (new Date).toISOString()
    }

    function FQ(YY) {
      return new Date(YY).toISOString()
    }
    const xQ = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function KQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const QY = new Uint32Array(YY),
        bY = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === bY || void 0 === bY ? void 0 : bY.getRandomValues) bY.getRandomValues(QY);
      else
        for (let HY = 0; HY < YY; HY++) QY[HY] = Math.floor(4294967296 * Math.random());
      let lY = "";
      for (let HY = 0; HY < YY; HY++) lY += xQ[QY[HY] % 59];
      return lY
    }

    function eQ(YY, QY) {
      if (YY === QY) return !0;
      if (KY(YY, "number") && isNaN(YY)) return KY(QY, "number") && isNaN(QY);
      const bY = wY(YY),
        lY = wY(QY);
      if (bY !== lY) return !1;
      if (bY && lY) {
        const bY = YY.length;
        if (bY !== QY.length) return !1;
        for (let lY = bY; 0 !== lY--;)
          if (!eQ(YY[lY], QY[lY])) return !1;
        return !0
      }
      const HY = cY(YY),
        vY = cY(QY);
      if (HY !== vY) return !1;
      if (YY && QY && HY && vY) {
        const bY = Object.keys(YY),
          lY = Object.keys(QY);
        if (bY.length !== lY.length) return !1;
        for (let YY of bY)
          if (!lY.includes(YY)) return !1;
        for (let HY of bY)
          if (!eQ(YY[HY], QY[HY])) return !1;
        return !0
      }
      return !1
    }
    const DQ = "click",
      GQ = "navigation",
      AQ = "view_changed",
      LQ = "session_start",
      mQ = "session_resume",
      PQ = "session_extend",
      rQ = "service_name_override",
      jQ = "route_change";

    function cQ() {
      let {
        sessionId: YY,
        started: QY,
        lastActivity: bY,
        isSampled: lY = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, HY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FY;
      var vY;
      const qY = fQ(),
        BY = null === (vY = HY.config) || void 0 === vY || null === (vY = vY.sessionTracking) || void 0 === vY ? void 0 : vY.generateSessionId;
      return null == YY && (YY = "function" === typeof BY ? BY() : KQ()), {
        sessionId: YY,
        lastActivity: null !== bY && void 0 !== bY ? bY : qY,
        started: null !== QY && void 0 !== QY ? QY : qY,
        isSampled: lY
      }
    }

    function hQ(YY) {
      if (null == YY) return !1;
      const QY = fQ();
      return QY - YY.started < 144e5 && QY - YY.lastActivity < qY
    }

    function wQ(YY) {
      let {
        fetchUserSession: QY,
        storeUserSession: bY,
        adoptSession: lY,
        updateInterval: HY = 0
      } = YY, BY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FY, VY = 0;
      return function() {
        let {
          forceSessionExtend: YY = !1,
          refreshActivity: yY = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var pY, ZY;
        if (!QY || !bY) return;
        const fY = fQ();
        if (!YY && fY < VY && VY - fY <= HY) return;
        const CY = BY.config.sessionTracking,
          oY = null === CY || void 0 === CY ? void 0 : CY.persistent;
        if (oY && !lQ || !oY && !HQ) return;
        const FY = QY();
        if (VY = Math.min(fY + HY, (null !== (pY = null === FY || void 0 === FY ? void 0 : FY.started) && void 0 !== pY ? pY : fY) + vY, (null !== (ZY = null === FY || void 0 === FY ? void 0 : FY.lastActivity) && void 0 !== ZY ? ZY : fY) + qY), !1 === YY && hQ(FY)) {
          var xY;
          yY && bY(pQ(pQ({}, FY), {}, {
            lastActivity: fY
          }));
          const YY = null === (xY = BY.metas.value.session) || void 0 === xY ? void 0 : xY.id;
          null != lY && null != FY.sessionMeta && FY.sessionId !== YY && lY(FY.sessionMeta)
        } else {
          var KY, eY, DY;
          let YY = gQ(cQ({
            isSampled: ZQ(BY)
          }, BY), FY, BY);
          VY = fY + HY, bY(YY), null === (KY = BY.api) || void 0 === KY || KY.setSession(YY.sessionMeta), null === CY || void 0 === CY || null === (eY = CY.onSessionChange) || void 0 === eY || eY.call(CY, null !== (DY = null === FY || void 0 === FY ? void 0 : FY.sessionMeta) && void 0 !== DY ? DY : null, YY.sessionMeta)
        }
      }
    }

    function dQ(YY) {
      let QY, {
          fetchUserSession: bY,
          storeUserSession: lY,
          updateInterval: HY = 0
        } = YY,
        vY = 0;
      return YY => {
        const qY = fQ();
        if (YY === QY && qY < vY && vY - qY <= HY) return;
        QY = YY, vY = qY + HY;
        const BY = bY();
        (null === BY || void 0 === BY ? void 0 : BY.sessionId) === YY && hQ(BY) && lY(pQ(pQ({}, BY), {}, {
          lastActivity: qY
        }))
      }
    }

    function gQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FY;
      var lY, HY, vY, qY, BY, VY;
      const yY = pQ(pQ({}, YY), {}, {
          sessionMeta: {
            id: YY.sessionId,
            attributes: iQ(pQ(pQ(pQ({}, null === (lY = bY.config.sessionTracking) || void 0 === lY || null === (lY = lY.session) || void 0 === lY ? void 0 : lY.attributes), null !== (HY = null === (vY = bY.metas.value.session) || void 0 === vY ? void 0 : vY.attributes) && void 0 !== HY ? HY : {}), {}, {
              isSampled: YY.isSampled.toString()
            }))
          }
        }),
        pY = null !== (qY = null === (BY = bY.metas.value.session) || void 0 === BY ? void 0 : BY.overrides) && void 0 !== qY ? qY : null === QY || void 0 === QY || null === (VY = QY.sessionMeta) || void 0 === VY ? void 0 : VY.overrides;
      aY(pY) || (yY.sessionMeta.overrides = pY);
      const ZY = null === QY || void 0 === QY ? void 0 : QY.sessionId;
      return null != ZY && (yY.sessionMeta.attributes.previousSession = ZY), yY
    }

    function zQ(YY) {
      let {
        fetchUserSession: QY,
        storeUserSession: bY
      } = YY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FY, HY = !1;
      return function(YY) {
        if (HY) return;
        const vY = YY.session,
          qY = QY();
        let BY = null === vY || void 0 === vY ? void 0 : vY.id;
        const VY = null === vY || void 0 === vY ? void 0 : vY.attributes,
          yY = null === vY || void 0 === vY ? void 0 : vY.overrides,
          pY = null === qY || void 0 === qY ? void 0 : qY.sessionMeta,
          ZY = null === pY || void 0 === pY ? void 0 : pY.overrides,
          fY = !!yY && !eQ(yY, ZY),
          CY = !!VY && !eQ(VY, null === pY || void 0 === pY ? void 0 : pY.attributes);
        if (vY && BY !== (null === qY || void 0 === qY ? void 0 : qY.sessionId) || CY || fY) {
          var oY, FY;
          const YY = null != qY && BY === qY.sessionId,
            QY = gQ(YY ? qY : cQ({
              sessionId: BY,
              isSampled: ZQ(lY)
            }, lY), qY, lY),
            vY = null === qY || void 0 === qY || null === (oY = qY.sessionMeta) || void 0 === oY || null === (oY = oY.attributes) || void 0 === oY ? void 0 : oY.previousSession;
          YY && null != vY && vY !== QY.sessionId && (QY.sessionMeta.attributes.previousSession = vY), (null === (FY = QY.sessionMeta.attributes) || void 0 === FY ? void 0 : FY.previousSession) === QY.sessionId && delete QY.sessionMeta.attributes.previousSession, bY(QY),
            function(YY, QY) {
              let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var HY, vY, qY;
              if (!QY) return;
              const BY = bY.serviceName,
                VY = null !== (HY = null !== (vY = lY.serviceName) && void 0 !== vY ? vY : null === (qY = YY.metas.value.app) || void 0 === qY ? void 0 : qY.name) && void 0 !== HY ? HY : "";
              BY && BY !== VY && YY.api.pushEvent(rQ, {
                serviceName: BY,
                previousServiceName: VY
              })
            }(lY, fY, yY, ZY), HY = !0;
          try {
            lY.api.setSession(QY.sessionMeta)
          } finally {
            HY = !1
          }
        }
      }
    }

    function iQ(YY) {
      const QY = {};
      for (const bY of Object.keys(YY)) {
        const lY = YY[bY];
        void 0 !== lY && (QY[bY] = lY)
      }
      return QY
    }

    function uQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== YY && void 0 !== YY ? YY : {}, function() {
        const YY = new WeakSet;
        return function(QY, bY) {
          if (cY(bY) && null !== bY) {
            if (YY.has(bY)) return null;
            YY.add(bY)
          }
          return bY
        }
      }())
    }

    function OQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const QY = {};
      for (const [bY, lY] of Object.entries(YY)) QY[bY] = cY(lY) && null !== lY ? uQ(lY) : String(lY);
      return QY
    }
    var WQ = class YY {
      constructor() {
        var QY = this;
        let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FY;
        this.context = bY, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = YY => {
          this.adopting = !0;
          try {
            var QY;
            null === (QY = this.context.api) || void 0 === QY || QY.setSession(YY)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: YY = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return QY.updateUserSession({
            refreshActivity: YY
          })
        }, this.recordActivity = dQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession,
          updateInterval: BY
        }), this.updateUserSession = wQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: BY
        }, bY), this.init()
      }
      static removeUserSession() {
        bQ(HY, YY.storageTypeLocal)
      }
      static storeUserSession(QY) {
        QQ(HY, uQ(QY), YY.storageTypeLocal)
      }
      static fetchUserSession() {
        const QY = YQ(HY, YY.storageTypeLocal);
        return QY ? JSON.parse(QY) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var YY;
            this.updateSession({
              refreshActivity: !1
            });
            const QY = null === (YY = this.context.api) || void 0 === YY || null === (YY = YY.getSession()) || void 0 === YY ? void 0 : YY.id;
            QY && this.recordActivity(QY)
          }
        })), this.context.metas.addListener(zQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession
        }, this.context))
      }
    };
    WQ.storageTypeLocal = JY;
    var tQ = class YY {
      constructor() {
        var QY = this;
        let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FY;
        this.context = bY, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: YY = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return QY.updateUserSession({
            refreshActivity: YY
          })
        }, this.recordActivity = dQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession,
          updateInterval: BY
        }), this.updateUserSession = wQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession,
          updateInterval: BY
        }, bY), this.init()
      }
      static removeUserSession() {
        bQ(HY, YY.storageTypeSession)
      }
      static storeUserSession(QY) {
        QQ(HY, uQ(QY), YY.storageTypeSession)
      }
      static fetchUserSession() {
        const QY = YQ(HY, YY.storageTypeSession);
        return QY ? JSON.parse(QY) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var YY;
            this.updateSession({
              refreshActivity: !1
            });
            const QY = null === (YY = this.context.api) || void 0 === YY || null === (YY = YY.getSession()) || void 0 === YY ? void 0 : YY.id;
            QY && this.recordActivity(QY)
          }
        })), this.context.metas.addListener(zQ({
          fetchUserSession: YY.fetchUserSession,
          storeUserSession: YY.storeUserSession
        }, this.context))
      }
    };
    tQ.storageTypeSession = SY;
    const EQ = new WeakMap;

    function UQ(YY) {
      let QY = EQ.get(YY);
      if (!QY) {
        let bY = [],
          lY = [];
        QY = {
          addSessionUpdateListener: YY => {
            bY.push(YY)
          },
          removeSessionUpdateListener: YY => {
            bY = bY.filter((QY => QY !== YY))
          },
          notifySessionUpdate: YY => {
            bY.forEach((QY => QY(YY)))
          },
          shouldCapture: () => lY.every((YY => YY())),
          addCaptureFilter: YY => {
            lY.push(YY)
          },
          removeCaptureFilter: YY => {
            lY = lY.filter((QY => QY !== YY))
          }
        }, EQ.set(YY, QY)
      }
      return QY
    }
    var NQ = class {
      constructor(YY, QY, bY) {
        this.metas = YY, this.transports = QY, this.onActivate = bY, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = YY => {
          var QY, bY, lY;
          const HY = this.pending;
          var vY, qY;
          if ("overrides" === YY.type) return void(this.pending = {
            reset: null !== (vY = null === HY || void 0 === HY ? void 0 : HY.reset) && void 0 !== vY && vY,
            inheritOverrides: null === (qY = null === HY || void 0 === HY ? void 0 : HY.inheritOverrides) || void 0 === qY || qY,
            session: pQ(pQ({}, null === HY || void 0 === HY ? void 0 : HY.session), {}, {
              overrides: pQ(pQ({}, null === HY || void 0 === HY ? void 0 : HY.session.overrides), YY.overrides)
            })
          });
          const BY = YY.session,
            VY = aY(BY) || null != BY && "id" in BY && !BY.id,
            yY = null !== (QY = null === BY || void 0 === BY ? void 0 : BY.overrides) && void 0 !== QY ? QY : null === HY || void 0 === HY ? void 0 : HY.session.overrides;
          this.pending = {
            reset: VY || !(null === BY || void 0 === BY ? void 0 : BY.id) && null !== (bY = null === HY || void 0 === HY ? void 0 : HY.reset) && void 0 !== bY && bY,
            inheritOverrides: !(!YY.overrides && void 0 !== (null === BY || void 0 === BY ? void 0 : BY.overrides)) && (null === (lY = null === HY || void 0 === HY ? void 0 : HY.inheritOverrides) || void 0 === lY || lY),
            session: {
              id: null === BY || void 0 === BY ? void 0 : BY.id,
              attributes: (null === BY || void 0 === BY ? void 0 : BY.attributes) && pQ({}, BY.attributes),
              overrides: YY.overrides ? pQ(pQ({}, null === HY || void 0 === HY ? void 0 : HY.session.overrides), YY.overrides) : yY && pQ({}, yY)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var YY, QY;
        this.waiting = !0, UQ(this.metas).addSessionUpdateListener(this.recordUpdate), UQ(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (YY = (QY = this.metas).addCaptureListener) || void 0 === YY || YY.call(QY, this.activate), this.activate()
      }
      destroy() {
        var YY, QY;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), UQ(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (YY = (QY = this.metas).removeCaptureListener) || void 0 === YY || YY.call(QY, this.activate), UQ(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function IQ(YY) {
      return (null === YY || void 0 === YY ? void 0 : YY.persistent) ? WQ : tQ
    }

    function sQ() {}
    let nQ = function(YY) {
      return YY[YY.OFF = 0] = "OFF", YY[YY.ERROR = 1] = "ERROR", YY[YY.WARN = 2] = "WARN", YY[YY.INFO = 3] = "INFO", YY[YY.VERBOSE = 4] = "VERBOSE", YY
    }({});
    const MQ = {
        debug: sQ,
        error: sQ,
        info: sQ,
        prefix: "Faro",
        warn: sQ
      },
      aQ = 1;

    function XQ(YY) {
      return XQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, XQ(YY)
    }

    function TQ(YY) {
      var QY = function(YY, QY) {
        if ("object" != XQ(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != XQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == XQ(QY) ? QY : QY + ""
    }

    function RQ(YY, QY, bY) {
      return (QY = TQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function SQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function JQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? SQ(Object(bY), !0).forEach((function(QY) {
          RQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : SQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }
    const kQ = JQ({}, console);
    var Yb = class {
        constructor() {
          this.unpatchedConsole = kQ, this.internalLogger = MQ, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.internalLogger.debug(`${this.name}\n`, ...QY)
        }
        logInfo() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.internalLogger.info(`${this.name}\n`, ...QY)
        }
        logWarn() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.internalLogger.warn(`${this.name}\n`, ...QY)
        }
        logError() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.internalLogger.error(`${this.name}\n`, ...QY)
        }
      },
      Qb = class extends Yb {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const bb = "2.12.1";
    var lb = class extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = bb, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(YY) {
        var QY;
        const bY = YY.session;
        if (bY && bY.id !== (null === (QY = this.notifiedSession) || void 0 === QY ? void 0 : QY.id)) {
          var lY;
          if (this.isAdoptingSession()) return void(this.notifiedSession = bY);
          if (this.notifiedSession && this.notifiedSession.id === (null === (lY = bY.attributes) || void 0 === lY ? void 0 : lY.previousSession)) return this.api.pushEvent(PQ, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = bY);
          this.notifiedSession = bY, this.api.pushEvent(LQ, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(YY, QY, bY) {
        const lY = null === bY || void 0 === bY ? void 0 : bY.session;
        let HY, vY, qY = YY.fetchUserSession();
        if (QY.persistent && QY.maxSessionPersistenceTime && qY) {
          const YY = fQ();
          qY.lastActivity < YY - QY.maxSessionPersistenceTime && (WQ.removeUserSession(), qY = null)
        }
        const BY = hQ(qY);
        if ((null === bY || void 0 === bY ? void 0 : bY.reset) || !BY || (null === lY || void 0 === lY ? void 0 : lY.id) && lY.id !== (null === qY || void 0 === qY ? void 0 : qY.sessionId)) {
          var VY, yY, pY, ZY, fY, CY;
          vY = cQ({
            sessionId: (null === bY || void 0 === bY ? void 0 : bY.reset) ? void 0 : null !== (VY = null === lY || void 0 === lY ? void 0 : lY.id) && void 0 !== VY ? VY : null === (yY = QY.session) || void 0 === yY ? void 0 : yY.id,
            isSampled: ZQ(this)
          }, this);
          const YY = vY.sessionId,
            oY = bY && BY ? null === qY || void 0 === qY || null === (pY = qY.sessionMeta) || void 0 === pY ? void 0 : pY.overrides : void 0,
            FY = oY ? pQ(pQ({}, null === (ZY = QY.session) || void 0 === ZY ? void 0 : ZY.overrides), oY) : null === (fY = QY.session) || void 0 === fY ? void 0 : fY.overrides;
          vY.sessionMeta = pQ({
            id: YY,
            attributes: pQ({
              isSampled: vY.isSampled.toString()
            }, null === (CY = QY.session) || void 0 === CY ? void 0 : CY.attributes)
          }, FY ? {
            overrides: FY
          } : {}), HY = LQ
        } else {
          var oY, FY;
          const YY = null === qY || void 0 === qY ? void 0 : qY.sessionId;
          vY = cQ({
            sessionId: YY,
            isSampled: qY.isSampled || !1,
            started: null === qY || void 0 === qY ? void 0 : qY.started
          }, this);
          const bY = null === qY || void 0 === qY ? void 0 : qY.sessionMeta,
            lY = pQ(pQ({}, null === (oY = QY.session) || void 0 === oY ? void 0 : oY.overrides), null === bY || void 0 === bY ? void 0 : bY.overrides);
          vY.sessionMeta = pQ(pQ({}, QY.session), {}, {
            id: YY,
            attributes: pQ(pQ(pQ({}, null === (FY = QY.session) || void 0 === FY ? void 0 : FY.attributes), null === bY || void 0 === bY ? void 0 : bY.attributes), {}, {
              isSampled: vY.isSampled.toString()
            }),
            overrides: lY
          }), HY = mQ
        }
        var xY;
        if (lY && (vY.sessionMeta = pQ(pQ({}, vY.sessionMeta), {}, {
            attributes: pQ(pQ(pQ({}, null === (xY = vY.sessionMeta) || void 0 === xY ? void 0 : xY.attributes), lY.attributes), {}, {
              isSampled: vY.isSampled.toString()
            })
          }), lY.overrides)) {
          const YY = (null === bY || void 0 === bY ? void 0 : bY.inheritOverrides) ? pQ(pQ({}, vY.sessionMeta.overrides), lY.overrides) : lY.overrides;
          Object.keys(YY).length > 0 ? vY.sessionMeta.overrides = YY : delete vY.sessionMeta.overrides
        }
        return {
          initialSession: vY,
          lifecycleType: HY
        }
      }
      registerBeforeSendHook(YY) {
        var QY;
        this.beforeSendHook = QY => {
          var bY, lY;
          const HY = null === (bY = QY.meta.session) || void 0 === bY ? void 0 : bY.id;
          HY && !this.transports.isPaused() && YY(HY);
          const vY = null === (lY = QY.meta.session) || void 0 === lY ? void 0 : lY.attributes;
          if (vY && "true" === (null === vY || void 0 === vY ? void 0 : vY.isSampled)) {
            var qY;
            let YY = JSON.parse(JSON.stringify(QY));
            const bY = null === (qY = YY.meta.session) || void 0 === qY ? void 0 : qY.attributes;
            var BY;
            if (null === bY || void 0 === bY || delete bY.isSampled, 0 === Object.keys(null !== bY && void 0 !== bY ? bY : {}).length) null === (BY = YY.meta.session) || void 0 === BY || delete BY.attributes;
            return YY
          }
          return null
        }, null === (QY = this.transports) || void 0 === QY || QY.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var YY;
        this.logDebug("init session instrumentation");
        const QY = document.prerendering;
        var bY;
        if ((null === (YY = this.config.sessionTracking) || void 0 === YY ? void 0 : YY.enabled) && (QY || this.prerenderSession)) return null !== (bY = this.prerenderSession) && void 0 !== bY || (this.prerenderSession = new NQ(this.metas, this.transports, (YY => {
          this.prerenderSession = void 0, this.initializeSession(YY)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(YY) {
        const QY = this.config.sessionTracking;
        if (null === QY || void 0 === QY ? void 0 : QY.enabled) {
          var bY, lY;
          const HY = IQ(QY),
            vY = new HY(this);
          this.isAdoptingSession = vY.isAdopting, this.registerBeforeSendHook(vY.recordActivity);
          const {
            initialSession: qY,
            lifecycleType: BY
          } = this.createInitialSession(HY, QY, YY);
          HY.storeUserSession(qY);
          const VY = qY.sessionMeta;
          this.notifiedSession = VY, this.api.setSession(VY), this.captureListener = () => {
            this.transports.isPaused() || vY.updateSession({
              refreshActivity: !1
            })
          }, null === (bY = (lY = this.metas).addCaptureListener) || void 0 === bY || bY.call(lY, this.captureListener), BY === LQ && this.api.pushEvent(LQ, {}, void 0, {
            skipDedupe: !0
          }), BY === mQ && this.api.pushEvent(mQ, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var YY, QY, bY;
        (null === (YY = this.prerenderSession) || void 0 === YY || YY.destroy(), this.captureListener) && (null === (QY = (bY = this.metas).removeCaptureListener) || void 0 === QY || QY.call(bY, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Hb(YY, QY, bY, lY) {
      const HY = {
        filename: YY || document.location.href,
        function: QY || "?"
      };
      return void 0 !== bY && (HY.lineno = bY), void 0 !== lY && (HY.colno = lY), HY
    }
    const vb = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      qb = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Bb = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Vb = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      yb = "safari-extension",
      pb = "safari-web-extension",
      Zb = /Minified React error #\d+;/i;

    function fb(YY, QY) {
      const bY = null === YY || void 0 === YY ? void 0 : YY.includes(yb),
        lY = !bY && (null === YY || void 0 === YY ? void 0 : YY.includes("safari-web-extension"));
      return bY || lY ? [(null === YY || void 0 === YY ? void 0 : YY.includes("@")) ? YY.split("@")[0] : YY, bY ? `${yb}:${QY}` : `${pb}:${QY}`] : [YY, QY]
    }
    const Cb = 1024;

    function ob(YY) {
      let QY = [];
      YY.stacktrace ? QY = YY.stacktrace.split("\n").filter(((YY, QY) => QY % 2 === 0)) : YY.stack && (QY = YY.stack.split("\n"));
      const bY = QY.reduce(((QY, bY, lY) => {
        if (bY.length > Cb) return QY;
        let HY, vY, qY, BY, VY;
        if (HY = vb.exec(bY)) {
          if (vY = HY[1], qY = HY[2], BY = HY[3], VY = HY[4], null === qY || void 0 === qY ? void 0 : qY.startsWith("eval")) {
            const YY = qb.exec(qY);
            YY && (qY = YY[1], BY = YY[2], VY = YY[3])
          }
          qY = (null === qY || void 0 === qY ? void 0 : qY.startsWith("address at ")) ? qY.substring(11) : qY, [vY, qY] = fb(vY, qY)
        } else if (HY = Bb.exec(bY)) {
          if (vY = HY[1], qY = HY[3], BY = HY[4], VY = HY[5], qY && qY.includes(" > eval")) {
            const YY = Vb.exec(qY);
            YY && (vY = vY || "eval", qY = YY[1], BY = YY[2])
          } else 0 === lY && !VY && mY(YY.columnNumber) && (VY = String(YY.columnNumber + 1));
          [vY, qY] = fb(vY, qY)
        }
        return (qY || vY) && QY.push(Hb(qY, vY, BY ? Number(BY) : void 0, VY ? Number(VY) : void 0)), QY
      }), []);
      return Zb.test(YY.message) ? bY.slice(1) : bY
    }

    function Fb(YY) {
      return {
        frames: ob(YY)
      }
    }
    const xb = "http-request-start",
      Kb = "http-request-end";
    var eb = class YY {
      constructor() {
        this.subscribers = []
      }
      subscribe(YY) {
        return this.subscribers.push(YY), {
          unsubscribe: () => this.unsubscribe(YY)
        }
      }
      unsubscribe(YY) {
        this.subscribers = this.subscribers.filter((QY => QY !== YY))
      }
      notify(YY) {
        this.subscribers.forEach((QY => QY(YY)))
      }
      first() {
        const QY = new YY,
          bY = YY => {
            QY.notify(YY), lY.unsubscribe()
          },
          lY = this.subscribe(bY),
          HY = QY.unsubscribe.bind(QY);
        return this.withUnsubscribeOverride(QY, HY, bY)
      }
      takeWhile(QY) {
        const bY = new YY,
          lY = YY => {
            QY(YY) ? bY.notify(YY) : bY.unsubscribe(lY)
          };
        this.subscribe(lY);
        const HY = bY.unsubscribe.bind(bY);
        return this.withUnsubscribeOverride(bY, HY, lY)
      }
      filter(QY) {
        const bY = new YY,
          lY = YY => {
            QY(YY) && bY.notify(YY)
          };
        this.subscribe(lY);
        const HY = bY.unsubscribe.bind(bY);
        return this.withUnsubscribeOverride(bY, HY, lY)
      }
      merge() {
        const QY = new YY,
          bY = [];
        for (var lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
        HY.forEach((YY => {
          const lY = YY.subscribe((YY => {
            QY.notify(YY)
          }));
          bY.push(lY)
        }));
        const qY = QY.unsubscribeAll.bind(QY);
        return QY.unsubscribe = () => {
          bY.forEach((YY => YY.unsubscribe())), qY()
        }, QY
      }
      withUnsubscribeOverride(YY, QY, bY) {
        return YY.unsubscribe = YY => {
          QY(YY), this.unsubscribe(bY)
        }, YY
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Db = function(YY) {
      return YY.TRACE = "trace", YY.DEBUG = "debug", YY.INFO = "info", YY.LOG = "log", YY.WARN = "warn", YY.ERROR = "error", YY
    }({});
    const Gb = "log",
      Ab = ["trace", "debug", "info", "log", "warn", "error"];
    let Lb, mb = !1;
    const Pb = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      rb = "Error",
      jb = YY => YY.map((YY => cY(YY) ? uQ(YY) : String(YY))).join(" ");

    function cb(YY) {
      let QY, bY, lY, HY, vY = [];
      if (tY(YY) && YY.error) QY = YY.error.message, bY = YY.error.name, vY = ob(YY.error);
      else if ((lY = EY(YY)) || UY(YY)) {
        const {
          name: HY,
          message: vY
        } = YY;
        bY = null !== HY && void 0 !== HY ? HY : lY ? "DOMError" : "DOMException", QY = vY ? `${bY}: ${vY}` : bY
      } else WY(YY) ? (bY = YY.name, QY = YY.message, vY = ob(YY)) : (cY(YY) || (HY = uY(YY))) && (bY = HY ? YY.constructor.name : void 0, QY = `Non-Error exception captured with keys: ${Object.keys(YY)}`);
      return [QY, bY, vY]
    }

    function hb(YY) {
      const [QY, bY, lY, HY, vY] = YY;
      let qY, BY, VY = [];
      const yY = LY(QY),
        pY = Hb(bY, "?", lY, HY);
      return vY || !yY ? ([qY, BY, VY] = cb(null !== vY && void 0 !== vY ? vY : QY), 0 === VY.length && (VY = [pY])) : yY && ([qY, BY] = function(YY) {
        var QY, bY;
        const lY = YY.match(Pb),
          HY = null !== (QY = null === lY || void 0 === lY ? void 0 : lY[1]) && void 0 !== QY ? QY : rb;
        return [null !== (bY = null === lY || void 0 === lY ? void 0 : lY[2]) && void 0 !== bY ? bY : YY, HY]
      }(QY), VY = [pY]), {
        value: qY,
        type: BY,
        stackFrames: VY
      }
    }

    function wb(YY, QY) {
      return WY(YY[0]) ? hb(YY) : {
        value: QY(YY)
      }
    }
    const db = YY => YY.map((YY => {
      try {
        return String(YY)
      } catch (QY) {
        return ""
      }
    })).join(" ");
    var gb = class YY extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = bb, this.errorSerializer = db
      }
      initialize() {
        var QY, bY;
        const lY = this.config.consoleInstrumentation,
          HY = (null === lY || void 0 === lY ? void 0 : lY.serializeErrors) || !!(null === lY || void 0 === lY ? void 0 : lY.errorSerializer);
        this.errorSerializer = HY ? null !== (QY = null === lY || void 0 === lY ? void 0 : lY.errorSerializer) && void 0 !== QY ? QY : jb : db;
        const vY = null !== (bY = null === lY || void 0 === lY ? void 0 : lY.disabledLevels) && void 0 !== bY ? bY : YY.defaultDisabledLevels,
          qY = function(YY) {
            if (Lb || (Lb = new eb), !mb) {
              const QY = null !== YY && void 0 !== YY ? YY : kQ;
              Ab.forEach((YY => {
                console[YY] = function() {
                  for (var bY, lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
                  Lb.notify({
                    type: "console",
                    level: YY,
                    args: HY
                  }), null === (bY = QY[YY]) || void 0 === bY || bY.apply(console, HY)
                }
              })), mb = !0
            }
            return Lb
          }(this.unpatchedConsole);
        this.subscription = qY.subscribe((QY => {
          let {
            level: bY,
            args: HY
          } = QY;
          if (!vY.includes(bY)) try {
            if (bY !== Db.ERROR || (null === lY || void 0 === lY ? void 0 : lY.consoleErrorAsLog))
              if (bY === Db.ERROR && (null === lY || void 0 === lY ? void 0 : lY.consoleErrorAsLog)) {
                const {
                  value: QY,
                  type: lY,
                  stackFrames: vY
                } = wb(HY, this.errorSerializer);
                this.api.pushLog(QY ? [YY.consoleErrorPrefix + QY] : HY, {
                  level: bY,
                  context: {
                    value: null !== QY && void 0 !== QY ? QY : "",
                    type: null !== lY && void 0 !== lY ? lY : "",
                    stackFrames: (null === vY || void 0 === vY ? void 0 : vY.length) ? jb(vY) : ""
                  }
                })
              } else this.api.pushLog(HY, {
                level: bY
              });
            else {
              const {
                value: QY,
                type: bY,
                stackFrames: lY
              } = wb(HY, this.errorSerializer);
              if (QY && !bY && !lY) return void this.api.pushError(new Error(YY.consoleErrorPrefix + QY));
              this.api.pushError(new Error(YY.consoleErrorPrefix + QY), {
                type: bY,
                stackFrames: lY
              })
            }
          } catch (qY) {
            this.logError(qY)
          }
        }))
      }
      destroy() {
        var YY;
        null === (YY = this.subscription) || void 0 === YY || YY.unsubscribe(), this.subscription = void 0
      }
    };
    gb.defaultDisabledLevels = [Db.DEBUG, Db.TRACE, Db.LOG], gb.consoleErrorPrefix = "console.error: ";
    const zb = [];
    var ib = class extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = bb
      }
      initialize() {
        this.logDebug("Initializing"),
          function(YY) {
            const QY = window.onerror;
            window.onerror = function() {
              for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
              try {
                const {
                  value: QY,
                  type: bY,
                  stackFrames: HY
                } = hb(lY), vY = lY[4];
                if (QY) {
                  const lY = {
                    type: bY,
                    stackFrames: HY
                  };
                  null != vY && (lY.originalError = vY), YY.pushError(new Error(QY), lY)
                }
              } finally {
                null === QY || void 0 === QY || QY.apply(window, lY)
              }
            }
          }(this.api),
          function(YY) {
            const QY = QY => {
              var bY;
              let lY, HY, vY = QY;
              if (vY.reason) vY = QY.reason;
              else if (null === (bY = QY.detail) || void 0 === bY ? void 0 : bY.reason) {
                var qY;
                vY = null === (qY = QY.detail) || void 0 === qY ? void 0 : qY.reason
              }
              let BY = [];
              zY(vY) ? (lY = `Non-Error promise rejection captured with value: ${String(vY)}`, HY = "UnhandledRejection") : [lY, HY, BY] = cb(vY), lY && YY.pushError(new Error(lY), {
                type: HY,
                stackFrames: BY
              })
            };
            window.addEventListener("unhandledrejection", QY), zb.push(QY)
          }(this.api)
      }
    };
    const ub = "unknown";
    var Ob = class extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = bb, this.waitingForActivation = !1, this.sendViewChangedEvent = YY => {
          var QY;
          if (this.waitingForActivation || document.prerendering) return;
          const bY = YY.view;
          if (bY && bY.name !== (null === (QY = this.notifiedView) || void 0 === QY ? void 0 : QY.name)) {
            var lY, HY, vY;
            const YY = null !== (lY = null === (HY = this.notifiedView) || void 0 === HY ? void 0 : HY.name) && void 0 !== lY ? lY : ub;
            this.notifiedView = bY, this.api.pushEvent(AQ, {
              fromView: YY,
              toView: null !== (vY = bY.name) && void 0 !== vY ? vY : ub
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
    class Wb {
      t;
      o = 0;
      i = [];
      l(YY) {
        if (YY.hadRecentInput) return;
        const QY = this.i[0],
          bY = this.i.at(-1);
        this.o && QY && bY && YY.startTime - bY.startTime < 1e3 && YY.startTime - QY.startTime < 5e3 ? (this.o += YY.value, this.i.push(YY)) : (this.o = YY.value, this.i = [YY]), this.t?.(YY)
      }
    }
    const tb = () => {
        const YY = performance.getEntriesByType("navigation")[0];
        if (YY && YY.responseStart > 0 && YY.responseStart < performance.now()) return YY
      },
      Eb = YY => {
        if ("loading" === document.readyState) return "loading";
        const QY = tb();
        if (QY) {
          if (YY < QY.domInteractive) return "loading";
          if (0 === QY.domContentLoadedEventStart || YY < QY.domContentLoadedEventStart) return "dom-interactive";
          if (0 === QY.domComplete || YY < QY.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Ub = YY => {
        const QY = YY.nodeName;
        return 1 === YY.nodeType ? QY.toLowerCase() : QY.toUpperCase().replace(/^#/, "")
      },
      Nb = YY => {
        let QY = "";
        try {
          for (; 9 !== YY?.nodeType;) {
            const bY = YY,
              lY = bY.id ? "#" + bY.id : [Ub(bY), ...Array.from(bY.classList ?? []).sort()].join(".");
            if (QY.length + lY.length > 99) return QY || lY;
            if (QY = QY ? lY + ">" + QY : lY, bY.id) break;
            YY = bY.parentNode
          }
        } catch {}
        return QY
      },
      Ib = new WeakMap;

    function sb(YY, QY) {
      let bY = Ib.get(QY);
      return bY || (bY = new WeakMap, Ib.set(QY, bY)), bY.get(YY) || bY.set(YY, new QY), bY.get(YY)
    }
    let nb = -1;
    const Mb = () => nb,
      ab = YY => {
        addEventListener("pageshow", (QY => {
          QY.persisted && (nb = QY.timeStamp, YY(QY))
        }), !0)
      },
      Xb = (YY, QY, bY, lY) => {
        let HY, vY;
        return qY => {
          QY.value >= 0 && (qY || lY) && (vY = QY.value - (HY ?? 0), (vY || void 0 === HY) && (HY = QY.value, QY.delta = vY, QY.rating = ((YY, QY) => YY > QY[1] ? "poor" : YY > QY[0] ? "needs-improvement" : "good")(QY.value, bY), YY(QY)))
        }
      },
      Tb = YY => {
        requestAnimationFrame((() => requestAnimationFrame((() => YY()))))
      },
      Rb = () => tb()?.activationStart ?? 0;
    let Sb = -1;
    const Jb = new Set,
      kb = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Yl = YY => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === YY.type)
            for (const YY of Jb) YY();
          isFinite(Sb) || (Sb = "visibilitychange" === YY.type ? YY.timeStamp : 0, removeEventListener("prerenderingchange", Yl, !0))
        }
      },
      Ql = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Sb = 1 / 0), Sb < 0) {
          const YY = Rb(),
            QY = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((QY => "hidden" === QY.name && QY.startTime >= YY))?.startTime;
          Sb = QY ?? kb(), addEventListener("visibilitychange", Yl, !0), addEventListener("prerenderingchange", Yl, !0), ab((() => {
            setTimeout((() => {
              Sb = kb()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Sb
          },
          onHidden(YY) {
            Jb.add(YY)
          }
        }
      },
      bl = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bY = arguments.length > 2 ? arguments[2] : void 0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          HY = arguments.length > 4 ? arguments[4] : void 0,
          vY = arguments.length > 5 ? arguments[5] : void 0,
          qY = arguments.length > 6 ? arguments[6] : void 0;
        const BY = tb(),
          VY = BY?.navigationId || 0;
        let yY = "navigate";
        return bY ? yY = bY : Mb() >= 0 ? yY = "back-forward-cache" : BY && (document.prerendering || Rb() > 0 ? yY = "prerender" : document.wasDiscarded ? yY = "restore" : BY.type && (yY = BY.type.replace(/_/g, "-"))), {
          name: YY,
          value: QY,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: yY,
          navigationId: lY || VY,
          navigationInteractionId: HY,
          navigationURL: vY || BY?.name,
          navigationStartTime: qY || 0
        }
      },
      ll = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const lY = YY.filter((YY => PerformanceObserver.supportedEntryTypes.includes(YY)));
          if (lY.length > 0) {
            const YY = new PerformanceObserver((YY => {
              queueMicrotask((() => {
                const bY = YY.getEntries();
                lY.length > 1 && bY.sort(((YY, QY) => YY.startTime + YY.duration - (QY.startTime + QY.duration))), QY(bY)
              }))
            }));
            for (const QY of lY) YY.observe({
              type: QY,
              buffered: !0,
              ...bY
            });
            return YY
          }
        } catch {}
      },
      Hl = YY => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && YY && YY.reportSoftNavs,
      vl = (YY, QY) => {
        if (YY.set(QY.navigationId, QY), YY.size > 2) {
          const QY = YY.keys().next().value;
          void 0 !== QY && YY.delete(QY)
        }
      },
      ql = YY => {
        let QY = !1;
        return () => {
          QY || (YY(), QY = !0)
        }
      };
    class Bl {
      u
    }
    const Vl = YY => {
        document.prerendering ? addEventListener("prerenderingchange", YY, !0) : YY()
      },
      yl = [1800, 3e3],
      pl = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = Hl(QY);
        Vl((() => {
          const lY = sb(QY, Bl),
            HY = Ql();
          let vY, qY = bl("FCP");
          const BY = ll(["paint"], (YY => {
            for (const QY of YY) "first-contentful-paint" === QY.name && (BY.disconnect(), QY.startTime < HY.firstHiddenTime && (qY.value = Math.max(QY.startTime - Rb(), 0), qY.entries.push(QY), qY.navigationId = QY.navigationId || qY.navigationId, vY(!0)))
          }));
          BY && (vY = Xb(YY, qY, yl, QY.reportAllChanges), ab((bY => {
            qY = bl("FCP", -1, "back-forward-cache", qY.navigationId, qY.navigationInteractionId, qY.navigationURL, Mb()), vY = Xb(YY, qY, yl, QY.reportAllChanges), Tb((() => {
              qY.value = performance.now() - bY.timeStamp, vY(!0)
            }))
          }))), bY && ll(["soft-navigation"], (bY => {
            bY.forEach((bY => {
              lY.u && bY.navigationId && vl(lY.u, bY);
              const HY = Math.max((bY.presentationTime || bY.paintTime || 0) - bY.startTime, 0);
              qY = bl("FCP", HY, "soft-navigation", bY.navigationId, bY.interactionId, bY.name, bY.startTime), vY = Xb(YY, qY, yl, QY.reportAllChanges), vY(!0)
            }))
          }), QY)
        }))
      },
      Zl = [.1, .25],
      fl = YY => YY.find((YY => 1 === YY.node?.nodeType)) || YY[0];
    let Cl = 0,
      ol = 1 / 0,
      Fl = 0;
    const xl = YY => {
      for (const QY of YY) QY.interactionId && (ol = Math.min(ol, QY.interactionId), Fl = Math.max(Fl, QY.interactionId), Cl = Fl ? (Fl - ol) / 7 + 1 : 0)
    };
    let Kl;
    const el = () => Kl ? Cl : performance.interactionCount ?? 0;
    class Dl {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return el() - this.h
      }
      D() {
        this.h = el(), this.v.length = 0, this.p.clear()
      }
      S(YY) {
        const QY = this.T(),
          bY = Math.min(this.v.length - 1, Math.floor(QY / 50));
        return !QY || -1 !== bY || "soft-navigation" !== YY && "back-forward-cache" !== YY ? this.v[bY] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(YY) {
        if (this.m?.(YY), !YY.interactionId) return;
        const QY = this.v.at(-1);
        let bY = this.p.get(YY.interactionId);
        if (bY || this.v.length < 10 || YY.duration > QY.k) {
          if (bY ? YY.duration > bY.k ? (bY.entries = [YY], bY.k = YY.duration) : YY.duration === bY.k && YY.startTime === bY.entries[0].startTime && bY.entries.push(YY) : (bY = {
              id: YY.interactionId,
              entries: [YY],
              k: YY.duration
            }, this.p.set(bY.id, bY), this.v.push(bY)), this.v.sort(((YY, QY) => QY.k - YY.k)), this.v.length > 10) {
            const YY = this.v.splice(10);
            for (const QY of YY) this.p.delete(QY.id)
          }
          this.M?.(bY)
        }
      }
    }
    const Gl = YY => {
        const QY = "requestIdleCallback" in globalThis ? 1e3 : 0,
          bY = globalThis.requestIdleCallback || setTimeout,
          lY = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) YY();
        else {
          const HY = ql(YY);
          let vY = -1;
          const qY = () => {
            lY(vY), HY()
          };
          addEventListener("visibilitychange", qY, {
            once: !0,
            capture: !0
          }), vY = bY((() => {
            removeEventListener("visibilitychange", qY, {
              capture: !0
            }), HY()
          }), {
            timeout: QY
          })
        }
      },
      Al = [200, 500],
      Ll = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = sb(QY = Object.assign({}, QY), Dl);
        let lY = [],
          HY = [],
          vY = 0;
        const qY = new WeakMap,
          BY = new WeakMap;
        let VY = !1;
        const yY = () => {
            VY || (VY = !0, Gl(pY))
          },
          pY = () => {
            const YY = new Set(bY.v.map((YY => qY.get(YY.entries[0])))),
              QY = HY.length - 10;
            HY = HY.filter(((bY, lY) => lY >= QY || YY.has(bY)));
            const BY = new Set;
            for (const bY of HY) {
              const YY = ZY(bY.startTime, bY.processingEnd);
              for (const QY of YY) BY.add(QY)
            }
            const yY = lY.length - 10;
            lY = lY.filter(((YY, QY) => BY.has(YY) || QY >= yY && YY.startTime > vY)), VY = !1
          };
        bY.m = YY => {
          const bY = YY.startTime + YY.duration;
          let lY;
          vY = Math.max(vY, YY.processingEnd);
          for (let vY = HY.length - 1; vY >= 0; vY--) {
            const qY = HY[vY];
            if (Math.abs(bY - qY.renderTime) <= 8) {
              lY = qY, lY.startTime = Math.min(YY.startTime, lY.startTime), lY.processingStart = Math.min(YY.processingStart, lY.processingStart), lY.processingEnd = Math.max(YY.processingEnd, lY.processingEnd), QY.includeProcessedEventEntries && lY.entries.push(YY);
              break
            }
          }
          lY || (lY = {
            startTime: YY.startTime,
            processingStart: YY.processingStart,
            processingEnd: YY.processingEnd,
            renderTime: bY,
            entries: QY.includeProcessedEventEntries ? [YY] : []
          }, HY.push(lY)), YY.interactionId && qY.set(YY, lY), yY()
        }, bY.M = YY => {
          if (!BY.get(YY)) {
            const bY = YY.entries.find((YY => YY.target))?.target;
            if (bY) {
              const lY = QY.generateTarget?.(bY) ?? Nb(bY);
              BY.set(YY, lY)
            } else {
              const QY = YY.entries.find((YY => YY.targetSelector))?.targetSelector;
              QY && BY.set(YY, QY)
            }
          }
        };
        const ZY = (YY, QY) => {
          const bY = [];
          for (const HY of lY)
            if (!(HY.startTime + HY.duration < YY)) {
              if (HY.startTime > QY) break;
              bY.push(HY)
            } return bY
        };
        ll(["long-animation-frame"], (YY => {
            lY = lY.concat(YY), yY()
          }), QY),
          function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const bY = Ql();
            Vl((() => {
              "interactionCount" in performance || Kl || (Kl = ll(["event"], xl, {
                durationThreshold: 0
              }));
              let lY, HY = bl("INP");
              const vY = sb(QY, Dl),
                qY = (bY, qY, BY, VY, yY) => {
                  vY.D(), HY = bl("INP", -1, bY, qY, BY, VY, yY), lY = Xb(YY, HY, Al, QY.reportAllChanges)
                },
                BY = () => {
                  const YY = vY.S(HY.navigationType);
                  YY && YY.k !== HY.value && (HY.value = YY.k, HY.entries = YY.entries, lY())
                },
                VY = YY => {
                  BY(), lY(!0), qY("soft-navigation", YY.navigationId, YY.interactionId, YY.name, YY.startTime)
                },
                yY = function(YY) {
                  let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  Gl((() => {
                    for (const QY of YY) "soft-navigation" !== QY.entryType ? vY.l(QY) : VY(QY);
                    BY(), QY && lY(!0)
                  }))
                },
                pY = ["event", "first-input"];
              Hl(QY) && pY.push("soft-navigation");
              const ZY = ll(pY, yY, {
                ...QY,
                durationThreshold: QY.durationThreshold ?? 40
              });
              lY = Xb(YY, HY, Al, QY.reportAllChanges), ZY && (bY.onHidden((() => {
                yY(ZY.takeRecords(), !0)
              })), ab((() => {
                qY("back-forward-cache", HY.navigationId, HY.navigationInteractionId, HY.navigationURL, Mb())
              })))
            }))
          }((QY => {
            YY((YY => {
              if (0 === YY.entries.length) {
                const QY = YY.navigationStartTime || 0,
                  bY = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: YY.value,
                    loadState: Eb(QY)
                  };
                return Object.assign(YY, {
                  attribution: bY
                })
              }
              const QY = YY.entries[0],
                lY = qY.get(QY),
                HY = Math.max(lY.processingStart, QY.startTime),
                vY = Math.max(QY.startTime + QY.duration, HY),
                VY = Math.min(lY.processingEnd, vY),
                yY = lY.entries.sort(((YY, QY) => YY.processingStart - QY.processingStart)),
                pY = ZY(QY.startTime, VY),
                fY = bY.p.get(QY.interactionId),
                CY = {
                  interactionTarget: BY.get(fY),
                  interactionType: QY.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: QY.startTime,
                  nextPaintTime: vY,
                  processedEventEntries: yY,
                  longAnimationFrameEntries: pY,
                  inputDelay: HY - QY.startTime,
                  processingDuration: VY - HY,
                  presentationDelay: vY - VY,
                  loadState: Eb(QY.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (YY => {
                const QY = YY.interactionTime,
                  bY = YY.nextPaintTime;
                if (!YY.longAnimationFrameEntries?.length || !QY || !bY) return;
                const lY = YY.inputDelay,
                  HY = YY.processingDuration;
                let vY, qY, BY = 0,
                  VY = 0,
                  yY = 0,
                  pY = 0;
                for (const CY of YY.longAnimationFrameEntries) {
                  VY = VY + CY.startTime + CY.duration - CY.styleAndLayoutStart;
                  for (const YY of CY.scripts) {
                    const bY = YY.startTime + YY.duration;
                    if (bY < QY) continue;
                    const yY = bY - Math.max(QY, YY.startTime),
                      ZY = YY.duration ? yY / YY.duration * YY.forcedStyleAndLayoutDuration : 0;
                    BY += yY - ZY, VY += ZY, yY > pY && (qY = YY.startTime < QY + lY ? "input-delay" : YY.startTime >= QY + lY + HY ? "presentation-delay" : "processing-duration", vY = YY, pY = yY)
                  }
                }
                const ZY = YY.longAnimationFrameEntries.at(-1),
                  fY = ZY ? ZY.startTime + ZY.duration : 0;
                fY >= QY + lY + HY && (yY = bY - fY), vY && qY && (YY.longestScript = {
                  entry: vY,
                  subpart: qY,
                  intersectingDuration: pY
                }), YY.totalScriptDuration = BY, YY.totalStyleAndLayoutDuration = VY, YY.totalPaintDuration = yY, YY.totalUnattributedDuration = bY - QY - BY - VY - yY
              })(CY), Object.assign(YY, {
                attribution: CY
              })
            })(QY))
          }), QY)
      };
    class ml {
      m;
      u;
      l(YY) {
        this.m?.(YY)
      }
    }
    const Pl = [2500, 4e3];
    let rl = 50;
    const jl = [];
    ll(["resource"], (YY => {
      for (const QY of YY) jl.push(QY), jl.length > rl && jl.shift()
    }));
    const cl = [800, 1800],
      hl = YY => {
        document.prerendering ? Vl((() => hl(YY))) : "complete" !== document.readyState ? addEventListener("load", (() => hl(YY)), !0) : setTimeout(YY)
      },
      wl = "load_state",
      dl = "time_to_first_byte";
    var gl = class {
        constructor(YY, QY) {
          this.corePushMeasurement = YY, this.webVitalConfig = QY
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var YY;
          ! function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const bY = sb(QY = Object.assign({}, QY), Wb),
              lY = new WeakMap;
            bY.t = YY => {
                if (YY?.sources?.length) {
                  const bY = fl(YY.sources),
                    HY = bY?.node;
                  if (HY) {
                    const YY = QY.generateTarget?.(HY) ?? Nb(HY);
                    lY.set(bY, YY)
                  }
                }
              },
              function(YY) {
                let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const bY = Ql();
                pl(ql((() => {
                  let lY, HY = bl("CLS", 0);
                  const vY = sb(QY, Wb),
                    qY = (bY, qY, BY, VY, yY) => {
                      HY = bl("CLS", 0, bY, qY, BY, VY, yY), vY.o = 0, lY = Xb(YY, HY, Zl, QY.reportAllChanges)
                    },
                    BY = function() {
                      let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      vY.o > HY.value && (HY.value = vY.o, HY.entries = vY.i), lY(YY)
                    },
                    VY = YY => {
                      BY(!0), qY("soft-navigation", YY.navigationId, YY.interactionId, YY.name, YY.startTime)
                    },
                    yY = YY => {
                      for (const QY of YY) "soft-navigation" !== QY.entryType ? vY.l(QY) : VY(QY);
                      BY()
                    },
                    pY = ["layout-shift"];
                  Hl(QY) && pY.push("soft-navigation");
                  const ZY = ll(pY, yY);
                  ZY && (lY = Xb(YY, HY, Zl, QY.reportAllChanges), bY.onHidden((() => {
                    yY(ZY.takeRecords()), lY(!0)
                  })), ab((() => {
                    qY("back-forward-cache", HY.navigationId, HY.navigationInteractionId, HY.navigationURL, Mb()), Tb(lY)
                  })), setTimeout(lY))
                })))
              }((QY => {
                YY((YY => {
                  let QY = {};
                  if (YY.entries.length) {
                    const bY = YY.entries.reduce(((YY, QY) => YY.value > QY.value ? YY : QY));
                    if (bY?.sources?.length) {
                      const YY = fl(bY.sources);
                      YY && (QY = {
                        largestShiftTarget: lY.get(YY),
                        largestShiftTime: bY.startTime,
                        largestShiftValue: bY.value,
                        largestShiftSource: YY,
                        largestShiftEntry: bY,
                        loadState: Eb(bY.startTime)
                      })
                    }
                  }
                  return Object.assign(YY, {
                    attribution: QY
                  })
                })(QY))
              }), QY)
          }((YY => {
            const {
              loadState: QY,
              largestShiftValue: bY,
              largestShiftTime: lY,
              largestShiftTarget: HY
            } = YY.attribution, vY = this.buildInitialValues(YY);
            this.addIfPresent(vY, "largest_shift_value", bY), this.addIfPresent(vY, "largest_shift_time", lY);
            const qY = this.buildInitialContext(YY);
            this.addIfPresent(qY, wl, QY), this.addIfPresent(qY, "largest_shift_target", HY), this.pushMeasurement(vY, qY)
          }), {
            reportAllChanges: null === (YY = this.webVitalConfig) || void 0 === YY ? void 0 : YY.reportAllChanges
          })
        }
        measureFCP() {
          var YY;
          ! function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const bY = sb(QY = Object.assign({}, QY), Bl);
            Hl(QY) && (bY.u = new Map), pl((QY => {
              YY((YY => {
                let QY = {
                  timeToFirstByte: 0,
                  firstByteToFCP: YY.value,
                  loadState: Eb(Mb())
                };
                if ("soft-navigation" !== YY.navigationType) {
                  if (YY.entries.length) {
                    const bY = tb(),
                      lY = YY.entries.at(-1);
                    if (bY) {
                      const HY = bY.responseStart,
                        vY = bY.activationStart || 0,
                        qY = Math.max(0, HY - vY);
                      QY = {
                        timeToFirstByte: qY,
                        firstByteToFCP: YY.value - qY,
                        loadState: Eb(YY.entries[0].startTime),
                        navigationEntry: bY,
                        fcpEntry: lY
                      }
                    }
                  }
                } else {
                  const lY = bY.u?.get(YY.navigationId);
                  lY && (QY = {
                    timeToFirstByte: 0,
                    firstByteToFCP: YY.value,
                    loadState: "complete",
                    navigationEntry: lY
                  })
                }
                return Object.assign(YY, {
                  attribution: QY
                })
              })(QY))
            }), QY)
          }((YY => {
            const {
              firstByteToFCP: QY,
              timeToFirstByte: bY,
              loadState: lY
            } = YY.attribution, HY = this.buildInitialValues(YY);
            this.addIfPresent(HY, "first_byte_to_fcp", QY), this.addIfPresent(HY, dl, bY);
            const vY = this.buildInitialContext(YY);
            this.addIfPresent(vY, wl, lY), this.pushMeasurement(HY, vY)
          }), {
            reportAllChanges: null === (YY = this.webVitalConfig) || void 0 === YY ? void 0 : YY.reportAllChanges
          })
        }
        measureINP() {
          var YY;
          Ll((YY => {
            var QY;
            const {
              interactionTime: bY,
              presentationDelay: lY,
              inputDelay: HY,
              processingDuration: vY,
              nextPaintTime: qY,
              loadState: BY,
              interactionTarget: VY,
              interactionType: yY,
              totalScriptDuration: pY,
              totalStyleAndLayoutDuration: ZY,
              totalPaintDuration: fY,
              totalUnattributedDuration: CY,
              longestScript: oY
            } = YY.attribution, FY = this.buildInitialValues(YY);
            this.addIfPresent(FY, "interaction_time", bY), this.addIfPresent(FY, "presentation_delay", lY), this.addIfPresent(FY, "input_delay", HY), this.addIfPresent(FY, "processing_duration", vY), this.addIfPresent(FY, "next_paint_time", qY), this.addNumberIfDefined(FY, "total_script_duration", pY), this.addNumberIfDefined(FY, "total_style_and_layout_duration", ZY), this.addNumberIfDefined(FY, "total_paint_duration", fY), this.addNumberIfDefined(FY, "total_unattributed_duration", CY), this.addNumberIfDefined(FY, "longest_script_intersecting_duration", null === oY || void 0 === oY ? void 0 : oY.intersectingDuration);
            const xY = this.buildInitialContext(YY);
            this.addIfPresent(xY, wl, BY), this.addIfPresent(xY, "interaction_target", VY), this.addIfPresent(xY, "interaction_type", yY), this.addIfPresent(xY, "longest_script_subpart", null === oY || void 0 === oY ? void 0 : oY.subpart), this.addIfPresent(xY, "longest_script_invoker_type", null === oY || void 0 === oY ? void 0 : oY.entry.invokerType), (null === (QY = this.webVitalConfig) || void 0 === QY ? void 0 : QY.trackAttributionSources) && (this.addIfPresent(xY, "longest_script_invoker", null === oY || void 0 === oY ? void 0 : oY.entry.invoker), this.addIfPresent(xY, "longest_script_source_url", null === oY || void 0 === oY ? void 0 : oY.entry.sourceURL), this.addIfPresent(xY, "longest_script_source_function_name", null === oY || void 0 === oY ? void 0 : oY.entry.sourceFunctionName), this.addIfPresent(xY, "longest_script_source_char_position", void 0 !== (null === oY || void 0 === oY ? void 0 : oY.entry.sourceCharPosition) ? String(oY.entry.sourceCharPosition) : void 0)), this.pushMeasurement(FY, xY)
          }), {
            reportAllChanges: null === (YY = this.webVitalConfig) || void 0 === YY ? void 0 : YY.reportAllChanges
          })
        }
        measureLCP() {
          var YY;
          ! function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (QY = Object.assign({}, QY)).resourceBufferSize && (rl = QY.resourceBufferSize);
            const bY = sb(QY, ml),
              lY = new WeakMap;
            Hl(QY) && (bY.u = new Map), bY.m = YY => {
                const bY = YY.element;
                if (bY) {
                  const HY = QY.generateTarget?.(bY) ?? Nb(bY);
                  lY.set(YY, HY)
                } else YY.id && lY.set(YY, `#${YY.id}`)
              },
              function(YY) {
                let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  bY = !1;
                const lY = Hl(QY);
                Vl((() => {
                  let HY, vY = Ql(),
                    qY = bl("LCP");
                  const BY = sb(QY, ml),
                    VY = (lY, BY, VY, yY, pY) => {
                      qY = bl("LCP", -1, lY, BY, VY, yY, pY), HY = Xb(YY, qY, Pl, QY.reportAllChanges), bY = !1, "soft-navigation" === lY && (vY = Ql(!0))
                    },
                    yY = YY => {
                      BY.u && YY.navigationId && vl(BY.u, YY), bY || HY(!0), VY("soft-navigation", YY.navigationId, YY.interactionId, YY.name, YY.startTime);
                      const QY = YY.getLargestInteractionContentfulPaint?.();
                      QY && pY([QY])
                    },
                    pY = YY => {
                      QY.reportAllChanges || lY || (YY = YY.slice(-1));
                      for (const QY of YY) {
                        if (!QY) continue;
                        if ("soft-navigation" === QY.entryType) {
                          yY(QY);
                          continue
                        }
                        let YY = 0,
                          bY = [],
                          lY = QY.startTime;
                        if ("largest-contentful-paint" === QY.entryType) YY = Math.max(QY.startTime - Rb(), 0), BY.l(QY), bY = [QY];
                        else if ("interaction-contentful-paint" === QY.entryType) {
                          const HY = QY;
                          if (!qY.navigationId) continue;
                          if ("interactionId" in HY && HY.interactionId != qY.navigationInteractionId) continue;
                          lY = HY.largestContentfulPaint?.renderTime || 0, YY = Math.max(lY - QY.startTime, 0), HY.largestContentfulPaint && (BY.l(HY.largestContentfulPaint), bY = [HY.largestContentfulPaint])
                        }
                        lY < vY.firstHiddenTime && (qY.value = YY, qY.entries = bY, HY())
                      }
                    },
                    ZY = ["largest-contentful-paint"];
                  lY && ZY.push("interaction-contentful-paint", "soft-navigation");
                  const fY = ll(ZY, pY);
                  if (fY) {
                    HY = Xb(YY, qY, Pl, QY.reportAllChanges);
                    const vY = ["keydown", "click", "visibilitychange"],
                      BY = YY => {
                        if (YY.isTrusted && !bY) {
                          const YY = qY.id;
                          Gl((() => {
                            if (!bY) {
                              if (!lY) {
                                fY.disconnect();
                                for (const YY of vY) removeEventListener(YY, BY, {
                                  capture: !0
                                })
                              }
                              YY === qY.id && (bY = !0, HY(!0))
                            }
                          }))
                        }
                      };
                    for (const YY of vY) addEventListener(YY, BY, {
                      capture: !0
                    });
                    ab((lY => {
                      VY("back-forward-cache", qY.navigationId, qY.navigationInteractionId, qY.navigationURL, Mb()), HY = Xb(YY, qY, Pl, QY.reportAllChanges), Tb((() => {
                        qY.value = performance.now() - lY.timeStamp, bY = !0, HY(!0)
                      }))
                    }))
                  }
                }))
              }((QY => {
                YY((YY => {
                  let QY = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: YY.value
                  };
                  if (YY.entries.length) {
                    const HY = YY.entries.at(-1),
                      vY = YY => YY.name === HY.url && (YY.requestStart || YY.startTime) <= HY.startTime,
                      qY = HY.url && (jl.findLast(vY) || performance.getEntriesByType("resource").findLast(vY));
                    let BY;
                    QY.target = lY.get(HY), QY.lcpEntry = HY, HY.url && (QY.url = HY.url), qY && (QY.lcpResourceEntry = qY);
                    let VY = 0,
                      yY = 0;
                    if ("soft-navigation" !== YY.navigationType ? (BY = tb(), VY = BY?.activationStart ?? 0, yY = BY?.responseStart ?? 0) : (VY = YY.navigationStartTime || 0, BY = bY.u?.get(YY.navigationId)), BY) {
                      const bY = Math.max(0, yY - VY),
                        lY = Math.max(bY, qY ? (qY.requestStart || qY.startTime) - VY : 0),
                        HY = Math.min(YY.value, Math.max(lY, qY ? qY.responseEnd - VY : 0));
                      QY = {
                        ...QY,
                        timeToFirstByte: bY,
                        resourceLoadDelay: lY - bY,
                        resourceLoadDuration: HY - lY,
                        elementRenderDelay: YY.value - HY,
                        navigationEntry: BY
                      }
                    }
                  }
                  return Object.assign(YY, {
                    attribution: QY
                  })
                })(QY))
              }), QY)
          }((YY => {
            var QY;
            const {
              elementRenderDelay: bY,
              resourceLoadDelay: lY,
              resourceLoadDuration: HY,
              timeToFirstByte: vY,
              target: qY,
              url: BY,
              lcpResourceEntry: VY
            } = YY.attribution, yY = this.buildInitialValues(YY);
            this.addIfPresent(yY, "element_render_delay", bY), this.addIfPresent(yY, "resource_load_delay", lY), this.addIfPresent(yY, "resource_load_duration", HY), this.addIfPresent(yY, dl, vY);
            const pY = this.buildInitialContext(YY);
            this.addIfPresent(pY, "element", qY), (null === (QY = this.webVitalConfig) || void 0 === QY ? void 0 : QY.trackAttributionSources) && (this.addIfPresent(pY, "resource_url", BY), this.addIfPresent(pY, "resource_delivery_type", null === VY || void 0 === VY ? void 0 : VY.deliveryType), this.addIfPresent(pY, "resource_initiator_type", null === VY || void 0 === VY ? void 0 : VY.initiatorType)), this.pushMeasurement(yY, pY)
          }), {
            reportAllChanges: null === (YY = this.webVitalConfig) || void 0 === YY ? void 0 : YY.reportAllChanges
          })
        }
        measureTTFB() {
          var YY;
          ! function(YY) {
            ! function(YY) {
              let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const bY = Hl(QY);
              let lY = bl("TTFB"),
                HY = Xb(YY, lY, cl, QY.reportAllChanges);
              hl((() => {
                const vY = tb();
                if (vY) {
                  const qY = vY.responseStart;
                  lY.value = Math.max(qY - Rb(), 0), lY.entries = [vY], HY(!0), ab((() => {
                    lY = bl("TTFB", 0, "back-forward-cache", lY.navigationId, lY.navigationInteractionId, lY.navigationURL, Mb()), HY = Xb(YY, lY, cl, QY.reportAllChanges), HY(!0)
                  })), bY && ll(["soft-navigation"], (bY => {
                    bY.forEach((bY => {
                      bY.navigationId && (lY = bl("TTFB", 0, "soft-navigation", bY.navigationId, bY.interactionId, bY.name, bY.startTime), lY.entries = [bY], HY = Xb(YY, lY, cl, QY.reportAllChanges), HY(!0))
                    }))
                  }), QY)
                }
              }))
            }((QY => {
              YY((YY => {
                const QY = YY.entries[0];
                let bY = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: QY
                };
                if (YY.entries.length && QY instanceof PerformanceNavigationTiming) {
                  const lY = QY.activationStart || 0,
                    HY = Math.max((QY.workerStart || QY.fetchStart || 0) - lY, 0),
                    vY = Math.max(QY.domainLookupStart - lY, 0),
                    qY = Math.max(QY.connectStart - lY, 0),
                    BY = Math.max(QY.connectEnd - lY, 0);
                  bY = {
                    waitingDuration: HY,
                    cacheDuration: vY - HY,
                    dnsDuration: qY - vY,
                    connectionDuration: BY - qY,
                    requestDuration: YY.value - BY,
                    navigationEntry: QY
                  }
                }
                return Object.assign(YY, {
                  attribution: bY
                })
              })(QY))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((YY => {
            const {
              dnsDuration: QY,
              connectionDuration: bY,
              requestDuration: lY,
              waitingDuration: HY,
              cacheDuration: vY
            } = YY.attribution, qY = this.buildInitialValues(YY);
            this.addIfPresent(qY, "dns_duration", QY), this.addIfPresent(qY, "connection_duration", bY), this.addIfPresent(qY, "request_duration", lY), this.addIfPresent(qY, "waiting_duration", HY), this.addIfPresent(qY, "cache_duration", vY);
            const BY = this.buildInitialContext(YY);
            this.pushMeasurement(qY, BY)
          }), {
            reportAllChanges: null === (YY = this.webVitalConfig) || void 0 === YY ? void 0 : YY.reportAllChanges
          })
        }
        buildInitialValues(YY) {
          return {
            [YY.name.toLowerCase()]: YY.value,
            delta: YY.delta
          }
        }
        buildInitialContext(YY) {
          var QY;
          const bY = null !== (QY = YQ("com.grafana.faro.lastNavigationId", SY)) && void 0 !== QY ? QY : ub;
          return {
            id: YY.id,
            rating: YY.rating,
            navigation_type: YY.navigationType,
            navigation_entry_id: bY
          }
        }
        pushMeasurement(YY, QY) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: YY
          }, {
            context: QY
          })
        }
        addIfPresent(YY, QY, bY) {
          bY && (YY[QY] = bY)
        }
        addNumberIfDefined(YY, QY, bY) {
          void 0 !== bY && (YY[QY] = bY)
        }
      },
      zl = class extends Qb {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = bb
        }
        initialize() {
          this.logDebug("Initializing"), new gl(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const il = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function ul() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const QY of YY)
        if ("traceparent" === QY.name) {
          if (!il.test(QY.description)) continue;
          const [, YY, bY] = QY.description.split("-");
          if (null != YY && null != bY) return {
            traceId: YY,
            spanId: bY
          };
          break
        }
    }

    function Ol(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: bY,
        monoNow: lY
      } = QY;
      return Math.min(bY, bY - (lY - YY))
    }

    function Wl(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [bY, lY] of Object.entries(QY)) {
        const QY = YY[bY];
        return null != QY && (wY(lY) ? lY.includes(QY) : QY === lY)
      }
      return !0
    }

    function tl(YY) {
      const {
        connectEnd: QY,
        connectStart: bY,
        decodedBodySize: lY,
        domainLookupEnd: HY,
        domainLookupStart: vY,
        duration: qY,
        encodedBodySize: BY,
        fetchStart: VY,
        initiatorType: yY,
        name: pY,
        nextHopProtocol: ZY,
        redirectEnd: fY,
        redirectStart: CY,
        renderBlockingStatus: oY,
        requestStart: FY,
        responseEnd: xY,
        responseStart: KY,
        responseStatus: eY,
        secureConnectionStart: DY,
        transferSize: GY,
        workerStart: AY
      } = YY;
      return {
        name: pY,
        httpHost: Ul(pY),
        duration: Nl(qY),
        tcpHandshakeTime: Nl(QY - bY),
        dnsLookupTime: Nl(HY - vY),
        tlsNegotiationTime: Nl(QY - DY),
        responseStatus: Nl(eY),
        redirectTime: Nl(fY - CY),
        requestTime: Nl(KY - FY),
        responseTime: Nl(xY - KY),
        fetchTime: Nl(xY - VY),
        serviceWorkerTime: Nl(AY > 0 ? VY - AY : 0),
        decodedBodySize: Nl(lY),
        encodedBodySize: Nl(BY),
        cacheHitStatus: function() {
          let YY = "fullLoad";
          0 === GY ? lY > 0 && (YY = "cache") : null != eY ? 304 === eY && (YY = "conditionalFetch") : BY > 0 && GY < BY && (YY = "conditionalFetch");
          return YY
        }(),
        renderBlockingStatus: Nl(oY),
        protocol: ZY,
        initiatorType: yY,
        visibilityState: document.visibilityState,
        ttfb: Nl(KY - FY),
        transferSize: Nl(GY)
      }
    }

    function El(YY) {
      const {
        activationStart: QY,
        domComplete: bY,
        domContentLoadedEventEnd: lY,
        domContentLoadedEventStart: HY,
        domInteractive: vY,
        fetchStart: qY,
        loadEventEnd: BY,
        loadEventStart: VY,
        responseStart: yY,
        type: pY
      } = YY, ZY = function() {
        var YY;
        return null != (null === (YY = performance.timing) || void 0 === YY ? void 0 : YY.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return pQ(pQ({}, tl(YY)), {}, {
        pageLoadTime: Nl(bY - qY),
        documentParsingTime: Nl(ZY ? vY - ZY : null),
        domProcessingTime: Nl(bY - vY),
        domContentLoadHandlerTime: Nl(lY - HY),
        onLoadTime: Nl(BY - VY),
        ttfb: Nl(Math.max(yY - (null !== QY && void 0 !== QY ? QY : 0), 0)),
        type: pY
      })
    }

    function Ul(YY) {
      try {
        return new URL(YY).host || ub
      } catch (QY) {
        return ub
      }
    }

    function Nl(YY) {
      return null == YY ? ub : "number" === typeof YY ? Math.round(YY > 0 ? YY : 0).toString() : YY.toString()
    }
    const Il = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function sl(YY, QY, bY, lY, HY, vY, qY) {
      try {
        var BY = YY[vY](qY),
          VY = BY.value
      } catch (YY) {
        return void bY(YY)
      }
      BY.done ? QY(VY) : Promise.resolve(VY).then(lY, HY)
    }

    function nl(YY) {
      return function() {
        var QY = this,
          bY = arguments;
        return new Promise((function(lY, HY) {
          var vY = YY.apply(QY, bY);

          function qY(YY) {
            sl(vY, lY, HY, qY, BY, "next", YY)
          }

          function BY(YY) {
            sl(vY, lY, HY, qY, BY, "throw", YY)
          }
          qY(void 0)
        }))
      }
    }
    const Ml = new eb;
    var al = class extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = bb
      }
      initialize() {
        var YY = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let QY = !1;
        const bY = () => {
          ! function(YY) {
            if ("complete" === document.readyState) YY();
            else {
              const QY = () => {
                "complete" === document.readyState && (YY(), document.removeEventListener("readystatechange", QY))
              };
              document.addEventListener("readystatechange", QY)
            }
          }(nl((function*() {
            if (QY) return;
            const bY = YY.api.pushEvent,
              {
                faroNavigationId: lY
              } = yield function(YY) {
                let QY;
                const bY = new Promise((YY => {
                  QY = YY
                }));
                return new PerformanceObserver((bY => {
                  var lY;
                  const [HY] = bY.getEntries();
                  if (null == HY || TY(HY.name)) return;
                  const vY = HY.toJSON();
                  let qY = ul(null === vY || void 0 === vY ? void 0 : vY.serverTiming);
                  const BY = null !== (lY = YQ("com.grafana.faro.lastNavigationId", SY)) && void 0 !== lY ? lY : ub,
                    VY = pQ(pQ({}, El(vY)), {}, {
                      faroNavigationId: KQ(),
                      faroPreviousNavigationId: BY
                    });
                  QQ("com.grafana.faro.lastNavigationId", VY.faroNavigationId, SY), YY("faro.performance.navigation", VY, void 0, {
                    spanContext: qY,
                    timestampOverwriteMs: Ol(vY.startTime)
                  }), QY(VY)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), bY
              }(bY);
            QY || null == lY || function(YY, QY, bY, lY) {
              const HY = lY.trackResources;
              new PerformanceObserver((lY => {
                const vY = lY.getEntries(),
                  qY = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const BY of vY) {
                  if (TY(BY.name)) continue;
                  null === bY || void 0 === bY || bY.notify({
                    type: "resource"
                  });
                  const lY = BY.toJSON();
                  let vY = ul(null === lY || void 0 === lY ? void 0 : lY.serverTiming);
                  (null == HY && Wl(lY, Il) || HY) && QY("faro.performance.resource", pQ(pQ({}, tl(lY)), {}, {
                    faroNavigationId: YY,
                    faroResourceId: KQ()
                  }), void 0, {
                    spanContext: vY,
                    timestampOverwriteMs: Ol(lY.startTime, qY)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(lY, bY, Ml, YY.config)
          })))
        };
        this.cancelInitialization = () => {
          QY = !0, document.removeEventListener("prerenderingchange", bY)
        }, document.prerendering ? document.addEventListener("prerenderingchange", bY, {
          once: !0
        }) : bY()
      }
      destroy() {
        var YY;
        null === (YY = this.cancelInitialization) || void 0 === YY || YY.call(this), this.cancelInitialization = void 0
      }
    };
    const Xl = "data-faro-user-action-name",
      Tl = Xl.replace(/-name$/, "-timeout"),
      Rl = 1e3;

    function Sl(YY) {
      return `data-${(YY.startsWith("data-")?YY.slice(5):YY).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Jl(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sQ;
      if (void 0 === YY) return QY;
      let lY = NaN;
      try {
        lY = "string" === typeof YY && "" === YY.trim() ? NaN : Number(YY)
      } catch (HY) {}
      return !Number.isFinite(lY) || lY <= 0 ? (bY(`initialActivityTimeout must be a finite number greater than zero; using ${QY} ms`), QY) : lY > 1e3 ? (bY(`initialActivityTimeout cannot exceed ${Rl} ms; clamping to the maximum`), Rl) : lY
    }

    function kl(YY, QY, bY) {
      return void 0 !== YY && window.clearTimeout(YY), window.setTimeout((() => {
        QY()
      }), bY)
    }

    function YH(YY) {
      return YY.type === Kb
    }
    let QH, bH;

    function lH() {
      return QH || (QH = new eb), bH || (bH = new MutationObserver(((YY, QY) => {
        QH.notify({
          type: "dom-mutation"
        })
      })), bH.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), QH
    }
    const HH = "fetch",
      vH = "xhr";
    let qH, BH, VH, yH, pH = !1;

    function ZH() {
      if (qH) return qH;

      function YY(YY) {
        qH.notify({
          type: xb,
          request: YY
        })
      }

      function QY(YY) {
        qH.notify({
          type: Kb,
          request: YY
        })
      }
      return qH = new eb, pH || (! function(YY) {
        let {
          onRequestEnd: QY,
          onRequestStart: bY
        } = YY;
        VH || (VH = window.fetch);
        window.fetch = function() {
          var YY, lY;
          const HY = null !== (YY = RY(arguments[0])) && void 0 !== YY ? YY : "",
            vY = TY(HY),
            qY = (null !== (lY = arguments[1]) && void 0 !== lY ? lY : {}).method,
            BY = KQ();
          return vY || bY({
            url: HY,
            method: qY,
            requestId: BY,
            apiType: HH
          }), VH.apply(this, arguments).then((YY => (vY || QY({
            url: HY,
            method: qY,
            requestId: BY,
            apiType: HH
          }), YY))).catch((YY => {
            throw vY || QY({
              url: HY,
              method: qY,
              requestId: BY,
              apiType: HH
            }), YY
          }))
        }
      }({
        onRequestStart: YY,
        onRequestEnd: QY
      }), function(YY) {
        let {
          onRequestStart: QY,
          onRequestEnd: bY
        } = YY;
        BH || (BH = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const YY = arguments[1],
            lY = TY(YY),
            HY = arguments[0],
            vY = KQ();
          this.addEventListener("loadstart", (function() {
            lY || QY({
              url: YY,
              method: HY,
              requestId: vY,
              apiType: vH
            })
          })), this.addEventListener("load", (function() {
            lY || bY({
              url: YY,
              method: HY,
              requestId: vY,
              apiType: vH
            })
          })), this.addEventListener("error", (function() {
            lY || bY({
              url: YY,
              method: HY,
              requestId: vY,
              apiType: vH
            })
          })), this.addEventListener("abort", (function() {
            lY || bY({
              url: YY,
              method: HY,
              requestId: vY,
              apiType: vH
            })
          })), BH.apply(this, arguments)
        }
      }({
        onRequestStart: YY,
        onRequestEnd: QY
      }), pH = !0), qH
    }
    let fH, CH = !1;
    let oH = function(YY) {
      return YY[YY.Started = 0] = "Started", YY[YY.Halted = 1] = "Halted", YY[YY.Cancelled = 2] = "Cancelled", YY[YY.Ended = 3] = "Ended", YY
    }({});
    var FH = class {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = YY, this.logDebug = QY, this.initialActivityTimeout = bY, this.http = ZH(), this.dom = lH(), this.perf = (yH || (yH = new eb), CH || (fH = Ml.subscribe((YY => {
          "resource" === YY.type && yH.notify({
            type: "resource-entry"
          })
        })), CH = !0), yH), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new eb).merge(this.http, this.dom, this.perf).takeWhile((() => [oH.Started, oH.Halted].includes(this.userAction.getState()))).filter((YY => !!(this.userAction.getState() !== oH.Halted || YH(YY) && this.runningRequests.has(YY.request.requestId)))).subscribe((YY => {
          (function(YY) {
            return YY.type === xb
          })(YY) && this.runningRequests.set(YY.request.requestId, YY.request), YH(YY) && this.runningRequests.delete(YY.request.requestId), YH(YY) ? this.userAction.getState() === oH.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((YY => [oH.Ended, oH.Cancelled].includes(YY))).first().subscribe((() => this.cleanup())), this.startupTid = kl(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === oH.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === oH.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = kl(this.haltTid, (() => {
          this.userAction.getState() === oH.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var YY, QY;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (YY = this.allMonitorsSub) || void 0 === YY || YY.unsubscribe(), null === (QY = this.stateSub) || void 0 === QY || QY.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(YY) {
        void 0 !== YY && window.clearTimeout(YY)
      }
    };

    function xH(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sQ;
      var bY;
      const {
        api: lY,
        config: HY,
        internalLogger: vY
      } = YY, qY = Jl(null === (bY = HY.userActionsInstrumentation) || void 0 === bY ? void 0 : bY.initialActivityTimeout, 100, QY);
      return {
        processUserEvent: function(YY) {
          var QY, bY;
          const vY = null !== (QY = null === (bY = HY.userActionsInstrumentation) || void 0 === bY ? void 0 : bY.dataAttributeName) && void 0 !== QY ? QY : Xl,
            qY = YY.target;
          if (!(qY instanceof Element)) return;
          const BY = function(YY, QY) {
              let bY = YY;
              for (; bY;) {
                if (bY.hasAttribute(QY)) return bY;
                bY = bY.parentElement
              }
              return null
            }(qY, Sl(vY)),
            VY = function(YY, QY) {
              if (!YY) return;
              const bY = function(YY) {
                  return Sl(YY).slice(5).replace(/-(.)/g, ((YY, QY) => QY.toUpperCase()))
                }(QY),
                lY = YY.dataset;
              for (const HY in lY)
                if (HY === bY) return lY[HY]
            }(BY, vY);
          if (!BY || !VY) return;
          const yY = function(YY, QY) {
            const bY = YY.getAttribute(function(YY) {
              const QY = Sl(YY);
              return QY.endsWith("-name") ? `${QY.slice(0,-5)}-timeout` : `${QY}-timeout`
            }(QY));
            return null === bY ? void 0 : Number(bY)
          }(BY, vY);
          lY.startUserAction(VY, {}, {
            triggerName: YY.type,
            initialActivityTimeout: yY
          })
        },
        processUserActionStarted: function(YY, bY) {
          const lY = YY,
            HY = Jl(bY, qY, QY);
          new FH(lY, vY.debug, HY).attach()
        }
      }
    }
    const KH = "user_action_start",
      eH = {
        Normal: "normal",
        Critical: "critical"
      };
    var DH = class {
        constructor() {
          this.buffer = []
        }
        addItem(YY) {
          this.buffer.push(YY)
        }
        flushBuffer(YY) {
          if (hY(YY))
            for (const QY of this.buffer) YY(QY);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      GH = class extends eb {
        constructor(YY) {
          let {
            name: QY,
            parentId: bY,
            trigger: lY,
            transports: HY,
            attributes: vY,
            trackUserActionsExcludeItem: qY,
            importance: BY = eH.Normal,
            pushEvent: VY
          } = YY;
          super(), this.name = QY, this.attributes = vY, this.id = KQ(), this.trigger = lY, this.parentId = null !== bY && void 0 !== bY ? bY : this.id, this.trackUserActionsExcludeItem = qY, this.importance = BY, this._pushEvent = VY, this._itemBuffer = new DH, this._transports = HY, this._state = 0, this._start()
        }
        addItem(YY) {
          return 0 === this._state && (this._itemBuffer.addItem(YY), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = fQ(), this._startTimeMono = CQ())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((YY => {
            this._transports.execute(YY)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const YY = fQ(),
            QY = CQ() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((YY => {
            if (function(YY, QY) {
                return (null === QY || void 0 === QY ? void 0 : QY(YY)) || "measurement" === YY.type && "web-vitals" === YY.payload.type
              }(YY, this.trackUserActionsExcludeItem)) return void this._transports.execute(YY);
            const QY = JQ(JQ({}, YY), {}, {
              payload: JQ(JQ({}, YY.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(QY)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", JQ({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: YY.toString(),
            userActionDuration: QY.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, OQ(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: YY => (YY.action = {
              id: this.id,
              name: this.name
            }, YY)
          })
        }
        getState() {
          return this._state
        }
      };
    const AH = new eb;

    function LH(YY, QY) {
      return !!YY && (0 === (null === YY || void 0 === YY ? void 0 : YY.getState()) && (YY.addItem(QY), !0))
    }
    var mH = class extends Qb {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = bb
        }
        initialize() {
          const {
            processUserEvent: YY,
            processUserActionStarted: QY
          } = xH(FY, (YY => this.logWarn(YY)));
          this._processUserEvent = YY, this._processKeydown = QY => {
            [" ", "Enter"].includes(QY.key) && YY(QY)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = AH.subscribe((YY => {
            let {
              type: bY,
              userAction: lY,
              initialActivityTimeout: HY
            } = YY;
            "user_action_start" === bY && QY(lY, HY)
          }))
        }
        destroy() {
          var YY;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (YY = this._userActionSub) || void 0 === YY || YY.unsubscribe()
        }
      },
      PH = class extends Qb {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = bb, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(YY) {
          const QY = {
            blockedURI: YY.blockedURI,
            columnNumber: YY.columnNumber,
            disposition: YY.disposition,
            documentURI: YY.documentURI,
            effectiveDirective: YY.effectiveDirective,
            lineNumber: YY.lineNumber,
            originalPolicy: YY.originalPolicy,
            referrer: YY.referrer,
            sample: YY.sample,
            sourceFile: YY.sourceFile,
            statusCode: YY.statusCode,
            violatedDirective: YY.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", OQ(QY))
        }
      };
    var rH = class extends eb {
      constructor(YY, QY) {
        var bY, lY, HY, vY;
        super(), this._tracking = !1, this.eventsObservable = YY, this._options = {
          inactivityMs: null !== (bY = null === QY || void 0 === QY ? void 0 : QY.inactivityMs) && void 0 !== bY ? bY : 100,
          drainTimeoutMs: null !== (lY = null === QY || void 0 === QY ? void 0 : QY.drainTimeoutMs) && void 0 !== lY ? lY : 1e4,
          isOperationStart: null !== (HY = null === QY || void 0 === QY ? void 0 : QY.isOperationStart) && void 0 !== HY ? HY : () => {},
          isOperationEnd: null !== (vY = null === QY || void 0 === QY ? void 0 : QY.isOperationEnd) && void 0 !== vY ? vY : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((YY => {
          var QY;
          this._lastEventTime = CQ(), null === (QY = this._currentEvents) || void 0 === QY || QY.push(YY);
          const bY = this._options.isOperationStart(YY);
          var lY;
          bY && (null === (lY = this._activeOperations) || void 0 === lY || lY.set(bY, !0));
          const HY = this._options.isOperationEnd(YY);
          var vY;
          HY && (null === (vY = this._activeOperations) || void 0 === vY || vY.delete(HY));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = CQ(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let YY;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), YY = this.hasActiveOperations() ? CQ() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: YY
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = jH(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = jH(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(YY) {
        YY && clearTimeout(YY)
      }
    };

    function jH(YY, QY, bY) {
      return YY && clearTimeout(YY), YY = setTimeout((() => {
        QY()
      }), bY)
    }
    let cH;
    const hH = new Set,
      wH = new Map;
    let dH, gH, zH, iH, uH, OH, WH, tH, EH = !1;
    var UH = class extends Qb {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = bb
      }
      initialize() {
        const YY = ZH(),
          QY = lH(),
          bY = function() {
            function YY(YY, QY) {
              const bY = null !== QY && void 0 !== QY ? QY : location.href;
              bY !== gH && (dH.notify({
                type: "url-change",
                from: gH,
                to: bY,
                trigger: YY
              }), gH = bY)
            }
            if (dH || (dH = new eb, gH = location.href), !EH)
              if ("navigation" in window && "NavigateEvent" in window) {
                WH = QY => {
                  try {
                    const bY = null === QY || void 0 === QY ? void 0 : QY.destination;
                    (null === bY || void 0 === bY ? void 0 : bY.sameDocument) && "string" === typeof bY.url && YY("navigate", bY.url)
                  } catch (bY) {}
                }, window.navigation.addEventListener("navigate", WH);
                const QY = window.NavigateEvent;
                QY && QY.prototype && "function" === typeof QY.prototype.intercept && (tH || (tH = QY.prototype.intercept), QY.prototype.intercept = function(QY) {
                  try {
                    const QY = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      bY = null === this || void 0 === this ? void 0 : this.destination;
                    QY && bY && !1 === bY.sameDocument && "string" === typeof bY.url && YY("navigate-intercept", bY.url)
                  } catch (bY) {}
                  return tH.call(this, QY)
                }), EH = !0
              } else zH || (zH = window.history.pushState), window.history.pushState = function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                const HY = zH.apply(window.history, bY);
                return YY("pushState"), HY
              }, iH || (iH = window.history.replaceState), window.history.replaceState = function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                const HY = iH.apply(window.history, bY);
                return YY("replaceState"), HY
              }, uH = () => YY("popstate"), OH = () => YY("hashchange"), window.addEventListener("popstate", uH), window.addEventListener("hashchange", OH), EH = !0;
            return dH
          }(),
          lY = (HY = ["pointerdown", "keydown"], cH || (cH = new eb), HY.forEach((YY => {
            if (!hH.has(YY)) {
              const QY = () => {
                cH.notify({
                  type: "interaction",
                  name: YY
                })
              };
              window.addEventListener(YY, QY), hH.add(YY), wH.set(YY, QY)
            }
          })), cH);
        var HY;
        const vY = new rH((new eb).merge(YY, QY, bY), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: YY => function(YY) {
            return YY.type === xb
          }(YY) ? YY.request.requestId : void 0,
          isOperationEnd: YY => function(YY) {
            return YY.type === Kb
          }(YY) ? YY.request.requestId : void 0
        });
        vY.filter((YY => "tracking-ended" === YY.message)).subscribe((YY => {
          var QY, bY;
          if ((null === (QY = YY.events) || void 0 === QY ? void 0 : QY.some((YY => "url-change" === YY.type))) && (null === (bY = YY.events) || void 0 === bY ? void 0 : bY.some((YY => "dom-mutation" === YY.type)))) {
            var lY;
            const QY = null === (lY = YY.events) || void 0 === lY ? void 0 : lY.find((YY => "url-change" === YY.type));
            FY.api.pushEvent("faro.navigation", {
              fromUrl: null === QY || void 0 === QY ? void 0 : QY.from,
              toUrl: null === QY || void 0 === QY ? void 0 : QY.to,
              sameDocument: String(!0),
              duration: YY.duration
            })
          }
        })), lY.subscribe((() => {
          vY.startTracking()
        }))
      }
    };

    function NH() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const QY = [new mH, new ib, new zl, new lb, new Ob, new UH];
      return !1 !== YY.enablePerformanceInstrumentation && QY.unshift(new al), !1 !== YY.enableContentSecurityPolicyInstrumentation && QY.push(new PH), !1 !== YY.captureConsole && QY.push(new gb), QY
    }
    var IH = bY(9535);
    let sH, nH;

    function MH() {
      const YY = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return sH === YY && nH || (nH = new IH.UAParser(YY).getResult(), sH = YY), nH
    }
    const aH = () => {
        const {
          browser: YY,
          os: QY,
          ua: bY
        } = MH(), {
          name: lY,
          version: HY
        } = YY, {
          name: vY,
          version: qY
        } = QY, BY = navigator.language, VY = bY.includes("Mobi"), yY = function() {
          if (!lY || !HY) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== lY && void 0 !== lY ? lY : ub,
            version: null !== HY && void 0 !== HY ? HY : ub,
            os: `${null!==vY&&void 0!==vY?vY:ub} ${null!==qY&&void 0!==qY?qY:ub}`,
            userAgent: null !== bY && void 0 !== bY ? bY : ub,
            language: null !== BY && void 0 !== BY ? BY : ub,
            mobile: VY,
            brands: null !== yY && void 0 !== yY ? yY : ub,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      XH = () => {
        const {
          name: YY,
          version: QY
        } = MH().os;
        if (!YY && !QY) return {};
        const bY = {};
        return YY && (bY.name = YY), QY && (bY.version = QY), {
          os: bY
        }
      };

    function TH(YY) {
      var QY, bY, lY;
      return {
        id: null !== (QY = null === (bY = FY.config) || void 0 === bY || null === (bY = bY.sessionTracking) || void 0 === bY || null === (lY = bY.generateSessionId) || void 0 === lY ? void 0 : lY.call(bY)) && void 0 !== QY ? QY : KQ(),
        attributes: YY
      }
    }
    const RH = () => ({
      sdk: {
        name: "faro-web",
        version: bb
      }
    });
    var SH = class extends Yb {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let JH = function(YY) {
      return YY.EXCEPTION = "exception", YY.LOG = "log", YY.MEASUREMENT = "measurement", YY.TRACE = "trace", YY.EVENT = "event", YY
    }({});
    const kH = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Yv(YY, QY) {
      var bY, lY;
      if (void 0 === QY) return YY;
      if (void 0 === YY) return {
        resourceSpans: QY
      };
      const HY = null === (bY = YY.resourceSpans) || void 0 === bY ? void 0 : bY[0];
      if (void 0 === HY) return YY;
      const vY = (null === HY || void 0 === HY ? void 0 : HY.scopeSpans) || [],
        qY = (null === QY || void 0 === QY || null === (lY = QY[0]) || void 0 === lY ? void 0 : lY.scopeSpans) || [];
      return JQ(JQ({}, YY), {}, {
        resourceSpans: [JQ(JQ({}, HY), {}, {
          scopeSpans: [...vY, ...qY]
        })]
      })
    }

    function Qv(YY) {
      let QY = {
        meta: {}
      };
      return void 0 !== YY[0] && (QY.meta = YY[0].meta), YY.forEach((YY => {
        switch (YY.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const bY = kH[YY.type],
              lY = QY[bY];
            QY = JQ(JQ({}, QY), {}, {
              [bY]: void 0 === lY ? [YY.payload] : [...lY, YY.payload]
            });
            break
          }
          case "trace":
            QY = JQ(JQ({}, QY), {}, {
              traces: Yv(QY.traces, YY.payload.resourceSpans)
            })
        }
      })), QY
    }
    var bv = class extends SH {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = YY, this.name = "@grafana/faro-web-sdk:transport-console", this.version = bb
      }
      send(YY) {
        var QY;
        return this.unpatchedConsole[null !== (QY = this.options.level) && void 0 !== QY ? QY : Db.DEBUG]("New event", Qv([YY]))
      }
    };
    const lv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Hv = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      vv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      qv = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Bv = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      Vv = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function yv(YY) {
      let {
        weekday: QY,
        day: bY,
        month: lY,
        year: HY,
        hour: vY,
        minute: qY,
        second: BY
      } = YY;
      if (HY < 1900 || bY < 1 || vY > 23 || qY > 59 || BY > 60) return;
      const VY = 60 === BY,
        yY = new Date(0);
      return yY.setUTCFullYear(HY, lY, bY), yY.setUTCHours(vY, qY, VY ? 59 : BY, 0), yY.getUTCDay() === QY && yY.getUTCDate() === bY && yY.getUTCMonth() === lY && yY.getUTCFullYear() === HY && yY.getUTCHours() === vY && yY.getUTCMinutes() === qY && yY.getUTCSeconds() === (VY ? 59 : BY) ? yY.getTime() + (VY ? 1e3 : 0) : void 0
    }
    var pv = class {
      constructor(YY) {
        this.options = YY, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var YY = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const QY = this.sequence++;
        let bY = !1;
        return {
          deliver: function() {
            var bY = nl((function*(bY) {
              const lY = YY.options.getNow();
              let HY, vY = 0;
              for (;;) {
                var qY, BY, VY;
                const yY = YY.options.retry.maxAttempts - vY,
                  pY = yield YY.runAttempt((() => bY(yY, YY.unloading)), vY > 0);
                if (vY += pY.attemptsMade, "success" === pY.kind) return {
                  kind: "success",
                  attempts: vY,
                  elapsedTimeMs: YY.options.getNow() - lY
                };
                if (HY = pY.failure, "terminal" === pY.kind || YY.unloading) return {
                  kind: "terminal",
                  attempts: vY,
                  elapsedTimeMs: YY.options.getNow() - lY,
                  failure: HY
                };
                if (vY >= YY.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: vY,
                  elapsedTimeMs: YY.options.getNow() - lY,
                  failure: HY,
                  reason: "retries-exhausted"
                };
                if (null != pY.retryAfterMs && pY.retryAfterMs > YY.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: vY,
                  elapsedTimeMs: YY.options.getNow() - lY,
                  failure: HY,
                  reason: "retry-after-too-long"
                };
                const ZY = Math.min(null !== (qY = pY.retryAfterMs) && void 0 !== qY ? qY : YY.options.retry.initialBackoffMs * Math.pow(YY.options.retry.backoffMultiplier, vY - 1), YY.options.retry.maxBackoffMs);
                if (null === (BY = (VY = YY.options).onRetry) || void 0 === BY || BY.call(VY, ZY, vY + 1), yield YY.waitForTurn(QY, ZY)) {
                  const QY = YY.options.retry.maxAttempts - vY,
                    HY = yield YY.runAttempt((() => bY(QY, !0)));
                  return vY += HY.attemptsMade, {
                    kind: "success" === HY.kind ? "success" : "terminal",
                    attempts: vY,
                    elapsedTimeMs: YY.options.getNow() - lY,
                    failure: "success" === HY.kind ? void 0 : HY.failure
                  }
                }
              }
            }));
            return function(YY) {
              return bY.apply(this, arguments)
            }
          }(),
          release: () => {
            bY || (bY = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const YY = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const QY of YY) QY.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((bY, lY) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const QY = () => {
                this.inProgress--, this.runNextAttempt()
              };
              YY().then((YY => {
                QY(), bY(YY)
              }), (YY => {
                QY(), lY(YY)
              }))
            },
            isRedelivery: QY
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const YY = this.options.getNow(),
            QY = this.attemptQueue.findIndex((QY => {
              let {
                isRedelivery: bY
              } = QY;
              return this.unloading || !bY || YY >= this.nextSendAt
            }));
          if (QY < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - YY)));
          const [bY] = this.attemptQueue.splice(QY, 1);
          bY.isRedelivery && !this.unloading && (this.nextSendAt = YY + 1), bY.run()
        }
      }
      waitForTurn(YY, QY) {
        const bY = Math.min(QY * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((QY => {
          this.waiting.push({
            sequence: YY,
            readyAt: this.options.getNow() + bY,
            resolve: QY
          }), this.waiting.sort(((YY, QY) => YY.readyAt === QY.readyAt ? YY.sequence - QY.sequence : YY.readyAt - QY.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const YY = this.waiting[0],
          QY = YY.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const QY = this.waiting.indexOf(YY);
          QY >= 0 && this.waiting.splice(QY, 1), YY.resolve(!1), this.scheduleNext()
        }), Math.max(0, QY - this.options.getNow()))
      }
    };

    function Zv(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if ({}.hasOwnProperty.call(YY, lY)) {
            if (QY.includes(lY)) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.includes(bY) || {}.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function fv(YY) {
      const {
        size: QY,
        concurrency: bY
      } = YY, lY = [];
      let HY = 0;
      const vY = () => {
        if (HY < bY && lY.length) {
          const {
            producer: YY,
            resolve: QY,
            reject: bY
          } = lY.shift();
          HY++, YY().then((YY => {
            HY--, vY(), QY(YY)
          }), (YY => {
            HY--, vY(), bY(YY)
          }))
        }
      };
      return {
        add: YY => {
          if (lY.length + HY >= QY) throw new Error("Task buffer full");
          return new Promise(((QY, bY) => {
            lY.push({
              producer: YY,
              resolve: QY,
              reject: bY
            }), vY()
          }))
        }
      }
    }
    const Cv = ["headers"],
      ov = ["keepalive", "signal"],
      Fv = new Set([408, 425, 429, 500, 502, 503, 504]),
      xv = new Set([429, 503]);
    let Kv = 0,
      ev = 0;
    var Dv = class extends Error {};
    var Gv = class extends SH {
      constructor(YY) {
        var QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY;
        super(), this.options = YY, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = bb, this.pendingCustomSends = 0, this.getNow = null !== (QY = YY.getNow) && void 0 !== QY ? QY : Date.now, this.requestTimeoutMs = null !== (bY = YY.requestTimeoutMs) && void 0 !== bY ? bY : 1e4, this.compressionEnabled = null !== (lY = YY.requestCompression) && void 0 !== lY && lY && "undefined" !== typeof CompressionStream, YY.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new pv({
          bufferSize: null !== (HY = YY.bufferSize) && void 0 !== HY ? HY : 30,
          concurrency: null !== (vY = YY.concurrency) && void 0 !== vY ? vY : 5,
          retry: {
            maxAttempts: null !== (qY = null === (BY = YY.retry) || void 0 === BY ? void 0 : BY.maxAttempts) && void 0 !== qY ? qY : 3,
            initialBackoffMs: null !== (VY = null !== (yY = null === (pY = YY.retry) || void 0 === pY ? void 0 : pY.initialBackoffMs) && void 0 !== yY ? yY : YY.defaultRateLimitBackoffMs) && void 0 !== VY ? VY : 1e3,
            maxBackoffMs: null !== (ZY = null === (fY = YY.retry) || void 0 === fY ? void 0 : fY.maxBackoffMs) && void 0 !== ZY ? ZY : 3e4,
            backoffMultiplier: null !== (CY = null === (oY = YY.retry) || void 0 === oY ? void 0 : oY.backoffMultiplier) && void 0 !== CY ? CY : 2
          },
          getNow: this.getNow,
          getRandom: null !== (FY = YY.getRandom) && void 0 !== FY ? FY : Math.random,
          onRetry: (YY, QY) => {
            this.logDebug(`Retrying failed request after ${YY}ms. Attempt ${QY}.`)
          }
        }), this.customPromiseBuffer = fv({
          size: null !== (xY = YY.bufferSize) && void 0 !== xY ? xY : 30,
          concurrency: null !== (KY = YY.concurrency) && void 0 !== KY ? KY : 5
        }), this.defaultPromiseBuffer = {
          add: YY => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(YY);
            const QY = this.deliveryQueue.reserve();
            if (!QY) throw new Error("Task buffer full");
            return this.runBufferedTask(QY, YY)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (YY => {
          YY.persisted && this.deliveryQueue.resume()
        })))
      }
      send(YY) {
        var QY = this;
        return nl((function*() {
          const bY = QY.promiseBuffer;
          if (bY !== QY.defaultPromiseBuffer || bY.add !== QY.defaultBufferAdd) {
            QY.pendingCustomSends++;
            try {
              yield bY.add((() => QY.deliver(YY)))
            } catch (lY) {
              QY.logError("Permanent delivery failure", {
                error: lY,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              QY.pendingCustomSends--
            }
          } else yield QY.deliver(YY)
        }))()
      }
      runBufferedTask(YY, QY) {
        return nl((function*() {
          let bY;
          try {
            return yield YY.deliver(nl((function*() {
              return bY = yield QY(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), bY
          } finally {
            YY.release()
          }
        }))()
      }
      deliver(YY) {
        var QY = this;
        return nl((function*() {
          const bY = QY.deliveryQueue.reserve();
          if (bY) try {
            const lY = yield QY.prepareRequest(YY), HY = yield bY.deliver(((YY, bY) => QY.performAttempt(lY, YY, bY)));
            "terminal" === HY.kind && QY.logError("retries-exhausted" === HY.reason ? "Delivery retries exhausted" : "Permanent delivery failure", pQ(pQ({}, HY.failure), {}, {
              reason: HY.reason,
              attempts: HY.attempts,
              elapsedTimeMs: HY.elapsedTimeMs
            }))
          } catch (lY) {
            QY.logError("Permanent delivery failure", {
              error: lY,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            bY.release()
          } else QY.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var YY;
        return [this.options.url].concat(null !== (YY = this.config.ignoreUrls) && void 0 !== YY ? YY : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(YY) {
        var QY = this;
        return nl((function*() {
          var bY, lY;
          const HY = Qv(YY),
            vY = null === (bY = HY.meta.session) || void 0 === bY ? void 0 : bY.id,
            qY = JSON.stringify(HY),
            BY = null !== (lY = QY.options.requestOptions) && void 0 !== lY ? lY : {},
            {
              headers: VY = {}
            } = BY,
            yY = Zv(BY, Cv),
            {
              keepalive: pY,
              signal: ZY
            } = yY,
            fY = Zv(yY, ov),
            CY = {};
          for (const [YY, QY] of Object.entries(VY)) CY[YY] = "function" === typeof QY ? yield QY(): QY;
          let oY = qY,
            FY = function(YY) {
              return "undefined" === typeof TextEncoder ? YY.length : (new TextEncoder).encode(YY).byteLength
            }(qY);
          const xY = {};
          return QY.compressionEnabled && (oY = yield QY.compress(qY), FY = oY.size, xY["Content-Encoding"] = "gzip"), {
            bodySize: FY,
            sessionId: vY,
            requestInit: pQ({
              method: "POST",
              headers: pQ(pQ(pQ(pQ(pQ({
                "Content-Type": "application/json"
              }, xY), CY), QY.options.apiKey ? {
                "x-api-key": QY.options.apiKey
              } : {}), vY ? {
                "x-faro-session-id": vY
              } : {}), {}, {
                "Idempotency-Key": KQ(20)
              }),
              body: oY
            }, fY)
          }
        }))()
      }
      performAttempt(YY, QY, bY) {
        var lY = this;
        return nl((function*() {
          var HY;
          const vY = null === (HY = lY.options.requestOptions) || void 0 === HY ? void 0 : HY.signal;
          if (null === vY || void 0 === vY ? void 0 : vY.aborted) return {
            kind: "terminal",
            failure: {
              error: vY.reason
            },
            attemptsMade: 0
          };
          let qY = 0;
          try {
            var BY;
            const HY = yield lY.fetchWithKeepaliveFallback(YY.requestInit, YY.bodySize, !!bY || (null === (BY = lY.options.requestOptions) || void 0 === BY ? void 0 : BY.keepalive), QY, (() => qY++));
            if (lY.handleResponse(HY, YY.sessionId), HY.status >= 200 && HY.status < 300) return {
              kind: "success",
              attemptsMade: qY
            };
            const vY = {
              status: HY.status
            };
            return !Fv.has(HY.status) || bY ? {
              kind: "terminal",
              failure: vY,
              attemptsMade: qY
            } : {
              kind: "retry",
              failure: vY,
              attemptsMade: qY,
              retryAfterMs: xv.has(HY.status) ? lY.getRetryAfterDelayMs(HY) : void 0
            }
          } catch (VY) {
            const YY = {
              error: VY
            };
            return (null === vY || void 0 === vY ? void 0 : vY.aborted) || !lY.isFetchNetworkError(VY) || bY ? {
              kind: "terminal",
              failure: YY,
              attemptsMade: qY
            } : {
              kind: "retry",
              failure: YY,
              attemptsMade: qY
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(YY, QY, bY, lY, HY) {
        var vY = this;
        return nl((function*() {
          const qY = vY.getNow(),
            BY = vY.reserveKeepalive(QY, bY);
          try {
            return yield vY.fetchWithTimeout(pQ(pQ({}, YY), {}, {
              keepalive: BY.keepalive
            }), vY.requestTimeoutMs, HY)
          } catch (yY) {
            var VY;
            if (BY.keepalive && lY > 1 && vY.isFetchNetworkError(yY) && !(yY instanceof Dv) && !(null === (VY = vY.options.requestOptions) || void 0 === VY || null === (VY = VY.signal) || void 0 === VY ? void 0 : VY.aborted)) {
              vY.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const QY = vY.requestTimeoutMs - (vY.getNow() - qY);
              return vY.fetchWithTimeout(pQ(pQ({}, YY), {}, {
                keepalive: !1
              }), QY, HY)
            }
            throw yY
          } finally {
            BY.release()
          }
        }))()
      }
      fetchWithTimeout(YY, QY, bY) {
        var lY = this;
        return nl((function*() {
          var HY;
          const vY = null === (HY = lY.options.requestOptions) || void 0 === HY ? void 0 : HY.signal;
          if (lY.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return bY(), fetch(lY.options.url, pQ(pQ({}, YY), {}, {
            signal: vY
          }));
          if (QY <= 0) throw new Dv("Request timed out");
          const qY = new AbortController,
            BY = () => qY.abort(null === vY || void 0 === vY ? void 0 : vY.reason);
          null === vY || void 0 === vY || vY.addEventListener("abort", BY, {
            once: !0
          });
          let VY = !1;
          const yY = setTimeout((() => {
            VY = !0, qY.abort()
          }), QY);
          try {
            return bY(), yield fetch(lY.options.url, pQ(pQ({}, YY), {}, {
              signal: qY.signal
            }))
          } catch (pY) {
            if (VY && !(null === vY || void 0 === vY ? void 0 : vY.aborted)) throw new Dv("Request timed out");
            throw pY
          } finally {
            clearTimeout(yY), null === vY || void 0 === vY || vY.removeEventListener("abort", BY)
          }
        }))()
      }
      getRetryAfterDelayMs(YY) {
        const QY = YY.headers.get("Retry-After");
        if (!QY) return;
        if (/^\d+$/.test(QY)) {
          const YY = 1e3 * Number(QY);
          return Number.isFinite(YY) ? YY : Number.POSITIVE_INFINITY
        }
        const bY = this.getNow(),
          lY = function(YY, QY) {
            const bY = lv.exec(YY);
            if (bY) {
              const [, YY, QY, lY, HY, vY, qY, BY] = bY;
              return yv({
                weekday: qv.indexOf(YY),
                day: Number(QY),
                month: Vv.indexOf(lY),
                year: Number(HY),
                hour: Number(vY),
                minute: Number(qY),
                second: Number(BY)
              })
            }
            const lY = Hv.exec(YY);
            if (lY) {
              const [, YY, bY, qY, BY, VY, yY, pY] = lY, ZY = new Date(QY);
              if (Number.isNaN(ZY.getTime())) return;
              const fY = ZY.getUTCFullYear();
              let CY = 100 * Math.floor(fY / 100) + Number(BY);
              CY < fY && (CY += 100);
              const oY = Vv.indexOf(qY),
                FY = {
                  month: oY,
                  day: Number(bY),
                  hour: Number(VY),
                  minute: Number(yY),
                  second: Number(pY),
                  millisecond: 0
                },
                xY = {
                  month: ZY.getUTCMonth(),
                  day: ZY.getUTCDate(),
                  hour: ZY.getUTCHours(),
                  minute: ZY.getUTCMinutes(),
                  second: ZY.getUTCSeconds(),
                  millisecond: ZY.getUTCMilliseconds()
                };
              return (CY > fY + 50 || CY === fY + 50 && (vY = xY, ((HY = FY).month - vY.month || HY.day - vY.day || HY.hour - vY.hour || HY.minute - vY.minute || HY.second - vY.second || HY.millisecond - vY.millisecond) > 0)) && (CY -= 100), yv({
                weekday: Bv.indexOf(YY),
                day: Number(bY),
                month: oY,
                year: CY,
                hour: Number(VY),
                minute: Number(yY),
                second: Number(pY)
              })
            }
            var HY, vY;
            const qY = vv.exec(YY);
            if (!qY) return;
            const [, BY, VY, yY, pY, ZY, fY, CY, oY] = qY;
            return yv({
              weekday: qv.indexOf(BY),
              day: Number(null !== yY && void 0 !== yY ? yY : pY),
              month: Vv.indexOf(VY),
              year: Number(oY),
              hour: Number(ZY),
              minute: Number(fY),
              second: Number(CY)
            })
          }(QY, bY);
        return null == lY ? void 0 : Math.max(0, lY - bY)
      }
      reserveKeepalive(YY, QY) {
        if (!1 === QY || YY > 6e4 || Kv + YY > 6e4 || ev >= 9) return {
          keepalive: !1,
          release: sQ
        };
        Kv += YY, ev++;
        let bY = !1;
        return {
          keepalive: !0,
          release: () => {
            bY || (bY = !0, Kv -= YY, ev--)
          }
        }
      }
      handleResponse(YY, QY) {
        202 === YY.status && "invalid" === YY.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), QY), YY.text().catch(sQ)
      }
      isFetchNetworkError(YY) {
        return YY instanceof TypeError || YY instanceof Dv || YY instanceof DOMException && "AbortError" === YY.name
      }
      compress(YY) {
        return nl((function*() {
          const QY = [],
            bY = new ReadableStream({
              start(QY) {
                QY.enqueue((new TextEncoder).encode(YY)), QY.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: YY,
              value: lY
            } = yield bY.read();
            if (YY) return new Blob(QY);
            QY.push(lY)
          }
        }))()
      }
      extendFaroSession(YY, QY, bY) {
        var lY, HY;
        const vY = YY.sessionTracking;
        if (!(null === vY || void 0 === vY ? void 0 : vY.enabled)) return void QY("Session expired.");
        const {
          fetchUserSession: qY,
          storeUserSession: BY
        } = IQ(vY), VY = null === (lY = this.metas.value.session) || void 0 === lY ? void 0 : lY.id, yY = null === (HY = qY()) || void 0 === HY ? void 0 : HY.sessionId;
        bY && bY === VY && bY === yY ? (wQ({
          fetchUserSession: qY,
          storeUserSession: BY
        })({
          forceSessionExtend: !0
        }), QY("Session expired; created new session.")) : QY("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Av = () => {
      const YY = window.k6;
      return {
        k6: pQ({
          isK6Browser: !0
        }, (null === YY || void 0 === YY ? void 0 : YY.testRunId) && {
          testRunId: null === YY || void 0 === YY ? void 0 : YY.testRunId
        })
      }
    };
    let Lv, mv;

    function Pv() {
      let {
        generatePageId: YY,
        initialPageMeta: QY
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const bY = location.href;
        return hY(YY) && Lv !== bY && (Lv = bY, mv = YY(location)), {
          page: pQ(pQ({
            url: bY
          }, mv ? {
            id: mv
          } : {}), QY)
        }
      }
    }

    function rv() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kQ,
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bY = MQ;
      return QY > 0 && (bY.error = QY >= 1 ? function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        YY.error(`${bY.prefix}\n`, ...lY)
      } : sQ, bY.warn = QY >= 2 ? function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        YY.warn(`${bY.prefix}\n`, ...lY)
      } : sQ, bY.info = QY >= 3 ? function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        YY.info(`${bY.prefix}\n`, ...lY)
      } : sQ, bY.debug = QY >= 4 ? function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        YY.debug(`${bY.prefix}\n`, ...lY)
      } : sQ), bY
    }
    const jv = "faro",
      cv = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      hv = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function wv(YY) {
      var QY, bY, HY, vY, qY, BY;
      const VY = [],
        pY = rv(YY.unpatchedConsole, YY.internalLoggerLevel);
      YY.transports ? ((YY.url || YY.apiKey) && pY.error('if "transports" is defined, "url" and "apiKey" should not be defined'), VY.push(...YY.transports)) : YY.url ? VY.push(new Gv({
        url: YY.url,
        apiKey: YY.apiKey,
        requestCompression: YY.requestCompression
      })) : pY.error('either "url" or "transports" must be defined');
      const {
        dedupe: ZY = !0,
        eventDomain: fY = lY,
        globalObjectKey: CY = jv,
        instrumentations: oY = NH(),
        internalLoggerLevel: FY = aQ,
        isolate: xY = !1,
        logArgsSerializer: KY = db,
        metas: eY = gv(YY),
        paused: DY = !1,
        preventGlobalExposure: GY = !1,
        unpatchedConsole: AY = kQ,
        url: LY,
        experimental: mY
      } = YY, PY = Zv(YY, hv), rY = null !== (QY = null === mY || void 0 === mY ? void 0 : mY.trackNavigation) && void 0 !== QY && QY, jY = {
        dataAttributeName: Sl(null !== (bY = null === (HY = YY.userActionsInstrumentation) || void 0 === HY ? void 0 : HY.dataAttributeName) && void 0 !== bY ? bY : Xl),
        excludeItem: null === (vY = YY.userActionsInstrumentation) || void 0 === vY ? void 0 : vY.excludeItem,
        initialActivityTimeout: Jl(null === (qY = YY.userActionsInstrumentation) || void 0 === qY ? void 0 : qY.initialActivityTimeout, 100, (YY => pY.warn(YY)))
      };
      return pQ(pQ({}, PY), {}, {
        batching: pQ(pQ({}, cv), YY.batching),
        dedupe: ZY,
        globalObjectKey: CY,
        instrumentations: dv(oY, YY),
        internalLoggerLevel: FY,
        isolate: xY,
        logArgsSerializer: KY,
        metas: eY,
        parseStacktrace: Fb,
        paused: DY,
        preventGlobalExposure: GY,
        transports: VY,
        unpatchedConsole: AY,
        eventDomain: fY,
        ignoreUrls: [...null !== (BY = YY.ignoreUrls) && void 0 !== BY ? BY : [], ...LY ? [LY] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: pQ(pQ(pQ({}, yY), YY.sessionTracking), zv({
          trackGeolocation: YY.trackGeolocation,
          sessionTracking: YY.sessionTracking
        })),
        userActionsInstrumentation: jY,
        experimental: {
          trackNavigation: rY
        }
      })
    }

    function dv(YY, QY) {
      let {
        experimental: bY
      } = QY;
      var lY;
      const HY = null !== (lY = null === bY || void 0 === bY ? void 0 : bY.trackNavigation) && void 0 !== lY && lY;
      return YY.filter((YY => !("@grafana/faro-web-sdk:instrumentation-navigation" === YY.name && !HY)))
    }

    function gv(YY) {
      var QY, bY, lY;
      const {
        page: HY,
        generatePageId: vY
      } = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.pageTracking) && void 0 !== QY ? QY : {}, qY = [aH, XH, Pv({
        generatePageId: vY,
        initialPageMeta: HY
      }), ...null !== (bY = YY.metas) && void 0 !== bY ? bY : [], RH];
      return cY(null === (lY = window) || void 0 === lY ? void 0 : lY.k6) ? [...qY, Av] : qY
    }

    function zv(YY) {
      let {
        trackGeolocation: QY,
        sessionTracking: bY
      } = YY;
      var lY;
      const HY = {};
      return rY(QY) && (HY.geoLocationTrackingEnabled = QY), aY(HY) ? {} : {
        session: pQ(pQ({}, null !== (lY = null === bY || void 0 === bY ? void 0 : bY.session) && void 0 !== lY ? lY : {}), {}, {
          overrides: HY
        })
      }
    }
    const iv = new WeakSet;

    function uv(YY) {
      return iv.add(YY), YY
    }

    function Ov(YY, QY) {
      if (YY.capture) return uv(YY.capture(QY));
      const bY = uv(YY.value);
      return null === QY || void 0 === QY || QY(), bY
    }

    function Wv(YY) {
      const QY = `__faroBundleId_${YY}`,
        bY = null === pY || void 0 === pY ? void 0 : pY[QY];
      if ("string" === typeof bY && "" !== bY) return bY;
      const lY = "undefined" !== typeof window ? window[QY] : void 0;
      return "string" === typeof lY && "" !== lY ? lY : void 0
    }

    function tv(YY) {
      var QY, bY;
      const lY = YY.config.app.name,
        HY = lY ? function(YY) {
          return null === pY || void 0 === pY ? void 0 : pY[`__faroGitHash_${YY}`]
        }(lY) : void 0,
        vY = {
          sdk: {
            version: bb,
            name: "faro"
          },
          app: JQ({
            bundleId: lY && Wv(lY)
          }, void 0 !== HY ? {
            gitHash: HY
          } : {})
        },
        qY = null === (QY = YY.config.sessionTracking) || void 0 === QY ? void 0 : QY.session;
      qY && YY.api.setSession(qY), YY.config.app && (vY.app = JQ(JQ({}, YY.config.app), vY.app)), YY.config.user && (vY.user = YY.config.user), YY.config.view && (vY.view = YY.config.view), YY.metas.add(vY, ...null !== (bY = YY.config.metas) && void 0 !== bY ? bY : [])
    }
    var Ev = class {
      constructor(YY, QY) {
        var bY, lY;
        this.signalBuffer = [], this.itemLimit = null !== (bY = null === QY || void 0 === QY ? void 0 : QY.itemLimit) && void 0 !== bY ? bY : 50, this.sendTimeout = null !== (lY = null === QY || void 0 === QY ? void 0 : QY.sendTimeout) && void 0 !== lY ? lY : 250, this.paused = (null === QY || void 0 === QY ? void 0 : QY.paused) || !1, this.sendFn = YY, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(YY) {
        this.paused || (this.signalBuffer.push(YY), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(YY) {
        const QY = new Map;
        return YY.forEach((YY => {
          const bY = JSON.stringify(YY.meta);
          let lY = QY.get(bY);
          lY = void 0 === lY ? [YY] : [...lY, YY], QY.set(bY, lY)
        })), Array.from(QY.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const YY = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(YY).forEach(this.sendFn)
        } catch (QY) {
          throw this.signalBuffer = [...YY, ...this.signalBuffer], this.trimBufferToLimit(), QY
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Uv(YY, QY, bY, lY) {
      var HY;
      QY.debug("Initializing transports");
      const vY = [];
      let qY = [];
      const BY = YY => {
        let QY = YY;
        for (const lY of qY) {
          const YY = QY.map(lY).filter(Boolean);
          if (0 === YY.length) return [];
          QY = Nv(YY, bY)
        }
        return QY
      };
      let VY;
      (null === (HY = bY.batching) || void 0 === HY ? void 0 : HY.enabled) && (VY = new Ev((YY => {
        const bY = BY(YY);
        if (0 !== bY.length)
          for (const lY of vY) QY.debug(`Transporting item using ${lY.name}\n`, bY), lY.isBatched() && lY.send(bY)
      }), {
        sendTimeout: bY.batching.sendTimeout,
        itemLimit: bY.batching.itemLimit,
        paused: bY.paused
      }));
      return {
        add: function() {
          QY.debug("Adding transports");
          for (var HY = arguments.length, qY = new Array(HY), BY = 0; BY < HY; BY++) qY[BY] = arguments[BY];
          qY.forEach((HY => {
            QY.debug(`Adding "${HY.name}" transport`), vY.some((YY => YY === HY)) ? QY.warn(`Transport ${HY.name} is already added`) : (HY.unpatchedConsole = YY, HY.internalLogger = QY, HY.config = bY, HY.metas = lY, vY.push(HY))
          }))
        },
        addBeforeSendHooks: function() {
          QY.debug("Adding beforeSendHooks\n", qY);
          for (var YY = arguments.length, bY = new Array(YY), lY = 0; lY < YY; lY++) bY[lY] = arguments[lY];
          bY.forEach((YY => {
            YY && qY.push(YY)
          }))
        },
        getBeforeSendHooks: () => [...qY],
        execute: YY => {
          var HY;
          if (!bY.paused && UQ(lY).shouldCapture()) {
            if (ZY = YY.meta, !iv.has(ZY)) {
              var qY, yY, pY;
              const QY = null === (qY = lY.value.session) || void 0 === qY ? void 0 : qY.id,
                HY = Ov(lY);
              if (bY.paused) return;
              const vY = JQ({}, YY.meta);
              (null === (yY = vY.session) || void 0 === yY ? void 0 : yY.id) === QY && (null === (pY = HY.session) || void 0 === pY ? void 0 : pY.id) !== QY && (void 0 === HY.session ? delete vY.session : vY.session = HY.session), YY = JQ(JQ({}, YY), {}, {
                meta: uv(vY)
              })
            }
            var ZY;
            (null === (HY = bY.batching) || void 0 === HY ? void 0 : HY.enabled) && (null === VY || void 0 === VY || VY.addItem(YY)), (YY => {
              var lY;
              if ((null === (lY = bY.batching) || void 0 === lY ? void 0 : lY.enabled) && vY.every((YY => YY.isBatched()))) return;
              const [HY] = BY([YY]);
              if (void 0 !== HY)
                for (const BY of vY) {
                  var qY;
                  QY.debug(`Transporting item using ${BY.name}\n`, HY), BY.isBatched() ? (null === (qY = bY.batching) || void 0 === qY ? void 0 : qY.enabled) || BY.send([HY]) : BY.send(HY)
                }
            })(YY)
          }
        },
        isPaused: () => bY.paused,
        pause: () => {
          QY.debug("Pausing transports"), null === VY || void 0 === VY || VY.pause(), bY.paused = !0
        },
        remove: function() {
          QY.debug("Removing transports");
          for (var YY = arguments.length, bY = new Array(YY), lY = 0; lY < YY; lY++) bY[lY] = arguments[lY];
          bY.forEach((YY => {
            QY.debug(`Removing "${YY.name}" transport`);
            const bY = vY.indexOf(YY); - 1 !== bY ? vY.splice(bY, 1) : QY.warn(`Transport "${YY.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var YY = arguments.length, bY = new Array(YY), lY = 0; lY < YY; lY++) bY[lY] = arguments[lY];
          QY.debug("Removing beforeSendHooks"), qY = qY.filter((YY => !bY.includes(YY)))
        },
        get transports() {
          return [...vY]
        },
        unpause: () => {
          QY.debug("Unpausing transports"), null === VY || void 0 === VY || VY.start(), bY.paused = !1
        }
      }
    }

    function Nv(YY, QY) {
      if (QY.preserveOriginalError)
        for (const bY of YY) "exception" === bY.type && delete bY.payload.originalError;
      return YY
    }
    let Iv = kQ;

    function sv(YY) {
      var QY;
      return Iv = null !== (QY = YY.unpatchedConsole) && void 0 !== QY ? QY : Iv, Iv
    }
    let nv, Mv = MQ;

    function av(YY, QY) {
      return Mv = rv(YY, QY.internalLoggerLevel), Mv
    }

    function Xv(YY) {
      let {
        internalLogger: QY,
        config: bY,
        metas: lY,
        transports: HY,
        tracesApi: vY,
        userActionsApi: qY
      } = YY;
      var BY;
      QY.debug("Initializing exceptions API");
      let VY = null;
      nv = null !== (BY = bY.parseStacktrace) && void 0 !== BY ? BY : nv;
      const yY = YY => {
          QY.debug("Changing stacktrace parser"), nv = null !== YY && void 0 !== YY ? YY : nv
        },
        {
          ignoreErrors: pY = [],
          preserveOriginalError: ZY
        } = bY;
      return yY(bY.parseStacktrace), {
        changeStacktraceParser: yY,
        getStacktraceParser: () => nv,
        pushError: function(YY) {
          let {
            skipDedupe: BY,
            stackFrames: yY,
            type: fY,
            context: CY,
            spanContext: oY,
            timestampOverwriteMs: FY,
            originalError: xY,
            fingerprint: KY,
            fatal: eY
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(YY, QY) {
              const {
                message: bY,
                name: lY,
                stack: HY
              } = QY;
              return vY = YY, qY = bY + " " + lY + " " + HY, vY.some((YY => LY(YY) ? qY.includes(YY) : !!qY.match(YY)));
              var vY, qY
            }(pY, null !== xY && void 0 !== xY ? xY : YY)) try {
            var DY, GY;
            if (!UQ(lY).shouldCapture()) return;
            const pY = OQ(JQ(JQ({}, function(YY) {
                let QY = YY.cause;
                WY(QY) ? QY = YY.cause.toString() : null !== QY && (cY(YY.cause) || wY(YY.cause)) ? QY = uQ(YY.cause) : null != QY && (QY = YY.cause.toString());
                return null == QY ? {} : {
                  cause: QY
                }
              }(null !== xY && void 0 !== xY ? xY : YY)), null !== CY && void 0 !== CY ? CY : {})),
              LY = JQ(JQ(JQ(JQ({
                type: fY || YY.name || "Error",
                value: YY.message,
                timestamp: FY ? FQ(FY) : oQ(),
                trace: oY ? {
                  trace_id: oY.traceId,
                  span_id: oY.spanId
                } : vY.getTraceContext()
              }, aY(pY) ? {} : {
                context: pY
              }), ZY ? {
                originalError: xY
              } : {}), KY ? {
                fingerprint: KY
              } : {}), void 0 !== eY ? {
                fatal: eY
              } : {});
            yY = null !== (DY = yY) && void 0 !== DY ? DY : YY.stack ? null === nv || void 0 === nv ? void 0 : nv(YY).frames : void 0, (null === yY || void 0 === yY ? void 0 : yY.length) && (LY.stacktrace = {
              frames: yY
            });
            const mY = {
              type: LY.type,
              value: LY.value,
              stacktrace: LY.stacktrace,
              context: LY.context,
              fingerprint: LY.fingerprint,
              fatal: null !== (GY = LY.fatal) && void 0 !== GY && GY
            };
            if (!BY && bY.dedupe && !AY(VY) && eQ(mY, VY)) return void QY.debug("Skipping error push because it is the same as the last one\n", LY);
            const PY = VY,
              rY = Ov(lY);
            if (VY !== PY && !BY && bY.dedupe && eQ(mY, VY)) return;
            VY = mY;
            const jY = {
              meta: rY,
              payload: LY,
              type: "exception"
            };
            QY.debug("Pushing exception\n", jY), LH(qY.getActiveUserAction(), jY) || HY.execute(jY)
          } catch (mY) {
            QY.error("Error pushing event", mY)
          }
        }
      }
    }

    function Tv(YY, QY, bY, lY, HY) {
      QY.debug("Initializing API");
      let vY = null;
      const qY = function(YY) {
          let {
            transports: QY,
            internalLogger: bY,
            config: lY,
            pushEvent: HY
          } = YY;
          var vY;
          const qY = null === (vY = lY.userActionsInstrumentation) || void 0 === vY ? void 0 : vY.excludeItem;
          let BY;
          const VY = () => BY;
          return {
            startUserAction: (YY, lY, vY) => {
              if (void 0 === VY()) {
                const bY = new GH({
                  name: YY,
                  transports: QY,
                  attributes: lY,
                  trigger: (null === vY || void 0 === vY ? void 0 : vY.triggerName) || "faroApiCall",
                  importance: (null === vY || void 0 === vY ? void 0 : vY.importance) || eH.Normal,
                  trackUserActionsExcludeItem: qY,
                  pushEvent: HY
                });
                return bY.filter((YY => [3, 2].includes(YY))).first().subscribe((() => {
                  BY = void 0
                })), AH.notify({
                  type: KH,
                  userAction: bY,
                  initialActivityTimeout: null === vY || void 0 === vY ? void 0 : vY.initialActivityTimeout
                }), BY = bY, BY
              }
              bY.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: VY
          }
        }({
          transports: HY,
          config: bY,
          internalLogger: QY,
          pushEvent: (YY, bY, lY, HY) => {
            vY ? vY(YY, bY, lY, HY) : QY.warn("pushEventImpl is not initialized. Event dropped:", {
              name: YY,
              attributes: bY,
              domain: lY,
              options: HY
            })
          }
        }),
        BY = function(YY, QY, bY, lY, HY) {
          let vY;
          return QY.debug("Initializing traces API"), {
            getOTEL: () => vY,
            getTraceContext: () => {
              const YY = null === vY || void 0 === vY ? void 0 : vY.trace.getSpanContext(vY.context.active());
              return YY ? {
                trace_id: YY.traceId,
                span_id: YY.spanId
              } : void 0
            },
            initOTEL: (YY, bY) => {
              QY.debug("Initializing OpenTelemetry"), vY = {
                trace: YY,
                context: bY
              }
            },
            isOTELInitialized: () => !!vY,
            pushTraces: YY => {
              try {
                if (!UQ(lY).shouldCapture()) return;
                const bY = {
                  type: "trace",
                  payload: YY,
                  meta: Ov(lY)
                };
                QY.debug("Pushing trace\n", bY), HY.execute(bY)
              } catch (bY) {
                QY.error("Error pushing trace\n", bY)
              }
            }
          }
        }(0, QY, 0, lY, HY),
        VY = {
          unpatchedConsole: YY,
          internalLogger: QY,
          userActionsApi: qY,
          config: bY,
          metas: lY,
          transports: HY,
          tracesApi: BY
        },
        yY = function(YY) {
          let {
            internalLogger: QY,
            config: bY,
            metas: lY,
            transports: HY,
            tracesApi: vY,
            userActionsApi: qY
          } = YY, BY = null;
          return {
            pushEvent: function(YY, VY, yY) {
              let {
                skipDedupe: pY,
                spanContext: ZY,
                timestampOverwriteMs: fY,
                customPayloadTransformer: CY = YY => YY
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!UQ(lY).shouldCapture()) return;
                const oY = OQ(VY),
                  FY = CY({
                    name: YY,
                    domain: null !== yY && void 0 !== yY ? yY : bY.eventDomain,
                    attributes: aY(oY) ? void 0 : oY,
                    timestamp: fY ? FQ(fY) : oQ(),
                    trace: ZY ? {
                      trace_id: ZY.traceId,
                      span_id: ZY.spanId
                    } : vY.getTraceContext()
                  }),
                  xY = {
                    name: FY.name,
                    attributes: FY.attributes,
                    domain: FY.domain
                  };
                if (!pY && bY.dedupe && !AY(BY) && eQ(xY, BY)) return void QY.debug("Skipping event push because it is the same as the last one\n", FY);
                const KY = BY,
                  eY = Ov(lY);
                if (BY !== KY && !pY && bY.dedupe && eQ(xY, BY)) return;
                BY = xY;
                const DY = {
                  meta: eY,
                  payload: FY,
                  type: "event"
                };
                QY.debug("Pushing event\n", DY), LH(qY.getActiveUserAction(), DY) || HY.execute(DY)
              } catch (oY) {
                QY.error("Error pushing event", oY)
              }
            }
          }
        }(VY);
      return vY = yY.pushEvent, JQ(JQ(JQ(JQ(JQ(JQ(JQ({}, BY), Xv(VY)), function(YY) {
        let QY, bY, lY, HY, {
          internalLogger: vY,
          metas: qY
        } = YY;
        vY.debug("Initializing meta API");
        const BY = YY => {
            bY && qY.remove(bY), bY = {
              user: YY
            }, qY.add(bY)
          },
          VY = (YY, bY) => {
            var lY;
            const HY = null === bY || void 0 === bY ? void 0 : bY.overrides,
              vY = HY ? {
                overrides: JQ(JQ({}, null === QY || void 0 === QY || null === (lY = QY.session) || void 0 === lY ? void 0 : lY.overrides), HY)
              } : {};
            QY && qY.remove(QY), QY = {
              session: JQ(JQ({}, aY(YY) ? void 0 : YY), vY)
            }, qY.add(QY)
          },
          yY = (YY, QY) => {
            UQ(qY).notifySessionUpdate({
              type: "replace",
              session: YY,
              overrides: null === QY || void 0 === QY ? void 0 : QY.overrides
            }), VY(YY, QY)
          },
          pY = () => qY.value.session,
          ZY = () => qY.value.page;
        return {
          setUser: BY,
          resetUser: BY,
          setSession: yY,
          resetSession: yY,
          getSession: pY,
          setView: (YY, QY) => {
            var bY;
            if ((null === QY || void 0 === QY ? void 0 : QY.overrides) && (UQ(qY).notifySessionUpdate({
                type: "overrides",
                overrides: QY.overrides
              }), VY(pY(), {
                overrides: QY.overrides
              })), (null === lY || void 0 === lY || null === (bY = lY.view) || void 0 === bY ? void 0 : bY.name) === (null === YY || void 0 === YY ? void 0 : YY.name)) return;
            const HY = lY;
            lY = {
              view: YY
            }, qY.add(lY), HY && qY.remove(HY)
          },
          getView: () => qY.value.view,
          setPage: YY => {
            var QY;
            const bY = LY(YY) ? JQ(JQ({}, null !== (QY = null === HY || void 0 === HY ? void 0 : HY.page) && void 0 !== QY ? QY : ZY()), {}, {
              id: YY
            }) : YY;
            HY && qY.remove(HY), HY = {
              page: bY
            }, qY.add(HY)
          },
          getPage: ZY
        }
      }(VY)), function(YY) {
        let {
          internalLogger: QY,
          config: bY,
          metas: lY,
          transports: HY,
          tracesApi: vY,
          userActionsApi: qY
        } = YY;
        var BY;
        QY.debug("Initializing logs API");
        let VY = null;
        const yY = null !== (BY = bY.logArgsSerializer) && void 0 !== BY ? BY : db;
        return {
          pushLog: function(YY) {
            let {
              context: BY,
              level: pY,
              skipDedupe: ZY,
              spanContext: fY,
              timestampOverwriteMs: CY
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!UQ(lY).shouldCapture()) return;
              const oY = OQ(BY),
                FY = {
                  message: yY(YY),
                  level: null !== pY && void 0 !== pY ? pY : "log",
                  context: aY(oY) ? void 0 : oY,
                  timestamp: CY ? FQ(CY) : oQ(),
                  trace: fY ? {
                    trace_id: fY.traceId,
                    span_id: fY.spanId
                  } : vY.getTraceContext()
                },
                xY = {
                  message: FY.message,
                  level: FY.level,
                  context: FY.context
                };
              if (!ZY && bY.dedupe && !AY(VY) && eQ(xY, VY)) return void QY.debug("Skipping log push because it is the same as the last one\n", FY);
              const KY = VY,
                eY = Ov(lY);
              if (VY !== KY && !ZY && bY.dedupe && eQ(xY, VY)) return;
              VY = xY;
              const DY = {
                type: "log",
                payload: FY,
                meta: eY
              };
              QY.debug("Pushing log\n", DY), LH(qY.getActiveUserAction(), DY) || HY.execute(DY)
            } catch (oY) {
              QY.error("Error pushing log\n", oY)
            }
          }
        }
      }(VY)), function(YY) {
        let {
          internalLogger: QY,
          config: bY,
          metas: lY,
          transports: HY,
          tracesApi: vY,
          userActionsApi: qY
        } = YY;
        QY.debug("Initializing measurements API");
        let BY = null;
        return {
          pushMeasurement: function(YY) {
            let {
              skipDedupe: VY,
              context: yY,
              spanContext: pY,
              timestampOverwriteMs: ZY
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!UQ(lY).shouldCapture()) return;
              const fY = OQ(yY),
                CY = JQ(JQ({}, YY), {}, {
                  trace: pY ? {
                    trace_id: pY.traceId,
                    span_id: pY.spanId
                  } : vY.getTraceContext(),
                  timestamp: ZY ? FQ(ZY) : oQ(),
                  context: aY(fY) ? void 0 : fY
                }),
                oY = {
                  type: CY.type,
                  values: CY.values,
                  context: CY.context
                };
              if (!VY && bY.dedupe && !AY(BY) && eQ(oY, BY)) return void QY.debug("Skipping measurement push because it is the same as the last one\n", CY);
              const FY = BY,
                xY = Ov(lY);
              if (BY !== FY && !VY && bY.dedupe && eQ(oY, BY)) return;
              BY = oY;
              const KY = {
                type: "measurement",
                payload: CY,
                meta: xY
              };
              QY.debug("Pushing measurement\n", KY), LH(qY.getActiveUserAction(), KY) || HY.execute(KY)
            } catch (fY) {
              QY.error("Error pushing measurement\n", fY)
            }
          }
        }
      }(VY)), yY), qY)
    }

    function Rv(YY) {
      const QY = sv(YY),
        bY = av(QY, YY);
      if (oY() && !YY.isolate) return void bY.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      bY.debug("Initializing");
      const lY = function(YY, QY) {
          let bY, lY = [],
            HY = [],
            vY = [],
            qY = 0,
            BY = 0;
          const VY = () => lY.reduce(((YY, QY) => Object.assign(YY, hY(QY) ? QY() : QY)), {}),
            yY = () => {
              if (HY.length) {
                const YY = VY();
                HY.forEach((QY => QY(YY)))
              }
            };
          return {
            add: function() {
              for (var YY = arguments.length, bY = new Array(YY), HY = 0; HY < YY; HY++) bY[HY] = arguments[HY];
              QY.debug("Adding metas\n", bY), lY.push(...bY), yY()
            },
            remove: function() {
              for (var YY = arguments.length, bY = new Array(YY), HY = 0; HY < YY; HY++) bY[HY] = arguments[HY];
              QY.debug("Removing metas\n", bY), lY = lY.filter((YY => !bY.includes(YY))), yY()
            },
            addListener: YY => {
              QY.debug("Adding metas listener\n", YY), HY.push(YY)
            },
            removeListener: YY => {
              QY.debug("Removing metas listener\n", YY), HY = HY.filter((QY => QY !== YY))
            },
            capture: YY => {
              var QY;
              const lY = void 0 !== bY,
                HY = null !== (QY = bY) && void 0 !== QY ? QY : vY;
              lY || (bY = HY, qY = 0, BY = HY.length);
              try {
                for (; qY < BY;) {
                  const YY = HY[qY++];
                  null === YY || void 0 === YY || YY()
                }
                const QY = uv(VY());
                return null === YY || void 0 === YY || YY(), QY
              } finally {
                lY || (bY = void 0)
              }
            },
            addCaptureListener: YY => {
              vY.push(YY)
            },
            removeCaptureListener: YY => {
              vY = vY.filter((QY => QY !== YY))
            },
            get value() {
              return VY()
            }
          }
        }(0, bY),
        HY = Uv(QY, bY, YY, lY),
        vY = Tv(QY, bY, YY, lY, HY),
        qY = function(YY, QY, bY, lY, HY, vY) {
          QY.debug("Initializing instrumentations");
          const qY = [];
          return {
            add: function() {
              QY.debug("Adding instrumentations");
              for (var BY = arguments.length, VY = new Array(BY), yY = 0; yY < BY; yY++) VY[yY] = arguments[yY];
              VY.forEach((BY => {
                QY.debug(`Adding "${BY.name}" instrumentation`), qY.some((YY => YY.name === BY.name)) ? QY.warn(`Instrumentation ${BY.name} is already added`) : (BY.unpatchedConsole = YY, BY.internalLogger = QY, BY.config = bY, BY.metas = lY, BY.transports = HY, BY.api = vY, qY.push(BY), BY.initialize())
              }))
            },
            get instrumentations() {
              return [...qY]
            },
            remove: function() {
              QY.debug("Removing instrumentations");
              for (var YY = arguments.length, bY = new Array(YY), lY = 0; lY < YY; lY++) bY[lY] = arguments[lY];
              bY.forEach((YY => {
                var bY, lY;
                QY.debug(`Removing "${YY.name}" instrumentation`);
                const HY = qY.reduce(((QY, bY, lY) => null === QY && bY.name === YY.name ? lY : null), null);
                null !== HY ? (null === (bY = (lY = qY[HY]).destroy) || void 0 === bY || bY.call(lY), qY.splice(HY, 1)) : QY.warn(`Instrumentation "${YY.name}" is not added`)
              }))
            }
          }
        }(QY, bY, YY, lY, HY, vY),
        BY = xY(QY, bY, YY, lY, HY, vY, qY);
      return tv(BY),
        function(YY) {
          YY.transports.add(...YY.config.transports), YY.transports.addBeforeSendHooks(YY.config.beforeSend)
        }(BY),
        function(YY) {
          YY.instrumentations.add(...YY.config.instrumentations)
        }(BY), BY
    }

    function Sv(YY) {
      const QY = wv(YY);
      if (QY) return Rv(QY)
    }
  },
  9535: function(YY, QY, bY) {
    var lY;
    ! function(HY, vY) {
      var qY = "function",
        BY = "undefined",
        VY = "object",
        yY = "string",
        pY = "major",
        ZY = "model",
        fY = "name",
        CY = "type",
        oY = "vendor",
        FY = "version",
        xY = "architecture",
        KY = "console",
        eY = "mobile",
        DY = "tablet",
        GY = "smarttv",
        AY = "wearable",
        LY = "embedded",
        mY = "Amazon",
        PY = "Apple",
        rY = "ASUS",
        jY = "BlackBerry",
        cY = "Browser",
        hY = "Chrome",
        wY = "Firefox",
        dY = "Google",
        gY = "Honor",
        zY = "Huawei",
        iY = "LG",
        uY = "Microsoft",
        OY = "Motorola",
        WY = "Nvidia",
        tY = "OnePlus",
        EY = "Opera",
        UY = "OPPO",
        NY = "Samsung",
        IY = "Sharp",
        sY = "Sony",
        nY = "Xiaomi",
        MY = "Zebra",
        aY = "Facebook",
        XY = "Chromium OS",
        TY = "Mac OS",
        RY = " Browser",
        SY = function(YY) {
          for (var QY = {}, bY = 0; bY < YY.length; bY++) QY[YY[bY].toUpperCase()] = YY[bY];
          return QY
        },
        JY = function(YY, QY) {
          return typeof YY === yY && -1 !== kY(QY).indexOf(kY(YY))
        },
        kY = function(YY) {
          return YY.toLowerCase()
        },
        YQ = function(YY, QY) {
          if (typeof YY === yY) return YY = YY.replace(/^\s\s*/, ""), typeof QY === BY ? YY : YY.substring(0, 500)
        },
        QQ = function(YY, QY) {
          for (var bY, lY, HY, BY, yY, pY, ZY = 0; ZY < QY.length && !yY;) {
            var fY = QY[ZY],
              CY = QY[ZY + 1];
            for (bY = lY = 0; bY < fY.length && !yY && fY[bY];)
              if (yY = fY[bY++].exec(YY))
                for (HY = 0; HY < CY.length; HY++) pY = yY[++lY], typeof(BY = CY[HY]) === VY && BY.length > 0 ? 2 === BY.length ? typeof BY[1] == qY ? this[BY[0]] = BY[1].call(this, pY) : this[BY[0]] = BY[1] : 3 === BY.length ? typeof BY[1] !== qY || BY[1].exec && BY[1].test ? this[BY[0]] = pY ? pY.replace(BY[1], BY[2]) : vY : this[BY[0]] = pY ? BY[1].call(this, pY, BY[2]) : vY : 4 === BY.length && (this[BY[0]] = pY ? BY[3].call(this, pY.replace(BY[1], BY[2])) : vY) : this[BY] = pY || vY;
            ZY += 2
          }
        },
        bQ = function(YY, QY) {
          for (var bY in QY)
            if (typeof QY[bY] === VY && QY[bY].length > 0) {
              for (var lY = 0; lY < QY[bY].length; lY++)
                if (JY(QY[bY][lY], YY)) return "?" === bY ? vY : bY
            } else if (JY(QY[bY], YY)) return "?" === bY ? vY : bY;
          return QY.hasOwnProperty("*") ? QY["*"] : YY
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
        HQ = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [FY, [fY, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [FY, [fY, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [fY, FY],
            [/opios[\/ ]+([\w\.]+)/i],
            [FY, [fY, EY + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [FY, [fY, EY + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [FY, [fY, EY]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [FY, [fY, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [FY, [fY, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [fY, FY],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [FY, [fY, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [FY, [fY, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [FY, [fY, "UC" + cY]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [FY, [fY, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [FY, [fY, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [FY, [fY, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [FY, [fY, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [FY, [fY, "Smart Lenovo " + cY]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [fY, /(.+)/, "$1 Secure " + cY], FY
            ],
            [/\bfocus\/([\w\.]+)/i],
            [FY, [fY, wY + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [FY, [fY, EY + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [FY, [fY, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [FY, [fY, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [FY, [fY, EY + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [FY, [fY, "MIUI" + RY]],
            [/fxios\/([\w\.-]+)/i],
            [FY, [fY, wY]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [FY, [fY, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [fY, /(.+)/, "$1Browser"], FY
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [fY, /(.+)/, "$1" + RY], FY
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [FY, [fY, NY + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [FY, [fY, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [fY, "Sogou Mobile"], FY
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [fY, FY],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [fY],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [FY, fY],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [fY, aY], FY
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [fY, FY],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [FY, [fY, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [FY, [fY, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [FY, [fY, hY + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [fY, hY + " WebView"], FY
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [FY, [fY, "Android " + cY]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [fY, FY],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [FY, [fY, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [FY, fY],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [fY, [FY, bQ, {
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
            [fY, FY],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [fY, "Netscape"], FY
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [fY, FY],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [FY, [fY, wY + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [fY, [FY, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [fY, [FY, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [xY, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [xY, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [xY, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [xY, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [xY, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [xY, /ower/, "", kY]
            ],
            [/ sun4\w[;\)]/i],
            [
              [xY, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [xY, kY]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [ZY, [oY, NY],
              [CY, DY]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [ZY, [oY, NY],
              [CY, eY]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [ZY, [oY, PY],
              [CY, eY]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [ZY, [oY, PY],
              [CY, DY]
            ],
            [/(macintosh);/i],
            [ZY, [oY, PY]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [ZY, [oY, IY],
              [CY, eY]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [ZY, [oY, gY],
              [CY, DY]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [ZY, [oY, gY],
              [CY, eY]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [ZY, [oY, zY],
              [CY, DY]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [ZY, [oY, zY],
              [CY, eY]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [ZY, /_/g, " "],
              [oY, nY],
              [CY, DY]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [ZY, /_/g, " "],
              [oY, nY],
              [CY, eY]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [ZY, [oY, UY],
              [CY, eY]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [ZY, [oY, bQ, {
                OnePlus: ["304", "403", "203"],
                "*": UY
              }],
              [CY, DY]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [ZY, [oY, "Vivo"],
              [CY, eY]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [ZY, [oY, "Realme"],
              [CY, eY]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [ZY, [oY, OY],
              [CY, eY]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [ZY, [oY, OY],
              [CY, DY]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [ZY, [oY, iY],
              [CY, DY]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [ZY, [oY, iY],
              [CY, eY]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [ZY, [oY, "Lenovo"],
              [CY, DY]
            ],
            [/(nokia) (t[12][01])/i],
            [oY, ZY, [CY, DY]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [ZY, /_/g, " "],
              [CY, eY],
              [oY, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [ZY, [oY, dY],
              [CY, DY]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [ZY, [oY, dY],
              [CY, eY]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [ZY, [oY, sY],
              [CY, eY]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [ZY, "Xperia Tablet"],
              [oY, sY],
              [CY, DY]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [ZY, [oY, tY],
              [CY, eY]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [ZY, [oY, mY],
              [CY, DY]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [ZY, /(.+)/g, "Fire Phone $1"],
              [oY, mY],
              [CY, eY]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [ZY, oY, [CY, DY]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [ZY, [oY, jY],
              [CY, eY]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [ZY, [oY, rY],
              [CY, DY]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [ZY, [oY, rY],
              [CY, eY]
            ],
            [/(nexus 9)/i],
            [ZY, [oY, "HTC"],
              [CY, DY]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [oY, [ZY, /_/g, " "],
              [CY, eY]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [ZY, [oY, "TCL"],
              [CY, DY]
            ],
            [/(itel) ((\w+))/i],
            [
              [oY, kY], ZY, [CY, bQ, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [ZY, [oY, "Acer"],
              [CY, DY]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [ZY, [oY, "Meizu"],
              [CY, eY]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [ZY, [oY, "Ulefone"],
              [CY, eY]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [ZY, [oY, "Energizer"],
              [CY, eY]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [ZY, [oY, "Cat"],
              [CY, eY]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [ZY, [oY, "Smartfren"],
              [CY, eY]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [ZY, [oY, "Nothing"],
              [CY, eY]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [ZY, [oY, "Archos"],
              [CY, DY]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [ZY, [oY, "Archos"],
              [CY, eY]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [oY, ZY, [CY, DY]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [oY, ZY, [CY, eY]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [oY, ZY, [CY, DY]],
            [/(surface duo)/i],
            [ZY, [oY, uY],
              [CY, DY]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [ZY, [oY, "Fairphone"],
              [CY, eY]
            ],
            [/(u304aa)/i],
            [ZY, [oY, "AT&T"],
              [CY, eY]
            ],
            [/\bsie-(\w*)/i],
            [ZY, [oY, "Siemens"],
              [CY, eY]
            ],
            [/\b(rct\w+) b/i],
            [ZY, [oY, "RCA"],
              [CY, DY]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [ZY, [oY, "Dell"],
              [CY, DY]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [ZY, [oY, "Verizon"],
              [CY, DY]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [ZY, [oY, "Barnes & Noble"],
              [CY, DY]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [ZY, [oY, "NuVision"],
              [CY, DY]
            ],
            [/\b(k88) b/i],
            [ZY, [oY, "ZTE"],
              [CY, DY]
            ],
            [/\b(nx\d{3}j) b/i],
            [ZY, [oY, "ZTE"],
              [CY, eY]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [ZY, [oY, "Swiss"],
              [CY, eY]
            ],
            [/\b(zur\d{3}) b/i],
            [ZY, [oY, "Swiss"],
              [CY, DY]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [ZY, [oY, "Zeki"],
              [CY, DY]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [oY, "Dragon Touch"], ZY, [CY, DY]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [ZY, [oY, "Insignia"],
              [CY, DY]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [ZY, [oY, "NextBook"],
              [CY, DY]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [oY, "Voice"], ZY, [CY, eY]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [oY, "LvTel"], ZY, [CY, eY]
            ],
            [/\b(ph-1) /i],
            [ZY, [oY, "Essential"],
              [CY, eY]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [ZY, [oY, "Envizen"],
              [CY, DY]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [ZY, [oY, "MachSpeed"],
              [CY, DY]
            ],
            [/\btu_(1491) b/i],
            [ZY, [oY, "Rotor"],
              [CY, DY]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [ZY, [oY, WY],
              [CY, DY]
            ],
            [/(sprint) (\w+)/i],
            [oY, ZY, [CY, eY]],
            [/(kin\.[onetw]{3})/i],
            [
              [ZY, /\./g, " "],
              [oY, uY],
              [CY, eY]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [ZY, [oY, MY],
              [CY, DY]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [ZY, [oY, MY],
              [CY, eY]
            ],
            [/smart-tv.+(samsung)/i],
            [oY, [CY, GY]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [ZY, /^/, "SmartTV"],
              [oY, NY],
              [CY, GY]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [oY, iY],
              [CY, GY]
            ],
            [/(apple) ?tv/i],
            [oY, [ZY, PY + " TV"],
              [CY, GY]
            ],
            [/crkey/i],
            [
              [ZY, hY + "cast"],
              [oY, dY],
              [CY, GY]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [ZY, [oY, mY],
              [CY, GY]
            ],
            [/(shield \w+ tv)/i],
            [ZY, [oY, WY],
              [CY, GY]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [ZY, [oY, IY],
              [CY, GY]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [ZY, [oY, sY],
              [CY, GY]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [ZY, [oY, nY],
              [CY, GY]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [oY, ZY, [CY, GY]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [oY, YQ],
              [ZY, YQ],
              [CY, GY]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [ZY, [CY, GY]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [CY, GY]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [oY, ZY, [CY, KY]],
            [/droid.+; (shield)( bui|\))/i],
            [ZY, [oY, WY],
              [CY, KY]
            ],
            [/(playstation \w+)/i],
            [ZY, [oY, sY],
              [CY, KY]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [ZY, [oY, uY],
              [CY, KY]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [ZY, [oY, NY],
              [CY, AY]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [oY, ZY, [CY, AY]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [ZY, [oY, UY],
              [CY, AY]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [ZY, [oY, PY],
              [CY, AY]
            ],
            [/(opwwe\d{3})/i],
            [ZY, [oY, tY],
              [CY, AY]
            ],
            [/(moto 360)/i],
            [ZY, [oY, OY],
              [CY, AY]
            ],
            [/(smartwatch 3)/i],
            [ZY, [oY, sY],
              [CY, AY]
            ],
            [/(g watch r)/i],
            [ZY, [oY, iY],
              [CY, AY]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [ZY, [oY, MY],
              [CY, AY]
            ],
            [/droid.+; (glass) \d/i],
            [ZY, [oY, dY],
              [CY, AY]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [oY, ZY, [CY, AY]],
            [/; (quest( \d| pro)?)/i],
            [ZY, [oY, aY],
              [CY, AY]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [oY, [CY, LY]],
            [/(aeobc)\b/i],
            [ZY, [oY, mY],
              [CY, LY]
            ],
            [/(homepod).+mac os/i],
            [ZY, [oY, PY],
              [CY, LY]
            ],
            [/windows iot/i],
            [
              [CY, LY]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [ZY, [CY, eY]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [ZY, [CY, DY]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [CY, DY]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [CY, eY]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [ZY, [oY, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [FY, [fY, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [fY, FY],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [FY, [fY, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [fY, FY],
            [/ladybird\//i],
            [
              [fY, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [FY, fY]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [fY, FY],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [fY, [FY, bQ, lQ]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [FY, bQ, lQ],
              [fY, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [FY, /_/g, "."],
              [fY, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [fY, TY],
              [FY, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [FY, fY],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [fY, /(.+)/, "$1 Touch"], FY
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [fY, FY],
            [/\(bb(10);/i],
            [FY, [fY, jY]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [FY, [fY, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [FY, [fY, wY + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [FY, [fY, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [FY, [fY, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [FY, [fY, hY + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [fY, XY], FY
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [fY, FY],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [fY, "Solaris"], FY
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [fY, FY]
          ]
        },
        vQ = function(YY, QY) {
          if (typeof YY === VY && (QY = YY, YY = vY), !(this instanceof vQ)) return new vQ(YY, QY).getResult();
          var bY = typeof HY !== BY && HY.navigator ? HY.navigator : vY,
            lY = YY || (bY && bY.userAgent ? bY.userAgent : ""),
            KY = bY && bY.userAgentData ? bY.userAgentData : vY,
            GY = QY ? function(YY, QY) {
              var bY = {};
              for (var lY in YY) QY[lY] && QY[lY].length % 2 === 0 ? bY[lY] = QY[lY].concat(YY[lY]) : bY[lY] = YY[lY];
              return bY
            }(HQ, QY) : HQ,
            AY = bY && bY.userAgent == lY;
          return this.getBrowser = function() {
            var YY, QY = {};
            return QY[fY] = vY, QY[FY] = vY, QQ.call(QY, lY, GY.browser), QY[pY] = typeof(YY = QY[FY]) === yY ? YY.replace(/[^\d\.]/g, "").split(".")[0] : vY, AY && bY && bY.brave && typeof bY.brave.isBrave == qY && (QY[fY] = "Brave"), QY
          }, this.getCPU = function() {
            var YY = {};
            return YY[xY] = vY, QQ.call(YY, lY, GY.cpu), YY
          }, this.getDevice = function() {
            var YY = {};
            return YY[oY] = vY, YY[ZY] = vY, YY[CY] = vY, QQ.call(YY, lY, GY.device), AY && !YY[CY] && KY && KY.mobile && (YY[CY] = eY), AY && "Macintosh" == YY[ZY] && bY && typeof bY.standalone !== BY && bY.maxTouchPoints && bY.maxTouchPoints > 2 && (YY[ZY] = "iPad", YY[CY] = DY), YY
          }, this.GK = function() {
            var YY = {};
            return YY[fY] = vY, YY[FY] = vY, QQ.call(YY, lY, GY.engine), YY
          }, this.getOS = function() {
            var YY = {};
            return YY[fY] = vY, YY[FY] = vY, QQ.call(YY, lY, GY.os), AY && !YY[fY] && KY && KY.platform && "Unknown" != KY.platform && (YY[fY] = KY.platform.replace(/chrome os/i, XY).replace(/macos/i, TY)), YY
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.GK(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return lY
          }, this.setUA = function(YY) {
            return lY = typeof YY === yY && YY.length > 500 ? YQ(YY, 500) : YY, this
          }, this.setUA(lY), this
        };
      vQ.VERSION = "1.0.41", vQ.BROWSER = SY([fY, FY, pY]), vQ.CPU = SY([xY]), vQ.DEVICE = SY([ZY, oY, CY, KY, eY, GY, DY, AY, LY]), vQ.ENGINE = vQ.OS = SY([fY, FY]), typeof QY !== BY ? (YY.exports && (QY = YY.exports = vQ), QY.UAParser = vQ) : bY.amdO ? (lY = function() {
        return vQ
      }.call(QY, bY, QY, YY)) === vY || (YY.exports = lY) : typeof HY !== BY && (HY.UAParser = vQ);
      var qQ = typeof HY !== BY && (HY.jQuery || HY.Zepto);
      if (qQ && !qQ.ua) {
        var BQ = new vQ;
        qQ.ua = BQ.getResult(), qQ.ua.get = function() {
          return BQ.getUA()
        }, qQ.ua.set = function(YY) {
          BQ.setUA(YY);
          var QY = BQ.getResult();
          for (var bY in QY) qQ.ua[bY] = QY[bY]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);