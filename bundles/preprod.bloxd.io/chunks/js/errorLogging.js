export const id = 40;
export const ids = [40];
export const modules = {
  8019: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BaseExtension: () => Fp,
      BaseInstrumentation: () => jp,
      BaseTransport: () => Fv,
      CSPInstrumentation: () => Qo,
      ConsoleInstrumentation: () => Lp,
      ConsoleTransport: () => vv,
      EVENT_CLICK: () => Rj,
      EVENT_NAVIGATION: () => Dj,
      EVENT_ROUTE_CHANGE: () => Qj,
      EVENT_SESSION_EXTEND: () => Yj,
      EVENT_SESSION_RESUME: () => Oj,
      EVENT_SESSION_START: () => bj,
      EVENT_VIEW_CHANGED: () => hj,
      ErrorsInstrumentation: () => fp,
      FetchTransport: () => Ov,
      InternalLoggerLevel: () => Gj,
      LogLevel: () => Rp,
      MAX_SESSION_PERSISTENCE_TIME: () => KF,
      NavigationInstrumentation: () => eo,
      Observable: () => Jp,
      PerformanceInstrumentation: () => cH,
      PersistentSessionsManager: () => Ej,
      SESSION_EXPIRATION_TIME: () => vF,
      SESSION_INACTIVITY_TIME: () => WF,
      STORAGE_KEY: () => oF,
      SessionInstrumentation: () => Hp,
      TransportItemType: () => jv,
      UserActionInstrumentation: () => Xo,
      UserActionState: () => Zo,
      VERSION: () => pp,
      ViewInstrumentation: () => Vp,
      VolatileSessionsManager: () => dj,
      WebVitalsInstrumentation: () => fH,
      allLogLevels: () => hp,
      browserMeta: () => ro,
      buildStackFrame: () => op,
      captureMetas: () => nv,
      createInternalLogger: () => Iv,
      createPromiseBuffer: () => sv,
      createSession: () => Po,
      deepEqual: () => Jj,
      defaultEventDomain: () => HF,
      defaultExceptionType: () => Xp,
      defaultGlobalObjectKey: () => Mv,
      defaultInternalLoggerLevel: () => wj,
      defaultLogLevel: () => Dp,
      faro: () => sF,
      genShortID: () => yj,
      getCurrentTimestamp: () => lj,
      getDataFromSafariExtensions: () => gp,
      getIgnoreUrls: () => cF,
      getInternalFaroFromGlobalObject: () => gF,
      getStackFramesFromError: () => lp,
      getTransportBody: () => ov,
      getUrlFromResource: () => rF,
      getWebInstrumentations: () => Go,
      globalObject: () => CF,
      initializeFaro: () => FW,
      internalGlobalObjectKey: () => qF,
      isArray: () => MF,
      isBoolean: () => XF,
      isDomError: () => nF,
      isDomException: () => BF,
      isElement: () => UF,
      isElementDefined: () => AF,
      hq: () => wF,
      isError: () => EF,
      isErrorDefined: () => VF,
      isErrorEvent: () => dF,
      isEvent: () => aF,
      isEventDefined: () => fF,
      isFunction: () => IF,
      isInstanceOf: () => RF,
      isInt: () => YF,
      isInternalFaroOnGlobalObject: () => lF,
      isMap: () => GF,
      isMapDefined: () => eF,
      isNull: () => hF,
      isNumber: () => OF,
      isObject: () => mF,
      isPrimitive: () => xF,
      isRegExp: () => TF,
      isString: () => bF,
      isSymbol: () => QF,
      isSyntheticEvent: () => SF,
      isThenable: () => LF,
      isToString: () => JF,
      isTypeof: () => yF,
      isUndefined: () => DF,
      makeCoreConfig: () => xv,
      noop: () => ej,
      osMeta: () => ko,
      parseStacktrace: () => sp,
      sdkMeta: () => No,
      setInternalFaroOnGlobalObject: () => iF,
      transportItemTypeToBodyKey: () => pv,
      unknownString: () => ap,
      userActionDataAttribute: () => uH,
      userActionTimeoutDataAttribute: () => rH
    });
    const HF = "browser",
      oF = "com.grafana.faro.session",
      vF = 144e5,
      WF = 9e5,
      tF = 1e3,
      KF = WF,
      zF = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: KF
      };
    const CF = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof pF.g ? pF.g : "undefined" !== typeof self ? self : void 0;
    const qF = "_faroInternal";

    function gF() {
      return CF[qF]
    }

    function iF(FF) {
      FF.config.isolate ? FF.internalLogger.debug("Skipping registering internal Faro instance on global object") : (FF.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(CF, qF, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: FF
      }))
    }

    function lF() {
      return qF in CF
    }
    let sF = {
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

    function ZF(FF, jF, pF, HF, oF, vF, WF) {
      return jF.debug("Initializing Faro"), sF = {
          api: vF,
          config: pF,
          instrumentations: WF,
          internalLogger: jF,
          metas: HF,
          pause: oF.pause,
          transports: oF,
          unpatchedConsole: FF,
          unpause: oF.unpause
        }, iF(sF),
        function(FF) {
          if (FF.config.preventGlobalExposure) FF.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (FF.internalLogger.debug(`Registering public faro reference in the global scope using "${FF.config.globalObjectKey}" key`), FF.config.globalObjectKey in CF) return void FF.internalLogger.warn(`Skipping global registration due to key "${FF.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(CF, FF.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: FF
            })
          }
        }(sF), sF
    }

    function yF(FF, jF) {
      return typeof FF === jF
    }

    function JF(FF, jF) {
      return Object.prototype.toString.call(FF) === `[object ${jF}]`
    }

    function RF(FF, jF) {
      try {
        return FF instanceof jF
      } catch (pF) {
        return !1
      }
    }
    const DF = FF => yF(FF, "undefined"),
      hF = FF => yF(FF, "null"),
      bF = FF => yF(FF, "string"),
      OF = FF => yF(FF, "number") && !isNaN(FF) || yF(FF, "bigint"),
      YF = FF => OF(FF) && Number.isInteger(FF),
      XF = FF => yF(FF, "boolean"),
      QF = FF => yF(FF, "symbol"),
      mF = FF => !hF(FF) && yF(FF, "object"),
      IF = FF => yF(FF, "function"),
      MF = FF => JF(FF, "Array"),
      TF = FF => JF(FF, "RegExp"),
      LF = FF => IF(null === FF || void 0 === FF ? void 0 : FF.then),
      xF = FF => !mF(FF) && !IF(FF),
      fF = "undefined" !== typeof Event,
      aF = FF => fF && RF(FF, Event),
      VF = "undefined" !== typeof Error,
      EF = FF => VF && RF(FF, Error),
      dF = FF => JF(FF, "ErrorEvent"),
      nF = FF => JF(FF, "DOMError"),
      BF = FF => JF(FF, "DOMException"),
      AF = "undefined" !== typeof Element,
      UF = FF => AF && RF(FF, Element),
      eF = "undefined" !== typeof Map,
      GF = FF => eF && RF(FF, Map),
      SF = FF => mF(FF) && "nativeEvent" in FF && "preventDefault" in FF && "stopPropagation" in FF;

    function wF(FF) {
      return null == FF || (MF(FF) || bF(FF) ? 0 === FF.length : !!mF(FF) && 0 === Object.keys(FF).length)
    }

    function cF() {
      return sF.transports.transports.flatMap((FF => FF.getIgnoreUrls()))
    }

    function uF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return cF().some((jF => FF && null != FF.match(jF)))
    }

    function rF(FF) {
      return bF(FF) ? FF : FF instanceof URL ? FF.href : !wF(FF) && IF(null === FF || void 0 === FF ? void 0 : FF.toString) ? FF.toString() : void 0
    }
    const kF = "sessionStorage",
      PF = "localStorage";

    function NF(FF) {
      try {
        let jF;
        jF = window[FF];
        const pF = "__faro_storage_test__";
        return jF.setItem(pF, pF), jF.removeItem(pF), !0
      } catch (pF) {
        var jF;
        return null === (jF = sF.internalLogger) || void 0 === jF || jF.info(`Web storage of type ${FF} is not available. Reason: ${pF}`), !1
      }
    }

    function Fj(FF, jF) {
      return vj(jF) ? window[jF].getItem(FF) : null
    }

    function jj(FF, jF, pF) {
      if (vj(pF)) try {
        window[pF].setItem(FF, jF)
      } catch (HF) {}
    }

    function pj(FF, jF) {
      vj(jF) && window[jF].removeItem(FF)
    }
    const Hj = NF(PF),
      oj = NF(kF);

    function vj(FF) {
      return FF === PF ? Hj : FF === kF && oj
    }

    function Wj(FF) {
      return Wj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Wj(FF)
    }

    function tj(FF) {
      var jF = function(FF, jF) {
        if ("object" != Wj(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != Wj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == Wj(jF) ? jF : jF + ""
    }

    function Kj(FF, jF, pF) {
      return (jF = tj(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function zj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Cj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? zj(Object(pF), !0).forEach((function(jF) {
          Kj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : zj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function qj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF;
      var jF, pF, HF;
      const oF = FF.config.sessionTracking,
        vF = null !== (jF = null !== (pF = null === oF || void 0 === oF || null === (HF = oF.sampler) || void 0 === HF ? void 0 : HF.call(oF, {
          metas: FF.metas.value
        })) && void 0 !== pF ? pF : null === oF || void 0 === oF ? void 0 : oF.samplingRate) && void 0 !== jF ? jF : 1,
        WF = "number" === typeof vF ? function(FF) {
          return Math.min(1, Math.max(0, FF))
        }(vF) : 0;
      if (!(WF > 0)) return !1;
      if (1 === WF) return !0;
      try {
        const FF = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === FF || void 0 === FF ? void 0 : FF.getRandomValues)) {
          const jF = new Uint32Array(1);
          return FF.getRandomValues(jF), jF[0] / Math.pow(2, 32) < WF
        }
      } catch (tF) {}
      return Math.random() < WF
    }

    function gj() {
      return Date.now()
    }

    function ij() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function lj() {
      return (new Date).toISOString()
    }

    function sj(FF) {
      return new Date(FF).toISOString()
    }
    const Zj = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function yj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const jF = new Uint32Array(FF),
        pF = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === pF || void 0 === pF ? void 0 : pF.getRandomValues) pF.getRandomValues(jF);
      else
        for (let oF = 0; oF < FF; oF++) jF[oF] = Math.floor(4294967296 * Math.random());
      let HF = "";
      for (let oF = 0; oF < FF; oF++) HF += Zj[jF[oF] % 59];
      return HF
    }

    function Jj(FF, jF) {
      if (FF === jF) return !0;
      if (yF(FF, "number") && isNaN(FF)) return yF(jF, "number") && isNaN(jF);
      const pF = MF(FF),
        HF = MF(jF);
      if (pF !== HF) return !1;
      if (pF && HF) {
        const pF = FF.length;
        if (pF !== jF.length) return !1;
        for (let HF = pF; 0 !== HF--;)
          if (!Jj(FF[HF], jF[HF])) return !1;
        return !0
      }
      const oF = mF(FF),
        vF = mF(jF);
      if (oF !== vF) return !1;
      if (FF && jF && oF && vF) {
        const pF = Object.keys(FF),
          HF = Object.keys(jF);
        if (pF.length !== HF.length) return !1;
        for (let FF of pF)
          if (!HF.includes(FF)) return !1;
        for (let oF of pF)
          if (!Jj(FF[oF], jF[oF])) return !1;
        return !0
      }
      return !1
    }
    const Rj = "click",
      Dj = "navigation",
      hj = "view_changed",
      bj = "session_start",
      Oj = "session_resume",
      Yj = "session_extend",
      Xj = "service_name_override",
      Qj = "route_change";

    function mj() {
      let {
        sessionId: FF,
        started: jF,
        lastActivity: pF,
        isSampled: HF = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, oF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
      var vF;
      const WF = gj(),
        tF = null === (vF = oF.config) || void 0 === vF || null === (vF = vF.sessionTracking) || void 0 === vF ? void 0 : vF.generateSessionId;
      return null == FF && (FF = "function" === typeof tF ? tF() : yj()), {
        sessionId: FF,
        lastActivity: null !== pF && void 0 !== pF ? pF : WF,
        started: null !== jF && void 0 !== jF ? jF : WF,
        isSampled: HF
      }
    }

    function Ij(FF) {
      if (null == FF) return !1;
      const jF = gj();
      return jF - FF.started < 144e5 && jF - FF.lastActivity < WF
    }

    function Mj(FF) {
      let {
        fetchUserSession: jF,
        storeUserSession: pF,
        adoptSession: HF,
        updateInterval: oF = 0
      } = FF, tF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF, KF = 0;
      return function() {
        let {
          forceSessionExtend: FF = !1,
          refreshActivity: zF = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var CF, qF;
        if (!jF || !pF) return;
        const gF = gj();
        if (!FF && gF < KF && KF - gF <= oF) return;
        const iF = tF.config.sessionTracking,
          lF = null === iF || void 0 === iF ? void 0 : iF.persistent;
        if (lF && !Hj || !lF && !oj) return;
        const sF = jF();
        if (KF = Math.min(gF + oF, (null !== (CF = null === sF || void 0 === sF ? void 0 : sF.started) && void 0 !== CF ? CF : gF) + vF, (null !== (qF = null === sF || void 0 === sF ? void 0 : sF.lastActivity) && void 0 !== qF ? qF : gF) + WF), !1 === FF && Ij(sF)) {
          var ZF;
          zF && pF(Cj(Cj({}, sF), {}, {
            lastActivity: gF
          }));
          const FF = null === (ZF = tF.metas.value.session) || void 0 === ZF ? void 0 : ZF.id;
          null != HF && null != sF.sessionMeta && sF.sessionId !== FF && HF(sF.sessionMeta)
        } else {
          var yF, JF, RF;
          let FF = Lj(mj({
            isSampled: qj(tF)
          }, tF), sF, tF);
          KF = gF + oF, pF(FF), null === (yF = tF.api) || void 0 === yF || yF.setSession(FF.sessionMeta), null === iF || void 0 === iF || null === (JF = iF.onSessionChange) || void 0 === JF || JF.call(iF, null !== (RF = null === sF || void 0 === sF ? void 0 : sF.sessionMeta) && void 0 !== RF ? RF : null, FF.sessionMeta)
        }
      }
    }

    function Tj(FF) {
      let jF, {
          fetchUserSession: pF,
          storeUserSession: HF,
          updateInterval: oF = 0
        } = FF,
        vF = 0;
      return FF => {
        const WF = gj();
        if (FF === jF && WF < vF && vF - WF <= oF) return;
        jF = FF, vF = WF + oF;
        const tF = pF();
        (null === tF || void 0 === tF ? void 0 : tF.sessionId) === FF && Ij(tF) && HF(Cj(Cj({}, tF), {}, {
          lastActivity: WF
        }))
      }
    }

    function Lj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF;
      var HF, oF, vF, WF, tF, KF;
      const zF = Cj(Cj({}, FF), {}, {
          sessionMeta: {
            id: FF.sessionId,
            attributes: fj(Cj(Cj(Cj({}, null === (HF = pF.config.sessionTracking) || void 0 === HF || null === (HF = HF.session) || void 0 === HF ? void 0 : HF.attributes), null !== (oF = null === (vF = pF.metas.value.session) || void 0 === vF ? void 0 : vF.attributes) && void 0 !== oF ? oF : {}), {}, {
              isSampled: FF.isSampled.toString()
            }))
          }
        }),
        CF = null !== (WF = null === (tF = pF.metas.value.session) || void 0 === tF ? void 0 : tF.overrides) && void 0 !== WF ? WF : null === jF || void 0 === jF || null === (KF = jF.sessionMeta) || void 0 === KF ? void 0 : KF.overrides;
      wF(CF) || (zF.sessionMeta.overrides = CF);
      const qF = null === jF || void 0 === jF ? void 0 : jF.sessionId;
      return null != qF && (zF.sessionMeta.attributes.previousSession = qF), zF
    }

    function xj(FF) {
      let {
        fetchUserSession: jF,
        storeUserSession: pF
      } = FF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF, oF = !1;
      return function(FF) {
        if (oF) return;
        const vF = FF.session,
          WF = jF();
        let tF = null === vF || void 0 === vF ? void 0 : vF.id;
        const KF = null === vF || void 0 === vF ? void 0 : vF.attributes,
          zF = null === vF || void 0 === vF ? void 0 : vF.overrides,
          CF = null === WF || void 0 === WF ? void 0 : WF.sessionMeta,
          qF = null === CF || void 0 === CF ? void 0 : CF.overrides,
          gF = !!zF && !Jj(zF, qF),
          iF = !!KF && !Jj(KF, null === CF || void 0 === CF ? void 0 : CF.attributes);
        if (vF && tF !== (null === WF || void 0 === WF ? void 0 : WF.sessionId) || iF || gF) {
          var lF, sF;
          const FF = null != WF && tF === WF.sessionId,
            jF = Lj(FF ? WF : mj({
              sessionId: tF,
              isSampled: qj(HF)
            }, HF), WF, HF),
            vF = null === WF || void 0 === WF || null === (lF = WF.sessionMeta) || void 0 === lF || null === (lF = lF.attributes) || void 0 === lF ? void 0 : lF.previousSession;
          FF && null != vF && vF !== jF.sessionId && (jF.sessionMeta.attributes.previousSession = vF), (null === (sF = jF.sessionMeta.attributes) || void 0 === sF ? void 0 : sF.previousSession) === jF.sessionId && delete jF.sessionMeta.attributes.previousSession, pF(jF),
            function(FF, jF) {
              let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var oF, vF, WF;
              if (!jF) return;
              const tF = pF.serviceName,
                KF = null !== (oF = null !== (vF = HF.serviceName) && void 0 !== vF ? vF : null === (WF = FF.metas.value.app) || void 0 === WF ? void 0 : WF.name) && void 0 !== oF ? oF : "";
              tF && tF !== KF && FF.api.pushEvent(Xj, {
                serviceName: tF,
                previousServiceName: KF
              })
            }(HF, gF, zF, qF), oF = !0;
          try {
            HF.api.setSession(jF.sessionMeta)
          } finally {
            oF = !1
          }
        }
      }
    }

    function fj(FF) {
      const jF = {};
      for (const pF of Object.keys(FF)) {
        const HF = FF[pF];
        void 0 !== HF && (jF[pF] = HF)
      }
      return jF
    }

    function aj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== FF && void 0 !== FF ? FF : {}, function() {
        const FF = new WeakSet;
        return function(jF, pF) {
          if (mF(pF) && null !== pF) {
            if (FF.has(pF)) return null;
            FF.add(pF)
          }
          return pF
        }
      }())
    }

    function Vj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jF = {};
      for (const [pF, HF] of Object.entries(FF)) jF[pF] = mF(HF) && null !== HF ? aj(HF) : String(HF);
      return jF
    }
    var Ej = class FF {
      constructor() {
        var jF = this;
        let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF;
        this.context = pF, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = FF => {
          this.adopting = !0;
          try {
            var jF;
            null === (jF = this.context.api) || void 0 === jF || jF.setSession(FF)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = Tj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: tF
        }), this.updateUserSession = Mj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: tF
        }, pF), this.init()
      }
      static removeUserSession() {
        pj(oF, FF.storageTypeLocal)
      }
      static storeUserSession(jF) {
        jj(oF, aj(jF), FF.storageTypeLocal)
      }
      static fetchUserSession() {
        const jF = Fj(oF, FF.storageTypeLocal);
        return jF ? JSON.parse(jF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const jF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            jF && this.recordActivity(jF)
          }
        })), this.context.metas.addListener(xj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    Ej.storageTypeLocal = PF;
    var dj = class FF {
      constructor() {
        var jF = this;
        let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF;
        this.context = pF, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: FF = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return jF.updateUserSession({
            refreshActivity: FF
          })
        }, this.recordActivity = Tj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: tF
        }), this.updateUserSession = Mj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession,
          updateInterval: tF
        }, pF), this.init()
      }
      static removeUserSession() {
        pj(oF, FF.storageTypeSession)
      }
      static storeUserSession(jF) {
        jj(oF, aj(jF), FF.storageTypeSession)
      }
      static fetchUserSession() {
        const jF = Fj(oF, FF.storageTypeSession);
        return jF ? JSON.parse(jF) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var FF;
            this.updateSession({
              refreshActivity: !1
            });
            const jF = null === (FF = this.context.api) || void 0 === FF || null === (FF = FF.getSession()) || void 0 === FF ? void 0 : FF.id;
            jF && this.recordActivity(jF)
          }
        })), this.context.metas.addListener(xj({
          fetchUserSession: FF.fetchUserSession,
          storeUserSession: FF.storeUserSession
        }, this.context))
      }
    };
    dj.storageTypeSession = kF;
    const nj = new WeakMap;

    function Bj(FF) {
      let jF = nj.get(FF);
      if (!jF) {
        let pF = [],
          HF = [];
        jF = {
          addSessionUpdateListener: FF => {
            pF.push(FF)
          },
          removeSessionUpdateListener: FF => {
            pF = pF.filter((jF => jF !== FF))
          },
          notifySessionUpdate: FF => {
            pF.forEach((jF => jF(FF)))
          },
          shouldCapture: () => HF.every((FF => FF())),
          addCaptureFilter: FF => {
            HF.push(FF)
          },
          removeCaptureFilter: FF => {
            HF = HF.filter((jF => jF !== FF))
          }
        }, nj.set(FF, jF)
      }
      return jF
    }
    var Aj = class {
      constructor(FF, jF, pF) {
        this.metas = FF, this.transports = jF, this.onActivate = pF, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = FF => {
          var jF, pF, HF;
          const oF = this.pending;
          var vF, WF;
          if ("overrides" === FF.type) return void(this.pending = {
            reset: null !== (vF = null === oF || void 0 === oF ? void 0 : oF.reset) && void 0 !== vF && vF,
            inheritOverrides: null === (WF = null === oF || void 0 === oF ? void 0 : oF.inheritOverrides) || void 0 === WF || WF,
            session: Cj(Cj({}, null === oF || void 0 === oF ? void 0 : oF.session), {}, {
              overrides: Cj(Cj({}, null === oF || void 0 === oF ? void 0 : oF.session.overrides), FF.overrides)
            })
          });
          const tF = FF.session,
            KF = wF(tF) || null != tF && "id" in tF && !tF.id,
            zF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.overrides) && void 0 !== jF ? jF : null === oF || void 0 === oF ? void 0 : oF.session.overrides;
          this.pending = {
            reset: KF || !(null === tF || void 0 === tF ? void 0 : tF.id) && null !== (pF = null === oF || void 0 === oF ? void 0 : oF.reset) && void 0 !== pF && pF,
            inheritOverrides: !(!FF.overrides && void 0 !== (null === tF || void 0 === tF ? void 0 : tF.overrides)) && (null === (HF = null === oF || void 0 === oF ? void 0 : oF.inheritOverrides) || void 0 === HF || HF),
            session: {
              id: null === tF || void 0 === tF ? void 0 : tF.id,
              attributes: (null === tF || void 0 === tF ? void 0 : tF.attributes) && Cj({}, tF.attributes),
              overrides: FF.overrides ? Cj(Cj({}, null === oF || void 0 === oF ? void 0 : oF.session.overrides), FF.overrides) : zF && Cj({}, zF)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var FF, jF;
        this.waiting = !0, Bj(this.metas).addSessionUpdateListener(this.recordUpdate), Bj(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (FF = (jF = this.metas).addCaptureListener) || void 0 === FF || FF.call(jF, this.activate), this.activate()
      }
      destroy() {
        var FF, jF;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Bj(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (FF = (jF = this.metas).removeCaptureListener) || void 0 === FF || FF.call(jF, this.activate), Bj(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Uj(FF) {
      return (null === FF || void 0 === FF ? void 0 : FF.persistent) ? Ej : dj
    }

    function ej() {}
    let Gj = function(FF) {
      return FF[FF.OFF = 0] = "OFF", FF[FF.ERROR = 1] = "ERROR", FF[FF.WARN = 2] = "WARN", FF[FF.INFO = 3] = "INFO", FF[FF.VERBOSE = 4] = "VERBOSE", FF
    }({});
    const Sj = {
        debug: ej,
        error: ej,
        info: ej,
        prefix: "Faro",
        warn: ej
      },
      wj = 1;

    function cj(FF) {
      return cj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, cj(FF)
    }

    function uj(FF) {
      var jF = function(FF, jF) {
        if ("object" != cj(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != cj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == cj(jF) ? jF : jF + ""
    }

    function rj(FF, jF, pF) {
      return (jF = uj(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function kj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Pj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? kj(Object(pF), !0).forEach((function(jF) {
          rj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : kj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }
    const Nj = Pj({}, console);
    var Fp = class {
        constructor() {
          this.unpatchedConsole = Nj, this.internalLogger = Sj, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.internalLogger.debug(`${this.name}\n`, ...jF)
        }
        logInfo() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.internalLogger.info(`${this.name}\n`, ...jF)
        }
        logWarn() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.internalLogger.warn(`${this.name}\n`, ...jF)
        }
        logError() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.internalLogger.error(`${this.name}\n`, ...jF)
        }
      },
      jp = class extends Fp {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const pp = "2.12.1";
    var Hp = class extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = pp, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(FF) {
        var jF;
        const pF = FF.session;
        if (pF && pF.id !== (null === (jF = this.notifiedSession) || void 0 === jF ? void 0 : jF.id)) {
          var HF;
          if (this.isAdoptingSession()) return void(this.notifiedSession = pF);
          if (this.notifiedSession && this.notifiedSession.id === (null === (HF = pF.attributes) || void 0 === HF ? void 0 : HF.previousSession)) return this.api.pushEvent(Yj, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = pF);
          this.notifiedSession = pF, this.api.pushEvent(bj, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(FF, jF, pF) {
        const HF = null === pF || void 0 === pF ? void 0 : pF.session;
        let oF, vF, WF = FF.fetchUserSession();
        if (jF.persistent && jF.maxSessionPersistenceTime && WF) {
          const FF = gj();
          WF.lastActivity < FF - jF.maxSessionPersistenceTime && (Ej.removeUserSession(), WF = null)
        }
        const tF = Ij(WF);
        if ((null === pF || void 0 === pF ? void 0 : pF.reset) || !tF || (null === HF || void 0 === HF ? void 0 : HF.id) && HF.id !== (null === WF || void 0 === WF ? void 0 : WF.sessionId)) {
          var KF, zF, CF, qF, gF, iF;
          vF = mj({
            sessionId: (null === pF || void 0 === pF ? void 0 : pF.reset) ? void 0 : null !== (KF = null === HF || void 0 === HF ? void 0 : HF.id) && void 0 !== KF ? KF : null === (zF = jF.session) || void 0 === zF ? void 0 : zF.id,
            isSampled: qj(this)
          }, this);
          const FF = vF.sessionId,
            lF = pF && tF ? null === WF || void 0 === WF || null === (CF = WF.sessionMeta) || void 0 === CF ? void 0 : CF.overrides : void 0,
            sF = lF ? Cj(Cj({}, null === (qF = jF.session) || void 0 === qF ? void 0 : qF.overrides), lF) : null === (gF = jF.session) || void 0 === gF ? void 0 : gF.overrides;
          vF.sessionMeta = Cj({
            id: FF,
            attributes: Cj({
              isSampled: vF.isSampled.toString()
            }, null === (iF = jF.session) || void 0 === iF ? void 0 : iF.attributes)
          }, sF ? {
            overrides: sF
          } : {}), oF = bj
        } else {
          var lF, sF;
          const FF = null === WF || void 0 === WF ? void 0 : WF.sessionId;
          vF = mj({
            sessionId: FF,
            isSampled: WF.isSampled || !1,
            started: null === WF || void 0 === WF ? void 0 : WF.started
          }, this);
          const pF = null === WF || void 0 === WF ? void 0 : WF.sessionMeta,
            HF = Cj(Cj({}, null === (lF = jF.session) || void 0 === lF ? void 0 : lF.overrides), null === pF || void 0 === pF ? void 0 : pF.overrides);
          vF.sessionMeta = Cj(Cj({}, jF.session), {}, {
            id: FF,
            attributes: Cj(Cj(Cj({}, null === (sF = jF.session) || void 0 === sF ? void 0 : sF.attributes), null === pF || void 0 === pF ? void 0 : pF.attributes), {}, {
              isSampled: vF.isSampled.toString()
            }),
            overrides: HF
          }), oF = Oj
        }
        var ZF;
        if (HF && (vF.sessionMeta = Cj(Cj({}, vF.sessionMeta), {}, {
            attributes: Cj(Cj(Cj({}, null === (ZF = vF.sessionMeta) || void 0 === ZF ? void 0 : ZF.attributes), HF.attributes), {}, {
              isSampled: vF.isSampled.toString()
            })
          }), HF.overrides)) {
          const FF = (null === pF || void 0 === pF ? void 0 : pF.inheritOverrides) ? Cj(Cj({}, vF.sessionMeta.overrides), HF.overrides) : HF.overrides;
          Object.keys(FF).length > 0 ? vF.sessionMeta.overrides = FF : delete vF.sessionMeta.overrides
        }
        return {
          initialSession: vF,
          lifecycleType: oF
        }
      }
      registerBeforeSendHook(FF) {
        var jF;
        this.beforeSendHook = jF => {
          var pF, HF;
          const oF = null === (pF = jF.meta.session) || void 0 === pF ? void 0 : pF.id;
          oF && !this.transports.isPaused() && FF(oF);
          const vF = null === (HF = jF.meta.session) || void 0 === HF ? void 0 : HF.attributes;
          if (vF && "true" === (null === vF || void 0 === vF ? void 0 : vF.isSampled)) {
            var WF;
            let FF = JSON.parse(JSON.stringify(jF));
            const pF = null === (WF = FF.meta.session) || void 0 === WF ? void 0 : WF.attributes;
            var tF;
            if (null === pF || void 0 === pF || delete pF.isSampled, 0 === Object.keys(null !== pF && void 0 !== pF ? pF : {}).length) null === (tF = FF.meta.session) || void 0 === tF || delete tF.attributes;
            return FF
          }
          return null
        }, null === (jF = this.transports) || void 0 === jF || jF.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var FF;
        this.logDebug("init session instrumentation");
        const jF = document.prerendering;
        var pF;
        if ((null === (FF = this.config.sessionTracking) || void 0 === FF ? void 0 : FF.enabled) && (jF || this.prerenderSession)) return null !== (pF = this.prerenderSession) && void 0 !== pF || (this.prerenderSession = new Aj(this.metas, this.transports, (FF => {
          this.prerenderSession = void 0, this.initializeSession(FF)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(FF) {
        const jF = this.config.sessionTracking;
        if (null === jF || void 0 === jF ? void 0 : jF.enabled) {
          var pF, HF;
          const oF = Uj(jF),
            vF = new oF(this);
          this.isAdoptingSession = vF.isAdopting, this.registerBeforeSendHook(vF.recordActivity);
          const {
            initialSession: WF,
            lifecycleType: tF
          } = this.createInitialSession(oF, jF, FF);
          oF.storeUserSession(WF);
          const KF = WF.sessionMeta;
          this.notifiedSession = KF, this.api.setSession(KF), this.captureListener = () => {
            this.transports.isPaused() || vF.updateSession({
              refreshActivity: !1
            })
          }, null === (pF = (HF = this.metas).addCaptureListener) || void 0 === pF || pF.call(HF, this.captureListener), tF === bj && this.api.pushEvent(bj, {}, void 0, {
            skipDedupe: !0
          }), tF === Oj && this.api.pushEvent(Oj, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var FF, jF, pF;
        (null === (FF = this.prerenderSession) || void 0 === FF || FF.destroy(), this.captureListener) && (null === (jF = (pF = this.metas).removeCaptureListener) || void 0 === jF || jF.call(pF, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function op(FF, jF, pF, HF) {
      const oF = {
        filename: FF || document.location.href,
        function: jF || "?"
      };
      return void 0 !== pF && (oF.lineno = pF), void 0 !== HF && (oF.colno = HF), oF
    }
    const vp = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Wp = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      tp = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Kp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      zp = "safari-extension",
      Cp = "safari-web-extension",
      qp = /Minified React error #\d+;/i;

    function gp(FF, jF) {
      const pF = null === FF || void 0 === FF ? void 0 : FF.includes(zp),
        HF = !pF && (null === FF || void 0 === FF ? void 0 : FF.includes("safari-web-extension"));
      return pF || HF ? [(null === FF || void 0 === FF ? void 0 : FF.includes("@")) ? FF.split("@")[0] : FF, pF ? `${zp}:${jF}` : `${Cp}:${jF}`] : [FF, jF]
    }
    const ip = 1024;

    function lp(FF) {
      let jF = [];
      FF.stacktrace ? jF = FF.stacktrace.split("\n").filter(((FF, jF) => jF % 2 === 0)) : FF.stack && (jF = FF.stack.split("\n"));
      const pF = jF.reduce(((jF, pF, HF) => {
        if (pF.length > ip) return jF;
        let oF, vF, WF, tF, KF;
        if (oF = vp.exec(pF)) {
          if (vF = oF[1], WF = oF[2], tF = oF[3], KF = oF[4], null === WF || void 0 === WF ? void 0 : WF.startsWith("eval")) {
            const FF = Wp.exec(WF);
            FF && (WF = FF[1], tF = FF[2], KF = FF[3])
          }
          WF = (null === WF || void 0 === WF ? void 0 : WF.startsWith("address at ")) ? WF.substring(11) : WF, [vF, WF] = gp(vF, WF)
        } else if (oF = tp.exec(pF)) {
          if (vF = oF[1], WF = oF[3], tF = oF[4], KF = oF[5], WF && WF.includes(" > eval")) {
            const FF = Kp.exec(WF);
            FF && (vF = vF || "eval", WF = FF[1], tF = FF[2])
          } else 0 === HF && !KF && OF(FF.columnNumber) && (KF = String(FF.columnNumber + 1));
          [vF, WF] = gp(vF, WF)
        }
        return (WF || vF) && jF.push(op(WF, vF, tF ? Number(tF) : void 0, KF ? Number(KF) : void 0)), jF
      }), []);
      return qp.test(FF.message) ? pF.slice(1) : pF
    }

    function sp(FF) {
      return {
        frames: lp(FF)
      }
    }
    const Zp = "http-request-start",
      yp = "http-request-end";
    var Jp = class FF {
      constructor() {
        this.subscribers = []
      }
      subscribe(FF) {
        return this.subscribers.push(FF), {
          unsubscribe: () => this.unsubscribe(FF)
        }
      }
      unsubscribe(FF) {
        this.subscribers = this.subscribers.filter((jF => jF !== FF))
      }
      notify(FF) {
        this.subscribers.forEach((jF => jF(FF)))
      }
      first() {
        const jF = new FF,
          pF = FF => {
            jF.notify(FF), HF.unsubscribe()
          },
          HF = this.subscribe(pF),
          oF = jF.unsubscribe.bind(jF);
        return this.withUnsubscribeOverride(jF, oF, pF)
      }
      takeWhile(jF) {
        const pF = new FF,
          HF = FF => {
            jF(FF) ? pF.notify(FF) : pF.unsubscribe(HF)
          };
        this.subscribe(HF);
        const oF = pF.unsubscribe.bind(pF);
        return this.withUnsubscribeOverride(pF, oF, HF)
      }
      filter(jF) {
        const pF = new FF,
          HF = FF => {
            jF(FF) && pF.notify(FF)
          };
        this.subscribe(HF);
        const oF = pF.unsubscribe.bind(pF);
        return this.withUnsubscribeOverride(pF, oF, HF)
      }
      merge() {
        const jF = new FF,
          pF = [];
        for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
        oF.forEach((FF => {
          const HF = FF.subscribe((FF => {
            jF.notify(FF)
          }));
          pF.push(HF)
        }));
        const WF = jF.unsubscribeAll.bind(jF);
        return jF.unsubscribe = () => {
          pF.forEach((FF => FF.unsubscribe())), WF()
        }, jF
      }
      withUnsubscribeOverride(FF, jF, pF) {
        return FF.unsubscribe = FF => {
          jF(FF), this.unsubscribe(pF)
        }, FF
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Rp = function(FF) {
      return FF.TRACE = "trace", FF.DEBUG = "debug", FF.INFO = "info", FF.LOG = "log", FF.WARN = "warn", FF.ERROR = "error", FF
    }({});
    const Dp = "log",
      hp = ["trace", "debug", "info", "log", "warn", "error"];
    let bp, Op = !1;
    const Yp = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Xp = "Error",
      Qp = FF => FF.map((FF => mF(FF) ? aj(FF) : String(FF))).join(" ");

    function mp(FF) {
      let jF, pF, HF, oF, vF = [];
      if (dF(FF) && FF.error) jF = FF.error.message, pF = FF.error.name, vF = lp(FF.error);
      else if ((HF = nF(FF)) || BF(FF)) {
        const {
          name: oF,
          message: vF
        } = FF;
        pF = null !== oF && void 0 !== oF ? oF : HF ? "DOMError" : "DOMException", jF = vF ? `${pF}: ${vF}` : pF
      } else EF(FF) ? (pF = FF.name, jF = FF.message, vF = lp(FF)) : (mF(FF) || (oF = aF(FF))) && (pF = oF ? FF.constructor.name : void 0, jF = `Non-Error exception captured with keys: ${Object.keys(FF)}`);
      return [jF, pF, vF]
    }

    function Ip(FF) {
      const [jF, pF, HF, oF, vF] = FF;
      let WF, tF, KF = [];
      const zF = bF(jF),
        CF = op(pF, "?", HF, oF);
      return vF || !zF ? ([WF, tF, KF] = mp(null !== vF && void 0 !== vF ? vF : jF), 0 === KF.length && (KF = [CF])) : zF && ([WF, tF] = function(FF) {
        var jF, pF;
        const HF = FF.match(Yp),
          oF = null !== (jF = null === HF || void 0 === HF ? void 0 : HF[1]) && void 0 !== jF ? jF : Xp;
        return [null !== (pF = null === HF || void 0 === HF ? void 0 : HF[2]) && void 0 !== pF ? pF : FF, oF]
      }(jF), KF = [CF]), {
        value: WF,
        type: tF,
        stackFrames: KF
      }
    }

    function Mp(FF, jF) {
      return EF(FF[0]) ? Ip(FF) : {
        value: jF(FF)
      }
    }
    const Tp = FF => FF.map((FF => {
      try {
        return String(FF)
      } catch (jF) {
        return ""
      }
    })).join(" ");
    var Lp = class FF extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = pp, this.errorSerializer = Tp
      }
      initialize() {
        var jF, pF;
        const HF = this.config.consoleInstrumentation,
          oF = (null === HF || void 0 === HF ? void 0 : HF.serializeErrors) || !!(null === HF || void 0 === HF ? void 0 : HF.errorSerializer);
        this.errorSerializer = oF ? null !== (jF = null === HF || void 0 === HF ? void 0 : HF.errorSerializer) && void 0 !== jF ? jF : Qp : Tp;
        const vF = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.disabledLevels) && void 0 !== pF ? pF : FF.defaultDisabledLevels,
          WF = function(FF) {
            if (bp || (bp = new Jp), !Op) {
              const jF = null !== FF && void 0 !== FF ? FF : Nj;
              hp.forEach((FF => {
                console[FF] = function() {
                  for (var pF, HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
                  bp.notify({
                    type: "console",
                    level: FF,
                    args: oF
                  }), null === (pF = jF[FF]) || void 0 === pF || pF.apply(console, oF)
                }
              })), Op = !0
            }
            return bp
          }(this.unpatchedConsole);
        this.subscription = WF.subscribe((jF => {
          let {
            level: pF,
            args: oF
          } = jF;
          if (!vF.includes(pF)) try {
            if (pF !== Rp.ERROR || (null === HF || void 0 === HF ? void 0 : HF.consoleErrorAsLog))
              if (pF === Rp.ERROR && (null === HF || void 0 === HF ? void 0 : HF.consoleErrorAsLog)) {
                const {
                  value: jF,
                  type: HF,
                  stackFrames: vF
                } = Mp(oF, this.errorSerializer);
                this.api.pushLog(jF ? [FF.consoleErrorPrefix + jF] : oF, {
                  level: pF,
                  context: {
                    value: null !== jF && void 0 !== jF ? jF : "",
                    type: null !== HF && void 0 !== HF ? HF : "",
                    stackFrames: (null === vF || void 0 === vF ? void 0 : vF.length) ? Qp(vF) : ""
                  }
                })
              } else this.api.pushLog(oF, {
                level: pF
              });
            else {
              const {
                value: jF,
                type: pF,
                stackFrames: HF
              } = Mp(oF, this.errorSerializer);
              if (jF && !pF && !HF) return void this.api.pushError(new Error(FF.consoleErrorPrefix + jF));
              this.api.pushError(new Error(FF.consoleErrorPrefix + jF), {
                type: pF,
                stackFrames: HF
              })
            }
          } catch (WF) {
            this.logError(WF)
          }
        }))
      }
      destroy() {
        var FF;
        null === (FF = this.subscription) || void 0 === FF || FF.unsubscribe(), this.subscription = void 0
      }
    };
    Lp.defaultDisabledLevels = [Rp.DEBUG, Rp.TRACE, Rp.LOG], Lp.consoleErrorPrefix = "console.error: ";
    const xp = [];
    var fp = class extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = pp
      }
      initialize() {
        this.logDebug("Initializing"),
          function(FF) {
            const jF = window.onerror;
            window.onerror = function() {
              for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
              try {
                const {
                  value: jF,
                  type: pF,
                  stackFrames: oF
                } = Ip(HF), vF = HF[4];
                if (jF) {
                  const HF = {
                    type: pF,
                    stackFrames: oF
                  };
                  null != vF && (HF.originalError = vF), FF.pushError(new Error(jF), HF)
                }
              } finally {
                null === jF || void 0 === jF || jF.apply(window, HF)
              }
            }
          }(this.api),
          function(FF) {
            const jF = jF => {
              var pF;
              let HF, oF, vF = jF;
              if (vF.reason) vF = jF.reason;
              else if (null === (pF = jF.detail) || void 0 === pF ? void 0 : pF.reason) {
                var WF;
                vF = null === (WF = jF.detail) || void 0 === WF ? void 0 : WF.reason
              }
              let tF = [];
              xF(vF) ? (HF = `Non-Error promise rejection captured with value: ${String(vF)}`, oF = "UnhandledRejection") : [HF, oF, tF] = mp(vF), HF && FF.pushError(new Error(HF), {
                type: oF,
                stackFrames: tF
              })
            };
            window.addEventListener("unhandledrejection", jF), xp.push(jF)
          }(this.api)
      }
    };
    const ap = "unknown";
    var Vp = class extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = pp, this.waitingForActivation = !1, this.sendViewChangedEvent = FF => {
          var jF;
          if (this.waitingForActivation || document.prerendering) return;
          const pF = FF.view;
          if (pF && pF.name !== (null === (jF = this.notifiedView) || void 0 === jF ? void 0 : jF.name)) {
            var HF, oF, vF;
            const FF = null !== (HF = null === (oF = this.notifiedView) || void 0 === oF ? void 0 : oF.name) && void 0 !== HF ? HF : ap;
            this.notifiedView = pF, this.api.pushEvent(hj, {
              fromView: FF,
              toView: null !== (vF = pF.name) && void 0 !== vF ? vF : ap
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
    class Ep {
      t;
      o = 0;
      i = [];
      l(FF) {
        if (FF.hadRecentInput) return;
        const jF = this.i[0],
          pF = this.i.at(-1);
        this.o && jF && pF && FF.startTime - pF.startTime < 1e3 && FF.startTime - jF.startTime < 5e3 ? (this.o += FF.value, this.i.push(FF)) : (this.o = FF.value, this.i = [FF]), this.t?.(FF)
      }
    }
    const dp = () => {
        const FF = performance.getEntriesByType("navigation")[0];
        if (FF && FF.responseStart > 0 && FF.responseStart < performance.now()) return FF
      },
      np = FF => {
        if ("loading" === document.readyState) return "loading";
        const jF = dp();
        if (jF) {
          if (FF < jF.domInteractive) return "loading";
          if (0 === jF.domContentLoadedEventStart || FF < jF.domContentLoadedEventStart) return "dom-interactive";
          if (0 === jF.domComplete || FF < jF.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Bp = FF => {
        const jF = FF.nodeName;
        return 1 === FF.nodeType ? jF.toLowerCase() : jF.toUpperCase().replace(/^#/, "")
      },
      Ap = FF => {
        let jF = "";
        try {
          for (; 9 !== FF?.nodeType;) {
            const pF = FF,
              HF = pF.id ? "#" + pF.id : [Bp(pF), ...Array.from(pF.classList ?? []).sort()].join(".");
            if (jF.length + HF.length > 99) return jF || HF;
            if (jF = jF ? HF + ">" + jF : HF, pF.id) break;
            FF = pF.parentNode
          }
        } catch {}
        return jF
      },
      Up = new WeakMap;

    function ep(FF, jF) {
      let pF = Up.get(jF);
      return pF || (pF = new WeakMap, Up.set(jF, pF)), pF.get(FF) || pF.set(FF, new jF), pF.get(FF)
    }
    let Gp = -1;
    const Sp = () => Gp,
      wp = FF => {
        addEventListener("pageshow", (jF => {
          jF.persisted && (Gp = jF.timeStamp, FF(jF))
        }), !0)
      },
      cp = (FF, jF, pF, HF) => {
        let oF, vF;
        return WF => {
          jF.value >= 0 && (WF || HF) && (vF = jF.value - (oF ?? 0), (vF || void 0 === oF) && (oF = jF.value, jF.delta = vF, jF.rating = ((FF, jF) => FF > jF[1] ? "poor" : FF > jF[0] ? "needs-improvement" : "good")(jF.value, pF), FF(jF)))
        }
      },
      rp = FF => {
        requestAnimationFrame((() => requestAnimationFrame((() => FF()))))
      },
      kp = () => dp()?.activationStart ?? 0;
    let Pp = -1;
    const Np = new Set,
      FH = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      jH = FF => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === FF.type)
            for (const FF of Np) FF();
          isFinite(Pp) || (Pp = "visibilitychange" === FF.type ? FF.timeStamp : 0, removeEventListener("prerenderingchange", jH, !0))
        }
      },
      pH = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Pp = 1 / 0), Pp < 0) {
          const FF = kp(),
            jF = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((jF => "hidden" === jF.name && jF.startTime >= FF))?.startTime;
          Pp = jF ?? FH(), addEventListener("visibilitychange", jH, !0), addEventListener("prerenderingchange", jH, !0), wp((() => {
            setTimeout((() => {
              Pp = FH()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Pp
          },
          onHidden(FF) {
            Np.add(FF)
          }
        }
      },
      HH = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = arguments.length > 4 ? arguments[4] : void 0,
          vF = arguments.length > 5 ? arguments[5] : void 0,
          WF = arguments.length > 6 ? arguments[6] : void 0;
        const tF = dp(),
          KF = tF?.navigationId || 0;
        let zF = "navigate";
        return pF ? zF = pF : Sp() >= 0 ? zF = "back-forward-cache" : tF && (document.prerendering || kp() > 0 ? zF = "prerender" : document.wasDiscarded ? zF = "restore" : tF.type && (zF = tF.type.replace(/_/g, "-"))), {
          name: FF,
          value: jF,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: zF,
          navigationId: HF || KF,
          navigationInteractionId: oF,
          navigationURL: vF || tF?.name,
          navigationStartTime: WF || 0
        }
      },
      oH = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const HF = FF.filter((FF => PerformanceObserver.supportedEntryTypes.includes(FF)));
          if (HF.length > 0) {
            const FF = new PerformanceObserver((FF => {
              queueMicrotask((() => {
                const pF = FF.getEntries();
                HF.length > 1 && pF.sort(((FF, jF) => FF.startTime + FF.duration - (jF.startTime + jF.duration))), jF(pF)
              }))
            }));
            for (const jF of HF) FF.observe({
              type: jF,
              buffered: !0,
              ...pF
            });
            return FF
          }
        } catch {}
      },
      vH = FF => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && FF && FF.reportSoftNavs,
      WH = (FF, jF) => {
        if (FF.set(jF.navigationId, jF), FF.size > 2) {
          const jF = FF.keys().next().value;
          void 0 !== jF && FF.delete(jF)
        }
      },
      tH = FF => {
        let jF = !1;
        return () => {
          jF || (FF(), jF = !0)
        }
      };
    class KH {
      u
    }
    const zH = FF => {
        document.prerendering ? addEventListener("prerenderingchange", FF, !0) : FF()
      },
      CH = [1800, 3e3],
      qH = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = vH(jF);
        zH((() => {
          const HF = ep(jF, KH),
            oF = pH();
          let vF, WF = HH("FCP");
          const tF = oH(["paint"], (FF => {
            for (const jF of FF) "first-contentful-paint" === jF.name && (tF.disconnect(), jF.startTime < oF.firstHiddenTime && (WF.value = Math.max(jF.startTime - kp(), 0), WF.entries.push(jF), WF.navigationId = jF.navigationId || WF.navigationId, vF(!0)))
          }));
          tF && (vF = cp(FF, WF, CH, jF.reportAllChanges), wp((pF => {
            WF = HH("FCP", -1, "back-forward-cache", WF.navigationId, WF.navigationInteractionId, WF.navigationURL, Sp()), vF = cp(FF, WF, CH, jF.reportAllChanges), rp((() => {
              WF.value = performance.now() - pF.timeStamp, vF(!0)
            }))
          }))), pF && oH(["soft-navigation"], (pF => {
            pF.forEach((pF => {
              HF.u && pF.navigationId && WH(HF.u, pF);
              const oF = Math.max((pF.presentationTime || pF.paintTime || 0) - pF.startTime, 0);
              WF = HH("FCP", oF, "soft-navigation", pF.navigationId, pF.interactionId, pF.name, pF.startTime), vF = cp(FF, WF, CH, jF.reportAllChanges), vF(!0)
            }))
          }), jF)
        }))
      },
      gH = [.1, .25],
      iH = FF => FF.find((FF => 1 === FF.node?.nodeType)) || FF[0];
    let lH = 0,
      sH = 1 / 0,
      ZH = 0;
    const yH = FF => {
      for (const jF of FF) jF.interactionId && (sH = Math.min(sH, jF.interactionId), ZH = Math.max(ZH, jF.interactionId), lH = ZH ? (ZH - sH) / 7 + 1 : 0)
    };
    let JH;
    const RH = () => JH ? lH : performance.interactionCount ?? 0;
    class DH {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return RH() - this.h
      }
      D() {
        this.h = RH(), this.v.length = 0, this.p.clear()
      }
      S(FF) {
        const jF = this.T(),
          pF = Math.min(this.v.length - 1, Math.floor(jF / 50));
        return !jF || -1 !== pF || "soft-navigation" !== FF && "back-forward-cache" !== FF ? this.v[pF] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(FF) {
        if (this.m?.(FF), !FF.interactionId) return;
        const jF = this.v.at(-1);
        let pF = this.p.get(FF.interactionId);
        if (pF || this.v.length < 10 || FF.duration > jF.k) {
          if (pF ? FF.duration > pF.k ? (pF.entries = [FF], pF.k = FF.duration) : FF.duration === pF.k && FF.startTime === pF.entries[0].startTime && pF.entries.push(FF) : (pF = {
              id: FF.interactionId,
              entries: [FF],
              k: FF.duration
            }, this.p.set(pF.id, pF), this.v.push(pF)), this.v.sort(((FF, jF) => jF.k - FF.k)), this.v.length > 10) {
            const FF = this.v.splice(10);
            for (const jF of FF) this.p.delete(jF.id)
          }
          this.M?.(pF)
        }
      }
    }
    const hH = FF => {
        const jF = "requestIdleCallback" in globalThis ? 1e3 : 0,
          pF = globalThis.requestIdleCallback || setTimeout,
          HF = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) FF();
        else {
          const oF = tH(FF);
          let vF = -1;
          const WF = () => {
            HF(vF), oF()
          };
          addEventListener("visibilitychange", WF, {
            once: !0,
            capture: !0
          }), vF = pF((() => {
            removeEventListener("visibilitychange", WF, {
              capture: !0
            }), oF()
          }), {
            timeout: jF
          })
        }
      },
      bH = [200, 500],
      OH = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = ep(jF = Object.assign({}, jF), DH);
        let HF = [],
          oF = [],
          vF = 0;
        const WF = new WeakMap,
          tF = new WeakMap;
        let KF = !1;
        const zF = () => {
            KF || (KF = !0, hH(CF))
          },
          CF = () => {
            const FF = new Set(pF.v.map((FF => WF.get(FF.entries[0])))),
              jF = oF.length - 10;
            oF = oF.filter(((pF, HF) => HF >= jF || FF.has(pF)));
            const tF = new Set;
            for (const pF of oF) {
              const FF = qF(pF.startTime, pF.processingEnd);
              for (const jF of FF) tF.add(jF)
            }
            const zF = HF.length - 10;
            HF = HF.filter(((FF, jF) => tF.has(FF) || jF >= zF && FF.startTime > vF)), KF = !1
          };
        pF.m = FF => {
          const pF = FF.startTime + FF.duration;
          let HF;
          vF = Math.max(vF, FF.processingEnd);
          for (let vF = oF.length - 1; vF >= 0; vF--) {
            const WF = oF[vF];
            if (Math.abs(pF - WF.renderTime) <= 8) {
              HF = WF, HF.startTime = Math.min(FF.startTime, HF.startTime), HF.processingStart = Math.min(FF.processingStart, HF.processingStart), HF.processingEnd = Math.max(FF.processingEnd, HF.processingEnd), jF.includeProcessedEventEntries && HF.entries.push(FF);
              break
            }
          }
          HF || (HF = {
            startTime: FF.startTime,
            processingStart: FF.processingStart,
            processingEnd: FF.processingEnd,
            renderTime: pF,
            entries: jF.includeProcessedEventEntries ? [FF] : []
          }, oF.push(HF)), FF.interactionId && WF.set(FF, HF), zF()
        }, pF.M = FF => {
          if (!tF.get(FF)) {
            const pF = FF.entries.find((FF => FF.target))?.target;
            if (pF) {
              const HF = jF.generateTarget?.(pF) ?? Ap(pF);
              tF.set(FF, HF)
            } else {
              const jF = FF.entries.find((FF => FF.targetSelector))?.targetSelector;
              jF && tF.set(FF, jF)
            }
          }
        };
        const qF = (FF, jF) => {
          const pF = [];
          for (const oF of HF)
            if (!(oF.startTime + oF.duration < FF)) {
              if (oF.startTime > jF) break;
              pF.push(oF)
            } return pF
        };
        oH(["long-animation-frame"], (FF => {
            HF = HF.concat(FF), zF()
          }), jF),
          function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const pF = pH();
            zH((() => {
              "interactionCount" in performance || JH || (JH = oH(["event"], yH, {
                durationThreshold: 0
              }));
              let HF, oF = HH("INP");
              const vF = ep(jF, DH),
                WF = (pF, WF, tF, KF, zF) => {
                  vF.D(), oF = HH("INP", -1, pF, WF, tF, KF, zF), HF = cp(FF, oF, bH, jF.reportAllChanges)
                },
                tF = () => {
                  const FF = vF.S(oF.navigationType);
                  FF && FF.k !== oF.value && (oF.value = FF.k, oF.entries = FF.entries, HF())
                },
                KF = FF => {
                  tF(), HF(!0), WF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                },
                zF = function(FF) {
                  let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  hH((() => {
                    for (const jF of FF) "soft-navigation" !== jF.entryType ? vF.l(jF) : KF(jF);
                    tF(), jF && HF(!0)
                  }))
                },
                CF = ["event", "first-input"];
              vH(jF) && CF.push("soft-navigation");
              const qF = oH(CF, zF, {
                ...jF,
                durationThreshold: jF.durationThreshold ?? 40
              });
              HF = cp(FF, oF, bH, jF.reportAllChanges), qF && (pF.onHidden((() => {
                zF(qF.takeRecords(), !0)
              })), wp((() => {
                WF("back-forward-cache", oF.navigationId, oF.navigationInteractionId, oF.navigationURL, Sp())
              })))
            }))
          }((jF => {
            FF((FF => {
              if (0 === FF.entries.length) {
                const jF = FF.navigationStartTime || 0,
                  pF = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: FF.value,
                    loadState: np(jF)
                  };
                return Object.assign(FF, {
                  attribution: pF
                })
              }
              const jF = FF.entries[0],
                HF = WF.get(jF),
                oF = Math.max(HF.processingStart, jF.startTime),
                vF = Math.max(jF.startTime + jF.duration, oF),
                KF = Math.min(HF.processingEnd, vF),
                zF = HF.entries.sort(((FF, jF) => FF.processingStart - jF.processingStart)),
                CF = qF(jF.startTime, KF),
                gF = pF.p.get(jF.interactionId),
                iF = {
                  interactionTarget: tF.get(gF),
                  interactionType: jF.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: jF.startTime,
                  nextPaintTime: vF,
                  processedEventEntries: zF,
                  longAnimationFrameEntries: CF,
                  inputDelay: oF - jF.startTime,
                  processingDuration: KF - oF,
                  presentationDelay: vF - KF,
                  loadState: np(jF.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (FF => {
                const jF = FF.interactionTime,
                  pF = FF.nextPaintTime;
                if (!FF.longAnimationFrameEntries?.length || !jF || !pF) return;
                const HF = FF.inputDelay,
                  oF = FF.processingDuration;
                let vF, WF, tF = 0,
                  KF = 0,
                  zF = 0,
                  CF = 0;
                for (const iF of FF.longAnimationFrameEntries) {
                  KF = KF + iF.startTime + iF.duration - iF.styleAndLayoutStart;
                  for (const FF of iF.scripts) {
                    const pF = FF.startTime + FF.duration;
                    if (pF < jF) continue;
                    const zF = pF - Math.max(jF, FF.startTime),
                      qF = FF.duration ? zF / FF.duration * FF.forcedStyleAndLayoutDuration : 0;
                    tF += zF - qF, KF += qF, zF > CF && (WF = FF.startTime < jF + HF ? "input-delay" : FF.startTime >= jF + HF + oF ? "presentation-delay" : "processing-duration", vF = FF, CF = zF)
                  }
                }
                const qF = FF.longAnimationFrameEntries.at(-1),
                  gF = qF ? qF.startTime + qF.duration : 0;
                gF >= jF + HF + oF && (zF = pF - gF), vF && WF && (FF.longestScript = {
                  entry: vF,
                  subpart: WF,
                  intersectingDuration: CF
                }), FF.totalScriptDuration = tF, FF.totalStyleAndLayoutDuration = KF, FF.totalPaintDuration = zF, FF.totalUnattributedDuration = pF - jF - tF - KF - zF
              })(iF), Object.assign(FF, {
                attribution: iF
              })
            })(jF))
          }), jF)
      };
    class YH {
      m;
      u;
      l(FF) {
        this.m?.(FF)
      }
    }
    const XH = [2500, 4e3];
    let QH = 50;
    const mH = [];
    oH(["resource"], (FF => {
      for (const jF of FF) mH.push(jF), mH.length > QH && mH.shift()
    }));
    const IH = [800, 1800],
      MH = FF => {
        document.prerendering ? zH((() => MH(FF))) : "complete" !== document.readyState ? addEventListener("load", (() => MH(FF)), !0) : setTimeout(FF)
      },
      TH = "load_state",
      LH = "time_to_first_byte";
    var xH = class {
        constructor(FF, jF) {
          this.corePushMeasurement = FF, this.webVitalConfig = jF
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var FF;
          ! function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const pF = ep(jF = Object.assign({}, jF), Ep),
              HF = new WeakMap;
            pF.t = FF => {
                if (FF?.sources?.length) {
                  const pF = iH(FF.sources),
                    oF = pF?.node;
                  if (oF) {
                    const FF = jF.generateTarget?.(oF) ?? Ap(oF);
                    HF.set(pF, FF)
                  }
                }
              },
              function(FF) {
                let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const pF = pH();
                qH(tH((() => {
                  let HF, oF = HH("CLS", 0);
                  const vF = ep(jF, Ep),
                    WF = (pF, WF, tF, KF, zF) => {
                      oF = HH("CLS", 0, pF, WF, tF, KF, zF), vF.o = 0, HF = cp(FF, oF, gH, jF.reportAllChanges)
                    },
                    tF = function() {
                      let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      vF.o > oF.value && (oF.value = vF.o, oF.entries = vF.i), HF(FF)
                    },
                    KF = FF => {
                      tF(!0), WF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime)
                    },
                    zF = FF => {
                      for (const jF of FF) "soft-navigation" !== jF.entryType ? vF.l(jF) : KF(jF);
                      tF()
                    },
                    CF = ["layout-shift"];
                  vH(jF) && CF.push("soft-navigation");
                  const qF = oH(CF, zF);
                  qF && (HF = cp(FF, oF, gH, jF.reportAllChanges), pF.onHidden((() => {
                    zF(qF.takeRecords()), HF(!0)
                  })), wp((() => {
                    WF("back-forward-cache", oF.navigationId, oF.navigationInteractionId, oF.navigationURL, Sp()), rp(HF)
                  })), setTimeout(HF))
                })))
              }((jF => {
                FF((FF => {
                  let jF = {};
                  if (FF.entries.length) {
                    const pF = FF.entries.reduce(((FF, jF) => FF.value > jF.value ? FF : jF));
                    if (pF?.sources?.length) {
                      const FF = iH(pF.sources);
                      FF && (jF = {
                        largestShiftTarget: HF.get(FF),
                        largestShiftTime: pF.startTime,
                        largestShiftValue: pF.value,
                        largestShiftSource: FF,
                        largestShiftEntry: pF,
                        loadState: np(pF.startTime)
                      })
                    }
                  }
                  return Object.assign(FF, {
                    attribution: jF
                  })
                })(jF))
              }), jF)
          }((FF => {
            const {
              loadState: jF,
              largestShiftValue: pF,
              largestShiftTime: HF,
              largestShiftTarget: oF
            } = FF.attribution, vF = this.buildInitialValues(FF);
            this.addIfPresent(vF, "largest_shift_value", pF), this.addIfPresent(vF, "largest_shift_time", HF);
            const WF = this.buildInitialContext(FF);
            this.addIfPresent(WF, TH, jF), this.addIfPresent(WF, "largest_shift_target", oF), this.pushMeasurement(vF, WF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureFCP() {
          var FF;
          ! function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const pF = ep(jF = Object.assign({}, jF), KH);
            vH(jF) && (pF.u = new Map), qH((jF => {
              FF((FF => {
                let jF = {
                  timeToFirstByte: 0,
                  firstByteToFCP: FF.value,
                  loadState: np(Sp())
                };
                if ("soft-navigation" !== FF.navigationType) {
                  if (FF.entries.length) {
                    const pF = dp(),
                      HF = FF.entries.at(-1);
                    if (pF) {
                      const oF = pF.responseStart,
                        vF = pF.activationStart || 0,
                        WF = Math.max(0, oF - vF);
                      jF = {
                        timeToFirstByte: WF,
                        firstByteToFCP: FF.value - WF,
                        loadState: np(FF.entries[0].startTime),
                        navigationEntry: pF,
                        fcpEntry: HF
                      }
                    }
                  }
                } else {
                  const HF = pF.u?.get(FF.navigationId);
                  HF && (jF = {
                    timeToFirstByte: 0,
                    firstByteToFCP: FF.value,
                    loadState: "complete",
                    navigationEntry: HF
                  })
                }
                return Object.assign(FF, {
                  attribution: jF
                })
              })(jF))
            }), jF)
          }((FF => {
            const {
              firstByteToFCP: jF,
              timeToFirstByte: pF,
              loadState: HF
            } = FF.attribution, oF = this.buildInitialValues(FF);
            this.addIfPresent(oF, "first_byte_to_fcp", jF), this.addIfPresent(oF, LH, pF);
            const vF = this.buildInitialContext(FF);
            this.addIfPresent(vF, TH, HF), this.pushMeasurement(oF, vF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureINP() {
          var FF;
          OH((FF => {
            var jF;
            const {
              interactionTime: pF,
              presentationDelay: HF,
              inputDelay: oF,
              processingDuration: vF,
              nextPaintTime: WF,
              loadState: tF,
              interactionTarget: KF,
              interactionType: zF,
              totalScriptDuration: CF,
              totalStyleAndLayoutDuration: qF,
              totalPaintDuration: gF,
              totalUnattributedDuration: iF,
              longestScript: lF
            } = FF.attribution, sF = this.buildInitialValues(FF);
            this.addIfPresent(sF, "interaction_time", pF), this.addIfPresent(sF, "presentation_delay", HF), this.addIfPresent(sF, "input_delay", oF), this.addIfPresent(sF, "processing_duration", vF), this.addIfPresent(sF, "next_paint_time", WF), this.addNumberIfDefined(sF, "total_script_duration", CF), this.addNumberIfDefined(sF, "total_style_and_layout_duration", qF), this.addNumberIfDefined(sF, "total_paint_duration", gF), this.addNumberIfDefined(sF, "total_unattributed_duration", iF), this.addNumberIfDefined(sF, "longest_script_intersecting_duration", null === lF || void 0 === lF ? void 0 : lF.intersectingDuration);
            const ZF = this.buildInitialContext(FF);
            this.addIfPresent(ZF, TH, tF), this.addIfPresent(ZF, "interaction_target", KF), this.addIfPresent(ZF, "interaction_type", zF), this.addIfPresent(ZF, "longest_script_subpart", null === lF || void 0 === lF ? void 0 : lF.subpart), this.addIfPresent(ZF, "longest_script_invoker_type", null === lF || void 0 === lF ? void 0 : lF.entry.invokerType), (null === (jF = this.webVitalConfig) || void 0 === jF ? void 0 : jF.trackAttributionSources) && (this.addIfPresent(ZF, "longest_script_invoker", null === lF || void 0 === lF ? void 0 : lF.entry.invoker), this.addIfPresent(ZF, "longest_script_source_url", null === lF || void 0 === lF ? void 0 : lF.entry.sourceURL), this.addIfPresent(ZF, "longest_script_source_function_name", null === lF || void 0 === lF ? void 0 : lF.entry.sourceFunctionName), this.addIfPresent(ZF, "longest_script_source_char_position", void 0 !== (null === lF || void 0 === lF ? void 0 : lF.entry.sourceCharPosition) ? String(lF.entry.sourceCharPosition) : void 0)), this.pushMeasurement(sF, ZF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureLCP() {
          var FF;
          ! function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (jF = Object.assign({}, jF)).resourceBufferSize && (QH = jF.resourceBufferSize);
            const pF = ep(jF, YH),
              HF = new WeakMap;
            vH(jF) && (pF.u = new Map), pF.m = FF => {
                const pF = FF.element;
                if (pF) {
                  const oF = jF.generateTarget?.(pF) ?? Ap(pF);
                  HF.set(FF, oF)
                } else FF.id && HF.set(FF, `#${FF.id}`)
              },
              function(FF) {
                let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  pF = !1;
                const HF = vH(jF);
                zH((() => {
                  let oF, vF = pH(),
                    WF = HH("LCP");
                  const tF = ep(jF, YH),
                    KF = (HF, tF, KF, zF, CF) => {
                      WF = HH("LCP", -1, HF, tF, KF, zF, CF), oF = cp(FF, WF, XH, jF.reportAllChanges), pF = !1, "soft-navigation" === HF && (vF = pH(!0))
                    },
                    zF = FF => {
                      tF.u && FF.navigationId && WH(tF.u, FF), pF || oF(!0), KF("soft-navigation", FF.navigationId, FF.interactionId, FF.name, FF.startTime);
                      const jF = FF.getLargestInteractionContentfulPaint?.();
                      jF && CF([jF])
                    },
                    CF = FF => {
                      jF.reportAllChanges || HF || (FF = FF.slice(-1));
                      for (const jF of FF) {
                        if (!jF) continue;
                        if ("soft-navigation" === jF.entryType) {
                          zF(jF);
                          continue
                        }
                        let FF = 0,
                          pF = [],
                          HF = jF.startTime;
                        if ("largest-contentful-paint" === jF.entryType) FF = Math.max(jF.startTime - kp(), 0), tF.l(jF), pF = [jF];
                        else if ("interaction-contentful-paint" === jF.entryType) {
                          const oF = jF;
                          if (!WF.navigationId) continue;
                          if ("interactionId" in oF && oF.interactionId != WF.navigationInteractionId) continue;
                          HF = oF.largestContentfulPaint?.renderTime || 0, FF = Math.max(HF - jF.startTime, 0), oF.largestContentfulPaint && (tF.l(oF.largestContentfulPaint), pF = [oF.largestContentfulPaint])
                        }
                        HF < vF.firstHiddenTime && (WF.value = FF, WF.entries = pF, oF())
                      }
                    },
                    qF = ["largest-contentful-paint"];
                  HF && qF.push("interaction-contentful-paint", "soft-navigation");
                  const gF = oH(qF, CF);
                  if (gF) {
                    oF = cp(FF, WF, XH, jF.reportAllChanges);
                    const vF = ["keydown", "click", "visibilitychange"],
                      tF = FF => {
                        if (FF.isTrusted && !pF) {
                          const FF = WF.id;
                          hH((() => {
                            if (!pF) {
                              if (!HF) {
                                gF.disconnect();
                                for (const FF of vF) removeEventListener(FF, tF, {
                                  capture: !0
                                })
                              }
                              FF === WF.id && (pF = !0, oF(!0))
                            }
                          }))
                        }
                      };
                    for (const FF of vF) addEventListener(FF, tF, {
                      capture: !0
                    });
                    wp((HF => {
                      KF("back-forward-cache", WF.navigationId, WF.navigationInteractionId, WF.navigationURL, Sp()), oF = cp(FF, WF, XH, jF.reportAllChanges), rp((() => {
                        WF.value = performance.now() - HF.timeStamp, pF = !0, oF(!0)
                      }))
                    }))
                  }
                }))
              }((jF => {
                FF((FF => {
                  let jF = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: FF.value
                  };
                  if (FF.entries.length) {
                    const oF = FF.entries.at(-1),
                      vF = FF => FF.name === oF.url && (FF.requestStart || FF.startTime) <= oF.startTime,
                      WF = oF.url && (mH.findLast(vF) || performance.getEntriesByType("resource").findLast(vF));
                    let tF;
                    jF.target = HF.get(oF), jF.lcpEntry = oF, oF.url && (jF.url = oF.url), WF && (jF.lcpResourceEntry = WF);
                    let KF = 0,
                      zF = 0;
                    if ("soft-navigation" !== FF.navigationType ? (tF = dp(), KF = tF?.activationStart ?? 0, zF = tF?.responseStart ?? 0) : (KF = FF.navigationStartTime || 0, tF = pF.u?.get(FF.navigationId)), tF) {
                      const pF = Math.max(0, zF - KF),
                        HF = Math.max(pF, WF ? (WF.requestStart || WF.startTime) - KF : 0),
                        oF = Math.min(FF.value, Math.max(HF, WF ? WF.responseEnd - KF : 0));
                      jF = {
                        ...jF,
                        timeToFirstByte: pF,
                        resourceLoadDelay: HF - pF,
                        resourceLoadDuration: oF - HF,
                        elementRenderDelay: FF.value - oF,
                        navigationEntry: tF
                      }
                    }
                  }
                  return Object.assign(FF, {
                    attribution: jF
                  })
                })(jF))
              }), jF)
          }((FF => {
            var jF;
            const {
              elementRenderDelay: pF,
              resourceLoadDelay: HF,
              resourceLoadDuration: oF,
              timeToFirstByte: vF,
              target: WF,
              url: tF,
              lcpResourceEntry: KF
            } = FF.attribution, zF = this.buildInitialValues(FF);
            this.addIfPresent(zF, "element_render_delay", pF), this.addIfPresent(zF, "resource_load_delay", HF), this.addIfPresent(zF, "resource_load_duration", oF), this.addIfPresent(zF, LH, vF);
            const CF = this.buildInitialContext(FF);
            this.addIfPresent(CF, "element", WF), (null === (jF = this.webVitalConfig) || void 0 === jF ? void 0 : jF.trackAttributionSources) && (this.addIfPresent(CF, "resource_url", tF), this.addIfPresent(CF, "resource_delivery_type", null === KF || void 0 === KF ? void 0 : KF.deliveryType), this.addIfPresent(CF, "resource_initiator_type", null === KF || void 0 === KF ? void 0 : KF.initiatorType)), this.pushMeasurement(zF, CF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        measureTTFB() {
          var FF;
          ! function(FF) {
            ! function(FF) {
              let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const pF = vH(jF);
              let HF = HH("TTFB"),
                oF = cp(FF, HF, IH, jF.reportAllChanges);
              MH((() => {
                const vF = dp();
                if (vF) {
                  const WF = vF.responseStart;
                  HF.value = Math.max(WF - kp(), 0), HF.entries = [vF], oF(!0), wp((() => {
                    HF = HH("TTFB", 0, "back-forward-cache", HF.navigationId, HF.navigationInteractionId, HF.navigationURL, Sp()), oF = cp(FF, HF, IH, jF.reportAllChanges), oF(!0)
                  })), pF && oH(["soft-navigation"], (pF => {
                    pF.forEach((pF => {
                      pF.navigationId && (HF = HH("TTFB", 0, "soft-navigation", pF.navigationId, pF.interactionId, pF.name, pF.startTime), HF.entries = [pF], oF = cp(FF, HF, IH, jF.reportAllChanges), oF(!0))
                    }))
                  }), jF)
                }
              }))
            }((jF => {
              FF((FF => {
                const jF = FF.entries[0];
                let pF = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: jF
                };
                if (FF.entries.length && jF instanceof PerformanceNavigationTiming) {
                  const HF = jF.activationStart || 0,
                    oF = Math.max((jF.workerStart || jF.fetchStart || 0) - HF, 0),
                    vF = Math.max(jF.domainLookupStart - HF, 0),
                    WF = Math.max(jF.connectStart - HF, 0),
                    tF = Math.max(jF.connectEnd - HF, 0);
                  pF = {
                    waitingDuration: oF,
                    cacheDuration: vF - oF,
                    dnsDuration: WF - vF,
                    connectionDuration: tF - WF,
                    requestDuration: FF.value - tF,
                    navigationEntry: jF
                  }
                }
                return Object.assign(FF, {
                  attribution: pF
                })
              })(jF))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((FF => {
            const {
              dnsDuration: jF,
              connectionDuration: pF,
              requestDuration: HF,
              waitingDuration: oF,
              cacheDuration: vF
            } = FF.attribution, WF = this.buildInitialValues(FF);
            this.addIfPresent(WF, "dns_duration", jF), this.addIfPresent(WF, "connection_duration", pF), this.addIfPresent(WF, "request_duration", HF), this.addIfPresent(WF, "waiting_duration", oF), this.addIfPresent(WF, "cache_duration", vF);
            const tF = this.buildInitialContext(FF);
            this.pushMeasurement(WF, tF)
          }), {
            reportAllChanges: null === (FF = this.webVitalConfig) || void 0 === FF ? void 0 : FF.reportAllChanges
          })
        }
        buildInitialValues(FF) {
          return {
            [FF.name.toLowerCase()]: FF.value,
            delta: FF.delta
          }
        }
        buildInitialContext(FF) {
          var jF;
          const pF = null !== (jF = Fj("com.grafana.faro.lastNavigationId", kF)) && void 0 !== jF ? jF : ap;
          return {
            id: FF.id,
            rating: FF.rating,
            navigation_type: FF.navigationType,
            navigation_entry_id: pF
          }
        }
        pushMeasurement(FF, jF) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: FF
          }, {
            context: jF
          })
        }
        addIfPresent(FF, jF, pF) {
          pF && (FF[jF] = pF)
        }
        addNumberIfDefined(FF, jF, pF) {
          void 0 !== pF && (FF[jF] = pF)
        }
      },
      fH = class extends jp {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = pp
        }
        initialize() {
          this.logDebug("Initializing"), new xH(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const aH = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function VH() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const jF of FF)
        if ("traceparent" === jF.name) {
          if (!aH.test(jF.description)) continue;
          const [, FF, pF] = jF.description.split("-");
          if (null != FF && null != pF) return {
            traceId: FF,
            spanId: pF
          };
          break
        }
    }

    function EH(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: pF,
        monoNow: HF
      } = jF;
      return Math.min(pF, pF - (HF - FF))
    }

    function dH(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [pF, HF] of Object.entries(jF)) {
        const jF = FF[pF];
        return null != jF && (MF(HF) ? HF.includes(jF) : jF === HF)
      }
      return !0
    }

    function nH(FF) {
      const {
        connectEnd: jF,
        connectStart: pF,
        decodedBodySize: HF,
        domainLookupEnd: oF,
        domainLookupStart: vF,
        duration: WF,
        encodedBodySize: tF,
        fetchStart: KF,
        initiatorType: zF,
        name: CF,
        nextHopProtocol: qF,
        redirectEnd: gF,
        redirectStart: iF,
        renderBlockingStatus: lF,
        requestStart: sF,
        responseEnd: ZF,
        responseStart: yF,
        responseStatus: JF,
        secureConnectionStart: RF,
        transferSize: DF,
        workerStart: hF
      } = FF;
      return {
        name: CF,
        httpHost: AH(CF),
        duration: UH(WF),
        tcpHandshakeTime: UH(jF - pF),
        dnsLookupTime: UH(oF - vF),
        tlsNegotiationTime: UH(jF - RF),
        responseStatus: UH(JF),
        redirectTime: UH(gF - iF),
        requestTime: UH(yF - sF),
        responseTime: UH(ZF - yF),
        fetchTime: UH(ZF - KF),
        serviceWorkerTime: UH(hF > 0 ? KF - hF : 0),
        decodedBodySize: UH(HF),
        encodedBodySize: UH(tF),
        cacheHitStatus: function() {
          let FF = "fullLoad";
          0 === DF ? HF > 0 && (FF = "cache") : null != JF ? 304 === JF && (FF = "conditionalFetch") : tF > 0 && DF < tF && (FF = "conditionalFetch");
          return FF
        }(),
        renderBlockingStatus: UH(lF),
        protocol: qF,
        initiatorType: zF,
        visibilityState: document.visibilityState,
        ttfb: UH(yF - sF),
        transferSize: UH(DF)
      }
    }

    function BH(FF) {
      const {
        activationStart: jF,
        domComplete: pF,
        domContentLoadedEventEnd: HF,
        domContentLoadedEventStart: oF,
        domInteractive: vF,
        fetchStart: WF,
        loadEventEnd: tF,
        loadEventStart: KF,
        responseStart: zF,
        type: CF
      } = FF, qF = function() {
        var FF;
        return null != (null === (FF = performance.timing) || void 0 === FF ? void 0 : FF.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return Cj(Cj({}, nH(FF)), {}, {
        pageLoadTime: UH(pF - WF),
        documentParsingTime: UH(qF ? vF - qF : null),
        domProcessingTime: UH(pF - vF),
        domContentLoadHandlerTime: UH(HF - oF),
        onLoadTime: UH(tF - KF),
        ttfb: UH(Math.max(zF - (null !== jF && void 0 !== jF ? jF : 0), 0)),
        type: CF
      })
    }

    function AH(FF) {
      try {
        return new URL(FF).host || ap
      } catch (jF) {
        return ap
      }
    }

    function UH(FF) {
      return null == FF ? ap : "number" === typeof FF ? Math.round(FF > 0 ? FF : 0).toString() : FF.toString()
    }
    const eH = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function GH(FF, jF, pF, HF, oF, vF, WF) {
      try {
        var tF = FF[vF](WF),
          KF = tF.value
      } catch (FF) {
        return void pF(FF)
      }
      tF.done ? jF(KF) : Promise.resolve(KF).then(HF, oF)
    }

    function SH(FF) {
      return function() {
        var jF = this,
          pF = arguments;
        return new Promise((function(HF, oF) {
          var vF = FF.apply(jF, pF);

          function WF(FF) {
            GH(vF, HF, oF, WF, tF, "next", FF)
          }

          function tF(FF) {
            GH(vF, HF, oF, WF, tF, "throw", FF)
          }
          WF(void 0)
        }))
      }
    }
    const wH = new Jp;
    var cH = class extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = pp
      }
      initialize() {
        var FF = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let jF = !1;
        const pF = () => {
          ! function(FF) {
            if ("complete" === document.readyState) FF();
            else {
              const jF = () => {
                "complete" === document.readyState && (FF(), document.removeEventListener("readystatechange", jF))
              };
              document.addEventListener("readystatechange", jF)
            }
          }(SH((function*() {
            if (jF) return;
            const pF = FF.api.pushEvent,
              {
                faroNavigationId: HF
              } = yield function(FF) {
                let jF;
                const pF = new Promise((FF => {
                  jF = FF
                }));
                return new PerformanceObserver((pF => {
                  var HF;
                  const [oF] = pF.getEntries();
                  if (null == oF || uF(oF.name)) return;
                  const vF = oF.toJSON();
                  let WF = VH(null === vF || void 0 === vF ? void 0 : vF.serverTiming);
                  const tF = null !== (HF = Fj("com.grafana.faro.lastNavigationId", kF)) && void 0 !== HF ? HF : ap,
                    KF = Cj(Cj({}, BH(vF)), {}, {
                      faroNavigationId: yj(),
                      faroPreviousNavigationId: tF
                    });
                  jj("com.grafana.faro.lastNavigationId", KF.faroNavigationId, kF), FF("faro.performance.navigation", KF, void 0, {
                    spanContext: WF,
                    timestampOverwriteMs: EH(vF.startTime)
                  }), jF(KF)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), pF
              }(pF);
            jF || null == HF || function(FF, jF, pF, HF) {
              const oF = HF.trackResources;
              new PerformanceObserver((HF => {
                const vF = HF.getEntries(),
                  WF = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const tF of vF) {
                  if (uF(tF.name)) continue;
                  null === pF || void 0 === pF || pF.notify({
                    type: "resource"
                  });
                  const HF = tF.toJSON();
                  let vF = VH(null === HF || void 0 === HF ? void 0 : HF.serverTiming);
                  (null == oF && dH(HF, eH) || oF) && jF("faro.performance.resource", Cj(Cj({}, nH(HF)), {}, {
                    faroNavigationId: FF,
                    faroResourceId: yj()
                  }), void 0, {
                    spanContext: vF,
                    timestampOverwriteMs: EH(HF.startTime, WF)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(HF, pF, wH, FF.config)
          })))
        };
        this.cancelInitialization = () => {
          jF = !0, document.removeEventListener("prerenderingchange", pF)
        }, document.prerendering ? document.addEventListener("prerenderingchange", pF, {
          once: !0
        }) : pF()
      }
      destroy() {
        var FF;
        null === (FF = this.cancelInitialization) || void 0 === FF || FF.call(this), this.cancelInitialization = void 0
      }
    };
    const uH = "data-faro-user-action-name",
      rH = uH.replace(/-name$/, "-timeout"),
      kH = 1e3;

    function PH(FF) {
      return `data-${(FF.startsWith("data-")?FF.slice(5):FF).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function NH(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ej;
      if (void 0 === FF) return jF;
      let HF = NaN;
      try {
        HF = "string" === typeof FF && "" === FF.trim() ? NaN : Number(FF)
      } catch (oF) {}
      return !Number.isFinite(HF) || HF <= 0 ? (pF(`initialActivityTimeout must be a finite number greater than zero; using ${jF} ms`), jF) : HF > 1e3 ? (pF(`initialActivityTimeout cannot exceed ${kH} ms; clamping to the maximum`), kH) : HF
    }

    function Fo(FF, jF, pF) {
      return void 0 !== FF && window.clearTimeout(FF), window.setTimeout((() => {
        jF()
      }), pF)
    }

    function jo(FF) {
      return FF.type === yp
    }
    let po, Ho;

    function oo() {
      return po || (po = new Jp), Ho || (Ho = new MutationObserver(((FF, jF) => {
        po.notify({
          type: "dom-mutation"
        })
      })), Ho.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), po
    }
    const vo = "fetch",
      Wo = "xhr";
    let to, Ko, zo, Co, qo = !1;

    function go() {
      if (to) return to;

      function FF(FF) {
        to.notify({
          type: Zp,
          request: FF
        })
      }

      function jF(FF) {
        to.notify({
          type: yp,
          request: FF
        })
      }
      return to = new Jp, qo || (! function(FF) {
        let {
          onRequestEnd: jF,
          onRequestStart: pF
        } = FF;
        zo || (zo = window.fetch);
        window.fetch = function() {
          var FF, HF;
          const oF = null !== (FF = rF(arguments[0])) && void 0 !== FF ? FF : "",
            vF = uF(oF),
            WF = (null !== (HF = arguments[1]) && void 0 !== HF ? HF : {}).method,
            tF = yj();
          return vF || pF({
            url: oF,
            method: WF,
            requestId: tF,
            apiType: vo
          }), zo.apply(this, arguments).then((FF => (vF || jF({
            url: oF,
            method: WF,
            requestId: tF,
            apiType: vo
          }), FF))).catch((FF => {
            throw vF || jF({
              url: oF,
              method: WF,
              requestId: tF,
              apiType: vo
            }), FF
          }))
        }
      }({
        onRequestStart: FF,
        onRequestEnd: jF
      }), function(FF) {
        let {
          onRequestStart: jF,
          onRequestEnd: pF
        } = FF;
        Ko || (Ko = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const FF = arguments[1],
            HF = uF(FF),
            oF = arguments[0],
            vF = yj();
          this.addEventListener("loadstart", (function() {
            HF || jF({
              url: FF,
              method: oF,
              requestId: vF,
              apiType: Wo
            })
          })), this.addEventListener("load", (function() {
            HF || pF({
              url: FF,
              method: oF,
              requestId: vF,
              apiType: Wo
            })
          })), this.addEventListener("error", (function() {
            HF || pF({
              url: FF,
              method: oF,
              requestId: vF,
              apiType: Wo
            })
          })), this.addEventListener("abort", (function() {
            HF || pF({
              url: FF,
              method: oF,
              requestId: vF,
              apiType: Wo
            })
          })), Ko.apply(this, arguments)
        }
      }({
        onRequestStart: FF,
        onRequestEnd: jF
      }), qo = !0), to
    }
    let io, so = !1;
    let Zo = function(FF) {
      return FF[FF.Started = 0] = "Started", FF[FF.Halted = 1] = "Halted", FF[FF.Cancelled = 2] = "Cancelled", FF[FF.Ended = 3] = "Ended", FF
    }({});
    var yo = class {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = FF, this.logDebug = jF, this.initialActivityTimeout = pF, this.http = go(), this.dom = oo(), this.perf = (Co || (Co = new Jp), so || (io = wH.subscribe((FF => {
          "resource" === FF.type && Co.notify({
            type: "resource-entry"
          })
        })), so = !0), Co), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new Jp).merge(this.http, this.dom, this.perf).takeWhile((() => [Zo.Started, Zo.Halted].includes(this.userAction.getState()))).filter((FF => !!(this.userAction.getState() !== Zo.Halted || jo(FF) && this.runningRequests.has(FF.request.requestId)))).subscribe((FF => {
          (function(FF) {
            return FF.type === Zp
          })(FF) && this.runningRequests.set(FF.request.requestId, FF.request), jo(FF) && this.runningRequests.delete(FF.request.requestId), jo(FF) ? this.userAction.getState() === Zo.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((FF => [Zo.Ended, Zo.Cancelled].includes(FF))).first().subscribe((() => this.cleanup())), this.startupTid = Fo(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Zo.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Zo.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Fo(this.haltTid, (() => {
          this.userAction.getState() === Zo.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var FF, jF;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (FF = this.allMonitorsSub) || void 0 === FF || FF.unsubscribe(), null === (jF = this.stateSub) || void 0 === jF || jF.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(FF) {
        void 0 !== FF && window.clearTimeout(FF)
      }
    };

    function Jo(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ej;
      var pF;
      const {
        api: HF,
        config: oF,
        internalLogger: vF
      } = FF, WF = NH(null === (pF = oF.userActionsInstrumentation) || void 0 === pF ? void 0 : pF.initialActivityTimeout, 100, jF);
      return {
        processUserEvent: function(FF) {
          var jF, pF;
          const vF = null !== (jF = null === (pF = oF.userActionsInstrumentation) || void 0 === pF ? void 0 : pF.dataAttributeName) && void 0 !== jF ? jF : uH,
            WF = FF.target;
          if (!(WF instanceof Element)) return;
          const tF = function(FF, jF) {
              let pF = FF;
              for (; pF;) {
                if (pF.hasAttribute(jF)) return pF;
                pF = pF.parentElement
              }
              return null
            }(WF, PH(vF)),
            KF = function(FF, jF) {
              if (!FF) return;
              const pF = function(FF) {
                  return PH(FF).slice(5).replace(/-(.)/g, ((FF, jF) => jF.toUpperCase()))
                }(jF),
                HF = FF.dataset;
              for (const oF in HF)
                if (oF === pF) return HF[oF]
            }(tF, vF);
          if (!tF || !KF) return;
          const zF = function(FF, jF) {
            const pF = FF.getAttribute(function(FF) {
              const jF = PH(FF);
              return jF.endsWith("-name") ? `${jF.slice(0,-5)}-timeout` : `${jF}-timeout`
            }(jF));
            return null === pF ? void 0 : Number(pF)
          }(tF, vF);
          HF.startUserAction(KF, {}, {
            triggerName: FF.type,
            initialActivityTimeout: zF
          })
        },
        processUserActionStarted: function(FF, pF) {
          const HF = FF,
            oF = NH(pF, WF, jF);
          new yo(HF, vF.debug, oF).attach()
        }
      }
    }
    const Ro = "user_action_start",
      Do = {
        Normal: "normal",
        Critical: "critical"
      };
    var ho = class {
        constructor() {
          this.buffer = []
        }
        addItem(FF) {
          this.buffer.push(FF)
        }
        flushBuffer(FF) {
          if (IF(FF))
            for (const jF of this.buffer) FF(jF);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      bo = class extends Jp {
        constructor(FF) {
          let {
            name: jF,
            parentId: pF,
            trigger: HF,
            transports: oF,
            attributes: vF,
            trackUserActionsExcludeItem: WF,
            importance: tF = Do.Normal,
            pushEvent: KF
          } = FF;
          super(), this.name = jF, this.attributes = vF, this.id = yj(), this.trigger = HF, this.parentId = null !== pF && void 0 !== pF ? pF : this.id, this.trackUserActionsExcludeItem = WF, this.importance = tF, this._pushEvent = KF, this._itemBuffer = new ho, this._transports = oF, this._state = 0, this._start()
        }
        addItem(FF) {
          return 0 === this._state && (this._itemBuffer.addItem(FF), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = gj(), this._startTimeMono = ij())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((FF => {
            this._transports.execute(FF)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const FF = gj(),
            jF = ij() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((FF => {
            if (function(FF, jF) {
                return (null === jF || void 0 === jF ? void 0 : jF(FF)) || "measurement" === FF.type && "web-vitals" === FF.payload.type
              }(FF, this.trackUserActionsExcludeItem)) return void this._transports.execute(FF);
            const jF = Pj(Pj({}, FF), {}, {
              payload: Pj(Pj({}, FF.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(jF)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Pj({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: FF.toString(),
            userActionDuration: jF.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Vj(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: FF => (FF.action = {
              id: this.id,
              name: this.name
            }, FF)
          })
        }
        getState() {
          return this._state
        }
      };
    const Oo = new Jp;

    function Yo(FF, jF) {
      return !!FF && (0 === (null === FF || void 0 === FF ? void 0 : FF.getState()) && (FF.addItem(jF), !0))
    }
    var Xo = class extends jp {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = pp
        }
        initialize() {
          const {
            processUserEvent: FF,
            processUserActionStarted: jF
          } = Jo(sF, (FF => this.logWarn(FF)));
          this._processUserEvent = FF, this._processKeydown = jF => {
            [" ", "Enter"].includes(jF.key) && FF(jF)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Oo.subscribe((FF => {
            let {
              type: pF,
              userAction: HF,
              initialActivityTimeout: oF
            } = FF;
            "user_action_start" === pF && jF(HF, oF)
          }))
        }
        destroy() {
          var FF;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (FF = this._userActionSub) || void 0 === FF || FF.unsubscribe()
        }
      },
      Qo = class extends jp {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = pp, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(FF) {
          const jF = {
            blockedURI: FF.blockedURI,
            columnNumber: FF.columnNumber,
            disposition: FF.disposition,
            documentURI: FF.documentURI,
            effectiveDirective: FF.effectiveDirective,
            lineNumber: FF.lineNumber,
            originalPolicy: FF.originalPolicy,
            referrer: FF.referrer,
            sample: FF.sample,
            sourceFile: FF.sourceFile,
            statusCode: FF.statusCode,
            violatedDirective: FF.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", Vj(jF))
        }
      };
    var mo = class extends Jp {
      constructor(FF, jF) {
        var pF, HF, oF, vF;
        super(), this._tracking = !1, this.eventsObservable = FF, this._options = {
          inactivityMs: null !== (pF = null === jF || void 0 === jF ? void 0 : jF.inactivityMs) && void 0 !== pF ? pF : 100,
          drainTimeoutMs: null !== (HF = null === jF || void 0 === jF ? void 0 : jF.drainTimeoutMs) && void 0 !== HF ? HF : 1e4,
          isOperationStart: null !== (oF = null === jF || void 0 === jF ? void 0 : jF.isOperationStart) && void 0 !== oF ? oF : () => {},
          isOperationEnd: null !== (vF = null === jF || void 0 === jF ? void 0 : jF.isOperationEnd) && void 0 !== vF ? vF : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((FF => {
          var jF;
          this._lastEventTime = ij(), null === (jF = this._currentEvents) || void 0 === jF || jF.push(FF);
          const pF = this._options.isOperationStart(FF);
          var HF;
          pF && (null === (HF = this._activeOperations) || void 0 === HF || HF.set(pF, !0));
          const oF = this._options.isOperationEnd(FF);
          var vF;
          oF && (null === (vF = this._activeOperations) || void 0 === vF || vF.delete(oF));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = ij(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let FF;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), FF = this.hasActiveOperations() ? ij() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: FF
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Io(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Io(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(FF) {
        FF && clearTimeout(FF)
      }
    };

    function Io(FF, jF, pF) {
      return FF && clearTimeout(FF), FF = setTimeout((() => {
        jF()
      }), pF)
    }
    let Mo;
    const To = new Set,
      Lo = new Map;
    let xo, fo, ao, Vo, Eo, no, Bo, Ao, Uo = !1;
    var eo = class extends jp {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = pp
      }
      initialize() {
        const FF = go(),
          jF = oo(),
          pF = function() {
            function FF(FF, jF) {
              const pF = null !== jF && void 0 !== jF ? jF : location.href;
              pF !== fo && (xo.notify({
                type: "url-change",
                from: fo,
                to: pF,
                trigger: FF
              }), fo = pF)
            }
            if (xo || (xo = new Jp, fo = location.href), !Uo)
              if ("navigation" in window && "NavigateEvent" in window) {
                Bo = jF => {
                  try {
                    const pF = null === jF || void 0 === jF ? void 0 : jF.destination;
                    (null === pF || void 0 === pF ? void 0 : pF.sameDocument) && "string" === typeof pF.url && FF("navigate", pF.url)
                  } catch (pF) {}
                }, window.navigation.addEventListener("navigate", Bo);
                const jF = window.NavigateEvent;
                jF && jF.prototype && "function" === typeof jF.prototype.intercept && (Ao || (Ao = jF.prototype.intercept), jF.prototype.intercept = function(jF) {
                  try {
                    const jF = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      pF = null === this || void 0 === this ? void 0 : this.destination;
                    jF && pF && !1 === pF.sameDocument && "string" === typeof pF.url && FF("navigate-intercept", pF.url)
                  } catch (pF) {}
                  return Ao.call(this, jF)
                }), Uo = !0
              } else ao || (ao = window.history.pushState), window.history.pushState = function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                const oF = ao.apply(window.history, pF);
                return FF("pushState"), oF
              }, Vo || (Vo = window.history.replaceState), window.history.replaceState = function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                const oF = Vo.apply(window.history, pF);
                return FF("replaceState"), oF
              }, Eo = () => FF("popstate"), no = () => FF("hashchange"), window.addEventListener("popstate", Eo), window.addEventListener("hashchange", no), Uo = !0;
            return xo
          }(),
          HF = (oF = ["pointerdown", "keydown"], Mo || (Mo = new Jp), oF.forEach((FF => {
            if (!To.has(FF)) {
              const jF = () => {
                Mo.notify({
                  type: "interaction",
                  name: FF
                })
              };
              window.addEventListener(FF, jF), To.add(FF), Lo.set(FF, jF)
            }
          })), Mo);
        var oF;
        const vF = new mo((new Jp).merge(FF, jF, pF), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: FF => function(FF) {
            return FF.type === Zp
          }(FF) ? FF.request.requestId : void 0,
          isOperationEnd: FF => function(FF) {
            return FF.type === yp
          }(FF) ? FF.request.requestId : void 0
        });
        vF.filter((FF => "tracking-ended" === FF.message)).subscribe((FF => {
          var jF, pF;
          if ((null === (jF = FF.events) || void 0 === jF ? void 0 : jF.some((FF => "url-change" === FF.type))) && (null === (pF = FF.events) || void 0 === pF ? void 0 : pF.some((FF => "dom-mutation" === FF.type)))) {
            var HF;
            const jF = null === (HF = FF.events) || void 0 === HF ? void 0 : HF.find((FF => "url-change" === FF.type));
            sF.api.pushEvent("faro.navigation", {
              fromUrl: null === jF || void 0 === jF ? void 0 : jF.from,
              toUrl: null === jF || void 0 === jF ? void 0 : jF.to,
              sameDocument: String(!0),
              duration: FF.duration
            })
          }
        })), HF.subscribe((() => {
          vF.startTracking()
        }))
      }
    };

    function Go() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const jF = [new Xo, new fp, new fH, new Hp, new Vp, new eo];
      return !1 !== FF.enablePerformanceInstrumentation && jF.unshift(new cH), !1 !== FF.enableContentSecurityPolicyInstrumentation && jF.push(new Qo), !1 !== FF.captureConsole && jF.push(new Lp), jF
    }
    var So = pF(8023);
    let wo, co;

    function uo() {
      const FF = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return wo === FF && co || (co = new So.UAParser(FF).getResult(), wo = FF), co
    }
    const ro = () => {
        const {
          browser: FF,
          os: jF,
          ua: pF
        } = uo(), {
          name: HF,
          version: oF
        } = FF, {
          name: vF,
          version: WF
        } = jF, tF = navigator.language, KF = pF.includes("Mobi"), zF = function() {
          if (!HF || !oF) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== HF && void 0 !== HF ? HF : ap,
            version: null !== oF && void 0 !== oF ? oF : ap,
            os: `${null!==vF&&void 0!==vF?vF:ap} ${null!==WF&&void 0!==WF?WF:ap}`,
            userAgent: null !== pF && void 0 !== pF ? pF : ap,
            language: null !== tF && void 0 !== tF ? tF : ap,
            mobile: KF,
            brands: null !== zF && void 0 !== zF ? zF : ap,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ko = () => {
        const {
          name: FF,
          version: jF
        } = uo().os;
        if (!FF && !jF) return {};
        const pF = {};
        return FF && (pF.name = FF), jF && (pF.version = jF), {
          os: pF
        }
      };

    function Po(FF) {
      var jF, pF, HF;
      return {
        id: null !== (jF = null === (pF = sF.config) || void 0 === pF || null === (pF = pF.sessionTracking) || void 0 === pF || null === (HF = pF.generateSessionId) || void 0 === HF ? void 0 : HF.call(pF)) && void 0 !== jF ? jF : yj(),
        attributes: FF
      }
    }
    const No = () => ({
      sdk: {
        name: "faro-web",
        version: pp
      }
    });
    var Fv = class extends Fp {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let jv = function(FF) {
      return FF.EXCEPTION = "exception", FF.LOG = "log", FF.MEASUREMENT = "measurement", FF.TRACE = "trace", FF.EVENT = "event", FF
    }({});
    const pv = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function Hv(FF, jF) {
      var pF, HF;
      if (void 0 === jF) return FF;
      if (void 0 === FF) return {
        resourceSpans: jF
      };
      const oF = null === (pF = FF.resourceSpans) || void 0 === pF ? void 0 : pF[0];
      if (void 0 === oF) return FF;
      const vF = (null === oF || void 0 === oF ? void 0 : oF.scopeSpans) || [],
        WF = (null === jF || void 0 === jF || null === (HF = jF[0]) || void 0 === HF ? void 0 : HF.scopeSpans) || [];
      return Pj(Pj({}, FF), {}, {
        resourceSpans: [Pj(Pj({}, oF), {}, {
          scopeSpans: [...vF, ...WF]
        })]
      })
    }

    function ov(FF) {
      let jF = {
        meta: {}
      };
      return void 0 !== FF[0] && (jF.meta = FF[0].meta), FF.forEach((FF => {
        switch (FF.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const pF = pv[FF.type],
              HF = jF[pF];
            jF = Pj(Pj({}, jF), {}, {
              [pF]: void 0 === HF ? [FF.payload] : [...HF, FF.payload]
            });
            break
          }
          case "trace":
            jF = Pj(Pj({}, jF), {}, {
              traces: Hv(jF.traces, FF.payload.resourceSpans)
            })
        }
      })), jF
    }
    var vv = class extends Fv {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-console", this.version = pp
      }
      send(FF) {
        var jF;
        return this.unpatchedConsole[null !== (jF = this.options.level) && void 0 !== jF ? jF : Rp.DEBUG]("New event", ov([FF]))
      }
    };
    const Wv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      tv = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Kv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      zv = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Cv = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      qv = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function gv(FF) {
      let {
        weekday: jF,
        day: pF,
        month: HF,
        year: oF,
        hour: vF,
        minute: WF,
        second: tF
      } = FF;
      if (oF < 1900 || pF < 1 || vF > 23 || WF > 59 || tF > 60) return;
      const KF = 60 === tF,
        zF = new Date(0);
      return zF.setUTCFullYear(oF, HF, pF), zF.setUTCHours(vF, WF, KF ? 59 : tF, 0), zF.getUTCDay() === jF && zF.getUTCDate() === pF && zF.getUTCMonth() === HF && zF.getUTCFullYear() === oF && zF.getUTCHours() === vF && zF.getUTCMinutes() === WF && zF.getUTCSeconds() === (KF ? 59 : tF) ? zF.getTime() + (KF ? 1e3 : 0) : void 0
    }
    var iv = class {
      constructor(FF) {
        this.options = FF, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var FF = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const jF = this.sequence++;
        let pF = !1;
        return {
          deliver: function() {
            var pF = SH((function*(pF) {
              const HF = FF.options.getNow();
              let oF, vF = 0;
              for (;;) {
                var WF, tF, KF;
                const zF = FF.options.retry.maxAttempts - vF,
                  CF = yield FF.runAttempt((() => pF(zF, FF.unloading)), vF > 0);
                if (vF += CF.attemptsMade, "success" === CF.kind) return {
                  kind: "success",
                  attempts: vF,
                  elapsedTimeMs: FF.options.getNow() - HF
                };
                if (oF = CF.failure, "terminal" === CF.kind || FF.unloading) return {
                  kind: "terminal",
                  attempts: vF,
                  elapsedTimeMs: FF.options.getNow() - HF,
                  failure: oF
                };
                if (vF >= FF.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: vF,
                  elapsedTimeMs: FF.options.getNow() - HF,
                  failure: oF,
                  reason: "retries-exhausted"
                };
                if (null != CF.retryAfterMs && CF.retryAfterMs > FF.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: vF,
                  elapsedTimeMs: FF.options.getNow() - HF,
                  failure: oF,
                  reason: "retry-after-too-long"
                };
                const qF = Math.min(null !== (WF = CF.retryAfterMs) && void 0 !== WF ? WF : FF.options.retry.initialBackoffMs * Math.pow(FF.options.retry.backoffMultiplier, vF - 1), FF.options.retry.maxBackoffMs);
                if (null === (tF = (KF = FF.options).onRetry) || void 0 === tF || tF.call(KF, qF, vF + 1), yield FF.waitForTurn(jF, qF)) {
                  const jF = FF.options.retry.maxAttempts - vF,
                    oF = yield FF.runAttempt((() => pF(jF, !0)));
                  return vF += oF.attemptsMade, {
                    kind: "success" === oF.kind ? "success" : "terminal",
                    attempts: vF,
                    elapsedTimeMs: FF.options.getNow() - HF,
                    failure: "success" === oF.kind ? void 0 : oF.failure
                  }
                }
              }
            }));
            return function(FF) {
              return pF.apply(this, arguments)
            }
          }(),
          release: () => {
            pF || (pF = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const FF = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const jF of FF) jF.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((pF, HF) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const jF = () => {
                this.inProgress--, this.runNextAttempt()
              };
              FF().then((FF => {
                jF(), pF(FF)
              }), (FF => {
                jF(), HF(FF)
              }))
            },
            isRedelivery: jF
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const FF = this.options.getNow(),
            jF = this.attemptQueue.findIndex((jF => {
              let {
                isRedelivery: pF
              } = jF;
              return this.unloading || !pF || FF >= this.nextSendAt
            }));
          if (jF < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - FF)));
          const [pF] = this.attemptQueue.splice(jF, 1);
          pF.isRedelivery && !this.unloading && (this.nextSendAt = FF + 1), pF.run()
        }
      }
      waitForTurn(FF, jF) {
        const pF = Math.min(jF * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((jF => {
          this.waiting.push({
            sequence: FF,
            readyAt: this.options.getNow() + pF,
            resolve: jF
          }), this.waiting.sort(((FF, jF) => FF.readyAt === jF.readyAt ? FF.sequence - jF.sequence : FF.readyAt - jF.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const FF = this.waiting[0],
          jF = FF.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const jF = this.waiting.indexOf(FF);
          jF >= 0 && this.waiting.splice(jF, 1), FF.resolve(!1), this.scheduleNext()
        }), Math.max(0, jF - this.options.getNow()))
      }
    };

    function lv(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if ({}.hasOwnProperty.call(FF, HF)) {
            if (jF.includes(HF)) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.includes(pF) || {}.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function sv(FF) {
      const {
        size: jF,
        concurrency: pF
      } = FF, HF = [];
      let oF = 0;
      const vF = () => {
        if (oF < pF && HF.length) {
          const {
            producer: FF,
            resolve: jF,
            reject: pF
          } = HF.shift();
          oF++, FF().then((FF => {
            oF--, vF(), jF(FF)
          }), (FF => {
            oF--, vF(), pF(FF)
          }))
        }
      };
      return {
        add: FF => {
          if (HF.length + oF >= jF) throw new Error("Task buffer full");
          return new Promise(((jF, pF) => {
            HF.push({
              producer: FF,
              resolve: jF,
              reject: pF
            }), vF()
          }))
        }
      }
    }
    const Zv = ["headers"],
      yv = ["keepalive", "signal"],
      Jv = new Set([408, 425, 429, 500, 502, 503, 504]),
      Rv = new Set([429, 503]);
    let Dv = 0,
      hv = 0;
    var bv = class extends Error {};
    var Ov = class extends Fv {
      constructor(FF) {
        var jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF;
        super(), this.options = FF, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = pp, this.pendingCustomSends = 0, this.getNow = null !== (jF = FF.getNow) && void 0 !== jF ? jF : Date.now, this.requestTimeoutMs = null !== (pF = FF.requestTimeoutMs) && void 0 !== pF ? pF : 1e4, this.compressionEnabled = null !== (HF = FF.requestCompression) && void 0 !== HF && HF && "undefined" !== typeof CompressionStream, FF.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new iv({
          bufferSize: null !== (oF = FF.bufferSize) && void 0 !== oF ? oF : 30,
          concurrency: null !== (vF = FF.concurrency) && void 0 !== vF ? vF : 5,
          retry: {
            maxAttempts: null !== (WF = null === (tF = FF.retry) || void 0 === tF ? void 0 : tF.maxAttempts) && void 0 !== WF ? WF : 3,
            initialBackoffMs: null !== (KF = null !== (zF = null === (CF = FF.retry) || void 0 === CF ? void 0 : CF.initialBackoffMs) && void 0 !== zF ? zF : FF.defaultRateLimitBackoffMs) && void 0 !== KF ? KF : 1e3,
            maxBackoffMs: null !== (qF = null === (gF = FF.retry) || void 0 === gF ? void 0 : gF.maxBackoffMs) && void 0 !== qF ? qF : 3e4,
            backoffMultiplier: null !== (iF = null === (lF = FF.retry) || void 0 === lF ? void 0 : lF.backoffMultiplier) && void 0 !== iF ? iF : 2
          },
          getNow: this.getNow,
          getRandom: null !== (sF = FF.getRandom) && void 0 !== sF ? sF : Math.random,
          onRetry: (FF, jF) => {
            this.logDebug(`Retrying failed request after ${FF}ms. Attempt ${jF}.`)
          }
        }), this.customPromiseBuffer = sv({
          size: null !== (ZF = FF.bufferSize) && void 0 !== ZF ? ZF : 30,
          concurrency: null !== (yF = FF.concurrency) && void 0 !== yF ? yF : 5
        }), this.defaultPromiseBuffer = {
          add: FF => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(FF);
            const jF = this.deliveryQueue.reserve();
            if (!jF) throw new Error("Task buffer full");
            return this.runBufferedTask(jF, FF)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (FF => {
          FF.persisted && this.deliveryQueue.resume()
        })))
      }
      send(FF) {
        var jF = this;
        return SH((function*() {
          const pF = jF.promiseBuffer;
          if (pF !== jF.defaultPromiseBuffer || pF.add !== jF.defaultBufferAdd) {
            jF.pendingCustomSends++;
            try {
              yield pF.add((() => jF.deliver(FF)))
            } catch (HF) {
              jF.logError("Permanent delivery failure", {
                error: HF,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              jF.pendingCustomSends--
            }
          } else yield jF.deliver(FF)
        }))()
      }
      runBufferedTask(FF, jF) {
        return SH((function*() {
          let pF;
          try {
            return yield FF.deliver(SH((function*() {
              return pF = yield jF(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), pF
          } finally {
            FF.release()
          }
        }))()
      }
      deliver(FF) {
        var jF = this;
        return SH((function*() {
          const pF = jF.deliveryQueue.reserve();
          if (pF) try {
            const HF = yield jF.prepareRequest(FF), oF = yield pF.deliver(((FF, pF) => jF.performAttempt(HF, FF, pF)));
            "terminal" === oF.kind && jF.logError("retries-exhausted" === oF.reason ? "Delivery retries exhausted" : "Permanent delivery failure", Cj(Cj({}, oF.failure), {}, {
              reason: oF.reason,
              attempts: oF.attempts,
              elapsedTimeMs: oF.elapsedTimeMs
            }))
          } catch (HF) {
            jF.logError("Permanent delivery failure", {
              error: HF,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            pF.release()
          } else jF.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var FF;
        return [this.options.url].concat(null !== (FF = this.config.ignoreUrls) && void 0 !== FF ? FF : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(FF) {
        var jF = this;
        return SH((function*() {
          var pF, HF;
          const oF = ov(FF),
            vF = null === (pF = oF.meta.session) || void 0 === pF ? void 0 : pF.id,
            WF = JSON.stringify(oF),
            tF = null !== (HF = jF.options.requestOptions) && void 0 !== HF ? HF : {},
            {
              headers: KF = {}
            } = tF,
            zF = lv(tF, Zv),
            {
              keepalive: CF,
              signal: qF
            } = zF,
            gF = lv(zF, yv),
            iF = {};
          for (const [FF, jF] of Object.entries(KF)) iF[FF] = "function" === typeof jF ? yield jF(): jF;
          let lF = WF,
            sF = function(FF) {
              return "undefined" === typeof TextEncoder ? FF.length : (new TextEncoder).encode(FF).byteLength
            }(WF);
          const ZF = {};
          return jF.compressionEnabled && (lF = yield jF.compress(WF), sF = lF.size, ZF["Content-Encoding"] = "gzip"), {
            bodySize: sF,
            sessionId: vF,
            requestInit: Cj({
              method: "POST",
              headers: Cj(Cj(Cj(Cj(Cj({
                "Content-Type": "application/json"
              }, ZF), iF), jF.options.apiKey ? {
                "x-api-key": jF.options.apiKey
              } : {}), vF ? {
                "x-faro-session-id": vF
              } : {}), {}, {
                "Idempotency-Key": yj(20)
              }),
              body: lF
            }, gF)
          }
        }))()
      }
      performAttempt(FF, jF, pF) {
        var HF = this;
        return SH((function*() {
          var oF;
          const vF = null === (oF = HF.options.requestOptions) || void 0 === oF ? void 0 : oF.signal;
          if (null === vF || void 0 === vF ? void 0 : vF.aborted) return {
            kind: "terminal",
            failure: {
              error: vF.reason
            },
            attemptsMade: 0
          };
          let WF = 0;
          try {
            var tF;
            const oF = yield HF.fetchWithKeepaliveFallback(FF.requestInit, FF.bodySize, !!pF || (null === (tF = HF.options.requestOptions) || void 0 === tF ? void 0 : tF.keepalive), jF, (() => WF++));
            if (HF.handleResponse(oF, FF.sessionId), oF.status >= 200 && oF.status < 300) return {
              kind: "success",
              attemptsMade: WF
            };
            const vF = {
              status: oF.status
            };
            return !Jv.has(oF.status) || pF ? {
              kind: "terminal",
              failure: vF,
              attemptsMade: WF
            } : {
              kind: "retry",
              failure: vF,
              attemptsMade: WF,
              retryAfterMs: Rv.has(oF.status) ? HF.getRetryAfterDelayMs(oF) : void 0
            }
          } catch (KF) {
            const FF = {
              error: KF
            };
            return (null === vF || void 0 === vF ? void 0 : vF.aborted) || !HF.isFetchNetworkError(KF) || pF ? {
              kind: "terminal",
              failure: FF,
              attemptsMade: WF
            } : {
              kind: "retry",
              failure: FF,
              attemptsMade: WF
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(FF, jF, pF, HF, oF) {
        var vF = this;
        return SH((function*() {
          const WF = vF.getNow(),
            tF = vF.reserveKeepalive(jF, pF);
          try {
            return yield vF.fetchWithTimeout(Cj(Cj({}, FF), {}, {
              keepalive: tF.keepalive
            }), vF.requestTimeoutMs, oF)
          } catch (zF) {
            var KF;
            if (tF.keepalive && HF > 1 && vF.isFetchNetworkError(zF) && !(zF instanceof bv) && !(null === (KF = vF.options.requestOptions) || void 0 === KF || null === (KF = KF.signal) || void 0 === KF ? void 0 : KF.aborted)) {
              vF.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const jF = vF.requestTimeoutMs - (vF.getNow() - WF);
              return vF.fetchWithTimeout(Cj(Cj({}, FF), {}, {
                keepalive: !1
              }), jF, oF)
            }
            throw zF
          } finally {
            tF.release()
          }
        }))()
      }
      fetchWithTimeout(FF, jF, pF) {
        var HF = this;
        return SH((function*() {
          var oF;
          const vF = null === (oF = HF.options.requestOptions) || void 0 === oF ? void 0 : oF.signal;
          if (HF.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return pF(), fetch(HF.options.url, Cj(Cj({}, FF), {}, {
            signal: vF
          }));
          if (jF <= 0) throw new bv("Request timed out");
          const WF = new AbortController,
            tF = () => WF.abort(null === vF || void 0 === vF ? void 0 : vF.reason);
          null === vF || void 0 === vF || vF.addEventListener("abort", tF, {
            once: !0
          });
          let KF = !1;
          const zF = setTimeout((() => {
            KF = !0, WF.abort()
          }), jF);
          try {
            return pF(), yield fetch(HF.options.url, Cj(Cj({}, FF), {}, {
              signal: WF.signal
            }))
          } catch (CF) {
            if (KF && !(null === vF || void 0 === vF ? void 0 : vF.aborted)) throw new bv("Request timed out");
            throw CF
          } finally {
            clearTimeout(zF), null === vF || void 0 === vF || vF.removeEventListener("abort", tF)
          }
        }))()
      }
      getRetryAfterDelayMs(FF) {
        const jF = FF.headers.get("Retry-After");
        if (!jF) return;
        if (/^\d+$/.test(jF)) {
          const FF = 1e3 * Number(jF);
          return Number.isFinite(FF) ? FF : Number.POSITIVE_INFINITY
        }
        const pF = this.getNow(),
          HF = function(FF, jF) {
            const pF = Wv.exec(FF);
            if (pF) {
              const [, FF, jF, HF, oF, vF, WF, tF] = pF;
              return gv({
                weekday: zv.indexOf(FF),
                day: Number(jF),
                month: qv.indexOf(HF),
                year: Number(oF),
                hour: Number(vF),
                minute: Number(WF),
                second: Number(tF)
              })
            }
            const HF = tv.exec(FF);
            if (HF) {
              const [, FF, pF, WF, tF, KF, zF, CF] = HF, qF = new Date(jF);
              if (Number.isNaN(qF.getTime())) return;
              const gF = qF.getUTCFullYear();
              let iF = 100 * Math.floor(gF / 100) + Number(tF);
              iF < gF && (iF += 100);
              const lF = qv.indexOf(WF),
                sF = {
                  month: lF,
                  day: Number(pF),
                  hour: Number(KF),
                  minute: Number(zF),
                  second: Number(CF),
                  millisecond: 0
                },
                ZF = {
                  month: qF.getUTCMonth(),
                  day: qF.getUTCDate(),
                  hour: qF.getUTCHours(),
                  minute: qF.getUTCMinutes(),
                  second: qF.getUTCSeconds(),
                  millisecond: qF.getUTCMilliseconds()
                };
              return (iF > gF + 50 || iF === gF + 50 && (vF = ZF, ((oF = sF).month - vF.month || oF.day - vF.day || oF.hour - vF.hour || oF.minute - vF.minute || oF.second - vF.second || oF.millisecond - vF.millisecond) > 0)) && (iF -= 100), gv({
                weekday: Cv.indexOf(FF),
                day: Number(pF),
                month: lF,
                year: iF,
                hour: Number(KF),
                minute: Number(zF),
                second: Number(CF)
              })
            }
            var oF, vF;
            const WF = Kv.exec(FF);
            if (!WF) return;
            const [, tF, KF, zF, CF, qF, gF, iF, lF] = WF;
            return gv({
              weekday: zv.indexOf(tF),
              day: Number(null !== zF && void 0 !== zF ? zF : CF),
              month: qv.indexOf(KF),
              year: Number(lF),
              hour: Number(qF),
              minute: Number(gF),
              second: Number(iF)
            })
          }(jF, pF);
        return null == HF ? void 0 : Math.max(0, HF - pF)
      }
      reserveKeepalive(FF, jF) {
        if (!1 === jF || FF > 6e4 || Dv + FF > 6e4 || hv >= 9) return {
          keepalive: !1,
          release: ej
        };
        Dv += FF, hv++;
        let pF = !1;
        return {
          keepalive: !0,
          release: () => {
            pF || (pF = !0, Dv -= FF, hv--)
          }
        }
      }
      handleResponse(FF, jF) {
        202 === FF.status && "invalid" === FF.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), jF), FF.text().catch(ej)
      }
      isFetchNetworkError(FF) {
        return FF instanceof TypeError || FF instanceof bv || FF instanceof DOMException && "AbortError" === FF.name
      }
      compress(FF) {
        return SH((function*() {
          const jF = [],
            pF = new ReadableStream({
              start(jF) {
                jF.enqueue((new TextEncoder).encode(FF)), jF.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: FF,
              value: HF
            } = yield pF.read();
            if (FF) return new Blob(jF);
            jF.push(HF)
          }
        }))()
      }
      extendFaroSession(FF, jF, pF) {
        var HF, oF;
        const vF = FF.sessionTracking;
        if (!(null === vF || void 0 === vF ? void 0 : vF.enabled)) return void jF("Session expired.");
        const {
          fetchUserSession: WF,
          storeUserSession: tF
        } = Uj(vF), KF = null === (HF = this.metas.value.session) || void 0 === HF ? void 0 : HF.id, zF = null === (oF = WF()) || void 0 === oF ? void 0 : oF.sessionId;
        pF && pF === KF && pF === zF ? (Mj({
          fetchUserSession: WF,
          storeUserSession: tF
        })({
          forceSessionExtend: !0
        }), jF("Session expired; created new session.")) : jF("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Yv = () => {
      const FF = window.k6;
      return {
        k6: Cj({
          isK6Browser: !0
        }, (null === FF || void 0 === FF ? void 0 : FF.testRunId) && {
          testRunId: null === FF || void 0 === FF ? void 0 : FF.testRunId
        })
      }
    };
    let Xv, Qv;

    function mv() {
      let {
        generatePageId: FF,
        initialPageMeta: jF
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const pF = location.href;
        return IF(FF) && Xv !== pF && (Xv = pF, Qv = FF(location)), {
          page: Cj(Cj({
            url: pF
          }, Qv ? {
            id: Qv
          } : {}), jF)
        }
      }
    }

    function Iv() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nj,
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const pF = Sj;
      return jF > 0 && (pF.error = jF >= 1 ? function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        FF.error(`${pF.prefix}\n`, ...HF)
      } : ej, pF.warn = jF >= 2 ? function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        FF.warn(`${pF.prefix}\n`, ...HF)
      } : ej, pF.info = jF >= 3 ? function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        FF.info(`${pF.prefix}\n`, ...HF)
      } : ej, pF.debug = jF >= 4 ? function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        FF.debug(`${pF.prefix}\n`, ...HF)
      } : ej), pF
    }
    const Mv = "faro",
      Tv = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Lv = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function xv(FF) {
      var jF, pF, oF, vF, WF, tF;
      const KF = [],
        CF = Iv(FF.unpatchedConsole, FF.internalLoggerLevel);
      FF.transports ? ((FF.url || FF.apiKey) && CF.error('if "transports" is defined, "url" and "apiKey" should not be defined'), KF.push(...FF.transports)) : FF.url ? KF.push(new Ov({
        url: FF.url,
        apiKey: FF.apiKey,
        requestCompression: FF.requestCompression
      })) : CF.error('either "url" or "transports" must be defined');
      const {
        dedupe: qF = !0,
        eventDomain: gF = HF,
        globalObjectKey: iF = Mv,
        instrumentations: lF = Go(),
        internalLoggerLevel: sF = wj,
        isolate: ZF = !1,
        logArgsSerializer: yF = Tp,
        metas: JF = av(FF),
        paused: RF = !1,
        preventGlobalExposure: DF = !1,
        unpatchedConsole: hF = Nj,
        url: bF,
        experimental: OF
      } = FF, YF = lv(FF, Lv), XF = null !== (jF = null === OF || void 0 === OF ? void 0 : OF.trackNavigation) && void 0 !== jF && jF, QF = {
        dataAttributeName: PH(null !== (pF = null === (oF = FF.userActionsInstrumentation) || void 0 === oF ? void 0 : oF.dataAttributeName) && void 0 !== pF ? pF : uH),
        excludeItem: null === (vF = FF.userActionsInstrumentation) || void 0 === vF ? void 0 : vF.excludeItem,
        initialActivityTimeout: NH(null === (WF = FF.userActionsInstrumentation) || void 0 === WF ? void 0 : WF.initialActivityTimeout, 100, (FF => CF.warn(FF)))
      };
      return Cj(Cj({}, YF), {}, {
        batching: Cj(Cj({}, Tv), FF.batching),
        dedupe: qF,
        globalObjectKey: iF,
        instrumentations: fv(lF, FF),
        internalLoggerLevel: sF,
        isolate: ZF,
        logArgsSerializer: yF,
        metas: JF,
        parseStacktrace: sp,
        paused: RF,
        preventGlobalExposure: DF,
        transports: KF,
        unpatchedConsole: hF,
        eventDomain: gF,
        ignoreUrls: [...null !== (tF = FF.ignoreUrls) && void 0 !== tF ? tF : [], ...bF ? [bF] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: Cj(Cj(Cj({}, zF), FF.sessionTracking), Vv({
          trackGeolocation: FF.trackGeolocation,
          sessionTracking: FF.sessionTracking
        })),
        userActionsInstrumentation: QF,
        experimental: {
          trackNavigation: XF
        }
      })
    }

    function fv(FF, jF) {
      let {
        experimental: pF
      } = jF;
      var HF;
      const oF = null !== (HF = null === pF || void 0 === pF ? void 0 : pF.trackNavigation) && void 0 !== HF && HF;
      return FF.filter((FF => !("@grafana/faro-web-sdk:instrumentation-navigation" === FF.name && !oF)))
    }

    function av(FF) {
      var jF, pF, HF;
      const {
        page: oF,
        generatePageId: vF
      } = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.pageTracking) && void 0 !== jF ? jF : {}, WF = [ro, ko, mv({
        generatePageId: vF,
        initialPageMeta: oF
      }), ...null !== (pF = FF.metas) && void 0 !== pF ? pF : [], No];
      return mF(null === (HF = window) || void 0 === HF ? void 0 : HF.k6) ? [...WF, Yv] : WF
    }

    function Vv(FF) {
      let {
        trackGeolocation: jF,
        sessionTracking: pF
      } = FF;
      var HF;
      const oF = {};
      return XF(jF) && (oF.geoLocationTrackingEnabled = jF), wF(oF) ? {} : {
        session: Cj(Cj({}, null !== (HF = null === pF || void 0 === pF ? void 0 : pF.session) && void 0 !== HF ? HF : {}), {}, {
          overrides: oF
        })
      }
    }
    const Ev = new WeakSet;

    function dv(FF) {
      return Ev.add(FF), FF
    }

    function nv(FF, jF) {
      if (FF.capture) return dv(FF.capture(jF));
      const pF = dv(FF.value);
      return null === jF || void 0 === jF || jF(), pF
    }

    function Bv(FF) {
      const jF = `__faroBundleId_${FF}`,
        pF = null === CF || void 0 === CF ? void 0 : CF[jF];
      if ("string" === typeof pF && "" !== pF) return pF;
      const HF = "undefined" !== typeof window ? window[jF] : void 0;
      return "string" === typeof HF && "" !== HF ? HF : void 0
    }

    function Av(FF) {
      var jF, pF;
      const HF = FF.config.app.name,
        oF = HF ? function(FF) {
          return null === CF || void 0 === CF ? void 0 : CF[`__faroGitHash_${FF}`]
        }(HF) : void 0,
        vF = {
          sdk: {
            version: pp,
            name: "faro"
          },
          app: Pj({
            bundleId: HF && Bv(HF)
          }, void 0 !== oF ? {
            gitHash: oF
          } : {})
        },
        WF = null === (jF = FF.config.sessionTracking) || void 0 === jF ? void 0 : jF.session;
      WF && FF.api.setSession(WF), FF.config.app && (vF.app = Pj(Pj({}, FF.config.app), vF.app)), FF.config.user && (vF.user = FF.config.user), FF.config.view && (vF.view = FF.config.view), FF.metas.add(vF, ...null !== (pF = FF.config.metas) && void 0 !== pF ? pF : [])
    }
    var Uv = class {
      constructor(FF, jF) {
        var pF, HF;
        this.signalBuffer = [], this.itemLimit = null !== (pF = null === jF || void 0 === jF ? void 0 : jF.itemLimit) && void 0 !== pF ? pF : 50, this.sendTimeout = null !== (HF = null === jF || void 0 === jF ? void 0 : jF.sendTimeout) && void 0 !== HF ? HF : 250, this.paused = (null === jF || void 0 === jF ? void 0 : jF.paused) || !1, this.sendFn = FF, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(FF) {
        this.paused || (this.signalBuffer.push(FF), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(FF) {
        const jF = new Map;
        return FF.forEach((FF => {
          const pF = JSON.stringify(FF.meta);
          let HF = jF.get(pF);
          HF = void 0 === HF ? [FF] : [...HF, FF], jF.set(pF, HF)
        })), Array.from(jF.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const FF = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(FF).forEach(this.sendFn)
        } catch (jF) {
          throw this.signalBuffer = [...FF, ...this.signalBuffer], this.trimBufferToLimit(), jF
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function ev(FF, jF, pF, HF) {
      var oF;
      jF.debug("Initializing transports");
      const vF = [];
      let WF = [];
      const tF = FF => {
        let jF = FF;
        for (const HF of WF) {
          const FF = jF.map(HF).filter(Boolean);
          if (0 === FF.length) return [];
          jF = Gv(FF, pF)
        }
        return jF
      };
      let KF;
      (null === (oF = pF.batching) || void 0 === oF ? void 0 : oF.enabled) && (KF = new Uv((FF => {
        const pF = tF(FF);
        if (0 !== pF.length)
          for (const HF of vF) jF.debug(`Transporting item using ${HF.name}\n`, pF), HF.isBatched() && HF.send(pF)
      }), {
        sendTimeout: pF.batching.sendTimeout,
        itemLimit: pF.batching.itemLimit,
        paused: pF.paused
      }));
      return {
        add: function() {
          jF.debug("Adding transports");
          for (var oF = arguments.length, WF = new Array(oF), tF = 0; tF < oF; tF++) WF[tF] = arguments[tF];
          WF.forEach((oF => {
            jF.debug(`Adding "${oF.name}" transport`), vF.some((FF => FF === oF)) ? jF.warn(`Transport ${oF.name} is already added`) : (oF.unpatchedConsole = FF, oF.internalLogger = jF, oF.config = pF, oF.metas = HF, vF.push(oF))
          }))
        },
        addBeforeSendHooks: function() {
          jF.debug("Adding beforeSendHooks\n", WF);
          for (var FF = arguments.length, pF = new Array(FF), HF = 0; HF < FF; HF++) pF[HF] = arguments[HF];
          pF.forEach((FF => {
            FF && WF.push(FF)
          }))
        },
        getBeforeSendHooks: () => [...WF],
        execute: FF => {
          var oF;
          if (!pF.paused && Bj(HF).shouldCapture()) {
            if (qF = FF.meta, !Ev.has(qF)) {
              var WF, zF, CF;
              const jF = null === (WF = HF.value.session) || void 0 === WF ? void 0 : WF.id,
                oF = nv(HF);
              if (pF.paused) return;
              const vF = Pj({}, FF.meta);
              (null === (zF = vF.session) || void 0 === zF ? void 0 : zF.id) === jF && (null === (CF = oF.session) || void 0 === CF ? void 0 : CF.id) !== jF && (void 0 === oF.session ? delete vF.session : vF.session = oF.session), FF = Pj(Pj({}, FF), {}, {
                meta: dv(vF)
              })
            }
            var qF;
            (null === (oF = pF.batching) || void 0 === oF ? void 0 : oF.enabled) && (null === KF || void 0 === KF || KF.addItem(FF)), (FF => {
              var HF;
              if ((null === (HF = pF.batching) || void 0 === HF ? void 0 : HF.enabled) && vF.every((FF => FF.isBatched()))) return;
              const [oF] = tF([FF]);
              if (void 0 !== oF)
                for (const tF of vF) {
                  var WF;
                  jF.debug(`Transporting item using ${tF.name}\n`, oF), tF.isBatched() ? (null === (WF = pF.batching) || void 0 === WF ? void 0 : WF.enabled) || tF.send([oF]) : tF.send(oF)
                }
            })(FF)
          }
        },
        isPaused: () => pF.paused,
        pause: () => {
          jF.debug("Pausing transports"), null === KF || void 0 === KF || KF.pause(), pF.paused = !0
        },
        remove: function() {
          jF.debug("Removing transports");
          for (var FF = arguments.length, pF = new Array(FF), HF = 0; HF < FF; HF++) pF[HF] = arguments[HF];
          pF.forEach((FF => {
            jF.debug(`Removing "${FF.name}" transport`);
            const pF = vF.indexOf(FF); - 1 !== pF ? vF.splice(pF, 1) : jF.warn(`Transport "${FF.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var FF = arguments.length, pF = new Array(FF), HF = 0; HF < FF; HF++) pF[HF] = arguments[HF];
          jF.debug("Removing beforeSendHooks"), WF = WF.filter((FF => !pF.includes(FF)))
        },
        get transports() {
          return [...vF]
        },
        unpause: () => {
          jF.debug("Unpausing transports"), null === KF || void 0 === KF || KF.start(), pF.paused = !1
        }
      }
    }

    function Gv(FF, jF) {
      if (jF.preserveOriginalError)
        for (const pF of FF) "exception" === pF.type && delete pF.payload.originalError;
      return FF
    }
    let Sv = Nj;

    function wv(FF) {
      var jF;
      return Sv = null !== (jF = FF.unpatchedConsole) && void 0 !== jF ? jF : Sv, Sv
    }
    let cv, uv = Sj;

    function rv(FF, jF) {
      return uv = Iv(FF, jF.internalLoggerLevel), uv
    }

    function kv(FF) {
      let {
        internalLogger: jF,
        config: pF,
        metas: HF,
        transports: oF,
        tracesApi: vF,
        userActionsApi: WF
      } = FF;
      var tF;
      jF.debug("Initializing exceptions API");
      let KF = null;
      cv = null !== (tF = pF.parseStacktrace) && void 0 !== tF ? tF : cv;
      const zF = FF => {
          jF.debug("Changing stacktrace parser"), cv = null !== FF && void 0 !== FF ? FF : cv
        },
        {
          ignoreErrors: CF = [],
          preserveOriginalError: qF
        } = pF;
      return zF(pF.parseStacktrace), {
        changeStacktraceParser: zF,
        getStacktraceParser: () => cv,
        pushError: function(FF) {
          let {
            skipDedupe: tF,
            stackFrames: zF,
            type: gF,
            context: iF,
            spanContext: lF,
            timestampOverwriteMs: sF,
            originalError: ZF,
            fingerprint: yF,
            fatal: JF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(FF, jF) {
              const {
                message: pF,
                name: HF,
                stack: oF
              } = jF;
              return vF = FF, WF = pF + " " + HF + " " + oF, vF.some((FF => bF(FF) ? WF.includes(FF) : !!WF.match(FF)));
              var vF, WF
            }(CF, null !== ZF && void 0 !== ZF ? ZF : FF)) try {
            var RF, DF;
            if (!Bj(HF).shouldCapture()) return;
            const CF = Vj(Pj(Pj({}, function(FF) {
                let jF = FF.cause;
                EF(jF) ? jF = FF.cause.toString() : null !== jF && (mF(FF.cause) || MF(FF.cause)) ? jF = aj(FF.cause) : null != jF && (jF = FF.cause.toString());
                return null == jF ? {} : {
                  cause: jF
                }
              }(null !== ZF && void 0 !== ZF ? ZF : FF)), null !== iF && void 0 !== iF ? iF : {})),
              bF = Pj(Pj(Pj(Pj({
                type: gF || FF.name || "Error",
                value: FF.message,
                timestamp: sF ? sj(sF) : lj(),
                trace: lF ? {
                  trace_id: lF.traceId,
                  span_id: lF.spanId
                } : vF.getTraceContext()
              }, wF(CF) ? {} : {
                context: CF
              }), qF ? {
                originalError: ZF
              } : {}), yF ? {
                fingerprint: yF
              } : {}), void 0 !== JF ? {
                fatal: JF
              } : {});
            zF = null !== (RF = zF) && void 0 !== RF ? RF : FF.stack ? null === cv || void 0 === cv ? void 0 : cv(FF).frames : void 0, (null === zF || void 0 === zF ? void 0 : zF.length) && (bF.stacktrace = {
              frames: zF
            });
            const OF = {
              type: bF.type,
              value: bF.value,
              stacktrace: bF.stacktrace,
              context: bF.context,
              fingerprint: bF.fingerprint,
              fatal: null !== (DF = bF.fatal) && void 0 !== DF && DF
            };
            if (!tF && pF.dedupe && !hF(KF) && Jj(OF, KF)) return void jF.debug("Skipping error push because it is the same as the last one\n", bF);
            const YF = KF,
              XF = nv(HF);
            if (KF !== YF && !tF && pF.dedupe && Jj(OF, KF)) return;
            KF = OF;
            const QF = {
              meta: XF,
              payload: bF,
              type: "exception"
            };
            jF.debug("Pushing exception\n", QF), Yo(WF.getActiveUserAction(), QF) || oF.execute(QF)
          } catch (OF) {
            jF.error("Error pushing event", OF)
          }
        }
      }
    }

    function Pv(FF, jF, pF, HF, oF) {
      jF.debug("Initializing API");
      let vF = null;
      const WF = function(FF) {
          let {
            transports: jF,
            internalLogger: pF,
            config: HF,
            pushEvent: oF
          } = FF;
          var vF;
          const WF = null === (vF = HF.userActionsInstrumentation) || void 0 === vF ? void 0 : vF.excludeItem;
          let tF;
          const KF = () => tF;
          return {
            startUserAction: (FF, HF, vF) => {
              if (void 0 === KF()) {
                const pF = new bo({
                  name: FF,
                  transports: jF,
                  attributes: HF,
                  trigger: (null === vF || void 0 === vF ? void 0 : vF.triggerName) || "faroApiCall",
                  importance: (null === vF || void 0 === vF ? void 0 : vF.importance) || Do.Normal,
                  trackUserActionsExcludeItem: WF,
                  pushEvent: oF
                });
                return pF.filter((FF => [3, 2].includes(FF))).first().subscribe((() => {
                  tF = void 0
                })), Oo.notify({
                  type: Ro,
                  userAction: pF,
                  initialActivityTimeout: null === vF || void 0 === vF ? void 0 : vF.initialActivityTimeout
                }), tF = pF, tF
              }
              pF.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: KF
          }
        }({
          transports: oF,
          config: pF,
          internalLogger: jF,
          pushEvent: (FF, pF, HF, oF) => {
            vF ? vF(FF, pF, HF, oF) : jF.warn("pushEventImpl is not initialized. Event dropped:", {
              name: FF,
              attributes: pF,
              domain: HF,
              options: oF
            })
          }
        }),
        tF = function(FF, jF, pF, HF, oF) {
          let vF;
          return jF.debug("Initializing traces API"), {
            getOTEL: () => vF,
            getTraceContext: () => {
              const FF = null === vF || void 0 === vF ? void 0 : vF.trace.getSpanContext(vF.context.active());
              return FF ? {
                trace_id: FF.traceId,
                span_id: FF.spanId
              } : void 0
            },
            initOTEL: (FF, pF) => {
              jF.debug("Initializing OpenTelemetry"), vF = {
                trace: FF,
                context: pF
              }
            },
            isOTELInitialized: () => !!vF,
            pushTraces: FF => {
              try {
                if (!Bj(HF).shouldCapture()) return;
                const pF = {
                  type: "trace",
                  payload: FF,
                  meta: nv(HF)
                };
                jF.debug("Pushing trace\n", pF), oF.execute(pF)
              } catch (pF) {
                jF.error("Error pushing trace\n", pF)
              }
            }
          }
        }(0, jF, 0, HF, oF),
        KF = {
          unpatchedConsole: FF,
          internalLogger: jF,
          userActionsApi: WF,
          config: pF,
          metas: HF,
          transports: oF,
          tracesApi: tF
        },
        zF = function(FF) {
          let {
            internalLogger: jF,
            config: pF,
            metas: HF,
            transports: oF,
            tracesApi: vF,
            userActionsApi: WF
          } = FF, tF = null;
          return {
            pushEvent: function(FF, KF, zF) {
              let {
                skipDedupe: CF,
                spanContext: qF,
                timestampOverwriteMs: gF,
                customPayloadTransformer: iF = FF => FF
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Bj(HF).shouldCapture()) return;
                const lF = Vj(KF),
                  sF = iF({
                    name: FF,
                    domain: null !== zF && void 0 !== zF ? zF : pF.eventDomain,
                    attributes: wF(lF) ? void 0 : lF,
                    timestamp: gF ? sj(gF) : lj(),
                    trace: qF ? {
                      trace_id: qF.traceId,
                      span_id: qF.spanId
                    } : vF.getTraceContext()
                  }),
                  ZF = {
                    name: sF.name,
                    attributes: sF.attributes,
                    domain: sF.domain
                  };
                if (!CF && pF.dedupe && !hF(tF) && Jj(ZF, tF)) return void jF.debug("Skipping event push because it is the same as the last one\n", sF);
                const yF = tF,
                  JF = nv(HF);
                if (tF !== yF && !CF && pF.dedupe && Jj(ZF, tF)) return;
                tF = ZF;
                const RF = {
                  meta: JF,
                  payload: sF,
                  type: "event"
                };
                jF.debug("Pushing event\n", RF), Yo(WF.getActiveUserAction(), RF) || oF.execute(RF)
              } catch (lF) {
                jF.error("Error pushing event", lF)
              }
            }
          }
        }(KF);
      return vF = zF.pushEvent, Pj(Pj(Pj(Pj(Pj(Pj(Pj({}, tF), kv(KF)), function(FF) {
        let jF, pF, HF, oF, {
          internalLogger: vF,
          metas: WF
        } = FF;
        vF.debug("Initializing meta API");
        const tF = FF => {
            pF && WF.remove(pF), pF = {
              user: FF
            }, WF.add(pF)
          },
          KF = (FF, pF) => {
            var HF;
            const oF = null === pF || void 0 === pF ? void 0 : pF.overrides,
              vF = oF ? {
                overrides: Pj(Pj({}, null === jF || void 0 === jF || null === (HF = jF.session) || void 0 === HF ? void 0 : HF.overrides), oF)
              } : {};
            jF && WF.remove(jF), jF = {
              session: Pj(Pj({}, wF(FF) ? void 0 : FF), vF)
            }, WF.add(jF)
          },
          zF = (FF, jF) => {
            Bj(WF).notifySessionUpdate({
              type: "replace",
              session: FF,
              overrides: null === jF || void 0 === jF ? void 0 : jF.overrides
            }), KF(FF, jF)
          },
          CF = () => WF.value.session,
          qF = () => WF.value.page;
        return {
          setUser: tF,
          resetUser: tF,
          setSession: zF,
          resetSession: zF,
          getSession: CF,
          setView: (FF, jF) => {
            var pF;
            if ((null === jF || void 0 === jF ? void 0 : jF.overrides) && (Bj(WF).notifySessionUpdate({
                type: "overrides",
                overrides: jF.overrides
              }), KF(CF(), {
                overrides: jF.overrides
              })), (null === HF || void 0 === HF || null === (pF = HF.view) || void 0 === pF ? void 0 : pF.name) === (null === FF || void 0 === FF ? void 0 : FF.name)) return;
            const oF = HF;
            HF = {
              view: FF
            }, WF.add(HF), oF && WF.remove(oF)
          },
          getView: () => WF.value.view,
          setPage: FF => {
            var jF;
            const pF = bF(FF) ? Pj(Pj({}, null !== (jF = null === oF || void 0 === oF ? void 0 : oF.page) && void 0 !== jF ? jF : qF()), {}, {
              id: FF
            }) : FF;
            oF && WF.remove(oF), oF = {
              page: pF
            }, WF.add(oF)
          },
          getPage: qF
        }
      }(KF)), function(FF) {
        let {
          internalLogger: jF,
          config: pF,
          metas: HF,
          transports: oF,
          tracesApi: vF,
          userActionsApi: WF
        } = FF;
        var tF;
        jF.debug("Initializing logs API");
        let KF = null;
        const zF = null !== (tF = pF.logArgsSerializer) && void 0 !== tF ? tF : Tp;
        return {
          pushLog: function(FF) {
            let {
              context: tF,
              level: CF,
              skipDedupe: qF,
              spanContext: gF,
              timestampOverwriteMs: iF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Bj(HF).shouldCapture()) return;
              const lF = Vj(tF),
                sF = {
                  message: zF(FF),
                  level: null !== CF && void 0 !== CF ? CF : "log",
                  context: wF(lF) ? void 0 : lF,
                  timestamp: iF ? sj(iF) : lj(),
                  trace: gF ? {
                    trace_id: gF.traceId,
                    span_id: gF.spanId
                  } : vF.getTraceContext()
                },
                ZF = {
                  message: sF.message,
                  level: sF.level,
                  context: sF.context
                };
              if (!qF && pF.dedupe && !hF(KF) && Jj(ZF, KF)) return void jF.debug("Skipping log push because it is the same as the last one\n", sF);
              const yF = KF,
                JF = nv(HF);
              if (KF !== yF && !qF && pF.dedupe && Jj(ZF, KF)) return;
              KF = ZF;
              const RF = {
                type: "log",
                payload: sF,
                meta: JF
              };
              jF.debug("Pushing log\n", RF), Yo(WF.getActiveUserAction(), RF) || oF.execute(RF)
            } catch (lF) {
              jF.error("Error pushing log\n", lF)
            }
          }
        }
      }(KF)), function(FF) {
        let {
          internalLogger: jF,
          config: pF,
          metas: HF,
          transports: oF,
          tracesApi: vF,
          userActionsApi: WF
        } = FF;
        jF.debug("Initializing measurements API");
        let tF = null;
        return {
          pushMeasurement: function(FF) {
            let {
              skipDedupe: KF,
              context: zF,
              spanContext: CF,
              timestampOverwriteMs: qF
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Bj(HF).shouldCapture()) return;
              const gF = Vj(zF),
                iF = Pj(Pj({}, FF), {}, {
                  trace: CF ? {
                    trace_id: CF.traceId,
                    span_id: CF.spanId
                  } : vF.getTraceContext(),
                  timestamp: qF ? sj(qF) : lj(),
                  context: wF(gF) ? void 0 : gF
                }),
                lF = {
                  type: iF.type,
                  values: iF.values,
                  context: iF.context
                };
              if (!KF && pF.dedupe && !hF(tF) && Jj(lF, tF)) return void jF.debug("Skipping measurement push because it is the same as the last one\n", iF);
              const sF = tF,
                ZF = nv(HF);
              if (tF !== sF && !KF && pF.dedupe && Jj(lF, tF)) return;
              tF = lF;
              const yF = {
                type: "measurement",
                payload: iF,
                meta: ZF
              };
              jF.debug("Pushing measurement\n", yF), Yo(WF.getActiveUserAction(), yF) || oF.execute(yF)
            } catch (gF) {
              jF.error("Error pushing measurement\n", gF)
            }
          }
        }
      }(KF)), zF), WF)
    }

    function Nv(FF) {
      const jF = wv(FF),
        pF = rv(jF, FF);
      if (lF() && !FF.isolate) return void pF.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      pF.debug("Initializing");
      const HF = function(FF, jF) {
          let pF, HF = [],
            oF = [],
            vF = [],
            WF = 0,
            tF = 0;
          const KF = () => HF.reduce(((FF, jF) => Object.assign(FF, IF(jF) ? jF() : jF)), {}),
            zF = () => {
              if (oF.length) {
                const FF = KF();
                oF.forEach((jF => jF(FF)))
              }
            };
          return {
            add: function() {
              for (var FF = arguments.length, pF = new Array(FF), oF = 0; oF < FF; oF++) pF[oF] = arguments[oF];
              jF.debug("Adding metas\n", pF), HF.push(...pF), zF()
            },
            remove: function() {
              for (var FF = arguments.length, pF = new Array(FF), oF = 0; oF < FF; oF++) pF[oF] = arguments[oF];
              jF.debug("Removing metas\n", pF), HF = HF.filter((FF => !pF.includes(FF))), zF()
            },
            addListener: FF => {
              jF.debug("Adding metas listener\n", FF), oF.push(FF)
            },
            removeListener: FF => {
              jF.debug("Removing metas listener\n", FF), oF = oF.filter((jF => jF !== FF))
            },
            capture: FF => {
              var jF;
              const HF = void 0 !== pF,
                oF = null !== (jF = pF) && void 0 !== jF ? jF : vF;
              HF || (pF = oF, WF = 0, tF = oF.length);
              try {
                for (; WF < tF;) {
                  const FF = oF[WF++];
                  null === FF || void 0 === FF || FF()
                }
                const jF = dv(KF());
                return null === FF || void 0 === FF || FF(), jF
              } finally {
                HF || (pF = void 0)
              }
            },
            addCaptureListener: FF => {
              vF.push(FF)
            },
            removeCaptureListener: FF => {
              vF = vF.filter((jF => jF !== FF))
            },
            get value() {
              return KF()
            }
          }
        }(0, pF),
        oF = ev(jF, pF, FF, HF),
        vF = Pv(jF, pF, FF, HF, oF),
        WF = function(FF, jF, pF, HF, oF, vF) {
          jF.debug("Initializing instrumentations");
          const WF = [];
          return {
            add: function() {
              jF.debug("Adding instrumentations");
              for (var tF = arguments.length, KF = new Array(tF), zF = 0; zF < tF; zF++) KF[zF] = arguments[zF];
              KF.forEach((tF => {
                jF.debug(`Adding "${tF.name}" instrumentation`), WF.some((FF => FF.name === tF.name)) ? jF.warn(`Instrumentation ${tF.name} is already added`) : (tF.unpatchedConsole = FF, tF.internalLogger = jF, tF.config = pF, tF.metas = HF, tF.transports = oF, tF.api = vF, WF.push(tF), tF.initialize())
              }))
            },
            get instrumentations() {
              return [...WF]
            },
            remove: function() {
              jF.debug("Removing instrumentations");
              for (var FF = arguments.length, pF = new Array(FF), HF = 0; HF < FF; HF++) pF[HF] = arguments[HF];
              pF.forEach((FF => {
                var pF, HF;
                jF.debug(`Removing "${FF.name}" instrumentation`);
                const oF = WF.reduce(((jF, pF, HF) => null === jF && pF.name === FF.name ? HF : null), null);
                null !== oF ? (null === (pF = (HF = WF[oF]).destroy) || void 0 === pF || pF.call(HF), WF.splice(oF, 1)) : jF.warn(`Instrumentation "${FF.name}" is not added`)
              }))
            }
          }
        }(jF, pF, FF, HF, oF, vF),
        tF = ZF(jF, pF, FF, HF, oF, vF, WF);
      return Av(tF),
        function(FF) {
          FF.transports.add(...FF.config.transports), FF.transports.addBeforeSendHooks(FF.config.beforeSend)
        }(tF),
        function(FF) {
          FF.instrumentations.add(...FF.config.instrumentations)
        }(tF), tF
    }

    function FW(FF) {
      const jF = xv(FF);
      if (jF) return Nv(jF)
    }
  },
  8023: function(FF, jF, pF) {
    var HF;
    ! function(oF, vF) {
      var WF = "function",
        tF = "undefined",
        KF = "object",
        zF = "string",
        CF = "major",
        qF = "model",
        gF = "name",
        iF = "type",
        lF = "vendor",
        sF = "version",
        ZF = "architecture",
        yF = "console",
        JF = "mobile",
        RF = "tablet",
        DF = "smarttv",
        hF = "wearable",
        bF = "embedded",
        OF = "Amazon",
        YF = "Apple",
        XF = "ASUS",
        QF = "BlackBerry",
        mF = "Browser",
        IF = "Chrome",
        MF = "Firefox",
        TF = "Google",
        LF = "Honor",
        xF = "Huawei",
        fF = "LG",
        aF = "Microsoft",
        VF = "Motorola",
        EF = "Nvidia",
        dF = "OnePlus",
        nF = "Opera",
        BF = "OPPO",
        AF = "Samsung",
        UF = "Sharp",
        eF = "Sony",
        GF = "Xiaomi",
        SF = "Zebra",
        wF = "Facebook",
        cF = "Chromium OS",
        uF = "Mac OS",
        rF = " Browser",
        kF = function(FF) {
          for (var jF = {}, pF = 0; pF < FF.length; pF++) jF[FF[pF].toUpperCase()] = FF[pF];
          return jF
        },
        PF = function(FF, jF) {
          return typeof FF === zF && -1 !== NF(jF).indexOf(NF(FF))
        },
        NF = function(FF) {
          return FF.toLowerCase()
        },
        Fj = function(FF, jF) {
          if (typeof FF === zF) return FF = FF.replace(/^\s\s*/, ""), typeof jF === tF ? FF : FF.substring(0, 500)
        },
        jj = function(FF, jF) {
          for (var pF, HF, oF, tF, zF, CF, qF = 0; qF < jF.length && !zF;) {
            var gF = jF[qF],
              iF = jF[qF + 1];
            for (pF = HF = 0; pF < gF.length && !zF && gF[pF];)
              if (zF = gF[pF++].exec(FF))
                for (oF = 0; oF < iF.length; oF++) CF = zF[++HF], typeof(tF = iF[oF]) === KF && tF.length > 0 ? 2 === tF.length ? typeof tF[1] == WF ? this[tF[0]] = tF[1].call(this, CF) : this[tF[0]] = tF[1] : 3 === tF.length ? typeof tF[1] !== WF || tF[1].exec && tF[1].test ? this[tF[0]] = CF ? CF.replace(tF[1], tF[2]) : vF : this[tF[0]] = CF ? tF[1].call(this, CF, tF[2]) : vF : 4 === tF.length && (this[tF[0]] = CF ? tF[3].call(this, CF.replace(tF[1], tF[2])) : vF) : this[tF] = CF || vF;
            qF += 2
          }
        },
        pj = function(FF, jF) {
          for (var pF in jF)
            if (typeof jF[pF] === KF && jF[pF].length > 0) {
              for (var HF = 0; HF < jF[pF].length; HF++)
                if (PF(jF[pF][HF], FF)) return "?" === pF ? vF : pF
            } else if (PF(jF[pF], FF)) return "?" === pF ? vF : pF;
          return jF.hasOwnProperty("*") ? jF["*"] : FF
        },
        Hj = {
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
        oj = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [sF, [gF, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [sF, [gF, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [gF, sF],
            [/opios[\/ ]+([\w\.]+)/i],
            [sF, [gF, nF + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [sF, [gF, nF + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [sF, [gF, nF]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [sF, [gF, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [sF, [gF, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [gF, sF],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [sF, [gF, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [sF, [gF, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [sF, [gF, "UC" + mF]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [sF, [gF, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [sF, [gF, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [sF, [gF, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [sF, [gF, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [sF, [gF, "Smart Lenovo " + mF]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [gF, /(.+)/, "$1 Secure " + mF], sF
            ],
            [/\bfocus\/([\w\.]+)/i],
            [sF, [gF, MF + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [sF, [gF, nF + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [sF, [gF, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [sF, [gF, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [sF, [gF, nF + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [sF, [gF, "MIUI" + rF]],
            [/fxios\/([\w\.-]+)/i],
            [sF, [gF, MF]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [sF, [gF, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [gF, /(.+)/, "$1Browser"], sF
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [gF, /(.+)/, "$1" + rF], sF
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [sF, [gF, AF + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [sF, [gF, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [gF, "Sogou Mobile"], sF
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [gF, sF],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [gF],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [sF, gF],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [gF, wF], sF
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [gF, sF],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [sF, [gF, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [sF, [gF, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [sF, [gF, IF + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [gF, IF + " WebView"], sF
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [sF, [gF, "Android " + mF]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [gF, sF],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [sF, [gF, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [sF, gF],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [gF, [sF, pj, {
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
            [gF, sF],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [gF, "Netscape"], sF
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [gF, sF],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [sF, [gF, MF + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [gF, [sF, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [gF, [sF, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [ZF, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [ZF, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [ZF, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [ZF, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [ZF, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [ZF, /ower/, "", NF]
            ],
            [/ sun4\w[;\)]/i],
            [
              [ZF, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [ZF, NF]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [qF, [lF, AF],
              [iF, RF]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [qF, [lF, AF],
              [iF, JF]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [qF, [lF, YF],
              [iF, JF]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [qF, [lF, YF],
              [iF, RF]
            ],
            [/(macintosh);/i],
            [qF, [lF, YF]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [qF, [lF, UF],
              [iF, JF]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [qF, [lF, LF],
              [iF, RF]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [qF, [lF, LF],
              [iF, JF]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [qF, [lF, xF],
              [iF, RF]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [qF, [lF, xF],
              [iF, JF]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [qF, /_/g, " "],
              [lF, GF],
              [iF, RF]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [qF, /_/g, " "],
              [lF, GF],
              [iF, JF]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [qF, [lF, BF],
              [iF, JF]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [qF, [lF, pj, {
                OnePlus: ["304", "403", "203"],
                "*": BF
              }],
              [iF, RF]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [qF, [lF, "Vivo"],
              [iF, JF]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [qF, [lF, "Realme"],
              [iF, JF]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [qF, [lF, VF],
              [iF, JF]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [qF, [lF, VF],
              [iF, RF]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [qF, [lF, fF],
              [iF, RF]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [qF, [lF, fF],
              [iF, JF]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [qF, [lF, "Lenovo"],
              [iF, RF]
            ],
            [/(nokia) (t[12][01])/i],
            [lF, qF, [iF, RF]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [qF, /_/g, " "],
              [iF, JF],
              [lF, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [qF, [lF, TF],
              [iF, RF]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [qF, [lF, TF],
              [iF, JF]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [qF, [lF, eF],
              [iF, JF]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [qF, "Xperia Tablet"],
              [lF, eF],
              [iF, RF]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [qF, [lF, dF],
              [iF, JF]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [qF, [lF, OF],
              [iF, RF]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [qF, /(.+)/g, "Fire Phone $1"],
              [lF, OF],
              [iF, JF]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [qF, lF, [iF, RF]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [qF, [lF, QF],
              [iF, JF]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [qF, [lF, XF],
              [iF, RF]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [qF, [lF, XF],
              [iF, JF]
            ],
            [/(nexus 9)/i],
            [qF, [lF, "HTC"],
              [iF, RF]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [lF, [qF, /_/g, " "],
              [iF, JF]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [qF, [lF, "TCL"],
              [iF, RF]
            ],
            [/(itel) ((\w+))/i],
            [
              [lF, NF], qF, [iF, pj, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [qF, [lF, "Acer"],
              [iF, RF]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [qF, [lF, "Meizu"],
              [iF, JF]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [qF, [lF, "Ulefone"],
              [iF, JF]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [qF, [lF, "Energizer"],
              [iF, JF]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [qF, [lF, "Cat"],
              [iF, JF]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [qF, [lF, "Smartfren"],
              [iF, JF]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [qF, [lF, "Nothing"],
              [iF, JF]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [qF, [lF, "Archos"],
              [iF, RF]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [qF, [lF, "Archos"],
              [iF, JF]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [lF, qF, [iF, RF]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [lF, qF, [iF, JF]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [lF, qF, [iF, RF]],
            [/(surface duo)/i],
            [qF, [lF, aF],
              [iF, RF]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [qF, [lF, "Fairphone"],
              [iF, JF]
            ],
            [/(u304aa)/i],
            [qF, [lF, "AT&T"],
              [iF, JF]
            ],
            [/\bsie-(\w*)/i],
            [qF, [lF, "Siemens"],
              [iF, JF]
            ],
            [/\b(rct\w+) b/i],
            [qF, [lF, "RCA"],
              [iF, RF]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [qF, [lF, "Dell"],
              [iF, RF]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [qF, [lF, "Verizon"],
              [iF, RF]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [qF, [lF, "Barnes & Noble"],
              [iF, RF]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [qF, [lF, "NuVision"],
              [iF, RF]
            ],
            [/\b(k88) b/i],
            [qF, [lF, "ZTE"],
              [iF, RF]
            ],
            [/\b(nx\d{3}j) b/i],
            [qF, [lF, "ZTE"],
              [iF, JF]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [qF, [lF, "Swiss"],
              [iF, JF]
            ],
            [/\b(zur\d{3}) b/i],
            [qF, [lF, "Swiss"],
              [iF, RF]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [qF, [lF, "Zeki"],
              [iF, RF]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [lF, "Dragon Touch"], qF, [iF, RF]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [qF, [lF, "Insignia"],
              [iF, RF]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [qF, [lF, "NextBook"],
              [iF, RF]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [lF, "Voice"], qF, [iF, JF]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [lF, "LvTel"], qF, [iF, JF]
            ],
            [/\b(ph-1) /i],
            [qF, [lF, "Essential"],
              [iF, JF]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [qF, [lF, "Envizen"],
              [iF, RF]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [qF, [lF, "MachSpeed"],
              [iF, RF]
            ],
            [/\btu_(1491) b/i],
            [qF, [lF, "Rotor"],
              [iF, RF]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [qF, [lF, EF],
              [iF, RF]
            ],
            [/(sprint) (\w+)/i],
            [lF, qF, [iF, JF]],
            [/(kin\.[onetw]{3})/i],
            [
              [qF, /\./g, " "],
              [lF, aF],
              [iF, JF]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [qF, [lF, SF],
              [iF, RF]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [qF, [lF, SF],
              [iF, JF]
            ],
            [/smart-tv.+(samsung)/i],
            [lF, [iF, DF]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [qF, /^/, "SmartTV"],
              [lF, AF],
              [iF, DF]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [lF, fF],
              [iF, DF]
            ],
            [/(apple) ?tv/i],
            [lF, [qF, YF + " TV"],
              [iF, DF]
            ],
            [/crkey/i],
            [
              [qF, IF + "cast"],
              [lF, TF],
              [iF, DF]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [qF, [lF, OF],
              [iF, DF]
            ],
            [/(shield \w+ tv)/i],
            [qF, [lF, EF],
              [iF, DF]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [qF, [lF, UF],
              [iF, DF]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [qF, [lF, eF],
              [iF, DF]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [qF, [lF, GF],
              [iF, DF]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [lF, qF, [iF, DF]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [lF, Fj],
              [qF, Fj],
              [iF, DF]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [qF, [iF, DF]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [iF, DF]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [lF, qF, [iF, yF]],
            [/droid.+; (shield)( bui|\))/i],
            [qF, [lF, EF],
              [iF, yF]
            ],
            [/(playstation \w+)/i],
            [qF, [lF, eF],
              [iF, yF]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [qF, [lF, aF],
              [iF, yF]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [qF, [lF, AF],
              [iF, hF]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [lF, qF, [iF, hF]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [qF, [lF, BF],
              [iF, hF]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [qF, [lF, YF],
              [iF, hF]
            ],
            [/(opwwe\d{3})/i],
            [qF, [lF, dF],
              [iF, hF]
            ],
            [/(moto 360)/i],
            [qF, [lF, VF],
              [iF, hF]
            ],
            [/(smartwatch 3)/i],
            [qF, [lF, eF],
              [iF, hF]
            ],
            [/(g watch r)/i],
            [qF, [lF, fF],
              [iF, hF]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [qF, [lF, SF],
              [iF, hF]
            ],
            [/droid.+; (glass) \d/i],
            [qF, [lF, TF],
              [iF, hF]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [lF, qF, [iF, hF]],
            [/; (quest( \d| pro)?)/i],
            [qF, [lF, wF],
              [iF, hF]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [lF, [iF, bF]],
            [/(aeobc)\b/i],
            [qF, [lF, OF],
              [iF, bF]
            ],
            [/(homepod).+mac os/i],
            [qF, [lF, YF],
              [iF, bF]
            ],
            [/windows iot/i],
            [
              [iF, bF]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [qF, [iF, JF]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [qF, [iF, RF]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [iF, RF]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [iF, JF]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [qF, [lF, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [sF, [gF, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [gF, sF],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [sF, [gF, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [gF, sF],
            [/ladybird\//i],
            [
              [gF, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [sF, gF]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [gF, sF],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [gF, [sF, pj, Hj]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [sF, pj, Hj],
              [gF, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [sF, /_/g, "."],
              [gF, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [gF, uF],
              [sF, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [sF, gF],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [gF, /(.+)/, "$1 Touch"], sF
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [gF, sF],
            [/\(bb(10);/i],
            [sF, [gF, QF]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [sF, [gF, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [sF, [gF, MF + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [sF, [gF, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [sF, [gF, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [sF, [gF, IF + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [gF, cF], sF
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [gF, sF],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [gF, "Solaris"], sF
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [gF, sF]
          ]
        },
        vj = function(FF, jF) {
          if (typeof FF === KF && (jF = FF, FF = vF), !(this instanceof vj)) return new vj(FF, jF).getResult();
          var pF = typeof oF !== tF && oF.navigator ? oF.navigator : vF,
            HF = FF || (pF && pF.userAgent ? pF.userAgent : ""),
            yF = pF && pF.userAgentData ? pF.userAgentData : vF,
            DF = jF ? function(FF, jF) {
              var pF = {};
              for (var HF in FF) jF[HF] && jF[HF].length % 2 === 0 ? pF[HF] = jF[HF].concat(FF[HF]) : pF[HF] = FF[HF];
              return pF
            }(oj, jF) : oj,
            hF = pF && pF.userAgent == HF;
          return this.getBrowser = function() {
            var FF, jF = {};
            return jF[gF] = vF, jF[sF] = vF, jj.call(jF, HF, DF.browser), jF[CF] = typeof(FF = jF[sF]) === zF ? FF.replace(/[^\d\.]/g, "").split(".")[0] : vF, hF && pF && pF.brave && typeof pF.brave.isBrave == WF && (jF[gF] = "Brave"), jF
          }, this.getCPU = function() {
            var FF = {};
            return FF[ZF] = vF, jj.call(FF, HF, DF.cpu), FF
          }, this.getDevice = function() {
            var FF = {};
            return FF[lF] = vF, FF[qF] = vF, FF[iF] = vF, jj.call(FF, HF, DF.device), hF && !FF[iF] && yF && yF.mobile && (FF[iF] = JF), hF && "Macintosh" == FF[qF] && pF && typeof pF.standalone !== tF && pF.maxTouchPoints && pF.maxTouchPoints > 2 && (FF[qF] = "iPad", FF[iF] = RF), FF
          }, this.Gl = function() {
            var FF = {};
            return FF[gF] = vF, FF[sF] = vF, jj.call(FF, HF, DF.engine), FF
          }, this.getOS = function() {
            var FF = {};
            return FF[gF] = vF, FF[sF] = vF, jj.call(FF, HF, DF.os), hF && !FF[gF] && yF && yF.platform && "Unknown" != yF.platform && (FF[gF] = yF.platform.replace(/chrome os/i, cF).replace(/macos/i, uF)), FF
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.Gl(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return HF
          }, this.setUA = function(FF) {
            return HF = typeof FF === zF && FF.length > 500 ? Fj(FF, 500) : FF, this
          }, this.setUA(HF), this
        };
      vj.VERSION = "1.0.41", vj.BROWSER = kF([gF, sF, CF]), vj.CPU = kF([ZF]), vj.DEVICE = kF([qF, lF, iF, yF, JF, DF, RF, hF, bF]), vj.ENGINE = vj.OS = kF([gF, sF]), typeof jF !== tF ? (FF.exports && (jF = FF.exports = vj), jF.UAParser = vj) : pF.amdO ? (HF = function() {
        return vj
      }.call(jF, pF, jF, FF)) === vF || (FF.exports = HF) : typeof oF !== tF && (oF.UAParser = vj);
      var Wj = typeof oF !== tF && (oF.jQuery || oF.Zepto);
      if (Wj && !Wj.ua) {
        var tj = new vj;
        Wj.ua = tj.getResult(), Wj.ua.get = function() {
          return tj.getUA()
        }, Wj.ua.set = function(FF) {
          tj.setUA(FF);
          var jF = tj.getResult();
          for (var pF in jF) Wj.ua[pF] = jF[pF]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);